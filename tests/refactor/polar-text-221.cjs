// fix/silent-doors-221 (2.2.1, NG-237): the angle of a polar line beside a bar, a sign, a bracket or a root.
//   PT-01  r = θ|θ| was sent as "t | t |", two bars that open nothing, and refused (2.2.0: θ²); sin -θ as "sin - t", refused in both
//   PT-02, PT-03  (2.2.1, NG-241) what is written together stays together, in the line drawn and in its area: sin 2θ is sin(2θ); NG-242 the range, NG-243 (2.3.0) beside them
// node --test tests/refactor/polar-text-221.cjs, on another tree: node tests/refactor/polar-text-221.cjs <tree>
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf();
const page = pageVm(tree.at('app/assets'), 'en-US', 'dot', 'en', [], '\nwindow.qa = { polarText, engineNum, physValue, normalizeExpr };', {});
const CoreTree = require(tree.at('core/src', 'tree.ts'));
const sent = (t) => page.polarText(page.normalizeExpr(t));
test('PT-01 every one of them is read by the tree', () => {
  for (const t of ['θ|θ|', '|θ| |θ|', '2|θ|', '|θ|/2', 'sin -θ', 'exp -θ', '√-θ', '√θ', '(θ)', '1 + cos(θ)', '|θ−1|', '|1−θ|']) {
    const s = sent(t), k = CoreTree.parse(s).k;
    assert.ok(k !== 'refused' && k !== 'other', t + ' -> ' + s + ' -> ' + k);
    assert.ok(!/ t /.test(s), t + ' -> ' + s);
  }
});
test('PT-02 what is written together stays together (2.2.1, NG-241): sin 2θ is sin(2θ), 1/2θ is 1/(2θ), kθ is k times θ', () => {
  const { forEngine } = require(tree.at('core/src', 'write.ts')), W = (t) => forEngine(CoreTree.parse(sent(t)));
  for (const [t, e] of [['sin 2θ', 'sin(2*\\t)'], ['1/2θ', '1/(2*\\t)'], ['kθ', 'k*\\t'], ['θk', '\\t*k'], ['aθ+1', '(a*\\t)+1'], ['2cos 3θ', '2*cos(3*\\t)'], ['θ2', '\\t*2'], ['θcosθ', '\\t*cos(\\t)'], ['sinθcosθ', 'sin(\\t)*cos(\\t)'], ['sin 2θ(1+θ)', 'sin(2*\\t)*(1+\\t)'], ['sin²θcos²θ', '(sin(\\t)^2)*(cos(\\t)^2)']]) assert.equal(W(t), e, t);
});
const { asX } = require(tree.at('core/src', 'vars.ts'));
test('PT-03 the area and the length of the line are of the line drawn: t as x', () => {
  for (const [t, e] of [['sin 2θ', 'sin 2x'], ['1/2θ', '1/2x'], ['aθ', 'a\\x'], ['θ|θ|', 'x|x|']]) assert.equal(asX(sent(t), 't'), e, t);
});
test('NG-242 the range of θ: e is e, 1e3 is a power of ten', () => { assert.deepEqual(['e', 'exp(1)', '2e', '1e3', '1.5e-7', 'e^2'].map(page.engineNum), ['e', 'exp(1)', '2e', '1E3', '1.5E-7', 'e^2']); });
test('NG-243 an open bracket in a box of physics is closed', () => { assert.equal(page.physValue('(2+3', 'm').e, '(((2+3)) m)'); assert.equal(page.physValue('5', 'm').e, '(5 m)'); });
