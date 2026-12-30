// (2.1.0, fix/csv-kept-values, B-10 R6-03: ChatGPT's sixth review of 12-14) The history CSV in the form of 2.1: with the kind of a line
// ("noans": a value kept from a tool) and the value #n uses when the line is shown rounded (100/3 of a unit price 33.3), in two columns
// whose headings say the version of the form; read back, the line is as it was (#n × 3 = 100, ans the calculation before it). A value of
// a file is taken only as plain arithmetic of numbers within the rounding of its answer. A file of before 2.1 says what it cannot give
// back before it is read. Until then a unit price kept and read back was 33.3 for #n (× 3 = 99.9) and became ans. On the page, with the
// engine.
//   CK01 (R6-03) 7, then a unit price kept (100 for 3: 33.3): exported, read into an empty history: the line keeps 100/3 and noans; #2 × 3
//        is 100; ans + 1 is 8 (ans the 7)
//   CK02 (R6-03) the file: the headings "QCalc 2.1 kind", "QCalc 2.1 value" (and "QCalc 2.2 context", QRF-54); the unit price's row "noans",
//        100/3 and "r" (shown rounded)
//   CK03 (R6-03) the same file added at the end of that history: nothing new
//   CK04 (R6-03) values not taken from a file: an expression that is not plain arithmetic (factorial(10^9)), a value that is not the
//        answer's (5 for 33.3): the line has no value of its own (#n uses its answer)
//   CK05 (R6-03) a file of before 2.1 (no such columns), into an empty history: the sheet says first that a value kept from a tool comes back
//        as shown; then read as before
//   CK06 Japanese: このファイルは QCalc 2.1 より前の形式です
//   CK07 ((2.4.0, R06, ChatGPT's review of 2.3.1) a line that says that its answer may be out of date, and one that was not worked out again: the word "stale" in the column of the
//        kind; read back (Japanese) both say so in the language of now, the line beside them does not; written again: the same word. Until then the note was gone
//   CK08 (R06) a kind with a word that is not known is read as without it (so did 2.1 to 2.3: the file of 2.4 is read by them)
//   CK--  no page errors
// Usage: node tests/ui/test-csvkept210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const t0 = new Date(2026, 11, 14, 9, 12, 0).getTime();

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: o.lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ck')) return; sessionStorage.setItem('ck', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(o.history.length)); }
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const read = async (text) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file|履歴を読み込む/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    let title = '';
    for (let i = 0; i < 15 && !title; i++) { await sleep(200); title = await page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? (s.querySelector('.stitle') || {}).textContent || '' : ''; }); }
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end|後ろに足す/.test(x.textContent)); if (b) b.click(); });
    let toast = '';
    for (let i = 0; i < 30 && !toast; i++) { await sleep(200); toast = await page.evaluate(() => { const t = document.querySelector('#toast'); return t && t.classList.contains('show') ? t.textContent : ''; }); }
    await sleep(500);
    return { title, toast };
  };
  const exportText = async () => {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history|履歴を書き出す/.test(x.textContent)).click();
    })]);
    return require('fs').readFileSync(await dl.path(), 'utf8');
  };
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length > n0; }, n0, { timeout: 60000 }).catch(() => { });
    const h = await hist(); return h[h.length - 1];
  };
  return { ctx, page, hist, read, exportText, calc };
}
const back = (page) => page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); } });
const csvCells = (line) => { const out = []; let cur = '', q = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; } else if (c === '"') q = true; else if (c === ',') { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; };

