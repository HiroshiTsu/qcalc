import test from 'node:test';
import assert from 'node:assert/strict';
import { digitsKept, functionLine } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';
import { ALIAS, meaningOf } from '../src/meaning.ts';
import { CALL_NAMES, REST_NAMES } from '../src/functions.ts';

const made = (t: string): string => functionLine(t)?.text ?? '';
test('FD-1 f(x) = x² + 1 defines f, as with :=', () => {
  for (const [t, to] of [['f(x) = x^2 + 1', 'f(x) := x^2 + 1'], ['g(x)=2x', 'g(x):=2x'], ['cost(n) = 5 n', 'cost(n) := 5 n'], ['h(x, y) = x + y', 'h(x, y) := x + y'], ['h(x; y) = x + y', 'h(x; y) := x + y'], ['c(x) = x+1', 'c(x) := x+1'], ['面積(r) = π r²', '面積(r) := π r²'],
    ['f(x) = sin(x) + 2πx', 'f(x) := sin(x) + 2πx'], ['f(t) = 3xt', 'f(t) := 3xt']] as const) assert.equal(made(t), to, t);
  assert.equal(functionLine('f(x) = x')?.known, false);
});
test('FD-2 what stays an equation', () => {
  for (const t of ['sin(x) = 1', 'sin(x) = x', 'ln(x) = x', 'f(3) = 5', 'x(y) = y + 1', 'y(x) = x^2', 'e(x) = x', 'π(r) = r', 'ans(x) = x', 'f(x) == x', 'f(x) := x', 'f(x+1) = x', 'f(x, x) = x', 'f(x) = x = 3', 'f(x) = x where x = 3', 'f(x) = f(x-1) + 1', 'x = 5', 'f(e) = e + 1',
    '2f(x) = x', 'f(x) > x', 'min(x) = x', 'f() = 3', 'f(x) = ', 'f(x) = x := 2']) assert.equal(made(t), '', t);
});
test('a function that the reader knows under this name, whatever its letters, stays an equation (ChatGPT 12-30: Cos(x) = x, SIN(x) = x and Γ(x) = x were made definitions)', () => {
  const words = [...CALL_NAMES, ...REST_NAMES, ...Object.keys(ALIAS)].filter((w) => /^[\p{L}_][\p{L}\p{Nd}_]*$/u.test(w)), all = new Set([...words, ...words.map((w) => w[0]!.toUpperCase() + w.slice(1)), ...words.map((w) => w.toUpperCase()), 'Cos', 'SIN', 'Γ', 'f', 'g', 'cost', 'price', 'tax', 'P', 'Fee']);
  const bad = Array.from(all).filter((w) => meaningOf(w, '(').is === 'function' && functionLine(w + '(t) = t + 1'));
  assert.deepEqual(bad, []);
  for (const w of ['f', 'g', 'h', 'P', 'cost', 'price', 'tax', 'Fee']) assert.ok(functionLine(w + '(t) = t + 1'), w);
});
// (the whole decision in one table, what the user has already being: k = 3, a = 2 and b = 3 variables, f(x) = x² + 1 and c(x) = 5 functions)
const HAS = { names: ['k', 'a', 'b'], f: { f: { sig: 'f(x)', expr: 'x^2 + 1' }, c: { sig: 'c(x)', expr: '5' }, e1: { expr: '\\x^2' }, e2: { expr: '7' } } as Record<string, { sig?: string; expr: string }> };
const is = (t: string): string => { const d = functionLine(t); return d ? (d.known ? 'asked ' : 'defined ') + (d.constant ? 'one value ' : '') + d.text : 'equation'; };
test('FD-3 what a line name(letters) = … is, with names of the user', () => {
  useDefined(() => HAS.names, (n) => n in HAS.f, (n) => HAS.f[n] || null);
  try {
    for (const [t, to] of [
      ['g(x) = x + 1', 'defined g(x) := x + 1'], ['f(x) = x + 1', 'asked f(x) := x + 1'], ['f(t) = 2t', 'asked f(t) := 2t'], ['f(x) = f(x-1) + 1', 'equation'], ['f(3) = x', 'equation'],
      ['k(x) = 2x', 'equation'], ['g(k) = k + 1', 'defined g(k) := k + 1'], ['k = 5', 'equation'], ['sin(x) = 1', 'equation'], ['f(x) + 1 = x', 'equation'], ['x = f(x)', 'equation'],
      // (one value on the right: solved for x with an f of x, asked where f is such a value itself)
      ['g(x) = 5', 'defined one value g(x) := 5'], ['f(x) = 4', 'equation'], ['f(x) = k', 'equation'], ['e1(x) = 4', 'equation'], ['c(x) = 6', 'asked one value c(x) := 6'], ['e2(x) = 6', 'asked one value e2(x) := 6'], ['c(x) = 2x', 'asked c(x) := 2x'],
      ['g(x) = k + 1', 'defined one value g(x) := k + 1'], ['g(x) = k', 'defined one value g(x) := k'], ['g(x) = f(2)', 'defined one value g(x) := f(2)'], ['ab(x) = 12', 'equation'], ['k(x) = 6', 'equation']] as const) assert.equal(is(t), to, t);
  } finally { useDefined(null); }
});
test('FD-4 f(x) = 5: one value, whatever x is', () => {
  for (const t of ['f(x) = 5', 'f(x)=-5', 'g(x, y) = 7', 'f(x; y) = 1,5', 'v(t) = 5 m/s', 'price(n) = 100', '面積(r) = 5', 'f₁(x) = 5', 'f(x) = π', 'f(x) = #3', 'f(x) = 1/3 + sqrt(2)', 'P(x) = 0', 'm(x) = 5']) {
    const d = functionLine(t); assert.ok(d && d.constant && !d.known, t); assert.equal(d.text, t.replace('=', ':='), t);
  }
  // (a word with a meaning of its own before the bracket, a factor of x, no value on the right)
  for (const t of ['f(x) = y', 'f(a) = b', 'f(x) = five', 'a(a) = 4', 'f(x, x) = 5', 'km(x) = 10', 'hours(x) = 5', 'percent(x) = 5', 'xy(x) = 5', 'half(x) = 5', 'twice(x) = 10', 'Sin(x) = 1', 'sen(x) = 0.5', 'lg(x) = 2', 'square(x) = 9', 'abs(x) = 5', 'e(x) = 5', 'f(x) = 5 or 6', 'f(x) = 5 = 5', 'f′(x) = 5', 'f(x+1) = 5', '2f(x) = 5']) assert.equal(made(t), '', t);
});
test('FD-5 a factor or a base and a function before the bracket: an equation, also with x on the right (xln(x) = x + 1 made a function xln, 2.5.1)', () => {
  for (const w of ['xln', 'xlog', 'xsin', 'esin', 'pisin', 'πsin', 'nsin', 'log3', 'log12', 'log₃', 'ln2', 'sin2', 'Sin2']) for (const r of ['2', 'x', 'x + 1']) assert.equal(made(w + '(x) = ' + r), '', w + ' ' + r);
  for (const w of ['vmax', 'xmax', 'fsum', 'f1', 'rate2', 'f_1', 'cost']) for (const r of ['2', 'x + 1']) assert.ok(functionLine(w + '(x) = ' + r), w + ' ' + r);
});
test('FD-6 a number of more than 9,000 digits in a function, as the sum of its parts: every digit kept', () => {
  const D = '1234567890'.repeat(1900), value = (t: string): [bigint, bigint] => {
    // (((a*10^18000+b*10^9000+c)/10^f)*10^(e)) as a fraction
    const m = /^\(\(([^()]*)\)(?:\/10\^(\d+))?(?:\*10\^\(([+−-]?\d+)\))?\)$/.exec(t); assert.ok(m, t.slice(0, 60));
    const e = Number((m[3] || '0').replace('−', '-')) - Number(m[2] || 0), n = m[1]!.split('+').reduce((a, x) => { const [d, p] = x.split('*10^'); return a + BigInt(d!) * 10n ** BigInt(p || 0); }, 0n);
    return e < 0 ? [n, 10n ** BigInt(-e)] : [n * 10n ** BigInt(e), 1n];
  };
  assert.deepEqual(value(digitsKept(D)), [BigInt(D), 1n]); assert.deepEqual(value(digitsKept('3.' + D)), [BigInt('3' + D), 10n ** 19000n]); assert.deepEqual(value(digitsKept('.' + D + 'E−3')), [BigInt(D), 10n ** 19003n]); assert.deepEqual(value(digitsKept(D + 'e5')), [BigInt(D) * 100000n, 1n]);
  const f = digitsKept('f(x) := 2x + ' + D + ' km'); assert.ok(f.startsWith('f(x) := 2x + ((1234') && f.endsWith(') km')); assert.ok(f.length < 20000);
  for (const t of ['f(x) := x^2', 'f(x) := ' + '7'.repeat(9000), 'f(x) := ' + 'x + '.repeat(4000) + '1']) assert.equal(digitsKept(t), t);
});
