#!/usr/bin/env python3
"""QCalc refcheck: QCalc's answers compared with mpmath.

Two ways to run it:
  refcheck.py engine [--engine CMD] [--seed N] [--only IDS] [--out DIR]
      runs QCalc's calculation engine (by default the one in app/jniLibs, the very file the app ships, under
      qemu-aarch64-static on a computer that is not arm64) with the options the app sends by default, and compares each
      answer with mpmath.
  refcheck.py shown FILE [--seed N] [--out DIR]
      compares what the app showed (FILE, written by app-shown.js: for each case the expression the app sent to the
      engine, the engine's reply and the text shown in the history) with mpmath: both the engine's reply and the text
      shown, so that a wrong answer can be told from a wrong display.

The rules of the comparison (see README.md):
  * every digit QCalc shows must be right: the shown number may differ from the reference rounded to the same last
    digit by 1 in that digit at most;
  * an approximate answer (≈) that shows fewer digits than the precision setting must still agree with the reference
    rounded to the precision (QCalc leaves out the zeros at the end); otherwise it is reported as "fewer digits", which is
    right for a constant known to fewer digits (case field "fewer");
  * an answer shown as exact (=) must be equal to the reference;
  * an exact form (1/3, 2 × √(2), π² − 4) is turned into its value and compared;
  * a case of kind "none" (1/0) must not show a value.
mpmath is used only by this test, not by the app.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

import mpmath
from mpmath import mp, mpf, mpc

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import cases as CASEMOD  # noqa: E402

SEED = 20261202
# the options the app sends to the engine by default (engineOpts() of app.js with DEFAULTS)
APP_OPTS = {"angle": "rad", "approx": "auto", "fraction": "auto", "precision": 15, "max_decimals": -1, "base": 10,
            "notation": "auto", "units": "optimal", "mixed_units": True, "complex": "rect", "grouping": False,
            "structuring": "simplify"}

# The discrepancies looked at, and what they are (category, explanation). A discrepancy listed here is reported but does
# not make the run fail; a new one does. Categories: libqalculate (an error of the engine's library), display (QCalc's
# own code shows it wrongly), reference (mpmath or the reference written here is not the right comparison),
# rule (QCalc's rule gives another answer than the reference's reading), limit (QCalc does not work it out: no wrong value).
REVIEWED = {}
try:
    from reviewed import REVIEWED  # noqa: F401,E402
except ImportError:
    pass


# ------------------------------------------------------------------ the reference
def reference(case):
    """The value of the case at two precisions well above QCalc's; (value, stable)."""
    if case['ref'] is None:
        return None, True
    vals = []
    for extra in (30, 60):
        mp.dps = case['prec'] + extra
        vals.append(eval(case['ref'], CASEMOD.NS))
    mp.dps = case['prec'] + 30
    a, b = vals
    tol = mpf(10) ** -(case['prec'] + 10)
    scale = max(abs(b), mpf(10) ** -(mp.dps - 5)) if b != 0 else mpf(1)
    return b, abs(a - b) <= tol * scale


# ------------------------------------------------------------------ reading what QCalc shows
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
DEC = re.compile(r'^([−-]?)(\d+)(?:\.(\d+))?(?:E([−+-]?\d+))?$')


def ungroup(t):
    t = re.sub(r'(?<=\d)[   ](?=\d)', '', t)
    t = re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', t)
    return t


class NotAValue(Exception):
    pass


