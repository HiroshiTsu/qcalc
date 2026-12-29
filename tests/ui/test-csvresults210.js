// (2.1.0, fix/csv-results, B-10 C1: ChatGPT's sixth review of 12-14) Answers that are not one number through a history CSV, with the
// strings and the kinds the real engine gives: a vector "[1  2  3]", a matrix "[1  2; 3  4]", the answer of an equation "x = 2 or x = −2"
// (its value [2  −2]) and "x = 2" (2). The answer of an equation is written with the kind "cmp" and its value, and read back so: #n gives
// its solutions (it gave x). In a vector or a matrix of a file made by hand, one space between digits parts the numbers ([1 2 3] became
// [123]); elsewhere the spaces of groups are taken out as before (1 234 is 1234). On the page, with the engine.
//   CR01 (C1) [1, 2, 3], [1, 2; 3, 4], x^2 = 4, x + 1 = 3, 1234 + 0 exported and read into an empty history: #n + 0 gives [1  2  3],
//        [1  2; 3  4], [2  −2] (it was x), 2 (it was x), 1234; the equations' lines are of the kind cmp again
//   CR02 (C1) the file: the equations' rows "cmp" with their values [2  −2] and 2; the others no kind; every row ends with the
//        column "QCalc 2.2 context" (QRF-54)
//   CR03 (C1) a file made by hand: [1 2 3], [1 2; 3 4] (one space) and 1 234: #n + 0 gives [1  2  3], [1  2; 3  4], 1234
//   CR04 (C1) an equation's row whose value is not its solutions ([5  6] for x = 2 or x = −2): not taken (#n cannot be used, it does not
//        give 5 and 6 or x)
//   CR05 (C1) a decimal comma: x^2 = 2.25 and [1.5, 2.25] exported and read back: #n + 0 gives [1,5  −1,5] and [1,5  2,25]
//   CR--  no page errors
// Usage: node tests/ui/test-csvresults210.js http://127.0.0.1:8787/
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
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('cr')) return; sessionStorage.setItem('cr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }));
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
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
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(1200);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
  };
  return { ctx, page, hist, calc, keepFit, exportText, read };
}
const norm = (r) => String(r || '').replace(/\s+/g, ' ').trim();
const HEAD = '\ufeff"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"\r\n';

(async () => {
  const browser = await chromium.launch();
  let text = '';
  {
    const P = await open(browser, {});
    for (const e of ['[1, 2, 3]', '[1, 2; 3, 4]', 'x^2 = 4', 'x + 1 = 3', '1234 + 0']) await P.calc(e);
    text = await P.exportText();
    await P.ctx.close();
    const G = await open(browser, {});
    await G.read(text);
    const h = await G.hist();
    const got = [];
    for (const l of h.slice()) { const c = await G.calc('#' + l.n + ' + 0'); got.push(norm(c && c.result)); }
    check('CR01', 'read back, #n + 0: ' + JSON.stringify(got) + '; kinds ' + JSON.stringify(h.map((l) => !!l.cmp)),
      JSON.stringify(got) === JSON.stringify(['[1 2 3]', '[1 2; 3 4]', '[2 −2]', '2', '1234']) && JSON.stringify(h.map((l) => !!l.cmp)) === '[false,false,true,true,false]', { h, got });
    await G.ctx.close();
    const rows = text.split('\r\n');
    // ((fix/qrf-52-78, QRF-54) each row ends with the column "QCalc 2.2 context" (v1|angle|ans … ans5|r): checked, then left out for the rest)
    const noCtx = (r) => String(r).replace(/,"v1\|(?:deg|gra|rad|)\|[^"|]*\|r?"$/, '');
    check('CR02', 'the file: ' + JSON.stringify(rows.slice(3, 5)), [1, 3, 4, 5].every((i) => noCtx(rows[i]) !== rows[i]) && /"cmp","\[2  −2\]"$/.test(noCtx(rows[3])) && /"cmp","2"$/.test(noCtx(rows[4])) && /,"",""$/.test(noCtx(rows[1])) && /,"","1234"$/.test(noCtx(rows[5])), rows);
  }
  {
    const hand = HEAD + ['"2026-12-14 09:12","[1, 2, 3]","[1 2 3]","","","",1,"","",""', '"2026-12-14 09:12","[1, 2; 3, 4]","[1 2; 3 4]","","","",2,"","",""', '"2026-12-14 09:12","1234 + 0","1 234","","","",3,"","",""'].join('\r\n') + '\r\n';
    const G = await open(browser, {});
    await G.read(hand);
    const h = await G.hist(), got = [];
    for (const l of h) { const c = await G.calc('#' + l.n + ' + 0'); got.push(norm(c && c.result)); }
    check('CR03', 'a file made by hand: ' + JSON.stringify(h.map((l) => l.result)) + '; #n + 0: ' + JSON.stringify(got), JSON.stringify(got) === JSON.stringify(['[1 2 3]', '[1 2; 3 4]', '1234']), { h, got });
    await G.ctx.close();
  }
  {
    const bad = HEAD + '"2026-12-14 09:12","x^2 = 4","x = 2 or x = −2","","","",1,"","cmp","[5  6]"\r\n';
    const G = await open(browser, {});
    await G.read(bad);
    const h = await G.hist(), k = h[0] || {};
    const c = await G.calc('#' + k.n + ' + 0');
    const msg = await G.page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
    check('CR04', 'a value that is not its solutions: ' + JSON.stringify([k.result, k.input, !!k.cmp]) + '; #' + k.n + ' + 0: ' + JSON.stringify([c && c.expr, c && c.result]) + ' ' + msg,
      !k.input && !!k.cmp && !(c && /^\[?5|^x$/.test(norm(c.result)) && c.expr === '#' + k.n + ' + 0'), { k, c, msg });
    await G.ctx.close();
  }
  {
    const P = await open(browser, { numfmt: 'comma' });
    for (const e of ['x^2 = 2,25', '[1,5; 2,25]']) await P.calc(e);
    const t = await P.exportText();
    await P.ctx.close();
    const G = await open(browser, { numfmt: 'comma' });
    await G.read(t);
    const h = await G.hist(), got = [];
    for (const l of h) { const c = await G.calc('#' + l.n + ' + 0'); got.push(norm(c && c.result)); }
    check('CR05', 'a decimal comma: ' + JSON.stringify(h.map((l) => [l.result, l.input])) + '; #n + 0: ' + JSON.stringify(got), got.length === 2 && got[0] === '[1.5 −1.5]' && /^\[1\.5;? 2\.25\]$/.test(got[1]), { h, got, t: t.split('\r\n') });
    await G.ctx.close();
  }
  check('CR--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
