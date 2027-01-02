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
  // ((2.6.0, feature/ac-stop-260) the one place that stops what the engines are working out, for AC, a tap on "Calculating…" and the Stop of the lines worked out again. The
  // engine has no way to leave a calculation: the app ends its process (QalcNative.cancel), and a new one starts at the next request. So three things are kept here:
  // 1. which request the engine is at: it takes them one after the other, so the oldest one that it was given (at). since: from when on, over all
  //    that follow one another (a table of values sends one for each row)
  // 2. what a stop ends: the calculations and the graphs (SLOW) that it was given or that wait here. One that only asks (a tool, the preview) is answered at once as stopped,
  //    and the engine's own reply, if it comes, goes to nobody; one of = (preview false) that the engine is at gets the engine's reply: when it had just finished, the line is recorded as worked out.
  //    Anything else that the end of the process hits by chance (the definitions asked for, a calculation begun after the stop) is sent again
  // 3. what an engine that started again does not have: the names made with := (they are in no file). names, given by the page, gives them back first: until that is done nothing
  //    else goes out, and what the new engine was given before them is asked again. Until 2.6.0 they were gone after a stop (or a calculation past its time), and f(3) was an error
  const SLOW = /^(?:calc|plot|plot3d)$/, native = () => window.QalcNative || window.QalcDev, STOPPED = { ok: false, code: 'cancelled', error: 'The calculation was stopped' };
  const now = () => (window.performance && window.performance.now ? window.performance.now() : 0);
  let since = 0, begun = 0, free = 0, ran = false, struck = -Infinity, strikes = null, names = null, giving = null, calm = false, hushed = 0, met = false;
  const waiting = [];
  // ((2.6.0, L78) whose a request is: of the panel on top when it was asked (places, given by the page), or, where it goes on after an answer, of the panel of that answer (heir). When the
  // panel was closed, what it asked goes on, and it has it when it is opened again; it is not shown as being worked out, and it ends, with what would come after it (left), when something else
  // is asked. Until then the area of a graph that was left held up the next = for 10 s, with "Calculating…" and Stop over the next screen)
  let places = null, heir = null; const left = new WeakSet(); // cache-ok: state (the panels whose calculations were ended)
  const away = (p) => !!p && !!places && !places.open(p), place = () => (heir ? heir.of : places ? places.top() : null);
  const later = typeof MessageChannel === 'function' ? (() => { const c = new MessageChannel(); c.port1.onmessage = () => { heir = null; }; return () => c.port2.postMessage(0); })() : () => { setTimeout(() => { heir = null; }, 0); };
  const heirs = (p, resolve) => (r) => { heir = { of: p }; resolve(r); later(); };
  // (one that was asked less than a second ago is given that second: most are done by then)
  function yielded(to) {
    let any = false, soon = 0;
    for (const q of open()) if (q.asks && q.place !== to && away(q.place)) { if (now() - q.sent < 1000) soon = 1010 - (now() - q.sent); else { left.add(q.place); cut(q, 0); any = true; } }
    if (any) strike();
    if (soon) setTimeout(() => { if (Array.from(pending.values()).some((q) => q.posted && !away(q.place))) yielded(to); }, soon);
    if (gpending.size && Array.from(gpending.values()).every((g) => g.place !== to && away(g.place))) { for (const g of gpending.values()) left.add(g.place); stopGiac(); }
  }
  // (long: told once a second while a calculation goes on, how long the engine has been at it, and null when it is over)
  let long = null, beats = null, told = false;
  const beat = () => { beats = pending.size ? setTimeout(beat, 1000) : null; const w = work(); if (w && w.ms >= 900) { told = true; long(w); } };
  const over = () => { if (told && !work()) setTimeout(() => { if (told && !work()) { told = false; long(null); } }, 150); };
  const at = () => { for (const q of pending.values()) if (q.posted) return q; return null; };
  function post(q) {
    if (!at() && !(ran && now() - free < 100)) since = now();
    if (!at()) begun = now();
    q.posted = true;
    if (long && q.slow && !beats) beats = setTimeout(beat, 1000);
    if (window.QalcNative) window.QalcNative.send(q.line);
    else if (window.QalcDev) window.QalcDev.send(q.line);
    else setTimeout(() => receive({ id: q.id, ok: false, error: tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません') }), 0);
  }
  // (sent again, as the last one)
  function repeat(q) { pending.delete(q.id); pending.set(q.id, q); q.posted = q.early = false; if (giving) waiting.push(q); else post(q); }
  function release(id) {
    const q = pending.get(id);
    if (!q) return;
    pending.delete(id);
    clearTimeout(q.timer);
    return q.resolve;
  }
  function request(ms, dispatch) {
    return new Promise((resolve) => {
      const of = place(), id = seq++, q = { id, place: of, resolve: heirs(of, resolve), timer: null, posted: false, line: '', slow: false, asks: false, cut: false, early: false, hit: false, keeps: false, told: false, auto: false, wait: 0, again: 0, own: false, sent: now() };
      // Last resort if neither the app nor the engine responds.
      q.timer = setTimeout(() => done({ id, ok: false, code: 'timeout', error: tr('t.no-reply-from-the.26a3f5', 'No reply from the calculation engine', '計算エンジンから応答がありません') }), ms);
      pending.set(id, q);
      try {
        dispatch(id, q);
      } catch (error) {
        // ((2.2.1, EB-1) the app's side threw: a failed answer, as giac() gives one. Until then the promise was rejected, and only a
        // caller with a catch of its own said something
        done({ id, ok: false, code: 'engine', error: tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません') });
      }
    });
  }
  function done(r) { const resolve = release(r.id); if (resolve) resolve(r); }
  // the engine's process is ended while it is at one that was stopped, after it had its time (wait); again until it is at another one (the call may come before the app has begun with it)
  function strike() {
    clearTimeout(strikes); strikes = null;
    const q = at(), n = native();
    if (!q || !q.cut || !n || !n.cancel) return;
    const left = begun + q.wait - now();
    if (left > 0) { strikes = setTimeout(strike, left); return; }
    struck = now(); q.hit = true; n.cancel();
    strikes = setTimeout(strike, 300);
  }
  // stopped, and answered so at once; one of = that the engine is at is answered by the engine, and one that waits behind the lists of the functions, which are read at the first = after
  // the start (8 × 5 = and AC: it is done in a moment, and its line is recorded)
  function cut(q, wait) {
    const first = at();
    q.cut = true; q.wait = wait;
    if (!q.asks && first && q.posted && (q === first || !first.slow)) return;
    q.told = true;
    const answer = q.resolve; q.resolve = () => { };
    if (!q.posted) { release(q.id); waiting.splice(waiting.indexOf(q), 1); }
    answer(Object.assign({ id: q.id }, STOPPED));
  }
  const open = () => Array.from(pending.values()).filter((q) => q.slow && !q.cut && !q.own);
  // quiet: the calculations that only ask are answered as stopped from now on too, until the user does something (touched): a tool that works out one value after the other ends.
  // (what waits behind the first one is often done in a moment: the engine is ended for it only when it is not; a new one takes longer to start)
  function stop(quiet) {
    if (quiet) { calm = true; hushed = now(); }
    const first = at();
    for (const q of open()) cut(q, q === first ? 0 : 120);
    strike();
    stopGiac();
    over();
  }
  // the preview of what was typed (auto), and a graph of a screen that was left, are not wanted any more: AC in the field. What is found out meanwhile for a line of the history (its exact
  // form, Giac's) goes on. The engine is ended only when it is at one of them for longer than ms
  function leave(ms) { for (const q of open()) if (q.auto || q.cmd !== 'calc') cut(q, ms); strike(); over(); }
  function stopGiac() {
    if (!giacBusy()) return;
    for (const [id, p] of Array.from(gpending)) { gpending.delete(id); clearTimeout(p.timer); p.resolve(Object.assign({ id }, STOPPED)); }
    giacCancel();
  }
  const touched = (e) => { heir = null; if (!(e === 'click' && now() - hushed < 700)) calm = false; }; // (the click that comes after the touch on AC is that touch)
  // the calculation that the engines are at, or that waits for them (behind the list of the functions, read the first time): { cmd, asks, ms } (asks: a tool, a graph or the preview, not =;
  // ms: for how long it is waited for), or null
  function work() {
    const first = at(), q = first && first.slow && !first.cut && !away(first.place) ? first : Array.from(pending.values()).find((x) => x.posted && x.slow && !x.cut && !x.own && !away(x.place));
    if (q) return { cmd: q.cmd, asks: q.asks, ms: Math.max(q === first ? now() - since : 0, now() - q.sent) };
    const g = Array.from(gpending.values()).find((x) => !away(x.place));
    return g ? { cmd: 'giac', asks: true, ms: now() - g.at } : null;
  }
  // the engine ended (stopped, past its time, crashed): the next one starts without the names of the page. started: a new one has started (the app's event "engine"), told for each: one
  // that the phone ended while the app was not in use was not seen to end, and what it is asked now is asked again. (Before the page had any answer, it is the start of the app)
  function lost(started) {
    if (started && !met) return;
    if (giving) { if (!started || giving.any) giving.lost = true; return; }
    const give = names && names();
    if (!give) return; // (there is none)
    giving = { lost: false, any: false };
    for (const q of pending.values()) if (q.posted) q.early = true;
    (async () => {
      try { await give(() => { const l = giving.lost; giving.lost = false; return l; }); } catch (e) { try { console.error('names', e); } catch (e2) { /* (none) */ } }
      giving = null; // await-ok: one at a time (an engine lost meanwhile: giving.lost)
      for (const q of waiting.splice(0)) if (pending.has(q.id)) post(q); // await-ok: all that waits, in its order
    })();
  }
  // the longest answer asked for, in bytes: where a request says none, too (feature/next-8). The engine's own limit is 200,000: the 200,000 digits of √2 with their
  // point are 200,001, so a form of an answer asked without a limit lost its last digits to "…" (View whole)
  const MAX_RESULT = 450000;
  function send(cmd, params) {
    if (cmd === 'calc' && params && params.max_chars === undefined) params = Object.assign({}, params, { max_chars: MAX_RESULT });
    const t = Number((params && params.timeout) || 30000);
    const n = params && Array.isArray(params.exprs) ? Math.max(1, params.exprs.length) : 1;
    // (asks: nothing is kept of it, Bridge.ask and the graphs; own: a name given back to an engine that started again; auto: the preview, that nobody asked for)
    const { own, auto, ...given } = params || {}, asks = SLOW.test(cmd) && given.preview !== false && !given.store;
    const to = place();
    if (asks && (calm || left.has(to))) return new Promise((resolve) => heirs(to, resolve)(Object.assign({ id: 0 }, STOPPED)));
    if (!own) yielded(to);
    return request(Math.max(120000, 2 * t * n + 60000), (id, q) => {
      Object.assign(q, { cmd, slow: SLOW.test(cmd), asks, auto: !!auto, keeps: !!given.store, own: !!own, line: line(Object.assign({ id, cmd }, given)) });
      if (giving && !own) waiting.push(q); else post(q);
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
    const q = r && pending.get(r.id);
    if (!q) return;
    met = true;
    if (q.own && giving) giving.any = true;
    if (!q.line) { done(r); return; }
    // (hit: it was done just before its process was ended, and the new one has no names either)
    const ended = !r.refused && (q.hit || r.restart === true || (r.ok === false && /^(?:cancelled|timeout|crash|engine)$/.test(r.code))), chance = r.code === 'cancelled' && !q.cut && !q.own && struck > now() - 5000 && q.again < 3;
    // (asked again: see stop and lost. A name taken away is gone: not once more)
    if (q.told && q.keeps && r.ok) send('unstore', { own: true }); // (said to be stopped, and worked out all the same: not ans)
    if (chance || (q.early && !q.cut && !(q.cmd === 'delete_def' && r.ok))) {
      if (q.keeps && r.ok) send('unstore', { own: true }); // (its answer is not to be ans twice)
      q.again++; if (ended) lost(); repeat(q);
    } else { const resolve = release(q.id); if (ended) lost(); resolve(r); }
    const next = at(), t = now();
    begun = t; strike();
    if (next && !(q.slow && next.slow)) since = t; else if (!next) { free = t; ran = q.slow; }
    over();
  }
  function receiveText(t) {
    let r = null;
    try { r = JSON.parse(t); } catch (e) { r = null; }
    // ((2.2.1, NC-4) an answer that says of no request (the app's side failed before it read one): as one that cannot be read. Until then the
    // request waited for its last resort, 2 minutes or more
    if (r && typeof r === 'object' && r.id !== null && r.id !== undefined) {
      // ((2.2.1, NG-6) refused by the app's side, which has no words for it)
      if (r.ok === false && r.code === 'engine' && !r.error) r.refused = true, r.error = tr('t.cannot-connect-to-the.676f0d', 'Cannot connect to the calculation engine', '計算エンジンに接続できません');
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
    if (ev && ev.event === 'engine') lost(true); else if (ev && onEvent) onEvent(ev);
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
      const to = place(); resolve = heirs(to, resolve);
      if (calm || left.has(to)) { resolve(Object.assign({ id }, STOPPED)); return; }
      yielded(to);
      const t = Number((params && params.timeout) || 10000);
      const timer = setTimeout(() => receiveGiac(JSON.stringify({ id, ok: false, code: 'timeout', error: 'giac' })), t + 20000);
      gpending.set(id, { resolve, timer, at: now(), place: to });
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
  return { MAX_RESULT, send, updateRates, autoRatesAllowed, receive, receiveText, receiveEvent, setEventHandler: (f) => { onEvent = f; }, giac, receiveGiac, giacPresent, giacCancel, giacBusy, stop, leave, stopGiac, touched, work, setNames: (f) => { names = f; }, setLong: (f) => { long = f; }, setPlaces: (o) => { places = o; }, opened: (p) => { heir = null; left.delete(p); }, ofNone: () => { heir = { of: null }; later(); } };
};
