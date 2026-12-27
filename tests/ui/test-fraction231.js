// (2.3.1, D-196, the owner 12-27) 1 ÷ 3 is told with its fraction, 1/3 ≈ 0.333…, as 2/6 and 1/3 + 1/4 were. In every place it has to be what 2 ÷ 6 is there: the same number, whose fraction was never left out.
//   FR01 the line and the preview      FR02 what must stay: a decimal that ends, a decimal typed, 10/3, units, five digits below
//   FR03 "Always exact", decimals only, fractions only, base 2      FR04 the next calculation: #n, ans, the value kept      FR05 edited in place, 30 digits
//   FR06 copied, read aloud, the CSV of the history      FR07 the textbook input, the decimal comma
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fraction231.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter('FR');
const type = (H, v) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
const of = (h) => [h.result, h.approx, h.input];
(async () => {
  const b = await chromium.launch();
  const at = (settings, more) => open(b, BASE, C, Object.assign({ settings: Object.assign({ angle: 'rad' }, settings) }, more));
  {
    const H = await at({ natural: false }), p = H.page;
    for (const [t, w] of [['1÷3', '1/3 ≈ 0.333333333333333'], ['1/3', '1/3 ≈ 0.333333333333333'], ['2/6', '1/3 ≈ 0.333333333333333'], ['−1/3', '−1/3 ≈ −0.333333333333333'], ['5/7', '5/7 ≈ 0.714285714285714'], ['1/3/5', '1/15 ≈ 0.0666666666666667']]) { const r = await H.calc(t); C.check('FR01', t + ' = ' + w, r.result === w && !r.approx, r); }
    for (const [t, w] of [['10÷4', '5/2 = 2.5'], ['1/4', '0.25'], ['1.0÷3', '0.333333333333333'], ['2.5÷1.5', '1.66666666666667'], ['10/3', '3 + 1/3 ≈ 3.33333333333333'], ['1/12345', '0.0000810044552450385'], ['1 m ÷ 3', '333.333333333333 mm']]) { const r = await H.calc(t); C.check('FR02', t + ' stays ' + w, r.result === w, r); }
    await type(H, '2/7'); await sleep(1500); const pre = await p.evaluate(() => document.getElementById('preview').innerText.replace(/\s/g, '')); C.check('FR01', 'the preview of 2/7', /2over7≈0\.285714285714286/.test(pre), pre);
    await H.calc('1÷3'); const n = (await H.lines()).pop().n;
    for (const [t, w] of [['ans × 3', '1'], ['#' + n + ' × 3', '1'], ['#' + n + ' − 1/3', '0'], ['#' + n + ' ÷ 3', '1/9 ≈ 0.111111111111111']]) { const r = await H.calc(t); C.check('FR04', t + ' = ' + w, r.result === w, r); }
    C.check('FR04', 'the value kept is the exact one', (await H.lines()).filter((h) => h.n === n).every((h) => h.input === '1/3'), await H.lines().then((l) => l.map((h) => h.input)));
    C.check('FR06', 'read aloud with its fraction', /1\/3/.test(await H.calc('1÷3').then(() => p.evaluate(() => document.getElementById('status').textContent))), 0);
    await H.ctx.close();
  }
  {
    const E = await at({ natural: true }, {}), p = E.page; await E.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
    await E.calc('2÷6'); await E.calc('1÷3'); const got = [];
    const menu = async (i, key) => { await p.evaluate((i) => document.querySelectorAll('.h-item')[i].querySelector('.h-more').click(), i); await sleep(600); await p.evaluate((k) => document.querySelector('#sheet.open button[data-key="' + k + '"]').click(), key); await sleep(900); };
    for (const i of [0, 1]) { const o = []; for (const k of ['copy-res', 'copy-tex']) { await menu(i, k); o.push(await p.evaluate(() => navigator.clipboard.readText())); } await menu(i, 'digits'); await p.evaluate(() => document.querySelector('#sheet.open button[data-key="30"]').click()); await sleep(2500); o.push(await p.evaluate(() => document.querySelector('#sheet.open').innerText.replace(/[\s\u200b]/g, '').slice(0, 80))); await p.evaluate(() => window.qalcBack()); await sleep(500); got.push(o); }
    // ((CP-1) copied it is the number alone, as until 2.3.0: "1/3 ≈ 0.333…" is no number for a spreadsheet, and QCalc refused it when it was pasted back. It was to be as 2 ÷ 6 is, whose 1/3 is not what was typed)
    C.check('FR06', 'copied: the number; 2 ÷ 6, whose fraction is worked out: both forms, as in 2.3.0', got[1][0] === '0.333333333333333' && got[0][0] === '1/3 ≈ 0.333333333333333', got);
    C.check('FR05', '30 digits: as 2 ÷ 6', got[0][2] === got[1][2] && got[1][2].includes('1/3'), [got[0][2], got[1][2]]);
    // edited in place: 2 ÷ 6 to 3 ÷ 7
    await menu(0, 'edit'); await type(E, '3÷7'); await sleep(900); await p.evaluate(() => document.querySelector('#grid .key.eq').click()); await sleep(2500);
    const l = await E.lines(); C.check('FR05', 'edited in place to 3 ÷ 7', l[0].result === '3/7 ≈ 0.428571428571429' && !l[0].approx, of(l[0]));
    await E.ctx.close();
  }
  for (const [set, w] of [[{ approx: 'exact' }, '1/3'], [{ fraction: 'fraction' }, '1/3'], [{ fraction: 'decimal' }, '0.333333333333333'], [{ approx: 'approx' }, '0.333333333333333'], [{ base: 2 }, '0000.01010101010101010101010101010101010101010101010101']]) {
    const S = await at(Object.assign({ natural: false }, set)), r = await S.calc('1÷3'); C.check('FR03', JSON.stringify(set) + ': ' + w, r.result === w, r); await S.ctx.close();
  }
  {
    const G = await at({ natural: false, numfmt: 'comma' }), r = await G.calc('1÷3'), s = await G.calc('1,0÷3'); C.check('FR07', 'a decimal comma', r.result === '1/3 ≈ 0.333333333333333' && s.result === '0.333333333333333', [r.result, s.result]); await G.ctx.close();
    const M = await at({ natural: true, textbook: true }), p = M.page; await sleep(1500);
    await p.evaluate(() => { const m = document.getElementById('mlfield'); m.focus(); m.setValue('\\frac{1}{3}'); m.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(900); await p.evaluate(() => document.querySelector('#grid .key.eq').click());
    for (let i = 0; i < 60 && !(await M.lines()).length; i++) await sleep(250); // (a busy computer: the line is there after more than 2 s)
    const l = await M.lines(); C.check('FR07', 'the fraction of the textbook input', l.length === 1 && l[0].result === '1/3 ≈ 0.333333333333333', l.map((h) => [h.expr, h.result])); await M.ctx.close();
  }
  C.check('FR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
