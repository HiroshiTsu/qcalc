// (2.1.0, fix/tool-lines-csv, B-10 A06 of ChatGPT's second review of 12-13; the owner's choice A) A line of a tool of IT in the history
// file: written with its tool in a column of its own ("Tool"), its number empty; read back as a line of that tool (its answer a text, not a
// value). A file written before that column: the line is known by the tool's icon at the start of its expression.
//   TC01 the history 3 + 4 = 7 and a line of the tool numrep (⒉ 10 → base 2, 1010), exported: the last column "Tool", numrep in the tool's
//        row, its number empty; the number of the calculation 7 (until then: no such column, and the number 1010)
//   TC02 that file read into an empty history: the second line a line of numrep (1010, its input), #2 + 1 not 1011, ans + 1 = 8 (the line
//        of the tool is not ans) (until then: a calculation "⒉ 10 → base 2" = 1010, and #2 + 1 = 1011)
//   TC03 a file of 2.1.0 before this (7 columns) with ⒉ 10 → base 2 = 1010, ∫ x dx = x²/2 + C and 3 + 4 = 7: the first a line of numrep, the
//        others calculations (∫ is not a tool's icon)
//   TC04 a decimal comma (";" between the cells): a line of a tool whose answer is "1,5 GHz" comes back as it was (not "1.5 GHz")
//   TC05 (found with A06; as B-10 H04) 2 + 3, then a history file of 9 + 0 read in place of the history: ans + 1 = 10 (until then 6: the
//        ans of the history of before); its Undo: ans + 1 = 6
//   TC--  no page errors
// Usage: node tests/ui/test-toolcsv210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
const T0 = new Date(2026, 11, 13, 9, 15, 0).getTime();
const CALC = { n: 1, expr: '3 + 4', result: '7', base: 10, angle: 'rad', msgs: [], t: T0 };
const TOOL = { n: 2, tool: 'numrep', icon: '⒉', tin: '10 → base 2', expr: '', result: '1010', state: null, base: 10, angle: 'rad', msgs: [], t: T0 + 1000 };

async function open(browser, history, settings) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: 'en-US' });
  await ctx.addInitScript(([h, st]) => {
    try {
      if (sessionStorage.getItem('tc')) return; sessionStorage.setItem('tc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, st || {})));
      if (h.length) { localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); }
    } catch (e) { }
  }, [history, settings]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const H = { ctx, page };
  H.hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  H.menu = (re) => page.evaluate(async (src) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
    const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => new RegExp(src).test(x.textContent)); if (b) b.click(); return !!b;
  }, re.source);
  H.export = async () => {
    const dl = page.waitForEvent('download', { timeout: 20000 }).catch(() => null);
    await H.menu(/Export the history/);
    const d = await dl;
    return d ? fs.readFileSync(await d.path(), 'utf8') : '';
  };
  H.read = async (csv) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), H.menu(/Import a history file/)]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
    await sleep(1500);
    // ((2.1.0, R6-03) a file written before 2.1 read into an empty history: what it cannot give back is said first, on a sheet with "Add")
    await page.evaluate(() => { const l = Array.from(document.querySelectorAll('#sheet.open button')); const b = l.find((x) => /Replace the history/.test(x.textContent)) || l.find((x) => /Add (?:it|them) at the end/.test(x.textContent)); if (b) b.click(); });
    await sleep(1200);
  };
  H.enter = async (s) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
    await sleep(300);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await sleep(2000);
    return { msg: await page.evaluate(() => (document.getElementById('msg') || {}).textContent || ''), last: (await H.hist()).pop() };
  };
  return H;
}
// the cells of a CSV line ("" quotes, , or ;)
const cells = (line, sep) => { const out = []; let cur = '', q = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; } else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; };

