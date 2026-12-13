# Each closed form the rules gave (the output of run.py) against mpmath's own integral of the same (tanh-sinh, 60 digits): agree to 30
# digits or not. A counterexample (#!) must have no answer (qcalc_norule), or one that also agrees (Giac's own integral of it).
# Usage: python3 -I tests/cas-rules/check.py out.txt
import re, sys
from mpmath import mp, mpf, quad, log, sin, cos, sqrt, exp, pi, polylog, gamma, psi, beta, euler, inf
mp.dps = 60
ok = bad = none = neg_ok = neg_bad = 0
# (Giac's Psi(a) is ψ, Psi(a, n) its n-th derivative)
ENV = dict(log=log, sin=sin, cos=cos, sqrt=sqrt, exp=exp, pi=+pi, polylog=polylog, gamma=gamma, Psi=lambda a, n=0: psi(n, a), Beta=beta, euler_gamma=+euler)
def py(s):
    s = re.sub(r'√\(', 'sqrt(', s)
    s = re.sub(r'√(\w+)', r'sqrt(\1)', s)
    s = s.replace('^', '**').replace('Gamma', 'gamma')
    s = re.sub(r'\bln\b', 'log', s)
    return re.sub(r'(?<![\w.])(\d+)', r'mpf(\1)', s).replace('polylog(mpf(2),', 'polylog(2,')
for line in open(sys.argv[1], encoding='utf-8'):
    m = re.match(r'(#! )?(.*),(\w),(.*),(.*) => (.*?) \d+ ms$', line.strip())
    if not m: continue
    neg, f, v, a, b, res = m.groups()
    if res in ('qcalc_norule', 'undef') or 'infinity' in res or res.startswith('ERR'):
        none += 1
        if neg: neg_ok += 1
        print('none' + (' (counterexample: right)' if neg else ''), line.strip()); continue
    fx = lambda t: eval(py(f), dict(ENV, x=t, mpf=mpf))
    A, B = eval(py(a), dict(ENV, mpf=mpf)), eval(py(b), dict(ENV, mpf=mpf))
    want = quad(fx, [A, (A + B) / 2, B])
    got = eval(py(res), dict(ENV, mpf=mpf))
    d = abs(got - want)
    good = d < mpf(10) ** -30 * (1 + abs(want))
    if neg: neg_ok += good; neg_bad += not good
    else: ok += good; bad += not good
    print(('OK ' if good else 'BAD') + (' (counterexample: Giac\'s own answer)' if neg else ''), f, a, b, '=', res[:160], '| quad', mp.nstr(want, 25), '| diff', mp.nstr(d, 3))
print(ok, 'agree,', bad, 'disagree,', none, 'no answer; counterexamples:', neg_ok, 'right,', neg_bad, 'wrong')
