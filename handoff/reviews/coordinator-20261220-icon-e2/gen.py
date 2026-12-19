#!/usr/bin/env python3
"""Draws the current icon E and three improved candidates (E2-A, E2-B, E2-C) as SVG, renders them, and
makes a comparison sheet and a search-list mock. Run: python3 gen.py <out-dir> <among3d.png>"""
import os, subprocess, sys
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1]
AMONG = sys.argv[2]
FONT = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
JP = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
os.makedirs(OUT, exist_ok=True)
_font = TTFont(FONT)

def text_path(s, cx, cy, size):
    gs, cmap, upm = _font.getGlyphSet(), _font.getBestCmap(), _font['head'].unitsPerEm
    k = size / upm
    names = [cmap[ord(c)] for c in s]
    width = sum(gs[n].width for n in names) * k
    # centre the digits on cy using the cap height
    cap = _font['OS/2'].sCapHeight * k
    x, base = cx - width / 2, cy + cap / 2
    pen = SVGPathPen(gs)
    for n in names:
        gs[n].draw(TransformPen(pen, (k, 0, 0, -k, x, base)))
        x += gs[n].width * k
    return pen.getCommands()

BG_BLUE = "<stop offset='0' stop-color='#4f7cf0'/><stop offset='0.55' stop-color='#22409f'/><stop offset='1' stop-color='#111d55'/>"
BG_AMBER = "<stop offset='0' stop-color='#ffc65c'/><stop offset='0.55' stop-color='#f08a1c'/><stop offset='1' stop-color='#b5530a'/>"
DARK_BODY = "<stop offset='0' stop-color='#7b8496'/><stop offset='0.45' stop-color='#454c5c'/><stop offset='1' stop-color='#20242e'/>"
DARK_BODY2 = "<stop offset='0' stop-color='#9aa3b6'/><stop offset='0.42' stop-color='#4d5568'/><stop offset='1' stop-color='#232833'/>"
LIGHT_BODY = "<stop offset='0' stop-color='#ffffff'/><stop offset='0.5' stop-color='#e3e8ef'/><stop offset='1' stop-color='#a9b2c1'/>"
KEY_DARK = "<stop offset='0' stop-color='#5d6679'/><stop offset='1' stop-color='#2c323f'/>"
KEY_DARK2 = "<stop offset='0' stop-color='#4c5568'/><stop offset='1' stop-color='#232935'/>"
EQ_AMBER = "<stop offset='0' stop-color='#ffbe55'/><stop offset='1' stop-color='#d9821e'/>"
EQ_BLUE = "<stop offset='0' stop-color='#5b8cff'/><stop offset='1' stop-color='#2747b8'/>"
SILVER = "<stop offset='0' stop-color='#f4f6fa'/><stop offset='0.5' stop-color='#b9c1cf'/><stop offset='1' stop-color='#8a93a5'/>"
BEZEL = "<stop offset='0' stop-color='#3a404d'/><stop offset='1' stop-color='#1c2029'/>"

CURRENT = dict(name='E（今）', bg=BG_BLUE, body=DARK_BODY, rim=('#ffffff', 0.55, 1.0), frame=SILVER, eq=EQ_AMBER, key=KEY_DARK,
               body_r=(34, 24, 40, 56, 8.5), frame_r=(37.6, 28.4, 32.8, 22.6, 4), lcd=(39.6, 30.4, 28.8, 18.6, 2.6),
               digits=12.6, keys=([39.2, 50.2, 61.2], [57.5, 67.5], 7.6, 7.2), shadow=0.55)
BIG = dict(body_r=(32, 21, 44, 62, 9), frame_r=(35, 24.5, 38, 27, 4.5), lcd=(37.2, 26.7, 33.6, 22.6, 3),
           digits=17.5, keys=([35.6, 49.3, 63.0], [56.8, 68.6], 9.4, 9.0))
A = dict(CURRENT, name='E2-A 読みやすく', body=DARK_BODY2, rim=('#e8eeff', 0.95, 1.4), **BIG)
B = dict(CURRENT, name='E2-B 明るい本体', body=LIGHT_BODY, rim=('#ffffff', 0.9, 1.0), frame=BEZEL, key=KEY_DARK2, shadow=0.8, **BIG)
C = dict(A, name='E2-C オレンジの地', bg=BG_AMBER, eq=EQ_BLUE)
VARIANTS = [('E-now', CURRENT), ('E2-A', A), ('E2-B', B), ('E2-C', C)]

