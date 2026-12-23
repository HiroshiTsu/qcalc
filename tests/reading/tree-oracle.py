#!/usr/bin/env python3
"""The value of a tree of an expression, worked out by mpmath, for tests/reading/tree-oracle.cjs (2.2.1). It never sees a text: only the tree, so it
cannot make the mistakes of a reader. On the PC only; nothing of it goes into the app.
One JSON a line in: {"id": 1, "t": tree, "x": "1.7"}; one out: {"id": 1, "v": "7.0"}, or {"v": null, "why": …} where there is no value to compare:
not real, not defined, too large, too close to a step (floor, mod), or a sum whose digits cancel.
Rational values stay exact (Fraction), so that mod, floor and gcd have no error of rounding."""
import json
import os
import signal
import sys
from fractions import Fraction as Q
try:
    import mpmath as mp
except ImportError:
    sys.exit('tree-oracle.py: this python3 (' + sys.executable + ') has no mpmath, which works out the right values: python3 -m pip install -r tests/ci/requirements.txt')

# (TREE_DIGITS: tree-digits.cjs asks whether so many digits of an answer are right)
DIGITS = int(os.environ.get('TREE_DIGITS', '0'))
if DIGITS and hasattr(sys, 'set_int_max_str_digits'):
    sys.set_int_max_str_digits(0)
mp.mp.dps = DIGITS + 60 if DIGITS else 40
BIG = mp.mpf(10) ** 15


class No(Exception):
    pass


def f(v):
    return mp.mpf(v.numerator) / v.denominator if isinstance(v, Q) else v


def ok(v):
    if isinstance(v, bool):
        return Q(int(v))
    if isinstance(v, int):
        v = Q(v)
    if isinstance(v, mp.mpc):
        if abs(v.imag) > mp.mpf(10) ** -30 * (1 + abs(v.real)):
            raise No('not real')
        v = v.real
    if not isinstance(v, Q) and not mp.isfinite(v):
        raise No('not finite')
    if abs(f(v)) > BIG:
        raise No('large')
    if v != 0 and abs(f(v)) < mp.mpf(10) ** -12:
        raise No('small')
    return v


def step(v):
    """v, where it is taken to a whole number: exact, or not close to one"""
    if not isinstance(v, Q) and abs(v - mp.nint(v)) < mp.mpf(10) ** -9:
        raise No('at a step')
    return v


def floor(v):
    step(v)
    return Q(v.numerator // v.denominator) if isinstance(v, Q) else Q(int(mp.floor(v)))


def whole(v, lo=None, hi=None):
    if not isinstance(v, Q) or v.denominator != 1:
        raise No('not whole')
    if (lo is not None and v < lo) or (hi is not None and v > hi):
        raise No('range')
    return int(v)


def add(a, b):
    r = a + b if isinstance(a, Q) and isinstance(b, Q) else f(a) + f(b)
    if r != 0 and abs(f(r)) < mp.mpf(10) ** -7 * max(abs(f(a)), abs(f(b))):
        raise No('digits cancel')
    if r == 0 and not (isinstance(a, Q) and isinstance(b, Q)):
        raise No('digits cancel')
    return r


def neg(a):
    return -a


def mul(a, b):
    return a * b if isinstance(a, Q) and isinstance(b, Q) else f(a) * f(b)


def div(a, b):
    if b == 0:
        raise No('by zero')
    return a / b if isinstance(a, Q) and isinstance(b, Q) else f(a) / f(b)


def power(a, b):
    if a == 0 and b <= 0:
        raise No('0 to 0')
    if isinstance(b, Q) and b.denominator == 1:
        n = int(b)
        if a != 0 and abs(n * mp.log(abs(f(a)))) > 40:
            raise No('large')
        return a ** n if isinstance(a, Q) else f(a) ** n
    if a < 0:
        raise No('not real')
    if a == 0:
        return Q(0)
    if abs(f(b) * mp.log(f(a))) > 40:
        raise No('large')
    return mp.power(f(a), f(b))


def fact(a):
    if isinstance(a, Q) and a.denominator == 1:
        return Q(int(mp.factorial(whole(a, 0, 17))))
    if a <= -1 or a > 17:
        raise No('range')
    return mp.gamma(f(a) + 1)


def multifact(n, k):
    r = 1
    while n > 0:
        r *= n
        n -= k
    return Q(r)


def modulo(a, b):
    if b <= 0:
        raise No('the sign of mod')
    q = div(a, b)
    return a - b * floor(q) if isinstance(a, Q) and isinstance(b, Q) else f(a) - f(b) * f(floor(q))


def rem(a, b):
    if b <= 0:
        raise No('the sign of rem')
    return modulo(a, b) if a >= 0 else -modulo(-a, b)


def root(a, n):
    n = whole(n, 2, 9)
    if a < 0 and n % 2 == 0:
        raise No('not real')
    r = mp.root(abs(f(a)), n)
    w = Q(int(mp.nint(r)))
    r = w if isinstance(a, Q) and w ** n == abs(a) else r
    return -r if a < 0 else r


def nearest(a, digits=0):
    s = Q(10) ** digits
    v = mul(a, s)
    step(add2(v, Q(1, 2)))
    if isinstance(v, Q) and (abs(v) * 2).denominator == 1 and (abs(v) * 2) % 2 == 1:
        raise No('a half')
    return Q((1 if v >= 0 else -1) * int(mp.floor(f(abs(v)) + mp.mpf(1) / 2))) / s


def add2(a, b):
    return a + b if isinstance(a, Q) and isinstance(b, Q) else f(a) + f(b)


def logb(a, b):
    if a <= 0 or b <= 0 or b == 1:
        raise No('range')
    r = mp.log(f(a)) / mp.log(f(b))
    w = Q(int(mp.nint(r)))
    return w if isinstance(a, Q) and isinstance(b, Q) and abs(w) < 60 and b ** int(w) == a else r


def isprime(n):
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))


