// (2.3.2, fix/gone-232) What was being typed when the page's process was gone. Android can stop the WebView's renderer (too little memory; a fault of the browser), and the app then makes the page
// again: until now the field had what it held up to half a second before, the line being edited was a new expression, and the tool that was open was closed with its boxes (0 of 62 came back).
//   qalc.now, a small record: where one is (the line edited, the panels with their boxes, the form), whether the page was left in good order (left), and whether it has lived for SETTLED ms with what
//   was typed last (ok). It is written before a change is drawn, so that a page gone while it draws leaves "not ok".
//   The next start: left, nothing is done. Not left (or the app says that the renderer was gone): what was there comes back. When it was not ok, or the page is gone again within CALM ms of coming
//   back, what was typed may be the reason: then formulas are shown as text (QMath.hold), the long texts that may be it stay so in later starts, and a panel is offered, not opened. So nothing is lost and the same
//   text does not take the page away again and again.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const KEY = 'qalc.now', SETTLED = 2000, CALM = 10000, LONG = 40, ONE = 20000, MOST = 200000;
  const BOXES = 'input:not([type="file"]):not([type="search"]):not([type="button"]), textarea, select';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let io = null, was = null, gone = false, safe = false, settleT = 0, takeT = 0, way = null, filling = false, pending = false, hand = false;
  let rec = { v: 1, left: false, ok: false, tries: 0, sus: [] };
  const write = () => { if (io) io.write(KEY, rec); };
  const settle = () => { clearTimeout(settleT); settleT = setTimeout(() => { if (!rec.ok) { rec.ok = true; write(); } }, SETTLED); };
  // a box: what it is, so that it is found again, and what is in it
  const sign = (x) => [x.tagName, x.type || '', x.id || x.name || x.getAttribute('aria-label') || x.placeholder || ''].join('|').slice(0, 80);
  const ticks = (x) => x.type === 'checkbox' || x.type === 'radio';
  const boxesOf = (p) => Array.from(p.node.querySelectorAll(BOXES));
  function take() {
    clearTimeout(takeT); takeT = 0;
    if (!io || filling || pending) return; // (pending: what is to come back is still in the record)
    let room = MOST;
    const l = io.stack().map((p) => ({ id: p.node.dataset.panel, way: p.way || null, y: Math.round(p.body.scrollTop), v: boxesOf(p).slice(0, 300).map((x) => {
      const v = ticks(x) ? x.checked : x.value, n = String(v).length;
      if (n > ONE || (room -= n) < 0) return [sign(x)]; // (a long text: what the panel keeps itself)
      return [sign(x), v];
    }) }));
    const e = io.edit(), f = io.form(), t = JSON.stringify([l, e, f]);
    if (t === take.last) return;
    take.last = t; rec.p = l; rec.e = e; rec.f = f; write();
  }
  const later = () => { if (!takeT) takeT = setTimeout(take, 150); };
  function touch() { if (!io) return; if (rec.ok) { rec.ok = false; write(); } settle(); later(); }
  // (which of the same sign: the boxes above it may be fewer until a choice is made)
  const named = (l, of) => { const n = new Map(); return l.map((x) => { const s = of(x), k = (n.get(s) || 0) + 1; n.set(s, k); return s + '|' + k; }); };
  async function fill(p, v) {
    let some = false;
    const want = new Map(named(v, (w) => w[0]).map((k, i) => [k, v[i]])), tried = new Map();
    for (let turn = 0, late = 0; turn < 90; turn++) {
      const l = boxesOf(p), names = named(l, sign); let set = false, soon = false;
      for (let i = 0; i < l.length; i++) {
        const x = l[i], k = names[i], w = want.get(k), n = tried.get(k) || 0;
        if (!w || w.length < 2 || n > 1 || (ticks(x) ? x.checked : x.value) === w[1]) continue;
        if (x.tagName === 'SELECT' && !Array.from(x.options).some((o) => o.value === w[1])) { soon = true; continue; } // (a choice that is there once the curves have been read)
        tried.set(k, n + 1); set = true;
        if (ticks(x)) x.click(); else { x.value = w[1]; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }
        if (x.tagName === 'SELECT' || ticks(x)) break; // (the boxes may be others now)
      }
      some = some || set;
      if (hand || (!set && !(soon && late++ < 25))) break;
      await wait(set ? 40 : 100);
    }
    return some;
  }
  async function reopen(l) { // await-ok(6): opened again once, from the start or from the toast, which goes when it is tapped
    filling = true;
    try {
      for (const o of l) {
        if (!(await io.open(o.way, o.id))) break;
        const top = () => { const s = io.stack(), p = s[s.length - 1]; return p && p.node.dataset.panel === o.id ? p : null; };
        for (let i = 0; i < 80 && !top(); i++) await wait(50);
        const p = top(); if (!p) break;
        await wait(60); await fill(p, o.v || []); p.body.scrollTop = o.y || 0;
        // (the one on top again a little later: a graph sets its choices anew once its curves are drawn. Not when one has begun to type)
        if (o === l[l.length - 1]) for (let i = 0; i < 2 && !hand; i++) { await wait(700); if (hand || !(await fill(p, o.v || []))) break; p.body.scrollTop = o.y || 0; }
      }
    } finally { filling = false; take(); }
  }
  QC.now = {
    io: {}, // (what the page gives: 0110, 0150, 0490)
    // the way a panel was opened: a tool, a row of the menu, a card
    way: (kind, id) => { way = { kind, id, at: performance.now() }; },
    made(p) { if (way && performance.now() - way.at < 5000) p.way = [way.kind, way.id]; way = null; later(); },
    touch,
    /** Before anything of what is kept is drawn. */
    begin() {
      io = QC.now.io; was = io.read(KEY);
      if (!was || typeof was !== 'object' || was.v !== 1) was = null;
      let told = false; try { told = !!(window.QalcNative && QalcNative.rendererGone && QalcNative.rendererGone()); } catch (e) { told = false; }
      gone = !!was && (told || was.left === false);
      rec.sus = was && Array.isArray(was.sus) ? was.sus.filter((x) => typeof x === 'string').slice(-10) : [];
      if (gone) {
        rec.tries = (was.tries > 0 ? was.tries : 0) + 1; rec.p = was.p; rec.e = was.e; rec.f = was.f; pending = true;
        rec.held = Array.isArray(was.p) && was.p.length ? was.p : was.held;
        safe = was.ok !== true || rec.tries > 1;
        if (was.ok !== true) for (const t of io.texts()) if (typeof t === 'string' && t.length >= LONG && t.length <= 4000 && !rec.sus.includes(t)) rec.sus = rec.sus.concat(t).slice(-10);
      }
      if (window.QMath && QMath.hold) QMath.hold(safe, rec.sus);
      write(); settle();
      setTimeout(() => { if (rec.tries) { rec.tries = 0; write(); } }, CALM);
      for (const k of ['input', 'change', 'click']) document.addEventListener(k, (e) => { const t = /** @type {any} */ (e.target); if (t && t.closest && t.closest('.panel, .cform, #sheet')) touch(); }, true);
      for (const k of ['pointerdown', 'keydown']) window.addEventListener(k, (e) => { if (e.isTrusted) hand = true; }, true);
      window.addEventListener('pagehide', () => QC.now.leave());
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && rec.left) { rec.left = false; write(); } });
    },
    /** The line that was being edited when QCalc was closed in good order: edited still, not a new line (2.4.0; until then its text was in the field, and = added a line). */
    edit() { const e = !gone && was && was.e; if (e) { was.e = null; io.startEdit(e); } },
    /** Once the page and all its parts are there. */
    async back() {
      if (!gone || !was) return;
      gone = pending = false;
      const l = Array.isArray(rec.held) ? rec.held : [], open = () => { rec.held = null; hand = false; return reopen(l); }; // (held: offered and not taken, it is offered again after the next time)
      if (was.e) io.startEdit(was.e);
      if (was.f && !safe) io.openForm(was.f);
      if (l.length && !safe) await open();
      io.tell(safe, l.length && safe ? open : null, !!(was.e || was.f || l.length));
    },
    leave() { if (!io) return; take(); rec.left = true; write(); }
  };
})();
