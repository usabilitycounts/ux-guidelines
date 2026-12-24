"""Localized URL slugs for the language paths.

French, German, Spanish, and Swedish pages get slugs derived from their translated
titles (/fr/loi-de-fitts.html); Japanese, Chinese, and Korean keep the English slug
under their prefix. The map is embedded into tokens.js, written into
.htaccess, and used by the sitemap, hreflang, and share-stub generators so
every surface agrees on the same address for a page.
"""
import html
import os
import re
import unicodedata

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['fr', 'de', 'es', 'ja', 'zh', 'sv', 'ko']
TRANSLATED = ['fr', 'de', 'es', 'sv']
IDX = {'fr': 0, 'de': 1, 'es': 2, 'ja': 3, 'zh': 4, 'sv': 5, 'ko': 6}


def slugify(title):
    t = title.replace('ß', 'ss').replace('’', '-').replace("'", '-')
    t = unicodedata.normalize('NFKD', t)
    t = ''.join(ch for ch in t if not unicodedata.combining(ch)).lower()
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return t


def titles_table():
    s = open(f'{SITE}/i18n.js').read()
    m = re.search(r'const TITLES = \{(.*?)\n  \};', s, re.DOTALL)
    table = {}
    for row in re.finditer(r'"([^"]+)": \[([^\]]+)\]', m.group(1)):
        table[row.group(1).replace('’', "'")] = re.findall(r'"([^"]*)"', row.group(2))
    return table


def en_titles():
    """en slug -> English title, from the hamburger menu (every public page)."""
    menu = open(f'{SITE}/index.html').read()
    out = {}
    for slug, t in re.findall(r'<a href="([a-z0-9-]+)\.html" class="menu-link">([^<]+)</a>', menu):
        out[slug] = html.unescape(t).replace('’', "'")
    return out


def build():
    """{lang: {en_slug: local_slug}} for every public page; index maps to ''."""
    tit = titles_table()
    slugs = {lang: {} for lang in LANGS}
    for en, title in en_titles().items():
        row = tit.get(title)
        for lang in LANGS:
            if lang in TRANSLATED and row and row[IDX[lang]]:
                slugs[lang][en] = slugify(row[IDX[lang]]) or en
            else:
                slugs[lang][en] = en
    for lang in LANGS:
        vals = list(slugs[lang].values())
        dupes = {v for v in vals if vals.count(v) > 1}
        assert not dupes, (lang, dupes)
    return slugs


def local_file(slugs, lang, en_file):
    """'fitts-law.html' -> 'loi-de-fitts.html' for fr; '' stays ''."""
    if not en_file or en_file == 'index.html':
        return '' if not en_file else 'index.html'
    en = en_file[:-5]
    return slugs[lang].get(en, en) + '.html'


# Names pages used to have. Their addresses redirect to today's page in every
# language; add the old name here whenever a page is renamed. (check.py stops a
# deploy that would leave an address from an earlier sitemap leading nowhere.)
MOVED = {
    'aesthetic-usability': 'aesthetic-usability-effect',
    'cognitive-load': 'cognitive-load-theory',
    'contour': 'contour-bias',
    'conways': 'conways-law',
    'dataviz': 'data-visualization',
    'doherty': 'doherty-threshold',
    'eye-scanning': 'eye-scanning-patterns',
    'fitts': 'fitts-law',
    'fogg-behavior': 'fogg-behavior-model',
    'galls': 'galls-law',
    'gestalt': 'gestalt-principles',
    'goodharts': 'goodharts-law',
    'grid': 'grid-and-hierarchy',
    'gutenberg': 'gutenberg-principle',
    'hicks': 'hicks-law',
    'hofstadters': 'hofstadters-law',
    'hook': 'hook-model',
    'icons': 'universal-icons',
    'ikea': 'ikea-effect',
    'jakobs': 'jakobs-law',
    'millers': 'millers-law',
    'navigation': 'navigation-patterns',
    'nielsen': 'nielsens-heuristics',
    'nielsens': 'nielsens-heuristics',
    'norman': 'normans-principles',
    'normans': 'normans-principles',
    'pareto': 'pareto-principle',
    'peak-end': 'peak-end-rule',
    'postels': 'postels-law',
    'rams': 'rams-principles',
    'serial-position': 'serial-position-effect',
    'shneiderman': 'shneiderman-eight-golden-rules',
    'steering': 'steering-law',
    'teslers': 'teslers-law',
    'tognazzini': 'tognazzinis-first-principles',
    'tognazzinis-first': 'tognazzinis-first-principles',
    'uncanny': 'uncanny-valley',
    'von-restorff': 'von-restorff-effect',
    'wcag': 'wcag-pour',
    'weber-fechner': 'weber-fechner-law',
    'yerkes-dodson': 'yerkes-dodson-law',
    'zeigarnik': 'zeigarnik-effect',
    'privacy': 'privacy-policy',
    'gall': 'galls-law',
    'power-law': 'power-law-of-practice',
    'tesler': 'teslers-law',
    'ui-tenets-and-traps': 'nielsens-heuristics',   # removed page, sent to the closest one
}
MOVED_LOCAL = {   # retired translated names
    'fr/confidentialite': 'privacy-policy', 'de/datenschutz': 'privacy-policy',
    'es/privacidad': 'privacy-policy', 'sv/integritet': 'privacy-policy',
    'fr/principes-et-pieges-de-l-ui': 'nielsens-heuristics', 'de/ui-grundsatze-und-fallen': 'nielsens-heuristics',
    'es/principios-y-trampas-de-la-ui': 'nielsens-heuristics',
}


def moved(slugs):
    """[(old path, today's path)] for every retired name in every language."""
    out = [(f'{old}.html', f'{new}.html') for old, new in sorted(MOVED.items())]
    out += [(f'{lang}/{old}.html', f'{lang}/{slugs[lang].get(new, new)}.html') for lang in LANGS for old, new in sorted(MOVED.items())]
    out += [(f'{old}.html', f'{old[:2]}/{slugs[old[:2]].get(new, new)}.html') for old, new in sorted(MOVED_LOCAL.items())]
    return out
