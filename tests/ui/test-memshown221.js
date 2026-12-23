// QCalc 2.2.1 (NG-311): the memory keys: an exact value too long for its place is shown as its decimal, not as the head of a fraction. 2.2.0 showed decimals.
//   MS01 25 M−, 1e-20 M+: M ≈ −25, not −2499999999999999999999/…; MR puts the whole value in     MS02 a short exact value stays as it is (1/3, √(2))
//   MS03 the app opened again: the same     MS04 cleared, and another value: nothing of the one before     MS-- no page errors
// Usage: BASE=http://127.0.0.1:PORT/ node tests/ui/test-memshown221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('MS');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { memkeys: true, natural: false } }), page = H.page;
    const mem = () => page.evaluate(() => document.getElementById('mem-val').textContent);
    const press = async (k, v) => { if (v !== undefined) { await page.fill('#expr', v); await sleep(400); } await page.evaluate((k) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((x) => x.textContent.trim() === k); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); }, k); await sleep(2500); }; // text-ok: the label of a key
    await press('M−', '25'); await press('M+', '1e-20'); const a = await mem(); await press('MR', ''); const f = await page.evaluate(() => document.getElementById('expr').value);
    C.check('MS01', 'a long exact value: its decimal; MR the whole of it', /^M [≈=] −2[45][\d. ]*…?$/.test(a) && !a.includes('/') && /9999999999/.test(f), { a, f });
    await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(3500);
    C.check('MS03', 'the app opened again: the same', (await mem()) === a, { a, b: await mem() });
    await press('MC'); const e = await mem(); await press('M+', '1/3'); const b = await mem(); await press('MC'); await press('M+', 'sqrt(2)'); const c = await mem();
    C.check('MS02', 'a short exact value stays as it is', b === 'M = 1/3' && c === 'M = √(2)', { b, c });
    await press('MC'); await press('M+', '123456789/7'); await press('M+', 'sqrt(2)'); const j = await mem(); await press('MC'); await press('M+', '1e20'); await press('M−', '0.1'); const d = await mem(); await press('MC'); const g = await mem(); await press('M+', '2'); const h = await mem();
    C.check('MS04', 'cleared, and another value: nothing of the one before', !d.includes('/') && /^M ≈ 17636685/.test(j) && g === e && h === 'M = 2', { d, j, g, h });
  } catch (e) { C.check('MS..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('MS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
