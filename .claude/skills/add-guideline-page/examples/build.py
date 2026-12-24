"""EXAMPLE from the batch that added Trust Calibration through Variable Rewards (12/17/26).
Copy to the scratchpad, replace the content and the per-page tables, and rerun.
Add the four new pages and wire them into the site. Idempotent where practical."""
import re, glob, os, sys, json
SITE = "/Users/patrickneeman/Claude/UX Guidelines"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import PAGES

os.chdir(SITE)
ARROW_REF = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>'
ARROW_CARD = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>'

AFTER = {'trust-calibration': 'explainability', 'algorithm-aversion': 'automation-bias', 'psychological-reactance': 'nudge-theory',
         'scarcity-effect': 'social-proof', 'hyperbolic-discounting': 'ambiguity-effect', 'mere-exposure-effect': 'aesthetic-usability-effect',
         'variable-rewards': 'hook-model'}
TYPE = {'trust-calibration': 'Chat', 'algorithm-aversion': 'Chat', 'psychological-reactance': 'Flows', 'scarcity-effect': 'Landing Pages',
        'hyperbolic-discounting': 'Flows', 'mere-exposure-effect': 'Landing Pages', 'variable-rewards': 'Flows'}
HOME_TAG = {'trust-calibration': 'Lee and See, 2004', 'algorithm-aversion': 'Dietvorst, Simmons and Massey, 2015', 'psychological-reactance': 'Brehm, 1966',
            'scarcity-effect': 'Worchel, Lee and Adewole, 1975', 'hyperbolic-discounting': 'Ainslie, 1975', 'mere-exposure-effect': 'Zajonc, 1968',
            'variable-rewards': 'Ferster and Skinner, 1957'}
TITLE = {p['slug']: p['title'] for p in PAGES}
strip = lambda h: re.sub(r'<[^>]+>', '', h)


def read(p): return open(p, encoding='utf-8').read()
def write(p, s): open(p, 'w', encoding='utf-8').write(s)


# ---- A. menu links on every page
for f in sorted(glob.glob('*.html')):
    s = read(f); o = s
    for slug, nb in AFTER.items():
        if f'<a href="{slug}.html" class="menu-link' in s:
            continue
        margin-line = re.search(rf'^([ \t]*)<a href="{nb}\.html" class="menu-link(?: active)?">[^<]*</a>\n', s, re.M)
        if not m:
            continue
        s = s[:m.end()] + f'{m.group(1)}<a href="{slug}.html" class="menu-link">{TITLE[slug]}</a>\n' + s[m.end():]
    if s != o:
        write(f, s)

# ---- B. the pages
T = read('decision-fatigue.html')
OLD_HEAD_TITLE = 'Decision Fatigue: Why Choices Get Worse as They Pile Up'
OLD_DESC = re.search(r'<meta name="description" content="([^"]*)"', T).group(1)
head_end = T.index('<header>')
foot = T[T.index('<footer>'):]


def card_html(i, c, ai=False):
    num = f'{i:02d} / 10'
    rel = ''
    if c['rel']:
        rel = '\n      <div class="related"><span class="related-label">Related</span>' + ''.join(
            f'<a href="{r}.html">{TITLE.get(r) or title_of(r)}</a>' for r in c['rel']) + '</div>'
    meta = ''.join(f'\n      <div><div class="label">{k}</div><div class="value">{v}</div></div>' for k, v in c['meta'])
    demo = f'    <div class="demo"><div class="shape-drawing"><svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">{c["svg"]}</svg></div></div>\n'
    tag = '<span class="tag ai-tag">✦ AI Era</span>' if ai else f'<span class="tag">{c["tag"]}</span>'
    header = (f'    <div class="card-header">\n      {tag}\n      <span class="card-number">{num}</span>\n'
              f'      <h3>{c["h"]}</h3>\n      <p class="desc">{c["desc"]}</p>\n    </div>\n')
    body = (demo + header) if ai else (header + demo)
    return (f'  <!-- {i}. {strip(c["h"])} -->\n  <article class="card">\n{body}'
            f'    <div class="meta">{meta}{rel}\n    </div>\n  </article>\n')


