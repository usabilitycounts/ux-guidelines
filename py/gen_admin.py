#!/usr/bin/env python3
"""Generate the private admin folder's pages.

admin/index.html links to every other page, from the PAGES list below: add a new admin
page there. admin/claude.html comes from the add-guideline-page skill
(.claude/skills/add-guideline-page/SKILL.md): Claude runs that file to add pages, and
this renders the same text, so the two never drift. admin/amplitude-events.html and
admin/google-analytics-events.html come from py/events.md, and so does
admin/compare-events.html, which sets the two side by side. admin/design-system.html comes from
gen_design_system.py and tokens.css. admin/roadmap.html comes from
admin/roadmap.md, and admin/seo-and-aeo.html from admin/seo-and-aeo.md, which stay off GitHub
like the rest of that folder;
this keeps its menu, theme script, and file versions the same as the rest of the site,
taking them from about.html.

Nothing in admin/ is committed or uploaded (.gitignore and py/ftp_upload.py).

Handles the small Markdown subset the skill uses: front matter, # and ##
headings, paragraphs, numbered and bulleted lists whose items start with
**Title.**, inline `code`, **bold**, and [links](url).
"""
import glob
import html
import json
import os
import re

import gen_design_system as ds

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = f'{SITE}/.claude/skills/add-guideline-page/SKILL.md'
ADMIN = f'{SITE}/admin'
EVENTS_PAGE = 'amplitude-events.html'
GOOGLE_PAGE = 'google-analytics-events.html'
CLAUDE_PAGE = 'claude.html'
DESIGN_PAGE = 'design-system.html'
COMPARE_PAGE = 'compare-events.html'
SEARCH_PAGE = 'seo-and-aeo.html'
PAGES = [
    (CLAUDE_PAGE, 'Claude', 'Add a guideline page: the skill Claude runs, from research to live, with the writing rules for Global English and Associated Press style.'),
    (EVENTS_PAGE, 'Amplitude Events', 'Every event the site sends to Amplitude, when it is sent, and the values that come with it.'),
    (GOOGLE_PAGE, 'Google Analytics Events', 'Every event the site sends to Google Analytics, the ones Google counts by itself, and how to see the values in reports.'),
    (COMPARE_PAGE, 'Compare Events', 'Amplitude and Google Analytics side by side: what differs, and where to find each value.'),
    (SEARCH_PAGE, 'SEO and AEO', 'How search engines and AI tools find, read, and quote the site, what checks it, and what is still missing.'),
    ('roadmap.html', 'Roadmap', 'Everything the site does, where it lives, and ideas for what comes next.'),
    (DESIGN_PAGE, 'Design System', 'Colors, type, components, and drawings, taken from the site itself.'),
]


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


PAGE_CSS = '''  .admin-example { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin: 14px 0 6px; }
  .admin-example code { font-size: 0.95em; padding: 6px 10px; }
  .admin-list { margin: 0; padding-left: 22px; list-style: disc; }
  .admin-list li { color: var(--text-secondary); line-height: var(--lh-base); padding-left: 4px; }
  .admin-list li + li { margin-top: 10px; }
  .admin-list li::marker { color: var(--text-faint); }
  .admin-list strong, .admin-intro strong { color: var(--text-primary); font-weight: 600; }
  .admin-list code, .admin-intro code, .admin-section > p code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.86em; background: var(--surface-2); padding: 1px 5px; border-radius: 4px; color: var(--text-primary); overflow-wrap: anywhere; }
  .admin-values { list-style: none; margin: 6px 0 0; padding: 0; }
  .admin-values li + li { margin-top: 4px; }
  .admin-home { padding: 8px 32px 72px; }
  @media (max-width: 600px) { .admin-home { padding: 8px 20px 48px; } }
  .admin-links { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
  .admin-links a { display: block; padding: 18px 20px; border: 1px solid var(--border); border-radius: 12px; text-decoration: none; color: var(--text-primary); }
  .admin-links a:hover { border-color: var(--text-primary); }
  .admin-links strong { display: block; font-weight: 600; margin-bottom: 4px; }
  .admin-links span { color: var(--text-secondary); font-size: var(--fs-ui); }
  .copy-value { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; margin: -4px 0 -4px 4px; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--text-secondary); vertical-align: middle; cursor: pointer; }
  .copy-value:hover { background: var(--demo-bg); color: var(--text-primary); }
  .copy-value svg { width: 16px; height: 16px; }
  .copy-value .done-icon, .copy-value.done .copy-icon { display: none; }
  .copy-value.done .done-icon { display: block; }
  .copy-value.done { color: var(--text-primary); }
  .copy-message { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .admin-section .code-title { font-size: var(--fs-body); font-weight: 600; color: var(--text-primary); margin: 28px 0 4px; }
  .code-example { position: relative; margin: 12px 0 0; }
  .code-example pre { margin: 0; padding: 16px 52px 16px 18px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); color: var(--text-primary); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8125rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2; }
  .code-example .copy-value { position: absolute; top: 12px; right: 12px; margin: 0; }
  .admin-content > .admin-section, .admin-content > .admin-intro { padding-left: 0; padding-right: 0; }
  .admin-content > .admin-section { padding-top: 28px; margin-top: 4px; border-top: 1px solid var(--border); }
  .admin-content > .admin-section h2 { margin-top: 0; }
  @media (max-width: 980px) { .admin-layout { grid-template-columns: minmax(0, 1fr); } }
  .comparison-table { width: 100%; border-collapse: collapse; table-layout: fixed; margin: 8px 0 0; }
  .comparison-table th, .comparison-table td { padding: 12px 24px 12px 0; text-align: left; vertical-align: top; border-bottom: 1px solid var(--border); line-height: var(--lh-base); font-size: var(--fs-body); }
  .comparison-table thead th { font-size: var(--fs-ui); font-weight: 600; color: var(--text-primary); border-bottom-color: var(--text-primary); }
  .comparison-table thead th:first-child { width: 24%; }
  .comparison-table tbody th { font-weight: 600; color: var(--text-primary); }
  .comparison-table td { color: var(--text-secondary); }
  .comparison-table td a { color: var(--text-primary); }
  .comparison-table .table-group { padding-top: 32px; font-size: var(--fs-ui); color: var(--text-secondary); }
  .same-in-both { color: #15703a; }
  .not-the-same { color: #b3261e; }
  :root.dark .same-in-both, :root.blue .same-in-both { color: #5fd38d; }
  :root.dark .not-the-same, :root.blue .not-the-same { color: #ff8a80; }
  .table-description { display: block; margin-top: 2px; font-weight: 400; font-size: var(--fs-ui); color: var(--text-secondary); }
  .event-values { list-style: none; margin: 8px 0 0; padding: 0; }
  .event-values li + li { margin-top: 8px; }
  .comparison-table code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.86em; font-weight: 400; background: var(--surface-2); padding: 1px 5px; border-radius: 4px; color: var(--text-primary); overflow-wrap: anywhere; }
  @media (max-width: 600px) {   /* phones: each row stacks, and each cell says which service it is */
    .comparison-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .comparison-table, .comparison-table tbody, .comparison-table tr, .comparison-table tbody th, .comparison-table td { display: block; }
    .comparison-table tr { padding: 14px 0; border-bottom: 1px solid var(--border); }
    .comparison-table tbody th, .comparison-table td { padding: 0; border: 0; }
    .comparison-table td { margin-top: 8px; }
    .comparison-table td:empty { display: none; }
    .comparison-table td::before { content: attr(data-column); display: block; font-size: var(--fs-tag); color: var(--text-secondary); }
    .comparison-table .table-group { padding-top: 14px; }
  }
'''

