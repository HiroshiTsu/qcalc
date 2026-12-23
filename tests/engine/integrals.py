#!/usr/bin/env python3
"""(2.2.1, NG-115, NG-400, NG-401) The antiderivatives of the engine, put back: expressions are made from a seed (powers with x in the exponent and in the base, a coefficient at x,
products with ln, sin, cos …, roots, fractions), integrated by the engine, and the answer F is differentiated by numbers, (F(p + h) − F(p − h))/2h with 60 digits,
at points on both sides of 0, and compared with the expression there. An integral the engine leaves as it is (∫ …) is no fault; an answer that is not one is.
Where the engine has no number for F (igamma of a negative number), mpmath works it out. Written for fix/engine-integrals-221.
  python3 tests/engine/integrals.py [engine] [--n 5000] [--seed 1] [--kind power|trig|root|mixed|table] [--deg] [--list] [--left] [--silent] [--full] [--only 'expression']
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when no answer is wrong and enough were compared.
"""
import json, os, platform, random, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
args = sys.argv[1:]


def opt(name, default):
    return args[args.index(name) + 1] if name in args else default


VALUED = ('--n', '--seed', '--kind', '--only')
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in VALUED)]
if free:
    CMD = [free[0]]
else: # (the app's engine: run as it is on an arm64 computer, GitHub's, which has no qemu; under qemu on another; a copy that may be started, as engine-defs.py)
    exe = os.path.join(tempfile.mkdtemp(), 'qalc-engine')
    shutil.copyfile(os.path.join(ROOT, 'app/jniLibs/arm64-v8a/libqalcengine.so'), exe)
    os.chmod(exe, 0o700)
    CMD = ([] if platform.machine() in ('aarch64', 'arm64') else [os.environ.get('QEMU', 'qemu-aarch64-static')]) + [exe]
N, SEED, KIND, ONLY, DEG = int(opt('--n', '5000')), int(opt('--seed', '1')), opt('--kind', ''), opt('--only', ''), '--deg' in args
R = random.Random(SEED)
POINTS = ['0.37', '1.23', '2.71', '(-0.83)', '(-2.3)']
H = '10^(-20)'


def ask(reqs):
    """the engine's replies by id; a request it ended on (or was stopped at) has none, and the rest is asked of a new one"""
    out, left = {}, list(reqs)
    while left:
        text = ''.join(json.dumps(r) + '\n' for r in left)
        p = subprocess.run(CMD, input=text, capture_output=True, text=True, env={**os.environ, 'HOME': tempfile.mkdtemp()})
        got = 0
        for line in p.stdout.splitlines():
            try:
                j = json.loads(line)
            except ValueError:
                continue
            if 'ok' in j and 'event' not in j:
                out[j['id']] = j
                got += 1
        if got >= len(left):
            break
        left = left[got + 1:]
    return out


pick = R.choice


def num():
    return pick(['2', '3', '5', '0.5', '0.6', '1.5', '7', '(1/3)', '(-2)', '10', 'pi', 'sqrt(2)', 'e'])


def lin():
    k = R.random()
    if k < .35:
        return 'x'
    if k < .6:
        return '(%s*x)' % num()
    if k < .8:
        return '(%s*x+%s)' % (num(), num())
    if k < .9:
        return '(x%s%s)' % (pick('+-'), num())
    return pick(['(x^2)', '(-x)', '(x/3)', '(x^2+1)', '(1-x)', '(1-x^2)', '(x^2+x+1)', '(2-3*x^2)'])


def power():
    k = R.random()
    if k < .22:
        return '%s^%s' % (num(), lin())
    if k < .44:
        return '%s^%s' % (lin(), pick(['x', 'x', '(2*x)', '(x+1)', '(-x)', '(x^2)', '(x/2)', '(1/x)', '(3-x)']))
    if k < .7:
        return '%s^%s' % (lin(), pick(['2', '3', '(-1)', '(-2)', '(1/2)', '(-1/2)', '(1/3)', '1.5', '(-3/2)', 'pi']))
    if k < .85:
        return 'e^%s' % lin()
    return '(%s*%s^x)' % (num(), pick(['x', '2', 'x', '0.6']))


