#!/usr/bin/env python3
"""(2.2.1, K9 of handoff/plan/refactor-prevention-221.md, the owner's decision) The Giac engine keeps nothing but its rules: the definitions of
app/assets/cas.js (RULES: names qr_… and qcalc_…) are taken; any other store in a request (:=, =>, =<, a function defined, purge, assume)
is refused before Giac works it out, and the name stays as it was. Until then a request to Giac could leave a value behind in its session
(RF-1: 3 => k, then k*t was 3 t); the page refuses such text since fix/giac-store-221, the engine now too.
  GS01 the rules of cas.js defined in one request, as the page sends them; qcalc_defint answers with them
  GS02 a store refused: k := 3, 3 => k, f(x) := x^2, purge(x), assume(x > 0), and one inside an expression (1 + (k := 3))
  GS03 nothing was kept: k, f(2) and x as they were
  GS04 the control: integrate(x^2, x), a list, an equation solved, as before
((2.2.1, R1 of handoff/reviews/qcalc-impl2-221.md and T1 of refactor-prevention-221 appendix C, the owner's decisions) nor a setting nor a
variable: the engine keeps the settings and the variables before each request and puts them back after it (the rules excepted). A function
of Giac's settings inside a request (DIGITS, Digits:=, angle_radian, complex_mode, approx_mode, cas_setup, maple_mode, python_compat, …)
works in that request only. Until then evalf(pi) after laplace(t,t,s)+DIGITS(25)*0 had 25 digits, sin(90) after angle_radian(0) was 1.
A new random seed (srand, randseed, RandSeed) is refused as a store: the generator itself is not put back (each request would then draw
the same numbers).
  GS05 DIGITS: DIGITS(25) holds in its request (evalf(pi) there has 25 digits); after it, and after Digits:=40, evalf(pi) as before
  GS06 angle_radian and complex_mode: sin(90) and solve(x^2+4=0, x) as before after angle_radian(0) and complex_mode(1)
  GS07 every function: each name of the engine's list of Giac's built-in functions ("functions", with their other names) asked as
       name(0), name(1) and name(x); the engine's "state" (its settings, the variables with their values, the functions the lexer
       knows, the mark of what the whole process keeps) after each is the state just before it. A request after which the engine ended (it
       changed what the process keeps and said "restart", it did not stop, or it ended): a new engine with the rules, counted
  GS08 the others: approx_mode(1), cas_setup(…) (also the threads and recursion of the process), epsilon, with_sqrt, maple_mode(1),
       python_compat(2): cas_setup(), maple_mode(), python_compat() and integrate(x^2, x, 0, 1) as before; srand(5), randseed(5),
       RandSeed(5) refused
  GS09 also after an error (DIGITS(30)*0 + error("…")) and after a stop (angle_radian(0)*0 + size(seq(k, k, 1, 10^8)), 300 ms):
       evalf(pi) and sin(90) as before
  GS10 a rule defined in a request stays, with a setting function in the same request (qr_gs10(x) := x + 1; DIGITS(30)): the state
       after it differs from the state before by the rule only
Usage: python3 -I tests/phase1/giac-store.py <giac-engine> [qemu] [--quick]
  (the engine runs in a new empty folder: a built-in function that writes a file writes it there. --quick: GS07 with name(x) only)
"""
import json, os, re, subprocess, sys, tempfile

args = [a for a in sys.argv[1:] if a != '--quick']
quick = '--quick' in sys.argv
eng = os.path.abspath(args[0])
cmd = ([args[1]] if len(args) > 1 else []) + [eng]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1]
rules = [json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body)]
folder = tempfile.mkdtemp(prefix='giac-store-')
n = [0]
results = []
E = {}


def limit():  # (on a PC: at most 3 GB of memory, so that a built-in function that takes all it can does not stop the other programs)
    import resource
    resource.setrlimit(resource.RLIMIT_AS, (3 << 30, 3 << 30))


def start():
    E['p'] = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, cwd=folder,
                              preexec_fn=None if len(args) > 1 else limit)
    send({'cmd': 'init'})


def send(req):
    n[0] += 1
    req = dict(req, id=n[0])
    try:
        E['p'].stdin.write(json.dumps(req) + '\n')
        E['p'].stdin.flush()
        line = E['p'].stdout.readline()
    except (BrokenPipeError, OSError):
        line = ''
    if not line:
        return {'ok': False, 'ended': True}
    return json.loads(line)


def ask(expr, timeout=20000):
    return send({'cmd': 'eval', 'expr': expr, 'timeout': timeout})


def check(case, ok, what, got):
    results.append({'case': case, 'ok': bool(ok)})
    print(('PASS ' if ok else 'FAIL ') + case + ' ' + what + ('' if ok else '  ← ' + str(got)[:600]))


def state():
    s = send({'cmd': 'state'})
    return {k: s.get(k) for k in ('ok', 'settings', 'variables', 'process')}


def differences(a, b):
    out = []
    for k in ('settings', 'variables'):
        x, y = a.get(k) or {}, b.get(k) or {}
        out += [k + '.' + name for name in sorted(set(x) | set(y)) if x.get(name) != y.get(name)]
    out += [k for k in ('ok', 'process') if a.get(k) != b.get(k)]
    return out


start()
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