NAV_SCRIPT = '''<script>
document.addEventListener('DOMContentLoaded', function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.admin-nav a'));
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


def events(service, other):
    """[(section, [(name, when, [value line])])] from the lists in py/events.md, without
    what only the other service gets."""
    out = []
    for part in open(f'{SITE}/py/events.md', encoding='utf-8').read().split('\n## ')[1:]:
        title, _, text = part.partition('\n')
        items = []
        keep = True
        for line in text.split('\n'):
            m = re.match(r'- \*\*`([^`]+)`\*\* \*[^*]+\.\* (.*)', line)
            if m:
                keep = f'{other} only' not in m.group(2)
                if keep:
                    when = re.sub(rf' {service} only(: [^.]*(`[^`]*`)?[^.]*)?\.', '', m.group(2))
                    items.append((m.group(1), when, []))
            elif keep and items and line.startswith('  - '):
                items[-1][2].append(line[4:])
        if items:
            out.append((title.strip(), items))
    return out


def plain_names():
    """{event: its name in plain words} from py/events.md."""
    return dict(re.findall(r'^- \*\*`([^`]+)`\*\* \*([^*]+)\.\*', open(f'{SITE}/py/events.md', encoding='utf-8').read(), re.M))


SERVICES = {
    'Amplitude': (EVENTS_PAGE, 'Amplitude Events', [
        'An event appears in Amplitude the first time it is sent; nothing has to be created there first.',
        'Amplitude also records every visit for Session Replay. Settings made in Amplitude under Autocapture and Session Replay win over the ones in the code.']),
    'Google': (GOOGLE_PAGE, 'Google Analytics Events', [
        'Event names appear in Google Analytics under Reports, Engagement, Events, a day or so after they start. Most of the values stay hidden in reports until they are registered: see <a href="#register-the-values">Register the values</a>.',
        'If Enhanced measurement is on in Google Analytics, Google may add events of its own, such as <code>scroll</code> and <code>click</code>, that repeat some of these.']),
}


def copy_button(line):
    """A copy icon after the lines that are typed into Google Analytics."""
    m = re.match(r'(Dimension name|Event parameter): `([^`]+)`$', line)
    return copy_icon(f'Copy {m[1].lower()} {m[2]}', m[2]) if m else ''


def copy_icon(label, value=None):
    """A copy button for a value, or, without one, for the code just before it."""
    icon = '<svg class="{}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{}</svg>'
    data = f' data-copy="{value}"' if value else ''
    return (f'<button type="button" class="copy-value"{data} aria-label="{label}" title="Copy">'
            + icon.format('copy-icon', '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>')
            + icon.format('done-icon', '<path d="M20 6 9 17l-5-5"/>') + '</button>')


COPY_SCRIPT = '''<script>
(function () {
  var status = document.getElementById('copy-status');
  document.querySelectorAll('.copy-value').forEach(function (b) {
    var timer;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.dataset.copy || b.previousElementSibling.textContent).then(function () {
        b.classList.add('done');
        status.textContent = 'Copied ' + (b.dataset.copy || 'the code');
        clearTimeout(timer);
        timer = setTimeout(function () { b.classList.remove('done'); status.textContent = ''; }, 1600);
      }, function () {   // copying is blocked: select the text instead
        getSelection().selectAllChildren(b.previousElementSibling);
        status.textContent = 'Press Command C to copy';
      });
    });
  });
})();
</script>
'''


def register():
    """The section of py/events.md on what to set up in Google Analytics."""
    text = open(f'{SITE}/py/events.md', encoding='utf-8').read().split('\n## Register the values in Google Analytics\n')[1]
    def item(i):
        first, *values = i.split('\n  - ')
        more = '\n      <ul class="admin-values">\n' + ''.join(f'        <li>{inline(v)}{copy_button(v)}</li>\n' for v in values) + '      </ul>\n    ' if values else ''
        return f'    <li>{inline(first)}{more}</li>\n'
    body = ''
    for part in text.strip().split('\n\n'):
        if part.startswith('- '):
            body += '  <ul class="admin-list">\n' + ''.join(item(i) for i in part[2:].split('\n- ')) + '  </ul>\n'
        else:
            body += f'  <p{" style=" + chr(34) + "margin-top:24px" + chr(34) if body else ""}>{inline(part)}</p>\n'
    return f'''
