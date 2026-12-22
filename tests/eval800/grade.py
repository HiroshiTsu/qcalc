# (2.1.0, spike/cas-eval, PoC-12, B-9, D-024) What QCalc showed for the 800 problems for development (run-eval.js) against the answers of
# the problem set (development-800.json, expected), on the PC only: SymPy reads both (the problem set's answers are trusted data, as in
# its verify-development.py), mpmath compares them at 45 digits. Nothing of this goes into the app (D-014).
#
# Each problem gets one verdict, every problem in the denominator (800):
#   correct      the answer, in the form asked for (an exact value where one is expected; all the roots, no others), and every
#                other form shown beside it (= …, ≈ …) the same value, its decimals right to their last digit
#   approx       only a decimal where an exact value is expected (or decimals in a formula: 7.389…^x for e^(2x)), and right
#   form         the right value in another form than the one asked for (factor: not factored)
#   incomplete   some of the roots or eigenvalues only, none wrong; a family of solutions with too few free constants
#   wrong        a value that is not the answer; a status that is not (a number for a divergent integral …); a decimal beside an
#                exact form that is not its value
#   unanswered   no answer: a message (could not calculate …, unable to find …), the expression given back unworked, nothing in 90 s
#   none         no expression to type (the problem set has no qcalc_candidate: the 18 linear systems)
#   unread       the grader could not read QCalc's answer (looked at by hand: README)
# How a value is compared:
#   - an exact form (no decimals in it) with the expected value at 45 digits: within 1e-30 (relative), at a few points of x (n, s, t)
#     for a function; an antiderivative by its derivative (a central difference, h = 1e-12) against the integrand
#   - a decimal number (0.0711843822761078, 1.38629436111989 + 3.14159265358979i) as a rounding of the value: within half a unit of
#     its last digit; a formula with decimals in it (2 × 7.38905609893065^x) within 1e-13 (relative)
#   - sets: each root found as one of the expected; in a real domain, a complex root shown must be a root (it is not counted);
#     multisets (eigenvalues) with their multiplicities; inequalities at the ends of the intervals ± 0.01 and at points between
#   - solutions of a differential equation put into the equation, with their constants at a few values; an initial value problem
#     against the expected function
# ((2.2.1, fix/full-test-ci-221) here from the branch spike/cas-eval, unchanged but these lines. On the PC only (SymPy: D-014, never in the
# app and not installed in the full test on GitHub): the full test compares with the answers marked by it, tests/eval800/check.py)
# Usage: python3 -I tests/eval800/grade.py development-800.json run.json grade.json
import json, re, sys, random
import sympy as sp
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor
import mpmath as mpm

PROBLEMS, RUN, OUT = sys.argv[1:4]
probs = {p['id']: p for p in json.load(open(PROBLEMS, encoding='utf-8'))}
run = json.load(open(RUN, encoding='utf-8'))
mpm.mp.dps = 50
DIG = 45

x, n, s, t, k, y = sp.symbols('x n s t k y')
TRANS = standard_transformations + (implicit_multiplication_application, convert_xor)
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
SUB = str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')
CONSTS = ['C', 'C1', 'C2', 'C3', 'c', 'c1', 'c2']
LOCAL = {'i': sp.I, 'e': sp.E, 'pi': sp.pi, 'ln': sp.log, 'log': sp.log, 'exp': sp.exp, 'sqrt': sp.sqrt, 'oo': sp.oo,
         'Li': lambda m, z: sp.polylog(m, z), 'polylog': sp.polylog, 'digamma': lambda z: sp.polygamma(0, z), 'erf': sp.erf, 'erfi': sp.erfi,
         'gamma': sp.gamma, 'Gamma': sp.gamma, 'zeta': sp.zeta, 'abs': sp.Abs, 'sgn': sp.sign, 'atan': sp.atan, 'asin': sp.asin, 'acos': sp.acos,
         'arctan': sp.atan, 'arcsin': sp.asin, 'arccos': sp.acos, 'sinh': sp.sinh, 'cosh': sp.cosh, 'tanh': sp.tanh, 'euler': sp.EulerGamma,
         'catalan': sp.Catalan, 'x': x, 'n': n, 's': s, 't': t, 'k': k, 'y': y, 'sec': sp.sec, 'csc': sp.csc, 'cot': sp.cot, 'Si': sp.Si, 'Ci': sp.Ci, 'Ei': sp.Ei}
