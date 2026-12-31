// (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-04) The exact API gives no JavaScript Number: no function exported by
// core/src/numbers.ts or core/src/shop.ts returns a number (or a type with a number in it). The old functions that did were in legacy.ts,
// by name, until D-061 (12-20) removed them; a number for drawing would have a module of its own. Checked with the TypeScript checker on the sources, so that a function
// added later with a number in its answer fails here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts, { type Signature, type Symbol, type Type } from '../tools/ts.mjs';
import { fileURLToPath } from 'node:url';

const src = (f: string): string => fileURLToPath(new URL('../src/' + f, import.meta.url));

test('no function of numbers.ts and shop.ts returns a JavaScript number', () => {
  const files = [src('numbers.ts'), src('shop.ts')];
  const { checker, sourceOf, nodeOf } = ts.checker(files, { strict: true, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext, allowImportingTsExtensions: true, noEmit: true, types: [] });
  const hasNumber = (t: Type, seen: Set<Type>): boolean => {
    if (seen.has(t)) return false;
    if (checker.typeToString(t) === 'Sign') return false; // (the answer of a comparison, −1 | 0 | 1, by its name)
    seen.add(t);
    if (t.flags & (ts.TypeFlags.Number | ts.TypeFlags.NumberLiteral)) return true;
    if (t.isUnionType() || t.isIntersectionType()) return t.getTypes().some((x) => hasNumber(x, seen));
    if (t.flags & ts.TypeFlags.Object) return checker.getPropertiesOfType(t).some((p) => {
      const pt = checker.getTypeOfSymbol(p);
      // (counts checked by the core, not values: e, the exponent of a decimal, against its limit; dec, the decimals of the money, 0 to 4
      // (toMoney); length, of an array or a pair)
      return ['e', 'dec', 'length'].indexOf(p.name) < 0 && hasNumber(pt, seen);
    });
    return false;
  };
  const found: string[] = [];
  let seenFns = 0;
  for (const f of files) {
    const sf = sourceOf(f);
    const mod = checker.getSymbolAtLocation(sf) as Symbol;
    for (const sym of checker.getExportsOfModule(mod)) {
      const decl = nodeOf(sym.valueDeclaration);
      if (!decl || !ts.isFunctionDeclaration(decl)) continue;
      seenFns++;
      const sig = checker.getSignatureFromDeclaration(decl) as Signature;
      if (hasNumber(checker.getReturnTypeOfSignature(sig), new Set())) found.push(f.split('/').pop() + ': ' + sym.name);
    }
  }
  assert.ok(seenFns >= 20, 'the exported functions were found: ' + seenFns);
  assert.deepEqual(found, []);
});