<section class="admin-section" id="register-the-values">
  <h2 class="section-heading">Register the values</h2>
{body}  <span id="copy-status" class="copy-message" role="status"></span>
</section>
'''


def service_page(service, head, menu):
    page, name, notes = SERVICES[service]
    google = service == 'Google'
    groups = events(service, 'Amplitude' if google else 'Google')
    count = {t: len(i) for t, i in groups}
    own = sum(n for t, n in count.items() if t not in ('Send with every event', 'Count automatically'))
    head = head.replace(f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}', f'https://www.ux-guidelines.com/admin/{page}')
    head = re.sub(r'<title>[^<]*</title>', f'<title>{name}: Admin — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="Internal reference: every event the site sends to {name[:-7]}.">', head)
    nav = ''.join(f'      <li><a href="#{slug(t)}">{html.escape(t)}</a></li>\n' for t in [*count] + (['Register the values'] if google else []))
    tagline = f'All {own} events the site sends, with the <em>values</em> each one sends' + f', and the {count["Count automatically"]} {"Google" if google else "Amplitude"} counts by itself.'
    body = f'''<header>
  <h1>{name}</h1>
  <p class="tagline">{tagline}</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="admin-layout">
<nav class="admin-nav" aria-label="On this page">
  <div class="admin-nav-sticky">
    <ul>
{nav}      <li><a href="#see-admin-pages">See other admin pages</a></li>
    </ul>
  </div>
</nav>
<div class="admin-content">
<div class="admin-intro">
  <p>Every name the site sends is a verb and a noun. Its values are always in English, whatever language the page was read in, so one page or tab is one row in {name[:-7]}. An event with no values listed sends only what comes with every event.</p>
{"".join(f"  <p>{n}</p>" + chr(10) for n in notes)}</div>
'''
    for title, items in groups:
        body += f'\n<section class="admin-section" id="{slug(title)}">\n  <h2 class="section-heading">{html.escape(title)}</h2>\n  <ul class="admin-list">\n'
        for n, when, values in items:
            body += f'    <li><strong><code>{n}</code></strong> {inline(when)}'
            if values:
                body += '\n      <ul class="admin-values">\n' + ''.join(f'        <li>{inline(v)}</li>\n' for v in values) + '      </ul>\n    '
            body += '</li>\n'
        body += '  </ul>\n</section>\n'
    if google:
        body += register()
    body += '''
<section class="admin-section" id="see-admin-pages">
  <h2 class="section-heading">See other admin pages</h2>
  <p>Generated from <code>py/events.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
