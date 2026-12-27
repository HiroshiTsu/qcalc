# QCalc (fix/more-4g-231): random values under random settings of the display (digits, decimal places, exponent, fractions, exact or approximate, base, grouping, decimal sign) and what is shown, to the last digit.
#   python3 tests/ui/shown-random.py 1 > l.json; BASE=… node tests/ui/shown-random.js l.json | python3 tests/ui/shown-random.py check        Not a test of the full run.
import sys, json, random, re
from fractions import Fraction as F
import mpmath as mp
mp.mp.dps = 120
BASE = 'base' in sys.argv   # the settings with the results in base 16, 2, 8 or 12
def make(seed):
    R = random.Random(seed); out = []
    dg = lambda n: str(R.randint(1, 9)) + ''.join(str(R.randint(0, 9)) for _ in range(n - 1))
    def value():
        k = R.randrange(12)
        if BASE and k in (1, 5, 8): a = str(R.randint(0, 9999)) + '.' + str(R.randint(1, 999)); return a, "F('%s')" % a
        if k == 0: a = dg(R.randint(1, 40)); return a, a
        if k == 1: a = str(R.randint(0, 9999)) + '.' + dg(R.randint(1, 20)); return a, "F('%s')" % a
        if k == 2: a, b = R.randint(1, 9999), R.randint(2, 999); return '%d/%d' % (a, b), 'F(%d,%d)' % (a, b)
        if k == 3: a = R.randint(2, 999); return 'sqrt(%d)' % a, 'mp.sqrt(%d)' % a
        if k == 4: a, b = R.randint(1, 99), R.randint(2, 60); return '%d^%d' % (a, b), '%d**%d' % (a, b)
        if k == 5: a, b = dg(R.randint(1, 6)), R.randint(1, 60); return '%s × 10^−%d' % (a, b), 'F(%s,10**%d)' % (a, b)
        if k == 6: a = R.randint(1, 400); return 'e^%d' % a, 'mp.exp(%d)' % a
        if k == 7: a = R.randint(2, 99999); return 'ln(%d)' % a, 'mp.log(%d)' % a
        if k == 8: n = R.randint(1, 25); return '9' * n + '.' + '9' * R.randint(1, 20), None
        if k == 9: a, b = R.randint(1, 99), R.randint(1, 99); return 'π × %d/%d' % (a, b), 'mp.pi*%d/%d' % (a, b)
        if k == 10: a, b = R.randint(1, 999), R.choice([2, 4, 5, 8, 16, 25, 125, 1000]); return '%d/%d' % (a, b), 'F(%d,%d)' % (a, b)
        a = R.randint(2, 60); return '1/%d!' % a, 'F(1,math.factorial(%d))' % a
    for i in range(12):
        st = {'precision': R.choice([2, 3, 5, 8, 10, 12, 15, 20, 30, 50]), 'max_decimals': R.choice([-1, -1, -1, 0, 2, 4, 6, 10]), 'notation': R.choice(['auto', 'auto', 'sci', 'eng', 'pure', 'none']), 'fraction': R.choice(['auto', 'auto', 'decimal', 'exact', 'fraction', 'combined']), 'approx': R.choice(['auto', 'auto', 'exact', 'approx']), 'grouping': R.choice([True, False]), 'numfmt': R.choice(['dot', 'dot', 'comma', 'space'])}
        if BASE: st.update(base=R.choice([16, 2, 8, 12, 12, 12]), notation='auto', approx=R.choice(['auto', 'approx']), fraction=R.choice(['auto', 'decimal']))
        v = []
        for j in range(24):
            t, p = value(); p = p or "F('%s')" % t
            if R.random() < 0.25: t, p = '−' + t if not re.search(r'[/^×!]', t) else '−(' + t + ')', '-(' + p + ')'
            v.append({'t': t, 'py': p})
        out.append({'st': st, 'v': v})
    return out
