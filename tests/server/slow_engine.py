#!/usr/bin/env python3
"""(2.2.1, stage 0 of handoff/plan/refactor-prevention-221.md, the test I3 "the last operation wins") A stand-in for qemu for the test
server (DEV_QEMU), as tests/server/lossy_engine.py: it runs the app's engine under qemu as the server does, and holds back the reply of
every request whose line has the word "i3slow" in it (a name the test defines as 0, so that the answers are the same) for SLOW_MS
milliseconds (default 4000), as a phone does with a heavy calculation or a busy engine. The engine takes one request at a time (as
Engine.java), so what is asked after it waits too: the operations the test makes in the meantime are answered late, in their order.

Every other request and reply passes as it is. Usage:
  DEV_QEMU=$PWD/tests/server/slow_engine.py python3 tests/server/dev_server.py 8816
(its full path: the server starts the engine in the session's own folder)
"""
import json, os, platform, shutil, subprocess, sys, threading, time

NATIVE = platform.machine() in ('aarch64', 'arm64') and not os.environ.get('SLOW_QEMU')
QEMU = None if NATIVE else (os.environ.get('SLOW_QEMU') or shutil.which('qemu-aarch64-static') or shutil.which('qemu-aarch64'))
ALL = float(os.environ.get('SLOW_ALL', '0')) / 1000.0  # (2.6.0, L62: every reply later by so many ms, as on a busy computer: to find, by hand, the tests that wait a fixed time)
SLOW = float(os.environ.get('SLOW_MS', '4000')) / 1000.0
proc = subprocess.Popen(([QEMU] if QEMU else []) + sys.argv[1:], stdin=subprocess.PIPE, stdout=subprocess.PIPE, bufsize=0)
slow = set()  # the ids of the requests whose replies are held back


def requests():
    while True:
        line = sys.stdin.buffer.readline()  # (one line at a time: iterating the buffer would wait for more)
        if not line:
            break
        try:
            if b'i3slow' in line:
                slow.add(json.loads(line).get('id'))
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
        if 'event' not in r and r.get('id') in slow:
            slow.discard(r.get('id'))
            time.sleep(SLOW)
    except Exception:
        pass
    if ALL:
        time.sleep(ALL)
    sys.stdout.buffer.write(line)
    sys.stdout.buffer.flush()
sys.exit(proc.wait())
