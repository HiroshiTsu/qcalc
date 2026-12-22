// refactor/reading-cover-221 (2.2.1, D-130): what the core's lists have is in the tests of the readings (tests/reading). atan2, gcd, log, round and |x| were each
// read wrong for months because no expression of tests/reading had them.
//   RC01  every sign of the ledger (SYMBOLS of core/src/symbols.ts) that QCalc computes by the engine, each way it is written, is in an expression of
//         decided.cjs with its answer (or SAID: QCalc must say that it cannot)
//   RC02  the names of functions: the random expressions and --names take them from the core's lists, none by hand; no-number.cjs names only those
//   RC03  an answer with a sign left out ("ignored") stops the comparison, and CI runs it and --names
// node --test tests/refactor/reading-cover-221.cjs
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
vm.runInContext(T.read('app/assets', 'qalc-core.js'), W);
const { ROWS } = require(T.at('tests/reading/decided.cjs')), NONE = require(T.at('tests/reading/no-number.cjs')), CROSS = T.read('tests/reading', 'reading-cross.cjs');
const S = Array.from(W.QalcCore.symbols.SYMBOLS), F = W.QalcCore.functions;
// a sign whose text in the ledger is a pattern, not what is typed; and those not of one expression
const TYPED = { 'd/dx': 'd/dy(', 'P(A|B)': null, 'P_A(B)': null, 'ₙCᵣ': '₅C₂', 'ₙPᵣ': '₅P₂', 'ₙHᵣ': '₅H₂' };
const APART = { conditional: 'a probability: no sample space in an expression', cardinality: '#n is a line of the history', 'def-equal': 'a definition: it changes the variables, no value (x ≔ 3 is said to be no name)', trace: 'tr is the unit too: tr([1,2;3,4]) is on the board (SL-8)', 'greek-omicron': 'ο is drawn as the letter o' };
test('RC01 every sign that is computed has a row in decided.cjs', () => {
  const typed = ROWS.map((r) => r[0]), missing = [], seen = new Set();
  for (const s of S) {
    if (s.kind === 'notation' || s.via !== 'engine') continue;
    for (const c of s.chars) {
      const want = Object.prototype.hasOwnProperty.call(TYPED, c) ? TYPED[c] : c, word = /^[A-Za-z]+$/.test(c);
      const found = want !== null && typed.some((t) => (word ? new RegExp('(?<![\\p{L}_])' + want + '(?![\\p{L}_])', 'u').test(t) : t.includes(want)));
      if (!found && !APART[s.id]) missing.push(s.id + ' ' + c);
      if (found && APART[s.id]) seen.add(s.id);
    }
  }
  assert.deepEqual(missing, [], 'no expression with them in tests/reading/decided.cjs');
  assert.deepEqual(Object.keys(APART).filter((id) => !S.some((s) => s.id === id)), []);
});
test('RC02 the names of the functions come from the core', () => {
  const all = new Set(Array.from(F.BARE_NAMES).concat(Array.from(F.OTHER_NAMES), Array.from(F.CALL_NAMES)));
  assert.match(CROSS, /const FN = page\.functions\.BARE_NAMES\.filter/);
  assert.match(CROSS, /all = F\.BARE_NAMES\.concat\(F\.OTHER_NAMES, F\.CALL_NAMES\)/);
  const listed = Object.values(NONE).flatMap((l) => l.split(' '));
  assert.deepEqual(listed.filter((n) => !all.has(n)), []); assert.equal(new Set(listed).size, listed.length);
  assert.ok(listed.length < all.size / 4, 'most of them are compared');
});
test('RC03 a sign left out is a fault, and CI runs the comparison and the names', () => {
  assert.match(CROSS, /const LEFT_OUT = \/ignored/); assert.match(CROSS, /reader: 'notice'/);
  const yml = T.read('.github/workflows', 'check.yml');
  assert.match(yml, /reading-cross\.cjs --n \d+ --seed \d+/); assert.match(yml, /reading-cross\.cjs --names/);
});