class Exact:
    """The value of an exact form as QCalc prints it: numbers, π, e, γ, i, √, ∛, + − × · / ^, superscripts,
    implicit multiplication and a few functions. Anything else (an unknown function, a symbol, ∞) is NotAValue."""
    FUN = {'sqrt': mpmath.sqrt, 'cbrt': lambda x: CASEMOD.NS['rcbrt'](x) if isinstance(x, mpf) else mpmath.cbrt(x),
           'ln': mpmath.ln, 'log10': mpmath.log10, 'log2': lambda x: mpmath.log(x, 2), 'exp': mpmath.exp,
           'sin': mpmath.sin, 'cos': mpmath.cos, 'tan': mpmath.tan, 'arcsin': mpmath.asin, 'arccos': mpmath.acos,
           'arctan': mpmath.atan, 'sinh': mpmath.sinh, 'cosh': mpmath.cosh, 'tanh': mpmath.tanh, 'gamma': mpmath.gamma,
           'zeta': mpmath.zeta, 'erf': mpmath.erf, 'erfc': mpmath.erfc, 'abs': abs}
    NAMES = {'π': lambda: +mpmath.pi, 'pi': lambda: +mpmath.pi, 'ℯ': lambda: +mpmath.e, 'e': lambda: +mpmath.e,
             'γ': lambda: +mpmath.euler, 'i': lambda: mpc(0, 1)}

    def __init__(self, text, angle='rad'):
        # (with the angle setting in degrees or gradians, QCalc prints sin(1) for the sine of 1°: the functions of
        # angles take and give the unit of the setting)
        k = {'deg': mpmath.pi / 180, 'gra': mpmath.pi / 200}.get(angle)
        if k is not None:
            fun = dict(self.FUN)
            for n in ('sin', 'cos', 'tan'):
                fun[n] = (lambda f: lambda x: f(x * k))(self.FUN[n])
            for n in ('arcsin', 'arccos', 'arctan'):
                fun[n] = (lambda f: lambda x: f(x) / k)(self.FUN[n])
            self.FUN = fun
        t = text.replace('−', '-').replace('·', '×').replace('*', '×')
        t = re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', lambda m: '^(' + m.group(1).translate(SUP) + ')', t)
        self.toks = re.findall(r'\d+(?:\.\d+)?(?:E[-+]?\d+)?|[A-Za-zπℯγ_][A-Za-z0-9_]*|[√∛+\-×/^()]|\S', t)
        self.k = 0

    def peek(self):
        return self.toks[self.k] if self.k < len(self.toks) else None

    def take(self):
        self.k += 1
        return self.toks[self.k - 1]

    def value(self):
        v = self.sum()
        if self.peek() is not None:
            raise NotAValue('left: ' + ' '.join(self.toks[self.k:]))
        return v

    def sum(self):
        v = self.prod()
        while self.peek() in ('+', '-'):
            v = v + self.prod() if self.take() == '+' else v - self.prod()
        return v

    def prod(self):
        v = self.unary()
        while self.peek() in ('×', '/'):
            v = v * self.unary() if self.take() == '×' else v / self.unary()
        return v

    def unary(self):
        if self.peek() == '-':
            self.take()
            return -self.unary()
        if self.peek() == '+':
            self.take()
            return self.unary()
        return self.juxt()

    def starts_atom(self, t):
        return t is not None and (t[0].isdigit() or t == '(' or t in ('√', '∛') or re.match(r'[A-Za-zπℯγ_]', t))

    def juxt(self):
        v = self.power()
        while self.starts_atom(self.peek()):
            v = v * self.power()
        return v

    def power(self):
        b = self.atom()
        if self.peek() == '^':
            self.take()
            if self.peek() == '-':
                self.take()
                return b ** -self.power()
            return b ** self.power()
        return b

    def atom(self):
        t = self.take() if self.peek() is not None else None
        if t is None:
            raise NotAValue('end')
        if t[0].isdigit():
            return mpf(t)
        if t == '(':
            v = self.sum()
            if self.take() != ')':
                raise NotAValue(')')
            return v
        if t in ('√', '∛'):
            a = self.atom() if self.peek() != '(' else (self.take(), self.sum(), self.take())[1]
            return self.FUN['sqrt' if t == '√' else 'cbrt'](a)
        if t in self.FUN and self.peek() == '(':
            self.take()
            args = [self.sum()]
            while self.peek() == ',':
                self.take()
                args.append(self.sum())
            if self.take() != ')':
                raise NotAValue(')')
            return self.FUN[t](*args)
        if t in self.NAMES:
            return self.NAMES[t]()
        raise NotAValue(t)


