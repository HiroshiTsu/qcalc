#!/usr/bin/env python3
"""(2.2.2, NG-504, NG-506, NG-507) What the engine makes of powers and roots: expressions are made from a seed (powers of one base and of its negative, a power of a power, sqrt, cbrt,
root, ln, exp, abs and sgn of them, with i in some), simplified by the engine with x unknown, and what it wrote is worked out at points on both sides of 0 and compared with the
expression, whose value is worked out here from its parts (mpmath, 160 digits, principal values; the odd root of a real number is real). The rules for powers hold for a positive base;
one used for a negative or a complex one is found so. Written for fix/engine-powers-221.
  python3 tests/engine/powers.py [engine] [--n 5000] [--seed 1] [--kind real|complex|hyper] [--only 'expression'] [--list] [--silent]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when no answer is wrong and enough were compared.
"""
import json, os, random, re, sys
import mpmath as mp

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from integrals import CMD, args, ask, bars, opt

N, SEED, KIND, ONLY = int(opt('--n', '5000')), int(opt('--seed', '1')), opt('--kind', ''), opt('--only', '')
R = random.Random(SEED)
pick = R.choice
POINTS = ['0.37', '1.23', '2.71', '-0.83', '-2.3']
mp.mp.dps = 160
Q = mp.mpf


class No(Exception):
    """no value here: a division by 0, an even root of a negative number (root(−8, 4) has none in the engine)"""


# ---- a value from the parts of an expression
def real(v):
    """without what is left of a rounding in the imaginary part: −8 + 10^(-40)i is −8, whose root is on one side of the cut"""
    return mp.re(v) if abs(mp.im(v)) <= abs(mp.re(v)) * Q(10) ** -30 else v


def power(b, e):
    b, e = real(b), real(e)
    if b == 0:
        if mp.re(e) > 0:
            return Q(0)
        raise No
    k = mp.re(e)
    if mp.im(e) == 0 and k == mp.floor(k):
        return b ** int(k)
    return mp.exp(e * mp.log(b))


def rootn(v, n):
    v = real(v)
    if mp.im(v) != 0 or (mp.re(v) < 0 and n % 2 == 0):
        raise No
    v = mp.re(v)
    return mp.sign(v) * mp.root(abs(v), n)


def ln(v):
    if v == 0:
        raise No
    return mp.log(real(v))


def over(a, b):
    if b == 0:
        raise No
    return a / b


FUN = {'sqrt': lambda v: power(v, Q(1) / 2), 'cbrt': lambda v: rootn(v, 3), 'ln': ln, 'exp': mp.exp, 'abs': abs, 'sgn': lambda v: over(v, abs(v)) if v != 0 else Q(0), 'sin': mp.sin, 'cos': mp.cos,
       'tan': mp.tan, 'sinh': mp.sinh, 'cosh': mp.cosh, 'tanh': mp.tanh, 'sec': mp.sec, 'csc': mp.csc, 'cot': mp.cot, 'coth': mp.coth, 'sech': mp.sech, 'csch': mp.csch, 're': mp.re, 'im': mp.im, 'conj': mp.conj,
       'arg': mp.arg, 'arctan': mp.atan, 'cis': lambda v: mp.exp(1j * v)}


# ---- a reader of what is written (by this test and by the engine): numbers, x, pi, e, i, + − × / ^, a product with no sign, functions, |…|
def tokens(t):
    t = bars(t)
    for a, b in (('−', '-'), ('×', '*'), ('·', '*'), ('⋅', '*'), ('√', 'sqrt'), ('π', ' pi '), ('ℯ', ' e '), ('**', '^')):
        t = t.replace(a, b)
    t = re.sub('[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+', lambda m: '^(' + m.group().translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹', '-0123456789')) + ')', t)
    names = 'arctan|sqrt|cbrt|root|sinh|cosh|tanh|coth|sech|csch|sin|cos|tan|sec|csc|cot|ln|exp|abs|sgn|conj|arg|cis|re|im|pi|e|i|x'
    out = re.findall(r'\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|%s|[-+*/^(),]' % names, t)
    return out if ''.join(out) == re.sub(r'\s', '', t) else None


