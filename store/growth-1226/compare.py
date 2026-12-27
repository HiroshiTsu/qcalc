# Which pictures of another version of the app are different from those of before: only these are to be looked at, and to be put into Google Play again.
#   OUT=/tmp/new RAW=/tmp/new-raw bash make.sh <tree of the new version> all        (all are taken again: no picture is left out by a guess)
#   python3 compare.py final /tmp/new /tmp/different.jpg                            (a list; and before, after, side by side, what is different in a red frame)
#   python3 compare.py final /tmp/new --take                                        (after looking: the different ones go into final/, the others stay as they are)
# Exit: 0 none is different, 1 some are, 2 a picture is missing, is one more, has another size, or nothing was there to compare.
# A picture is different when at least 12 of its pixels are different by more than 40 of 255: JPEG alone does not do this, a decimal sign does.
import sys, os, glob, shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFont
take = '--take' in sys.argv; a = [x for x in sys.argv[1:] if x != '--take']; old, new, sheet = a[0], a[1], a[2] if len(a) > 2 else None
names = lambda d: {os.path.relpath(f, d) for f in glob.glob(os.path.join(d, '*', '*.jpg'))}
A, B = names(old), names(new); did = {n.split(os.sep)[0] for n in B}; A = {n for n in A if n.split(os.sep)[0] in did} # (only the listings that were taken again)
bad = 0; diff = []
for n in sorted(A ^ B): print(f'{n}: only in {old if n in A else new}'); bad += 1
if not A & B: print('nothing to compare'); sys.exit(2)
for n in sorted(A & B):
    p, q = (Image.open(os.path.join(d, n)).convert('RGB') for d in (old, new))
    if p.size != q.size: print(f'{n}: {p.size} is now {q.size}'); bad += 1; continue
    m = np.abs(np.asarray(p, dtype=np.int16) - np.asarray(q, dtype=np.int16)).max(axis=2) > 40; k = int(m.sum())
    if k < 12: continue
    ys, xs = np.nonzero(m); box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1); diff.append((n, box)); print(f'{n}: {k} pixels ({100 * k / m.size:.2f} %), x {box[0]}–{box[2]}, y {box[1]}–{box[3]}')
print(f'{len(A & B)} compared, {len(diff)} different, {bad} missing or of another size')
if sheet and diff: # (as small as they can be read: 420 high, 4 pairs in a row)
    H = 420; F = ImageFont.load_default(16); cells = []
    for n, b in diff:
        c = [Image.open(os.path.join(d, n)).convert('RGB') for d in (old, new)]
        for x in c: ImageDraw.Draw(x).rectangle([b[0] - 6, b[1] - 6, b[2] + 6, b[3] + 6], outline='#ff0000', width=max(4, x.height // 200))
        c = [x.resize((round(x.width * H / x.height), H), Image.LANCZOS) for x in c]; o = Image.new('RGB', (c[0].width * 2 + 6, H + 24), 'white'); o.paste(c[0], (0, 24)); o.paste(c[1], (c[0].width + 6, 24)); ImageDraw.Draw(o).text((2, 2), n, fill='#222', font=F); cells.append(o)
    rows, row = [], []
    for c in cells:
        if row and sum(x.width + 24 for x in row) + c.width > 2200: rows.append(row); row = []
        row.append(c)
    rows.append(row); o = Image.new('RGB', (max(sum(x.width + 24 for x in r) for r in rows), sum(max(x.height for x in r) + 14 for r in rows)), 'white'); y = 0
    for r in rows:
        x = 0
        for c in r: o.paste(c, (x, y)); x += c.width + 24
        y += max(c.height for c in r) + 14
    o.save(sheet, quality=88); print(sheet, o.size)
if take and not bad:
    for n, _ in diff: shutil.copyfile(os.path.join(new, n), os.path.join(old, n))
    print(f'{len(diff)} taken into {old}')
sys.exit(2 if bad else 1 if diff else 0)
