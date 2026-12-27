// (2.2.1, fix/refs-gate-221, RG-1) #n in a box of a tool is the answer of that line of the history, with the app's engine. Until then the engine
// read # as the start of a comment and the box counted as 0, with no word. Lines: #1 10/4 = 2.5, #2 sin(1) (approximate; degrees)
//   RG01 the converter: #1 km, #1 + 1, #2 (its digits), #9 (no such line: said)
//   RG02 a shape: the radius #1
//   RG--  no page errors
// Usage: node test-refsgate221.js <url>
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' })).newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const p = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v));
    if (sessionStorage.getItem('rg')) return;
    sessionStorage.setItem('rg', '1'); localStorage.clear(); p('lang', 'en'); p('moved112', true); p('news', '9.99'); p('defaults115', true); p('angle221', true); p('try3d', '2026-11-01');
  });
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(1000);
  for (const e of ['10/4', 'sin(1)']) {
    await page.evaluate((v) => { const f = document.getElementById('expr'); f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }, e); await sleep(300);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  }
  const open = async (t) => { await page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); }); await page.evaluate((t) => document.querySelector('.panel.open .tool-row[data-tool="' + t + '"]').click(), t); await sleep(2500); };
  const type = async (v) => { await page.evaluate((v) => { const i = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input')).find((x) => x.offsetParent && x.type !== 'checkbox'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, v); await sleep(1800); };
  const text = () => page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' '));
  await open('convert');
  const got = {};
  for (const v of ['#1', '#1 + 1', '#2', '#9']) {
    await type(v);
    got[v] = await page.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(); return [q.querySelectorAll('.conv-row input')[1].value, q.querySelector('.geo-msg').textContent]; });
  }
  check('RG01', 'the converter, km to mi', got['#1'][0] === '1.553428' && got['#1 + 1'][0] === '2.1747992' && got['#2'][0] === '0.010844423' && got['#9'][0] === '' && /#9/.test(got['#9'][1]), got);
  await open('flat'); await type('#1');
  const flat = await text();
  check('RG02', 'a circle of the radius #1', /19[.]63/.test(flat) && /Diameter 2 r = 5/.test(flat), flat.slice(200, 600));
  check('RG--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 3 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
