// refactor/brackets-221 (2.2.1): the brackets of what the textbook input reads (app/assets/mltex.js): one place decides which may go.
//   BR01  the brackets around one number or one letter that hold nothing more go, the others stay (as before the refactoring)
//   BR02  no other place of the page takes a bracket away: mlTidy is not in the page, and outside its section mltex.js cuts none from a text
//   BR03  a bracket after a space stays beside a name or a number, and before a number: (2) 2^x was put in the field as 2 2^x, which the engine reads 22^x
//         and the page refuses; 0x1F (2) as 0x1F 2
// node --test tests/refactor/brackets-221.cjs, on another tree: node tests/refactor/brackets-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), src = T.read('app/assets', 'mltex.js'), W = { console };
W.window = W;
vm.createContext(W);
for (const t of [T.read('app/assets', 'qalc-core.js'), src]) vm.runInContext(t, W);
const { toExpr, tidy } = W.QalcLatex;
const same = (list) => { for (const [e, want] of list) assert.equal(tidy(e), want, e); };
test('BR01 what goes and what stays', () => same([
  ['((1)/(4))', '(1/4)'], ['x^(2)', 'x^2'], ['x^(2)3', 'x^(2)3'], ['(f)(2)', '(f)(2)'], ['x^(12.5)', 'x^12.5'], ['(x+1)*(2)', '(x+1)×2'], ['sqrt(2)^2', '√(2)^2'], ['asqrt(2)', 'asqrt(2)'],
  ['f(2)', 'f(2)'], ['2(3)', '2(3)'], ['[1, 2](3)', '[1, 2](3)'], ['((x))', 'x'], ['(\\t)/(2)', '\\t/2'], ['(ab)', '(ab)'], ['(-1)^(2)', '(-1)^2'], ['(_)', '(_)'], ['()', '()'], ['(2', '(2'], ['𝑥(x)', '𝑥(x)'], ['(π)*(e)', 'π×e']]));
test('BR02 one place', () => {
  const at = src.indexOf('  // ---- the brackets'), end = src.indexOf('  const VAR_IS'), rest = src.slice(0, at) + src.slice(end);
  assert.ok(at > 0 && end > at, 'the section');
  const cuts = rest.split('\n').filter((l) => !/^\s*\/\//.test(l) && /\.replace\(\/[^/]*\\?[()]\S*\\\(|\.slice\(1, -1\)|\[\(\)/.test(l));
  assert.equal(cuts.length, 0, cuts.join('\n'));
  assert.ok(!/function mlTidy/.test(T.read('app/assets', 'app.js')));
  assert.equal(tidy(toExpr('\\frac{x}{2}').expr), '(x/2)');
});
test('BR03 across a space', () => same([
  ['(2) 2^(x)', '(2) 2^x'], ['x^(2) (3)', 'x^2 (3)'], ['0x1F (2)', '0x1F (2)'], ['0x1F (e)', '0x1F (e)'], ['e (x)/e x', 'e (x)/e x'], ['2  (3)', '2  (3)'],
  ['(x) 3', 'x 3'], ['(2) x', '2 x'], ['(1) + (2)', '1 + 2'], ['sin(x) (y)', 'sin(x) y'], ['(4) 0x1E', '(4) 0x1E']]));
