'use strict';

window.QalcEngineBridge = function createEngineBridge(tr) {
  let seq = 1;
  const pending = new Map();
  function post(id, msg) {
    if (window.QalcNative) window.QalcNative.send(msg);
    else if (window.QalcDev) window.QalcDev.send(msg);
    else setTimeout(() => receive({ id, ok: false, error: tr('Cannot connect to the calculation engine', '計算エンジンに接続できません') }), 0);
  }
  // Last resort if a reply never comes (the app itself gives up much earlier and restarts the engine).
  function backstop(id, ms) {
    setTimeout(() => receive({ id, ok: false, code: 'timeout', error: tr('No reply from the calculation engine', '計算エンジンから応答がありません') }), ms);
  }
  function send(cmd, params) {
    return new Promise((resolve) => {
      const id = seq++;
      pending.set(id, resolve);
      const t = Number((params && params.timeout) || 30000);
      const n = params && Array.isArray(params.exprs) ? Math.max(1, params.exprs.length) : 1;
      backstop(id, Math.max(120000, 2 * t * n + 60000));
      post(id, JSON.stringify(Object.assign({ id, cmd }, params || {})));
    });
  }
  function updateRates() {
    return new Promise((resolve) => {
      const id = seq++;
      pending.set(id, resolve);
      backstop(id, 300000);
      if (window.QalcNative) window.QalcNative.updateRates(id);
      else if (window.QalcDev) window.QalcDev.updateRates(id);
      else receive({ id, ok: false, error: tr('Cannot update the exchange rates', '為替レートを更新できません') });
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
    const f = pending.get(r.id);
    if (f) { pending.delete(r.id); f(r); }
  }
  function receiveText(t) {
    let r = null;
    try { r = JSON.parse(t); } catch (e) { r = null; }
    if (r && typeof r === 'object') { receive(r); return; }
    // unreadable response: fail the oldest waiting request so the screen does not hang
    const first = pending.keys().next();
    if (!first.done) receive({ id: first.value, ok: false, error: tr('Could not read the reply of the calculation engine', '計算エンジンの応答を読み取れませんでした') });
  }
  // event lines from the engine, for example the exact text of a new "ans"
  let onEvent = null;
  function receiveEvent(t) {
    let ev = null;
    try { ev = JSON.parse(t); } catch (e) { return; }
    if (ev && onEvent) onEvent(ev);
  }
  return { send, updateRates, autoRatesAllowed, receive, receiveText, receiveEvent, setEventHandler: (f) => { onEvent = f; } };
};
