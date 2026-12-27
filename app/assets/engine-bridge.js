'use strict';

window.QalcEngineBridge = function createEngineBridge(tr) {
  // ((2.2.1, NG-226) the numbers of a page begin at a place of its own. They began at 1 in every page: the page loaded again while the engine was at work (another
  // language) had requests with the numbers of the page before it, and took the answers of those, which came later, for its own
  const FIRST = 1 + 1000 * Math.floor(Math.random() * 2000000); // num-ok: a number of a request
  let seq = FIRST;
  const pending = new Map();
  // ((2.3.1, WA-8) a request as the engines get it: one line of JSON, with the half of a character that stands alone (a surrogate without its
  // other half, from a text cut in the middle of 😀) written as U+FFFD, the sign for "not a character". JSON.stringify gives such a half as
  // \ud800, and the two engines read that differently: libqalculate's as U+FFFD, Giac's as three bytes that are no text. Each escape is
  // taken whole, so that a typed \ud800 (six characters, "\\ud800" in JSON) stays what was typed)
  function line(o) {
    const t = JSON.stringify(o);
    return t.includes('\\ud') ? t.replace(/\\(?:ud[89a-f][0-9a-f]{2}|[^])/g, (m) => (m.length > 2 ? '\\ufffd' : m)) : t;
  }
  function post(id, msg) {
    if (window.QalcNative) window.QalcNative.send(msg);
    else if (window.QalcDev) window.QalcDev.send(msg);
    else setTimeout(() => receive({ id, ok: false, error: tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません') }), 0);
  }
  function release(id) {
    const request = pending.get(id);
    if (!request) return;
    pending.delete(id);
    clearTimeout(request.timer);
    return request.resolve;
  }
  function request(ms, dispatch) {
    return new Promise((resolve) => {
      const id = seq++;
      // Last resort if neither the app nor the engine responds.
      const timer = setTimeout(() => receive({ id, ok: false, code: 'timeout', error: tr('t.no-reply-from-the.26a3f5', 'No reply from the calculation engine', '計算エンジンから応答がありません') }), ms);
      pending.set(id, {resolve, timer});
      try {
        dispatch(id);
      } catch (error) {
        // ((2.2.1, EB-1) the app's side threw: a failed answer, as giac() gives one. Until then the promise was rejected, and only a
        // caller with a catch of its own said something
        receive({ id, ok: false, code: 'engine', error: tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません') });
      }
    });
  }
  // the longest answer asked for, in bytes: where a request says none, too (feature/next-8). The engine's own limit is 200,000: the 200,000 digits of √2 with their
  // point are 200,001, so a form of an answer asked without a limit lost its last digits to "…" (View whole)
  const MAX_RESULT = 450000;
  function send(cmd, params) {
    if (cmd === 'calc' && params && params.max_chars === undefined) params = Object.assign({}, params, { max_chars: MAX_RESULT });
    const t = Number((params && params.timeout) || 30000);
    const n = params && Array.isArray(params.exprs) ? Math.max(1, params.exprs.length) : 1;
    return request(Math.max(120000, 2 * t * n + 60000), id => {
      post(id, line(Object.assign({ id, cmd }, params || {})));
    });
  }
  function updateRates() {
    return request(300000, id => {
      if (window.QalcNative) window.QalcNative.updateRates(id);
      else if (window.QalcDev) window.QalcDev.updateRates(id);
      else receive({ id, ok: false, error: tr('t.cannot-update-the-exchange.c28a6b', 'Cannot update the exchange rates', '為替レートを更新できません') });
    });
  }
  // whether the app may update the exchange rates by itself now (1.12.1): the app's Java says no while
  // roaming abroad or in Data Saver (AutoRates.java); yes when it does not say (QalcDev, an app without
  // the method) or the call fails, as until 1.12.0
  function autoRatesAllowed() {
    const n = window.QalcNative || window.QalcDev;
    try { return !n || typeof n.autoRatesAllowed !== 'function' || n.autoRatesAllowed() !== false; } catch (e) { return true; }
  }
  function receive(r) {
    if (!r) return;
    const resolve = release(r.id);
    if (resolve) resolve(r);
  }
  function receiveText(t) {
    let r = null;
    try { r = JSON.parse(t); } catch (e) { r = null; }
    // ((2.2.1, NC-4) an answer that says of no request (the app's side failed before it read one): as one that cannot be read. Until then the
    // request waited for its last resort, 2 minutes or more
    if (r && typeof r === 'object' && r.id !== null && r.id !== undefined) {
      // ((2.2.1, NG-6) refused by the app's side, which has no words for it)
      if (r.ok === false && r.code === 'engine' && !r.error) r.error = tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません');
      receive(r); return;
    }
    // unreadable response: fail the oldest waiting request so the screen does not hang
    const first = pending.keys().next();
    if (!first.done) receive({ id: first.value, ok: false, error: tr('t.could-not-read-the-reply-of.7db00b', 'Could not read the reply of the calculation engine', '計算エンジンの応答を読み取れませんでした') });
  }
  // event lines from the engine, for example the exact text of a new "ans"
  let onEvent = null;
  function receiveEvent(t) {
    let ev = null;
    try { ev = JSON.parse(t); } catch (e) { return; }
    if (ev && onEvent) onEvent(ev);
  }
  // ((2.1.0, feature/cas-giac) Giac, the symbolic calculations: a program of its own (GiacEngine.java; giac-engine on the test server),
  // with requests of its own ids ("g1", "g2" …). Without it (a browser, a build without it): { ok: false, code: "absent" } at once)
  let gseq = FIRST;
  const gpending = new Map();
  const giacNative = () => (window.QalcNative && window.QalcNative.giacSend ? window.QalcNative : window.QalcDev && window.QalcDev.giacSend ? window.QalcDev : null);
  function giac(cmd, params) {
    return new Promise((resolve) => {
      const id = 'g' + gseq++, n = giacNative();
      if (!n) { resolve({ id, ok: false, code: 'absent', error: 'giac' }); return; }
      const t = Number((params && params.timeout) || 10000);
      const timer = setTimeout(() => receiveGiac(JSON.stringify({ id, ok: false, code: 'timeout', error: 'giac' })), t + 20000);
      gpending.set(id, { resolve, timer });
      try { n.giacSend(line(Object.assign({ id, cmd }, params || {}))); } catch (e) { clearTimeout(timer); gpending.delete(id); resolve({ id, ok: false, code: 'absent', error: 'giac' }); }
    });
  }
  function receiveGiac(t) {
    let r = null;
    try { r = JSON.parse(t); } catch (e) { r = null; }
    if (!r || typeof r !== 'object' || r.id === null || r.id === undefined) { // (NC-4)
      const first = gpending.keys().next();
      if (first.done) return;
      r = Object.assign({ code: 'engine', error: 'giac' }, r && typeof r === 'object' ? r : {}, { id: first.value, ok: false });
    }
    const p = gpending.get(r.id);
    if (!p) return;
    gpending.delete(r.id);
    clearTimeout(p.timer);
    p.resolve(r);
  }
  const giacPresent = () => { const n = giacNative(); try { return !!n && (typeof n.giacPresent !== 'function' || n.giacPresent() !== false); } catch (e) { return false; } };
  function giacCancel() { const n = giacNative(); try { if (n && n.giacCancel) n.giacCancel(); } catch (e) { /* gone */ } }
  // ((2.1.0, B-10 M02) whether a request to Giac waits for its answer: the stop of = stops Giac only then (giacCancel ends its process,
  // which is started again at the next request)
  const giacBusy = () => gpending.size > 0;
  return { MAX_RESULT, send, updateRates, autoRatesAllowed, receive, receiveText, receiveEvent, setEventHandler: (f) => { onEvent = f; }, giac, receiveGiac, giacPresent, giacCancel, giacBusy };
};
