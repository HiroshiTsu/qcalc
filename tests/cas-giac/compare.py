#!/usr/bin/env python3
"""PoC-3 (spike/cas-giac): libqalculate and Giac on the problems of problems.py, each answer judged on the PC.

  python3 tests/cas-giac/compare.py --giac <giac-engine> --qalc <qalc-engine> [--pre qemu-aarch64-static] [--out results.json]
                                    [--only I01,D02] [--timeout 10000]
  python3 tests/cas-giac/compare.py --self-check      (the references of problems.py checked with SymPy, no engine)

Judging (SymPy only reads the answers and the references; the values are compared with mpmath at 30 digits):
  right      the answer passes the check of the problem
  wrong      the answer was read and fails the check (a wrong answer shown as an answer)
  unsolved   the engine gave the question back (integrate(...), limit(...), Σ(...)), an error, or nothing
  timeout    the engine stopped it at its time limit
  unread     the answer could not be read here (looked at by hand: see the report)
SymPy and mpmath are used here only, on the PC (D-006): not in the app.
"""
import argparse
import json
import os
import random
import re
import subprocess
import sys
import tempfile
import time

import mpmath
import sympy
from sympy.parsing.sympy_parser import (convert_xor, implicit_multiplication_application, parse_expr,
                                        standard_transformations)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from problems import P  # noqa: E402

mpmath.mp.dps = 40
X, N, S, T, K, Y = sympy.symbols('x n s t k y')
TRANS = standard_transformations + (implicit_multiplication_application, convert_xor)
QOPTS = {'angle': 'rad', 'approx': 'auto', 'fraction': 'auto', 'precision': 15, 'max_decimals': -1, 'base': 10, 'notation': 'auto',
         'units': 'optimal', 'mixed_units': True, 'complex': 'rect', 'grouping': False, 'structuring': 'simplify'}


# ------------------------------------------------------------------ engines (one JSON line per request)
class Engine:
    def __init__(self, cmd, env_extra=None):
        self.cmd = cmd
        self.env_extra = env_extra or {}
        self.p = None
        self.n = 0

    def start(self):
        h = tempfile.mkdtemp(prefix='cas-')
        env = dict(os.environ, HOME=h, QALCULATE_USER_DIR=os.path.join(h, 'q'), LANG='C.UTF-8', TZ='JST-9', QALC_CURRENCY='JPY')
        env.update(self.env_extra)
        self.p = subprocess.Popen(self.cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, env=env, cwd=h)

    def ask(self, req, wait):
        if not self.p or self.p.poll() is not None:
            self.start()
        self.n += 1
        req = dict(req, id=self.n)
        t0 = time.time()
        try:
            self.p.stdin.write((json.dumps(req, ensure_ascii=False) + '\n').encode('utf-8'))
            self.p.stdin.flush()
        except OSError:
            self.p = None
            return {'ok': False, 'error': 'engine ended'}, 0
        while True:
            line = self.p.stdout.readline()
            if not line:
                self.p = None
                return {'ok': False, 'error': 'engine ended'}, time.time() - t0
            try:
                r = json.loads(line)
            except ValueError:
                continue
            if 'event' in r or r.get('id') != self.n:
                continue
            if r.get('restart'):
                self.p.kill()
                self.p = None
            return r, time.time() - t0


