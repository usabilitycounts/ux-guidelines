#!/usr/bin/env python3
"""Keep every English page's search metadata in step with its content.

For each public page:
  title         under 60 characters (the " — UX Guidelines" suffix only when it
                fits; search engines show the site name on their own line)
  description   whole sentences of the full description, up to 160 characters,
                or all of it when that would leave too little
                (og:description keeps the full text and is the one to edit)
  JSON-LD       article with author, publish date, update date, and image; on
                People and the Glossary, everyone and every term on the page

Dates come from content_dates.py, so a version bump never counts as an update.
Run before gen_pages.py, which builds the translated pages from these.
"""
import glob
import html
import json
import os
import re
import sys
import unicodedata
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content_dates as dates

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.ux-guidelines.com/'
SUFFIX = ' — UX Guidelines'
LIMIT = 60
AUTHOR = {
    '@type': 'Person', '@id': f'{BASE}about.html#patrick-neeman', 'name': 'Patrick Neeman',
    'url': f'{BASE}about.html',
    'sameAs': ['https://www.linkedin.com/in/patrick-neeman-ux/', 'https://medium.com/@usabilitycounts',
               'https://substack.com/@patrickneeman', 'https://x.com/usabilitycounts',
               'https://bsky.app/profile/usabilitycounts.bsky.social'],
}
PUBLISHER = {'@type': 'Organization', '@id': f'{BASE}#organization', 'name': 'UX Guidelines', 'url': BASE,
             'logo': {'@type': 'ImageObject', 'url': f'{BASE}og-image.png'}}

# Titles that ran past 60 characters, rewritten to fit
TITLES = {
    'algorithm-aversion': 'Algorithm Aversion: Why One Mistake Ends Trust',
    'banner-blindness': 'Banner Blindness: Why Users Ignore What Looks Like an Ad',
    'canons-of-page-construction': 'Canons of Page Construction: Margins That Read Well',
    'cognitive-load-theory': 'Cognitive Load Theory: Intrinsic, Extraneous, Germane',
    'cognitive-models-of-information-retrieval': 'Cognitive Models of Information Retrieval: How We Search',
    'contour-bias': 'Contour Bias: Why Rounded Feels Friendly, Sharp Feels Urgent',
    'endowed-progress-effect': 'Endowed Progress Effect: Why a Head Start Helps Us Finish',
    'eye-scanning-patterns': 'Eye Scanning Patterns: F-Pattern, Z-Pattern, and Layer-Cake',
    'grid-and-hierarchy': 'Grid and Hierarchy: The Scaffolding of Interface Design',
    'human-in-the-loop': 'Human-in-the-Loop: Human Judgment in Automated Systems',
    'inattentional-blindness': 'Inattentional Blindness: Missing What Is in Plain View',
    'index': 'UX Guidelines: Research-Backed UX Laws and Design Patterns',
    'information-foraging-theory': 'Information Foraging Theory: How People Follow the Scent',
    'labor-illusion': 'Labor Illusion: Why Visible Effort Makes Waiting Worth It',
    'microsoft-ai-guidelines': 'Microsoft’s 18 Guidelines for Human-AI Interaction',
    'navigation-patterns': 'Navigation Patterns: Global, Local, Breadcrumbs, and Search',
    'out-of-the-loop-problem': 'Out-of-the-Loop Problem: When Monitoring Erodes Skill',
    'picture-superiority-effect': 'Picture Superiority Effect: Why Images Beat Words',
    'principle-of-least-astonishment': 'Principle of Least Astonishment: Do What Users Expect',
    'psychological-reactance': 'Psychological Reactance: Why Pushy Design Backfires',
    'recognition-over-recall': 'Recognition Over Recall: Show Options, Don’t Test Memory',
    'rule-of-thirds': 'Rule of Thirds: Composition for Images, Crops, and Layouts',
    'tognazzinis-first-principles': 'Tognazzini’s First Principles of Interaction Design',
    'variable-rewards': 'Variable Rewards: Why Unpredictable Payoffs Hook People',
    'von-restorff-effect': 'Von Restorff Effect: Isolation in Interface Design',
    'weber-fechner-law': 'Weber-Fechner Law: We Perceive Ratios, Not Amounts',
}


def public_pages():
    return [b for b in sorted(os.path.basename(p)[:-5] for p in glob.glob(f'{SITE}/*.html'))
            if b != '404']


def with_suffix(title, limit=LIMIT):
    return title + SUFFIX if len(title + SUFFIX) <= limit else title


def short_description(text, limit=160, least=100):
    """Whole sentences up to the limit. When that would leave only a fragment,
    keep the full text: search engines cut a long one themselves, and a short
    one that has lost the name of the law is worse."""
    text = re.sub(r'\s+', ' ', text).strip()
    if len(text) <= limit:
        return text
    out = ''
    for p in re.findall(r'.+?(?:(?<!\b[A-Z])[.!?](?=\s|$)|[。！？]|$)', text):
        if len(out + p) > limit:
            break
        out += p
    return out.strip() if len(out.strip()) >= least else text


def meta(s, name, attr='name'):
    m = re.search(r'<meta %s="%s" content="([^"]*)"' % (attr, re.escape(name)), s)
    return html.unescape(m.group(1)) if m else ''


def set_meta(s, name, value, attr='name'):
    v = html.escape(value)
    return re.sub(r'(<meta %s="%s" content=")[^"]*"' % (attr, re.escape(name)), lambda m: m.group(1) + v + '"', s, count=1)


