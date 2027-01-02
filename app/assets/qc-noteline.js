// (2.6.0, D-272, T-4) The lines of the calculation notes: an expression that is a little too long takes the room that a short result leaves (snug); one that does not fit beside its result
// even so has the result under it, at the right, and the whole width for itself (long);
// one that is longer than that too is written out in full, in as many lines as it takes (.note-all). Until 2.5 the end of a long expression was out of the box, and could only be read by
// moving the caret through it. The other lines stay as they were: one row each.
// Only the look: the text, the value, #n and the CSV are those of the box (0460: lineRow).
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const lists = new WeakMap(); // (each list of lines: what was measured for the width it has now)
  let ctx = null;
  const widthOf = (text, font) => { ctx = ctx || document.createElement('canvas').getContext('2d'); ctx.font = font; return ctx.measureText(text).width; };
  // the room (without the edges) of a box beside its result and alone, from the first line of the list, when the width of the list has changed (or the size of the letters)
  const roomOf = (list) => {
    const row = list.querySelector('.note-line'), was = lists.get(list), now = list.clientWidth;
    if (!row || !now) return null;
    const inp = row.querySelector('input'), res = row.querySelector('.note-res'), cs = getComputedStyle(inp), rs = getComputedStyle(res), font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily, key = now + '|' + font;
    if (was && was.key === key) return was;
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2, cls = row.className; // num-ok: draw
    row.className = 'note-line'; const beside = inp.offsetWidth - pad, res2 = res.offsetWidth - 4; // (the edges of the result)
    row.className = 'note-line long'; const alone = inp.offsetWidth - pad;
    row.className = cls;
    const r = { key, font, beside, alone, answer: res2, family: rs.fontFamily, small: '600 ' + rs.fontSize + ' ' + rs.fontFamily };
    lists.set(list, r);
    return r;
  };
  // a value whose digits are broken into two lines ("2,238,335,656,677.8" and "1" under it, letters 200 %), or that goes out of its box: in smaller letters, down to six tenths (D-275)
  const done = new WeakMap(); let part = null;
  const broken = (e) => {
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth) return true; part = part || document.createRange();
    for (const n of e.childNodes) {
      if (n.nodeType !== 3) continue;
      for (const m of n.data.matchAll(/\d\S{4,}|\S*\d\S{4,}/g)) { part.setStart(n, m.index); part.setEnd(n, m.index + m[0].length); if (new Set(Array.from(part.getClientRects(), (q) => Math.round(q.top))).size > 1) return true; } // num-ok: draw
    }
    return false;
  };
  const whole = (e) => {
    const key = e.textContent + '|' + e.parentElement.clientWidth; if (done.get(e) === key) return;
    done.set(e, key); e.style.fontSize = ''; if (e.textContent.length < 9 || e.textContent.length > 60 || e.querySelector('.katex') || !broken(e)) return;
    const px = parseFloat(getComputedStyle(e).fontSize); // num-ok: draw
    for (let k = 9; k >= 6; k--) { e.style.fontSize = Math.max(13, px * k / 10) + 'px'; if (!broken(e)) break; } // num-ok: draw
  };
  QC.wholeVals = (body) => { for (const e of body.querySelectorAll('.geo-val:not(.stat-v2s), .stat-v2 > span')) if (e.offsetParent) whole(e); };
  const fit = (row, room) => {
    const inp = row.querySelector('input'), all = row.querySelector('.note-all'), t = inp.value;
    // (20,000 characters are longer than any screen: not measured)
    const w = t.length > 2000 ? Infinity : widthOf(t, room.font) + 2, over = w > room.alone;
    // (the result: on one line, as wide as it is; an error or a note under it has its own width)
    const res = row.querySelector('.note-res'), plain = !res.classList.contains('bad') && !res.querySelector('.note-cas');
    const r = res.querySelector('.katex') ? 0 : widthOf(res.textContent, room.small);
    // (D-275, 1/3: an answer longer than its place was broken inside its digits, "27.777 777 777 7" over "77 8 m/s", and a message stood in three lines of six letters: under the box too, unless it fits
    //  beside a shorter box)
    const wide = plain ? r > room.answer : res.classList.contains('bad') ? widthOf(res.textContent, '400 13px ' + room.family) > room.alone * 0.6 : false, snug = (w > room.beside || wide) && plain && res.textContent.length < 40 && w + r + 14 <= room.alone; // (the space between them, 8, and the edges of the result)
    row.classList.toggle('snug', snug);
    row.classList.toggle('long', (w > room.beside || wide) && !snug);
    row.classList.toggle('over', over);
    all.textContent = over ? t : '';
    if (plain) whole(res);
  };
  const fitList = (list) => { const room = roomOf(list); if (room) for (const row of list.querySelectorAll('.note-line')) fit(row, room); };
  // (a result that has come, or changed)
  const told = new MutationObserver((ms) => {
    const rows = new Set();
    for (const m of ms) { const x = m.target, e = x instanceof Element ? x : x.parentElement, row = e && e.closest('.note-res') && e.closest('.note-line'); if (row) rows.add(row); }
    for (const row of rows) { const room = row.parentElement && roomOf(row.parentElement); if (room) fit(row, room); }
  });
  const seen = typeof ResizeObserver === 'function' ? new ResizeObserver((es) => { for (const e of es) fitList(e.target); }) : null;
  // the answer at the foot of a tool (0150, pinAnswer): a value longer than its place in smaller letters, down to two thirds, before its end is left out ("y = −0.0036x …", D-275)
  const pins = new WeakMap();
  QC.fitPin = (pin, body) => {
    const v = pin.querySelector('.pin-val'), key = v && v.textContent + '|' + body.clientWidth;
    if (!v || pins.get(v) === key) return;
    v.style.fontSize = ''; v.classList.remove('two'); const over = v.scrollWidth / (v.clientWidth || 1);
    if (over > 1) v.style.fontSize = 'calc(' + Math.max(12.5, Math.floor(190 / over) / 10) + 'px * var(--pfs, 1))'; // num-ok: draw
    v.classList.toggle('two', over > 1 && v.scrollWidth > v.clientWidth + 1); // (longer than that too: on two lines)
    pins.set(v, key);
  };
  // a line with a name in front of its =; sin theta = 0.5 is an equation, not the name "sin theta"
  QC.noteName = (t) => { const C = window.QalcCore, m = C.names.noteLine(t); return m && / /.test(m.name) && C.functions.isBare(m.name.split(' ')[0]) ? null : m; };
  // the row of a line: its number, its box and its result
  QC.noteRow = (row, inp) => {
    const box = document.createElement('div'), all = document.createElement('div');
    box.className = 'note-in'; all.className = 'note-all'; all.setAttribute('aria-hidden', 'true'); // (the box itself says all of its text)
    inp.replaceWith(box); box.append(inp, all);
    const now = () => { const list = row.parentElement, room = list && roomOf(list); if (room) fit(row, room); };
    inp.addEventListener('input', now); inp.addEventListener('focus', now);
    return row;
  };
  // the list with its lines in it (built again, or shown again)
  QC.noteLines = (list) => { if (seen) { seen.unobserve(list); seen.observe(list); }
    told.observe(list, { childList: true, characterData: true, subtree: true });
    fitList(list); };
})();
