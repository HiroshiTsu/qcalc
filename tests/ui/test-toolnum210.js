// (2.1.0, fix/tool-numbers, B-10 A03: ChatGPT's second review of 12-13) The numbers in the boxes of the tools and the number format.
// boxNum dropped every "." (a decimal comma) or "," (a decimal point) wherever it was, and a tool kept its boxes as typed: the price tool
// with 1000 and a tax of 1.5 % (a decimal point) was 1015; with a decimal comma set, the same box was read 15 %: 1150. Now the separator
// of the groups is taken only between groups of three digits, and the boxes kept are written again in the number format of now.
//   TN01 the price tool, 1000 and 1.5 % (a decimal point): 1,015; the format set to a decimal comma (Settings, the page as it is): the box
//        "1,5", the answer 1.015 (it was 1.150)
//   TN02 the same after the app is started again (the boxes kept with their format): "1,5" and 1.015
//   TN03 a decimal comma, typed: 1.5 is refused (it was 15 %: 1.150), 1,5 → 1.015, 1.500,5 → 1500.5 in the price box (1.523,01 with 1,5 %);
//        3割 and 1万 as before
//   TN04 a decimal point, typed: 1,5 is refused (it was 15 %), 1,500.5 → 1,523.01 (1,5 groups: 1,500); 1.5 → 1,015
//   TN--  no page errors
// Usage: node tests/ui/test-toolnum210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', numfmt: 'dot' }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('tn')) return; sessionStorage.setItem('tn', '1');
      // (TN02: the app started again, the format set to tn.fmt meanwhile: what the page kept stays)
      const again = localStorage.getItem('tn.fmt');
      if (again) {
        const t = localStorage.getItem('qalc.settings') || '{}', s = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
        s.numfmt = again; localStorage.setItem('qalc.settings', JSON.stringify(s)); localStorage.removeItem('tn.fmt'); return;
      }
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
// the price tool opened (from the menu's tools)
async function price(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Price: discount and tax/.test(b.textContent)).click(); await wait(900);
  });
}
// boxes set (k: value), then what the tool shows: { boxes, main (the first row's value), msg, bad (the boxes marked) }
async function fill(page, vals) {
  return page.evaluate(async (vals) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const box = (k) => document.querySelector('.panel.open [data-k="' + k + '"] input');
    for (const [k, v] of Object.entries(vals || {})) { const b = box(k); b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(300); }
    await wait(700);
    const boxes = {};
    for (const k of ['price', 'off', 'tax']) { const b = box(k); if (b) boxes[k] = b.value; }
    const main = document.querySelector('.panel.open .tool-main .geo-val');
    const msg = document.querySelector('.panel.open .geo-msg');
    return { boxes, main: main ? main.textContent : '', msg: msg ? msg.textContent : '', bad: Array.from(document.querySelectorAll('.panel.open [aria-invalid="true"]')).length };
  }, vals);
}
async function setFormat(page, k) {
  await page.evaluate(async (k) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)).click(); await wait(900);
    const sel = Array.from(document.querySelectorAll('.panel.open select')).find((s) => Array.from(s.options).some((o) => o.value === 'comma'));
    sel.value = k; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
  }, k);
}

(async () => {
  const browser = await chromium.launch();
  // TN01, TN02
  let P = await open(browser, { numfmt: 'dot' });
  await price(P.page);
  const a = await fill(P.page, { price: '1000', off: '', tax: '1.5' });
  await setFormat(P.page, 'comma');
  await price(P.page);
  const b = await fill(P.page, {});
  check('TN01', 'a decimal point: ' + a.main + ' (tax ' + a.boxes.tax + '); a decimal comma set: ' + b.main + ' (tax ' + b.boxes.tax + ')', /^1,015(\.00)?$/.test(a.main) && b.boxes.tax === '1,5' && /^1\.015(,00)?$/.test(b.main), { a, b });
  await P.ctx.close();
  P = await open(browser, { numfmt: 'dot' });
  await price(P.page);
  await fill(P.page, { price: '1000', off: '', tax: '1.5' });
  await sleep(800);
  await P.page.evaluate(() => localStorage.setItem('tn.fmt', 'comma'));
  await P.page.close();
  // (the app started again with a decimal comma: the boxes as kept)
  const page2 = await P.ctx.newPage();
  page2.on('pageerror', (e) => errors.push(e.message));
  await page2.goto(BASE + '?pro=all');
  await page2.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await price(page2);
  const c = await fill(page2, {});
  check('TN02', 'started again with a decimal comma: ' + c.main + ' (tax ' + c.boxes.tax + ')', c.boxes.tax === '1,5' && /^1\.015(,00)?$/.test(c.main), c);
  await P.ctx.close();
  // TN03
  P = await open(browser, { numfmt: 'comma' });
  await price(P.page);
  const d1 = await fill(P.page, { price: '1000', off: '', tax: '1.5' });
  const d2 = await fill(P.page, { tax: '1,5' });
  const d3 = await fill(P.page, { price: '1.500,5' });
  const d4 = await fill(P.page, { price: '1万', tax: '' });
  const d5 = await fill(P.page, { price: '1000', off: '3割' });
  check('TN03', 'a decimal comma: 1.5 → ' + (d1.main || d1.msg) + ' | 1,5 → ' + d2.main + ' | 1.500,5 → ' + d3.main + ' | 1万 → ' + d4.main + ' | 3割引 → ' + d5.main,
    !/1\.150/.test(d1.main) && (d1.bad > 0 || !!d1.msg) && /^1\.015(,00)?$/.test(d2.main) && /^1\.523(,\d+)?$/.test(d3.main) && /^10\.000(,00)?$/.test(d4.main) && /^700(,00)?$/.test(d5.main), [d1, d2, d3, d4, d5]);
  await P.ctx.close();
  // TN04
  P = await open(browser, { numfmt: 'dot' });
  await price(P.page);
  const e1 = await fill(P.page, { price: '1000', off: '', tax: '1,5' });
  const e2 = await fill(P.page, { price: '1,500.5', tax: '1.5' });
  const e3 = await fill(P.page, { price: '1000' });
  check('TN04', 'a decimal point: 1,5 → ' + (e1.main || e1.msg) + ' | 1,500.5 → ' + e2.main + ' | 1.5 → ' + e3.main,
    !/1,150/.test(e1.main) && (e1.bad > 0 || !!e1.msg) && /^1,523(\.\d+)?$/.test(e2.main) && /^1,015(\.00)?$/.test(e3.main), [e1, e2, e3]);
  await P.ctx.close();
  check('TN--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
