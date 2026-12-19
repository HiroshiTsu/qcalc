#!/usr/bin/env python3
"""The answers of the ledger's examples worked out apart with mpmath (design §3: two calculators agree).

    python3 handoff/plan/symbols-d054/tools/ref.py [out.json]

Reads the examples (node tools/examples.ts), evaluates each `ref` with mpmath at 40 digits and compares it with `expect`, to the
digits `expect` has. Exit status 0 only when every example agrees.
"""
import json, math, os, subprocess, sys
import mpmath
from mpmath import mp

HERE = os.path.dirname(os.path.abspath(__file__))
mp.dps = 40
ex = json.loads(subprocess.run(['node', os.path.join(HERE, 'examples.ts')], check=True, capture_output=True, text=True).stdout)
env = {'mp': mp, 'mpmath': mpmath, 'math': math, 'abs': abs, 'max': max, 'min': min}


def agrees(expect, val):
    if expect in ('true', 'false'):
        return isinstance(val, (bool, int)) and bool(val) == (expect == 'true') and val in (0, 1, True, False)
    if isinstance(val, bool):
        return False
    v = mp.mpc(val)
    if abs(v.imag) > mp.mpf(10) ** -30:
        return False
    v, e = v.real, mp.mpf(expect)
    digits = len(expect.lstrip('-').replace('.', '').lstrip('0')) or 1
    if '.' not in expect:  # an integer: exactly
        return abs(v - e) < mp.mpf(10) ** -25
    tol = abs(e) * mp.mpf(10) ** (1 - digits) if e != 0 else mp.mpf(10) ** -digits
    return abs(v - e) <= tol


rows, bad = [], 0
for x in ex:
    try:
        val = eval(x['ref'], env)
        ok = agrees(x['expect'], val)
        got = mp.nstr(val, 25) if not isinstance(val, bool) else str(val)
    except Exception as e:  # noqa: BLE001
        ok, got = False, 'THREW ' + repr(e)
    bad += not ok
    rows.append({'id': x['id'], 'input': x['input'], 'expect': x['expect'], 'mpmath': got, 'ok': ok})
    if not ok:
        print('FAIL %-22s %-28s expect %s, mpmath %s' % (x['id'], x['input'], x['expect'], got))
print(json.dumps({'examples': len(ex), 'agree': len(ex) - bad, 'disagree': bad, 'ok': bad == 0}))
if len(sys.argv) > 1:
    json.dump(rows, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sys.exit(0 if bad == 0 else 1)
