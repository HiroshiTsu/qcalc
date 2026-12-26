// Every way into the history (2.3.1, D-189, fix/similar-5-231): the calls that put a line in, take the place of one or read lines, found in the page's
// script as it is shipped (app/assets/app.js), each with the function it stands in. The table below says for each one what stands between what was
// worked out and the line. A new call, or one whose gate is gone, fails here.
//   HD01 every call is in the table, and every row of the table is a call
//   HD02 the gate named for it stands in the same function, before the call
//   HD04 the list given anew (keep, set): the ways known
//   HD03 the list itself is written nowhere else than in histStore
//   HD05 keepResultLine, which writes a result of a tool, is called by keepResult only, after its gate
// Run from the QCalc repository root with Node 24: node --test tests/refactor/history-doors-231.cjs
'use strict';
const fs = require('node:fs'), path = require('node:path'), { test } = require('node:test'), assert = require('node:assert/strict');
const ts = require(path.resolve('node_modules/typescript')), { treeOf } = require('../lib/tree.cjs');
const text = fs.readFileSync(treeOf().at('app/assets/app.js'), 'utf8'), file = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true);
// [function, call]: what has to stand before it there ('' with its reason: nothing new comes in)
const DOORS = {
  'commitWork add': [/undoneMessage\(/, 'the answer of the engine to =, itself; not kept when the engine did not work it out'],
  'keepSteps add': [/k\.kind === 'novalue'/, 'each step worked out by the engine as it is kept'],
  'addToolLine add': [/isStop\(passed\)/, 'toolLinePassed: the answer once more from what was saved'],
  'keepResultLine add': ['', 'only what keepResult has let through (HD05)'],
  'historyMenu insertAt': ['', 'the same line back where it was (Undo)']
};
// the list given anew (keep, set): only by these: the lines trimmed after an add, those of before given back (Undo), none (cleared), those read at the
// start (histLineCheck) and from a file (importHistory: each line checked, its value read from its answer)
const LISTS = /^(?:histStore\.(?:keep\(history\)|set\(\[\]\)|keep\(before\.concat\(later\)\)|keep\(old\.concat\(added\)\)|keep\(old\.concat\(history\.filter\(.*|set\(history\.filter\(\(h\) => \{ const c = histLineCheck\(h\).*|keep\(how === 'replace' \? added\.slice\(\) : history\.concat\(added\)\)))/s;
const nameOf = (n) => { for (let p = n.parent; p; p = p.parent) { if (ts.isFunctionDeclaration(p) && p.name) return [p.name.text, p]; if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p)) && ts.isVariableDeclaration(p.parent)) return [p.parent.name.getText(file), p]; } return ['', file]; };
const found = [], writes = [], lists = [];
(function walk(n) {
  if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
    const o = n.expression.expression.getText(file), m = n.expression.name.text;
    if (o === 'histStore' && (m === 'add' || m === 'insertAt')) { const [name, fn] = nameOf(n); found.push({ key: name + ' ' + m, before: text.slice(fn.getStart(file), n.getStart(file)) }); }
    if (o === 'histStore' && (m === 'keep' || m === 'set')) lists.push(n.getText(file));
    if (o === 'history' && /^(?:push|unshift|splice)$/.test(m)) writes.push(text.slice(n.getStart(file), n.getStart(file) + 60));
  }
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && n.left.getText(file) === 'history') writes.push(n.getText(file).slice(0, 60));
  ts.forEachChild(n, walk);
})(file);
test('HD01 every way in is in the table', () => assert.deepEqual(found.map((f) => f.key).sort(), Object.keys(DOORS).sort()));
test('HD02 its gate stands before it', () => { for (const f of found) { const d = DOORS[f.key]; if (d && d[0]) assert.match(f.before, d[0], f.key + ': ' + d[1]); } });
test('HD05 keepResultLine after the gate of keepResult only', () => {
  const calls = [...text.matchAll(/\bkeepResultLine\(/g)].filter((m) => !/function $/.test(text.slice(0, m.index)));
  assert.equal(calls.length, 1); const from = text.lastIndexOf('async function keepResult(', calls[0].index), body = text.slice(from, calls[0].index);
  assert.ok(from > 0 && !/\n  \}\n/.test(body), 'inside keepResult'); assert.match(body, /await askExact\([\s\S]*isStop\(passed\)/);
});
test('HD04 the list is given anew only in the ways known', () => { assert.ok(lists.length > 8); assert.deepEqual(lists.filter((t) => !LISTS.test(t)), []); });
test('HD03 the list is written in histStore only', () => assert.deepEqual(writes.filter((w) => !/^history\.(?:push\(\.\.\.rows\)|splice\(i, 1\)|splice\(Math\.min\(i, history\.length\), 0, row\))/.test(w) && !/^history = (?:list|trimHistory\(list\))$/.test(w)), []));