def inc(a, x):
    if a <= 0 or x <= 0:
        raise No('range')
    return mp.gammainc(f(a), f(x))


def pos(v):
    if v <= 0:
        raise No('range')
    return f(v)


def small(v):  # (a parameter past 30: the engine's own series loses all its digits, betainc(0.9, 8.9, 1669); no fault of a reading)
    if v > 30:
        raise No('range')
    return pos(v)


def unit(v):
    if not 0 < v < 1:
        raise No('range')
    return f(v)


def real(g, test=None):
    def h(a):
        if test and not test(a):
            raise No('range')
        return g(f(a))
    return h


def mean(v):
    return div(total(v), Q(len(v)))


def total(v):
    r = Q(0)
    for a in v:
        r = add2(r, a)
    return r


def varp(v, less=0):
    if len(v) - less < 1:
        raise No('range')
    m = mean(v)
    return div(total([mul(add2(a, -m), add2(a, -m)) for a in v]), Q(len(v) - less))


def lcm(v):
    r = 1
    for a in v:
        n = whole(a, 1, 10 ** 6)
        r = r * n // gcd2(r, n)
    return Q(r)


def gcd2(a, b):
    while b:
        a, b = b, a % b
    return a


def gcd(v):
    r = 0
    for a in v:
        r = gcd2(r, whole(a, 1, 10 ** 6))
    return Q(r)