''' + page_links(page) + '''
</section>
</div>
</div>
</main>
'''
    footer = f'\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · {name}</div>\n</footer>\n\n</body>\n</html>\n'
    open(f'{ADMIN}/{page}', 'w', encoding='utf-8').write(head + menu + body + (COPY_SCRIPT if google else '') + NAV_SCRIPT + footer)
    print(f'admin/{page}: {own} events')


def compare_page(head, menu):
    """Amplitude and Google Analytics side by side, from the same py/events.md."""
    source = open(f'{SITE}/py/events.md', encoding='utf-8').read()
    amplitude, google = dict(events('Amplitude', 'Google')), dict(events('Google', 'Amplitude'))
    code = lambda v: f'<code>{v}</code>'

    def table(first, rows, columns=('Amplitude', 'Google Analytics')):
        """Rows of (name, cell, cell); a row with only a name is a group heading."""
        out = (f'  <table class="comparison-table">\n    <thead><tr><th scope="col">{first}</th>'
               + ''.join(f'<th scope="col">{c}</th>' for c in columns) + '</tr></thead>\n    <tbody>\n')
        for name, *cells in rows:
            if cells:
                out += (f'      <tr><th scope="row">{name}</th>'
                        + ''.join(f'<td data-column="{c}">{x}</td>' for c, x in zip(columns, cells)) + '</tr>\n')
            else:
                out += f'      <tr><th class="table-group" scope="colgroup" colspan="3">{name}</th></tr>\n'
        return out + '    </tbody>\n  </table>\n'

    plain = plain_names()
    titled = lambda name, text: f'{name}<span class="table-description">{text}</span>'

    def rows_of(left, right):
        """One row per plain name, with the name each service uses and what it holds."""
        cell = lambda items, name: '<br>'.join(f'{code(n)} {inline(when)}' for n, when, _ in items if plain[n] == name) or 'Not sent'
        return [(name, cell(left, name), cell(right, name)) for name in dict.fromkeys(plain[n] for n, _, _ in [*left, *right])]

    differences = []
    for item in source.split('\n## Compare the services\n')[1].split('\n## ')[0].strip()[2:].split('\n- '):
        title, left, right = item.split('\n  - ')
        side = lambda s: (lambda t: t[0].upper() + t[1:])(inline(s.split(': ', 1)[1]))
        differences.append((title.strip('*'), side(left), side(right)))

    # where each value appears: registered names come from the Register section
    registered = {p: d for d, p in re.findall(r'Dimension name: `([^`]+)`\n  - Event parameter: `([^`]+)`', source)}
    built_in = {'content_id': 'Content ID', 'content_type': 'Content type'}
    about = {p: t for t, p in re.findall(r'- \*\*([^*]+)\*\*\n  - Dimension name: `[^`]+`\n  - Event parameter: `([^`]+)`', source)}
    about.update(content_id='What it was about', content_type='What kind of thing it was', link_url='Where the link led')
    used = {}
    for title, items in google.items():
        for name, _, values in items:
            for v in values:
                used.setdefault(re.match(r'`(\w+)`', v)[1], []).append(name)
    values = []
    for v, names in sorted(used.items(), key=lambda x: -len(x[1])):
        if v in built_in:
            place = f'{built_in[v]}, which Google already has'
        elif v in registered:
            place = f'{registered[v]}, once you <a href="/admin/{GOOGLE_PAGE}#register-the-values">register it</a>'
        else:
            assert v == 'link_url', f'say where Google shows {v} in gen_admin.py'
            place = 'Link URL, if Enhanced measurement fills it, or Link address once you register it'
        values.append((titled(about[v], f'Sent by {len(names)} event{"s" * (len(names) > 1)}'), f'The event property {code(v)}', place))

    every, auto = 'Send with every event', 'Count automatically'
    names = lambda groups: {n for t, items in groups.items() if t != every for n, _, _ in items}
    both = names(amplitude) & names(google)
    sent = {n for t, items in amplitude.items() if t not in (every, auto) for n, _, _ in items}
    by_itself = lambda groups: len(groups[auto])
    only = lambda groups: [i for t, items in groups.items() if t != every for i in items if i[0] not in both]

    def cell(event, service):
        """The event's own name in one service, then each value it sends."""
        if not event:
            return 'Not sent'
        name, _, vals = event
        if not vals:
            note = 'Details Amplitude adds itself' if name.startswith('[') else 'No values of its own'
            return f'{code(name)}<span class="table-description">{note}</span>'
        out = ''
        for v in vals:
            key = re.match(r'`(\w+)`', v)[1]
            shown = ''
            if service == 'Google':
                shown = (f'Shown as {built_in[key]}' if key in built_in else
                         f'Shown as {registered[key]}, once registered' if key in registered else 'Shown as Link URL or Link address')
                shown = f'<span class="table-description">{shown}</span>'
            out += f'<li>{inline(v)}{shown}</li>'
        return f'{code(name)}<ul class="event-values">{out}</ul>'

    # one row per plain name: view_page and page_view are the same thing, so they share a row
    rows, done = [], set()
    in_google = {plain[n]: (n, when, vals) for t, items in google.items() if t != every for n, when, vals in items}
    for groups in (amplitude, google):
        for title, items in groups.items():
            new = [i for i in items if plain[i[0]] not in done] if title != every else []
            if new:
                rows.append((title if groups is amplitude else f'{title}, Google Analytics only',))
            for i in new:
                name = plain[i[0]]
                done.add(name)
                label = f'<span class="{"same-in-both" if i[0] in both else "not-the-same"}">{name}</span>'
                rows.append((titled(label, inline(i[1])), cell(i if groups is amplitude else None, 'Amplitude'), cell(in_google.get(name), 'Google')))
    assert done == {plain[n] for n in names(amplitude) | names(google)}
    secs = [
        ('Compare every event', '  <p>Each event’s name and values, as each service receives them. Every event also carries <a href="#check-what-comes-with-every-event">what comes with every event</a>. A name in <span class="same-in-both">green</span> means both services get the same event; <span class="not-the-same">red</span> means they do not.</p>\n' + table('Event', rows)),
        ('See the differences', table('What to compare', differences)),
        ('Find each value', '  <p>The two services receive the same values and show them under different names.</p>\n' + table('Value', values)),
        ('Check what comes with every event', table('Value', rows_of(amplitude[every], google[every]))),
    ]
    head = head.replace(f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}', f'https://www.ux-guidelines.com/admin/{COMPARE_PAGE}')
    head = re.sub(r'<title>[^<]*</title>', '<title>Compare Events: Admin — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Internal reference: how the events in Amplitude and Google Analytics differ.">', head)
    nav = ''.join(f'      <li><a href="#{slug(t)}">{t}</a></li>\n' for t, _ in secs)
    body = f'''<header>
  <h1>Compare Events</h1>
  <p class="tagline">Amplitude and Google Analytics, <em>side by side</em>.</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="admin-layout">