def trig():
    return pick(['sin', 'cos', 'tan', 'sin', 'cos', 'sinh', 'cosh', 'tanh', 'asin', 'acos', 'atan', 'sec', 'csc', 'cot']) + '(' + lin() + ')' + pick(['', '', '', '^2', '^3', '^(-1)'])


def log():
    return pick(['ln(%s)', 'ln(%s)', 'ln(%s)^2', 'log10(%s)', '1/ln(%s)', 'ln(abs(%s))']) % lin()


def root():
    return pick(['sqrt(%s)', '1/sqrt(%s)', 'cbrt(%s)', 'sqrt(%s)^3', 'abs(%s)']) % lin()


def other():
    return pick(['erf(%s)', 'x', 'x^2', '1/x', '1/%s', 'e^(-x^2)', '1/(%s)^2']).replace('%s', lin())


def table():
    """the shapes the engine has a formula for, with the coefficients that are special cases in it (1, −1, 0)"""
    c = lambda *zero: pick(['1', '1', '1', '2', '3', '0.5', '(1/3)', '(-1)', '(-2)', *zero])
    quad = '(%s*x^2+%s*x+%s)' % (c('0'), c('0', '0'), c('0'))
    line = '(%s*x+%s)' % (c(), c('0'))
    k = R.random()
    if k < .5:
        return 'x^%s*%s^%s' % (pick(['0', '1', '2', '3', '(-1)', '(-1)', '(-2)', '(-3)', '(1/2)', '(-1/2)']), pick([quad, quad, line, '(%s*x^%s+%s)' % (c(), pick('34'), c())]),
                               pick(['(-1)', '(-2)', '(-3)', '2', '(1/2)', '(-1/2)', '(-1/2)', '(3/2)', '(-3/2)', '(5/2)', '(-5/2)', '(1/3)']))
    if k < .85:
        f = pick('sin cos tan sinh cosh tanh asin acos atan asinh acosh atanh ln erf erfi sec csc cot sgn abs Ei Si Ci'.split())
        return 'x^%s*%s(%s)^%s' % (pick(['0', '0', '1', '2', '3', '(-1)', '(-2)', '(-3)', '(1/2)']), f, pick([line, line, line, '(%s*x^2)' % c(), '(%s/x)' % c(), 'sqrt(x)']),
                                   pick(['1', '1', '1', '2', '3', '4', '(-1)', '(-2)']))
    if k < .93:
        return '1/(%s*%s(%s)+%s)' % (c(), pick('sin cos tan sinh cosh tanh exp ln'.split()), line, c())
    return '%s(%s)*%s(%s)' % (pick('sin cos sinh cosh exp'.split()), line, pick('sin cos sinh cosh exp'.split()), line)


KINDS = {'table': [table], 'power': [power], 'trig': [trig, power], 'root': [root, power], 'mixed': [power, trig, log, root, other]}


# always asked: what was wrong before the patch integrals (NG-115 and what was found with it)
FIXED = ['(2*x)^x', '2^x*x^x', '(0.6*x)^x', '(x/3)^x', 'x^(1/x)*3^x', '7*x^x*e^x',  # (NG-115: the formula of x^n*a^x with x in n)
         'erf(x^2)', 'x^(-2)*e^(-x^2)', 'x^2*e^(-x^4)', 'x^3*erf(1/x)', 'x^(-2)*Ei(-x^2)', 'sin(x^2)', 'x^3*erf(3*x-2)', 'x*e^(-x^2)',  # (NG-400: the sign below 0, y = x^2)
         '1/(x*sqrt(x^2+x+1))', '1/(x*sqrt(2*x-x^2))', '1/(x*sqrt(3*x^2+5*x))', 'asinh(1-x)/x^2', 'acos(1-x)/x^2',  # (NG-401: the formula of 1/(x*sqrt(ax+bx^2+c)) with b = 1, c = 0)
         'ln(root(x,4))', 'ln(root(3*x,5))', 'ln(root(x,3))', 'log10(root(x,2))', 'ln(root(2*x+1,4))']  # (NG-504: the formula of ln(root(ax, n)) with n not 3)


