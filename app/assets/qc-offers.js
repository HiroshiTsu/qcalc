// (2.6.0, D-276) QC.offers: the row over the field with what goes on from what is typed: the unit and 万 after a number, ² after xʸ, = and y beside an x, nCr on the page of functions. What is in it
// is decided in one place, core/src/offers.ts; here it is drawn, and its page of units. The page (0080-elements-1.js) gives what it knows in io.
//   The row is the first thing in the place of the expression, so that the history gives it its room: neither the field nor a key moves when it comes or goes. It comes with the first thing typed that it has
//   something for and stays until the field is empty or = is pressed: what cannot be used just now is off and keeps its place. Not with the phone's keyboard (the names are offered there), in Simple and
//   Conversion, in RPN, in a form, nor on a low screen.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  let io = null, row = null, buttons = [], shown = '', set = '', list = [], pad = null, group = 'length';
  const same = (l) => l.map((o) => o.id + (o.on ? '+' : '-')).join('|');
  function make() {
    row = io.el('div', { class: 'offers', id: 'offers', role: 'group', 'aria-label': io.words().row, hidden: '' });
    io.entry.prepend(row);
  }
  // one button: the same press as a key; the words that are read aloud are those of the page
  function button(o) {
    const W = io.words(), w = W[o.id] || null, face = o.face || (w && w.face) || '', b = io.el('button', { class: 'offer', type: 'button', 'data-id': o.id, 'aria-label': (w && w.say) || (/\p{L}/u.test(face) ? '' : io.unitName(face)) || face }, io.el('b', { text: face }), w && w.note ? io.el('small', { text: w.note }) : null); // regex-ok: the face of a button, not an expression
    b.disabled = !o.on;
    io.press(b, () => { if (b.disabled) return; io.vibrate(); use(o); });
    return b;
  }
  function use(o) {
    if (o.id === 'units') { openPad(); return; }
    if (o.ins === undefined) io.act(o.id); else io.insert(spaced(o.ins), o.back || 0, !!o.op);
    if (/^unit /.test(o.id)) keep(o.id.slice(5));
    if (set === 'functions') io.digits();
  }
  // (one space between what is there and what goes in)
  const spaced = (t) => (t[0] === ' ' && /\s$/.test(io.typed().before) ? t.slice(1) : t);
  const recent = () => { const l = io.recent(); return Array.isArray(l) ? l.filter((x) => typeof x === 'string') : []; };
  const keep = (u) => io.keepRecent([u].concat(recent().filter((x) => x !== u)).slice(0, 4));
  function update() {
    if (!io || !window.QalcCore.offers) return; // (qalc-offers.js is read after the first screen)
    const t = io.typed(), none = !t || (!t.before && !t.after && !t.functions);
    if (none) { set = ''; list = []; hide(); return; }
    const r = window.QalcCore.offers.offers({ before: t.before, after: t.after, functions: t.functions, wide: t.wide, lang: t.lang, recent: recent() });
    if (r.set) { set = r.set; list = r.list; } else if (set === 'functions' || set === 'power') { set = ''; list = []; } else list = list.map((o) => (o.on ? Object.assign({}, o, { on: false }) : o));
    if (!list.length) { hide(); return; }
    draw();
  }
  function hide() { if (pad) closePad(); if (row && !row.hidden) { row.hidden = true; shown = ''; } }
  function draw() {
    if (!row) make();
    const now = set + ':' + same(list);
    if (row.hidden) row.hidden = false; else if (now === shown) return;
    const was = shown.split(':')[0], ids = list.map((o) => o.id).join('|');
    shown = now;
    if (was === set && ids === row.dataset.ids) { list.forEach((o, i) => { buttons[i].disabled = !o.on; }); return; } // (only what is on and off: the buttons stay, and where the row is scrolled to)
    row.dataset.ids = ids;
    buttons = list.map(button); row.replaceChildren(...buttons); row.scrollLeft = 0;
  }
  // ---- the units, in the place of the keys: a tap puts one in and the keys are back
  function openPad() {
    const W = io.words(), G = window.QalcCore.offers.UNIT_PAD, last = window.QalcCore.offers.unitAtEnd(io.typed().before) || recent()[0], of = G.find(([, l]) => l.includes(last));
    if (of) group = of[0];
    pad = io.el('div', { class: 'unitpad', role: 'dialog', 'aria-label': W.units.say });
    const tabs = io.el('div', { class: 'up-tabs', role: 'tablist', 'aria-label': W.units.say }), grid = io.el('div', { class: 'up-grid', role: 'group' });
    const fill = () => {
      for (const b of tabs.children) { const on = b.dataset.g === group; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); }
      grid.replaceChildren(...(G.find(([g]) => g === group) || G[0])[1].map((u) => {
        const b = io.el('button', { class: 'up-unit', type: 'button', 'data-u': u }, io.el('b', { text: io.sign(u) }), io.el('small', { text: io.unitName(u) }));
        b.setAttribute('aria-label', io.sign(u) + ' ' + io.unitName(u));
        io.press(b, () => { io.vibrate(); closePad(); io.insert(spaced(' ' + u + ' '), 0, false); keep(u); update(); });
        return b;
      }));
    };
    for (const [g] of G) { const b = io.el('button', { class: 'up-tab', type: 'button', role: 'tab', 'data-g': g, text: W.groups[g] }); io.press(b, () => { io.vibrate(); group = g; fill(); }); tabs.append(b); }
    const back = io.el('button', { class: 'up-b', type: 'button', text: W.back }), other = io.el('button', { class: 'up-b', type: 'button', text: W.other });
    io.press(back, () => { io.vibrate(); closePad(); }); io.press(other, () => { io.vibrate(); closePad(); io.act('other units'); });
    pad.append(tabs, grid, io.el('div', { class: 'up-foot' }, back, other));
    io.pad().append(pad); fill();
    const on = tabs.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function closePad() { if (!pad) return false; pad.remove(); pad = null; return true; }
  // ---- a tap on a number of the expression chooses all of it, to be typed over; a second tap on it puts the caret there, as until now. An operator goes on after it: it does not take its place
  let tapped = '';
  const goesOn = (text, op) => op || /^\s*[-+−×÷*/^%!°²³)=<>≤≥,]/.test(text) || /^\s*(?:to|mod|nCr|nPr)\s/.test(text) || /^ \S+ ?$/.test(text);
  //   (a line that is one number: nothing to choose in it, and a tap on it is there to go on typing)
  const chosen = (v, p, s, e) => { const a = s === e || v.slice(s, e) === '□' ? window.QalcCore.offers && window.QalcCore.offers.numberAround(v, p, io.comma()) : null, r = a && a[1] - a[0] < v.trim().length ? a : null, again = tapped === v + '|' + (r || [s, e]).join(); tapped = r ? v + '|' + r.join() : ''; if (!r || again) { tapped = ''; return null; } return r; };
  const after = (f, text, op) => { const s = f.selectionStart, e = f.selectionEnd; if (!tapped || s === e || tapped !== f.value + '|' + [s, e].join()) return; tapped = ''; if (goesOn(text, op)) f.setSelectionRange(e, e); };
  // a tap on the line itself at x. On the digits: as above; behind its end: the caret there, as until now, to go on typing. (A browser leaves what is chosen chosen when a finger is on it: the second tap
  // puts the caret itself, at the nearest place.)
  let pen = null;
  function tapLine(f, x) {
    const v = f.value, c = getComputedStyle(f), q = f.getBoundingClientRect(); pen = pen || document.createElement('canvas').getContext('2d'); pen.font = c.font; const l = /right|end/.test(c.textAlign) ? q.right - parseFloat(c.paddingRight) - pen.measureText(v.slice(0, 400)).width : q.left + parseFloat(c.paddingLeft) - f.scrollLeft; // num-ok: draw
    const w = (i) => pen.measureText(v.slice(0, i)).width, s = f.selectionStart, e = f.selectionEnd, short = v.length < 400 && w(v.length) < f.clientWidth - 8, on = short && x >= l - 3 && x <= l + w(v.length) + 3;
    if (s !== e && tapped === v + '|' + [s, e].join()) { let k = e; if (short) { k = s; while (k < e && l + (w(k) + w(k + 1)) / 2 < x) k++; } tapped = ''; f.setSelectionRange(k, k); return; }
    const r = s < v.length || on ? chosen(v, s, s, e) : null; if (r) f.setSelectionRange(r[0], r[1]);
  }
  // the textbook input: the same with the places of its caret
  let inMath = '';
  // (NG-1405: MathLive leaves every tap alone where the page lets no text be selected, as all of this one does, so a finger never moved the caret here. The place is asked of it and the caret put there)
  function tapMath(mf, x, y) {
    const at = mf.getOffsetFromPoint(x, y), n = mf.lastOffset; if (!(at >= 0)) return; mf.position = at;
    const p = mf.position, digit = (i) => i > 0 && i <= n && /^(?:\d|\.|\{,\}|,)$/.test(mf.getValue(i - 1, i, 'latex')), was = inMath; inMath = '';
    if (n > 400) return;
    let a = p, b = p; while (digit(a)) a--; while (digit(b + 1)) b++;
    const sep = (i) => /^(?:,|\{,\}|\.)$/.test(mf.getValue(i - 1, i, 'latex')); while (b > a && sep(b)) b--; while (b > a && sep(a + 1)) a++;
    if (b <= a || a === 0 && b === n || /(?:^|[^{]),/.test(mf.getValue(a, b, 'latex'))) return; // (f(1,2): two values)
    const box = (i) => { const q = mf.getElementInfo && mf.getElementInfo(i); return q && q.bounds; }, l = box(a + 1), r = box(b);
    if (!l || !r || x < l.left - 3 || x > r.right + 3 || was === mf.getValue('latex') + '|' + a + ',' + b) return;
    mf.selection = { ranges: [[a, b]] }; inMath = mf.getValue('latex') + '|' + a + ',' + b;
  }
  const afterMath = (mf, text, op) => { const r = mf.selection.ranges[0], k = inMath; inMath = ''; if (k && r[0] !== r[1] && k === mf.getValue('latex') + '|' + r.join() && goesOn(text, op)) mf.position = Math.max(r[0], r[1]); };
  QC.offers = { chosen, after, tapLine, tapMath, afterMath, set io(x) { io = x; if (QC.ui) QC.ui.onBack(closePad); }, update, get open() { return !!pad; } };
})();
