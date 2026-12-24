// refactor/hex-comma-221 (2.2.1, SW-3, D-130): the point of a number of base 16 in the format with the decimal comma, typed and shown.
//   HC01  shown: 0x0.F74A and 0x6.12DB both with the comma (until then only the one between two decimal digits: 0x0.F74A beside 0x6,12DB)
//   HC02  typed: 0xA,8 is 0xA.8 for the engine (it was a list of two), and what is shown, typed again, is the same number
//   HC03  what is not such a point stays: names, lists, arguments, decimal numbers; and nothing changes with the decimal point
//   HC04  an answer in base 12 or 36 whose whole part is letters: A,2A6 and not A0,2A6, another number (NG-822); typed, π.8 stays π0,8 (NG-614)
// node --test tests/refactor/hex-comma-221.cjs
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const page = (loc, fmt, lang) => pageVm(T.at('app/assets'), loc, fmt, lang, [], 'window.qa = { toInternal, toDisplay, mathSource, displayText, resultText };');
const de = page('de-DE', 'comma', 'de'), en = page('en-US', 'dot', 'en');
const HEX = [['0x0.F74A', '0x0,F74A'], ['0x6.12DB', '0x6,12DB'], ['0xA.8', '0xA,8'], ['0xFF.FF + 1.5', '0xFF,FF + 1,5'], ['−0x1.E', '−0x1,E'], ['0xa.b', '0xa,b']];
test('HC01 shown with the comma', () => { for (const [e, s] of HEX) assert.equal(de.toDisplay(e), s); });
test('HC02 typed with the comma, and back', () => { for (const [e, s] of HEX) { assert.equal(de.toInternal(s), e); assert.equal(de.mathSource(s), e); } });
test('HC03 the others as before', () => {
  for (const [s, e] of [['max(0xF;A)', 'max(0xF,A)'], ['x1,A', 'x1,A'], ['a0x1,A', 'a0x1,A'], ['1,5', '1.5'], ['0xF,x', '0xF,x'], ['0xF, A', '0xF, A']]) assert.equal(de.toInternal(s), e, s);
  assert.equal(de.toDisplay('x1.A'), 'x1.A');
  for (const [e] of HEX) { assert.equal(en.toDisplay(e), e); assert.equal(en.toInternal(e), e); }
});
test('HC04 an answer in a base over 10', () => {
  for (const [e, s] of [['A.2A68', 'A,2A68'], ['−B.5', '−B,5'], ['AA.2', 'AA,2'], ['1A.5', '1A,5'], ['[A.2  B.5]', '[A,2  B,5]'], ['HELLO.5', 'HELLO,5'], ['A.B', 'A,B'], ['0.5', '0,5'], ['10.2A', '10,2A']]) {
    assert.equal(de.displayText(e), s); assert.equal(de.mathSource(s), e.replace(/ {2}/g, ' ').replace(/ /g, '  ')); assert.equal(en.displayText(e), e);
  }
  assert.equal(de.resultText({ result: 'A.2A68', approx: true }), '≈ A,2A68');
  assert.equal(de.toDisplay('π.8'), 'π0,8');
  assert.equal(de.toDisplay('A.2'), 'A0,2');
});
