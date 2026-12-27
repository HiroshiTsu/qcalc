# The words on the pictures, checked with the dictionary of each language (phunspell: a tool, not in the app). python3 spell.py
import json, re, subprocess, sys, phunspell
DICT = {'es-419': 'es_MX', 'es-ES': 'es_ES', 'en-US': 'en_US', 'en-GB': 'en_GB', 'pt-BR': 'pt_BR', 'de': 'de_DE', 'fr': 'fr_FR', 'it': 'it_IT', 'id': 'id_ID', 'ko': 'ko_KR'}
# (IPv: IPv4 and IPv6 without their digit; the names of file formats)
KNOWN = {'π', 'π도', 'DXF', 'STL', 'IPv', 'VLSM', 'Karnaugh', 'TI', 'QCalc', 'Pro', '2D', '3D', 'mph', 'km', 'to', 'h', 'regex'}
# (right, but not in these small dictionaries: looked up by hand on 12-27; 'offline' and 'internet' are the usual words in Italian and Indonesian)
OWN = {'es-419': {'Conversor', 'subredes', 'Subredes'}, 'es-ES': {'Subredes', 'Conversor', 'subredes', 'IVA'}, 'en-US': {'subnets', 'Subnets', 'Subnet'}, 'pt-BR': {'tabelas-verdade'}, 'de': {'Regex', 'weiterrechnen'}, 'it': {'Sottoreti', 'offline', 'sottoreti'}, 'id': {'Subnet', 'grafiknya', 'spreadsheet', 'offline', 'internet', 'subnet'}, 'ko': {'표현식', '공학용', '단계씩', '서브넷'}}
# (Korean: phunspell reads only a part of its dictionary; the program hunspell itself, apt: hunspell-ko, reads all of it)
hun = lambda w: not subprocess.run(['hunspell', '-d', 'ko_KR', '-i', 'utf-8', '-l'], input=w, capture_output=True, text=True, check=True).stdout.strip()
js = "const {D}=require('./texts-design.cjs');const o={},f=(x)=>Array.isArray(x)?x.flatMap(f):[x];for(const k in D){o[k]=f(D[k].big).concat(Object.values(D[k].p).flatMap(f))}const X=require('./texts-custom.cjs').D;for(const k in X)o[k]=o[k].concat(f(Object.values(X[k].big||{})),f(Object.values(X[k].p)));console.log(JSON.stringify(o))"
T = json.loads(subprocess.check_output(['node', '-e', js])); bad = 0
for k, lines in T.items():
    if k not in DICT: print(k, 'no dictionary'); continue
    d = type('H', (), {'lookup': staticmethod(hun)}) if k == 'ko' else phunspell.Phunspell(DICT[k]); own = OWN.get(k, set())
    for t in lines:
        w = [x for x in re.findall(r"(?<![\dD])[^\W\d_]+(?:[’'-][^\W\d_]+)*", t.replace('{vat}', '')) if x not in KNOWN and x not in own and not d.lookup(x) and not (k == 'it' and x[:2] == 'l’' and d.lookup(x[2:]))]
        # (Spanish: a question or an exclamation is opened as well as closed; over the two lines of a headline: checked by the pair)
        if w: bad += 1; print(k, 'NOT IN THE DICTIONARY', w, '|', t)
    if k.startswith('es'):
        a = ' '.join(lines)
        if a.count('¿') != a.count('?') or a.count('¡') != a.count('!'): bad += 1; print(k, '¿ ¡ not in pairs')
    print(k, DICT[k], len(lines), 'texts')
sys.exit(bool(bad))
