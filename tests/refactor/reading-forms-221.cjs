// refactor/reading-cross-221 (2.2.1, F-1 of appendix F): the forms that tests/reading/reading-cross.cjs found read differently, kept with
// the engine's value (libqalculate 5.13.2; x = 1.7), so that they are looked at without an engine.
//   RF01  the tools' f(x) (fxParse, app/assets/it.js): FX-2 log2( and log10( as names, FX-3 a space ends the argument of a function, of √ and a
//         divisor written with no space around /, and x²^3
//   RF02  the notation read back by the textbook input: mod, ÷ before a product, functions without brackets, sin²(x), sin⁻¹(x), 1/sin(x), %
//   RF03  the words for a screen reader do not stop at the new forms
// node --test tests/refactor/reading-forms-221.cjs, on another tree: node tests/refactor/reading-forms-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf();
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js', 'it.js']) vm.runInContext(T.read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (t) => t });
const near = (a, b, m) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), m + ': ' + a + ' for ' + b);
test('RF01 the tools read f(x) as the engine', () => {
  for (const [f, want] of [['log2(9)', 3.169925001442], ['log10(x)', 0.230448921378], ['log2 8x', 3.76553474636], ['log 2(x)', 0.531478917042], ['1/2 x^2', 1.445], ['1/2x^2', 0.173010380623], ['1 / 2 x', 0.294117647059],
    ['x/3 π', 1.78023583703], ['2/2 sin(x)', 0.991664810452], ['2 x/3 x', 0.666666666667], ['x 2^2/3 x', 4 / 3], ['8/-x x', -8], ['√2 x', 2.40416305603], ['√2x', 1.84390889146], ['√x x', 2.21652881777], ['ln π π', 3.59627499973],
    ['sin 2 x', 1.5458056256], ['sin 2x', -0.255541102027], ['ln 2sin(x)', 0.684777059075], ['sin x cos x', -0.127770551013], ['ln x ^2', 0.281566340825], ['ln x^2', 1.06125650212], ['x²^3', 24.137569], ['2³^x', 34.2967508012], ['2^3²', 512], ['sin²(x)', 0.98339909629]]) {
    let g; try { g = W.QIT.h.fxParse(f); } catch (e) { assert.equal(want, undefined, f + ': ' + e.message); continue; }
    assert.notEqual(want, undefined, f); near(g({ x: 1.7 }), want, f);
  }
});
const { alike, read } = require('../lib/alike.cjs')(W);
test('RF02 drawn and read back', () => {
  for (const [f, want] of [['7 mod 4/2', '((7 mod 4)/(2))'], ['3 mod 2 mod 2', '3 mod 2 mod 2'], ['7÷2π', '7/(2π)'], ['7÷2 π', '7/2 π'], ['2÷2e3', '2/(2*10^(3))'], ['7 mod 2e3', '7 mod (2*10^(3))'], ['ln 2x', 'ln(2 x)'], ['ln 2 x', 'ln(2) x'],
    ['ln x^2', 'ln(x^(2))'], ['ln x!', 'ln(x!)'], ['sin²(x)', '(sin(x))^(2)'], ['sin² x', '(sin(x))^(2)'], ['sin^2(x)', '(sin(x))^(2)'], ['sin⁻¹(x)', 'arcsin(x)'], ['sin(x)⁻¹', '(sin(x))^(-1)'], ['sin -2x', 'sin(-2 x)'], ['2^50%', '(2^(50))%'],
    ['2/(3) %', '(((2)/(3)))%'], ['2 x/3 π', '((2 x)/(3π))'], ['2x/3 π', '((2 x)/(3)) π'], ['8/-x x', '((8)/(-x)) x'], ['0xF²', '0xF^(2)']]) {
    const r = W.QMath.toTeX(f, { unk: true }); assert.ok(r, f); alike(read(r.tex), want, f);
  }
});
test('RF03 said', () => {
  const said = new Proxy({}, { get: (_, k) => (k === 'inf' || k === 'hole' ? k : (...a) => k + '(' + a.flat().join(',') + ')') });
  for (const f of ['sin⁻¹(x)', 'sin²(x)', '50%2', 'ln 2x', '0xFF+1']) assert.ok(W.QMath.speak(f, said), f);
});
