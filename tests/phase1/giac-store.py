#!/usr/bin/env python3
"""(2.2.1, K9 of handoff/plan/refactor-prevention-221.md, the owner's decision) The Giac engine keeps nothing but its rules: the definitions of
app/assets/cas.js (RULES: names qr_… and qcalc_…) are taken; any other store in a request (:=, =>, =<, a function defined, purge, assume)
is refused before Giac works it out, and the name stays as it was. Until then a request to Giac could leave a value behind in its session
(RF-1: 3 => k, then k*t was 3 t); the page refuses such text since fix/giac-store-221, the engine now too.
  GS01 the rules of cas.js defined in one request, as the page sends them; qcalc_defint answers with them
  GS02 a store refused: k := 3, 3 => k, f(x) := x^2, purge(x), assume(x > 0), and one inside an expression (1 + (k := 3))
  GS03 nothing was kept: k, f(2) and x as they were
  GS04 the control: integrate(x^2, x), a list, an equation solved, as before
Usage: python3 -I tests/phase1/giac-store.py <giac-engine> [qemu]
"""
import json, os, re, subprocess, sys

eng = sys.argv[1]
cmd = ([sys.argv[2]] if len(sys.argv) > 2 else []) + [eng]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1]
rules = [json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body)]
p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
n = [0]
results = []


def ask(expr, c='eval'):
    n[0] += 1
    p.stdin.write(json.dumps({'id': n[0], 'cmd': c, 'expr': expr, 'timeout': 20000}) + '\n')
    p.stdin.flush()
    return json.loads(p.stdout.readline())


def check(case, ok, what, got):
    results.append({'case': case, 'ok': bool(ok)})
    print(('PASS ' if ok else 'FAIL ') + case + ' ' + what + ('' if ok else '  ← ' + str(got)[:400]))


p.stdin.write(json.dumps({'id': 0, 'cmd': 'init'}) + '\n'); p.stdin.flush(); p.stdout.readline()
r = ask(';'.join(rules))
d = ask('qcalc_defint(ln(1+x)/x, x, 0, 1)')
check('GS01', r.get('ok') and d.get('ok') and 'pi' in (d.get('result') or ''), 'the rules of cas.js defined in one request; qcalc_defint answers with them', [r, d])
stores = ['k := 3', '3 => k', 'f(x) := x^2', 'purge(x)', 'assume(x > 0)', '1 + (k := 3)']
got = [ask(s) for s in stores]
refused = lambda q: q.get('ok') is False and 'cannot define or save' in (q.get('error') or '')
check('GS02', all(refused(q) for q in got), 'a store refused: ' + ', '.join(stores), got)
k, f2, x = ask('k'), ask('f(2)'), ask('x')
check('GS03', k.get('result') == 'k' and f2.get('result') == 'f(2)' and x.get('result') == 'x', 'nothing was kept: k, f(2) and x as they were', [k, f2, x])
i, l, s = ask('integrate(x^2, x)'), ask('[1, 2, 3] * 2'), ask('solve(x^2 = 4, x)')
check('GS04', i.get('ok') and 'x^3' in (i.get('result') or '') and l.get('ok') and s.get('ok') and '2' in (s.get('result') or ''),
      'the control: integrate(x^2, x), a list, an equation solved', [i, l, s])
p.stdin.write(json.dumps({'id': 999, 'cmd': 'exit'}) + '\n'); p.stdin.flush()
bad = [x['case'] for x in results if not x['ok']]
print(json.dumps({'cases': len(results), 'failed': bad}))
sys.exit(1 if bad else 0)
