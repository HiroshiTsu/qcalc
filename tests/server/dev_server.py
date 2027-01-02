#!/usr/bin/env python3
"""The test server of tests/ui (2.0.1, written again on 12-12: the one used up to 2.0.0 was kept outside the repository and was lost
with its work area). It serves the app's page (app/assets) to Chromium and runs the app's own engine (the arm64 build in app/jniLibs,
under qemu-aarch64 on a computer that is not arm64): one engine for each tab, as the app has one for its page (it lasts while the page
is loaded again). The page talks to it through window.QalcDev (tests/server/dev.js), which stands in for the app's QalcNative:

  QalcDev.send(line)      -> POST __dev/send?sid=&seq=&pt=&page=&app=   (the lines reach the engine in the order sent; the
                             numbers start again at each load of the page. As Engine.java (2.1.0): one request at a time, a new
                             engine after a reply with "restart":true, and a new engine given the newest ans; with app= (localStorage
                             qalc.dev.app) the ans is also kept for the next page with the same app id, as the app keeps it for its
                             next start)
  engine's lines          -> GET  __dev/events?sid=      (Server-Sent Events; QalcBridge.receiveText or receiveEvent)
  QalcDev.proInfo()       -> ?pro=all: QCalc Pro bought; ?pro=play: Google Play, bought when localStorage qalc.dev.pro is
                             'true' (?pro=play-noprice: before the price comes); without: a build without billing (nothing locked)
  POST engine             -> one request line (JSON with an id) to an engine of its own, its reply line: for the tests that
                             check an answer with the engine themselves (tests/ui/test-itmath200.js, as the server up to 2.0.0)
  QalcDev.giacSend(line)  -> POST __dev/giac?sid=   ((2.1.0, feature/cas-giac) a request to Giac, its reply line in the response,
                             which dev.js gives to QalcBridge.receiveGiac; one Giac for each tab, as GiacEngine.java: one request at a
                             time, a new one after "restart":true or when it ends. DEV_GIAC: the program (giac-engine made by
                             build-giac.sh, x86_64 for a PC); without it every request answers {"ok":false,"code":"absent"}, as a
                             build without Giac. GET __dev/giac: whether there is one; POST __dev/giac-cancel?sid=: stops it)

Only the standard library. Usage, from the root of the repository:
  python3 tests/server/dev_server.py 8787
with DEV_ASSETS (the page, default app/assets), DEV_ENGINE (default app/jniLibs/arm64-v8a/libqalcengine.so), DEV_QEMU (default
qemu-aarch64-static or qemu-aarch64 when the computer is not arm64), DEV_HOME (the engines' HOME folders, default a new folder) and
DEV_GIAC (Giac, run as it is: not under qemu; see above).
"""
import collections
import http.server
import itertools
import json
import os
import platform
import re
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
GIAC = os.environ.get('DEV_GIAC') or ''
_giac = ''
if GIAC:
    _giac = os.path.join(HOMES, 'giac')
    shutil.copyfile(GIAC, _giac)
    os.chmod(_giac, 0o700)


