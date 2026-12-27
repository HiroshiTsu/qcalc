#!/usr/bin/env python3
"""(2.3.1, LM-1) limit() of the engine. It found limits by rules for what grows faster, and some of the rules were wrong: limit(ln(x^2 + 1)/ln(x^3 + 1), ∞) was 0 (2/3),
limit((x + 1)!/(x! x), ∞) was +∞ (1), limit(x gamma(x), 0) was 0 (1), with nothing said.
  known   limits with their value written here: each has to be found, and right
  random  expressions put together from what grows (x!, x^x, a^x, x^n, ln, ln ln, li, Ei, digamma, W …) and from what is small at 0; an answer is compared with the values far
          out (10^3 … 10^30) or near 0, by mpmath. One that is not found is counted, and is no fault
  python3 tests/engine/limits.py [engine] [--n 300] [--seed 1] [--list]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when all is right.
"""
import json, os, random, re, signal, subprocess, sys, tempfile
import mpmath as mp

mp.mp.dps = 100
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))) # (python3 -I leaves it out)
from app_engine import command
args = sys.argv[1:]
opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--n', '--seed'))]
CMD = command(free[0] if free else None)
R = random.Random(opt('--seed', 1))
inf, e, pi, g = mp.inf, mp.e, mp.pi, mp.euler
KNOWN = [
    # logarithms: ln(x^3) is 3/2 of ln(x^2), however much more x^3 is
    ('ln(x^2+1)/ln(x^3+1)', '∞', mp.mpf(2) / 3), ('ln(2x+1)/ln(x)', '∞', 1), ('(ln(x)+1)/ln(x^3+x)', '∞', mp.mpf(1) / 3), ('(x^2+1)^(1/ln(x))', '∞', e ** 2), ('ln(x)^2/ln(x^2)', '∞', inf),
    ('ln(ln(x))/ln(x)', '∞', 0), ('ln(x)/x', '∞', 0), ('ln(x)^2/sqrt(x)', '∞', 0), ('ln(e^x+x)/x', '∞', 1), ('asinh(x)-ln(x)', '∞', mp.log(2)), ('ln(x+1)-ln(x)', '∞', 0), ('x*ln(1+1/x)', '∞', 1), ('log(x,2)/ln(x)', '∞', 1 / mp.log(2)),
    # x! and gamma(x), at infinity and at their poles
    ('(x+1)!/(x!*x)', '∞', 1), ('gamma(x+1)/gamma(x)/x', '∞', 1), ('x!/gamma(x+1)', '∞', 1), ('x!/(x+2)!*x^2', '∞', 1), ('gamma(x+1/2)/gamma(x)/sqrt(x)', '∞', 1), ('x!^(1/x)/x', '∞', 1 / e), ('(2x)!^(1/x)/x^2', '∞', 4 / e ** 2),
    ('x!/(sqrt(x)*(x/e)^x)', '∞', mp.sqrt(2 * pi)), ('ln(x!)/(x*ln(x))', '∞', 1), ('ln(x!)/x^2', '∞', 0), ('(2x)!/(x!)^2/4^x', '∞', 0), ('x!/x^x', '∞', 0), ('2^x/x!', '∞', 0), ('x^100/x!', '∞', 0), ('(x+1)!/ln(x)^2', '∞', inf),
    ('gamma(x)*x', '0', 1), ('gamma(x)/gamma(2x)', '0', 2), ('(x!-1)/x', '0', -g), ('(gamma(1+x)-1)/x', '0', -g), ('gamma(x)*sin(x)', '0', 1), ('(x+1)*gamma(x)', '-1', -1), ('x*digamma(x)', '0', -1), ('(x!-6)/(x-3)', '3', 6 * mp.digamma(4)),
    # other functions left as they are at infinity, or at a pole
    ('li(x)*ln(x)/x', '∞', 1), ('Ei(x)*x/e^x', '∞', 1), ('lambertw(x)/ln(x)', '∞', 1), ('digamma(x)-ln(x)', '∞', 0), ('digamma(x)/ln(x)', '∞', 1), ('zeta(1+x)*x', '0', 1), ('(x-1)*zeta(x)', '1', 1), ('zeta(x)-1/(x-1)', '1', g),
    # what the values up to 10^16 say another thing of: they are looked at far out too (RV-2)
    ('ln(x)-50', '∞', inf), ('50-ln(x)', '∞', -inf), ('ln(x)/x^0.01', '∞', 0), ('x/(x+6.02E23)', '∞', 1), ('ln(ln(x))-5', '∞', inf), ('x^0.001/ln(x)', '∞', inf), ('sqrt(ln(x))*ln(ln(x))/ln(x^3+x)', '∞', 0),
    # as before
    ('(1+1/x)^x', '∞', e), ('((x+1)/(x-1))^x', '∞', e ** 2), ('x^(1/x)', '∞', 1), ('(2^x+3^x)^(1/x)', '∞', 3), ('e^x/x^10', '∞', inf), ('x^10/e^x', '∞', 0), ('sqrt(x^2+x)-x', '∞', mp.mpf(1) / 2), ('(3x^2+2)/(5x^2-x)', '∞', mp.mpf(3) / 5),
    ('sin(x)/x', '∞', 0), ('(x+sin(x))/x', '∞', 1), ('besselj(0,x)', '∞', 0), ('atan(x)', '∞', pi / 2), ('e^(x^2)*erfc(x)*x', '∞', 1 / mp.sqrt(pi)), ('x^2-x^3', '∞', -inf), ('5^x/(5^x+x^5)', '∞', 1), ('sin(x)/x', '0', 1),
    ('(x-sin(x))/x^3', '0', mp.mpf(1) / 6), ('(cos(x))^(1/x^2)', '0', 1 / mp.sqrt(e)), ('(1+x)^(1/x)', '0', e), ('1/x^2', '0', inf), ('x*sin(1/x)', '0', 0), ('((2^x+3^x)/2)^(1/x)', '0', mp.sqrt(6)), ('(x^x-1)/(x-1)', '1', 1), ('(2^x-8)/(x-3)', '3', 8 * mp.log(2)),
]
GREAT = ['x', 'x^2', 'sqrt(x)', 'x^3', 'ln(x)', 'ln(x)', 'ln(x^2+1)', 'ln(2x+3)', 'ln(x^3+x)', 'ln(ln(x))', 'e^x', '2^x', '3^x', 'e^(2x)', 'e^(-x)', 'x!', '(x+1)!', '(x+2)!', 'gamma(x)', 'gamma(x+1/2)', 'x^x', '(x+1)^x', '(x^2+x+1)', '(2x+1)', '(3x^2-x)',
         'sqrt(x^2+1)', 'sqrt(x^2+x)', '(e^x+x)', '(2^x+3^x)', 'atan(x)', 'tanh(x)', 'sinh(x)', 'cosh(x)', 'asinh(x)', 'erf(x)', 'digamma(x)', '(1+1/x)', 'x^(1/x)', 'sin(1/x)', '(e^(1/x)-1)', 'cos(1/x)', 'ln(1+1/x)', 'ln(x!)', 'li(x)', 'Ei(x)', 'lambertw(x)',
         '(x+sin(x))', '(ln(x)+1)', '(x-ln(x))', 'ln(e^x+1)', 'sqrt(ln(x))', 'cbrt(x)', 'ln(x)^2']
