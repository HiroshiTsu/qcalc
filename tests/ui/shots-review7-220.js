// Screens before and after fix/review7-stats-input (ChatGPT's review of 12-21) for ui-review/review7-220/: the test server's page (the
// engine of the PC, Giac), 360 × 740, Japanese and German. Not a test.
//   formula-units (A10)  30° and 5 selected: the bar refuses the sum (units), then ⋯ › "the sum as a formula": before, #1 + #2 in the field;
//                        after, the same reason as the bar and nothing in the field
//   stats-near    (A16)  the statistics of 9007199254740993 and 9007199254740992: before, the results as if exact (the sum 18014398509481984);
//                        after, with ≈
//   stats-near2   (A16, 12-21 12:27) two columns with such values: before, "every x is the same" or a line from the numbers; after, the line,
//                        r and R² "—" with the reason, the means in decimals
//   stats-format  (A15)  a table kept with the decimal point (4.500), the format made "1,5", then 1,234 and 2,345 of the history sent to the
//                        statistics: before, 1234 and 2345; after, 1,234 and 2,345
// Usage: node tests/ui/shots-review7-220.js <url> <before|after> [folder, default ui-review/review7-220]
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const [BASE = 'http://127.0.0.1:8787/', TAG = 'after', DIR = path.join(__dirname, '..', '..', 'ui-review', 'review7-220')] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(browser, lang, o = {}) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, locale: lang === 'de' ? 'de-DE' : 'ja-JP' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('r7')) return; sessionStorage.setItem('r7', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.tips', 'false');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, keep_eq: false, numfmt: o.numfmt || 'dot' }));
      for (const [k, v] of Object.entries(o.store || {})) localStorage.setItem('qalc.' + k, JSON.stringify(v));
    } catch (e) { }
  }, Object.assign({ lang }, o));
  const page = await ctx.newPage();
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (label) => page.evaluate((l) => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === l); if (k) k.click(); return !!k; }, label);
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(250); await key('=');
    for (let i = 0; i < 60 && (await hist()).length === n0; i++) await sleep(200);
    await sleep(300); await key('AC'); await sleep(200);
  };
  const clickSheet = async (re) => { for (let i = 0; i < 60; i++) { const ok = await page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => new RegExp(src).test(x.textContent)); if (b) b.click(); return !!b; }, re.source); if (ok) return true; await sleep(100); } return false; };
  // select lines a and b: ⋯ of a › Select, then a tap on b
  const part = async (n, sel) => { const e = (await page.evaluateHandle((a) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === a[0]); return it && it.querySelector(a[1]); }, [n, sel])).asElement(); await e.scrollIntoViewIfNeeded(); await e.click(); };
  const select = async (a, b) => {
    await part(a, '.h-more');
    await clickSheet(/選ぶ（合計|Auswählen: Summe/); await sleep(800);
    await part(b, '.h-expr');
    await sleep(2500);
  };
  return { ctx, page, calc, clickSheet, select };
}
const shot = (page, name) => page.screenshot({ path: path.join(DIR, name + '-' + TAG + '.png') });
(async () => {
  fs.mkdirSync(DIR, { recursive: true });
  const b = await chromium.launch();
  for (const lang of ['ja', 'de']) {
    // A10
    {
      const H = await open(b, lang);
      await H.calc('30°'); await H.calc('5'); await H.select(1, 2);
      await shot(H.page, 'formula-units-bar-' + lang);
      await H.page.evaluate(() => document.querySelector('.hselbar .hs-more').click());
      await H.clickSheet(/合計を式|Summe als Formel/); await sleep(1500);
      await shot(H.page, 'formula-units-' + lang);
      console.log(lang, 'A10 field:', await H.page.evaluate(() => document.getElementById('expr').value), '| toast:', await H.page.evaluate(() => (document.getElementById('toast') || {}).textContent));
      await H.ctx.close();
    }
    // A16
    {
      const H = await open(b, lang, { store: { stats: { cols: 1, rows: [['9007199254740993'], ['9007199254740992']], fmt: lang === 'de' ? ',.' : '.,' } }, numfmt: lang === 'de' ? 'comma' : 'dot' });
      await H.page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="stats"]').click(); });
      await sleep(1500);
      await H.page.evaluate(() => { const o = document.querySelector('.panel.open .geo-row'); if (o) o.scrollIntoView({ block: 'start' }); });
      await sleep(400);
      await shot(H.page, 'stats-near-' + lang);
      console.log(lang, 'A16 rows:', await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .geo-row')).slice(0, 4).map((r) => r.textContent.replace(/\s+/g, ' ')).join(' | ')));
      await H.ctx.close();
    }
    // A16, two columns (12-21 12:27)
    {
      const H = await open(b, lang, { store: { stats: { cols: 2, rows: [['9007199254740993', '1'], ['9007199254740992', '2'], ['1', '3']], fmt: lang === 'de' ? ',.' : '.,' } }, numfmt: lang === 'de' ? 'comma' : 'dot' });
      await H.page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="stats"]').click(); });
      await sleep(1500);
      await H.page.evaluate(() => { const o = document.querySelector('.panel.open .stat-msg, .panel.open .msg, .panel.open .geo-row'); if (o) o.scrollIntoView({ block: 'center' }); });
      await sleep(400);
      await shot(H.page, 'stats-near2-' + lang);
      console.log(lang, 'A16 two columns:', await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .geo-row')).slice(0, 4).map((r) => r.textContent.replace(/\s+/g, ' ')).join(' | ')));
      await H.ctx.close();
    }
    // A15
    {
      const H = await open(b, lang, { store: { stats: { cols: 1, rows: [['4.500']], fmt: '.,' } }, numfmt: 'comma' });
      await H.calc('1,234'); await H.calc('2,345'); await H.select(1, 2);
      await H.page.evaluate(() => document.querySelector('.hselbar .hs-more').click());
      await H.clickSheet(/統計で見る|In der Statistik/); await sleep(1800);
      await shot(H.page, 'stats-format-' + lang);
      console.log(lang, 'A15 cells:', await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open input')).map((i) => i.value).filter(Boolean).slice(0, 4).join(' / ')));
      await H.ctx.close();
    }
  }
  await b.close();
})();
