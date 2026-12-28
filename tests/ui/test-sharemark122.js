// QCalc 1.22.0 (the owner's choice of 12-05, 4): the small "QCalc" in the corner of the pictures shared or saved (graphs, tables,
// answers); a setting, on at first, for everyone; no address or link in the picture or its text
//   SM01 Settings › More settings: the row "A small "QCalc" in the corner of the pictures you share", on for a new phone
//   SM02 an answer: "Share as a picture" in the menu of its line; a PNG with the expression, the answer and "QCalc" at the bottom
//        right; the text that goes with it has no address (no http, www or play.google)
//   SM03 the setting off: the same picture without the mark (nothing drawn in that corner)
//   SM04 the 2D graph without QCalc Pro: the mark in the band, at most 800 pixels wide; with the setting off, no mark (as with Pro
//        until 1.21)
//   SM05 QCalc Pro: the graph at full resolution (wider than 800 pixels on a phone of 3× pixels), with the mark (the setting is on:
//        saved on; (12-06) a phone of an earlier version with Pro starts with it off, SM08)
//   SM06 the table of values and the table of a tool (Loan): "Share as a picture", with the mark
//   SM07 the Pro panel: "GIF and pictures at full resolution" (no more "without the mark")
//   SM08 (the owner's choice of 12-06) a phone of an earlier version (settings saved without the mark, a history) with QCalc Pro, at the
//        first start of 1.22: the setting off and saved (qalc.mark122 "off"), the picture without the mark, as until 1.21; turned on, the
//        mark; opened again, it stays on (decided once)
//   SM09 the same phone without Pro: on (qalc.mark122 "on"), with the mark; a new phone with Pro: on
//   SM10 a phone with Pro whose settings already have the mark on (a test build of 1.22): kept on
//   SM--  no page errors
// Usage: node test-sharemark122.js <url> [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const J = LANG === 'ja';
const T = (en, ja) => (J ? ja : en);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, deviceScaleFactor: o.dpr || 2, hasTouch: true, isMobile: true, locale: J ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript(([l, o]) => {
    try {
      if (sessionStorage.getItem('sm')) return; sessionStorage.setItem('sm', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      if (o.settings) localStorage.setItem('qalc.settings', JSON.stringify(o.settings));
      if (o.hist) localStorage.setItem('qalc.history', JSON.stringify([{ expr: '12 * 3', result: '36', base: 10, n: 1, t: 1764300000000 }]));
    } catch (e) { }
  }, [LANG, o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (o.pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  // what is handed to the share sheet
  await page.evaluate(() => { window.__shared = []; const api = { shareImage: (b64, mime, text) => window.__shared.push({ b64, mime, text }) }; if (window.QalcDev) window.QalcDev.shareImage = api.shareImage; else window.QalcDev = api; });
  const H = { ctx, page };
  H.calc = async (e) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  };
  H.menuPick = async (re) => {
    await page.evaluate(() => { const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); });
    await sleep(600);
    const items = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).map((b) => b.textContent.trim()));
    await page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => new RegExp(src).test(x.textContent)); if (b) b.click(); else window.qalcBack(); }, re.source);
    await sleep(700);
    return items;
  };
  // the last picture shared: its size, and whether something is drawn in its bottom right corner (where the mark is) and elsewhere
  H.last = () => page.evaluate(async () => {
    const it = window.__shared[window.__shared.length - 1];
    if (!it) return null;
    const img = new Image();
    await new Promise((r) => { img.onload = r; img.onerror = r; img.src = 'data:' + it.mime + ';base64,' + it.b64; });
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, at = (x, y) => { const i = (y * c.width + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    const s = c.width / 393 > 1.5 ? c.width / 560 : 1;
    // the corner: the last 70 × 30 (css) pixels of the picture, against the color of its bottom right pixel
    const k = Math.max(1, Math.round(c.width / 400)), w = 72 * k, h = 30 * k, bg = at(c.width - 2, c.height - 2);
    let ink = 0;
    for (let y = c.height - h; y < c.height; y++) for (let x = c.width - w; x < c.width; x++) { const p = at(x, y); if (Math.abs(p[0] - bg[0]) + Math.abs(p[1] - bg[1]) + Math.abs(p[2] - bg[2]) > 60) ink++; }
    return { w: c.width, h: c.height, ink, text: it.text, mime: it.mime, s };
  });
  return H;
}
const noUrl = (t) => !/https?:|www\.|play\.google|\.com\b/i.test(t || '');

(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser, {});
    const { page } = H;
    await page.evaluate(() => { document.getElementById('menu-btn') && 0; });
    const s1 = await page.evaluate(() => {
      return { def: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').share_mark };
    });
    // Settings (from the menu, as a person does: the settings panel is opened by its function on the test page)
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)); if (b) b.click(); });
    await sleep(600);
    const row = await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      if (!p) return null;
      const d = p.querySelector('details.adv-settings'); if (d) d.open = true;
      const r = Array.from(p.querySelectorAll('.setting')).find((x) => /(A small "QCalc"|共有する画像の隅)/.test((x.querySelector('.lbl') || {}).textContent || '') && x.querySelector('input'));
      return r ? { text: r.querySelector('.lbl').textContent, checked: r.querySelector('input').checked, inMore: !!r.closest('details') } : null;
    });
    check('SM01', 'More settings: "' + T('A small "QCalc" in the corner of the pictures you share', '共有する画像の隅に小さく「QCalc」を入れる') + '", on', !!row && row.checked && row.inMore && row.text.indexOf(T('A small "QCalc" in the corner of the pictures you share', '共有する画像の隅に小さく「QCalc」を入れる')) === 0, { row, s1 });
    await page.evaluate(() => window.qalcBack()); await sleep(400);
    await H.calc('integrate(x^2*sin(x), 0, pi) + 1/3');
    const items = await H.menuPick(new RegExp(T('Share as a picture', '画像で共有')));
    const a = await H.last();
    check('SM02', 'an answer: "' + T('Share as a picture', '画像で共有') + '" in its menu; a PNG with the mark at the bottom right; no address in its text',
      items.indexOf(T('Share as a picture', '画像で共有')) >= 0 && !!a && a.mime === 'image/png' && a.ink > 20 && noUrl(a.text) && a.w <= 800, { items: items.slice(0, 8), a });
    // SM03: off
    await page.evaluate(() => { const s = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}'); s.share_mark = false; localStorage.setItem('qalc.settings', JSON.stringify(s)); });
    await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(600);
    await page.evaluate(() => { window.__shared = []; if (window.QalcDev) window.QalcDev.shareImage = (b64, mime, text) => window.__shared.push({ b64, mime, text }); });
    await H.menuPick(new RegExp(T('Share as a picture', '画像で共有')));
    const b = await H.last();
    check('SM03', 'the setting off: no mark in the corner', !!b && b.ink === 0, b);
    await H.ctx.close();
  }
  // SM04: the graph without Pro, on and off
  {
    const got = [];
    for (const off of [false, true]) {
      const H = await open(browser, { dpr: 3, settings: off ? { share_mark: false, natural: false } : { natural: false } });
      const { page } = H;
      await H.calc('sin(x)');
      await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')).find((x) => /^(Graph|グラフ)$/.test(x.textContent)); b.click(); });
      await sleep(1500);
      await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('button')).find((x) => /(Share|共有)/.test(x.textContent + (x.getAttribute('aria-label') || ''))); if (b) b.click(); });
      await sleep(900);
      got.push(await H.last());
      await H.ctx.close();
    }
    check('SM04', 'the 2D graph without QCalc Pro: the mark, at most 800 px wide; off: no mark', !!got[0] && got[0].ink > 20 && got[0].w <= 800 && noUrl(got[0].text) && !!got[1] && got[1].ink === 0, got);
  }
  // SM05: Pro, full resolution with the mark
  {
    const H = await open(browser, { dpr: 3, pro: true, settings: { natural: false, share_mark: true } });
    const { page } = H;
    await H.calc('sin(x)');
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')).find((x) => /^(Graph|グラフ)$/.test(x.textContent)); b.click(); });
    await sleep(1500);
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('button')).find((x) => /(Share|共有)/.test(x.textContent + (x.getAttribute('aria-label') || ''))); if (b) b.click(); });
    await sleep(900);
    const g = await H.last();
    check('SM05', 'QCalc Pro: the graph at full resolution (wider than 800 px), with the mark', !!g && g.w > 800 && g.ink > 20, g);
    // SM06: the table of values, the loan table
    await H.calc('x^2');
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')).find((x) => /(Table of values|値の表)/.test(x.textContent)); b.click(); });
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const s = p && p.querySelector('.vt-status'); return s && /^\d+/.test(s.textContent); }, null, { timeout: 60000 });
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.vt-btns button')).find((x) => /(Share as a picture|画像で共有)/.test(x.textContent)).click(); });
    await sleep(700);
    const t1 = await H.last();
    // Pro panel row
    const proRow = await page.evaluate(() => document.body.innerText.indexOf('without the mark') >= 0);
    await page.evaluate(() => { while (document.querySelector('.panel.open')) { window.qalcBack(); if (!document.querySelector('.panel.open')) break; } });
    await sleep(400);
    await H.calc('1');
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')); });
    await H.ctx.close();
    check('SM06a', 'the table of values: a picture with the mark', !!t1 && t1.ink > 20 && /QCalc/.test(t1.text) && noUrl(t1.text), t1);
  }
  {
    const H = await open(browser, { pro: true, settings: { natural: false, share_mark: true } });
    const { page } = H;
    // the loan tool with its table (from the code of the tool list: the tool opened by its name in the menu of tools)
    await page.evaluate(() => { localStorage.setItem('qalc.tool.loan', JSON.stringify({ amount: '2000000', rate: '3', years: '5', method: 'equal' })); });
    const opened = await page.evaluate(async () => {
      const open = Array.from(document.querySelectorAll('#drawer > button')).find((b) => /(Tools|道具|ツール)/.test(b.textContent));
      if (open) open.click();
      await new Promise((r) => setTimeout(r, 600));
      const t = Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /(Loan|ローン)/.test(b.textContent));
      if (t) t.click();
      await new Promise((r) => setTimeout(r, 1500));
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const b = p && Array.from(p.querySelectorAll('.tool-tbl-btns button')).find((x) => /(Share as a picture|画像で共有)/.test(x.textContent));
      if (b) b.click();
      return { tool: !!t, btn: !!b, title: p ? p.querySelector('.ptitle').textContent : null };
    });
    await sleep(700);
    const t2 = await H.last();
    check('SM06b', 'the table of a tool (Loan): "' + T('Share as a picture', '画像で共有') + '" with the mark', opened.btn && !!t2 && t2.ink > 20, { opened, t2 });
    const pro = await page.evaluate(async () => { const src = Array.from(document.scripts).map((s) => s.src); return null; });
    await H.ctx.close();
  }
  {
    const H = await open(browser, { settings: { natural: false } });
    // ((2.2.0, 12-20) the texts are written tr('t.<id>', 'English', '日本語') since the IDs of D-060【１】 (refactor/i18n-ids): the English is
    // looked for after an ID, or first as before (until then only tr('GIF … found it, and SM07 failed with the text there)
    const txt = await H.page.evaluate(async () => { const r = await fetch('app.js'); const s = await r.text(); const has = (en) => new RegExp("tr\\((?:'t\\.[a-z0-9.-]+', )?'" + en + "'").test(s); return { old: has('GIF and pictures without the mark'), now: has('GIF and pictures at full resolution') }; });
    check('SM07', 'QCalc Pro: "GIF and pictures at full resolution" (no "without the mark")', !txt.old && txt.now, txt);
    await H.ctx.close();
  }
  // SM08–SM10: the setting at the first start of 1.22
  {
    const st = (page) => page.evaluate(() => ({ mark: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.mark122')) || 'null'), saved: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').share_mark }));
    const shareAnswer = async (H) => { await H.page.evaluate(() => { window.__shared = []; if (window.QalcDev) window.QalcDev.shareImage = (b64, mime, text) => window.__shared.push({ b64, mime, text }); }); await H.calc('2 + 3'); await H.menuPick(new RegExp(T('Share as a picture', '画像で共有'))); return H.last(); };
    const row = (page) => page.evaluate(async () => {
      const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)); if (b) b.click();
      await new Promise((r) => setTimeout(r, 600));
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const d = p.querySelector('details.adv-settings'); if (d) d.open = true;
      const r = Array.from(p.querySelectorAll('.setting')).find((x) => /(A small "QCalc"|共有する画像の隅)/.test((x.querySelector('.lbl') || {}).textContent || '') && x.querySelector('input'));
      return r ? r.querySelector('input').checked : null;
    });
    const H = await open(browser, { pro: true, hist: true, settings: { natural: false, auto_rates: false } });
    const s8 = await st(H.page), r8 = await row(H.page);
    await H.page.evaluate(() => { while (document.querySelector('.panel.open')) { window.qalcBack(); if (!document.querySelector('.panel.open')) break; } }); await sleep(300);
    const p8 = await shareAnswer(H);
    // turned on, then the app opened again
    await H.page.evaluate(() => { const s = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings'))); s.share_mark = true; localStorage.setItem('qalc.settings', JSON.stringify(s)); });
    await H.page.reload(); await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(600);
    const s8b = await st(H.page), p8b = await shareAnswer(H);
    await H.ctx.close();
    check('SM08', 'an earlier phone with Pro at the first start of 1.22: the setting off and saved (decided once), no mark; turned on: the mark, still on after opening again',
      s8.mark === 'off' && s8.saved === false && r8 === false && !!p8 && p8.ink === 0 && s8b.mark === 'off' && s8b.saved === true && !!p8b && p8b.ink > 20, { s8, r8, p8, s8b, p8b });
    const H9 = await open(browser, { hist: true, settings: { natural: false, auto_rates: false } });
    const s9 = await st(H9.page), p9 = await shareAnswer(H9);
    await H9.ctx.close();
    const H9b = await open(browser, { pro: true });
    const s9b = await st(H9b.page);
    await H9b.ctx.close();
    check('SM09', 'the same phone without Pro: on, with the mark; a new phone with Pro: on',
      s9.mark === 'on' && s9.saved !== false && !!p9 && p9.ink > 20 && s9b.mark === 'on' && s9b.saved !== false, { s9, p9, s9b });
    const H10 = await open(browser, { pro: true, hist: true, settings: { natural: false, share_mark: true } });
    const s10 = await st(H10.page);
    await H10.ctx.close();
    check('SM10', 'Pro with the setting already saved on: kept on', s10.mark === 'on' && s10.saved === true, s10);
  }
  check('SM--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
