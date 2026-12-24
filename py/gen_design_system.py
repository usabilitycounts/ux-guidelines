"""The body of admin/design-system.html, for gen_admin.py to put in the admin shell.

Colors, type sizes, and spacing are read from tokens.css, and the components on the
page are the site's own classes, so what it shows is what the site has.
"""
import html
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEMES = ['Light', 'Dark', 'Beige', 'Blue']

COLORS = [
    ('Surfaces', [
        ('--bg', 'Page background, and cards'), ('--surface', 'Panels, the search field, and chips'),
        ('--surface-2', 'The search field in use, and the bar on a frame'), ('--demo-bg', 'Hover'),
        ('--border', 'Every hairline'), ('--topnav-bg', 'The top bar'),
        ('--header-grad', 'Top of the header, fading to the page background')]),
    ('Text', [
        ('--text-primary', 'Headings, links, and controls'), ('--text-secondary', 'Body copy and labels'),
        ('--text-faint', 'Placeholders and list markers'), ('--text-inverse', 'Text on a filled control'),
        ('--ink-fill', 'The filled control itself: the current tab, link, or option')]),
    ('Illustrations', [
        ('--il-accent', 'The one accent: what the drawing is about'), ('--skel', 'Default skeleton'),
        ('--skel-strong', 'Headings and filled buttons'), ('--skel-emphasis', 'The main action')]),
]

