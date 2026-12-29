// QCalc 2.3.1 (fix/similar-5b-231): the or and and of an answer in the language of the page are for the eye and the ear only (page-vm.cjs, no engine).
//   OW01 what is copied and the history file have the engine's words, in ten languages; the file read back gives the same lines
//   OW02 a text in quotes, a line of a tool and an answer without the words are left as they are
//   OW03 the parts of an answer typed in the practice: with the word for or of each language (oppure and atau were missing: a right answer was called wrong)
// Run from the QCalc repository root with Node 24: node --test tests/refactor/or-words-231.cjs
'use strict';
const path = require('node:path'), { test } = require('node:test'), assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs'), { pageVm } = require('../lib/page-vm.cjs'), root = treeOf().at('app/assets');
const LANGS = { en: ['en-US', 'or', 'and'], ja: ['ja-JP', 'または', 'かつ'], de: ['de-DE', 'oder', 'und'], es: ['es-ES', 'o', '∧'], fr: ['fr-FR', 'ou', 'et'], it: ['it-IT', 'oppure', 'e'], 'pt-BR': ['pt-BR', 'ou', 'e'], id: ['id-ID', 'atau', 'dan'], ko: ['ko-KR', '또는', '그리고'], 'zh-TW': ['zh-TW', '或', '且'] };
const line = (n, expr, result, o) => Object.assign({ n, expr, result, cmp: true, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000 }, o);
const page = (lang) => pageVm(root, LANGS[lang][0], ['en', 'ja', 'ko', 'zh-TW'].includes(lang) ? 'dot' : 'comma', lang, [], 'window.qa = { displayResult, copyResultText, copyDisplayResult, prParts, csv: (l) => { history = l; return historyCsv(); }, read: (t) => parseHistoryFile(t).lines };', {});
const plain = (t) => String(t).replace(/[\u00a0\u202f\u2009]/g, ' ');
for (const [lang, [, or, and]] of Object.entries(LANGS)) test('OW01 OW03 ' + lang, () => {
  const q = page(lang), h = line(1, 'x^2=4', 'x = 2 or x = −2', { input: '[2  −2]' }), g = line(2, 'x^2 != 4', 'x ≠ 2 and x ≠ −2');
  assert.equal(plain(q.displayResult(h, true)), 'x = 2 ' + or + ' x = −2'); assert.equal(plain(q.displayResult(g, true)), 'x ≠ 2 ' + and + ' x ≠ −2');
  assert.equal(q.displayResult(h), h.result); assert.equal(q.copyResultText(h), h.result); assert.equal(q.copyDisplayResult(g), g.result);
  const csv = q.csv([h, g]); assert.ok(csv.includes('x = 2 or x = −2') && csv.includes('x ≠ 2 and x ≠ −2'), csv);
  assert.deepEqual(Array.from(q.read(csv), (x) => [x.expr, x.result, !!x.cmp]), [['x^2=4', h.result, true], ['x^2 != 4', g.result, true]].map((x, i) => [x[0], x[1], !!q.read(csv)[i].cmp]));
  assert.deepEqual(Array.from(q.prParts('x = 2 ' + or + ' x = 3')), ['2', '3']);
});
test('OW02 left as they are', () => {
  const q = page('de');
  assert.equal(q.displayResult({ n: 1, expr: '', tool: 'logic', result: 'A or B' }, true), 'A or B');
  assert.equal(plain(q.displayResult(line(1, 'x', '"this or that"', { cmp: false }), true)), '= "this or that"');
  assert.equal(plain(q.displayResult(line(1, '5!', '120', { cmp: false }), true)), '= 120');
});
