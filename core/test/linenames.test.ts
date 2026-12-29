// The names as they are at a line of the history (2.4.0, G-3): core/src/linenames.ts. The lines worked out again by the engine: tests/ui/test-histnames240.js.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { above, at, gone, inDefinition, past, used, type Now } from '../src/linenames.ts';

type R = { n: number; expr: string; uses?: { names: string[]; ans: number[]; own?: string[] } };
const rows = (...l: string[]): R[] => l.map((expr, i) => ({ n: i + 1, expr }));
// what the engine has: name → the line it is of (null: the user's, of no line known)
const now = (o: Record<string, R | null>, ready = true): Now => ({
  has: (nm, h) => o[nm] === h && !!h, line: (nm) => (o[nm] ? { h: o[nm]! } : null), known: Object.assign((nm: string) => nm in o, { ready })
});

test('the newest definition above a line, and none below it', () => {
  const l = rows('a := 1', 'a := 5', 'a*b', 'a := 7');
  assert.equal(above(l, 'a', 2), 1); assert.equal(above(l, 'a', 1), 0); assert.equal(above(l, 'a', 0), -1); assert.equal(above(l, 'a', 4), 3);
  assert.deepEqual(used(l[2]!), ['a', 'b']);
});
test('a name made of itself has the names of the one above it', () => {
  assert.deepEqual(inDefinition(rows('total := rate*2', 'total := total+1'), 1, 'total'), ['rate']);
});
test('the names of a line, and those in what they were given, are those of its place (c := a*3 is 30 after a := 10)', () => {
  const l = rows('a := 2', 'c := a*3', 'a := 10', 'c + 1', 'f(x) := a x', 'g(x) := f(x) + c', 'g(1)');
  assert.deepEqual(at(l, 3, ['c']), [['a', 2], ['c', 1]]);
  assert.deepEqual(at(l, 6, ['g']), [['a', 2], ['f', 4], ['c', 1], ['g', 5]]);
  assert.deepEqual(past(l, 6, ['g'], now({ a: l[2]!, f: l[4]! })), [['c', 1], ['g', 5]]);
});
test('G-3: a name whose definition is gone', () => {
  const l = rows('b := 1', 'a := 5', 'a*b', 'a := 7'), cut = [l[0]!, l[2]!, l[3]!], h = l[2]!;
  assert.equal(gone(l, 2, ['a', 'b'], h, now({ a: l[3]!, b: l[0]! })), '');                 // (the line is there)
  assert.equal(gone(cut, 1, ['a', 'b'], h, now({ a: l[3]!, b: l[0]! })), 'a');              // (that of a line below)
  assert.equal(gone(cut, 1, ['a', 'b'], h, now({ a: null, b: l[0]! })), 'a');               // (one below defines it: not known whose it is)
  assert.equal(gone([l[0]!, h], 1, ['a', 'b'], h, now({ a: l[3]!, b: l[0]! })), 'a');       // (that of a line that was below, deleted too)
  assert.equal(gone([l[0]!, h], 1, ['a', 'b'], h, now({ a: l[1]!, b: l[0]! })), '');        // (that of the line deleted: as it was)
  assert.equal(gone([l[0]!, h], 1, ['a', 'b'], h, now({ a: null, b: l[0]! })), '');         // (one of Lists)
  assert.equal(gone([l[0]!, h], 1, ['a', 'b'], h, now({}, false)), '');                     // (the names of the engine were not read yet)
});
test('G-3: QCalc closed since: a name of the user that the engine has no more', () => {
  const b = { n: 1, expr: 'b := 1' }, h: R = { n: 3, expr: 'a*b', uses: { names: ['a', 'b'], ans: [], own: ['a', 'b'] } }, o = now({ b });
  assert.equal(gone([b, h], 1, ['a', 'b'], h, o), 'a');
  h.uses = { names: ['a', 'b'], ans: [] };                                                  // (a line of 2.3: a unit, a, that the engine did not read as one)
  assert.equal(gone([b, h], 1, ['a', 'b'], h, o), 'a');
  h.uses = { names: ['b'], ans: [] };                                                       // (an are)
  assert.equal(gone([b, h], 1, ['a', 'b'], h, o), '');
  h.uses = { names: ['x', 'b'], ans: [] };                                                  // (an unknown)
  assert.equal(gone([b, h], 1, ['x', 'b'], h, o), '');
});
test('G-3: through a function and a variable; a name typed into the line just now is that of now', () => {
  const l = rows('a := 5', 'f(x) := a x', 'f(2)', 'a := 7'), cut = l.slice(1);
  assert.equal(gone(cut, 1, ['f'], l[2], now({ f: l[1]!, a: l[3]! })), 'a');
  const v = rows('a := 5', 'c := a*3', 'c + 1', 'a := 7');
  assert.equal(gone(v.slice(1), 1, ['c'], v[2], now({ c: v[1]!, a: v[3]! })), 'a');
  const m = rows('2 + 2', 'a := 7');
  assert.equal(gone(m, 0, ['a'], m[0], now({ a: m[1]! })), '');
  // (its own definition, a := a + 1, with no a above it)
  const s = rows('a := a + 1');
  assert.equal(gone(s, 0, ['a'], s[0], now({ a: s[0]! })), 'a');
});
test('a line of a history file says which names were the user\'s', () => {
  const b = { n: 1, expr: 'b := 1' }, h = { n: 2, expr: 'a*b', own: ['a', 'b'] };
  assert.equal(gone([b, h], 1, ['a', 'b'], h, now({ b })), 'a');
  assert.equal(gone([b, h], 1, ['a', 'b'], h, now({ b, a: null })), '');
});
