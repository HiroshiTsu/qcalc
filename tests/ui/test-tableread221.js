// QCalc 2.2.1, fix/rounded-refs-221 (NG-101): the function of the table of values is read as = and the graph read it. sinx was refused ("Enter a
// function of x"): the table looked for the letter x apart from other letters.
//   TR01 sinx, 2cosx + 1, xsinx, lnx, √x, x², sin x: 3 rows with the values worked out here
//   TR02 (control) no x (5, sin 2, exp), another letter (x*y, cosy): refused with the reason; no row
//   TR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-tableread221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('TR');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' }, 'tool.vtable': { a: '1', b: '3', step: '1' } } });
    await H.calc('x^2'); await H.page.waitForSelector('.h-steps [data-step="vtable"]', { timeout: 15000 });
    await H.page.evaluate(() => document.querySelector('.h-steps [data-step="vtable"]').click());
    await H.page.waitForSelector('.vt-f input', { timeout: 15000 });
    const read = async (f) => {
      await H.page.evaluate((f) => { const x = document.querySelector('.vt-f input'); x.value = f; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, f);
      let r = null;
      for (let i = 0; i < 60; i++) {
        await sleep(400);
        r = await H.page.evaluate(() => ({ rows: Array.from(document.querySelectorAll('.vt-tbl tbody tr'), (t) => t.cells[1].textContent), msg: document.querySelector('.panel.open .geo-msg').textContent, wait: /\u2026|\//.test(document.querySelector('.vt-status').textContent) }));
        if (r.msg || (r.rows.length === 3 && !r.wait)) break;
      }
      return r;
    };
    const num = (t) => Number(String(t).split(/[=≈]/).pop().replace(/[\s\u202f\u2009,]/g, '').replace('−', '-'));
    const good = [['sinx', Math.sin], ['2cosx + 1', (x) => 2 * Math.cos(x) + 1], ['xsinx', (x) => x * Math.sin(x)], ['lnx', Math.log], ['√x', Math.sqrt], ['x²', (x) => x * x], ['sin x', Math.sin]], bad = [], seen = {};
    for (const [f, g] of good) { const r = seen[f] = await read(f); if (r.msg || r.rows.length !== 3 || r.rows.some((t, i) => !(Math.abs(num(t) - g(i + 1)) < 1e-9))) bad.push([f, r]); }
    C.check('TR01', 'functions written without a bracket', !bad.length, bad.length ? bad : seen);
    const none = {}; for (const f of ['5', 'sin 2', 'exp', 'x*y', 'cosy']) none[f] = await read(f);
    C.check('TR02', 'no x, or another letter: refused, no row', Object.values(none).every((r) => r.msg && !r.rows.length), none);
    await H.ctx.close();
  } catch (e) { C.check('TR..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('TR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
