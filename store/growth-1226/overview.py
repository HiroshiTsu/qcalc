# One picture with all the listings: a row for each, the big picture and the 8 of the telephone; with t10 (or t7) the big picture and those of the tablet; custom: the 4 custom listings.   python3 overview.py final final/overview.jpg [t10]
import sys, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', 22); D, OUT, K = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != 'custom' else 'phone'
L = 'custom-it-en-US custom-it-ja custom-cad-en-US custom-cad-ja'.split() if 'custom' in sys.argv else 'es-419 es-ES en-GB pt-BR de fr it id ko zh-TW en-US ja'.split(); n, w, h = (8, 150, 267) if K == 'phone' else (8 if os.path.exists(os.path.join(D, 'ja', K + '-8.jpg')) else 6, 200, 320); fw = h * 1024 // 500; W = 14 + fw + 10 + n * (w + 6) + 8
o = Image.new('RGB', (W, len(L) * (h + 40) + 8), 'white'); d = ImageDraw.Draw(o); y = 6
for l in L:
    d.text((14, y), l, fill='#333', font=F); y += 32; o.paste(Image.open(os.path.join(D, l, 'feature-1024x500.jpg')).convert('RGB').resize((fw, h), Image.LANCZOS), (14, y)); x = 14 + fw + 10
    for i in range(n): o.paste(Image.open(os.path.join(D, l, f'{K}-{i + 1}.jpg')).convert('RGB').resize((w, h), Image.LANCZOS), (x, y)); x += w + 6
    y += h + 8
o.save(OUT, quality=88); print(OUT, o.size)
