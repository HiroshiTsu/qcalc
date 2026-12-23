#!/usr/bin/env python3
"""(2.2.1, NG-203, NG-407 to NG-409) Complex answers in every form (3 + 4i, e^, cos + i sin, cis, ∠) and with every angle unit: what is written, the exact part and the one after ≈,
and the text for the next line (input), are read again with the same unit and compared with the value worked out here (Python's complex numbers). So is arg(), above −1/2 turn and not above 1/2. With degrees
e^(iπ/5) was written cos(π / 5) + i × sin(π / 5), and arg(e^(2i)) was 2.
  python3 tests/engine/complex-forms.py [engine] [--n 60] [--seed 1] [--list]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when all is right and every form and unit was compared.
"""
import cmath, json, math, os, random, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
args = sys.argv[1:]
opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--n', '--seed'))]
CMD = [free[0]] if free else [os.environ.get('QEMU', 'qemu-aarch64-static'), os.path.join(ROOT, 'app/jniLibs/arm64-v8a/libqalcengine.so')]
R = random.Random(opt('--seed', 1))
UNITS = {'deg': 180 / math.pi, 'rad': 1.0, 'gra': 200 / math.pi}
FORMS = ['rect', 'exp', 'polar', 'cis', 'angle']  # (angle: 5∠53.1°, by "to angle")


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


def made():
    """an expression and its value: the power of −1, the exact and the inexact ones, products, roots, quotients"""
    a, b, c, d = (R.choice([-1, 1]) * R.randint(1, 9) for _ in range(4))
    q = R.choice([3, 4, 5, 7, 8, 9, 12])
    p, k = R.choice([-1, 1]) * R.randint(1, q - 1), R.choice([0.3, 1, 2, 2.5, 3, 4, 7, 10, -1, -5])
    m, s = abs(a), R.choice([2, 3, 5])
    e = lambda t: cmath.exp(1j * t)
    return R.choice([
        ('e^(%d*i*pi/%d)' % (p, q), e(p * math.pi / q)), ('%d*e^(%d*i*pi/%d)' % (m, p, q), m * e(p * math.pi / q)), ('sqrt(%d)*e^(%d*i*pi/%d)' % (s, p, q), math.sqrt(s) * e(p * math.pi / q)),
        ('e^(%s*i)' % k, e(k)), ('%d*e^(%s*i)' % (m, k), m * e(k)), ('%d*e^(%s*i)' % (a, k), a * e(k)),
        ('%d+%d*i' % (a, b), a + b * 1j), ('%d*i' % b, b * 1j), ('%d/%d+%d*i/%d' % (a, s, b, q), a / s + b * 1j / q), ('sqrt(%d)+%d*i' % (s, b), math.sqrt(s) + b * 1j),
        ('(%d)^(1/%d)' % (-m, q), (-m + 0j) ** (1 / q)), ('(-1)^(%d/%d)' % (abs(p), q), e(abs(p) * math.pi / q)), ('(%d+%d*i)/(%d+%d*i)' % (a, b, c, d), (a + b * 1j) / (c + d * 1j)),
        ('(%d+%d*i)^3' % (a, b), (a + b * 1j) ** 3), ('sqrt(-%d)*(%d+i)' % (s, a), 1j * math.sqrt(s) * (a + 1j)), ('ln(-%d)' % m, math.log(m) + 1j * math.pi)])


def number(t):
    """a + bi as the engine writes it with approx: a complex number, or None"""
    t = str(t).split('≈')[-1].replace('−', '-').replace(' ', '')
    m = re.fullmatch(r'(?:([+-]?[\d.]+(?:E[+-]?\d+)?)(?=[+-]|$))?(?:([+-]?(?:[\d.]+(?:E[+-]?\d+)?)?)i)?', t)
    if not m or not t:
        return None
    im = m.group(2)
    return complex(float(m.group(1) or 0), 0 if im is None else float(im + '1' if im in ('', '+', '-') else im))


ex = dict(made() for _ in range(opt('--n', 60) * 2))
ex = [x for x in ex.items() if abs(x[1].imag) > 1e-9][:opt('--n', 60)]
base = {'precision': 15, 'base': 10, 'units': 'auto', 'fraction': 'decimal', 'structuring': 'simplify'}
first, at = [], {}
for e, v in ex:
    for u in UNITS:
        for f in FORMS:
            for ap in ('auto', 'exact', 'approx'):
                k = len(first) + 1
                at[k] = (e, v, u, f + ' ' + ap)
                first.append({'id': k, 'cmd': 'calc', 'expr': e + (' to angle' if f == 'angle' else ''), 'input': True, 'opts': {**base, 'angle': u, 'approx': ap, 'complex': 'rect' if f == 'angle' else f}})
        for x in ('arg(%s)' % e, 'abs(%s)' % e):
            k = len(first) + 1
            at[k] = (x, cmath.phase(v) * UNITS[u] if x[1] == 'r' else abs(v), u, 'value')
            first.append({'id': k, 'cmd': 'calc', 'expr': x, 'opts': {**base, 'angle': u, 'approx': 'auto'}})
got, second, of = ask(first), [], {}
bad = 0
for k, (e, v, u, f) in at.items():
    j = got.get(k) or {}
    texts = [t.strip() for t in str(j.get('result') or '').split('≈')] + ([str(j['input'])] if j.get('input') else [])
    if not j.get('ok') or not texts[0]:
        bad += 1
        print('NONE ', u, f, e, j.get('error', ''))
    for t in dict.fromkeys(texts):
        q = len(second) + 1
        of[q] = (e, v, u, f, t)
        second.append({'id': q, 'cmd': 'calc', 'expr': t, 'opts': {**base, 'angle': u, 'approx': 'approx', 'complex': 'rect'}})
again, done, read = ask(second), {}, 0
for q, (e, v, u, f, t) in of.items():
    n = number((again.get(q) or {}).get('result', ''))
    read += 1
    done[(u, f)] = done.get((u, f), 0) + 1
    right = n is not None and abs(n - v) <= 1e-9 * max(1, abs(v))
    if not right:
        bad += 1
        if bad <= 40:
            print('WRONG', u, f, e, '→', t, ' read again:', (again.get(q) or {}).get('result'), ' not', v)
    elif '--list' in args:
        print('     ', u, f, e, '→', t)
print(json.dumps({'expressions': len(ex), 'read_again': read, 'wrong': bad, 'forms_and_units': len(done)}))
sys.exit(1 if bad or len(done) != 48 else 0)
