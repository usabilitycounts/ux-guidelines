#!/usr/bin/env python3
"""Build every translated page as finished HTML: <lang>/<localized-slug>.html.

The English pages at the site root are the source. For each language this
applies the same translations, in the same order, that i18n.js applies in the
browser (labels and titles from i18n.js, then the page's overlay from
i18n/<lang>/<page>.json), so crawlers that never run a script get the page in
its own language. It also localizes what the script never did: <html lang>,
title, description, canonical, social tags, JSON-LD, and internal links.

The output folders (fr/ de/ sv/ es/ ja/ zh/) are git-ignored and rebuilt by
ftp_upload.py before every deploy. Never edit them; edit the English page or
the overlay. For a local preview, run this after changing either.

  python3 py/gen_pages.py            # everything, one process per CPU core
  python3 py/gen_pages.py fitts-law  # just these pages
"""
import html
import json
import os
import re
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from functools import lru_cache
from html.parser import HTMLParser

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content_dates as dates
import gen_alts
from extract import VOID, Node, matches
from gen_meta import get_ld, public_pages, set_ld, set_meta, short_description, with_suffix
from slugs import build as build_slugs

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.ux-guidelines.com/'
LANGS = ['fr', 'de', 'sv', 'es', 'ja', 'zh']
CODE = {'zh': 'zh-Hans'}
NODE = next((p for p in ('/opt/homebrew/bin/node', '/usr/local/bin/node') if os.path.exists(p)), 'node')
INTERNAL = re.compile(r'^(roadmap|design-system|admin(-[a-z0-9-]+)?)$')

HOME_TITLE = {
    'fr': 'UX Guidelines : lois UX, heuristiques et design patterns',
    'de': 'UX Guidelines: UX-Gesetze, Heuristiken und Designmuster',
    'sv': 'UX Guidelines: UX-lagar, heuristiker och designmönster',
    'es': 'UX Guidelines: leyes de UX, heurísticas y patrones de diseño',
    'ja': 'UX Guidelines: UXの法則、ヒューリスティクス、デザインパターン',
    'zh': 'UX Guidelines: UX法则、启发式原则与设计模式',
}
# A language's title and description fit fewer characters when each is twice as wide
WIDTH = {'ja': (32, 90, 45), 'zh': (32, 90, 45)}


class Tree(HTMLParser):
    """extract.py's mini-DOM, with the source offsets of each element."""

    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.lines = [0]
        for m in re.finditer('\n', text):
            self.lines.append(m.end())
        self.cur = Node('#root', [], None)
        self.order = []
        self.feed(text)

    def at(self):
        line, col = self.getpos()
        return self.lines[line - 1] + col

    def handle_starttag(self, tag, attrs, closed=False):
        n = Node(tag, attrs, self.cur)
        n.start = self.at()
        n.inner = n.end = n.start + len(self.get_starttag_text())
        self.order.append(n)
        if tag not in VOID and not closed:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs, True)

    def handle_endtag(self, tag):
        c = self.cur
        while c.parent is not None and c.tag != tag:
            c = c.parent
        if c.parent is not None:
            c.end = self.at()
            self.cur = c.parent

    def handle_data(self, d):
        pass


class Page:
    """Source text plus pending edits; nested edits force a re-parse first."""

    def __init__(self, text):
        self.text, self.edits, self.tree = text, [], Tree(text)

    def flush(self):
        if self.edits:
            for a, b, new in sorted(self.edits, reverse=True):
                self.text = self.text[:a] + new + self.text[b:]
            self.edits = []
            self.tree = Tree(self.text)

    def find(self, selectors):
        return [n for n in self.tree.order if any(matches(n, s) for s in selectors)]

    def replace(self, selectors, new_for):
        """new_for(i, node, inner) -> new inner HTML, or None to leave it."""
        nodes = self.find(selectors)
        if any(a < n.end and b > n.inner or (a == n.inner and b == n.end) for n in nodes for a, b, _ in self.edits):
            self.flush()
            nodes = self.find(selectors)
        last = -1
        for i, n in enumerate(nodes):
            if n.inner < last:          # inside an element just replaced
                continue
            new = new_for(i, n, self.text[n.inner:n.end])
            if new is not None:
                self.edits.append((n.inner, n.end, new))
                last = n.end


