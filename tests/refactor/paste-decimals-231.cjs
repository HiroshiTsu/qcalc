// (2.3.1, S-09) A table pasted or read from a file: which sign is the decimal one is decided once, from the whole table, and in both directions (page/app/0110, QC.num.decimalSign).
// Until then a table with "," was looked at only while the format has ".", a table with "." never: 1.5, 2.25 and 3.125 pasted with a decimal comma were 1.5, 2.25 and 3125.
//   node tests/refactor/paste-decimals-231.cjs
'use strict';
const path = require('node:path'), assert = require('node:assert/strict'), test = require('node:test');
const { pageVm } = require('../lib/page-vm.cjs'), { treeOf } = require('../lib/tree.cjs');
const at = (locale, fmt, lang) => pageVm(path.join(treeOf(), 'app/assets'), locale, fmt, lang, [], 'window.qa = { table: pastedDecimals, values: (t) => { const p = pastedValues(t); return p && p.vals.map((r) => r.join("|")).join(" "); }, num: statVal };', {});
const dot = at('en-US', 'dot', 'en'), comma = at('de-DE', 'comma', 'de'), space = at('fr-FR', 'space', 'fr');
// the numbers that a table is read as in the statistics
const nums = (P, s) => P.table(s.split(' ').map((c) => [c])).map((r) => P.num(r[0])).join(' ');
test('PD01 a table with the other decimal sign, three decimals among them', () => {
  assert.equal(nums(comma, '1.5 2.25 3.125'), '1.5 2.25 3.125');
  assert.equal(nums(space, '1.5 2.25 3.125'), '1.5 2.25 3.125');
  assert.equal(nums(dot, '1,5 2,25 3,125'), '1.5 2.25 3.125');
  assert.equal(nums(comma, '0.125 3.125'), '0.125 3.125');
  assert.equal(nums(comma, '1,234.5 2,000'), '1234.5 2000');
  assert.equal(nums(dot, '1.234,5 2.000'), '1234.5 2000');
  assert.equal(nums(comma, '1234.567 1.250'), '1234.567 1.25');
  assert.equal(nums(comma, '-1.5 3.125 x'), '-1.5 3.125 NaN');
});
test('PD02 a table in the format of the page, or one that says nothing, as before', () => {
  assert.equal(nums(comma, '1,5 2,25 3.125'), '1.5 2.25 3125');
  assert.equal(nums(comma, '1.234 2.000'), '1234 2000');
  assert.equal(nums(comma, '1.234.567 1.5'), '1234567 1.5'); // (both ways written: each as the format reads it)
  assert.equal(nums(dot, '1,234 2,000'), '1234 2000');
  assert.equal(nums(dot, '1.5 1,250'), '1.5 1250');
  assert.equal(nums(dot, '1,234,567 3,125'), '1234567 3125');
  assert.equal(JSON.stringify(comma.table([['26.12.2026', '3'], ['27.12.2026', '4']])), '[["26.12.2026","3"],["27.12.2026","4"]]');
});
test('PD03 pasted into the field: the values offered', () => {
  assert.equal(comma.values('1.5\n2.25\n3.125\n'), '1.5 2.25 3.125');
  assert.equal(dot.values('1,5\n2,25\n3,125\n'), '1.5 2.25 3.125');
  assert.equal(comma.values('Preis\t€1.50\nPreis\t€3.125\n'), '|€1.50 |€3.125');
  assert.equal(comma.values('1,5\n2,25\n3.125\n'), '1.5 2.25 3125');
});
