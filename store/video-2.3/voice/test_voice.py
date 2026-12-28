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
S = {l: dict(zip(check.load('texts.json')[l], check.slots(l, list(check.load('texts.json')[l])))) for l in make_voice.LANG}; need = check.load('seconds.json')
for l in S:
    for i, t in check.load('texts.json')[l].items(): Hum.length[check.said(t, l)] = need[l][i]
b = quiet(make_voice.main, w, list(S), Hum); n = Hum.calls; ok('every line made once', n == sum(map(len, S.values())) and not b, (n, b))
quiet(make_voice.main, w, list(S), Hum); ok('again: nothing is made again', Hum.calls == n, Hum.calls)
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
# (a line made quiet by 5 dB is as loud as the others in the film; the same line is named when it is quieter by 8, cut off, or missing)
import check_voice; J = w + '/2.3.1/ja/'; q = json.load(open(J + 'manifest.json'))['lines']['10']; x, sr = check_voice.read(J + q['file']); e = np.minimum(np.arange(len(x)), len(x) - np.arange(len(x))); ramp = np.clip((e - 1200) / 1200, 0, 1)
make_voice.write(J + q['file'], x * 10 ** -.25, sr); quiet(add_voice.main, w + '/2.3.1/ja', 'ja', film, w + '/even.mp4')
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', w + '/even.mp4', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout, '<i2').astype(float); at = lambda i: S['ja'][i][0]
ok('a quiet line is made as loud as the others', abs(20 * np.log10(loud(at('10') + .5, at('10') + 2) / loud(at('12') + .5, at('12') + 2))) < .5)
def named(y): make_voice.write(J + q['file'], y, sr); return [b for b in quiet(check_voice.look, J, 'ja') if b.startswith('10:')]
ok('check_voice: a good line, a quiet one, one cut off', not named(x * ramp) and 'dB' in named(x * ramp * .4)[0] and 'ends in' in named((x * ramp)[:-6000])[0]); make_voice.write(J + q['file'], x, sr)
Hum.length[check.said(check.load('texts.json')['ja']['24'], 'ja')] = 9; w2 = tempfile.mkdtemp(); shutil.copytree(w + '/tts', w2 + '/tts'); b = quiet(make_voice.main, w2, ['ja'], Hum); ok('a line too long is named', len(b) == 1 and b[0].startswith('ja 24'), b)
r = quiet(add_voice.main, w2 + '/2.3.1/ja', 'ja', film, w2 + '/out.mp4'); ok('and stops the film: nothing is written', r == 1 and not os.path.exists(w2 + '/out.mp4'))
# ---- Indonesian by Gemini: a stand-in for the server that hums each line, with 0.9 s between them
import base64, contextlib, io, re, gemini_tts as G, make_gemini as M
KEY = 'not-a-real-key'; os.environ['GEMINI_API_KEY'] = KEY; T = check.load('texts.json')['id']; ids = list(T); said = {check.said(T[i], 'id'): i for i in ids}; posts = []; slow = {}; mute = []
def post(url, body, key):
    text = body['input'][0]['content'][0]['text']; posts.append(text); x = []
    for t in text.split('\n' + G.PAUSE + '\n'):
        n = need['id'][said[t]] * (slow.get(said[t], [1]).pop(0) if slow.get(said[t]) else 1); x += [.3 * np.sin(2 * np.pi * 220 * np.arange(int(n * 24000)) / 24000), np.zeros(0 if mute else 21600)]
    f = io.BytesIO(); w = make_voice.wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes((np.concatenate(x) * 32767).astype('<i2').tobytes()); w.close()
    return 200, {'steps': [{'type': 'model_output', 'content': [{'type': 'audio', 'mime_type': 'audio/wav', 'data': base64.b64encode(f.getvalue()).decode()}]}]}, ''
class Quick(G.Rate):
    def __init__(self, path): super().__init__(path, sleep=lambda s: None); self.t = 0
    def wait_turn(self, model, tokens): pass
G.Rate = Quick; tts = lambda text, **k: G.synthesize(text, post=post, **k)
def run(w, **k):
    b = io.StringIO()
    with contextlib.redirect_stdout(b): r = M.main(w, tts, **k)
    return r, b.getvalue()
g = tempfile.mkdtemp(); shutil.copytree(w + '/2.3.1/ja', g + '/2.3.1/ja')
ok('id: a key is needed at first', run(g, needs_key=True)[0] is True and not posts)
slow['24'] = [2.0]; r, o = run(g); ok('id: 4 requests, and 1 more for the line too long', r == 0 and len(posts) == 5 and 'Every line fits' in o, (r, len(posts), o[-300:]))
m = json.load(open(g + '/2.3.1/id/manifest.json')); ok('id: every line is its own', list(m['lines']) == ids and all(abs(q['seconds'] - need['id'][i]) < .15 for i, q in m['lines'].items()), {i: (q['seconds'], need['id'][i]) for i, q in m['lines'].items()})
r, o2 = run(g); ok('id: again: no request, and no key is needed', r == 0 and len(posts) == 5 and run(g, needs_key=True)[0] is False)
h = open(g + '/2.3.1/listen.html').read(); ok('id: the page has the other languages too', '>ja 1<' in h.replace('<p>', '>').replace('<br>', '<') and 'id/' in h)
ok('id: the key is nowhere', KEY not in o + o2 and not any(KEY.encode() in open(os.path.join(a, f), 'rb').read() for a, _, fs in os.walk(g) for f in fs))
r = quiet(add_voice.main, g + '/2.3.1/id', 'id', film, g + '/out.mp4'); ok('id: into the film', r == 0 and os.path.exists(g + '/out.mp4'))
mute.append(1); posts.clear(); g2 = tempfile.mkdtemp(); r, o = run(g2); ok('id: answers without pauses: 7 requests at most, not finished, no zip', r == 1 and len(posts) == 7 and 'NOT FINISHED' in o and not os.path.exists(g2 + '/voice-2.3.1-id.zip'), (r, len(posts), o[-300:]))
print('all passed' if not bad else '%d failed' % bad); sys.exit(1 if bad else 0)
