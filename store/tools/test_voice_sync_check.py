#!/usr/bin/env python3
"""Tests of store/tools/voice_sync_check.py with made-up voice and cues (the last test makes a short video with
ffmpeg, skipped without it). Usage: python3 store/tools/test_voice_sync_check.py [-v]"""
import json
import math
import os
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
import wave

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import voice_sync_check as C  # noqa: E402

# two paragraphs: the first of two lines with a pause of 0.5 s between them, the second after a pause of 1.2 s
RUNS = [(0.15, 2.0), (2.5, 4.1), (5.3, 7.0)]
CUES = [(0.03, 2.38, 'line one'), (2.38, 4.8, 'line two'), (5.18, 7.7, 'line three')]


def rms_of(runs, total, frame=C.FRAME):
    """Frames of 10 ms: loud inside the runs, a little noise outside."""
    return [3000.0 if any(a <= i * frame < b for a, b in runs) else 20.0 for i in range(int(total / frame))]


class Runs(unittest.TestCase):
    def test_voice_found_again(self):
        got = C.voice_runs(rms_of(RUNS, 8.0))
        self.assertEqual(len(got), 3)
        for (a, b), (x, y) in zip(got, RUNS):
            self.assertAlmostEqual(a, x, delta=0.011)
            self.assertAlmostEqual(b, y, delta=0.011)

    def test_short_pauses_filled(self):
        got = C.voice_runs(rms_of([(0.1, 1.0), (1.1, 2.0), (2.6, 3.0)], 4.0))
        self.assertEqual(len(got), 2)  # the 0.1 s pause is filled, the 0.6 s one is not
        self.assertAlmostEqual(got[0][1], 2.0, delta=0.011)
        self.assertEqual(C.voice_runs([]), [])


class Check(unittest.TestCase):
    def test_in_step(self):
        r = C.check(CUES, RUNS)
        self.assertEqual(r['problems'], [])
        self.assertEqual((r['uncovered'], r['early'], r['silent'], r['late']), (0.0, [], [], []))
        self.assertAlmostEqual(r['voice'], 1.85 + 1.6 + 1.7, places=2)
        self.assertEqual(r['lead'], (0.12, 0.12))

    def test_subtitles_late(self):
        r = C.check([(a + 1.0, b + 1.0, l) for a, b, l in CUES], RUNS)
        self.assertGreater(r['uncovered'], 0.9)  # 0.78 s at the start, 0.18 s at the end of the last phrase
        self.assertEqual([round(a, 2) for a, _, _ in r['late']], [0.15])  # the voice starts before the first line
        self.assertIn('the voice starts', ' '.join(r['problems']))

    def test_subtitles_early(self):
        r = C.check([(a - 1.0, b - 1.0, l) for a, b, l in CUES], RUNS)
        self.assertEqual([l for _, _, l in r['early']], ['line one', 'line three'])  # each shown 1.12 s before its voice
        self.assertGreater(r['uncovered'], 0.3)

    def test_line_without_voice_and_voice_after_the_end(self):
        r = C.check(CUES + [(8.0, 9.0, 'nobody says this')], RUNS)
        self.assertEqual([l for _, l in r['silent']], ['nobody says this'])
        r = C.check(CUES[:2], RUNS)
        self.assertGreater(r['uncovered'], 1.6)
        self.assertTrue(any('after the last subtitle' in p for p in r['problems']))


class Video(unittest.TestCase):
    def test_a_video(self):
        if not shutil.which('ffmpeg'):
            self.skipTest('ffmpeg')
        d = tempfile.mkdtemp()
        try:
            rate = 24000
            samples = []
            for i in range(int(8.0 * rate)):
                t = i / float(rate)
                samples.append(int(8000 * math.sin(2 * math.pi * 220 * t)) if any(a <= t < b for a, b in RUNS) else 0)
            wav = os.path.join(d, 'voice.wav')
            with wave.open(wav, 'wb') as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(struct.pack('<%dh' % len(samples), *samples))
            os.makedirs(os.path.join(d, 'out-voice', 'ja'))
            os.makedirs(os.path.join(d, 'cues', 'ja'))
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=black:s=16x16:r=2:d=8', '-i', wav, '-c:v', 'libx264',
                            '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', os.path.join(d, 'out-voice', 'ja', 'promo.mp4')], check=True)
            with open(os.path.join(d, 'cues', 'ja', 'promo.json'), 'w', encoding='utf-8') as f:
                json.dump([list(c) for c in CUES], f)
            r = C.check(CUES, C.voice_runs(C.levels(os.path.join(d, 'out-voice', 'ja', 'promo.mp4'))))
            self.assertEqual(r['problems'], [])
            argv = sys.argv
            sys.argv = ['voice_sync_check.py', d, 'ja']
            try:
                self.assertEqual(C.main(), 0)
            finally:
                sys.argv = argv
        finally:
            shutil.rmtree(d)


if __name__ == '__main__':
    unittest.main()