<nav class="admin-nav" aria-label="On this page">
  <div class="admin-nav-sticky">
    <ul>
{nav}      <li><a href="#see-admin-pages">See other admin pages</a></li>
    </ul>
  </div>
</nav>
<div class="admin-content">
<div class="admin-intro">
  <p>The site sends {len(sent & names(google))} events to both services, and {len(sent - names(google))} only to Amplitude. Amplitude counts {by_itself(amplitude)} more by itself, and Google counts {by_itself(google)}.</p>
</div>
''' + ''.join(f'\n<section class="admin-section" id="{slug(t)}">\n  <h2 class="section-heading">{t}</h2>\n{b}</section>\n' for t, b in secs) + f'''
<section class="admin-section" id="see-admin-pages">
  <h2 class="section-heading">See other admin pages</h2>
  <p>Generated from <code>py/events.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
{page_links(COMPARE_PAGE)}
</section>
</div>
</div>
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Compare Events</div>\n</footer>\n\n</body>\n</html>\n'
    open(f'{ADMIN}/{COMPARE_PAGE}', 'w', encoding='utf-8').write(head + menu + body + NAV_SCRIPT + footer)
    print(f'admin/{COMPARE_PAGE}: {len(both)} events in both, {len(used)} values')


def page_links(but=None):
    """Cards for the admin pages; on a page itself, the front page and the others."""
    cards = [('', 'Admin', 'All the admin pages.')] if but else []
    return '  <div class="admin-links">\n' + ''.join(
        f'    <a href="/admin/{p}"><strong>{name}</strong><span>{text}</span></a>\n'
        for p, name, text in cards + [x for x in PAGES if x[0] != but]) + '  </div>'


def sync_shell():
    """Give every admin page the site's current menu, theme script, and file versions."""
    about = open(f'{SITE}/about.html', encoding='utf-8').read()
    shell = lambda s: s[s.index('</head>'):s.index('<header>')]
    menu = shell(about).replace('class="menu-link active"', 'class="menu-link"')
    menu = re.sub(r'href="(?=[a-z0-9-]+\.html)', 'href="/', menu)
    css, js = (re.search(rf'{f}\?v=\d+', about)[0] for f in (r'tokens\.css', r'tokens\.js'))
    theme = "<script>try{var t=localStorage.getItem('ux-theme');if(t&&t!=='light')document.documentElement.classList.add(t);}catch(e){}</script>"
    listed = {p for p, _, _ in PAGES} | {'index.html'}
    extra = {os.path.basename(p) for p in glob.glob(f'{ADMIN}/*.html')} - listed
    assert not extra, f'add to PAGES in py/gen_admin.py: {sorted(extra)}'
    for p in glob.glob(f'{ADMIN}/*.html'):
        s = open(p, encoding='utf-8').read()
        s = re.sub(r' *<div class="admin-links">.*?</div>', lambda m: page_links(os.path.basename(p)), s, flags=re.S)
        if 'class="menu-links' in s:
            s = s.replace(shell(s), menu)
        s = re.sub(r"<script>try\{var t=localStorage.*?</script>", lambda m: theme, s, count=1)
        s = re.sub(r'(href|src)="/?tokens\.(css|js)\?v=\d+"', lambda m: f'{m[1]}="/{css if m[2] == "css" else js}"', s)
        s = s.replace('href="favicon.svg"', 'href="/favicon.svg"')
        open(p, 'w', encoding='utf-8').write(s)


