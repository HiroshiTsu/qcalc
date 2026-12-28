#!/usr/bin/env python3
"""How long each line of the narration takes, from its text (before the voice is made), against the time it has in the film.
The time of a line: from its cue in subtitles.srt (13b: in the middle of cue 13) to 0.2 s before the next line begins. The speed is that of the narration of 2.0 in the same voice, its
pauses included: 5.75 morae a second in Japanese (109 s of store/video-2.0/ja/youtube-voice.srt), 2.4 words in English (100 s of en), and in the
others the letters (spaces included; in Korean and Chinese the syllables, a word in Latin letters as two) of the words as they are read. Short lines have no pause inside and are a little faster.
Usage: python3 check.py [ja,en-US]   (every language where none is given; pip: pykakasi for Japanese)"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
MID = {'13b': 10.6}  # (seconds after its cue begins: 2^1000 is on the screen)
def load(n): return json.load(open(os.path.join(HERE, n), encoding='utf-8'))
def cues(lang):
    out = {}
    for b in re.split(r'\n\s*\n', open(os.path.join(HERE, '..', lang, 'subtitles.srt'), encoding='utf-8').read().strip()):
        l = b.split('\n'); t = [int(a) * 3600 + int(m) * 60 + int(s) + int(x) / 1000 for a, m, s, x in re.findall(r'(\d+):(\d+):(\d+),(\d+)', l[1])]; out[l[0]] = t
    return out
def slots(lang, ids):
    c = cues(lang); at = [c[i.rstrip('b')][0] + MID.get(i, 0) for i in ids]
    return [(at[k], (at[k + 1] - 0.2) if k + 1 < len(ids) else c[ids[k]][1]) for k in range(len(ids))]
def said(text, lang):
    for a, b in load('readings.json').get(lang, []): text = text.replace(a, b)
    return text
def units(text, lang):
    if lang == 'ja':
        import pykakasi
        k = re.sub('[^ァ-ヴー]', '', ''.join(x['kana'] for x in pykakasi.kakasi().convert(text))); return len(re.sub('[ァィゥェォャュョヮ]', '', k)), k
    if lang == 'en-US': return len(re.findall(r"[\w’'.]+", text.replace('-', ' '))), text
    if lang in ('ko', 'zh-TW'): return len(re.findall('[가-힣一-鿿]', text)) + 2 * len(re.findall('[A-Za-z]+', text)), text
    return len(text), text
RATE = {'ja': 5.75, 'en-US': 2.4, 'de': 13.7, 'es-ES': 13.7, 'es-419': 13.7, 'fr': 14.2, 'it': 12.9, 'pt-BR': 13.7, 'id': 13.9, 'ko': 4.7, 'zh-TW': 3.7}  # (id: the voice of Gemini in 2.0)
if __name__ == '__main__':
    bad = 0; OUT = load('seconds.json') if os.path.exists(os.path.join(HERE, 'seconds.json')) else {}  # (seconds.json: for make_voice.py, which finds a line read oddly by its length)
    for lang in (sys.argv[1].split(',') if len(sys.argv) > 1 else load('texts.json')):
        T = load('texts.json')[lang]; total = 0
        for i, (a, b) in zip(T, slots(lang, list(T))):
            s = said(T[i], lang); n, k = units(s, lang); need = n / RATE[lang]; total += need; OUT.setdefault(lang, {})[i] = round(need, 1)
            left = re.search(r'[\d%√π]' if lang == 'ja' else r'[\d%√π×]', s); f = 'TIGHT' if need > b - a else ''; bad += bool(f) or bool(left)
            print('%s %-3s %6.1f %5.1f s, has %4.1f  %-5s %s%s' % (lang, i, a, need, b - a, f, s, '  <- a sign without a reading' if left else ''))
        print('%s: %.0f s of voice' % (lang, total))
    json.dump(OUT, open(os.path.join(HERE, 'seconds.json'), 'w', encoding='utf-8'), indent=1)
    sys.exit(1 if bad else 0)
