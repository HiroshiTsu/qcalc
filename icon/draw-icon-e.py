#!/usr/bin/env python3
"""Draws the launcher icon of QCalc 2.1.1 (the owner's choice of 12-16: design E of store/growth-2612, "a real calculator in 3D")
and writes it as SVG, in place of the icon that icon/draw-icon.py draws (the Q of 2.1.0 and before):

  icon/qcalc-icon.svg       the icon in color, in two layers (background and foreground)
  icon/qcalc-icon-mono.svg  the one-color shape for themed icons (Android 13 and later)

Then icon/make-icons.sh makes the WebP files of app/res/mipmap-* from them (the same names as before).

The drawing is that of store/growth-2612/icons/designs.mjs ('E-real-3d'): a calculator of QCalc's own shape (no maker's model, key
layout, colours or logo), a body of dark grey metal with a light edge, a silver frame round a liquid-crystal display that shows an
exact answer, √2, six keys (one amber "="), on QCalc's deep blue. The canvas is 108 x 108 like an adaptive icon; the foreground is
drawn 0.94 times the size of the store's icon round the centre, so that the body stays inside the circle of radius 33 that every
launcher shows (66/108); the tail of its soft shadow is cut at radius 32.4 (34.5 before the scaling), so that nothing is drawn outside. The digits are stored as outlines (Inter ExtraBold, SIL Open Font License), so that the
SVG looks the same without the font. Needs: python3 with fontTools.
"""
import os
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = sys.argv[1] if len(sys.argv) > 1 else '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
SCALE = 0.94  # the foreground round the centre (54, 54)


def text_path(s, cx, baseline, size):
    """the outline of s, centred on cx, its baseline at y (SVG: y down)"""
    font = TTFont(FONT)
    gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font['head'].unitsPerEm
    k = size / upm
    names = [cmap[ord(c)] for c in s]
    width = sum(gs[n].width for n in names) * k
    x = cx - width / 2
    pen = SVGPathPen(gs)
    for n in names:
        gs[n].draw(TransformPen(pen, (k, 0, 0, -k, x, baseline)))
        x += gs[n].width * k
    return pen.getCommands()


def key(x, y, w, h, grad):
    return (f"<rect x='{x}' y='{y + 0.9:.1f}' width='{w}' height='{h}' rx='2' fill='#0b0f18' opacity='0.55'/>"
            f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='2' fill='url(#{grad})'/>"
            f"<rect x='{x + 0.6:.1f}' y='{y + 0.45:.2f}' width='{w - 1.2:.1f}' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/>")


XS, YS, KW, KH = [39.2, 50.2, 61.2], [57.5, 67.5], 7.6, 7.2
keys = ''
for r, y in enumerate(YS):
    for c, x in enumerate(XS):
        last = r == 1 and c == 2
        keys += key(x, y, KW, KH, 'gEa' if last else 'gEk')
        if last:
            keys += (f"<rect x='{x + 1.8:.1f}' y='{y + 2.5}' width='4' height='0.95' rx='0.45' fill='#fff'/>"
                     f"<rect x='{x + 1.8:.1f}' y='{y + 4.0}' width='4' height='0.95' rx='0.45' fill='#fff'/>")
ROOT2 = text_path('√2', 54, 44.9, 12.6)
G = f"transform='translate(54 54) scale({SCALE}) translate(-54 -54)'"

color = f"""<?xml version="1.0" encoding="UTF-8"?>
<!-- QCalc icon (2.1.1, design E of store/growth-2612), in two layers. Written by icon/draw-icon-e.py: change the drawing there. -->
<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" viewBox="0 0 108 108">
<!--BACKGROUND-->
<defs><radialGradient id='gEbg' cx='0.35' cy='0.25' r='0.95'><stop offset='0' stop-color='#4f7cf0'/><stop offset='0.55' stop-color='#22409f'/><stop offset='1' stop-color='#111d55'/></radialGradient></defs>
<rect width='108' height='108' fill='url(#gEbg)'/>
<!--/BACKGROUND-->
<!--FOREGROUND-->
<defs>
<linearGradient id='gEb' x1='0' y1='0' x2='0.35' y2='1'><stop offset='0' stop-color='#7b8496'/><stop offset='0.45' stop-color='#454c5c'/><stop offset='1' stop-color='#20242e'/></linearGradient>
<linearGradient id='gEe' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffffff' stop-opacity='0.55'/><stop offset='0.4' stop-color='#ffffff' stop-opacity='0.08'/><stop offset='1' stop-color='#000000' stop-opacity='0.25'/></linearGradient>
<linearGradient id='gEs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f4f6fa'/><stop offset='0.5' stop-color='#b9c1cf'/><stop offset='1' stop-color='#8a93a5'/></linearGradient>
<linearGradient id='gEl' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#b9c9b0'/><stop offset='0.25' stop-color='#d7e3cf'/><stop offset='1' stop-color='#c3d3ba'/></linearGradient>
<linearGradient id='gEk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5d6679'/><stop offset='1' stop-color='#2c323f'/></linearGradient>
<linearGradient id='gEa' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffbe55'/><stop offset='1' stop-color='#d9821e'/></linearGradient>
<filter id='fEs' x='-30%' y='-30%' width='160%' height='170%'><feGaussianBlur stdDeviation='2.2'/></filter>
<clipPath id='safe'><circle cx='54' cy='54' r='34.5'/></clipPath>
</defs>
<g {G}>
<g clip-path='url(#safe)'><rect x='35.5' y='27.5' width='40' height='56' rx='8.5' fill='#050914' opacity='0.55' filter='url(#fEs)'/></g>
<rect x='34' y='24' width='40' height='56' rx='8.5' fill='url(#gEb)'/>
<rect x='34.5' y='24.5' width='39' height='55' rx='8' fill='none' stroke='url(#gEe)' stroke-width='1'/>
<rect x='37.6' y='28.4' width='32.8' height='22.6' rx='4' fill='url(#gEs)'/>
<rect x='39.6' y='30.4' width='28.8' height='18.6' rx='2.6' fill='url(#gEl)'/>
<rect x='39.6' y='30.4' width='28.8' height='1.4' rx='0.7' fill='#7f9278' opacity='0.55'/>
<path d='{ROOT2}' fill='#1b2a20'/>
{keys}
</g>
<!--/FOREGROUND-->
</svg>
"""

# one color: the body, with the display and the keys cut out of it, and √2 inside the display (the launcher uses only the shape)
holes = ''.join(f"<rect x='{x}' y='{y}' width='{KW}' height='{KH}' rx='2' fill='#000'/>" for y in YS for x in XS)
mono = f"""<?xml version="1.0" encoding="UTF-8"?>
<!-- QCalc icon in one color (2.1.1, design E), for themed icons (Android 13 and later): the launcher uses only its shape.
     Written by icon/draw-icon-e.py: change the drawing there, not here. -->
<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" viewBox="0 0 108 108">
<defs><mask id='m'><rect width='108' height='108' fill='#fff'/><rect x='39.6' y='30.4' width='28.8' height='18.6' rx='2.6' fill='#000'/>{holes}</mask></defs>
<g {G}>
<rect x='34' y='24' width='40' height='56' rx='8.5' fill='#000000' mask='url(#m)'/>
<path d='{ROOT2}' fill='#000000'/>
</g>
</svg>
"""
open(os.path.join(HERE, 'qcalc-icon.svg'), 'w', encoding='utf-8').write(color)
open(os.path.join(HERE, 'qcalc-icon-mono.svg'), 'w', encoding='utf-8').write(mono)
print('written: icon/qcalc-icon.svg, icon/qcalc-icon-mono.svg')
