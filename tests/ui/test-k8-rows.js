// K8 (2.2.1, stage 4 of handoff/plan/refactor-prevention-221.md): the history written to its file and read back, over every part of a line
// that the table of the parts (core/src/history.ts ROW_FIELDS) says the file keeps. The page's own engine and page (a test server):
//   K8-01 the file read into the same history adds no line (each line is found there: §3 of appendix A, "read again, no line more")
//   K8-02 the file read into an empty history gives back, line by line, every part the table says the file keeps (its column), and the
//         number of each line; the parts the table says are lost or not kept are not compared
//   K8-03 the history read back and written again gives the same file (the same cells, line by line; the time to the minute)
//   K8-04 #n and ans after reading it back: a value kept from a tool (100/3 shown 33.33) gives #n its value; the line of ans + 1 its ans
//   K8-05 every part a line of the history has after all this is a part of the table (or one the reading takes away before it keeps it)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-k8-rows.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('K8');
const T0 = Date.UTC(2026, 11, 20, 3, 4, 0);
const ROWS = [
  { expr: '12/7', result: '1.714285714', approx: true, n: 1, t: T0, base: 10, angle: 'deg', msgs: [], prec: 10, ansAt: [] },
  { expr: '100/3', result: '33.33', approx: true, noans: true, input: '100/3', shownRound: true, n: 2, t: T0 + 1000, base: 10, angle: 'deg', msgs: [] },
  { expr: '2x', result: '2x', noans: true, formula: true, input: '2x', n: 3, t: T0 + 2000, base: 10, angle: 'deg', msgs: [] },
  { expr: 'x^2 = 4', result: 'x = 2 or x = −2', cmp: true, input: '[2  −2]', n: 4, t: T0 + 3000, base: 10, angle: 'deg', msgs: [] },
  { expr: '16', result: '0x10', n: 5, t: T0 + 4000, base: 16, angle: 'deg', msgs: [] },
  { tool: 'convert', icon: '⇄', tin: '1 mile to km', expr: '', result: '1.609344 km', state: null, n: 6, t: T0 + 5000, base: 10, msgs: [] },
  { expr: '2 + 2', result: '4', star: true, note: 'memo a', fs: 2, n: 7, t: T0 + 6000, base: 10, angle: 'rad', msgs: [], ansAt: [1] },
  { expr: 'ans + 1', result: '5', n: 8, t: T0 + 7000, base: 10, angle: 'rad', msgs: [], ansAt: [7] },
  { expr: '1650 − 1', result: '1600', approx: true, noans: true, input: '1649', shownRound: true, shownHow: 'down', n: 9, t: T0 + 8000, base: 10, angle: 'deg', msgs: [] }
];
const minute = (t) => Math.floor(Number(t) / 60000);
const strip = (csv) => String(csv).replace(/^\ufeff/, '').split(/\r\n/).filter(Boolean);
// the history file of the page (History › Export the history), with "Export anyway" when the page says a line would not come back
async function exportCsv(H) {
  const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 30000 }), H.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); }
    document.getElementById('btn-hist').click(); await wait(600);
    Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history/.test(x.textContent)).click();
    await wait(1200);
    const anyway = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export anyway/.test(x.textContent));
    if (anyway) { window.__anyway = true; anyway.click(); }
  })]);
  const anyway = await H.page.evaluate(() => !!window.__anyway);
  return { text: fs.readFileSync(await dl.path(), 'utf8'), anyway };
}
const kept = async (H) => (await H.kept(['history'])).history || [];

(async () => {
  const browser = await chromium.launch();
  try {
    const A = await open(browser, BASE, C, { store: { history: ROWS, histno: ROWS.length } });
    await sleep(2500);
    const out = await exportCsv(A);
    const lines = strip(out.text);
    const fields = await A.page.evaluate(() => window.QalcCore.history.ROW_FIELDS || null);
    if (!fields) C.check('K8-T', 'the table of the parts of a line (QalcCore.history.ROW_FIELDS)', false);
    C.check('K8-00', 'the history file is written without "Export anyway" (no line of these loses what the table keeps)', !out.anyway && lines.length === ROWS.length + 1, { anyway: out.anyway, lines: lines.length });
    const toast = await A.readCsv(out.text);
    const after = await kept(A);
    C.check('K8-01', 'the file read into the same history adds no line', after.length === ROWS.length && /Nothing new to add/.test(toast), { toast, lines: after.length });
    await A.ctx.close();

    const B = await open(browser, BASE, C, { store: {} });
    await sleep(2000);
    const toastB = await B.readCsv(out.text);
    await sleep(1500);
    const back = await kept(B);
    const diffs = [];
    ROWS.forEach((o, i) => {
      const b = back[i] || {};
      for (const f of Object.keys(o)) {
        const d = (fields || {})[f];
        if (!d || d.file === 'lost' || d.file === 'none' || d.file === 'result' || d.file === 'date') continue; // (the answer and the time: K8-03)
        const want = JSON.stringify(o[f]), got = JSON.stringify(b[f]);
        if (want !== got) diffs.push(i + 1 + '.' + f + ': ' + want + ' → ' + got);
      }
      if (minute(o.t) !== minute(b.t)) diffs.push(i + 1 + '.t: the minute');
    });
    C.check('K8-02', 'read into an empty history: every part the table says the file keeps comes back, line by line', back.length === ROWS.length && !diffs.length, { toastB, lines: back.length, diffs });
    const again = await exportCsv(B);
    const l2 = strip(again.text), cut = (l) => l.replace(/^"?\d{4}-\d\d-\d\d \d\d:\d\d"?/, '');
    const differ = lines.map((l, i) => (cut(l) === cut(l2[i] || '') ? '' : i + ': ' + l + ' ≠ ' + l2[i])).filter(Boolean);
    C.check('K8-03', 'the history read back and written again gives the same file', !again.anyway && l2.length === lines.length && !differ.length, { differ });
    const r1 = await B.calc('#2 * 3'), r2 = await B.calc('#9 + 1');
    C.check('K8-04', '#n of a value kept from a tool after reading back: #2 × 3 = 100 (100/3 shown 33.33), #9 + 1 = 1650 (1649 shown 1,600)', /(^|\s)100$/.test(String(r1.result)) && /(^|\s)1650$/.test(String(r2.result)), { r1: r1.result, r2: r2.result });
    const known = new Set(Object.keys(fields || {})), extra = [];
    for (const h of await kept(B)) for (const f of Object.keys(h)) if (!known.has(f)) extra.push(f);
    C.check('K8-05', 'every part of the lines kept is a part of the table', !extra.length, { extra: [...new Set(extra)] });
    await B.ctx.close();
  } catch (e) {
    C.check('K8-ERR', 'the test ran', false, String(e && e.stack || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
