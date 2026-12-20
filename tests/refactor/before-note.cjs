// The line "Worked out in JavaScript (about 15 significant digits)." under "Before rounding" (2.2.0, the owner's decision of 12-20 18:56):
// only for a value worked out with JavaScript's numbers (the statistics, the growth …); a value a tool worked out in decimals (fmtDigitsDec,
// D-060【３】: the percentages, the prices …) has every digit and no such line. In a Node vm of the page (tests/lib/page-vm.cjs).
//   BN1 shownBefore says how the value before rounding was worked out: a decimal noted by fmtDigitsDec (a text), not JavaScript; a number
//       noted by fmtDigits (a JavaScript number), JavaScript
//   BN2 the note under a sheet: with the line for JavaScript, without it for a decimal, and nothing when there is no value before rounding
// Usage: node tests/refactor/before-note.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const q = pageVm(root, 'en-US', 'dot', 'en', [], 'window.qa = { shownBefore, beforeNote };');
const dec = {}, js = {};
const fDec = q.shownBefore('33.333 %', [{ s: '33.333', v: '33.333333333333333333', n: 33.333 }], dec);
const fJs = q.shownBefore('1.67', [{ s: '1.67', v: 5 / 3, n: 1.67 }], js);
check('BN1', 'a decimal: before rounding 33.333333333333333333 %, not JavaScript; a JavaScript number: 1.66666666666667, JavaScript',
  fDec === '33.333333333333333333 %' && !dec.js && fJs === '1.66666666666667' && js.js === true, { fDec, dec, fJs, js });
const nJs = q.beforeNote('1.66666666666667', false, true), nDec = q.beforeNote('33.333333333333333333 %', false, false), nNone = q.beforeNote(null, false, true);
check('BN2', 'the note: "Worked out in JavaScript" for a JavaScript value only; "Before rounding" for both; nothing without a value',
  /Before rounding: 1\.66666666666667/.test(nJs) && /JavaScript/.test(nJs) && /Before rounding: 33\.333333333333333333 %/.test(nDec) && !/JavaScript/.test(nDec) && nNone === '', { nJs, nDec, nNone });
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed || passed !== 2 ? 1 : 0);
