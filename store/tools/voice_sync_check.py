#!/usr/bin/env python3
"""Checks that the burnt-in subtitles and the narration of the narrated videos go together (2.0, 12-08): for each
<work>/out-voice/<lang>/<video>.mp4 (store/tools/video_voice.py) and the cues it was rendered with
(<work>/cues/<lang>/<video>.json, store/tools/video_render.py --voice-cues), the voice of the finished video is
found again (frames of 10 ms louder than 30 dB under its loud part, the 95th percentile, as video_voice.speech_spans
does; pauses under 0.25 s inside a phrase filled) and compared with the cues:

  - voice without a subtitle: the seconds of voice outside every cue (0.1 s of margin at each end of a cue);
  - a subtitle without its voice: a cue with no voice at all, or whose voice starts more than 0.6 s after it is
    shown (the line early), and the seconds by which its voice starts before it (the line late: a phrase that
    starts after a pause of 0.3 s or more and before its cue, beyond 0.1 s);
  - the end: the voice of the video ends before its last cue ends.

Each video gets a line, each language a summary; a problem is printed with the time and the line. The words
inside a phrase spoken without a pause cannot be told apart from the sound alone: where a boundary between two
lines has no pause, video_voice.py puts it where the lengths of the lines put it (its report says how many).
Usage: python3 store/tools/voice_sync_check.py <work folder> [langs] [videos]   (needs ffmpeg; Python standard library)
"""
import array
import json
import math
import os
import subprocess
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)

RATE = 16000
FRAME = 0.01
FILL = 0.25      # pauses shorter than this inside a phrase are filled
PHRASE = 0.3     # a phrase starts after a pause at least this long
MARGIN = 0.1     # seconds of margin at each end of a cue
EARLY = 0.6      # a line shown more than this before its voice starts is early


def levels(path):
    """The loudness of the audio of a video in frames of 10 ms (RMS of 16-bit samples at 16 kHz, mono)."""
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-vn', '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    a = array.array('h', raw)
    if sys.byteorder == 'big':
        a.byteswap()
    step = int(RATE * FRAME)
    return [math.sqrt(sum(x * x for x in a[i:i + step]) / step) for i in range(0, len(a) - step + 1, step)]


def voice_runs(rms, frame=FRAME, fill=FILL):
    """The voice as [(start, end)] in seconds: frames louder than 30 dB under the 95th percentile, pauses under
    `fill` seconds filled."""
    if not rms:
        return []
    thr = sorted(rms)[int(0.95 * (len(rms) - 1))] * 10 ** (-30 / 20.0)
    runs, i, n = [], 0, len(rms)
    while i < n:
        if rms[i] < thr or rms[i] <= 0:
            i += 1
            continue
        j = i
        while j < n and rms[j] >= thr and rms[j] > 0:
            j += 1
        a, b = i * frame, j * frame
        if runs and a - runs[-1][1] < fill:
            runs[-1] = (runs[-1][0], b)
        else:
            runs.append((a, b))
        i = j
    return [(round(a, 2), round(b, 2)) for a, b in runs if b - a >= 0.05]


