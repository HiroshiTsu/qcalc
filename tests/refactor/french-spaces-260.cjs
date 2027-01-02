// fix/left-words-260 (2.6.0, L30): in French a space stands before : ; ? ! » and after «, and a line began with "?" or ":" alone. QC.frenchSpaces (app/assets/qc-one.js, used by tr) makes it one
// that does not break, so a text may be written with the ordinary space.
//   FS01 no French text of the page or the tools is left with a space that breaks   FS02 what is code or a sign stays: :=, !!, !=, >=, ::=   FS03 the other languages as they are
//   FS04 the texts that do not go through tr (functions, arguments, categories …) are written with it   FS05 the user manual
'use strict';
const fs = require('node:fs'), path = require('node:path'), { test } = require('node:test'), assert = require('node:assert/strict');
const root = require('../lib/tree.cjs').treeOf().root, A = (f) => path.join(root, 'app/assets', f);
global.window = {}; for (const f of ['qc-one.js', 'i18n-fr.js', 'i18n-fr-tools.js']) require(A(f));
const QC = global.window.QC, FR = global.window.QCALC_I18N.fr(), T = Object.assign({}, FR.texts, global.window.QCALC_I18N_TOOLS.fr());
const BREAKS = /(?:^|\S) [:;?!»](?=[\s\u00a0).,…]|$)|« /;
test('FS01 no French text with a space that breaks before its sign', () => {
  const L = Object.entries(T).map(([k, v]) => [k, QC.inFormat('fr', v, '')]); assert.ok(L.length > 7000);
  assert.deepEqual(L.filter(([, v]) => BREAKS.test(v)).slice(0, 5), []);
  assert.ok(L.filter(([, v]) => v.includes('\u00a0')).length > 2000);
});
test('FS02 code and signs as they are', () => {
  for (const t of ['k := 2', 'a != b', 'x <= 3 && !y', '<nom> ::= …', '5 !! 3', 'https://a.b/?c', '12:30']) assert.equal(QC.frenchSpaces(t), t);
  assert.equal(QC.frenchSpaces('Vraiment ? « oui » : {0} ; non !'), 'Vraiment\u00a0? «\u00a0oui\u00a0»\u00a0: {0}\u00a0; non\u00a0!');
});
test('FS03 only French', () => { for (const l of ['de', 'es', 'en', 'it']) assert.equal(QC.inFormat(l, 'a : b ?', ''), 'a : b ?'); });
test('FS04 the other parts of the French file', () => {
  const bad = [], go = (v, k) => { if (typeof v === 'string') { if (BREAKS.test(v)) bad.push([k, v]); } else if (v && typeof v === 'object') for (const x in v) if (k || x !== 'texts') go(v[x], k + '/' + x); };
  go(FR, ''); assert.deepEqual(bad, []);
});
test('FS05 the user manual', () => {
  const html = fs.readFileSync(path.join(root, 'docs/manual/fr/index.html'), 'utf8').replace(/<(style|script|code)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '\n');
  assert.deepEqual(html.split('\n').filter((l) => BREAKS.test(l)).slice(0, 5), []);
});
