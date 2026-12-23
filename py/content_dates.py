"""When each page was first published and when its content last really changed.

Almost every commit touches every page (version numbers, menus, head tags), so
neither the file's mtime nor its last commit says anything about the content.
This compares the text a reader sees, from the page header to the footer and
leaving out the menu, banner, related links, and byline.

  published(page)      date the page was added to git
  modified(page)       date its English text last changed
  modified(page, lang) date its translation last changed

The results are kept in py/content-dates.json with a fingerprint of the text,
so git history is only walked for a page that is not in there yet; a changed
fingerprint means the page was edited today.
"""
import hashlib
import html
import json
import os
import re
import subprocess
from datetime import date

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIT = '/Applications/Xcode.app/Contents/Developer/usr/bin/git'
STORE = f'{SITE}/py/content-dates.json'
_store = None


def _git(*args):
    return subprocess.run([GIT, *args], cwd=SITE, capture_output=True, text=True, timeout=60).stdout


def text_print(s):
    """Fingerprint of the readable text of a page's HTML."""
    i = s.find('<header')
    s = s[i if i >= 0 else 0:]
    s = re.sub(r'<(script|style|svg|footer)\b.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<p class="byline">.*?</p>', ' ', s, flags=re.S)
    s = re.sub(r'<div class="related">.*?</div>', ' ', s, flags=re.S)
    s = re.sub(r'<(\w+) class="notebook[^>]*>.*?</\1>', ' ', s, flags=re.S)
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s)).replace('’', "'").replace('‘', "'")
    return hashlib.sha1(re.sub(r'\W+', ' ', s).strip().encode()).hexdigest()[:12]


def _file_print(rel, body):
    return text_print(body) if rel.endswith('.html') else hashlib.sha1(
        json.dumps(json.loads(body), sort_keys=True).encode()).hexdigest()[:12]


def _entry(rel):
    global _store
    if _store is None:
        _store = json.load(open(STORE)) if os.path.exists(STORE) else {}
    now = _file_print(rel, open(f'{SITE}/{rel}').read())
    e = _store.get(rel)
    today = date.today().isoformat()
    if e and e['print'] == now:
        return e
    if e:
        e.update(print=now, modified=today)
    else:
        log = [l.split() for l in _git('log', '--format=%H %cs', '--', rel).splitlines()]
        added = _git('log', '--diff-filter=A', '--format=%cs', '--', rel).split()
        changed = today
        for commit, day in log:          # newest first: walk back while the text is the same
            try:
                if _file_print(rel, _git('show', f'{commit}:{rel}')) != now:
                    break
            except ValueError:
                break
            changed = day
        e = {'published': added[-1] if added else today, 'modified': changed, 'print': now}
        _store[rel] = e
    return e


def _rel(page, lang):
    return f'i18n/{lang}/{page}.json' if lang and lang != 'en' else f'{page}.html'


def published(page, lang=None):
    return _entry(_rel(page, lang))['published']


def modified(page, lang=None):
    return _entry(_rel(page, lang))['modified']


def save():
    if _store is not None:
        with open(STORE, 'w') as f:
            json.dump(dict(sorted(_store.items())), f, indent=1)
            f.write('\n')
