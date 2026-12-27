# The lines of sums-random.js worked out here with fractions and mpmath: the sum and the average shown are the value, exactly after "=", to one unit of the last digit after "≈".
import sys, json, re
from fractions import Fraction as F
import mpmath as mp
mp.mp.dps = 80
COMMA = 'comma' in sys.argv[1:]   # the decimal comma: 1.234,5
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
UNIT = {'km': 1000, 'm': 1, 'cm': F(1, 100), 'mm': F(1, 1000), 'µm': F(1, 10**6), 'kg': 1000, 'g': 1, 'mg': F(1, 1000), 't': 10**6, 'µg': F(1, 10**6), 'h': 3600, 'min': 60, 's': 1, 'd': 86400, 'ms': F(1, 1000), 'Mm': 10**6}
def mpf(x): return mp.mpf(x.numerator) / x.denominator if isinstance(x, F) else mp.mpf(x)
def read(t):
    """(value, one unit of the last digit) of the last form shown"""
    t = re.split(r'¦', t)[-1]; about = '≈' in t; t = re.split(r'[=≈]', re.sub(r'(?<=[⁰¹²³⁴⁵⁶⁷⁸⁹])[^⁰¹²³⁴⁵⁶⁷⁸⁹].*$', '', t))[-1]
    t = t.replace('.', '').replace(',', '.') if COMMA else t; t = t.replace('\u2212', '-').replace('¥', ''); t = re.sub(r'\s*×\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', lambda m: 'E' + m.group(1).translate(SUP), t); t = re.sub(r'(?<=\d)[\s\u202f\u00a0,](?=\d)', '', t); t = re.sub(r'\u200b', '', t)
    tot, ulp, at = F(0), F(0), 0; t = t.strip()
    if re.search(r'√|π', t): return eval(re.sub(r'√\(([^()]*)\)|√(\d+)', lambda m: 'mp.sqrt(%s)' % (m.group(1) or m.group(2)), t).replace('π', '*mp.pi').replace('×', '*').replace('(*', '(').lstrip('*').replace('+ *', '+ ').replace('* *', '*')), 0, about
    for m in re.finditer(r'([+-]?)\s*(-?\d+(?:\.\d+)?)(?:/(\d+))?(?:E(-?\d+))?\s*([A-Za-zµ]+)?\s*', t):
        if m.start() != at: raise ValueError('unread ' + t[at:])
        at = m.end(); u = UNIT[m.group(5)] if m.group(5) else 1; e = F(10) ** int(m.group(4) or 0); v = F(m.group(2)) / int(m.group(3) or 1) * e * u; tot += -v if m.group(1) == '-' else v; ulp = F(1, 10 ** len(m.group(2).partition('.')[2])) * e * u
    if at != len(t) or not t: raise ValueError('unread ' + t[at:])
    return tot, ulp, about
n = bad = refused = 0
for l in sys.stdin:
    o = json.loads(l)
    if 'note' in o: print('NOTE', o); bad += 'errors' in o['note']; continue
    b = o['bar']; n += 1; why = []
    if b['n'] != len(o['t']): why.append('chosen %d of %d' % (b['n'], len(o['t'])))
    if len(o['kinds']) > 1:
        if b['sum']: why.append('kinds that do not match added up')
        refused += 1
    elif b['sum'] is None:
        refused += 1; print('REFUSED', o['kinds'], o['shown'][:6], b['warn'][:160])
    else:
        v = [eval(p) for p in o['py']]; exact = all(isinstance(x, (int, F)) for x in v); S = sum(v) if exact else mp.fsum(mpf(x) if isinstance(x, (int, F)) else x for x in v)
        for name, want in (('sum', S), ('avg', (F(S) if exact else S) / len(v))):
            if b[name] is None: why.append('no ' + name + ' ' + b['warn'][:120]); continue
            try: got, ulp, about = read(b[name])
            except Exception as e: why.append('%s %r not read: %r' % (name, b[name], e)); continue
            d = abs(mpf(got) - mpf(want))
            if (d > mpf(ulp) * mp.mpf('1.0001') + abs(mpf(want)) * mp.mpf('1e-60')) if about else (exact and got != want) or d > abs(mpf(want)) * mp.mpf('1e-18'): why.append('%s %s, it is %s' % (name, b[name], mp.nstr(mpf(want), 25)))
    if why: bad += 1; print('NOT THE SAME', o['t'], o['shown'], why)
print(json.dumps({'asked': n, 'wrong': bad, 'refused': refused})); sys.exit(1 if bad else 0)
