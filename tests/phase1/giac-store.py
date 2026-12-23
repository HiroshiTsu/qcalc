#!/usr/bin/env python3
"""(2.2.1, K9 of handoff/plan/refactor-prevention-221.md, the owner's decision) The Giac engine keeps nothing but its rules: the definitions of
app/assets/cas.js (RULES: names qr_… and qcalc_…) are taken; any other store in a request (:=, =>, =<, a function defined, purge, assume)
is refused before Giac works it out, and the name stays as it was. Until then a request to Giac could leave a value behind in its session
(RF-1: 3 => k, then k*t was 3 t); the page refuses such text since fix/giac-store-221, the engine now too.
  GS01 the rules of cas.js defined in one request, as the page sends them; qcalc_defint answers with them
  GS02 a store refused: k := 3, 3 => k, f(x) := x^2, purge(x), assume(x > 0), and one inside an expression (1 + (k := 3))
  GS03 nothing was kept: k, f(2) and x as they were
  GS04 the control: integrate(x^2, x), a list, an equation solved, as before
((2.2.1, R1 of handoff/reviews/qcalc-impl2-221.md and T1 of refactor-prevention-221 appendix C, the owner's decisions) nor a setting nor a
variable: the engine keeps the settings and the variables before each request and puts them back after it (the rules excepted). A function
of Giac's settings inside a request (DIGITS, Digits:=, angle_radian, complex_mode, approx_mode, cas_setup, maple_mode, python_compat, …)
works in that request only. Until then evalf(pi) after laplace(t,t,s)+DIGITS(25)*0 had 25 digits, sin(90) after angle_radian(0) was 1.
A new random seed (srand, randseed, RandSeed) is refused as a store: the generator itself is not put back (each request would then draw
the same numbers).
  GS05 DIGITS: DIGITS(25) holds in its request (evalf(pi) there has 25 digits); after it, and after Digits:=40, evalf(pi) as before
  GS06 angle_radian and complex_mode: sin(90) and solve(x^2+4=0, x) as before after angle_radian(0) and complex_mode(1)
  GS07 every function: each name of the engine's list of Giac's built-in functions ("functions", with their other names) asked as
       name(0), name(1), name(x), ((R1-a) name(1, 2), name(−1, 1, …, 6, 1) (13 numbers) and name([1, 2, 3])); the engine's "state" (its settings, the variables with their values, the functions the lexer
       knows, the mark of what the whole process keeps) after each is the state just before it. A request after which the engine ended (it
       changed what the process keeps and said "restart", it did not stop, or it ended): a new engine with the rules, counted
  GS08 the others: approx_mode(1), cas_setup(…) (also the threads and recursion of the process), epsilon, with_sqrt, maple_mode(1),
       python_compat(2), ((2.2.1, 08:2x) max_alg_ext_order_size(1): a setting of the whole process): cas_setup(), maple_mode(),
       python_compat(), integrate(x^2, x, 0, 1) and normald(0) (1/√(2*pi)) as before; srand(5), randseed(5), RandSeed(5) refused
  GS09 also after an error (DIGITS(30)*0 + error("…")) and after a stop (angle_radian(0)*0 + size(seq(k, k, 1, 10^8)), 300 ms):
       evalf(pi) and sin(90) as before
  GS10 a rule defined in a request stays, with a setting function in the same request (qr_gs10(x) := x + 1; DIGITS(30)): the state
       after it differs from the state before by the rule only
((2.2.1, R18, D-154) the engine works out only the functions QCalc uses (giac-engine.cc GIAC_ALLOWED): any other is refused at once: {"ok": false,
"code": "refused", "name"}; the page says "the function … cannot be used in QCalc". GS11 and GS13 to GS15 ask the engine as the app has it; all the
others run it with QCALC_GIAC_ANY=1, which lets any function through, so that what puts the settings back is still tested by itself, whatever is
allowed later. There the functions of giac-dangers.json are left out: they end the engine, never end, keep a value or touch files (found by GS07 of
12-22 and giac-order.py while the engine had a table of the functions refused).
  GS07 also: no request ends the engine or fails to stop (each answers, is stopped in its time, or is refused); with GIAC_STORE_OUT, the
       answer of each request is written too (to compare two engines: the answers of the functions not refused the same)
  GS12 (R1-a of the review b of 12-22) xyztrange(…13 numbers), gbasis_max_pairs(0), modgcd_cachesize(5), debug(1), watch(x), and what
       tests/phase1/giac-order.py found (draw_line, pixon, SetFold(x), ZoomSto, plotfield, strassen_limit, invd_blocksize, grobx_on): what
       the process keeps; xyztrange(0), modgcd_cachesize(x), gbasis_max_pairs(x), a rule (qcalc_defint, with its notes), get_pixel, show,
       SetFold(0), ZoomRcl(0), plotfield(0) … after them as before
  GS11 the engine as the app has it: every name of "functions" that is no other name of an allowed one is refused with a name, in 2 forms and inside
       an expression; those of giac-dangers.json in all 6 forms; none ends it. The rules, and factor (not used by QCalc): refused
  GS14 there each allowed function in the 6 forms: none ends the engine or fails to stop, and the state after it is the state before
  GS15 there what the page asks: the forms of cas.js, the checks (singular, seq(sign(evalf(subst( …, romberg), y(x), stores refused as before
Usage: python3 -I tests/phase1/giac-store.py <giac-engine> [qemu] [--quick] [--reverse]
  (the engine runs in a new empty folder: a built-in function that writes a file writes it there. --quick: GS07 with name(x) only)
"""
import json, os, re, subprocess, sys, tempfile