(async () => {
  const browser = await chromium.launch();
  let text = '';
  // the history: 7, and a unit price kept from its sheet
  {
    const P = await open(browser, { history: [{ n: 1, expr: '7', result: '7', input: '7', base: 10, angle: 'rad', msgs: [], t: t0 }] });
    await P.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      document.getElementById('btn-menu').click(); await wait(400);
      Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click(); await wait(900);
      Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Unit price/.test(b.textContent)).click(); await wait(1200);
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      for (const [k, v] of [['p1', '100'], ['q1', '3'], ['p2', '200'], ['q2', '7']]) { const b = P.querySelector('[data-k="' + k + '"] input'); b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true })); }
      await wait(900);
      const r = Array.from(P.querySelectorAll('.tool-out .geo-row')).find((x) => /^A per/.test(x.querySelector('.geo-name').textContent));
      r.click(); await wait(400);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Keep it in the history/.test(x.textContent)).click(); await wait(500);
    });
    await back(P.page);
    const h0 = await P.hist();
    text = await P.exportText();
    await P.ctx.close();
    const lines = text.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim()).map(csvCells);
    const kept = lines.find((r) => r[1] && /100 \/ 3|100\/3/.test(r[1])) || [];
    check('CK02', 'the file: headings ' + JSON.stringify(lines[0].slice(-3)) + ', the unit price ' + JSON.stringify(kept.slice(-3)) + ' (kept in the history: ' + JSON.stringify(h0.map((l) => [l.n, l.expr, l.result, l.input, !!l.noans])) + ')',
      // ((fix/qrf-52-78, QRF-54) the column "QCalc 2.2 context" after them: the columns found by their headings; the unit price shown rounded: r)
      (() => { const H = lines[0], ki = H.indexOf('QCalc 2.1 kind'), vi = H.indexOf('QCalc 2.1 value'), ci = H.indexOf('QCalc 2.2 context'); return ki >= 0 && vi === ki + 1 && ci === vi + 1 && kept[ki] === 'noans' && /^100\/3$/.test(String(kept[vi]).replace(/\s/g, '')) && /^v1\|[a-z]*\|[^|]*\|r$/.test(kept[ci]); })(), { lines: lines.map((r) => r.join(' | ')) });
  }
  // CK01, CK03: read into an empty history
  {
    const P = await open(browser, {});
    const r = await P.read(text);
    const h = await P.hist();
    const k = h.find((l) => l.noans) || {};
    const b = await P.calc('ans + 1'), a = await P.calc('#' + k.n + ' × 3'); // (ans first: then #n × 3 is the ans)
    check('CK01', 'read into an empty history: ' + JSON.stringify(h.map((l) => [l.n, l.expr, l.result, l.input, !!l.noans])) + '; #' + k.n + ' × 3 = ' + (a && a.result) + ', ans + 1 = ' + (b && b.result),
      h.length === 2 && k.input && /^100\/3$/.test(k.input.replace(/\s/g, '')) && !!a && a.result === '100' && !!b && b.result === '8', { r, h, a, b });
    const r2 = await P.read(text);
    const h2 = await P.hist();
    check('CK03', 'the same file added at the end: ' + r2.toast, h2.length === 4 && /Nothing new to add/.test(r2.toast), { r2, n: h2.length });
    await P.ctx.close();
  }
  // CK04
  {
    const z = (n) => String(n).padStart(2, '0'), d = new Date(t0), when = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
    const head = '"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"';
    const file = [head, [when, '"100 / 3 × 1"', '"33.3"', '33.3', '', '""', 1, '', 'noans', '"factorial(10^9)"'].join(','), [when, '"200 / 6 × 1"', '"33.3"', '33.3', '', '""', 2, '', 'noans', '"5"'].join(','),
      [when, '"300 / 9 × 1"', '"33.3"', '33.3', '', '""', 3, '', 'noans', '"300/9"'].join(',')].join('\n') + '\n';
    const P = await open(browser, {});
    await P.read(file);
    const h = await P.hist();
    check('CK04', 'values of a file: ' + JSON.stringify(h.map((l) => [l.n, l.expr, l.input || '', !!l.noans])), h.length === 3 && !h[0].input && !h[1].input && h[2].input === '300/9' && h.every((l) => l.noans), h);
    await P.ctx.close();
  }
  // CK05, CK06: a file of before 2.1
  {
    const old = '"Date","Expression","Result","Number","★","Memo","#"\n"2026-12-14 09:12","100 / 3 × 1","33.3","33.3","","","1"\n';
    for (const lang of ['en', 'ja']) {
      const P = await open(browser, { lang });
      const r = await P.read(lang === 'ja' ? old.replace('"Date","Expression","Result","Number","★","Memo","#"', '"日時","式","結果","数値","★","メモ","#"') : old);
      const h = await P.hist();
      if (lang === 'en') check('CK05', 'a file of before 2.1 into an empty history: the sheet "' + r.title + '"; ' + h.length + ' line(s) read',
        /written before QCalc 2\.1/.test(r.title) && /A backup \(JSON file\) keeps such values/.test(r.title) && h.length === 1 && h[0].result === '33.3', { r, h });
      else check('CK06', 'Japanese: "' + r.title + '"', /このファイルは QCalc 2\.1 より前の形式です/.test(r.title) && h.length === 1, { r, h });
      await P.ctx.close();
    }
  }
  // CK07, CK08
  {
    const note = (o) => Object.assign({ type: 'warning', text: 'A line above was edited: this answer may be out of date' }, o), L = (n, expr, result, msgs) => ({ n, expr, result, input: result, base: 10, angle: 'rad', msgs, t: t0 + n * 1000 });
    const P = await open(browser, { history: [L(1, '4', '4', []), L(2, '#1+1', '3', [note({ stale: true })]), L(3, '#2*2', '6', [{ type: 'error', text: 'Not worked out again: The time limit was reached', notAgain: true }]), L(4, '7', '7', [])] });
    const csv = await P.exportText(); await P.ctx.close();
    const rows = csv.replace(/^\ufeff/, '').split(/\r?\n/).filter((l) => l.trim()).map(csvCells), ki = rows[0].indexOf('QCalc 2.1 kind'), kinds = rows.slice(1).map((r) => r[ki]);
    const Q = await open(browser, { lang: 'ja' }); await Q.read(csv);
    const says = await Q.page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => /この答えは古いかもしれません/.test(x.textContent))), h = await Q.hist(); // text-ok: the note in Japanese, the language of this page
    const again = (await Q.exportText()).split(/\r?\n/).filter((l) => /stale/.test(l)).length; await Q.ctx.close();
    check('CK07', 'an answer that may be out of date says so after the file: kinds ' + JSON.stringify(kinds) + ', said ' + JSON.stringify(says) + ', written again ' + again,
      JSON.stringify(kinds) === '["","stale","stale",""]' && JSON.stringify(says) === '[false,true,true,false]' && h.map((x) => x.result).join() === '4,3,6,7' && again === 2, { kinds, says, h, again });
    const R = await open(browser, {}); await R.read(csv.replace(/"stale"/g, '"a-word-of-later"')); const g = await R.hist(); await R.ctx.close();
    check('CK08', 'a word of the kind that is not known: the line is read without it', g.map((x) => x.result).join() === '4,3,6,7' && g.every((x) => !(x.msgs || []).length), g);
  }
  check('CK--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
