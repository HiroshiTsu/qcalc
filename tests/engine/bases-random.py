# The lines of bases-random.cjs: every digit shown is right, to one unit of the last one.
import sys, json, re, math
from fractions import Fraction as F
import mpmath as mp
mp.mp.dps = 120
n = bad = 0; by = {}
for l in sys.stdin:
    o = json.loads(l); n += 1; w = eval(o['py']); w = mp.mpf(w.numerator) / w.denominator if isinstance(w, F) else mp.mpf(w); b = o['base']; t = str(o['result']); why = ''
    x = re.sub(r'[\s\u202f]', '', t).replace('\u2212', '-'); x = re.sub(r'^0x|^0b|^0o', '', x) ; m = re.fullmatch(r'([0-9A-Za-z]*)(?:\.([0-9A-Za-z]*))?(?:[Ee×*]+(?:10\^)?(-?\d+))?', x)
    try:
        if not m: raise ValueError('form')
        d = m.group(2) or ''; v = mp.mpf(int((m.group(1) or '0') + d, b)) / mp.mpf(b) ** len(d); z = 0 if d else len(m.group(1)) - len(m.group(1).rstrip('0')); u = mp.mpf(b) ** (z - len(d))
        if abs(v - w) > u * mp.mpf('1.000001'): why = 'off by %s of the last digit' % mp.nstr(abs(v - w) / u, 3)
    except Exception as e: why = 'not read ' + repr(e)
    by.setdefault(b, [0, 0])[0] += 1
    if why: bad += 1; by[b][1] += 1; print('NOT THE SAME', o['t'], 'base', b, 'precision', o['precision'], 'to' if o['byTo'] else 'set', t[:90], why, mp.nstr(w, 25))
print(json.dumps({'asked': n, 'wrong': bad, 'by base [asked, wrong]': by})); sys.exit(1 if bad else 0)
