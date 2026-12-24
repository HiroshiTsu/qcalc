// fix/gcd-product-221 (2.2.1, GC-1; QCalc実装2 found it reviewing the readers): gcd and lcm of whole numbers are worked out by the page (G9 of
// engineForm) and their value put into the expression for the engine. Put there bare, a number beside it was joined to it: 2 gcd(12, 8) was sent as
// "2 4", and the answer was 24, not 8, without a word (2.2.0 and before too).
//   GC-01  a factor before, after, on both sides, and two of them side by side: the value stands alone, whatever is written round it
//   GC-02  a divisor, a power, a sign, 0 and numbers of 40 digits: as before; the value is put in only where there is a 0 (the engine refuses it)
// node --test tests/refactor/gcd-product-221.cjs, on another tree: node tests/refactor/gcd-product-221.cjs <tree>
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const page = pageVm(treeOf().at('app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm };', {});
const sent = (t) => page.engineForm(page.normalizeExpr(t)).expr;
// the value of what is sent, read as the engine reads it: digits with a space between them are one number, two factors side by side are a product
const G = (...n) => n.reduce((a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }), L = (...n) => n.reduce((a, b) => a * b / G(a, b));
const value = (t) => {
  const s = sent(t).replace(/(\d) +(?=\d)/g, '$1').replace(/−/g, '-').replace(/([\d)]) *(?=\(|gcd|lcm)|\) *(?=\d)/g, (m) => m.trim() + '*').replace(/×/g, '*').replace(/\^/g, '**');
  assert.match(s, /^(?:gcd|lcm|[\d+\-*/(),. ])+$/, t + ' → ' + s);
  return Function('gcd', 'lcm', 'return ' + s)(G, L);
};
test('GC-01 beside a factor', () => {
  for (const [t, v] of [['2 gcd(12, 8)', 8], ['3 lcm(4, 6)', 36], ['gcd(12, 8) 2', 8], ['2 gcd(12, 8) 3', 24], ['5 gcd(2,3) gcd(4,6)', 10], ['5 gcd(2,3)gcd(4,6)', 10], ['gcd(12,8)gcd(4,6)', 8], ['2gcd(12,8)', 8], ['7 + 2 gcd(12, 8)', 15], ['10 − 2 lcm(4, 6)', -14]])
    assert.equal(value(t), v, t + ' → ' + sent(t));
});
test('GC-02 alone, divided by, a power, 0 and long numbers', () => {
  assert.equal(value('gcd(12, 8)'), 4); assert.equal(value('1/gcd(12, 8)'), 0.25); assert.equal(value('gcd(12, 8)^2'), 16); assert.equal(value('gcd(-12, 8)'), 4); assert.equal(value('lcm(4, 6, 10)'), 60);
  // ((2.2.2, R16) with a 0 too it is the engine's, not worked out here: tests/engine/factorial-gcd.py has its values)
  assert.match(sent('gcd(1234567890123456789012345678901234567890, 0)'), /^gcd\(1234567890123456789012345678901234567890, 0\)$/); assert.match(sent('3 gcd(0, 5)'), /^3\*gcd\(0, 5\)$/);
  assert.match(sent('ln gcd(7, 3)π'), /gcd\(7, 3\)/);
});
