// (2.2.0, fix/result-rounding: QRF-26 of ChatGPT's final review of 12-15) The core reads no value as a JavaScript Number and does not lean
// on the old API: read with the TypeScript parser (the syntax tree, not the text), every module of core/src (legacy.ts, the old functions
// with Number, was removed by D-061, 12-20, and none is left out any more) has no
// Number(…), parseFloat, parseInt, unary +, .toFixed(…) and no Math.round of a value, but on a line marked "// num-ok: count|index" (a
// count checked: an exponent within its limit, a length), and imports nothing from legacy.ts. The type of the answers is checked apart
// (api.test.ts). A conversion added later without a mark fails here, in npm test and the CI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts, { type Node } from '../tools/ts.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../src/', import.meta.url));
const MARK = /\/\/\s*num-ok:\s*(count|index)\b/;

test('no Number conversion in the core but on a line marked num-ok: count or index; nothing imported from a module named legacy', () => {
  const found: string[] = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.ts'))) {
    const text = readFileSync(dir + f, 'utf8'), lines = text.split('\n');
    const sf = ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const at = (n: Node): number => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
    const bad = (n: Node, what: string): void => { const l = at(n); if (!MARK.test(lines[l])) found.push(f + ':' + (l + 1) + ' ' + what); };
    (function walk(n: Node): void {
      if (ts.isImportDeclaration(n) && ts.isStringLiteral(n.moduleSpecifier) && /legacy/.test(n.moduleSpecifier.text)) found.push(f + ': imports ' + n.moduleSpecifier.text);
      if (ts.isCallExpression(n)) {
        const e = n.expression;
        const name = ts.isIdentifier(e) ? e.text : ts.isPropertyAccessExpression(e) ? (ts.isIdentifier(e.expression) ? e.expression.text + '.' : '') + e.name.text : '';
        if (name === 'Number' || name === 'parseFloat' || name === 'parseInt' || name === 'Number.parseFloat' || name === 'Number.parseInt' || name === 'Math.round') bad(n, name + '(…)');
        else if (ts.isPropertyAccessExpression(e) && e.name.text === 'toFixed') bad(n, '.toFixed(…)');
      } else if (ts.isPrefixUnaryExpression(n) && n.operator === ts.SyntaxKind.PlusToken) bad(n, 'unary +');
      ts.forEachChild(n, walk);
    })(sf);
  }
  assert.deepEqual(found, []);
});
