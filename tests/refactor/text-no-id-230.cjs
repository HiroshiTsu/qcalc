// stage/2.3.0-b, NG-903: a text without an ID (null: an English built at run time, as "Giac (GeoGebra mirror …)" of the technologies in use) is the English given, and does not throw
// (the list stayed "Reading…" for ever in the nine languages other than Japanese); an ID with where it is used, '… (part)', falls back to its ID (the control)
// node --test tests/refactor/text-no-id-230.cjs, on another tree: node tests/refactor/text-no-id-230.cjs <tree>
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf();
for (const lang of ['en', 'de', 'ja']) test('NG-903 ' + lang, () => {
  const p = pageVm(tree.at('app/assets'), 'en-US', 'dot', lang, [], '\nwindow.qa = { tr, trf };', {});
  assert.equal(p.tr(null, 'Giac 1.2', 'Giac（1.2）'), lang === 'ja' ? 'Giac（1.2）' : 'Giac 1.2');
  assert.equal(p.trf(null, 'Giac {0}', 'Giac {0} 版', 7), lang === 'ja' ? 'Giac 7 版' : 'Giac 7');
  assert.equal(p.tr('t.language.89b86a (nowhere)', 'Language', '言語'), p.tr('t.language.89b86a', 'Language', '言語'));
});
