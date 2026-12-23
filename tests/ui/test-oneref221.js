// QCalc, refactor/one-refs-221 (R15): #n and ans of an expression become the answers they are in one place (resolveRefs, page/app/0120).
//   OR01 (NG-605) 2, then ans × ∫₀¹ x⁹⁰ ln(1 + x) dx: worked out with more digits, as with #1 (the ans of then was the answer that had lost its digits: refused until then)
//   OR02 (NG-604) laplace(ans × t), ∫₀^∞ sin(ans x)/x dx, Σ 1/n^ans (Giac, which has no ans): as with #1
//   OR03 (control) ans + 1, ans2 × ans, ans² of three lines
//   OR04 a line with ans edited after others: its own ans, not that of now (2, ans × 3, 100, line 2 edited to ans × 5 is 10)
//   OR05 (control) no answer yet: ans × 2 is refused, and laplace(ans × t) too
//   OR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-oneref221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('OR');
(async () => {
  const browser = await chromium.launch(), page = () => open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } });
  const run = async (H, list) => { const out = []; for (const e of list) { const a = await H.calc(e); await sleep(300); out.push(a.result || '✗ ' + a.msg); } return out; };
  const both = async (e) => { const o = []; for (const x of ['#1', 'ans']) { const H = await page(); o.push((await run(H, ['2', e.replace(/@/g, x), '#2 × 2'])).slice(1).join(' | ')); await H.ctx.close(); } return o; };
  try {
    let r = await both('@ × integrate(x^90*ln(1+x), 0, 1)');
    C.check('OR01', 'digits lost, with ans', r[0] === r[1] && /0\.0151139090732678/.test(r[1]), r);
    const l = []; for (const e of ['laplace(@ × t)', 'integrate(sin(@ x)/x, 0, inf)', 'sum(1/n^@, 1, inf, n)']) l.push(await both(e));
    C.check('OR02', 'Giac, with ans', l.every(([a, b]) => a === b && !/✗/.test(b)), l);
    let H = await page(); r = await run(H, ['7', '5', 'ans2 × ans + 1', 'ans²']); await H.ctx.close();
    C.check('OR03', 'ans, ans2, ans²', r.map((t) => t.replace(/^[=≈] /, '')).join('|') === '7|5|36|1296', r);
    H = await page(); await run(H, ['2', 'ans × 3', '100']);
    const row = (await H.page.$$('#history .h-item .h-expr'))[1]; await row.scrollIntoViewIfNeeded(); await row.click(); await sleep(900);
    const ed = await H.page.evaluate(() => (document.querySelector('#hist-edit') || {}).textContent || '');
    await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = 'ans × 5'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(400);
    await H.page.evaluate(() => document.querySelector('#grid .key.eq').click()); await sleep(3000);
    const h = await H.page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item'), (x) => x._h).filter((x) => x && x.n === 2).map((x) => x.expr + ' = ' + x.result)); await H.ctx.close();
    C.check('OR04', 'a line edited: its own ans', /5 = 10$/.test(h[0] || ''), { ed, h });
    H = await page(); r = await run(H, ['ans × 2', 'laplace(ans × t)']); await H.ctx.close();
    C.check('OR05', 'no answer yet', r.every((t) => /^✗ There is no answer/.test(t)), r);
  } catch (e) { C.check('OR..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('OR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
