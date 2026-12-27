#!/usr/bin/env python3
"""The spelling of the texts of the store (and of the page of the app), every word looked up in the dictionaries of LibreOffice.
Only for store/, not in the app. Needs: pip install phunspell
  python3 spell.py text/es-419.txt …        the texts of a listing: words in no dictionary and not in allow.json; the characters of each part
  python3 spell.py --app APP_TREE es …      the texts of the page, app/assets/i18n-<language>*.js: the words not found, with how often and one text of each
Japanese has no dictionary here: read by a person. A dictionary finds no wrong word that is itself a word (esta / está): the texts are read again for that."""
import json, os, re, sys, unicodedata
import phunspell
HERE = os.path.dirname(os.path.abspath(__file__))
DICT = {'es-419': ['es_MX'], 'es-ES': ['es_ES'], 'es': ['es_MX', 'es_ES'], 'de': ['de_DE'], 'fr': ['fr_FR'], 'it': ['it_IT'], 'pt-BR': ['pt_BR'], 'id': ['id_ID'], 'ko': ['ko_KR'],
        'en-US': ['en_US'], 'en-GB': ['en_GB'], 'en-IN': ['en_GB'], 'fr-CA': ['fr_FR']}
LIMIT = {'name': 30, 'shortA': 80, 'shortB': 80, 'shortC': 80, 'full': 4000}
ALLOW = json.load(open(os.path.join(HERE, 'allow.json'), encoding='utf-8'))
SP = {}
def look(w, d):
    if d not in SP: SP[d] = phunspell.Phunspell(d)
    return SP[d].lookup(w)
WORD = re.compile(r"[^\W\d_]+(?:['’·-][^\W\d_]+)*", re.U)

def known(w, lang):
    if w in ALLOW['all'] or w in ALLOW.get(lang, {}): return True
    w = w.replace('’', "'")
    tries = {w, w.lower(), w[:1].upper() + w[1:].lower()}
    if any(look(t, d) for t in tries for d in DICT[lang]): return True
    parts = re.split(r"['-]", w)
    return len(parts) > 1 and all(len(p) < 2 or known(p, lang) for p in parts)

def words(text):
    text = re.sub(r'https?://\S+|\{[^}]*\}|<[^>]*>|`[^`]*`', ' ', text)
    for m in WORD.finditer(text):
        w, a, b = m.group(), text[max(0, m.start() - 1):m.start()], text[m.end():m.end() + 1]
        if len(w) < 2 or a.isdigit() or b.isdigit() or b in '(_' and b or a in '_\\' and a: continue  # x2, sin(, \frac
        yield w

def parts(path):
    out = {}
    for block in re.split(r'^@', open(path, encoding='utf-8').read(), flags=re.M)[1:]:
        k, v = block.split('\n', 1); out[k.strip()] = v.strip('\n')
    return out

def main(a):
    if a and a[0] == '--app':
        for lang in a[2:]:
            seen = {}
            for f in ('i18n-%s.js' % lang, 'i18n-%s-tools.js' % lang):
                s = open(os.path.join(a[1], 'app/assets', f), encoding='utf-8').read()
                s = re.sub(r'^\s*//.*$', '', s, flags=re.M)
                for m in re.finditer(r'"(t\.[^"]+)": "((?:[^"\\]|\\.)*)"', s):
                    v = json.loads('"' + re.sub(r"\\'", "'", m[2]) + '"')
                    for w in words(v): seen.setdefault(w, []).append((m[1], v))
            bad = {w: x for w, x in seen.items() if not known(w, lang)}
            print('== %s: %d different words, %d not found' % (lang, len(seen), len(bad)))
            for w, x in sorted(bad.items(), key=lambda t: t[0].lower()): print('%s\t%d\t%s\t%s' % (w, len(x), x[0][0], x[0][1][:90].replace('\n', ' ')))
        return 0
    wrong = 0
    for f in a:
        lang, p = os.path.splitext(os.path.basename(f))[0], parts(f)
        for k, v in p.items():
            if k not in LIMIT: continue
            n = len(unicodedata.normalize('NFC', v)); over = n > LIMIT[k]; wrong += over
            print('%s %s %d / %d%s' % (lang, k, n, LIMIT[k], ' OVER' if over else ''))
            if lang in DICT:
                bad = sorted({w for w in words(v) if not known(w, lang)}); wrong += len(bad)
                if bad: print('  not found:', ', '.join(bad))
    return 1 if wrong else 0
if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
