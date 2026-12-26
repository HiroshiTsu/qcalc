# One picture with everything of a listing: python3 sheet.py <out.jpg> <listing>…  (rows: the big picture and the cover, then the telephone 1-8)
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont
out, ids = sys.argv[1], sys.argv[2:]; F = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 26); rows = []
for i in ids:
    ph = sorted(glob.glob(f'{i}/phone-*.jpg')); rows.append((i, [f'{i}/feature-1024x500.png', f'{i}/video-cover-1280x720.jpg'], ph))
H = 480; W = 8 * (H * 1080 // 1920 + 10); im = Image.new('RGB', (W, sum(330 + (H + 14 if p else 0) + 40 for _, _, p in rows)), 'white'); d = ImageDraw.Draw(im); y = 0
for i, b, ph in rows:
    d.text((8, y + 5), i, fill='#111', font=F); y += 40; x = 0
    for f in b: q = Image.open(f).convert('RGB'); q = q.resize((q.width * 320 // q.height, 320)); im.paste(q, (x, y)); x += q.width + 10
    y += 330; x = 0
    for f in ph: q = Image.open(f).convert('RGB').resize((H * 1080 // 1920, H)); im.paste(q, (x, y)); x += q.width + 10
    y += H + 14 if ph else 0
im.save(out, quality=88); print(im.size, os.path.getsize(out) // 1024, 'KB')
