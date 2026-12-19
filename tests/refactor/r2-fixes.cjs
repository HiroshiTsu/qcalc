// The changes of behaviour of R2 (fix/r2-safestore), on the page in a Node vm (page-vm.cjs). Exit 0 only when every case ran and passed.
//   RF01  "Export the history" writes only a file that reads back the same (QalcCore.codec.saveChecked with HIST_CSV): a line whose number
//         has 10 digits (the file reads numbers of 9 digits at most, so #n of it would point at nothing) stops the export, with nothing
//         written; a history that comes back the same gives the file as before (the text of historyCsv)
//   RF02  a sum of yen kept from a tool without its exact value ("12 345 678 901 234 567 890円"): the value #n takes has every digit
//         (it was made a JavaScript Number: 12345678901234567000), and #n of it gives them to the engine; a sum of 4 digits as before
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const hook = 'window.qa = { fileText: (rows) => { history = rows; return typeof historyFileText === "function" ? historyFileText() : { ok: true, text: historyCsv() }; }, csv: () => historyCsv(),'
  + ' keep: (expr, shown) => { keepResult(expr, shown); return history[history.length - 1]; }, insertText: (h) => insertText(h) };';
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
const failed = results.filter((r) => !r.ok).length;
console.log(results.length - failed + ' passed, ' + failed + ' failed');
process.exit(failed || results.length !== 2 ? 1 : 0);
