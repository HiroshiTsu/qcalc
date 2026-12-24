// The place of the expression used as a person uses it ((2.2.2, fix/entry-222) NG-640 …): fingers on the keys, a hardware keyboard, words being
// composed, the clipboard, the answers and numbers of the history, a turned screen, the app left and closed. Used by test-entrywalk221.js.
// After every step: the expression and the caret are in sight, and what was typed before is still there.
const { sleep } = require('./lib-invariants.js');

// what is on the screen (in the page)
const look = () => {
  const ex = document.getElementById('expr'), e = document.querySelector('.entry'), mv = document.getElementById('mathview'), ml = document.getElementById('mlfield');
  if (document.querySelector('.panel.open, #sheet.open, #drawer.open') || document.getElementById('cform').offsetParent) return { off: true };
  const area = e.getBoundingClientRect(), W = innerWidth, Hh = innerHeight;
  const meet = (r, q) => ({ left: Math.max(r.left, q.left), right: Math.min(r.right, q.right), top: Math.max(r.top, q.top), bottom: Math.min(r.bottom, q.bottom) });
  const screen = { left: 0, right: W, top: 0, bottom: Hh };
  const shown = (x) => { if (!x || !x.offsetParent) return null; const b = x.getBoundingClientRect(); return b.height > 2 && b.width > 2 ? meet(meet(b, area), screen) : null; };
  const tall = (r) => (r ? Math.round(r.bottom - r.top) : 0);
  // a caret (a thin box) in what is shown of its place: 60 % of its height, its middle sideways
  const inBox = (c, box) => { if (Array.isArray(c)) { const l = c.map((x) => inBox(x, box)); return l.includes('') ? '' : l[0]; } if (!box) return 'its place is not shown'; const h = Math.max(1, c.bottom - c.top), v = Math.min(c.bottom, box.bottom) - Math.max(c.top, box.top), x = (c.left + c.right) / 2; return v < h * 0.6 ? 'above or below (' + Math.round(v) + ' of ' + Math.round(h) + ' px)' : x < box.left - 2 || x > box.right + 2 ? 'at the side (' + Math.round(x) + ', ' + Math.round(box.left) + '–' + Math.round(box.right) + ')' : ''; };
  const caretOf = (ta) => { // the caret of a text field, measured with a copy of it
    const cs = getComputedStyle(ta), m = document.createElement('div'), k = document.createElement('span'), at = ta.selectionDirection === 'backward' ? ta.selectionStart : ta.selectionEnd;
    for (const p of ['fontFamily', 'fontSize', 'fontWeight', 'fontVariantNumeric', 'letterSpacing', 'lineHeight', 'paddingTop', 'paddingLeft', 'paddingRight', 'paddingBottom', 'borderTopWidth', 'borderLeftWidth', 'borderRightWidth', 'textAlign', 'whiteSpace', 'overflowWrap', 'wordBreak', 'textIndent', 'direction', 'fontFeatureSettings']) m.style[p] = cs[p];
    Object.assign(m.style, { position: 'absolute', left: '-9999px', top: '0', boxSizing: 'border-box', width: (ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)) + 'px', borderStyle: 'solid', borderColor: 'transparent' });
    m.textContent = ta.value.slice(0, at); k.textContent = '\u200b'; const after = document.createTextNode(ta.value.slice(at)); m.append(k, after); document.body.append(m);
    const rg = document.createRange(); if (after.length) rg.setStart(after, 0), rg.setEnd(after, 1);
    const next = after.length ? rg.getBoundingClientRect() : null, a = k.getBoundingClientRect(), b = m.getBoundingClientRect(), r = ta.getBoundingClientRect(); m.remove();
    const put = (q) => { const x = r.left + q.left - b.left - ta.scrollLeft, y = r.top + q.top - b.top - ta.scrollTop; return { left: x, right: x + 1, top: y, bottom: y + (q.height || 18) }; };
    return [put(a)].concat(next ? put(next) : []); // (where a line is broken: at its end, or at the beginning of the next)
  };
  const kept = e.classList.contains('kept'), cell = document.querySelector('.h-item .h-cell, .h-live textarea'), act = document.activeElement;
  let how = 'line', caret = '';
  if (kept) how = 'kept';
  else if (cell && act === cell) { how = 'cell'; const q = cell.getBoundingClientRect(), hb = document.getElementById('history').getBoundingClientRect(); caret = inBox(caretOf(cell), meet(meet(q, hb), screen)); }
  else if (ml && ml.offsetParent) {
    how = 'book';
    const root = ml.shadowRoot, back = ml.selection && ml.selection.direction === 'backward', marks = root ? [...root.querySelectorAll('.ML__selected, .ML__selection')].sort((x, y) => { const p = x.getBoundingClientRect(), q = y.getBoundingClientRect(); return back ? p.left - q.left : q.right - p.right; }) : [], c = root && (root.querySelector('.ML__caret, .ML__text-caret, .ML__latex-caret, .ML__placeholder-selected') || marks[0]); // (of a selection: its end that moves; MathLive draws several, not in their order)
    caret = act !== ml ? 'the focus is on ' + (act && (act.id || act.tagName)) : !c ? (ml.getValue('latex') && ml.selectionIsCollapsed ? 'no caret is drawn' : '') : inBox(c.classList.contains('ML__caret') ? (() => { const r = c.getBoundingClientRect(); return { left: r.left, right: r.left + 1, top: r.top, bottom: r.bottom }; })() : marks.includes(c) ? (() => { const r = c.getBoundingClientRect(), x = back ? r.left : r.right - 1; return { left: x, right: x + 1, top: r.top, bottom: r.bottom }; })() : c.getBoundingClientRect(), shown(ml));
  } else {
    const q = shown(mv) && mv.querySelector('.q-caret, .q-hole');
    how = shown(mv) && e.classList.contains('natural') ? 'natural' : 'line';
    const own = shown(ex) && getComputedStyle(ex).opacity !== '0' && !e.classList.contains('nat-same');
    const byText = own ? inBox(caretOf(ex), shown(ex)) : 'the field is out of sight';
    const byMath = q ? inBox(q.getBoundingClientRect(), shown(mv)) : 'no caret in the notation';
    caret = byText && byMath ? byText + '; ' + byMath : ''; // (one of the two is enough)
    if (act !== ex) caret = 'the focus is on ' + (act && (act.id || act.className || act.tagName)) + (caret ? '; ' + caret : '');
  }
  return { v: ex.value, a: ex.selectionStart, b: ex.selectionEnd, how, caret, sight: Math.max(tall(shown(ml)), tall(shown(mv)), tall(shown(ex))), editing: !!cell, undo: !document.getElementById('undo').hidden, tex: ml ? ml.getValue('latex') : null, picked: !!ml && !ml.selectionIsCollapsed,
    msg: document.getElementById('msg').textContent.slice(0, 80), pv: document.getElementById('preview').textContent.slice(0, 60), win: W + 'x' + Hh, toast: (document.getElementById('toast').classList.contains('show') && document.getElementById('toast').textContent || '').slice(0, 60) };
};
const squash = (t) => String(t).normalize('NFKC').replace(/円/g, '¥').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=').replace(/→/g, '->').replace(/[−‐–]/g, '-').replace(/[\s\u200b]/g, '');
// the letters, digits and # of a text, counted: what a textbook field, which writes the expression again in its own way, must still have
const count = (t) => { const m = {}; for (const c of String(t).normalize('NFKC').match(/[#\p{N}]|\p{L}/gu) || []) m[c] = (m[c] || 0) + 1; return m; };
const lost = (was, now) => { const n = count(now); return Object.entries(count(was)).filter(([c, k]) => /[#\p{N}]/u.test(c) && (n[c] || 0) < k).map(([c]) => c).join(''); };

// what is wrong after a step: [kind, words] of each
function judge(m, z, act) {
  const bad = [];
  if (z.sight < 18) bad.push(['sight', 'the expression is not in sight (' + z.sight + ' px)']);
  if (z.caret && !act.noFocus) bad.push(['caret', z.how + ': ' + z.caret]);
  if (m && !m.off) {
    const kept = m.how === 'kept', book = m.how === 'book' || z.how === 'book';
    if (act.kind === 'same' && !kept && z.v.normalize('NFKC') !== m.v.normalize('NFKC') && !(book && !lost(m.v, z.v) && !lost(z.v, m.v)) && !(book && !m.v && m.tex)) bad.push(['text', 'was ' + JSON.stringify(m.v) + ', is ' + JSON.stringify(z.v)]);
    if (act.kind === 'put' && !kept && m.how !== 'cell') {
      if (book) { const l = lost(m.a !== m.b && m.how !== 'book' ? m.v.slice(0, m.a) + m.v.slice(m.b) : m.v, z.v || z.tex || ''); if (l && !act.over && !m.picked) bad.push(['text', '“' + l + '” lost: was ' + JSON.stringify(m.v) + ', is ' + JSON.stringify(z.v)]); }
      else { const v = squash(z.v), p = squash(m.v.slice(0, m.a)), s = squash(m.v.slice(m.b)); if (!(v.endsWith(s) && (v.startsWith(p) || v.startsWith('ans' + p) || (act.typed && v.startsWith(p.slice(0, -1)))))) bad.push(['text', 'what was around the caret changed: was ' + JSON.stringify([m.v, m.a, m.b]) + ', is ' + JSON.stringify(z.v)]); }
    }
    if (act.kind === 'text' && z.v !== act.want && squash(z.v) !== squash(act.want)) bad.push(['text', act.why + ': should be ' + JSON.stringify(act.want) + ', is ' + JSON.stringify(z.v)]);
  }
  return bad;
}
module.exports = { look, judge, squash, count, lost, sleep };
