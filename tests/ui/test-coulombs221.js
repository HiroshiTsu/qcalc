// The C of an answer on the screen: coulombs or the constant of an integral (2.2.1, fix/coulomb-c-221, NG-738, NG-739).
//   CO01 (4/3) C, √2 C: #1 × 3 V and ans × 3 V are joules (they were 4C V, a letter, with #1); CO02 M+ and MR of (4/3) C
//   CO03 ∫ x² dx: #1 × 3 and #n of ans + 1 keep the constant, C and not coulombs, and so does M+; CO04 f(x) := ∫ x² dx: f(x) (it was +∞), f(3); CO05 no error of the page
// Usage: node tests/ui/test-coulombs221.js [<url>]
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/', C = counter();
const run = async (steps) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), X = () => document.getElementById('expr'), text = (e) => (e ? e.textContent.replace(/[\s\u00a0\u202f\u2009]+/g, ' ').trim() : '');
  const rows = () => Array.from(document.querySelectorAll('#history .h-item')), until = async (f, ms) => { for (const t = performance.now(); performance.now() - t < ms;) { const v = f(); if (v) return v; await wait(8); } return null; };
  const type = (t) => { const x = X(); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
  const key = (k) => Array.from(document.querySelectorAll('button.key')).find((b) => b.textContent.trim() === k).click(), out = [];
  for (const s of steps) {
    if (s.mem) { type(s.mem); key('M+'); await until(() => /=|≈/.test(text(document.getElementById('mem-val'))), 15000); out.push(text(document.getElementById('mem-val'))); type(''); key('MR'); await wait(100); continue; }
    const n = rows().length, m = document.getElementById('msg'); type(s.replace('MR', X().value)); key('=');
    await until(() => rows().length > n || (/\berror\b/.test(m.className) && text(m)), 20000); out.push(rows().length > n ? text(rows().pop().querySelector('.h-res')).split(' {')[0] : 'no: ' + text(m)); await wait(120);
  }
  return out;
};
(async () => {
  const b = await chromium.launch(), S = { natural: false, auto_rates: false, numfmt: 'dot', math_view: false, memkeys: true, angle: 'rad' };
  const is = async (id, name, steps, want) => { const H = await open(b, BASE, C, { lang: 'en', store: { settings: S } }), got = await H.page.evaluate(run, steps); await H.ctx.close(); C.check(id, name, JSON.stringify(got.slice(-want.length)) === JSON.stringify(want), { got, want }); };
  await is('CO01', '(4/3) C as #1 and as ans', ['(4/3) C', '#1 × 3 V', '(4/3) C', 'ans × 3 V'], ['= 4 J', '≈ 1.333 333 333 333 33 C', '= 4 J']);
  await is('CO01b', '√2 C as #1', ['sqrt(2) C', '#1 × 1 V'], ['≈ 1.414 213 562 373 1 J']);
  await is('CO02', '(4/3) C in the memory', [{ mem: '(4/3) C' }, 'MR × 3 V'], ['M = (4/3) C', '= 4 J']);
  await is('CO03', '∫ x² dx as #1, and after ans', ['∫x² dx', '#1 × 3', 'ans + 1', '#3 × 1'], ['= x³ / 3 + C', '= x³ + 3C', '= x³ + 3C + 1', '= x³ + 3C + 1']);
  await is('CO03b', '∫ x² dx in the memory', [{ mem: '∫x² dx' }, 'MR × 3'], ['M = x³ / 3 + C', '= x³ + 3C']);
  await is('CO04', 'f(x) := ∫ x² dx', ['f(x) := ∫x² dx', 'f(x)', 'f(3)'], ['= x³ / 3 + C', '= 9 + C']);
  await b.close();
  C.check('CO05', 'no error of the page', !C.errors.length, C.errors.slice(0, 3));
  C.done();
})();
