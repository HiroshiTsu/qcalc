# The words on the pictures, checked with the dictionary of each language (phunspell: a tool, not in the app). python3 spell.py
import json, re, subprocess, sys, phunspell
DICT = {'es-419': 'es_MX', 'es-ES': 'es_ES', 'en-US': 'en_US', 'en-GB': 'en_GB', 'pt-BR': 'pt_BR', 'de': 'de_DE', 'fr': 'fr_FR', 'it': 'it_IT', 'id': 'id_ID', 'ko': 'ko_KR'}
KNOWN = {'QCalc', 'Pro', '2D', '3D', 'mph', 'km', 'to', 'h', 'regex'}
js = "const {D}=require('./texts-design.cjs');const o={};for(const k in D){const f=(x)=>Array.isArray(x)?x.flatMap(f):[x];o[k]=f(D[k].big).concat(Object.values(D[k].p).flatMap(f))}console.log(JSON.stringify(o))"
T = json.loads(subprocess.check_output(['node', '-e', js])); bad = 0
for k, lines in T.items():
    if k not in DICT: print(k, 'no dictionary'); continue
    d = phunspell.Phunspell(DICT[k])
    for t in lines:
        w = [x for x in re.findall(r"[^\W\d_]+(?:[’'-][^\W\d_]+)*", t) if x not in KNOWN and not d.lookup(x)]
        # (Spanish: a question or an exclamation is opened as well as closed; over the two lines of a headline: checked by the pair)
        if w: bad += 1; print(k, 'NOT IN THE DICTIONARY', w, '|', t)
    if k.startswith('es'):
        a = ' '.join(lines)
        if a.count('¿') != a.count('?') or a.count('¡') != a.count('!'): bad += 1; print(k, '¿ ¡ not in pairs')
    print(k, DICT[k], len(lines), 'texts')
sys.exit(bool(bad))
