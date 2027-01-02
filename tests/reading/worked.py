# The values that were worked out for the texts whose answer is another one than in 2.2.0, and 2.2.0 said nothing (NG-326, 2.2.1). No code of the app here:
# an answer, as it is shown, is read by the small reading below. Every unit and every letter is a number of its own, so that units and letters are compared as well.
#   lines in, one JSON each:  { "now": the answer, "old": that of 2.2.0, "calc": what it must be (Python, the names below), "of": 3 for the next line and the memory }
#   lines out: "same" (the same value written another way), "right" (it is calc), "three" (three times), "wrong", or "unread: why"
import sys, os, json, math, re, datetime, calendar, random
import mpmath as M
from mpmath import mp, mpf, mpc
mp.dps = 40
SUP = {c: d for c, d in zip('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', '0123456789-+')}
class No(Exception): pass
rnd = random.Random(220)
LETTERS = {}
def letter(n):
    if n not in LETTERS: LETTERS[n] = mpf(repr(1.2 + rnd.random() * 1.7))
    return LETTERS[n]
# ---- the units: the base ones are numbers of their own
m, g, s, A, K, bit, cd, yen = (letter('unit ' + u) for u in 'm g s A K bit cd yen'.split())
kg = 1000 * g; N = kg * m / s**2; J = N * m; W = J / s; V = W / A; C = A * s; Pa = N / m**2; L = m**3 / 1000; inch = m * mpf('0.0254'); ft = 12 * inch; yd = 3 * ft
MONEY = {'€': yen * mpf('178.5'), '$': yen * mpf('178.5') / mpf('1.1378'), '₹': yen * mpf('178.5') / mpf('109.2095')} # (the rates that the engine has when it starts, as in against-right.json: which of the three an amount is shown in differs from one processor to another)
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'money-rates.json'), encoding='utf8') as f1: RATES = json.load(f1) # (every money: an answer is in the one that was typed, D-226)
MONEY.update({k: yen * mpf('178.5') / mpf(r) for k, r in RATES['rates'].items()}); MONEY.update({k: MONEY[c] for k, c in RATES['signs'].items() if k != '¥'})
MONEY.update({'$': yen * mpf('178.5') / mpf('1.1378'), 'PEN': mpf('19.99') * yen * mpf('178.5') / mpf('1.1378') / mpf('67.9286200653342'), 'AWG': 1000 * yen / mpf('11.3480052371202')})
rad = mpf(1); deg = mp.pi / 180
BASE = {'m': m, 'g': g, 's': s, 'A': A, 'K': K, 'bit': bit, 'B': 8 * bit, 'N': N, 'J': J, 'W': W, 'V': V, 'C': C, 'Pa': Pa, 'Ω': V / A, 'F': C / V, 'H': V * s / A, 'S': A / V, 'T': V * s / m**2, 'Wb': V * s,
 'Hz': 1 / s, 'Bq': 1 / s, 'Gy': J / kg, 'L': L, 'sr': rad**2, 'rad': rad, 't': 1000 * kg, 'P': Pa * s / 10, 'cal_th': mpf('4.184') * J, 'cal_IT': mpf('4.1868') * J, 'cal': mpf('4.184') * J, 'R': letter('unit R'), 'a': 100 * m**2}
