import test from 'node:test';
import assert from 'node:assert/strict';
import { defines, headOf, isAns, rightOf } from '../src/names.ts';

test('NM01 the beginning of a definition, as it was typed', () => {
  assert.deepEqual(headOf(' f(p, q) := p² + q '), { head: ' f(p, q) :=', name: 'f', args: 'p, q', sign: ':=', body: ' p² + q ' });
  assert.deepEqual(headOf('値段=5'), { head: '値段=', name: '値段', args: null, sign: '=', body: '5' });
  assert.deepEqual(headOf('x₁ = 5'), { head: 'x₁ =', name: 'x₁', args: null, sign: '=', body: ' 5' });
  assert.equal(headOf('f() = 1')!.args, ''); assert.equal(headOf('sin(x) = 1\n+ 2')!.body, ' 1\n+ 2'); assert.equal(headOf('x =')!.body, '');
  for (const t of ['x == 5', '2x = 5', 'x + 1 = 5', 'f(g(x)) = 1', 'x < 5', 'x : = 5', 'x', '', 'a b = 1', '#1 = 2']) assert.equal(headOf(t), null, t);
});
test('NM02 what defines something: not ans, and not the comparison after a :', () => {
  for (const t of ['ans = 5', 'ans3 := 5', 'x :== 5', 'x == 5', '5']) { assert.equal(defines(t), null, t); assert.equal(rightOf(t), t); }
  assert.equal(defines('ans_1 = 5')!.name, 'ans_1'); assert.equal(rightOf('x = y = 5'), ' y = 5'); assert.equal(rightOf('f(a=1) := 2a'), ' 2a');
  assert.deepEqual(['ans', 'ans9', 'ans12', 'bans', 'ans_1'].map(isAns), [true, true, false, false, false]);
});