(async () => {
  const browser = await chromium.launch();
  let csv = '';
  // TC01
  {
    const H = await open(browser, [CALC, TOOL]);
    csv = await H.export();
    await H.ctx.close();
    const L = csv.replace(/^﻿/, '').split(/\r\n/).filter(Boolean).map((l) => cells(l, ','));
    check('TC01', 'exported: the last column "Tool", numrep in the tool\'s row, its number empty; the calculation\'s number 7',
      L.length === 3 && L[0][7] === 'Tool' && L[2][7] === 'numrep' && L[2][3] === '' && L[2][1] === '⒉ 10 → base 2' && L[1][3] === '7' && L[1][7] === '', L);
  }
  // TC02
  {
    const H = await open(browser, []);
    await H.read(csv);
    const h = await H.hist();
    const a = await H.enter('#2 + 1');
    const b = await H.enter('ans + 1');
    const h2 = await H.hist();
    check('TC02', 'read back: the second line a line of numrep (1010); #2 + 1 not 1011; ans + 1 = 8',
      h.length === 2 && h[1].tool === 'numrep' && h[1].result === '1010' && h[1].tin === '10 → base 2' && h[1].expr === '' && !h2.some((x) => x.result === '1011') && !!b.last && b.last.expr === 'ans + 1' && b.last.result === '8',
      { h: h.map((x) => [x.n, x.tool, x.expr, x.tin, x.result]), a, b, h2: h2.map((x) => [x.n, x.expr, x.result]) });
    await H.ctx.close();
  }
  // TC03
  {
    const old = '﻿"Date","Expression","Result","Number","★","Memo","#"\r\n'
      + ['"2026-12-13 09:15","⒉ 10 → base 2","1010",1010,"","",1', '"2026-12-13 09:15","∫ x dx","x²/2 + C","","","",2', '"2026-12-13 09:15","3 + 4","7",7,"","",3'].join('\r\n') + '\r\n';
    const H = await open(browser, []);
    await H.read(old);
    const h = await H.hist();
    check('TC03', 'a file before the column: ⒉ … a line of numrep; ∫ x dx and 3 + 4 calculations',
      h.length === 3 && h[0].tool === 'numrep' && h[0].result === '1010' && h[1].tool === undefined && /∫|integrate/.test(h[1].expr) && h[2].tool === undefined && h[2].expr && h[2].result === '7',
      h.map((x) => [x.n, x.tool, x.expr, x.tin, x.result]));
    await H.ctx.close();
  }
  // TC04
  {
    const tool = Object.assign({}, TOOL, { tool: 'sysperf', icon: '⏱', tin: 'clock', result: '1,5 GHz' });
    const H = await open(browser, [CALC, tool], { numfmt: 'comma' });
    const c = await H.export();
    await H.ctx.close();
    const G = await open(browser, [], { numfmt: 'comma' });
    await G.read(c);
    const h = await G.hist();
    check('TC04', 'a decimal comma: the line of the tool comes back with "1,5 GHz"', /;/.test(c.split('\r\n')[0]) && h.length === 2 && h[1].tool === 'sysperf' && h[1].result === '1,5 GHz',
      { head: c.split('\r\n')[0], h: h.map((x) => [x.n, x.tool, x.expr, x.tin, x.result]) });
    await G.ctx.close();
  }
  // TC05
  {
    const nine = '\ufeff"Date","Expression","Result","Number","★","Memo","#","Tool"\r\n"2026-12-13 09:15","9 + 0","9",9,"","",1,""\r\n';
    const H = await open(browser, []);
    await H.enter('2 + 3');
    await H.read(nine);
    const a = await H.enter('ans + 1');
    await H.ctx.close();
    const G = await open(browser, []);
    await G.enter('2 + 3');
    await G.read(nine);
    const u = await G.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
    await sleep(800);
    const b = await G.enter('ans + 1');
    check('TC05', '2 + 3, a history file of 9 + 0 read in its place: ans + 1 = 10; its Undo: ans + 1 = 6',
      !!a.last && a.last.expr === 'ans + 1' && a.last.result === '10' && u && !!b.last && b.last.expr === 'ans + 1' && b.last.result === '6', { a: a.last && [a.last.expr, a.last.result, a.msg], u, b: b.last && [b.last.expr, b.last.result, b.msg] });
    await G.ctx.close();
  }
  check('TC--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
