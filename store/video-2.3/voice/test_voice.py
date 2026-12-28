"""Tests of make_voice.py and add_voice.py without the model: a stand-in that hums. Run: python3 test_voice.py (needs ffmpeg and numpy)"""
import json, os, shutil, subprocess, sys, tempfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import add_voice, check, make_voice
class Hum:
    calls = 0; length = {}
    def __init__(self, ref): pass
    def say(self, text, lang, seed):
        Hum.calls += 1; n = Hum.length.get(text, len(text) / (8 if lang == 'ja' else 17)); t = np.arange(int(n * 24000)) / 24000; return (.3 * np.sin(2 * np.pi * 220 * t)).astype('float32'), 24000
def quiet(f, *a):
    old = sys.stdout; sys.stdout = open(os.devnull, 'w')
    try: return f(*a)
    finally: sys.stdout = old
bad = 0
def ok(name, x, info=''):
    global bad; bad += not x; print('PASS' if x else 'FAIL', name, '' if x else info)
w = tempfile.mkdtemp(); os.makedirs(w + '/tts/voices'); open(w + '/tts/voices/qwen3-female.wav', 'wb').write(b'ref')
S = {l: dict(zip(check.load('texts.json')[l], check.slots(l, list(check.load('texts.json')[l])))) for l in ('ja', 'en-US')}; need = check.load('seconds.json')
for l in S:
    for i, t in check.load('texts.json')[l].items(): Hum.length[check.said(t, l)] = need[l][i]
b = quiet(make_voice.main, w, ['ja', 'en-US'], Hum); n = Hum.calls; ok('every line made once', n == sum(map(len, S.values())) and not b, (n, b))
quiet(make_voice.main, w, ['ja', 'en-US'], Hum); ok('again: nothing is made again', Hum.calls == n, Hum.calls)
kept = sorted(os.listdir(w + '/2.3.1/ja'))
os.rename(w + '/2.3.1/ja/' + json.load(open(w + '/2.3.1/ja/manifest.json'))['lines']['7']['file'], w + '/seven.wav'); quiet(make_voice.main, w, ['ja'], Hum); ok('stopped in the middle: only what is missing', Hum.calls == n + 1 and sorted(os.listdir(w + '/2.3.1/ja')) == kept, Hum.calls)
ok('the zips and the page to listen', all(os.path.exists(w + '/' + f) for f in ('voice-2.3.1-ja.zip', 'voice-2.3.1-en-US.zip', '2.3.1/listen.html')))
film = w + '/film.mp4'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=blue:s=320x180:r=30:d=231.333', '-c:v', 'libx264', '-preset', 'ultrafast', film], check=True)
r = quiet(add_voice.main, w + '/2.3.1/ja', 'ja', film, w + '/out.mp4'); d = [float(x) for x in subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=duration', '-of', 'csv=p=0', w + '/out.mp4'], capture_output=True, text=True).stdout.replace(',', '').split()]
ok('a film with sound, as long as before', r == 0 and len(d) == 2 and all(abs(x - 231.333) < .05 for x in d), d)
md = lambda f: subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-map', '0:v', '-c', 'copy', '-f', 'md5', '-'], capture_output=True, text=True).stdout
ok('the picture is the same', md(film) == md(w + '/out.mp4'))
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', w + '/out.mp4', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout, '<i2').astype(float); loud = lambda x, y: np.sqrt((a[int(x * 8000):int(y * 8000)] ** 2).mean())
off = [i for i, (x, y) in S['ja'].items() if loud(x + .1, x + .6) < 500 or loud(max(0, x - .15), max(.02, x - .05)) > 100]; ok('each line begins at its time', not off, off)
Hum.length[check.said(check.load('texts.json')['ja']['24'], 'ja')] = 9; w2 = tempfile.mkdtemp(); shutil.copytree(w + '/tts', w2 + '/tts'); b = quiet(make_voice.main, w2, ['ja'], Hum); ok('a line too long is named', len(b) == 1 and b[0].startswith('ja 24'), b)
r = quiet(add_voice.main, w2 + '/2.3.1/ja', 'ja', film, w2 + '/out.mp4'); ok('and stops the film: nothing is written', r == 1 and not os.path.exists(w2 + '/out.mp4'))
print('all passed' if not bad else '%d failed' % bad); sys.exit(1 if bad else 0)
