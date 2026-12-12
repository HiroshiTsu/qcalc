"""Run from project root. Pass the optional ARM64 emulator as first argument."""
from decimal import Decimal as D, localcontext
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


def calc(expr, digits=120, **options):
    return dict(cmd='calc', expr=expr, timeout=180000, max_chars=1000000,
                opts=dict(precision=digits, approx='approx', fraction='decimal',
                          notation='none', **options))


def run(*requests):
    lines = ''.join(json.dumps(dict(r, id=i)) + '\n' for i, r in enumerate(requests, 1))
    start = time.monotonic()
    output = subprocess.run(command, input=lines, capture_output=True, text=True,
                            timeout=300, check=True, env=dict(os.environ, HOME=home))
    rows = [json.loads(line) for line in output.stdout.splitlines()]
    replies = [r for r in rows if 'event' not in r]
    assert [r['id'] for r in replies] == list(range(1, len(requests)+1))
    for r in replies:
        assert r['ok'] and not r.get('timeout') and not r.get('truncated'), r.get('error')
    print('engine seconds', round(time.monotonic()-start, 3), flush=True)
    return replies, [r for r in rows if r.get('event') == 'ans']


if not __debug__:
    raise SystemExit('Assertions required')
with tempfile.TemporaryDirectory() as home:
    exe = Path(home) / 'engine'
    shutil.copyfile('app/jniLibs/arm64-v8a/libqalcengine.so', exe)
    exe.chmod(0o700)
    command = sys.argv[1:] + [str(exe)]
    with localcontext() as ctx:
        ctx.prec = 150
        # Apéry series and Machin's formula, with guard digits.
        zeta = D(5)/2 * sum(D((-1)**(n-1))/(n**3 * math.comb(2*n,n)) for n in range(1, 260))
        def atan_inv(x):
            return sum(D((-1)**n)/((2*n+1)*x**(2*n+1)) for n in range(120))
        gamma = (16*atan_inv(5) - 4*atan_inv(239)).sqrt()
        ctx.prec = 120
        expected = [str(+zeta), str(+gamma), '0.13', '−0.13', '98', '1'+'0'*99999+'1']
    rows, _ = run(calc('zeta(3)'), calc('gamma(1/2)'), calc('1/8', max_decimals=2),
                  calc('-1/8', max_decimals=2), calc('2(3+4)^2'), calc('10^100000+1', 100001),
                  calc('1/0'), calc('1+1'))
    for i, value in enumerate(expected):
        assert rows[i]['result'] == value, i
    assert any('Division by zero' in m['text'] for m in rows[6]['messages'])
    assert rows[7]['result'] == '2'
    print('PASS special functions, rounding, parsing, integer, warning and recovery')
    rows, events = run(dict(calc('sqrt(2)', 200000), store=True), calc('ans', 200000))
    with localcontext() as ctx:
        ctx.prec = 200000
        root = str(D(2).sqrt())
    assert rows[0]['result'] == rows[1]['result'] == root
    event, = events
    restored, _ = run(dict(cmd='set_ans', expr=event['value'], timeout=180000), calc('ans', 200000))
    assert restored[1]['result'] == root
    print('PASS sqrt(2), ans, restart 200000 digits')
    usage = resource.getrusage(resource.RUSAGE_CHILDREN)
    print('child CPU seconds', usage.ru_utime + usage.ru_stime, 'peak KiB', usage.ru_maxrss)
    data = Path(home) / 'state.json'
    data.write_text(json.dumps(dict(result=root, ans=event['value'])))
    subprocess.run(['sh', 'tests/phase1/state.sh', 'large', str(data)], check=True)
