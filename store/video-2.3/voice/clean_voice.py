#!/usr/bin/env python3
"""The voices made ready for the films: every line gets a soft beginning (5 ms) and end (10 ms), so that nothing clicks where a sound does not end at zero. Nothing is cut off: what looks like a noise after
a pause at the end is the last syllable (siebenundfünf-zig, Auf-bau, カル-ク).
Usage: python3 clean_voice.py <folder with the languages> <folder for the result>. The words, the files' names and the manifest stay."""
import json, os, shutil, sys, wave
import numpy as np
src, out = sys.argv[1:3]
for lang in sorted(os.listdir(src)):
    d = os.path.join(src, lang); m = os.path.join(d, 'manifest.json')
    if not os.path.exists(m): continue
    e = os.path.join(out, lang); os.makedirs(e, exist_ok=True); shutil.copy(m, e)
    for i, q in json.load(open(m, encoding='utf-8'))['lines'].items():
        with wave.open(os.path.join(d, q['file'])) as w: sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float)
        a, b = sr // 200, sr // 100; x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b)
        with wave.open(os.path.join(e, q['file']), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.clip(np.round(x), -32768, 32767).astype('<i2').tobytes())
    print(lang, 'ready')