def made():
    F = KINDS[KIND or pick(['power', 'trig', 'root', 'mixed', 'mixed', 'mixed', 'table', 'table', 'table'])]
    t = ['(' + pick(F)() + ')' for _ in range(1 if F == [table] else pick([1, 2, 2, 2, 3]))]
    s = t[0]
    for x in t[1:]:
        s += pick(['*', '*', '*', '*', '/', '+', '-']) + x
    return s


def bars(t):
    """|a| as abs(a): an opening bar comes after a space, a bracket or another opening bar"""
    out, last = [], None
    for k, ch in enumerate(t):
        if ch != '|':
            out.append(ch)
            continue
        opening = (last if k and t[k - 1] == '|' else k == 0 or t[k - 1] in ' (×/−+')
        out.append(' abs(' if opening else ')')
        last = opening
    return ''.join(out)


def python(t):
    """the engine's writing of an expression as Python with mpmath"""
    for a, b in (('²', '^2'), ('³', '^3'), ('⁴', '^4'), ('⁵', '^5'), ('⁶', '^6'), ('⁷', '^7'), ('⁸', '^8'), ('⁹', '^9'), ('−', '-'), ('×', '*'), ('·', '*'), ('√', 'sqrt'), ('π', ' pi '), ('^', '**')):
        t = t.replace(a, b)
    t = re.sub(r'\s*rad(\*\*2)?', '', t)
    names = 'igamma|artanh|arcosh|arsinh|arcsin|arccos|arctan|sgn|Si|Ci|Li|sqrt|cbrt|ln|log10|erfi|erf|fabs|abs|exp|asinh|acosh|atanh|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sec|csc|cot|Ei|pi|e|x|i'
    tok = re.findall(r'\*\*|\d+\.?\d*|%s|[()*/+,-]' % names, t)
    if ''.join(tok) != re.sub(r'\s', '', t):
        return None
    out = []
    for k in tok:
        value = re.match(r'\d|[A-Za-z]|\(', k)
        if out and value and (out[-1] == ')' or re.match(r'\d', out[-1]) or out[-1] in ('pi', 'e', 'x', 'i')):
            out.append('*')
        out.append(k)
    return ''.join("mpf('%s')" % k if re.match(r'\d', k) else k for k in out)


def by_mpmath(F, f, p):
    """the same difference by mpmath, for an F the engine has no number for (igamma of a negative number); None: no number here either"""
    try:
        import mpmath as mp
    except ImportError:
        return None
    a, b = python(F), python(f)
    if not a or not b:
        return None
    env = {n: getattr(mp, n) for n in 'sqrt cbrt ln log10 erf erfi asin acos atan asinh acosh atanh sinh cosh tanh sin cos tan sec csc cot exp fabs mpf pi e'.split()}
    env.update(igamma=mp.gammainc, Ei=mp.ei, abs=mp.fabs, sgn=mp.sign, Si=mp.si, Ci=mp.ci, Li=mp.polylog, artanh=mp.atanh, arcosh=mp.acosh, arsinh=mp.asinh,
               arcsin=mp.asin, arccos=mp.acos, arctan=mp.atan, i=mp.mpc(0, 1))
    with mp.workdps(60):
        try:
            v, h = mp.mpf(p.strip('()')), mp.mpf(10) ** -20
            at = lambda s, q: eval(s, {**env, 'x': q})
            w = at(b, v)
            return bool(abs(at(a, v + h) - at(a, v - h) - 2 * h * w) / (2 * h * (1 + abs(w))) < 1e-10)
        except (ArithmeticError, ValueError, TypeError, SyntaxError):
            return None


