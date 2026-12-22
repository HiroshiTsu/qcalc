// refactor/draw-brackets-221 (2.2.1): which parts of a drawn expression get brackets of their own is decided in one place of app/assets/mathview.js, the table
// shut: for the drawing (QMath.toTeX) and for the words of a screen reader (QMath.speak).
//   DB01  no other place decides: the questions behind the table (complexBase, openEnd, divided, hasSci, simpleArg) are asked in its section alone, and
//         nothing else puts a part in brackets by a condition of its own
// node --test tests/refactor/draw-brackets-221.cjs, on another tree: node tests/refactor/draw-brackets-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), src = T.read('app/assets', 'mathview.js'), W = { console };
W.window = W;
vm.createContext(W);
for (const t of [T.read('app/assets', 'qalc-core.js'), src]) vm.runInContext(t, W);
const { QMath } = W;
// the lines outside the section that decide about brackets
function elsewhere(text) {
  const from = text.indexOf('  // does the node need parentheses as the base'), to = text.indexOf('  const paren = (s) =>');
  assert.ok(from > 0 && to > from, 'the section');
  const lines = (text.slice(0, from) + text.slice(to)).split('\n').filter((l) => !/^\s*\/\//.test(l));
  return lines.filter((l) => /\b(?:complexBase|openEnd|divided|hasSci|isSci|simpleArg)\b/.test(l) || (/\?[^:]*\b(?:W\.)?paren\(/.test(l) && !/shut\b|compound\(|RADICAL|P\.paren/.test(l))).map((l) => l.trim().slice(0, 120));
}
test('DB01 one place', () => {
  assert.deepEqual(elsewhere(src), []);
  // (and the check sees one that is added)
  for (const l of ["        const a = n.a.t === 'pow' ? paren(T(n.a)) : T(n.a);", '        if (openEnd(n.b)) return 1;', "      case 'x': return n.wide ? W.paren(S(n.a)) : S(n.a);"]) assert.equal(elsewhere(src.replace("      case 'frac': {", l + "\n      case 'frac': {")).length, 1, l);
});
