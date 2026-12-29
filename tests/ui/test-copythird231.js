// QCalc 2.3.1 (fix/copy-5-231, CP-1): the answer of 1 ÷ 3 is copied as a number, 0.333333333333333, as until 2.3.0. With the fraction told beside it (D-196) "1/3 ≈ 0.333333333333333" was copied: no number
// for a spreadsheet, and refused when it was pasted into QCalc.
//   CT01 "Copy result" of the menu of a line: 1/7, 2 ÷ 3, −1/3; what was copied as two forms before is as before     CT02 the lines selected, copied     CT03 "View in full" of what is typed
//   CT04 pasted into the field and worked out: the number     CT-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-copythird231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  for (const [lang, nf, d] of [['ja', 'dot', (t) => t], ['de', 'comma', (t) => t.replace(/\./g, ',')]]) {
    const H = await open(b, BASE, C, { lang, numfmt: nf }), p = H.page, res = lang === 'ja' ? '結果をコピー' : 'Ergebnis kopieren';
    await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__c = t; return Promise.resolve(); } } }));
    const field = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(400); };
    const calc = async (t) => { const n = await p.evaluate(() => document.querySelectorAll('#history > .h-item').length); await field(t); await p.keyboard.press('Enter'); for (let i = 0; i < 80 && await p.evaluate(() => document.querySelectorAll('#history > .h-item').length) <= n; i++) await sleep(100); await sleep(400); };
    const tap = (re) => p.evaluate(async (re) => { window.__c = null; const x = Array.from(document.querySelectorAll('#sheet.open button, .panel.open button')).find((y) => y.getClientRects().length && new RegExp(re).test(y.textContent.trim())); if (!x) return 'no button'; x.click(); await new Promise((r) => setTimeout(r, 400)); return window.__c; }, re);
    const copied = async () => { await p.evaluate(async () => { Array.from(document.querySelectorAll('#history > .h-item')).pop().querySelector('.h-more').click(); await new Promise((r) => setTimeout(r, 500)); }); return tap('^' + res + '$'); };
    const want = [['1/7', '0.142857142857143'], ['2 ÷ 3', '0.666666666666667'], ['−1/3', '−0.333333333333333'], ['1/3 + 1/4', '7/12 ≈ 0.583333333333333'], ['2/6', '1/3 ≈ 0.333333333333333'], ['10/4', '5/2 = 2.5'], ['1.0/3', '0.333333333333333'], ['1/8', '0.125']], got = [];
    for (const [t] of want) { await calc(d(t)); got.push(await copied()); }
    C.check('CT01', lang + ': copied from the menu', want.every((x, i) => got[i] === d(x[1])), got);
    // (as a person reads it: 1/7 ≈ 0.142857142857143, not 1/7 = 1/7 ≈ …)
    const line = await p.evaluate(async (sel) => { Array.from(document.querySelectorAll('#history > .h-item'))[0].querySelector('.h-more').click(); await new Promise((r) => setTimeout(r, 500)); Array.from(document.querySelectorAll('#sheet.open button')).find((y) => new RegExp(sel).test(y.textContent)).click(); await new Promise((r) => setTimeout(r, 700)); window.__c = null; const x = Array.from(document.querySelectorAll('button')).find((y) => y.getClientRects().length && /^(コピー|Kopieren)$/.test((y.textContent.trim() || y.getAttribute('aria-label') || ''))); if (!x) return Array.from(document.querySelectorAll('button')).filter((y) => y.getClientRects().length).map((y) => y.textContent.trim()).slice(-60).join('|'); x.click(); await new Promise((r) => setTimeout(r, 400)); return window.__c; }, '^(選ぶ|Auswählen)');
    C.check('CT02', lang + ': a line selected, copied', line === d('1/7 ≈ 0.142857142857143'), line);
    await p.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); }); await sleep(500);
    await field('5/7'); await sleep(1500); await p.evaluate(() => document.getElementById('wholebtn').click()); await sleep(900); const w = await tap('^' + res + '$');
    C.check('CT03', lang + ': "View in full" of what is typed', w === d('0.714285714285714'), w);
    await p.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); }); await sleep(500);
    await calc(got[0] + ' * 7'); const seven = await p.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).pop()._h.result);
    C.check('CT04', lang + ': pasted, times 7', Math.abs(Number(seven) - 1) < 1e-12, seven);
    await H.ctx.close();
  }
  C.check('CT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
