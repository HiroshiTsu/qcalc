#!/usr/bin/env python3
"""(2.3.0, NG-442) A name of the user's (e = 5, pi = 3, m = 7) does not change what is built in. The expressions of the functions, constants and units of
libqalculate are texts: e = 5 made normdist(1) 0.178, not 0.242.

Every name that such a text uses, and every name of a constant, is given another value in an engine of its own, as in the app (e = 5); then all the functions, constants
and units are worked out and compared with an engine where nothing was defined.

  python3 -I tests/engine/builtin-names.py [engine] [--names e,pi,…] [--jobs 2] [--list]
      (no engine: the app's, under qemu; --names: only these; --list: the names)
The exit code is 0 only when all were compared and none is another.
"""
import argparse, concurrent.futures, html, json, os, re, shutil, subprocess, sys, tarfile, tempfile

TREE = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
WORD = r'(?<![\\\w])[^\W\d]\w*'
SETS = [['0.3', '1.2', '2.5', '0.7', '1.1', '0.4'], ['3', '5', '2', '4', '6', '7'], ['5', '3', '2', '1', '1', '1'], ['[1, 2, 4, 7]', '[2, 3, 5, 11]', '2', '3', '1', '1'], ['3 meters', '5 kilograms', '2 seconds', '4 kelvins', '1', '1'], ['20 kilograms', '3 meters/second', '2 meters', '4 seconds', '1', '1']]

# (the engine takes these units, constants and functions by their names in C++)
MORE = ['5!', '5!!', '7!!!', '3 feet to meters', '3 miles/hour to kilometers/hour', '50 celsius to fahrenheit', '50 fahrenheit to kelvin', '3 electronvolts to joules', '3 joules to electronvolts',
        '2 kilograms to pounds', '3 hours to minutes', '90 degrees to radians', '1 bohr_unit to meters', '3 liters to fl_oz', '3 newtons to kilograms*meters/second^2', '5 > 3', '5 < 3', '5 > 3 and 2 > 1',
        '3 hertz to joules', '3 joules to hertz', '3 kelvins to joules', '3 joules to kelvins', '3 joules to meters', '3 meters to joules', '5 xor 3', 'sin^-1(0.5)', 'cot^-1(0.5)', 'arcsec(3)']


def items():
    """The functions (name, least and most arguments), constants and units of the definitions, and the words of their expressions."""
    F, V, U, B, words = {}, {}, {}, {}, set()
    with tarfile.open(os.path.join(TREE, 'third_party/libqalculate-5.13.2.tar.xz')) as t:
        for m in t.getmembers():
            f = os.path.basename(m.name)
            if '/data/' not in m.name or f not in ('functions.xml.in', 'variables.xml.in', 'units.xml.in'):
                continue
            s = t.extractfile(m).read().decode('utf-8')
            for kind, attr, body in re.findall(r'<(function|builtin_function|variable|builtin_variable|unknown|unit|builtin_unit)\b([^>]*)>(.*?)</\1>', s, re.S):
                if 'type="composite"' in attr:
                    continue  # (km_c: its name is not read)
                nm = re.search(r'<names[^>]*>([^<]*)<', body)
                if not nm:
                    continue
                # ("ar:c,speed_of_light": the letters before the colon say what kind of a name)
                names = [html.unescape(n.split(':')[-1]).strip() for n in nm.group(1).split(',')]
                names = [n for n in names if re.fullmatch(r'[^\W\d]\w*', n)]
                if not names:
                    continue
                for e in re.findall(r'<(?:expression|relation|inverse_relation|condition|value|base)\b[^>]*>([^<]*)<', body):
                    words.update(re.findall(WORD, re.sub(r'\\[A-Za-z]', ' ', html.unescape(e))))
                if kind == 'function':
                    e = html.unescape((re.search(r'<expression[^>]*>([^<]*)<', body) or ['', ''])[1])
                    used = [ord(c.lower()) for c in re.findall(r'\\([A-Za-z])', e) if c.lower() not in 'vw']
                    pos = lambda c: c - 119 if c >= 120 else c - 93
                    F[names[0]] = (names, max([pos(c) for c in used] or [0]))
                elif kind == 'builtin_function':
                    B[names[0]] = (names, 0)
                elif 'variable' in kind:
                    V[names[-1] if len(names[-1]) > 1 else names[0]] = (names, 0)
                elif 'unit' in kind:
                    U[names[-1]] = (names, 0)
    return F, V, U, B, words


class Engine:
    def __init__(self, cmd):
        self.home = tempfile.mkdtemp(prefix='builtin-names-')
        self.p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, cwd=self.home, text=True, encoding='utf-8',
                                  env={**os.environ, 'HOME': self.home, 'QALCULATE_USER_DIR': self.home, 'LANG': 'C.UTF-8', 'TZ': 'UTC'})
        self.ask({'cmd': 'init'})

    def ask(self, q):
        try:
            self.p.stdin.write(json.dumps({'id': 1, **q}) + '\n'); self.p.stdin.flush()
            while True:
                l = self.p.stdout.readline()
                if not l:
                    return {'ok': False, 'error': 'the engine ended'}
                if not l.startswith('{"event"'):
                    return json.loads(l)
        except OSError:
            return {'ok': False, 'error': 'the engine ended'}

    def value(self, expr):
        r = self.ask({'cmd': 'calc', 'expr': expr, 'timeout': 3000, 'opts': {'angle': 'rad', 'approx': 'approx', 'precision': 12, 'base': 10, 'units': 'base'}})
        if r.get('timeout') or r.get('restart'):
            return 'TIME'
        self.parsed = r.get('parsed')
        return r.get('result') if r.get('ok') else 'ERROR ' + str(r.get('error'))

    def end(self):
        self.p.stdin.close(); self.p.wait(); shutil.rmtree(self.home, ignore_errors=True)


