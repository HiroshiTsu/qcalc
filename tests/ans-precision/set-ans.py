"""(2.0.1, fix/ans-precision, D-012) set_ans with the precision of the line: ans in a new engine as it was before the app started
again. Each case starts a new engine (as the phone does after a restart), gives it ans with set_ans and reads ans back with calc.

  A01 √(2) with 200,000 digits: ans has the same 200,000 digits as the integer square root of 2·10^400000 (Python's math.isqrt)
  A02 √(2) with 1,000 (the free version's most): 1,000 digits, the same as the reference
  A03 1/3 with 200,000: still exact, ans × 3 = 1 (not approximate)
  A04 √(2) with 10 (the default): ans and ans² as calc gives them for √2 and its square in the same engine (1.414213562, 2)
  A05 without "precision" (an app before 2.0.1): as before, about 40 digits (the engine keeps answering the old app the same)
  A06 a precision above the most (300,000) is taken as 200,000; one below 2 as the engine's own (10 digits more than the number)
  A07 a decimal of 50,000 digits (a line with no exact form) with precision 1,000: all its 50,000 digits kept (the digits of the
      number win), as before
  A08 after set_ans with 200,000 digits, the next calculation has its own precision (1/3 with 10 digits: 0.3333333333)
  A09 the time of set_ans with 200,000 digits (printed; the app does not wait for it)
  ((2.1.0, fix/ans-restore) "approx": the decimal of an approximate line with no exact form, as the page has it)
  A10 ln 2 with 200,000 digits, its decimal given back with "approx" and precision 200,000: ans has the same digits and is
      approximate, ans × 3 as before the restart; set_ans and ans × 3 within seconds (as an exact decimal, ans × 3 took minutes)
  A11 the same with 1,000 digits (the free version's most)
  A12 the decimal of 200,000 digits given back with precision 1,000 (the app started again without QCalc Pro): ans has 1,000 digits,
      ln 2 as the engine works it out with 1,000
  A13 "keep": the event "ans" follows the reply, with the value (read back by a new engine as the app does: the same ans); without
      "keep" (the app's own restore) no event

Usage, from the root of the repository:
  python3 tests/ans-precision/set-ans.py [engine] [-- the command before it, e.g. qemu-aarch64-static]
  (default: app/jniLibs/arm64-v8a/libqalcengine.so, under qemu-aarch64-static on a computer that is not arm64)
"""
import json
import math
import os
import platform
import shutil
import subprocess
import sys
import tempfile
import time

if hasattr(sys, 'set_int_max_str_digits'):
    sys.set_int_max_str_digits(1000000)

args = sys.argv[1:]
pre = []
if '--' in args:
    i = args.index('--')
    pre, args = args[i + 1:], args[:i]
engine = os.path.abspath(args[0] if args else os.path.join('app', 'jniLibs', 'arm64-v8a', 'libqalcengine.so'))
if not args and platform.machine() not in ('aarch64', 'arm64') and not pre:
    pre = [shutil.which('qemu-aarch64-static') or 'qemu-aarch64-static']
work = tempfile.mkdtemp(prefix='ans-precision-')
exe = os.path.join(work, 'engine')
shutil.copyfile(engine, exe)
os.chmod(exe, 0o700)


def run(lines, timeout=600):
    """A new engine with these requests; its replies by id (events left out)."""
    home = tempfile.mkdtemp(dir=work)
    env = dict(os.environ, HOME=home, QALCULATE_USER_DIR=os.path.join(home, 'q'), LANG='C.UTF-8', TZ='JST-9', QALC_CURRENCY='JPY')
    text = '\n'.join(json.dumps(x, ensure_ascii=False) for x in [{'id': 0, 'cmd': 'init'}] + lines) + '\n'
    t0 = time.time()
    p = subprocess.run(pre + [exe], input=text.encode('utf-8'), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, env=env, cwd=home, timeout=timeout)
    out = {}
    for raw in p.stdout.decode('utf-8', 'replace').splitlines():
        try:
            o = json.loads(raw)
        except ValueError:
            continue
        if isinstance(o, dict) and 'event' not in o:
            out[o.get('id')] = o
    return out, time.time() - t0


