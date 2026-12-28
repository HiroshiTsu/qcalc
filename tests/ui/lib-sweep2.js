// The parts of tests/ui/test-sweep2-221.js (F-2 of handoff/plan/refactor-prevention-221.md, QCalc実装3): not a test by itself.
// What a tool shows and what goes on to the next calculation, read from the page the same way whatever the settings.
const lib = require('./lib-invariants.js');

// ---- in the page: window.__sw
function inPage() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const top = () => Array.from(document.querySelectorAll('.panel.open')).pop();
  const seen = (x) => !!x && !!x.offsetParent;
  const sheet = () => document.querySelector('#sheet.open');
  const unsheet = async () => { for (let i = 0; i < 6 && sheet(); i++) { window.qalcBack(); await wait(40); } };
  const back = async () => { await unsheet(); for (let i = 0; i < 12 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(40); } };
  // (what f() gives settle while there is nothing to read yet: never the same twice, so that it goes on waiting)
  let notYets = 0;
  const notYet = () => 'not yet ' + (++notYets);
  // f() until it stays the same (and nothing is being worked out: dimmed, or a text that ends in "…")
  const settle = async (f, ms) => {
    let t = null, same = 0;
    for (let i = 0; i < (ms || 20000) / 60; i++) {
      await wait(60);
      const p = top(), busy = p && Array.from(p.querySelectorAll('.tool-out, .geo-out, .it-out')).some((o) => o.inert), u = busy ? null : JSON.stringify(f());
      if (u !== null && u === t && !/…"/.test(u)) { if (++same >= 4) return JSON.parse(u); } else same = 0;
      t = u;
    }
    return { unsettled: t };
  };
  const text = (x) => (x ? x.textContent.trim() : '');
  const rowsOf = (p) => Array.from(p.querySelectorAll('.geo-row')).filter((r) => r.closest('.tool-out, .geo-out') || r.closest('.panel-body'));
  const read = () => {
    const p = top();
    if (!p) return null;
    return { rows: rowsOf(p).map((r) => [text(r.querySelector('.geo-name') && r.querySelector('.geo-name').firstChild), text(r.querySelector('.geo-val'))]), msg: Array.from(p.querySelectorAll('.geo-msg')).map(text).join(' ').trim(), table: Array.from(p.querySelectorAll('.tool-table tr')).slice(0, 6).map((r) => Array.from(r.cells).map(text)) };
  };
  const lines = () => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); };
  // a tap on b: the sheet it opens, "Keep it in the history": the line that comes (null: no such button)
  const keep = async (b) => {
    await unsheet();
    const n0 = lines().length ? lines().pop().n : 0;
    b.click();
    let k = null;
    for (let i = 0; i < 80 && !k; i++) { await wait(25); const s = sheet(); if (s) { k = s.querySelector('button[data-key="keep"]'); if (!k) { await unsheet(); return null; } } }
    if (!k) return null;
    k.click();
    for (let i = 0; i < 400; i++) { await wait(25); const h = lines().pop(); if (h && h.n !== n0) return { n: h.n, expr: h.expr, result: h.result, input: h.input, base: h.base }; }
    return { none: true };
  };
  const set = (x, v) => { x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); };
  const tool = async (id) => {
    await back();
    window.qalcOpen('tools');
    for (let i = 0; i < 60; i++) { await wait(30); const r = top() && top().querySelector('.tool-row[data-tool="' + id + '"]'); if (r) { r.click(); break; } }
    for (let i = 0; i < 100; i++) { await wait(30); const p = top(); if (p && !p.querySelector('.tool-row[data-tool]')) return true; }
    return false;
  };
  // every row that can be kept: [name, the line]
  const keepRows = async (max) => {
    // (a row that is a button, or the two values of a row each a button: the quartiles)
    const all = () => { const p = top(); return p ? Array.from(p.querySelectorAll('button.geo-row, button.stat-v2')).filter(seen) : []; };
    const out = [], n = all().length;
    for (let i = 0; i < Math.min(n, max || 99); i++) { const r = all()[i]; if (!r) continue; const name = text(r).slice(0, 24), l = await keep(r); if (l) out.push([name.replace(/[-−\d.,\s\u202f]+$/, ''), l]); }
    return out;
  };
  // the field given a text (in the number format of now): the expression the engine is asked for it
  const asked = async (t) => {
    await back();
    const x = document.getElementById('expr'), n0 = window.__asks.length;
    x.focus(); set(x, t);
    for (let i = 0; i < 80; i++) { await wait(40); const a = window.__asks.slice(n0).filter((r) => r.cmd === 'calc' && (t[0] !== '[' || (r.expr[0] === '[' && r.expr.endsWith(']')))); if (a.length) { set(x, ''); return a[0].expr; } } // (a list: not a late question of the tool just closed, nor the second one of the list before it, for its unit: [(2.8*L)] to L, US-1)
    set(x, '');
    return null;
  };
  const key = (l) => { const k = Array.from(document.querySelectorAll('#grid .key, #memrow .key, #memrow button')).find((b) => b.textContent.trim() === l); if (k) k.click(); return !!k; }; // text-ok: the labels of the keys read the same in every language
  // t as a line of the calculator: the line, and what the engine was asked for it ("=" once more when it was busy)
  const line = async (t) => {
    const x = document.getElementById('expr'), last = () => (lines().length ? lines().pop().n : 0), l0 = last(), asks = window.__asks || [], n0 = asks.length;
    for (let j = 0; j < 4 && last() === l0; j++) { set(x, t); await wait(60); key('='); for (let i = 0; i < 80 && last() === l0; i++) await wait(50); }
    const a = asks.slice(n0).filter((r) => r.cmd === 'calc' && r.store).pop();
    return last() === l0 ? null : { h: lines().pop(), asked: a ? a.expr : null };
  };
  window.__sw = { notYet, line, wait, top, seen, sheet, unsheet, back, settle, text, rowsOf, read, lines, keep, set, tool, keepRows, asked, key };
}

