#!/usr/bin/env python3
"""Expressions with uncertainties, a ± b, at random, and what they are worth by the formula of the propagation of errors (2.3.2): value and width, worked out here with mpmath and the
derivative by each uncertain number (each ± typed is one of its own, a name used twice is one). For tests/reading/pm-ways.cjs. [--seed 1] [--n 200] [--units 0.4] [--names 0.2] [--time 1: hours, minutes and seconds too]"""
import json, random, sys
from mpmath import mp, mpf
mp.dps = 40
def opt(k, d):
    a = sys.argv
    return type(d)(a[a.index('--' + k) + 1]) if '--' + k in a else d
R = random.Random(opt('seed', 1)); N = opt('n', 200); UNITS = opt('units', 0.4); NAMES = opt('names', 0.2); DEEP = opt('deep', 3); TIME = opt('time', 1)
class V:
    """A value, how it changes with each source of error, and its unit as powers of m, kg, s."""
    n = 0
    def __init__(s, v, d=None, u=(0, 0, 0)): s.v, s.d, s.u = mpf(v), d or {}, u
    @staticmethod
    def src(v, w, u=(0, 0, 0)): V.n += 1; return V(v, {V.n: mpf(w)}, u)
    def f(s, v, k, u=(0, 0, 0)): return V(v, {i: x * k for i, x in s.d.items()}, u)
    def width(s): return mp.sqrt(sum(x * x for x in s.d.values()))
def mix(a, b, v, ka, kb, u): return V(v, {i: a.d.get(i, 0) * ka + b.d.get(i, 0) * kb for i in {**a.d, **b.d}}, u)
PRE = {'m': [('m', 1), ('cm', '0.01'), ('km', 1000), ('mm', '0.001')], 'kg': [('kg', 1), ('g', '0.001')], 's': [('s', 1), ('min', 60), ('h', 3600), ('ms', '0.001')]}
AT = {'m': (1, 0, 0), 'kg': (0, 1, 0), 's': (0, 0, 1)}
if not TIME: PRE['s'] = [('A', 1), ('mA', '0.001'), ('kA', 1000)]
def num(lo=1, hi=60):
    k = R.choice([0, 0, 1, 1, 2]); x = R.uniform(lo, hi); t = f'{x:.{k}f}'
    return t if float(t) else '1'
def small(t):
    """a width that goes with t: 0.5 % to 8 % of it, in one or two digits"""
    w = abs(float(t)) * R.uniform(0.005, 0.08); k = 0
    while round(w, k) == 0: k += 1
    k += R.choice([0, 0, 1]); return f'{w:.{k}f}'
# each: (text, value, level): 100 a number or brackets, 50 after ^, 40 a ± b, 30 a product with its unit, 20 × ÷, 10 + −
def br(t, l, at): return t if l > at else '(' + t + ')'
def atom(u):
    if u == (0, 0, 0):
        t = num(); r = R.random()
        if r < .25: return t, V(t), 100
        if r < .75: w = small(t); sp = R.choice(['±', ' ± ']); return t + sp + w, V.src(t, w), 40
        if r < .9: p = R.choice(['1', '2', '5', '0.5', '10']); return t + R.choice(['±', ' ± ']) + p + '%', V.src(t, mpf(t) * mpf(p) / 100), 40
        a, e = f'{R.uniform(1, 9.9):.1f}', R.choice([2, 3, 4, -2]); w = mpf(a) * mpf(10) ** e * mpf(R.choice(['0.02', '0.05'])); w = mp.nstr(w, 3, min_fixed=-30, max_fixed=30).rstrip('0').rstrip('.') if w < 1 or w % 1 else str(int(w))
        return f'{a}×10^{e} ± {w}', V.src(mpf(a) * mpf(10) ** e, w), 15
    k = next(k for k in AT if AT[k] == u) if u in AT.values() else None
    if not k:
        t = num(); w = small(t); n1 = '·'.join(q + ('' if e == 1 else '^' + str(e)) for q, e in zip(('m', 'kg', 's' if TIME else 'A'), u) if e)
        return f'({t} ± {w}) {n1}', V.src(t, w, u), 30
    (n1, s1), (n2, s2) = R.choice(PRE[k]), R.choice(PRE[k]); t = num(); r = R.random(); s1, s2 = mpf(s1), mpf(s2)
    if r < .2: return t + ' ' + n1, V(mpf(t) * s1, None, u), 30
    if r < .5: w = small(t); return f'({t}{R.choice(["±", " ± "])}{w}) {n1}', V.src(mpf(t) * s1, mpf(w) * s1, u), 30
    if r < .65: w = small(t); return f'{t}±{w} {n1}', V.src(mpf(t) * s1, mpf(w) * s1, u), 30
    if r < .8: w = small(t); return f'{t} {n1} ± {w} {n1}', V.src(mpf(t) * s1, mpf(w) * s1, u), 25
    if r < .9: p = R.choice(['1', '2', '5']); return f'{t} {n1} ± {p}%', V.src(mpf(t) * s1, mpf(t) * s1 * mpf(p) / 100, u), 25
    w = small(str(float(t) * float(s1) / float(s2)))
    if float(w) > 5000 or float(w) < 0.001: w = small(t); n2, s2 = n1, s1
    return f'{t} {n1} ± {w} {n2}', V.src(mpf(t) * s1, mpf(w) * s2, u), 25