def svg(p, scale):
    bx, by, bw, bh, br = p['body_r']
    fx, fy, fw, fh, fr = p['frame_r']
    lx, ly, lw, lh, lr = p['lcd']
    XS, YS, KW, KH = p['keys']
    keys = ''
    for r, y in enumerate(YS):
        for c, x in enumerate(XS):
            last = r == len(YS) - 1 and c == len(XS) - 1
            g = 'gEa' if last else 'gEk'
            keys += (f"<rect x='{x}' y='{y + 0.9:.1f}' width='{KW}' height='{KH}' rx='2.2' fill='#0b0f18' opacity='0.55'/>"
                     f"<rect x='{x}' y='{y}' width='{KW}' height='{KH}' rx='2.2' fill='url(#{g})'/>"
                     f"<rect x='{x + 0.7:.1f}' y='{y + 0.5:.2f}' width='{KW - 1.4:.1f}' height='1.2' rx='0.6' fill='#ffffff' opacity='0.3'/>")
            if last:
                w = KW * 0.53; x0 = x + (KW - w) / 2; h = KH * 0.13
                keys += (f"<rect x='{x0:.2f}' y='{y + KH * 0.34:.2f}' width='{w:.2f}' height='{h:.2f}' rx='{h/2:.2f}' fill='#fff'/>"
                         f"<rect x='{x0:.2f}' y='{y + KH * 0.55:.2f}' width='{w:.2f}' height='{h:.2f}' rx='{h/2:.2f}' fill='#fff'/>")
    root2 = text_path('√2', lx + lw / 2, ly + lh / 2, p['digits'])
    rc, ro, rw = p['rim']
    G = f"transform='translate(54 54) scale({scale}) translate(-54 -54)'"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" viewBox="0 0 108 108">
