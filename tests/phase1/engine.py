"""Linux: python3 tests/phase1/engine.py [qemu-aarch64]"""
import json
import math
import os
from pathlib import Path
import resource
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[2]


def check(condition, label):
    if not condition:
        raise AssertionError(label)
    print("PASS", label, flush=True)


def sample(cmd, **params):
    request = dict(cmd=cmd, id=1, timeout=180000, store=False, **params)
    start = time.perf_counter()
    proc = subprocess.run(command, input=json.dumps(request) + "\n", text=True,
                          capture_output=True, check=True, timeout=210,
                          env=dict(os.environ, HOME=home))
    elapsed = time.perf_counter() - start
    rows = [json.loads(line) for line in proc.stdout.splitlines()]
    reply, = [r for r in rows if r.get('id') == 1 and 'event' not in r]
    if not reply['ok'] or reply.get('truncated') or reply.get('timeout'):
        raise AssertionError(reply.get('error', 'incomplete'))
    print(f"{elapsed:.3f}s")  # (a line of its own: the lines of PASS are counted, tests/ci/checks.py)
    return reply


with tempfile.TemporaryDirectory() as home:
    exe = Path(home) / 'engine'
    shutil.copyfile(ROOT / 'app/jniLibs/arm64-v8a/libqalcengine.so', exe)
    exe.chmod(0o700)
    command = sys.argv[1:] + [str(exe)]
    for expr, expected in [('2+3*4', '14'), ('(1+i)^2', '2i'),
                           ('det([1,2;3,4])', '−2'), ('2 km to m', '2000 m')]:
        r = sample('calc', expr=expr, opts={'precision': 15})
        check(r['result'] == expected and r['parsed'] and not r['approx'], expr)

    line = sample('plot', exprs=['x'], steps=10)['series'][0]
    check(line['x'] == line['y'] == [i * 2.5 for i in range(-4, 5)], '2D')
    grid = sample('plot3d', exprs=['x+2*y'], nx=5, ny=5)
    axis = [-5, -2.5, 0, 2.5, 5]
    check(grid['x'] == grid['y'] == axis and grid['series'][0]['complete']
          and grid['series'][0]['z'] == [x + 2*y for y in axis for x in axis], '3D')

    # Independent integer oracle: one guard digit, irrational so no ties.
    if hasattr(sys, 'set_int_max_str_digits'):
        sys.set_int_max_str_digits(210000)
    for digits in (15, 1000, 1001, 200000):
        value = str((math.isqrt(2 * 10**(2 * digits)) + 5) // 10)
        expected = (value[0] + '.' + value[1:]).rstrip('0')
        r = sample('calc', expr='sqrt(2)', opts={'precision': digits}, max_chars=1000000)
        check(r['result'] == expected and r['approx'], f'sqrt(2) {digits}')
    print('peak child RSS (KiB)', resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss)
