"""The 200,000 digits that precision-page.cjs has read off the page, worked out again with mpmath (on the computer only; pip install mpmath gmpy2).
Run: python3 tests/phase4/precision-page.py <the OUT folder of precision-page.cjs> [now|before]
Every line of TRUE must be within one unit of its last digit shown; a line without a value here is counted and named. Exit code 0 only when none is wrong."""
import json, math, re, sys
from pathlib import Path
import mpmath as mp
from mpmath import mpf
sys.set_int_max_str_digits(0)
mp.mp.dps = 201100
out, which = Path(sys.argv[1]), (sys.argv[2] if len(sys.argv) > 2 else 'now')
r2, r3, pi, deg = mp.sqrt(2), mp.sqrt(3), +mp.pi, mp.pi / 180
seven, third = mpf(7) * (mpf(10) ** 199990 - 1) / 9, mpf(1) / 7
TRUE = {
    'roots': [lambda: r2, lambda: mp.cbrt(2), lambda: r2 + r3, lambda: mpf(2), lambda: mpf(4), lambda: mp.sqrt(mpf(10) ** 1001)],
    'plain': [lambda: third, lambda: mpf(33) / 7, lambda: mpf('0.5'), lambda: mpf(3) / 10, lambda: mpf(10) ** -50 / 7, lambda: third, lambda: mpf(10) ** 1000 / 7],
    'constants': [lambda: pi, lambda: 2 * pi, lambda: mpf(30), lambda: +mp.e, lambda: pi ** 2, lambda: (1 + mp.sqrt(5)) / 2],
    'functions': [lambda: mp.log(2), lambda: mp.log(2) / mp.log(10), lambda: mp.exp(third), lambda: mp.atan(mpf(1) / 3), lambda: mp.sinh(third)],
    'trig': [lambda: mp.sin(1), lambda: mp.cos(third), lambda: mp.tan(mpf(1) / 3), lambda: mpf('0.5'), lambda: mp.sin(1) / 7],
    'refs': [lambda: r2, lambda: r2, lambda: mpf(2), lambda: mpf(3), lambda: 2 * r2, lambda: third, lambda: mpf(1)],
    'names': [lambda: r2, lambda: mpf(2), lambda: 3 * r2, None, lambda: mpf(3) / 7 + r2, lambda: third, lambda: mpf(1), lambda: 1 + r2],
    'units': [lambda: 1000 * third, lambda: 1000 * r2, lambda: mpf(5) * mpf('30.48') / 7, lambda: third * 9 / 5 + 32, lambda: mpf(1000) / 252, lambda: mpf('2.5') / 3 / mpf('0.45359237'), lambda: mpf(60) / 7],
    'integers': [lambda: mpf(2) ** 664000, lambda: mpf(2) ** 664000 + 1, lambda: mpf(1), lambda: mpf(3) ** 400000, lambda: mpf(50000 * 49999), lambda: mpf(2) ** 4000, lambda: mpf((2 ** 1000 + 1) % 97)],
    'typed': [lambda: seven / mpf(10) ** 199990, lambda: 2 * seven / mpf(10) ** 199990, lambda: seven + 1, lambda: mpf(int('3' * 100000) * 3) / mpf(10) ** 100000],
    'calculus': [lambda: r2 ** 3 / 3, lambda: mp.fsum(mpf(1) / n for n in range(1, 51)), lambda: r2 / 2, lambda: r2, lambda: r2 - mpf('1.4142135623730950488')],
    'comma': [lambda: third, lambda: r2, lambda: mpf('1.5') / 7, lambda: third + r2],
    'degrees': [lambda: mp.sin(10 * deg), lambda: mp.cos(third * deg), lambda: mpf(45)],
    'exact': [lambda: third + r2, lambda: pi / 4, lambda: 2 * (third + r2)],
}
right, digits, wrong, none = 0, 0, [], []
for group, truths in TRUE.items():
    f = out / (group + '.json')
    if not f.exists():
        none.append(group + ': not run')
        continue
    for line, truth in zip(json.loads(f.read_text())[which], truths):
        name, h = group + ' ' + line['typed'][:30], line['h']
        if truth is None or 'none' in h:
            none.append(name + ': ' + str(h.get('none', 'nothing to compare')))
            continue
        # (the last of "1/7 = …", "a = …", "x = …", "x = … or x = …": the first solution)
        t = re.split(r'[=≈]', h['result'].split(' or ')[0])[-1].replace('−', '-')
        t = re.sub(r'[\u202f\u2009\u00a0 ]', '', t)
        if group == 'exact':  # (exact mode: no digits, the form itself)
            form = {'1/7+√2': '√(2)+1/7', 'π/4': '0.25π', '#1×2': '2×√(2)+2/7'}[line['typed']]
            (right, wrong) = (right + 1, wrong) if t == form else (right, wrong + [name + ': ' + t])
            continue
        m = re.match(r'(-?)(\d+)(?:[.,](\d+))?(?:×10\^(-?\d+)|E(-?\d+))?', t)
        if not m:
            none.append(name + ': no decimal in ' + h['result'][:60])
            continue
        whole, frac, ex = m[2], m[3] or '', int(m[4] or m[5] or 0)
        x, unit = mpf(int(whole + frac)) * mpf(10) ** (ex - len(frac)) * (-1 if m[1] else 1), mpf(10) ** (ex - len(frac))
        y = truth()
        apart = min(abs(x - y), abs(x + y)) if group == 'calculus' else abs(x - y)
        n = len((whole + frac).lstrip('0'))
        # (an integer with zeros at its end is shown to 200,000 digits: the unit is of its last digit that is not a zero)
        if apart <= unit * mpf('1.000001') or (not frac and n > 199999 and apart <= abs(y) * mpf(10) ** -199998):
            right, digits = right + 1, max(digits, n)
        else:
            wrong.append('%s: apart %s, of %s digits: %s…' % (name, mp.nstr(apart, 5), n, t[:40]))
for x in none:
    print('NOT COMPARED ' + x)
for x in wrong:
    print('WRONG ' + x)
print(json.dumps({'right': right, 'wrong': len(wrong), 'not compared': len(none), 'most digits': digits}))
sys.exit(1 if wrong or not right else 0)
