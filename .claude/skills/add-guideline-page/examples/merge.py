"""EXAMPLE from the batch that added Goal-Gradient Effect through Stimulus-Response Compatibility (12/23/26).
Copy to the scratchpad, replace the content and the per-page tables, and rerun.
Merge the translations: i18n.js TITLES/HEAD, and realign the shared overlays."""
import json, re, subprocess, os, sys
SITE = "/Users/patrickneeman/Claude/UX Guidelines"
SP = os.path.dirname(os.path.abspath(__file__))  # folder holding content.py, src_old/ and tr/
GIT = '/Applications/Xcode.app/Contents/Developer/usr/bin/git'
LANGS = ['fr', 'de', 'es', 'ja', 'zh', 'sv', 'ko']
os.chdir(SITE)
sys.path.insert(0, SP)
from content import PAGES
SLUGS = [p['slug'] for p in PAGES]
EN_TITLE = {p['slug']: p['title'] for p in PAGES}
AFTER_TITLE = {'goal-gradient-effect': 'Endowed Progress Effect', 'spacing-effect': 'Goal-Gradient Effect', 'self-determination-theory': 'Fogg Behavior Model', 'flow': 'Zeigarnik Effect', 'stimulus-response-compatibility': 'Steering Law'}
strip = lambda h: re.sub(r'<[^>]+>', '', h)
X = {l: json.load(open(f'{SP}/tr/extras_{l}.json')) for l in LANGS}
OV = {(l, s): json.load(open(f'i18n/{l}/{s}.json')) for l in LANGS for s in SLUGS}
OLD = int(re.search(r'library of (\d+)', subprocess.run([GIT, 'show', 'HEAD:index.html'], capture_output=True, text=True).stdout).group(1))
NEW = int(re.search(r'library of (\d+)', open('index.html').read()).group(1))

# ---- i18n.js
js = open('i18n.js', encoding='utf-8').read()
for s in SLUGS:
    t = EN_TITLE[s]
    if f'\n    "{t}": [' in js:
        continue
    row = f'    "{t}": [' + ', '.join(json.dumps(X[l]['titles'][s], ensure_ascii=False) for l in LANGS) + '],\n'
    m = re.search(rf'^    "{re.escape(AFTER_TITLE[s])}": \[.*\n', js, re.M)
    js = js[:m.end()] + row + js[m.end():]
heads = ''
for s in SLUGS:
    if f'\n    "{s}": {{ tag: {{' in js:
        continue
    tag = ', '.join(f'{l}: {json.dumps(strip(OV[l, s]["header .tagline"][0]), ensure_ascii=False)}' for l in LANGS)
    sub = ',\n'.join(f'      {l}: {json.dumps(strip(OV[l, s]["header .subtitle"][0]), ensure_ascii=False)}' for l in LANGS)
    heads += f'    "{s}": {{ tag: {{\n      {tag} }}, sub: {{\n{sub} }} }},\n'
if heads:
    m = re.search(r'^    "cognitive-models-of-information-retrieval": \{ tag: \{.*?\} \},\n', js, re.M | re.S)
    js = js[:m.end()] + heads + js[m.end():]
m = re.search(r'"index": \{ sub: \{(.*?)\} \}', js, re.S)
js = js[:m.start(1)] + m.group(1).replace(str(OLD), str(NEW)) + js[m.end(1):]
open('i18n.js', 'w', encoding='utf-8').write(js)

# localized titles for every page, from TITLES
body = re.search(r'const TITLES = \{(.*?)\n  \};', js, re.S).group(1)
TT = {k.replace("\\'", "'"): json.loads('[' + v + ']') for k, v in re.findall(r'^\s*"((?:[^"\\]|\\.)*)": \[(.*?)\],?$', body, re.M)}
idx_html = open('index.html').read()
SLUG_TITLE = dict(re.findall(r'<a href="([a-z0-9-]+)\.html" class="menu-link(?: active)?">([^<]+)</a>', idx_html))
def loc_title(slug, l):
    t = SLUG_TITLE[slug]
    return (TT[t] if t in TT else TT[t.replace('’', "'")])[LANGS.index(l)]


def realign(page, l, fill):
    old_src = json.load(open(f'{SP}/src_old/{page}.json'))
    new_src = json.load(open(f'i18n/src/{page}.json'))
    ov = json.load(open(f'i18n/{l}/{page}.json'))
    out = {}
    for key, units in new_src.items():
        olds, oldt = old_src.get(key, []), ov.get(key, [])
        assert len(olds) == len(oldt), (page, l, key, len(olds), len(oldt))
        res, used = [], {}
        for u in units:
            k = used.get(u, 0)
            hits = [i for i, o in enumerate(olds) if o == u]
            if k < len(hits):
                res.append(oldt[hits[k]]); used[u] = k + 1
            else:
                res.append(fill(key, u, olds, oldt))
        out[key] = res
    json.dump(out, open(f'i18n/{l}/{page}.json', 'w'), ensure_ascii=False, indent=1)