SMALL = ['x', 'x^2', 'sin(x)', 'tan(x)', '(1-cos(x))', '(e^x-1)', 'ln(1+x)', '(sqrt(1+x)-1)', 'asin(x)', 'atan(x)', 'sinh(x)', '(2^x-1)', '(x-sin(x))', '(tan(x)-x)', '(e^x-1-x)', 'gamma(x)', 'gamma(2x)', '(x!-1)', 'erf(x)', 'zeta(1+x)', 'digamma(x)', 'cot(x)',
         'ln(cos(x))', '(cosh(x)-1)', 'sin(3x)', 'tan(2x)', '(1/x)', '(1+x)', 'cos(x)', 'e^x', 'x!', '(x^2+x)', 'sin(x)^2', 'sin(x^2)', '(cbrt(1+x)-1)', '(3^x-2^x)', '(gamma(1+x)-1)', '(1/sin(x)-1/x)', 'besselj(0,x)', 'li(1+x)']


def made(far):
    a, b, c, d = [R.choice(GREAT if far else SMALL) for _ in range(4)]
    k = R.random()
    if k < .3: return f'{a}/{b}'
    if k < .45: return f'{a}*{b}/{c}'
    if k < .57: return f'{a}/({b}*{c})'
    if k < .65: return f'({a}-{b})/{c}'
    if k < .71: return f'({a}+{b})/({c}+{d})'
    if k < .77: return f'{a}-{b}'
    if k < .84: return f'({a})^(1/{b})' if far else f'(1+{a})^(1/{b})'
    if k < .9: return f'({a})^({b}/{c})' if far else f'({a}+1)^({b}/{c})'
    if k < .95: return f'({a}/{b})^(1/{c})' if far else f'({a}/{b})^{c}'
    return f'{a}*({b}/{c}-1)'


NAMES = {k: getattr(mp, k) for k in ['sin', 'cos', 'tan', 'cot', 'sinh', 'cosh', 'tanh', 'asin', 'atan', 'asinh', 'erf', 'erfc', 'gamma', 'digamma', 'zeta', 'sqrt', 'cbrt', 'lambertw', 'besselj', 'ei', 'li']}
NAMES.update(e=mp.e, pi=mp.pi, ln=mp.log, Ei=mp.ei, mpf=mp.mpf, F=lambda z: mp.gamma(z + 1))


