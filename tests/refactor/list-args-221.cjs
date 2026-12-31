// fix/tool-rest-221 (2.2.1; GR-21, CD-8 of handoff/reviews/qcalc-impl4-all.md): list.map(f) gives f the place in the list as its second argument. A
// function whose second argument means something else is then given 0, 1, 2 …: the second graph of a list was read with "name" on (log₂ x and ∜x went to the
// engine as typed, α was the fine-structure constant), and the points of a CAD distance were written multiplied by 0, 1 and 2.
//   LA01  no function with a second argument is given to map, forEach, filter … by its name alone (those that mean the place: PLACE, with why)
//   LA02  the functions of a graph after the first are read as the first
//   LA03  the points of a measurement in the CAD tool (the text of cad.js: fmtPt called with the point alone)
// node --test tests/refactor/list-args-221.cjs, on another tree: node tests/refactor/list-args-221.cjs <tree>
'use strict';
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('../../core/tools/ts.mjs').default;
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf(), K = ts.SyntaxKind;
const PLACE = { keyOf: 'the place is the name of a series without one', hostLine: 'the place is the number of the line, said when it cannot be read, and the name of a subnet without one' };
const CALLS = new Set(['map', 'flatMap', 'forEach', 'filter', 'some', 'every', 'find', 'findIndex']);
// the declarations of functions by name, each with the scope it is seen in; a call takes the innermost one round it
function wrong(file) {
  const sf = ts.createSourceFile(file, T.read('app/assets', file), ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS), decl = new Map(), out = [];
  const scope = (n) => { let p = n.parent; while (p && !(ts.isBlock(p) || ts.isSourceFile(p) || ts.isCaseBlock(p) || ts.isFunctionLike(p) || ts.isForOfStatement(p) || ts.isForStatement(p))) p = p.parent; return p; };
  const add = (name, n, params) => { const l = decl.get(name) || []; l.push({ s: scope(n), params }); decl.set(name, l); };
  const names = (b, f) => { if (ts.isIdentifier(b)) f(b.text); else for (const e of b.elements) if (e.name) names(e.name, f); };
  (function walk(n) {
    if (ts.isFunctionDeclaration(n) && n.name) add(n.name.text, n, n.parameters);
    if (ts.isVariableDeclaration(n)) names(n.name, (t) => add(t, n, n.initializer && ts.isIdentifier(n.name) && ts.isFunctionLike(n.initializer) ? n.initializer.parameters : null));
    if (ts.isParameter(n)) names(n.name, (t) => { const l = decl.get(t) || []; l.push({ s: n.parent, params: null }); decl.set(t, l); });
    ts.forEachChild(n, walk);
  })(sf);
  (function walk(n) {
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && CALLS.has(n.expression.name.text) && n.arguments.length === 1 && ts.isIdentifier(n.arguments[0])) {
      const name = n.arguments[0].text, seen = decl.get(name) || [];
      let found = null;
      for (let p = n.parent; p && !found; p = p.parent) found = seen.find((d) => d.s === p) || null;
      if (found && found.params && found.params.length >= 2 && !found.params[1].dotDotDotToken && !PLACE[name]) out.push(file + ':' + (sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1) + ' .' + n.expression.name.text + '(' + name + ')');
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
test('LA01 no function given the place in the list by accident', () => {
  const files = T.list('app/assets', '.js').filter((f) => !/^(?:i18n|mathlive|giac|occt|filament|qalc-core)/.test(f));
  assert.ok(files.includes('app.js') && files.includes('cad.js') && files.length > 20);
  assert.deepEqual(files.flatMap((f) => wrong(f)), []);
});
test('LA02 each function of a graph is read the same', () => {
  const q = pageVm(path.join(T.root, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { plotExprs, normalizeExpr };', {});
  const L = ['log₂ x', '∜x', 'α x', 'y ≦ 2'];
  assert.deepEqual(Array.from(q.plotExprs(['x'].concat(L).join('\n'), 8)), ['x'].concat(L.map((t) => q.normalizeExpr(t))));
  assert.equal(q.plotExprs('x, log₂ x', 8)[1], 'log₂ x'); // ((2.2.1, S5) as typed: read by the tree on its way to the engine)
});
test('LA03 the points of a CAD measurement', () => {
  assert.doesNotMatch(T.read('app/assets', 'cad.js'), /\.map\(fmtPt\)/);
});