for l in LANGS:
    x = X[l]
    def fill_index(key, u, olds, oldt):
        if key == 'header .subtitle':
            return oldt[0].replace(str(OLD), str(NEW))
        if key == '.card h3':
            s = [s for s in SLUGS if EN_TITLE[s] == u][0]; return x['titles'][s]
        if key == '.card .desc':
            s = [s for s in SLUGS if strip(PAGES[SLUGS.index(s)]['tagline']) == u][0]; return strip(OV[l, s]['header .tagline'][0])
        if key == '.card .tag':
            s = [s for s, t in json.load(open(f'{SP}/tr/extras_en.json'))['home_tags'].items() if t == u][0]; return x['home_tags'][s]
        raise KeyError((key, u))
    realign('index', l, fill_index)

    def fill_gl(key, u, olds, oldt):
        if key == '.glossary-term .label':
            m = re.match(r'<a href="([^"]+)">([^<]+)</a>$', u)
            href, text = m.groups()
            for o, t in zip(olds, oldt):       # same term, link added or moved
                if strip(o) == text:
                    return f'<a href="{href}">{strip(t)}</a>'
            return f'<a href="{href}">{x["glossary"][text]["term"]}</a>'
        if key == '.glossary-term p':
            en = json.load(open(f'{SP}/tr/extras_en.json'))['glossary']
            term = [k for k, v in en.items() if v['def'] == u][0]
            return x['glossary'][term]['def']
        raise KeyError((key, u))
    realign('glossary', l, fill_gl)

    prefix = None
    def fill_pp(key, u, olds, oldt):
        global prefix
        if key == '.person-entry .label':
            return u
        if key == '.person-entry p' and u.startswith('Appears in '):
            key = '.person-entry .where'
        elif key == '.person-entry p':
            en = json.load(open(f'{SP}/tr/extras_en.json'))['people']
            pid = [k for k, v in en.items() if v == u][0]
            return x['people'][pid]
        if key == '.person-entry .where':
            for o, t in zip(olds, oldt):        # an existing line with links appended
                if u.startswith(o):
                    extra = re.findall(r'<a href="([a-z0-9-]+)\.html">', u[len(o):])
                    return t + ''.join(f' · <a href="{s}.html">{loc_title(s, l)}</a>' for s in extra)
            pre = next(t[:t.index('<a ')] for o, t in zip(olds, oldt) if o.startswith('Appears in '))
            links = re.findall(r'<a href="([a-z0-9-]+)\.html">', u)
            return pre + ' · '.join(f'<a href="{s}.html">{loc_title(s, l)}</a>' for s in links)
        raise KeyError((key, u))
    realign('people', l, fill_pp)

    def fill_sm(key, u, olds, oldt):
        if key == '.sitemap-list a':
            s = [s for s in SLUGS if EN_TITLE[s] == u][0]; return x['titles'][s]
        raise KeyError((key, u))
    realign('sitemap', l, fill_sm)

    # by-year: positional titles in page order, not in the source units
    old_by = subprocess.run([GIT, 'show', 'HEAD:by-year.html'], capture_output=True, text=True).stdout
    pat = r'<li class="year-item"><span class="year">\d+</span><a href="([a-z0-9-]+)\.html">'
    old_order = re.findall(pat, old_by)
    new_order = re.findall(pat, open('by-year.html').read())
    ov = json.load(open(f'i18n/{l}/by-year.json'))
    old_tr = dict(zip(old_order, ov['.year-item a']))
    assert len(old_order) == len(ov['.year-item a'])
    ov['.year-item a'] = [old_tr[s] if s in old_tr else loc_title(s, l) for s in new_order]
    json.dump(ov, open(f'i18n/{l}/by-year.json', 'w'), ensure_ascii=False, indent=1)
print('merged', OLD, '->', NEW)

# ---- descriptions of the drawings
EN = json.load(open(f'{SP}/tr/extras_en.json'))['alts']
for s in SLUGS:
    rows = []
    for i, e in enumerate(EN[s]):
        row = {'card': e['card'], 'en': e['text']}
        for l in ['fr', 'de', 'sv', 'es', 'ja', 'zh', 'ko']:
            row[l] = X[l]['alts'][s][i]['text']
        rows.append('  ' + json.dumps(row, ensure_ascii=False))
    open(f'py/alts/{s}.json', 'w', encoding='utf-8').write('[\n' + ',\n'.join(rows) + '\n]\n')
print('alts done')