# ------------------------------------------------------------------ reading answers
LOCALS = {'x': X, 'n': N, 's': S, 't': T, 'k': K, 'y': Y, 'e': sympy.E, 'E': sympy.E, 'pi': sympy.pi, 'i': sympy.I, 'I': sympy.I,
          'ln': sympy.log, 'log': sympy.log, 'arctan': sympy.atan, 'arcsin': sympy.asin, 'arccos': sympy.acos, 'atan': sympy.atan,
          'asin': sympy.asin, 'acos': sympy.acos, 'sqrt': sympy.sqrt, 'abs': sympy.Abs, 'sign': sympy.sign, 'exp': sympy.exp,
          'erf': sympy.erf, 'Si': sympy.Si, 'Ci': sympy.Ci, 'Ei': sympy.Ei, 'li': sympy.li, 'sinh': sympy.sinh, 'cosh': sympy.cosh,
          'tanh': sympy.tanh, 'asinh': sympy.asinh, 'arcsinh': sympy.asinh, 'acosh': sympy.acosh, 'atanh': sympy.atanh,
          'arctanh': sympy.atanh, 'sec': sympy.sec, 'csc': sympy.csc, 'cot': sympy.cot, 'gamma': sympy.gamma, 'zeta': sympy.zeta,
          'inf': sympy.oo, 'infinity': sympy.oo, 'oo': sympy.oo, 'C': sympy.Symbol('C'), 'floor': sympy.floor, 'ceil': sympy.ceiling,
          'y0': sympy.Symbol('y0'), 'y1': sympy.Symbol('y1'), 'y2': sympy.Symbol('y2'), 'Psi': sympy.digamma, 're': sympy.re, 'im': sympy.im, 'conj': sympy.conjugate, 'cbrt': sympy.cbrt, 'root': sympy.root}
SUPS = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'}


def sqrt_sign(t):
    """√x, √2, √(…) -> sqrt(…)"""
    t = t.replace('√(', 'sqrt(')
    return re.sub(r'√([A-Za-z_]\w*|\d+(?:\.\d+)?)', r'sqrt(\1)', t)


def from_qalc(t):
    t = t.split(' ≈ ')[0].split(' = ')[-1] if ' = ' in t and not t.startswith('[') else t.split(' ≈ ')[0]
    t = t.replace('×', '*').replace('−', '-').replace('·', '*').replace('∕', '/').replace('π', 'pi').replace('∞', 'oo')
    t = re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', lambda m: '^(' + ''.join(SUPS[c] for c in m.group(1)) + ')', t)
    t = sqrt_sign(t).replace('|', ' abs| ')
    # |a| -> abs(a): the bars come in pairs
    out, open_ = [], False
    for part in t.split(' abs| '):
        out.append(part)
    if len(out) > 1:
        s = out[0]
        for j, part in enumerate(out[1:]):
            s += ('abs(' if j % 2 == 0 else ')') + part
        t = s
    t = re.sub(r'\brad\b', '', t)
    return t


def from_giac(t):
    t = t.replace('ℯ', 'e').replace('π', 'pi').replace('∞', 'oo').replace('+infinity', 'oo').replace('-infinity', '-oo')
    t = re.sub(r'\binfinity\b', 'oo', t)
    t = re.sub(r'\bc_(\d+)\b', r'c\1', t)
    return sqrt_sign(t)


def parse(t, engine):
    t = (from_qalc if engine == 'qalc' else from_giac)(t.strip())
    t = re.sub(r'\+\s*C\b\s*$', '', t)  # a constant of integration at the end
    loc = dict(LOCALS)
    for c in re.findall(r'\bc\d+\b', t):
        loc[c] = sympy.Symbol(c)
    return parse_expr(t, local_dict=loc, transformations=TRANS, evaluate=True)


def split_list(t, engine):
    """The elements of a list or vector answer: Giac "[1,2,3]" or "list[...]", libqalculate "[1  2  3]"."""
    t = t.strip()
    if engine == 'qalc':
        t = t.split(' ≈ ')[0].strip()
        if not (t.startswith('[') and t.endswith(']')):
            return [t]
        inner = t[1:-1]
        parts, depth, cur, i = [], 0, '', 0
        while i < len(inner):
            c = inner[i]
            if c in '([':
                depth += 1
            elif c in ')]':
                depth -= 1
            if depth == 0 and inner[i:i + 2] == '  ':
                parts.append(cur)
                cur = ''
                i += 2
                continue
            cur += c
            i += 1
        parts.append(cur)
        return [p.strip() for p in parts if p.strip()]
    t = re.sub(r'^(list|set)\[', '[', t)
    if not (t.startswith('[') and t.endswith(']')):
        return [t]
    inner = t[1:-1]
    parts, depth, cur = [], 0, ''
    for c in inner:
        if c in '([':
            depth += 1
        elif c in ')]':
            depth -= 1
        if c == ',' and depth == 0:
            parts.append(cur)
            cur = ''
        else:
            cur += c
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def num(e, subs=None):
    v = sympy.N(e.subs(subs or {}), 35) if hasattr(e, 'subs') else sympy.N(e, 35)
    return complex(v) if v.is_number else None


