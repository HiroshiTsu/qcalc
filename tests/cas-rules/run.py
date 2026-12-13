# The rules of app/assets/cas.js (RULES, read from the file) defined in a Giac (the PC build of the app's version), then qcalc_defint for
# each line of a tests file ("f,x,a,b"; a line starting "#!" is a counterexample and is asked too, "#" alone is a note).
# Usage: python3 -I tests/cas-rules/run.py <giac-engine> <tests file> > out.txt
import json, re, subprocess, sys, os
G, T = sys.argv[1], sys.argv[2]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1] # (the strings have "[];" inside them: the end is the last string's)
rules = [json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body)]
p = subprocess.Popen([G], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
def ask(o):
    p.stdin.write(json.dumps(o) + '\n'); p.stdin.flush(); return json.loads(p.stdout.readline())
ask({'id': 0, 'cmd': 'init'})
r = ask({'id': 1, 'cmd': 'eval', 'expr': ';'.join(rules), 'timeout': 5000})
if not r.get('ok'): sys.exit('the rules could not be defined: ' + str(r))
n = 0
for line in open(T, encoding='utf-8'):
    t = line.strip()
    if not t or (t.startswith('#') and not t.startswith('#!')): continue
    neg = t.startswith('#!'); t = t[2:].strip() if neg else t
    n += 1
    r = ask({'id': 100 + n, 'cmd': 'eval', 'expr': 'qcalc_defint(%s)' % t, 'timeout': 20000})
    print(('#! ' if neg else '') + t, '=>', (r.get('result') if r.get('ok') else 'ERR ' + str(r.get('error')))[:400], r.get('ms'), 'ms')
p.stdin.write(json.dumps({'id': 999, 'cmd': 'exit'}) + '\n'); p.stdin.flush()