ONLY = {'in': inch, 'ft': ft, 'yd': yd, 'mi': 1760 * yd, 'h': 3600 * s, 'd': 86400 * s, 'min': 60 * s, 'ha': 10000 * m**2, 'atm': 101325 * Pa, 'word': letter('unit word'), 'rem': J / kg / 100, 'Sv': J / kg, 'da': 1000 * m**2, 'dd': mpf(15625000) / 41559 * m / 10**6, 'rs': letter('unit rs'), 'ch': 66 * ft, '¥': yen, 'kilobit': 1000 * bit, 'kilobits': 1000 * bit, 'megabits': 1000000 * bit, 'megabit': 1000000 * bit, 'week': 604800 * s, 'weeks': 604800 * s, 'gigabits': 1000000000 * bit, 'gigabit': 1000000000 * bit, 'bits': bit, 'ly': mpf('9460730472580800') * m, 'lb': mpf('0.45359237') * kg, 'oz': mpf('0.45359237') / 16 * kg, 'Å': m / mpf(10)**10, 'bar': 100000 * Pa, 'bars': 100000 * Pa, 'kilobar': 100000000 * Pa, 'eV': mpf('1.602176634e-19') * J,
 'gal': 231 * inch**3, 'liq_qt': 231 * inch**3 / 4, 'liq_pt': 231 * inch**3 / 8, 'fl_oz': 231 * inch**3 / 128, 'floz': 231 * inch**3 / 128, 'hp': mpf('745.69987158227022') * W, 'th': mpf('4186800') * J, 'ph': mpf('10000') * letter('unit lx'), 'lx': letter('unit lx'), 'klx': 1000 * letter('unit lx'), 'gi': mpf('0.11829411825') * L, 'tr': 2 * mp.pi, 'li': 66 * ft / 100, 'cups': 240 * L / 1000, 'acres': mpf('4046.8564224') * m**2, 'acre': mpf('4046.8564224') * m**2, 'rd': mpf('5.0292') * m, 'Ci': mpf(37) * 10**9 / s, 'Bq': 1 / s, 'PS': mpf('735.49875') * W, 'bu': mpf('35.23907016688') * L, 'Ba': Pa / 10, 'R_☉': 695700000 * m, '°R': K * 5 / 9, 'gauss': V * s / m**2 / 10000, '°Ra': K * 5 / 9, 'gr': mpf('0.06479891') * g, 'D': C * m / 299792458 / mpf(10)**21, 'mpg': 1609344 * m / 1000 / (231 * inch**3), 'au': mpf('149597870700') * m, 'section': (mpf(5280) * 1200 / 3937 * m)**2, 'sections': (mpf(5280) * 1200 / 3937 * m)**2, 'pt': inch / 72, 'cc': m**3 / 10**6, 'b': m**2 / mpf(10)**28, 'U': inch * mpf('1.75'), 'a_j': 365.25 * 86400 * s, 'ka': 100000 * m**2, 'months': 365.25 * 7200 * s, 'month': 365.25 * 7200 * s, 'cup': 231 * inch**3 / 16, 'tbsp': 231 * inch**3 / 256, 'R': mpf('0.000258') * A * s / kg}
PRE = dict(zip('Q R Y Z E P T G M k h da d c m μ n p f a z y r q'.split(), [30, 27, 24, 21, 18, 15, 12, 9, 6, 3, 2, 1, -1, -2, -3, -6, -9, -12, -15, -18, -21, -24, -27, -30]))
UNITS = {k: v for k, v in ONLY.items() if v is not None}
for u, v in BASE.items():
    for p, e in PRE.items(): UNITS.setdefault(p + u, v * mpf(10)**e)
for u, v in BASE.items(): UNITS[u] = v
UNITS['ab'] = UNITS['b'] / mpf(10)**18; UNITS['mSv'] = J / kg / 1000; UNITS['μSv'] = J / kg / 10**6; UNITS['kSv'] = 1000 * J / kg
UNITS.update({'year': UNITS['a_j'], 'years': UNITS['a_j'], 'cups': UNITS['cup'], 'deg': deg, 'arcmin': deg / 60, 'arcsec': deg / 3600, 'gra': deg * 9 / 10, 'acres': UNITS['acre'], 'qt': 231 * inch**3 / 4, 'kbar': 100000000 * Pa, 'kilobars': 100000000 * Pa, 'mbar': 100 * Pa, 'millibars': 100 * Pa, 'kSt': m**2 / 10 / s, 'KiB': 8 * 2**10 * bit, 'MiB': 8 * 2**20 * bit, 'GiB': 8 * 2**30 * bit, 'TiB': 8 * 2**40 * bit})
UNITS['km/h'] = 1000 * m / (3600 * s); UNITS['St'] = m**2 / s / 10000; UNITS['bars'] = 100000 * Pa; UNITS['mol'] = letter('unit mol'); UNITS['kmol'] = 1000 * UNITS['mol']
for p1, e1 in (('k', 3), ('M', 6), ('G', 9)): UNITS.setdefault(p1 + 'eV', UNITS['eV'] * mpf(10)**e1)
PSI = UNITS['lb'] * mpf('9.80665') * m / s**2 / inch**2
MONEY.setdefault('zł', mpf('40.8187') * yen); UNITS['mmin'] = 60 * s / 1000; UNITS['npsi'] = PSI / 10**9; UNITS['μb'] = UNITS['b'] / 10**6
fact = lambda v: M.gamma(v + 1)
psi = lambda v: M.digamma(v)
FN = {'ln': M.log, 'floor': M.floor, 'li': M.li, 'Ei': M.ei, 'sin': M.sin, 'cos': M.cos, 'tan': M.tan, 'artanh': M.atanh, 'arcosh': M.acosh, 'arsinh': M.asinh, 'Ci': M.ci, 'arctan': M.atan, 'factorial': fact, 'digamma': psi, 'zeta': M.zeta, 'gamma': M.gamma, 'arcsin': lambda v: M.asin(M.mpc(v)), 'besselj': M.besselj, 'cbrt': M.cbrt, 'sgn': M.sign, 'trigamma': lambda v: M.psi(1, v), 'mod': lambda a, b: a - b * M.floor(a / b),
 'rem': lambda a, b: a - b * (M.floor(a / b) if a / b >= 0 else M.ceil(a / b)), 'root': lambda a, n: a ** (1 / n), 'interval': lambda a, b: ('±', (a + b) / 2, abs(b - a) / 2), 'diff': None}