def main():
    base = {'angle': 'deg' if DEG else 'rad', 'precision': 15, 'base': 10, 'units': 'auto', 'structuring': 'simplify', 'approx': 'exact'}
    ex = [ONLY] if ONLY else list(FIXED)
    seen = set(ex)
    while len(ex) < N and not ONLY:
        e = made()
        if 'x' in e.replace('exp', '') and e not in seen:
            seen.add(e)
            ex.append(e)
    first = {}
    for k in range(0, len(ex), 250):
        part = list(enumerate(ex))[k:k + 250]
        first.update(ask([{'id': i + 1, 'cmd': 'calc', 'expr': 'integrate(%s)' % e, 'opts': base, 'timeout': 4000, 'input': True, 'max_chars': 60000} for i, e in part]))
    asks, at, left, none, forms, plain = [], {}, 0, 0, {}, {}
    fine = {**base, 'approx': 'approx', 'precision': 60}
    for i, e in enumerate(ex):
        j = first.get(i + 1)
        t = (j or {}).get('input') or (j or {}).get('result') or ''
        if not j or not j.get('ok') or j.get('timeout') or not t:
            none += 1
            continue
        if re.search(r'∫|integrate\(|undefined', t):
            left += 1
            continue
        forms[i] = t
        F = re.sub(r"(?<![A-Za-z])(e?)C(?![a-wyzA-Z])", r'\1(0)', t)  # (C, eC, πC, Cx)
        F = bars(F)
        plain[i] = F
        put = lambda s, v: re.sub(r"(?<![A-Za-z\\])([ei]?)\\?x(?![a-wyzA-Z(])", lambda m: (m.group(1) + '*' if m.group(1) else '') + '(' + v + ')', s)  # (ex: e times x)
        for p in POINTS:
            q = len(asks) + 1
            f = put(e, p)
            asks.append({'id': q, 'cmd': 'calc', 'opts': fine, 'timeout': 4000,
                         'expr': 'abs((%s)-(%s)-2*%s*(%s))/(2*%s*(1+abs(%s)))' % (put(F, p + '+' + H), put(F, p + '-' + H), H, f, H, f)})
            at[q] = (i, p)
            asks.append({'id': q + 1, 'cmd': 'calc', 'opts': fine, 'timeout': 4000, 'expr': 'im(%s)' % f})
    got = {}
    for k in range(0, len(asks), 500):
        got.update(ask(asks[k:k + 500]))
    res, dumb = {}, {}
    for q, (i, p) in at.items():
        im = str((got.get(q + 1) or {}).get('result'))
        if im != '0':
            if not re.search(r'\d', im):
                dumb.setdefault(i, []).append((p, 'expression: ' + im[:60]))
            continue  # (the expression is not real there: a root of a negative number)
        r = str((got.get(q) or {}).get('result', '')).split('≈')[-1].split(' = ')[-1].replace('−', '-').replace('E', 'e').strip()
        r = re.sub(r'\s*[+-]\s*0i$', '', r.split('±')[0])
        if '/' in r:
            a = r.split('/')
            r = str(float(a[0]) / float(a[1])) if re.fullmatch(r'\s*[\d.]+\s*/\s*[\d.]+\s*', r) else ''
        try:
            v = float(r)
        except ValueError:
            ok = by_mpmath(plain[i], ex[i], p)
            if ok is None:
                dumb.setdefault(i, []).append((p, r[:80]))
            else:
                res.setdefault(i, {})[p] = ok
            continue  # (no value there; --silent lists them)
        # (an answer that is wrong by the engine's own numbers is looked at by mpmath too: with 60 digits the engine can lose the difference itself, NG-402)
        res.setdefault(i, {})[p] = v < 1e-10 or by_mpmath(plain[i], ex[i], p) is True
    wrong = [i for i, w in res.items() if not all(w.values())]
    silent = len(forms) - len(res)
    for i in wrong:
        print('NG ', ex[i], '=', forms[i][:200], '| wrong at', [p for p, ok in res[i].items() if not ok], 'right at', [p for p, ok in res[i].items() if ok])
    if '--silent' in args:
        for i in dumb:
            print('?? ', ex[i], '=', forms[i][:160], dumb[i])
    if '--left' in args:
        for i, e in enumerate(ex):
            if i not in forms:
                print('-- ', e)
    if '--full' in args:
        for i in forms:
            print(forms[i], '\n', plain[i])
    if '--list' in args:
        for i in forms:
            print('   ', ex[i], '=', forms[i][:160], res.get(i))
    print(json.dumps({'seed': SEED, 'expressions': len(ex), 'answered': len(forms), 'compared': len(res), 'wrong': len(wrong), 'no_value': silent, 'points_without_value': sum(len(d) for d in dumb.values()), 'left': left, 'none': none}))
    return 0 if not wrong and (ONLY or len(res) * 10 >= len(ex) * 3) else 1


if __name__ == '__main__':
    sys.exit(main())