args = [a for a in sys.argv[1:] if a not in ('--quick', '--reverse')]
quick = '--quick' in sys.argv
reverse = '--reverse' in sys.argv  # (GS07 from the last request to the first: an answer that differs from the other order is one that
# depends on what came before it, a state the engine's "state" does not show; tests/phase1/giac-order.py compares the two answers files)
eng = os.path.abspath(args[0])
cmd = ([args[1]] if len(args) > 1 else []) + [eng]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1]
rules = [json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body)]
folder = tempfile.mkdtemp(prefix='giac-store-')
n = [0]
results = []
KEEPS = 'A calculation in Giac cannot define or save anything'
E = {}


def limit():  # (on a PC: at most 3 GB of memory, so that a built-in function that takes all it can does not stop the other programs)
    import resource
    resource.setrlimit(resource.RLIMIT_AS, (3 << 30, 3 << 30))


not_utf8 = []


def start(app=False):  # (app: the engine as the app has it; else any function may be asked)
    # ((R1-a forms) a reply that is not UTF-8 (a byte of a file read) is read with U+FFFD, and GS07 counts it)
    E['p'] = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, encoding='utf-8',
                              errors='replace', cwd=folder,
                              env={k: v for k, v in os.environ.items() if k != 'QCALC_GIAC_ANY'} if app else dict(os.environ, QCALC_GIAC_ANY='1'),
                              preexec_fn=None if len(args) > 1 else limit)
    send({'cmd': 'init'})


def send(req):
    n[0] += 1
    req = dict(req, id=n[0])
    try:
        E['p'].stdin.write(json.dumps(req) + '\n')
        E['p'].stdin.flush()
        line = E['p'].stdout.readline()
    except (BrokenPipeError, OSError):
        line = ''
    if not line:
        return {'ok': False, 'ended': True}
    if '\ufffd' in line:  # (bytes that are not UTF-8 in the reply itself: the engine writes U+FFFD as \ufffd)
        not_utf8.append(req.get('expr') or req.get('cmd'))
    return json.loads(line)


def ask(expr, timeout=20000):
    return send({'cmd': 'eval', 'expr': expr, 'timeout': timeout})


def check(case, ok, what, got):
    results.append({'case': case, 'ok': bool(ok)})
    print(('PASS ' if ok else 'FAIL ') + case + ' ' + what + ('' if ok else '  ← ' + str(got)[:600]))


def state():
    s = send({'cmd': 'state'})
    return {k: s.get(k) for k in ('ok', 'settings', 'variables', 'process')}


