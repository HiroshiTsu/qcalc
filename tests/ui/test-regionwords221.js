// QCalc 2.2.1 (fix/region-words-221; GR-19 and GR-18 of handoff/reviews/qcalc-impl2-all.md): the volume over a region given by inequalities, with the app's engine.
//   RW11 the example "Half an ellipse" on z = 1: π in every language (6.351 in Italian and Portuguese, no point inside in Indonesian until then)
//   RW12 German with the decimal comma: x^2 + y^2 ≤ 2,25 is a disk of radius 1.5, ≈ 7,1 on the grid (refused until then;
//        a whole disk typed as an inequality is measured on the grid in every language, x^2 + y^2 ≤ 4 too: GR-23 of the review)
//   RW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-regionwords221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RW');
(async () => {
  const browser = await chromium.launch();
  const run = async (lang, locale, numfmt, rng, id, name, step, want) => {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' }, lang, locale, numfmt }), p = H.page;
    const val = (s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => (x.value || x.innerText).replace(/\s+/g, ' ')).join(' | '), s);
    try {
      await H.graph('3D'); await H.draw('1', rng, 9000);
      await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .vol-toggle')).find((x) => x.offsetParent); b.click(); });
      await sleep(3000);
      await p.evaluate(() => { const b = document.querySelector('.disk-row').parentElement.querySelectorAll('.seg button'); b[b.length - 1].click(); }); await sleep(600);
      await p.evaluate(step); await sleep(4000);
      let t = '', n = 0;
      for (let i = 0; i < 180 && n < 4; i++) { await sleep(500); const u = await val('.area-out'); n = u === t && u && !/…/.test(u) ? n + 1 : 0; t = u; }
      C.check(id, name, want.test(t), { typed: await val('.cus-ineq'), out: t.slice(0, 160), err: await val('.cus-err') });
    } catch (e) { C.check(id, name + ' ' + String(e && e.stack || e).slice(0, 300), false); }
    await H.ctx.close();
  };
  const half = () => document.querySelectorAll('.cus-ex button')[1].click();
  for (const [l, loc] of [['en', 'en-US'], ['it', 'it-IT'], ['pt-BR', 'pt-BR'], ['id', 'id-ID']]) await run(l, loc, 'dot', ['-2.5', '2.5', '-1.5', '1.5'], 'RW11', l, half, /(?:[=≈] |^\S+ )?π(?![\d])|3\.141 ?59/);
  await run('de', 'de-DE', 'comma', ['-2,5', '2,5', '-2,5', '2,5'], 'RW12', 'x^2 + y^2 ≤ 2,25', () => {
    const s = document.querySelector('.cus-box select'); s.value = 'ineq'; s.dispatchEvent(new Event('change', { bubbles: true }));
    const x = document.querySelector('.cus-ineq'), i = x.matches('input,textarea') ? x : x.querySelector('input,textarea');
    i.value = 'x^2 + y^2 ≤ 2,25'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
  }, /[≈=] 7,(?:1|068)/);
  C.check('RW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