for c in CONSTS: LOCAL[c] = sp.Symbol(c)

def qcalc_to_sympy(text, evaluate=True):
    """QCalc's way of writing an answer (as its history keeps it) read by SymPy"""
    u = text.strip().translate(SUB)
    u = re.sub(r'\|([^|]+)\|', r'Abs(\1)', u)
    u = u.replace("'", '').replace('"', '').replace('−', '-').replace('×', '*').replace('÷', '/').replace('·', '*').replace('∙', '*')
    u = re.sub(r'\bO\([^()]*\)', '0', u)  # (the order term of a series)
    u = re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', lambda m: '**(' + m.group(1).translate(SUP) + ')', u)
    u = u.replace('π', ' pi ').replace('∞', 'oo').replace('√(', 'sqrt(')
    u = re.sub(r'√(\d+(?:\.\d+)?|[A-Za-z]\w*)', r'sqrt(\1)', u)
    e = parse_expr(u, local_dict=LOCAL, transformations=TRANS, evaluate=evaluate)
    # (its decimals as the exact numbers they are written as: a Float of 15 digits would make the arithmetic 15 digits)
    return e.xreplace({f: sp.Rational(str(f)) for f in e.atoms(sp.Float)}) if evaluate else e

def expected_of(v):
    return sp.sympify(v, locals={'x': x, 'n': n, 's': s, 't': t, 'k': k, 'I': sp.I, 'E': sp.E})

def num(e, subs=None):
    """the value at 45 digits (an mpmath complex); points given as decimals are taken as the exact numbers written"""
    subs = {kk: (sp.Rational(repr(v)) if isinstance(v, float) else v) for kk, v in (subs or {}).items()}
    v = sp.N(sp.sympify(e).subs(subs), DIG)
    re_, im_ = v.as_real_imag()
    return mpm.mpc(mpm.mpf(str(sp.N(re_, DIG))), mpm.mpf(str(sp.N(im_, DIG))))

def close(a, b, rel):
    if not all(mpm.isfinite(z.real) and mpm.isfinite(z.imag) for z in (a, b)): return False
    return abs(a - b) <= rel * (1 + max(abs(a), abs(b))) if rel >= 1e-20 else abs(a - b) <= rel * max(abs(a), abs(b), mpm.mpf('1e-20'))

DECIMAL = re.compile(r'\d\.\d|\d\.(?!\d)|\dE[−-]?\d')
def tol_of(*txts):
    """1e-30 for exact forms; 1e-13 when decimals are in one of them (15 digits shown)"""
    return 1e-13 if any(DECIMAL.search(tx) for tx in txts) else 1e-30

NUMLIT = r'\d+(?:\.\d+)?(?:E[−-]?\d+)?'
def ulp(lit):
    m = re.fullmatch(r'\d+(?:\.(\d+))?(?:E([−-]?\d+))?', lit)
    return mpm.mpf(10) ** (int((m.group(2) or '0').replace('−', '-')) - len(m.group(1) or ''))
def dec_ok(txt, want):
    """a number written with decimals (a + bi too) a rounding of want: each part within half a unit of its last digit; None: txt is
    not such a number"""
    u = txt.strip().strip('()').replace(' ', '')
    m = re.fullmatch(r'([−-]?)(' + NUMLIT + r')(?:([+−-])(' + NUMLIT + r')?i)?', u)
    mi = re.fullmatch(r'([−-]?)(' + NUMLIT + r')?i', u)
    sgn = lambda c: -1 if c in ('−', '-') else 1
    val = lambda lit: mpm.mpf(lit.replace('−', '-'))
    if m:
        re_lit, im_lit = m.group(2), (m.group(4) or '1') if m.group(3) else None
        ok_re = abs(sgn(m.group(1)) * val(re_lit) - want.real) <= ulp(re_lit) / 2 * (1 + 1e-9) + mpm.mpf('1e-40')
        if im_lit is None: return ok_re and abs(want.imag) <= ulp(re_lit) / 2
        return ok_re and abs(sgn(m.group(3)) * val(im_lit) - want.imag) <= ulp(im_lit) / 2 * (1 + 1e-9) + mpm.mpf('1e-40')
    if mi:
        im_lit = mi.group(2) or '1'
        return abs(want.real) <= ulp(im_lit) / 2 and abs(sgn(mi.group(1)) * val(im_lit) - want.imag) <= ulp(im_lit) / 2 * (1 + 1e-9) + mpm.mpf('1e-40')
    return None

