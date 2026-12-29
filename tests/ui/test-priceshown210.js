// (2.1.0, fix/price-shown-value, B-10 R6-06: ChatGPT's sixth review of 12-14, J6-02) A price with tax rounded as its purpose (to the yen,
// down) and then shown with fewer digits (the digits of the price tool: 2 significant): kept in the history, the line keeps the amount
// (1,648) for #n, not what is shown (1,600); its ≈ is that of a value shown rounded, not of an approximate calculation (no ± for #n);
// the menu of the line says both and how the amount was rounded. On the page, with the engine.
//   PS01 (R6-06) 1,499 yen, tax 10 %, rounded down, the price shown with 2 significant digits: the row "税込" 1,600円; kept from its sheet:
//        the line keeps 1648 (it was 1600), ≈; #n + 1 = 1649 (it was 1601)
//   PS02 (J6-02) the menu of the line says 表示 1,600円 ／ 次の計算 1,648円 ／ 1円未満は切り捨て
//   PS03 (R6-06) the app started again: #n + 1 = 1649 still, and its menu says it still
//   PS04 (R6-06) kept with the button under the row (not its sheet): the same, 1648 and #n + 1 = 1649
//   PS05 (R6-06) the price with tax 1,649 yen → before tax (10 %, down): 1,499 shown 1,500円; kept: 1499, #n + 1 = 1500
//   PS06 (R6-06) the recommended digits (1,648円 shown): kept, the line says = (not ≈), #n + 1 = 1649, nothing more in its menu
//   PS07 (R6-06, R6-03) the line exported and read back into an empty history: #n + 1 = 1649 (not 1649 ± 0.5)
//   PS08 English: "Shown 1,600 · the next calculations use 1,648 · Rounded down to 1 JPY" (a yen price in English, no 円)
//   PS--  no page errors
// Usage: node tests/ui/test-priceshown210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: o.locale || 'ja-JP' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ps')) return; sessionStorage.setItem('ps', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'ja')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
      if (o.digits) localStorage.setItem('qalc.digits.price', JSON.stringify(o.digits));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length > n0; }, n0, { timeout: 60000 }).catch(() => { });
    const h = await hist(); return h[h.length - 1];
  };
  // the price tool: 1499, tax 10, down; the row "税込" (With tax) kept from its sheet; the row's value
  const keepPrice = async (o) => page.evaluate(async (o) => {
    o = Object.assign({ dir: 'add', price: '1499', via: 'sheet' }, o || {});
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.getAttribute('data-tool') === 'price').click(); await wait(1200);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    P.querySelector('[data-k="dir"] button[data-v="' + o.dir + '"]').click(); await wait(300);
    P.querySelector('[data-k="round"] button[data-v="down"]').click();
    for (const [k, v] of [['price', o.price], ['tax', '10'], ['off', '']]) { const b = P.querySelector('[data-k="' + k + '"] input'); if (b) { b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true })); } }
    await wait(900);
    const r = P.querySelector('.tool-out .geo-row');
    const shown = r.querySelector('.geo-val').textContent;
    if (o.via === 'button') Array.from(P.querySelectorAll('.tool-acts button')).find((x) => /履歴に残す|Keep in the history/.test(x.textContent)).click();
    else { r.click(); await wait(400); Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /履歴に残す|Keep it in the history/.test(x.textContent)).click(); }
    await wait(500);
    for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    return shown;
  }, o);
  const menuTitle = async (back) => {
    await page.evaluate((back) => { const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1 - (back || 0)]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); }, back);
    await sleep(600);
    const t = await page.evaluate(() => ((document.querySelector('#sheet.open .stitle') || {}).textContent || ''));
    await page.evaluate(() => { const c = Array.from(document.querySelectorAll('#sheet.open button')).pop(); if (c) c.click(); });
    await sleep(300);
    return t;
  };
  const exportText = async () => {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history|履歴を書き出す/.test(x.textContent)).click();
    })]);
    return require('fs').readFileSync(await dl.path(), 'utf8');
  };
  const read = async (text) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file|履歴を読み込む/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(1200);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end|後ろに足す/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
  };
  const restart = async () => {
    await page.reload();
    await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(800);
  };
  return { ctx, page, hist, calc, keepPrice, menuTitle, exportText, read, restart };
}

