#!/usr/bin/env python3
"""Preflight validator for the UX Guidelines site.

Run before every deploy (ftp_upload.py calls this automatically). Each check
guards an invariant that has silently broken at least once:

  1. balanced <div> tags on every page
  2. translation overlay array counts match the live selector counts
     (a mismatch means that section silently falls back to English)
  3. related chips are bidirectional (A -> B implies B -> A)
  4. every people.html#p-* link resolves to an anchor on the People page
  5. the home subtitle's collection count matches the number of law cards,
     in English and in every translation
  6. the hamburger menu is identical on every page (modulo the active link)
  7. every public page exists in every language: an overlay file, a sitemap
     entry, a finished page built by gen_pages.py (in its own language, naming
     itself as canonical, and no older than its sources), and the .htaccess
     redirect from its English address. py/check_live.py tests the running
     server the same way.
  8. every English page has a title under 60 characters, an author, and dates

Exit code 0 = clean; 1 = failures printed to stdout.
"""
import glob
import html
import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract import TreeBuilder, matches  # mini-DOM with the site's selector engine

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['fr', 'de', 'es', 'ja', 'zh', 'sv', 'ko']
SKIP = {'404.html'}

failures = []


def fail(msg):
    failures.append(msg)


def pages():
    return sorted(p for p in glob.glob(f'{SITE}/*.html')
                  if os.path.basename(p) not in SKIP)


def check_div_balance():
    for f in pages():
        s = open(f).read()
        o, c = s.count('<div'), s.count('</div>')
        if o != c:
            fail(f'div balance: {os.path.basename(f)} has {o} <div> vs {c} </div>')


def selector_counts(path):
    tb = TreeBuilder()
    tb.feed(open(path).read())
    counts = {}
    for node in tb.order:
        pass
    return tb


def check_overlay_counts():
    for f in pages():
        base = os.path.basename(f)[:-5]
        tb = TreeBuilder()
        tb.feed(open(f).read())
        for lang in LANGS:
            op = f'{SITE}/i18n/{lang}/{base}.json'
            if not os.path.exists(op):
                continue
            try:
                overlay = json.load(open(op))
            except json.JSONDecodeError as e:
                fail(f'overlay parse: {lang}/{base}.json — {e}')
                continue
            for sel, arr in overlay.items():
                n = sum(1 for node in tb.order if matches(node, sel))
                if n != len(arr):
                    fail(f'overlay count: {lang}/{base}.json "{sel}" has '
                         f'{len(arr)} entries but the page has {n} elements '
                         f'(section will fall back to English)')


def check_related_bidirectional():
    edges = set()
    for f in pages():
        s = open(f).read()
        src = os.path.basename(f)
        for m in re.finditer(r'<div class="related">.*?</div>', s, re.DOTALL):
            for href in re.findall(r'<a href="([^"]+)"', m.group(0)):
                edges.add((src, href))
    for a, b in sorted(edges):
        if (b, a) not in edges:
            fail(f'related one-way: {a} -> {b} has no return chip')


def check_people_anchors():
    people = set(re.findall(r'<div class="person-entry" id="p-([a-z-]+)"',
                            open(f'{SITE}/people.html').read()))
    for f in pages():
        s = open(f).read()
        for slug in set(re.findall(r'people\.html#p-([a-z-]+)', s)):
            if slug not in people:
                fail(f'broken people anchor: {os.path.basename(f)} links to '
                     f'#p-{slug}, not on the People page')


def check_home_count():
    s = open(f'{SITE}/index.html').read()
    main = s[s.find('<div class="home-main">'):]
    n_cards = len(re.findall(r'<a class="card"', main))
    m = re.search(r'<p class="subtitle">[^<]*?(\d+)', s)
    if not m:
        fail('home count: no number found in the home subtitle')
        return
    if int(m.group(1)) != n_cards:
        fail(f'home count: subtitle says {m.group(1)} but the directory '
             f'lists {n_cards} pages')
    stated = m.group(1)
    for lang in LANGS:
        d = json.load(open(f'{SITE}/i18n/{lang}/index.json'))
        sub = d.get('header .subtitle', [''])[0]
        if stated not in sub:
            fail(f'home count: {lang} subtitle does not mention {stated}')
    i18n = open(f'{SITE}/i18n.js').read()
    for m2 in re.finditer(r'"index": \{ sub: \{(.*?)\} \}', i18n, re.DOTALL):
        for lang in LANGS:
            lm = re.search(lang + r': "([^"]*)"', m2.group(1))
            if lm and stated not in lm.group(1):
                fail(f'home count: i18n.js HEAD {lang} subtitle does not '
                     f'mention {stated}')


