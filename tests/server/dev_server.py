#!/usr/bin/env python3
"""The test server of tests/ui (2.0.1, written again on 12-12: the one used up to 2.0.0 was kept outside the repository and was lost
with its work area). It serves the app's page (app/assets) to Chromium and runs the app's own engine (the arm64 build in app/jniLibs,
under qemu-aarch64 on a computer that is not arm64): one engine for each tab, as the app has one for its page (it lasts while the page
is loaded again). The page talks to it through window.QalcDev (tests/server/dev.js), which stands in for the app's QalcNative:

  QalcDev.send(line)      -> POST __dev/send?sid=&seq=&pt=&page=   (the lines reach the engine in the order sent; the numbers
                             start again at each load of the page)
  engine's lines          -> GET  __dev/events?sid=      (Server-Sent Events; QalcBridge.receiveText or receiveEvent)
  QalcDev.proInfo()       -> ?pro=all: QCalc Pro bought; ?pro=play: Google Play, bought when localStorage qalc.dev.pro is
                             'true'; without: a build without billing (nothing locked)
  POST engine             -> one request line (JSON with an id) to an engine of its own, its reply line: for the tests that
                             check an answer with the engine themselves (tests/ui/test-itmath200.js, as the server up to 2.0.0)

Only the standard library. Usage, from the root of the repository:
  python3 tests/server/dev_server.py 8787
with DEV_ASSETS (the page, default app/assets), DEV_ENGINE (default app/jniLibs/arm64-v8a/libqalcengine.so), DEV_QEMU (default
qemu-aarch64-static or qemu-aarch64 when the computer is not arm64) and DEV_HOME (the engines' HOME folders, default a new folder).
"""
import collections
import http.server
import itertools
import json
import os
import platform
import select
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
ASSETS = os.path.abspath(os.environ.get('DEV_ASSETS') or os.path.join(ROOT, 'app', 'assets'))
ENGINE = os.path.abspath(os.environ.get('DEV_ENGINE') or os.path.join(ROOT, 'app', 'jniLibs', 'arm64-v8a', 'libqalcengine.so'))
HOMES = os.environ.get('DEV_HOME') or tempfile.mkdtemp(prefix='qcalc-dev-')
QEMU = os.environ.get('DEV_QEMU')
if QEMU is None and platform.machine() not in ('aarch64', 'arm64'):
    QEMU = shutil.which('qemu-aarch64-static') or shutil.which('qemu-aarch64') or ''
IDLE = 120  # seconds without a page listening before an engine is stopped
TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
         '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
         '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff',
         '.ttf': 'font/ttf', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8', '.dxf': 'text/plain',
         '.step': 'text/plain', '.stp': 'text/plain', '.stl': 'application/octet-stream', '.pdf': 'application/pdf'}

# the engine's binary copied once (it must be executable; the repository's file may not be)
_exe = os.path.join(HOMES, 'engine')
shutil.copyfile(ENGINE, _exe)
os.chmod(_exe, 0o700)


def engine_process(home):
    cmd = [QEMU, _exe] if QEMU else [_exe]
    # (as Engine.java: HOME, the user folder of libqalculate, the time zone, C.UTF-8 and the currency of the phone's region; the
    # tests were written on a phone in Japan: JPY and Japan's time, DEV_CURRENCY and DEV_TZ to change them)
    env = dict(os.environ, HOME=home, QALCULATE_USER_DIR=os.path.join(home, 'qalculate'), LANG='C.UTF-8',
               TZ=os.environ.get('DEV_TZ', 'JST-9'), QALC_CURRENCY=os.environ.get('DEV_CURRENCY', 'JPY'))
    return subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=open(os.path.join(home, 'stderr.txt'), 'ab'),
                            env=env, cwd=home, bufsize=0)


class Direct:
    """POST /engine: a request line to an engine of its own (not a page's), and the reply with the same id."""

    def __init__(self):
        self.lock = threading.Lock()
        self.proc = None
        self.buf = b''

    def reply(self, want, deadline):
        while time.time() < deadline:
            while b'\n' in self.buf:
                raw, self.buf = self.buf.split(b'\n', 1)
                try:
                    o = json.loads(raw.decode('utf-8', 'replace'))
                except ValueError:
                    continue
                if isinstance(o, dict) and 'event' not in o and o.get('id') == want:
                    return raw
            if select.select([self.proc.stdout], [], [], 1)[0]:
                chunk = os.read(self.proc.stdout.fileno(), 1 << 16)
                if not chunk:
                    return None
                self.buf += chunk
        return None

    def ask(self, line, timeout=60):
        try:
            want = json.loads(line).get('id')
        except (ValueError, AttributeError):
            return None
        with self.lock:
            if not self.proc or self.proc.poll() is not None:
                self.proc = engine_process(tempfile.mkdtemp(prefix='d-', dir=HOMES))
                self.buf = b''
                self.proc.stdin.write(b'{"id":"__init","cmd":"init"}\n')
                if self.reply('__init', time.time() + 120) is None:
                    return None
            try:
                self.proc.stdin.write(line.strip().encode('utf-8') + b'\n')
            except OSError:
                return None
            return self.reply(want, time.time() + timeout)


direct = Direct()


