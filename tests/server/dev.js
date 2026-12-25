// The stand-in of the app (QalcNative) in the page served by tests/server/dev_server.py (2.0.1, written again on 12-12). Read before the
// page's own scripts. The engine is the app's own, on the server; what the phone would do (Google Play, sharing, the review sheet) is
// only noted, and tests replace these functions when they look at them.
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const mode = q.get('pro') || '';
  let sid = '';
  try { sid = sessionStorage.getItem('__devsid') || ''; } catch (e) { }
  if (!sid) {
    // random-ok: the name of this tab on the server, another one each time; no test reads it
    sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { sessionStorage.setItem('__devsid', sid); } catch (e) { }
  }
  // (the numbers of the lines start again at each load of the page: the page's time "pt" and its id tell the server that a new page
  // began, and a line of an older page that comes late is dropped. keepalive (the line still goes while the page unloads) only for a
  // short line: the browser refuses a keepalive body over 64 KB, as a line with 200,000 digits, and the lines after it then waited)
  let seq = 0, open = false;
  const held = [];
  const pt = Date.now(), pid = Math.random().toString(36).slice(2); // random-ok: the name of this page, as sid
  // ((2.1.0, fix/ans-restore) the app's id, for the "ans" the app keeps for its next start (Engine.java's SharedPreferences): only a
  // test that starts the app again with its data sets it (localStorage qalc.dev.app, copied with the rest); without it nothing is kept)
  let app = '';
  try { app = localStorage.getItem('qalc.dev.app') || ''; } catch (e) { }
  const post = (line) => {
    const n = ++seq;
    fetch('__dev/send?sid=' + sid + '&seq=' + n + '&pt=' + pt + '&page=' + pid + (app ? '&app=' + encodeURIComponent(app) : ''), { method: 'POST', body: line, keepalive: line.length <= 16000 }).catch((e) => { try { console.error('test server: line ' + n + ' not sent', e); } catch (x) { } });
  };
  const es = new EventSource('__dev/events?sid=' + sid);
  es.onopen = () => { open = true; while (held.length) post(held.shift()); };
  es.onmessage = (e) => {
    const line = e.data, B = window.QalcBridge;
    if (!B) return;
    let ev = false;
    try { const o = JSON.parse(line); ev = !!o && typeof o === 'object' && 'event' in o; } catch (x) { }
    if (ev) { if (B.receiveEvent) B.receiveEvent(line); } else if (B.receiveText) B.receiveText(line);
  };
  const event = (o) => setTimeout(() => { const B = window.QalcBridge; if (B && B.receiveEvent) B.receiveEvent(JSON.stringify(o)); }, 0);
  const devPro = () => { try { return localStorage.getItem('qalc.dev.pro') === 'true'; } catch (e) { return false; } };
  const setDevPro = (on) => { try { localStorage.setItem('qalc.dev.pro', on ? 'true' : 'false'); } catch (e) { } };
  const info = () => (mode === 'all' ? { billing: 'debug', pro: true } : mode === 'play' ? { billing: 'play', pro: devPro(), price: '¥600' } : mode === 'play-noprice' ? { billing: 'play', pro: devPro(), price: '' } : { billing: 'none' }); // (play-noprice: before Google Play sends the price; the photos of the manual)
  window.__shared = window.__shared || [];
  let giacThere = null;
  window.QalcDev = {
    send(line) { if (open) post(line); else held.push(line); },
    // (no exchange rates are fetched in the tests)
    updateRates(id) { setTimeout(() => { const B = window.QalcBridge; if (B) B.receive({ id, ok: false, error: 'offline (test server)' }); }, 0); },
    autoRatesAllowed: () => false,
    proInfo: info,
    setTestPro(on) { setDevPro(!!on); event(Object.assign({ event: 'pro' }, info(), { pro: !!on })); },
    buyPro() { setDevPro(true); event(Object.assign({ event: 'pro' }, info(), { pro: true })); },
    restorePro() { event(Object.assign({ event: 'pro' }, info())); },
    installTime: () => Date.now() - 30 * 86400000,
    requestReview() { event({ event: 'review', state: 'unavailable' }); },
    shareText(text) { window.__shared.push({ text }); event({ event: 'shared', ok: true }); },
    shareImage(b64, mime, text) { window.__shared.push({ b64, mime, text }); event({ event: 'shared', ok: true }); },
    pinWidget() { return false; },
    // ((2.3.0) what another app copied: window.__clip = { stamp, text }, set by a test; reads: how often the text itself was read)
    clipState() { const c = window.__clip; return c && c.text ? String(c.stamp) : ''; },
    clipText() { const c = window.__clip; if (!c) return ''; c.reads = (c.reads || 0) + 1; return c.text; },
    // ((2.1.0, feature/cas-giac) Giac, as the app's giacSend: its reply to QalcBridge.receiveGiac; tests/server/dev_server.py, DEV_GIAC)
    giacSend(line) {
      fetch('__dev/giac?sid=' + sid, { method: 'POST', body: line }).then((r) => r.text()).then((t) => { const B = window.QalcBridge; if (B && B.receiveGiac) B.receiveGiac(t); })
        .catch(() => { let id = null; try { id = JSON.parse(line).id; } catch (e) { } const B = window.QalcBridge; if (B && B.receiveGiac) B.receiveGiac(JSON.stringify({ id, ok: false, code: 'engine', error: 'test server' })); });
    },
    giacCancel() { fetch('__dev/giac-cancel?sid=' + sid, { method: 'POST', body: '' }).catch(() => { }); },
    // ((2.1.0, fix/giac-stop, B-10 M02) "tap here to stop" on the test server: the app's QalcNative.cancel kills the engine's process (it
    // is started again); the engine of the test server is not stopped here, Giac is (giacCancel). The page's stop works as on a phone)
    cancel() { },
    giacPresent() {
      if (giacThere === null) { try { const x = new XMLHttpRequest(); x.open('GET', '__dev/giac', false); x.send(); giacThere = x.responseText === 'true'; } catch (e) { giacThere = false; } }
      return giacThere;
    }
  };
})();
