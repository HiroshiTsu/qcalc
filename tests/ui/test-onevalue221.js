// QCalc 2.2.1 (fix/one-value-221; GR-23 of handoff/reviews/qcalc-impl2-all.md): the volume over a region given by one inequality, with the app's engine.
//   OV11 z = 1 over x^2 + y^2 ≤ 4: 4π, exact (≈ 13 on a grid until then: "could not be solved for y")
//   OV12 z = x + 3 over x^2 + y^2 ≤ 1: 3π
//   OV14 (GR-26) the surface of that slanted disk, π + √2 π: no i in it
//   OV13 (a control) two conditions: 2π for the upper half of the first
//   OV-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-onevalue221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('OV');
(async () => {
  const browser = await chromium.launch();
  const run = async (z, ineq, id, name, want, not) => {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' } }), p = H.page;
    const val = (s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => (x.value || x.innerText).replace(/\s+/g, ' ')).join(' | '), s);
    try {
      await H.graph('3D'); await H.draw(z, ['-2.5', '2.5', '-2.5', '2.5'], 9000);
      await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .vol-toggle')).find((x) => x.offsetParent); b.click(); });
      await sleep(3000);
      await p.evaluate(() => { const b = document.querySelector('.disk-row').parentElement.querySelectorAll('.seg button'); b[b.length - 1].click(); }); await sleep(600);
      await p.evaluate((t) => {
        const s = document.querySelector('.cus-box select'); s.value = 'ineq'; s.dispatchEvent(new Event('change', { bubbles: true }));
        const x = document.querySelector('.cus-ineq'), i = x.matches('input,textarea') ? x : x.querySelector('input,textarea');
        i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
      }, ineq); await sleep(4000);
      let t = '', n = 0;
      for (let i = 0; i < 180 && n < 4; i++) { await sleep(500); const u = await val('.area-out'); n = u === t && u && !/…/.test(u) ? n + 1 : 0; t = u; }
      C.check(id, name, want.test(t) && !(not && not.test(t)), { typed: await val('.cus-ineq'), out: t.slice(0, 160), err: await val('.cus-err') });
    } catch (e) { C.check(id, name + ' ' + String(e && e.stack || e).slice(0, 300), false); }
    await H.ctx.close();
  };
  await run('1', 'x^2 + y^2 ≤ 4', 'OV11', 'z = 1 over a disk', /Volume = 4 ?π/);
  await run('x + 3', 'x^2 + y^2 ≤ 1', 'OV12', 'z = x + 3 over a disk', /Volume = 3 ?π/);
  await run('x + 3', 'x^2 + y^2 ≤ 1', 'OV14', 'its surface', /Surface area [≈=] .*7\.584/, /i ×/);
  await run('1', 'x^2 + y^2 ≤ 4 and y ≥ 0', 'OV13', 'two conditions', /Volume = 2 ?π/);
  C.check('OV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