CSS = '''  .design-system > section > h3 { font-size: var(--fs-body); font-weight: 600; margin: 32px 0 4px; }
  .design-system > section > h2 + p + h3 { margin-top: 20px; }
  .design-system > section > h3 + p { margin: 0 0 14px; }
  .design-system > section > h3 + ul { margin-top: 12px; }
  .design-system code { font-family: var(--font-mono); font-size: 0.86em; color: var(--text-primary); background: var(--surface-2); padding: 1px 5px; border-radius: 4px; overflow-wrap: anywhere; }
  .design-system pre { margin: 12px 0 0; padding: 16px 20px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow-x: auto; }
  .design-system pre code { background: none; padding: 0; font-size: 0.8125rem; line-height: 1.6; overflow-wrap: normal; }
  .design-box { padding: 24px; border: 1px solid var(--border); border-radius: 12px; }
  .design-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
  .design-spec { font-size: var(--fs-tag); color: var(--text-secondary); }
  /* colors: a name, its use, and one block for each theme */
  .design-colors { list-style: none; margin: 0; padding: 0; }
  .design-colors li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 8px 32px; align-items: center; padding: 14px 0; border-top: 1px solid var(--border); }
  .design-colors li > span { color: var(--text-secondary); }
  .design-colors li > span code { display: table; margin-bottom: 4px; }
  .design-swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .design-swatches i { display: flex; align-items: flex-end; height: 64px; padding: 6px 8px; border-radius: 8px; box-shadow: inset 0 0 0 1px rgba(128, 128, 128, 0.35); font-style: normal; font-size: var(--fs-tag); line-height: 1.3; }
  /* type: the style itself, then what sets it */
  .design-type { list-style: none; margin: 0; padding: 0; }
  .design-type li { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 6px 32px; align-items: baseline; padding: 18px 0; border-top: 1px solid var(--border); }
  .design-type li > span:last-child { color: var(--text-secondary); }
  .design-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); gap: 20px 24px; }
  .design-grid .demo, .design-single .demo { margin: 0 0 8px; }
  .design-grid .demo { padding: 46px 20px 18px; justify-content: center; }
  .design-grid .demo > * { flex: 0 0 auto; }
  .design-single { max-width: 420px; }
  .design-system .grid { padding: 0; grid-template-columns: minmax(0, 420px); }
  .design-steps { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 14px 20px; align-items: center; }
  .design-steps > span { color: var(--text-secondary); }
  .design-steps i { display: block; border-radius: 2px; }
  .design-icons span { display: inline-flex; align-items: center; gap: 8px; color: var(--text-secondary); }
  .design-icons svg { width: 22px; height: 22px; color: var(--text-primary); }
  .design-motion i { display: block; width: 28px; height: 28px; border-radius: 6px; background: var(--il-accent); }
  .design-motion svg { display: block; width: 120px; height: 28px; }
  .design-motion p { margin: 14px 0 0; }
  @media (prefers-reduced-motion: no-preference) {
    .design-motion .motion-fade { animation: fade-in 0.6s ease infinite alternate; }
    .design-motion .motion-pulse { animation: pulse 1.6s ease-in-out infinite; }
    .design-motion .motion-dash { stroke-dasharray: 160; stroke-dashoffset: 160; animation: dash 2s ease infinite; }
  }
  @media (max-width: 600px) {
    .design-colors li, .design-type li { grid-template-columns: minmax(0, 1fr); }
    .design-box { padding: 20px 16px; }
    .design-steps { grid-template-columns: minmax(0, 1fr); gap: 6px; }
    .design-steps > div { margin-bottom: 12px; }
  }
  /* skeleton kit: drawn on this page only */
  .design-kit i { display: block; font-style: normal; flex: none; }
  .design-kit .bar { height: 6px; border-radius: 2px; background: var(--skel); }
  .design-kit .flex { display: flex; align-items: center; gap: 10px; }
  .design-kit .stack { display: flex; flex-direction: column; gap: 8px; }
  .design-kit .grow { flex: 1; min-width: 0; }
  .design-kit .dot4 { width: 4px; height: 4px; border-radius: 50%; background: var(--skel); }
  .design-kit .button { width: 64px; height: 22px; border-radius: 4px; background: var(--skel); }
  .design-kit .button.main { background: var(--skel-emphasis); }
  .design-kit .input { height: 24px; border: 1.5px solid var(--skel); border-radius: 4px; }
  .design-kit .check, .design-kit .radio { width: 14px; height: 14px; border: 1.5px solid var(--skel); border-radius: 3px; }
  .design-kit .radio { border-radius: 50%; }
  .design-kit .toggle { width: 26px; height: 14px; border-radius: 7px; background: var(--skel); padding: 2px; }
  .design-kit .toggle::after { content: ''; display: block; width: 10px; height: 10px; margin-left: auto; border-radius: 50%; background: var(--bg); }
  .design-kit .tabs { display: flex; gap: 14px; padding-bottom: 8px; border-bottom: 1.5px solid var(--skel); }
  .design-kit .avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--skel); }
  .design-kit .icon { width: 16px; height: 16px; border-radius: 3px; background: var(--skel); }
  .design-kit .thumb { width: 56px; height: 56px; border-radius: 4px; background: var(--skel); }
  .design-kit .pill { width: 48px; height: 14px; border-radius: 7px; background: var(--skel-fill-strong); }
  .design-kit .badge { width: 14px; height: 14px; border-radius: 50%; background: var(--skel-emphasis); }
  .design-kit .panel { padding: 10px; border-radius: 4px; background: var(--skel-fill-med); }
  .design-kit .side { width: 44px; align-self: stretch; border-radius: 4px; background: var(--skel-fill-med); }
  .design-kit .cells { display: grid; grid-template-columns: 1.4fr 1fr 1fr 0.6fr; gap: 10px; }
  .design-kit .bars { display: flex; align-items: flex-end; gap: 6px; height: 56px; }
  .design-kit .bars i { flex: 1; border-radius: 2px 2px 0 0; background: var(--skel); }
  .design-kit .bars i.is-highlighted { background: var(--il-accent); }
  @media (max-width: 600px) {
    .design-grid.design-kit { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; }
    .design-grid.design-kit .demo { padding: 40px 12px 12px; }
    .design-kit .flex { gap: 6px; }
  }
'''