def front_page(head, menu):
    head = head.replace(f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}', 'https://www.ux-guidelines.com/admin/')
    head = re.sub(r'<title>[^<]*</title>', '<title>Admin — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Internal reference: every admin page for UX Guidelines.">', head)
    body = f'''<header>
  <h1>Admin</h1>
  <p class="tagline">The pages that help <em>run</em> UX Guidelines.</p>
  <p class="subtitle">These pages stay on this computer. They are not linked from the site, uploaded, or on GitHub.</p>
</header>

<main class="admin-home">
{page_links()}
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Admin</div>\n</footer>\n\n</body>\n</html>\n'
    open(f'{ADMIN}/index.html', 'w', encoding='utf-8').write(head + menu + body + footer)
    print(f'admin/index.html: {len(PAGES)} pages')


def counts():
    """The numbers in admin/roadmap.md, read from the site."""
    def read(name):
        return open(f'{SITE}/{name}', encoding='utf-8').read()
    pages = {os.path.basename(p): open(p, encoding='utf-8').read() for p in glob.glob(f'{SITE}/*.html') if not p.endswith('/404.html')}
    groups = json.loads(re.search(r'UX_MENU_TYPES = (\[\{.*?\}\]);', read('tokens.js'))[1])
    out = {
        'pages': len(pages),
        'guidelines': sum('class="references"' in s for s in pages.values()),
        'cards': sum(s.count('<article class="card"') for s in pages.values()),
        'languages': 1 + sum(os.path.isdir(f'{SITE}/{d}') for d in ('fr', 'de', 'sv', 'es', 'ja', 'zh', 'ko')),
        'search': len(json.loads(read('search-index.json'))),
        'people': pages['people.html'].count('class="person-entry" id="p-'),
        'terms': len(re.findall(r'"@type": ?"DefinedTerm"', pages['glossary.html'])),
        'types': len(groups),
        'tasks': len(re.findall(r'<section class="section" data-name', pages['index.html'].split('data-view="task"')[1])),
        'urls': read('sitemap.xml').count('<url>'),
        'events': sum(len(i) for t, i in events('Google', 'Amplitude') if t not in ('Send with every event', 'Count automatically')),
    }
    words = 'zero one two three four five six seven eight nine ten'.split()
    return {k: words[n] if n <= 10 else f'{n:,}' for k, n in out.items()}


def search_counts():
    """The numbers and the example in admin/seo-and-aeo.md, read from the site."""
    import gen_meta as gm
    pages = {p: open(f'{SITE}/{p}.html', encoding='utf-8').read() for p in gm.public_pages()}
    plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s)).strip()
    day = lambda iso: f'{iso[5:7]}/{iso[8:]}/{iso[2:4]}'
    page = pages['fitts-law']
    article, crumbs = gm.get_ld(page)['@graph']
    bare = [p for p, s in pages.items() if not gm.get_ld(s)]
    rules = open(f'{SITE}/.htaccess', encoding='utf-8').read()
    rules = rules[rules.index('# BEGIN localized'):rules.index('# END localized')]
    names = [plain(re.search(r'<h1[^>]*>(.*?)</h1>', pages[p], re.S)[1]) for p in bare]
    return {
        'title': plain(re.search(r'<title>(.*?)</title>', page)[1]),
        'description': gm.meta(page, 'description'),
        'canonical': re.search(r'<link rel="canonical" href="([^"]+)"', page)[1],
        'alternates': 'zero one two three four five six seven eight nine ten'.split()[len(re.findall(r'<link rel="alternate" hreflang="(?!en"|x-default)', page))],
        'type': article['@type'], 'author': article['author']['name'], 'image': article['image'],
        'published': day(article['datePublished']), 'modified': day(article['dateModified']),
        'breadcrumb': ' › '.join(i['name'] for i in crumbs['itemListElement']),
        'redirects': f"{len(re.findall(r'^RewriteRule .*R=301', rules, re.M)):,}",
        'longest': str(max(len(plain(re.search(r'<title>(.*?)</title>', open(p, encoding='utf-8').read())[1]))
                           for p in glob.glob(f'{SITE}/*.html') + glob.glob(f'{SITE}/??/*.html') if not p.endswith('/404.html'))),
        'limit': str(gm.LIMIT),
        'long': str(sum(len(gm.meta(s, 'description')) > 160 for s in pages.values())),
        'images': f"{len(glob.glob(f'{SITE}/og/*/*.png')):,}",
        'drawings': f"{sum(len(json.load(open(p, encoding='utf-8'))) for p in glob.glob(f'{SITE}/py/alts/*.json')):,}",
        'citations': str(sum(bool(c.get('apa')) for c in json.load(open(f'{SITE}/citations.json', encoding='utf-8')).values())),
        'unlabeled_names': ', '.join(names[:-1]) + ', and ' + names[-1] if len(names) > 1 else ''.join(names),
    }


def code_examples():
    """The code of one guideline, for {code:...} in admin/seo-and-aeo.md, as it is in the site's files."""
    import gen_meta as gm
    import textwrap
    page = open(f'{SITE}/fitts-law.html', encoding='utf-8').read()
    url = 'https://www.ux-guidelines.com/fitts-law.html'
    def lines(*patterns):
        return '\n'.join(m for p in patterns for m in re.findall(p, page))
    def part(start, end):
        i = page.index(start)
        i = page.rindex('\n', 0, i) + 1
        return textwrap.dedent(page[i:page.index(end, i)].rstrip())   # up to `end`, without it
    entry = next(u for u in re.findall(r'  <url>.*?</url>', open(f'{SITE}/sitemap.xml', encoding='utf-8').read(), re.S) if f'<loc>{url}</loc>' in u)
    return {
        'head': lines(r'<title>.*?</title>', r'<meta name="description"[^>]*>', r'<link rel="canonical"[^>]*>',
                      r'<meta property="og:[^>]*>', r'<meta name="twitter:[^>]*>'),
        'languages': lines(r'<link rel="alternate" hreflang=[^>]*>'),
        'facts': '<script type="application/ld+json">\n' + json.dumps(gm.get_ld(page), indent=2, ensure_ascii=False) + '\n</script>',
        'answer': part('<h1>', '</div>') + '\n\n' + part('<div class="law-content">', '</section>'),
        'drawing': re.search(r'<div role="img"[^>]*>', page)[0],
        'sitemap': textwrap.dedent(entry),
        'robots': open(f'{SITE}/robots.txt', encoding='utf-8').read().strip(),
        'llms': next(l for l in open(f'{SITE}/llms.txt', encoding='utf-8') if f'({url})' in l).strip(),
    }


def notes_page(name, head, tagline, n, code=None):
    """admin/<name>.html from admin/<name>.md: sections of paragraphs and bullets,
    with {counts} filled in, ### headings, {code:name} for a block of code, and [Small], [Medium], or [Large] after an idea's name."""
    file = f'{name}.html'
    label = next(l for p, l, _ in PAGES if p == file)
    intro, *parts = open(f'{ADMIN}/{name}.md', encoding='utf-8').read().strip().split('\n## ')

    def text(s):
        s = re.sub(r'\{(\w+)\}', lambda m: n[m[1]], s)
        return re.sub(r'^(<strong>.*?</strong>) \[(Small|Medium|Large)\]', r'\1 <span class="tag">\2</span>', inline(s))

    def cap(s):   # a count spelled out at the start of a sentence
        return re.sub(r'(^|</strong> |\. )([a-z])', lambda m: m[1] + m[2].upper(), s)
    secs = []
    for part in parts:
        title, _, rest = part.partition('\n')
        body = ''
        for block in rest.strip().split('\n\n'):
            shown = re.match(r'\{code:(\w+)\}$', block)
            if shown:
                body += (f'  <div class="code-example"><pre>{html.escape(code[shown[1]], quote=False)}</pre>'
                         + copy_icon(f'Copy the code: {heading.lower()}') + '</div>\n')
            elif block.startswith('### '):
                heading = block[4:]
                body += f'  <h3 class="code-title">{heading}</h3>\n'
            elif block.startswith('- '):
                body += '  <ul class="admin-list">\n' + ''.join(f'    <li>{cap(text(i))}</li>\n' for i in block[2:].split('\n- ')) + '  </ul>\n'
            else:
                body += f'  <p>{text(block)}</p>\n'
        secs.append((title.strip(), body))
    nav = ''.join(f'      <li><a href="#{slug(t)}">{t}</a></li>\n' for t, _ in secs)
    main = f'''<header>
  <h1>{label}</h1>
  <p class="tagline">{tagline}</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="admin-layout">