class Giac:
    """(2.1.0, feature/cas-giac) The Giac of one tab, as GiacEngine.java: one request at a time, its reply by id; a new program after
    a reply with "restart":true, when it ended, or when it did not answer in the request's time and 8 s more."""

    def __init__(self):
        self.lock = threading.Lock()
        self.proc = None
        self.buf = b''

    def stop(self):
        if self.proc and self.proc.poll() is None:
            self.proc.kill()
            try:
                self.proc.wait(5)
            except subprocess.TimeoutExpired:
                pass
        self.proc = None

    def reply(self, want, deadline):
        while time.time() < deadline:
            while b'\n' in self.buf:
                raw, self.buf = self.buf.split(b'\n', 1)
                try:
                    o = json.loads(raw.decode('utf-8', 'replace'))
                except ValueError:
                    continue
                if isinstance(o, dict) and o.get('id') == want:
                    return raw.decode('utf-8', 'replace')
            if not self.proc or self.proc.poll() is not None:
                return None
            if select.select([self.proc.stdout], [], [], 0.5)[0]:
                chunk = os.read(self.proc.stdout.fileno(), 1 << 16)
                if not chunk:
                    return None
                self.buf += chunk
        return None

    def ask(self, line):
        try:
            o = json.loads(line)
            want = o.get('id')
            limit = min(float(o.get('timeout') or 10000), 600000) / 1000 + 8
        except (ValueError, AttributeError, TypeError):
            return json.dumps({'id': None, 'ok': False, 'error': 'The request is not valid', 'code': 'bad_request'})
        if not _giac:
            return json.dumps({'id': want, 'ok': False, 'error': 'Giac is not in this version of the app', 'code': 'absent'})
        with self.lock:
            for attempt in range(2):
                if not self.proc or self.proc.poll() is not None:
                    home = tempfile.mkdtemp(prefix='g-', dir=HOMES)
                    self.proc = subprocess.Popen([_giac], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=open(os.path.join(home, 'stderr.txt'), 'ab'),
                                                 env=dict(os.environ, HOME=home, LANG='C.UTF-8'), cwd=home, bufsize=0)
                    self.buf = b''
                try:
                    self.proc.stdin.write(line.strip().encode('utf-8') + b'\n')
                except OSError:
                    self.stop()
                    continue
                r = self.reply(want, time.time() + limit)
                if r is None:
                    ended = self.proc is None or self.proc.poll() is not None
                    self.stop()
                    return json.dumps({'id': want, 'ok': False, 'error': 'Giac stopped unexpectedly' if ended else 'The calculation took too long and was stopped', 'code': 'crash' if ended else 'timeout'})
                if '"restart":true' in r:
                    self.stop()
                return r
            return json.dumps({'id': want, 'ok': False, 'error': 'Could not start Giac', 'code': 'engine'})


giacs = {}
giacs_lock = threading.Lock()


def giac_of(sid):
    with giacs_lock:
        g = giacs.get(sid)
        if not g:
            g = giacs[sid] = Giac()
        return g


def engine_process(home):
    cmd = [QEMU, _exe] if QEMU else [_exe]
    # (as Engine.java: HOME, the user folder of libqalculate, the time zone, C.UTF-8 and the currency of the phone's region; the
    # tests were written on a phone in Japan: JPY and Japan's time, DEV_CURRENCY and DEV_TZ to change them)
    env = dict(os.environ, HOME=home, QALCULATE_USER_DIR=os.path.join(home, 'qalculate'), LANG='C.UTF-8',
               TZ=os.environ.get('DEV_TZ', 'JST-9'), QALC_CURRENCY=os.environ.get('DEV_CURRENCY', 'JPY'))
    return subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=open(os.path.join(home, 'stderr.txt'), 'ab'),
                            env=env, cwd=home, bufsize=0)


# (DEV_WARM=1, to measure the start: an engine that is running already when the page asks, as in the app, whose Java starts it before the WebView (Engine.warmUp); else it is started at the
# first request, and the page waits for that)
spares = []


def spare():
    home = tempfile.mkdtemp(prefix='w-', dir=HOMES)
    spares.append((home, engine_process(home)))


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


# (2.1.0, fix/ans-restore) the "ans" the app keeps for its next start (Engine.java: SharedPreferences "ans"), by the page's app id
# (QalcDev, localStorage qalc.dev.app: the app's data, copied with localStorage to the page of a test that starts the app again); a
# page without one keeps none, as up to 2.0.1
saved_answers = {}


def constant_kept(value, given):
    """The text of ans with the constant of an integral as 'C' (Engine.java, constantKept): a bare C is a coulomb for a new engine."""
    n = given.count("'C'") if isinstance(given, str) and isinstance(value, str) else 0
    if not n:
        return value
    kept = re.sub(r"(?<![^\W_]|[_'])C(?![\w'])", "'C'", value)
    return kept if kept.count("'C'") == n else given
MAX_SAVED_ANSWER = 500000  # as Engine.java
ANS_EVENT = '{"event":"ans"'
EOF_LINE = object()