def isv(v): return isinstance(v, list)
def pm(v): return isinstance(v, tuple) and v[0] == '±'
def each(f, a, b):
    if isv(a) and isv(b):
        if len(a) != len(b): raise No('rows')
        return [each(f, p, q) for p, q in zip(a, b)]
    if isv(a): return [each(f, p, b) for p in a]
    if isv(b): return [each(f, a, q) for q in b]
    return f(a, b)
def mul(a, b):
    if pm(a) or pm(b):
        a = a if pm(a) else ('±', a, mpf(0)); b = b if pm(b) else ('±', b, mpf(0))
        return ('±', a[1] * b[1], abs(a[1] * b[2]) + abs(a[2] * b[1]))
    return a * b
def add(a, b, k=1):
    if pm(a) or pm(b):
        a = a if pm(a) else ('±', a, mpf(0)); b = b if pm(b) else ('±', b, mpf(0))
        return ('±', a[1] + k * b[1], abs(a[2]) + abs(b[2]))
    return a + k * b
def word(w):
    if w in UNITS: return UNITS[w]
    if w == 'π': return mp.pi
    if w == 'e': return mp.e
    if w == 'i': return mpc(0, 1)
    if len(w) == 1: return letter(w)
    # (letters side by side: 5x aC has a space, nx has none)
    for k in range(1, len(w)):
        if w[k:] in UNITS and len(w[:k]) == 1: return word(w[:k]) * UNITS[w[k:]]
    v = mpf(1)
    for c in w: v = v * word(c)
    return v
