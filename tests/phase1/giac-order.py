"""What a Giac request leaves to the next ones that the engine's "state" does not show (2.2.1, R1-a of QCalc実装2's review b, 12-22).

giac-store.py GS07 compares the engine's state (its settings, the variables, what the whole process keeps that the engine knows of) before
and after each request. A value Giac keeps where the engine does not look (the pixels of pixon, the folder of SetFold …) is not seen
there. This compares the answers of GS07 run in its order and from the last request to the first (giac-store.py --reverse, both with
GIAC_STORE_OUT): a request whose two answers differ is asked again twice, each time in a new engine with the rules. When the two new answers
are the same and one of the runs had another, what came before that request in that run changed its answer: printed as a leak. When the two
new answers differ, the answer is not the same twice (the clock, an address), and when it differs after rand(0), it is a number of the
random generator, which goes on from request to request on purpose (a seed put back would draw the same numbers each time, GS08): not
counted. (A leak in such a request is not seen; the generator is the one state it reads.)

Usage: python3 -I tests/phase1/giac-order.py <giac-engine> <forward.json> <reverse.json> [qemu]
Exit 1 when there is a leak.
"""
import json, os, re, subprocess, sys, tempfile

eng = os.path.abspath(sys.argv[1])
fwd, rev = (json.load(open(p, encoding='utf-8')) for p in sys.argv[2:4])
cmd = ([sys.argv[4]] if len(sys.argv) > 4 else []) + [eng]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'assets', 'cas.js'), encoding='utf-8').read()
body = src[src.index('const RULES = ['):]
body = body[:body.index('"];') + 1]
rules = [json.loads(m) for m in re.findall(r'"(?:[^"\\]|\\.)*"', body)]


def fresh(expr, first='0'):
    """the answer of expr in a new engine with the rules, after the request first, in a new empty folder (as giac-store.py writes it)"""
    folder = tempfile.mkdtemp(prefix='giac-order-')
    lines = [{'cmd': 'init', 'id': 1}, {'cmd': 'eval', 'id': 2, 'expr': ';'.join(rules), 'timeout': 20000},
             {'cmd': 'eval', 'id': 5, 'expr': first, 'timeout': 2000},
             {'cmd': 'eval', 'id': 3, 'expr': expr, 'timeout': 2000}, {'cmd': 'exit', 'id': 4}]
    try:
        out = subprocess.run(cmd, input=''.join(json.dumps(x) + '\n' for x in lines), capture_output=True, text=True, encoding='utf-8',
                             errors='replace', cwd=folder, timeout=30, env=dict(os.environ, QCALC_GIAC_ANY='1')).stdout  # (any function, as giac-store.py asked them: R18)
    except subprocess.TimeoutExpired:
        return 'ended'
    for line in out.splitlines():
        q = json.loads(line)
        if q.get('id') == 3:
            return 'restart' if q.get('restart') else str(q.get('result') if q.get('ok') else 'error: ' + str(q.get('error')))[:300]
    return 'ended'


skip = set(fwd.get('refused') or []) | set(rev.get('refused') or [])
apart = [k for k in fwd['answers'] if k not in skip and k in rev['answers'] and fwd['answers'][k] != rev['answers'][k]
         and 'ended' not in (fwd['answers'][k], rev['answers'][k]) and 'restart' not in (fwd['answers'][k], rev['answers'][k])]
leaks, unsteady = [], []
for k in apart:
    if re.match(r'time\(', k):  # (the time a request took: new engines can give the same, the clock having steps of 1/10 µs or so)
        unsteady.append(k)
        continue
    a, b = fresh(k), fresh(k)
    # (not the same twice, or a number of one of the random generators (rand, randperm, the points of geometry), which go on from
    # request to request: GS08)
    if a != b or any(a != fresh(k, r) for r in ('rand(0)', 'randperm(5)', 'point2d(x)')):
        unsteady.append(k)
        continue
    for run, got in (('in order', fwd['answers'][k]), ('reversed', rev['answers'][k])):
        if got != a:
            leaks.append([k, run, got[:120], a[:120]])
print('%d requests answered differently in the two orders: %d not the same twice or random, %d changed by what came before them'
      % (len(apart), len(unsteady), len(leaks)))
names = sorted({re.match(r'[^(]+', k).group(0) for k in unsteady})
print('not the same twice or random: ' + ', '.join(names))
for x in leaks:
    print('LEAK %s (%s): %r, in a new engine %r' % tuple(x))
sys.exit(1 if leaks else 0)
