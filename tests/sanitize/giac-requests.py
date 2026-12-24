#!/usr/bin/env python3
"""The requests of the sanitizer run of the Giac engine (2.2.1, R1 and T1: tests/sanitize/run-giac.sh), the same for the engine before and
after a change, so that their reports can be compared: the rules of app/assets/cas.js and qcalc_defint; the stores the engine refuses;
the settings of R1 inside requests (DIGITS, Digits:=, angle_radian, complex_mode, approx_mode, cas_setup, maple_mode, python_compat,
printpow, add_language), an error and a stop after a setting; approx at 1,000 digits; then every name of a list (one per line: the
"functions" of the newer engine) as name(0), name(1) and name(x). The engine is started again (with the rules) when it ends or says
"restart". One JSON line per request on stdout: {"what", "ok", "ended", "restart", "timeout"}.
Usage: python3 -I tests/sanitize/giac-requests.py <engine command> <names file>
"""
import json, os, re, subprocess, sys

engine, names_file = sys.argv[1], sys.argv[2]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1]
rules = ';'.join(json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body))
E, n = {}, [0]


def start():
    E['p'] = subprocess.Popen([engine], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True,
                              encoding='utf-8', errors='replace')  # (a reply not UTF-8 from the engine before 2.2.1: char(−1, …))
    send({'cmd': 'init'})
    send({'cmd': 'eval', 'expr': rules, 'timeout': 20000})


def send(req):
    n[0] += 1
    try:
        E['p'].stdin.write(json.dumps(dict(req, id=n[0])) + '\n')
        E['p'].stdin.flush()
        line = E['p'].stdout.readline()
    except OSError:
        line = ''
    return json.loads(line) if line else {'ok': False, 'ended': True}


def ask(what, req):
    r = send(req)
    print(json.dumps({'what': what, 'ok': r.get('ok'), 'ended': bool(r.get('ended')), 'restart': bool(r.get('restart')),
                      'timeout': bool(r.get('timeout'))}), flush=True)
    if r.get('ended') or r.get('restart'):
        try:
            E['p'].wait(10)
        except subprocess.TimeoutExpired:
            E['p'].kill()
            E['p'].wait()
        start()


start()
fixed = ['qcalc_defint(ln(1+x)/x, x, 0, 1)', 'k := 3', '3 => k', 'f(x) := x^2', 'purge(x)', 'assume(x > 0)', '1 + (k := 3)',
         'laplace(t, t, s) + DIGITS(25)*0', 'evalf(pi)', 'Digits := 40', 'evalf(pi)', 'laplace(t, t, s) + angle_radian(0)*0', 'sin(90)',
         'laplace(t, t, s) + complex_mode(1)*0', 'solve(x^2 + 4 = 0, x)', 'approx_mode(1)*0', 'integrate(x^2, x, 0, 1)',
         'cas_setup(1, 1, 1, 0, 0, [1e-3, 1e-9], 30, [1, 50, 0, 5], 1, 0, 1, 0)*0', 'cas_setup()', 'maple_mode(1)*0', 'python_compat(2)*0',
         'printpow(0)', 'x^2', 'add_language(1)', 'srand(5)', 'DIGITS(30)*0 + error("stop here")', 'evalf(pi)',
         # ((2.2.1, R1-a and the refused functions) what the process keeps, and a refused function inside an expression
         'xyztrange(-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, 1)', 'gbasis_max_pairs(0)', 'modgcd_cachesize(5)', 'debug(1)', 'watch(x)',
         'draw_line(0, 2, 5, 2, 4)', 'pixon(1, 2)', 'show(0)', 'SetFold(x)', 'ZoomSto(0)', 'plotfield([1, 1], [x, y])', 'get_pixel(1, 2)',
         'chr(-1, 1)']
for e in fixed:
    ask(e, {'cmd': 'eval', 'expr': e, 'timeout': 20000})
ask('stop', {'cmd': 'eval', 'expr': 'angle_radian(0)*0 + size(seq(k, k, 1, 10^8))', 'timeout': 300})
ask('approx 1000', {'cmd': 'approx', 'expr': 'exp(pi*sqrt(163))', 'digits': 1000, 'timeout': 20000})
# (run-giac.sh lets any function through, QCALC_GIAC_ANY; but for those known to end the engine, never to end or to touch files: R18)
dangers = {n for l in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'phase1', 'giac-dangers.json'), encoding='utf-8')).values() for n in l}
for name in [l.strip() for l in open(names_file, encoding='utf-8') if l.strip() and l.strip() not in dangers]:
    for f in ('(0)', '(1)', '(x)', '(1, 2)', '(-1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6, 1)', '([1, 2, 3])'):  # (as giac-store.py GS07)
        ask(name + f, {'cmd': 'eval', 'expr': name + f, 'timeout': 2000})
send({'cmd': 'exit'})