def differences(a, b):
    out = []
    for k in ('settings', 'variables'):
        x, y = a.get(k) or {}, b.get(k) or {}
        out += [k + '.' + name for name in sorted(set(x) | set(y)) if x.get(name) != y.get(name)]
    out += [k for k in ('ok', 'process') if a.get(k) != b.get(k)]
    return out


start()
r = ask(';'.join(rules))
d = ask('qcalc_defint(ln(1+x)/x, x, 0, 1)')
check('GS01', r.get('ok') and d.get('ok') and 'pi' in (d.get('result') or ''), 'the rules of cas.js defined in one request; qcalc_defint answers with them', [r, d])
stores = ['k := 3', '3 => k', 'f(x) := x^2', 'purge(x)', 'assume(x > 0)', '1 + (k := 3)']
got = [ask(s) for s in stores]
refused = lambda q: q.get('ok') is False and 'cannot define or save' in (q.get('error') or '')
check('GS02', all(refused(q) for q in got), 'a store refused: ' + ', '.join(stores), got)
k, f2, x = ask('k'), ask('f(2)'), ask('x')
check('GS03', k.get('result') == 'k' and f2.get('result') == 'f(2)' and x.get('result') == 'x', 'nothing was kept: k, f(2) and x as they were', [k, f2, x])
i, l, s = ask('integrate(x^2, x)'), ask('[1, 2, 3] * 2'), ask('solve(x^2 = 4, x)')
check('GS04', i.get('ok') and 'x^3' in (i.get('result') or '') and l.get('ok') and s.get('ok') and '2' in (s.get('result') or ''),
      'the control: integrate(x^2, x), a list, an equation solved', [i, l, s])

pi12 = ask('evalf(pi)').get('result')
in_req = ask('DIGITS(25)*0 + evalf(pi)').get('result') or ''
after = [ask('laplace(t, t, s) + DIGITS(25)*0'), ask('evalf(pi)'), ask('Digits := 40'), ask('evalf(pi)')]
check('GS05', pi12 == '3.14159265359' and in_req.startswith('3.141592653589793238462643') and after[0].get('result') == '1/s^2'
      and after[1].get('result') == pi12 and after[3].get('result') == pi12,
      'DIGITS(25) holds in its request only; evalf(pi) after it and after Digits := 40 as before (' + str(pi12) + ')', [pi12, in_req, after])
sin0, sol0 = ask('sin(90)').get('result'), ask('solve(x^2 + 4 = 0, x)').get('result')
a = ask('laplace(t, t, s) + angle_radian(0)*0')
sin1 = ask('sin(90)').get('result')
c = ask('laplace(t, t, s) + complex_mode(1)*0')
sol1 = ask('solve(x^2 + 4 = 0, x)').get('result')
check('GS06', sin0 == 'sin(90)' and sol0 == '[]' and a.get('ok') and c.get('ok') and sin1 == sin0 and sol1 == sol0,
      'sin(90) and solve(x^2+4=0, x) as before after angle_radian(0) and complex_mode(1)', [sin0, sol0, a, sin1, c, sol1])

# GS07: every built-in function, and the state before and after it
names = send({'cmd': 'functions'}).get('functions') or []
# ((R1-a of QCalc実装2's review b, 12-22) also two arguments, four numbers and more, and a list: a function that changes something only
# with more (xyztrange) was not found with one)
forms = ['({})'.format(v) for v in (['x'] if quick else ['0', '1', 'x', '1, 2', '-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, 1', '[1, 2, 3]'])]
dangers = {n for l in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'giac-dangers.json'))).values() for n in l}
all_forms = ['({})'.format(v) for v in ('0', '1', 'x', '1, 2', '-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, 1', '[1, 2, 3]')]
base = state()
asked, changed, ended, renewed, unstopped, stopped, refusals, said, answers = 0, [], [], [], [], 0, 0, [], {}
for name in (n for n in (names[::-1] if reverse else names) if n not in dangers):
    for f in (forms[::-1] if reverse else forms):
        q = ask(name + f, 2000)
        asked += 1
        answers[name + f] = 'ended' if q.get('ended') else 'restart' if q.get('restart') else str(q.get('result') if q.get('ok') else 'error: ' + str(q.get('error')))[:300]
        if q.get('code') == 'refused':
            said.append(name + f)
        if q.get('ended') or q.get('restart'):
            (renewed if q.get('restart') and not q.get('timeout') else unstopped if q.get('restart') else ended).append(name + f)
            if E['p'].poll() is None:
                E['p'].kill()
            E['p'].wait()
            start()
            ask(';'.join(rules))
            base = state()  # (the state of the new engine: the next request is compared with it)
            continue
        stopped += 1 if q.get('timeout') else 0
        refusals += 1 if refused(q) else 0
        now = state()
        diff = differences(base, now)
        if diff:
            changed.append([name + f, diff[:8]])
        base = now  # (each request against the state just before it)
