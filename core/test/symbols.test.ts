// Unit tests of core/src/symbols.ts (D-054 ③, 2.2.0): the mathematical symbols of the ledger (plan/symbols-d054) that 2.1.1 read wrongly
// or not at all, written for the engine. Each case is an example of the ledger or a mistake listed in its README (measured on 2.1.1).
// The answers of the engine to the forms written here are checked in the page by tests/ui/test-symbols220.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toEngine } from '../src/symbols.ts';
import { rand } from './gen.ts';

test('≦ ≧ (Japanese textbooks) are ≤ ≥ (2.1.1: "2 ≦ 3" was 2, the rest dropped)', () => {
  assert.equal(toEngine('2 ≦ 3'), '2 ≤ 3');
  assert.equal(toEngine('3 ≧ 3'), '3 ≥ 3');
  assert.equal(toEngine('x≦1'), 'x≤1');
});

test('¬ of a comparison or of logic is the logical not of the engine, ! (2.1.1: ¬(1 > 2) was −1, read as the bitwise ~); ¬ of a number stays the not of its bits (2.0.0, IN05: ¬5 = −6)', () => {
  assert.equal(toEngine('¬(1 > 2)'), '!(1 > 2)');
  assert.equal(toEngine('¬ (1 > 2)'), '!(1 > 2)');
  assert.equal(toEngine('¬(2 ≦ 3)'), '!(2 ≤ 3)');
  assert.equal(toEngine('¬(true and false)'), '!(true and false)');
  assert.equal(toEngine('¬(¬(1 = 1))'), '!(!(1 = 1))');
  assert.equal(toEngine('¬5'), '¬5');
  assert.equal(toEngine('¬(5)'), '¬(5)');
  assert.equal(toEngine('¬(band)'), '¬(band)');
  assert.equal(toEngine('a ∧ ¬b'), 'a ∧ ¬b');
  assert.equal(toEngine('¬(1 > 2'), '¬(1 > 2');
});

test('ₙCᵣ ₙPᵣ ₙHᵣ with subscript numbers are comb, perm and comb(n + r − 1, r) (2.1.1: ₅C₂ was 0 coulomb)', () => {
  assert.equal(toEngine('₅C₂'), 'comb(5, 2)');
  assert.equal(toEngine('₁₀C₃ + 1'), 'comb(10, 3) + 1');
  assert.equal(toEngine('₅P₂'), 'perm(5, 2)');
  assert.equal(toEngine('₃H₂'), 'comb(3 + 2 - 1, 2)');
  assert.equal(toEngine('2₅C₂'), '2 comb(5, 2)');
  // not a subscript number on both sides: left as it is
  assert.equal(toEngine('₅C'), '₅C');
  assert.equal(toEngine('C₂'), 'C₂');
});

test('log with a subscript base is log(x, base) (2.1.1: log₂(8) was −∞)', () => {
  assert.equal(toEngine('log₂(8)'), 'log(8, 2)');
  assert.equal(toEngine('log₁₀(1000) + 1'), 'log(1000, 10) + 1');
  assert.equal(toEngine('log₂((2+2)*2)'), 'log((2+2)*2, 2)');
  assert.equal(toEngine('log₂ (8)'), 'log(8, 2)');
  // no parenthesis after it, or one not closed: left as it is (the engine says why)
  assert.equal(toEngine('log₂ 8'), 'log₂ 8');
  assert.equal(toEngine('log₂(8'), 'log₂(8');
  // not log: a name that ends in log
  assert.equal(toEngine('xlog₂(8)'), 'xlog₂(8)');
});

test('Γ( is gamma(; ∜ is root(…, 4); ℯ ⅇ are e; ⅈ is i; ‖v‖ is norm(v) (2.1.1: not read)', () => {
  assert.equal(toEngine('Γ(5)'), 'gamma(5)');
  assert.equal(toEngine('2Γ(0.5)'), '2gamma(0.5)');
  assert.equal(toEngine('Γ'), 'Γ');
  assert.equal(toEngine('∜(16)'), 'root((16), 4)');
  assert.equal(toEngine('∜16'), 'root(16, 4)');
  assert.equal(toEngine('∜(1+15)*2'), 'root((1+15), 4)*2');
  assert.equal(toEngine('∜x'), 'root(x, 4)');
  assert.equal(toEngine('∜'), '∜');
  assert.equal(toEngine('ℯ'), 'e');
  assert.equal(toEngine('2ℯ'), '2 e');
  assert.equal(toEngine('ℯ^2'), 'e^2');
  assert.equal(toEngine('ⅇ'), 'e');
  assert.equal(toEngine('ⅈ^2'), 'i^2');
  assert.equal(toEngine('3ⅈ'), '3 i');
  assert.equal(toEngine('‖[3, 4]‖'), 'norm([3, 4])');
  assert.equal(toEngine('2‖[3, 4]‖ + 1'), '2norm([3, 4]) + 1');
  assert.equal(toEngine('‖[3, 4]'), '‖[3, 4]');
});

test('an expression without these symbols is given back the same (the same string), and a long one in linear time', () => {
  for (const t of ['1+1', 'sqrt(2)', '#12 + 5', 'comb(5, 2)', 'log(8, 2)', 'x ≤ 3', '2 ≈ 3', '∛8', '', 'nCr(5, 2)']) assert.equal(toEngine(t), t);
  const r = rand(5);
  const chars = ['1', '2', '(', ')', '+', '₅', 'C', '₂', 'l', 'o', 'g', '‖', '∜', 'Γ', '¬', 'ℯ', '≦', ' '];
  for (let i = 0; i < 2000; i++) { let s = ''; const n = r.int(0, 40); for (let k = 0; k < n; k++) s += r.pick(chars); assert.equal(typeof toEngine(s), 'string'); }
  const big = '9'.repeat(200000);
  let t0 = Date.now();
  assert.equal(toEngine(big), big);
  const deep = '‖' + '(1+'.repeat(20000) + '1' + ')'.repeat(20000) + '‖', log = 'log₂(' + '('.repeat(30000) + '8' + ')'.repeat(30000) + ')';
  toEngine(deep); toEngine(log); toEngine('∜'.repeat(50000)); toEngine('log₂('.repeat(30000));
  toEngine('₅'.repeat(200000)); toEngine('₅'.repeat(100000) + 'C'); toEngine('log' + '₂'.repeat(100000) + ' x'); toEngine('¬'.repeat(100000)); toEngine('¬('.repeat(30000) + '1 > 2' + ')'.repeat(30000)); toEngine('¬('.repeat(30000) + '5' + ')'.repeat(30000));
  assert.ok(Date.now() - t0 < 2000, 'took ' + (Date.now() - t0) + ' ms');
});
