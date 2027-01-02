// (2.6.0, D-272, H1 and H2 of ChatGPT's review of 2.4.0) One row above the field with the way back to where the work was:
//   H1  a line of the history was being edited and another one was touched: "Draft of #1: 11 + 229" with "Go back" (until 2.5.1 only ↶ went there, and only until the next =). The line, what was typed,
//       the caret and the steps of ↶ come back together. The line deleted meanwhile: "New line", and the text is one of its own.
//   H2  what is typed uses a line whose answer may be out of date: "⚠ #2 (3) may be out of date" with "Show the line", and then "Go back". Nothing in the field changes.
// Each goes with ✕. The page gives what it knows once (start, page/app/0150); qc-steps.js says when the field has changed.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const MOST = 5; // (drafts kept: the last one is shown, the one before it after that)
  let io = null, drafts = [], row = null, text = null, go = null;
  // old: the line out of date that the field uses; was: how far from its end the history stood before it was shown (the older lines are drawn meanwhile); no: closed with ✕, by the lines, until the field is empty
  const old = { h: null, was: null, no: new Set() }; // cache-ok: state (the lines closed with ✕)
  const there = (h) => io.lines().indexOf(h) >= 0;
  // (a draft of a line that was replaced since is a draft of nothing)
  const draft = () => { drafts = drafts.filter((d) => !there(d.h) || String(d.h.expr) === d.from); return drafts[drafts.length - 1] || null; };
  function paint() {
    if (!io) return;
    const d = old.was === null ? draft() : null, on = !!d || !!old.h;
    row.hidden = !on;
    if (!on) return;
    row.classList.toggle('hb-old', !d);
    text.textContent = d ? io.say.draft(d.h.n, d.v) : io.say.old(old.h);
    go.textContent = d && !there(d.h) ? io.say.fresh : d || old.was !== null ? io.say.back : io.say.show;
  }
  function press() {
    const d = old.was === null ? draft() : null;
    if (d) {
      if (QC.turn.wait(press, '↶')) return;
      drafts.pop();
      if (there(d.h)) io.edit(d); else io.fresh(d);
    } else if (old.was !== null) { const end = old.was; old.was = null; io.home(end); io.focus(); } else if (old.h) { old.was = io.box.scrollHeight - io.box.scrollTop - io.box.clientHeight; QC.back.all(); io.show(old.h); }
    paint();
  }
  function close() {
    if (old.was === null && draft()) drafts.pop(); else { if (old.h) old.no.add(old.h); old.h = old.was = null; }
    paint(); io.focus();
  }
  QC.back = {
    all() { }, // (0405: the older lines drawn)
    start(parts) {
      io = parts;
      const { el, tap, say } = io;
      text = el('span', { class: 'hedit-t' }); go = tap({ class: 'btn hfrom-edit', type: 'button' }, press);
      row = el('div', { id: 'hist-back', class: 'hedit hfrom', role: 'region', hidden: true, 'aria-label': say.name }, text, el('span', { class: 'hb-keys' }, go, tap({ class: 'icon-btn hedit-x', type: 'button', text: '✕', 'aria-label': say.close }, close)));
      io.after.after(row);
    },
    // d: { h: the line, v, s, e: what was typed and its selection, steps }
    leave(d) { drafts = drafts.filter((x) => x.h !== d.h).concat([Object.assign({ from: String(d.h.expr) }, d)]).slice(-MOST); paint(); },
    drop(h) { drafts = drafts.filter((x) => x.h !== h); paint(); },
    // the field has changed
    note() {
      if (!io) return;
      const v = io.field.value, h = v.trim() ? io.old(v).find((x) => !old.no.has(x)) || null : null;
      if (!v.trim()) old.no.clear();
      if (h !== old.h) { old.h = h; old.was = null; }
      paint();
    },
    // the texts written again (#n of other lines, another number format)
    each(f) { for (const d of drafts) { const v = f(d.v); if (v !== d.v) { d.v = v; d.s = d.e = v.length; } } paint(); },
    get drafts() { return drafts.slice(); }
  };
})();
