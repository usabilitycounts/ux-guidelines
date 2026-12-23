#!/usr/bin/env python3
"""Generate admin.html from the add-guideline-page skill, and
admin-amplitude-events.html from py/events.md.

The skill (.claude/skills/add-guideline-page/SKILL.md) is the source of truth:
Claude runs it to add pages, and this script renders the same text as the
internal Admin page, so the two never drift. The page shell (head, menu, and
nav script) is borrowed from roadmap.html, so rerunning after a menu change
keeps the menu identical to every other page, as py/check.py requires.

Handles the small Markdown subset the skill uses: front matter, # and ##
headings, paragraphs, numbered and bulleted lists whose items start with
**Title.**, inline `code`, **bold**, and [links](url).
"""
import html
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = f'{SITE}/.claude/skills/add-guideline-page/SKILL.md'
EVENTS_PAGE = 'admin-amplitude-events.html'


def inline(s):
    out, last = [], 0
    for m in re.finditer(r'`([^`]+)`', s):          # code first, so its contents stay literal
        out.append(_fmt(s[last:m.start()]))
        out.append(f'<code>{html.escape(m.group(1))}</code>')
        last = m.end()
    out.append(_fmt(s[last:]))
    return ''.join(out)


def _fmt(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', r'<a href="\2">\1</a>', s)
    return s


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')


def parse(md):
    meta = {}
    if md.startswith('---\n'):
        fm, md = md[4:].split('\n---\n', 1)
        for line in fm.splitlines():
            k, _, v = line.partition(':')
            meta[k.strip()] = v.strip()
    title, intro, sections, cur = '', [], [], None
    lines = md.strip('\n').split('\n')
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith('# '):
            title = line[2:].strip()
        elif line.startswith('## '):
            cur = {'title': line[3:].strip(), 'lead': [], 'items': [], 'ordered': False}
            sections.append(cur)
        elif re.match(r'(\d+\.|-) ', line):
            ordered = line[0].isdigit()
            text = re.sub(r'^(\d+\.|-) ', '', line)
            while i + 1 < len(lines) and lines[i + 1].startswith('   ') and lines[i + 1].strip():
                i += 1
                text += ' ' + lines[i].strip()
            m = re.match(r'\*\*(.+?)\*\*\s*(.*)', text)
            head, body = (m.group(1).rstrip('.'), m.group(2)) if m else ('', text)
            cur['items'].append((head, body))
            cur['ordered'] = cur['ordered'] or ordered
        elif line.strip():
            para = line.strip()
            while i + 1 < len(lines) and lines[i + 1].strip() and not re.match(r'(#|\d+\. |- )', lines[i + 1]):
                i += 1
                para += ' ' + lines[i].strip()
            (cur['lead'] if cur else intro).append(para)
        i += 1
    return meta, title, intro, sections


PAGE_CSS = '''  .ad-run { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin: 14px 0 6px; }
  .ad-run code { font-size: 0.95em; padding: 6px 10px; }
  .ad-list { margin: 0; padding-left: 22px; max-width: 80ch; list-style: disc; }
  .ad-list li { color: var(--text-secondary); line-height: var(--lh-base); padding-left: 4px; }
  .ad-list li + li { margin-top: 10px; }
  .ad-list li::marker { color: var(--text-faint); }
  .ad-list strong, .rm-intro strong { color: var(--text-primary); font-weight: 600; }
  .ad-list code, .rm-intro code, .rm-group > p code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.86em; background: var(--surface-2); padding: 1px 5px; border-radius: 4px; color: var(--text-primary); overflow-wrap: anywhere; }
  .ad-links { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
  .ad-links a { display: block; padding: 18px 20px; border: 1px solid var(--border); border-radius: 12px; text-decoration: none; color: var(--text-primary); }
  .ad-links a:hover { border-color: var(--text-primary); }
  .ad-links strong { display: block; font-weight: 600; margin-bottom: 4px; }
  .ad-links span { color: var(--text-secondary); font-size: var(--fs-ui); }
  .rm-content > .rm-group { padding-top: 28px; margin-top: 4px; border-top: 1px solid var(--border); }
  .rm-content > .rm-group h2 { margin-top: 0; }
  @media (max-width: 980px) { .rm-layout { grid-template-columns: minmax(0, 1fr); } }
'''

NAV_SCRIPT = '''<script>
document.addEventListener('DOMContentLoaded', function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.rm-nav a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var scroller = window.uxScroller || window;
  var lock = -1, lockTimer = 0;
  function setActive(n) { links.forEach(function (a, i) { a.classList.toggle('active', i === n); }); }
  function sync() {
    if (lock >= 0) { setActive(lock); return; }
    var current = 0;
    secs.forEach(function (sec, i) { if (sec.getBoundingClientRect().top <= 180) current = i; });
    setActive(current);
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      secs[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', a.getAttribute('href'));
      lock = i; setActive(i);
      clearTimeout(lockTimer); lockTimer = setTimeout(function () { lock = -1; sync(); }, 1200);
    });
  });
  scroller.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
  var target = location.hash && document.querySelector(location.hash);
  if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); }, 50);
});
</script>
'''


def events():
    """[(section, [(name, when, details)])] from the tables in py/events.md, one
    entry per event."""
    out = []
    for part in open(f'{SITE}/py/events.md', encoding='utf-8').read().split('\n## ')[1:]:
        title, _, text = part.partition('\n')
        rows = [[c.strip() for c in l.strip('|').split('|')] for l in text.split('\n') if l.startswith('| `')]
        items = []
        for names, when, details in rows:
            when = re.sub(r' \(Amplitude only: [^)]*\)', '', when)
            items += [(n, when, details) for n in re.findall(r'`(\w+)`', names)]
        if items:
            out.append((title.strip(), items))
    return out


# rows that cover several events get a line of their own for each
ONE = {
    'add_bookmark': 'A page is bookmarked', 'remove_bookmark': 'A bookmark is removed',
    'copy_svg': 'An illustration is copied as SVG', 'copy_png': 'An illustration is copied as PNG',
    'change_theme': 'A new theme is chosen, on the home page or in Settings',
    'change_language': 'A new language is chosen, on the home page or in Settings',
    'change_font': 'A new font is saved in Settings', 'change_shortcuts': 'Keyboard shortcuts are turned on or off in Settings',
    'save_settings': 'Save is pressed in Settings', 'cancel_settings': 'Cancel is pressed in Settings',
    'expand_group': 'One group opens, in the menu or on By Year', 'collapse_group': 'One group closes, in the menu or on By Year',
    'expand_groups': 'Expand all is pressed on By Year', 'collapse_groups': 'Collapse all is pressed on By Year',
}
PANELS = {'menu': 'The menu', 'settings': 'Settings', 'help': 'Help', 'bookmarks': 'The bookmarks panel', 'share': 'The share menu', 'list': 'The copy menu on the site map'}


def amplitude_page(head, menu):
    groups = events()
    total = sum(len(i) for _, i in groups)
    head = head.replace('https://www.ux-guidelines.com/admin.html', f'https://www.ux-guidelines.com/{EVENTS_PAGE}')
    head = re.sub(r'<title>[^<]*</title>', '<title>Admin: Amplitude Events — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Internal reference: every event the site sends to Amplitude.">', head)
    nav = ''.join(f'      <li><a href="#{slug(t)}">{html.escape(t)}</a></li>\n' for t, _ in groups)
    body = f'''<header>
  <h1>Amplitude Events</h1>
  <p class="tagline">All {total} events the site sends, each named <em>verb_noun</em>.</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="rm-layout">
<nav class="rm-nav" aria-label="On this page">
  <div class="rm-nav-sticky">
    <ul>
{nav}      <li><a href="#read-the-details">Read the details</a></li>
      <li><a href="#see-admin-pages">See other admin pages</a></li>
    </ul>
  </div>
</nav>
<div class="rm-content">
<div class="rm-intro">
  <p>Every event also carries <code>page</code>, the English name of the page it happened on, and <code>language</code>. An event appears in Amplitude the first time it is sent; nothing has to be created there first.</p>
</div>
'''
    for title, items in groups:
        body += f'\n<section class="rm-group" id="{slug(title)}">\n  <h2 class="cat-label">{html.escape(title)}</h2>\n  <ul class="ad-list">\n'
        for n, when, details in items:
            verb, _, noun = n.partition('_')
            when = ONE.get(n) or (f"{PANELS[noun]} {'opens' if verb == 'open' else 'closes'}, by any route" if verb in ('open', 'close') and noun in PANELS else when)
            body += f'    <li><strong><code>{n}</code></strong> {inline(when)}.' + (f' Sends {inline(details)}.' if details else '') + '</li>\n'
        body += '  </ul>\n</section>\n'
    body += '''
<section class="rm-group" id="read-the-details">
  <h2 class="cat-label">Read the details</h2>
  <ul class="ad-list">
    <li><strong><code>content_id</code></strong> What was used: a page, section, setting, or drawing.</li>
    <li><strong><code>content_type</code></strong> What kind of search result was opened.</li>
    <li><strong><code>method</code></strong> Where on the site it happened, or how it was done.</li>
    <li><strong><code>link_url</code></strong> The address of a link that leaves the site.</li>
    <li><strong><code>search_term</code></strong> The words typed into search, in lowercase. Email addresses and long numbers are removed first.</li>
    <li><strong><code>results_count</code></strong> How many results a search found. Zero means nothing matched.</li>
    <li><strong><code>result_position</code></strong> How far down the list the opened result was.</li>
    <li><strong><code>percent_scrolled</code></strong> How far down the page the reader got.</li>
  </ul>
</section>

<section class="rm-group" id="see-admin-pages">
  <h2 class="cat-label">See other admin pages</h2>
  <p>Generated from <code>py/events.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
  <div class="ad-links">
    <a href="admin.html"><strong>Admin</strong><span>The skill that adds a guideline page, from research to live.</span></a>
    <a href="roadmap.html"><strong>Roadmap</strong><span>Everything the site does, where it lives, and ideas for what comes next.</span></a>
    <a href="design-system.html"><strong>Design System</strong><span>Tokens, type, and components, rendered live.</span></a>
  </div>
</section>
</div>
</div>
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Amplitude Events</div>\n</footer>\n\n</body>\n</html>\n'
    open(f'{SITE}/{EVENTS_PAGE}', 'w', encoding='utf-8').write(head + menu + body + NAV_SCRIPT + footer)
    print(f'{EVENTS_PAGE}: {total} events')


def main():
    meta, title, intro, sections = parse(open(SKILL, encoding='utf-8').read())
    name = meta.get('name', 'add-guideline-page')
    rm = open(f'{SITE}/roadmap.html', encoding='utf-8').read()
    head_end = rm.index('</head>')
    head = rm[:head_end]
    head = head.replace('data-page="roadmap"', 'data-page="admin"').replace('/roadmap.json?v=', '/admin.json?v=')
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="Internal reference: the skill that adds a guideline page, from research to a checked page in six languages.">', head)
    head = re.sub(r'<title>[^<]*</title>', '<title>Admin: Add a Guideline Page — UX Guidelines</title>', head)
    head = head.replace('https://www.ux-guidelines.com/roadmap.html', 'https://www.ux-guidelines.com/admin.html')
    css = head[head.index('<style>') + 7:head.index('</style>')]
    css = '\n'.join(l for l in css.split('\n') if '.rm-tab' not in l and '.rm-view[hidden]' not in l and '.rm-where' not in l and '.ad-' not in l and '.rm-content > .rm-group' not in l and '.rm-key' not in l
                    and not re.search(r'\.rm-item( \.rm-where)? \{ grid-', l)) + PAGE_CSS
    head = head[:head.index('<style>') + 7] + css + head[head.index('</style>'):]
    menu = rm[head_end:rm.index('<header>')]

    ids = [slug(s['title']) for s in sections]
    nav = '\n'.join(f'      <li><a href="#{i}">{html.escape(s["title"])}</a></li>' for i, s in zip(ids, sections))
    nav += '\n      <li><a href="#admin-pages">See other admin pages</a></li>'
    body = f'''<header>
  <h1>Admin</h1>
  <p class="tagline">{inline(title)}: the skill Claude runs, from research to <em>live</em>.</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="rm-layout">
<nav class="rm-nav" aria-label="On this page">
  <div class="rm-nav-sticky">
    <ul>
{nav}
    </ul>
  </div>
</nav>
<div class="rm-content">
<div class="rm-intro">
  <p>{inline(meta.get("description", ""))}</p>
  <div class="ad-run"><code>/{name} Trust Calibration, Algorithm Aversion</code><span>Or ask in plain words: “add Trust Calibration.”</span></div>
{"".join(f"  <p>{inline(p)}</p>" + chr(10) for p in intro)}</div>
'''
    for sid, s in zip(ids, sections):
        lead = ''.join(f'\n  <p>{inline(p)}</p>' for p in s['lead'])
        body += f'\n<section class="rm-group" id="{sid}">\n  <h2 class="cat-label">{html.escape(s["title"])}</h2>{lead}\n  <ul class="ad-list">\n'
        for h, b in s['items']:
            lead_in = f'<strong>{inline(h)}.</strong> ' if h else ''
            body += f'    <li>{lead_in}{inline(b)}</li>\n'
        body += '  </ul>\n</section>\n'
    body += f'''
<section class="rm-group" id="admin-pages">
  <h2 class="cat-label">See other admin pages</h2>
  <p>Generated from <code>.claude/skills/{name}/SKILL.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
  <div class="ad-links">
    <a href="{EVENTS_PAGE}"><strong>Amplitude Events</strong><span>Every event the site sends to Amplitude, when it is sent, and what comes with it.</span></a>
    <a href="roadmap.html"><strong>Roadmap</strong><span>Everything the site does, where it lives, and ideas for what comes next.</span></a>
    <a href="design-system.html"><strong>Design System</strong><span>Tokens, type, and components, rendered live.</span></a>
  </div>
</section>
</div>
</div>
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Admin</div>\n</footer>\n\n</body>\n</html>\n'
    out = head + menu + body + NAV_SCRIPT + footer
    text = re.sub(r'&(lt|gt|amp|quot|#x27);', '', re.sub(r'<[^>]+>', '', body))
    assert '&' not in text, 'ampersand in admin copy: write "and"'
    open(f'{SITE}/admin.html', 'w', encoding='utf-8').write(out)
    for old in os.listdir(SITE):
        if old.startswith('admin-') and old.endswith('.html') and old != EVENTS_PAGE:
            os.remove(f'{SITE}/{old}')
    print(f'admin.html: {len(sections)} sections, {sum(len(s["items"]) for s in sections)} steps from {os.path.relpath(SKILL, SITE)}')

    amplitude_page(head, menu)


if __name__ == '__main__':
    main()
