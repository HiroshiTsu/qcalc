#!/usr/bin/env python3
"""SAN-01 (D-060【２】, 2.2.0): the definitions of the engine answer within their time limit, and a definition longer than the page's
MAX_INPUT (20,000 characters) is refused at once.

Before 2.2.0 define_var and define_func had no time limit (only calc, plot, plot3d and set_ans were under the watchdog): a function of
x+x+…+x took 1.9 s with 10,000 x, 15 s with 30,000 and 160 s with 100,000 on a computer, the engine answering nothing else meanwhile
(refactor-cpp-sanitizers.md, SAN-01). The engine now (1) refuses a name, value or title longer than 20,000 characters (counted as
characters, not bytes) and (2) puts define_var, define_func, catalog, user_defs and delete_def under the watchdog: past the request's
"timeout" (20 s when not given) + 3 s it answers {"ok": false, "code": "timeout", "restart": true} and ends, so that the app starts a
new engine (the definition is not saved).

(2.2.0, ChatGPT's review QRF-41, the owner's decision of 12-20 11:05: "all in this release") The same limit for the definitions a
calculation makes (calc): "name := …", "f(x) := …", "name = …" and every save(…), as the page's definitionLength (core/src/engine.ts)
reads them and the engine's parse confirms (a save in it): SD11–SD18. A preview changes nothing and is not refused; a calculation that
defines nothing has no such limit.

(2.2.1, refactor/k2-engine-plot-221: WW-3 of QCalc実装2's whole review of 12-21, stage 1E of refactor-prevention-221.md) A graph defines and
saves nothing: plot and plot3d refuse an expression or a bound with ":=" or save(…) before any point (SD19–SD22).

(2.2.1, N-1 of stage 0, the owner's decision of 12-21) The value given back as ans defines and saves nothing either: set_ans refuses a value
with ":=" or save(…) before working it out; the value of a line is set as before (SD23–SD25).

(2.2.1, K9) The engine's table of its commands ("commands") gives what each does with the user's text and its limits: SD26 and SD27 are made
from it (every command answered; each "pure" command refuses := and save(…) in each of its fields).

(2.2.1, T1 of refactor-prevention-221 appendix C, the owner's decision) Not only the forms: what a request leaves is compared. The engine's
"state" (its settings, and the names of its variables, functions and units with their numbers) is the same before and after each request
of a "pure" command (usual ones, and those of SD27) and after "calc" of every function of the catalog but save (name(1), run as "=" runs
it); a definition by calc changes the names by its own only, its preview nothing (SD28).

(2.2.1, T2b of refactor-prevention-221 appendix C, the owner's decision of 12-22) The engine says which names a text uses as it reads it
("uses", a pure command of the table): a word it does not know is read as the known names in it (zq29π is zq29 × π, ans2x ans2 × x), which
the page's lexer cannot read alone; the page asks once when a line is kept (SD29).

Linux: python3 -I tests/phase1/engine-defs.py [engine command …]
  (default: the app's engine app/jniLibs/arm64-v8a/libqalcengine.so, under qemu-aarch64-static when this computer is not arm64)
"""
import json
import os
import platform
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
results = []


def check(name, condition, label, detail=''):
    results.append({'case': name, 'ok': bool(condition)})
    print(('PASS ' if condition else 'FAIL ') + name + ' ' + label + ('' if condition else '  ← ' + str(detail)[:300]), flush=True)


class Engine:
    def __init__(self, cmd, home):
        self.cmd, self.home, self.p, self.n = cmd, home, None, 0

    def alive(self):
        return self.p is not None and self.p.poll() is None

    def start(self):
        env = dict(os.environ, HOME=self.home, QALC_CURRENCY='JPY')
        self.p = subprocess.Popen(self.cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True,
                                  env=env, bufsize=1)
        self.ask('init', {}, 180)

    def ask(self, cmd, params, limit=120):
        """One request: (reply or None when the engine ended without one, seconds from sending to the reply)."""
        if not self.alive():
            self.start()
        self.n += 1
        rid = 'r%d' % self.n
        line = json.dumps(dict(params, id=rid, cmd=cmd), ensure_ascii=False)
        t0 = time.monotonic()
        self.p.stdin.write(line + '\n')
        self.p.stdin.flush()
        while time.monotonic() - t0 < limit:
            out = self.p.stdout.readline()
            if not out:
                return None, time.monotonic() - t0
            try:
                r = json.loads(out)
            except ValueError:
                continue
            if r.get('id') == rid and 'event' not in r:
                took = time.monotonic() - t0
                if r.get('restart'):
                    # the engine ends after this reply: the next request starts a new one (as Engine.java does)
                    try:
                        self.p.wait(30)
                    except subprocess.TimeoutExpired:
                        self.p.kill()
                return r, took
        raise TimeoutError(cmd + ': no reply in %d s' % limit)

    def stop(self):
        if self.alive():
            self.p.stdin.close()
            try:
                self.p.wait(10)
            except subprocess.TimeoutExpired:
                self.p.kill()


