// (2.3.0, NG-904) = of the screen "Convert": its line is ans (h.isans beside h.noans), and a history file and what is ans after it say so. The screen itself, with the engine:
// tests/ui/test-ui230-doors.js (U304). Run: node --test tests/refactor/convert-ans-230.cjs
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const row = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000 }, more);
const LINES = [row(1, '7', '7'), row(2, '3 km to m', '3000 m', { noans: true, isans: true }), row(3, '2 km to m', '2000 m', { noans: true })];
const open = (l) => pageVm(treeOf().at('app/assets'), 'en-US', 'dot', 'en', l, '\nwindow.qa = { historyCsv, parseHistoryFile, ansNowIndex, get: () => history };', {});
test('CA1 the newest line that is ans: the one of Convert, not the one kept from the tool', () => {
  assert.equal(open(LINES).ansNowIndex(), 1);
  assert.equal(open([LINES[0], LINES[2]]).ansNowIndex(), 0);
});
test('CA2 the history file keeps which it was', () => {
  const q = open(LINES), r = q.parseHistoryFile(q.historyCsv());
  assert.deepEqual(Array.from(r.lines, (h) => [h.expr, !!h.noans, !!h.isans]).sort(), [['2 km to m', true, false], ['3 km to m', true, true], ['7', false, false]]);
});
test('CA3 kept or written before 2.3.0: a line kept from a tool (noans alone) is not ans, as it was', () => {
  const q = open([LINES[0], LINES[2]]), file = q.historyCsv();
  assert.ok(/noans/.test(file) && !/noans ans/.test(file));
  assert.deepEqual(Array.from(q.parseHistoryFile(file).lines, (h) => [h.expr, !!h.isans]).sort(), [['2 km to m', false], ['7', false]]);
});
