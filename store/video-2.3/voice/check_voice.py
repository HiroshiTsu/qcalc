#!/usr/bin/env python3
"""Looks at the voices that came from the owner's computer, before they go into the films.   Usage: python3 check_voice.py <folder with the zips> <folder to unpack into> [ja,en-US …]
For each language: all the lines there, with the words of texts.json now; the length against its scene and against what the words need; the level of the speech (of the loudest 40 ms pieces) against the
other lines; too loud (clipped); a beginning or an end that is not quiet (cut off in the middle of a sound); a silence of more than 0.9 s inside; almost no sound. Needs numpy. Ends with 1 when a line is named."""
import json, os, re, sys, wave, zipfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import check, make_voice
def read(p):
    with wave.open(p) as w: sr = w.getframerate(); assert w.getsampwidth() == 2 and w.getnchannels() == 1; x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    return x, sr
def pieces(x, sr, ms): n = int(sr * ms / 1000); m = len(x) // n; return np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)) if m else np.zeros(1)
def level(x, sr):
    """dB of the speech: the pieces of 40 ms within 20 dB of the loudest, so that pauses do not count"""
    p = pieces(x, sr, 40); return 20 * np.log10(np.sqrt((p[p > p.max() / 10] ** 2).mean()) + 1e-9) if p.max() > 0 else -120.
def look(folder, lang):
    T = check.load('texts.json')[lang]; need = check.load('seconds.json')[lang]; man = json.load(open(os.path.join(folder, 'manifest.json'), encoding='utf-8')); M = man['lines']; bad = []; rows = []
    for i in [i for i in M if i not in T]: bad.append('%s: not a line of the film' % i)
    for i, (a, b) in zip(T, check.slots(lang, list(T))):
        q = M.get(i); p = q and os.path.join(folder, q['file'])
        if not q or not os.path.exists(p): bad.append('%s: not there' % i); continue
        if q['said'] != check.said(T[i], lang): bad.append('%s: other words (%s)' % (i, q['said']))
        x, sr = read(p); s = len(x) / sr; v = level(x, sr); top = np.abs(x).max(); fine = pieces(x, sr, 10); loud = fine.max(); quiet = fine < loud * .02; run = most = 0
        for k in quiet: run = run + 1 if k else 0; most = max(most, run)
        ends = [np.sqrt((e ** 2).mean()) / (loud + 1e-9) for e in (x[:int(.02 * sr)], x[-int(.02 * sr):])]; rows.append((i, s, b - a, need[i], v, top, ends, most / 100))
    mid = np.median([r[4] for r in rows]) if rows else 0
    for i, s, room, about, v, top, ends, gap in rows:
        why = [w for w, x in (('%.1f s in a scene of %.1f s' % (s, room), s > room * make_voice.FASTER), ('%.1f s, the words need some %.1f s' % (s, about), not about * .6 <= s <= about * 1.6), ('clipped', top >= .999),
               ('%+.1f dB from the others' % (v - mid), abs(v - mid) > 5), ('almost no sound', v < -45), ('begins in the middle of a sound', ends[0] > .12), ('ends in the middle of a sound', ends[1] > .12), ('%.1f s of silence inside' % gap, gap > .9)) if x]
        if why: bad.append('%s: %s   “%s”' % (i, '; '.join(why), T[i]))
    L = [r[4] - mid for r in rows]; print('%-6s %2d of %d lines, %5.1f s of voice, %d faster than read (%.2f at most), level %.1f dB (%+.1f to %+.1f), %s' % (lang, len(rows), len(T), sum(r[1] for r in rows),
          sum(r[1] > r[2] for r in rows), max([1] + [r[1] / r[2] for r in rows]), mid, min(L + [0]), max(L + [0]), man.get('voice', '')) + ''.join('\n   ' + b for b in bad)); return bad
if __name__ == '__main__':
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    src, out = sys.argv[1:3]; langs = sys.argv[3].split(',') if len(sys.argv) > 3 else list(check.load('texts.json')); bad = 0
    for l in langs:
        z = [f for f in sorted(os.listdir(src)) if re.search(r'voice-2[._]3[._]1-%s\b.*\.zip$' % l, f)]
        if not z: print('%-6s no zip' % l); bad += 1; continue
        with zipfile.ZipFile(os.path.join(src, z[-1])) as f:
            names = f.namelist(); assert all(re.fullmatch(re.escape(l) + r'/[\w.-]+\.(wav|json)', n) for n in names), names; assert f.testzip() is None; f.extractall(out)
        bad += len(look(os.path.join(out, l), l))
    sys.exit(1 if bad else 0)