def value(t, x):
    """the value of a text at x; None: it cannot be read"""
    T = tokens(t)
    if T is None:
        return None
    k = [0]
    see = lambda: T[k[0]] if k[0] < len(T) else ''

    def take(want=None):
        s = see()
        if not s or (want and s != want):
            raise SyntaxError(t)
        k[0] += 1
        return s

    def total():
        v = product()
        while see() in ('+', '-'):
            v = v + product() if take() == '+' else v - product()
        return v

    def product():
        v = signed()
        while see() and see() not in ('+', '-', ')', ','):
            if see() in ('*', '/'):
                v = v * signed() if take() == '*' else over(v, signed())
            else:
                v = v * raised()
        return v

    def signed():
        if see() == '-':
            take()
            return -signed()
        if see() == '+':
            take()
        return raised()

    def raised():
        b = atom()
        if see() == '^':
            take()
            return power(b, signed())
        return b

    def atom():
        s = take()
        if s == '(':
            v = total()
            take(')')
            return v
        if re.match(r'\d', s):
            return Q(s)
        if s in ('pi', 'e', 'i', 'x'):
            return {'pi': +mp.pi, 'e': +mp.e, 'i': mp.mpc(0, 1), 'x': x}[s]
        if s == 'root':
            take('(')
            v = total()
            take(',')
            n = total()
            take(')')
            return rootn(v, int(n))
        if s in FUN:
            take('(')
            v = total()
            take(')')
            return FUN[s](v)
        raise SyntaxError(t)

    v = total()
    if k[0] != len(T):
        raise SyntaxError(t)
    return v


# ---- expressions
def exponent():
    k = R.random()
    if k < .45:
        return '(%s%d/%d)' % (pick(['', '', '-']), pick([1, 1, 1, 2, 3, 4, 5, 7]), pick([2, 2, 3, 3, 4, 5, 6]))
    if k < .85:
        return pick(['2', '3', '4', '(-1)', '(-2)', '(-3)', '5', '6', '(-4)'])
    return pick(['x', '(2*x)', '(x/2)', '(-x)', '0.7', '(-1.3)', 'pi'])


def base(kind):
    plain = ['x', 'x', 'x', '(2*x)', '(3*x)', '(x+1)', '(1-x)', '(x-1)', '(x^2)', '(x^3)', '(x^2+x)', '(1/x)', '(x/2)', 'abs(x)', 'sin(x)', 'tan(x)', 'cos(x)', '(e^x)', '(-2)', '(-8)', '(-1/2)', '(-1)', '4', '12', 'pi', 'ln(abs(x))', '(x^4)', '(4*x^2)', 'sgn(x)', '(2^x)']
    if kind == 'complex':
        plain = plain[:14] + ['i', '(i*x)', '(x+i)', '(2-i)', '(-i)', '(i*x^2)', '(x-2*i)', '(e^(i*x))', '(1+i*x)', '(-3*i)', '(i/x)']
    return pick(plain)


def piece(b, kind):
    k = R.random()
    s = b if R.random() < .6 else '(-%s)' % b
    if k < .5:
        return '%s^%s' % (s, exponent())
    if k < .62:
        return '(%s^%s)^%s' % (s, exponent(), exponent())
    if k < .72:
        return 'sqrt(%s)' % s
    if k < .77:
        return 'cbrt(%s)' % s
    if k < .84:
        return 'root(%s,%d)' % (s, pick([2, 3, 4, 5, 6]))
    if k < .88:
        return pick(['abs(%s)', 'sgn(%s)']) % s
    if k < .93:
        return 'ln(%s)' % pick(['%s^%s' % (s, exponent()), 'sqrt(%s)' % s, 'root(%s,%d)' % (s, pick([3, 4, 5])), '%s' % s])
    if k < .96:
        return 'exp(%s*ln(%s))' % (exponent(), s)
    return '(%s*%s)^%s' % (s, pick(['x', '(-x)', '2', '(-3)', '(x+1)']), exponent())


def made():
    kind = KIND or pick(['real', 'real', 'real', 'complex', 'hyper'])
    if kind == 'hyper':  # (powers of functions of one argument: tanh(x)^3 cosh(x)^3)
        F, a = pick([['sin', 'cos', 'tan'], ['sinh', 'cosh', 'tanh']]), pick(['x', 'x', '(2*x)', '(-x)'])
        t = ['%s(%s)^%s' % (pick(F), a, pick(['1', '2', '3', '(-1)', '(-2)', '(-3)', '4', '(1/2)'])) for _ in range(pick([2, 2, 3]))]
    else:
        b = base(kind)
        t = [piece(b, kind) for _ in range(pick([1, 2, 2, 2, 3]))]
        if R.random() < .15:
            t.append(piece(base(kind), kind))
    s = t[0]
    for u in t[1:]:
        s += pick(['*', '*', '*', '/', '/', '+', '-'] if kind != 'hyper' else '**/') + u
    if R.random() < .1:
        s = '(%s)^%s' % (s, exponent())
    return s