print('GS07: %d names, %d requests; %d refused as a store, %d stopped; a new engine after %d (what the process keeps changed: %s), '
      'after %d that did not stop (%s) and %d after which the engine ended (%s); %d refused as a function QCalc does not use'
      % (len(names), asked, refusals, stopped, len(renewed), renewed[:12], len(unstopped), unstopped[:40], len(ended), ended[:40], len(said)))
if os.environ.get('GIAC_STORE_OUT'):  # (the whole lists, for the record)
    json.dump({'names': len(names), 'asked': asked, 'renewed': renewed, 'unstopped': unstopped, 'ended': ended, 'changed': changed,
               'refused': said, 'not_utf8': not_utf8, 'answers': answers}, open(os.environ['GIAC_STORE_OUT'], 'w'), indent=1, ensure_ascii=False)
check('GS07', len(names) > 1000 and base.get('ok') and base.get('settings') and not changed and not ended and not unstopped and not not_utf8,
      'every built-in function (%d names, %d requests): the state after each is the state before; none ends the engine or fails to stop; '
      'each reply is UTF-8' % (len(names), asked), [changed[:20], ended, unstopped, not_utf8[:20]])

if E['p'].poll() is not None:
    start()
    ask(';'.join(rules))
look = lambda: [ask(e).get('result') for e in ('cas_setup()', 'maple_mode()', 'python_compat()', 'integrate(x^2, x, 0, 1)', 'normald(0)')]
before = look()
sets = ['approx_mode(1)*0', 'cas_setup(1, 1, 1, 0, 0, [1e-3, 1e-9], 30, [1, 50, 0, 5], 1, 0, 1, 0)*0', 'epsilon(1e-3)*0', 'with_sqrt(0)*0',
        'maple_mode(1)*0', 'python_compat(2)*0', 'max_alg_ext_order_size(1)*0']
done = [ask(s) for s in sets]
later = look()
seeds = [ask(s) for s in ('srand(5)', 'randseed(5)', 'RandSeed(5)', '1 + srand(5)*0')]
check('GS08', before[3] == '1/3' and all(q.get('ok') for q in done) and later == before and all(refused(q) for q in seeds),
      'approx_mode, cas_setup, epsilon, with_sqrt, maple_mode, python_compat do not stay; srand, randseed, RandSeed refused',
      [before, done, later, seeds])
# GS12 (R1-a): what the whole process keeps, read with the functions themselves (the state of the engine before 2.2.1 has none of it)
see = lambda: [ask('xyztrange(0)').get('result'), ask('modgcd_cachesize(x)').get('result'), ask('gbasis_max_pairs(x)').get('result'),
               {k: v for k, v in ask('qcalc_defint(ln(1+x)/x, x, 0, 1)').items() if k not in ('id', 'ms')}] + [
               str(ask(e).get('result')) for e in ('get_pixel(1, 2)', 'pixon([])', 'show(0)', 'SetFold(0)', 'ZoomRcl(0)', 'plotfield(0)',
                                                    'strassen_limit(x)', 'invd_blocksize(x)', 'grobx_on(x)')]