class Shown:
    def __init__(z, t): z.t = t; z.i = 0; z.bars = 0; z.unit = 0
    def at(z, k=0): return z.t[z.i + k] if z.i + k < len(z.t) else ''
    def sp(z):
        while z.at() in (' ', '\u202f', '\u2009', '\u00a0') and z.at(): z.i += 1
    def gap(z): return bool(re.match(r'  +', z.t[z.i:]))
    def need(z, c):
        z.sp()
        if z.at() != c: raise No('%s at %d of %s' % (c, z.i, z.t[:60]))
        z.i += 1
    def all(z):
        v = z.sum(); z.sp()
        if z.i < len(z.t): raise No('the rest: ' + z.t[z.i:][:40])
        return v
    def sum(z):
        v = z.term()
        while True:
            if z.gap(): return v
            k = z.i; z.sp()
            c = z.at()
            if c and c in '+-−': z.i += 1; q = z.term(); v = each(lambda a, b: add(a, b, 1 if c == '+' else -1), v, q)
            elif c == '±': z.i += 1; q = z.term(); v = z.width(v, q)
            else: z.i = k; return v
    def width(z, v, q):
        if isv(v) or isv(q): raise No('± of a row')
        return ('±', v[1], v[2] + abs(q)) if pm(v) else ('±', v, abs(q))
    def term(z):
        z.sp(); neg = 1
        while z.at() and z.at() in '-−+':
            if z.at() != '+': neg = -neg
            z.i += 1; z.sp()
        v = z.side()
        while True:
            if z.gap(): break
            k = z.i; z.sp(); c = z.at()
            if c and c in '×·*': z.i += 1; q = z.side(); v = each(mul, v, q)
            elif c == '/': z.i += 1; q = z.side(); v = each(lambda a, b: mul(a, 1 / b) if not pm(b) else mul(a, ('±', 1 / b[1], abs(b[2] / b[1] ** 2))), v, q)
            else: z.i = k; break
        return each(mul, v, mpf(neg)) if neg < 0 else v
    def side(z):
        v = z.power()
        while True:
            if z.gap(): return v
            k = z.i; z.sp(); c = z.at()
            # (9.000±0.010 m: the unit is of both)
            m1 = re.match(r'±([\d.]+(?:E[−-]?\d+)?)(?!\d)', z.t[z.i:])
            if m1 and not isv(v): z.i += m1.end(); v = z.width(v, mpf(m1[1].replace('−', '-'))); continue
            if c and (c.isalpha() or c in '([\'"°√¥€$₹' or (c == '|' and not z.bars)) and not (re.match(r'(?:and|or)\b', z.t[z.i:])):
                q = z.power(); v = each(mul, v, q)
            else: z.i = k; return v
    def power(z):
        v = z.atom()
        while True:
            if z.at() == '%' and not isv(v): z.i += 1; v = mul(v, mpf(1) / 100); continue # ((25/2)%: a percentage as it is shown)
            m1 = re.match('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+', z.t[z.i:])
            if m1: z.i += m1.end(); e = mpf(''.join(SUP[c] for c in m1[0]))
            elif z.at() == '^':
                z.i += 1; neg = 1
                if z.at() in ('−', '-'): neg = -1; z.i += 1
                e = neg * z.power()
            else: return v
            if pm(v) or pm(e): raise No('a power of ±')
            v = each(lambda a, b: a ** b, v, e)
    def atom(z):
        z.sp(); c = z.at()
        m1 = re.match(r'\d+(?:\.\d+)?(?:E[−-]?\d+)?', z.t[z.i:])
        if m1: z.i += m1.end(); return mpf(m1[0].replace('−', '-'))
        if c == '∞': z.i += 1; return mp.inf
        if z.t[z.i:z.i + 4] == '(+∞)': z.i += 4; return mp.inf
        if c == '√': z.i += 1; return M.sqrt(z.atom())
        if z.t[z.i:z.i + 2] in ('°C', '°F', '°R'): z.i += 2 + (z.t[z.i + 2:z.i + 3] == 'a'); return K if 'C' in z.t[z.i - 2:z.i] else K * 5 / 9 # (15 °C/min: of the degrees)
        if c == '°': z.i += 1; return deg
        if c == '¥': z.i += 1; return yen * (z.atom() if re.match(r'[\d(]', z.at()) else 1)
        if c and c != '¥' and c in RATES['signs']: z.i += 1; return MONEY[c] * (z.atom() if re.match(r'[\d(]', z.at()) else 1)
        if c == '|':
            z.i += 1; z.bars += 1; v = z.sum(); z.need('|'); z.bars -= 1; return abs(v)
        if c in ('"', "'"):
            k = z.t.find(c, z.i + 1)
            if k < 0: raise No('a quote')
            w = z.t[z.i + 1:k]; z.i = k + 1; return letter(w)
        if c == '(':
            b = z.bars; z.bars = 0; z.i += 1; v = [z.sum()]; z.sp()
            while z.at() == ',': z.i += 1; v.append(z.sum()); z.sp()
            z.need(')'); z.bars = b; return v if len(v) > 1 else v[0]
        if c == '[':
            z.i += 1; rows = [[]]
            while True:
                rows[-1].append(z.sum()); g0 = z.gap(); z.sp()
                if z.at() == ']': z.i += 1; break
                if z.at() == ';': z.i += 1; rows.append([]); continue
                if not g0: raise No('in a row: ' + z.t[z.i:][:30])
            return rows if len(rows) > 1 else rows[0]
        m1 = re.match(r'[a-zA-Zμ]?cal_(?:th|IT)|a_j|R_☉|liq_qt|liq_pt|fl_oz|[^\W\d_⁰¹²³⁴⁵⁶⁷⁸⁹]+', z.t[z.i:])
        if not m1: raise No('%r at %d of %s' % (c, z.i, z.t[:60]))
        w = m1[0]
        if w in FN and z.t[z.i + len(w):z.i + len(w) + 1] == '(':
            z.i += len(w); a = z.atom()
            if FN[w] is None: raise No(w)
            return FN[w](*a) if isv(a) else FN[w](a)
        z.i += len(w)
        if w not in UNITS and len(w) > 1 and z.at() in SUP and z.at(): z.i -= 1; w = w[:-1] # (xy² is x · y²)
        if w in MONEY: z.i += z.at() == ' ' and z.t[z.i + 1:z.i + 2].isdigit(); return MONEY[w] * (z.atom() if z.at().isdigit() else 1) # (CAD 5)
        return word(w)