POINTS = [0.37, 0.71, 1.13, 1.61, 2.29]
def same_function(a, b, var, rel, pts=POINTS):
    """a and b equal at a few points of var (not a proof: a check, as a person would make one)"""
    ok = 0
    for pt in pts:
        try:
            va, vb = num(a, {var: pt}), num(b, {var: pt})
        except Exception:
            continue
        if not close(va, vb, rel): return False
        ok += 1
    return ok >= 3

def split_forms(res):
    """'exact ≈ decimal', 'A = B', or one form (an equation 'y(x) = …', 'x = …' keeps its right side)"""
    forms = re.split(r' (?:≈|=) ', res)
    if len(forms) > 1 and re.fullmatch(r'\s*(y|y\(x\)|x|f\(x\))\s*', forms[0]): forms = forms[1:]
    return forms

UNWORKED = re.compile(r'(^|[^\w])(integrate|∫|limit|lim|Σ|sum|dsolve|laplace|ilaplace|solve|taylor|diff|inv|inverse|eigenvalues|partfrac|det|factor|apart)\s*\(')
STATUS_MSG = {
    'no_limit': r'does not exist|no limit|not exist|undefined',
    'singular_matrix': r'singular|not invertible|determinant is zero',
    'diverges_pos': r'diverg|infinit|∞',
    'undefined_integral': r'diverg|undefined|not defined|infinit',
}

def items_of(txt):
    """a list or a matrix as QCalc writes it ([a  b; c  d]) as its rows of texts, or None (not a list)"""
    tx = txt.strip()
    if not (tx.startswith('[') and tx.endswith(']')): return None
    return [[w.strip() for w in re.split(r'\s{2,}', rw.strip()) if w.strip()] for rw in tx[1:-1].split(';')]

def value_ok(txt, want):
    """the text of a number (exact or a decimal) the value want"""
    d = dec_ok(txt, want)
    if d is not None: return d
    return close(num(qcalc_to_sympy(txt)), want, tol_of(txt))

FIXED = {sp.Symbol(c): v for c, v in zip(CONSTS, [sp.Rational(13, 10), sp.Rational(7, 10), sp.Rational(11, 10), sp.Rational(3, 10), sp.Rational(13, 10), sp.Rational(7, 10), sp.Rational(11, 10)])}
def agree(a_txt, b_txt):
    """two forms of one answer (exact = decimal, exact ≈ decimal) the same value: a decimal is the rounding of the exact value to
    its last digit; lists element by element; functions of x (n, s, t) at a few points, their constants fixed"""
    la, lb = items_of(a_txt), items_of(b_txt)
    if (la is None) != (lb is None): return False
    if la is not None:
        return len(la) == len(lb) and all(len(ra) == len(rb) and all(agree(u, v) for u, v in zip(ra, rb)) for ra, rb in zip(la, lb))
    ea = qcalc_to_sympy(a_txt).subs(FIXED)
    if not ea.free_symbols: return value_ok(b_txt, num(ea))
    eb = qcalc_to_sympy(b_txt).subs(FIXED)
    free = sorted((ea.free_symbols | eb.free_symbols), key=str)
    # (a decimal of 15 digits raised to x ≤ 0.9 keeps its relative error, below 1e-14)
    return same_function(ea, eb, free[0], 1e-14 if DECIMAL.search(a_txt + b_txt) else 1e-30, [0.1, 0.37, 0.71, 0.9])

def poly_of(p):
    a = p['args'][0]
    if '=' in a:
        l, r = a.split('=', 1); return expected_of(l) - expected_of(r)
    return expected_of(a)

