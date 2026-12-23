#!/usr/bin/env python3
"""(2.2.2, R16, NG-410, NG-411) x! of any real number is gamma(x + 1), gcd and lcm take a 0, and x! grows as gamma does in a limit, ln(2^x + 3^x) as x: by the engine alone, with nothing written in
another way for it (until then core/src/write.ts wrote gamma(x + 1) for some x! and worked out gcd(0, n) itself). Compared with mpmath (40 digits) and Python's fractions.
  python3 tests/engine/factorial-gcd.py [engine] [--n 60] [--seed 1] [--list]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when all is right and every kind was compared.
"""
import json, math, os, random, subprocess, sys, tempfile
from fractions import Fraction as F
from functools import reduce
import mpmath as mp

mp.mp.dps = 40
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))) # (python3 -I leaves it out)
from app_engine import command
args = sys.argv[1:]
opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--n', '--seed'))]
CMD = command(free[0] if free else None)
R, N = random.Random(opt('--seed', 1)), opt('--n', 60)
OPTS = {'precision': 30, 'base': 10, 'angle': 'rad', 'units': 'auto', 'fraction': 'decimal', 'structuring': 'simplify', 'approx': 'approx', 'complex': 'rect'}


def ask(reqs):
    p = subprocess.run(CMD, input=''.join(json.dumps(r) + '\n' for r in reqs), capture_output=True, text=True, env={**os.environ, 'HOME': tempfile.mkdtemp()})
    out = {}
    for line in p.stdout.splitlines():
        try:
            j = json.loads(line)
        except ValueError:
            continue
        if 'ok' in j and 'event' not in j:
            out[j['id']] = j
    return out


def number(t):
    t = str(t).split('≈')[-1].replace('−', '-').replace(' ', '')
    try:
        return mp.inf if t == '+∞' else -mp.inf if t == '-∞' else mp.mpf(t)
    except ValueError:
        return None


def real():
    """a number not whole, as it is typed, and its value: a decimal, a fraction, below −1 too"""
    k = R.randrange(4)
    if k == 0:
        t = '%d.%d' % (R.randint(0, 40), R.choice([1, 2, 25, 5, 75, 9]))
        return t, mp.mpf(t)
    if k == 1:
        p, q = R.randint(1, 30), R.choice([2, 3, 4, 7])
        p += p % q == 0
        return '(%d/%d)' % (p, q), mp.mpf(p) / q
    if k == 2:
        t = '-%d.%d' % (R.randint(0, 6), R.choice([1, 25, 5, 75]))
        return '(%s)' % t, mp.mpf(t)
    n = R.choice([2, 3, 5, 7])
    return 'sqrt(%d)' % n, mp.sqrt(n)


def rational():
    return R.choice([F(0), F(0), F(R.randint(-60, 60)), F(R.randint(1, 60)), F(R.randint(1, 30), R.choice([2, 3, 4, 6]))])


gcd2 = lambda a, b: F(math.gcd(a.numerator * b.denominator, b.numerator * a.denominator), a.denominator * b.denominator)
lcm2 = lambda a, b: F(0) if not a or not b else abs(a * b) / gcd2(a, b)
want = []  # (kind, expression, value)
for _ in range(N):
    t, x = real()
    want.append(('value', t + '!', mp.gamma(x + 1)))
    want.append(('value', 'factorial(%s)' % t, mp.gamma(x + 1)))
    want.append(('where', '2*x!-1 where x = ' + t, 2 * mp.gamma(x + 1) - 1))
    want.append(('derivative', 'diff(x!, x, 1, %s)' % t, mp.gamma(x + 1) * mp.digamma(x + 1)))
    n = R.randint(0, 30)
    want.append(('whole', '%d!' % n, mp.mpf(math.factorial(n))))
    want.append(('whole', 'x! where x = %d' % n, mp.mpf(math.factorial(n))))
    v = [rational() for _ in range(R.choice([2, 2, 3, 4]))]
    s = ', '.join(str(a) for a in v)
    want.append(('gcd', 'gcd(%s)' % s, mp.mpf(abs(reduce(gcd2, v)).numerator) / reduce(gcd2, v).denominator))
    l = reduce(lcm2, v)
    want.append(('lcm', 'lcm(%s)' % s, mp.mpf(l.numerator) / l.denominator))
