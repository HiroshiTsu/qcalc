// (2.6.0, fix/screens-hist-260) what the review of the screens found in the history, the CAD and AR tools and the graphs (handoff/next-260/SCREENS.md 12, 02, 08, 39).
//   S12 lines of units that do not match: the reason, and the sum and the average of each part, touched as the whole is; lines of one kind as before
//   S02 another CAD file chosen: nothing of the one before can be touched while it is read; it comes back when the new one cannot be read. AR: values of before are called so, and under another mode too
// Run: node tests/ui/test-screenshist260.js http://127.0.0.1:PORT/   (SHOTS=folder: with pictures)
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877), SHOTS = process.env.SHOTS || '';
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('S0');
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, tz: 'Asia/Tokyo' }, o)); await sleep(400); return H; };
  const pic = async (p, name) => { if (SHOTS) await p.screenshot({ path: SHOTS + '/' + name + '.png' }); };
  const openTool = async (p, id) => { await p.evaluate(async (id) => { window.qalcOpen('tools'); for (let i = 0; i < 40; i++) { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) { r.click(); return; } await new Promise((r) => setTimeout(r, 200)); } throw new Error('no tool ' + id); }, id); await sleep(1500); };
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
    // ---- 02
    {
      const H = await start({ h: 1400, settings: { pro_test: true } }), p = H.page;
      const see = () => p.evaluate(() => { const P = document.querySelector('.panel .cad-info').closest('.panel'), on = (x) => !!x && x.getClientRects().length > 0; return { info: P.querySelector('.cad-info').textContent, rows: Array.from(P.querySelectorAll('.cad-area button')).filter((x) => on(x) && /\d/.test(x.textContent)).length, area: on(P.querySelector('.cad-area')), msg: P.querySelector('.cad-msg').textContent }; });
      await openTool(p, 'cad'); await p.evaluate(() => { document.querySelector('.cad-sample[data-s="step"]').click(); QCAD._.state.left = -1; });
      await p.waitForFunction(() => window.QCAD && QCAD._.state.doc, null, { timeout: 60000 }); await sleep(900);
      const a = await see(); await p.evaluate(() => { Array.from(document.querySelectorAll('.cad-sample[data-s="part"]')).pop().click(); QCAD._.state.left = -2; }); const b1 = await see();
      await p.waitForFunction(() => /part/.test(document.querySelector('.cad-info').textContent), null, { timeout: 30000 }); await sleep(600); const c = await see();
      await p.evaluate(() => { QCAD.progress('Reading… 1 of 9 MB'); }); const d = await see(); await p.evaluate(() => { QCAD.load('x.stl', new Uint8Array(200)); }); await sleep(1500); const e = await see();
      C.check('S02', 'the values of the file before are not there while the next one is read', a.rows > 3 && /step/.test(a.info) && !b1.rows && !b1.area && /Reading/.test(b1.info) && !/step/.test(b1.info) && c.rows > 2 && c.area && !d.rows && !d.area && e.area && e.rows === c.rows && e.info === c.info && !!e.msg, [a, b1, c, d, e]);
      await H.ctx.close();
    }
    {
      const H = await start({ h: 1400, lang: 'ja', locale: 'ja-JP' }), p = H.page; await openTool(p, 'ar');
      const title = () => p.evaluate(() => (document.querySelector('.ar-rtitle') || { textContent: '' }).textContent), mode = (m) => p.evaluate((m) => document.querySelector('.ar-mode[data-m="' + m + '"]').click(), m);
      await p.evaluate(async () => { await window.QalcAR.result({ mode: 'dist', len: 1.234, hor: 1.2, ver: 0.3 }); }); await sleep(300); const a = await title(); await mode('box'); const b1 = await title(); await mode('dist'); const c = await title();
      await p.evaluate(() => window.qalcBack()); await sleep(400); await openTool(p, 'ar'); const d = await title();
      C.check('S02', 'AR: a value of before is called so', a === 'AR で測った値：2 点の距離' && b1 === '前に AR で測った値：2 点の距離' && c === a && d === b1, [a, b1, c, d]); await H.ctx.close();
    }
  } catch (e) { C.check('S99', 'the test ran to its end', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('S98', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