def median(v):
    s = sorted(v, key=f)
    n = len(s)
    return s[n // 2] if n % 2 else div(add2(s[n // 2 - 1], s[n // 2]), Q(2))


def binomial(n, k):
    n, k = whole(n, 0, 60), whole(k, 0, 60)
    return Q(int(mp.binomial(n, k)))


def prime_at(n):
    n, p = whole(n, 1, 200), 1
    while n:
        p += 1
        n -= isprime(p)
    return Q(p)


def next_prime(n):
    n = whole(n, 2, 10 ** 5)
    while not isprime(n):
        n += 1
    return Q(n)


def prev_prime(n):
    n = whole(n, 2, 10 ** 5)
    while not isprime(n):
        n -= 1
    return Q(n)


def digits(n):
    return [int(c) for c in str(whole(n, 0))]


def droot(n):
    n = whole(n, 0)
    while n > 9:
        n = sum(digits(Q(n)))
    return Q(n)


def fib(n):
    a, b = 0, 1
    for _ in range(whole(n, 0, 60)):
        a, b = b, a + b
    return Q(a)


def normal(x, m=Q(0), s=Q(1)):
    if s <= 0:
        raise No('range')
    z = (f(x) - f(m)) / f(s)
    return mp.exp(-z * z / 2) / (f(s) * mp.sqrt(2 * mp.pi))


def hyper(n):
    r = 1
    for i in range(1, whole(n, 1, 6) + 1):
        r *= i ** i
    return Q(r)


def superf(n):
    r = 1
    for i in range(1, whole(n, 1, 6) + 1):
        r *= int(mp.factorial(i))
    return Q(r)


def derange(n):
    n = whole(n, 2, 14)
    return Q(sum((-1) ** i * int(mp.factorial(n)) // int(mp.factorial(i)) for i in range(n + 1)))


def bessel_order(n):
    return whole(n, 0, 6)


F = {
    'sin': real(mp.sin), 'cos': real(mp.cos), 'tan': real(mp.tan), 'sec': real(mp.sec), 'csc': real(mp.csc), 'cot': real(mp.cot),
    'sinh': real(mp.sinh), 'cosh': real(mp.cosh), 'tanh': real(mp.tanh), 'sech': real(mp.sech), 'csch': real(mp.csch), 'coth': real(mp.coth),
    'asin': real(mp.asin, lambda a: abs(a) <= 1), 'acos': real(mp.acos, lambda a: abs(a) <= 1), 'atan': real(mp.atan),
    'asec': real(lambda a: mp.acos(1 / a), lambda a: abs(a) >= 1), 'acsc': real(lambda a: mp.asin(1 / a), lambda a: abs(a) >= 1), 'acot': real(lambda a: mp.atan(1 / a), lambda a: a > 0),
    'asinh': real(mp.asinh), 'acosh': real(mp.acosh, lambda a: a >= 1), 'atanh': real(mp.atanh, lambda a: abs(a) < 1),
    'asech': real(lambda a: mp.acosh(1 / a), lambda a: 0 < a <= 1), 'acsch': real(lambda a: mp.asinh(1 / a), lambda a: a != 0), 'acoth': real(lambda a: mp.atanh(1 / a), lambda a: abs(a) > 1),
    'ln': real(mp.log, lambda a: a > 0), 'log2': lambda a: logb(a, Q(2)), 'log10': lambda a: logb(a, Q(10)), 'log3': lambda a: logb(a, Q(3)), 'log5': lambda a: logb(a, Q(5)), 'log': logb,
    'exp': lambda a: mp.exp(f(a)) if a < 30 else ok(mp.inf), 'exp2': lambda a: power(Q(2), a), 'exp10': lambda a: power(Q(10), a),
    'sqrt': lambda a: root(a, Q(2)), 'cbrt': lambda a: root(a, Q(3)), 'root4': lambda a: root(a, Q(4)), 'root': root, 'sqrtpi': real(lambda a: mp.sqrt(a * mp.pi), lambda a: a >= 0),
    'abs': abs, 'floor': floor, 'ceil': lambda a: -floor(-a), 'round': nearest, 'round2': lambda a, n: nearest(a, whole(n, 0, 6)), 'trunc': lambda a: floor(a) if a >= 0 else -floor(-a),
    'frac': lambda a: add2(a, -(floor(a) if a >= 0 else -floor(-a))), 'sgn': lambda a: Q((a > 0) - (a < 0)), 'heaviside': lambda a: Q(1, 2) if a == 0 else Q(int(a > 0)),
    'sq': lambda a: mul(a, a), 'neg': neg, 'inv': lambda a: div(Q(1), a), 'ramp': lambda a: a if a > 0 else Q(0), 'triangular': lambda a: add2(Q(1), -abs(a)) if abs(a) < 1 else Q(0),
    'numerator': lambda a: Q(a.numerator) if isinstance(a, Q) else ok(mp.inf), 'denominator': lambda a: Q(a.denominator) if isinstance(a, Q) else ok(mp.inf),
    'even': lambda a: Q(int(whole(a) % 2 == 0)), 'odd': lambda a: Q(int(whole(a) % 2 == 1)),
    'factorial': fact, 'factorial2': lambda a: multifact(whole(a, 1, 25), 2), 'multifactorial': lambda a, k: multifact(whole(a, 1, 25), whole(k, 1, 5)), 'hyperfactorial': hyper, 'superfactorial': superf, 'derangements': derange,
    'gamma': lambda a: fact(add2(a, Q(-1))) if a > 0 else ok(mp.inf), 'digamma': real(mp.digamma, lambda a: a > 0), 'beta': lambda a, b: mp.beta(pos(a), pos(b)), 'betainc': lambda x, a, b: mp.betainc(small(a), small(b), 0, unit(x), regularized=True),
    'erf': real(mp.erf), 'erfc': real(mp.erfc), 'erfi': real(mp.erfi, lambda a: abs(a) < 5), 'erfinv': real(mp.erfinv, lambda a: abs(a) < 1),
    'igamma': inc, 'gammainc': lambda a, x: mp.gammainc(small(a), 0, pos(x)), 'zeta': real(mp.zeta, lambda a: isinstance(a, Q) and a.denominator == 1 and 2 <= a <= 20), 'polylog': lambda n, z: mp.polylog(whole(n, 2, 5), unit(z)).real,
    'lambertw': real(lambda a: mp.lambertw(a), lambda a: a > 0), 'besselj': lambda n, a: mp.besselj(bessel_order(n), pos(a)), 'bessely': lambda n, a: mp.bessely(bessel_order(n), pos(a)), 'airy': real(mp.airyai, lambda a: abs(a) < 8),
    'li': real(mp.li, lambda a: a > 0 and a != 1), 'ei': real(mp.ei, lambda a: 0 < a < 30), 'si': real(mp.si), 'ci': real(mp.ci, lambda a: a > 0), 'shi': real(mp.shi, lambda a: abs(a) < 30), 'chi': real(mp.chi, lambda a: 0 < a < 30),
    'fresnels': real(mp.fresnels, lambda a: abs(a) < 20), 'fresnelc': real(mp.fresnelc, lambda a: abs(a) < 20), 'sinc': real(lambda a: mp.sin(a) / a, lambda a: a != 0),
    'logit': real(lambda a: mp.log(a / (1 - a)), lambda a: 0 < a < 1), 'probit': real(lambda a: mp.sqrt(2) * mp.erfinv(2 * a - 1), lambda a: 0 < a < 1), 'sigmoid': real(lambda a: 1 / (1 + mp.exp(-a))),
    'gcd': lambda *v: gcd(v), 'lcm': lambda *v: lcm(v), 'max': lambda *v: max(v, key=f), 'min': lambda *v: min(v, key=f), 'total': lambda *v: total(v), 'mean': lambda *v: mean(v), 'median': lambda *v: median(v),
    'range': lambda *v: add2(max(v, key=f), -min(v, key=f)), 'number': lambda *v: Q(len(v)), 'geomean': lambda *v: mp.exp(sum(mp.log(pos(a)) for a in v) / len(v)), 'harmmean': lambda *v: len(v) / sum(1 / pos(a) for a in v),
    'rms': lambda *v: mp.sqrt(f(mean([mul(a, a) for a in v]))), 'varp': lambda *v: varp(v), 'var': lambda *v: varp(v, 1), 'stdevp': lambda *v: mp.sqrt(pos(varp(v))), 'stdev': lambda *v: mp.sqrt(pos(varp(v, 1))), 'norm': lambda *v: mp.sqrt(f(total([mul(a, a) for a in v]))),
    'atan2': lambda a, b: mp.atan2(f(a), f(b)) if a != 0 or b != 0 else ok(mp.inf), 'mod': modulo, 'rem': rem, 'div': lambda a, b: F['trunc'](div(a, b)), 'power': power, 'multiply': mul, 'divide': div, 'subtract': lambda a, b: add2(a, -b), 'hypot': lambda a, b: mp.hypot(f(a), f(b)),
    'comb': binomial, 'perm': lambda n, k: binomial(n, k) * Q(int(mp.factorial(int(k)))), 'powmod': lambda a, b, m: Q(pow(whole(a, 1), whole(b, 1, 60), whole(m, 2))), 'clip': lambda a, lo, hi: min(max(a, lo, key=f), hi, key=f),
    'fibonacci': fib, 'nthprime': prime_at, 'primepi': lambda n: Q(sum(isprime(i) for i in range(2, whole(n, 2, 5000) + 1))), 'nextprime': next_prime, 'prevprime': prev_prime, 'isprime': lambda n: Q(int(isprime(whole(n, 1, 10 ** 6)))),
    'totient': lambda n: Q(sum(gcd2(i, int(n)) == 1 for i in range(1, whole(n, 1, 3000) + 1))), 'digitsum': lambda n: Q(sum(digits(n))), 'digitalroot': droot, 'popcount': lambda n: Q(bin(whole(n, 0)).count('1')),
    'xor': lambda a, b: Q(whole(a, 0) ^ whole(b, 0)), 'shift': lambda a, n: Q(whole(a, 0, 9999) << whole(n, 0, 20)), 'kronecker': lambda a, b: Q(int(f(a) == f(b))),
    'binomdist': lambda k, n, p: binomial(n, k) * unit(p) ** int(k) * (1 - unit(p)) ** int(n - k) if f(k) <= f(n) else ok(mp.inf), 'poisson': lambda k, m: pos(m) ** whole(k, 0, 30) * mp.exp(-pos(m)) / mp.factorial(int(k)), 'normdist': normal,
    'expinv': lambda p, r: -mp.log(1 - unit(p)) / pos(r), 'expondist': lambda a, r: pos(r) * mp.exp(-pos(r) * pos(a)),
}
MANY = {'gcd', 'lcm', 'max', 'min', 'total', 'mean', 'median', 'range', 'number', 'geomean', 'harmmean', 'rms', 'varp', 'var', 'stdevp', 'stdev', 'norm'}


def value(t, env):
    k = t['k']
    if k == 'degree':  # (30°: in radians)
        return mul(value(t['a'][0], env), mp.pi / 180)
    if k == 'form':
        return value(t['m'], env)
    if k == 'num':
        return Q(t['v'])
    if k == 'var':
        if t['v'] not in env:
            raise No('no value')
        return env[t['v']]
    if k == 'const':
        return +mp.pi if t['v'] == 'pi' else +mp.e
    if k in ('sum', 'product'):
        lo, hi, r = whole(value(t['lo'], env), -5, 20), whole(value(t['hi'], env), -5, 20), Q(0 if k == 'sum' else 1)
        if hi < lo:
            raise No('range')
        for i in range(lo, hi + 1):
            v = value(t['a'][0], dict(env, **{t['v']: Q(i)}))
            r = add2(r, v) if k == 'sum' else mul(r, v)
        return ok(r)
    if k in ('integral', 'anti'):
        # (anti: the difference of the antiderivative between two points, which its constant does not change)
        def g(p):
            return f(value(t['a'][0], dict(env, **{t['v']: p})))
        lo, hi = (f(value(t['lo'], env)), f(value(t['hi'], env))) if k == 'integral' else (mp.mpf('0.6'), f(env['x']))
        if lo >= hi or hi - lo > 10:
            raise No('range')
        with mp.workdps(20):
            v, err = mp.quad(g, [lo, (lo + hi) / 2, hi], error=True)
        if err > mp.mpf(10) ** -13 * (1 + abs(v)):
            raise No('integral')
        return ok(v)
    if k in ('deriv', 'derivx'):
        at = f(value(t['at'], env)) if k == 'deriv' else f(env['x'])

        def g2(p):
            return f(value(t['a'][0], dict(env, **{t['v']: p})))
        v, w = mp.diff(g2, at, h=mp.mpf(10) ** -12), mp.diff(g2, at, h=mp.mpf(10) ** -11)
        if abs(v - w) > mp.mpf(10) ** -9 * (1 + abs(v)) or abs(v) > mp.mpf(10) ** 9:  # (a large one has too few digits right for a mod after it)
            raise No('derivative')
        return ok(v if abs(v) > mp.mpf(10) ** -9 else Q(0))
    if k == 'limit':  # (the value there, of what has no step there: two points close by have nearly the same)
        at = value(t['at'], env)
        v = ok(value(t['a'][0], dict(env, **{t['v']: at})))
        for d in (mp.mpf('1e-8'), mp.mpf('-1e-8')):
            if abs(f(value(t['a'][0], dict(env, **{t['v']: f(at) + d}))) - f(v)) > mp.mpf('1e-4') * (1 + abs(f(v))):
                raise No('a step')
        return v
    if k == 'solve':  # (a line: a v + b = c)
        a, b, c = (value(p, env) for p in t['a'])
        return ok(div(add(c, -b), a))
    a = [value(p, env) for p in t['a']]
    if k == 'fn' and env.get('deg'):  # (the angle in degrees or gradians: how many to half a turn)
        if t['f'] in ('sin', 'cos', 'tan', 'sec', 'csc', 'cot'):
            return ok(turn(t['f'], mul(a[0], Q(180, env['deg']))))
        if t['f'] in ('asin', 'acos', 'atan', 'asec', 'acsc', 'acot', 'atan2'):
            return ok(f(F[t['f']](*a)) * env['deg'] / mp.pi)
    if k == 'ref':  # (a part worked out before, and used as #n or ans)
        return a[0]
    if k == 'fn':
        return ok(F[t['f']](*a))
    if k == 'neg':
        return -a[0]
    if k == 'add':
        return ok(add(a[0], a[1]))
    if k == 'sub':
        return ok(add(a[0], -a[1]))
    if k == 'mul':
        return ok(mul(a[0], a[1]))
    if k == 'div':
        return ok(div(a[0], a[1]))
    if k == 'pow':
        return ok(power(a[0], a[1]))
    if k == 'abs':
        return abs(a[0])
    if k == 'fact':
        return ok(fact(a[0]))
    if k == 'dfact':
        return ok(multifact(whole(a[0], 1, 20), 2))
    if k == 'pct':
        return ok(mul(a[0], Q(1, 100)))
    if k == 'addpct':  # (100 + 10%: ten percent of what is before it)
        return ok(mul(a[0], add(Q(1), mul(a[1], Q(t['by'], 100)))))
    if k == 'mod':
        return ok(modulo(a[0], a[1]))
    if k == 'rem':
        return ok(rem(a[0], a[1]))
    raise ValueError('a kind of tree not known: ' + k)


def turn(name, a):  # (sin 30 is 1/2, tan 45 is 1, cos 90 is 0; tan 90 has no value)
    if isinstance(a, Q):
        a = a % 360
        q = a / 90
        if q.denominator == 1:
            s, c = [(0, 1), (1, 0), (0, -1), (-1, 0)][int(q)]
            n, d = {'sin': (s, 1), 'cos': (c, 1), 'tan': (s, c), 'sec': (1, c), 'csc': (1, s), 'cot': (c, s)}[name]
            return div(Q(n), Q(d))
    return F[name](f(a) * mp.pi / 180)


# ---------------------------------------------------------------- the other kinds of values (tree-kinds.cjs): a list of numbers
def base(t):
    k = t['k']
    if k == 'whole':
        return t['v']
    a = [base(p) for p in t['a']]
    if k == 'to':
        if a[0] < 0 and t['to']:
            raise No('a negative number in another base')
        return a[0]
    if k in ('band', 'bor', 'bxor', 'shl', 'shr') and min(a) < 0:
        raise No('the bits of a negative number')
    r = {'add': lambda: a[0] + a[1], 'sub': lambda: a[0] - a[1], 'mul': lambda: a[0] * a[1], 'band': lambda: a[0] & a[1], 'bor': lambda: a[0] | a[1], 'bxor': lambda: a[0] ^ a[1], 'shl': lambda: a[0] << t['by'], 'shr': lambda: a[0] >> t['by'], 'num': lambda: int(t['v'])}[k]()
    if abs(r) > 2 ** 45:
        raise No('large')
    return r


def cplx(t):
    k = t['k']
    if k == 'num':
        return mp.mpc(f(Q(t['v'])))
    if k == 'i':
        return mp.mpc(0, 1)
    a = [cplx(p) for p in t['a']]
    if k == 'fn' and t['f'] == 'arg' and abs(a[0].imag) < mp.mpf('1e-20') and a[0].real <= 0:
        raise No('on the cut')
    r = {'im': lambda: a[0] * 1j, 'root': lambda: mp.sqrt(a[0]) * 1j, 'polar': lambda: mp.exp(1j * mp.pi / a[0]), 'add': lambda: a[0] + a[1], 'sub': lambda: a[0] - a[1], 'mul': lambda: a[0] * a[1], 'side': lambda: a[0] * a[1], 'neg': lambda: -a[0],
         'div': lambda: a[0] / a[1], 'pow': lambda: a[0] ** int(t['e']), 'abs': lambda: abs(a[0]), 'fn': lambda: {'conj': mp.conj, 're': mp.re, 'Re': mp.re, 'im': mp.im, 'Im': mp.im, 'arg': mp.arg, 'exp': mp.exp, 'abs': abs}[t['f']](a[0])}[k]()
    r = mp.mpc(r)
    if abs(r) > 10 ** 12 or (0 < abs(r) < mp.mpf('1e-9')):
        raise No('size')
    return mp.mpc(0 if abs(r.real) < mp.mpf('1e-25') else r.real, 0 if abs(r.imag) < mp.mpf('1e-25') else r.imag)


def det(m):
    if len(m) == 1:
        return m[0][0]
    return sum((-1) ** j * m[0][j] * det([r[:j] + r[j + 1:] for r in m[1:]]) for j in range(len(m)))


def inverse(m):
    d, n = det(m), len(m)
    if d == 0:
        raise No('singular')
    if n == 1:
        return [[1 / d]]
    return [[(-1) ** (i + j) * det([r[:i] + r[i + 1:] for r in m[:j] + m[j + 1:]]) / d for j in range(n)] for i in range(n)]


def times(a, b):
    if len(a[0]) != len(b):
        raise No('shape')
    return [[sum(x * b[k][j] for k, x in enumerate(r)) for j in range(len(b[0]))] for r in a]


def mat(t):
    k = t['k']
    if k == 'num':
        return Q(t['v'])
    if k == 'm':
        return [[Q(x) for x in r] for r in t['rows']]
    a = [mat(p) for p in t['a']]
    ms = [isinstance(x, list) for x in a]
    each = lambda g, *m: [[g(*x) for x in zip(*r)] for r in zip(*m)]  # noqa: E731
    if k in ('add', 'sub'):
        g = (lambda x, y: x + y) if k == 'add' else (lambda x, y: x - y)
        if not any(ms):
            return g(*a)
        if not all(ms) or (len(a[0]), len(a[0][0])) != (len(a[1]), len(a[1][0])):
            raise No('shape')
        return each(g, *a)
    if k in ('mul', 'side'):
        if all(ms):
            return times(*a)
        return a[0] * a[1] if not any(ms) else each(lambda x: x * a[1 if ms[0] else 0], a[0 if ms[0] else 1])
    if k == 'div':
        if ms[1]:
            raise No('shape')
        return each(lambda x: x / a[1], a[0]) if ms[0] else a[0] / a[1]
    if k == 'neg':
        return each(lambda x: -x, a[0]) if ms[0] else -a[0]
    if k == 'norm':
        return mp.sqrt(f(sum(x * x for x in a[0][0]))) if ms[0] and len(a[0]) == 1 else no('shape')
    if not all(ms):
        raise No('shape')
    if k == 'fn' and t['f'] == 'transpose':
        return [list(r) for r in zip(*a[0])]
    if k == 'fn' and t['f'] == 'dot':
        if len(a[0]) != 1 or len(a[1]) != 1 or len(a[0][0]) != len(a[1][0]):
            raise No('shape')
        return sum(x * y for x, y in zip(a[0][0], a[1][0]))
    if k == 'fn' and t['f'] == 'cross':
        if [len(a[0]), len(a[1]), len(a[0][0]), len(a[1][0])] != [1, 1, 3, 3]:
            raise No('shape')
        x, y = a[0][0], a[1][0]
        return [[x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]]
    if len(a[0]) != len(a[0][0]):
        raise No('shape')
    if k == 'fn':
        return det(a[0]) if t['f'] == 'det' else inverse(a[0])
    e, m = int(t['e']), a[0]
    r = inverse(m) if e < 0 else m
    for _ in range(abs(e) - 1):
        r = times(r, m)
    return r


def no(why):
    raise No(why)


IN = Q('0.0254')
LB = Q('0.45359237')
SI = {'m': (Q(1), 'L'), 'cm': (Q(1, 100), 'L'), 'km': (Q(1000), 'L'), 'mm': (Q(1, 1000), 'L'), 'in': (IN, 'L'), 'ft': (12 * IN, 'L'), 'yd': (36 * IN, 'L'), 'mi': (63360 * IN, 'L'),
      'kg': (Q(1), 'M'), 'g': (Q(1, 1000), 'M'), 'mg': (Q(1, 10 ** 6), 'M'), 'lb': (LB, 'M'), 'oz': (LB / 16, 'M'), 't': (Q(1000), 'M'), 's': (Q(1), 'T'), 'min': (Q(60), 'T'), 'h': (Q(3600), 'T'), 'd': (Q(86400), 'T'), 'ms': (Q(1, 1000), 'T'),
      'm²': (Q(1), 'A'), 'm^2': (Q(1), 'A'), 'cm²': (Q(1, 10 ** 4), 'A'), 'km²': (Q(10 ** 6), 'A'), 'ha': (Q(10 ** 4), 'A'), 'L': (Q(1, 1000), 'V'), 'mL': (Q(1, 10 ** 6), 'V'), 'm³': (Q(1), 'V'), 'cm³': (Q(1, 10 ** 6), 'V'),
      'm/s': (Q(1), 'S'), 'km/h': (Q(5, 18), 'S'), 'N': (Q(1), 'F'), 'kN': (Q(1000), 'F'), 'J': (Q(1), 'E'), 'kJ': (Q(1000), 'E'), 'Wh': (Q(3600), 'E'), 'kWh': (Q(3600000), 'E'), 'W': (Q(1), 'P'), 'kW': (Q(1000), 'P')}
DIM = {'L': (1, 0, 0), 'M': (0, 1, 0), 'T': (0, 0, 1), 'A': (2, 0, 0), 'V': (3, 0, 0), 'S': (1, 0, -1), 'F': (1, 1, -2), 'E': (2, 1, -2), 'P': (2, 1, -3)}


def quantity(t):
    k = t['k']
    if k == 'num':
        return Q(t['v']), (0, 0, 0)
    if k == 'q':
        s, d = SI[t['u']]
        return Q(t['v']) * s, DIM[d]
    a = [quantity(p) for p in t['a']]
    (x, d), (y, e) = a[0], a[-1]
    if k == 'to':
        s, u = SI[t['to']]
        return (x / s, d) if d == DIM[u] else no('dimension')
    if k in ('add', 'sub', 'mixed') or (k == 'fn' and t['f'] in ('max', 'min')):
        if d != e:
            raise No('dimension')
        return {'add': x + y, 'mixed': x + y, 'sub': x - y}[k] if k != 'fn' else (max(x, y) if t['f'] == 'max' else min(x, y)), d
    if k == 'mul':
        return x * y, tuple(i + j for i, j in zip(d, e))
    if k == 'div':
        return (x / y, tuple(i - j for i, j in zip(d, e))) if y != 0 else no('by zero')
    if k == 'pow':
        return x ** int(t['e']), tuple(i * int(t['e']) for i in d)
    return {'abs': abs(x), 'neg': -x}[k], d


def kinds(t):
    k = t['kind']
    if k == 'base':
        return [base(t)]
    if k == 'complex':
        z = cplx(t)
        return [z.real, z.imag]
    if k == 'matrix':
        m = mat(t)
        r = [len(m), len(m[0])] + [x for r in m for x in r] if isinstance(m, list) else [m]
        return r if all(abs(f(Q(x) if isinstance(x, int) else x)) < 10 ** 9 for x in r) else no('large')
    v, d = quantity(t)
    if t['k'] != 'to' and d != (0, 0, 0):
        raise No('dimension')
    return [v]


def text(v):
    return mp.nstr(f(Q(v) if isinstance(v, int) else v), 25)


def right(v, shown):
    """{how many digits of shown are there, by how many units of the last one it is off, whether it is the value itself}"""
    m, _, e = shown.partition('E')
    whole, _, part = m.lstrip('-').partition('.')
    unit_ = mp.mpf(10) ** (int(e or 0) - len(part))
    v = f(v)
    off = abs(mp.mpf(shown) - v) / unit_
    lead = abs(mp.mpf(shown) - v) / abs(v) if v != 0 else mp.mpf(0)
    return {'digits': len((whole + part).lstrip('0')), 'off': mp.nstr(off, 5), 'good': 10 ** 9 if lead == 0 else int(-mp.log10(lead)), 'same': bool(lead < mp.mpf(10) ** -(DIGITS + 40))}


def main():
    if '--functions' in sys.argv:
        print(json.dumps(sorted(F)))
        return
    # (a tree that takes too long, a power of powers of whole numbers, has no value here: one of seed 311 held the whole run)
    def late(*_):
        raise No('too long')
    signal.signal(signal.SIGALRM, late)
    print(json.dumps({'id': 0, 'v': '1'}), flush=True)  # (ready: tree-oracle.cjs waits for it, so a python3 that cannot work is known at once)
    for line in sys.stdin:
        q = json.loads(line)
        signal.alarm(60 if DIGITS else 10)
        try:
            t = q['t']
            if t.get('kind', 'deg') not in ('deg', 'gra', 'forms', 'names', 'letters'):
                r = {'v': [text(v) for v in kinds(t)]}
            else:
                r = {'v': text(value(t, {'x': Q(q['x']), 'deg': 0 if t.get('way', {}).get('rad') else {'deg': 180, 'gra': 200}.get(t.get('kind'), 0)}))}
                if 'shown' in q:
                    r.update(right(value(t, {'x': Q(q['x']), 'deg': False}), q['shown']))
        except (No, ZeroDivisionError, OverflowError, mp.libmp.NoConvergence, ValueError) as e:
            if 'not known' in str(e):
                raise
            r = {'v': None, 'why': str(e)[:40]}
        finally:
            signal.alarm(0)
        r['id'] = q['id']
        print(json.dumps(r), flush=True)


main()
