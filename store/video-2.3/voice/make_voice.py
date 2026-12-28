#!/usr/bin/env python3
"""The narration of the film of 2.3.1, read by Qwen3-TTS in the woman's voice of 2.0, on the owner's computer. qwen3-2.3.1.sh starts it.
Usage: python make_voice.py <work, ~/qcalc-voice> [ja,en-US …]        (every language of texts.json but Indonesian, which make_gemini.py makes, where none is given)
The voice: only the features (x-vector) of <work>/tts/voices/qwen3-female.wav, as in 2.0, so that every language is the same woman without an accent of English.
It writes <work>/2.3.1/<language>/<line>-<key>.wav, manifest.json, <work>/voice-2.3.1-<language>.zip and <work>/2.3.1/listen.html. A line that is there already, with the same words, is not
made again: a run that was stopped goes on. Nothing is deleted. A line longer than its room in the film (12 % faster at most), or far from the length of its words, is read again with other seeds."""
import datetime, hashlib, html, json, os, random, sys, wave, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import check
LANG = {'ja': 'Japanese', 'en-US': 'English', 'de': 'German', 'es-ES': 'Spanish', 'es-419': 'Spanish', 'fr': 'French', 'ko': 'Korean', 'zh-TW': 'Chinese', 'it': 'Italian', 'pt-BR': 'Portuguese'}
SEED, TRIES, FASTER = 1234, 5, 1.12

class Qwen3:
    def __init__(self, ref):
        import torch
        from qwen_tts import Qwen3TTSModel
        if not torch.cuda.is_available(): raise SystemExit('The GPU is not seen (torch.cuda.is_available() is False). Restart the computer, or send this line to Claude.')
        self.t = torch; print('Loading the model on', torch.cuda.get_device_name(0), '…', flush=True)
        self.m = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cuda:0', dtype=torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16, attn_implementation='sdpa')
        self.p = self.m.create_voice_clone_prompt(ref_audio=ref, x_vector_only_mode=True)
        got = getattr(self.m, 'get_supported_languages', None); self.names = {str(n).lower(): str(n) for n in ((got() if callable(got) else None) or [])}
    def say(self, text, lang, seed):
        import numpy as np
        want = LANG[lang]
        if self.names and want.lower() not in self.names: raise SystemExit('Qwen3-TTS here does not list %s; it lists: %s' % (want, ', '.join(self.names.values())))
        random.seed(seed); np.random.seed(seed); self.t.manual_seed(seed); self.t.cuda.manual_seed_all(seed)
        w, sr = self.m.generate_voice_clone(text=text, language=self.names.get(want.lower(), want), voice_clone_prompt=self.p)
        w = w[0]; w = w.detach().float().cpu().numpy() if hasattr(w, 'detach') else w; return trim(np.asarray(w, 'float32').reshape(-1), sr), sr

def trim(x, sr):
    """Without the silence at both ends (under 1 % of the loudest), 0.05 s of it left."""
    import numpy as np
    loud = np.where(np.abs(x) > 0.01 * max(float(np.abs(x).max()), 1e-6))[0]
    return x[max(0, loud[0] - int(.05 * sr)):loud[-1] + int(.05 * sr)] if len(loud) else x[:0]