_titles = None
def title_of(slug):
    global _titles
    if _titles is None:
        idx = read('index.html')
        _titles = dict(re.findall(r'<a href="([a-z0-9-]+)\.html" class="menu-link(?: active)?">([^<]+)</a>', idx))
    return _titles[slug + '.html'] if slug + '.html' in _titles else _titles[slug]


def page_html(p):
    slug = p['slug']
    desc = strip(p['subtitle'])
    he = T.index('</head>')
    h = T[:he]
    h = h.replace(OLD_HEAD_TITLE, p['head_title']).replace(OLD_DESC, desc)
    h = h.replace('"name": "Shape Choices"', f'"name": "{p["section"]}"')
    for loc in ('es/fatiga-de-decision', 'de/entscheidungsmudigkeit', 'fr/fatigue-decisionnelle'):
        h = h.replace(loc + '.html', loc[:3] + slug + '.html')
    h = h.replace('decision-fatigue', slug)
    assert 'Decision Fatigue' not in h and OLD_DESC not in h, slug
    menu = T[he:head_end]
    menu = menu.replace('<a href="decision-fatigue.html" class="menu-link active">', '<a href="decision-fatigue.html" class="menu-link">')
    menu = menu.replace(f'<a href="{slug}.html" class="menu-link">', f'<a href="{slug}.html" class="menu-link active">')
    assert menu.count('menu-link active') == 1, slug
    h = h + menu
    lm = ''.join(f'\n      <div><div class="label">{k}</div><div class="value">{v}</div></div>' for k, v in p['law_meta'])
    li = lambda xs: ''.join(f'\n      <li>{x}</li>' for x in xs)
    body = f'''<header>
  <h1><em>{p['title']}</em></h1>
  <p class="tagline">{p['tagline']}</p>
  <p class="subtitle">{p['subtitle']}</p>
</header>
<main>
<section class="law-feature">
  <div class="law-origin">
    <h2 class="feature-label">Origin</h2>
    <p class="body-text">{p['origin'][0]}</p>
    <p class="body-text">{p['origin'][1]}</p>
  </div>
  <div class="law-content">
    <h2 class="feature-label">{p['feature']}</h2>
    <p class="body-text law-desc">{p['law']}</p>
    <div class="law-meta">{lm}
    </div>
  </div>
</section>
<section class="apply-feature">
  <div class="apply-when">
    <h2 class="feature-label">When to Use</h2>
    <ul class="apply-list">{li(p['when'])}
    </ul>
  </div>
  <div class="apply-how">
    <h2 class="feature-label">How to Use</h2>
    <ul class="apply-list">{li(p['how'])}
    </ul>
  </div>
</section>


<div class="grid">
<h2 class="visually-hidden examples-head">Examples</h2>

'''
    for i, c in enumerate(p['cards'], 1):
        body += card_html(i, c)
    body += f'''
  <div class="ai-divider">
    <span class="spark">✦</span>
    <h2>{p['ai_h']}</h2>
    <p>{p['ai_p']}</p>
  </div>

'''
    for i, c in enumerate(p['ai_cards'], 9):
        body += card_html(i, c, ai=True)
    body += '</div>\n\n<section class="references">\n  <h2 class="references-heading">Further Reading</h2>\n  <div class="reference-groups">\n'
    for label, items in p['refs']:
        body += f'    <div class="reference-group">\n      <h3 class="label reference-source">{label}</h3>\n      <ul class="reference-list">\n'
        for url, t in items:
            body += f'        <li><a href="{url}" target="_blank" rel="noopener"><span class="title">{t}</span>{ARROW_REF}</a></li>\n'
        body += '      </ul>\n    </div>\n'
    body += '  </div>\n</section>\n</main>\n\n'
    f = foot.replace('· Decision Fatigue', '· ' + p['title'])
    return h + body + f


for p in PAGES:
    write(p['slug'] + '.html', page_html(p))

