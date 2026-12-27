# Each practice problem of run.cjs worked out from its words and its expression (SymPy and fractions, on the PC only), compared with the answer the app keeps. python3 check.py problems.json
import json, re, sys
from fractions import Fraction as F
from itertools import product
import sympy as sp
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication
x = sp.Symbol('x'); D = json.load(open(sys.argv[1])); bad = []; seen = {}
def ex(t):
    t = re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹]+', lambda m: '**' + ''.join(str('⁰¹²³⁴⁵⁶⁷⁸⁹'.index(c)) for c in m[0]), t)
    t = t.replace('−', '-').replace('√', 'sqrt').replace('^', '**')
    return parse_expr(re.sub(r'(?<![a-z])e(?=\*\*)', 'E', t), local_dict={'x': x}, transformations=standard_transformations + (implicit_multiplication,))
def dig(t): return ''.join(c for c in t.translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉', '          ')) if not c.isspace())
def base(t, b):
    i, _, f = t.partition('.'); v = F(int(i, b))
    return v + (F(int(f, b), b ** len(f)) if f else 0)
for P in D['problems']:
    u, q, p, e, w = P['u'], P.get('q'), P.get('p'), P['expr'], P['words']; seen[(u, P['lv'], q)] = seen.get((u, P['lv'], q), 0) + 1
    n = [F(m) for m in re.findall(r'\d+(?:\.\d+)?', w)]
    if P['ask'] == 'x':
        l, r = e.split('='); want = sorted(sp.solve(ex(l) - ex(r), x)); got = sorted(sp.Rational(*a) for a in P['ans'])
    elif P['ask'] == 'fx': # (the derivative shown, at three places)
        d = sp.diff(ex(e), x) - ex(P['shown'].split('= ', 1)[1]); want = [True]; got = [all(abs(sp.N(d.subs(x, sp.Rational(k, 7)), 30)) < 1e-15 for k in (3, 11, -5))]
    elif P['ask'] == 'fa': want = [sp.nsimplify(sp.diff(ex(e), x).subs(x, P['a']))]; got = [sp.Rational(*P['ans'][0])]
    else:
        got = [F(*P['ans'][0])]
        if q == 'tod': want = base(dig(e), 16 if '₁₆' in e else 2)
        elif q == 'tob': want = F(e)
        elif q == 'toh': want = base(dig(e), 2) if '₂' in e else F(e)
        elif q == 'tc': want = F(2 ** int(n[0]) - int(e[1:]))
        elif q == 'tcr': b = int(n[0]); v = int(dig(e), 16 if '₁₆' in e else 2); want = F(v - 2 ** b if v >= 2 ** (b - 1) else v)
        elif q == 'dice': s = int(re.search(r'(\d+)\)', e)[1]); want = F(sum((a + b >= s) if '≥' in e else (a + b == s) for a, b in product(range(1, 7), repeat=2)), 36)
        elif q == 'good': k = [i >= n[1] for i in range(int(n[0]))]; prs = [(a, b) for a in range(len(k)) for b in range(a)]; want = F(sum(k[a] and k[b] for a, b in prs), len(prs))
        elif q == 'six': k = int(n[0]); want = F(sum(6 in r for r in product(range(1, 7), repeat=k)), 6 ** k)
        elif q == 'bayes': a, b, c = (z / 100 for z in n[:3]); want = a * b / (a * b + (1 - a) * c)
        elif q == 'sys':
            def sysv(t):
                if '(' in t: h, g = t.split('('); a, b = g.rstrip(')').split('|'); r = 1 - (1 - F(a.strip())) * (1 - F(b.strip())); return r * (F(h.strip()) if h.strip() else 1)
                a, b = t.split(); return F(a) * F(b)
            want = sysv(e)
        elif q == 'mtbf': want = n[0] / (n[0] + n[1])
        elif q == 'k23': a = n[0]; want = sum((a if i else 1 - a) * (a if j else 1 - a) * (a if k else 1 - a) for i, j, k in product((0, 1), repeat=3) if i + j + k >= 2)
        elif q == 'hosts': import ipaddress; want = F(sum(1 for _ in ipaddress.ip_network('10.0.0.0' + e).hosts()))
        elif q == 'subs': a, b = re.findall(r'\d+', e); import ipaddress; want = F(len(list(ipaddress.ip_network('10.0.0.0/' + a).subnets(new_prefix=int(b)))))
        elif q in ('netad', 'bcast'): import ipaddress; N = ipaddress.ip_interface(e).network; want = F(int(str(N.network_address if q == 'netad' else N.broadcast_address).split('.')[3]))
        elif q in ('rho', 'wq', 'w'): lam, ts = n[0] / 60, n[1]; rho = lam * ts; want = rho if q == 'rho' else rho * ts / (1 - rho) if q == 'wq' else ts / (1 - rho)
        else: want = None
        want = [want]
    if want != got: bad.append((u, P['lv'], q, e, w[:60], str(want), str(got)))
print(len(D['problems']), 'problems,', len(bad), 'wrong'); print(sorted((k[0], k[1], str(k[2]), v) for k, v in seen.items()))
for b in bad[:20]: print(b)
sys.exit(1 if bad else 0)
