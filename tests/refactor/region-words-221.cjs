// fix/region-words-221 (2.2.1, GR-19 and GR-18 of handoff/reviews/qcalc-impl2-all.md): the conditions of "Region: Custom … Inequalities" of the 3D
// graph, as each of the 10 languages writes them.
//   RW-01  the condition the page itself fills in ("x^2/4 + y^2 ≤ 1 <and> y ≥ 0") is read as two in every language. Until then Italian and
//          Portuguese "e" was Euler's number (the half ellipse had the volume 6.35 instead of π) and Indonesian "dan" was not read
//   RW-02  "and" of the other languages is still read in each (the text is kept when the language is changed)
//   RW-03  e stays Euler's number where it does not join two conditions (x ≤ e, x ≤ 2 e, e ≤ x; in English everywhere)
//   RW-04  the decimal comma: x^2 + y^2 ≤ 2,25 is one condition; "x ≥ 0, y ≥ 0" and "x ≥ 0; y ≥ 0" are two
//   RW-05  a comma inside brackets joins nothing: max(x, y) ≤ 1
//   RW-06  (a control) the lines of the graphs are cut at commas as before (plotExprs)
// node --test tests/refactor/region-words-221.cjs, on another tree: node tests/refactor/region-words-221.cjs <tree>
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const page = tree.list('page/app', '.js').map((f) => tree.read('page/app', f)).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const LANGS = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const open = (lang, fmt) => {
  const files = ['i18n-' + lang + '.js'].filter((f) => fs.existsSync(path.join(root, f)));
  const q = pageVm(root, LANGS[lang], fmt || 'dot', lang, files, '\nwindow.qa = { LANG, parseIneqs, AND_WORD, CUS_DEF, plotExprs };', {});
  assert.equal(q.LANG, lang);
  return q;
};
const read = (q, t) => { const r = q.parseIneqs(t); return r && Array.from(r, (c) => c.L.replace(/\s/g, '') + c.op + c.R.replace(/\s/g, '')); };
const HALF = ['x^2/4+y^2≤1', 'y≥0'];
for (const lang of Object.keys(LANGS)) {
  test('RW-01 ' + lang, () => { const q = open(lang); assert.deepEqual(read(q, q.CUS_DEF().ineq.ineq), HALF); });
}
test('RW-02 the words of the other languages', () => {
  for (const lang of ['en', 'it', 'id']) for (const w of ['and', 'かつ', '∧', 'und', 'et', '그리고', '且', 'dan', '&', ';']) assert.deepEqual(read(open(lang), 'x^2/4 + y^2 ≤ 1 ' + w + ' y ≥ 0'), HALF, lang + ' ' + w);
});
test('RW-03 Euler\'s number', () => {
  const it = open('it'), en = open('en');
  assert.equal(read(it, 'x ≤ e').length, 1);
  assert.equal(read(it, 'x ≤ 2 e').length, 1);
  assert.equal(read(it, 'e ≤ x').length, 1);
  assert.equal(read(it, 'x ≤ 2 e y').length, 1);
  assert.equal(read(it, 'x ≤ e e y ≥ 0').length, 2);
  assert.equal(read(it, 'x ≥ 0 e y ≥ 0 e x + y ≤ 1').length, 3);
  assert.equal(read(en, '0 ≤ 2 e x ≤ 4').length, 2); // (the chain: 0 ≤ 2 e x and 2 e x ≤ 4)
  assert.match(read(en, '0 ≤ 2 e x ≤ 4')[0], /e/);
});
test('RW-04 the decimal comma', () => {
  const de = open('de', 'comma');
  assert.deepEqual(read(de, 'x^2 + y^2 ≤ 2,25'), ['x^2+y^2≤2.25']);
  assert.deepEqual(read(de, 'x ≥ 0,5 und y ≤ 1,5'), ['x≥0.5', 'y≤1.5']);
  for (const s of [', ', '; ']) assert.deepEqual(read(de, 'x ≥ 0' + s + 'y ≥ 0'), ['x≥0', 'y≥0']);
  assert.deepEqual(read(open('en'), 'x ≥ 0,y ≥ 0'), ['x≥0', 'y≥0']);
});
test('RW-05 inside brackets', () => { assert.deepEqual(read(open('en'), 'max(x, y) ≤ 1, x ≥ 0'), ['max(x,y)≤1', 'x≥0']); });
test('RW-06 the lines of the graphs', () => {
  const l = (q, t) => Array.from(q.plotExprs(t, 8));
  assert.deepEqual(l(open('en'), 'sin(x), cos(x)\nmax(x, 1); x'), ['sin(x)', 'cos(x)', 'max(x, 1)', 'x']);
  assert.equal(l(open('de', 'comma'), '0,5x^2').length, 1);
  assert.equal(l(open('de', 'comma'), '0,5x^2, x').length, 2);
});
