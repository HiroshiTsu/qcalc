// refactor/tool-numbers-221 (2.2.1, NG-710): the values of a physics formula go to the engine with the digits typed.
//   PD01  5.97E24, 6.02 × 10^23 and 1.6E-19 as typed (5.97E24 was 5.969999999999999E+24), a number of 20 digits whole
//   PD02  what is not one number goes as an expression, as before
// node --test tests/refactor/phys-digits-221.cjs, on another tree: node tests/refactor/phys-digits-221.cjs <tree>
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const at = (nf, t, unit) => pageVm(treeOf().at('app/assets'), 'en-US', nf, 'en', undefined, 'window.qa={physValue};').physValue(t, unit, 'x').e;
test('PD01 the digits typed', () => {
  for (const [t, want] of [['5.97E24', '(5.97E24 kg)'], ['6.02 × 10^23', '(6.02E23 kg)'], ['1.6E−19', '(1.6E-19 kg)'], ['12345678901234567890', '(12345678901234567890 kg)'], ['1,234.5', '(1234.5 kg)'], ['0.1', '(0.1 kg)'], ['-5', '(-5 kg)']]) assert.equal(at('dot', t, 'kg'), want, t);
  assert.equal(at('comma', '5,97E24', 'kg'), '(5.97E24 kg)'); assert.equal(at('dot', '30', '°'), '(30°)'); assert.equal(at('dot', '2', ''), '(2)');
});
test('PD02 expressions', () => {
  for (const [t, want] of [['1/3', '((1/3) kg)'], ['5 g', '(5 g)']]) assert.equal(at('dot', t, 'kg'), want, t);
});
