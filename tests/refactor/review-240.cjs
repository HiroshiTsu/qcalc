// QCalc 2.4.0: what ChatGPT's review of 2.4.0 found in the tools, with the page's own functions (the screens of it: tests/ui/test-editline240.js EL12 to EL14).
//   RV-1 the line of a buy: 1,250円 alone is a price with no shares (it was 1 × 250)   RV-2 R² with y near 2⁵² or 10¹⁵ is that of the deviations (−0.5 for 0.75); of an exponential it is not said there
//   RV-3 10^199999 + 1 and 1.000…0001 are read in time (12 s to 40 s, for each look)
// node --test tests/refactor/review-240.cjs
'use strict';
const path = require('node:path'), { test } = require('node:test'), assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const tree = treeOf(), page = pageVm(tree.at('app/assets'), 'ja-JP', 'dot', 'ja', [], 'window.qa = { buyLine, statModels, groupedNum, noEndZeros, core: QalcCore };');
test('RV-1 the line of a buy', () => {
  const of = (t) => { const r = page.buyLine(t); return r && r.p + ' ' + r.n; };
  for (const t of ['1,250円', '¥1,250', '1,250株', '1,234,567円', '1250円']) assert.equal(of(t), null, t);
  for (const [t, want] of [['1,250円 100株', '1250 100'], ['1,250円100株', '1250 100'], ['1,250円,100株', '1250 100'], ['1250円,100株', '1250 100'], ['1000,100', '1000 100'], ['900,200', '900 200'], ['1,250 1,000', '1250 1000'], ['1000 × 100', '1000 100']]) assert.equal(of(t), want, t);
});
test('RV-2 R² with large values', () => {
  const r2 = (xs, ys) => Object.fromEntries(page.statModels(xs, ys).filter((m) => typeof m[5] === 'number').map((m) => [m[0], m[5]])), near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ', and not ' + b), B = 2 ** 52;
  for (const [xs, ys, want] of [[[0, 1, 2], [B, B + 1, B + 1], 0.75], [[1, 2, 3], [2 * B, 2 * B + 2, 2 * B + 2], 0.75], [[1, 2, 3, 4, 5], [0, 1, 2, 2, 4].map((v) => 1e15 + v), 81 / 88], [[1, 2, 3], [1, 3, 2], 0.25]]) near(r2(xs, ys).linear, want);
  const far = r2([1, 2, 3, 4, 5], [0, 1, 2, 2, 4].map((v) => 1e15 + v)), low = r2([1, 2, 3, 4, 5], [1, 2, 3, 3, 5]);
  near(far.quad, low.quad); near(far.cubic, low.cubic); near(far.log, low.log); assert.ok(Number.isNaN(far.exp) && Number.isNaN(far.power) && low.exp > 0.9);
});
test('RV-3 zeros in the middle of a long number', () => {
  const N = 199998, t0 = process.hrtime.bigint(), whole = '1' + '0'.repeat(N) + '1', dec = '1.' + '0'.repeat(N) + '1', A = page.core.answer;
  assert.equal(A.undone('zeta(' + dec + ')', { exact: true, angle: 'rad' }).why, ''); assert.equal(A.kindOf({ ok: true, result: whole, asked: { exact: true, angle: 'rad' }, messages: [] }).kind, 'value');
  assert.equal(page.core.numbers.cutZeros(whole + '000'), whole); assert.equal(page.noEndZeros(dec + '0'), dec); assert.ok(page.groupedNum(whole).length > N);
  const ms = Number(process.hrtime.bigint() - t0) / 1e6; assert.ok(ms < 4000, ms + ' ms');
});
