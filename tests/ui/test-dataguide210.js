// (2.1.0, feature/data-guide, B-10 J6-04: ChatGPT's sixth review of 12-14) What the JSON file and the CSV file are for, said where they
// are made and read, and what a CSV file cannot bring back with the number of lines it concerns. On the page.
//   DG01 Settings, the section Data: "Export data… writes one file (JSON) that brings everything back … The history as a CSV file … is for
//        a spreadsheet: the history only." (English and Japanese)
//   DG02 the menu of the history: "A CSV file is for a spreadsheet, and holds the history only. To carry everything over …: Settings →
//        Export data… (a JSON file)." (English and Japanese)
//   DG03 a history file of 2.1 with 2 lines of tools read into a history of 1 line: its sheet says "2 lines of tools: their tools open
//        empty"
//   DG04 the same file read into an empty history (no sheet): the message after it says so
//   DG05 a file of before 2.1 with 1 line of a tool, into an empty history: its sheet (R6-03) says "1 line of a tool: its tool opens empty"
//   DG06 the 4 texts in the 8 languages of the files i18n-*.js, none left in English
//   DG--  no page errors
// Usage: node tests/ui/test-dataguide210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const LIN = { mode: 'data', cols: 2, rows: [['1', '2'], ['2', '4'], ['3', '6']], px: '', model: 'linear' };
const EXP = { mode: 'data', cols: 2, rows: [['1', '2'], ['2', '4'], ['3', '8']], px: '', model: 'exp' };

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: o.lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('dg')) return; sessionStorage.setItem('dg', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }));
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(o.history.length)); }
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
    await sleep(300);
    const h = await hist(); return h[h.length - 1];
  };
  // the statistics (the table of o.stats): the row of the line or curve kept from its sheet; what it shows
  const keepFit = async () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.getAttribute('data-tool') === 'stats').click(); await wait(1500);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const r = Array.from(P.querySelectorAll('.geo-row')).find((x) => /Regression (line|curve)/.test(x.textContent));
    if (!r) return '';
    const shown = r.querySelector('.geo-val').textContent;
    r.click(); await wait(400);
    Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Keep it in the history/.test(x.textContent)).click(); await wait(500);
    for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    return shown;
  });
  const exportText = async () => {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history/.test(x.textContent)).click();
    })]);
    return require('fs').readFileSync(await dl.path(), 'utf8');
  };
  const read = async (text) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).filter((x) => /CSV/.test(x.textContent))[1].click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(1200);
    const title = await page.evaluate(() => ((document.querySelector('#sheet.open .stitle') || {}).textContent || ''));
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end|後ろに足す/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
    return { title, toast: await page.evaluate(() => (document.getElementById('toast') || {}).textContent || '') };
  };
  const settings = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙').click(); await wait(900);
    const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; await wait(300);
    return (document.querySelector('.panel.open .backup-hint') || {}).textContent || '';
  });
  const histMenu = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
    const t = (document.querySelector('#sheet.open .stitle') || {}).textContent || '';
    const c = Array.from(document.querySelectorAll('#sheet.open button')).pop(); if (c) c.click(); await wait(300);
    return t;
  });
  return { ctx, page, hist, calc, keepFit, exportText, read, settings, histMenu };
}
const fs = require('fs'), path = require('path');
const T0 = new Date(2026, 11, 13, 9, 15, 0).getTime();
const LINE = { n: 1, expr: '3 + 4', result: '7', base: 10, angle: 'rad', msgs: [], t: T0 };
const HEAD21 = '\ufeff"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"\r\n';
const TOOLS = HEAD21 + ['"2026-12-14 09:12","⒉ 10 → base 2","1010","","","",1,"numrep","",""', '"2026-12-14 09:13","⒉ 255 → base 16","FF","","","",2,"numrep","",""'].join('\r\n') + '\r\n';
const OLD = '\ufeff"Date","Expression","Result","Number","★","Memo","#","Tool"\r\n"2026-12-14 09:12","⒉ 10 → base 2","1010","","","",1,"numrep"\r\n';
const { idOf } = require('../lib/i18n-catalog.cjs');
const KEYS = ['A CSV file is for a spreadsheet, and holds the history only. To carry everything over (the notes, the variables, the settings): Settings → Export data… (a JSON file).',
  'Export data… writes one file (JSON) that brings everything back: the history with the values kept from the tools, the notes, the variables and functions, and the settings with the digits shown. Use it to reinstall QCalc or to change phones. The history as a CSV file (🕘 → Export the history) is for a spreadsheet: the history only.',
  '1 line of a tool: its tool opens empty (what was put in it is not in a CSV file).',
  '{0} lines of tools: their tools open empty (what was put in them is not in a CSV file).'];