def last(t):
    t = re.sub(r' {2}\{.*$', '', t.strip())
    if t in ('true', 'false'): return t
    if re.fullmatch(r'"[^"]*"', t): return t
    t = re.sub(r'diff\(digamma\(([^()]*)\)\)', r'trigamma(\1)', t)
    d = 0; k = 0; cut = 0
    for k, c in enumerate(t):
        if c in '([': d += 1
        elif c in ')]': d -= 1
        elif d == 0 and re.match(r' [=≈] ', t[k:k + 3]): cut = k + 3
    # (x = 3 is an equation, 1/2 = 0.5 the same number two times)
    if cut and t[cut - 2] == '=' and re.fullmatch(r"'?[^\W\d]'?", t[:cut - 3].strip()) and t[0] not in 'eπi': raise No('an equation')
    return t[cut:]
def shown(t):
    t = re.sub(r'([¥$€£₩₹])([\d.]+(?:E[−-]?\d+)?)±([\d.]+(?:E[−-]?\d+)?)', r'(\2±\3) \1', last(t)) # (¥15688±785: the money is of both, ER-11)
    c = re.fullmatch(r'(−?[\d.]+) °([CF])', t) # (a temperature: 23 °F is −5 °C)
    if c: v = mpf(c[1].replace('−', '-')); return (v + mpf('273.15') if c[2] == 'C' else (v + mpf('459.67')) * 5 / 9) * K
    return t if t in ('true', 'false') or t.startswith('"') and t.endswith('"') and t.count('"') == 2 else Shown(t).all()
def close(a, b, eps=mpf('1e-9')):
    if isinstance(a, str) or isinstance(b, str): return a == b
    if isv(a) or isv(b): return isv(a) and isv(b) and len(a) == len(b) and all(close(p, q, eps) for p, q in zip(a, b))
    if pm(a) != pm(b): # (58033±0.00000000008 and 58033.000000000: a width under the digits that are kept)
        p, v = (a, b) if pm(a) else (b, a); return abs(p[2]) <= mpf('1e-13') * abs(p[1]) and abs(p[1] - v) <= abs(p[2]) + mpf('1e-14') * abs(v)
    if pm(a): return abs(a[1] - b[1]) <= max(eps * abs(b[1]), mpf('0.05') * abs(b[2])) and abs(a[2] - b[2]) <= mpf('0.05') * abs(b[2]) # (shown with two digits of the width)
    if a == b: return True
    if M.isinf(a) or M.isinf(b) or M.isnan(a) or M.isnan(b): return False
    return abs(a - b) <= eps * max(abs(a), abs(b))
# three times the answer: within the width that is shown, or the digits that are
def digits(t):
    w = re.match(r'−?[\d.]+', t)
    if not w: return None
    d = w[0].split('.'); return len(re.sub(r'^[−0]+', '', ''.join(d))) if len(d) > 1 else len(re.sub(r'0+$', '', d[0].lstrip('−')))
def three(t, a, now, few=None):
    a3 = each(mul, now, mpf(3)); loose = mpf(10) ** (1 - (few or 99)) * mpf('0.6') # (8.27 is all that was shown)
    def ok(p, q):
        if isv(p) or isv(q): return isv(p) and isv(q) and len(p) == len(q) and all(ok(u, v) for u, v in zip(p, q))
        if pm(p):
            c = q[1] if pm(q) else q; e = q[2] if pm(q) else 0
            # (a width of more than the last digit that was shown, times three, says less than is known: NG-324, 1E600000 as ±50 %)
            return abs(p[1] - c) <= abs(p[2]) + abs(c) * loose and abs(p[2]) <= max(mpf(4) * abs(e), mpf('0.05') * abs(c), mpf('1e-30'))
        c = q[1] if pm(q) else q; n = digits(t)
        return close(p, c) or (n is not None and abs(p - c) <= mpf('0.6') * mpf(10) ** (M.floor(M.log10(abs(c / (p / shown_number(t))))) + 1 - n) * abs(p / shown_number(t)))
    return ok(a, a3)
