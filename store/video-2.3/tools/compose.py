#!/usr/bin/env python3
"""The video: 1920 x 1080, 30 frames a second, 30 seconds, no sound. The screens of record.cjs in a telephone at the right, the words of captions.cjs at the left.
Usage: python3 compose.py <raw dir> <listing> <out.mp4> [long]   (long: the same 30 seconds, then the eight scenes of details.cjs, each on its own colour, and the icon once at the end)"""
import cv2, json, os, sys, subprocess, numpy as np
RAW, ID, OUT = sys.argv[1:4]
D = f'{RAW}/{ID}/'; J = json.load(open(D + 'frames.json')); W, H, FPS = 1920, 1080, 30
# (frames of each scene, 900 in all; the first frame of a card: the picture of the scene it comes with, counted from the end if negative)
PLAN = [('open', 100, [-1]), ('work', 165, [0, -1]), ('school', 90, [-1]), ('steps', 110, [-1]), ('easy', 130, ['=1', '=2']), ('history', 150, [-1]), ('units', 85, [-1]), ('end', 70, [])]
LONG = len(sys.argv) > 4 and sys.argv[4] == 'long'
if LONG: PLAN = [('open', 100, [-1]), ('work', 175, [0, -1]), ('school', 100, [-1]), ('steps', 120, [-1]), ('easy', 145, ['=1', '=2']), ('history', 165, [-1]), ('units', 95, [-1]),
  ('d1', 300, ['d1a', 'd1b']), ('d2', 360, ['d2a']), ('d3', 400, ['d3a', 'd3a', 'd3b', 'd3b']), ('d4', 420, ['d4a', 'd4b']), ('d5', 300, []), ('d6', 330, ['d6a', 'd6b']), ('d7', 360, ['d7a', 'd7b']), ('d8', 330, ['d8a']), ('end', 90, [])]
if os.path.exists(D + 'cap-d9.png'):  # (12-27: with 200,000 digits and the IT tools; the first 30 seconds stay 900 frames, one picture of each in them)
  PLAN = [('open', 90, [-1]), ('work', 145, [0, -1]), ('school', 85, [-1]), ('steps', 95, [-1]), ('digits', 90, []), ('easy', 110, ['=1', '=2']), ('history', 125, [-1]), ('units', 75, [-1]), ('it', 85, [])] + PLAN[7:8] + [('d9', 780, ['d9a'])] + PLAN[8:14] + \
    [('d10', 600, ['d10a', 'd10b']), ('d11', 450, ['d11a']), ('d12', 510, ['d12b']), ('d13', 480, []), ('d14', 330, ['d14a'])] + PLAN[14:]
  J['digits'] = [dict(q, card=None) for q in J['d9'][[i for i, q in enumerate(J['d9']) if q.get('card') == 'd9a'][0]:][:40]]; J['digits'][0]['d'] = 26
  J['it'] = [dict(q, card=None, d=5) for q in J['d12'] if q['d'] == 7][20:38]
COL = {'': ((61, 108, 242), (31, 60, 196), (22, 36, 138)), 'd1': ((16, 150, 138), (12, 112, 112), (7, 62, 74)), 'd2': ((139, 92, 246), (100, 52, 200), (58, 26, 130)), 'd3': ((222, 62, 112), (168, 32, 92), (98, 16, 66)), 'd4': ((24, 146, 82), (15, 108, 66), (8, 64, 46)),
  'd5': ((56, 66, 122), (30, 35, 78), (13, 15, 42)), 'd6': ((212, 94, 22), (176, 66, 18), (110, 38, 14)), 'd7': ((12, 132, 188), (10, 98, 154), (8, 54, 102)), 'd9': ((190, 128, 12), (138, 84, 6), (74, 42, 4)), 'd10': ((78, 90, 190), (50, 58, 140), (26, 30, 82)), 'd11': ((78, 90, 190), (50, 58, 140), (26, 30, 82)), 'd12': ((78, 90, 190), (50, 58, 140), (26, 30, 82)), 'd13': ((78, 90, 190), (50, 58, 140), (26, 30, 82)), 'd14': ((78, 90, 190), (50, 58, 140), (26, 30, 82)), 'd8': ((92, 102, 120), (56, 65, 84), (30, 36, 50))}
SW, SH = 555, 988; PX, PY = 1246, 46
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); g = np.clip((xx * .34 + yy * .94) / (W * .34 + H * .94), 0, 1)[..., None]
def ground(k):
    c = [np.array(x[::-1], np.float32) for x in COL.get(k, COL[''])]; return np.where(g < .55, c[0] + (c[1] - c[0]) * g / .55, c[1] + (c[2] - c[1]) * (g - .55) / .45).astype(np.uint8)