def check_menu_consistency():
    canon = None
    canon_page = None
    for f in pages():
        s = open(f).read()
        m = re.search(r'<div class="menu-links">(.*?)</div>\s*</aside>', s,
                      re.DOTALL)
        if not m:
            m = re.search(r'<div class="menu-links">(.*?)</div></aside>', s,
                          re.DOTALL)
        if not m:
            fail(f'menu: {os.path.basename(f)} has no menu-links block')
            continue
        norm = m.group(1).replace(' active', '').strip()
        norm = re.sub(r'\s+', ' ', norm)
        if canon is None:
            canon, canon_page = norm, os.path.basename(f)
        elif norm != canon:
            fail(f'menu: {os.path.basename(f)} menu differs from '
                 f'{canon_page}')


def check_preload_versions():
    """Each page preloads i18n.js and its own overlay before anything else runs.
    Those URLs carry version numbers that live in tokens.js and i18n.js, so a
    bump in one place and not the other turns the hint into a second, wasted
    request rather than a cache hit. Nothing would look broken, which is
    exactly why it needs checking."""
    want_js = re.search(r'i18n\.js\?v=(\d+)', open(f'{SITE}/tokens.js').read())
    want_ov = re.search(r'\.json\?v=(\d+)', open(f'{SITE}/i18n.js').read())
    if not want_js or not want_ov:
        fail('preload: could not read the i18n.js or overlay version')
        return
    for f in sorted(glob.glob(f'{SITE}/*.html')):
        if os.path.basename(f) in SKIP:
            continue
        s = open(f).read()
        m = re.search(r"pl\('i18n\.js\?v=(\d+)'", s)
        o = re.search(r"\.json\?v=(\d+)'\s*,\s*'fetch'", s)
        if not m or not o:
            continue          # a page without the hints is not an error
        if m.group(1) != want_js.group(1):
            fail(f'preload: {os.path.basename(f)} preloads i18n.js v{m.group(1)}, '
                 f'tokens.js loads v{want_js.group(1)}')
        if o.group(1) != want_ov.group(1):
            fail(f'preload: {os.path.basename(f)} preloads overlay v{o.group(1)}, '
                 f'i18n.js fetches v{want_ov.group(1)}')


def check_language_coverage():
    """A page that is missing any one piece for a language 404s or falls back
    to English there, while the English page looks fine, so nothing in a
    normal review would notice."""
    from gen_pages import stale
    from slugs import TRANSLATED, build
    slugs = build()
    pages = ['index'] + sorted(slugs['fr'])
    sitemap = open(f'{SITE}/sitemap.xml').read()
    htaccess = open(f'{SITE}/.htaccess').read()
    base = 'https://www.ux-guidelines.com/'
    with ProcessPoolExecutor() as pool:
        for old in pool.map(stale, [p for p in pages if os.path.exists(f'{SITE}/{p}.html')], chunksize=4):
            for f in old:
                fail(f'languages: {f} is out of date (run gen_pages.py)')
    for en in pages:
        if not os.path.exists(f'{SITE}/{en}.html'):
            fail(f'languages: {en}.html is in the menu but the file is missing')
            continue
        if f'<loc>{base}{"" if en == "index" else en + ".html"}</loc>' not in sitemap:
            fail(f'languages: {en} is missing from sitemap.xml')
        for lang in LANGS:
            local = slugs[lang].get(en, en)
            if not os.path.exists(f'{SITE}/i18n/{lang}/{en}.json'):
                fail(f'languages: i18n/{lang}/{en}.json is missing (the page shows in English)')
            built = f'{SITE}/{lang}/{"index" if en == "index" else local}.html'
            if not os.path.exists(built):
                fail(f'languages: {lang}/{local}.html is not built (run gen_pages.py)')
            else:
                b = open(built).read()
                url = f'{base}{lang}/{"" if en == "index" else local + ".html"}'
                if f'<link rel="canonical" href="{url}">' not in b or f'data-prerendered="{lang}"' not in b:
                    fail(f'languages: {lang}/{local}.html does not name itself as the {lang} page')
            if f'<loc>{base}{lang}/{"" if en == "index" else local + ".html"}</loc>' not in sitemap:
                fail(f'languages: {lang}/{local} is missing from sitemap.xml')
            if lang in TRANSLATED and local != en:
                if f'RewriteRule ^{lang}/{re.escape(en)}\\.html$ /{lang}/{local}.html [R=301,L]' not in htaccess:
                    fail(f'languages: .htaccess does not redirect /{lang}/{en}.html to /{lang}/{local}.html')


