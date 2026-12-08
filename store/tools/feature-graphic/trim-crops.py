# The parts of the screens for the feature graphic, in pixels of the 3x captures, from boxes.json of capture-fg.js (where the page laid
# them out); the circuit trimmed to what is drawn (its picture is wider than the drawing). Usage: python3 -I trim-crops.py <raw dir> <langs>
import json, os, sys
from PIL import Image, ImageChops
raw, langs = sys.argv[1], sys.argv[2].split(',')
for lang in langs:
    d = os.path.join(raw, lang)
    b = json.load(open(os.path.join(d, 'boxes.json')))
    px = lambda a: [round(v * 3) for v in a]
    out = {}
    out['hist'] = px([0, b['hist'][1], 360, b['hist'][3]]); out['hist'][3] -= 12  # (the five lines, not the top of the buttons under them)
    cx, cy, cw, ch = b['circuit']
    x0, x1 = max(0, cx - 4), min(360, cx + cw + 4)
    x, y, w, h = px([x0, cy - 6, x1 - x0, ch + 12])
    im = Image.open(os.path.join(d, 'circuit.png')).convert('RGB').crop((x, y, x + w, y + h))
    bg = Image.new('RGB', im.size, im.getpixel((2, 2)))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    bb = diff.getbbox()
    pad = 30
    l, t, r, btm = max(0, bb[0] - pad), max(0, bb[1] - pad), min(w, bb[2] + pad), min(h, bb[3] + pad)
    out['circuit'] = [x + l, y + t, r - l, btm - t]
    dx, dy = b['cad'][0], b['cad'][1]
    out['cad'] = px([dx + 5, dy + 90, 320, 247])
    json.dump(out, open(os.path.join(d, 'crops.json'), 'w'))
    print(lang, out)
