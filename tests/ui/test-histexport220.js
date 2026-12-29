// "Export the history" with the read-back check (2.2.0, fix/r2-safestore, SS-01 and SS-02), in the page (Playwright):
//   HE01  a history that reads back the same (a price kept in yen 1 600円 with its value 1648, grouped answers): the file is written at
//         once (no question), and read back gives the value 1648 for #n
//   HE02  a line whose kept value (the value #n uses, 5) does not fit its answer shown (4): the file cannot keep that value, so the question
//         "Line #7 would not come back the same … Export anyway?" before anything is written; closed: nothing written; "Export anyway": the
//         file is written. ((2.2.0, QRF-39) until then a line numbered 1234567890 was used (the file reads numbers of 9 digits): since QRF-39
//         a number of more than 9 digits is taken away at the start (the line gets a new number), so no such line is in the history: HE04)
//   HE03  the same in English and German (the question translated, the button "Export anyway" / "Trotzdem exportieren")
//   HE04  (QRF-39) a line numbered 1234567890 in the storage: at the start it gets a new number of at most 9 digits, keeps its answer, and
//         the history is exported at once (no question)
//   HE--  no page errors
// Usage: node tests/ui/test-histexport220.js [url]   (exit 0 only when every case ran and passed)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [], errors = [];
const check = (id, what, ok, info) => { results.push({ id, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 700))); };
const line = (n, o) => Object.assign({ expr: '1+1', result: '2', base: 10, angle: 'rad', msgs: [], t: 1765000000000 + n * 60000, n }, o);
async function open(browser, lang, locale, history) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('he')) return; sessionStorage.setItem('he', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.lang === 'de' ? 'comma' : 'dot' }));
      localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', JSON.stringify(Math.max(...o.history.map((h) => h.n))));
    } catch (e) { }
  }, { lang, history });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const tapExport = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
    Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history|履歴を書き出す|Verlauf exportieren/.test(x.textContent)).click();
  });
  const sheet = () => page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? { title: (s.querySelector('.stitle') || {}).textContent || s.textContent, buttons: Array.from(s.querySelectorAll('button')).map((b) => b.textContent.trim()) } : null; });
  return { ctx, page, tapExport, sheet };
}
(async () => {
  const browser = await chromium.launch();
  try {
    // HE01
    {
      const P = await open(browser, 'ja', 'ja-JP', [line(1, { expr: 'floor(1499 × (1 + 10%))', result: '1 600円', approx: true, noans: true, input: '1648', shownRound: true }), line(2, { result: '1\u202f234\u202f567.5', approx: true })]);
      let text = null, asked = null;
      try {
        const [dl] = await Promise.all([P.page.waitForEvent('download', { timeout: 15000 }), P.tapExport()]);
        text = require('fs').readFileSync(await dl.path(), 'utf8');
      } catch (e) { asked = await P.sheet(); }
      check('HE01', 'a history that reads back the same is written at once (no question), with the value 1648 of the price kept', text && /"1648"/.test(text) && /1,600円|1 600円/.test(text), { asked, text: text && text.slice(0, 300) });
      await P.ctx.close();
    }
    // HE02, HE03
    for (const [id, lang, locale, word, button] of [['HE02', 'ja', 'ja-JP', /#7 の行が同じに戻りません/, 'このまま書き出す'], ['HE03', 'en', 'en-US', /Line #7 would not come back the same/, 'Export anyway'], ['HE03', 'de', 'de-DE', /Die Zeile #7 käme aus dieser Datei nicht gleich zurück/, 'Trotzdem exportieren']]) {
      const P = await open(browser, lang, locale, [line(1, {}), line(7, { expr: '2+2', result: '4', input: '5', noans: true })]);
      let early = null;
      const first = P.page.waitForEvent('download', { timeout: 4000 }).then(() => { early = true; }).catch(() => { early = false; });
      await P.tapExport();
      await sleep(800);
      const q = await P.sheet();
      await first;
      // closed: nothing
      await P.page.evaluate(() => { window.qalcBack(); });
      await sleep(600);
      let none = null;
      await P.page.waitForEvent('download', { timeout: 2500 }).then(() => { none = false; }).catch(() => { none = true; });
      // again, Export anyway
      await P.tapExport();
      await sleep(800);
      const q2 = await P.sheet();
      const [dl] = await Promise.all([P.page.waitForEvent('download', { timeout: 15000 }), P.page.evaluate((b) => { Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent.trim() === b).click(); }, button)]);
      const text = require('fs').readFileSync(await dl.path(), 'utf8');
      check(id, lang + ': the question before anything is written, nothing when closed, the file with "' + button + '"', early === false && q && word.test(q.title) && q.buttons.indexOf(button) >= 0 && none === true && q2 && /"2\+2"/.test(text), { early, q, none, text: text.slice(0, 200) });
      await P.ctx.close();
    }
    // HE04
    {
      const P = await open(browser, 'en', 'en-US', [line(1, {}), line(1234567890, { expr: '3+3', result: '6' })]);
      const nos = await P.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.n, h.result]));
      let text = null, asked = null;
      try {
        const [dl] = await Promise.all([P.page.waitForEvent('download', { timeout: 15000 }), P.tapExport()]);
        text = require('fs').readFileSync(await dl.path(), 'utf8');
      } catch (e) { asked = await P.sheet(); }
      const six = nos.find((x) => x[1] === '6');
      check('HE04', 'a line numbered 1234567890: numbered ' + JSON.stringify(nos) + ' at the start, exported at once', six && six[0] >= 1 && six[0] <= 999999999 && new Set(nos.map((x) => x[0])).size === nos.length && text && /"3\+3"/.test(text) && !/1234567890/.test(text), { nos, asked, text: text && text.slice(0, 300) });
      await P.ctx.close();
    }
  } finally { await browser.close(); }
  check('HE--', 'no page errors', errors.length === 0, errors);
  const failed = results.filter((r) => !r.ok).length;
  console.log(results.length - failed + ' passed, ' + failed + ' failed');
  process.exit(failed || results.length !== 6 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
