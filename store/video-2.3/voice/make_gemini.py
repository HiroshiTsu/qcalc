#!/usr/bin/env python3
"""The Indonesian narration of the film of 2.3.1 by the Gemini API, in the voice of 2.0 (gemini-3.8-flash-tts, Sulafat, the same style), on the owner's computer. gemini-2.3.1.sh starts it.
Usage: python3 make_gemini.py <work, ~/qcalc-voice> [--needs-key: only says yes or no]        (Python's own library only; the key is in GEMINI_API_KEY, and is never printed or written)
The 38 lines go in four requests, each cut into its lines at the pauses (gemini_tts.py of 2.0). Where a line is longer than its room or an answer cannot be cut, that request is made again, three times
in all at most and seven requests in a run (the free limit is ten a day). Answers are kept in <work>/2.3.1/gemini: the same command again goes on, and asks for nothing that is there.
It writes <work>/2.3.1/id/ (as make_voice.py does for the others), <work>/voice-2.3.1-id.zip and listen.html. Nothing is deleted."""
import datetime, hashlib, json, os, sys, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import check, gemini_tts as G, make_voice
LANG, MODEL, VOICE = 'id', G.DEFAULT_MODEL, 'Sulafat'
STYLE = 'A calm, warm and clear female narrator in her late thirties introducing an app: medium-low pitch, even and unhurried pace, friendly but not excited.'
STARTS, TRIES, A_RUN = ('1', '10', '18', '28'), 3, 7

def groups(ids):
    at = [ids.index(s) for s in STARTS] + [len(ids)]; return [ids[a:b] for a, b in zip(at, at[1:])]
def main(work, tts=None, needs_key=False):
    T = check.load('texts.json')[LANG]; ids = list(T); room = {i: (a, b - a) for i, (a, b) in zip(ids, check.slots(LANG, ids))}; about = check.load('seconds.json')[LANG]
    out = os.path.join(work, '2.3.1'); base = os.path.join(out, 'gemini'); d = os.path.join(out, LANG); said = {i: check.said(T[i], LANG) for i in ids}
    tts = tts or G.synthesize; rate = G.Rate(os.path.join(base, 'rate.json')); got = {}; asked = 0; stop = None
    good = lambda g: all(i in got and got[i]['fits'] for i in g)
    for n in range(TRIES):
        for k, g in enumerate(groups(ids)):
            if good(g) or stop: continue
            text = G.transcript([said[i] for i in g]); cache = os.path.join(base, 'try-%d' % n); there = os.path.exists(os.path.join(cache, G.cache_name(MODEL, VOICE, STYLE, text)))
            if not there and needs_key: return True
            if not there and asked >= A_RUN: stop = 'Seven requests were made in this run.'; continue
            print('Lines %s to %s, answer %d%s' % (g[0], g[-1], n + 1, ' (there already)' if there else ''), flush=True); asked += not there
            try:
                x, sr = G.read_pcm(tts(text, model=MODEL, voice=VOICE, style=STYLE, rate=rate, cache_dir=cache))
            except (G.TtsError, OSError) as e: stop = 'The answer did not come: %s' % e; continue
            try: parts = G.cut_paragraphs(x, sr, [said[i] for i in g], ['line ' + i for i in g])
            except G.TtsError as e: print('  this answer cannot be cut into its lines: ' + str(e).split('\n')[0], flush=True); continue
            for i, p in zip(g, parts):
                s = len(p) / sr; q = {'text': T[i], 'said': said[i], 'seconds': round(s, 2), 'at': round(room[i][0], 3), 'room': round(room[i][1], 2), 'fits': make_voice.fits(s, room[i][1], about[i]), 'tries': n + 1, 'pcm': (p, sr)}
                if i not in got or not got[i]['fits'] and (q['fits'] or abs(s - about[i]) < abs(got[i]['seconds'] - about[i])): got[i] = q
    if needs_key: return False
    os.makedirs(d, exist_ok=True); lines = {}
    for i in [i for i in ids if i in got]:
        q = got[i]; p, sr = q.pop('pcm'); q['key'] = hashlib.sha1(json.dumps([said[i], MODEL, VOICE, STYLE, q['tries']]).encode()).hexdigest()[:8]; q['file'] = '%s-%s.wav' % (i.zfill(2), q['key']); lines[i] = q
        f = os.path.join(d, q['file']); G.write_wav(f + '.part', p, sr); os.replace(f + '.part', f)
        print('id %-3s %4.1f s of %4.1f  %s%s' % (i, q['seconds'], q['room'], q['text'][:60], '' if q['fits'] else '   <- LONG OR ODD'))
    m = os.path.join(d, 'manifest.json')
    with open(m + '.part', 'w', encoding='utf-8') as f: json.dump({'voice': '%s:%s' % (MODEL, VOICE), 'style': STYLE, 'made': datetime.datetime.now().astimezone().isoformat(timespec='seconds'), 'lines': lines}, f, ensure_ascii=False, indent=1)
    os.replace(m + '.part', m); make_voice.listen(out); missing = [i for i in ids if i not in lines]; odd = [i for i in lines if not lines[i]['fits']]
    if missing: print('\nNOT FINISHED. Lines without a voice: %s. %s' % (', '.join(missing), stop or 'Send this to Claude.')); return 1
    z = os.path.join(work, 'voice-2.3.1-%s.zip' % LANG)
    with zipfile.ZipFile(z + '.part', 'w', zipfile.ZIP_DEFLATED) as f:
        f.write(m, LANG + '/manifest.json')
        for q in lines.values(): f.write(os.path.join(d, q['file']), LANG + '/' + q['file'])
    os.replace(z + '.part', z); print('\nMade: %s\nListen: %s' % (z, os.path.join(out, 'listen.html'))); print('To look at: ' + ', '.join(odd) + ('. ' + stop if stop else '') if odd else 'Every line fits its scene.'); return 0
if __name__ == '__main__':
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    w = os.path.expanduser(sys.argv[1])
    if '--needs-key' in sys.argv: print('yes' if main(w, needs_key=True) else 'no')
    else: sys.exit(main(w))
