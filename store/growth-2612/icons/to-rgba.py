# Google Play asks for the app icon as a 32-bit PNG (with alpha), 512 × 512: Chromium saves an opaque picture as 24-bit RGB, so the Play
# icons made by make-icons.mjs are saved again here as RGBA (fully opaque). Usage: python3 store/growth-2612/icons/to-rgba.py
import glob, os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
for f in sorted(glob.glob(os.path.join(here, '*-512.png'))):
    im = Image.open(f)
    if im.mode != 'RGBA':
        im.convert('RGBA').save(f, optimize=True)
    im = Image.open(f)
    assert im.size == (512, 512) and im.mode == 'RGBA' and os.path.getsize(f) < 1024 * 1024, f
    print(os.path.basename(f), im.size, im.mode, os.path.getsize(f))