# ---- C. home cards, type groups, count
idx = read('index.html')
for p in PAGES:
    slug = p['slug']
    if f'<a class="card" href="{slug}.html">' in idx:
        continue
    m = re.search(rf'      <a class="card" href="{AFTER[slug]}\.html">.*?\n      </a>\n', idx, re.S)
    card = (f'      <a class="card" href="{slug}.html">\n        <h3>{p["title"]}</h3>\n'
            f'        <p class="desc">{strip(p["tagline"])}</p>\n        <div class="card-footer">\n'
            f'          <span class="tag">{HOME_TAG[slug]}</span>\n'
            f'          <span class="arrow">Read {ARROW_CARD}</span>\n        </div>\n      </a>\n')
    idx = idx[:m.end()] + card + idx[m.end():]


def add_types(s, var):
    m = re.search(rf'{var} = (\[.*?\]);', s)
    groups = json.loads(m.group(1))
    for g in groups:
        for slug, t in TYPE.items():
            if g['label'] == t and slug not in g['slugs']:
                g['slugs'] = sorted(g['slugs'] + [slug])
    return s[:m.start(1)] + json.dumps(groups, ensure_ascii=False) + s[m.end(1):]


idx = add_types(idx, 'var TYPE_GROUPS')
n = len(re.findall(r'<a class="card"', idx[idx.find('<div class="home-main">'):]))
idx = re.sub(r'(<p class="subtitle">A growing library of )\d+', rf'\g<1>{n}', idx)
write('index.html', idx)
tj = read('tokens.js')
write('tokens.js', add_types(tj, 'const MENU_TYPES = window.UX_MENU_TYPES'))
print('home cards:', n)

# ---- D. roadmap, llms groups
rm = read('roadmap.html')
rm = re.sub(r'all \d+ references', f'all {n} references', rm)
rm = re.sub(r'The \d+ law, effect', f'The {n} law, effect', rm)
write('roadmap.html', rm)
ll = read('py/gen_llms.py')
for slug, nb in AFTER.items():
    if f"'{slug}'" not in ll:
        ll = ll.replace(f"'{nb}'", f"'{nb}','{slug}'", 1)
write('py/gen_llms.py', ll)

# ---- E. sitemap.html
sm = read('sitemap.html')
SM_AFTER = {'algorithm-aversion': 'alarm-fatigue', 'hyperbolic-discounting': 'human-in-the-loop', 'mere-exposure-effect': 'mental-models',
            'psychological-reactance': 'processing-fluency', 'scarcity-effect': 'satisficing', 'trust-calibration': 'teslers-law', 'variable-rewards': 'uncanny-valley'}
for slug, nb in SM_AFTER.items():
    if f'<li><a href="{slug}.html">' in sm:
        continue
    m = re.search(rf'^([ \t]*)<li><a href="{nb}\.html">[^<]*</a></li>\n', sm, re.M)
    sm = sm[:m.end()] + f'{m.group(1)}<li><a href="{slug}.html">{TITLE[slug]}</a></li>\n' + sm[m.end():]
write('sitemap.html', sm)

# ---- F. by-year
by = read('by-year.html')
YEAR = {'trust-calibration': 2004, 'algorithm-aversion': 2015, 'psychological-reactance': 1966, 'scarcity-effect': 1975,
        'hyperbolic-discounting': 1975, 'mere-exposure-effect': 1968, 'variable-rewards': 1957}
for slug, y in YEAR.items():
    if f'<a href="{slug}.html">' in by:
        continue
    items = list(re.finditer(r'^([ \t]*)<li class="year-item"><span class="year">(\d+)</span><a href="[^"]+">([^<]+)</a></li>\n', by, re.M))
    # insert after the last item that sorts before (year, title)
    prev = [it for it in items if (int(it.group(2)), it.group(3)) < (y, TITLE[slug])]
    line_of = lambda ind: f'{ind}<li class="year-item"><span class="year">{y}</span><a href="{slug}.html">{TITLE[slug]}</a></li>\n'
    it = prev[-1]
    if int(it.group(2)) // 10 == y // 10:
        by = by[:it.end()] + line_of(it.group(1)) + by[it.end():]
    else:  # first in its decade: go before the next item, which must be in the same decade
        nxt = [i for i in items if (int(i.group(2)), i.group(3)) > (y, TITLE[slug])][0]
        assert int(nxt.group(2)) // 10 == y // 10, (slug, nxt.group(2))
        by = by[:nxt.start()] + line_of(nxt.group(1)) + by[nxt.start():]