def close(a, b, tol=1e-20):
    if a is None or b is None:
        return False
    return abs(a - b) <= tol * max(1, abs(b))


def shown_tol(text, tol):
    """An answer given as decimals is right to its last digit shown: the tolerance from its shortest decimal (12 digits: 1e-11)."""
    ds = [len(re.sub(r'\D', '', m.lstrip('0.').split('e')[0].split('E')[0])) for m in re.findall(r'\d+\.\d+(?:[eE][-+]?\d+)?', text)]
    return max(tol, 10.0 ** -(min(ds) - 1)) if ds else tol


# ------------------------------------------------------------------ the checks
UNSOLVED_Q = re.compile(r'∫|Σ|\bintegrate\(|\blimit\(|\bdsolve\(|\bdiff\(|\bsum\(|\btaylor\(|\blaplace|\bsolve\(')
UNSOLVED_G = re.compile(r'\bintegrate\(|\blimit\(|\bdesolve\(|\bsum\(|\blaplace\(|\binvlaplace\(|\bundef\b|\bsolve\(|\bint\(')
PTS = [mpmath.mpf('0.37'), mpmath.mpf('0.83'), mpmath.mpf('1.29'), mpmath.mpf('1.71'), mpmath.mpf('2.53')]


def ref_expr(s):
    return parse_expr(s, local_dict=LOCALS, transformations=TRANS)


def same_function(a, b, var, pts=PTS, deriv=False, const_ok=False):
    """a and b the same function of var at the points (a's derivative when deriv); a constant apart when const_ok."""
    fa = sympy.lambdify(var, a, 'mpmath')
    fb = sympy.lambdify(var, b, 'mpmath')
    diffs = []
    for p in pts:
        try:
            va = mpmath.diff(fa, p) if deriv else fa(p)
            vb = fb(p)
        except Exception:
            return False
        diffs.append(mpmath.mpc(va) - mpmath.mpc(vb))
    if const_ok:
        diffs = [d - diffs[0] for d in diffs]
    return all(abs(d) < mpmath.mpf(10) ** -12 * (1 + abs(mpmath.mpc(fb(p)))) for d, p in zip(diffs, pts))


