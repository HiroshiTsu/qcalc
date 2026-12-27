# QCalc (fix/more-4f-231): dates and times typed as expressions, at random, and their answers by Python's datetime. No arguments but a seed: writes the list for dates-random.js; with "check": reads its lines.
#   python3 tests/ui/dates-random.py 1 > l.json; BASE=… node tests/ui/dates-random.js l.json Europe/Berlin | python3 tests/ui/dates-random.py check        Not a test of the full run.
import sys, json, random, calendar, re
from datetime import date, timedelta
from fractions import Fraction as F
def months(d, n):
    m = d.year * 12 + d.month - 1 + n; y, m = m // 12, m % 12 + 1; return date(y, m, min(d.day, calendar.monthrange(y, m)[1]))
def make(seed):
    R = random.Random(seed); day = lambda: R.choice([date(1900, 1, 1) + timedelta(R.randrange(73000)), date(R.choice([1996, 2000, 2024, 2026, 2100, 1900]), R.choice([1, 2, 3, 12]), R.choice([1, 27, 28])), date(R.choice([2025, 2026, 2027]), R.choice([3, 4, 9, 10, 11]), R.randint(1, 30))]); out = []
    def add(t, w): out.append({'t': t, 'want': str(w)})
    def hm(): h, m = R.randint(0, 40), R.randrange(60); return '%d:%02d' % (h, m), F(h * 60 + m, 60)
    def hms(): h, m, s = R.randint(0, 40), R.randrange(60), R.randrange(60); return '%d:%02d:%02d' % (h, m, s), F(h * 3600 + m * 60 + s, 3600)
    for i in range(150):
        a, b, n, k, s = day(), day(), R.randint(1, 900), i % 15, R.choice(['+', '−']); g = 1 if s == '+' else -1; q = R.choice(['%s', '%s', '"%s"'])
        if k in (0, 1): add('%s %s %d %s' % (q % a, s, n, R.choice(['days', 'd'])), a + g * timedelta(n))
        elif k == 2: n = n % 60 + 1; add('%s %s %d weeks' % (q % a, s, n), a + g * timedelta(7 * n))
        elif k in (3, 4): n = n % 40 + 1; add('%s %s %d months' % (q % a, s, n), months(a, g * n))
        elif k == 5: n = n % 30 + 1; add('%s %s %d years' % (q % a, s, n), months(a, g * 12 * n))
        elif k in (6, 7): add('%s − %s' % (q % a, q % b), (a - b).days)
        elif k == 8: add('days(%s, %s)' % (a, b), abs((a - b).days) if True else 0)
        elif k == 9: add('weekday(%s)' % a, a.isoweekday())
        elif k == 10: (x, u), (y, v) = hm(), hm(); add('%s %s %s' % (x, s, y), u + g * v)
        elif k == 11: (x, u), (y, v) = hms(), hms(); add('%s %s %s' % (x, s, y), u + g * v)
        elif k == 12: x, u = hm(); m = R.randint(2, 40); add('%s × %d' % (x, m), u * m)
        elif k == 13: m, w = R.randint(1, 12), R.randint(1, 40); add('%s + %d months + %d days' % (a, m, w), months(a, m) + timedelta(w))
        else: x, u = hm(); add('%s to min' % x, '%s min' % (u * 60))
    return out
if 'check' not in sys.argv: print(json.dumps(make(int(sys.argv[1])))); sys.exit()
n = bad = 0
for l in sys.stdin:
    o = json.loads(l)
    if 'note' in o: print('NOTE', o); bad += 1; continue
    n += 1; got = re.sub(r'[\s\u202f\u00a0,]', '', (o['got'] or '')).replace('\u2212', '-'); w = o['want'].replace(' ', ''); ok = got.strip('"') == w or got == w + 'd'
    if not ok:
        try:
            x = got.split('≈')[0].split('=')[0]; u = F(w); ok = F(re.sub(r'^(-?)(\d+)\+(\d+)/(\d+)$', lambda m: m.group(1) + str(int(m.group(2)) * int(m.group(4)) + int(m.group(3))) + '/' + m.group(4), x)) == u
            if not ok and '.' in x: ok = abs(F(x) - u) <= F(1, 10 ** len(x.split('.')[1])) and len(x) > 12
        except Exception: pass
    if not ok: bad += 1; print('NOT THE SAME', o['t'], '|', o['got'], '| it is', o['want'], '|', o.get('msg') or '')
print(json.dumps({'asked': n, 'wrong': bad})); sys.exit(1 if bad else 0)