def split_forms(text, approx):
    """The forms of an answer and whether each is claimed to be exact: [(form, exact)]."""
    text = text.strip()
    shown_prefix = None
    m = re.match(r'^([=≈])\s+', text)
    if m:
        shown_prefix = m.group(1)
        text = text[m.end():]
    parts = re.split(r' ([=≈]) ', text)
    forms = parts[0::2]
    seps = [shown_prefix or ('≈' if approx and '≈' not in text else '=')] + parts[1::2]
    out, exact = [], True
    for f, s in zip(forms, seps):
        exact = exact and s == '='
        out.append((f.strip(), exact))
    return out


def dec_parts(s):
    """A decimal number as shown → (value, place of its last digit, number of significant digits)."""
    m = DEC.match(s)
    if not m:
        return None
    sign, ip, fp, ex = m.group(1), m.group(2), m.group(3) or '', m.group(4)
    ex = int(ex.replace('−', '-')) if ex else 0
    digits = (ip + fp).lstrip('0') or '0'
    v = mpf((('-' if sign else '') + ip + ('.' + fp if fp else '')) + 'e' + str(ex))
    return v, ex - len(fp), len(digits.rstrip('0')) if digits != '0' else 1, len(digits)


def check_decimal(s, ref, exact, prec, fewer_ok):
    """The check of one decimal number shown (real). Returns (ok, problem, note)."""
    d = dec_parts(s)
    if d is None:
        return None
    v, last, sig_nz, sig = d
    if exact:
        tol = mpf(10) ** -(mp.dps - 8) * max(abs(ref), mpf(10) ** -(mp.dps - 8))
        if abs(v - ref) > tol:
            return False, 'shown as exact (=) but the value is %s' % mpmath.nstr(ref, prec + 5), None
        return True, None, None
    ulp = mpf(10) ** last
    rounded = mpmath.nint(ref / ulp) * ulp
    if abs(v - rounded) > ulp * (1 + mpf(10) ** -10):
        return False, 'wrong digits: shown %s, the value is %s' % (s, mpmath.nstr(ref, max(prec, sig) + 3)), None
    note = None
    if sig_nz < prec and ref != 0:
        # (fewer digits than the precision: right only if the digits left out are zeros, or the value is not known better)
        e10 = int(mpmath.floor(mpmath.log10(abs(ref))))
        ulp_p = mpf(10) ** (e10 - prec + 1)
        rp = mpmath.nint(ref / ulp_p) * ulp_p
        if abs(v - rp) > ulp_p * (1 + mpf(10) ** -10):
            if not fewer_ok:
                return False, 'fewer digits: %d of %d shown (%s); the value is %s' % (sig_nz, prec, s, mpmath.nstr(ref, prec + 3)), None
            note = 'fewer digits (%d of %d), as expected' % (sig_nz, prec)
    return True, None, note


def cplx_parts(f):
    """A complex decimal as shown (a + bi, a − bi, bi, −bi) → (real part or None, imaginary part), as texts."""
    m = re.match(r'^([−-]?\d[\d.]*(?:E[−+-]?\d+)?)\s*([+−-])\s*(\d[\d.]*(?:E[−+-]?\d+)?)?\s*i$', f)
    if m:
        return m.group(1), ('−' if m.group(2) in '−-' else '') + (m.group(3) or '1')
    m = re.match(r'^([−-]?)(\d[\d.]*(?:E[−+-]?\d+)?)?\s*i$', f)
    if m:
        return None, ('−' if m.group(1) else '') + (m.group(2) or '1')
    return None