def calc(i, expr, prec, **more):
    r = {'id': i, 'cmd': 'calc', 'expr': expr, 'opts': {'precision': prec}, 'store': False, 'max_chars': 1000000, 'timeout': 180000}
    r.update(more)
    return r


def sqrt2(digits):
    v = str((math.isqrt(2 * 10 ** (2 * digits)) + 5) // 10)
    return (v[0] + '.' + v[1:]).rstrip('0')


passed = failed = 0


def check(cid, name, ok, info=''):
    global passed, failed
    if ok:
        passed += 1
    else:
        failed += 1
    print(('PASS ' if ok else 'FAIL ') + cid + '  ' + name + '  | ' + json.dumps(info, ensure_ascii=False)[:500], flush=True)


# A01, A08, A09
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 200000}, calc(2, 'ans', 200000), calc(3, '1/3', 10)])
ref = sqrt2(200000)
a = r.get(2, {}).get('result', '')
check('A01', '√(2) with 200,000 digits: ans has the 200,000 digits of math.isqrt', r.get(1, {}).get('set') is True and a == ref,
      {'set': r.get(1), 'n': len(a), 'tail': a[-20:], 'ref': ref[-20:]})
check('A08', 'the next calculation with its own precision: 1/3 with 10 digits', r.get(3, {}).get('result') == '0.3333333333', r.get(3))
r9, t9 = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 200000}])
r0, t0 = run([])
check('A09', 'set_ans of √(2) with 200,000 digits: %.2f s (a new engine alone: %.2f s)' % (t9 - t0, t0), r9.get(1, {}).get('set') is True, {'set_ans': round(t9 - t0, 2)})
# A02
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 1000}, calc(2, 'ans', 1000)])
check('A02', '√(2) with 1,000 digits (free): 1,000 digits', r.get(2, {}).get('result') == sqrt2(1000), {'n': len(r.get(2, {}).get('result', ''))})
# A03
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '1/3', 'precision': 200000}, calc(2, 'ans*3', 200000), calc(3, 'ans', 10)])
check('A03', '1/3 with 200,000 digits: exact, ans × 3 = 1', r.get(2, {}).get('result') == '1' and r.get(2, {}).get('approx') is False,
      {'x3': r.get(2), 'ans': r.get(3, {}).get('result')})
# A04
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 10}, calc(2, 'ans', 10), calc(3, 'ans^2', 10), calc(4, 'sqrt(2)', 10), calc(5, 'sqrt(2)^2', 10)])
g = lambda k: r.get(k, {}).get('result')
check('A04', '√(2) with 10 digits: ans = ' + str(g(2)) + ', ans² = ' + str(g(3)), g(2) == g(4) == '1.414213562' and g(3) == '2', {k: r.get(k) for k in (2, 3, 4, 5)})
# A05
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)'}, calc(2, 'ans', 200)])
a = r.get(2, {}).get('result', '')
check('A05', 'without "precision": as before (' + str(len(a) - 1) + ' digits)', r.get(1, {}).get('set') is True and 30 <= len(a) - 1 <= 60 and ref.startswith(a[:-1]),
      {'ans': a})
# A06
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 300000}, calc(2, 'ans', 200000),
            {'id': 3, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 1}, calc(4, 'ans', 5)])
check('A06', 'precision 300,000 taken as 200,000; precision 1 as the engine own', r.get(2, {}).get('result') == ref and r.get(3, {}).get('set') is True and r.get(4, {}).get('result') == '1.4142',
      {'n': len(r.get(2, {}).get('result', '')), 'p1': r.get(4)})
