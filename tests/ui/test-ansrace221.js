// ans while a line edited is worked out again, or Undo of it is pressed (2.2.1, fix/ans-race-221, NG-736): what is calculated at once after the edit is ans of the next line.
// 5, ans × 3, ans + 1; 5 edited to 6 with the lines below: 100 + 1 pressed meanwhile was 101 and the next ans × 1 was 19 (the line before), with no word, also in 2.2.0.
//   AR01 100 + 1 at once after the edit, then ans × 1 = 101; AR02 ans + 1 at once goes on from the line below as it is worked out again (20), AR02b #3 + 1 too;
//   AR03 the edit taken back (Undo) while a long calculation is worked out: ans × 1 is its answer; AR04 no error of the page
// Usage: node tests/ui/test-ansrace221.js [<url>]
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/';
const C = counter(), LONG = 'sum(1/x^3, 1, 60000, x)';
// kind: what is pressed ('' = the expression at once, 'undo': the expression, then Undo of the edit)
const run = async ([expr, kind]) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), X = () => document.getElementById('expr'), text = (e) => (e ? e.textContent.replace(/[\s\u00a0\u202f\u2009]+/g, ' ').trim() : '');
  const rows = () => Array.from(document.querySelectorAll('#history .h-item')), until = async (f, ms) => { for (const t = performance.now(); performance.now() - t < ms;) { const v = f(); if (v) return v; await wait(4); } return null; };
  const type = (t) => { const x = X(); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
  const eq = () => Array.from(document.querySelectorAll('button.key')).find((b) => b.textContent.trim() === '=').click();
  const press = (e) => { for (const [k, K] of [['pointerdown', PointerEvent], ['pointerup', PointerEvent], ['click', MouseEvent]]) { const q = e.getBoundingClientRect(); e.dispatchEvent(new K(k, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', button: 0, clientX: q.x + 5, clientY: q.y + 5 })); } };
  const equals = async (t, meanwhile) => { const n = rows().length; type(t); eq(); if (meanwhile) await meanwhile(); await until(() => rows().length > n, 30000); return text(rows().pop().querySelector('.h-res')); };
  const seen = []; for (const t of ['5', 'ans × 3', 'ans + 1']) { seen.push(await equals(t)); await wait(60); }
  type(''); press(rows()[0].querySelector('.h-more'));
  (await until(() => Array.from(document.querySelectorAll('#sheet button')).find((b) => text(b) === 'Edit expression'), 5000)).click();
  await until(() => document.querySelector('.h-item.editing'), 5000); type('6'); eq();
  (await until(() => (document.querySelector('.h-item.editing') ? document.querySelector('#sheet.open button') : null), 10000)).click(); // ("Also the 2 lines below")
  await until(() => !document.querySelector('.h-item.editing'), 10000);
  let got;
  if (kind === 'undo') {
    const undo = await until(() => Array.from(document.querySelectorAll('#toast.show button')).find((b) => /Undo/.test(text(b))), 10000);
    got = await equals(expr, async () => { await wait(40); undo.click(); });
  } else if (kind === 'mem') {
    type(expr); Array.from(document.querySelectorAll('button.key')).find((b) => b.textContent.trim() === 'M+').click();
    got = await until(() => (/=/.test(text(document.getElementById('mem-val'))) ? text(document.getElementById('mem-val')) : ''), 10000); type('');
  } else got = await equals(expr);
  await wait(500);
  return { seen, got, next: await equals('ans × 1'), all: rows().map((r) => text(r.querySelector('.h-res'))) };
};
(async () => {
  const b = await chromium.launch(), of = async (a) => { const H = await open(b, BASE, C, { lang: 'en', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', math_view: false, memkeys: true } } }), r = await H.page.evaluate(run, a); await H.ctx.close(); return r; };
  const one = await of(['100 + 1', '']); C.check('AR01', '100 + 1 at once after an edit, then ans × 1', one.got === '= 101' && one.next === '= 101', one);
  const two = await of(['ans + 1', '']); C.check('AR02', 'ans + 1 at once after an edit', two.got === '= 20' && two.next === '= 20', two);
  const ref = await of(['#3 + 1', '']); C.check('AR02b', '#3 + 1 at once after an edit', ref.got === '= 20' && ref.next === '= 20', ref);
  const mem = await of(['#3', 'mem']); C.check('AR05', 'M+ of #3 at once after an edit', mem.got === 'M = 19', mem);
  const three = await of([LONG, 'undo']); C.check('AR03', 'Undo while a long calculation is worked out', three.got === three.next && /1\.2020/.test(three.got.replace(/ /g, '')), three);
  await b.close();
  C.check('AR04', 'no error of the page', !C.errors.length, C.errors.slice(0, 3));
  C.done();
})();
