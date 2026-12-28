// QCalc 2.3.1 (fix/cur-231): two of the 148 currencies whose code is a name of the calculator too.
//   MY01 (CU-1) 100 USD to NPR, the Nepalese rupee (nPr is the permutations): converted, as in 2.3.0
//   MY02 (CU-2) AWG, the Aruban florin (and the wire gauge): 100 AWG to JPY, and #n of 12.5 USD to AWG times 1000 is money (it was 588,943 cmils)
//   MY03 the converter: AWG and NPR both ways
//   MY04 the gauge and the permutations as before: AWG(12), 5 nPr 2, 5 to nPr; 12 AWG is stopped, a function without its value (LO-1; it was 12, and the AWG was dropped)
//   MY-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-money148-231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('MY');
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE + '?pro=all', C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' }, conv: { kind: 'Currency', a: 'USD', b: 'JPY', va: '3' } } }), p = H.page;
  const npr = await H.calc('100 USD to NPR'); C.check('MY01', 'dollars to Nepalese rupees', /^NPR \d{5}/.test(npr.result || ''), npr);
  const awg = await H.calc('100 AWG to JPY'), into = await H.calc('12.5 USD to AWG'), more = await H.calc('#3 × 1000 to USD');
  C.check('MY02', 'Aruban florins', /^¥\d{4}/.test(awg.result || '') && /^AWG 22\.\d+$/.test(into.result || '') && /^\$12\d{3}/.test(more.result || ''), [awg.result, into.result, more.result]);
  const g = await H.calc('AWG(12)'), w = await H.calc('12 AWG'), n = await H.calc('5 nPr 2'), t = await H.calc('5 to nPr');
  C.check('MY04', 'the gauge and the permutations', /cmils$/.test(g.result || '') && w.result == null && /A value is missing at “AWG”/.test(w.msg || '') && n.result === '20' && !t.added, [g.result, w, n.result, t]);
  await H.tool('convert'); await sleep(1500);
  const got = [];
  for (const [x, y] of [['AWG', 'JPY'], ['USD', 'AWG'], ['NPR', 'JPY'], ['USD', 'NPR'], ['AWG', 'NPR']]) {
    await p.evaluate(([x, y]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), S = P.querySelectorAll('.conv-row select'), I = P.querySelectorAll('.conv-row input'); for (const [s, v] of [[S[0], x], [S[1], y]]) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } I[0].value = '100'; I[1].value = ''; I[0].dispatchEvent(new Event('input', { bubbles: true })); }, [x, y]);
    let v = '';
    for (let i = 0; i < 80 && !v; i++) { await sleep(150); v = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.conv-row input')[1].value); }
    got.push([x, y, v]);
  }
  C.check('MY03', 'the converter', got.every((q) => Number(q[2]) > 10), got); // num-ok: approx
  C.check('MY--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