def verdict0(p, r):
    ex = p['expected']; kind = ex['kind']; op = p['operation']
    if r.get('candidate') is None: return 'none', ''
    res = r.get('result'); msg = (r.get('msg') or '').strip()
    if res is None:
        if kind == 'status' and re.search(STATUS_MSG[ex['value']], msg.lower()): return 'correct', msg
        if kind == 'set' and not ex['value'] and re.search(r'no solution|no real solution', msg.lower()): return 'correct', msg
        return 'unanswered', msg or ('timeout' if r.get('timedOut') else '')
    forms = split_forms(res) if kind not in ('set', 'multiset', 'set_expression') else re.split(r' ≈ ', res)
    exact_txt, last_txt = forms[0], forms[-1]
    has_approx = ' ≈ ' in res
    unworked = bool(UNWORKED.search(exact_txt))
    if kind == 'status':
        v = ex['value']
        if unworked: return 'unanswered', res
        if v == 'diverges_pos': return ('correct' if re.fullmatch(r'\+?∞|\(\+∞\)', exact_txt.strip()) else 'wrong'), res
        if v == 'undefined_integral': return ('correct' if re.search(r'undefined|^[−+]?∞$|nan', exact_txt.strip().lower()) else 'wrong'), res
        if v == 'no_limit': return ('correct' if re.search(r'undefined|nan|∞.*∞', exact_txt.lower()) else 'wrong'), res
        return 'wrong', res
    if kind == 'approximate':
        if not has_approx and unworked: return 'unanswered', res
        return ('correct' if value_ok(last_txt, mpm.mpc(mpm.mpf(ex['value']))) else 'wrong'), res
    if unworked and not (kind == 'exact' and has_approx):
        return 'unanswered', res
    if kind == 'exact':
        want = expected_of(ex['value'])
        free = sorted(want.free_symbols, key=str)
        if not free:
            wv = num(want)
            exacts = [f for f in forms if not DECIMAL.search(f) and not UNWORKED.search(f)]
            if exacts:
                ge = qcalc_to_sympy(exacts[0])
                if ge.free_symbols: return 'wrong', res
                return ('correct' if close(num(ge), wv, 1e-30) else 'wrong'), res
            ge = qcalc_to_sympy(last_txt)
            # (a decimal that ends, 0.75 for 3/4, is the exact value itself)
            if want.is_rational and ge.is_rational and sp.Rational(ge) == want: return 'correct', res
            return ('approx' if value_ok(last_txt, wv) else 'wrong'), res
        g = qcalc_to_sympy(exact_txt)
        if not same_function(g, want, free[0], tol_of(exact_txt)): return 'wrong', res
        if op == 'expand' and not isinstance(qcalc_to_sympy(exact_txt, False), sp.Add): return 'form', res
        return ('approx' if DECIMAL.search(exact_txt) else 'correct'), res
    if kind == 'antiderivative':
        g = qcalc_to_sympy(exact_txt).subs({sp.Symbol(c): 0 for c in CONSTS})
        f = expected_of(p['args'][0])
        # (the derivative as a central difference: SymPy's derivative of |u| for a complex x is not sign(u)·u')
        h = sp.Rational(1, 10**12)
        dg = (g.subs(x, x + h) - g.subs(x, x - h)) / (2 * h)
        if not same_function(dg, f, x, 1e-12 if DECIMAL.search(exact_txt) else 1e-20): return 'wrong', res
        return ('approx' if DECIMAL.search(exact_txt) else 'correct'), res
    if kind == 'series_polynomial':
        g = sp.expand(qcalc_to_sympy(exact_txt)); want = sp.expand(expected_of(ex['value']))
        return ('correct' if same_function(g, want, x, tol_of(exact_txt), [0.1, 0.3, 0.5, 0.7, 0.9]) else 'wrong'), res
    if kind in ('factored_expression', 'partial_fractions'):
        want = expected_of(ex['value']); g = qcalc_to_sympy(exact_txt)
        if not same_function(g, want, x, tol_of(exact_txt)): return 'wrong', res
        raw = qcalc_to_sympy(exact_txt, False)
        if kind == 'factored_expression':
            return ('correct' if isinstance(raw, (sp.Mul, sp.Pow)) else 'form'), res
        return ('correct' if isinstance(raw, sp.Add) and len(raw.args) >= 2 else 'form'), res
    if kind in ('set', 'multiset'):
        want = [num(expected_of(v)) for v in ex['value']]
        body = exact_txt.strip()
        if body.startswith('[') and body.endswith(']'):
            items = [w for w in re.split(r'\s{2,}|;\s*', body[1:-1].strip()) if w]
        else:
            items = [re.sub(r'^\s*x\s*=\s*', '', w) for w in re.split(r'\s*\|\|\s*|\s+or\s+|,\s*', body) if w]
        got = [(w, num(qcalc_to_sympy(w))) for w in items]
        tol = tol_of(exact_txt)
        if kind == 'set' and p['domain'] != 'C':
            # (a real domain: a complex root shown is not counted, but it must be a root)
            f = poly_of(p)
            for w, g in got:
                if abs(g.imag) > 1e-20:
                    fv = num(f, {x: qcalc_to_sympy(w)})
                    if abs(fv) > 1e-20 * (1 + abs(g)) ** 8: return 'wrong', res + '  [not a root: ' + w + ']'
            got = [(w, g) for w, g in got if abs(g.imag) <= 1e-20]
        extra = [w for w, g in got if not any(close(g, wv, tol) for wv in want)]
        if kind == 'multiset':
            left = list(want)
            for w, g in got:
                j = next((j for j, wv in enumerate(left) if close(g, wv, tol)), None)
                if j is None: return 'wrong', res
                left.pop(j)
            return ('correct' if not left else 'incomplete'), res
        if extra: return 'wrong', res
        return ('correct' if all(any(close(g, wv, tol) for w, g in got) for wv in want) else 'incomplete'), res
    if kind == 'ordered_tuple':  # (a linear system: the values of x, y in their order, [1  2])
        rows = items_of(exact_txt)
        if rows is None or len(rows) != 1: return 'wrong', res
        want = [num(expected_of(v)) for v in ex['value']]
        return ('correct' if len(rows[0]) == len(want) and all(value_ok(u, v) for u, v in zip(rows[0], want)) else 'wrong'), res
    if kind == 'matrix':
        rows = items_of(exact_txt)
        if rows is None: return 'wrong', res
        want = [[num(expected_of(v)) for v in row] for row in ex['value']]
        ok = len(rows) == len(want) and all(len(a) == len(b) and all(value_ok(u, v) for u, v in zip(a, b)) for a, b in zip(rows, want))
        return ('correct' if ok else 'wrong'), res
    if kind == 'set_expression':
        want = sp.sympify(ex['value'], locals={'Interval': sp.Interval, 'Union': sp.Union, 'oo': sp.oo})
        pred = ineq_pred(exact_txt)
        if pred is None: return 'unread', res
        pts = sorted(set([float(b) + d for b in want.boundary if b.is_finite for d in (-0.01, 0, 0.01)] + [-50.5, -7.3, -2.2, -0.4, 0.3, 1.7, 4.9, 12.1, 50.5]))
        bad = [q for q in pts if bool(want.contains(q)) != pred(q)]
        return ('correct' if not bad else 'wrong'), res
    if kind in ('solution_family', 'ivp'):
        return ode_verdict(p, exact_txt), res
    return 'unread', res

