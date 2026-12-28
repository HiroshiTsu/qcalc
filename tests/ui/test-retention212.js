// (feature/retention-2612, the owner's request of 12-16 05:38) The first start and the Pro panel.
//   RT01 an empty history offers exactly 3 examples to tap: a fraction kept exact, a price with a percentage of the language, a graph
//   RT02 a tap on the first computes it at once: 1/3 + 1/4 = 7/12 (exact), and the history has its line
//   RT03 the Pro panel, not bought: a strip at the top: high precision first (its digits, "200000" in its line: it has no photo; ChatGPT's
//        proposal of 12-16), then the photos of the Pro features (the photos already in the app: no new file), each with its line of
//        what it gives and an alt text, every photo loaded
//   RT04 the Pro panel when bought: no strip (nothing to sell)
//   RT05 the examples that left the first screen are in "Examples and tips" (Everyday examples): the unit of the language, and the
//        loan of the language, which opens the loan tool with its amount (ja: 30,000,000; en: 300,000)
//   RT--  no page errors
// Usage: node tests/ui/test-retention212.js http://127.0.0.1:8787/ [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANG = ARGS.lang('ja');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail) : '')); }
async function open(browser, pro) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: LANG === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((lang) => {
    try {
      if (sessionStorage.getItem('rt')) return; sessionStorage.setItem('rt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
    } catch (e) { }
  }, LANG);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
const proPanel = (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  document.getElementById('btn-menu').click(); await wait(500);
  const b = Array.from(document.querySelectorAll('#drawer button')).find((x) => /QCalc Pro/.test(x.textContent)); if (b) b.click(); await wait(1500);
  const p = document.querySelector('.panel.open');
  const strip = p && p.querySelector('.pro-strip');
  if (!strip) return { strip: false };
  const items = Array.from(strip.querySelectorAll('figure'));
  return { strip: true, n: items.length, first: p.querySelector('.pro-strip') === p.querySelector('.panel-body, .pbody, .body') ? 'body' : 'in',
    caps: items.map((f) => (f.querySelector('figcaption') || {}).textContent || ''), digits: !!items[0].querySelector('.pro-digits') && !items[0].querySelector('img'),
    alts: items.slice(1).map((f) => (f.querySelector('img') || {}).alt || ''),
    loaded: items.slice(1).map((f) => { const i = f.querySelector('img'); return !!(i && i.complete && i.naturalWidth > 0); }) };
});
(async () => {
  const browser = await chromium.launch();
  try {
    let { ctx, page } = await open(browser, false);
    const chips = await page.evaluate(() => Array.from(document.querySelectorAll('.empty .ex-chip:not([data-task])')).map((b) => b.textContent.trim()));
    check('RT01', 'an empty history offers 3 examples: a fraction, a price with %, a graph', chips.length === 3 && /1\s*\/\s*3\s*\+\s*1\s*\/\s*4|^⅓/.test(chips[0]) && /%/.test(chips[1]) && /y\s*=/.test(chips[2]), chips);
    await page.evaluate(() => document.querySelector('.empty .ex-chip:not([data-task])').click());
    await page.waitForFunction(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).length > 0; }, null, { timeout: 60000 }).catch(() => { });
    await sleep(800);
    const h = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a[a.length - 1] || null; });
    check('RT02', 'a tap computes the fraction at once: 7/12, exact', !!h && /7\s*\/\s*12/.test(h.result) && !h.approx, h && { expr: h.expr, result: h.result, approx: h.approx });
    const s = await proPanel(page);
    check('RT03', 'the Pro panel, not bought: high precision first (its digits), then photos with their lines and alt texts, all loaded',
      s.strip && s.n >= 5 && s.digits && /200\s?000/.test(s.caps[0]) && s.caps.every((c) => c.length > 5) && s.alts.every((a) => a.length > 2) && s.loaded.every(Boolean), s);
    await ctx.close();
    // RT05
    ({ ctx, page } = await open(browser, false));
    const ex = await page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.querySelector('.empty .ex-more') || document.querySelector('#drawer [data-menu="examples"]')).click(); await wait(800);
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const g = p && p.querySelector('.ex-group');
      const rows = g ? Array.from(g.querySelectorAll('.ex-row')).map((r) => r.textContent.trim()) : [];
      const loan = g && g.querySelector('.ex-row.ex-open');
      if (!loan) return { title: g && g.querySelector('.ex-title').textContent, rows };
      loan.click(); await wait(1500);
      const t = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { title: g.querySelector('.ex-title').textContent, rows, amount: (t.querySelector('[data-k="amount"] input') || {}).value || '' };
    });
    const want = LANG === 'ja' ? { title: '身近な例', unit: /坪/, amount: '30000000' } : { title: 'Everyday examples', unit: /mph/, amount: '300000' };
    check('RT05', 'Examples and tips: ' + ex.title + ' with the unit and the loan of the language; the loan opens its tool (' + ex.amount + ')',
      ex.title === want.title && ex.rows.length === 2 && want.unit.test(ex.rows[0]) && (ex.amount || '').replace(/[,.\s]/g, '') === want.amount, ex);
    await ctx.close();
    ({ ctx, page } = await open(browser, true));
    const s2 = await proPanel(page);
    check('RT04', 'the Pro panel when bought: no strip', s2.strip === false, s2);
    await ctx.close();
  } finally { await browser.close(); }
  check('RT--', 'no page errors', errors.length === 0, errors.slice(0, 3));
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; });