def page_max_input():
    m = re.search(r'\bMAX_INPUT = (\d+)', (ROOT / 'page/app/0070-history.js').read_text(encoding='utf-8'))
    return int(m.group(1)) if m else None


def bridge_source():
    return (ROOT / 'bridge/qalc-engine.cc').read_text(encoding='utf-8')


def main():
    if len(sys.argv) > 1:
        cmd, tmp_exe = sys.argv[1:], None
    else:
        tmp_exe = Path(tempfile.mkdtemp(prefix='engine-defs-exe-')) / 'engine'
        shutil.copyfile(ROOT / 'app/jniLibs/arm64-v8a/libqalcengine.so', tmp_exe)
        tmp_exe.chmod(0o700)
        cmd = ([] if platform.machine() in ('aarch64', 'arm64') else [shutil.which('qemu-aarch64-static') or 'qemu-aarch64']) + [str(tmp_exe)]
    home = tempfile.mkdtemp(prefix='engine-defs-')
    e = Engine(cmd, home)
    LIMIT = 20000
    SLACK = 2.5  # the watchdog looks every 0.2 s; qemu and a busy computer

    # SD00: the engine's limit is the page's MAX_INPUT (one number in two places)
    src = bridge_source()
    m = re.search(r'static const (?:size_t|int) MAX_DEF_INPUT = (\d+);', src)
    check('SD00', m and int(m.group(1)) == page_max_input() == LIMIT, 'the engine\'s MAX_DEF_INPUT is the page\'s MAX_INPUT (20,000)',
          (m and m.group(1), page_max_input()))

    # SD01: the commands of definitions are under the watchdog. ((2.2.1, K9) read from the engine's table of its commands ("commands",
    # watched), which the watchdog reads: until then from the list watched_command in the source, which the table replaced)
    tab0, _ = e.ask('commands', {})
    watched = sorted(c.get('name') for c in (tab0 or {}).get('commands', []) if c.get('watched'))
    # ((2.2.1, T2b) and uses: it reads the user's text, which may be long (20,000 characters), so it is under the watchdog as calc)
    want = ['calc', 'plot', 'plot3d', 'set_ans', 'define_var', 'define_func', 'catalog', 'user_defs', 'delete_def', 'uses']
    check('SD01', watched == sorted(want), 'watched: ' + ', '.join(want), watched)

    # SD02: a short definition as before, at once ("sq" is a built-in name of the engine)
    r, s = e.ask('define_func', {'name': 'qsq', 'expr': 'x^2', 'timeout': 2000})
    check('SD02', r and r.get('ok') and r.get('saved') is True and s < 2 + SLACK, 'f(x) = x^2 defined and saved (%.2f s)' % s, r)
    r, s = e.ask('calc', {'expr': 'qsq(7)', 'opts': {'precision': 15}, 'timeout': 3000})
    check('SD02b', r and r.get('result') == '49', 'qsq(7) = 49', r)

    # SD03, SD04: 20,001 characters refused at once, without stopping the engine (value of a function, of a variable)
    long_fn = 'x' * (LIMIT + 1)  # 20,001 characters
    pid = e.p.pid
    r, s = e.ask('define_func', {'name': 'flong', 'expr': long_fn, 'timeout': 1000})
    check('SD03', r and r.get('ok') is False and 'at most 20,000 characters' in (r.get('error') or '') and s < 1 + SLACK and not r.get('restart'),
          'a function of 20,001 characters refused at once (%.2f s)' % s, r)
    r, s = e.ask('define_var', {'name': 'vlong', 'value': '1' + '+1' * 10000, 'timeout': 1000})
    check('SD04', r and r.get('ok') is False and 'at most 20,000 characters' in (r.get('error') or '') and s < 1 + SLACK,
          'a variable of 20,001 characters refused at once (%.2f s)' % s, r)
    r, s = e.ask('calc', {'expr': '1+1', 'opts': {'precision': 15}, 'timeout': 3000})
    check('SD05', r and r.get('result') == '2' and e.p.pid == pid, 'the same engine answers 1+1 = 2 after the refusals', r)

    # SD06: a function of exactly 20,000 characters is not refused for its length, and answers within timeout + 3 s (defined, or
    # stopped by the watchdog with a reply that says so and a new engine to start)
    # (ẋ, U+1E8B, 3 bytes, multiplied as ẋẋẋ…: 20 s on a computer to define, so that it is stopped on a fast one too; 20,000 x, the
    # case of SAN-01, took 7.9 s on a computer and 42 s under qemu before the fix)
    fn20k = '\u1e8b' * LIMIT
    r, s = e.ask('define_func', {'name': 'f20k', 'expr': fn20k, 'timeout': 1000}, 300)
    stopped = bool(r and r.get('ok') is False and r.get('code') == 'timeout' and r.get('restart') is True
                   and r.get('error') == 'The definition took too long and was stopped')
    defined = bool(r and r.get('ok') is True)
    check('SD06', (stopped or defined) and s < 1 + 3 + SLACK,
          'a function of 20,000 characters: %s in %.2f s (limit 1 s + 3 s)' % ('stopped' if stopped else ('defined' if defined else '?'), s), r)

    # SD07: after it, the definitions are as the reply said: a function stopped is not kept (the new engine reads the file)
    r, s = e.ask('user_defs', {})
    names = [f.get('name') for f in (r or {}).get('functions', [])]
    check('SD07', r and r.get('ok') and ('qsq' in names) and (('f20k' in names) == defined), 'user_defs: qsq kept, f20k %s' % ('kept' if defined else 'not kept'), names)

    # SD08: 20,000 characters counted as characters, not bytes ("×" is 2 bytes): not refused for its length
    fnmb = '2x' + '×x' * 9999
    assert len(fnmb) == LIMIT and len(fnmb.encode('utf-8')) > LIMIT
    r, s = e.ask('define_func', {'name': 'fmb', 'expr': fnmb, 'timeout': 1000}, 300)
    check('SD08', r and 'at most 20,000 characters' not in (r.get('error') or '') and s < 1 + 3 + SLACK,
          '20,000 characters of 29,999 bytes: not refused for its length (%.2f s)' % s, r)

    # SD09: a name and a title past the limit too
    r, s = e.ask('define_var', {'name': 'a' * (LIMIT + 1), 'value': '5', 'timeout': 1000})
    check('SD09', r and r.get('ok') is False and 'at most 20,000 characters' in (r.get('error') or ''), 'a name of 20,001 characters refused', r)
    r, s = e.ask('define_var', {'name': 'tv', 'value': '5', 'title': 't' * (LIMIT + 1), 'timeout': 1000})
    check('SD09b', r and r.get('ok') is False and 'at most 20,000 characters' in (r.get('error') or ''), 'a title of 20,001 characters refused', r)

    # SD10: catalog, user_defs and delete_def as before (under the watchdog with their default time, 20 s)
    r, s = e.ask('catalog', {'kind': 'units'})
    check('SD10', r and r.get('ok') and len(r.get('items', [])) > 100 and s < 20, 'catalog of units (%d, %.2f s)' % (len((r or {}).get('items', [])), s), (r or {}).get('error'))
    r, s = e.ask('delete_def', {'kind': 'function', 'name': 'qsq'})
    check('SD10b', r and r.get('ok'), 'delete_def qsq', r)
    r, s = e.ask('user_defs', {})
    check('SD10c', r and r.get('ok') and 'qsq' not in [f.get('name') for f in r.get('functions', [])], 'user_defs without qsq', r and r.get('functions'))

    # SD11–SD18 (QRF-41): the definitions made by a calculation
    ones = lambda n: '1' * n
    too = lambda r: r and r.get('ok') is False and 'at most 20,000 characters' in (r.get('error') or '') and not r.get('restart')
    r, s = e.ask('calc', {'expr': 'k21 := ' + ones(LIMIT + 1), 'store': True, 'timeout': 5000})
    check('SD11', too(r) and s < 1 + SLACK, 'calc k21 := 20,001 ones refused at once (%.2f s)' % s, r)
    r, s = e.ask('calc', {'expr': '1 + save(' + ones(LIMIT + 1) + ', "s22")', 'store': True, 'timeout': 5000})
    check('SD12', too(r) and s < 1 + SLACK, 'calc 1 + save(20,001 ones, "s22") refused at once (%.2f s)' % s, r)
    r, s = e.ask('calc', {'expr': 'save((' + 'x+' * (LIMIT // 2) + '1), "g21(x)")', 'store': False, 'preview': False, 'timeout': 5000})
    check('SD13', too(r), 'calc save((x+…+1: 20,003 characters), "g21(x)") as the page sends a temporary function: refused', r)
    r, s = e.ask('calc', {'expr': 'k20 := ' + ones(LIMIT), 'store': True, 'timeout': 5000})
    check('SD14', r and r.get('ok') and not r.get('error') and s < 3 + SLACK, 'calc k20 := 20,000 ones not refused (%.2f s)' % s, r)
    r, s = e.ask('calc', {'expr': 'k23 := ' + ones(LIMIT + 1), 'timeout': 5000})
    check('SD15', r and r.get('ok') and 'at most 20,000' not in (r.get('error') or ''), 'a preview of k23 := 20,001 ones: not refused (it changes nothing)', r)
    r, s = e.ask('calc', {'expr': '9' * 25000 + '+1', 'store': True, 'timeout': 5000})
    check('SD16', r and r.get('ok') and r.get('result') and 'at most 20,000' not in (r.get('error') or ''), 'calc of 25,000 nines + 1: worked out, no limit (%s…)' % str((r or {}).get('result'))[:12], r)
    r, s = e.ask('calc', {'expr': 'x = ' + ones(LIMIT + 1) + ' + y', 'store': True, 'timeout': 5000})
    r2, s2 = e.ask('calc', {'expr': '(z + 1) = ' + ones(LIMIT + 1), 'store': True, 'timeout': 5000})
    check('SD17', too(r) and r2 and r2.get('ok') and 'at most 20,000' not in (r2.get('error') or ''), 'x = 20,001… + y refused; (z + 1) = 20,001 ones (an equation, no definition) not refused', [r, r2])
    r, s = e.ask('user_defs', {})
    names = [v.get('name') for v in (r or {}).get('variables', [])] + [f.get('name') for f in (r or {}).get('functions', [])]
    check('SD18', r and r.get('ok') and 'k20' in names and not any(n in names for n in ('k21', 's22', 'g21', 'k23', 'x', 'z')), 'user_defs: k20 there, k21, s22, g21, k23, x and z not', names)

    # SD19–SD22 ((2.2.1, refactor/k2-engine-plot-221: WW-3, stage 1E) a graph defines and saves nothing: plot and plot3d refuse an expression
    # or a bound that would ("A graph cannot define …"), before any point; an ordinary plot and an equation are drawn as before)
    defines = lambda r: r and r.get('ok') is False and 'cannot define or save' in (r.get('error') or '')
    tries = [('plot', {'exprs': ['pv := x^2'], 'min': '-1', 'max': '2', 'steps': 36, 'var': 'x'}),
             ('plot', {'exprs': ['x + save(7, "pq")'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
             ('plot', {'exprs': ['pf(x) := x'], 'min': '-1', 'max': '1', 'steps': 10, 'var': 'x'}),
             ('plot', {'exprs': ['x'], 'min': 'save(1, "pr")', 'max': '2', 'steps': 10, 'var': 'x'}),
             ('plot3d', {'exprs': ['x + y + save(9, "pw")'], 'nx': 3, 'ny': 3}),
             ('plot3d', {'exprs': ['x y'], 'xmin': 'save(-2, "pb")', 'nx': 3, 'ny': 3})]
    got = [e.ask(c, dict(q, timeout=8000))[0] for c, q in tries]
    check('SD19', all(defines(r) for r in got), 'plot and plot3d refuse := , f(x) := , save(…) in an expression or a bound', got)
    r, s = e.ask('user_defs', {})
    names = [v.get('name') for v in (r or {}).get('variables', [])] + [f.get('name') for f in (r or {}).get('functions', [])]
    check('SD20', r and r.get('ok') and not any(n in names for n in ('pv', 'pq', 'pf', 'pr', 'pw', 'pb')), 'user_defs: none of pv, pq, pf, pr, pw, pb', names)
    r, s = e.ask('calc', {'expr': 'pq + pw', 'opts': {'precision': 15}, 'timeout': 3000})
    check('SD21', r and r.get('ok') and r.get('result') not in ('16',), 'pq + pw is not 7 + 9 (they were not saved)', r)
    r1, s1 = e.ask('plot', {'exprs': ['sin(x)', 'x^2 = 2'], 'min': '-1', 'max': '1', 'steps': 4, 'var': 'x', 'timeout': 8000})
    r2, s2 = e.ask('plot3d', {'exprs': ['sin(x) cos(y)'], 'nx': 2, 'ny': 2, 'timeout': 8000})
    ys = (r1 or {}).get('series') or []
    check('SD22', r1 and r1.get('ok') and len(ys) == 2 and abs(ys[0]['y'][0] + 0.8414709848) < 1e-6 and r2 and r2.get('ok') and len((r2.get('series') or [{}])[0].get('z') or []) == 4,
          'an ordinary plot (sin x, and the equation x^2 = 2 point by point) and plot3d (sin x cos y) as before', [r1, r2])

    # SD23–SD25 ((2.2.1, N-1 of stage 0, the owner's decision of 12-21) the value given back as ans defines and saves nothing: set_ans refuses
    # a value with ":=" or save(…) ("… cannot define or save …"), before working it out; a value of a line is set as before
    tries = [{'expr': 'save(7, "sa")'}, {'expr': '2 + save(5, "sb")'}, {'expr': 'sc := 3'}, {'expr': 'sf(x) := x', 'keep': True}]
    got = [e.ask('set_ans', dict(q, timeout=8000))[0] for q in tries]
    check('SD23', all(defines(r) for r in got), 'set_ans refuses save(…), := and f(x) := in the value', got)
    r, s = e.ask('user_defs', {})
    names = [v.get('name') for v in (r or {}).get('variables', [])] + [f.get('name') for f in (r or {}).get('functions', [])]
    r2, s2 = e.ask('calc', {'expr': 'sa + sb', 'opts': {'precision': 15}, 'timeout': 3000})
    check('SD24', r and r.get('ok') and not any(n in names for n in ('sa', 'sb', 'sc', 'sf')) and r2 and r2.get('ok') and r2.get('result') != '12',
          'user_defs: none of sa, sb, sc, sf; sa + sb is not 7 + 5', [names, r2])
    big = '1.' + '3' * 2000
    r1, s1 = e.ask('set_ans', {'expr': '1/3', 'timeout': 8000})
    c1, _ = e.ask('calc', {'expr': 'ans × 3', 'opts': {'precision': 15}, 'timeout': 3000})
    r3, s3 = e.ask('set_ans', {'expr': big, 'precision': 2010, 'approx': True, 'timeout': 8000})
    c3, _ = e.ask('calc', {'expr': 'ans', 'opts': {'precision': 2010, 'max_decimals': 2000}, 'timeout': 8000, 'max_chars': 5000})
    check('SD25', r1 and r1.get('ok') and r1.get('set') is True and c1 and c1.get('result') == '1' and r3 and r3.get('ok') and r3.get('set') is True
          and c3 and (c3.get('result') or '').startswith(big[:1000]),
          'the value of a line as before: 1/3 (ans × 3 = 1), a decimal of 2,000 digits (its first 1,000 shown)', [r1, c1, r3, (c3 or {}).get('result', '')[:60]])

    # SD26–SD27 ((2.2.1, K9 of refactor-prevention-221, the owner's decision) the engine's table of its commands ("commands"): what each does
    # with the user's text and its limits, in one place. The cases come from the table: every command in it is answered (none is "unknown"),
    # and each one that works out the user's text without keeping anything ("pure") refuses := and save(…) in every field of that text
    tab, _ = e.ask('commands', {})
    rows = (tab or {}).get('commands') or []
    names = [c.get('name') for c in rows]
    unknown = []
    for n in names:
        r, s = e.ask(n, {'timeout': 3000}) if n not in ('init',) else e.ask(n, {})
        if r and (r.get('error') or '') == 'unknown command': unknown.append(n)
    want = {'calc', 'set_ans', 'unstore', 'set_tz', 'plot', 'plot3d', 'catalog', 'rates_info', 'rates_reload', 'define_var', 'define_func',
            'delete_def', 'user_defs', 'init', 'commands', 'state', 'uses'}
    check('SD26', tab and tab.get('ok') and set(names) == want and not unknown and all(c.get('text') in ('none', 'pure', 'calc', 'defines') for c in rows),
          'the table of the commands: every command of the engine in it, each answered, each with what it does with the text', [names, unknown])
    pure = [c for c in rows if c.get('text') == 'pure']
    bad, tried = [], 0
    for c in pure:
        for f in c.get('fields') or []:
            for v in ('save(4, "k9%s%s")' % (c['name'][:3], f[:4]), 'k9z%s := 2' % f[:4]):
                q = {'timeout': 8000, 'nx': 3, 'ny': 3, 'steps': 10}
                q[f] = [v] if f == 'exprs' else v
                if c['name'] == 'plot' and f != 'exprs': q['exprs'] = ['x']
                if c['name'] == 'plot3d' and f != 'exprs': q['exprs'] = ['x y']
                r, s = e.ask(c['name'], q)
                tried += 1
                if not (r and r.get('ok') is False and 'cannot define or save' in (r.get('error') or '')): bad.append([c['name'], f, v, r])
    r, s = e.ask('user_defs', {})
    left = [v.get('name') for v in (r or {}).get('variables', []) if str(v.get('name', '')).startswith('k9')]
    check('SD27', len(pure) >= 3 and tried >= 18 and not bad and not left,
          'every command that works out the text and keeps nothing refuses := and save(…) in each of its fields (from the table)', [tried, bad[:3], left])

    # SD28 ((2.2.1, T1 of refactor-prevention-221 appendix C) the state before and after: each "pure" command of the table with a usual
    # request and with those of SD27; "calc" (store, as "=" runs it) with every function of the catalog (name(1)), but save, which
    # defines; the control: a definition by calc adds its name only, its preview nothing
    def state():
        r, s = e.ask('state', {})
        r = r or {}
        return {k: r.get(k) for k in ('ok', 'settings', 'variables', 'functions', 'units')}

    def differences(a, b):
        out = [k for k in ('ok',) if a.get(k) != b.get(k)]
        x, y = a.get('settings') or {}, b.get('settings') or {}
        out += ['settings.' + k for k in sorted(set(x) | set(y)) if x.get(k) != y.get(k)]
        for k in ('variables', 'functions', 'units'):
            p, q = set((a.get(k) or {}).get('names') or []), set((b.get(k) or {}).get('names') or [])
            if (a.get(k) or {}).get('count') != (b.get(k) or {}).get('count') or p != q:
                out.append('%s: %s' % (k, sorted(p ^ q)[:6]))
        return out

    usual = {'expr': '2', 'exprs': ['x^2'], 'min': '0', 'max': '1', 'xmin': '0', 'xmax': '1', 'ymin': '0', 'ymax': '1'}
    base = state()
    changed, asked = [], 0
    for c in pure:
        q = {'timeout': 8000, 'nx': 3, 'ny': 3, 'steps': 10}
        q.update({f: usual[f] for f in c.get('fields') or [] if f in usual})
        if c['name'] == 'plot3d': q['exprs'] = ['x y']
        tries = [dict(q)]
        for f in c.get('fields') or []:
            for v in ('save(4, "k28%s%s")' % (c['name'][:3], f[:4]), 'k28z%s := 2' % f[:4]):
                tries.append(dict(q, **{f: [v] if f == 'exprs' else v}))
        for q in tries:
            e.ask(c['name'], q)
            asked += 1
            d = differences(base, state())
            if d:
                changed.append([c['name'], q, d])
                base = state()
    funcs, s = e.ask('catalog', {'kind': 'functions'})
    fnames = [f.get('name') for f in (funcs or {}).get('items') or [] if f.get('name') != 'save']
    for n in fnames:
        e.ask('calc', {'expr': n + '(1)', 'store': True, 'timeout': 3000})
        asked += 1
        d = differences(base, state())
        if d:
            changed.append(['calc', n + '(1)', d])
            base = state()
    e.ask('calc', {'expr': 'k28pv := 3', 'timeout': 3000})  # (a preview: nothing)
    preview = differences(base, state())
    e.ask('calc', {'expr': 'k28def := 3', 'store': True, 'timeout': 3000})
    control = differences(base, state())
    e.ask('delete_def', {'name': 'k28def', 'kind': 'variable'})
    check('SD28', base.get('ok') and base.get('settings') and len(fnames) > 300 and not changed and not preview
          and control == ["variables: ['k28def']"],
          'the state (settings, the names of the variables, functions and units) is the same after each "pure" request and after calc of '
          'every function (%d requests); a definition by calc adds its name only, its preview nothing' % asked, [changed[:6], preview, control])

    # SD29 ((2.2.1, T2b) the names a text uses, as the engine reads it: zq29 and f29 defined, then the words of the engine's own reading
    # (zq29π, 2zq29, zq29x, ans2x, f29(2)), a text (no name), a power of a name (zq29²) and a reference left to the page (#3 is a comment
    # for the engine: the page sends (1) for it); the state as before, and := refused as by every pure command
    e.ask('define_var', {'name': 'zq29', 'value': '7'})
    e.ask('define_func', {'name': 'f29', 'expr': 'x + 1'})
    before = state()
    cases = [('zq29π', ['zq29', 'π'], []), ('2zq29 + 1', ['zq29'], []), ('zq29x', ['zq29', 'x'], []), ('ans2x', ['x'], [2]), ('f29(2) + ans', ['f29'], [1]),
             ('"zq29" + 1', [], []), ('zq29² + 1', ['zq29'], []), ('(1) + zq29', ['zq29'], [])]
    got, wrong = [], []
    for text, names, ans in cases:
        r, s = e.ask('uses', {'expr': text, 'timeout': 5000})
        got.append([text, r])
        rn = (r or {}).get('names') or []
        if not (r and r.get('ok') and all(n in rn for n in names) and sorted((r or {}).get('ans') or []) == ans
                and (names or not [n for n in rn if n.startswith('zq29') or n.startswith('f29')])):
            wrong.append([text, r])
    refused, s = e.ask('uses', {'expr': 'k29 := 3'})
    after = differences(before, state())
    e.ask('delete_def', {'name': 'zq29', 'kind': 'variable'})
    e.ask('delete_def', {'name': 'f29', 'kind': 'function'})
    check('SD29', not wrong and refused and refused.get('ok') is False and 'cannot define or save' in (refused.get('error') or '') and not after,
          'uses: the names and ans a text uses as the engine reads it (zq29π, 2zq29, zq29x, ans2x, f29(2) + ans; none in a text); := refused; '
          'the state as before', [wrong[:3], refused, after])

    # SD30 to SD36 ((2.2.1, BR-1 to BR-6 of handoff/reviews/qcalc-impl-all.md, the owner's decision of 12-22 10:15)
    def calc(expr, **k):
        return e.ask('calc', dict({'expr': expr, 'opts': {'precision': 15}, 'timeout': 5000}, **k))[0] or {}

    def refused_as(r, text):
        return r.get('ok') is False and text in (r.get('error') or '')

    # SD30 (BR-1) ans … ans5 are the engine's: no definition of the user's takes their place (until then ans was 5 after every calculation)
    calc('7', store=True)
    tries = [calc(x, store=True) for x in ('ans := 5', 'ans = 5', 'save(5, "ans")', 'ans2 := 5', '1 + save(5, "ans3")')]
    tries += [e.ask(c, {'name': n, k: '5'})[0] or {} for c, n, k in (('define_var', 'ans', 'value'), ('define_var', 'ans5', 'value'))]
    calc('1+1', store=True)
    now = calc('ans')
    names = calc('answer30 := 4', store=True), calc('answer30 + 1')
    e.ask('delete_def', {'name': 'answer30', 'kind': 'variable'})
    check('SD30', all(refused_as(r, 'is a built-in name') for i, r in enumerate(tries) if i != 1) and now.get('result') == '2' and names[1].get('result') == '5',
          'ans := 5, save(5, "ans"), ans2 := 5, define_var ans refused; ans is the last answer after them (2); answer30 := 4 as before', [tries, now, names])

    # SD31 (BR-2) a definition that comes back to itself: refused, also through a function; one already kept is said, the engine stays
    e.ask('define_var', {'name': 'za31', 'value': 'zb31 + 1'})
    r1, _ = e.ask('define_var', {'name': 'zb31', 'value': '5'})
    r2, _ = e.ask('define_var', {'name': 'zb31', 'value': 'za31 + 1'})
    r3, _ = e.ask('define_var', {'name': 'zc31', 'value': 'zc31 + 1'})
    e.ask('define_func', {'name': 'f31', 'expr': 'x + 1'})
    r4, _ = e.ask('define_func', {'name': 'g31', 'expr': 'f31(x) + 1'})
    r5, _ = e.ask('define_func', {'name': 'f31', 'expr': 'g31(x) + 1'})
    r6, _ = e.ask('define_var', {'name': 'zd31', 'value': 'g31(za31) + 1'})
    r7 = calc('zd31')
    alive = e.alive()
    for n, k in (('za31', 'variable'), ('zb31', 'variable'), ('zc31', 'variable'), ('zd31', 'variable'), ('f31', 'function'), ('g31', 'function')):
        e.ask('delete_def', {'name': n, 'kind': k})
    check('SD31', alive and r1.get('ok') and all(refused_as(r or {}, 'uses itself') for r in (r2, r3, r5)) and r4.get('ok') and r6.get('ok'),
          'zc31 = zc31 + 1, zb31 = za31 + 1 with za31 = zb31 + 1 and f31 through g31 refused ("uses itself"); a chain without a circle kept', [alive, r1, r2, r3, r4, r5, r6, r7])

    # SD32 (BR-2) a circle in the file of the definitions (kept by a version before): said, the engine does not end, 1 + 1 after it
    home2 = tempfile.mkdtemp(prefix='engine-defs-')
    e2 = Engine(cmd, home2)
    e2.ask('define_var', {'name': 'zp32', 'value': '1'})
    e2.ask('define_var', {'name': 'zq32', 'value': 'zp32 + 1'})
    e2.stop()
    files = [f for f in Path(home2).rglob('variables.xml')]
    for f in files:
        s0 = f.read_text(encoding='utf-8')
        f.write_text(re.sub(r'(zp32.*?<value[^>]*>)1(</value>)', r'\1zq32 + 1\2', s0, count=1, flags=re.S), encoding='utf-8')
    changed32 = any('zq32 + 1' in f.read_text(encoding='utf-8') for f in files)
    e2 = Engine(cmd, home2)
    said = e2.ask('calc', {'expr': 'zp32 + 2', 'timeout': 5000})[0] or {}
    drawn = (e2.ask('plot', {'exprs': ['x + zq32'], 'min': '0', 'max': '1', 'steps': 10, 'timeout': 5000})[0] or {}) if e2.alive() else {}
    after32 = (e2.ask('calc', {'expr': '1+1', 'timeout': 5000})[0] or {}) if e2.alive() else {}
    listed = (e2.ask('user_defs', {})[0] or {}) if e2.alive() else {}
    e2.stop()
    shutil.rmtree(home2, ignore_errors=True)
    check('SD32', changed32 and refused_as(said, 'uses itself') and refused_as(drawn, 'uses itself') and after32.get('result') == '2' and len(listed.get('variables') or []) == 2,
          'a circle read from the file: calc and plot say so, 1+1 after it, and both are still listed', [changed32, said, drawn, after32, listed])

    # SD33 (BR-3) a small exact number: its digits looked at in time (10^-300000 took 21 s; the limit is 5 s here)
    slow = []
    for x, want33 in (('10^-300000', '1E−300000'), ('5^-400000', 'E−279589'), ('2^-90', None), ('1/2^20', '0.0000009536743164'), ('1/2^3 + 10^9', '1000000000 + 1/8'), ('30!', '265252859812191058636308480000000')):
        r, s = e.ask('calc', {'expr': x, 'opts': {'precision': 10}, 'timeout': 5000})
        if not (r and r.get('ok') and not r.get('timeout') and s < 2 + SLACK and (want33 is None or want33 in (r.get('result') or ''))):
            slow.append([x, round(s, 1), r])
        if not e.alive():
            break
    # (and kept as ans: the text to insert it, given with input too, exact and in time)
    for x, text in (('10^-300000', '1E−300000'), ('-7*10^-50000', '−7E−50000'), ('3/2^5000', None), ('1/8', '0.125'), ('1/3^4000', None)):
        r, s = e.ask('calc', {'expr': x, 'opts': {'precision': 10}, 'timeout': 5000, 'input': True})
        got33 = (r or {}).get('input') or ''
        b, _ = e.ask('calc', {'expr': '(%s) - (%s)' % (got33, x), 'opts': {'precision': 10}, 'timeout': 5000})
        if not (s < 2 + SLACK and (text is None or got33 == text) and (b or {}).get('result') == '0'):
            slow.append([x, round(s, 1), got33[:60], b])
    check('SD33', not slow, '10^-300000, 5^-400000 in time; 1/2^20, 1000000000 + 1/8 and 30! shown as before', slow)

    # SD34 (BR-4) a preview saves nothing, also through a variable or a function in a function; = does
    e.ask('define_var', {'name': 'zv34', 'value': 'save(7, "zs34")'})
    e.ask('define_func', {'name': 'f34', 'expr': 'save(x, "zt34")'})
    e.ask('define_func', {'name': 'g34', 'expr': 'f34(x) + 0'})
    before = state()
    pre = [calc(x) for x in ('zv34', '1 + zv34', 'g34(3)', 'f34(3)')]
    pl, _ = e.ask('plot', {'exprs': ['g34(x)'], 'min': '0', 'max': '1', 'steps': 10})
    kept34 = differences(before, state())
    calc('g34(3)', store=True, preview=False)
    made = differences(before, state())
    for n, k in (('zv34', 'variable'), ('zt34', 'variable'), ('zs34', 'variable'), ('f34', 'function'), ('g34', 'function')):
        e.ask('delete_def', {'name': n, 'kind': k})
    check('SD34', all(r.get('deferred') for r in pre) and refused_as(pl or {}, 'cannot define or save') and not kept34 and any('zt34' in d for d in made),
          'zv34 = save(…), g34(3) through f34: the preview is deferred and keeps nothing, a graph refuses, = keeps', [pre, pl, kept34, made])

    # SD35 (BR-5) a deep nesting without brackets is refused as one with them; long sums and signs as before
    deep = []
    for x in ('√' * 6000 + '4', '2**' * 6000 + '1', '~' * 19000 + '1', '|' * 9000 + '1', '∑' * 9000, '√2' * 6000, '2^' * 9000 + '1'):
        r = calc(x)
        if not refused_as(r, 'nested too deeply'):
            deep.append([x[:8], len(x), r])
        if not e.alive():
            e = Engine(cmd, home)
    fine = [calc(x).get('result') for x in ('√√√256', '+'.join(['√4'] * 1000), '|−3| + |2|', '1' + '+1' * 9999, '-' * 1000 + '1', '~5')]
    check('SD35', not deep and fine[:4] == ['2', '2000', '5', '10000'] and fine[4] == '1',
          '√√…, 2**2**…, ~~…, ||…, ∑∑… of thousands: "nested too deeply", the engine stays; √√√256, 1,000 roots added, 10,000 ones as before', [deep, fine])

    # SD36 (BR-6) a value given back as ans, or a bound of a graph, whose calculation had to be stopped by force: a new engine after it, as
    # after calc (read in the source: no request that needs the force is known; the 8 tried stop by themselves)
    src = bridge_source()
    check('SD36', src.count('stopped_by_force(') >= 5, 'set_ans, plot and plot3d look at a calculation stopped by force as calc does', src.count('stopped_by_force('))

    e.stop()
    shutil.rmtree(home, ignore_errors=True)
    if tmp_exe:
        shutil.rmtree(tmp_exe.parent, ignore_errors=True)
    bad = [x['case'] for x in results if not x['ok']]
    print(json.dumps({'cases': len(results), 'failed': bad}))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
