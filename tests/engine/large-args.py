#!/usr/bin/env python3
"""(2.2.1, NG-429) igamma(), gammainc(), betainc() and what is made of them, of large values and of pi, e and roots: by the engine alone, against mpmath, with 15, 100, 300 and 1 000 digits. Until then
gammainc(7, e^12) never ended (a value such as e^12 is an interval, and MPFR was asked), and betainc(0.3, 1000, 2000) with 1 000 digits took seconds.
  python3 tests/engine/large-args.py [engine] [--n 60] [--seed 1] [--slow 1500]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). --slow: the ms that one may take. The exit code is 0 only when every value is right to its last digits, none is
late, and every kind was compared.
"""
import json, os, random, subprocess, sys, tempfile, time
import mpmath as mp

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))) # (python3 -I leaves it out)
from app_engine import command
args = sys.argv[1:]
opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--n', '--seed', '--slow'))]
CMD = command(free[0] if free else None)
R, N, SLOW = random.Random(opt('--seed', 1)), opt('--n', 60), opt('--slow', 1500)
OPTS = {'precision': 15, 'base': 10, 'angle': 'rad', 'units': 'auto', 'fraction': 'decimal', 'structuring': 'simplify', 'approx': 'approx', 'complex': 'rect', 'grouping': False}


def number(lo, hi):
    """a value between lo and hi, evenly in its size: as it is typed, and by mpmath (called again with more digits)"""
    x = float(mp.exp(R.uniform(float(mp.log(lo)), float(mp.log(hi)))))
    k = R.randrange(5)
    if k == 0:
        n = max(1, round(x))
        return str(n), lambda: mp.mpf(n)
    if k == 1:
        t = '%d.5' % x if x > 20 else '%.3f' % max(x, 0.001)
        return t, lambda: mp.mpf(t)
    t, c = [('pi', lambda: +mp.pi), ('e', lambda: +mp.e), ('sqrt(2)', lambda: mp.sqrt(2))][k - 2]
    m = max(1, round(x / float(c()) * 100))
    return '(%d*%s/100)' % (m, t), lambda: m * c() / 100


def betainc(x, p, q):
    """the regularized one: its series with terms of one sign, from the end that is below the mean"""
    if x * (p + q) > p:
        return 1 - betainc(1 - x, q, p)
    t = s = mp.mpf(1)
    n, end = 0, mp.mpf(10) ** (-mp.mp.dps - 3)
    while t > s * end:
        t *= (p + q + n) / (p + 1 + n) * x
        s += t
        n += 1
    return mp.exp(p * mp.log(x) + q * mp.log(1 - x) + mp.loggamma(p + q) - mp.loggamma(p + 1) - mp.loggamma(q)) * s


want = [] # (kind, expression, its value, the digits asked)
def add(kind, e, f, digits):
    mp.mp.dps = digits + 100 # (its own gammainc below 0 loses some)
    want.append((kind, e, f(), digits))
DIGITS = [15, 15, 100, 300]
for i in range(N):
    d = DIGITS[i % 4] if i % 12 else 1000
    (a, A), (x, X) = number(0.05, 2000), number(1000, 5e7)
    add('igamma, large x', 'igamma(%s, %s)' % (a, x), lambda: mp.gammainc(A(), X()), d)
    (b, B), (y, Y) = number(0.05, 1500), number(0.01, 1500)
    add('igamma', 'igamma(%s, %s)' % (b, y), lambda: mp.gammainc(B(), Y()), d)
    (c, C), (z, Z) = number(0.05, 300), number(2, 3000)
    if '.' in c or 'sqrt' in c or 'pi' in c or 'e' in c:
        add('igamma, a below 0', 'igamma(-%s, %s)' % (c, z), lambda: mp.gammainc(-C(), Z()), d)
    (p, P), (q, Q), (u, U) = number(0.1, 5000), number(0.1, 5000), R.choice([('0.3', lambda: mp.mpf('0.3')), ('0.5', lambda: mp.mpf('0.5')), ('0.71', lambda: mp.mpf('0.71')), ('0.02', lambda: mp.mpf('0.02')), ('(pi/4)', lambda: mp.pi / 4), ('(1/e)', lambda: 1 / mp.e)])
    add('betainc', 'betainc(%s, %s, %s)' % (u, p, q), lambda: betainc(U(), P(), Q()), min(d, 300) if i % 24 else d)