(async () => {
  const browser = await chromium.launch();
  let text = '';
  const SIG2 = { m: 'sig', n: 2, zeros: false };
  {
    const P = await open(browser, { digits: SIG2 });
    const shown = await P.keepPrice();
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('PS01', '税込 shown ' + shown + '; kept: ' + JSON.stringify([k.result, k.input, !!k.approx, !!k.shownRound]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      /^1,600円$/.test(shown) && k.input === '1648' && !!k.approx && !!c && c.result === '1649', { shown, k, c });
    const t = await P.menuTitle(1);
    check('PS02', 'the menu of the line: "' + t.replace(/\n/g, ' | ') + '"', /表示 1,600円 ／ 次の計算 1,648円 ／ 1円未満は切り捨て/.test(t), t);
    text = await P.exportText();
    await P.restart();
    const c2 = await P.calc('#' + k.n + ' + 1');
    const t2 = await P.menuTitle(2);
    check('PS03', 'the app started again: #' + k.n + ' + 1 = ' + (c2 && c2.result) + '; the menu: "' + t2.replace(/\n/g, ' | ') + '"',
      !!c2 && c2.result === '1649' && /表示 1,600円 ／ 次の計算 1,648円 ／ 1円未満は切り捨て/.test(t2), { c2, t2 });
    await P.ctx.close();
  }
  {
    const P = await open(browser, { digits: SIG2 });
    const shown = await P.keepPrice({ via: 'button' });
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('PS04', 'kept with the button under the row: ' + shown + ' → ' + JSON.stringify([k.result, k.input, !!k.approx]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      /^1,600円$/.test(shown) && k.input === '1648' && !!c && c.result === '1649', { shown, k, c });
    const shown2 = await P.keepPrice({ dir: 'remove', price: '1649' });
    const h2 = await P.hist(), k2 = h2[h2.length - 1] || {};
    const c2 = await P.calc('#' + k2.n + ' + 1');
    check('PS05', 'with tax 1,649 → before tax: ' + shown2 + ' → ' + JSON.stringify([k2.result, k2.input, !!k2.approx]) + '; #' + k2.n + ' + 1 = ' + (c2 && c2.result),
      /^1,500円$/.test(shown2) && k2.input === '1499' && !!c2 && c2.result === '1500', { shown2, k2, c2 });
    await P.ctx.close();
  }
  {
    const P = await open(browser, {});
    const shown = await P.keepPrice();
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    const t = await P.menuTitle(1);
    check('PS06', 'the recommended digits: 税込 ' + shown + '; kept ' + JSON.stringify([k.result, k.input, !!k.approx]) + '; #' + k.n + ' + 1 = ' + (c && c.result) + '; nothing more in the menu',
      /^1,648円$/.test(shown) && !k.approx && !k.shownRound && !!c && c.result === '1649' && !/次の計算/.test(t), { shown, k, c, t });
    await P.ctx.close();
  }
  {
    const P = await open(browser, {});
    await P.read(text);
    const h = await P.hist(), k = h.find((l) => l.noans) || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('PS07', 'exported and read back: ' + JSON.stringify([k.result, k.input, !!k.approx, !!k.shownRound]) + '; #' + k.n + ' + 1 = ' + (c && c.result), k.input === '1648' && !!c && c.result === '1649' && !c.approx, { k, c });
    await P.ctx.close();
  }
  {
    const P = await open(browser, { lang: 'en', locale: 'ja-JP', digits: SIG2 });
    await P.keepPrice();
    const t = await P.menuTitle(0);
    check('PS08', 'English: "' + t.replace(/\n/g, ' | ') + '"', /Shown 1,600 · the next calculations use 1,648 · Rounded down to 1 JPY/.test(t), t);
    await P.ctx.close();
  }
  check('PS--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
