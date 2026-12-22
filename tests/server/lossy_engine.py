#!/usr/bin/env python3
"""(2.1.0, fix/interval-answer) A stand-in for qemu for the test server (DEV_QEMU): it runs the app's engine under qemu as the server
does, and changes the replies of a few calculations as an engine that loses every digit would give them, at every precision above 15
(the simulation of tests/ui/test-intervalanswer210.js IA07, IA08; the real engine finds those answers with 80 or 340 digits):

  integrate(x^60*e^x, 0, 1)        with more than 15 digits: −1.1E37±2.2E37 (an interval with no digit right)
  integrate(x^90*ln(1+x), 0, 1)    with more than 15 digits: 0 (≈)
  integrate(x^80*cos(x), 0, 1)     with more than 15 digits: the time limit (timeout)

Every other request and reply passes as it is. Usage: DEV_QEMU=$PWD/tests/server/lossy_engine.py python3 tests/server/dev_server.py 8815
(its full path: the server starts the engine in the session's own folder, where a relative path is not found and the page never gets
its engine; release/2.1.0)
"""
import json, os, platform, re, shutil, subprocess, sys, threading

# ((ci/full-test) on an arm64 computer (the arm64 runner of GitHub Actions) the engine runs as it is, as in dev_server.py)
NATIVE = platform.machine() in ('aarch64', 'arm64') and not os.environ.get('LOSSY_QEMU')
QEMU = None if NATIVE else (os.environ.get('LOSSY_QEMU') or shutil.which('qemu-aarch64-static') or shutil.which('qemu-aarch64'))
RULES = {'integrate(x^60*e^x, 0, 1)': {'result': '−1.1E37±2.2E37', 'approx': True},
         'integrate(x^90*ln(1+x), 0, 1)': {'result': '0', 'approx': True},
         'integrate(x^80*cos(x), 0, 1)': {'result': '', 'timeout': True}}
proc = subprocess.Popen(([QEMU] if QEMU else []) + sys.argv[1:], stdin=subprocess.PIPE, stdout=subprocess.PIPE, bufsize=0)
# ((2.2.1, the one parser) the text is looked up without its brackets and spaces, as tests/lib/sent.cjs compares: integrate((x^60)*(e^x), 0, 1) is sent since)
bare = lambda t: re.sub(r'[()\s]', '', str(t).replace('−', '-'))
RULES = {bare(k): v for k, v in RULES.items()}
changed = {}  # the id of a request whose reply is changed: the change


def requests():
    while True:
        line = sys.stdin.buffer.readline()  # (one line at a time: iterating the buffer would wait for more)
        if not line:
            break
        try:
            q = json.loads(line)
            rule = RULES.get(bare(q.get('expr', '')))
            if q.get('cmd') == 'calc' and rule and int((q.get('opts') or {}).get('precision') or 0) > 15:
                changed[q.get('id')] = rule
        except Exception:
            pass
        proc.stdin.write(line)
        proc.stdin.flush()
    proc.stdin.close()


threading.Thread(target=requests, daemon=True).start()
while True:
    line = proc.stdout.readline()
    if not line:
        break
    try:
        r = json.loads(line)
        if 'event' not in r and r.get('id') in changed:
            r.update(changed.pop(r['id']))
            line = (json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n').encode('utf-8')  # (as the engine writes it: the server reads the id from the start of the line)
    except Exception:
        pass
    sys.stdout.buffer.write(line)
    sys.stdout.buffer.flush()
sys.exit(proc.wait())