def verdict(p, r):
    """verdict0, and every other form of the answer (= …, ≈ …) the same value as the first: a right exact form beside a wrong decimal
    is a wrong answer shown"""
    try:
        v, why = verdict0(p, r)
    except Exception as e:
        return 'unread', (r.get('result') or '') + '  [' + type(e).__name__ + ': ' + str(e)[:80] + ']'
    res = r.get('result')
    if v in ('correct', 'approx', 'form', 'incomplete') and res:
        forms = split_forms(res)
        if len(forms) > 1 and not any(UNWORKED.search(f) for f in forms):
            try:
                if not all(agree(forms[0], f) for f in forms[1:]): return 'wrong', why + '  [its forms disagree]'
            except Exception as e:
                return 'unread', why + '  [forms: ' + type(e).__name__ + ']'
    return v, why

def ineq_pred(txt):
    """QCalc's answer of an inequality ('−2 < x < 2', 'x < −2 || x > 1', [(x < −2)  (x > 1)]) as a test of a number"""
    tx = txt.strip()
    if tx.startswith('[') and tx.endswith(']'):  # (a vector of conditions: one of them)
        tx = ' || '.join(w.strip().strip('()') for w in re.split(r'\s{2,}', tx[1:-1].strip()) if w.strip())
    u = tx.replace('−', '-').replace('≤', '<=').replace('≥', '>=').replace('≠', '!=').replace('∞', 'oo')
    tests = []
    for part in re.split(r'\s*\|\|\s*|\s+or\s+', u):
        conj = []
        for a in re.split(r'\s*&&\s*|\s+and\s+', part):
            toks = re.split(r'\s*(<=|>=|<|>|!=|=)\s*', a.strip())
            if len(toks) < 3: return None
            conj.append(toks)
        tests.append(conj)
    def pred(v):
        for conj in tests:
            ok = True
            for toks in conj:
                vals = [v if tk.strip() == 'x' else float(sp.N(qcalc_to_sympy(tk))) for tk in toks[0::2]]
                for (a, op, b) in zip(vals, toks[1::2], vals[1:]):
                    if not {'<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b, '!=': a != b, '=': a == b}[op]: ok = False
            if ok: return True
        return False
    return pred

def ode_verdict(p, txt):
    """the solution put into the equation (y0 = y, y1 = y', y2 = y''), at a few points and values of its constants; a family: as many
    free constants as the order, independent; an initial value problem: the expected function, no free constant"""
    lhs = sp.sympify(p['args'][0], locals={'x': x})
    order = int(p['args'][1])
    g = qcalc_to_sympy(re.sub(r'^\s*y\s*=\s*', '', txt))
    consts = sorted([c for c in g.free_symbols if str(c) in CONSTS], key=str)
    rel = tol_of(txt)
    if p['expected']['kind'] == 'ivp':
        if consts: return 'wrong'
        want = [expected_of(v) for v in p['expected']['value']]
        return 'correct' if any(same_function(g, w, x, rel) for w in want) else 'wrong'
    if len(consts) < order: return 'incomplete'
    rnd = random.Random(7)
    for _ in range(3):
        vals = {c: sp.Rational(rnd.randint(5, 20), 10) for c in consts}
        gg = g.subs(vals)
        e = lhs.subs({sp.Symbol('y2'): sp.diff(gg, x, 2), sp.Symbol('y1'): sp.diff(gg, x), sp.Symbol('y0'): gg})
        for pt in (0.3, 0.9, 1.7):
            if abs(num(e, {x: pt})) > max(rel, 1e-25) * (1 + abs(num(gg, {x: pt}))) * 100: return 'wrong'
    if order == 2 and len(consts) >= 2:  # (the constants independent: the two solutions not the same function, not 0)
        a = g.subs({consts[0]: 1, consts[1]: 0}); b = g.subs({consts[0]: 0, consts[1]: 1})
        if same_function(a, b, x, 1e-10) or same_function(a, sp.Integer(0), x, 1e-10) or same_function(b, sp.Integer(0), x, 1e-10): return 'incomplete'
    return 'correct'

out = []
by_id = {r['id']: r for r in run['results']}
for pid, p in probs.items():
    r = by_id.get(pid, {'candidate': p.get('qcalc_candidate'), 'result': None, 'msg': 'not run'})
    v, why = verdict(p, r)
    out.append({'id': pid, 'category': p['category'], 'family': p['family'], 'kind': p['expected']['kind'], 'operation': p['operation'],
                'verdict': v, 'shown': why, 'giac': r.get('giac'), 'check': r.get('check'), 'rule': r.get('rule'), 'ms': r.get('ms'), 'memKB': r.get('memKB'),
                'candidate': r.get('candidate'), 'expected': p['expected'].get('value')})
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(out), dict(Counter(o['verdict'] for o in out)))