def check_form(form, ref, exact, case):
    """One form against the reference: (status, problem, note); status ok/bad/novalue."""
    prec = case['prec']
    f = ungroup(form)
    unit = None
    if case['kind'] == 'unit':
        m = re.match(r'^([−-]?[\d.]+(?:E[−+-]?\d+)?)\s+(.+)$', f)
        if not m:
            return 'novalue', 'no number with a unit: %s' % form, None
        f, unit = m.group(1), m.group(2).strip()
    isref_c = isinstance(ref, mpc) and ref.imag != 0
    # a real decimal
    r = check_decimal(f, ref.real if isinstance(ref, mpc) else ref, exact, prec, case['fewer'])
    if r is not None:
        if isref_c:
            return 'bad', 'a real number shown (%s), the value is complex %s' % (form, mpmath.nstr(ref, prec)), None
        ok, prob, note = r
        if ok and unit is not None and not same_unit(unit, case['unit']):
            return 'bad', 'unit %s, not %s' % (unit, case['unit']), note
        return ('ok' if ok else 'bad'), prob, note
    # a complex decimal a ± bi
    cp = cplx_parts(f)
    if cp:
        re_s, im_s = cp
        refc = mpc(ref)
        probs, notes = [], []
        for s_, rv, nm in ((re_s, refc.real, 'real'), (im_s, refc.imag, 'imaginary')):
            if s_ is None:
                if abs(rv) > mpf(10) ** -(prec + 5) * abs(refc):
                    probs.append('%s part left out (%s)' % (nm, mpmath.nstr(rv, prec)))
                continue
            rr = check_decimal(s_, rv, exact, prec, case['fewer'])
            if rr is None:
                probs.append('cannot read %s' % s_)
            elif not rr[0]:
                probs.append(nm + ': ' + rr[1])
            elif rr[2]:
                notes.append(rr[2])
        if unit is not None and not same_unit(unit, case['unit']):
            probs.append('unit %s, not %s' % (unit, case['unit']))
        return ('bad' if probs else 'ok'), '; '.join(probs) or None, '; '.join(notes) or None
    # an exact form
    try:
        mp.dps = prec + 30
        v = Exact(f, case['angle']).value()
    except (NotAValue, ZeroDivisionError, ValueError, TypeError) as e:
        return 'novalue', 'not a value: %s (%s)' % (form, e), None
    tol = mpf(10) ** -(prec + 10) * max(abs(mpc(ref)), mpf(10) ** -(prec + 20))
    if abs(mpc(v) - mpc(ref)) > tol:
        return 'bad', 'the form %s is %s, the value is %s' % (form, mpmath.nstr(v, prec), mpmath.nstr(ref, prec)), None
    if unit is not None and not same_unit(unit, case['unit']):
        return 'bad', 'unit %s, not %s' % (unit, case['unit']), None
    return 'ok', None, None


def same_unit(a, b):
    n = lambda u: re.sub(r'\s+', '', u).replace('^−1', '⁻¹').replace('^-1', '⁻¹').replace('*', '·')
    a, b = n(a), n(b)
    if a == b:
        return True
    m = re.match(r'^1?/(.+)$', b)
    return bool(m) and a in (m.group(1) + '⁻¹',)


def judge(case, text, approx, parsed, ref, messages=()):
    """The verdict on one answer (the engine's reply or the text shown): dict(status, problems, notes)."""
    probs, notes = [], []
    text = (text or '').strip()
    if case.get('parsed') and parsed is not None and parsed != case['parsed']:
        probs.append('read as %s, the rule is %s' % (parsed, case['parsed']))
    if case['kind'] == 'none':
        has_value = False
        for form, ex in split_forms(text, approx) if text else []:
            f = ungroup(form)
            if DEC.match(f) or cplx_parts(f):
                has_value = True
        if has_value:
            probs.append('a value is shown where there is none: %s' % text)
        return dict(status='bad' if probs else 'ok', problems=probs, notes=notes)
    if not text:
        return dict(status='novalue', problems=['no answer' + (' (%s)' % '; '.join(messages) if messages else '')], notes=notes)
    st = 'ok'
    if '…' in text:
        return judge_long(case, text, approx, ref)
    novalue = []
    forms = split_forms(text, approx)
    for form, ex in forms:
        s, p, n = check_form(form, ref, ex, case)
        if s == 'bad':
            probs.append(p)
        elif s == 'novalue':
            novalue.append(p)
        if n:
            notes.append(n)
    if novalue and len(novalue) == len(forms):
        return dict(status='novalue' if not probs else 'bad', problems=probs + novalue, notes=notes)
    if probs:
        st = 'bad'
    return dict(status=st, problems=probs, notes=notes)


