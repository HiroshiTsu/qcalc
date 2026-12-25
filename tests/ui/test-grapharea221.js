// QCalc 2.2.1 (fix/graph-area-221; GR-14 and GR-9 of handoff/reviews/qcalc-impl2-all.md): the area of the 2D graph, with the app's engine.
//   GA11 sin(x) drawn 0 … 3, the area 0 … 2π: 4 (0 until then: the sign changes were looked for in the drawn range only)
//   GA12 sin(x) drawn −10 … 10, the area 0 … 6π: 12 (8)
//   GA13 x² − 1 zoomed in and the function chosen again, the area 0 … 3: 22/3 (6)
//   GA14 x − 1 from 0.5 to 2.5 with each setting of Fractions, and in base 16: 1.25 in the form set (1 with "As a fraction" and in base 16)
//   GA15 (a control) tan(x) from 0 to 3, over a pole: no area
//   GA16 the area under integrate(2x, x), 1 … 2: 7/3 (|3C + 7| / 3 until then)
//   GA17 the volume under integrate(x y) in 3D: worked out without C
//   GA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-grapharea221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('GA');
(async () => {
  const browser = await chromium.launch();
  const run = async (settings, f) => {
    const H = await open(browser, BASE, C, { settings: Object.assign({ angle: 'rad' }, settings) }), p = H.page;
    const val = (sel) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ').trim()).join(' | '), sel);
    H.quiet = async () => { let t = '', n = 0; for (let i = 0; i < 120 && n < 4; i++) { await sleep(500); const u = await val('.area-out'); n = u === t && u && !/…$/.test(u) ? n + 1 : 0; t = u; } return t; };
    H.range = async (a, b) => {
      for (const [k, v] of [['a', a], ['b', b]]) await p.evaluate(([k, v]) => { const x = document.querySelector('.panel.open [data-range="' + k + '"]'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [k, v]);
      await sleep(700); return H.quiet();
    };
    H.area = async (box, r, a, b) => { await H.graph('2D'); await H.draw(box, r, 4500); await p.evaluate(() => document.querySelector('.panel.open [data-act="area"]').click()); await H.quiet(); return H.range(a, b); };
    try { await f(H, p); } catch (e) { C.check('GA..', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  };
  const is = (id, name, got, want) => C.check(id, name, got === want, { got, want });
  await run({}, async (H) => is('GA11', 'drawn 0 … 3, the area 0 … 2π', await H.area('sin(x)', ['0', '3'], '0', '2π'), 'Area = 4'));
  await run({}, async (H) => is('GA12', 'drawn −10 … 10, the area 0 … 6π', await H.area('sin(x)', ['-10', '10'], '0', '6π'), 'Area = 12'));
  await run({}, async (H, p) => {
    const got = await H.area('integrate(2x, x)', ['0', '3'], '1', '2'), name = await p.evaluate(() => { const x = document.querySelector('.panel.open [data-range="a"]').closest('.area-box, .plot-mode').querySelector('select'); return x.selectedOptions[0].textContent; });
    // (2.3.0: until NG-147 integrate(ax, x) was the line with no values; now a is a slider there, and x²/2 is drawn. x^x has no antiderivative to draw)
    await H.draw('integrate(x^x, x)', ['0', '3'], 2500);
    const none = await p.evaluate(() => document.querySelector('.panel.open').parentNode.innerText.includes('No values for "integrate(x^x, x)"'));
    C.check('GA16', 'an indefinite integral is drawn with C = 0, and its area has no C; its name stays as typed, also in the note of a line with no values', /^Area = 7\/3/.test(got) && name === 'integrate(2x, x)' && none, { got, name, none });
  });
  await run({}, async (H, p) => {
    await H.graph('3D'); await H.draw('integrate(x y)', null, 7000);
    await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.vol-toggle').click()); await sleep(9000);
    const asked = (await H.asks()).filter((a) => a.cmd === 'calc').map((a) => a.expr).slice(-12);
    C.check('GA17', 'the volume and the surface under integrate(x y) in 3D are asked without C', asked.some((e) => /^abs\(integrate\(integrate\(/.test(e)) && !asked.some((e) => /C/.test(e) || /diff\(integrate/.test(e)), asked);
  });
  await run({}, async (H, p) => {
    const t0 = await H.area('x^2 - 1', ['-3', '3'], '0', '3');
    for (let i = 0; i < 4; i++) { await p.evaluate(() => document.querySelector('.panel.open .plot-ctl button').click()); await sleep(250); }
    await sleep(3500);
    await p.evaluate(() => document.querySelector('.panel.open .area-common select').dispatchEvent(new Event('change', { bubbles: true })));
    await H.quiet();
    const t = await H.range('0', '3');
    C.check('GA13', 'zoomed in, the function chosen again', /^Area = 22\/3 /.test(t0) && t === t0, { before: t0, zoomed: t });
  });
  for (const [n, s, want] of [['auto', {}, '1.25'], ['decimal', { fraction: 'decimal' }, '1.25'], ['exact', { fraction: 'exact' }, null], ['fraction', { fraction: 'fraction' }, '5/4'], ['combined', { fraction: 'combined' }, '1 + 1/4'], ['base 16', { base: 16 }, '0x1.4']]) {
    await run(s, async (H) => { const t = await H.area('x - 1', ['-3', '3'], '0.5', '2.5'); C.check('GA14', n, want ? t === 'Area = ' + want : /^Area = (1\.25|5\/4)$/.test(t), t); });
  }
  await run({}, async (H) => { const t = await H.area('tan(x)', ['0', '3'], '0', '3'); C.check('GA15', 'over a pole: no number', !/\d/.test(t) , t); });
  C.check('GA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
