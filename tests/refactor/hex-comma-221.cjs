// refactor/hex-comma-221 (2.2.1, SW-3, D-130): the point of a number of base 16 in the format with the decimal comma, typed and shown.
//   HC01  shown: 0x0.F74A and 0x6.12DB both with the comma (until then only the one between two decimal digits: 0x0.F74A beside 0x6,12DB)
//   HC02  typed: 0xA,8 is 0xA.8 for the engine (it was a list of two), and what is shown, typed again, is the same number
//   HC03  what is not such a point stays: names, lists, arguments, decimal numbers; and nothing changes with the decimal point
// node --test tests/refactor/hex-comma-221.cjs
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const page = (loc, fmt, lang) => pageVm(T.at('app/assets'), loc, fmt, lang, [], 'window.qa = { toInternal, toDisplay, mathSource };');
const de = page('de-DE', 'comma', 'de'), en = page('en-US', 'dot', 'en');
const HEX = [['0x0.F74A', '0x0,F74A'], ['0x6.12DB', '0x6,12DB'], ['0xA.8', '0xA,8'], ['0xFF.FF + 1.5', '0xFF,FF + 1,5'], ['−0x1.E', '−0x1,E'], ['0xa.b', '0xa,b']];
test('HC01 shown with the comma', () => { for (const [e, s] of HEX) assert.equal(de.toDisplay(e), s); });
test('HC02 typed with the comma, and back', () => { for (const [e, s] of HEX) { assert.equal(de.toInternal(s), e); assert.equal(de.mathSource(s), e); } });
test('HC03 the others as before', () => {
  for (const [s, e] of [['max(0xF;A)', 'max(0xF,A)'], ['x1,A', 'x1,A'], ['a0x1,A', 'a0x1,A'], ['1,5', '1.5'], ['0xF,x', '0xF,x'], ['0xF, A', '0xF, A']]) assert.equal(de.toInternal(s), e, s);
  assert.equal(de.toDisplay('x1.A'), 'x1.A');
  for (const [e] of HEX) { assert.equal(en.toDisplay(e), e); assert.equal(en.toInternal(e), e); }
});