pi12 = ask('evalf(pi)').get('result')
in_req = ask('DIGITS(25)*0 + evalf(pi)').get('result') or ''
after = [ask('laplace(t, t, s) + DIGITS(25)*0'), ask('evalf(pi)'), ask('Digits := 40'), ask('evalf(pi)')]
check('GS05', pi12 == '3.14159265359' and in_req.startswith('3.141592653589793238462643') and after[0].get('result') == '1/s^2'
      and after[1].get('result') == pi12 and after[3].get('result') == pi12,
      'DIGITS(25) holds in its request only; evalf(pi) after it and after Digits := 40 as before (' + str(pi12) + ')', [pi12, in_req, after])
sin0, sol0 = ask('sin(90)').get('result'), ask('solve(x^2 + 4 = 0, x)').get('result')
a = ask('laplace(t, t, s) + angle_radian(0)*0')
sin1 = ask('sin(90)').get('result')
c = ask('laplace(t, t, s) + complex_mode(1)*0')
sol1 = ask('solve(x^2 + 4 = 0, x)').get('result')
check('GS06', sin0 == 'sin(90)' and sol0 == '[]' and a.get('ok') and c.get('ok') and sin1 == sin0 and sol1 == sol0,
      'sin(90) and solve(x^2+4=0, x) as before after angle_radian(0) and complex_mode(1)', [sin0, sol0, a, sin1, c, sol1])

# GS07: every built-in function, and the state before and after it
names = send({'cmd': 'functions'}).get('functions') or []
forms = ['({})'.format(v) for v in (['x'] if quick else ['0', '1', 'x'])]
base = state()
asked, changed, ended, renewed, unstopped, stopped, refusals = 0, [], [], [], [], 0, 0
for name in names:
    for f in forms:
        q = ask(name + f, 2000)
        asked += 1
        if q.get('ended') or q.get('restart'):
            (renewed if q.get('restart') and not q.get('timeout') else unstopped if q.get('restart') else ended).append(name + f)
            if E['p'].poll() is None:
                E['p'].kill()
            E['p'].wait()
            start()
            ask(';'.join(rules))
            base = state()  # (the state of the new engine: the next request is compared with it)
            continue
        stopped += 1 if q.get('timeout') else 0
        refusals += 1 if refused(q) else 0
        now = state()
        diff = differences(base, now)
        if diff:
            changed.append([name + f, diff[:8]])
        base = now  # (each request against the state just before it)
print('GS07: %d names, %d requests; %d refused as a store, %d stopped; a new engine after %d (what the process keeps changed: %s), '
      'after %d that did not stop (%s) and %d after which the engine ended (%s)' % (len(names), asked, refusals, stopped, len(renewed),
      renewed[:12], len(unstopped), unstopped[:40], len(ended), ended[:40]))
if os.environ.get('GIAC_STORE_OUT'):  # (the whole lists, for the record)
    json.dump({'names': len(names), 'asked': asked, 'renewed': renewed, 'unstopped': unstopped, 'ended': ended, 'changed': changed}, open(os.environ['GIAC_STORE_OUT'], 'w'), indent=1)
check('GS07', len(names) > 1000 and base.get('ok') and base.get('settings') and not changed,
      'every built-in function (%d names, %d requests): the state after each is the state before' % (len(names), asked), changed[:40])

look = lambda: [ask(e).get('result') for e in ('cas_setup()', 'maple_mode()', 'python_compat()', 'integrate(x^2, x, 0, 1)')]
before = look()
sets = ['approx_mode(1)*0', 'cas_setup(1, 1, 1, 0, 0, [1e-3, 1e-9], 30, [1, 50, 0, 5], 1, 0, 1, 0)*0', 'epsilon(1e-3)*0', 'with_sqrt(0)*0',
        'maple_mode(1)*0', 'python_compat(2)*0']
done = [ask(s) for s in sets]
later = look()
seeds = [ask(s) for s in ('srand(5)', 'randseed(5)', 'RandSeed(5)', '1 + srand(5)*0')]
check('GS08', before[3] == '1/3' and all(q.get('ok') for q in done) and later == before and all(refused(q) for q in seeds),
      'approx_mode, cas_setup, epsilon, with_sqrt, maple_mode, python_compat do not stay; srand, randseed, RandSeed refused',
      [before, done, later, seeds])
e = ask('DIGITS(30)*0 + error("stop here")')
pi_e = ask('evalf(pi)').get('result')
s = ask('angle_radian(0)*0 + size(seq(k, k, 1, 10^8))', 300)
sin_s = ask('sin(90)').get('result')
check('GS09', e.get('ok') is False and pi_e == pi12 and s.get('timeout') is True and not s.get('restart') and sin_s == 'sin(90)',
      'after an error and after a stop: evalf(pi) and sin(90) as before', [e, pi_e, s, sin_s])
if E['p'].poll() is not None:  # (GS09 ended the engine)
    start()
    ask(';'.join(rules))
base = state()
rule = ask('qr_gs10(x) := x + 1; DIGITS(30)')
mid = state()
used = ask('qr_gs10(2)')
check('GS10', rule.get('ok') and used.get('result') == '3' and differences(base, mid) == ['variables.qr_gs10'],
      'a rule defined in a request (with DIGITS(30)) stays; nothing else of the request does', [rule, differences(base, mid), used])
send({'cmd': 'exit'})
bad = [x['case'] for x in results if not x['ok']]
print(json.dumps({'cases': len(results), 'failed': bad}))
sys.exit(1 if bad else 0)
