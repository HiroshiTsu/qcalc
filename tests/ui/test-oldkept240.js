// QCalc 2.4.0: what 2.3 kept without the parts that are new in 2.4 (tests/refactor/old-kept-221.json).
//   OK01 an expression being typed that was kept with no place of the caret (qalc.draftat is new): it is there, and a digit goes on at its end   OK02 with the place: a digit goes there
//   OK03 a place that is none (after the end, not a number): at the end   OK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-oldkept240.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  const typed = async (store) => {
    const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740, store }), p = H.page;
    await p.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '9'); k.click(); }); await sleep(300);
    const v = await p.evaluate(() => document.getElementById('expr').value); await H.ctx.close(); return v;
  };
  const old = await typed({ draft: '12+34' }), at = await typed({ draft: '12+34', draftat: 2 }), none = [await typed({ draft: '12+34', draftat: 99 }), await typed({ draft: '12+34', draftat: 'x' })];
  C.check('OK01', 'kept by 2.3', old === '12+349', old); C.check('OK02', 'kept by 2.4', at === '129+34', at); C.check('OK03', 'a place that is none', none.join() === '12+349,12+349', none);
  C.check('OK--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