def set_ld(s, data):
    block = ('<script type="application/ld+json">'
             + json.dumps(data, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    if 'application/ld+json' in s:
        return re.sub(r'<script type="application/ld\+json">.*?</script>', lambda _: block, s, count=1, flags=re.S)
    return re.sub(r'(<link rel="stylesheet" href="/?tokens\.css)', lambda m: block + '\n' + m.group(1), s, count=1)


def get_ld(s):
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
    return json.loads(m.group(1)) if m else None


PERSON = re.compile(r'<div class="person-entry" id="(p-[^"]+)"><div class="label">(.*?)</div>', re.S)
TERM = re.compile(r'<div class="glossary-term"[^>]*><div class="label">(.*?)</div>', re.S)
NOT_PROFILES = {'news.stthomas.edu'}    # a news story about someone, not their page


def text_of(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def is_profile(link, name):
    """Whether a link is about the person: some go to an employer or a topic,
    such as IBM, and saying those are the same as the person would be wrong."""
    if urllib.parse.urlparse(link).netloc in NOT_PROFILES:
        return False
    plain = lambda t: unicodedata.normalize('NFKD', urllib.parse.unquote(t)).encode('ascii', 'ignore').decode().lower()
    return 'wikipedia.org' not in link or plain(name.split()[-1]) in plain(link)


def people_list(source, url, page=None):
    """Everyone on the People page. `source` is the English page; `page` is the
    translated one, which only changes how the names are written."""
    items = []
    for (anchor, label), (_, local) in zip(PERSON.findall(source), PERSON.findall(page or source)):
        link = re.search(r'href="([^"]+)"', label)
        names = text_of(label).split(' and ')      # two people can share an entry
        for name in names:
            person = {'@type': 'Person', 'name': text_of(local) if len(names) == 1 else name, 'url': f'{url}#{anchor}'}
            if link and is_profile(html.unescape(link[1]), name):
                person['sameAs'] = html.unescape(link[1])
            items.append({'@type': 'ListItem', 'position': len(items) + 1, 'item': person})
    return items


def term_list(page):
    return [{'@type': 'DefinedTerm', 'name': text_of(t)} for t in TERM.findall(page)]


def footer_date(s, iso):
    """The day this page's content last changed, at the end of its copyright line."""
    y, m, d = iso.split('-')
    stamp = f' · <time datetime="{iso}">Updated {m}/{d}/{y[2:]}</time>'
    s = re.sub(r' · <time datetime="[^"]*">Updated [^<]*</time>(?=</div>)', '', s)
    s, n = re.subn(r'(<div class="copyright">[^<]*)(</div>)', lambda k: k.group(1) + stamp + k.group(2), s, count=1)
    assert n, 'no copyright line to date'
    return s


def topic_id(name):
    """'Design Controls' -> 'design-controls', the id of its section on the home page."""
    return name.lower().replace(' ', '-')


def main():
    changed = 0
    for page in public_pages():
        path = f'{SITE}/{page}.html'
        s = orig = open(path).read()
        core = TITLES.get(page) or html.unescape(re.search(r'<title>([^<]*)</title>', s).group(1)).replace(SUFFIX, '')
        title = with_suffix(core)
        s = re.sub(r'<title>[^<]*</title>', lambda _: f'<title>{html.escape(title, quote=False)}</title>', s, count=1)
        s = set_meta(s, 'og:title', title, 'property')
        s = set_meta(s, 'twitter:title', title)
        full = meta(s, 'og:description', 'property') or meta(s, 'description')
        s = set_meta(s, 'description', short_description(full))
        url = BASE + ('' if page == 'index' else f'{page}.html')
        ld = get_ld(s)
        if ld and ld['@graph'][0]['@type'] == 'TechArticle':
            mod = dates.modified(page)
            crumbs = ld['@graph'][1]
            home, topic, here = crumbs['itemListElement']
            here['name'] = core
            topic['item'] = f"{BASE}#{topic_id(topic['name'])}"   # Google wants an address on every step but the last
            ld['@graph'] = [{
                '@type': 'TechArticle', 'headline': core, 'description': full, 'url': url, 'inLanguage': 'en',
                'mainEntityOfPage': url, 'image': f'{BASE}og/en/{page}.png',
                'datePublished': dates.published(page), 'dateModified': mod,
                'author': AUTHOR, 'publisher': PUBLISHER}, crumbs]
        elif page == 'index':
            g = [x for x in ld['@graph'] if x['@type'] == 'WebSite'][0]
            g.update({'@id': f'{BASE}#website', 'inLanguage': 'en', 'description': full, 'publisher': {'@id': PUBLISHER['@id']}})
            ld['@graph'] = [g, PUBLISHER]
        elif page == 'people':
            ld['@graph'][0].update({'itemListElement': people_list(s, url)})
        elif page == 'glossary':
            ld['@graph'][0].update({'hasDefinedTerm': term_list(s)})
        elif page == 'about':
            ld = {'@context': 'https://schema.org', '@graph': [{
                '@type': 'ProfilePage', 'url': url, 'inLanguage': 'en', 'dateModified': dates.modified(page),
                'mainEntity': {**AUTHOR, 'jobTitle': 'UX and product design leader'}}]}
        if ld:
            s = set_ld(s, ld)
        s = footer_date(s, dates.modified(page))
        if s != orig:
            open(path, 'w').write(s)
            changed += 1
    dates.save()
    print(f'meta: {len(public_pages())} pages checked, {changed} updated')


if __name__ == '__main__':
    main()
