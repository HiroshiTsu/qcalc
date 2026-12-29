// (after 2.3.1, NT-1) The answers of the calculation notes have the forms of the field. Until then a line of decimals was a mixed number alone (10.74: "= 10 + 37/50"), and an answer had
// three forms (3 + 11%: 333/100 = 3 + 33/100 = 3.33).
//   NF01 a decimal typed, sums and products of decimals: a decimal; NF02 at most two forms, the fraction and the decimal; NF03 what had its form keeps it (1/3, a unit, a length of time, a total)
// Run: node tests/ui/test-noteforms.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0; const errors = [];
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 700))); };
const CASES = [['NF01', { 'g = 10.74': '= 10.74', '2.5': '= 2.5', 'x = 28.17': '= 28.17', '(2.5)': '= 2.5', '1.5 × 2.25': '= 3.375', 'g + 1': '= 11.74' }], ['NF02', { 'a = 11%': '= 11/100 = 0.11', '3 + a': '= 333/100 = 3.33', '10/4': '= 5/2 = 2.5' }],
  ['NF03', { '1/3': '= 1/3 ≈ 0.333333333333333', '7': '= 7', '1.5 kg': '= 1.5 kg', '3 h 30 min + 45 min': '= 4 h + 15 min', '2 kg': '= 2 kg', '5 kg': '= 5 kg' }]];
(async () => {
  const b = await chromium.launch(), lines = CASES.flatMap(([, c]) => Object.keys(c)), page = await (await b.newContext({ viewport: { width: 411, height: 891 } })).newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((lines) => { const s = { lang: 'en', moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false }, notes: { memos: [{ id: 1, title: 'Memo 1', lines }], cur: 1 } }; for (const [k, v] of Object.entries(s)) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, lines);
  await page.goto(BASE + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Tools/.test(x.textContent)).click()); await sleep(900);
  await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click());
  await page.waitForFunction((n) => { const r = Array.from(document.querySelectorAll('.panel.open .note-res'), (x) => x.textContent); return r.length >= n && r.slice(0, n).every(Boolean); }, lines.length, { timeout: 60000 }).catch(() => { });
  const got = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-res'), (x) => x.textContent.replace(/(\d)[\s\u202f\u2009]+(?=\d)/g, '$1').replace(/\s+/g, ' ').trim()));
  let i = 0;
  for (const [id, c] of CASES) { const bad = Object.entries(c).map(([t, w]) => [t, w, got[i++]]).filter(([, w, g]) => w !== g); check(id, Object.keys(c).join(', '), !bad.length, bad); }
  check('NF--', 'no page errors', !errors.length, errors);
  await b.close(); console.log(`\n${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
