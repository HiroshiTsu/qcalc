#!/usr/bin/env python3
"""The reports of the sanitizer run (tests/sanitize/run.sh) summarised: each kind of error once, with the first frame of QCalc's engine
(bridge/qalc-engine.cc) or of the library it is in, and how many times. Writes <out>/summary.json and prints it. Exit 1 when there is a
memory error (AddressSanitizer) or undefined behaviour (UndefinedBehaviorSanitizer); the leaks (LeakSanitizer, at the end of a process)
are listed apart and do not fail it (libqalculate keeps its calculator until the process ends).
Usage: summary.py <out dir>
"""
import collections
import glob
import json
import os
import re
import sys

O = sys.argv[1]
errors, leaks, ub = collections.Counter(), collections.Counter(), collections.Counter()
first = {}


def frame(lines):
    for l in lines:
        m = re.search(r'#\d+ 0x[0-9a-f]+ in (\S+) (\S+)', l)
        if m and ('qalc-engine.cc' in m.group(2) or 'libqalculate' in m.group(2)):
            return m.group(1) + ' ' + os.path.basename(m.group(2))
    for l in lines:
        m = re.search(r'#\d+ 0x[0-9a-f]+ in (\S+) (\S+)', l)
        if m and 'sanitizer' not in m.group(2) and 'asan' not in m.group(1):
            return m.group(1) + ' ' + os.path.basename(m.group(2))
    return '?'


for f in sorted(glob.glob(os.path.join(O, 'san.*'))):
    text = open(f, encoding='utf-8', errors='replace').read()
    for block in re.split(r'\n(?==+\n==\d+==ERROR)', text):
        lines = block.splitlines()
        m = re.search(r'ERROR: (AddressSanitizer|LeakSanitizer): ([\w-]+)', block)
        if not m:
            continue
        key = m.group(2) + ' at ' + frame(lines)
        (leaks if m.group(1) == 'LeakSanitizer' else errors)[key] += 1
        first.setdefault(key, os.path.basename(f))
for f in sorted(glob.glob(os.path.join(O, 'san.*'))):
    for l in open(f, encoding='utf-8', errors='replace'):
        m = re.search(r'(\S+:\d+:\d+): runtime error: (.*)', l)
        if m:
            key = m.group(2)[:120] + ' at ' + m.group(1).split('/')[-1]
            ub[key] += 1
            first.setdefault(key, os.path.basename(f))
req = [json.loads(l) for l in open(os.path.join(O, 'requests.jsonl'))] if os.path.exists(os.path.join(O, 'requests.jsonl')) else []
rc = {}
for f in glob.glob(os.path.join(O, 'refcheck', '*.json')):
    try:
        d = json.load(open(f))
        if isinstance(d, dict) and 'summary' in d:
            rc = d['summary']
    except (ValueError, OSError):
        pass
out = {'memory': dict(errors), 'undefined': dict(ub), 'leaks': dict(leaks), 'first': first,
       'requests': len(req), 'requestsStopped': [r['what'] for r in req if r.get('stopped')], 'refcheck': rc,
       # (2.3.0, NG-435: a request that ended the engine without a reply is a fault too: abort() of MPFR gives no report of a sanitizer)
       'ok': not errors and not ub and not any(r.get('stopped') for r in req)}
json.dump(out, open(os.path.join(O, 'summary.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(out, ensure_ascii=False, indent=1)[:4000])
sys.exit(0 if out['ok'] else 1)