def norm(s):
    return re.sub('[‘’ʼ]', "'", re.sub(r'\s+', ' ', s).strip())


def plain(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()


@lru_cache(None)
def tables():
    """CHROME, TITLES, HEAD, and the label selectors, read out of i18n.js."""
    src = open(f'{SITE}/i18n.js').read()
    cut = src.index('const LANG_IDX')
    idx = re.search(r'const LANG_IDX = (\{[^}]*\})', src).group(1)
    js = src[:cut] + f'return {{CHROME, TITLES, HEAD, IDX: {idx}}};\n}})()'
    js = js[js.index('(() => {'):]
    out = subprocess.run([NODE, '-e', f'process.stdout.write(JSON.stringify({js.rstrip()}))'],
                         capture_output=True, text=True, check=True).stdout
    t = json.loads(out)
    labels = re.search(r"querySelectorAll\('(\.nb-title,[^']+)'\)", src).group(1)
    t['LABELS'] = [x.strip() for x in labels.split(',')]
    t['CHROME'] = {l: {norm(k): v for k, v in d.items()} for l, d in t['CHROME'].items()}
    t['TITLES'] = {norm(k): v for k, v in t['TITLES'].items()}
    return t


@lru_cache(None)
def slugs():
    return build_slugs()


def local_href(lang, href):
    """'hicks-law.html#x' -> '/sv/hicks-lag.html#x'; other relative paths -> '/path'."""
    if not href or re.match(r'(?:[a-z]+:|#|/|\.\.|\$|\')', href):
        return href
    m = re.match(r'^([a-z0-9-]+)\.html((?:\?[^#]*)?(?:#.*)?)$', href)
    if m and not INTERNAL.match(m.group(1)):
        if m.group(1) == 'index':
            return f'/{lang}/{m.group(2)}'
        return f'/{lang}/{slugs()[lang].get(m.group(1), m.group(1))}.html{m.group(2)}'
    return '/' + href


def page_url(lang, page):
    return f'{BASE}{lang}/' + ('' if page == 'index' else f'{slugs()[lang].get(page, page)}.html')


UPDATED = {   # the footer's date, as each language writes one
    'fr': ('Mis à jour le {}', '{2}/{1}/{0}'),
    'de': ('Aktualisiert am {}', '{2}.{1}.{0}'),
    'sv': ('Uppdaterad {}', '{0}-{1}-{2}'),
    'es': ('Actualizado el {}', '{2}/{1}/{0}'),
    'ja': ('更新日: {}', '{0}/{1}/{2}'),
    'zh': ('更新于 {}', '{0}/{1}/{2}'),
}


def footer_date(lang, iso):
    words, order = UPDATED[lang]
    return f'<time datetime="{iso}">' + words.format(order.format(*iso.split('-'))) + '</time>'


def render(page, lang, source):
    t = tables()
    chrome, idx = t['CHROME'][lang], t['IDX'][lang]
    title_of = lambda s: (t['TITLES'].get(norm(s)) or [None] * 9)[idx]
    text = source

    if page == 'index':     # the page's own script finds screens and cards by their English names
        text = re.sub(r'(<a class="card" href="([a-z0-9-]+)\.html")', r'\1 data-slug="\2"', text)
        text = re.sub(r'<h2 class="category-label">([^<]+)</h2>', r'<h2 class="category-label" data-en="\1">\1</h2>', text)

    # 1. the same passes as i18n.js apply()
    p = Page(text)

    def label(_, n, inner):
        s = plain(inner)
        tr = chrome.get(norm(s)) or title_of(s)
        return html.escape(tr, quote=False) if tr else None
    p.replace(t['LABELS'], label)
    name_en = plain(re.search(r'<h1[^>]*>(.*?)</h1>', source, re.S).group(1))
    p.replace(['header h1'], lambda i, n, inner: html.escape(title_of(plain(inner)) or '', quote=False) or None)
    key = re.search(r'<html[^>]*data-page="([^"]+)"', source)
    head = t['HEAD'].get(key.group(1) if key else page, {})
    for part, sel in (('tag', 'header .tagline'), ('sub', 'header .subtitle')):
        if head.get(part, {}).get(lang):
            p.replace([sel], lambda i, n, inner: html.escape(head[part][lang], quote=False))

    # 2. the overlay, as in applyOverlay()
    overlay = json.load(open(f'{SITE}/i18n/{lang}/{page}.json'))
    for sel, arr in overlay.items():
        nodes = p.find([sel])
        if len(nodes) != len(arr):
            raise SystemExit(f'gen_pages: {lang}/{page}.json "{sel}" has {len(arr)} entries, the page has {len(nodes)}')
        p.replace([sel], lambda i, n, inner: arr[i] or None)
    p.flush()
    s = p.text
    s = re.sub(r'<time datetime="[^"]*">Updated [^<]*</time>(?=</div>)', lambda m: footer_date(lang, dates.modified(page, lang)), s, count=1)
    for a in gen_alts.load(page):       # illustration descriptions
        s = s.replace(gen_alts.attrs(a['en']), gen_alts.attrs(a[lang]), 1)

    # 3. links and assets work from the language folder
    parts = re.split(r'(<script\b.*?</script>|<style\b.*?</style>)', s, flags=re.S)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'(<[a-z][^>]*?\s(?:href|src)=")([^"]*)"',
                          lambda m: m.group(1) + local_href(lang, m.group(2)) + '"', parts[i])
    s = ''.join(parts)
    s = re.sub(r'(<script[^>]*\ssrc=")(?![a-z]+:|/)', r'\1/', s)

    # 4. head: language, title, description, addresses, social tags
    url = page_url(lang, page)
    limit, desc_max, desc_min = WIDTH.get(lang, (60, 160, 100))
    grab = lambda cls: plain((re.search(r'<p class="%s">(.*?)</p>' % cls, s, re.S) or [0, ''])[1])
    name = plain(re.search(r'<header.*?<h1[^>]*>(.*?)</h1>', s, re.S).group(1))
    tag = re.sub(r'[.。]$', '', grab('tagline'))
    if page == 'index':
        title = HOME_TITLE[lang]
    elif tag and len(f'{name}: {tag}') <= limit:
        title = f'{name}: {tag}'
    else:
        title = with_suffix(name, 60)
    full = grab('subtitle') or tag
    assert full, f'{lang}/{page}: no description'
    s = re.sub(r'<html lang="en"', f'<html lang="{CODE.get(lang, lang)}" data-prerendered="{lang}"', s, count=1)
    s = re.sub(r'<title>[^<]*</title>', lambda _: f'<title>{html.escape(title, quote=False)}</title>', s, count=1)
    s = set_meta(s, 'description', short_description(full, desc_max, desc_min))
    for prop, value in (('og:title', title), ('og:description', full), ('og:url', url),
                        ('og:image', f'{BASE}og/{lang}/{page}.png')):
        s = set_meta(s, prop, value, 'property')
    for prop, value in (('twitter:title', title), ('twitter:description', full),
                        ('twitter:image', f'{BASE}og/{lang}/{page}.png')):
        s = set_meta(s, prop, value)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s, count=1)

    # 5. structured data
    ld = get_ld(s)
    if ld:
        first = ld['@graph'][0]
        first['url'] = url
        first['inLanguage'] = CODE.get(lang, lang)
        kind = first['@type']
        if kind == 'TechArticle':
            first.update({'headline': title.replace(' — UX Guidelines', ''), 'description': full, 'mainEntityOfPage': url,
                          'image': f'{BASE}og/{lang}/{page}.png',
                          'datePublished': dates.published(page, lang), 'dateModified': dates.modified(page, lang)})
            trail = ld['@graph'][1]['itemListElement']
            trail[0]['item'] = page_url(lang, 'index')
            for c in trail[1:-1]:
                c['name'] = chrome.get(norm(c['name']), c['name'])
            trail[-1].update({'name': name, 'item': url})
        elif kind == 'WebSite':
            first['description'] = full
            first['potentialAction']['target']['urlTemplate'] = url + '?q={search_term_string}'
        elif kind in ('DefinedTermSet', 'ItemList'):
            first['name'] = name
            if kind == 'DefinedTermSet':
                terms = [plain(x) for x in re.findall(r'<div class="gl-term"[^>]*>.*?class="label"[^>]*>(.*?)</', s, re.S)]
                if len(terms) == len(first['hasDefinedTerm']):
                    for d, term in zip(first['hasDefinedTerm'], terms):
                        d['name'] = term
        elif kind == 'ProfilePage':
            first['dateModified'] = dates.modified(page, lang)
        s = set_ld(s, ld)

    # 6. the text is already translated: no language redirect, no loading skeleton
    v = re.search(r'i18n\.js\?v=\d+', source).group(0)
    s, n = re.subn(r"<script>try\{var t=localStorage\.getItem\('ux-theme'\);.*?</script>",
                   "<script>try{var t=localStorage.getItem('ux-theme');if(t&&t!=='light')document.documentElement.classList.add(t);}catch(e){}</script>\n"
                   f'<link rel="preload" as="script" href="/{v}">', s, count=1, flags=re.S)
    assert n, f'{page}: head script not found'
    return s


