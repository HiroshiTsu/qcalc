// QCalc 2.3.0 (NG-366, NG-369, D-170): a variable with the name of a unit can be kept, and 2 m/s with an m of one's own is told.
//   KD01 ⋯ Save of a temporary variable (m := 3) and function: no longer temporary   KD02 g saved with the fields; its value 9.8 m/s² has the user's m in it: told
//   KD03 QCalc closed and opened again: m, g and the function are there, rate (not saved) is gone; the units are as they were (5 km)   KD04 the value changed again stays saved
//   KD05 2 m/s says that m is the variable, in the ten languages; 2 m says nothing   KD-- no page errors
// Usage: node tests/ui/test-keepdef230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(-900))); }
const errs = [];
(async () => {
  const browser = await chromium.launch();
  const start = async (lang) => {
    const page = await (await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' })).newPage();
    page.on('pageerror', (e) => errs.push(e.message));
    await page.addInitScript((l) => { if (!localStorage.getItem('qalc.lang')) for (const [k, v] of Object.entries({ lang: l, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, lang);
    await page.goto(BASE + '?pro=all'); return page;
  };
  const ready = async (page) => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(900); };
  const line = async (page, t) => {
    await page.locator('#expr').fill(t); await page.locator('#expr').press('Enter');
    await page.waitForFunction(() => document.querySelector('.entry.kept') && /^[=≈]/.test(document.getElementById('preview').textContent.trim()), null, { timeout: 20000 }).catch(() => {}); await sleep(700);
    return page.evaluate(() => ({ is: document.querySelector('.entry.kept') ? document.getElementById('preview').textContent.replace(/[\s\u2009\u202f]+/g, ' ').trim() : '', said: document.getElementById('msg').textContent }));
  };
  const page = await start('en'); await ready(page);
  const open = async () => { await page.evaluate(() => document.getElementById('varsbtn').click()); await page.waitForFunction(() => document.querySelector('.panel.open .dv-row'), null, { timeout: 20000 }); await sleep(900); };
  const rows = () => page.evaluate(() => Object.fromEntries(Array.from(document.querySelectorAll('.panel.open .dv-row')).map((x) => [x.dataset.name, x.innerText.replace(/\s+/g, ' ')])));
  const toast = () => page.evaluate(() => document.getElementById('toast').textContent);
  for (const t of ['m := 3', 'q(x) := m x^2', 'h(t, a) := m t + a', 'x := 4', 'rate := 5']) await line(page, t);
  await open();
  const r0 = await rows();
  for (const n of ['m', 'q', 'h', 'x']) { await page.evaluate((n) => document.querySelector('.panel.open .dv-row[data-name="' + n + '"] .dv-more').click(), n); await sleep(700); await page.evaluate(() => document.querySelector('#sheet button[data-key="keep"]').click()); await sleep(1300); }
  const r1 = await rows();
  check('KD01', 'Save in ⋯', /temporary/.test(r0.m) && /temporary/.test(r0.q) && !/temporary/.test(r1.m) && !/temporary/.test(r1.q) && !/temporary/.test(r1.h) && /h\(x, y\)/.test(r1.h) && !/temporary/.test(r1.x) && /temporary/.test(r1.rate), { r0, r1 });
  await page.evaluate(() => { const p = document.querySelector('.panel.open'), i = p.querySelectorAll('input'); for (const [k, v] of [[0, 'g'], [1, '9.8 m/s^2']]) { i[k].value = v; i[k].dispatchEvent(new Event('input', { bubbles: true })); } Array.from(p.querySelectorAll('button')).find((b) => b.textContent === 'Save variable').click(); }); await sleep(1600);
  const t2 = await toast(), r2 = await rows();
  check('KD02', 'g with the fields, and what its m is', /^Saved/.test(t2) && /m is your variable here.*meter/.test(t2) && !!r2.g && !/temporary/.test(r2.g), { t2, g: r2.g });
  const again = async () => { await page.evaluate(async () => { for (let i = 0; i < 9 && window.qalcBack(); i++); if (window.qalcPause) window.qalcPause(); await new Promise((r) => setTimeout(r, 600)); await fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' }); }); await page.reload(); await ready(page); };
  await again();
  const o = {}; for (const t of ['2 m', 'q(2)', 'h(2, 1)', 'x', 'integrate(x², x, 0, 1)', 'solve(x² = 9, x)', 'g', '5 km', '5 kg']) o[t] = (await line(page, t)).is;
  await open(); const r3 = await rows();
  check('KD03', 'after QCalc is opened again', o['2 m'] === '= 6' && o['q(2)'] === '= 12' && o['h(2, 1)'] === '= 7' && o.x === '= 4' && /3/.test(o['integrate(x², x, 0, 1)']) && /−3/.test(o['solve(x² = 9, x)']) && /29\.4/.test(o.g) && o['5 km'] === '= 5 km' && o['5 kg'] === '= 5 kg' && !r3.rate && !!r3.m, { o, r3 });
  await page.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); }); await sleep(400);
  await line(page, 'm := 4'); await again();
  const m4 = (await line(page, 'm')).is; check('KD04', 'm := 4 over the saved one is saved', m4 === '= 4', m4);
  const bad = [];
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    const p = await start(lang); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    await line(p, 'm := 5 kg'); const a = await line(p, '2 m/s'), b = await line(p, '2 m');
    if (!/meter/.test(a.said) || /meter/.test(b.said) || (lang !== 'en' && /is your variable/.test(a.said))) bad.push([lang, a.said, b.said]);
    await p.context().close();
  }
  check('KD05', '2 m/s is told, 2 m is not', !bad.length, bad);
  check('KD--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