def main():
    a = argparse.ArgumentParser()
    a.add_argument('engine', nargs='?'); a.add_argument('--names'); a.add_argument('--jobs', type=int, default=2); a.add_argument('--list', action='store_true')
    a = a.parse_args()
    cmd = [os.path.abspath(a.engine)] if a.engine else (['qemu-aarch64-static'] if os.uname().machine != 'aarch64' else []) + [os.path.join(TREE, 'app/jniLibs/arm64-v8a/libqalcengine.so')]
    F, V, U, B, words = items()
    E = Engine(cmd)
    asks = []  # (the text, the names of its item, the value)
    for f, (names, n) in F.items():
        kept = 0
        if f.startswith('rand'):
            continue  # (another value each time)
        for s in SETS:
            t = f + '(' + ', '.join(s[:n]) + ')'
            v = E.value(t)
            if v and re.search(r'\d', v) and not v.startswith(('ERROR', 'TIME')) and f + '(' not in v and kept < 3:
                asks.append((t, names, v)); kept += 1
    # (those written in C++: with 1 to 5 arguments, so that what is left out is taken by itself: log(5) is with e)
    for f, (names, _) in B.items():
        if re.match(r'rand|now|today|time|uptime|plot|command|load|export|save|register|stack|message|error|warning', f):
            continue
        for n in range(1, 6):
            kept = 0
            for s in SETS + [['x^2', '1', '5', '1', '1']]:
                t = f + '(' + ', '.join(s[:n]) + ')'
                v = E.value(t)
                if v and re.search(r'\d', v) and not v.startswith(('ERROR', 'TIME')) and f + '(' not in v and kept < 2:
                    asks.append((t, names, v)); kept += 1
    done = {t.split('(')[0] for t, _, _ in asks}
    for t in MORE:
        asks.append((t, (), E.value(t)))
    for v, (names, _) in list(V.items()) + [(u, x) for u, x in U.items()]:
        t = v if v in V else '3 ' + v
        got = E.value(t)
        if v not in V and '×' in str(E.parsed):
            continue  # (a_0unit is not read as the unit, but as a_0 u n i t)
        # (written with other units where h or m is a name of the user's: as a number then)
        for unit, sign in (('second', r'\d (?:d|h|min)\b'), ('radian', r'\d (?:mm|m)/k?m\b|\d rad\b'),
                           ('radian^2', r'm²/m²|rad²|m²/\(m²·m²\)'), ('(radian/second)', r'\bmm?/\(m·s\)|rad/s')):
            if t.startswith('3 ') and got and re.search(sign, got):
                t += '/' + unit
                got = E.value(t)
        if got and not got.startswith(('ERROR', 'TIME')):
            asks.append((t, names, got))
    E.end()
    # (what is another value each time, or of the day, is not compared)
    E = Engine(cmd); asks = [(*x, E.parsed) for x in asks if E.value(x[0]) == x[2]]
    units = {}
    for t in MORE:
        if ' to ' in t:
            u = '1 ' + t.split(' to ')[1]
            E.value(u); units[u] = E.parsed
    E.end()
    cand = sorted(words | {n for ns, _ in V.values() for n in ns})
    if a.names:
        cand = [n for n in a.names.split(',')]
    if a.list:
        print(' '.join(cand)); return 0
    print('compared: %d calls of %d functions (of %d), and constants and units: %d in all; names: %d' % (sum('(' in t for t, *_ in asks), len(done), len(F) + len(B), len(asks), len(cand)), flush=True)

    def one(name):
        E, wrong = Engine(cmd), []
        r = E.ask({'cmd': 'calc', 'expr': name + ' = 7', 'store': False, 'preview': False, 'timeout': 3000, 'opts': {'angle': 'rad', 'approx': 'auto', 'precision': 12, 'base': 10}})
        if not r.get('ok') or E.value(name) != '7':
            E.end(); return name, None, []
        n = 0
        for t, names, want, parsed in asks:
            # (the item itself, or one whose text has the name now: the user's)
            if name in names or re.search(r'(?<!\w)' + re.escape(name) + r'(?!\w)', t):
                continue
            if ' to ' in t:  # (what is after "to" is not in the parsed text)
                u = '1 ' + t.split(' to ')[1]
                E.value(u)
                if E.parsed != units[u]:
                    continue
            got = E.value(t)
            if E.parsed != parsed and not str(got).startswith('ERROR the'):
                continue  # (the question itself is read in another way: with s = 7 there is no unit second, and "3 seconds" is torn)
            n += 1
            if got != want:
                wrong.append((t, want, got))
        E.end()
        return name, n, wrong

    bad = compared = 0
    skipped = []
    with concurrent.futures.ThreadPoolExecutor(a.jobs) as pool:
        for name, n, wrong in pool.map(one, cand):
            if n is None:
                skipped.append(name); continue
            compared += n
            bad += len(wrong)
            if wrong:
                print('NG  %s = 7: %d others: %s' % (name, len(wrong), '; '.join('%s was %s, now %s' % (t, w[:40], str(g)[:40]) for t, w, g in wrong[:8])), flush=True)
    print('not defined by "name = 7": ' + ' '.join(skipped))
    print(json.dumps({'names': len(cand) - len(skipped), 'compared': compared, 'different': bad}))
    return 0 if compared and not bad else 1


sys.exit(main())
