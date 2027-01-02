// (2.4.0, D-236, K-1) ↶ and ↷ of the input field: what was typed, one key back at a time. Until 2.3.1 "↶ Undo" came only after AC or when another expression took the place of
// what was typed, and a key pressed by mistake in the middle was looked for by hand; Ctrl+Z took back all that was typed within 0.7 s.
//   One step is what one press did (a key, ⌫ held, a paste, a suggestion, a box, the answer of a line put in, AC), or one word composed by a keyboard. 100 steps, the caret with each;
//   in the textbook input what MathLive holds too (a fraction whose boxes are empty has no expression of its own).
//   = begins anew (begin), so does the editing of a line (take, give). The Undo of the history (lines deleted or replaced) is another thing: its message has its own button.
// The page gives what it knows in io (0080-elements-1.js).
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const MOST = 100, ROOM = 2000000; // (steps; characters of all of them together: an expression may have 200,000)
  const blank = () => ({ v: '', s: 0, e: 0, tex: null, at: null, bad: '' });
  const S = { past: [], future: [], last: blank(), out: null };
  // one: a change of now belongs to the change before it (the same press, still in its own work). hold: 1 a press or a word began, 2 it has changed the field: what it does until it ends
  // is the same step. composing: a word is being composed: the keys of it are not presses
  let io = null, one = false, hold = 0, composing = false, quiet = false;
  const now = () => {
    const f = io.field, m = io.tex();
    return Object.assign({ v: f.value, s: f.selectionStart || 0, e: f.selectionEnd || 0 }, m || { tex: null, at: null, bad: '' });
  };
  // (what cannot be read yet leaves the field empty: then it is what is drawn that tells one from the other)
  const same = (a, b) => a.v === b.v && (a.bad || b.bad ? a.tex === b.tex : true);
  function paint() {
    if (!io) return;
    // (both keep their places while one of them is there: ↶ tapped again and again must not find ↷, or ⤢, under the finger. After AC there is room for the word, and nothing to put in again)
    const k = io.kept(), n = S.past.length + (S.out ? 1 : 0), m = S.future.length, words = !io.field.value.trim() && !m;
    io.undo.hidden = k || !(n || m); io.redo.hidden = io.undo.hidden || words;
    io.undo.classList.toggle('off', !n); io.redo.classList.toggle('off', !m);
    io.undo.classList.toggle('words', words);
  }
  function push(x) {
    S.past.push(x);
    let room = 0, i = S.past.length;
    while (i > 0 && (room += S.past[i - 1].v.length) <= ROOM) i--;
    if (i > 0 && i < S.past.length) S.past.splice(0, i);
    if (S.past.length > MOST) S.past.splice(0, S.past.length - MOST);
  }
  QC.steps = {
    state: S,
    get io() { return io; }, set io(x) { io = x; },
    // the field has changed
    note() {
      if (!io) return;
      QC.back.note(); // (H1, H2 of 2.6.0)
      if (quiet) return;
      const x = now();
      if (same(x, S.last)) { S.last = x; paint(); return; }
      if (!one && hold !== 2) push(S.last);
      else if (S.past.length && same(S.past[S.past.length - 1], x)) S.past.pop(); // (the same press took it back)
      if (hold) hold = 2;
      one = true; Promise.resolve().then(() => { one = false; }); // await-ok: the end of the work of this press
      S.future = []; S.last = x;
      paint();
    },
    // (the change that comes is a step of its own)
    apart() { one = false; if (hold) hold = 1; },
    // one step back, or on again; false: there is none
    step(back) {
      if (!io || io.kept()) return false;
      if (io.wait(() => QC.steps.step(back), back ? '↶' : '↷')) return true;
      const from = back ? S.past : S.future, to = back ? S.future : S.past;
      if (!from.length && back && S.out) { const f = S.out; S.out = null; f(); return true; }
      if (!from.length) return false;
      io.caret(); QC.steps.caret();
      to.push(S.last);
      const x = S.last = from.pop();
      quiet = true;
      try { io.put(x); } finally { quiet = false; }
      QC.steps.apart();
      paint();
      return true;
    },
    // Ctrl+Z, Ctrl+Y and Ctrl+Shift+Z: true when the key is one of them (the browser's own undo does not know what the page put in the field)
    key(e) {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return false;
      const k = String(e.key).toLowerCase(), back = k === 'z' && !e.shiftKey;
      if (!back && k !== 'y' && k !== 'z') return false;
      e.preventDefault();
      QC.steps.step(back);
      return true;
    },
    // = (or AC and a key after it: blank) begins anew
    begin(empty) { S.out = null; S.past = []; S.future = []; S.last = empty || !io ? blank() : now(); paint(); },
    // an expression that went without a key of its own (AC while a line is edited, one that gave no answer): the step before what is there now
    before(v) { if (!v.trim() || (S.past.length && S.past[S.past.length - 1].v === v)) return; push(Object.assign(blank(), { v, s: v.length, e: v.length })); S.future = []; paint(); },
    // (Q-11) before the first step there is another place, where something was being typed: another line of the history was touched meanwhile, and what had been typed for the first was gone. ↶ goes there
    leave(f) { S.out = f; paint(); },
    // the steps put aside while a line of the history is edited, and back when it is stopped
    take() { const x = { past: S.past, future: S.future, last: S.last }; S.past = []; S.future = []; S.last = blank(); S.out = null; return x; },
    give(x) { S.out = null; if (x) { S.past = x.past; S.future = x.future; S.last = x.last; } paint(); },
    // what the last step holds is put in the field, with its caret; false: the field holds something else
    show() { if (!io || S.last.v !== io.field.value || !S.last.v) return false; quiet = true; try { io.put(S.last); } finally { quiet = false; } paint(); return true; },
    // where the caret is now, before a press changes the field: ↶ puts it there
    caret() {
      if (!io || S.last.v !== io.field.value) return;
      const c = io.cell(), f = c && c.value === S.last.v ? c : io.field, m = io.tex();
      S.last.s = f.selectionStart || 0; S.last.e = f.selectionEnd || 0;
      if (m) { S.last.tex = m.tex; S.last.at = m.at; }
    },
    // the texts of all the steps written again (#n of other lines, another number format); aside: the steps of take()
    each(f, aside) {
      S.out = null; QC.back.each(f);
      for (const g of [S, aside]) for (const x of g ? [...g.past, ...g.future, g.last] : []) {
        const v = f(x.v);
        if (v !== x.v) Object.assign(x, { v, s: v.length, e: v.length, tex: null, at: null, bad: '' });
      }
    }
  };
  const press = (e) => {
    if (e.type === 'keydown' && (composing || e.repeat || e.isComposing || e.keyCode === 229)) return;
    QC.steps.caret();
    if (e.type !== 'beforeinput') hold = 1;
  };
  for (const t of ['pointerdown', 'keydown', 'beforeinput']) window.addEventListener(t, press, true);
  for (const t of ['pointerup', 'pointercancel', 'keyup']) window.addEventListener(t, () => { if (!composing) hold = 0; }, true);
  window.addEventListener('compositionstart', () => { composing = true; hold = 1; QC.steps.caret(); }, true);
  window.addEventListener('compositionend', () => { composing = false; hold = 0; }); // (not in the capture phase: what the field does with the word it is given is the same step)
  // (the undo of a phone's keyboard)
  window.addEventListener('beforeinput', (e) => {
    if ((e.inputType !== 'historyUndo' && e.inputType !== 'historyRedo') || !io || (e.target !== io.field && e.target !== io.cell())) return;
    e.preventDefault(); QC.steps.step(e.inputType === 'historyUndo');
  }, true);
})();
