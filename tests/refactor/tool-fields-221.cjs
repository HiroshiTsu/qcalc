// fix/tool-fields-221 (2.2.1, D-130): the fields that the tools it-circ, it-code, it-algo and it-nt read in their own way.
//   TF01  KN-1 knapsack: "3 1,000" was a value of 1 named 000, "2 1,5" (decimal comma) a value of 1; "1 000 5" a weight of 1
//   TF02  KY-1 keys and ranges: 1,000 2,000 was 1, 0, 2, 0; the numbers of an RSA message too
//   TF03  NT-1 "1 2" was 12 (whole numbers, congruences, the adder); digits in even groups (12345 67890) are one number, as copied from a book
//   TF04  RL-1 run lengths: the letter without a count was dropped (A4BC3); ST-1 "push 3 5" dropped the 5, "append" alone put "undefined"
//   TF05  IN-1 the inputs of a circuit: A=2, A=10 or a name that is not there was 0 or 1 without a word
//   (HF-1, a message with a space in Huffman, an example of the tool: tests/ui/test-toolfields221.js)
// node --test tests/refactor/tool-fields-221.cjs, on another tree: node tests/refactor/tool-fields-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-circ.js', 'it-code.js', 'it-algo.js', 'it-nt.js']) vm.runInContext(T.read('app/assets', f), W);
let comma = false;
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', decSign: () => (comma ? ',' : '.'), commaMode: () => comma, toInternal: (t) => (comma ? String(t).replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/;/g, ',') : String(t).replace(/(\d),(?=\d{3}(?!\d))/g, '$1')), toDisplay: (t) => t, groupText: (t) => t });
const { algo, circ, code, nt } = W.QIT._, plain = (x) => JSON.parse(JSON.stringify(x, (k, v) => (typeof v === 'bigint' ? String(v) : v)));
const says = (f, what) => assert.throws(f, (e) => e.user === true, what);
const withComma = (f) => { comma = true; try { f(); } finally { comma = false; } };
test('TF01 knapsack', () => {
  const K = (t) => plain(algo.knapItems(t)).map((x) => [x.w, x.v, x.name]);
  assert.deepEqual(K('3 40\n4, 50\n2;15 pen\n5,65'), [[3, 40, '1'], [4, 50, '2'], [2, 15, 'pen'], [5, 65, '4']]);
  says(() => K('3 1,000'), '1,000'); says(() => K('1 000 5'), '1 000'); says(() => K('3'), 'one number');
  withComma(() => { assert.deepEqual(K('2 1,5\n3; 2,5 pen'), [[2, 1.5, '1'], [3, 2.5, 'pen']]); says(() => K('2 1 000')); });
});
test('TF02 keys, ranges, messages', () => {
  assert.deepEqual(plain(algo.intKeys('45, 25 70;-15', 9)), [45, 25, 70, -15]); assert.deepEqual(plain(algo.keysIn('ant bee,cat 100 200', 9)), ['ant', 'bee', 'cat', '100', '200']);
  says(() => algo.intKeys('1,000 2,000', 9)); says(() => algo.keysIn('1,000 2,000', 9)); says(() => algo.intKeys('1 000', 9));
  assert.deepEqual(plain(circ.domParse('{1..4}')), [1, 2, 3, 4]); assert.deepEqual(plain(circ.domParse('{1, 2, 5}')), [1, 2, 5]); assert.deepEqual(plain(circ.domParse('1 2.5')), [1, 2.5]);
  says(() => circ.domParse('{1,000, 2,000}')); withComma(() => assert.deepEqual(plain(circ.domParse('{1; 2,5}')), [1, 2.5]));
  assert.deepEqual(plain(nt.messageIn('65, 66 67').ms), ['65', '66', '67']); assert.equal(nt.messageIn('Hi 5').text, true); says(() => nt.messageIn('1,000 2,000'));
});
test('TF03 a space inside a number', () => {
  const B = (t) => String(nt.bigIn(t, 'n'));
  assert.equal(B('2^61 − 1'), String(2n ** 61n - 1n)); assert.equal(B('1 000 007'), '1000007'); assert.equal(B('12345 67890'), '1234567890'); assert.equal(B('1234567890 1234567890'), '12345678901234567890'); assert.equal(B('1,000,007'), '1000007'); assert.equal(B('3 * 5 + 1'), '16');
  for (const t of ['1 2', '12 34', '1 0000 000', '7 + 1 2']) says(() => B(t), t);
  assert.deepEqual(plain(nt.congruence('x = 1 000 002 (mod 3)')).slice(1), ['', '1000002', '3']); says(() => nt.congruence('x = 1 2 mod 5'));
  assert.equal(circ.bitsIn('1011 0110', 'A', '2'), '10110110'); assert.equal(circ.bitsIn('200', 'A', '10'), '11001000'); assert.equal(circ.bitsIn('1,000', 'A', '10'), '1111101000'); says(() => circ.bitsIn('1 2', 'A', '10')); says(() => circ.bitsIn('-3', 'A', '10'));
});
test('TF04 run lengths, operations', () => {
  assert.equal(code.unrle('A4B3'), 'AAAABBB'); assert.equal(code.unrle('A4, B3'), 'AAAABBB'); assert.equal(code.unrle('A2 3B1'), 'AA   B');
  for (const t of ['A4BC3', 'AB3', '4A', 'A4B']) says(() => code.unrle(t), t);
  assert.deepEqual(plain(algo.opWords('push 3', 1)), ['3']); assert.deepEqual(plain(algo.opWords('pop', 0)), []); assert.deepEqual(plain(algo.opWords('insert 1 x', 2)), ['1', 'x']);
  for (const [l, n] of [['push 3 5', 1], ['pop 3', 0], ['append', 1], ['insert 1 x y', 2]]) says(() => algo.opWords(l, n), l);
});
test('TF05 the inputs of a circuit', () => {
  assert.deepEqual(plain(circ.inputsIn('A=1 B = 0, C=1', ['A', 'B', 'C', 'D'])), { A: 1, B: 0, C: 1, D: 0 }); assert.deepEqual(plain(circ.inputsIn('', ['A'])), { A: 0 });
  for (const t of ['A=2', 'A=10', 'A', 'Z=1', 'A=1 B']) says(() => circ.inputsIn(t, ['A', 'B']), t);
});
