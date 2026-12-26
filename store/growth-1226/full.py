# The two designs in full: python3 full.py <out.jpg> <folder>…
import sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 34); fs = sys.argv[2:]; o = Image.new('RGB', (4 * 550, len(fs) * (56 + 960 + 20 + 520)), 'white'); d = ImageDraw.Draw(o); y = 0
for f in fs:
    d.text((10, y + 8), f.split('/')[-1], fill='#111', font=F); y += 56
    for n in range(4): o.paste(Image.open(f'{f}/phone-{n + 1}.jpg').convert('RGB').resize((540, 960), Image.LANCZOS), (n * 550, y))
    y += 980; o.paste(Image.open(f + '/feature-1024x500.jpg').convert('RGB'), (0, y)); c = Image.open(f + '/video-cover-1280x720.jpg').convert('RGB'); o.paste(c.resize((889, 500), Image.LANCZOS), (1044, y)); y += 520
o.save(sys.argv[1], quality=88); print(o.size)