def out_path(page, lang):
    return f'{lang}/' + ('index' if page == 'index' else slugs()[lang].get(page, page)) + '.html'


def build_page(page):
    source = open(f'{SITE}/{page}.html').read()
    wrote = 0
    for lang in LANGS:
        path = f'{SITE}/{out_path(page, lang)}'
        s = render(page, lang, source)
        # leave an unchanged file alone, so its date still says when it changed
        if not os.path.exists(path) or open(path).read() != s:
            open(path, 'w').write(s)
            wrote += 1
    return wrote


def stale(page):
    """The built files of this page that no longer match their sources."""
    source = open(f'{SITE}/{page}.html').read()
    paths = [(lang, out_path(page, lang)) for lang in LANGS]
    return [p for lang, p in paths if os.path.exists(f'{SITE}/{p}') and open(f'{SITE}/{p}').read() != render(page, lang, source)]


def main():
    pages = public_pages()
    todo = [p for p in pages if p in sys.argv[1:]] or pages
    for lang in LANGS:
        os.makedirs(f'{SITE}/{lang}', exist_ok=True)
    with ThreadPoolExecutor(8) as pool:     # fill the date store before the workers read it
        list(pool.map(lambda a: dates.modified(*a), [(p, lang) for p in todo for lang in LANGS]))
    dates.save()
    with ProcessPoolExecutor() as pool:
        wrote = sum(pool.map(build_page, todo, chunksize=4))
    want = {out_path(p, lang) for p in pages for lang in LANGS}
    stale = [f'{lang}/{f}' for lang in LANGS for f in os.listdir(f'{SITE}/{lang}')
             if f.endswith('.html') and f'{lang}/{f}' not in want]
    for f in stale:                 # a page this script built under a slug it no longer has
        os.remove(f'{SITE}/{f}')
    print(f'translated pages: {len(todo) * len(LANGS)} built, {wrote} changed' + (f', {len(stale)} old removed' if stale else ''))


if __name__ == '__main__':
    main()
