#!/usr/bin/env python3
"""Generate per-page, per-language social share images into og/{lang}/{page}.png.

Title comes from the page h1 (translated via the TITLES table in i18n.js);
beneath it sits the page's subtitle (translated via the language overlays),
left-aligned, up to three lines. Pages that carry a hero portrait show it
full-bleed down the right edge, which narrows the text column.
Latin languages use Helvetica Neue; ja/zh use Hiragino Sans GB; ko uses Apple SD Gothic Neo.
"""
import glob
import json
import os
import re
from urllib.parse import unquote

from PIL import Image, ImageDraw, ImageFont

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['en', 'fr', 'de', 'es', 'ja', 'zh', 'sv', 'ko']
LANG_IDX = {'fr': 0, 'de': 1, 'es': 2, 'ja': 3, 'zh': 4, 'sv': 5, 'ko': 6}
W, H = 1200, 630
INK, GREY, ACCENT = (17, 17, 17), (107, 107, 107), (56, 189, 248)
IMG_W = 420          # width of the portrait panel on the right
IMG_GAP = 44         # clear space between the text column and that panel


def latin_font(size, weight):
    for idx in range(0, 14):
        try:
            f = ImageFont.truetype('/System/Library/Fonts/HelveticaNeue.ttc', size, index=idx)
            if weight == 'bold' and f.getname()[1] == 'Bold':
                return f
            if weight == 'regular' and f.getname()[1] in ('Regular', 'Plain'):
                return f
        except Exception:
            break
    return ImageFont.load_default()


def cjk_font(size, weight):
    idx = 2 if weight == 'bold' else 0  # W6 / W3 (index 1 and 3 are the .Interface faces)
    for i in (idx, 0):
        try:
            return ImageFont.truetype('/System/Library/Fonts/Hiragino Sans GB.ttc', size, index=i)
        except Exception:
            continue
    return ImageFont.load_default()


def korean_font(size, weight):
    want = 'Bold' if weight == 'bold' else 'Regular'
    for i in range(20):
        try:
            f = ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc', size, index=i)
        except OSError:
            break
        if f.getname() == ('Apple SD Gothic Neo', want):
            return f
    return ImageFont.load_default()


def font_for(lang, size, weight):
    if lang == 'ko':     # Korean wraps at spaces, so it is not one of the cjk languages below
        return korean_font(size, weight)
    return cjk_font(size, weight) if lang in ('ja', 'zh') else latin_font(size, weight)


def cover(src, w, h):
    """Scale and centre-crop an image to exactly w x h, like CSS object-fit: cover."""
    im = Image.open(src).convert('RGB')
    scale = max(w / im.width, h / im.height)
    im = im.resize((max(w, round(im.width * scale)), max(h, round(im.height * scale))), Image.LANCZOS)
    left, top = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((left, top, left + w, top + h))


def hero_for(page_html, site):
    """Path to the page's hero portrait, or None. Matched on the real file name
    so a mis-cased or misspelled image in images/ still resolves."""
    m = re.search(r'<img class="hero-img"[^>]*src="([^"]+)"', page_html)
    if not m:
        return None
    # the src is percent-encoded in the HTML; the file on disk is not
    path = os.path.join(site, unquote(m.group(1)))
    return path if os.path.exists(path) else None


def strip(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html)).strip()


def wrap(d, text, fnt, max_w, cjk):
    if d.textlength(text, font=fnt) <= max_w:
        return [text]
    lines, cur = [], ''
    units = list(text) if cjk else text.split(' ')
    joiner = '' if cjk else ' '
    for u in units:
        trial = (cur + joiner + u) if cur else u
        if d.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = u
    if cur:
        lines.append(cur)
    return lines


def titles_table():
    s = open(f'{SITE}/i18n.js').read()
    m = re.search(r'const TITLES = \{(.*?)\n  \};', s, re.DOTALL)
    table = {}
    for row in re.finditer(r'"([^"]+)": \[([^\]]+)\]', m.group(1)):
        vals = re.findall(r'"([^"]*)"', row.group(2))
        table[row.group(1).replace('’', "'")] = vals
    return table


