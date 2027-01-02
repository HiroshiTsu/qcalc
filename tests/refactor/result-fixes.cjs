// The answers kept with their rounding (2.2.0, fix/result-rounding: QRF-30 of ChatGPT's final review of 12-15), on the page in a Node vm.
//   RR01  a value kept from a tool and shown rounded DOWN by the digits chosen (2.785561 shown 2.78, rounded to the nearest it is 2.79):
//         the line remembers how it was rounded (shownHow), the history file writes it, and the file read back gives #n the value again
//         (2.1.1: fitsShown took only the nearest rounding, and the value was dropped: #n gave 2.78)
//   RR02  the same rounded UP (2.781 shown 2.79), and a value shown to the nearest as before (2.786 shown 2.79: nothing written)
//   RR03  a file of 2.1 (no word for the rounding) is read as before: to the nearest only
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const hook = 'window.qa = { keep: (expr, shown, exact) => { keepResultLine({ expr, text: shown, exact }); return history[history.length - 1]; }, csv: () => historyCsv(),'
  + ' read: (t) => { const g = parseHistoryFile(t); return g.lines; }, clear: () => { histStore.set([]); }, kindCell: (h) => QalcCore.history.kindText(h) };';
const results = [];
const check = (id, what, ok, info) => { results.push({ id, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 600))); };
const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook);
const round = (shown, value) => { qa.clear(); const h = qa.keep('area', '= ' + shown, { input: value, value }); const back = qa.read(qa.csv()); return { h: { shownHow: h.shownHow, input: h.input, approx: h.approx }, back: back.map((b) => ({ input: b.input, shownHow: b.shownHow })) }; };
const down = round('2.78', '2.785561');
check('RR01', 'rounded down: the line keeps shownHow down, and read back from the file #n has 2.785561', down.h.shownHow === 'down' && down.back.length === 1 && down.back[0].input === '2.785561' && down.back[0].shownHow === 'down', down);
const up = round('2.79', '2.781'), near = round('2.79', '2.786');
check('RR02', 'rounded up: shownHow up, read back with 2.781; to the nearest: no shownHow, read back with 2.786 as before', up.h.shownHow === 'up' && up.back[0].input === '2.781' && !near.h.shownHow && near.back[0].input === '2.786' && !near.back[0].shownHow, { up, near });
const old = qa.read('\ufeff"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"\r\n"2025-12-06 14:46","area","≈ 2.78","2.78","","","1","","noans","2.785561"\r\n"2025-12-06 14:47","area","≈ 2.79","2.79","","","2","","noans","2.786"\r\n');
check('RR03', 'a file of 2.1 (no word for the rounding): 2.785561 for 2.78 not taken (to the nearest), 2.786 for 2.79 taken, as before', old.length === 2 && old[0].input === undefined && old[1].input === '2.786', old.map((b) => b.input));
const failed = results.filter((r) => !r.ok).length;
console.log(results.length - failed + ' passed, ' + failed + ' failed');
process.exit(failed || results.length !== 3 ? 1 : 0);
