// refactor/brackets-221 (2.2.1): the brackets of what the textbook input reads (core/src/typed.ts): one place decides which may go.
//   BR01  the brackets around one number or one letter that hold nothing more go, the others stay (as before the refactoring)
//   BR02  no other place of the page takes a bracket away: mlTidy is not in the page
//   BR03  a bracket after a space stays beside a name or a number, and before a number: (2) 2^x was put in the field as 2 2^x, which the engine reads 22^x
//         and the page refuses; 0x1F (2) as 0x1F 2
// node --test tests/refactor/brackets-221.cjs, on another tree: node tests/refactor/brackets-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(T.read('app/assets', f), W);
const { alike, read } = require('../lib/alike.cjs')(W), back = (e) => read(W.QMath.toTeX(e, { unk: true }).tex);
// ((2.2.1, S5) drawn and read back: a bracket that LaTeX has as a box (the parts of a fraction, a power) goes when it holds one thing; one that is typed stays)
const same = (list) => { for (const [e, want] of list) { const t = back(e); assert.equal(t, want, e); alike(t, e, e); } };
test('BR01 what goes and what stays', () => same([
  ['((1)/(4))', '(1/4)'], ['x^(2)', 'x^2'], ['x^(2)3', 'x^2 × 3'], ['(f)(2)', '(f)(2)'], ['x^(12.5)', 'x^12.5'], ['(x+1)*(2)', '(x+1)×(2)'], ['sqrt(2)^2', '√(2)^2'], ['asqrt(2)', 'a√(2)'] /* (2.3.0, NG-159) a × √2, as it is worked out */,
  ['f(2)', 'f(2)'], ['2(3)', '2(3)'], ['[1, 2](3)', '[1, 2](3)'], ['(ab)', '(ab)'], ['(-1)^(2)', '(-1)^2'], ['(π)*(e)', '(π)×(e)']]));
test('BR02 one place: the typed text is written from the tree (core/src/typed.ts)', () => {
  assert.ok(!/function mlTidy|QalcLatex/.test(T.read('app/assets', 'app.js')));
  assert.equal(read('\\frac{x}{2}'), 'x/2');
});
test('BR03 across a space', () => same([
  ['(2) 2^(x)', '(2)2^x'], ['x^(2) (3)', 'x^2 (3)'], ['0x1F (2)', '0x1F (2)'], ['0x1F (e)', '0x1F (e)'], ['e (x)/e x', 'e (x)/(e x)'], ['2  (3)', '2(3)'],
  ['(x) 3', '(x)3'], ['(2) x', '(2)x'], ['(1) + (2)', '(1)+(2)'], ['sin(x) (y)', 'sin(x)(y)'], ['(4) 0x1E', '(4)(0x1E)']]));
