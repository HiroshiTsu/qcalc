// fix/silent-doors-221 (2.2.1, NG-237): the angle of a polar line beside a bar, a sign, a bracket or a root.
//   PT-01  r = θ|θ| was sent as "t | t |", two bars that open nothing, and refused (2.2.0: θ²); sin -θ as "sin - t", refused in both
//   PT-02  (a control) beside a number or a letter the space stays: kθ is k times t, not kt; 1/2θ is as in 2.2.0
// node --test tests/refactor/polar-text-221.cjs
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs'), ROOT = path.dirname(treeOf().at('app'));
const page = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], '\nwindow.qa = { polarText, normalizeExpr };', {});
const CoreTree = require(path.join(ROOT, 'core/src/tree.ts'));
const sent = (t) => page.polarText(page.normalizeExpr(t));
test('PT-01 every one of them is read by the tree', () => {
  for (const t of ['θ|θ|', '|θ| |θ|', '2|θ|', '|θ|/2', 'sin -θ', 'exp -θ', '√-θ', '√θ', '(θ)', '1 + cos(θ)', '|θ−1|', '|1−θ|']) {
    const s = sent(t), k = CoreTree.parse(s).k;
    assert.ok(k !== 'refused' && k !== 'other', t + ' -> ' + s + ' -> ' + k);
    assert.ok(!/\| t|t \|(?!t)/.test(s.replace(/\| \|/g, '|')), t + ' -> ' + s);
  }
});
test('PT-02 the space beside a number and a letter', () => { for (const t of ['kθ', '1/2θ', '2θ']) assert.match(sent(t), /\S t( |$)/); });