def check(cues, runs):
    """The comparison of the cues [(start, end, line)] with the voice [(start, end)]: a dict with the seconds of voice,
    the seconds of voice without a subtitle, the lines early or without voice, the phrases that start before their
    cue (late), how late the voice ends, and the problems (strings)."""
    out = {'voice': round(sum(b - a for a, b in runs), 2), 'uncovered': 0.0, 'early': [], 'silent': [], 'late': [], 'problems': []}
    cov = sorted((max(0.0, a - MARGIN), b + MARGIN) for a, b, _ in cues)
    # voice outside every cue
    for a, b in runs:
        t, free = a, 0.0
        for c0, c1 in cov:
            if c1 <= t or c0 >= b:
                continue
            if c0 > t:
                free += c0 - t
            t = max(t, c1)
            if t >= b:
                break
        if t < b:
            free += b - t
        if free >= 0.05:
            out['uncovered'] += free
            out['problems'].append('%.2f-%.2f: %.2f s of voice without a subtitle' % (a, b, free))
    out['uncovered'] = round(out['uncovered'], 2)
    # each cue: when its voice starts
    for s, e, line in cues:
        inside = [(max(a, s), min(b, e)) for a, b in runs if a < e and b > s]
        if not inside:
            out['silent'].append((s, line))
            out['problems'].append('%.2f-%.2f: no voice while "%s" is shown' % (s, e, line[:40]))
            continue
        lead = inside[0][0] - s
        if lead > EARLY:
            out['early'].append((s, round(lead, 2), line))
            out['problems'].append('%.2f: "%s" shown %.2f s before its voice' % (s, line[:40], lead))
    # each phrase after a pause: shown when it starts (its cue began at most MARGIN after it)
    prev_end = -10.0
    for a, b in runs:
        if a - prev_end >= PHRASE:
            later = [c for c in cues if c[0] > a + MARGIN and c[0] < b and not any(c2[0] <= a + MARGIN < c2[1] for c2 in cues)]
            if later:
                out['late'].append((a, round(later[0][0] - a, 2), later[0][2]))
                out['problems'].append('%.2f: the voice starts %.2f s before "%s" is shown' % (a, later[0][0] - a, later[0][2][:40]))
        prev_end = b
    # the end
    if runs and cues and runs[-1][1] > max(e for _, e, _ in cues) + MARGIN:
        out['problems'].append('the voice ends at %.2f, after the last subtitle (%.2f)' % (runs[-1][1], max(e for _, e, _ in cues)))
    # how the first line of each phrase is shown before its voice (the first cue whose start is near a phrase start)
    leads = []
    for a, b in runs:
        near = [a - s for s, e, _ in cues if -MARGIN <= a - s <= EARLY]
        if near:
            leads.append(min(near))
    out['lead'] = (round(min(leads), 2), round(max(leads), 2)) if leads else None
    return out


def main():
    argv = [a for a in sys.argv[1:] if not a.startswith('--')]
    work = argv[0] if argv else '/tmp/qcalc-video'
    import video_plan
    langs = argv[1].split(',') if len(argv) > 1 else [l for l in video_plan.PLAN['langs'] if os.path.isdir(os.path.join(work, 'out-voice', l))]
    only = argv[2].split(',') if len(argv) > 2 else None
    bad = 0
    for lang in langs:
        d = os.path.join(work, 'out-voice', lang)
        tot = {'videos': 0, 'cues': 0, 'voice': 0.0, 'uncovered': 0.0, 'problems': 0}
        for fn in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            name = fn[:-4]
            if not fn.endswith('.mp4') or (only and name not in only):
                continue
            cpath = os.path.join(work, 'cues', lang, name + '.json')
            if not os.path.exists(cpath):
                print('%s %s: no %s' % (lang, name, cpath))
                bad += 1
                continue
            with open(cpath, encoding='utf-8') as f:
                cues = [(float(a), float(b), l) for a, b, l in json.load(f)]
            runs = voice_runs(levels(os.path.join(d, fn)))
            r = check(cues, runs)
            print('%s %s: %d cues, %.1f s of voice, %.2f s without a subtitle, %d early, %d without voice, %d late, first lines shown %s s before the voice%s' % (
                lang, name, len(cues), r['voice'], r['uncovered'], len(r['early']), len(r['silent']), len(r['late']),
                '%.2f-%.2f' % r['lead'] if r['lead'] else '-', '' if not r['problems'] else ': %d problems' % len(r['problems'])))
            for p in r['problems']:
                print('  PROBLEM ' + p)
            tot['videos'] += 1
            tot['cues'] += len(cues)
            tot['voice'] += r['voice']
            tot['uncovered'] += r['uncovered']
            tot['problems'] += len(r['problems'])
        print('%s: %d videos, %d cues, %.1f s of voice, %.2f s without a subtitle, %d problems' % (
            lang, tot['videos'], tot['cues'], tot['voice'], tot['uncovered'], tot['problems']))
        bad += tot['problems']
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
