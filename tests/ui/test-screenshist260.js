// (2.6.0, fix/screens-hist-260) what the review of the screens found in the history, the CAD and AR tools and the graphs (handoff/next-260/SCREENS.md 12, 02, 08, 39).
//   S12 lines of units that do not match: the reason, and the sum and the average of each part, touched as the whole is; lines of one kind as before
// Run: node tests/ui/test-screenshist260.js http://127.0.0.1:PORT/   (SHOTS=folder: with pictures)
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877), SHOTS = process.env.SHOTS || '';
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('S0');
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, tz: 'Asia/Tokyo' }, o)); await sleep(400); return H; };
  const pic = async (p, name) => { if (SHOTS) await p.screenshot({ path: SHOTS + '/' + name + '.png' }); };
  try {
    // ---- 12
    const out = [];
    for (const [lines, want, put] of [
      [['27.8 m/s', '2^200', '111111'], [/do not match/, /^Sum= 27\.8 m\/s$/, /^Sum≈? ?=? ?1[.,\d\s\u202f]*.*10.*60.*Average/], '#1'],
      [['5 km', '3 kg', '300 m'], [/do not match/, /^Sum= 5\.3 kmAverage= 2\.65 km$/, /^Sum= 3 kg$/], '#1 + #3'],
      [['100 EUR', '5', '7'], [/do not match/, /^Sum= €100/, /^Sum= 12Average= 6$/], '#1'],
      [['3 h', '20 min'], [/^Sum=.*3 h/], '#1 + #2'], [['2', '5 N*m', '3 J'], [/do not match/, /^Sum= 2$/, /^Sum= 8 /], '#1']]) {
      const H = await start(), p = H.page;
      for (const x of lines) await H.calc(x);
      await p.locator('#history .h-item').first().locator('.h-more').tap(); await sleep(400); await p.evaluate(() => document.querySelector('#sheet.open [data-key="select"]').click()); await sleep(400);
      for (let k = 1; k < lines.length; k++) { await p.locator('#history .h-item').nth(k).tap(); await sleep(200); }
      await p.waitForFunction((n) => document.querySelectorAll('.hs-total').length >= n, want.length > 1 ? want.length - 1 : 1, { timeout: 15000 }).catch(() => { }); await sleep(800);
      const see = await p.evaluate(() => ({ why: (document.querySelector('.hs-info .form-hint') || { textContent: '' }).textContent, parts: Array.from(document.querySelectorAll('.hs-part')).map((x) => x.textContent), all: Array.from(document.querySelectorAll('.hs-info > .hs-row')).map((x) => x.textContent).join(''), over: document.querySelector('.hselbar').scrollWidth - document.querySelector('.hselbar').clientWidth }));
      await pic(p, 'sum-' + lines.length + '-' + lines[0].replace(/\W+/g, '')); await p.locator('.hs-total').first().tap(); await sleep(700); const v = await p.evaluate(() => document.getElementById('expr').value);
      const clean = (x) => x.replace(/[\s\u202f\u2009\u00a0]+/g, ' '); see.parts = see.parts.map(clean); see.all = clean(see.all);
      const got = want.length > 1 ? [see.why].concat(see.parts) : [see.all];
      out.push([lines, got.length === want.length && got.every((x, i) => want[i].test(x)) && v === put && see.over <= 1, got, v, see.over]); await H.ctx.close();
    }
    C.check('S12', 'units that do not match: each part by itself', out.every((x) => x[1]), out);
  } catch (e) { C.check('S99', 'the test ran to its end', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('S98', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
