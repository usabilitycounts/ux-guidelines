#!/usr/bin/env python3
"""Keep every English page's search metadata in step with its content.

For each public page:
  title         under 60 characters (the " — UX Guidelines" suffix only when it
                fits; search engines show the site name on their own line)
  description   whole sentences of the full description, up to 160 characters,
                or all of it when that would leave too little
                (og:description keeps the full text and is the one to edit)
  JSON-LD       article with author, publish date, update date, and image
  byline        "By Patrick Neeman · Updated mm/dd/yy" under the subtitle

Dates come from content_dates.py, so a version bump never counts as an update.
Run before gen_pages.py, which builds the translated pages from these.
"""
import glob
import html
import json
import os
import re
import sys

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
            if b not in ('404', 'admin', 'roadmap', 'design-system') and not b.startswith('admin-')]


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


def day(iso):
    y, m, d = iso.split('-')
    return f'{m}/{d}/{y[2:]}'


def byline(iso):
    return (f'<p class="byline">By <a href="about.html" rel="author">Patrick Neeman</a> · '
            f'<time datetime="{iso}">Updated {day(iso)}</time></p>')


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
            crumbs['itemListElement'][-1]['name'] = core
            ld['@graph'] = [{
                '@type': 'TechArticle', 'headline': core, 'description': full, 'url': url, 'inLanguage': 'en',
                'mainEntityOfPage': url, 'image': f'{BASE}og/en/{page}.png',
                'datePublished': dates.published(page), 'dateModified': mod,
                'author': AUTHOR, 'publisher': PUBLISHER}, crumbs]
            s = re.sub(r'\n[ \t]*<p class="byline">.*?</p>', '', s, flags=re.S)
            s, n = re.subn(r'(\n[ \t]*)(<p class="subtitle">.*?</p>)', lambda m: m.group(0) + m.group(1) + byline(mod), s, count=1, flags=re.S)
            assert n, f'{page}: no subtitle to put the byline under'
        elif page == 'index':
            g = [x for x in ld['@graph'] if x['@type'] == 'WebSite'][0]
            g.update({'@id': f'{BASE}#website', 'inLanguage': 'en', 'description': full, 'publisher': {'@id': PUBLISHER['@id']}})
            ld['@graph'] = [g, PUBLISHER]
        elif page == 'about':
            ld = {'@context': 'https://schema.org', '@graph': [{
                '@type': 'ProfilePage', 'url': url, 'inLanguage': 'en', 'dateModified': dates.modified(page),
                'mainEntity': {**AUTHOR, 'jobTitle': 'UX and product design leader'}}]}
        if ld:
            s = set_ld(s, ld)
        if s != orig:
            open(path, 'w').write(s)
            changed += 1
    dates.save()
    print(f'meta: {len(public_pages())} pages checked, {changed} updated')


if __name__ == '__main__':
    main()
