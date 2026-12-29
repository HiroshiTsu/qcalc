// (after 2.3.1) A history file read back.
//   HD01 (CS-2) a date with its time, a date and what goes on from them: the answers are the same, and #n + 1 day, #n × 3 and #n to unix are what they were (2026-12-19 19:04:00 came back as
//        2026-12-1919:04:00, and #1 × 3 was a number)
//   HD02 (CS-1) a file of over 1 MB (three answers of 200,000 digits, with their values) is read, with every digit; HD03 one of over 16 MB is refused, with a word
// Run: node tests/ui/test-histcsvdates.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = ARGS.base(8787), C = counter('HD'), fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const act = (p, re) => p.evaluate(async (re) => { (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await new Promise((d) => setTimeout(d, 600)); const x = Array.from(document.querySelectorAll('#sheet.open button')).find((e) => new RegExp(re).test(e.textContent)); x.click(); }, re); // text-ok: the page in English
  const read = async (q, buffer) => { const [fc] = await Promise.all([q.p.waitForEvent('filechooser', { timeout: 20000 }), act(q.p, 'Import a history file')]); await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer }); await sleep(3500); return q.p.evaluate(() => ((document.querySelector('#sheet.open') || {}).textContent || '') + ' | ' + document.getElementById('toast').textContent); };
  try {
    let q = await startLines(b, BASE, C); const more = ['#1 × 3', '#1 + 1 day', '#2 × 3', '#2 + 1 day', '#1 - #2'], was = [], now = [];
    for (const t of ['2026-12-18 + 43 h + 4 min', '2026-12-18', '#2 + 7 days']) await q.line(t);
    const [dl] = await Promise.all([q.p.waitForEvent('download', { timeout: 30000 }), act(q.p, 'Export the history')]), csv = fs.readFileSync(await dl.path()), h0 = (await q.lines()).map((x) => x.slice(1, 3));
    for (const t of more) was.push(await q.line(t)); await q.H.ctx.close(); q = await startLines(b, BASE, C);
    await read(q, csv); const h1 = (await q.lines()).map((x) => x.slice(1, 3)); for (const t of more) now.push(await q.line(t));
    C.check('HD01', 'dates', /T19:04:00"$/.test(h0[0][1]) && JSON.stringify(h0) === JSON.stringify(h1) && JSON.stringify(was) === JSON.stringify(now), { h0, h1, was, now });
    await q.H.ctx.close(); q = await startLines(b, BASE, C);
    const d = (n) => '0.' + String(n).repeat(200000), rows = [3, 7, 9].map((n, i) => ['2026-12-27 10:0' + i, '1/' + n, '≈ ' + d(n), '', '', '', i + 1].map((x) => '"' + x + '"').join(',')), big = '"Date","Expression","Result","Number","★","Memo","#"\n' + rows.join('\n') + '\n' + '\n'.repeat(1048576 - 600000);
    const said = await read(q, Buffer.from(big)); await q.p.evaluate(() => { const x = Array.from(document.querySelectorAll('#sheet.open button')).find((e) => /^Add them/.test(e.textContent)); if (x) x.click(); }); await sleep(1500); const l = await q.lines(); // text-ok: the page in English
    C.check('HD02', 'over 1 MB', l.length === 3 && l.every((x, i) => x[2] === d([3, 7, 9][i])), { said, l: l.map((x) => [x[1], x[2].length]) });
    const over = await read(q, Buffer.alloc(16 * 1048576 + 10, 32)); C.check('HD03', 'over 16 MB', /too large \(16 MB/.test(over), over);
    await q.H.ctx.close();
  } catch (e) { C.check('HD..', 'the test ran', false, String(e && e.stack || e).slice(0, 500)); }
  C.check('HD--', 'no page errors', !C.errors.length, C.errors.slice(0, 3)); await b.close(); C.done();
})();
