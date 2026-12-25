#!/usr/bin/env python3
"""(2.3.0, NG-824) Si and Ci of Giac, of numbers on both sides of 0, with 15 to 300 digits, compared with mpmath: with 30 digits Si(-100) was 1.5794 (it is -1.5622), and Ci(-100) had no i*pi.
  python3 tests/engine/giac-sici.py [engine]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
The exit code is 0 only when all are right."""
import json, os, re, subprocess, sys
import mpmath as mp

SO = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../app/jniLibs/arm64-v8a/libgiacengine.so'))
p = subprocess.Popen(([] if os.uname().machine == 'aarch64' else ['qemu-aarch64-static']) + [SO], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)


def ask(q):
    p.stdin.write(json.dumps({'id': 1, **q}) + '\n'); p.stdin.flush()
    return json.loads(p.stdout.readline())


ask({'cmd': 'init'})
n = bad = 0
for digits in (15, 20, 30, 50, 100, 300):
    mp.mp.dps = digits + 20
    for z in ('-2000', '-1000', '-1001/2', '-100', '-50', '-20', '-3', '3', '20', '100'):
        for name, f in (('Si', mp.si), ('Ci', mp.ci)):
            a, _, b = z.partition('/')
            want = f(mp.mpf(a) / mp.mpf(b or 1))
            text = str(ask({'cmd': 'approx', 'expr': '%s(%s)' % (name, z), 'digits': digits, 'timeout': 8000}).get('result'))
            m = re.fullmatch(r'(-?[\d.]+(?:e-?\d+)?)(?:([+-][\d.]+(?:e-?\d+)?)\*i)?', text)
            n += 1
            if not m or abs(mp.mpc(m[1], m[2] or 0) - want) > abs(want) * mp.mpf(10) ** (4 - digits):
                bad += 1
                print('NG  %s(%s), %d digits: %s, not %s' % (name, z, digits, text[:80], mp.nstr(want, 20)))
p.stdin.close()
print(json.dumps({'compared': n, 'wrong': bad}))
sys.exit(1 if bad or not n else 0)
