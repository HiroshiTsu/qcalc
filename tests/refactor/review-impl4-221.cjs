// review/qcalc-impl2-221c (2.2.1): the faults marked 「高」 in handoff/reviews/qcalc-impl2-221c-impl4.md. Each test FAILS on
// review/integ-221-m b61a2e4f, and is not in check.yml: it goes in with the correction of its fault.
//   GC-1  2 gcd(12, 8) is 8: the page works gcd and lcm out first and puts the bare digits, which the engine joins ("2 4" is 24)
//   FX-A  the tools' f(x): log after a number, or in capitals, is log10 for the engine as well (2log(x), LOG(x))
//   FX-B  the tools' f(x): a space only before / ends no divisor: 2 /x x is 2/(x·x)
//   FX-C  the tools' f(x): exp2(x) and exp10(x) are 2^x and 10^x (or refused), not e^(2x) and e^(10x)
//   MV-A  e^xsin(x) is drawn as eˣ·sin(x), as it is worked out, not as e^(x sin(x))
//   MV-B  17 / 5 rem 3 is drawn as 17/5 rem 3 (0.4), not as 17 over (5 rem 3) (8.5)
// The values: libqalculate 5.13.2, x = 1.7.
// node tests/refactor/review-impl4-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const root = path.resolve(process.argv[2] || path.join(__dirname, '../..'), 'app/assets');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['mathview.js', 'mltex.js', 'it.js']) vm.runInContext(T.read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (t) => t });
const { fxParse, engFx } = W.QIT.h;
const at = (f, x) => fxParse(f)({ x });
const near = (a, b, m) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), m + ': ' + a + ' for ' + b);

test('GC-1 a gcd or lcm beside a number is a factor, not its last digits', () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], 'window.qa={engineForm};');
  for (const f of ['2 gcd(12, 8)', '3 lcm(4, 6)', 'gcd(12, 8) 2', 'gcd(12, 8)2', 'gcd(12, 8) gcd(9, 6)', 'x^2 gcd(12, 8)', '0.5 gcd(12, 8)', '2e3 gcd(12, 8)']) {
    const e = q.engineForm(f).expr;
    // (left as gcd(…), or its value kept apart: no digits of the value beside digits typed)
    const bare = e.replace(/gcd\([^)]*\)|lcm\([^)]*\)/g, '(g)');
    assert.ok(!/\d\s+\d/.test(bare) && !/^\d\d+$/.test(bare), f + ' is given to the engine as ' + e);
  }
  assert.match(q.engineForm('gcd(0, 5)').expr, /5/); // (G9, why it is worked out here)
});
test('FX-A log after a number, or in capitals, is the same logarithm for the tool and for the engine', () => {
  near(at('2log(x)', 10), 2, 'the tool: 2log(10)');
  for (const f of ['2log(x)', '2log x', '2 log(x)', 'LOG(x)', 'Log(x)']) {
    let ok = true; try { at(f, 10); } catch (e) { ok = false; }
    if (ok) assert.match(engFx(f), /log10/i, f + ' is given to the engine as ' + engFx(f));
  }
});
test('FX-B a space only before /: the divisor takes its factors, as in the engine', () => {
  for (const [f, want] of [['2 /x x', 2 / (1.7 * 1.7)], ['x /2 x', 0.5], ['x^2 /3 x', 1.7 / 3], ['2/x x', 2], ['2 / x x', 2 / (1.7 * 1.7)]]) near(at(f, 1.7), want, f);
});
test('FX-C exp2 and exp10 are not exp of 2x and of 10x', () => {
  for (const [f, want] of [['exp2(x)', Math.pow(2, 1.7)], ['exp10(x)', Math.pow(10, 1.7)]]) {
    let v; try { v = at(f, 1.7); } catch (e) { continue; } // (refused: right as well)
    near(v, want, f);
  }
});
const tex = (f) => W.QMath.toTeX(f, { unk: true }).tex.replace(/\\,|\s/g, '');
test('MV-A a name run on after a power', () => {
  for (const [f, g] of [['e^xsin(x)', 'e^x sin(x)'], ['2^xln(x)', '2^x ln(x)'], ['e^-xsin(x)', 'e^-x sin(x)'], ['e^xx', 'e^x x']]) assert.equal(tex(f), tex(g), f);
});
test('MV-B rem after a division with spaces', () => {
  for (const [f, g] of [['17 / 5 rem 3', '17/5 rem 3'], ['17/ 5 rem 3', '17/5 rem 3'], ['x / 7 rem 3', 'x/7 rem 3']]) assert.equal(tex(f), tex(g), f);
});
