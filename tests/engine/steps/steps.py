#!/usr/bin/env python3
"""Expressions with functions that jump or have a corner (sgn, abs, floor, ceil, round, mod, rem, trunc, frac, heaviside, if, min, max), their products and what is made of them, in
definite integrals, sums, limits and derivatives, each with its value by mpmath (NG-258: integrate(sgn(x-1), 0, 3) was 3, which is 1, without a word). No code of the app here.

  python3 steps.py [--n 1000] [--seed 1] > steps.jsonl      {"id", "kind": integral|sum|limit|left|right|derivative, "t": the text, "v": the value, "u": the functions in it}

An integral is cut where a function in it changes its piece: the state of every one of them (the sign, the whole number, which of the two) is looked at on two grids of 3,000 and
4,001 points and the change found by halving, 30 digits; each piece is smooth and is worked out by Gauss-Legendre, twice with other degrees. What does not agree is not given.
"""
import json, random, sys
import mpmath as M
from mpmath import mpf
M.mp.dps = 30
arg = lambda k, d: int(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
N, R = arg('--n', 1000), random.Random(arg('--seed', 1))
class No(Exception): pass

# A node: (text, how tight it is: 3 a name or a call, 2 a product, 1 a sum, f(x, S) where S collects the state of each function with pieces)
def cut(name, state, value):
    def make(*nodes):
        def f(x, S):
            v = [n[2](x, S) for n in nodes]; s = state(*v); S.append(s); return value(s, *v)
        return (name(*[n[0] for n in nodes]), 3, f)
    return make
sign = lambda u: (u > 0) - (u < 0)
half = lambda u: int(M.floor(abs(u) + mpf('0.5'))) * (1 if u >= 0 else -1)
call = lambda n: (lambda *a: n + '(' + ', '.join(a) + ')')
ONE = {
 'sgn': cut(call('sgn'), sign, lambda s, u: mpf(s)), 'abs': cut(call('abs'), sign, lambda s, u: s * u), 'bars': cut(lambda a: '|' + a + '|', sign, lambda s, u: s * u),
 'floor': cut(call('floor'), lambda u: int(M.floor(u)), lambda s, u: mpf(s)), 'ceil': cut(call('ceil'), lambda u: int(M.ceil(u)), lambda s, u: mpf(s)),
 'round': cut(call('round'), half, lambda s, u: mpf(s)), 'trunc': cut(call('trunc'), lambda u: int(u), lambda s, u: mpf(s)), 'frac': cut(call('frac'), lambda u: int(u), lambda s, u: u - s),
 'heaviside': cut(call('heaviside'), sign, lambda s, u: mpf(s + 1) / 2)}
def modulo(c): return cut(lambda a: 'mod(%s, %d)' % (a, c), lambda u: int(M.floor(u / c)), lambda s, u: u - c * s)
def rest(c): return cut(lambda a: 'rem(%s, %d)' % (a, c), lambda u: int(u / c), lambda s, u: u - c * s)
MIN = cut(call('min'), lambda a, b: sign(a - b), lambda s, a, b: a if s <= 0 else b)
MAX = cut(call('max'), lambda a, b: sign(a - b), lambda s, a, b: a if s >= 0 else b)
def iff(c, a, b, op):
    def f(x, S):
        p, q = c[0][2](x, S), c[1][2](x, S); s = sign(p - q); S.append(s)
        return (a if (s > 0 if op == '>' else s < 0) else b)[2](x, S)
    return ('if(%s %s %s, %s, %s)' % (c[0][0], op, c[1][0], a[0], b[0]), 3, f)
num = lambda q: (str(q), 3 if q >= 0 else 1, lambda x, S, q=mpf(str(q)): q)
def var(v): return (v, 3, lambda x, S: x)
br = lambda n, k: n[0] if n[1] >= k else '(' + n[0] + ')'
def add(a, b, s='+'): return (a[0] + ' %s ' % s + br(b, 2 if s == '-' else 2), 1, (lambda x, S: a[2](x, S) + b[2](x, S)) if s == '+' else (lambda x, S: a[2](x, S) - b[2](x, S)))
def times(a, b): return (br(a, 2) + '*' + br(b, 3), 2, lambda x, S: a[2](x, S) * b[2](x, S))
def over(a, b): return (br(a, 2) + '/' + br(b, 3), 2, lambda x, S: a[2](x, S) / b[2](x, S))
def power(a, n): return (br(a, 3) + '^%d' % n, 2, lambda x, S: a[2](x, S) ** n)
def fn(n, f, a): return (n + '(' + a[0] + ')', 3, lambda x, S: f(a[2](x, S)))

def linear(v, whole=False):
    a, b = R.choice([1, 1, 1, 2, 3, -1, -2, 0.5]), R.choice([0, -3, -2, -1, 1, 2, 3, 0.5, -0.5, 1.5])
    if whole: a, b = R.choice([1, 1, 2, -1]), R.choice([0, -3, -2, -1, 1, 2])
    t = {1: v, -1: '-' + v}.get(a, str(a) + v); t += '' if b == 0 else (' + ' if b > 0 else ' - ') + str(abs(b)); a, b = mpf(str(a)), mpf(str(b))
    return (t, 1 if b != 0 or a < 0 else 2, lambda x, S: a * x + b)
def inner(v, whole=False):
    k = R.random()
    if k < 0.55: return linear(v, whole)
    if k < 0.70: c = R.choice([1, 2, 3, 4]); return (v + '^2 - %d' % c, 1, lambda x, S: x * x - c)
    if k < 0.76: return times(var(v), linear(v, whole))
    if k < 0.88: g, f = R.choice([('sin', M.sin), ('cos', M.cos)]); c = R.choice([1, 2, 3]); n = (v if c == 1 else str(c) + v, 2, lambda x, S: c * x); return fn(g, f, n)
    if k < 0.94: return (v + '/%d' % (c := R.choice([2, 3])), 2, lambda x, S: x / c)
    return fn('exp', M.exp, (v + '/2', 2, lambda x, S: x / 2))
def smooth(v):
    k = R.randrange(9)
    return [lambda: var(v), lambda: power(var(v), 2), lambda: linear(v), lambda: fn('sin', M.sin, var(v)), lambda: fn('cos', M.cos, var(v)), lambda: fn('exp', M.exp, ('-' + v, 1, lambda x, S: -x)),
            lambda: (v + '^2 + 1', 1, lambda x, S: x * x + 1), lambda: power(var(v), 3), lambda: num(R.choice([2, 3, 5]))][k]()
def step(v, whole=False):
    used, k = None, R.choice(['sgn', 'sgn', 'abs', 'abs', 'bars', 'floor', 'floor', 'ceil', 'round', 'trunc', 'frac', 'heaviside', 'heaviside', 'mod', 'rem', 'min', 'max', 'if', 'if'])
    if k in ONE: n = ONE[k](inner(v, whole))
    elif k == 'mod': n = modulo(R.choice([2, 3, 1, 4]))(inner(v, whole))
    elif k == 'rem': n = rest(R.choice([2, 3]))(inner(v, whole))
    elif k in ('min', 'max'): n = (MIN if k == 'min' else MAX)(inner(v, whole), R.choice([lambda: num(R.choice([0, 1, 2])), lambda: smooth(v), lambda: inner(v, whole)])())
    else: n = iff((inner(v, whole), num(R.choice([0, 1, 2]))), smooth(v), R.choice([lambda: smooth(v), lambda: num(R.choice([0, 1])), lambda: num(-1)])(), R.choice('><'))
    return n, [k]
def made(v, whole=False):
    k = R.random(); s, u = step(v, whole)
    if k < 0.28: return s, u
    if k < 0.52: p = smooth(v); return (times(p, s) if R.random() < 0.5 else times(s, p)), u
    if k < 0.62: return add(smooth(v), s, R.choice('+-')), u
    if k < 0.74: t, w = step(v, whole); return times(s, t), u + w
    if k < 0.82: t, w = step(v, whole); return add(s, t, R.choice('+-')), u + w
    if k < 0.88: return power(s, R.choice([2, 3])), u
    if k < 0.93: return fn(*R.choice([('exp', M.exp), ('sin', M.sin), ('cos', M.cos)]), s), u
    if k < 0.96: return over(s, add(num(3), fn('sin', M.sin, var(v)))), u
    o = R.choice(['sgn', 'abs', 'floor', 'heaviside', 'round']); return ONE[o](add(s, num(R.choice([1, 2, 0.5])), '-')), u + [o]

at = lambda n, x: (lambda S: (n[2](mpf(x), S), tuple(S)))([])
def cuts(n, a, b):
    out = set()
    for G in (3000, 4001):
        xs = [a + (b - a) * (i + mpf('0.41372')) / G for i in range(G)]; xs = [a + (b - a) * mpf(10) ** -12] + xs + [b - (b - a) * mpf(10) ** -12]; st = [at(n, x)[1] for x in xs]
        for i in range(len(xs) - 1):
            todo = [(xs[i], st[i], xs[i + 1], st[i + 1])]
            while todo:
                l, sl, r, sr = todo.pop()
                if sl == sr: continue
                if r - l < mpf(10) ** -26: out.add(M.nstr((l + r) / 2, 24)); continue
                m = (l + r) / 2; sm = at(n, m)[1]; todo += [(l, sl, m, sm), (m, sm, r, sr)]
    l = sorted(mpf(x) for x in out); return [x for i, x in enumerate(l) if i == 0 or x - l[i - 1] > mpf(10) ** -18]
def integral(n, a, b):
    p = [a] + cuts(n, a, b) + [b]
    if len(p) > 60: raise No
    f = lambda x: at(n, x)[0]; v = [sum(M.quad(f, [l, r], method='gauss-legendre', maxdegree=d) for l, r in zip(p, p[1:])) for d in (4, 5)]
    if abs(v[0] - v[1]) > mpf(10) ** -18 * max(1, abs(v[0])): raise No
    return v[1]
def side(n, c, s):
    e = [at(n, c + s * mpf(10) ** -k)[0] for k in (20, 22)]
    if abs(e[0] - e[1]) > mpf(10) ** -15 * max(1, abs(e[0])): raise No
    return M.nstr(e[1], 16)

out, seen, wants = [], set(), {'integral': 0.62, 'sum': 0.12, 'limit': 0.14, 'derivative': 0.12}
for kind, share in wants.items():
    k = 0
    while k < round(N * share):
        v = R.choice(['x', 'x', 'x', 't']) if kind != 'sum' else R.choice(['n', 'k', 'x']); n, u = made(v, kind == 'sum')
        if len(n[0]) > 60: continue
        try:
            if kind == 'integral':
                a, b = sorted(R.sample([-3, -2, -1, 0, 0, 0, 1, 2, 3, 4, 5, -2.5, 0.5, 1.5, 2.5], 2)); 
                if a == b: continue
                val = integral(n, mpf(str(a)), mpf(str(b))); t = 'integrate(%s, %s, %s%s)' % (n[0], a, b, '' if v == 'x' else ', ' + v); K = kind
            elif kind == 'sum':
                a = R.choice([0, 1, 1, -3, -2]); b = a + R.randint(3, 9); val = sum(at(n, i)[0] for i in range(a, b + 1)); t = 'sum(%s, %d, %d, %s)' % (n[0], a, b, v); K = kind
            elif kind == 'limit':
                c = R.choice([0, 1, 2, 3, -1, -2, 0.5, 1.5]); l, r = (side(n, mpf(str(c)), s) for s in (-1, 1)); w = R.random()
                if w < 0.5 and l == r: val, K, t = mpf(r), 'limit', 'limit(%s, %s, %s)' % (n[0], c, v)
                elif l == r and R.random() < 0.8: continue # (the two sides apart where they differ, most of the time)
                else: K = R.choice(['left', 'right']); val = mpf(l if K == 'left' else r); t = 'limit(%s, %s, %s, %d)' % (n[0], c, v, -1 if K == 'left' else 1)
            else:
                c = mpf(str(R.choice([0.3, 0.7, 1.3, 1.7, 2.2, -0.4, -1.3, 3.1, 2, -1]))); h = mpf(10) ** -8
                if len({at(n, c + d * h)[1] for d in (-1, 0, 1)}) != 1: continue # (at a corner there is none)
                val = M.diff(lambda x: at(n, x)[0], c); K = kind; t = 'diff(%s, %s, 1, %s)' % (n[0], v, M.nstr(c, 3).replace('.0', ''))
        except (No, ZeroDivisionError, OverflowError): continue
        if t in seen or isinstance(val, M.mpc): continue
        seen.add(t); k += 1; val = mpf(0) if abs(val) < mpf(10) ** -14 else val
        out.append({'id': len(out) + 1, 'kind': K, 't': t, 'v': M.nstr(val, 16), 'u': sorted(set(u))})
for o in out: print(json.dumps(o, ensure_ascii=False))
