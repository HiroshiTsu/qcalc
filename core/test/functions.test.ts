// The lists of the names of the functions (core/src/functions.ts). The list of the engine's other functions is written on 28 lines joined with "+": a
// line lost took its functions away without a word (tests/refactor/mutate-core.mjs: 5 such mutants lived, batch oo).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BARE_NAMES, OTHER_NAMES, isBare, outsideTextCalls, takingOf } from '../src/functions.ts';

test('FU1 every name written in the list of the other functions is in it, once', () => {
  const src = readFileSync(new URL('../src/functions.ts', import.meta.url), 'utf8');
  const from = src.indexOf('export const OTHER_NAMES'), text = src.slice(from, src.indexOf('.trim()', from));
  const written = Array.from(text.matchAll(/'([^']*)'/g), (m) => m[1]).join('').trim().split(/\s+/);
  assert.ok(written.length > 300, String(written.length));
  assert.deepEqual([...OTHER_NAMES], written);
  assert.equal(new Set(written).size, written.length);
  assert.ok(written.every((n) => /^[A-Za-z][A-Za-z0-9_]*$/.test(n) && !BARE_NAMES.includes(n)), written.filter((n) => BARE_NAMES.includes(n)).join(' '));
});
test('FU2 the names of an angle, their inverses and the hyperbolic ones; the longest first', () => {
  for (const f of ['sin', 'cos', 'tan', 'sec', 'csc', 'cot']) for (const n of [f, f + 'h', 'a' + f, 'arc' + f, 'a' + f + 'h', 'ar' + f + 'h', 'arc' + f + 'h']) assert.ok(isBare(n), n);
  assert.equal(BARE_NAMES[0].length, 7); BARE_NAMES.forEach((n, i) => assert.ok(!i || n.length <= BARE_NAMES[i - 1].length, n));
});
test('the call of a function of digits is taken out whole, with its power', () => {
  for (const [s, want] of [['bin()', '#'], ['hex(1F)+1', '#+1'], ['base²(1A) 3', '# 3'], ['oct^2 (17)', '#'], ['xhex(1F)', 'xhex(1F)'], ['sin(1F)', 'sin(1F)']]) assert.equal(outsideTextCalls(s, '#'), want, s);
});
test('FU3 every name of the table of the functions that take the values after a comma is found, with its kind and how many it takes (NG-235)', () => {
  const src = readFileSync(new URL('../src/functions.ts', import.meta.url), 'utf8');
  const from = src.indexOf('const TAKING'), text = src.slice(from, src.indexOf('});', from));
  let n = 0;
  for (const m of text.matchAll(/'(all|one|two) (\d)': ((?:'[^']*'[\s+]*)+)/g)) {
    for (const f of Array.from(m[3].matchAll(/'([^']*)'/g), (x) => x[1]).join('').trim().split(/\s+/)) { n++; assert.deepEqual(takingOf(f), { kind: m[1], most: Number(m[2]) || Infinity }, f); }
  }
  assert.ok(n > 280, String(n));
  assert.equal(takingOf('sin'), undefined);
});