ask('qcalc_defint(ln(1+x)/x, x, 0, 1)')  # (Giac says some of its notes once)
was = see()
moved = [ask(s) for s in ('xyztrange(-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, 1)', 'gbasis_max_pairs(0)', 'modgcd_cachesize(5)', 'debug(1)',
                          'watch(x)', 'laplace(t, t, s) + xyztrange(-7, 7, -7, 7)*0', 'draw_line(0, 2, 5, 2, 4)', 'pixon(3)', 'pixon(1, 2)',
                          'SetFold(x)', 'ZoomSto(0)', 'plotfield([1, 1], [x, y])', 'strassen_limit(5)', 'invd_blocksize(5)', 'grobx_on(1)')]
now12 = see()
check('GS12', was[0] and was[3].get('ok') and now12 == was,
      'the plot ranges (xyztrange), gbasis_max_pairs, modgcd_cachesize, the debugger (debug(1), watch), the screen and pixels (draw_line, '
      'pixon), the folder (SetFold), ZoomSto, plotfield\'s last field and the plot history, strassen_limit, invd_blocksize, grobx_on do not '
      'stay', [was, moved, now12])
e = ask('DIGITS(30)*0 + error("stop here")')
pi_e = ask('evalf(pi)').get('result')
s = ask('angle_radian(0)*0 + size(seq(k, k, 1, 10^8))', 300)
sin_s = ask('sin(90)').get('result')
check('GS09', e.get('ok') is False and pi_e == pi12 and s.get('timeout') is True and not s.get('restart') and sin_s == 'sin(90)',
      'after an error and after a stop: evalf(pi) and sin(90) as before', [e, pi_e, s, sin_s])
if E['p'].poll() is not None:  # (GS09 ended the engine)
    start()
    ask(';'.join(rules))
base = state()
rule = ask('qr_gs10(x) := x + 1; DIGITS(30)')
mid = state()
used = ask('qr_gs10(2)')
check('GS10', rule.get('ok') and used.get('result') == '3' and differences(base, mid) == ['variables.qr_gs10'],
      'a rule defined in a request (with DIGITS(30)) stays; nothing else of the request does', [rule, differences(base, mid), used])
# the engine as the app has it: only the functions of its table (R18)
E['p'].kill()
E['p'].wait()
renewals = []


def again(what, q):  # (an engine that ended or did not stop: noted, and a new one)
    if q.get('ended') or q.get('restart'):
        renewals.append([what, 'ended' if q.get('ended') else 'did not stop' if q.get('timeout') else 'the process changed'])
        E['p'].kill()
        E['p'].wait()
        start(True)
        ask(';'.join(rules))
    return q


start(True)
rule0, table = ask(';'.join(rules)), send({'cmd': 'functions'})
may, unknown = set(table.get('allowed_names') or []), table.get('allowed_unknown')
no = lambda q: q.get('ok') is False and q.get('code') == 'refused' and bool(q.get('name')) and q['name'] in (q.get('error') or '')
bad = []
# (constants of Giac's, no functions: red(0) is red × 0)
CONSTANTS = {'MAXREAL', 'MINREAL', 'black', 'blue', 'cyan', 'filled', 'green', 'hidden_name', 'magenta', 'red', 'white', 'yellow'}
for nm in names:
    if nm in may or nm in CONSTANTS:
        continue
    for f in all_forms if nm in dangers else ['(0)', '(x, 1)']:
        if not no(again(nm + f, ask(nm + f, 2000))):
            q = ask(nm + f, 2000)
            bad.append([nm + f, {k: q.get(k) for k in ('ok', 'code', 'name', 'error', 'result')}])
    if nm in dangers and not no(again(nm, ask('laplace(t, t, s) + ' + nm + '(0)', 2000))):
        bad.append(['laplace + ' + nm])
