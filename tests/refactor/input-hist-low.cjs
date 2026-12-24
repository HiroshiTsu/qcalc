// QCalc実装2's review of fix/input-hist-220 (handoff/reviews/qcalc-impl2-20261220-inputhist/review.md), its two LOW notes after
// fix/input-hist-ih: the notice of a space between digits quotes the whole number typed and the value the engine reads.
//   L-1  "0.5 0.5" said "“0.5 0” would be 0.50 … or 0.5 × 0" (the engine reads 0.505: a second decimal sign is left out)
//   L-2  "1 234.5 6" said "“234.5 6” would be 234.56" (the engine reads 1234.56: the "1 " was not quoted)
// and the controls: what was stopped is still stopped with the same words, what was read is still read, and a long run is quick.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/input-hist-low.cjs
// The page's VM (tests/lib/page-vm.cjs, app/assets/app.js). The engine's reading of each case: tests/ui/test-ihlow220.js.
'use strict';
const path = require('node:path');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {pageVm} = require(path.resolve('tests/lib/page-vm.cjs'));
const root = path.resolve('app/assets');
const vms = {};
const fp = (fmt, s) => {
  if (!vms[fmt]) vms[fmt] = pageVm(root, 'en-US', fmt, 'en', [], 'window.qa = { formatProblem };');
  return vms[fmt].formatProblem(s) || '';
};
const said = (typed, joined, write) => `“${typed}” would be ${joined}. Type ${joined} without the space, or ${write} to multiply`;

test('L-1: a second decimal sign — the whole run is quoted, with the value the engine reads', () => {
  assert.ok(fp('dot', '0.5 0.5').includes(said('0.5 0.5', '0.505', '0.5 × 0.5')), fp('dot', '0.5 0.5'));
  assert.ok(fp('dot', '0.5 0.5 0.5').includes(said('0.5 0.5 0.5', '0.50505', '0.5 × 0.5 × 0.5')), fp('dot', '0.5 0.5 0.5'));
  assert.ok(fp('dot', '1.5 2.5').includes(said('1.5 2.5', '1.525', '1.5 × 2.5')), fp('dot', '1.5 2.5'));
  assert.ok(fp('dot', '1 2.5').includes(said('1 2.5', '12.5', '1 × 2.5')), fp('dot', '1 2.5'));
  assert.ok(fp('comma', '0,5 0,5').includes(said('0,5 0,5', '0,505', '0,5 × 0,5')), fp('comma', '0,5 0,5'));
});

test('L-2: the whole number is quoted — its groups before the decimal sign and its decimals after', () => {
  assert.ok(fp('dot', '1 234.5 6').includes(said('1 234.5 6', '1234.56', '1 234.5 × 6')), fp('dot', '1 234.5 6'));
  assert.ok(fp('dot', '3 + 1 234.5 6').includes(said('1 234.5 6', '1234.56', '1 234.5 × 6')), fp('dot', '3 + 1 234.5 6'));
  assert.ok(fp('space', '1 234,5 6').includes(said('1 234,5 6', '1234,56', '1 234,5 × 6')), fp('space', '1 234,5 6'));
  // (the format 1.234,5: the group dots belong to the number; the engine gets 1234.5 6)
  assert.ok(fp('comma', '1.234,5 6').includes(said('1.234,5 6', '1234,56', '1.234,5 × 6')), fp('comma', '1.234,5 6'));
  // (and the decimals after the run: "1234 567" was quoted, the engine reads 1234567.5)
  assert.ok(fp('dot', '1234 567.5').includes(said('1234 567.5', '1234567.5', '1234 × 567.5')), fp('dot', '1234 567.5'));
});

test('controls: the stops of N-1 and IH-4 say what they said', () => {
  assert.ok(fp('dot', '1.5 2').includes(said('1.5 2', '1.52', '1.5 × 2')), fp('dot', '1.5 2'));
  assert.ok(fp('comma', '1,5 2').includes(said('1,5 2', '1,52', '1,5 × 2')), fp('comma', '1,5 2'));
  assert.ok(fp('dot', '1 2').includes(said('1 2', '12', '1 × 2')), fp('dot', '1 2'));
  assert.ok(fp('dot', '3 + 4 5').includes(said('4 5', '45', '4 × 5')), fp('dot', '3 + 4 5'));
  assert.ok(fp('dot', '2 3/4').includes('“2 3/4” would be 23/4') && fp('dot', '2 3/4').includes('2 + 3/4'), fp('dot', '2 3/4'));
  // ("," is not a group sign for the engine in the format 1,234.5: it reads [1, 234.56]; the part quoted is the one that is joined)
  assert.ok(fp('dot', '1,234.5 6').includes(said('234.5 6', '234.56', '234.5 × 6')), fp('dot', '1,234.5 6'));
  // (still stopped: a group that is not of three, after the decimal sign)
  assert.ok(fp('dot', '0.33 333').includes(said('0.33 333', '0.33333', '0.33 × 333')), fp('dot', '0.33 333'));
});

test('controls: numbers written with their groups of three are read, as before', () => {
  assert.match(fp('dot', '1.2.3'), /1\.2\.3/); // (2.2.1, D-140: refused; the engine left the second point out, 1.23)
  for (const [fmt, s] of [['dot', '1 000'], ['dot', '1 234 567.5'], ['dot', '0.333 333 3'], ['dot', '1 234.567 8'], ['dot', '1 234.567 891'], ['dot', '12 345.5'],
    ['dot', '2 × 1 000 + 0.5'], ['dot', '0x12 34 56'], ['dot', '[1 2; 3 4]'], ['dot', '#1 2'],
    ['comma', '1 234 567,5'], ['comma', '0,333 333 3'], ['comma', '1.234,5'], ['space', '1 234,5'], ['space', '1\u202f234,5']]) {
    assert.equal(fp(fmt, s), '', fmt + ' ' + s);
  }
});

test('a long run is looked at in one pass (an answer of 200,000 digits written with its groups)', () => {
  const big = '1' + ' 234'.repeat(70000);
  const t0 = Date.now();
  assert.equal(fp('dot', big), '');
  const bad = fp('dot', big + ' 5');
  assert.ok(Date.now() - t0 < 3000, (Date.now() - t0) + ' ms');
  assert.ok(/would be \d{40}\./.test(bad) && /× 5 to multiply/.test(bad) && bad.length < 400, bad.slice(0, 300));
});
test('(2.2.1, NG-86) the decimal comma after a second or inch sign: 37" begins no text', () => {
  const q = pageVm(root, 'de-DE', 'comma', 'de', [], 'window.qa = { toInternal, toDisplay };');
  for (const [a, b] of [['(75°29\'37" / (1°)) × 1,72', '(75°29\'37" / (1°)) × 1.72'], ['5\' 3" + 1,5 m', '5\' 3" + 1.5 m'], ['len("1,5; 2") + 1,5', 'len("1,5; 2") + 1.5']]) { assert.equal(q.toInternal(a), b); assert.equal(q.toDisplay(b), a); }
  assert.equal(q.toInternal('1.000.000,5 + 5" + 1.000,5'), '1000000.5 + 5" + 1000.5');
});