for e, f in [('igamma(7, e^12)', lambda: mp.gammainc(7, mp.exp(12))), ('igamma(pi, 262144)', lambda: mp.gammainc(mp.pi, 262144)), ('igamma(27, 27^pi)', lambda: mp.gammainc(27, mp.mpf(27) ** mp.pi)), ('igamma(1/3, e^17)', lambda: mp.gammainc(mp.mpf(1) / 3, mp.exp(17)))]:
    for d in (15, 100, 1000):
        add('igamma, large x', e, f, d)
for e, f in [('gammainc(7, e^12)', lambda: 720 - mp.gammainc(7, mp.exp(12))), ('gammainc(pi, 262144)', lambda: mp.gamma(mp.pi) - mp.gammainc(mp.pi, 262144)), ('gammainc(27, 27^pi)', lambda: mp.factorial(26)), ('chisqdist(e^7, 1000, 1)', lambda: 1 - mp.gammainc(500, mp.exp(7) / 2, regularized=True))]:
    for d in (15, 100):
        add('made of them', e, f, d)
for n, k, p in [(3000, 1000, '0.3'), (3000, 850, '0.3'), (20000, 10100, '0.5')]:
    for d in (15, 1000):
        add('made of them', 'binomdist(%d, %d, %s, 1)' % (k, n, p), lambda: betainc(1 - mp.mpf(p), mp.mpf(n - k), mp.mpf(k + 1)), d)


def ask(reqs):
    """each by itself in one engine, with the time it took; an engine that ended (a calculation that did not stop) is started again"""
    p, out = None, []
    for r in reqs:
        if p is None or p.poll() is not None:
            p = subprocess.Popen(CMD, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, env={**os.environ, 'HOME': tempfile.mkdtemp()})
            p.stdin.write('{"id": 0, "cmd": "calc", "expr": "gamma(1.5)"}\n'); p.stdin.flush()
        t = time.time()
        p.stdin.write(json.dumps(r) + '\n'); p.stdin.flush()
        j = {}
        while True:
            line = p.stdout.readline()
            if not line:
                j = {}; p.wait(); break
            j = json.loads(line) if line[0] == '{' else {}
            if j.get('id') == 0: t = time.time()
            if j.get('id') == r['id'] and 'event' not in j: break
        if j.get('restart'): p.kill(); p.wait()
        out.append((j, (time.time() - t) * 1000))
    return out


bad = late = few = 0
kinds, slowest = {}, (0, '')
for (k, e, v, d), (r, ms) in zip(want, ask([{'id': i + 1, 'cmd': 'calc', 'expr': w[1], 'opts': {**OPTS, 'precision': w[3]}, 'timeout': 20000, 'max_chars': 5000} for i, w in enumerate(want)])):
    mp.mp.dps = d + 25
    kinds[k] = kinds.get(k, 0) + 1
    t = str(r.get('result') or '').split('≈')[-1].replace('−', '-').replace(' ', '')
    try:
        got = mp.mpf(t)
    except ValueError:
        got = None
    if ms > SLOW:
        late += 1; print('LATE', round(ms), 'ms', e, d, 'digits')
    slowest = max(slowest, (round(ms), '%s, %d digits' % (e, d)))
    # (its last digit rounded; what the engine is not sure of is not shown: no fewer than all but 6. A decimal such as 0.000…: as many places as there are)
    shown = len(t.split('E')[0].replace('-', '').replace('.', '').lstrip('0'))
    if got is None or not abs(got - v) <= mp.mpf(10) ** (1 - min(d, max(shown, 1))) * abs(v):
        bad += 1; print('WRONG', k, e, d, 'digits →', t[:60] or r.get('error') or ('TIME' if r.get('timeout') else 'no answer'), ' not', mp.nstr(v, 20))
    elif shown < d - 6 and abs(got - v) > mp.mpf(10) ** (6 - d) * abs(v):
        few += 1; print('FEW DIGITS', shown, 'of', d, e)
print(json.dumps({'compared': len(want), 'wrong': bad, 'late': late, 'few': few, 'slowest': slowest, 'kinds': kinds}))
sys.exit(1 if bad or late or few or len(kinds) != 5 else 0)
