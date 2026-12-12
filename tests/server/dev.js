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
    sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { sessionStorage.setItem('__devsid', sid); } catch (e) { }
  }
  let seq = 0, open = false;
  const held = [];
  const post = (line) => { const n = ++seq; fetch('__dev/send?sid=' + sid + '&seq=' + n, { method: 'POST', body: line, keepalive: true }).catch(() => { }); };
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
  const info = () => (mode === 'all' ? { billing: 'debug', pro: true } : mode === 'play' ? { billing: 'play', pro: devPro(), price: '¥600' } : { billing: 'none' });
  window.__shared = window.__shared || [];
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
    pinWidget() { return false; }
  };
})();
