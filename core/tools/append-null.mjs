// What the browser writes as the word "null" or "undefined": node.append(x ? el(…) : null). (el(…) and block(…) of the page leave a null out; append of a node does not.) Every call of append, prepend,
// before, after, replaceWith and replaceChildren in the page whose argument may be null, undefined or false by its own text. (2.3.1, LW-3: "null" in the box of the shortest path.)
// Run: node core/tools/append-null.mjs   (exit 1 when there is one; core/test/append-null.test.ts)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), CALLS = new Set(['append', 'prepend', 'before', 'after', 'replaceWith', 'replaceChildren']);
const bare = (n) => { while (ts.isParenthesizedExpression(n)) n = n.expression; return n; };
const nothing = (n) => { n = bare(n); return n.kind === ts.SyntaxKind.NullKeyword || n.kind === ts.SyntaxKind.FalseKeyword || (ts.isIdentifier(n) && n.text === 'undefined') || ts.isVoidExpression(n); };
// (a string, "", is nothing to see; a && b gives a when a is false)
const may = (n) => { n = bare(n); return nothing(n) || (ts.isConditionalExpression(n) && (may(n.whenTrue) || may(n.whenFalse))) || (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken); };
export function find(name, text) {
  const src = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), out = [];
  (function walk(n) {
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && CALLS.has(n.expression.name.text)) for (const a of n.arguments) if (may(a)) out.push(name + ':' + (src.getLineAndCharacterOfPosition(a.getStart()).line + 1) + '  ' + a.getText().replace(/\s+/g, ' ').slice(0, 60) + ' … ' + a.getText().replace(/\s+/g, ' ').slice(-24));
    ts.forEachChild(n, walk);
  })(src);
  return out;
}
export function pages() {
  const A = path.join(ROOT, 'app', 'assets');
  return fs.readdirSync(A).filter((f) => /\.js$/.test(f) && !/^i18n|\.min\.js$/.test(f)).map((f) => path.join(A, f));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const l = pages().flatMap((f) => find(path.relative(ROOT, f), fs.readFileSync(f, 'utf8')));
  console.log(l.join('\n') + '\n' + l.length + ' places');
  process.exitCode = l.length ? 1 : 0;
}
