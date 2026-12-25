#!/usr/bin/env python3
"""The requests of the sanitizer run (tests/sanitize/run.sh, 2.2.0 D-056 【２】) besides refcheck's calculations: every command of the
engine (plot, plot3d, catalog, define_var, define_func, delete_def, user_defs, set_ans, unstore, set_tz, rates_info), the options of
calc (precision up to 200,000 digits, bases, fractions, intervals, units, store, input), requests that are not valid (bad JSON, missing
fields, numbers out of range, very long texts, deep nesting) and calculations stopped by their time limit. Each request is sent to the
engine (restarted when it stopped); the reply is not judged here (refcheck judges the answers): what is looked at is the reports of the
sanitizers and whether the engine stopped.

Usage: requests.py <engine command …>   → one line of JSON per request on stdout: {"n", "what", "ok", "stopped", "ms"}
"""
import json
import os
import subprocess
import sys
import tempfile
import time

CMD = sys.argv[1:]
HOME = tempfile.mkdtemp(prefix='sanitize-')


class Engine:
    def __init__(self):
        self.p = None
        self.n = 0

    def start(self):
        env = dict(os.environ, HOME=HOME, QALC_CURRENCY='JPY')
        self.p = subprocess.Popen(CMD, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, env=env, bufsize=1)
        self.raw('{"id":"__init","cmd":"init"}', '__init', 120)

    def raw(self, line, want, limit):
        """Send one line, read until the reply to want (or the engine stops); the reply, or None when the engine stopped."""
        if self.p is None or self.p.poll() is not None:
            self.start()
        try:
            self.p.stdin.write(line + '\n')
            self.p.stdin.flush()
        except BrokenPipeError:
            return None
        t0 = time.time()
        while time.time() - t0 < limit:
            out = self.p.stdout.readline()
            if not out:
                self.ended()
                return None
            try:
                r = json.loads(out)
            except ValueError:
                continue
            if want is None or (r.get('id') == want and 'event' not in r):
                # (a reply with "restart": the engine ends after it, by design (a time limit passed, an error of the library); the next
                # request goes to a new one, as the app does)
                if r.get('restart'):
                    self.ended()
                return r
        return None

    def ended(self):
        """Wait until the engine has ended (with the sanitizers, the check of the leaks at the end takes a while; requests written
        meanwhile would be lost)."""
        try:
            self.p.stdin.close()
        except (BrokenPipeError, OSError):
            pass
        try:
            self.p.wait(120)
        except subprocess.TimeoutExpired:
            self.p.kill()
            self.p.wait()

    def send(self, req, limit=300):
        self.n += 1
        req = dict(req, id=self.n)
        return self.raw(json.dumps(req, ensure_ascii=False), self.n, limit)


OPT = {'approx': 'auto', 'precision': 10, 'angle': 'rad', 'fraction': 'auto', 'base': 10, 'notation': 'auto', 'units': 'optimal', 'grouping': False}


def calc(expr, **kw):
    o = dict(OPT, **kw.pop('opts', {}))
    return dict({'cmd': 'calc', 'expr': expr, 'opts': o, 'timeout': kw.pop('timeout', 20000), 'store': kw.pop('store', False)}, **kw)


