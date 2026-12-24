#!/usr/bin/env python3
"""Put each card illustration's description into its page, for screen readers.

The descriptions live in py/alts/<page>.json, one object per illustration in
page order: {"card": the card's English title, "en": ..., "fr": ..., ...}.
This writes the English one onto the drawing (role="img" aria-label="...");
gen_pages.py swaps in the other languages. The card title is there so a card
that is moved, added, or renamed is caught instead of shifting every
description after it: check.py stops the deploy until the file matches.

  python3 py/gen_alts.py      # run after editing a description, before gen_pages.py
"""
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['en', 'fr', 'de', 'sv', 'es', 'ja', 'zh', 'ko']


def load(page):
    path = f'{SITE}/py/alts/{page}.json'
    return json.load(open(path)) if os.path.exists(path) else []


def attrs(text):
    return f'role="img" aria-label="{html.escape(text)}"'


def drawings(s):
    """[(card title, start and end of the drawing's opening tag)] in page order."""
    from gen_pages import Tree, plain
    order = Tree(s).order
    out = []
    for d in order:
        if not d.classes & {'demo', 'chart'}:
            continue
        card = d.parent
        title = next((plain(s[n.inner:n.end]) for n in order
                      if card.start < n.start < card.end and n.tag in ('h2', 'h3')), '')
        first = next((n for n in order if n.parent is d), None)
        out.append((title, first.start, first.inner) if first else (title, d.inner, d.inner))
    return out


def problems(page, s):
    """Why this page's drawings and its descriptions don't line up, if they don't."""
    have, want = load(page), drawings(s)
    if len(have) != len(want):
        return [f'{len(want)} illustrations but {len(have)} descriptions in py/alts/{page}.json']
    out = []
    for i, (a, (title, start, end)) in enumerate(zip(have, want), 1):
        if a['card'] != title:
            out.append(f'illustration {i} is on the card "{title}", but its description is for "{a["card"]}"')
        elif not all(a.get(l) for l in LANGS):
            out.append(f'illustration {i} has no description in ' + ', '.join(l for l in LANGS if not a.get(l)))
        elif attrs(a['en']) not in s[start:end]:
            out.append(f'illustration {i} does not carry its description (run gen_alts.py)')
    return out


def main():
    from gen_meta import public_pages
    changed = total = 0
    for page in public_pages():
        path = f'{SITE}/{page}.html'
        s = orig = open(path).read()
        have, want = load(page), drawings(s)
        if len(have) != len(want) or any(a['card'] != t for a, (t, _, _) in zip(have, want)):
            print(f'  {page}: skipped, ' + '; '.join(problems(page, s)[:2]))
            continue
        for a, (_, start, end) in reversed(list(zip(have, want))):
            tag = re.sub(r'\s(?:role|aria-label|aria-hidden|focusable)="[^"]*"', '', s[start:end])
            tag = re.sub(r'^<([a-z]+)', lambda m: f'<{m[1]} {attrs(a["en"])}', tag)
            s = s[:start] + tag + s[end:]
        total += len(have)
        if s != orig:
            open(path, 'w').write(s)
            changed += 1
    print(f'illustrations: {total} described, {changed} pages updated')


if __name__ == '__main__':
    main()