(async () => {
  const browser = await chromium.launch();
  {
    const P = await open(browser, {}), Q = await open(browser, { lang: 'ja' });
    const en = await P.settings(), ja = await Q.settings();
    check('DG01', 'Settings, Data: "' + en.slice(0, 80) + '…" / "' + ja.slice(0, 50) + '…"', /writes one file \(JSON\) that brings everything back/.test(en) && /is for a spreadsheet: the history only/.test(en) && /すべてを戻せる 1 つのファイル（JSON）/.test(ja) && /表計算ソフトで使うためのもので、履歴だけです/.test(ja), { en, ja });
    await P.ctx.close(); await Q.ctx.close();
  }
  {
    const P = await open(browser, { history: [LINE] }), Q = await open(browser, { lang: 'ja', history: [LINE] });
    const en = await P.histMenu(), ja = await Q.histMenu();
    check('DG02', 'the menu of the history: "' + en.replace(/\n/g, ' | ') + '" / "' + ja.replace(/\n/g, ' | ') + '"', /A CSV file is for a spreadsheet, and holds the history only/.test(en) && /Settings → Export data… \(a JSON file\)/.test(en) && /CSV ファイルは表計算ソフトで使うためのもので、履歴だけです/.test(ja), { en, ja });
    await P.ctx.close(); await Q.ctx.close();
  }
  {
    const P = await open(browser, { history: [LINE] });
    const r = await P.read(TOOLS);
    const h = await P.hist();
    check('DG03', 'a file with 2 lines of tools into a history of 1 line: "' + r.title.replace(/\n/g, ' | ') + '"', /2 lines of tools: their tools open empty/.test(r.title) && h.length === 3, { r, n: h.length });
    await P.ctx.close();
  }
  {
    const P = await open(browser, {});
    const r = await P.read(TOOLS);
    const h = await P.hist();
    check('DG04', 'the same file into an empty history: the sheet "' + r.title + '", the message "' + r.toast + '"', !r.title && /2 lines added/.test(r.toast) && /2 lines of tools: their tools open empty/.test(r.toast) && h.length === 2, { r, n: h.length });
    await P.ctx.close();
  }
  {
    const P = await open(browser, {});
    const r = await P.read(OLD);
    check('DG05', 'a file of before 2.1 with 1 line of a tool, into an empty history: "' + r.title.replace(/\n/g, ' | ') + '"', /written before QCalc 2\.1/.test(r.title) && /1 line of a tool: its tool opens empty/.test(r.title), r);
    await P.ctx.close();
  }
  {
    const dir = path.join(__dirname, '..', '..', 'app', 'assets'), bad = [];
    for (const l of ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) {
      const s = fs.readFileSync(path.join(dir, 'i18n-' + l + '.js'), 'utf8');
      for (const k of KEYS) {
        // ((2.2.0, D-060【１】) the files are keyed by the IDs of the sentences: the ID of the English, or until then the English)
        const key = s.indexOf(JSON.stringify(idOf(k)) + ':') >= 0 ? idOf(k) : k;
        const m = new RegExp('^\\s*' + JSON.stringify(key).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':\\s*("(?:[^"\\\\]|\\\\.)*")', 'm').exec(s);
        if (!m || JSON.parse(m[1]) === k) bad.push(l + ': ' + k.slice(0, 30));
      }
    }
    check('DG06', 'the 4 texts in 8 languages: ' + (bad.length ? bad.length + ' missing' : 'all there'), !bad.length, bad);
  }
  check('DG--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