def render(path, lang, title, desc, hero=None):
    """Card with the brand, the title, and the page's description right under it.
    A page with a hero portrait puts it full-bleed down the LEFT edge and shifts
    the whole text column to its right; without one the text starts at the margin."""
    img = Image.new('RGB', (W, H), '#ffffff')
    d = ImageDraw.Draw(img)
    PAD = 80
    TX = (IMG_W + IMG_GAP) if hero else PAD   # left edge of the text column
    MAXW = W - TX - PAD
    for y in range(0, 130):                   # the header wash starts after the portrait
        t = y / 130
        d.line([(IMG_W if hero else 0, y), (W, y)],
               fill=(int(0xec + 0x13 * t), int(0xee + 0x11 * t), int(0xf1 + 0x0e * t)))
    bf = latin_font(28, 'bold')
    d.text((TX, 54), 'UX Guidelines', fill=GREY, font=bf)

    cjk = lang in ('ja', 'zh')
    size = 84 if not hero else 72   # the narrower column needs a smaller start
    while size > 44:
        fnt = font_for(lang, size, 'bold')
        if len(wrap(d, title, fnt, MAXW, cjk)) <= 2:
            break
        size -= 6
    fnt = font_for(lang, size, 'bold')
    lines = wrap(d, title, fnt, MAXW, cjk)[:2]
    lh = int(size * 1.12)
    y = 178 if len(lines) == 1 else 152  # two-line titles start higher so the description clears the footer
    for ln in lines:
        d.text((TX, y), ln, fill=INK, font=fnt)
        y += lh

    if desc:
        df = font_for(lang, 34, 'regular')
        dlines = wrap(d, desc, df, MAXW, cjk)
        if len(dlines) > 3:
            dlines = dlines[:3]
            last = dlines[2]
            while d.textlength(last + '…', font=df) > MAXW and len(last) > 1:
                last = last[:-1].rstrip()
            dlines[2] = last.rstrip(' ,;:—-') + '…'
        y += 26
        for ln in dlines:
            d.text((TX, y), ln, fill=GREY, font=df)
            y += 46

    d.rounded_rectangle([TX, H - 62, TX + 88, H - 50], 6, fill=ACCENT)
    uf = latin_font(24, 'regular')
    uw = d.textlength('ux-guidelines.com', font=uf)
    d.text((W - PAD - uw, H - 72), 'ux-guidelines.com', fill=GREY, font=uf)
    if hero:
        img.paste(cover(hero, IMG_W, H), (0, 0))
    img.save(path, optimize=True)


def main():
    TIT = titles_table()
    pages = sorted(p for p in glob.glob(f'{SITE}/*.html')
                   if os.path.basename(p) != '404.html')
    for lang in LANGS:
        os.makedirs(f'{SITE}/og/{lang}', exist_ok=True)
    count = 0
    for f in pages:
        base = os.path.basename(f)[:-5]
        s = open(f).read()
        h1 = strip(re.search(r'<h1>(.*?)</h1>', s, re.DOTALL).group(1))
        tag_m = re.search(r'<p class="tagline">(.*?)</p>', s, re.DOTALL)
        sub_m = re.search(r'<p class="subtitle">(.*?)</p>', s, re.DOTALL)
        meta_m = re.search(r'<meta name="description" content="([^"]*)"', s)
        # the longer description: subtitle first, then the tagline, then the meta description
        en_tag = strip(sub_m.group(1)) if sub_m else (strip(tag_m.group(1)) if tag_m else (meta_m.group(1) if meta_m else ''))
        hero = hero_for(s, SITE)
        for lang in LANGS:
            title, tagline = h1, en_tag
            if lang != 'en':
                row = TIT.get(h1.replace('’', "'"))
                if row and row[LANG_IDX[lang]]:
                    title = row[LANG_IDX[lang]]
                op = f'{SITE}/i18n/{lang}/{base}.json'
                if os.path.exists(op):
                    d = json.load(open(op))
                    src = d.get('header .subtitle') or d.get('header .tagline')
                    if src:
                        tagline = strip(src[0])
                if title == h1 and lang != 'en' and base == 'index':
                    pass  # home keeps the brand title
            render(f'{SITE}/og/{lang}/{base}.png', lang, title, tagline, hero)
            count += 1
    print(f'generated {count} og images')


if __name__ == '__main__':
    main()
