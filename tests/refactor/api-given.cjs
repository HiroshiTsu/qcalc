#!/usr/bin/env node
// What the page gives to its scripts that are read later: cad.js, ar.js, tech.js, it.js and it-*.js take the helpers of the page by one name, A (cadApi, arApi, techApi, itApi). One that is taken
// and not given is undefined, without a word: "it may be off by up to about 0.3undefined" under a volume of the CAD tool (2.3.1 to 12-28: A.PCT was given to it.js alone, and only
// test-cadfix200.js saw it, in the full test). Here every A.name of each script is among what its function gives, or put there by the script itself.
//   node tests/refactor/api-given.cjs [TREE]
'use strict';
const fs = require('node:fs'), path = require('node:path'), ts = require('../../core/tools/ts.mjs').default, { root } = require('../lib/tree.cjs').treeOf(process.argv[2]);
const A = path.join(root, 'app/assets'), P = path.join(root, 'page/app'), page = fs.readdirSync(P).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(P, f), 'utf8')).join('\n');
const parse = (t) => ts.createSourceFile('x.js', t, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), walk = (n, f) => { f(n); n.forEachChild((x) => walk(x, f)); };
const given = {}, src = parse(page);
walk(src, (n) => {
  if (!ts.isFunctionDeclaration(n) || !n.name || !/^(?:cad|ar|tech|it)Api$/.test(n.name.text)) return;
  const r = n.body.statements.find((s) => ts.isReturnStatement(s) && s.expression && ts.isObjectLiteralExpression(s.expression)); if (!r) return;
  given[n.name.text] = new Set(r.expression.properties.map((p) => (ts.isSpreadAssignment(p) ? '...' : p.name.getText(src).replace(/['"]/g, ''))));
});
const files = fs.readdirSync(A), LIST = [['cadApi', ['cad.js']], ['arApi', ['ar.js']], ['techApi', ['tech.js']], ['itApi', files.filter((f) => /^it(?:-\w+)?\.js$/.test(f))]], bad = []; let names = 0;
for (const [api, list] of LIST) {
  const has = given[api]; if (!has || has.has('...')) { bad.push(api + ': what it returns is not read here'); continue; }
  for (const f of list) {
    const s = parse(fs.readFileSync(path.join(A, f), 'utf8')), used = new Map(), put = new Set();
    walk(s, (n) => {
      if (!ts.isPropertyAccessExpression(n) || !ts.isIdentifier(n.expression) || n.expression.text !== 'A' || n.name.text.length < 2) return; // (A.K, A.S: the parts of an automaton of its own)
      if (ts.isBinaryExpression(n.parent) && n.parent.left === n && n.parent.operatorToken.kind === ts.SyntaxKind.EqualsToken) put.add(n.name.text); else used.set(n.name.text, s.getLineAndCharacterOfPosition(n.getStart(s)).line + 1);
    });
    for (const [k, line] of used) { names++; if (!has.has(k) && !put.has(k) && !(k in Array.prototype) && !(k in Object.prototype)) bad.push(`${f}:${line} takes A.${k}, which ${api} does not give`); }
  }
}
for (const b of bad) console.log('FAIL ' + b);
console.log(JSON.stringify({ names, bad: bad.length }));
process.exit(bad.length ? 1 : names > 100 ? 0 : 2);
