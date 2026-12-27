#!/usr/bin/env python3
"""Every word of the captions, the subtitles, the title and the description against the dictionary of the language (pip install phunspell: a tool here only, not in the app).
Usage: python3 spell.py <listing> <dictionary, e.g. es_MX> <file…>   Ends with 1 if a word is not known (KNOWN: names and symbols that are right)."""
import json, re, subprocess, sys, os, phunspell
ID, DIC, *FILES = sys.argv[1:]; here = os.path.dirname(os.path.abspath(__file__))
KNOWN = {'QCalc', 'Pro', 'Android', 'Google', 'Play', 'sin', 'YouTube', 'x', 'x²', 'π', 'D', 'cm', 'IEEE', 'MHz', 'SLA', 'VLSM', 'min', 's', 'mph', 'km', 'h', 'lb', 'F', 'to',
         'Conversor', 'escríbelo', 'escríbela'}  # (es: read and right; the dictionary of Mexico does not have them)
KO = {'가용성', '단계씩', '버블', '보레이트', '부동소수점', '분주비를', '서브넷', '서브넷으로', '임베디드', '클록에서', '표현식', '표현식을', '표현식의', '호스트', '공학용', '도함수', '완전제곱식', '인수분해', '적분하면', '줄씩'}  # (words of mathematics; read and right)
js = "const {V}=require('./texts.cjs'),M=require('./more.cjs')[process.argv[1]],v=V[process.argv[1]],o=[];const w=(x)=>typeof x==='string'?o.push(x):x&&Object.values(x).forEach(w);['big','work','school','easy','history','units'].forEach((k)=>w(v.t[k]));w(M);console.log(JSON.stringify(o))"
text = json.loads(subprocess.check_output(['node', '-e', js, ID], cwd=here, env={k: v for k, v in os.environ.items() if k != 'NODE_OPTIONS'}))
for f in FILES:
    s = open(f, encoding='utf8').read()
    if f.endswith('youtube.md'): s = '\n'.join(re.findall(r'## Title\n\n(.*)|```\n(.*?)```', s, re.S) and [a or b for a, b in re.findall(r'## Title\n\n([^\n]*)|```\n(.*?)```', s, re.S)])
    text += [re.sub(r'https?://\S+|\{\w+\}', ' ', l) for l in s.split('\n') if '-->' not in l]
KNOWN |= {'es-419': {'Lab', 'Subredes', 'subredes'}, 'es-ES': {'IVA', 'Lab', 'Subredes', 'subredes'}, 'en-US': {'Subnets', 'subnets'}, 'pt-BR': {'Bhaskara', 'Lab', 'baud', 'clock', 'hosts'}, 'de': {'even', 'weiterrechnen', 'Baudratenfehler', 'Bubblesort', 'Embedded'}, 'it': {'app', 'IT', 'Embedded', 'embedded', 'Lab', 'Sottoreti', 'sottoreti', 'bubble', 'sort', 'clock', 'host', 'nell'}, 'id': {'Algoritma', 'algoritma', 'Bubble', 'sort', 'Diagramnya', 'strukturnya', 'galatnya', 'Subnet', 'subnet', 'clock', 'floating', 'point', 'host', 'rate', 'desimalnya', 'kotaknya', 'titiknya', 'pemfaktoran', 'masing', 'spreadsheet'}, 'ko': KO}.get(ID, set())  # (each read and right: a break-even, a verb of German, the -nya of Indonesian, masing-masing)
d = phunspell.Phunspell(DIC); words = {w for l in text for w in re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*", re.sub(r'\{\w+\}', ' ', l))}
ok = lambda w: w in KNOWN or d.lookup(w) or d.lookup(w.lower())
if ID == 'ko':  # (phunspell cannot put the letters of Korean together: the program hunspell with hunspell-ko, from apt)
    words = {w for l in text for w in re.findall(r'[가-힣]+', l)}; miss = set(subprocess.run(['hunspell', '-i', 'UTF-8', '-d', 'ko_KR', '-l'], input='\n'.join(sorted(words)), capture_output=True, text=True, check=True).stdout.split()); ok = lambda w: w in KNOWN or w not in miss
bad = sorted(w for w in words if not ok(w) and not (ID in ('it', 'fr') and re.search("['’]", w) and all(ok(x) or x.lower() in ('l', 'dell', 'd', 'c', 'all', 'sull', 'qu') for x in re.split("['’]", w))))
marks = [l for l in text if ID.startswith('es') and (l.count('¿') != l.count('?') or l.count('¡') != l.count('!'))]
place = [l for l in text if (ID == 'es-419' and re.search(r'\bcostes?\b|ordenador', l, re.I)) or (ID == 'es-ES' and re.search(r'\bcostos?\b|computadora', l, re.I))]
print(ID, DIC, len(words), 'words; not in the dictionary:', bad, '; marks:', marks, '; words of another country:', place); sys.exit(bool(bad or marks or place))
