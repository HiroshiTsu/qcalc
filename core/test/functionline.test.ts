import test from 'node:test';
import assert from 'node:assert/strict';
import { functionLine } from '../src/vars.ts';
import { ALIAS, meaningOf } from '../src/meaning.ts';
import { CALL_NAMES, REST_NAMES } from '../src/functions.ts';

const made = (t: string): string => functionLine(t)?.text ?? '';
test('FD-1 f(x) = x² + 1 defines f, as with :=', () => {
  for (const [t, to] of [['f(x) = x^2 + 1', 'f(x) := x^2 + 1'], ['g(x)=2x', 'g(x):=2x'], ['cost(n) = 5 n', 'cost(n) := 5 n'], ['h(x, y) = x + y', 'h(x, y) := x + y'], ['h(x; y) = x + y', 'h(x; y) := x + y'], ['c(x) = x+1', 'c(x) := x+1'], ['面積(r) = π r²', '面積(r) := π r²'],
    ['f(x) = sin(x) + 2πx', 'f(x) := sin(x) + 2πx'], ['f(t) = 3xt', 'f(t) := 3xt']] as const) assert.equal(made(t), to, t);
  assert.equal(functionLine('f(x) = x')?.known, false);
});
test('FD-2 what stays an equation', () => {
  for (const t of ['sin(x) = 1', 'sin(x) = x', 'ln(x) = x', 'f(x) = 4', 'f(3) = 5', 'x(y) = y + 1', 'y(x) = x^2', 'e(x) = x', 'π(r) = r', 'ans(x) = x', 'f(x) == x', 'f(x) := x', 'f(x+1) = x', 'f(x, x) = x', 'f(x) = x = 3', 'f(x) = x where x = 3', 'f(x) = f(x-1) + 1', 'x = 5', 'f(e) = e + 1',
    '2f(x) = x', 'f(x) > x', 'min(x) = x', 'f() = 3', 'f(x) = ', 'f(x) = x := 2']) assert.equal(made(t), '', t);
});
test('a function that the reader knows under this name, whatever its letters, stays an equation (ChatGPT 12-30: Cos(x) = x, SIN(x) = x and Γ(x) = x were made definitions)', () => {
  const words = [...CALL_NAMES, ...REST_NAMES, ...Object.keys(ALIAS)].filter((w) => /^[\p{L}_][\p{L}\p{Nd}_]*$/u.test(w)), all = new Set([...words, ...words.map((w) => w[0]!.toUpperCase() + w.slice(1)), ...words.map((w) => w.toUpperCase()), 'Cos', 'SIN', 'Γ', 'f', 'g', 'cost', 'price', 'tax', 'P', 'Fee']);
  const bad = Array.from(all).filter((w) => meaningOf(w, '(').is === 'function' && functionLine(w + '(t) = t + 1'));
  assert.deepEqual(bad, []);
  for (const w of ['f', 'g', 'h', 'P', 'cost', 'price', 'tax', 'Fee']) assert.ok(functionLine(w + '(t) = t + 1'), w);
});