# (words of the language, and constants, which are no functions: name(0) is a mistake in the text or a letter times nothing)
words = [b for b in bad if b[1:] and (str(b[1].get('error')).startswith('Syntax error') or b[1].get('error') == KEEPS)]
bad = [b for b in bad if b not in words]
rule_ok, fact = ask('qcalc_defint(ln(1+x)/x, x, 0, 1)'), ask('factor(x^2 - 1)')
check('GS11', len(names) > 1000 and 75 <= len(table.get('allowed') or []) <= 120 and unknown == [] and not may & dangers and dangers <= set(names) | {'read16', 'read32'} and not bad and not renewals
      and rule0.get('ok') and rule_ok.get('ok') and 'pi' in (rule_ok.get('result') or '') and no(fact) and fact.get('name') == 'factor',
      'of %d names, %d of the %d functions allowed; each other refused at once (%d no function); the rules as before' % (len(names), len(may), len(table.get('allowed') or []), len(words)),
      [unknown, sorted(may & dangers), sorted(dangers - set(names)), len(bad), bad[:12], renewals[:8], rule0, rule_ok, fact])
renewals.clear()
base, moved14 = state(), []
for nm in sorted(may):
    for f in all_forms:
        again(nm + f, ask(nm + f, 2000))
        now = state()
        if differences(base, now) and not (renewals and renewals[-1][0] == nm + f):
            moved14.append([nm + f, differences(base, now)[:4]])
        base = now
check('GS14', not moved14 and not [r for r in renewals if r[1] != 'the process changed'], 'each allowed function in %d forms (%d names): none ends the engine or fails to stop; the state as before' % (len(all_forms), len(may)), [moved14[:10], renewals[:10]])
asks = ['singular(1/(x-1),x)', 'seq(sign(evalf(subst(sin(x),x=qck))),qck,100,119)', 'evalf(romberg(exp(-qcu),qcu,0,1))', 'simplify(diff(x^2/2,x)-(x))', 'desolve([diff(y(x),x,2)=-y(x),y(0)=5],x,y)',
        'limit((x-(1))*(1/(x-1)),x,1,1)', 'evalf(abs((1)-(2)))<1/10*(evalf(abs(2))+10^(-9))', 'integrate(abs(x-1),x,0,2)', 'surd(x,3)+factorial(5)*comb(5,2)', 'solve(x^2=4,x)', 'eigenvals([[2,1],[1,3]])', '[[1,2],[3,4]]^2*inv([[1,2],[3,4]])']
got = [ask(e) for e in asks]
kept15 = [ask(e) for e in ('k := 3', '3 => k', 'f(x) := x^2', '1 + (k := 3)')]
check('GS15', all(q.get('ok') for q in got) and all(refused(q) for q in kept15) and all(ask(e).get('ok') is False for e in ('purge(x)', 'assume(x > 0)', 'srand(5)')) and ask('k').get('result') == 'k',
      'what the page asks; stores refused', [[e, q] for e, q in zip(asks, got) if not q.get('ok')] + kept15)
# GS13 (the owner's decision of 12-22 12:20) no request touches a file or a folder, or says its name (each with a text, as they work; in the
# engine's own empty folder). Until then rm("d13") removed the folder with the file in it, mkdir made one, ls and pwd gave the names
os.makedirs(os.path.join(folder, 'd13'), exist_ok=True)
open(os.path.join(folder, 'd13', 'f13.txt'), 'w').close()
walk = lambda: sorted(os.path.join(d, f) for d, s, fs in os.walk(folder) for f in fs + s)
files = walk()
touch = [ask(s) for s in ('mkdir("m13")', 'ls(".")', 'pwd()', 'rm("d13/f13.txt")', 'rm("d13")', '1 + rm("d13")*0', '[mkdir("n13")]')]
touch += [ask(s) for s in ('cp("d13/f13.txt", "c13.txt")', 'write("w13.txt", 5)', 'cd("d13")', 'more("d13/f13.txt")', 'fopen("o13.txt")')]
check('GS13', all(q.get('ok') is False and q.get('code') == 'refused' for q in touch) and walk() == files,
      'mkdir, ls, pwd, rm, cp, write, cd, more, fopen refused; the files are as they were', [touch, files, walk()])
send({'cmd': 'exit'})
bad = [x['case'] for x in results if not x['ok']]
print(json.dumps({'cases': len(results), 'failed': bad}))
sys.exit(1 if bad else 0)