def themes():
    """{'Light': {'--bg': '#ffffff', ...}, 'Dark': ...}, each theme on top of Light."""
    css = re.sub(r'/\*.*?\*/', '', open(f'{SITE}/tokens.css', encoding='utf-8').read(), flags=re.S)
    out = {}
    for t in THEMES:
        sel = ':root' if t == 'Light' else f':root.{t.lower()}'
        own = {}
        for block in re.findall(rf'(?:^|\}})\s*{re.escape(sel)}\s*\{{([^}}]*)\}}', css):
            own.update({k: v.strip() for k, v in re.findall(r'(--[a-z0-9-]+)\s*:\s*([^;]+);', block)})
        out[t] = {**out.get('Light', {}), **own}
    return out


def on(color):
    """Black or white, whichever reads better on this color."""
    v = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lum = sum(w * (c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4) for w, c in zip((.2126, .7152, .0722), v))
    return '#000000' if lum > .179 else '#ffffff'


def px(v):
    """'1.3125rem' -> '21px'; 'clamp(2.25rem, 5vw, 4rem)' -> '36px to 64px'."""
    n = [f'{float(x) * 16:g}px' for x in re.findall(r'([\d.]+)rem', v)]
    return ' to '.join(n)


def code(s):
    return f'<pre><code>{html.escape(s.strip(), quote=False)}</code></pre>'


def icon(name, paths):
    return f'<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths}</svg>{name}</span>'


def bullets(items):
    return '<ul class="admin-list">\n' + ''.join(f'    <li><strong>{h}.</strong> {b}</li>\n' for h, b in items) + '  </ul>'


def bars(*heights, hot=None):
    return '<div class="bars">' + ''.join(f'<i{" class=is-highlighted" if i == hot else ""} style="height:{h}%"></i>' for i, h in enumerate(heights)) + '</div>'


def bar(w, extra=''):
    return f'<i class="bar" style="width:{w}{extra}"></i>'


FRAME_SVG = '''<svg viewBox="0 0 760 475" xmlns="http://www.w3.org/2000/svg" width="760" height="475">
  <rect x="1" y="1" width="758" height="473" rx="14" fill="#ffffff" stroke="#e2e2e2" stroke-width="1.5"/>
  <path d="M1 15 A 14 14 0 0 1 15 1 L 745 1 A 14 14 0 0 1 759 15 L 759 56 L 1 56 Z" fill="#ececec"/>
  <line x1="1" y1="56" x2="759" y2="56" stroke="#e2e2e2" stroke-width="1.5"/>
  <circle cx="32" cy="28" r="6.5" fill="#9a9a9a"/>
  <circle cx="56" cy="28" r="6.5" fill="#9a9a9a"/>
  <circle cx="80" cy="28" r="6.5" fill="#9a9a9a"/>
  <rect x="104" y="22" width="635" height="13" rx="6.5" fill="#6b6b6b" fill-opacity="0.22"/>
</svg>'''


