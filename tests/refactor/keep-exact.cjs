// The values kept from the rows of the tools (2.2.0, ChatGPT's review of 12-20, QRF-33) in the CSV file of the history, and the number
// shown of a row of a % against its value. In a Node vm of the page (tests/lib/page-vm.cjs).
//   KX01 the lines kept by the percentages ("33.333 %" and "33 %", input (100)/(3) %) and the profit ("+0円", input 0.2500): written to
//        the CSV file with their values and read back with the same inputs (#n then gives 100 and 1 again: test-keepexact220.js)
//   KX02 the core: a % shown as its value is not rounded ("50 %" and 50), one that is is ("33.333 %" and 33.333…); "1 600円" as before
// Usage: node tests/refactor/keep-exact.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const q = pageVm(root, 'ja-JP', 'dot', 'ja', [], 'window.qa = { historyCsv, parseHistoryFile, isShownRounded: QalcCore.result.isShownRounded };');
const base = { base: 10, angle: 'rad', msgs: [], t: Date.UTC(2026, 11, 20), noans: true, approx: true, shownRound: true };
const lines = [Object.assign({ expr: '1 / 3 to %', result: '33.333 %', input: '(100)/(3) %', n: 1 }, base), Object.assign({ expr: '1 / 3 to %', result: '33 %', input: '(100)/(3) %', n: 2 }, base),
  Object.assign({ expr: '(100.25 − 100) × 1', result: '+0円', input: '0.2500', n: 3 }, base)];
const text = q.historyCsv(lines);
const back = q.parseHistoryFile(text);
const rows = (back && (back.lines || back.rows || back)) || [];
const ins = Array.isArray(rows) ? rows.map((h) => h && h.input) : null;
check('KX01', 'the inputs of the kept lines through the CSV file: (100)/(3) %, (100)/(3) %, 0.2500', JSON.stringify(ins) === JSON.stringify(['(100)/(3) %', '(100)/(3) %', '0.2500']), { ins, text: text.slice(0, 400) });
const r = [q.isShownRounded('50 %', '50'), q.isShownRounded('33.333 %', '33.333333333333333333'), q.isShownRounded('1 600円', '1600'), q.isShownRounded('+0円', '0.2500')];
check('KX02', 'a % shown as its value is not rounded, 33.333 % is; 1 600円 and +0円 as before', JSON.stringify(r) === '[false,true,false,true]', r);
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed || passed !== 2 ? 1 : 0);
