#!/usr/bin/env python3
"""Check that every public page is reachable in every language on a running site.

For each page in the menu (plus the home page) and each language, this asks the
server for the page's canonical address and expects:

  1. 200 OK, serving the right page (its <link rel="canonical"> names that page)
  2. the page's translation overlay, i18n/<lang>/<page>.json, to load (200)
  3. for French, German and Spanish, the English-slug address
     (/fr/fitts-law.html) to redirect permanently to the localized one
     (/fr/loi-de-fitts.html)

The live server runs on .htaccess; the local PHP router serves both slug forms
directly, so against localhost an English-slug address may answer 200 instead
of redirecting, as long as it serves the right page.

  python3 py/check_live.py                          # the live site
  python3 py/check_live.py --base http://localhost:4178

Exit code 0 = every page found in every language; 1 = failures printed.
"""
import argparse
import os
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slugs import LANGS, TRANSLATED, build

UA = 'ux-guidelines-check-live/1.0'


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


OPENER = urllib.request.build_opener(NoRedirect)


def fetch(url):
    """(status, location, body) without following redirects."""
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    try:
        with OPENER.open(req, timeout=30) as r:
            return r.status, r.headers.get('Location'), r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('Location'), ''
    except Exception as e:          # DNS, timeout, refused connection
        return None, None, str(e)


def page_url(base, lang, local):
    prefix = '' if lang == 'en' else f'{lang}/'
    return f'{base}/{prefix}' + ('' if local == 'index' else f'{local}.html')


def checks(base):
    """Every (description, function) pair to run; each function returns an
    error string, or None when the check passes."""
    slugs = build()
    pages = ['index'] + sorted(slugs['fr'])
    local_server = re.match(r'https?://(localhost|127\.0\.0\.1)', base) is not None
    out = []

    # Every language serves the English page shell, so the canonical link says
    # which page arrived. (data-page is a short internal name, not the slug.)
    def is_page(body, en):
        want = 'https://www.ux-guidelines.com/' + ('' if en == 'index' else f'{en}.html')
        return f'<link rel="canonical" href="{want}">' in body

    def served(url, en):
        status, loc, body = fetch(url)
        if status != 200:
            return f'{url} -> {status or body}' + (f' (to {loc})' if loc else '')
        if not is_page(body, en):
            m = re.search(r'<link rel="canonical" href="([^"]*)"', body)
            return f'{url} served the wrong page ({m.group(1) if m else "no canonical link"})'
        return None

    def overlay(lang, en):
        url = f'{base}/i18n/{lang}/{en}.json'
        status, _, body = fetch(url)
        return None if status == 200 else f'{url} -> {status or body}'

    def redirects(lang, en, local):
        url = f'{base}/{lang}/{en}.html'
        want = f'/{lang}/{local}.html'
        status, loc, body = fetch(url)
        if status in (301, 308) and loc and loc.endswith(want):
            return None
        if local_server and status == 200 and is_page(body, en):
            return None
        return f'{url} -> {status or body}' + (f' (to {loc})' if loc else '') + f', expected a 301 to {want}'

    for en in pages:
        for lang in ['en'] + LANGS:
            local = en if lang == 'en' else slugs[lang].get(en, en)
            url = page_url(base, lang, local)
            out.append((url, lambda url=url, en=en: served(url, en)))
            if lang != 'en':
                out.append((f'overlay {lang}/{en}', lambda lang=lang, en=en: overlay(lang, en)))
            if lang in TRANSLATED and local != en:
                out.append((f'redirect {lang}/{en}', lambda lang=lang, en=en, local=local: redirects(lang, en, local)))
    return pages, out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--base', default='https://www.ux-guidelines.com')
    ap.add_argument('--workers', type=int, default=8)
    args = ap.parse_args()
    base = args.base.rstrip('/')
    pages, todo = checks(base)
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        results = list(pool.map(lambda c: c[1](), todo))
    failures = [r for r in results if r]
    langs = 1 + len(LANGS)
    if failures:
        print(f'LIVE CHECK FAILED — {len(failures)} of {len(todo)} checks on {base}:')
        for msg in failures:
            print(f'  ✗ {msg}')
        sys.exit(1)
    print(f'Live check clean: all {len(pages)} pages found in all {langs} languages on {base} '
          f'({len(todo)} checks: pages, translation files, and localized-address redirects).')


if __name__ == '__main__':
    main()