def sections():
    """[(heading, html)]"""
    T = themes()
    L = T['Light']

    colors = '<p>Every color is a token with a value for each theme, so a component that uses tokens works in all four.</p>'
    for group, rows in COLORS:
        colors += f'\n  <h3>{group}</h3>\n  <ul class="design-colors">\n'
        for var, use in rows:
            chips = ''.join(f'<i style="background:{T[t][var]};color:{on(T[t][var])}">{t}<br>{T[t][var]}</i>' for t in THEMES)
            colors += f'    <li><span><code>{var}</code>{use}</span><span class="design-swatches">{chips}</span></li>\n'
        colors += '  </ul>'

    def style(sample, css, what, spec):
        look = f' style="{css}"' if css else ''
        return f'    <li><span{look}>{sample}</span><span>{what}<br><span class="design-spec">{spec}</span></span></li>\n'
    tight = 'letter-spacing:-1px;color:var(--text-primary)'
    kinds = (
        style('Page title', f'font-size:var(--fs-h1);font-weight:700;line-height:var(--lh-tight);{tight}', 'The h1 on every page', f'<code>--fs-h1</code> {px(L["--fs-h1"])}, bold')
        + style('<span class="law-formula-eq">RT = a + b · log₂(n + 1)</span>', '', 'The formula at the top of a law', f'<code>.law-formula-eq</code> {float(L["--fs-body"][:-3]) * 32:g}px, regular')
        + style('Section heading', f'font-size:var(--fs-h2);font-weight:600;{tight}', 'Every h2', f'<code>--fs-h2</code> {px(L["--fs-h2"])}, semibold')
        + style('Tagline', 'font-size:var(--fs-h2);font-weight:500;color:var(--text-primary)', 'The line under a page title', f'<code>--fs-h2</code> {px(L["--fs-h2"])}, medium')
        + style('Card title', f'font-size:var(--fs-h3);font-weight:600;{tight}', 'Every h3', f'<code>--fs-h3</code> {px(L["--fs-h3"])}, semibold')
        + style('Body copy, labels, links, and controls all share one size. Weight and color tell them apart.', 'font-size:var(--fs-body);color:var(--text-secondary)', 'Everything else', f'<code>--fs-body</code> {px(L["--fs-body"])}, regular')
        + style('Tags and captions', 'font-size:var(--fs-tag);font-weight:500;color:var(--text-secondary)', 'Tags, related links, and result details', f'<code>--fs-tag</code> {px(L["--fs-tag"])}, medium'))
    kind = f'''<p>Helvetica Neue throughout, in sentence case for text and title case for names. Headings are set 1px tighter.</p>
  <ul class="design-type" style="margin-top:20px">
{kinds}  </ul>
  <h3>Line height</h3>
  <p><code>--lh-tight</code> is {L["--lh-tight"]}, for page titles. <code>--lh-base</code> is {L["--lh-base"]}, for the rest.</p>'''

    parts = f'''<p>These are the site’s own classes, so they change here when they change there.</p>
  <h3>Card</h3>
  <p>The unit of every guideline page: a drawing, a tag, a title, a description, three facts, and links to related pages. Cards in a row share their row lines through <code>subgrid</code>, so titles and facts line up.</p>
  <div class="grid">
  <article class="card">
    <div class="card-header"><span class="tag">Reduce</span><h3>Fewer Options, Faster Choice</h3><p class="desc">A menu of 4 is faster to use than a menu of 12, even though the 12 might cover more ground.</p></div>
    <div class="demo design-kit" aria-hidden="true"><div class="stack">{bar("60%")}{bar("85%")}{bar("70%")}{bar("45%")}</div></div>
    <div class="meta">
      <div><div class="label">Best for</div><div class="value">Toolbars · Nav menus · Forms</div></div>
      <div><div class="label">Test</div><div class="value">Can two items be combined?</div></div>
      <div><div class="label">Watch for</div><div class="value">Combining beloved features</div></div>
      <div class="related"><span class="related-label">Related</span><a href="/paradox-of-choice.html">Paradox of Choice</a><a href="/visual-search.html">Visual Search</a></div>
    </div>
  </article>
  </div>
  <h3>Tags</h3>
  <p><code>.tag</code> names what a card is about, in one or two words. Always grey.</p>
  <div class="design-box design-row"><span class="tag">Reduce</span><span class="tag">Chunking</span><span class="tag">Defaults</span></div>
  <h3>Buttons</h3>
  <p>One filled button to a view. <code>.btn-save</code> and <code>.btn-cancel</code> are in Settings, and <code>.notebook-cta</code> is the square one on the NotebookLM banner.</p>
  <div class="design-box design-row"><button type="button" class="btn-save">Save</button><button type="button" class="btn-cancel">Cancel</button><span class="notebook-cta">Open in NotebookLM</span></div>
  <h3>Corners</h3>
  <p>Small parts are 3px, controls and cards 8px, fields 10px, and frames 14px.</p>'''

    frames = f'''<p>Illustrations sit in a browser frame, with one accent color on the thing being explained.</p>
  <h3>Frame</h3>
  <p>One div is a whole frame. The bar, dots, and address field are drawn with <code>::before</code> and <code>::after</code>, and it keeps a 16 to 10 shape at any width.</p>
  <div class="design-single"><div class="demo" aria-hidden="true"></div></div>
  {code('<div class="demo"></div>')}
  <h3>Frame as an SVG</h3>
  <p>The same frame for slides, documents, and design tools.</p>
  <div class="design-row"><button type="button" class="btn-save" id="copy-frame">Copy SVG code</button><span class="design-spec" id="copy-frame-status" role="status"></span></div>
  <pre id="frame-code"><code>{html.escape(FRAME_SVG, quote=False)}</code></pre>'''

    def step(token, width, what, tone='--skel', n=1):
        rows = ''.join(f'<i style="height:var({token});width:{w};background:var({tone});margin-top:{6 if k else 0}px"></i>' for k, w in enumerate(width if isinstance(width, tuple) else (width,)))
        return f'<span><code>{token}</code> {L[token]}, {what}</span><div>{rows}</div>'
    def piece(name, body):
        return f'    <div><div class="demo" aria-hidden="true">{body}</div><span class="design-spec">{name}</span></div>\n'
    kit = (
        piece('Navigation', f'<div class="flex">{bar("36px")}{bar("28px")}{bar("32px")}{bar("24px", ";margin-left:auto")}</div>')
        + piece('Breadcrumb', f'<div class="flex">{bar("32px")}<i class="dot4"></i>{bar("42px")}<i class="dot4"></i>{bar("36px")}</div>')
        + piece('Heading and text', f'<div class="stack">{bar("60%", ";height:14px;background:var(--skel-strong)")}{bar("95%")}{bar("80%")}{bar("55%")}</div>')
        + piece('Buttons', '<div class="flex"><i class="button main"></i><i class="button"></i></div>')
        + piece('Field', f'<div class="stack">{bar("30%")}<i class="input"></i></div>')
        + piece('Checkbox, radio, and switch', '<div class="flex"><i class="check"></i><i class="radio"></i><i class="toggle"></i></div>')
        + piece('Tabs', f'<div class="tabs">{bar("36px", ";background:var(--skel-emphasis)")}{bar("36px")}{bar("36px")}</div>')
        + piece('Person and icon', f'<div class="flex"><i class="avatar"></i><div class="stack grow">{bar("50%")}{bar("30%")}</div><i class="icon"></i></div>')
        + piece('Picture and text', f'<div class="flex"><i class="thumb"></i><div class="stack grow">{bar("80%")}{bar("60%")}</div></div>')
        + piece('Tags and count', '<div class="flex"><i class="pill"></i><i class="pill" style="width:60px"></i><i class="badge"></i></div>')
        + piece('Panel', f'<div class="panel stack">{bar("70%")}{bar("50%")}</div>')
        + piece('Sidebar', f'<div class="flex" style="height:72px"><i class="side"></i><div class="stack grow">{bar("90%")}{bar("70%")}{bar("80%")}</div></div>')
        + piece('Table', '<div class="stack">' + ''.join(f'<div class="cells">{"".join(bar(w, ";opacity:.55" if k == 0 else "") for w in ws)}</div>' for k, ws in enumerate([('60%', '50%', '70%', '40%'), ('80%', '60%', '90%', '50%'), ('70%', '70%', '60%', '50%')])) + '</div>')
        + piece('Bar chart', bars(30, 55, 40, 90, 65, 50, hot=3))
        + piece('Line chart', '<svg viewBox="0 0 200 48" fill="none" stroke="var(--skel)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="height:56px"><path d="M2 38 30 30 60 34 90 16 120 24 150 8 198 12"/></svg>'))
    screen = f'''<div class="demo design-kit" aria-hidden="true" style="aspect-ratio:auto;padding:30px 0 0;margin:0"><div style="display:flex;min-height:300px">
    <div class="stack" style="width:44px;padding:16px 14px;gap:14px;background:var(--surface-2)"><i class="icon"></i><i class="icon"></i><i class="icon"></i></div>
    <div class="stack grow" style="padding:18px 22px;gap:16px">
      <div class="flex">{bar("32px")}<i class="dot4"></i>{bar("42px")}<i class="button main" style="margin-left:auto"></i><i class="avatar"></i></div>
      {bar("38%", ";height:14px;background:var(--skel-strong)")}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">{f'<div class="panel stack">{bar("50%")}{bar("70%", ";height:14px")}</div>' * 3}</div>
      {bars(30, 55, 40, 90, 65, 50, 70, 45, hot=3)}
      <div class="stack">{"".join(f'<div class="cells">{bar(a)}{bar(b)}{bar(a)}{bar(b)}</div>' for a, b in (("80%", "60%"), ("65%", "50%")))}</div>
    </div>
  </div></div>'''
    skeletons = f'''<p>Grey shapes stand in for interface text and controls, so the accent is what people notice.</p>
  <h3>Heights</h3>
  <p>Five heights follow the type scale. The stronger the tone, the more important the text.</p>
  <div class="design-box design-steps">
    {step("--skel-h-head", "45%", "headline", "--skel-strong")}
    {step("--skel-h-sub", "35%", "subheading", "--skel-strong")}
    {step("--skel-h-nav", "22%", "navigation and chips")}
    {step("--skel-h-body", ("92%", "78%"), "body lines")}
    {step("--skel-h-caption", "18%", "captions and ticks")}
  </div>
  <h3>Pieces</h3>
  <p>Shapes to draw a screen from, all in the skeleton colors.</p>
  <div class="design-grid design-kit">
{kit}  </div>
  <h3>A whole screen</h3>
  <p>A dashboard made from the pieces above.</p>
  {screen}'''

    layout = f'''<p>Every guideline page has the same parts in the same order.</p>
  {bullets([
      ("Top bar", "60px tall and always in view: menu, site name, search, settings, and help."),
      ("Header", "Bookmark and share buttons, the title, a tagline, and a subtitle, on a soft gradient."),
      ("Law", "The formula if there is one, then where the idea came from beside what it says."),
      ("When and how to use it", "Two short lists, side by side."),
      ("Cards", "Eight or so applied examples, then a band that introduces the AI ones."),
      ("Further reading", "The sources, on a grey ground."),
      ("Footer", "Site links, sister sites, and the date the page last changed.")])}
  <h3>Card grid</h3>
  <p>As many columns as fit at 380px or wider, 24px apart.</p>
  {code(""".grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(380px, 100%), 1fr));
  gap: 24px;
  padding: 40px 32px 60px;
}
.card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 3;   /* title, drawing, and facts line up across the row */
}""")}
  <h3>Widths</h3>
  <p>The side margin is 32px, and 20px on phones. Layouts change at 600px for phones, 800px for side by side columns, and 980px for left navigation.</p>'''

    motion = f'''<p>Movement explains a drawing or shows where something came from. It is off for anyone who asks their device for less motion.</p>
  <div class="design-grid design-motion" style="margin-top:20px">
    <div class="design-box"><i class="motion-fade"></i><p class="design-spec"><code>fade-in</code> Something arrives.</p></div>
    <div class="design-box"><svg viewBox="0 0 120 28" fill="none" stroke="var(--il-accent)" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path class="motion-dash" d="M4 22C30 -6 50 34 76 12S108 8 116 6"/></svg><p class="design-spec"><code>dash</code> A path draws itself.</p></div>
    <div class="design-box"><i class="motion-pulse" style="border-radius:50%"></i><p class="design-spec"><code>pulse</code> Look here.</p></div>
  </div>
  <h3>Speed</h3>
  <p>Hover changes take 0.15 seconds. Panels slide down in 0.28 seconds.</p>'''

    icons = f'''<p>Every interface icon is an inline Lucide SVG with a 2px line in the current text color. Brand marks are the only exception.</p>
  <div class="design-box design-row design-icons" style="margin-top:20px">
    {icon("menu", '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>')}
    {icon("search", '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>')}
    {icon("x", '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>')}
    {icon("bookmark", '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>')}
    {icon("chevron-down", '<path d="m6 9 6 6 6-6"/>')}
    {icon("arrow-up-right", '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>')}
  </div>'''

    theme = f'''<p>Light, Dark, Beige, and Blue are a class on the html element that changes the tokens. Nothing else has to know which one is on.</p>
  {bullets([
      ("Choose", "On the home page, or in Settings. The choice is saved in the browser as <code>ux-theme</code>."),
      ("Load", "A line of script in the head applies it before the page is drawn, so the wrong theme never flashes."),
      ("Check", "Text needs a contrast of 4.5 to 1 in all four. Use <code>--ink-fill</code> behind <code>--text-inverse</code>, never <code>--ink</code>, which stays black in Dark and Blue."),
      ("Resize", "Font Size in Settings scales the whole page from 85 to 130 percent, because every size is in rem.")])}'''

    around = f'''<p>The top bar, panels, and footer come from <code>tokens.js</code>, so pages do not repeat them.</p>
  {bullets([
      ("Menu", "Slides down over the page, with every page grouped by page type or by task. Groups fold up on phones."),
      ("Search", "Opens the same kind of panel, with pages first and sections second. Before anything is typed, it lists bookmarks and the last 10 pages viewed."),
      ("Settings", "Theme, language, font size, and keyboard shortcuts. Nothing changes until Save."),
      ("Left navigation", "For long reference pages. It follows the reader, and becomes a row that swipes on phones."),
      ("Closing", "Every panel closes with its X, with Escape, or by pressing outside it.")])}'''

    access = bullets([
        ("Skip ahead", "A link that appears on the first Tab press jumps past the top bar."),
        ("Describe drawings", "Every illustration has a short description for screen readers, in every language."),
        ("Keep headings in order", "One h1, then h2 for sections and h3 for cards."),
        ("Show focus", "A 2px outline in <code>--purple</code> marks what the keyboard is on."),
        ("Announce results", "Search tells screen readers which result is highlighted.")])
    access = f'<p>These apply to every new page and component.</p>\n  {access}'

    languages = f'''<p>English, French, German, Swedish, Spanish, Japanese, Chinese, and Korean.</p>
  {bullets([
      ("Write", "The English page is the source. Its translations are in <code>i18n</code>, one file for each page and language."),
      ("Build", "<code>py/gen_pages.py</code> makes a finished page for each language, so nothing is translated in the browser as it loads."),
      ("Address", "French, German, Swedish, and Spanish pages have translated addresses. Japanese, Chinese, and Korean pages keep the English ones."),
      ("Leave room", "German and French run longer than English, so let labels wrap and never fix the width of a button.")])}'''

    return [('Choose colors', colors), ('Set type', kind), ('Use components', parts), ('Frame illustrations', frames),
            ('Draw skeletons', skeletons), ('Lay out a page', layout), ('Add motion', motion), ('Pick icons', icons),
            ('Support themes', theme), ('Get around', around), ('Include everyone', access), ('Translate', languages)]


SCRIPT = '''<script>
document.getElementById('copy-frame').addEventListener('click', function () {
  var status = document.getElementById('copy-frame-status');
  navigator.clipboard.writeText(document.getElementById('frame-code').textContent).then(
    function () { status.textContent = 'Copied'; },
    function () { status.textContent = 'Select the code below to copy it'; });
  setTimeout(function () { status.textContent = ''; }, 2500);
});
</script>
'''