def check_old_addresses():
    """Every address an earlier sitemap gave out still leads to a page."""
    import subprocess
    git = next((g for g in ('/Applications/Xcode.app/Contents/Developer/usr/bin/git', '/usr/bin/git') if os.path.exists(g)), 'git')
    run = lambda *a: subprocess.run([git, *a], cwd=SITE, capture_output=True, text=True).stdout
    root = 'https://www.ux-guidelines.com/'
    now = set(re.findall(r'<loc>' + root + '([^<]*)', open(f'{SITE}/sitemap.xml').read()))
    old = {u for r in run('log', '--format=%H', '--', 'sitemap.xml').split()
           for u in re.findall(r'<loc>' + root + '([^<]*)', run('show', f'{r}:sitemap.xml'))} - now
    rules = [(re.compile(a), b) for a, b in re.findall(r'^RewriteRule (\S+) /(\S*) \[R=301,L\]', open(f'{SITE}/.htaccess').read(), re.M)]
    for u in sorted(old):
        to = u
        for _ in range(3):
            hit = next(((m, b) for a, b in rules for m in [a.match(to)] if m), None)
            if not hit:
                break
            to = re.sub(r'\$(\d)', lambda d: hit[0].group(int(d.group(1))), hit[1])
        if to not in now:
            fail(f'old address: /{u} was in the sitemap and now leads nowhere (add the old name to MOVED in slugs.py)')
    block = re.search(r'# BEGIN localized slug.*?# END localized slug', open(f'{SITE}/.htaccess').read(), re.S).group(0)
    for a, b in re.findall(r'^RewriteRule (\S+) /(\S*) \[R=301,L\]', block, re.M):
        if b not in now:
            fail(f'old address: {a} redirects to /{b}, which is not a current address (redirect straight to the final page)')


def check_metadata():
    from gen_meta import LIMIT, get_ld, people_list, public_pages, term_list
    home = open(f'{SITE}/index.html').read()
    for page in public_pages():
        s = open(f'{SITE}/{page}.html').read()
        title = html.unescape(re.search(r'<title>([^<]*)</title>', s).group(1))
        if len(title) > LIMIT:
            fail(f'metadata: {page}.html title is {len(title)} characters (limit {LIMIT}); shorten it in gen_meta.py')
        first = (get_ld(s) or {'@graph': [{}]})['@graph'][0]
        if first.get('@type') == 'TechArticle' and not (first.get('author') and first.get('dateModified')):
            fail(f'metadata: {page}.html has no author or dates (run gen_meta.py)')
        for trail in [x for x in (get_ld(s) or {}).get('@graph', []) if x.get('@type') == 'BreadcrumbList']:
            for step in trail['itemListElement'][:-1]:
                there = step.get('item', '').partition('#')[2]
                if not step.get('item') or (there and f'<section class="section" id="{there}"' not in home):
                    fail(f'metadata: the breadcrumb "{step["name"]}" on {page}.html does not lead anywhere (run gen_meta.py)')
        listed = {'people': 'itemListElement', 'glossary': 'hasDefinedTerm'}.get(page)
        if listed and first[listed] != (people_list(s, first['url']) if page == 'people' else term_list(s)):
            fail(f'metadata: the list in the structured data of {page}.html does not match the page (run gen_meta.py)')