def judge_long(case, text, approx, ref):
    """A long answer shown with its middle left out (head … tail): the head digits and the last digits."""
    t = ungroup(re.sub(r'^[=≈]\s+', '', text.strip()))
    m = re.match(r'^([−-]?\d+\.\d+)…\s*(\d+)$', t.replace(' … ', '…').replace(' …', '…').replace('… ', '…'))
    if not m:
        return dict(status='novalue', problems=['cannot read the long answer: %s' % text[:80]], notes=[])
    head, tail = m.group(1), m.group(2)
    prec = case['prec']
    mp.dps = prec + 30
    full = mpmath.nstr(ref, prec, strip_zeros=True, min_fixed=-mpmath.inf, max_fixed=mpmath.inf)
    full = full.lstrip('-')
    probs = []
    hd = head.lstrip('−-')
    if not full.startswith(hd[:-1]):
        probs.append('head %s… is not %s…' % (head[:40], full[:40]))
    if not full.endswith(tail[:-1]) or abs(int(full[-1]) - int(tail[-1])) > 1:
        probs.append('tail …%s is not …%s' % (tail[-20:], full[-20:]))
    return dict(status='bad' if probs else 'ok', problems=probs, notes=['long answer: head and tail checked'])


# ------------------------------------------------------------------ what the app draws with KaTeX
def tex_groups(t, i):
    """The text of the brace group that starts at t[i] ('{'), and the index after it."""
    assert t[i] == '{'
    d, j = 0, i
    while j < len(t):
        if t[j] == '{':
            d += 1
        elif t[j] == '}':
            d -= 1
            if d == 0:
                return t[i + 1:j], j + 1
        j += 1
    raise NotAValue('brace')


def tex_to_plain(t):
    """The TeX source of a formula drawn by the app (mathview.js) → the plain syntax read by Exact."""
    out, i = [], 0
    names = {'times': '×', 'cdot': '×', 'approx': '≈', 'pi': 'π', 'gamma': 'γ', 'infty': '∞', 'ln': 'ln', 'log': 'log', 'sin': 'sin',
             'cos': 'cos', 'tan': 'tan', 'arcsin': 'arcsin', 'arccos': 'arccos', 'arctan': 'arctan', 'sinh': 'sinh', 'cosh': 'cosh',
             'tanh': 'tanh', 'exp': 'exp', 'displaystyle': '', 'left': '', 'right': '', 'mathrm': None, 'operatorname': None,
             'text': None, 'mathit': None, 'mathbf': None, 'frac': None, 'dfrac': None, 'tfrac': None, 'sqrt': None, 'lvert': '|', 'rvert': '|',
             'vert': '|', 'mid': '|', 'quad': ' ', 'qquad': ' ', 'mathrel': None, 'mathbin': None, 'mathord': None, 'mathpunct': None}
    while i < len(t):
        c = t[i]
        if c == '\\':
            m = re.match(r'\\([A-Za-z]+|.)', t[i:])
            name = m.group(1)
            i += len(m.group(0))
            if name in (',', ';', ':', '!', ' '):
                out.append(' ' if name != '!' else '')  # (a thin space: also between the groups of digits, removed by ungroup)
            elif name in ('{', '}'):
                out.append('(' if name == '{' else ')')
            elif name in ('frac', 'dfrac', 'tfrac'):
                while t[i] == ' ':
                    i += 1
                a, i = tex_groups(t, i)
                while t[i] == ' ':
                    i += 1
                b, i = tex_groups(t, i)
                out.append('((' + tex_to_plain(a) + ')/(' + tex_to_plain(b) + '))')
            elif name == 'sqrt':
                n = None
                if i < len(t) and t[i] == '[':
                    j = t.index(']', i)
                    n, i = t[i + 1:j], j + 1
                a, i = tex_groups(t, i)
                a = tex_to_plain(a)
                out.append('√(' + a + ')' if n is None else '∛(' + a + ')' if n.strip() == '3' else '(' + a + ')^(1/(' + n + '))')
            elif name in ('mathrm', 'operatorname', 'text', 'mathit', 'mathbf', 'mathrel', 'mathbin', 'mathord', 'mathpunct'):
                a, i = tex_groups(t, i)
                out.append(tex_to_plain(a) if name in ('mathrel', 'mathbin', 'mathord', 'mathpunct') else a)
            elif name in names:
                out.append(names[name])
            else:
                raise NotAValue('\\' + name)
        elif c == '{':
            a, i = tex_groups(t, i)
            out.append('(' + tex_to_plain(a) + ')')
        elif c == '^':
            i += 1
            if t[i] == '{':
                a, i = tex_groups(t, i)
                out.append('^(' + tex_to_plain(a) + ')')
            else:
                out.append('^' + t[i])
                i += 1
        elif c == '_':
            raise NotAValue('_')
        else:
            out.append(c)
            i += 1
    return ''.join(out)


