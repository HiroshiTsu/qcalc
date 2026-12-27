// (2.1.0, fix/price-exact, B-10 A07 of ChatGPT's second review of 12-13) The price tool works its amounts out exactly: the quotient was
// cut to 12 significant digits before it was rounded to the currency's unit, so that 1000000000001 with no discount and no tax was
// 1000000000000 (one yen or cent lost), and the expression of the engine was written with 12 digits too.
//   PE01 1000000000001, no tax: 1,000,000,000,001 (not 1,000,000,000,000); 1000000000000: 1,000,000,000,000
//   PE02 the expression of that row, put into the field: 1000000000001 (it was written with 12 digits, 1000000000000)
//   PE03 1000000000000.005, no tax, nearest: …000.01 (half away from zero; it was …000.00)
//   PE04 (as before) 1,234.50 with 19 %, nearest: 1,469.06 (T2 of 1.16.0); 19.99 with 7.7 %: 21.53
//   PE05 (as before, Japanese, down) 1500, 10 % off, tax 8 %: 1,458円, tax 108円, saved 162円; with tax 1100 at 10 %: 1,000円 and 100円
//   PE--  no page errors
// Usage: node tests/ui/test-priceexact210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((lang) => {
    try {
      if (sessionStorage.getItem('pe')) return; sessionStorage.setItem('pe', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Price: discount and tax|値段：割引と税/.test(b.textContent)).click(); await wait(900);
  });
  return { ctx, page };
}
// (the price tool again, after the expression was put into the field)
async function open2(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Price: discount and tax|値段：割引と税/.test(b.textContent)).click(); await wait(900);
  });
}
// boxes and selects set (k: value), then the rows of the tool: [[name, value]]
async function fill(page, vals) {
  return page.evaluate(async (vals) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // (the choices are rows of buttons: dir add / remove, round down / near / up)
    const SEG = { dir: ['add', 'remove'], round: ['down', 'near', 'up'] };
    for (const [k, v] of Object.entries(vals)) {
      const box = document.querySelector('.panel.open [data-k="' + k + '"]');
      if (SEG[k]) { box.querySelectorAll('button')[SEG[k].indexOf(v)].click(); await wait(300); continue; }
      const b = box.querySelector('input');
      b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(300);
    }
    await wait(800);
    return Array.from(document.querySelectorAll('.panel.open .geo-row')).map((r) => [(r.querySelector('.geo-name') || {}).textContent || '', (r.querySelector('.geo-val') || {}).textContent || '']);
  }, vals);
}
const val = (rows, re) => (rows.find((r) => re.test(r[0])) || [])[1] || '';

(async () => {
  const browser = await chromium.launch();
  {
    const { ctx, page } = await open(browser, 'en');
    const a = await fill(page, { dir: 'add', price: '1000000000001', tax: '0', off: '', round: 'down' });
    const b = await fill(page, { price: '1000000000000' });
    check('PE01', '1000000000001 with no tax: 1,000,000,000,001; 1000000000000: 1,000,000,000,000',
      /^1,000,000,000,001(\.00)?$/.test(val(a, /^With tax/)) && /^1,000,000,000,000(\.00)?$/.test(val(b, /^With tax/)), { a, b });
    await fill(page, { price: '1000000000001' });
    await page.evaluate(() => document.querySelector('.panel.open .geo-row').click()); await sleep(600);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Put the expression/.test(x.textContent)); if (b) b.click(); }); await sleep(800);
    const ex = await page.evaluate(() => document.getElementById('expr').value);
    check('PE02', 'its expression, put into the field: 1000000000001', /1000000000001/.test(ex.replace(/[\s,\u202f]/g, '')), ex);
    await open2(page);
    const c = await fill(page, { price: '1000000000000.005', round: 'near' });
    check('PE03', '1000000000000.005, no tax, nearest: …000.01', /^1,000,000,000,000\.01$/.test(val(c, /^With tax/)), c);
    const d = await fill(page, { price: '1234.50', tax: '19' });
    const e = await fill(page, { price: '19.99', tax: '7.7' });
    check('PE04', '1,234.50 with 19 %, nearest: 1,469.06; 19.99 with 7.7 %: 21.53', val(d, /^With tax/) === '1,469.06' && val(e, /^With tax/) === '21.53', { d, e });
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, 'ja');
    const a = await fill(page, { dir: 'add', price: '1500', off: '10', tax: '8', round: 'down' });
    const b = await fill(page, { dir: 'remove', price: '1100', tax: '10' });
    check('PE05', '1500, 10 % off, 8 %: 1,458円, tax 108円, saved 162円; with tax 1100 at 10 %: 1,000円 and 100円',
      val(a, /^税込/) === '1,458円' && val(a, /^税$/) === '108円' && val(a, /^安くなった額/) === '162円' && val(b, /^税抜/) === '1,000円' && val(b, /^税$/) === '100円', { a, b });
    await ctx.close();
  }
  check('PE--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