REQS = [
    ('calc basic', calc('1 + 1')),
    ('calc store', calc('2^100', store=True)),
    ('calc input', calc('1/3 + sqrt(2)', input=True)),
    ('calc ans', calc('ans * 2', store=True)),
    ('unstore', {'cmd': 'unstore'}),
    ('calc units', calc('5 km to mi')),
    ('calc units hp mmHg', calc('1 hp to W')),
    ('calc temperature', calc('100 °F to °C')),
    ('calc interval', calc('integrate(x^60*e^x, 0, 1)', opts={'approx': 'approx', 'precision': 15})),
    ('calc solve', calc('solve(x^2 - 2x - 3 = 0, x)')),
    ('calc matrix', calc('det([1 2 3; 4 5 6; 7 8 10])')),
    ('calc matrix inverse', calc('inverse([1 2; 3 4])')),
    ('calc complex', calc('(-8)^(1/3)')),
    ('calc base 16', calc('255', opts={'base': 16})),
    ('calc base 2 big', calc('2^200', opts={'base': 2})),
    ('calc fraction', calc('0.125 + 1/3', opts={'fraction': 'combined'})),
    ('calc scientific', calc('1e300 * 1e300', opts={'notation': 'scientific'})),
    ('calc division by zero', calc('1/0')),
    ('calc bad syntax', calc('2+*3)(')),
    ('calc unknown', calc('foo(3) + bar')),
    ('calc empty', calc('')),
    ('calc deep nesting', calc('(' * 1000 + '1' + ')' * 1000)),
    ('calc long sum', calc('+'.join(['1'] * 10000))),
    ('calc long input', calc('1' * 100000)),
    ('calc factorial big', calc('2000!')),
    ('calc pi 20000', calc('pi', opts={'precision': 20000, 'approx': 'approx'}, timeout=120000), 600),
    ('calc sqrt2 200000', calc('sqrt(2)', opts={'precision': 200000, 'approx': 'approx'}, timeout=180000), 900),
    ('calc timeout', calc('10^(10^7)!', timeout=500)),
    ('calc timeout 2', calc('integrate(sin(x^5)/x, 0, 1000)', timeout=300)),
    ('set_ans', {'cmd': 'set_ans', 'expr': '1/3', 'precision': 50}),
    ('set_ans approx keep', {'cmd': 'set_ans', 'expr': '0.33333333333333333333', 'precision': 20, 'approx': True, 'keep': True}),
    ('set_ans 200000', {'cmd': 'set_ans', 'expr': '1/7', 'precision': 200000}, 600),
    ('set_ans bad', {'cmd': 'set_ans', 'expr': ')(', 'precision': -5}),
    ('plot', {'cmd': 'plot', 'exprs': ['sin(x)', 'tan(x)', '1/x', 'sqrt(x)'], 'min': '-10', 'max': '10', 'steps': 300, 'var': 'x'}),
    ('plot many steps', {'cmd': 'plot', 'exprs': ['x^2'], 'min': '-1', 'max': '1', 'steps': 100000, 'var': 'x'}),
    ('plot bad range', {'cmd': 'plot', 'exprs': ['x'], 'min': 'a', 'max': '-', 'steps': -3, 'var': ''}),
    ('plot3d', {'cmd': 'plot3d', 'exprs': ['sin(x) cos(y)'], 'xmin': '-5', 'xmax': '5', 'ymin': '-5', 'ymax': '5', 'nx': 41, 'ny': 41}),
    ('plot3d big grid', {'cmd': 'plot3d', 'exprs': ['x*y'], 'xmin': '-1', 'xmax': '1', 'ymin': '-1', 'ymax': '1', 'nx': 100000, 'ny': 100000}),
    ('catalog functions', {'cmd': 'catalog', 'kind': 'functions'}),
    ('catalog variables', {'cmd': 'catalog', 'kind': 'variables'}),
    ('catalog units', {'cmd': 'catalog', 'kind': 'units'}),
    ('catalog bad', {'cmd': 'catalog', 'kind': 'x'}),
    ('define_var', {'cmd': 'define_var', 'name': 'r', 'value': '5 cm'}),
    ('define_func', {'cmd': 'define_func', 'name': 'f', 'expr': 'x^2 + y'}),
    ('use defs', calc('f(r, 2)')),
    ('user_defs', {'cmd': 'user_defs'}),
    # ((2.2.1, BR-1 to BR-5) the walk through the definitions, circles, ans as a name, a long denominator, nesting without brackets)
    ('define circle 1', {'cmd': 'define_var', 'name': 'zp', 'value': '1'}),
    ('define circle 2', {'cmd': 'define_var', 'name': 'zq', 'value': 'zp + 1'}),
    ('define circle 3', {'cmd': 'define_var', 'name': 'zp', 'value': 'zq + 1'}),
    ('define itself', {'cmd': 'define_var', 'name': 'zself', 'value': 'zself + 1'}),
    ('define func circle', {'cmd': 'define_func', 'name': 'f', 'expr': 'f(x, y) + 1'}),
    ('use after circle', calc('zp + zq')),
    ('save in a variable', {'cmd': 'define_var', 'name': 'zsave', 'value': 'save(7, "zz")'}),
    ('preview of it', calc('zsave', preview=True)),
    ('plot of it', {'cmd': 'plot', 'exprs': ['x + zsave'], 'min': '0', 'max': '1', 'steps': 10}),
    ('ans as a name', calc('ans := 5', store=True)),
    ('define ans', {'cmd': 'define_var', 'name': 'ans', 'value': '5'}),
    ('long denominator', calc('10^-300000')),
    ('roots', calc('√' * 6000 + '4')),
    ('powers', calc('2**' * 6000 + '1')),
    ('define bad name', {'cmd': 'define_var', 'name': '1+1', 'value': '2'}),
    ('define long', {'cmd': 'define_func', 'name': 'g' * 300, 'expr': 'x' * 10000}),  # (100,000 took 160 s even without the sanitizers: SAN-01)
    # ((2.2.0, SAN-01, D-060【２】) the limit of 20,000 characters and the watchdog of the definitions: refused at once; stopped by the
    # watchdog 3 s after its time (the engine ends and starts again); a title past the limit; a list with a time limit)
    ('define 20,001', {'cmd': 'define_func', 'name': 'h', 'expr': 'x' * 20001}),
    ('define 20,000 stopped', {'cmd': 'define_func', 'name': 'h', 'expr': '\u1e8b' * 20000, 'timeout': 500}),
    ('define long title', {'cmd': 'define_var', 'name': 't', 'value': '5', 'title': 't' * 20001}),
    # ((2.2.0, QRF-41) the definitions of a calculation read from the text (definition_chars, first_arg_chars): long, at the ends, in quotes,
    # not closed, with characters of several bytes, and the ones a preview does not refuse)
    ('calc := 20,001', calc('k21 := ' + '1' * 20001, store=True)),
    ('calc 1 + save 20,001', calc('1 + save(' + '1' * 20001 + ', "s22")', store=True)),
    ('calc save quotes', calc('save("a,b", "q1") + save(\'' + 'π' * 20001 + '\', \'q2\')', store=True)),
    ('calc save not closed', calc('save(' + '(' * 3000 + '1', store=True)),
    ('calc save at the end', calc('1 + save', store=True)),
    ('calc name only', calc('k', store=True)),
    ('calc f(x := ', calc('f(x := ' + 'x' * 30000, store=True)),
    ('calc :=', calc(':=', store=True)),
    ('calc preview := 20,001', calc('k23 := ' + '1' * 20001)),
    # ((2.2.1, WW-3, stage 1E) a graph refuses what defines or saves (plot_changes_something): in an expression, a bound, deep, in quotes,
    # not closed, long)
    ('plot :=', {'cmd': 'plot', 'exprs': ['pv := x^2'], 'min': '-1', 'max': '2', 'steps': 36, 'var': 'x'}),
    ('plot save', {'cmd': 'plot', 'exprs': ['x + save(7, "pq")', 'sin(x)'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
    ('plot save in a bound', {'cmd': 'plot', 'exprs': ['x'], 'min': 'save(1, "pr")', 'max': '2', 'steps': 10, 'var': 'x'}),
    ('plot := in quotes', {'cmd': 'plot', 'exprs': ['x + len("a := b")'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
    ('plot save not closed', {'cmd': 'plot', 'exprs': ['save(' + '(' * 290 + 'x'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
    ('plot := long', {'cmd': 'plot', 'exprs': ['p := ' + 'x+' * 10000 + 'x'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
    ('plot3d save', {'cmd': 'plot3d', 'exprs': ['x + y + save(9, "pw")'], 'nx': 3, 'ny': 3}),
    ('plot3d save in a bound', {'cmd': 'plot3d', 'exprs': ['x y'], 'xmin': 'save(-2, "pb")', 'nx': 3, 'ny': 3}),
    # ((2.2.1, N-1) set_ans defines and saves nothing either: a save, a := , one with 200,000 digits before it, one not closed
    ('set_ans save', {'cmd': 'set_ans', 'expr': '2 + save(5, "sb")', 'keep': True}),
    ('set_ans :=', {'cmd': 'set_ans', 'expr': 'sc := 3'}),
    ('set_ans long then save', {'cmd': 'set_ans', 'expr': '1.' + '3' * 200000 + ' + save(1, "sd")', 'precision': 200000}, 600),
    ('set_ans save not closed', {'cmd': 'set_ans', 'expr': 'save(4, "se"'}),
    # ((2.2.1, K9) the table of the commands, and a pure command's field that is not a string (left alone)
    ('commands', {'cmd': 'commands'}),
    # ((2.2.1, T1) the state the tests compare before and after a request
    ('state', {'cmd': 'state'}),
    # ((2.2.1, T2b) the names a text uses (read only): a word of known names, ans, a long text, one with := (refused)
    ('uses', {'cmd': 'uses', 'expr': 'xπ + ans2 + f(2)'}),
    ('uses long', {'cmd': 'uses', 'expr': '+'.join(['x'] * 5000)}),
    ('uses :=', {'cmd': 'uses', 'expr': 'k := 3'}),
    ('plot3d bound not a string', {'cmd': 'plot3d', 'exprs': ['x y'], 'ymax': 5, 'nx': 3, 'ny': 3}),
    ('catalog with a limit', {'cmd': 'catalog', 'kind': 'units', 'timeout': 60000}),
    ('delete_def', {'cmd': 'delete_def', 'kind': 'variable', 'name': 'r'}),
    ('delete_def missing', {'cmd': 'delete_def', 'kind': 'function', 'name': 'nope'}),
    ('set_tz', {'cmd': 'set_tz', 'tz': 'Asia/Tokyo'}),
    ('set_tz bad', {'cmd': 'set_tz', 'tz': '../../etc'}),
    ('rates_info', {'cmd': 'rates_info'}),
    ('unknown cmd', {'cmd': 'nope'}),
    ('no cmd', {}),
    ('wrong types', {'cmd': 'calc', 'expr': 5, 'opts': 'x', 'timeout': 'y', 'store': 'z'}),
    ('huge numbers', {'cmd': 'calc', 'expr': '1', 'timeout': 10 ** 30, 'opts': {'precision': 10 ** 30}}),
    # ((2.3.0, NG-430 to NG-437) each ended the engine, or read what was freed, not set or too wide for an int
    ('romberg of many steps', calc('romberg(x, 0, 1, 6, 1e10)')),
    ('the same value twice', calc('x-pi=2pi')),
    ('logarithm and unknown', calc('log(4n, m)!=n')),
    ('no digit is sure', {'cmd': 'plot', 'exprs': ['0=(n+2±0.5)^x'], 'min': '-3', 'max': '3', 'steps': 20, 'var': 'x'}),
    ('solve for another', calc('solve(x^2-2x<=0, n)')),
    ('great coefficient', calc('h-1e30-pi to factors')),
    ('great power of a unit', calc('kg^(1e30)-1e-30')),
    ('small power of a unit', calc('[m^(1e-30)]', opts={'approx': 'approx'})),
    ('ans in itself 1', calc('1.5±0.1=2', store=True, opts={'approx': 'exact'})),
    ('ans in itself 2', calc('limit(ans*interval(1, 2), infinity)', store=True, opts={'approx': 'exact'})),
    ('ans in itself 3', calc('ans+1', store=True, opts={'approx': 'exact'})),
]
# (and every expression of the patches with a known value: tests/engine/values.json, equations among them)
REQS += [('value ' + g[1], calc(g[1], timeout=30000)) for g in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../engine/values.json'), encoding='utf-8'))]


def main():
    e = Engine()
    raws = [('bad json', '{"id": 1, "cmd": "calc", "expr": '), ('not an object', '[1, 2, 3]'), ('long line', '{"id":1,"cmd":"calc","expr":"' + 'x' * 2000000 + '"}'),
            ('unicode', '{"id":"u","cmd":"calc","expr":"\\ud800 + ①² + √(４)"}')]
    for what, line in raws:
        t0 = time.time()
        r = e.raw(line, None, 60)
        print(json.dumps({'what': what, 'ok': bool(r and r.get('ok')), 'stopped': r is None, 'ms': int((time.time() - t0) * 1000)}), flush=True)
    for item in REQS:
        what, req = item[0], item[1]
        limit = item[2] if len(item) > 2 else 300
        t0 = time.time()
        r = e.send(req, limit)
        print(json.dumps({'n': e.n, 'what': what, 'ok': bool(r and r.get('ok')), 'stopped': r is None, 'ms': int((time.time() - t0) * 1000)}), flush=True)
    if e.p and e.p.poll() is None:
        e.p.stdin.close()
        try:
            e.p.wait(30)
        except subprocess.TimeoutExpired:
            e.p.kill()


if __name__ == '__main__':
    main()
