#!/usr/bin/env python3
"""The video: 1920 x 1080, 30 frames a second, 30 seconds, no sound. The screens of record.cjs in a telephone at the right, the words of captions.cjs at the left.
Usage: python3 compose.py <raw dir> <listing> <out.mp4>"""
import cv2, json, sys, subprocess, numpy as np
RAW, ID, OUT = sys.argv[1:4]
D = f'{RAW}/{ID}/'; J = json.load(open(D + 'frames.json')); W, H, FPS = 1920, 1080, 30
# (frames of each scene, 900 in all; the first frame of a card: the picture of the scene it comes with, counted from the end if negative)
PLAN = [('open', 100, [-1]), ('work', 165, [0, -1]), ('school', 90, [-1]), ('steps', 110, [-1]), ('easy', 130, ['=1', '=2']), ('history', 150, [-1]), ('units', 85, [-1]), ('end', 70, [])]
SW, SH = 555, 988; PX, PY = 1246, 46
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); g = np.clip((xx * .34 + yy * .94) / (W * .34 + H * .94), 0, 1)[..., None]
c = [np.array(x[::-1], np.float32) for x in ((61, 108, 242), (31, 60, 196), (22, 36, 138))]
BG = np.where(g < .55, c[0] + (c[1] - c[0]) * g / .55, c[1] + (c[2] - c[1]) * (g - .55) / .45).astype(np.uint8)
def rr(w, h, r):  # a rounded rectangle, antialiased
    m = np.zeros((h * 4, w * 4), np.uint8); r *= 4
    cv2.rectangle(m, (r, 0), (w * 4 - r - 1, h * 4), 255, -1); cv2.rectangle(m, (0, r), (w * 4, h * 4 - r - 1), 255, -1)
    for x, y in ((r, r), (w * 4 - r - 1, r), (r, h * 4 - r - 1), (w * 4 - r - 1, h * 4 - r - 1)): cv2.circle(m, (x, y), r, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)
PH = BG.copy(); B = 15; sh = np.zeros((H, W), np.uint8); sh[PY - B + 10:PY + SH + B, PX - B:PX + SW + B] = 130; sh = cv2.GaussianBlur(sh, (0, 0), 26)[..., None] / 255
PH = (PH * (1 - sh) + np.array([50, 12, 4]) * sh).astype(np.uint8); m = rr(SW + 2 * B, SH + 2 * B, 60)[..., None] / 255.; s = np.s_[PY - B:PY + SH + B, PX - B:PX + SW + B]; PH[s] = (PH[s] * (1 - m) + np.array([48, 21, 15]) * m).astype(np.uint8)
MASK = rr(SW, SH, 46)[..., None] / 255.
def layer(f):
    i = cv2.imread(D + f, cv2.IMREAD_UNCHANGED); ys, xs = np.where(i[..., 3] > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    return i[y0:y1, x0:x1, :3].astype(np.float32), i[y0:y1, x0:x1, 3:].astype(np.float32) / 255, y0, x0
def put(f, L, a, dy=0):
    if a <= 0: return
    p, al, y, x = L; h, w = p.shape[:2]; r = f[y + dy:y + dy + h, x:x + w]; al = al[:r.shape[0]] * a; r[:] = (r * (1 - al) + p[:r.shape[0]] * al).astype(np.uint8)
ease = lambda t: 1 - (1 - min(max(t, 0), 1)) ** 3
def scene(k, total, cards):
    text = layer(f'cap-{k}.png'); L = [layer(f'cap-{k}-c{i + 1}.png') for i in range(len(cards))]
    if k == 'end':
        for n in range(total): f = BG.copy(); put(f, text, ease(n / 9)); yield f
        return
    F = J[k]; d = np.array([q['d'] for q in F], float); used = d[:-1].sum(); room = total - max(24, total * .22)
    if used > room: d[:-1] *= room / used
    t = np.round(np.concatenate([[0], np.cumsum(d[:-1])])).astype(int); eq = [i for i, q in enumerate(F) if i and q['d'] == 4]
    at = [t[c] if isinstance(c, int) else t[min(eq[int(c[1]) - 1] + (1 if eq[int(c[1]) - 1] + 1 < len(t) else 0), len(t) - 1)] for c in cards]; last = None
    print(k, 'frames', len(F), 'speed %.2f' % (used / room), 'cards at', [round(x / 30, 1) for x in at])
    for n in range(total):
        i = int(np.searchsorted(t, n, 'right')) - 1
        if i != last: s_ = cv2.resize(cv2.imread(D + F[i]['file']), (SW, SH), interpolation=cv2.INTER_AREA); last = i; phone = PH.copy(); r = phone[PY:PY + SH, PX:PX + SW]; r[:] = (r * (1 - MASK) + s_ * MASK).astype(np.uint8)
        f = phone.copy(); q = F[i]; tap = q['tap']; age = n - t[i]
        # (a finger: seen just before the screen answers, and fading after it)
        nx = F[i + 1] if i + 1 < len(F) else None; soon = nx and nx['tap'] and t[i + 1] - n <= 4
        if soon: tap = nx['tap']
        if tap and (q['hold'] or soon or (age < 4 and k != 'steps')):
            o = f.copy(); x, y = int(PX + tap[0] * SW / 393), int(PY + tap[1] * SH / 700); a = .55 if q['hold'] or soon else .5 * (1 - age / 4); cv2.circle(o, (x, y), 30, (0, 140, 255), -1, cv2.LINE_AA); f = cv2.addWeighted(o, a, f, 1 - a, 0)
        put(f, text, 1 if k == 'open' else ease((n - 4) / 8))
        for j, l in enumerate(L):
            a = ease((n - at[j]) / 8) * (1 - ease((n - t[1] + 6) / 6) if k == 'work' and j + 1 < len(L) else 1); put(f, l, a, int(26 * (1 - ease((n - at[j]) / 8))))
        yield f
tmp = OUT[:-4] + '.part.mp4'
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
prev = None; every = int(sys.argv[4]) if len(sys.argv) > 4 else 0; total = 0; old = []
for k, n, cards in PLAN:
    for i, f in enumerate(scene(k, n, cards)):
        if prev is not None and i < 7:  # (the screens fade into each other; the words go before the next ones come)
            m_ = cv2.addWeighted(f, (i + 1) / 8, prev, 1 - (i + 1) / 8, 0); e = 1160
            m_[:, :e] = cv2.addWeighted(prev[:, :e], 1 - (i + 1) / 4, BG[:, :e], (i + 1) / 4, 0) if i < 4 else f[:, :e]; f = m_
        p.stdin.write(f.tobytes()); total += 1; end = f
        if total % 60 == 31: old.append(cv2.resize(f, (640, 360), interpolation=cv2.INTER_AREA))
    prev = end
p.stdin.close(); assert p.wait() == 0; import os; os.replace(tmp, OUT)
cv2.imwrite(OUT[:-4] + '-overview.jpg', np.vstack([np.hstack(old[r:r + 3]) for r in range(0, 15, 3)]), [1, 85]); print(total, os.path.getsize(OUT))