# A07
dec = sqrt2(50000)
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': dec, 'precision': 1000}, calc(2, 'ans', 50000)])
check('A07', 'a decimal of 50,000 digits with precision 1,000: all its digits kept', r.get(2, {}).get('result') == dec,
      {'n': len(r.get(2, {}).get('result', '')), 'tail': r.get(2, {}).get('result', '')[-12:], 'ref': dec[-12:]})
# A10, A11, A12
for cid, prec in (('A10', 200000), ('A11', 1000)):
    b, tb = run([calc(1, 'ln(2)', prec, store=True), calc(2, 'ans*3', prec)])
    line, x3 = b.get(1, {}).get('result', ''), b.get(2, {}).get('result', '')
    r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': line, 'precision': prec, 'approx': True}, calc(2, 'ans', prec), calc(3, 'ans*3', prec)])
    a = r.get(2, {}).get('result', '')
    check(cid, 'ln 2 with %d digits, its decimal with "approx": ans the same %d digits, approximate, ans × 3 as before (set_ans and ans × 3: %.2f s)' % (prec, len(a) - 2, t - t0),
          r.get(1, {}).get('set') is True and a == line and len(line) > prec - 5 and r.get(2, {}).get('approx') is True and r.get(3, {}).get('result') == x3 and t - t0 < 30,
          {'n': len(a), 'tail': a[-12:], 'line': line[-12:], 'x3': r.get(3, {}).get('result', '')[-12:], 'before': x3[-12:], 'approx': r.get(2, {}).get('approx')})
    if cid == 'A10':
        line200k = line
b, tb = run([calc(1, 'ln(2)', 1000)])
r, t = run([{'id': 1, 'cmd': 'set_ans', 'expr': line200k, 'precision': 1000, 'approx': True}, calc(2, 'ans', 1000)])
a = r.get(2, {}).get('result', '')
check('A12', 'the decimal of 200,000 digits with precision 1,000: ans has %d digits, ln 2 with 1,000' % (len(a) - 2),
      a == b.get(1, {}).get('result') and r.get(2, {}).get('approx') is True, {'tail': a[-12:], 'ref': b.get(1, {}).get('result', '')[-12:]})
# A13
def run_events(lines):
    home = tempfile.mkdtemp(dir=work)
    env = dict(os.environ, HOME=home, QALCULATE_USER_DIR=os.path.join(home, 'q'), LANG='C.UTF-8', TZ='JST-9', QALC_CURRENCY='JPY')
    text = '\n'.join(json.dumps(x, ensure_ascii=False) for x in [{'id': 0, 'cmd': 'init'}] + lines) + '\n'
    p = subprocess.run(pre + [exe], input=text.encode('utf-8'), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, env=env, cwd=home, timeout=600)
    out = [json.loads(x) for x in p.stdout.decode('utf-8', 'replace').splitlines() if x.startswith('{')]
    return {o.get('id'): o for o in out if 'event' not in o}, [o for o in out if o.get('event') == 'ans']
r, ev = run_events([{'id': 1, 'cmd': 'set_ans', 'expr': '√(2)', 'precision': 50, 'keep': True}, {'id': 2, 'cmd': 'set_ans', 'expr': '1/3', 'precision': 50}])
v = ev[0].get('value', '') if ev else ''
r2, _ = run([{'id': 1, 'cmd': 'set_ans', 'expr': v}, calc(2, 'ans', 50)]) if v else ({}, 0)
check('A13', '"keep": the event "ans" for it (%d), its value read back: %s; without "keep": no event' % (len(ev), r2.get(2, {}).get('result', '')[:20]),
      len(ev) == 1 and ev[0].get('id') == 1 and r2.get(2, {}).get('result') == sqrt2(50) and r.get(2, {}).get('set') is True,
      {'events': [{'id': e.get('id'), 'value': str(e.get('value'))[:40]} for e in ev], 'back': r2.get(2, {}).get('result')})
shutil.rmtree(work, ignore_errors=True)
print('%d passed, %d failed' % (passed, failed))
sys.exit(1 if failed else 0)
