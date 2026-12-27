# The two pictures of D-202 (12-27): what they look like, and in the row of Google Play. python3 add-overview.py <add dir> <final dir> <out.jpg>
import sys, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', 24); A, B, OUT = sys.argv[1:4]; H = 700; w = H * 1080 // 1920; L = ['ja', 'es-419']; W = 5 * (w + 14) + 60
o = Image.new('RGB', (W, len(L) * (H + 290) + 10), 'white'); d = ImageDraw.Draw(o); y = 8; pic = lambda p, s: Image.open(p).convert('RGB').resize(s, Image.LANCZOS)
for l in L:
    x = 14; cells = [(f'{l}　7（今）', f'{B}/{l}/phone-7.jpg'), ('7（新）20 万桁', f'{A}/{l}/phone-7.jpg'), ('8（今）', f'{B}/{l}/phone-8.jpg'), ('8（新、案 a）', f'{A}/{l}/phone-8.jpg'), ('8（新、案 b）', f'{A}/{l}/phone-8b.jpg')]
    for i, (t, p) in enumerate(cells): d.text((x, y), t, fill='#222', font=F); o.paste(pic(p, (w, H)), (x, y + 34)); x += w + 14
    y += H + 48; d.text((14, y), 'Play の並びの大きさ（幅 110 px）', fill='#222', font=F); x = 420
    for n in ['1', '2', '3', '4', '5', '6', '7*', '8*', '8b*']: o.paste(pic(f'{A if "*" in n else B}/{l}/phone-{n.strip("*")}.jpg', (110, 196)), (x, y)); x += 118 + (20 if n == '8*' else 0)
    y += 236
o.save(OUT, quality=90); print(OUT, o.size)