def rr(w, h, r):  # a rounded rectangle, antialiased
    m = np.zeros((h * 4, w * 4), np.uint8); r *= 4
    cv2.rectangle(m, (r, 0), (w * 4 - r - 1, h * 4), 255, -1); cv2.rectangle(m, (0, r), (w * 4, h * 4 - r - 1), 255, -1)
    for x, y in ((r, r), (w * 4 - r - 1, r), (r, h * 4 - r - 1), (w * 4 - r - 1, h * 4 - r - 1)): cv2.circle(m, (x, y), r, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)
B = 15; sh = np.zeros((H, W), np.uint8); sh[PY - B + 10:PY + SH + B, PX - B:PX + SW + B] = 130; sh = cv2.GaussianBlur(sh, (0, 0), 26)[..., None] / 255
m = rr(SW + 2 * B, SH + 2 * B, 60)[..., None] / 255.; s = np.s_[PY - B:PY + SH + B, PX - B:PX + SW + B]
def table(BG):
    PH = (BG * (1 - sh) + np.array([50, 12, 4]) * sh).astype(np.uint8); PH[s] = (PH[s] * (1 - m) + np.array([48, 21, 15]) * m).astype(np.uint8); return PH
MASK = rr(SW, SH, 46)[..., None] / 255.
def layer(f):
    i = cv2.imread(D + f, cv2.IMREAD_UNCHANGED); ys, xs = np.where(i[..., 3] > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    return i[y0:y1, x0:x1, :3].astype(np.float32), i[y0:y1, x0:x1, 3:].astype(np.float32) / 255, y0, x0
def put(f, L, a, dy=0):
    if a <= 0: return
    p, al, y, x = L; h, w = p.shape[:2]; r = f[y + dy:y + dy + h, x:x + w]; al = al[:r.shape[0]] * a; r[:] = (r * (1 - al) + p[:r.shape[0]] * al).astype(np.uint8)
ease = lambda t: 1 - (1 - min(max(t, 0), 1)) ** 3
def scene(k, total, cards):
    BG = ground(k); PH = table(BG)
    text = layer(f'cap-{k}.png'); L = [layer(f'cap-{k}-c{i + 1}.png') for i in range(len(cards))]; slow = k[0] == 'd' and k != 'digits'
    if k == 'end':
        for n in range(total): f = BG.copy(); put(f, text, ease(n / 9)); yield f
        return
    F = J[k]; d = np.array([q['d'] for q in F], float); used = d[:-1].sum(); room = total - (90 if slow else max(24, total * .22))
    if used > room or slow: d[:-1] *= min(room / used, 2)  # (the second part is slower: each touch has time to be seen)
    t = np.round(np.concatenate([[0], np.cumsum(d[:-1])])).astype(int); eq = [i for i, q in enumerate(F) if i and q['d'] == 4]
    at = [t[c] if isinstance(c, int) else t[[i for i, q in enumerate(F) if q.get('card') == c][0]] if c[0] == 'd' else t[min(eq[int(c[1]) - 1] + (1 if eq[int(c[1]) - 1] + 1 < len(t) else 0), len(t) - 1)] for c in cards]; last = None; when[k].append([int(x) for x in at])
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
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '26' if len(PLAN) > 18 else '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
prev = None; EV = 120 if LONG else 60; COLS = 5 if LONG else 3; total = 0; old = []; when = {}
for k, n, cards in PLAN:
    when[k] = [total, n]; BG = ground(k)
    for i, f in enumerate(scene(k, n, cards)):
        if prev is not None and i < 7:  # (the screens fade into each other; the words go before the next ones come)
            m_ = cv2.addWeighted(f, (i + 1) / 8, prev, 1 - (i + 1) / 8, 0); e = 1160
            m_[:, :e] = cv2.addWeighted(prev[:, :e], 1 - (i + 1) / 4, BG[:, :e], (i + 1) / 4, 0) if i < 4 else f[:, :e]; f = m_
        p.stdin.write(f.tobytes()); total += 1; end = f
        if total % EV == (100 if LONG else 31): old.append(cv2.resize(f, (640, 360), interpolation=cv2.INTER_AREA))
    prev = end
p.stdin.close(); assert p.wait() == 0; import os; os.replace(tmp, OUT)
cv2.imwrite(OUT[:-4] + '-overview.jpg', np.vstack([np.hstack((old + [np.zeros_like(old[0])] * COLS)[r:r + COLS]) for r in range(0, len(old), COLS)]), [1, 85]); json.dump(when, open(OUT[:-4] + '-times.json', 'w')); print(total, os.path.getsize(OUT))
