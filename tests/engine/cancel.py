#!/usr/bin/env python3
"""(2.2.2, NG-402) Sums whose terms with K² (K: π, e) cancel only once they are worked out, π² ln(3π) − π² ln(3) − π² ln(π), beside terms with K and without it. What is left of
the terms with K² is an interval around 0, and the engine completed the square with it: (√0 K + b/(2√0))² − …, an answer with (1/(0 + 0i))² in it. Compared with mpmath.
  python3 tests/engine/cancel.py [engine] [--n 200] [--seed 1] [--list]
No engine: the app's, app/jniLibs/arm64-v8a, under qemu (QEMU, qemu-aarch64-static). The exit code is 0 only when all is right.
"""
import json, os, random, re, subprocess, sys, tempfile
import mpmath as mp

mp.mp.dps = 60
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))) # (python3 -I leaves it out)
from app_engine import command
args = sys.argv[1:]
opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
free = [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--n', '--seed'))]
CMD = command(free[0] if free else None)
R = random.Random(opt('--seed', 1))


def nothing(k):
    """a sum that is 0, which the engine does not see before it has numbers"""
    a, b, c = R.sample([2, 3, 5, 7, 11], 3)
    f = R.choice(['ln', 'ln', 'ln', 'log'])
    return R.choice(['%s(%d*%s)-%s(%d*%s)+%s(%d)-%s(%d)' % (f, a, k, f, b, k, f, b, f, a), '%s(%d*%s)-%s(%d)-%s(%s)' % (f, a, k, f, a, f, k), '%s(%d/%s)+%s(%s)-%s(%d)' % (f, c, k, f, k, f, c),
                     'sqrt(%d+%s)*sqrt(%d+%s)-%d-%s' % (a, k, a, k, a, k), 'exp(ln(%d+%s))-%d-%s' % (a, k, a, k)])


def made():
    k = R.choice(['pi', 'pi', 'pi', 'e'])
    terms = [('+' if not t.startswith('-') else '') + t for t in re.split(r'(?<=\))(?=[+-])|(?<=\d)(?=-)', nothing(k))]
    terms = [t[0] + '%s^2*%s' % (k, t[1:]) for t in terms]
    for _ in range(R.randint(1, 2)):
        terms.append(R.choice('+-') + R.choice(['%d*%s' % (R.randint(2, 40), k), '%s*ln(%d)' % (k, R.choice([2, 3, 5])), '%d*%s*sqrt(%d)' % (R.randint(2, 9), k, R.choice([2, 3])), str(R.randint(1, 400))]))
    R.shuffle(terms)
    s = '(' + ''.join(terms).lstrip('+') + ')'
    return s + R.choice(['', '/(%s+%d)' % (k, R.randint(1, 9)), '/(%s^2-%d*%s+%d)' % (k, R.randint(2, 40), k, R.randint(30, 400)), '/7'])


def value(s):
    return mp.mpf(eval(re.sub(r'(?<![\w.])(\d+)(?!\w)', r'mp.mpf(\1)', s).replace('^', '**'), {'mp': mp, 'pi': mp.pi, 'e': mp.e, 'ln': mp.log, 'log': mp.log10, 'sqrt': mp.sqrt, 'exp': mp.exp}))


ex = ['(-pi^2*ln(5*pi)+pi^2*ln(3*pi)+(pi^2-4*pi)*ln(5)-(pi^2-4*pi)*ln(3))/(pi+1)', '(pi^2*ln(3*pi)-pi^2*ln(5*pi)+pi^2*ln(5)-pi^2*ln(3)+4*pi)/(pi+1)'] + [made() for _ in range(opt('--n', 200))]
OPTS = {'precision': 30, 'base': 10, 'angle': 'rad', 'units': 'auto', 'fraction': 'decimal', 'structuring': 'simplify', 'approx': 'approx', 'complex': 'rect'}
p = subprocess.run(CMD, input=''.join(json.dumps({'id': i, 'cmd': 'calc', 'expr': e, 'opts': OPTS, 'timeout': 60000}) + '\n' for i, e in enumerate(ex)), capture_output=True, text=True, env={**os.environ, 'HOME': tempfile.mkdtemp()})
got = {}
for line in p.stdout.splitlines():
    try:
        j = json.loads(line)
    except ValueError:
        continue
    if 'ok' in j and 'event' not in j:
        got[j['id']] = j
bad = 0
for i, e in enumerate(ex):
    r, v = str((got.get(i) or {}).get('result')).split('≈')[-1].replace('−', '-').replace(' ', ''), value(e)
    try:
        ok = abs(mp.mpf(r) - v) <= mp.mpf('1e-26') * max(1, abs(v))
    except ValueError:
        ok = False
    bad += not ok
    if not ok or '--list' in args:
        print('     ' if ok else 'WRONG', e, '→', r[:120], '' if ok else ' not ' + mp.nstr(v, 30))
print(json.dumps({'compared': len(ex), 'wrong': bad}))
sys.exit(1 if bad else 0)