def shown_text(segs, numfmt='auto'):
    """The answer as shown (segments of text and TeX) → one text: (text, problems of reading). numfmt: the app's number
    format (comma: 1.234,5; space: 1 234,5), turned into the engine's (1234.5)."""
    parts, probs = [], []
    for sg in segs:
        if sg['t'] == 'tex':
            try:
                tx = re.sub(r'\{\\char"([0-9A-Fa-f]+)\}', lambda m: chr(int(m.group(1), 16)), sg['v'])  # ({\char"2C}: the decimal comma)
                parts.append(' ' + tex_to_plain(tx.replace('{,}', ',').replace('{.}', '.')) + ' ')
            except (NotAValue, ValueError, IndexError, AssertionError) as e:
                probs.append('formula not read: %s (%s)' % (sg['v'][:60], e))
                parts.append(' ' + sg['v'] + ' ')
        else:
            parts.append(sg['v'])
    t = ''.join(parts).replace('​', '')
    if numfmt in ('comma', 'space'):
        t = re.sub(r'(?<=\d)[.\u202f\u2009](?=\d)', '', t)  # (the groups of digits)
        t = re.sub(r'(?<=\d),(?=\d)', '.', t).replace(';', ',')  # (the decimal comma; ; between the arguments)
    # (2.6525E32 is shown as 2.6525 × 10³²)
    t = re.sub(r'(\d)[\s  ]*×[\s  ]*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)', lambda m: m.group(1) + 'E' + m.group(2).translate(SUP).replace('-', '−'), t)
    t = re.sub(r'(\d)[\s  ]*×[\s  ]*10\^\(([−-]?\d+)\)', lambda m: m.group(1) + 'E' + m.group(2).replace('-', '−'), t)
    t = re.sub(r'\s*([=≈])\s*', r' \1 ', t)
    t = re.sub(r'(?<![\d  ])[ \t\n]+|[ \t\n]+(?![\d  ])', ' ', t).strip()
    return t, probs


# ------------------------------------------------------------------ the engine
class Engine:
    def __init__(self, cmd):
        self.cmd = cmd
        self.home = tempfile.mkdtemp(prefix='refcheck-')
        self.n = 0
        self.p = None
        self.restarts = 0

    def start(self):
        env = {'HOME': self.home, 'PATH': os.environ.get('PATH', '/usr/bin:/bin'), 'QALC_CURRENCY': 'JPY'}
        self.p = subprocess.Popen(self.cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, env=env, bufsize=1)

    def calc(self, expr, opts, timeout_ms=20000):
        if self.p is None or self.p.poll() is not None:
            if self.p is not None:
                self.restarts += 1
            self.start()
        self.n += 1
        req = {"id": self.n, "cmd": "calc", "expr": expr, "opts": opts, "timeout": timeout_ms, "store": False}
        try:
            self.p.stdin.write(json.dumps(req, ensure_ascii=False) + '\n')
            self.p.stdin.flush()
            while True:
                line = self.p.stdout.readline()
                if not line:
                    return {"ok": False, "error": "the engine stopped"}
                r = json.loads(line)
                if r.get('id') == self.n and 'event' not in r:
                    return r
        except (BrokenPipeError, ValueError) as e:
            return {"ok": False, "error": str(e)}

    def close(self):
        if self.p and self.p.poll() is None:
            self.p.stdin.close()
            try:
                self.p.wait(5)
            except subprocess.TimeoutExpired:
                self.p.kill()