class Session:
    """One tab: its engine, the lines sent in order, the lines to the page.

    (2.1.0, fix/ans-restore) The engine is used as Engine.java uses it: one request at a time (the next line is written when the
    reply of the one before it has come), a reply with "restart":true ends the engine (it exits after it: a calculation stopped by
    force) and the next request starts a new one, and a new engine is first given the newest "ans" (set_ans, as ensureRunning).
    Until then the lines were written as they came: those written after a reply with "restart":true were lost with the engine (the
    page then said that the engine did not answer), and a new engine had no ans."""

    def __init__(self, sid):
        self.sid = sid
        self.home = tempfile.mkdtemp(prefix='s-', dir=HOMES)
        self.proc = None
        self.replies = None
        self.lock = threading.Lock()
        self.next = 1
        self.waiting = {}
        self.page = ('', 0)
        self.app = ''
        self.answer = None
        self.answer_read = False
        self.todo = collections.deque()
        self.todo_cond = threading.Condition()
        self.stopped = False
        self.busy = self.cancelled = self.started = False
        self.closed = None
        # the engine's lines for the page: only the newest connection of the tab takes them (a page loaded again opens a new one
        # while the old one may still be open: the old one must not take the replies of the new page)
        self.out = collections.deque()
        self.cond = threading.Condition()
        self.conn = 0
        self.listeners = 0
        self.seen = time.time()
        threading.Thread(target=self.work, daemon=True).start()

    def to_page(self, line):
        with self.cond:
            self.out.append(line)
            self.cond.notify_all()

    def saved_answer(self):
        if not self.answer_read:
            self.answer_read = True
            if self.answer is None and self.app:
                self.answer = saved_answers.get(self.app)
        return self.answer

    def on_answer(self, line):
        try:
            said = json.loads(line)
            value = constant_kept(said.get('value'), said.get('input')) or None
        except (ValueError, AttributeError):
            return
        if value is not None and (not isinstance(value, str) or len(value) > MAX_SAVED_ANSWER):
            value = None
        self.answer = value
        self.answer_read = True
        if self.app:
            saved_answers[self.app] = value

    def read(self, proc, replies):
        for raw in proc.stdout:
            line = raw.decode('utf-8', 'replace').rstrip('\n')
            if not line:
                continue
            if line.startswith(ANS_EVENT):
                self.on_answer(line)
                self.to_page(line)
            else:
                replies.append(line)
                with self.todo_cond:
                    self.todo_cond.notify_all()
        replies.append(EOF_LINE)
        with self.todo_cond:
            self.todo_cond.notify_all()

    def await_reply(self, want, timeout=None):
        """The reply line with this id (stray lines are skipped), EOF_LINE when the engine ended, None after the timeout."""
        prefix = '{"id":' + json.dumps(want, ensure_ascii=False) + ','
        deadline = time.time() + timeout if timeout else None
        with self.todo_cond:
            while True:
                while self.replies:
                    line = self.replies.popleft()
                    if line is EOF_LINE:
                        return line
                    if line.startswith(prefix) and line.endswith('}'):
                        return line
                if self.stopped:
                    return EOF_LINE
                left = deadline - time.time() if deadline else 15
                if left <= 0:
                    return None
                self.todo_cond.wait(min(left, 15))

    def write(self, line):
        self.proc.stdin.write((line + '\n').encode('utf-8'))

    def ensure_running(self):
        if self.proc and self.proc.poll() is None:
            return
        self.stop_engine()
        self.replies = collections.deque()
        ready = spares.pop() if spares else None
        if ready:
            self.home, self.proc = ready
            threading.Timer(0.5, spare).start()
        else:
            self.proc = engine_process(self.home)
        threading.Thread(target=self.read, args=(self.proc, self.replies), daemon=True).start()
        if self.started:  # (2.6.0, as Engine.java: a new engine has none of the names made with :=)
            self.to_page('{"event":"engine"}')
        self.started = True
        ans = self.saved_answer()
        if ans:
            reply = None
            try:
                self.write(json.dumps({'id': -1, 'cmd': 'set_ans', 'expr': ans, 'opts': {'whole_words': True}}, ensure_ascii=False))
                # (Engine.java waits 20 s; an engine under qemu is many times slower)
                reply = self.await_reply(-1, 20 if not QEMU else 300)
            except OSError:
                pass
            if reply is None or reply is EOF_LINE or '"set":true' not in reply:
                self.answer = None
                if self.app:
                    saved_answers[self.app] = None
                if reply is None or reply is EOF_LINE or '"restart":true' in reply:
                    self.stop_engine()
                    self.ensure_running()

    def stop_engine(self):
        if self.proc and self.proc.poll() is None:
            self.proc.kill()
            try:
                self.proc.wait(5)
            except subprocess.TimeoutExpired:
                pass
        self.proc = None

    def cancel(self):
        """(2.6.0) As Engine.java's cancel(): the engine at work is ended, its request is answered with "cancelled", and the next one starts a new engine."""
        if self.busy:
            self.cancelled = True
        p = self.proc
        if p and p.poll() is None:
            self.cancelled = True
            p.kill()

    def call(self, line):
        self.cancelled = False
        self.busy = True
        try:
            self.run(line)
        finally:
            self.busy = False

    def run(self, line):
        try:
            want = json.loads(line).get('id')
        except (ValueError, AttributeError):
            return
        said = json.dumps({'id': want, 'ok': False, 'error': 'The calculation was stopped', 'code': 'cancelled'})
        for attempt in range(2):
            sent = False
            try:
                self.ensure_running()
                if self.cancelled:
                    return self.to_page(said)
                self.write(line)
                sent = True
                reply = self.await_reply(want)
            except OSError:
                reply = EOF_LINE
            if reply is not None and reply is not EOF_LINE:
                if '"restart":true' in reply:
                    self.stop_engine()
                self.to_page(reply)
                return
            self.stop_engine()
            if self.stopped:
                return
            if self.cancelled:
                return self.to_page(said)
            if sent:
                self.to_page(json.dumps({'id': want, 'ok': False, 'error': 'The calculation engine stopped unexpectedly. Try a simpler expression.', 'code': 'crash'}))
                return
        self.to_page(json.dumps({'id': want, 'ok': False, 'error': 'Could not start the calculation engine', 'code': 'engine'}))

    def work(self):
        while not self.stopped:
            with self.todo_cond:
                while not self.todo and not self.stopped:
                    self.todo_cond.wait(15)
                if self.stopped:
                    return
                line = self.todo.popleft()
            self.call(line)

    def send(self, seq, line, page=('', 0), app=''):
        with self.lock:
            self.seen = time.time()
            if app and not self.app:
                self.app = app
            if page == self.closed:
                return
            # (the page loaded again numbers its lines from 1: a newer page starts the order again, and a line of an older page that
            # comes late is dropped)
            if page != self.page:
                if page[1] < self.page[1]:
                    return
                self.page = page
                self.next = 1
                self.waiting = {}
                with self.todo_cond:
                    self.todo.clear()
            self.waiting[seq] = line
            while self.next in self.waiting:
                msg = self.waiting.pop(self.next)
                self.next += 1
                with self.todo_cond:
                    self.todo.append(msg)
                    self.todo_cond.notify_all()

    def stop(self):
        self.stopped = True
        with self.todo_cond:
            self.todo_cond.notify_all()
        self.stop_engine()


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
        if u.path == '/__dev/giac':
            return self.send_body(200, b'true' if _giac else b'false', 'application/json')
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
            s.send(int(q.get('seq', ['0'])[0]), body, (q.get('page', [''])[0], pt), q.get('app', [''])[0])
            return self.send_body(204, b'', 'text/plain')
        if u.path == '/__dev/giac':
            r = giac_of(q.get('sid', [''])[0]).ask(body)
            return self.send_body(200, r.encode('utf-8'), 'application/json')
        if u.path == '/__dev/giac-cancel':
            g = giac_of(q.get('sid', [''])[0])
            if g.proc and g.proc.poll() is None:
                g.proc.kill()
            return self.send_body(204, b'', 'text/plain')
        if u.path == '/__dev/cancel':  # (2.6.0) QalcNative.cancel: the calculation in progress is stopped
            s = session(q.get('sid', [''])[0], False)
            if s:
                s.cancel()
            return self.send_body(204, b'', 'text/plain')
        if u.path == '/__dev/engine-end':  # (2.2.1, tests/ui/test-namewalk221.js) the app closed: the engine of the tab ends, its folder (what was saved) stays
            # (2.6.0) kept=1: the app goes on, and only its engine was ended by the phone; else its page is gone with it (what it still sends until the test loads the next one is not
            # taken: it gave the names made with := to the new engine), and the next engine is the first one of the app
            s = session(q.get('sid', [''])[0])
            e = s.proc
            if not q.get('kept'):
                s.started, s.closed = False, s.page
            if e and e.poll() is None:
                e.kill()
                e.wait()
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
    print('QCalc test server: http://127.0.0.1:%d/ (page %s, engine %s%s%s)' % (port, ASSETS, ENGINE, ' under ' + QEMU if QEMU else '', ', Giac ' + GIAC if GIAC else ''), flush=True)
    try:
        if os.environ.get('DEV_WARM') == '1':
            spare()
        Server(('127.0.0.1', port), Handler).serve_forever()
    finally:
        for s in list(sessions.values()):
            s.stop()
