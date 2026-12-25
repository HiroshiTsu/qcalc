// NG-337 (2.2.1): a formula copied with its dollars, $\frac{1}{2}+\frac{1}{3}$, is that formula, as in 2.2.0 (its engine read it): it was refused (“\frac” cannot be read here, NG-328)
//   DT01 what is between two $ (or two $$) with a \word in it, and "where" after it; with a decimal comma too
//   DT02 money stays money, and what is no formula is refused as before
// node --test tests/refactor/dollar-tex-221.cjs      (the same in the page itself, pasted and in the notes: tests/reading/doors-old.cjs)
'use strict';
const path = require('node:path'), { test } = require('node:test'), assert = require('node:assert/strict'), { pageVm } = require('../lib/page-vm.cjs'), T = require('../lib/tree.cjs').treeOf();
const page = (l, f) => pageVm(path.join(path.dirname(T.at('app')), 'app/assets'), l, f, 'en', [], 'window.qa = { normalizeExpr, formatProblem };', {}), DOT = page('en-US', 'dot'), COMMA = page('de-DE', 'comma');
const all = (P, l) => { for (const [t, want] of l) { assert.equal(P.formatProblem(t), '', t); assert.equal(P.normalizeExpr(t).replace(/ /g, ''), want, t); } };
test('DT01 a formula between dollars', () => {
  all(DOT, [['$\\frac{1}{2}+\\frac{1}{3}$', '1/2+1/3'], ['$$\\sqrt{16}$$', '√(16)'], [' $3 \\times 4$ ', '3×4'], ['$10\\%$', '10%'], ['$\\left(1+2\\right)^2$', '(1+2)^2'], ['$\\pi r^2$ where r = 2', 'πr^2wherer=2'], ['$5\\,\\mathrm{km}$', '5km'], ['$\\hbar$', 'ℏ']]);
  all(COMMA, [['$\\frac{1{,}5}{2}$', '1.5/2'], ['$\\frac{1,5}{2}$', '1.5/2']]);
});
test('DT02 money, and no formula', () => {
  all(DOT, [['$2+3$', '$2+3$'], ['$5 + $3', '$5+$3'], ['$1234.56', '$1234.56'], ['$5 \\$$', '5$'], ['$\\$1.50 + \\$2$', '$1.50+$2']]);
  for (const t of ['\\frac{1}{', '$\\frac{1}{$ + 3', '$\\$5 \\times 3$']) assert.notEqual(DOT.formatProblem(t), '', t);
});
test('DT03 without dollars, or in a longer text (2.3.0, NG-344); a \\t is still the letter t', () => all(DOT, [['\\frac{1}{2}', '1/2'], ['$\\frac{1}{2}$ + 3', '(1/2)+3'], ['2 × $\\frac{1}{2}$ + 1', '2×(1/2)+1'], ['\\pi r^2 where r = 2', 'πr^2wherer=2'], ['\\left(1+2\\right)^2', '(1+2)^2'], ['3 \\times 4', '3×4'],
  ['\\t + 1', '\\t+1'], ['\\x', '\\x'], ['5 \\ 2', '5\\2']]));
test('DT04 what a voice says, through the same door (NG-342); full-width digits, 円 and a decimal comma', () => {
  all(DOT, [['５足す３', '5+3'], ['1000円の3割引', '(1000¥−30%)'], ['2 to the power of 3', '2^(3)'], ['5 plus 3', '5plus3']]);
  all(COMMA, [['2,5足す1', '2.5+1']]);
});
