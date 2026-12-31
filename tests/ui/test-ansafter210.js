// (2.1.0, fix/ans-after-restore, B-10 H04 of ChatGPT's review of 12-13) After the history is replaced (Import data…, Reset everything,
// their Undo, a change put back at the start), "ans" is the answer of the history's line that is ans, or none (as a new engine), never
// the ans of the history of before. The app keeps the engine's ans for its next start (Engine.java; the test server with
// qalc.dev.app), so the engine starts again with the old ans unless the page gives it.
//   AA01 2 + 3 (ans 5), a file with 9 + 0 = 9 read in: ans + 1 = 10
//   AA02 then Undo: the history 2 + 3 back, ans + 1 = 6
//   AA03 2 + 3, Reset everything (the history): ans + 1 as on a new engine (until then 6)
//   AA04 then Undo of the reset: ans + 1 = 6
//   AA05 2 + 3, a file with an empty history read in: ans + 1 as on a new engine (until then 6)
//   AA06 2 + 3, a file whose history is 9 + 0 = 9 then a line of a tool of IT: ans + 1 = 10 (the line of the tool is not ans, B-10 A02)
//   AA07 2 + 3, 7 + 1 (ans 8), then the app ended while a file was read in (the copy for Undo has only 2 + 3): at the start that history is
//        put back and ans + 1 = 6 (not 9)
//   AA--  no page errors
// Usage: node test-ansafter210.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const { reloads } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const TMP = fs.mkdtempSync(path.join(process.env.AA_TMP || os.tmpdir(), 'aa210-'));
const LINE9 = { expr: '9 + 0', result: '9', base: 10, n: 7, t: 1765000000000 };
const file = (name, o) => { const f = path.join(TMP, name); fs.writeFileSync(f, JSON.stringify(o)); return f; };
const backup = (keys) => ({ format: 'qcalc-backup', version: 1, app: '2.1.0', created: new Date().toISOString(), parts: ['history'], keys });
let appNo = 0;

