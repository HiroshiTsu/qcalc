// An answer of the engine used in the next line (#1, and the memory): the names that the engine writes in it are not read as what is typed (2.2.1, NG-113, NG-117).
// The answer −γ of digamma(1) went on as −'γ', a letter; ℑ(…) as ℑ × (…); a line kept by an earlier version (with no exact form) too. Node only, no engine.
//   node --test tests/refactor/answer-names-221.cjs [tree]
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const P = pageVm(path.join(__dirname, '../../app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, expandHistRefs, histStore };');
const sent = (line, typed = '#1 × 3') => { P.histStore.set([Object.assign({ n: 1, expr: 'a' }, line)]); const r = P.expandHistRefs(P.normalizeExpr(typed), 2); return r.error ? 'refused: ' + r.error : r.expr; };

test('AN01 the exact form of a line: γ, ℑ, ℜ, θ(, the units with ☉, ° alone', () => {
  for (const [input, want] of [['−γ', '(-euler)*3'], ["2'γ'", '(2*\\γ)*3'], ["γ + 'γ'", '(euler+\\γ)*3'], ['ℑ((−1)^(1/5))^2', '(im((-1)^(1/5))^2)*3'], ['ℜ(x)', '(re(x))*3'], ['θ(x)', '(heaviside(x))*3'],
    ['x R_☉', '(x*solar_radius)*3'], ['x / °', '(x/deg)*3'], ['2 aC', '(2*attocoulomb)*3'], ['7/3', '(7/3)*3']]) assert.equal(sent({ result: input, input }).replace(/\(\(((?:re|heaviside)\(x\))\)\)/, '($1)'), want, input);
});
test('AN02 a line kept without its exact form, by its text', () => {
  assert.equal(sent({ result: '−γ' }), '(-euler)*3');
  assert.equal(sent({ result: '−γ ≈ −0.577215664902' }), '(-euler)*3');
});
