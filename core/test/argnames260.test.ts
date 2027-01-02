// QCalc core: the arguments of a function whose name is a letter and an index of two letters or more (2.6.0, found with long examples on 2027-01-03):
// grow(a_principal, b_rate, c_years) := a_principal × (1 + b_rate)^c_years gave grow(1000, 0.0375, 35) ≈ ¥281.76 × 1.0375^"c_y", with no word: \a_principal is a_p and then letters to the engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import type { Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
test('AN-1 a name of a letter and a long index is written in quotes; one sign after the _, and the names of the page with __, as before', () => {
  const sent = (t: string): string => String(forEngine(parse(t) as Tree));
  for (const [t, want] of [['f(a_one) := a_one + 1', 'f("a_one") := "a_one"+1'], ['f(a_12) := a_12 + 1', 'f("a_12") := "a_12"+1'], ['f(a_1) := a_1 + 1', 'f(\\a_1) := \\a_1+1'], ['f(v_0, t) := v_0 t', 'f(\\v_0, \\t) := \\v_0*\\t'],
    ['f(ab_c) := ab_c', 'f("ab_c") := "ab_c"'], ['sum(k_one^2, k_one, 1, 5)', 'sum("k_one"^2, 1, 5, "k_one")'], ['a_one + 2 where a_one = 5', '("a_one"+2) where "a_one" = 5'], ['solve(2 x_one = 5, x_one)', 'solve((2*"x_one") = 5, "x_one")']]) assert.equal(sent(t!), want, t);
});