for a, b in [(0, 1), (0, 2), (mp.mpf(1) / 2, 3)]:
    want.append(('integral', 'integrate(x!, %s, %s)' % (mp.nstr(a, 5), b), mp.quad(lambda x: mp.gamma(x + 1), [a, b])))
inf = mp.inf
want += [('limit', 'limit(%s, infinity)' % e, mp.mpf(v)) for e, v in [('x!', inf), ('1/x!', 0), ('x!/x', inf), ('x^3/x!', 0), ('x!/3^x', inf), ('e^x/x!', 0), ('x!/x^x', 0), ('x^x/x!', inf),
         ('x!-x^x', -inf), ('gamma(x)/x^x', 0), ('x^x/gamma(x)', inf), ('gamma(x)/2^x', inf), ('x!/gamma(x)', inf), ('(x+1)!/x!', inf), ('ln(x!)', inf), ('ln(x!)/x^2', 0), ('ln(x^2+x)/x', 0), ('ln(x)^2/x', 0),
         ('ln(2^x+3^x)/x', mp.log(3)), ('(2^x+3^x)^(1/x)', 3), ('ln(e^x+x)/x', 1), ('(x^x+1)^(1/x)', inf), ('x^(1/x)', 1)]]
want += [('limit', 'limit(%s, x, %d)' % (e, d), mp.mpf(v)) for e, d, v in [('x!, -1', 1, inf), ('x!, -1', -1, -inf), ('x!, -2', 1, -inf), ('gamma(x), 0', 1, inf)]]
# (text: what has no value stays as it is; and forms with letters)
TEXT = [('(-1)!', 'factorial(−1)'), ('(-3)!', 'factorial(−3)'), ('x!', 'factorial(x)'), ('gcd(0, x)', 'x'), ('gcd(x^2-1, x-1, 0)', 'x − 1'), ('lcm(x, 0)', '0'), ('gcd([0 4], 6)', '[6  2]'),
        ('[0.5 3]! - [0.5! 0]', '[0  6]'), ('gcd(4)', None), ('gcd(sqrt(2), 2)', None), ('limit(x!^(1/x), infinity)', None)] # (∞: not found, and not 1)

got = ask([{'id': i + 1, 'cmd': 'calc', 'expr': w[1], 'opts': OPTS, 'timeout': 60000} for i, w in enumerate(want)] + [{'id': 100000 + i, 'cmd': 'calc', 'expr': e, 'opts': OPTS, 'timeout': 60000} for i, (e, _) in enumerate(TEXT)])
bad, kinds = 0, {}
for i, (k, e, v) in enumerate(want):
    r = got.get(i + 1) or {}
    n = number(r.get('result', ''))
    kinds[k] = kinds.get(k, 0) + 1
    tol = mp.mpf('1e-9') if k == 'integral' else mp.mpf('1e-26')
    if n is None or not (n == v or (mp.isfinite(v) and abs(n - v) <= tol * max(1, abs(v)))):
        bad += 1
        print('WRONG', k, e, '→', r.get('result', r.get('error')), ' not', mp.nstr(v, 30))
    elif '--list' in args:
        print('     ', k, e, '→', r['result'])
for i, (e, t) in enumerate(TEXT):
    r = got.get(100000 + i) or {}
    if t is not None and r.get('result') != t:
        bad += 1
        print('WRONG text', e, '→', r.get('result', r.get('error')), ' not', t)
    if t is None and number(r.get('result', '')) is not None:
        bad += 1
        print('WRONG a value of', e, '→', r.get('result'))
print(json.dumps({'compared': len(want) + len(TEXT), 'wrong': bad, 'kinds': kinds}))
sys.exit(1 if bad or len(kinds) != 8 else 0)
