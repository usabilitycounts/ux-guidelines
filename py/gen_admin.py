#!/usr/bin/env python3
"""Generate admin.html from the add-guideline-page skill.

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
        if old.startswith('admin-') and old.endswith('.html'):
            os.remove(f'{SITE}/{old}')
    print(f'admin.html: {len(sections)} sections, {sum(len(s["items"]) for s in sections)} steps from {os.path.relpath(SKILL, SITE)}')


if __name__ == '__main__':
    main()