# always asked: what was wrong before the patch powers
FIXED = ['x^2/sqrt(-x)', 'x^4*(-x)^(-3/2)', 'x^2*(-x)^(-1/3)', '(2*x)^2/sqrt(-2*x)', 'tan(x)^2/sqrt(-tan(x))',  # (NG-506: x^b with the base x, not −x)
         'tanh(x)^3*cosh(x)^3', 'x^3/sqrt(-x)', 'x^(5/2)/x', '(x^2)^(3/2)', 'cbrt(x)^2*x', 'root(x,3)*root(x,5)', 'x^2*sqrt(x)', '(x-1)^2/sqrt(1-x)', 'sqrt(-x)/x',
         '(x^(3/2))^(1/5)+x^(3/2)', '((1/x)^(3/2)-sqrt(-1/x))^4']  # (the factorized form; NG-507: brackets around a denominator −1/x)


def main():
    ex = [ONLY] if ONLY else list(FIXED)
    seen = set(ex)
    while len(ex) < N and not ONLY:
        e = made()
        if 'x' in e.replace('exp', '') and e not in seen:
            seen.add(e)
            ex.append(e)
    opts = [{'angle': 'rad', 'precision': 15, 'base': 10, 'units': 'auto', 'structuring': 'simplify', 'approx': 'exact'},  # (the form = gives, then the one ≈ gives, then a factorized one)
            {'angle': 'rad', 'approx': 'approximate', 'fraction': 'off', 'precision': 40, 'max_decimals': -1, 'base': 10, 'notation': 'auto', 'units': 'optimal', 'complex': 'rect', 'grouping': False},
            {'angle': 'rad', 'precision': 15, 'base': 10, 'units': 'auto', 'structuring': 'factorize', 'approx': 'exact'}]
    reqs, got = [], {}
    for i, e in enumerate(ex):
        for m in (0, 1, 2) if ONLY or i < len(FIXED) or i % 3 == 0 else (0, 1):
            reqs.append({'id': i * 3 + m + 1, 'cmd': 'calc', 'expr': e, 'opts': opts[m], 'timeout': 4000, 'input': True, 'max_chars': 60000})
    for k in range(0, len(reqs), 500):
        got.update(ask(reqs[k:k + 500]))
    wrong, compared, left, silent, same = 0, 0, 0, [], 0
    for r in reqs:
        i, m = divmod(r['id'] - 1, 3)
        j = got.get(r['id'])
        t = str((j or {}).get('result') or '')
        if not j or not j.get('ok') or j.get('timeout') or not t:
            left += 1
            continue
        for form in re.split(r' [=≈] ', re.sub(r'^[=≈] ', '', t)):
            if m == 1 and len(form) > 300:
                continue  # (the terms of a long sum can take each other's digits away: the exact form is compared)
            res = {}
            for p in POINTS:
                x = Q(p)
                try:
                    want = value(ex[i], x)
                except (No, ZeroDivisionError, OverflowError):
                    continue
                try:
                    v = value(form, x)
                except SyntaxError:
                    v = None
                except (No, ZeroDivisionError, OverflowError):
                    # (root(x, 4)² is √x to the engine and has a value below 0; the other way, a value lost, is a fault)
                    if abs(want) > Q(10) ** -30:  # (0^0.83 written as 1 / 0^(−0.83))
                        res[p] = 'none'
                    continue
                if v is None:
                    silent.append((ex[i], form))
                    break
                res[p] = abs(v - want) <= Q(10) ** -(30 if m == 1 else 12 if re.search(r'\d\.\d{9}', form) else 40) * (abs(want) + abs(v) + 1)
            if not res:
                continue
            compared += 1
            if not all(q is True for q in res.values()):
                wrong += 1
                print('NG ', ex[i], '=' if m != 1 else '≈', form[:200], '| wrong at', [p for p, ok in res.items() if ok is not True], 'right at', [p for p, ok in res.items() if ok is True], '(factorized)' if m == 2 else '')
            elif '--list' in args:
                print('   ', ex[i], '=', form[:160])
    if '--silent' in args:
        for e, f in silent:
            print('?? ', e, '=', f[:200])
    print(json.dumps({'seed': SEED, 'expressions': len(ex), 'asked': len(reqs), 'compared': compared, 'wrong': wrong, 'not_read': len(silent), 'no_answer': left}))
    return 0 if not wrong and (ONLY or compared * 10 >= len(reqs) * 6) else 1


if __name__ == '__main__':
    sys.exit(main())