if 'check' not in sys.argv: print(json.dumps(make(int(sys.argv[1])))); sys.exit()
import math
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
mpf = lambda x: mp.mpf(x.numerator) / x.denominator if isinstance(x, F) else mp.mpf(x)
def num(t, comma):
    """(value, unit of the last digit or 0 for a form)"""
    t = t.replace('\u2212', '-').strip(); t = re.sub(r'(?<=\d)[\s\u202f\u00a0\u2009](?=\d)', '', t)
    if comma: t = t.replace('.', '').replace(',', '.')
    else: t = re.sub(r'(?<=\d),(?=\d)', '', t)
    t = re.sub(r'\s*×\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', lambda m: 'E' + m.group(1).translate(SUP), t); t = re.sub(r'\s*×\s*10\^\(?(-?\d+)\)?', r'E\1', t)
    m = re.fullmatch(r'(-?)(\d+(?:\.\d+)?)(?:E(-?\d+))?', t)
    if m: e = F(10) ** int(m.group(3) or 0); z = len(m.group(2)) - len(m.group(2).rstrip('0')) if '.' not in m.group(2) and not m.group(3) else 0; v = F(m.group(2)) * e; return (-v if m.group(1) else v), F(1, 10 ** len(m.group(2).partition('.')[2])) * e * 10 ** z   # (Exponential notation: Never: the zeros that fill up a large approximate number are no digits of it)
    t = re.sub(r'(\d)(?=[π√])', r'\1×', t); u = re.sub(r'√\(([^()]*(?:\([^()]*\))?[^()]*)\)|√(\d+)', lambda m: 'S(%s)' % (m.group(1) or m.group(2)), t); u = re.sub(r'(\d+(?:\.\d+)?)E(-?\d+)', r"(F('\1')*F(10)**(\2))", u); u = re.sub(r"(?<![\w.'(*])(\d+(?:\.\d+)?)(?![\w.'])", r"F('\1')", u)
    u = re.sub(r'√\(([^()]*(?:\([^()]*\))?[^()]*)\)|√(\d+)', lambda m: 'S(%s)' % (m.group(1) or m.group(2)), u).replace('sqrt(', 'S(').replace('π', 'P()').replace('×', '*').replace('^', '**').replace('·', '*'); u = re.sub(r'\bln\(', 'L(', u); u = re.sub(r'\be\b', 'N()', u); u = re.sub(r'(?<=[)\d])\s+(?=[PSLN(])', '*', u)
    class M:
        def __init__(s, v): s.v = v
        def __add__(s, o): return M(s.v + g(o))
        __radd__ = __add__
        def __sub__(s, o): return M(s.v - g(o))
        def __rsub__(s, o): return M(g(o) - s.v)
        def __mul__(s, o): return M(s.v * g(o))
        __rmul__ = __mul__
        def __truediv__(s, o): return M(s.v / g(o))
        def __rtruediv__(s, o): return M(g(o) / s.v)
        def __pow__(s, o): return M(s.v ** g(o))
        def __rpow__(s, o): return M(g(o) ** s.v)
        def __neg__(s): return M(-s.v)
    g = lambda o: o.v if isinstance(o, M) else mpf(o)
    r = eval(u, {'F': F, 'S': lambda x: M(mp.sqrt(g(x))), 'P': lambda: M(mp.pi), 'L': lambda x: M(mp.log(g(x))), 'N': lambda: M(mp.e)}); return (r.v if isinstance(r, M) else F(r)), 0
def based(t, b, want):
    """a result in base b: (value, unit of the last digit); the binary of a negative whole number is its two's complement"""
    t = re.sub(r'[\s\u202f\u00a0]', '', t.replace('\u2212', '-')).replace('0x', '').replace(',', '.'); neg = t.startswith('-'); w, _, d = t.lstrip('-').partition('.')
    if re.search('[^0-9A-F.]', w + d): raise ValueError('digits')
    v = F(int(w + d, b), b ** len(d)); u = F(1, b ** len(d)); z = len(w) - len(w.rstrip('0')) if not d else 0
    if b == 2 and not neg and want < 0 and not d and w[0] == '1': v -= 2 ** len(w)
    return (-v if neg else v), u * b ** z
n = bad = 0
for l in sys.stdin:
    o = json.loads(l)
    if 'note' in o: print('NOTE', o); bad += 1; continue
    n += 1; want = eval(o['py']); exact = isinstance(want, (int, F)); why = []; full = re.sub(r' (?:times 10 to the power of −?\d+|× 10 の −?\d+ 乗)', '', (o['full'] or '').replace('\u202f', ' ')); comma = o['st']['numfmt'] != 'dot'
    if not full: why.append('no answer: ' + o['msg'])
    bits = re.split(r'\s*([=≈])\s*', full)[1:]
    for s, x in zip(bits[::2], bits[1::2]):
        try: v, u = based(x, o['st']['base'], want) if o['st'].get('base', 10) != 10 else num(x, comma)
        except Exception as e: why.append('not read %r %s' % (x, repr(e)[:80])); continue
        d = abs(mpf(v) - mpf(want))
        if s == '=': 
            if (exact and isinstance(v, (int, F)) and v != want) or (not (exact and isinstance(v, (int, F))) and d > abs(mpf(want)) * mp.mpf('1e-100')): why.append('"=" is not equal: ' + x)
        elif d > mpf(u) * mp.mpf('0.5000001') or not u: why.append('%s "≈" off by %s of the last digit: %s, it is %s' % ('FAR' if d >= mpf(u) else 'HALF', mp.nstr(d / mpf(u), 4) if u else '?', x, mp.nstr(mpf(want), 60)))
        if s == '≈' and exact and v == want: why.append('"≈" though equal: ' + x)
    if why: bad += 1; print('*', o['t'], '|', full, '|', why, '|', {k: v for k, v in o['st'].items()}, o['msg'][:80])
print(json.dumps({'asked': n, 'wrong': bad})); sys.exit(1 if bad else 0)
