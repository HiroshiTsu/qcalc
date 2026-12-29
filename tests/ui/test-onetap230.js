// QCalc 2.3.0 (NG-360): one tap on a line of the history acts on one line. The lines move when one is tapped (the bar of the lines chosen changes its height, an answer put into the
// field makes the field higher), and the click that the browser sends after the finger went to the line that came under it: since the plain click of NG-630 that line acted too.
//   OT01 lines chosen on a phone on its side: a tap chooses one line, the lines moving under it (really tapped)   OT02 the same with the click sent to another line by hand
//   OT03 not choosing: the answer of the line tapped alone goes into the field   OT04 a plain click with no touch before it still acts (NG-630)   OT-- no page errors
// Usage: node tests/ui/test-onetap230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(-900))); }
(async () => {
  const errs = [], browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true, locale: 'en-US' })).newPage();
  page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(() => { for (const [k, v] of Object.entries({ lang: 'en', moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); });
  await page.goto(BASE + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
  const LINES = ['2+3*4', '1/3', '50000*1.1', 'sqrt(2)', '100 km/h to m/s', '2^200'];
  for (let i = 0; i < LINES.length; i++) {
    await page.locator('#expr').fill(LINES[i]); await page.locator('#expr').press('Enter');
    await page.waitForFunction((n) => document.querySelectorAll('#history .h-item:not(.live)').length >= n || document.querySelectorAll('.h-item').length >= n, i + 1, { timeout: 20000 }); await sleep(300);
  }
  const chosen = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item.sel')).map((x) => (x.querySelector('.h-no') || {}).textContent));
  await page.locator('#btn-hist').tap(); await sleep(400); await page.locator('#hist-more').tap(); await sleep(400); await page.locator('#sheet.open button[data-key="h-select"]').tap(); await sleep(900);
  const item = (no) => page.locator('#history .h-item').filter({ has: page.locator('.h-no', { hasText: new RegExp('^#' + no + '$') }) });
  const counts = [];
  for (const no of [6, 5, 4, 3]) { await item(no).tap(); await sleep(900); counts.push((await chosen()).length); }
  check('OT01', 'each tap chooses one line', counts.join() === '1,2,3,4', { counts, now: await chosen() });
  const by = (no, other) => page.evaluate(([a, b]) => {
    const at = (n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => (x.querySelector('.h-no') || {}).textContent === '#' + n), t = at(a).querySelector('.h-res') || at(a);
    const o = { bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', clientX: 300, clientY: 100 };
    if (a !== b || a > 0) { t.dispatchEvent(new PointerEvent('pointerdown', o)); t.dispatchEvent(new PointerEvent('pointerup', o)); }
    (at(b).querySelector('.h-res') || at(b)).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }, [no, other]);
  const was = await chosen(); await by(2, 1); await sleep(500);
  check('OT02', 'the click that comes to another line does nothing', JSON.stringify((await chosen()).sort()) === JSON.stringify(was.concat('#2').sort()), { was, now: await chosen() });
  await sleep(900); await page.locator('.hselbar .btn.primary').tap(); await sleep(900); await page.locator('.wh-back, .wh-low').filter({ visible: true }).tap(); await sleep(900); // (2.4.0: Done goes back to the wide history)
  await page.locator('#expr').fill(''); await sleep(300);
  await by(1, 3); await sleep(700);
  const field = await page.locator('#expr').inputValue();
  check('OT03', 'one answer goes into the field', field.replace(/\s/g, '') === '14' || /^#1$/.test(field.trim()), field);
  await page.locator('#expr').fill(''); await sleep(1000);
  await page.evaluate(() => { const x = Array.from(document.querySelectorAll('#history .h-item')).find((i) => (i.querySelector('.h-no') || {}).textContent === '#1'); (x.querySelector('.h-res') || x).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }); await sleep(700);
  const plain = await page.locator('#expr').inputValue();
  check('OT04', 'a plain click still acts', plain === field && plain !== '', plain);
  check('OT--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