def expr(u, d):
    a = atom(u) if d <= 0 or R.random() < .3 else None
    if a: return a
    dim = u != (0, 0, 0); r = R.random()
    if r < .35 or (dim and r < .4):
        op = R.choice('+−'); x, y = expr(u, d - 1), expr(u, d - 1); k = 1 if op == '+' else -1
        return br(x[0], x[2], 9) + f' {op} ' + br(y[0], y[2], 10), mix(x[1], y[1], x[1].v + k * y[1].v, 1, k, u), 10
    if r < .75 or dim:
        if dim and R.random() < .5: x, y, op = expr(u, d - 1), expr((0, 0, 0), d - 1), R.choice('×/')
        elif dim: c = R.choice(list(AT.values())); x, y, op = (expr(tuple(p + q for p, q in zip(u, c)), d - 1) if d > 1 else None), expr(c, d - 1), '/'
        else:
            c = R.choice(list(AT.values())) if R.random() < UNITS else (0, 0, 0); x, y, op = expr(c, d - 1), expr(c, d - 1), '/' if any(c) else R.choice('×/')
        if x is None or y is None or y[1].v == 0: return expr(u, d - 1) if d > -5 else atom(u)
        a, b = x[1], y[1]; t = br(x[0], x[2], 30) + R.choice([' × ', '×', '*'] if op == '×' else [' ÷ ', ' / ', '/']) + br(y[0], y[2], 30)
        if op == '×': return t, mix(a, b, a.v * b.v, b.v, a.v, tuple(p + q for p, q in zip(a.u, b.u))), 20
        return t, mix(a, b, a.v / b.v, 1 / b.v, -a.v / b.v ** 2, tuple(p - q for p, q in zip(a.u, b.u))), 20
    x = expr((0, 0, 0), d - 1); v = x[1].v
    f = R.choice(['sq', 'cube', 'sqrt', 'ln', 'log', 'exp', 'sin', 'cos', 'abs', 'neg', 'inv', 'pow', 'epow'])
    if f in ('sqrt', 'ln', 'log', 'pow') and v <= 0.1 or f in ('exp', 'epow') and abs(v) > 40 or f in ('sq', 'cube', 'inv') and v == 0: return x
    if f == 'sq': return br(x[0], x[2], 60) + R.choice(['^2', '²']), x[1].f(v * v, 2 * v), 50
    if f == 'cube': return br(x[0], x[2], 60) + '^3', x[1].f(v ** 3, 3 * v * v), 50
    if f == 'inv': return br(x[0], x[2], 60) + '^-1', x[1].f(1 / v, -1 / v ** 2), 50
    if f == 'sqrt': return '√(' + x[0] + ')', x[1].f(mp.sqrt(v), 1 / (2 * mp.sqrt(v))), 100
    if f == 'ln': return 'ln(' + x[0] + ')', x[1].f(mp.log(v), 1 / v), 100
    if f == 'log': return 'log10(' + x[0] + ')', x[1].f(mp.log10(v), 1 / (v * mp.log(10))), 100
    if f == 'exp': return R.choice(['e^(', 'exp(']) + x[0] + ')', x[1].f(mp.exp(v), mp.exp(v)), 50
    if f == 'sin': return 'sin((' + x[0] + ')°)', x[1].f(mp.sin(v * mp.pi / 180), mp.cos(v * mp.pi / 180) * mp.pi / 180), 100
    if f == 'cos': return 'cos(' + x[0] + ')', x[1].f(mp.cos(v), -mp.sin(v)), 100
    if f == 'abs': return '|' + x[0] + '|', x[1].f(abs(v), mp.sign(v)), 100
    if f == 'neg': return '−' + br(x[0], x[2], 20), x[1].f(-v, -1), 10
    a = R.choice(['2', '1.5', '10']) if f == 'epow' else ''
    if f == 'epow': return a + '^(' + x[0] + ')', x[1].f(mpf(a) ** v, mpf(a) ** v * mp.log(mpf(a))), 50
    y = R.choice(['1.5', '0.5', '4']); return br(x[0], x[2], 60) + '^' + y, x[1].f(v ** mpf(y), mpf(y) * v ** (mpf(y) - 1)), 50
def named():
    """x where x = a ± b, or #1 after a line a ± b: one source, however often it is in it"""
    u = R.choice(list(AT.values())) if R.random() < UNITS else (0, 0, 0); a = atom(u)
    while not a[1].d: a = atom(u)
    x = a[1]; v = x.v; two = tuple(2 * k for k in u)
    L = [('x − x', 0, 0, u), ('x²', v * v, 2 * v, two), ('x × x', v * v, 2 * v, two), ('x + x', 2 * v, 2, u), ('x/x', 1, 0, (0, 0, 0)), ('3·x', 3 * v, 3, u), ('x·x/x', v, 1, u), ('5·x − 2·x', 3 * v, 3, u)]
    if u == (0, 0, 0): L += [('x² − x', v * v - v, 2 * v - 1, u), ('2·x/(x + 1)', 2 * v / (v + 1), 2 / (v + 1) ** 2, u), ('x³/x', v * v, 2 * v, u), ('x·√(x)', v ** mpf('1.5'), mpf('1.5') * mp.sqrt(v), u)]
    t = R.choice(L)
    if R.random() < .5: return t[0].replace('x', '#1'), x.f(t[1], t[2], t[3]), 0, a[0]
    n = R.choice(['x', 'x', 'v', 'k1', 'rate']) # (a name of more than a letter goes to the engine as text)
    return t[0].replace('x', n) + ' where ' + n + ' = ' + a[0], x.f(t[1], t[2], t[3]), 0
out = []
while len(out) < N:
    q = named() if R.random() < NAMES else expr((0, 0, 0) if R.random() > UNITS else R.choice(list(AT.values())), DEEP)
    if q and q[1].d and len(q[0]) < 160: out.append({'t': q[0], 'v': mp.nstr(q[1].v, 20), 'w': mp.nstr(q[1].width(), 20), 'u': q[1].u, 'first': q[3] if len(q) > 3 else ''})
print(json.dumps(out, ensure_ascii=False))