<nav class="admin-nav" aria-label="On this page">
  <div class="admin-nav-sticky">
    <ul>
{nav}      <li><a href="#see-admin-pages">See other admin pages</a></li>
    </ul>
  </div>
</nav>
<div class="admin-content">
<div class="admin-intro">
{"".join(f"  <p>{text(p)}</p>" + chr(10) for p in intro.strip().split(chr(10) * 2))}</div>
''' + ''.join(f'\n<section class="admin-section" id="{slug(t)}">\n  <h2 class="section-heading">{t}</h2>\n{b}</section>\n' for t, b in secs) + f'''
<section class="admin-section" id="see-admin-pages">
  <h2 class="section-heading">See other admin pages</h2>
  <p>Generated from <code>admin/{name}.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
{page_links(file)}
</section>
</div>
</div>
</main>
'''
    footer = f'\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · {label}</div>\n</footer>\n\n</body>\n</html>\n'
    assert '&' not in html.unescape(re.sub(r'<pre>.*?</pre>|<[^>]+>', '', main, flags=re.S)), 'ampersand in admin copy: write "and"'
    if code:
        main += '<span id="copy-status" class="copy-message" role="status"></span>\n' + COPY_SCRIPT
    open(f'{ADMIN}/{file}', 'w', encoding='utf-8').write(head + main + NAV_SCRIPT + footer)
    print(f'admin/{file}: {len(secs)} sections')


def roadmap_page():
    page = open(f'{ADMIN}/roadmap.html', encoding='utf-8').read()
    notes_page('roadmap', page[:page.index('<header>')], 'Everything the site does, where it lives, and what could come <em>next</em>.', counts())


def search_page(head, menu):
    head = head.replace(f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}', f'https://www.ux-guidelines.com/admin/{SEARCH_PAGE}')
    head = re.sub(r'<title>[^<]*</title>', '<title>SEO and AEO: Admin — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Internal reference: how UX Guidelines handles search engines and answer engines.">', head)
    notes_page('seo-and-aeo', head + menu, 'How search engines and AI tools find, read, and <em>quote</em> the site.', {**counts(), **search_counts()}, code_examples())


def design_page(head, menu):
    head = head.replace(f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}', f'https://www.ux-guidelines.com/admin/{DESIGN_PAGE}')
    head = re.sub(r'<title>[^<]*</title>', '<title>Design System: Admin — UX Guidelines</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Internal reference: the colors, type, components, and drawings UX Guidelines is made of.">', head)
    head = head.replace('</style>', ds.CSS + '</style>', 1)
    secs = ds.sections()
    nav = ''.join(f'      <li><a href="#{slug(t)}">{t}</a></li>\n' for t, _ in secs)
    body = f'''<header>
  <h1>Design System</h1>
  <p class="tagline">What UX Guidelines is <em>made of</em>.</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="admin-layout">
<nav class="admin-nav" aria-label="On this page">
  <div class="admin-nav-sticky">
    <ul>
{nav}      <li><a href="#see-admin-pages">See other admin pages</a></li>
    </ul>
  </div>