<defs><radialGradient id='gEbg' cx='0.35' cy='0.25' r='0.95'>{p['bg']}</radialGradient>
<linearGradient id='gEb' x1='0' y1='0' x2='0.35' y2='1'>{p['body']}</linearGradient>
<linearGradient id='gEe' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='{rc}' stop-opacity='{ro}'/><stop offset='0.4' stop-color='{rc}' stop-opacity='0.12'/><stop offset='1' stop-color='#000000' stop-opacity='0.25'/></linearGradient>
<linearGradient id='gEs' x1='0' y1='0' x2='1' y2='1'>{p['frame']}</linearGradient>
<linearGradient id='gEl' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#b9c9b0'/><stop offset='0.25' stop-color='#d7e3cf'/><stop offset='1' stop-color='#c3d3ba'/></linearGradient>
<linearGradient id='gEk' x1='0' y1='0' x2='0' y2='1'>{p['key']}</linearGradient>
<linearGradient id='gEa' x1='0' y1='0' x2='0' y2='1'>{p['eq']}</linearGradient>
<filter id='fEs' x='-30%' y='-30%' width='160%' height='170%'><feGaussianBlur stdDeviation='2.2'/></filter>
<clipPath id='safe'><circle cx='54' cy='54' r='35'/></clipPath></defs>
<rect width='108' height='108' fill='url(#gEbg)'/>
<g {G}>
<g clip-path='url(#safe)'><rect x='{bx + 1.5}' y='{by + 3.5}' width='{bw}' height='{bh}' rx='{br}' fill='#050914' opacity='{p['shadow']}' filter='url(#fEs)'/></g>
<rect x='{bx}' y='{by}' width='{bw}' height='{bh}' rx='{br}' fill='url(#gEb)'/>
<rect x='{bx + 0.5}' y='{by + 0.5}' width='{bw - 1}' height='{bh - 1}' rx='{br - 0.5}' fill='none' stroke='url(#gEe)' stroke-width='{rw}'/>
<rect x='{fx}' y='{fy}' width='{fw}' height='{fh}' rx='{fr}' fill='url(#gEs)'/>
<rect x='{lx}' y='{ly}' width='{lw}' height='{lh}' rx='{lr}' fill='url(#gEl)'/>
<rect x='{lx}' y='{ly}' width='{lw}' height='1.4' rx='0.7' fill='#7f9278' opacity='0.55'/>
<path d='{root2}' fill='#1b2a20'/>
{keys}
</g></svg>"""

def render(svgtext, px, path):
    tmp = path + '.svg'
    open(tmp, 'w').write(svgtext)
    subprocess.run(['rsvg-convert', '-w', str(px), '-h', str(px), tmp, '-o', path], check=True)
    return Image.open(path).convert('RGBA')

def rounded(im, size, radius_frac=0.2):
    im = im.resize((size, size), Image.LANCZOS)
    m = Image.new('L', (size * 4, size * 4), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=int(size * 4 * radius_frac), fill=255)
    im.putalpha(m.resize((size, size), Image.LANCZOS))
    return im

def launcher_circle(im432, size):
    c = im432.crop((72, 72, 360, 360))  # the 72/108 viewport of the adaptive icon
    c = c.resize((size, size), Image.LANCZOS)
    m = Image.new('L', (size * 4, size * 4), 0)
    ImageDraw.Draw(m).ellipse([0, 0, size * 4 - 1, size * 4 - 1], fill=255)
    c.putalpha(m.resize((size, size), Image.LANCZOS))
    return c

store, launch = {}, {}
for key, p in VARIANTS:
    store[key] = render(svg(p, 83.2 / p['body_r'][3]), 1024, f'{OUT}/{key}-play-1024.png')
    launch[key] = render(svg(p, 0.94), 432, f'{OUT}/{key}-launcher-432.png')
    store[key].resize((512, 512), Image.LANCZOS).convert('RGB').save(f'{OUT}/{key}-play-512.png')

store['E-now'] = Image.open(os.path.join(os.path.dirname(OUT), 'play-E-actual.png')).convert('RGBA').resize((1024, 1024), Image.LANCZOS)  # the icon on Play now
# --- comparison sheet
f = ImageFont.truetype(JP, 26); fs = ImageFont.truetype(JP, 20)
for theme, bgc, fg in [('light', (255, 255, 255), (30, 30, 30)), ('dark', (18, 20, 26), (235, 235, 235))]:
    W, H = 1500, 120 + 4 * 260
    sheet = Image.new('RGB', (W, H), bgc); d = ImageDraw.Draw(sheet)
    cols = [('Play 192', 70), ('Play 96', 330), ('Play 48', 500), ('ランチャー 丸 96', 640), ('ランチャー 丸 48', 830)]
    for t, x in cols: d.text((x, 40), t, font=fs, fill=fg)
    for i, (key, p) in enumerate(VARIANTS):
        y = 110 + i * 260
        for sz, x in [(192, 70), (96, 330), (48, 500)]:
            ic = rounded(store[key], sz); sheet.paste(ic, (x, y + (192 - sz) // 2), ic)
        for sz, x in [(96, 640), (48, 830)]:
            ic = launcher_circle(launch[key], sz); sheet.paste(ic, (x, y + (192 - sz) // 2), ic)
        d.text((960, y + 80), p['name'], font=f, fill=fg)
    sheet.save(f'{OUT}/compare-{theme}.png')

# --- search-list mock: put each candidate in the place of QCalc's icon in the "E" column of the 12-16 mock
base = Image.open(AMONG).convert('RGB')
def find_box(img, x0, y0, x1, y1):
    reg = img.crop((x0, y0, x1, y1)).convert('RGB')
    bgpx = reg.getpixel((2, 2)); px = reg.load(); xs, ys = [], []
    for yy in range(reg.size[1]):
        for xx in range(reg.size[0]):
            r, g, b = px[xx, yy]
            if abs(r - bgpx[0]) + abs(g - bgpx[1]) + abs(b - bgpx[2]) > 60: xs.append(xx); ys.append(yy)
    return (x0 + min(xs), y0 + min(ys), x0 + max(xs), y0 + max(ys))
k = base.size[0] / 1400
boxes = [find_box(base, int(760), int(270), int(900), int(400)), find_box(base, int(760), int(1310), int(900), int(1445))]
panel_l = base.crop((int(345 * k), 0, int(695 * k), int(485 * k)))
panel_d = base.crop((int(345 * k), int(495 * k), int(695 * k), int(980 * k)))
pw, ph = panel_l.size
mock = Image.new('RGB', (pw * 4 + 30, ph * 2 + 70), (120, 120, 120)); dm = ImageDraw.Draw(mock)
for i, (key, p) in enumerate(VARIANTS):
    for j, (panel, box, top) in enumerate([(panel_l, boxes[0], 0), (panel_d, boxes[1], int(495 * k))]):
        pnl = panel.copy()
        x0, y0, x1, y1 = box; sz = max(x1 - x0, y1 - y0) + 1
        px0, py0 = x0 - int(345 * k), y0 - top
        bgc = pnl.getpixel((px0 - 6, py0 + sz // 2))
        ImageDraw.Draw(pnl).rectangle([px0 - 2, py0 - 2, px0 + sz + 2, py0 + sz + 2], fill=bgc)
        ic = rounded(store[key], sz); pnl.paste(ic, (px0, py0), ic)
        ImageDraw.Draw(pnl).rectangle([0, ph - 60, pw, ph], fill=bgc)
        ImageDraw.Draw(pnl).text((30, ph - 52), p['name'], font=f, fill=(200, 200, 200) if j else (60, 60, 60))
        mock.paste(pnl, (i * (pw + 10), j * (ph + 10)))
dm.text((20, ph * 2 + 28), '見本：QCalc 以外のアプリは架空（12-16 に、日本の「関数電卓」の検索に多い立体の電卓をまねて描いたもの）。', font=fs, fill=(255, 255, 255))
mock.save(f'{OUT}/search-mock-e2.png')
print('ok', boxes)
