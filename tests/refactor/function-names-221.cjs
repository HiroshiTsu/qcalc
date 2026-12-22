// refactor/function-names-221 (2.2.1, D-126): the names of the functions read without brackets are written in one place, core/src/functions.ts. Until then
// the core, the drawing, the tools and the page had a copy each, and exp2 and exp10 were missing in one: exp10(2e-2) was exp(10(2e-2)).
//   FN01  every name of the list is read by each reader: the engine's text (readForms), the drawing (QMath.toTeX) and the textbook input
//   FN02  a reader with a table of its own (it.js FX_FN: how each is worked out; mltex.js FUNCS: LaTeX's names) has no name that the list has not
//   FN03  no list of them is written by hand again in the core, the page or the scripts (what is left: listed in HAND with why)
// node --test tests/refactor/function-names-221.cjs, on another tree: node tests/refactor/function-names-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js', 'mltex.js']) vm.runInContext(T.read('app/assets', f), W);
const NAMES = Array.from(W.QalcCore.functions.BARE_NAMES), isPowered = W.QalcCore.functions.isPowered;
const back = (t) => W.QalcLatex.toExpr(W.QMath.toTeX(t, { unk: true }).tex).expr;
const bare = (t) => t.replace(/^\((.*)\)\^/, '$1^');
test('FN01 each name in each reader', () => {
  assert.ok(NAMES.length >= 46);
  for (const n of NAMES) {
    assert.equal(W.QalcCore.forms.readForms(n + ' sin x'), n + '(sin x)', n);
    if (!isPowered(n)) assert.equal(W.QalcCore.forms.readForms(n + '²(x)'), n + '(x)^(2)', n);
    assert.equal(bare(back(n + '² 2x')), bare(back('(' + n + '(2x))^2')), n);
    assert.equal(back(n + ' 2x'), back(n + '(2x)'), n);
  }
});
test('FN02 the tables of the other readers', () => {
  const fx = /const FX_FN = \{([^}]*)\}/.exec(T.read('app/assets', 'it.js'))[1], names = Array.from(fx.matchAll(/(?:^|, )\s*'?([a-z\d√]+)'?: /g), (m) => m[1]);
  assert.ok(names.length > 10); assert.deepEqual(names.filter((n) => n !== '√' && !NAMES.includes(n)), []);
});
// (the lines that name three of sin, cos, tan … in a row as a list: words of a card, the subset one tool works out itself, a table with a meaning for each)
const HAND = {
  '0140-next-steps-and-details-2.js': 1, // the functions of an angle in the steps of ∫ and d/dx (\\b(sin|cos|tan)\\b)
  '0460-statistics-1.js': 1, // the words of a formula in a list of data
  '0490-tools-2.js': 2, // the cards of trigonometry: sin(…) alone, in radians
  'cas.js': 1, // what Giac is given: its own names
  'functions.ts': 1, // the list
  'mltex.js': 1 // (QCalc実装2's now: ⁻¹ of LaTeX's names)
};
test('FN03 no copy written by hand', () => {
  const found = {};
  const at = (dir, files) => { for (const f of files) T.read(dir, f).split('\n').forEach((l) => { if (/\(?(?:\?:)?\bsin\|cos\|tan\b/.test(l.replace(/^\s*\/\/.*/, '')) || /'sin', 'cos', 'tan'/.test(l.replace(/^\s*\/\/.*/, ''))) found[f] = (found[f] || 0) + 1; }); };
  at('page/app', T.list('page/app', '.js')); at('core/src', T.list('core/src', '.ts'));
  at('app/assets', T.list('app/assets', '.js').filter((f) => !/^(?:app|qalc-core|i18n.*|mathlive.*)\.js$/.test(f)));
  assert.deepEqual(found, HAND);
});
