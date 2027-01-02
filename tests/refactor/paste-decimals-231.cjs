// (2.3.1, S-09) A table pasted or read from a file: which sign is the decimal one is decided once, from the whole table, and in both directions (QC.text.tableWays, tableIn of page/app/0110; the gate: paste-gate-231.cjs).
// Until then a table with "," was looked at only while the format has ".", a table with "." never: 1.5, 2.25 and 3.125 pasted with a decimal comma were 1.5, 2.25 and 3125.
//   node tests/refactor/paste-decimals-231.cjs
'use strict';
const path = require('node:path'), assert = require('node:assert/strict'), test = require('node:test');
const { pageVm } = require('../lib/page-vm.cjs'), { treeOf } = require('../lib/tree.cjs');
const fs = require('node:fs');
const at = (locale, fmt, lang) => pageVm(treeOf().at('app/assets'), locale, fmt, lang, [], 'window.qa = { ways: (rows) => QC.text.tableWays(() => rows, ["\\t"], NF.dec, true), num: statVal, fits: tableIn.fits, problem: formatProblem };', {});
const dot = at('en-US', 'dot', 'en'), comma = at('de-DE', 'comma', 'de'), space = at('fr-FR', 'space', 'fr');
// the numbers that a table is read as in the statistics; two ways: "or" between them; none: the two numbers that do not go together
const nums = (P, s) => { const T = P.ways(s.split(' ').map((x) => [x])); return T.clash ? 'clash ' + T.clash.join(' ') : T.ways.map((w) => w.map((r) => P.num(r[0])).join(' ')).join(' or '); };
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
test('PD02 a table in the format of the page, as before, its groups too; one written in two ways: none', () => {
  assert.equal(nums(comma, '1,5 2,25 3.125'), '1.5 2.25 3125');
  assert.equal(nums(dot, '1.5 1,250'), '1.5 1250');
  assert.equal(nums(dot, '1,234,567 3,125'), '1234567 3125');
  assert.equal(JSON.stringify(comma.ways([['26.12.2026', '3'], ['27.12.2026', '4']]).ways), '[[["26.12.2026","3"],["27.12.2026","4"]]]');
  // (the owner's rule of 2026-12-26: what the format of the page reads is read with it, not asked about)
  assert.equal(nums(comma, '1.234 2.000'), '1234 2000');
  assert.equal(nums(dot, '1,234 2,000'), '1234 2000');
  assert.equal(nums(comma, '1.234.567 1.5'), 'clash 1.234.567 1.5');
  assert.equal(nums(comma, '1,5 2.25'), 'clash 1,5 2.25');
});
// PD03: every place where a text comes in, and that it goes through the door (tableIn). A new listener of a paste, a new reader of a CSV or a cell read past the door: this list says so
test('PD03 every paste and every CSV goes through the one door', () => {
  const root = treeOf().at('page/app'), files = fs.readdirSync(root).filter((f) => f.endsWith('.js')), found = [];
  for (const f of files) {
    const s = fs.readFileSync(path.join(root, f), 'utf8');
    for (const m of s.matchAll(/addEventListener\('paste'[^]*?\n *\}(?:, true)?\);/g)) found.push(f.slice(0, 4) + ' paste ' + ((/tableIn|pasteChoice|pasteText|formPaste|pasteCells/.exec(m[0]) || ['?'])[0]));
    for (const m of s.matchAll(/^.*importCsvRows\(.*$/gm)) if (!/^\s*(\/\/|function)/.test(m[0])) found.push(f.slice(0, 4) + ' csv ' + (/tableIn/.test(m[0]) || /csv = \(sep\)/.test(m[0]) ? 'tableIn' : m[0].trim().slice(0, 40)));
    if (/decimalsAs|pastedDecimals/.test(s)) found.push(f + ' a reading of its own');
  }
  // (0080: an answer of QCalc in two forms goes to pasteText at once, AS-1; every other text to pasteChoice)
  assert.match(fs.readFileSync(path.join(root, files.find((f) => f.startsWith('0080'))), 'utf8'), /addEventListener\('paste'[^]*?pastedAnswer[^]*?pasteText[^]*?pasteChoice[^]*?\n *\}(?:, true)?\);/);
  assert.deepEqual(found.sort(), [
    '0080 paste pasteText', '0100 paste pasteText', '0110 paste formPaste', '0150 paste pasteText', '0340 paste tableIn', '0370 paste tableIn',
    '0440 csv return importCsvRows(String(text).replac', // (csvRead: a file that QCalc wrote itself, read back to compare it cell by cell)
    '0440 csv tableIn', '0445 paste tableIn', '0445 paste tableIn',
    '0460 csv rows = importCsvRows(text);', // (importParse: which kind of file; the rows of one from elsewhere are then read again by linesOfCsv)
    '0460 paste tableIn', '0460 paste pasteCells', '0470 paste tableIn', '0470 csv tableIn',
    '0550 csv const rows = importCsvRows(text).filter(', // (a history file of QCalc: its own form, by its headings)
  ].sort());
});
test('PD04 the number to type in the words of the decimal comma is the one that was meant (S-28)', () => {
  const says = (t) => (/type (\S+), and/.exec(at('en-US', 'comma', 'en').problem(t)) || [])[1];
  assert.deepEqual(['1,234.56', '1.5', '1.234', '1,5.2', '12,345,678.9'].map(says), ['1234,56', '1,5', '1234', '1,5', '12345678,9']);
});