def judge(prob, engine, reply):
    if reply.get('timeout'):
        return 'timeout', ''
    if not reply.get('ok', False) and not reply.get('result'):
        return 'unsolved', reply.get('error', '')
    text = reply.get('result', '')
    msgs = ' '.join(m.get('text', '') for m in reply.get('messages', []) if isinstance(m, dict)) if isinstance(reply.get('messages'), list) else ''
    if not text.strip():
        return 'unsolved', msgs
    unsolved_re = UNSOLVED_Q if engine == 'qalc' else UNSOLVED_G
    kind = prob['check'][0]
    # (libqalculate read a name it does not know as units: eigenvalues( → e·i·g·e·n… "6.67E−41in L·s·g²"; a wrong answer shown)
    if engine == 'qalc' and re.search(r'[A-Za-zµμ]·[A-Za-z]|\d(?:in|mm|m|s|g|L)\b', text) and not re.search(r'[·]', prob['qalc'] or ''):
        return 'wrong', text[:120] + ' (read as units)'
    try:
        if kind == 'antideriv':
            if unsolved_re.search(text):
                return 'unsolved', text[:80]
            f = ref_expr(prob['check'][1])
            F = parse(text, engine)
            return ('right' if same_function(F, f, X, deriv=True) else 'wrong'), text[:120]
        if kind == 'value':
            if unsolved_re.search(text):
                return 'unsolved', text[:80]
            ref = prob['check'][1]
            if ref == 'nan':
                # no limit: an answer that says so (undef, a bounded interval) is right, a number is wrong
                if re.search(r'undef|bounded_function|\[-1,1\]|-1\s*\.\.\s*1|nan', text, re.I):
                    return 'right', text[:80]
                try:
                    v = num(parse(text, engine))
                    return ('wrong' if v is not None else 'unread'), text[:80]
                except Exception:
                    return 'unread', text[:80]
            v = num(parse(text, engine))
            r = num(ref_expr(ref))
            return ('right' if close(v, r, shown_tol(text, 1e-12)) else 'wrong'), text[:120]
        if kind == 'expr':
            if unsolved_re.search(text):
                return 'unsolved', text[:80]
            var = sympy.Symbol(prob['check'][2])
            a = parse(text, engine).subs({sympy.Symbol(prob['check'][2]): var})
            b = ref_expr(prob['check'][1])
            pts = PTS if prob['check'][2] != 'n' else [mpmath.mpf(v) for v in (1, 2, 3, 7, 10)]
            return ('right' if same_function(a, b, var, pts) else 'wrong'), text[:120]
        if kind == 'factored':
            a = parse(text, engine)
            b = ref_expr(prob['check'][1])
            if not same_function(a, b, X):
                return 'wrong', text[:120]
            n_factors = len(sympy.Mul.make_args(sympy.factor_terms(a)))
            return ('right' if isinstance(a, sympy.Mul) or n_factors > 1 or (engine == 'qalc' and '(' in text) else 'wrong'), text[:120]
        if kind == 'roots':
            if unsolved_re.search(text):
                return 'unsolved', text[:80]
            items = split_list(('[' + text + ']') if engine == 'giac' and ',' in text and not text.lstrip().startswith(('[', 'list', 'set')) else text, engine)
            vals = []
            for it in items:
                it = re.sub(r'^x\s*=\s*', '', it.strip())
                vals.append(num(parse(it, engine)))
            refs = [num(ref_expr(r)) for r in prob['check'][1]]
            if all(abs(r.imag) < 1e-30 for r in refs):
                vals = [v for v in vals if v is not None and abs(v.imag) < 1e-15]
            if len(vals) != len(refs):
                return 'wrong', text[:120]
            left = list(refs)
            for v in vals:
                m = next((r for r in left if close(v, r, shown_tol(text, 1e-12))), None)
                if m is None:
                    return 'wrong', text[:120]
                left.remove(m)
            return 'right', text[:120]
        if kind == 'series':
            if unsolved_re.search(text):
                return 'unsolved', text[:80]
            t = re.sub(r'\+?\s*x\^\(?\d+\)?\*order_size\([^)]*\)', '', text)
            t = re.sub(r'\+?\s*O\([^)]*\)', '', t)
            t = re.sub(r'order_size\([^)]*\)', '0', t)
            a = sympy.expand(parse(t, engine))
            b = sympy.expand(ref_expr(prob['check'][1]))
            n = prob['check'][2]
            pa = sympy.Poly(sympy.series(a, X, 0, n + 1).removeO(), X) if not a.is_polynomial(X) else sympy.Poly(a, X)
            pb = sympy.Poly(b, X)
            ca = [pa.coeff_monomial(X ** k) for k in range(n + 1)]
            cb = [pb.coeff_monomial(X ** k) for k in range(n + 1)]
            return ('right' if all(sympy.simplify(u - v) == 0 for u, v in zip(ca, cb)) else 'wrong'), text[:120]
        if kind == 'ode':
            if unsolved_re.search(text) or 'dsolve' in text:
                return 'unsolved', text[:80]
            t = text.strip()
            t = re.sub(r'^\[|\]$', '', t) if engine == 'giac' and t.startswith('[') and t.count('[') == 1 else t
            t = re.sub(r'^y\s*=\s*', '', t)
            sol = parse(t, engine)
            consts = sorted([s for s in sol.free_symbols if s != X], key=str)
            order = prob['check'][2]
            if len(consts) != order:
                return 'wrong', text[:120] + ' (constants: %s)' % consts
            subs = {c: sympy.Rational(3 + 2 * j, 7) for j, c in enumerate(consts)}
            y = sol.subs(subs)
            y0, y1, y2 = y, sympy.diff(y, X), sympy.diff(y, X, 2)
            res = ref_expr(prob['check'][1]).subs({sympy.Symbol('y0'): y0, sympy.Symbol('y1'): y1, sympy.Symbol('y2'): y2})
            return ('right' if same_function(res, sympy.Integer(0), X, [mpmath.mpf('0.31'), mpmath.mpf('0.77')]) else 'wrong'), text[:120]
        if kind == 'interval':
            lo, hi = num(ref_expr(prob['check'][1])), num(ref_expr(prob['check'][2]))
            t = text.replace('−', '-')
            nums = [complex(float(v)) for v in re.findall(r'-?\d+(?:\.\d+)?', t)]
            ok = len(nums) == 2 and close(nums[0], lo, 1e-12) and close(nums[1], hi, 1e-12) and re.search(r'<|and|&&', t)
            return ('right' if ok else 'wrong'), text[:120]
        if kind == 'union':
            t = text.replace('−', '-').replace('∞', 'oo')
            nums = [float(v) for v in re.findall(r'-?\d+(?:\.\d+)?', t)]
            ok = sorted(nums) == [-2.0, 1.0] and re.search(r'or|\|\||∪|,|\)  \(', t) is not None
            return ('right' if ok else 'wrong'), text[:120]
        if kind == 'matrix':
            ref = prob['check'][1]
            t = text.split(' ≈ ')[0].split(' = ')[0]
            if engine == 'qalc':
                inner = t.strip()[1:-1] if t.strip().startswith('[') else t
                cells = [[c for c in r.strip().split('  ') if c.strip()] for r in inner.split(';')]
            else:
                rows = split_list(re.sub(r'^matrix', '', t), 'giac')
                cells = [split_list(r, 'giac') for r in rows]
            if len(cells) != len(ref) or any(len(a) != len(b) for a, b in zip(cells, ref)):
                return 'wrong', text[:120]
            ok = all(close(num(parse(a, engine)), num(ref_expr(b)), 1e-12) for ra, rb in zip(cells, ref) for a, b in zip(ra, rb))
            return ('right' if ok else 'wrong'), text[:120]
    except Exception as e:
        return 'unread', '%s | %s' % (text[:100], str(e)[:60])
    return 'unread', text[:80]