</nav>
<div class="admin-content design-system">
'''
    for t, content in secs:
        body += f'\n<section class="admin-section" id="{slug(t)}">\n  <h2 class="section-heading">{t}</h2>\n  {content}\n</section>\n'
    body += f'''
<section class="admin-section" id="see-admin-pages">
  <h2 class="section-heading">See other admin pages</h2>
  <p>Generated from <code>tokens.css</code> by <code>py/gen_design_system.py</code>. Other internal pages, none linked from the site:</p>
{page_links(DESIGN_PAGE)}
</section>
</div>
</div>
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Design System</div>\n</footer>\n\n</body>\n</html>\n'
    open(f'{ADMIN}/{DESIGN_PAGE}', 'w', encoding='utf-8').write(head + menu + body + ds.SCRIPT + NAV_SCRIPT + footer)
    print(f'admin/{DESIGN_PAGE}: {len(secs)} sections')


def main():
    sync_shell()
    meta, title, intro, sections = parse(open(SKILL, encoding='utf-8').read())
    name = meta.get('name', 'add-guideline-page')
    rm = open(f'{ADMIN}/roadmap.html', encoding='utf-8').read()
    head_end = rm.index('</head>')
    head = rm[:head_end]
    head = head.replace('data-page="roadmap"', 'data-page="admin"')
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="Internal reference: the skill that adds a guideline page, from research to a checked page in eight languages.">', head)
    head = re.sub(r'<title>[^<]*</title>', '<title>Claude: Add a Guideline Page — UX Guidelines</title>', head)
    head = head.replace('https://www.ux-guidelines.com/admin/roadmap.html', f'https://www.ux-guidelines.com/admin/{CLAUDE_PAGE}')
    css = head[head.index('<style>') + 7:head.index('</style>')]
    # roadmap.html's own rules, without the ones PAGE_CSS writes itself (its link rules stay)
    own = r'\.admin-(list|links|home|example|values|meta|key)(?! a\b)|\.admin-content > \.admin-section'
    css = '\n'.join(l for l in css.split('\n') if not re.search(own, l)) + PAGE_CSS
    head = head[:head.index('<style>') + 7] + css + head[head.index('</style>'):]
    menu = rm[head_end:rm.index('<header>')]

    ids = [slug(s['title']) for s in sections]
    nav = '\n'.join(f'      <li><a href="#{i}">{html.escape(s["title"])}</a></li>' for i, s in zip(ids, sections))
    nav += '\n      <li><a href="#admin-pages">See other admin pages</a></li>'
    body = f'''<header>
  <h1>Claude</h1>
  <p class="tagline">{inline(title)}: the skill Claude runs, from research to <em>live</em>.</p>
  <p class="subtitle">An internal reference. This page is not linked from the site and is hidden from search engines.</p>
</header>

<main>
<div class="admin-layout">
<nav class="admin-nav" aria-label="On this page">
  <div class="admin-nav-sticky">
    <ul>
{nav}
    </ul>
  </div>
</nav>
<div class="admin-content">
<div class="admin-intro">
  <p>{inline(meta.get("description", ""))}</p>
  <div class="admin-example"><code>/{name} Trust Calibration, Algorithm Aversion</code><span>Or ask in plain words: “add Trust Calibration.”</span></div>
{"".join(f"  <p>{inline(p)}</p>" + chr(10) for p in intro)}</div>
'''
    for sid, s in zip(ids, sections):
        lead = ''.join(f'\n  <p>{inline(p)}</p>' for p in s['lead'])
        body += f'\n<section class="admin-section" id="{sid}">\n  <h2 class="section-heading">{html.escape(s["title"])}</h2>{lead}\n  <ul class="admin-list">\n'
        for h, b in s['items']:
            lead_in = f'<strong>{inline(h)}.</strong> ' if h else ''
            body += f'    <li>{lead_in}{inline(b)}</li>\n'
        body += '  </ul>\n</section>\n'
    body += f'''
<section class="admin-section" id="admin-pages">
  <h2 class="section-heading">See other admin pages</h2>
  <p>Generated from <code>.claude/skills/{name}/SKILL.md</code> by <code>py/gen_admin.py</code>. Other internal pages, none linked from the site:</p>
{page_links(CLAUDE_PAGE)}
</section>
</div>
</div>
</main>
'''
    footer = '\n<footer>\n  <div class="copyright">© Patrick Neeman 2026 • UX Guidelines · Claude</div>\n</footer>\n\n</body>\n</html>\n'
    out = head + menu + body + NAV_SCRIPT + footer
    text = re.sub(r'&(lt|gt|amp|quot|#x27);', '', re.sub(r'<[^>]+>', '', body))
    assert '&' not in text, 'ampersand in admin copy: write "and"'
    open(f'{ADMIN}/{CLAUDE_PAGE}', 'w', encoding='utf-8').write(out)
    print(f'admin/{CLAUDE_PAGE}: {len(sections)} sections, {sum(len(s["items"]) for s in sections)} steps from {os.path.relpath(SKILL, SITE)}')

    for service in SERVICES:
        service_page(service, head, menu)
    compare_page(head, menu)
    roadmap_page()
    search_page(head, menu)
    design_page(head, menu)
    front_page(head, menu)


if __name__ == '__main__':
    main()