def default_engine():
    src = os.path.join(REPO, 'app', 'jniLibs', 'arm64-v8a', 'libqalcengine.so')
    d = tempfile.mkdtemp(prefix='refcheck-engine-')
    exe = os.path.join(d, 'qalc-engine')
    shutil.copyfile(src, exe)  # (the file in the repository is not executable; the app makes its copy executable too)
    os.chmod(exe, 0o755)
    import platform
    return ([exe] if platform.machine() in ('aarch64', 'arm64') else ['qemu-aarch64-static', exe]), src


# ------------------------------------------------------------------ the run
def all_cases(seed):
    return CASEMOD.CASES + CASEMOD.random_cases(seed)


def opts_for(case):
    o = dict(APP_OPTS)
    o['precision'] = case['prec']
    o['angle'] = case['angle']
    return o


def verdict_row(case, ref, stable, layers):
    """layers: {'engine': judge(...), 'shown': judge(...)} → the row of the report."""
    row = dict(id=case['id'], group=case['group'], expr=case['expr'], prec=case['prec'], angle=case['angle'],
               ref=mpmath.nstr(ref, min(case['prec'] + 5, 60)) if ref is not None else None, stable=stable, rule=case.get('rule'),
               note=case.get('note'))
    row.update(layers)
    st = [v['status'] for k, v in layers.items() if isinstance(v, dict) and 'status' in v]
    row['status'] = 'bad' if 'bad' in st else 'novalue' if 'novalue' in st else 'ok'
    if not stable:
        row['status'] = 'bad'
        row.setdefault('ref_problem', 'the reference is not stable at two precisions')
    if row['status'] != 'ok':
        rv = REVIEWED.get(case['id'])
        row['review'] = dict(category=rv[0], why=rv[1]) if rv else None
    return row


def summarize(rows, seed, elapsed, mode, engine_src):
    total = len(rows)
    bad = [r for r in rows if r['status'] == 'bad']
    nov = [r for r in rows if r['status'] == 'novalue']
    unreviewed = [r for r in bad + nov if not r.get('review')]
    by_cat = {}
    for r in bad + nov:
        c = r['review']['category'] if r.get('review') else 'unreviewed'
        by_cat.setdefault(c, []).append(r['id'])
    return dict(mode=mode, seed=seed, cases=total, ok=total - len(bad) - len(nov), bad=len(bad), novalue=len(nov),
                unreviewed=len(unreviewed), by_category=by_cat, seconds=round(elapsed, 1), engine=engine_src,
                mpmath=mpmath.__version__)