def write(path, x, sr):
    import numpy as np
    with wave.open(path + '.part', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    os.replace(path + '.part', path)
def seconds(path):
    with wave.open(path) as w: return w.getnframes() / w.getframerate()

def listen(out):
    """The page to listen to: every language whose voice is in the folder, in the order of texts.json."""
    T = check.load('texts.json'); page = []
    for l in T:
        m = os.path.join(out, l, 'manifest.json')
        if os.path.exists(m): got = json.load(open(m, encoding='utf-8'))['lines']; page += [(l, i, got[i]) for i in T[l] if i in got]
    with open(os.path.join(out, 'listen.html'), 'w', encoding='utf-8') as f:
        f.write('<!doctype html><meta charset="utf-8"><title>QCalc 2.3.1</title><style>body{font-family:sans-serif;max-width:60rem;margin:2rem auto}p{margin:.8rem 0}audio{display:block}</style>'
                + ''.join('<p>%s %s%s<br>%s<audio controls preload="none" src="%s/%s"></audio></p>' % (l, i, '' if q['fits'] else ' <b>LONG OR ODD</b>', html.escape(q['text']), l, q['file']) for l, i, q in page))
def fits(s, room, about): return s <= room * FASTER and about * .45 <= s <= about * 2.2

def main(work, langs, engine=Qwen3):
    ref = os.path.join(work, 'tts', 'voices', 'qwen3-female.wav')
    if not os.path.isfile(ref): raise SystemExit('The recording of the voice is not there: %s\nIt is not made again here (it would be another voice). Tell Claude.' % ref)
    rid = hashlib.sha1(open(ref, 'rb').read()).hexdigest()[:8]; T = check.load('texts.json'); out = os.path.join(work, '2.3.1'); eng = None; bad = []
    for lang in langs:
        d = os.path.join(out, lang); os.makedirs(d, exist_ok=True); mpath = os.path.join(d, 'manifest.json'); old = json.load(open(mpath, encoding='utf-8')) if os.path.exists(mpath) else {'lines': {}}; lines = {}
        slots = check.slots(lang, list(T[lang])); need = json.load(open(os.path.join(HERE, 'seconds.json'), encoding='utf-8')).get(lang, {})
        for k, (i, (a, b)) in enumerate(zip(T[lang], slots)):
            said = check.said(T[lang][i], lang); key = hashlib.sha1(json.dumps([said, rid, lang], ensure_ascii=False).encode()).hexdigest()[:8]; was = old['lines'].get(i); room = b - a; about = need.get(i, room * .8)
            if was and was['key'] == key and os.path.exists(os.path.join(d, was['file'])) and (was['fits'] or was['tries'] >= TRIES): lines[i] = was
            else:
                best = None
                for n in range(TRIES):
                    if eng is None: eng = engine(ref)
                    x, sr = eng.say(said, lang, SEED + 1000 * n); s = len(x) / sr; f = '%s-%s-%d.wav' % (i.zfill(2), key, n); write(os.path.join(d, f), x, sr)
                    r = {'file': f, 'key': key, 'text': T[lang][i], 'said': said, 'seconds': round(s, 2), 'at': round(a, 3), 'room': round(room, 2), 'fits': fits(s, room, about), 'tries': n + 1}
                    if best is None or abs(s - min(about, room)) < abs(best['seconds'] - min(about, room)): best = r
                    if r['fits']: best = r; break
                best['tries'] = n + 1; lines[i] = best
            q = lines[i]; print('%s %2d/%d  %4.1f s of %4.1f  %s%s' % (lang, k + 1, len(slots), q['seconds'], q['room'], q['text'][:60], '' if q['fits'] else '   <- LONG OR ODD'), flush=True)
            if not q['fits']: bad.append('%s %s (%.1f s of %.1f)' % (lang, i, q['seconds'], q['room']))
            man = {'voice': 'qwen3:female, x-vector', 'reference': rid, 'made': datetime.datetime.now().astimezone().isoformat(timespec='seconds'), 'lines': {**old['lines'], **lines}}
            json.dump(man, open(mpath + '.part', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); os.replace(mpath + '.part', mpath)
        man['lines'] = lines; json.dump(man, open(mpath + '.part', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); os.replace(mpath + '.part', mpath)
        z = os.path.join(work, 'voice-2.3.1-%s.zip' % lang)
        with zipfile.ZipFile(z + '.part', 'w', zipfile.ZIP_DEFLATED) as f:
            f.write(mpath, lang + '/manifest.json')
            for q in lines.values(): f.write(os.path.join(d, q['file']), lang + '/' + q['file'])
        os.replace(z + '.part', z); print('Made:', z, flush=True)
    listen(out)
    print('\nListen: ' + os.path.join(out, 'listen.html')); print('To look at: ' + '; '.join(bad) if bad else 'Every line fits its scene.'); return bad
if __name__ == '__main__':
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    known = [l for l in check.load('texts.json') if l in LANG]; asked = sys.argv[2].split(',') if len(sys.argv) > 2 else known
    if [l for l in asked if l not in known]: raise SystemExit('No words (or no Qwen3 language) for: ' + ', '.join(l for l in asked if l not in known) + '. There are: ' + ', '.join(known))
    main(os.path.expanduser(sys.argv[1]), asked)