write('by-year.html', by)

# ---- G. glossary
gl = read('glossary.html')
GL = [('Algorithm Aversion', 'algorithm-aversion', 'The tendency to abandon an algorithm after seeing it make a mistake, even when it outperforms human judgment.'),
      ('Hyperbolic Discounting', 'hyperbolic-discounting', 'Valuing rewards steeply less as they move into the future, so a small reward now beats a larger one later.'),
      ('Mere-Exposure Effect', 'mere-exposure-effect', 'The tendency to like things more simply because they have been seen before.'),
      ('Psychological Reactance', 'psychological-reactance', 'The urge to resist or do the opposite when people feel their freedom to choose is threatened.'),
      ('Scarcity Effect', 'scarcity-effect', 'The tendency to value things more when they seem rare, limited, or about to run out.'),
      ('Trust Calibration', 'trust-calibration', 'Matching how much people trust an automated system to what it can actually do.'),
      ('Variable Rewards', 'variable-rewards', 'Rewards that arrive unpredictably, which drive more persistent behavior than rewards that arrive every time.')]
for term, slug, d in GL:
    if f'>{term}</a></div>' in gl:
        continue
    letter = term[0].lower()
    sec_start = gl.index(f'id="gl-{letter}"')
    sec_end = gl.index('</section>', sec_start)
    items = [m for m in re.finditer(r'^([ \t]*)<div class="glossary-term"><div class="label">(?:<a href="[^"]+">)?([^<]+)(?:</a>)?</div>.*\n', gl[sec_start:sec_end], re.M)]
    prev = [m for m in items if m.group(2).lower() < term.lower()]
    ind = items[0].group(1)
    line = f'{ind}<div class="glossary-term"><div class="label"><a href="{slug}.html">{term}</a></div><p>{d}</p></div>\n'
    pos = sec_start + (prev[-1].end() if prev else items[0].start())
    gl = gl[:pos] + line + gl[pos:]
    # JSON-LD
    names = [m.group(1) for m in re.finditer(r'\{"@type": "DefinedTerm", "name": "([^"]+)"\}', gl)]
    before = [x for x in names if x.lower() < term.lower()]
    anchor = '{"@type": "DefinedTerm", "name": "%s"}' % before[-1]
    gl = gl.replace(anchor, anchor + ', {"@type": "DefinedTerm", "name": "%s"}' % term, 1)
write('glossary.html', gl)

