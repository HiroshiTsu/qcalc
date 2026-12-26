#!/usr/bin/env python3
"""Every word of the captions, the subtitles, the title and the description against the dictionary of the language (pip install phunspell: a tool here only, not in the app).
Usage: python3 spell.py <listing> <dictionary, e.g. es_MX> <file…>   Ends with 1 if a word is not known (KNOWN: names and symbols that are right)."""
import json, re, subprocess, sys, os, phunspell
ID, DIC, *FILES = sys.argv[1:]; here = os.path.dirname(os.path.abspath(__file__))
KNOWN = {'QCalc', 'Pro', 'Android', 'Google', 'Play', 'sin', 'YouTube', 'x', 'x²', 'π', 'D', 'cm',
         'Conversor', 'escríbelo'}  # (es: read and right; the dictionary of Mexico does not have them)
js = "const {V}=require('./texts.cjs'),M=require('./more.cjs')[process.argv[1]],v=V[process.argv[1]],o=[];const w=(x)=>typeof x==='string'?o.push(x):x&&Object.values(x).forEach(w);['big','work','school','easy','history','units'].forEach((k)=>w(v.t[k]));w(M);console.log(JSON.stringify(o))"
text = json.loads(subprocess.check_output(['node', '-e', js, ID], cwd=here, env={k: v for k, v in os.environ.items() if k != 'NODE_OPTIONS'}))
for f in FILES:
    s = open(f, encoding='utf8').read()
    if f.endswith('youtube.md'): s = '\n'.join(re.findall(r'## Title\n\n(.*)|```\n(.*?)```', s, re.S) and [a or b for a, b in re.findall(r'## Title\n\n([^\n]*)|```\n(.*?)```', s, re.S)])
    text += [re.sub(r'https?://\S+|\{\w+\}', ' ', l) for l in s.split('\n') if '-->' not in l]
d = phunspell.Phunspell(DIC); words = {w for l in text for w in re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*", re.sub(r'\{\w+\}', ' ', l))}
bad = sorted(w for w in words if w not in KNOWN and not d.lookup(w) and not d.lookup(w.lower()))
marks = [l for l in text if ID.startswith('es') and (l.count('¿') != l.count('?') or l.count('¡') != l.count('!'))]
place = [l for l in text if (ID == 'es-419' and re.search(r'\bcostes?\b|ordenador', l, re.I)) or (ID == 'es-ES' and re.search(r'\bcostos?\b|computadora', l, re.I))]
print(ID, DIC, len(words), 'words; not in the dictionary:', bad, '; marks:', marks, '; words of another country:', place); sys.exit(bool(bad or marks or place))
