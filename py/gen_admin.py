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
  .ad-links a span code { font-size: 0.84em; }
  header .tagline code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8em; background: var(--surface-2); padding: 1px 6px; border-radius: 4px; }
  .ad-pager { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px; max-width: 80ch; }
  .ad-pager a { display: block; padding: 14px 18px; border: 1px solid var(--border); border-radius: 12px; text-decoration: none; color: var(--text-primary); }
  .ad-pager a:hover { border-color: var(--text-primary); }
  .ad-pager span { display: block; font-size: var(--fs-tag); color: var(--text-secondary); margin-bottom: 2px; }
  .ad-pager .ad-next { text-align: right; grid-column: 2; }
  .rm-content > .rm-group:first-child { padding-top: 0; }
  @media (max-width: 980px) { .rm-layout { grid-template-columns: minmax(0, 1fr); } }
'''

def shell(rm, page, title, desc):
    head_end = rm.index('</head>')
    head = rm[:head_end]
    head = head.replace('data-page="roadmap"', f'data-page="{page}"').replace('/roadmap.json?v=', f'/{page}.json?v=')
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{html.escape(desc)}">', head)
    head = re.sub(r'<title>[^<]*</title>', f'<title>{html.escape(title)} — UX Guidelines</title>', head)
    head = head.replace('https://www.ux-guidelines.com/roadmap.html', f'https://www.ux-guidelines.com/{page}.html')
    css = head[head.index('<style>') + 7:head.index('</style>')]
    css = '\n'.join(l for l in css.split('\n') if '.rm-tab' not in l and '.rm-view[hidden]' not in l and '.rm-where' not in l
                    and not re.search(r'\.rm-item( \.rm-where)? \{ grid-', l)) + PAGE_CSS
    head = head[:head.index('<style>') + 7] + css + head[head.index('</style>'):]
    return head + rm[head_end:rm.index('<header>')]


def main():
    meta, title, intro, sections = parse(open(SKILL, encoding='utf-8').read())
    name = meta.get('name', 'add-guideline-page')
    rm = open(f'{SITE}/roadmap.html', encoding='utf-8').read()
    pages = [('admin-' + slug(s['title']), s) for s in sections]
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Admin</div>\n</footer>\n\n</body>\n</html>\n'

    def sidebar(active):
        items = [('admin', 'Admin home')] + [(p, s['title']) for p, s in pages]
        on = ' class="active" aria-current="page"'
        lis = '\n'.join(f'      <li><a href="{p}.html"{on if p == active else ""}>{html.escape(t)}</a></li>' for p, t in items)
        return f'<nav class="rm-nav" aria-label="Admin pages">\n  <div class="rm-nav-sticky">\n    <ul>\n{lis}\n    </ul>\n  </div>\n</nav>\n'

    def write(page, title_tag, desc, header, content):
        body = f'{header}\n<main>\n<div class="rm-layout">\n{sidebar(page)}<div class="rm-content">\n{content}</div>\n</div>\n</main>\n'
        text = re.sub(r'&(lt|gt|amp|quot|#x27);', '', re.sub(r'<[^>]+>', '', body))
        assert '&' not in text, f'ampersand in {page}: write "and"'
        open(f'{SITE}/{page}.html', 'w', encoding='utf-8').write(shell(rm, page, title_tag, desc) + body + footer)

    # the home page: what the skill is, how to run it, and the steps
    cards = '\n'.join(
        f'    <a href="{p}.html"><strong>{n}. {html.escape(s["title"])}</strong><span>{inline(s["lead"][0]) if s["lead"] else ""}</span></a>'
        for n, (p, s) in enumerate(pages, 1))
    header = f"""<header>
  <h1>Admin</h1>
  <p class="tagline">{inline(title)}: the skill Claude runs, from research to <em>live</em>.</p>
  <p class="subtitle">An internal reference. These pages are not linked from the site and are hidden from search engines.</p>
</header>
"""
    content = f"""<div class="rm-intro">
  <p>{inline(meta.get("description", ""))}</p>
  <div class="ad-run"><code>/{name} Trust Calibration, Algorithm Aversion</code><span>Or ask in plain words: “add Trust Calibration.”</span></div>
{"".join(f"  <p>{inline(p)}</p>" + chr(10) for p in intro)}</div>

<section class="rm-group">
  <h2 class="cat-label">Steps</h2>
  <div class="ad-links">
{cards}
  </div>
</section>

<section class="rm-group">
  <h2 class="cat-label">Other admin pages</h2>
  <p>These pages are generated from <code>.claude/skills/{name}/SKILL.md</code> by <code>py/gen_admin.py</code>.</p>
  <div class="ad-links">
    <a href="roadmap.html"><strong>Roadmap</strong><span>Everything the site does, where it lives, and ideas for what comes next.</span></a>
    <a href="design-system.html"><strong>Design System</strong><span>Tokens, type, and components, rendered live.</span></a>
  </div>
</section>
"""
    write('admin', 'Admin: Add a Guideline Page',
          'Internal reference: the skill that adds a guideline page, from research to a checked page in six languages.', header, content)

    # one page per section
    for n, (p, s) in enumerate(pages, 1):
        lead = s['lead'] or ['']
        header = f"""<header>
  <h1>{html.escape(s["title"])}</h1>
  <p class="tagline">{inline(lead[0])}</p>
  <p class="subtitle">Step {n} of {len(pages)} in adding a guideline page.</p>
</header>
"""
        items = ''.join(f'    <li>{"<strong>" + inline(h) + ".</strong> " if h else ""}{inline(b)}</li>\n' for h, b in s['items'])
        more = ''.join(f'  <p>{inline(x)}</p>\n' for x in lead[1:])
        prev = f'<a href="{pages[n - 2][0]}.html" class="ad-prev"><span>Previous</span><strong>{html.escape(pages[n - 2][1]["title"])}</strong></a>' if n > 1 else '<a href="admin.html" class="ad-prev"><span>Back to</span><strong>Admin home</strong></a>'
        nxt = f'<a href="{pages[n][0]}.html" class="ad-next"><span>Next</span><strong>{html.escape(pages[n][1]["title"])}</strong></a>' if n < len(pages) else '<a href="admin.html" class="ad-next"><span>Done?</span><strong>Admin home</strong></a>'
        content = f'<section class="rm-group">\n{more}  <ul class="ad-list">\n{items}  </ul>\n</section>\n<nav class="ad-pager" aria-label="Steps">{prev}{nxt}</nav>\n'
        write(p, f'Admin: {s["title"]}', f'Internal reference, step {n} of {len(pages)}: {re.sub(r"<[^>]+>", "", inline(lead[0]))}', header, content)

    # remove pages for sections that no longer exist
    keep = {f'{p}.html' for p, _ in pages}
    for old in os.listdir(SITE):
        if old.startswith('admin-') and old.endswith('.html') and old not in keep:
            os.remove(f'{SITE}/{old}')
    print(f'admin: home plus {len(pages)} pages, {sum(len(s["items"]) for s in sections)} steps, from {os.path.relpath(SKILL, SITE)}')


if __name__ == '__main__':
    main()
