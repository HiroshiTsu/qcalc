# each closed form a rule gave (rules-out.txt) against mpmath's own integral (tanh-sinh, 60 digits)
import re, sys
from mpmath import mp, mpf, quad, log, sin, cos, sqrt, pi, polylog, gamma, inf
mp.dps = 60
ok = bad = 0
for line in open(sys.argv[1]):
    m = re.match(r'(.*),(\w),(.*),(.*) => (.*) \d+ ms', line.strip())
    if not m: continue
    f, v, a, b, res = m.groups()
    if res in ('qcalc_norule', 'undef') or 'infinity' in res: print('-', line.strip()); continue
    py = lambda s: re.sub(r'√(\w+)', r'sqrt(\1)', s).replace('^', '**').replace('ln', 'log').replace('Gamma', 'gamma')
    env = dict(log=log, sin=sin, cos=cos, sqrt=sqrt, pi=+pi, polylog=polylog, gamma=gamma)
    mp_ = lambda s: re.sub(r'(?<![\w.])(\d+)', r'mpf(\1)', py(s))
    fx = lambda t: eval(mp_(f), dict(env, x=t, mpf=mpf))
    A, B = eval(mp_(a), dict(env, mpf=mpf)), eval(mp_(b), dict(env, mpf=mpf))
    want = quad(fx, [A, B])
    got = eval(re.sub(r'(?<![\w.])(\d+)', r'mpf(\1)', py(res)).replace('polylog(mpf(2),', 'polylog(2,'), dict(env, mpf=mpf))
    d = abs(got - want)
    good = d < mpf(10) ** -30 * (1 + abs(want))
    ok += good; bad += not good
    print('OK ' if good else 'BAD', f, a, b, '=', res, '| quad', mp.nstr(want, 25), '| diff', mp.nstr(d, 3))
print(ok, 'agree,', bad, 'disagree')