async function open(browser, seed) {
  const app = 'aa210-' + Date.now() + '-' + (++appNo);
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(([app, seed]) => {
    try {
      if (sessionStorage.getItem('aa')) return; sessionStorage.setItem('aa', '1'); localStorage.clear();
      localStorage.setItem('qalc.dev.app', app);
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.skintip', '"2026-12-01"');
      localStorage.setItem('qalc.backuptip', '"2026-12-01"'); localStorage.setItem('qalc.settings', '{"natural":false}');
      for (const [k, v] of Object.entries(seed || {})) localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { }
  }, [app, seed]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await ready(); await sleep(700);
  const H = { ctx, page, ready };
  H.got = (k) => page.evaluate((k) => { const t = localStorage.getItem(k); if (t === null) return null; const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return j === '' ? null : JSON.parse(j); }, k);
  H.hist = async () => ((await H.got('qalc.history')) || []).map((h) => [h.n, h.expr || h.tool, h.result]);
  H.enter = async (s) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
    await sleep(300);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await sleep(1800);
  };
  // what "ans + 1" gives: the answer of its line, or the message under the field when no line was made
  H.ansPlus = async () => {
    const n0 = (await H.hist()).length;
    await H.enter('ans + 1');
    const h = await H.hist();
    if (h.length > n0) return 'line: ' + h[h.length - 1][2];
    return 'msg: ' + (await page.evaluate(() => (document.getElementById('msg') || {}).textContent || ''));
  };
  H.settings = async () => {
    await page.evaluate(() => { document.getElementById('btn-menu').click(); }); await sleep(400);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙'); b.click(); }); await sleep(900);
    await page.evaluate(() => { const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; }); await sleep(300);
  };
  H.read = async (f) => {
    await H.settings();
    const fc = page.waitForEvent('filechooser', { timeout: 20000 });
    await page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click());
    await (await fc).setFiles(f); await sleep(1200);
    await reloads(page, () => page.evaluate(() => document.querySelector('#sheet.open .backup-go').click())); await sleep(1500);
  };
  H.reset = async () => {
    await H.settings();
    await page.evaluate(() => document.querySelector('.panel.open .reset-all-row').click()); await sleep(600);
    await page.evaluate(() => { for (const i of document.querySelectorAll('#sheet .reset-row input')) if (i.dataset.part !== 'history') i.click(); }); await sleep(200);
    await reloads(page, () => page.evaluate(() => document.querySelector('#sheet .reset-go').click())); await sleep(1500);
  };
  H.undo = async () => {
    const has = () => page.evaluate(() => Array.from(document.querySelectorAll('#toast button')).some((x) => /Undo/.test(x.textContent))); if (!await has()) return false;
    await reloads(page, () => page.evaluate(() => Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)).click())); await sleep(1500);
    return true;
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  // what a new engine gives for "ans + 1"
  const F = await open(browser);
  const fresh = await F.ansPlus();
  await F.ctx.close();
  console.log('a new engine: ans + 1 → ' + fresh);
  // AA01, AA02
  {
    const H = await open(browser);
    await H.enter('2 + 3');
    await H.read(file('aa01.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 })));
    const h1 = await H.hist();
    const a1 = await H.ansPlus();
    check('AA01', '2 + 3 (ans 5), a file with 9 + 0 = 9 read in: ans + 1 = 10', h1.length === 1 && h1[0][1] === '9 + 0' && a1 === 'line: 10', { h1, a1 });
    await H.ctx.close();
    const G = await open(browser);
    await G.enter('2 + 3');
    await G.read(file('aa02.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 })));
    const u = await G.undo();
    const h2 = await G.hist(), a2 = await G.ansPlus();
    check('AA02', 'then Undo: the history 2 + 3 back, ans + 1 = 6', u && h2.length === 1 && h2[0][1] === '2 + 3' && a2 === 'line: 6', { u, h2, a2 });
    await G.ctx.close();
  }
  // AA03, AA04
  {
    const H = await open(browser);
    await H.enter('2 + 3');
    await H.reset();
    const h3 = await H.hist(), a3 = await H.ansPlus();
    check('AA03', '2 + 3, Reset everything (the history): ans + 1 as on a new engine (not 6)', h3.length === 0 && a3 === fresh && a3 !== 'line: 6', { h3, a3, fresh });
    await H.ctx.close();
    const G = await open(browser);
    await G.enter('2 + 3');
    await G.reset();
    const u = await G.undo();
    const h4 = await G.hist(), a4 = await G.ansPlus();
    check('AA04', 'then Undo of the reset: ans + 1 = 6', u && h4.length === 1 && h4[0][1] === '2 + 3' && a4 === 'line: 6', { u, h4, a4 });
    await G.ctx.close();
  }
  // AA05
  {
    const H = await open(browser);
    await H.enter('2 + 3');
    await H.read(file('aa05.json', backup({ 'qalc.history': [], 'qalc.histno': 0 })));
    const h5 = await H.hist(), a5 = await H.ansPlus();
    check('AA05', '2 + 3, a file with an empty history read in: ans + 1 as on a new engine (not 6)', h5.length === 0 && a5 === fresh && a5 !== 'line: 6', { h5, a5, fresh });
    await H.ctx.close();
  }
  // AA06
  {
    const H = await open(browser);
    await H.enter('2 + 3');
    const tool = { tool: 'it-base', icon: '🔢', tin: '255', expr: '', result: '0xFF', state: null, base: 10, angle: 'rad', msgs: [], t: 1765000000000, n: 8 };
    await H.read(file('aa06.json', backup({ 'qalc.history': [LINE9, tool], 'qalc.histno': 8 })));
    const h6 = await H.hist(), a6 = await H.ansPlus();
    check('AA06', '2 + 3, a file of 9 + 0 = 9 then a line of a tool: ans + 1 = 10', h6.length === 2 && a6 === 'line: 10', { h6, a6 });
    await H.ctx.close();
  }
  // AA07
  {
    const H = await open(browser);
    await H.enter('2 + 3');
    await H.enter('7 + 1');
    const h0 = await H.got('qalc.history');
    const at = Date.now() - 60000;
    await H.page.evaluate(([line5, line9, at]) => {
      const put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
      put('qalc.history', [line9]); put('qalc.histno', 7);
      put('qalc.resetundo', { at, kind: 'import', keys: ['qalc.history', 'qalc.histno', 'qalc.draft', 'qalc.memory', 'qalc.histimport', 'qalc.ansnos'], data: { 'qalc.history': [line5], 'qalc.histno': line5.n }, defs: null, parts: ['history'], failed: 0 });
      put('qalc.resetstep', { at, open: true });
      window.qalcPause = () => { };
    }, [h0[0], LINE9, at]);
    await H.page.reload(); await H.ready(); await sleep(2500);
    await H.page.evaluate(() => { const b = document.querySelector('#sheet.open button'); if (b) b.click(); }); await sleep(300);
    const h7 = await H.hist(), a7 = await H.ansPlus();
    check('AA07', '2 + 3, 7 + 1 (ans 8), the app ended while a file was read in: 2 + 3 put back, ans + 1 = 6 (not 9)', h7.length === 1 && h7[0][1] === '2 + 3' && a7 === 'line: 6', { h7, a7 });
    await H.ctx.close();
  }
  check('AA--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
