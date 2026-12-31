// core/tools/ts.mjs, the one door to TypeScript 7 of the tools (2.5.2, D-256): what is another way in 7 than in 6.0.3 is as the tools were written for.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts, { type Node } from '../tools/ts.mjs';

const tree = (text: string): { text: (n: Node) => string; all: Node[]; sf: ReturnType<typeof ts.createSourceFile> } => {
  const sf = ts.createSourceFile('a.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), all: Node[] = [];
  (function walk(n: Node): void { all.push(n); ts.forEachChild(n, walk); })(sf);
  return { sf, all, text: (n) => n.getText(sf) };
};
test('the types in a comment of a script are no nodes, and (x) with a type before it is no cast', () => {
  const t = tree('/** @param {string} t */\nfunction f(t) { return /** @type {any} */ (t).a; }');
  assert.deepEqual(t.all.filter((n) => ts.isIdentifier(n)).map(t.text), ['f', 't', 't', 'a']);
  assert.ok(!t.all.some((n) => ts.isAsExpression(n) || ts.isTypeNode(n)));
});
test('a hole of an array is an omitted expression', () => {
  assert.equal(tree('const [, a] = b; c = [, 1];').all.filter((n) => ts.isOmittedExpression(n)).length, 2);
});
test('places count as the text does, after 𝑥 and あ too; every node knows the one around it', () => {
  const s = 'const a = "𝑥あ"; // 𝑥\nb(a);', t = tree(s), b = t.all.find((n) => ts.isCallExpression(n))!;
  assert.equal(s.slice(b.getStart(t.sf), b.getEnd()), 'b(a)');
  assert.equal(t.sf.getLineAndCharacterOfPosition(b.getStart(t.sf)).line, 1);
  assert.ok(t.all.slice(1).every((n) => !!n.parent));
});
test('what is no script says so: a mistake, and a type written into it', () => {
  assert.equal(tree('a = 1;').sf.parseDiagnostics.length, 0);
  assert.equal(tree('a = ;').sf.parseDiagnostics[0]!.start, 4);
  assert.ok(tree('let a: string;').sf.parseDiagnostics.length > 0);
});
test('no other file of the repository speaks to the package itself', () => {
  const root = fileURLToPath(new URL('../../', import.meta.url)), found: string[] = [];
  const look = (d: string): void => {
    for (const e of readdirSync(join(root, d), { withFileTypes: true })) {
      if (e.isDirectory()) look(join(d, e.name));
      else if (/\.([cm]?js|ts)$/.test(e.name) && /(?:require\(|from |\)\()'typescript(?:-7)?(?:\/\w+)*'/.test(readFileSync(join(root, d, e.name), 'utf8'))) found.push(join(d, e.name));
    }
  };
  for (const d of ['core', 'tests']) look(d);
  assert.deepEqual(found.sort(), ['core/build-core.mjs', 'core/tools/ts.mjs', 'core/tools/types.mjs']);
});