class Session:
    """One tab: its engine, the lines sent in order, the lines to the page."""

    def __init__(self, sid):
        self.sid = sid
        self.home = tempfile.mkdtemp(prefix='s-', dir=HOMES)
        self.proc = None
        self.lock = threading.Lock()
        self.next = 1
        self.waiting = {}
        self.page = ('', 0)
        # the engine's lines for the page: only the newest connection of the tab takes them (a page loaded again opens a new one
        # while the old one may still be open: the old one must not take the replies of the new page)
        self.out = collections.deque()
        self.cond = threading.Condition()
        self.conn = 0
        self.listeners = 0
        self.seen = time.time()

    def start(self):
        if self.proc and self.proc.poll() is None:
            return
        self.proc = engine_process(self.home)
        threading.Thread(target=self.read, args=(self.proc,), daemon=True).start()

    def read(self, proc):
        for raw in proc.stdout:
            line = raw.decode('utf-8', 'replace').rstrip('\n')
            if line:
                with self.cond:
                    self.out.append(line)
                    self.cond.notify_all()

    def send(self, seq, line, page=('', 0)):
        with self.lock:
            self.seen = time.time()
            # (the page loaded again numbers its lines from 1: a newer page starts the order again, and a line of an older page that
            # comes late is dropped)
            if page != self.page:
                if page[1] < self.page[1]:
                    return
                self.page = page
                self.next = 1
                self.waiting = {}
            self.waiting[seq] = line
            self.start()
            while self.next in self.waiting:
                msg = self.waiting.pop(self.next)
                self.next += 1
                try:
                    self.proc.stdin.write((msg + '\n').encode('utf-8'))
                except OSError:
                    pass

    def stop(self):
        if self.proc and self.proc.poll() is None:
            self.proc.kill()
            try:
                self.proc.wait(5)
            except subprocess.TimeoutExpired:
                pass


sessions = {}
sessions_lock = threading.Lock()
_conns = itertools.count(1)


def session(sid, make=True):
    with sessions_lock:
        s = sessions.get(sid)
        if s is None and make:
            s = sessions[sid] = Session(sid)
        return s


def reaper():
    while True:
        time.sleep(10)
        now = time.time()
        with sessions_lock:
            old = [k for k, s in sessions.items() if s.listeners == 0 and now - s.seen > IDLE]
            gone = [sessions.pop(k) for k in old]
        for s in gone:
            s.stop()


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        pass

    def send_body(self, code, body, ctype):
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        u = urllib.parse.urlsplit(self.path)
        q = urllib.parse.parse_qs(u.query)
        if u.path == '/__dev/events':
            return self.events(q.get('sid', [''])[0])
        if u.path == '/__dev/dev.js':
            with open(os.path.join(HERE, 'dev.js'), 'rb') as f:
                return self.send_body(200, f.read(), TYPES['.js'])
        path = u.path if u.path not in ('', '/') else '/index.html'
        file = os.path.abspath(os.path.join(ASSETS, urllib.parse.unquote(path).lstrip('/')))
        if not file.startswith(ASSETS + os.sep) or not os.path.isfile(file):
            return self.send_body(404, b'not found', 'text/plain')
        with open(file, 'rb') as f:
            body = f.read()
        if path == '/index.html':
            # the stand-in of the app first, before the page's scripts
            body = body.replace(b'<head>', b'<head><script src="__dev/dev.js"></script>', 1)
        self.send_body(200, body, TYPES.get(os.path.splitext(file)[1].lower(), 'application/octet-stream'))

    def do_POST(self):
        u = urllib.parse.urlsplit(self.path)
        q = urllib.parse.parse_qs(u.query)
        n = int(self.headers.get('Content-Length') or 0)
        body = self.rfile.read(n).decode('utf-8') if n else ''
        if u.path == '/__dev/send':
            s = session(q.get('sid', [''])[0])
            try:
                pt = int(q.get('pt', ['0'])[0])
            except ValueError:
                pt = 0
            s.send(int(q.get('seq', ['0'])[0]), body, (q.get('page', [''])[0], pt))
            return self.send_body(204, b'', 'text/plain')
        if u.path == '/engine':
            r = direct.ask(body)
            return self.send_body(200, r, 'application/json') if r else self.send_body(504, b'{"ok":false,"error":"no reply"}', 'application/json')
        return self.send_body(404, b'not found', 'text/plain')

    def events(self, sid):
        s = session(sid)
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Connection', 'close')
        self.end_headers()
        self.close_connection = True
        me = next(_conns)
        with s.cond:
            s.conn = me
            s.listeners += 1
            s.cond.notify_all()
        line = None
        try:
            self.wfile.write(b': open\n\n')
            self.wfile.flush()
            while True:
                with s.cond:
                    s.cond.wait_for(lambda: s.conn != me or s.out, timeout=15)
                    if s.conn != me:
                        break
                    line = s.out.popleft() if s.out else None
                self.wfile.write(b'data: ' + line.encode('utf-8') + b'\n\n' if line is not None else b': ping\n\n')
                self.wfile.flush()
                line = None
                s.seen = time.time()
        except (BrokenPipeError, ConnectionResetError, OSError):
            if line is not None:
                with s.cond:
                    s.out.appendleft(line)
        finally:
            with s.cond:
                s.listeners -= 1
            s.seen = time.time()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8787
    threading.Thread(target=reaper, daemon=True).start()
    print('QCalc test server: http://127.0.0.1:%d/ (page %s, engine %s%s)' % (port, ASSETS, ENGINE, ' under ' + QEMU if QEMU else ''), flush=True)
    try:
        Server(('127.0.0.1', port), Handler).serve_forever()
    finally:
        for s in list(sessions.values()):
            s.stop()
