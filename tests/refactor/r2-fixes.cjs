// The changes of behaviour of R2 (fix/r2-safestore), on the page in a Node vm (page-vm.cjs). Exit 0 only when every case ran and passed.
//   RF01  "Export the history" writes only a file that reads back the same (QalcCore.codec.saveChecked with HIST_CSV): a line whose number
//         has 10 digits (the file reads numbers of 9 digits at most, so #n of it would point at nothing) stops the export, with nothing
//         written; a history that comes back the same gives the file as before (the text of historyCsv)
//   RF03  (found by test-priceshown210 after RF01: SS-02) a price kept in yen ("1 600円", its value 1648) and answers shown with the spaces of
//         groups of three (1 234 567) write a file that reads back the same: the spaces between digits are not a difference
//   RF04  a line that would not come back the same asks before writing (Export anyway): the export is not stopped for good
//   RF05  1,200 random lines in 6 languages and number formats with answers as the engine groups them (narrow spaces), prices kept in yen
//         (shown rounded to 100), negatives, powers of ten, units and fractions: every history file reads back the same
//   RF02  a sum of yen kept from a tool without its exact value ("12 345 678 901 234 567 890円"): the value #n takes has every digit
//         (it was made a JavaScript Number: 12345678901234567000), and #n of it gives them to the engine; a sum of 4 digits as before
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const hook = 'window.qa = { fileText: (rows) => { history = rows; return typeof historyFileText === "function" ? historyFileText() : { ok: true, text: historyCsv() }; }, csv: () => historyCsv(),'
  + ' keep: (expr, shown) => { keepResult({ expr, engine: shown, value: undefined }); return history[history.length - 1]; }, insertText: (h) => insertText(h) };';
const results = [];
const check = (id, what, ok, info) => { results.push({ id, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 500))); };
{
  const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook);
  const line = (n, expr, result) => ({ expr, result, base: 10, angle: 'rad', msgs: [], t: 1765000000000 + n * 60000, n });
  const good = [line(1, '1+1', '2'), line(2, '#1*3', '6')];
  const fine = qa.fileText(good), plain = qa.csv();
  const bad = qa.fileText([line(1, '1+1', '2'), line(1234567890, '2+2', '4')]);
  check('RF01', 'a line numbered 1234567890 (not read back) stops the export, nothing given to write; a history that comes back the same gives the text of historyCsv', fine.ok && fine.text === plain && !bad.ok && !('text' in bad) && bad.why === 'differs' && bad.at === 1, { fine: fine.ok, bad });
}
{
  const qa = pageVm(root, 'ja-JP', 'dot', 'ja', [], hook);
  const big = qa.keep('a + b', '= 12 345 678 901 234 567 890円'), small = qa.keep('c', '= 1 458円');
  const t = qa.insertText(big);
  check('RF02', 'a sum of yen of 20 digits kept: #n takes 12345678901234567890 (every digit); 1 458円: 1458 as before', big.input === '12345678901234567890' && /12345678901234567890/.test(String(t)) && small.input === '1458', { big: big.input, t, small: small.input });
}
{
  const qa = pageVm(root, 'ja-JP', 'dot', 'ja', [], hook);
  const line = (n, o) => Object.assign({ expr: '1+1', base: 10, angle: 'rad', msgs: [], t: 1765000000000 + n * 60000, n }, o);
  const rows = [line(1, { expr: 'floor(1499 × (1 + 10%))', result: '1 600円', approx: true, noans: true, input: '1648', shownRound: true }), line(2, { result: '1 234 567' }), line(3, { result: '1\u202f234\u202f567.5', approx: true }), line(4, { result: '12 345円', noans: true })];
  const r = qa.fileText(rows);
  check('RF03', 'a price kept in yen (1 600円, value 1648) and answers with spaces between groups of digits: the file reads back the same', r.ok, r);
}
{
  const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook + ' window.qa.asks = () => { const src = String(exportHistory); return /Export anyway/.test(src) && /historyCsv\(\)/.test(src); };');
  check('RF04', 'exportHistory asks "Export anyway" when a line would not come back the same (it writes historyCsv then), instead of stopping for good', qa.asks(), null);
}
{
  let seed = 99;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const dg = (k) => { let x = String(1 + Math.floor(rnd() * 9)); for (let i = 1; i < k; i++) x += Math.floor(rnd() * 10); return x; };
  const grp = (d) => d.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  const bad = []; let n = 0;
  for (const [loc, nf, lang] of [['ja-JP', 'dot', 'ja'], ['de-DE', 'comma', 'de'], ['fr-FR', 'space', 'fr'], ['en-US', 'dot', 'en'], ['es-ES', 'comma', 'es'], ['ko-KR', 'dot', 'ko']]) {
    const qa = pageVm(root, loc, nf, lang, [], hook);
    for (let t = 0; t < 10; t++) {
      const rows = [];
      for (let i = 0; i < 20; i++) {
        const kind = rnd();
        let result, o = {};
        if (kind < 0.2) result = grp(dg(1 + Math.floor(rnd() * 12)));
        else if (kind < 0.4) result = grp(dg(1 + Math.floor(rnd() * 7))) + '.' + dg(3);
        else if (kind < 0.55) { const v = dg(4 + Math.floor(rnd() * 4)); result = grp(String(Math.round(Number(v) / 100) * 100)) + '円'; o = { noans: true, input: v, approx: true, shownRound: true }; }
        else if (kind < 0.65) result = '−' + grp(dg(5)) + '.' + dg(2);
        else if (kind < 0.75) result = '1.5 × 10^' + Math.floor(rnd() * 30);
        else if (kind < 0.85) result = grp(dg(5)) + ' m';
        else result = dg(3) + '/' + dg(2);
        rows.push(Object.assign({ expr: pick(['1+1', '2×3', 'sqrt(2)', '10 / 3']), result, approx: rnd() < 0.3, base: 10, angle: 'rad', msgs: [], t: 1765000000000 + i * 60000, n: t * 20 + i + 1 }, o));
      }
      n += rows.length;
      const r = qa.fileText(rows);
      if (!r.ok) bad.push([lang, r.why, rows[r.at] && rows[r.at].result]);
    }
  }
  check('RF05', '1,200 random lines (grouped answers, yen kept, negatives, powers of ten, units, fractions) in 6 languages: every file reads back the same', bad.length === 0 && n === 1200, bad.slice(0, 5));
}
const failed = results.filter((r) => !r.ok).length;
console.log(results.length - failed + ' passed, ' + failed + ' failed');
process.exit(failed || results.length !== 5 ? 1 : 0);