def self_check():
    bad = 0
    for p in P:
        c = p['check']
        try:
            if c[0] == 'antideriv':
                ok = ref_expr(c[1]).has(X)  # (the integrand is read; an antiderivative of SymPy cannot always be worked out in mpmath)
            elif c[0] == 'value' and c[1] != 'nan':
                ok = num(ref_expr(c[1])) is not None
            elif c[0] == 'factored':
                ok = sympy.expand(ref_expr(c[1]) - ref_expr(re.sub(r'\^', '**', p['qalc']))) == 0
            elif c[0] == 'series':
                f = {'T01': 'sin(x)', 'T02': 'exp(x)', 'T03': '1/(1-x)', 'T04': 'tan(x)', 'T05': 'log(1+x)'}[p['id']]
                ok = sympy.expand(sympy.series(ref_expr(f), X, 0, c[2] + 1).removeO() - ref_expr(c[1])) == 0
            elif c[0] == 'roots':
                ok = all(num(ref_expr(r)) is not None for r in c[1])
            else:
                ok = True
        except Exception as e:
            ok = False
            print('  ', p['id'], e)
        if not ok:
            bad += 1
        print(('ok  ' if ok else 'BAD ') + p['id'], p['text'])
    # the values written by hand, worked out by SymPy
    checks = {'D01': ('x**2*sin(x)', 0, 'pi'), 'D02': ('exp(-x**2)', 0, 'oo'), 'D03': ('log(x)', 0, 1), 'D04': ('sin(x)/x', 0, 'oo'),
              'D05': ('1/(1+x**2)', 0, 1), 'D06': ('sqrt(1-x**2)', -1, 1), 'D07': ('x**4*exp(-x)', 0, 'oo'), 'D08': ('1/(1+x**4)', 0, 'oo'),
              'D09': ('log(1+x)/x', 0, 1), 'D11': ('x/(exp(x)-1)', 0, 'oo')}
    for pid, (f, a, b) in checks.items():
        ref = next(p for p in P if p['id'] == pid)['check'][1]
        if pid == 'D04':  # (oscillating to infinity: mpmath's quadosc)
            v = mpmath.quadosc(lambda x: mpmath.sin(x) / x, [0, mpmath.inf], omega=1)
        else:
            v = sympy.N(sympy.Integral(ref_expr(f), (X, ref_expr(str(a)), ref_expr(str(b)))), 25)
        ok = abs(complex(v) - complex(sympy.N(ref_expr(ref), 25))) < 1e-15
        bad += not ok
        print(('ok  ' if ok else 'BAD ') + pid, 'numerical integral', v)
    print('%d problems, %d references not right' % (len(P), bad))
    return bad == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--giac')
    ap.add_argument('--qalc')
    ap.add_argument('--pre', default='')
    ap.add_argument('--out')
    ap.add_argument('--only')
    ap.add_argument('--timeout', type=int, default=10000)
    ap.add_argument('--self-check', action='store_true')
    a = ap.parse_args()
    if a.self_check:
        sys.exit(0 if self_check() else 1)
    pre = a.pre.split() if a.pre else []
    engines = {}
    if a.giac:
        engines['giac'] = Engine(pre + [a.giac])
    if a.qalc:
        engines['qalc'] = Engine(pre + [a.qalc])
    for e in engines.values():
        e.start()
        e.ask({'cmd': 'init'}, 60)
    only = set(a.only.split(',')) if a.only else None
    rows = []
    for p in P:
        if only and p['id'] not in only:
            continue
        row = {'id': p['id'], 'cat': p['cat'], 'text': p['text']}
        for name, eng in engines.items():
            q = p[name]
            if q is None:
                row[name] = {'status': 'n/a', 'answer': '', 'ms': 0}
                continue
            if name == 'giac':
                req = {'cmd': 'eval', 'expr': q, 'timeout': a.timeout}
            else:
                req = {'cmd': 'calc', 'expr': q, 'opts': dict(QOPTS, **p['qopts']), 'store': False, 'timeout': a.timeout, 'max_chars': 100000}
            r, secs = eng.ask(req, a.timeout / 1000 + 30)
            st, info = judge(p, name, r)
            row[name] = {'status': st, 'answer': (r.get('result') or r.get('error') or '')[:400], 'ms': round(secs * 1000),
                         'messages': [m.get('text') for m in r.get('messages', []) if isinstance(m, dict)][:3] if isinstance(r.get('messages'), list) else r.get('messages', ''),
                         'note': info if st in ('unread', 'unsolved') else ''}
        rows.append(row)
        print(p['id'], ' '.join('%s=%s(%dms)' % (n, row[n]['status'], row[n]['ms']) for n in engines), '|', ' || '.join('%s: %s' % (n, row[n]['answer'][:70]) for n in engines), flush=True)
    summary = {}
    for name in engines:
        c = {}
        for row in rows:
            c[row[name]['status']] = c.get(row[name]['status'], 0) + 1
        summary[name] = c
    print(json.dumps(summary, ensure_ascii=False))
    if a.out:
        with open(a.out, 'w') as f:
            json.dump({'summary': summary, 'rows': rows}, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