def python(f):
    f = re.sub(r'\(([^()]*)\)!', r'F(\1)', f)
    f = re.sub(r'\bx!', 'F(x)', f)
    f = re.sub(r'(\d)(?=x|ln)', r'\1*', f)
    f = re.sub(r'(?<![\w.])(\d+)(?![\w.])', r'mpf(\1)', f)
    return f.replace('^', '**')


class Late(Exception):
    pass


def late(*_):
    raise Late()


signal.signal(signal.SIGALRM, late)


def at(code, x):
    """the value at x; None where it has none, takes too long, or is what is left of a sum that cancels (e^x - (e^x + x))"""
    v = []
    signal.setitimer(signal.ITIMER_REAL, 1)
    try:
        for digits in (100, 140):
            with mp.workdps(digits):
                z = mp.mpmathify(eval(code, dict(NAMES, x=x, e=+mp.e, pi=+mp.pi)))
                v.append(z.real if isinstance(z, mp.mpc) and abs(z.imag) <= abs(z.real) * mp.mpf('1e-30') else z)
        return v[1] if v[0] != 0 and abs(v[1] - v[0]) <= abs(v[0]) * mp.mpf('1e-10') else None
    except (Late, ZeroDivisionError, ValueError, OverflowError, MemoryError, mp.libmp.NoConvergence):
        return None
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)


def agrees(f, far, answer):
    """do the values come to the answer? None: too few of them"""
    code = compile(python(f), f, 'eval')
    some = False
    for side in (1,) if far else (1, -1):
        v = [at(code, x) for x in ([mp.mpf(10) ** k for k in (3, 6, 12, 20, 30)] if far else [side * mp.mpf(10) ** -k for k in (3, 5, 8, 12, 18)])]
        v = [z for z in v if z is not None and mp.isfinite(z)]
        if len(v) < 3 or any(isinstance(z, mp.mpc) for z in v):
            continue
        some, first, before, last = True, v[0], v[-2], v[-1]
        if mp.isinf(answer):
            if not (last * mp.sign(answer) > 0 and (abs(last) > 1.05 * abs(first) or abs(last) > mp.mpf('1e30'))): return False
        elif abs(last - answer) > mp.mpf('1e-3') * max(1, abs(answer)) and (abs(last - answer) > .8 * abs(first - answer) or abs(last - before) < .02 * abs(last - answer)):
            return False
    return True if some else None


ask = [('known', f, p, v) for f, p, v in KNOWN]
for _ in range(opt('--n', 300)):
    far = R.random() < .65
    ask.append(('random', made(far), '∞' if far else '0', None))
OPTS = {'precision': 20, 'base': 10, 'angle': 'rad', 'units': 'auto', 'fraction': 'decimal', 'structuring': 'simplify', 'approx': 'approx', 'complex': 'rect'}
text = ''.join(json.dumps({'id': i, 'cmd': 'calc', 'expr': f'limit({f}, {"infinity" if p == "∞" else p})', 'opts': OPTS, 'timeout': 60000 if kind == 'known' else 2000}) + '\n' for i, (kind, f, p, v) in enumerate(ask))
p = subprocess.run(CMD, input=text, capture_output=True, text=True, env={**os.environ, 'HOME': tempfile.mkdtemp()})
got = {}
for line in p.stdout.splitlines():
    try:
        j = json.loads(line)
    except ValueError:
        continue
    if 'ok' in j and 'event' not in j:
        got[j['id']] = j
count = {'known': 0, 'found': 0, 'not_found': 0, 'few_values': 0, 'wrong': 0}
for i, (kind, f, to, v) in enumerate(ask):
    j = got.get(i) or {}
    r = str(j.get('result') or '').split('≈')[-1].replace('−', '-').replace(' ', '')
    a = -inf if r in ('-∞', '(-∞)') else inf if r in ('+∞', '(+∞)', '∞') else None
    if a is None and re.fullmatch(r'-?\d+(\.\d+)?(E-?\d+)?', r):
        a = mp.mpf(r)
    found = bool(j.get('ok')) and not j.get('timeout') and a is not None and not any(m.get('type') == 'error' for m in j.get('messages') or [])
    if kind == 'known':
        ok = found and (a == v if mp.isinf(v) or mp.isinf(a) else abs(a - v) <= mp.mpf('1e-17') * max(1, abs(v)))
        count['known'] += 1
    else:
        ok = None if not found else agrees(f, to == '∞', a)
        count['not_found' if not found else 'few_values' if ok is None else 'found'] += 1
    count['wrong'] += ok is False
    if ok is False or '--list' in args:
        print('WRONG' if ok is False else '     ', f'limit({f}, {to})', '→', (r or j.get('error') or 'nothing')[:60], '' if ok is not False or v is None else ' not ' + mp.nstr(v, 20))
print(json.dumps(count))
sys.exit(1 if count['wrong'] or p.returncode else 0)
