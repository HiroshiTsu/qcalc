// fix/tool-trace-221 (2.2.1, TR-1 to TR-3): the pseudo-language of the FE exam (app/assets/it-trace.js).
//   TR11  ÷ keeps the fraction where 実数型 is in it (a variable, an element, a function, a number with a point), and drops it for two of 整数型
//   TR12  arrays are compared element by element, not by their first 40
//   TR13  // inside quotes is not a note
// node --test tests/refactor/trace-221.cjs, on another tree: node tests/refactor/trace-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['it.js', 'it-trace.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', toInternal: (x) => x });
const { trace } = W.QIT._;
const run = (src, call) => { const r = trace.run(trace.parse(src), call); if (r.error) throw r.error; return trace.fmt(r.value); };
test('TR11 ÷ by the types', () => {
  assert.equal(run('○実数型: mean(整数型の配列: a)\n実数型: s ← 0\n整数型: i\nfor (i を 1 から aの要素数 まで 1 ずつ増やす)\ns ← s + a[i]\nendfor\nreturn s ÷ aの要素数', 'mean({1, 2, 4})'), '2.333333333');
  assert.equal(run('○実数型: f(実数型: a, 実数型: b)\nreturn (a + b) ÷ 2', 'f(1, 2)'), '1.5');
  assert.equal(run('○実数型: f(整数型: n)\nreturn n ÷ 2.0', 'f(5)'), '2.5');
  assert.equal(run('大域: 実数型: g ← 5\n○実数型: h()\nreturn g\n○実数型: f(実数型の配列: a)\nreturn h() ÷ 2 + a[1] ÷ 2 + g ÷ 2', 'f({3})'), '6.5');
  assert.equal(run('○整数型: f(整数型: n)\nreturn n ÷ 2', 'f(7)'), '3');
  assert.equal(run('○整数型: f(整数型: n)\nreturn n ÷ 2', 'f(-7)'), '−3');
});
test('TR12 long arrays', () => {
  const a = (k) => '{' + Array.from({ length: 50 }, (_, i) => (i === 45 ? k : 1)).join(', ') + '}';
  assert.equal(run('○論理型: f(整数型の配列: a, 整数型の配列: b)\nreturn a = b', 'f(' + a(1) + ', ' + a(2) + ')'), 'false');
  assert.equal(run('○論理型: f(整数型の配列: a, 整数型の配列: b)\nreturn a = b', 'f(' + a(2) + ', ' + a(2) + ')'), 'true');
});
test('TR13 a note and a text', () => {
  assert.equal(run('○文字列型: f(整数型: n) // a note\nreturn "a//b" // and here', 'f(1)'), '"a//b"');
});
