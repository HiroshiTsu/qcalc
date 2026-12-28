// QCalc 2.3.0 (NG-357, NG-358): the words of an expression are no names. to := 5 said that to is 5, and 2 to was 2; in the notes 3 km to m below to = 5 was 3 km × 5 × m; 2e1 beside a variable e1
// is 2 × 10¹, without a word.
//   WN01 to := 5 in the field, and and saved in "Your variables and functions": refused with the reason, nothing defined; the same in ten languages
//   WN02 a variable to of an earlier version is kept, and said where it is used (2 to, 1 + to); 3 km to m says nothing     WN03 e1 := 5, 2e1: = 20, and what it was worked out as
//   WN04 the notes: to = 5 says why, 3 km to m below it is 3000 m
//   WN--  no page errors
// Usage: node tests/ui/test-names230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(-900))); }
const errs = [];
async function open(browser, lang, more) {
  const page = await (await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' })).newPage();
  page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, Object.assign({ lang, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', tips: false, settings: { natural: false, auto_rates: false } }, more));
  await page.goto(BASE + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
  return page;
}
// what the screen says after a line and =, and the answer of the last line
async function line(page, t, until) {
  await page.locator('#expr').fill(t); await page.locator('#expr').press('Enter');
  let r = null;
  for (let i = 0; i < 40; i++) { await sleep(200); r = await page.evaluate(() => ({ said: (document.getElementById('msg') || {}).textContent || '', all: document.body.innerText, field: document.getElementById('expr').value })); if (until.test(r.said) || until.test(r.all)) break; }
  return { said: r.said, all: r.all.slice(0, 600), field: r.field, ok: until.test(r.said) || until.test(r.all) };
}
// what is said while it is being typed
async function typed(page, t, until) {
  await page.locator('#expr').fill(t);
  for (let i = 0; i < 50; i++) { await sleep(200); const m = await page.evaluate(() => document.getElementById('msg').textContent); if (until.test(m)) return m; }
  return page.evaluate(() => document.getElementById('msg').textContent);
}
(async () => {
  const browser = await chromium.launch();
  let page = await open(browser, 'en');
  const a = await line(page, 'to := 5', /“?"?to"?”? is a built-in name and cannot be used/);
  await page.evaluate(() => document.getElementById('varsbtn').click()); await sleep(900);
  const P = page.locator('.panel.open').last(), V = P.locator('input');
  const names = await V.evaluateAll((l) => l.map((x) => x.placeholder));
  await V.nth(0).fill('and'); await V.nth(1).fill('5'); await P.locator('button', { hasText: 'Save variable' }).click(); await sleep(700);
  const b = { toast: await page.evaluate(() => document.getElementById('toast').textContent), kept: await V.nth(0).inputValue() };
  await page.context().close();
  const said = {};
  for (const l of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) { page = await open(browser, l); const r = await line(page, 'to := 5', /組み込みの名前|eingebauter Name|nombre integrado|nom intégré|nome integrato|nome integrado|nama bawaan|내장된 이름|內建名稱/); said[l] = r.ok; await page.context().close(); }
  check('WN01', 'to := 5 and a variable and: refused with the reason, in ten languages', a.ok && a.field === 'to := 5' && /built-in name/.test(b.toast) && b.kept === 'and' && Object.values(said).every(Boolean), { a, b, names, said });
  page = await open(browser, 'en');
  await line(page, 'save(5, "to")', /= 5/); await sleep(1200); // (the way that is left to have one, as an earlier version did)
  const d = await typed(page, '2 to', /built-in name/), c = await line(page, '1 + to', /“\+ to” was ignored: worked out as 1/);
  await page.locator('#expr').fill('3 km to m'); await sleep(2500);
  const e = await page.evaluate(() => ({ said: document.getElementById('msg').textContent, all: document.body.innerText })), list = await page.evaluate(() => Array.from(QalcCore.symbols.givenNames()).join());
  check('WN02', 'a variable to of an earlier version: kept, said in 2 to, and 1 + to after = says what was left out, not in 3 km to m', c.ok && /built-in name/.test(d) && !/built-in name/.test(e.said) && /3.?000 m/.test(e.all) && /^to$/.test(list), { c, d, e: e.said, list });
  await page.context().close();
  page = await open(browser, 'en');
  await line(page, 'e1 := 5', /e1 is now 5/);
  const f = await typed(page, '2e1', /worked out as/);
  check('WN03', 'e1 := 5, 2e1 is 20 and said: worked out as 2 × 10¹', /2e1: worked out as 2 × 10¹/.test(f), f);
  await page.context().close();
  page = await open(browser, 'en', { notes: { memos: [{ id: 1, title: 'Memo 1', lines: ['to = 5', '3 km to m', 'toy = 4', 'toy × 2'] }], cur: 1 } });
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Tools/.test(x.textContent)).click()); await sleep(900);
  await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click());
  let n = [];
  for (let i = 0; i < 60; i++) { await sleep(300); n = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => (l.querySelector('.note-res') || {}).textContent || '')); if (n.length >= 4 && n.slice(0, 4).every(Boolean)) break; }
  check('WN04', 'the notes: to = 5 says why, 3 km to m below it is 3000 m', /built-in name/.test(n[0]) && /3.?000 m/.test(n[1]) && /8/.test(n[3]), n);
  check('WN--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(`${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