# ---- H. people
pp = read('people.html')
NEW_PEOPLE = [
    ('john-d-lee', 'John D. Lee', 'lee', 'https://experts.news.wisc.edu/experts/john-lee',
     'University of Wisconsin–Madison engineer who studies trust in automation and, with Katrina See, defined trust calibration in 2004.', ['trust-calibration']),
    ('berkeley-dietvorst', 'Berkeley Dietvorst', 'dietvorst', 'https://www.chicagobooth.edu/faculty/directory/d/berkeley-j-dietvorst',
     'Chicago Booth behavioral scientist whose research with Joseph Simmons and Cade Massey named algorithm aversion.', ['algorithm-aversion']),
    ('joseph-simmons', 'Joseph Simmons', 'simmons', 'https://knowledge.wharton.upenn.edu/faculty/joseph-simmons/',
     'Wharton professor of decision making and research methods, and coauthor of the algorithm aversion studies.', ['algorithm-aversion']),
    ('cade-massey', 'Cade Massey', 'massey', 'https://faculty.wharton.upenn.edu/profile/cadem',
     'Wharton professor who studies judgment and people analytics, and coauthor of the algorithm aversion studies.', ['algorithm-aversion']),
    ('jack-brehm', 'Jack Brehm', 'brehm', 'https://spsp.org/awards/heritage-wall-of-fame/brehm',
     'Social psychologist who proposed reactance theory in 1966: people push back when their freedom to choose is threatened.', ['psychological-reactance']),
    ('george-ainslie', 'George Ainslie', 'ainslie', 'https://en.wikipedia.org/wiki/George_Ainslie_(psychologist)',
     'Psychiatrist who showed in 1975 that people discount future rewards hyperbolically, explaining impulsive choices.', ['hyperbolic-discounting']),
    ('shlomo-benartzi', 'Shlomo Benartzi', 'benartzi', 'https://en.wikipedia.org/wiki/Shlomo_Benartzi',
     'Behavioral economist who designed Save More Tomorrow with Richard Thaler, using commitment to raise retirement saving.', ['hyperbolic-discounting']),
    ('robert-zajonc', 'Robert Zajonc', 'zajonc', 'https://en.wikipedia.org/wiki/Robert_Zajonc',
     'Social psychologist who showed in 1968 that repeated exposure alone makes people like things more.', ['mere-exposure-effect']),
    ('charles-ferster', 'Charles Ferster', 'ferster', 'https://en.wikipedia.org/wiki/Charles_Ferster',
     'Behavioral psychologist who, with B. F. Skinner, catalogued schedules of reinforcement in 1957.', ['variable-rewards']),
    ('b-f-skinner', 'B. F. Skinner', 'skinner', 'https://en.wikipedia.org/wiki/B._F._Skinner',
     'Behaviorist whose research on reinforcement showed that unpredictable rewards drive the most persistent behavior.', ['variable-rewards']),
]
for pid, name, sur, url, bio, where in NEW_PEOPLE:
    if f'id="p-{pid}"' in pp:
        continue
    letter = sur[0]
    sec_start = pp.index(f'id="pp-{letter}"')
    sec_end = pp.index('</section>', sec_start)
    items = list(re.finditer(r'^([ \t]*)<div class="person-entry" id="p-([a-z-]+)"><div class="label"><a [^>]*>([^<]+)</a>.*\n', pp[sec_start:sec_end], re.M))
    import unicodedata
    surname = lambda full: unicodedata.normalize('NFKD', full.split()[-1].lower()).encode('ascii', 'ignore').decode()
    prev = [m for m in items if surname(m.group(3)) < sur]
    ind = items[0].group(1)
    w = ' · '.join(f'<a href="{s}.html">{TITLE[s]}</a>' for s in where)
    line = (f'{ind}<div class="person-entry" id="p-{pid}"><div class="label"><a href="{url}" target="_blank" rel="noopener">{name}</a></div>'
            f'<p>{bio}</p><p class="where">Appears in {w}</p></div>\n')
    pos = sec_start + (prev[-1].end() if prev else items[0].start())
    pp = pp[:pos] + line + pp[pos:]
ADD_WHERE = {'robert-cialdini': 'scarcity-effect', 'richard-thaler': 'hyperbolic-discounting', 'nir-eyal': 'variable-rewards'}
for pid, slug in ADD_WHERE.items():
    m = re.search(rf'(<div class="person-entry" id="p-{pid}">.*?<p class="where">Appears in .*?)(</p></div>)', pp)
    if f'href="{slug}.html"' in m.group(1):
        continue
    pp = pp[:m.end(1)] + f' · <a href="{slug}.html">{TITLE[slug]}</a>' + pp[m.end(1):]
write('people.html', pp)

# ---- I. return chips for related links
for p in PAGES:
    for c in p['cards'] + p['ai_cards']:
        for r in c['rel']:
            if r in TITLE:
                continue  # between new pages: both sides are in content
            f = r + '.html'
            s = read(f)
            chip = f'<a href="{p["slug"]}.html">{p["title"]}</a>'
            rel_divs = list(re.finditer(r'<div class="related"><span class="related-label">Related</span>(.*?)</div>', s))
            if any(f'href="{p["slug"]}.html"' in d.group(0) for d in rel_divs):
                continue
            if rel_divs:
                d = min(rel_divs, key=lambda d: d.group(1).count('<a '))
                s = s[:d.end(1)] + chip + s[d.end(1):]
            else:
                m = re.search(r'(<article class="card">.*?<div class="meta">.*?)(\n    </div>\n  </article>)', s, re.S)
                s = s[:m.end(1)] + f'\n      <div class="related"><span class="related-label">Related</span>{chip}</div>' + s[m.end(1):]
            write(f, s)
print('done')
