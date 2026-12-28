#!/usr/bin/env python3
"""The exchange rates of app/assets/rates as the real engine reads them (D-203, item 17): placed as RatesFiles.java places them (the time of a file is the day of its rates), every
currency of the converter's list is worked out, both ways, and compared with the files; the day told is theirs. And what libqalculate does with the time of a file that did not change.
Run: python3 tests/rates/engine-rates.py [libqalcengine.so]      (needs qemu-aarch64-static, or a computer with ARM64)"""
import importlib.util
import json
import os
import platform
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SO = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'app/jniLibs/arm64-v8a/libqalcengine.so')
spec = importlib.util.spec_from_file_location('rates', os.path.join(ROOT, 'make-rates.py')); M = importlib.util.module_from_spec(spec); spec.loader.exec_module(M)
day, RATES = M.kept()
DAY = int(time.mktime(time.strptime(day + ' UTC', '%Y-%m-%d %Z')) - time.timezone)
bad = []


def check(name, ok, more=''):
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' | ' + str(more)[:600]))
    if not ok:
        bad.append(name)


def ask(home, requests):
    run = [SO] if platform.machine() == 'aarch64' else [shutil.which('qemu-aarch64-static') or shutil.which('qemu-aarch64'), SO]
    p = subprocess.Popen(run, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, env={'HOME': home, 'QALCULATE_USER_DIR': home, 'TZ': 'UTC', 'LANG': 'C.UTF-8'})
    out = []
    for i, r in enumerate(requests):
        if callable(r):
            r(); continue
        p.stdin.write(json.dumps(dict(r, id=i)) + '\n'); p.stdin.flush()
        for line in p.stdout:
            if line.startswith('{') and json.loads(line).get('id') == i:
                out.append(json.loads(line)); break
        else:
            sys.exit('the engine ended')
    p.stdin.close(); p.wait()
    return out


def place(home, at):
    for n in ('eurofxref-daily.xml', 'btc.json', 'rates.json'):
        shutil.copyfile(os.path.join(M.OUT, n), os.path.join(home, n)); os.utime(os.path.join(home, n), (at, at))


calc = lambda e: {'cmd': 'calc', 'expr': e, 'opts': {'approx': 'approximate', 'precision': 12, 'fraction': 'off', 'grouping': False, 'max_decimals': 12, 'notation': 'auto'}}
num = lambda r: float(''.join(c for c in str(r.get('result', '')).replace('×10^', 'e').replace('−', '-') if c in '0123456789.e-') or 'nan')
with tempfile.TemporaryDirectory() as home:
    place(home, DAY); codes = sorted(M.shown())
    r = ask(home, [{'cmd': 'init'}, {'cmd': 'rates_info'}] + [calc('(100000 %s to EUR)/EUR' % c) for c in codes])
    off = [(c, a.get('result'), 100000 / float(RATES[c])) for c, a in zip(codes, r[2:]) if not abs(num(a) * float(RATES[c]) / 100000 - 1) < 2e-4]
    check('RE01 %d currencies by the rates of the files' % len(codes), not off, off)
    check('RE02 the day told is that of the rates', r[1]['time'] == DAY and [s['time'] for s in r[1]['sources']] == [DAY] * 3, r[1])
with tempfile.TemporaryDirectory() as home:
    old = DAY - 30 * 86400; place(home, old)
    r = ask(home, [{'cmd': 'init'}, lambda: os.utime(os.path.join(home, 'rates.json'), (DAY, DAY)), {'cmd': 'rates_reload'}])
    t = os.stat(os.path.join(home, 'eurofxref-daily.xml')).st_mtime
    # (when this fails libqalculate has been mended, and RatesFiles.afterReload has nothing to do any more)
    # ((2.3.2, fix/manual-232) it gives the start of today, UTC, seen at 03:37 UTC: with "less than an hour ago" this passed in the first hour of the day alone)
    check('RE03 libqalculate gives a file that did not change the time of now (what RatesFiles.afterReload puts right)', old < DAY < time.time() and -60 < time.time() - t < 86460 and t != old, [t, old])
print(len(bad), 'failed'); sys.exit(1 if bad else 0)
