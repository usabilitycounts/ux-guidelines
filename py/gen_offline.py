#!/usr/bin/env python3
"""Build offline.json: what Settings saves for offline reading (uxOffline in tokens.js).

The revision changes whenever any page or shared file does, which tells a device
that saved the site to fetch it again. Run after gen_pages.py; ftp_upload.py does.

  python3 py/gen_offline.py
"""
import glob
import hashlib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_meta import public_pages

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['fr', 'de', 'sv', 'es', 'ja', 'zh', 'ko']
SHARED = ['tokens.css', 'tokens.js', 'i18n.js', 'search-index.json', 'citations.json', 'favicon.svg', 'manifest.webmanifest']


def build():
    size = lambda p: os.path.getsize(f'{SITE}/{p}')
    home = open(f'{SITE}/index.html').read()
    script = open(f'{SITE}/tokens.js').read()
    version = {
        'tokens.css': re.search(r'tokens\.css(\?v=\d+)', home).group(1),
        'tokens.js': re.search(r'tokens\.js(\?v=\d+)', home).group(1),
        'i18n.js': re.search(r"/i18n\.js(\?v=\d+)'", script).group(1),
    }
    pages = ['index'] + sorted(p for p in public_pages() if p != 'index')
    images = sorted({m for p in pages for m in re.findall(r'src="(images/[^"]+)"', open(f'{SITE}/{p}.html').read())})
    built = {'en': [f'{p}.html' for p in pages], **{l: sorted(os.path.relpath(f, SITE) for f in glob.glob(f'{SITE}/{l}/*.html')) for l in LANGS}}
    digest = hashlib.sha1()
    for p in [f for l in built.values() for f in l] + SHARED + images:
        digest.update(p.encode())
        digest.update(open(f'{SITE}/{p}', 'rb').read())
    shared = sum(size(p) for p in SHARED)
    return {
        'revision': digest.hexdigest()[:12],
        'pages': pages,
        'files': [f'/{p}{version.get(p, "")}' for p in SHARED],
        'images': [f'/{p}' for p in images],
        'bytes': {l: shared + sum(size(p) for p in f) for l, f in built.items()},
        'imageBytes': sum(size(p) for p in images),
    }


if __name__ == '__main__':
    d = build()
    with open(f'{SITE}/offline.json', 'w') as f:
        json.dump(d, f, separators=(',', ':'))
        f.write('\n')
    print(f"offline.json: {len(d['pages'])} pages, {len(d['images'])} images, revision {d['revision']}")
