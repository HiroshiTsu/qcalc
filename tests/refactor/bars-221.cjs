// fix/draw-bars-221 (2.2.1, AB-1 and AB-2): |x| in a formula: drawn with its two bars, read back by the textbook input, and sent to the engine as abs(x). One
// place says which bars pair: core/src/symbols.ts, barsOf (its own tests: core/test/bars.test.ts).
//   BV01  what is sent: 2|-3|+1 is 7 (it was 2 or −3 or 1), √|-16| is 4 (it was √(0) − 16); or, the norm and a text in quotes as before
//   BV02  drawn with bars, and read back as abs( )
//   BV03  not drawn when they are no absolute values; a caret at each place of |x| keeps the drawing
//   BV04  what the bars are the operand of, as calculated: ln|x|y is ln(|x|) · y, gamma|x| and gamma 9 the function (drawn γ · 9 until then)
// The values were asked of libqalculate 5.13.2 (tests/reading compares them).
// node --test tests/refactor/bars-221.cjs, on another tree: node tests/refactor/bars-221.cjs <tree>
// (S5 of plan/one-parser-221: the texts are those of the way of before, read alike by the tree)
'use strict';
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(T.read('app/assets', f), W);
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
const { alike, read, sent } = require('../lib/alike.cjs')(W), { QMath } = W, tex = (f, o) => { const r = QMath.toTeX(f, o || { unk: true }); return r && r.tex; };
test('BV01 for the engine', () => {
  const q = pageVm(path.resolve(process.argv[2] || path.join(__dirname, '../..'), 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa={normalizeExpr,engineForm};');
  for (const [f, want] of [['2|-3|+1', '2abs(-3)+1'], ['√|-16|', '√(abs(-16))'], ['2ln|-8|', '2ln(abs(-8))'], ['5|3|1', '5|3|1'], ['x|y', 'x|y'], ['||[3, 4]||', '(||[3, 4]||)'], ['2||2|| - 2%', '2(||2||) - 2%'], ['"a|b|c"', '"a|b|c"'], ['1/x|y| z', '1/x(abs(y)) z']]) alike(q.engineForm(q.normalizeExpr(f)).expr, want, f);
});
test('BV02 drawn, and read back', () => {
  for (const [f, want, back] of [['|-3|', '\\left|-3\\right|', 'abs(-3)'], ['2|-3|', '2\\,\\left|-3\\right|', '2 abs(-3)'], ['√|-16|', '\\sqrt{\\left|-16\\right|}', '√(abs(-16))'], ['|x-|y||', '\\left|x - \\left|y\\right|\\right|', 'abs(x-abs(y))'],
    ['|x|²', '\\left|x\\right|^{2}', 'abs(x)^2'], ['ln|x|', '\\ln\\left(\\left|x\\right|\\right)', 'ln(abs(x))'], ['|x', '\\left|x\\right|', 'abs(x)'], ['"a|b"', '\\text{“a|b”}', null]]) {
    const t = tex(f); assert.equal(t, want, f); katex.renderToString(t, { throwOnError: true, strict: 'ignore' });
    if (back) alike(read(t), back, f);
  }
});
test('BV03 not drawn, and the caret', () => {
  for (const f of ['x|y', '5|3|1', 'x|']) assert.equal(tex(f), null, f);
  assert.match(tex('|'), /square/); // (the beginning of |x|: its place is shown, as after √)
  assert.match(tex('||x||'), /\\\|/); // (the norm: until S5 of plan/one-parser-221 not drawn)
  for (let i = 0; i <= 7; i++) { const t = tex('2|x+1|²', { sel: [i, i] }); assert.ok(t && /\\left\|/.test(t) && (t.match(/q-caret/g) || []).length === 1, 'at ' + i + ' ' + t); }
});
test('BV04 the operand of a name, as the engine takes it', () => {
  for (const [f, back] of [['ln|x|y', 'ln(abs(x)) y'], ['ln|x|²', 'ln(abs(x)^2)'], ['ln-|x|y', 'ln(-abs(x) y)'], ['√|x|y', '√(abs(x)) y'], ['ln 2|x|', 'ln(2 abs(x))'], ['ln 2 |x|', 'ln(2) abs(x)'], ['ln2|x|', 'ln(2 abs(x))'], ['log2|x|', 'log(abs(x), 2)'], ['xln2|x|', 'x ln(2 abs(x))'], ['ln2.5x', 'ln(2.5 x)'], ['gamma|x|', 'gamma(abs(x))'], ['gamma²|x|', '(gamma(abs(x)))^2'], ['gamma 9 + 1', 'gamma(9)+1']]) {
    const t = tex(f); assert.ok(t, f); alike(read(t), back, f);
  }
  // ((2.3.1) y2 is y · 2 or y^2: asked about, with | | after it too; it was the operand y · 2 without a word)
  assert.match(sent('y2|x|'), /^bars /); assert.equal(sent('y2|x|'), sent('y2 abs(x)'));
});
