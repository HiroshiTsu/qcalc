# The pictures as the list of Google Play shows them: the telephone 110 px wide, the big picture 305 × 171 (its sides cut), in rows. python3 small.py <out.png> <name>=<glob of pictures>=<feature> …
import sys, glob
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', 15); rows = [a.split('=') for a in sys.argv[2:]]; W = 14 + 305 + 20 + 4 * 118 + 10; o = Image.new('RGB', (W, len(rows) * 232 + 8), 'white'); d = ImageDraw.Draw(o); y = 6
for n, g, f in rows:
    d.text((14, y), n, fill='#333', font=F); y += 24; b = Image.open(f).convert('RGB'); w = b.height * 305 // 171; b = b.crop(((b.width - w) // 2, 0, (b.width + w) // 2, b.height)).resize((305, 171), Image.LANCZOS); o.paste(b, (14, y)); x = 339
    for p in sorted(glob.glob(g))[:4]: o.paste(Image.open(p).convert('RGB').resize((110, 196), Image.LANCZOS), (x, y)); x += 118
    y += 208
o.save(sys.argv[1]); print(o.size)
