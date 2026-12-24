// What a line gives the next one, on the screen (2.3.0, fix/screen-230): NG-728, NG-729, NG-734, NG-735, NG-737.
//   KV01 5 ± 0.1: ans × 3 and #1 × 3 have the width, and after the line is edited and = pressed too (1.4 of 1.414±0.036 was taken); KV02 M+ twice keeps it
//   KV03 ¬0 ∨ 0, 1 (true): ans × 3 and #n × 3 are 3, not the line before it; KV04 f(x) := ∫ x² dx: f(2) = 8/3 + C, f(3) − f(1) = 26/3
//   KV05 f(x) := 1 + integrate(cos(x)) is kept; KV06 [3, m*0.5] kept with "." and worked out again with the decimal comma is [3  500 mm]
//   KV08 0.1 to hex: #1 × 3 is 0.3 (it was refused, no digit is sure), and ans × 3 after an edit; M+ takes 0.1
//   KV07 no error of the page
// Usage: node tests/ui/test-keptvalues230.js [<url>]
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/', C = counter();
// steps: a text and =; {key}: a key pressed; {edit: n}: the line n put into the field and = pressed ("also the lines below")
const run = async (steps) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), X = () => document.getElementById('expr'), text = (e) => (e ? e.textContent.replace(/[\s\u00a0\u202f\u2009]+/g, ' ').trim() : '');
  const rows = () => Array.from(document.querySelectorAll('#history .h-item')), until = async (f, ms) => { for (const t = performance.now(); performance.now() - t < ms;) { const v = f(); if (v) return v; await wait(8); } return null; };
  const type = (t) => { const x = X(); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
  const key = (k) => Array.from(document.querySelectorAll('button.key')).find((b) => b.textContent.trim() === k).click();
  const press = (e) => { for (const [k, K] of [['pointerdown', PointerEvent], ['pointerup', PointerEvent], ['click', MouseEvent]]) { const q = e.getBoundingClientRect(); e.dispatchEvent(new K(k, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', button: 0, clientX: q.x + 5, clientY: q.y + 5 })); } };
  const out = [], say = (r) => text(r.querySelector('.h-res'));
  for (const s of steps) {
    if (typeof s === 'string') { const n = rows().length, m = document.getElementById('msg'); type(s); key('='); await until(() => rows().length > n || (/\berror\b/.test(m.className) && text(m)), 20000); out.push(rows().length > n ? say(rows().pop()) : 'no: ' + text(m)); await wait(80); } else if (s.mem) {
      for (const t of s.mem) { const was = localStorage.getItem('qalc.memory'); type(t); key('M+'); await until(() => localStorage.getItem('qalc.memory') !== was, 8000); await wait(60); }
      out.push(text(document.getElementById('mem-val')));
    } else {
      type(''); const r = rows()[s.edit - 1]; press(r.querySelector('.h-more')); (await until(() => Array.from(document.querySelectorAll('#sheet button')).find((b) => /^(Edit expression|Ausdruck bearbeiten)$/.test(text(b))), 5000)).click();
      await until(() => document.querySelector('.h-item.editing'), 5000); out.push(X().value); key('=');
      await until(() => { const b = document.querySelector('.h-item.editing') && document.querySelector('#sheet.open button'); if (b) b.click(); return !document.querySelector('.h-item.editing'); }, 10000); await wait(700); out.push(rows().map(say).join(' ; '));
    }
  }
  return out;
};
(async () => {
  const b = await chromium.launch(), S = { natural: false, auto_rates: false, numfmt: 'dot', math_view: false, memkeys: true, angle: 'rad' };
  const of = async (steps, o) => { const H = await open(b, BASE, C, Object.assign({ lang: 'en', store: { settings: S } }, o || {})), r = await H.page.evaluate(run, steps); await H.ctx.close(); return r; };
  const is = (id, name, got, want) => C.check(id, name, JSON.stringify(got) === JSON.stringify(want), { got, want });
  is('KV01', 'the width of 5 ± 0.1', await of(['5 ± 0.1', 'ans × 3', '#1 × 3', { edit: 1 }]), ['≈ 5±0.1', '≈ 15±0.3', '≈ 15±0.3', '5 ± 0.1', '≈ 5±0.1 ; ≈ 15±0.3 ; ≈ 15±0.3']);
  is('KV01b', 'the width of √(2 ± 0.1), edited', (await of(['sqrt(2 ± 0.1)', '#1 × 3', { edit: 1 }])).slice(-1), ['≈ 1.414±0.036 ; ≈ 4.24±0.11']);
  is('KV02', 'M+ of 5 ± 0.1 and of 3', await of([{ mem: ['5 ± 0.1', '3'] }]), ['M = 8.00±0.10']);
  is('KV03', '1 (true) as ans and as #n', await of(['45', '¬0 ∨ 0', 'ans × 3', '#2 × 3']), ['= 45', '1 (true)', '= 3', '= 3']);
  is('KV04', 'f(2) of ∫ x² dx', (await of(['f(x) := ∫x² dx', 'f(2)', 'f(3) − f(1)'])).slice(1).map((t) => t.split('≈')[0].trim()), ['= 8/3 + C', '= 26/3']);
  is('KV05', '1 + integrate(cos(x)) in a definition', (await of(['f(x) := 1 + integrate(cos(x))']))[0].startsWith('no:'), false);
  const row = [{ n: 1, expr: '[3, m*0.5]', result: '[3  (500 mm)]', input: '[3, (500 mm)]', approx: false, base: 10, angle: 'rad', msgs: [], t: 1 }];
  is('KV06', '[3, m*0.5] with the decimal comma', (await of([{ edit: 1 }], { store: { settings: Object.assign({}, S, { numfmt: 'comma' }), history: row, histno: 1 } })).slice(-1), ['= [3 (500 mm)]']);
  is('KV08', '0.1 to hex', (await of(['0.1 to hex', '#1 × 3', 'ans × 2', { edit: 1 }, { mem: ['0.1 to hex'] }])).slice(1).map((t) => t.replace('0.1 to hex', '')), ['= 0.3', '= 3/5 = 0.6', '', '≈ 0x0.19999999999A ; = 0.3 ; = 0.6', 'M = 0.1']);
  await b.close();
  C.check('KV07', 'no error of the page', !C.errors.length, C.errors.slice(0, 3));
  C.done();
})();