def write_report(out, summary, rows):
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, 'refcheck-%s.json' % summary['mode']), 'w', encoding='utf-8') as f:
        json.dump(dict(summary=summary, rows=rows), f, ensure_ascii=False, indent=1)
    L = ['# QCalc refcheck (%s)' % summary['mode'], '',
         '- cases: %(cases)d (seed of the random ones: %(seed)d), right: %(ok)d, wrong: %(bad)d, no value: %(novalue)d, not yet looked at: %(unreviewed)d' % summary,
         '- time: %(seconds)s s; engine: %(engine)s; mpmath %(mpmath)s' % summary, '']
    for cat, ids in sorted(summary['by_category'].items()):
        L.append('## %s (%d)' % (cat, len(ids)))
        L.append('')
        for r in rows:
            if r['id'] in ids:
                probs = []
                for k in ('engine', 'shown'):
                    if isinstance(r.get(k), dict) and r[k]['status'] != 'ok':
                        probs.append('%s: %s' % (k, '; '.join(r[k]['problems'])))
                L.append('- **%s** `%s` (precision %d, %s): %s' % (r['id'], r['expr'], r['prec'], r['angle'], ' / '.join(probs)))
                if r.get('review'):
                    L.append('  - %s' % r['review']['why'])
        L.append('')
    with open(os.path.join(out, 'refcheck-%s.md' % summary['mode']), 'w', encoding='utf-8') as f:
        f.write('\n'.join(L))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('mode', choices=['engine', 'shown'])
    ap.add_argument('file', nargs='?')
    ap.add_argument('--engine', help='the command that runs the engine (default: app/jniLibs/arm64-v8a/libqalcengine.so, under qemu-aarch64-static when needed)')
    ap.add_argument('--seed', type=int, default=SEED)
    ap.add_argument('--only', help='case ids, comma separated (a prefix such as D selects a group)')
    ap.add_argument('--out', default=os.path.join(os.getcwd(), 'refcheck-out'))
    ap.add_argument('--list', action='store_true', help='write the cases as JSON (for app-shown.js) and stop')
    a = ap.parse_args()
    cs = all_cases(a.seed)
    if a.only:
        keys = a.only.split(',')
        cs = [c for c in cs if any(c['id'] == k or (len(k) == 1 and c['group'] == k) for k in keys)]
    if a.list:
        json.dump([dict(id=c['id'], expr=c['expr'], prec=c['prec'], angle=c['angle']) for c in cs], sys.stdout, ensure_ascii=False)
        return 0
    t0 = time.time()
    rows = []
    if a.mode == 'engine':
        cmd, src = (a.engine.split(), a.engine) if a.engine else default_engine()
        eng = Engine(cmd)
        for c in cs:
            if not c['app']:
                continue
            ref, stable = reference(c)
            r = eng.calc(c['expr'], opts_for(c))
            msgs = [m.get('text', '') for m in r.get('messages', [])]
            j = judge(c, r.get('result', ''), r.get('approx', False), r.get('parsed'), ref, msgs)
            j.update(result=r.get('result'), parsed=r.get('parsed'), approx=r.get('approx'), messages=msgs, error=r.get('error'))
            rows.append(verdict_row(c, ref, stable, {'engine': j}))
        eng.close()
        engine_src = os.path.relpath(src, REPO) if os.path.isabs(src) else src
    else:
        data = json.load(open(a.file, encoding='utf-8'))
        got = {d['id']: d for d in data['results']}
        engine_src = data.get('engine', '?')
        for c in cs:
            d = got.get(c['id'])
            if d is None:
                continue
            ref, stable = reference(c)
            raw = d.get('raw') or {}
            msgs = [m.get('text', '') for m in raw.get('messages', [])]
            je = judge(c, raw.get('result', ''), raw.get('approx', False), raw.get('parsed'), ref, msgs)
            je.update(result=raw.get('result'), parsed=raw.get('parsed'), approx=raw.get('approx'), messages=msgs, sent=d.get('sent'))
            if d.get('shown'):
                text, rprobs = shown_text(d['shown'], data.get('numfmt', 'auto'))
            else:
                text, rprobs = '', []
            js = judge(c, text, None, None, ref, [(d.get('msg') or {}).get('text', '')] if not text else ())
            if rprobs:
                js['notes'] = js.get('notes', []) + rprobs
            js.update(text=text, msg=(d.get('msg') or {}).get('text'))
            rows.append(verdict_row(c, ref, stable, {'engine': je, 'shown': js}))
    s = summarize(rows, a.seed, time.time() - t0, a.mode, engine_src)
    write_report(a.out, s, rows)
    print('refcheck %(mode)s: %(cases)d cases, %(ok)d right, %(bad)d wrong, %(novalue)d no value, %(unreviewed)d not yet looked at, %(seconds)s s' % s)
    for cat, ids in sorted(s['by_category'].items()):
        print('  %s: %s' % (cat, ' '.join(ids)))
    return 1 if s['unreviewed'] else 0


if __name__ == '__main__':
    sys.exit(main())