def check_structure():
    """What screen readers steer by: one h1, no skipped heading level, and all
    of the content inside <main>, where the skip link lands."""
    from gen_meta import public_pages
    for page in public_pages():
        s = open(f'{SITE}/{page}.html').read()
        s = re.sub(r'<aside class="menu-panel".*?</aside>|<script.*?</script>|<!--.*?-->', '', s, flags=re.S)
        levels = [int(n) for n in re.findall(r'<h([1-6])\b', s)]
        if levels.count(1) != 1:
            fail(f'structure: {page}.html has {levels.count(1)} h1 headings')
        jump = next((b for a, b in zip([0] + levels, levels) if b > a + 1), None)
        if jump:
            fail(f'structure: {page}.html skips a heading level before an h{jump}')
        if s.count('<main') != 1:
            fail(f'structure: {page}.html has {s.count("<main")} <main> elements')
        outside = re.sub(r'<main.*?</main>|<nav.*?</nav>|<[^>]+>', '', s[s.find('</header>'):s.find('<footer')], flags=re.S).strip()
        if outside:
            fail(f'structure: {page}.html has content outside <main>: "{outside[:50]}"')


def check_events():
    """Every event the code can send is described in py/events.md, which the
    admin page Amplitude Events is built from."""
    listed = set(re.findall(r'^- \*\*`(\w+)`\*\*', open(f'{SITE}/py/events.md').read(), re.M))
    verbs = '|'.join(sorted({n.split('_')[0] for n in listed if '_' in n}))
    code = open(f'{SITE}/tokens.js').read()
    for n in sorted(set(re.findall(rf"'((?:{verbs})_[a-z_]+)'", code)) - listed):
        fail(f'events: tokens.js sends {n}, which py/events.md does not list')


def check_illustrations():
    from gen_alts import problems
    from gen_meta import public_pages
    for page in public_pages():
        for p in problems(page, open(f'{SITE}/{page}.html').read()):
            fail(f'illustrations: {page}.html {p}')


def check_citations():
    """Every guideline has a row in py/gen_citations.py, even if only to say that
    it has no single source, and citations.json matches."""
    import json
    from gen_citations import SOURCES
    from gen_meta import public_pages
    guidelines = {p for p in public_pages() if 'class="references"' in open(f'{SITE}/{p}.html').read()}
    for p in sorted(guidelines ^ set(SOURCES)):
        fail(f'citations: {p} is ' + ('missing from' if p in guidelines else 'not a guideline but is in') + ' SOURCES in py/gen_citations.py')
    if set(json.load(open(f'{SITE}/citations.json'))) != set(SOURCES):
        fail('citations: citations.json is out of date; run py/gen_citations.py')


def check_offline():
    """offline.json lists the site as it stands, so saved copies are complete."""
    import json
    from gen_offline import build
    try:
        current = json.load(open(f'{SITE}/offline.json')) == build()
    except OSError:
        current = False
    if not current:
        fail('offline: offline.json is out of date; run py/gen_offline.py')


def main():
    for check in (check_div_balance, check_overlay_counts,
                  check_related_bidirectional, check_people_anchors,
                  check_home_count, check_menu_consistency,
                  check_preload_versions, check_language_coverage, check_old_addresses, check_metadata, check_structure, check_illustrations, check_events, check_citations, check_offline):
        check()
    if failures:
        print(f'PREFLIGHT FAILED — {len(failures)} problem(s):')
        for msg in failures:
            print(f'  ✗ {msg}')
        sys.exit(1)
    print('Preflight clean: divs balanced, overlays aligned, related links '
          'bidirectional, anchors resolve, counts agree, menus consistent, '
          'preload versions match, every page built and current in every language, '
          'no old address lost, titles, authors, and dates in place, headings in order, '
          'every illustration described, every event listed, every guideline citable, offline list current.')


if __name__ == '__main__':
    main()