// ---- in node
const FORMATS = { dot: { dec: '.', group: ',' }, comma: { dec: ',', group: '.' }, space: { dec: ',', group: '[ \u202f\u2009\u00a0]' } };
// a text shown → the same with "." and no groups (the arguments parted by ",")
function plain(t, nf) {
  const F = FORMATS[nf];
  t = String(t).replace(new RegExp('(\\d)' + (F.group === '.' ? '\\.' : F.group) + '(?=\\d{3}(?!\\d))', 'g'), '$1').replace(/(\d)[\u202f\u2009](?=\d)/g, '$1');
  if (F.dec === ',') t = t.replace(/(\d),(?=\d)/g, '$1.').replace(/;/g, ',');
  return t.replace(/−/g, '-').replace(/[\s\u202f\u2009\u00a0]+/g, ' ').trim();
}
// a text typed with "." → as it is typed in the number format
const typed = (t, nf) => (nf === 'dot' ? t : String(t).replace(/,/g, ';').replace(/(\d)\.(?=\d)/g, '$1,'));
const NUM = /-?\d+(?:\.\d+)?(?:(?: ?[×*] ?10\^|[eE])\(?-?\d+\)?)?/g;
const numOf = (s) => Number(s.replace(/ ?[×*] ?10\^\(?(-?\d+)\)?/, 'e$1'));
// two texts shown: '' the same; 'digits' the same numbers, one with fewer digits; else what is different
function compare(a, b) {
  if (a === b) return '';
  const na = a.match(NUM) || [], nb = b.match(NUM) || [];
  if (a.replace(NUM, '#') !== b.replace(NUM, '#') || na.length !== nb.length) return 'text';
  const unit = (s) => { const m = /^-?\d+(?:\.(\d+))?/.exec(s), e = numOf(s) && /10\^|e/i.test(s) ? Math.round(Math.log10(Math.abs(numOf(s) / Number(m[0])))) : 0; return Math.pow(10, e - (m[1] ? m[1].length : 0)); };
  for (let i = 0; i < na.length; i++) { const x = numOf(na[i]), y = numOf(nb[i]); if (Math.abs(x - y) > 0.5000001 * Math.max(unit(na[i]), unit(nb[i])) + 1e-12 * Math.abs(x)) return 'value'; }
  return 'digits';
}
// the value of a text of the engine's, whatever the display: by the server's own engine, with nothing of the settings but the angle
const values = new Map();
async function valueOf(BASE, expr, angle) {
  if (expr === null || expr === undefined || expr === '') return null;
  const key = angle + '|' + expr;
  if (!values.has(key)) values.set(key, lib.engine(BASE, { cmd: 'calc', expr, opts: { angle, approx: 'approx', precision: 15, max_decimals: -1, base: 10, fraction: 'decimal', notation: 'auto', units: 'base', mixed_units: false, complex: 'rect', grouping: false }, timeout: 8000 }).then((r) => (r && r.ok && r.result !== undefined ? String(r.result).replace(/−/g, '-').replace(/[\u202f\u2009\u00a0]/g, ' ') : 'none: ' + String((r && r.error) || ''))));
  return values.get(key);
}
// (an approximate value with its ±: the same value within it, when the digits are those of a value worked out in full: 0.142857142857143±5E-16
// and 1/7; not 255.5±0.05 and 255.5)
const sameValue = (a, b) => {
  if (a === b) return true;
  if (a === null || b === null) return false;
  const full = (t) => { const m = /^(-?[\d.]+(?:E-?\d+)?)±([\d.]+(?:E-?\d+)?)(.*)$/.exec(t); return m && Number(m[2]) <= 1e-12 * Math.abs(Number(m[1])) ? m[1] + m[3] : t; };
  a = full(a); b = full(b);
  const na = a.match(NUM) || [], nb = b.match(NUM) || [];
  return a.replace(NUM, '#') === b.replace(NUM, '#') && na.length === nb.length && na.every((x, i) => { const p = numOf(x), q = numOf(nb[i]); return Math.abs(p - q) <= 1e-9 * Math.max(Math.abs(p), Math.abs(q)) + 1e-300; });
};
module.exports = Object.assign({}, lib, { inPage, plain, typed, compare, valueOf, sameValue, FORMATS });
