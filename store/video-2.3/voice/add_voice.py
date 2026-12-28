#!/usr/bin/env python3
"""Puts the narration into a film: each line at its time, 12 % faster at most where it is longer than its room, every line as loud as the middle one (6 dB up or
down at most), all of it at −16 LUFS; the picture is copied as it is.
Usage: python3 add_voice.py <folder of the voice: manifest.json and its wav files> <listing> <film.mp4> <out.mp4>
It stops, names the lines and writes nothing when a line runs into the next one, when a line is missing, or when its words are not those of texts.json now. Needs ffmpeg and numpy."""
import json, os, re, subprocess, sys, wave
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import check, check_voice
FASTER, LUFS = 1.12, 'I=-16:TP=-1.5:LRA=11'
def run(*a): return subprocess.run(a, check=True, capture_output=True, text=True)
def main(folder, lang, film, out):
    T = check.load('texts.json')[lang]; M = json.load(open(os.path.join(folder, 'manifest.json'), encoding='utf-8'))['lines']; bad = []; use = []
    length = float(run('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', film).stdout.strip().rstrip(','))
    for i, (a, b) in zip(T, check.slots(lang, list(T))):
        q = M.get(i); p = q and os.path.join(folder, q['file'])
        if not q or not os.path.exists(p): bad.append('%s: there is no voice' % i); continue
        if q['said'] != check.said(T[i], lang): bad.append('%s: other words than now (%s)' % (i, q['text'])); continue
        with wave.open(p) as w: s = w.getnframes() / w.getframerate()
        speed = max(1, s / (b - a))
        if speed > FASTER: bad.append('%s: %.1f s, but its scene has %.1f s (%s)' % (i, s, b - a, q['text'])); continue
        if a + s / speed > length: bad.append('%s: past the end of the film' % i); continue
        use.append((p, a, speed, check_voice.level(*check_voice.read(p))))
    if bad: print('STOPPED, nothing is written. ' + lang + ':\n  ' + '\n  '.join(bad)); return 1
    mid = sorted(u[3] for u in use)[len(use) // 2]; use = [(p, a, s, max(-6, min(6, mid - v))) for p, a, s, v in use]
    f = ';'.join('[%d:a]volume=%.2fdB,%sadelay=%d:all=1[v%d]' % (k + 1, g, 'atempo=%.4f,' % s if s > 1 else '', round(a * 1000), k) for k, (p, a, s, g) in enumerate(use)) + ';' + ''.join('[v%d]' % k for k in range(len(use))) + 'amix=inputs=%d:normalize=0,aresample=48000' % len(use)
    src = ['-i', film] + [x for p, *_ in use for x in ('-i', p)]
    m = json.loads(re.search(r'\{[^{}]*\}\s*$', run('ffmpeg', '-hide_banner', '-nostats', *src, '-filter_complex', f + ',loudnorm=%s:print_format=json[a]' % LUFS, '-map', '[a]', '-f', 'null', '-').stderr)[0])
    ln = ',loudnorm=%s:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true,aresample=48000,apad=whole_dur=%.3f[a]' % (LUFS, m['input_i'], m['input_tp'], m['input_lra'], m['input_thresh'], m['target_offset'], length)
    part = out[:-4] + '.part.mp4'; run('ffmpeg', '-y', '-loglevel', 'error', *src, '-filter_complex', f + ln, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-t', '%.3f' % length, '-movflags', '+faststart', part); os.replace(part, out)
    print('OK %s: %d lines, %d of them faster (%.2f at most) -> %s' % (lang, len(use), sum(u[2] > 1 for u in use), max(u[2] for u in use), out)); return 0
if __name__ == '__main__':
    if len(sys.argv) != 5: raise SystemExit(__doc__)
    sys.exit(main(*sys.argv[1:]))