def shown_number(t): return mpf(re.match(r'−?[\d.]+(?:E−?\d+)?', t)[0].replace('−', '-'))
# ---- for calc: dates and money, by their definitions
def D(y, mo, d): return datetime.date(int(y), int(mo), int(d))
def months(d, n):
    n = int(n); k = d.year * 12 + d.month - 1 + n; y, mo = divmod(k, 12)
    return datetime.date(y, mo + 1, min(d.day, calendar.monthrange(y, mo + 1)[1]))
def iso(d): return '"' + d.isoformat() + '"'
def ymd(a, b):
    n = (b.year - a.year) * 12 + b.month - a.month
    while months(a, n) > b: n -= 1
    return [mpf(n // 12), mpf(n % 12), mpf((b - months(a, n)).days)]
def coupons(settle, matures, a_year):   # the coupons after the settlement, up to the end (they are counted back from it; the end of a month stays the end)
    a_year = int(a_year); n = 0; end = matures.day == calendar.monthrange(matures.year, matures.month)[1]
    while True:
        d = months(matures, -n * 12 // a_year)
        if end: d = d.replace(day=calendar.monthrange(d.year, d.month)[1])
        if d <= settle: return mpf(n)
        n += 1
def loan(rate, per, n, pv, fv=0, start=0):  # the payment, the interest and the rest of each period, one after the other
    per = int(per); start = int(start); r = mpf(rate); q = (1 + r) ** n; pay = -(pv * q + fv) * r / (q - 1) / (1 + r if start else 1); owed = mpf(pv)
    for k in range(1, per + 1):
        if start: i = mpf(0) if k == 1 else owed * r; owed = owed + i + pay
        else: i = owed * r; owed = owed + i + pay
    return pay, -i, pay + i
x, y, z, t, n, Cc, k, a_ = (letter(c) for c in 'x y z t n C k a'.split())
def up(a, b): return range(int(a), int(b))
def gcd(a, b): return mpf(math.gcd(int(a), int(b)))
def diff2(f, v): return M.diff(f, v, 2)
def interest(*a): return loan(*a)[1]
def principal(*a): return loan(*a)[2]
def binomcum(k, trials, p): return sum((M.binomial(trials, j) * p**j * (1 - p)**(trials - j) for j in range(0, min(int(k), int(trials)) + 1)), mpf(0))
NAMES = dict(globals())
NAMES.update({u: v for u, v in UNITS.items() if re.fullmatch(r'[A-Za-zΩμ]+', u) and u not in ('months', 'x', 'y', 'z', 't', 'n', 'a', 'D', 'F', 'M', 'in', 'letter', 'k', 'e')})
NAMES.update(BTC=MONEY['€'] * mpf('73439.7'), USD=MONEY['$'], EUR=MONEY['€'], INR=MONEY['₹'], deg=deg, cup=UNITS['cup'], pi=mp.pi, e=mp.e, i=mpc(0, 1), sqrt=M.sqrt, ln=M.log, sin=M.sin, cos=M.cos, log=lambda v, b: M.log(v) / M.log(b), q=mpf, pmv=lambda a, b: ('±', mpf(a) if not isinstance(a, mpf) else a, mpf(b)), are=100 * m**2, tonne=1000 * kg, farad=C / V, C=A * s, coulomb=A * s, var=letter, c0=299792458 * m / s, true='true', false='false')
UNITS['C'] = A * s
# the C of an integral: 2C is two times a constant, any constant
def antiderivative(text, of, by):
    # the answer, differentiated by the letter, is what was integrated
    v = NAMES[by]
    def f(p):
        old = LETTERS[by]; LETTERS[by] = p
        try: return Shown(last(text)).all()
        finally: LETTERS[by] = old
    return M.diff(f, v), of
def check(q):
    if q.get('calc'):
        c = q['calc']
        if c.startswith('d/d'):
            by, of = c[3], c.split(':', 1)[1]
            a, b = antiderivative(q['now'], ev(of), by)
            return 'right' if close(a, b, mpf('1e-9')) else 'wrong: the derivative is %s, not %s' % (M.nstr(a, 12), M.nstr(b, 12))
        if c.startswith('T('):
            want = eval(c, {'T': str}); return 'right' if want == q['now'] else 'wrong: %s, not %s' % (q['now'], want)
        want = ev(c); got = shown(q['now'])
        return 'right' if close(got, want) or money_near(q['now'], got, want) else 'wrong: %s, not %s' % (show(got), show(want))
    if q.get('of'):
        # (three times 5 °C is 15 °C: of the degrees that are shown, not of the kelvins)
        w = [re.fullmatch(r'(−?[\d.]+) °([CF])', last(k)) for k in (q['now'], q['of'])]
        if all(w):
            v = [mpf(k[1].replace('−', '-')) if k[2] == 'C' else (mpf(k[1].replace('−', '-')) - 32) / mpf('1.8') for k in w]
            f = [c * mpf('1.8') + 32 for c in v] # (30 °F: 90 °F)
            return 'three' if abs(v[0] - 3 * v[1]) < mpf('1e-9') or abs(f[0] - 3 * f[1]) < mpf('1e-9') else 'wrong: %s °C, not three times %s' % (show(v[0]), show(v[1]))
        if money_near(q['now'], shown(q['now']), each(mul, shown(q['of']), mpf(3)), 4, 6): return 'three' # (the answer and three times it, each to its last decimal)
        return 'three' if three(q['now'], shown(q['now']), shown(q['of']), digits(last(q['of'])) if '±' not in q['of'] and '.' in last(q['of']) else None) else 'wrong: not three times'
    def same():
        a, b = shown(q['now']), shown(q['old'])
        return close(a, b) or money_near(q['now'], a, b) or money_near(q['old'], b, a) # (AWG 12, and ¥1057.4546 in 2.2.0)
    if re.fullmatch(r'[a-z] = ' + re.escape(q['old']), q['now']) and '=' not in q['old'] or same(): return 'same' # (x = 5 ft to cm: x = 152.4 cm, and 152.4 cm in 2.2.0)
    kept = dict(MONEY); third = [c for r in RATES['third']['money'] for c in r.split()] # (TWD 250 and ¥1241.1797: both by the third source of the rates)
    MONEY.update({c: kept['EUR'] / mpf(RATES['rates'][c]) * mpf(RATES['third']['times']) for c in third}); MONEY.update({k: MONEY[c] for k, c in RATES['signs'].items() if c in third})
    try: return 'same' if same() else 'another'
    finally: MONEY.update(kept)
# (money for an hour or a kilogram is shown with four decimals since 2.3.2, 1882.5804 ¥/h: the same value within half of the last of them, and no wider: the number has to begin the answer)
def money_near(t, a, b, times=1, few=3):
    if isv(a) and isv(b) and re.fullmatch(r'\[[^\[\]]*\]', last(t)): # ([$10  $12])
        l = re.split(r' {2}|, ', last(t)[1:-1]); return len(l) == len(a) == len(b) and all(money_near(x, p, r, times, few) for x, p, r in zip(l, a, b))
    m1 = re.fullmatch(r'−?(?:[¥€$₹] ?)?−?([\d.]+)(±[\d.E−]+)?( ?[¥€$₹]|[A-Z]{3}).*', last(t)) or re.fullmatch(r'−?[¥€$₹] ?−?([\d.]+)(±[\d.E−]+)?', last(t))
    if not m1: return False
    c, d = (a[1] if pm(a) else a), (b[1] if pm(b) else b)
    if isv(c) or isv(d) or isinstance(c, str) or isinstance(d, str): return False
    places = len(m1[1].split('.')[1]) if '.' in m1[1] else 4 if len(m1[1]) < 7 else 0 # (¥1000 is 1000.0000)
    return bool(mpf(m1[1])) and len(m1[1].replace('.', '').lstrip('0')) >= few and abs(c - d) <= abs(c) / mpf(m1[1]) * mpf('0.51') * times * mpf(10) ** -places
def show(v): return M.nstr(v, 15) if not isinstance(v, (str, list, tuple)) else v if isinstance(v, str) else '[' + ', '.join(show(w) if w != '±' else w for w in v) + ']'
def ev(c):
    # (whole and decimal numbers in calc are exact)
    c = re.sub(r"(?<![\w.'\"])(\d+\.\d+|\d+)(?:[eE]([+-]?\d+))?(?![\w.'\"])", lambda k: "q('%s')" % k[0], c)
    v = eval(c, dict(NAMES))
    return iso(v) if isinstance(v, datetime.date) else list(v) if isinstance(v, list) else v
if __name__ == '__main__':
    for l in sys.stdin:
        if not l.strip(): continue
        q = json.loads(l)
        try: r = check(q)
        except No as e: r = 'unread: ' + str(e)
        except Exception as e: r = 'unread: %s %s' % (type(e).__name__, str(e)[:120])
        print(json.dumps(r, ensure_ascii=False)); sys.stdout.flush()
