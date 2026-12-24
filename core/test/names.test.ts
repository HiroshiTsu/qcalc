import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { defines, formulaWords, hasNoteLetter, headOf, isAns, isFormName, isLetter, isName, isNoteChar, isTypedName, noteLine, noteName, rightOf, wordAs } from '../src/names.ts';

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
test('NM03 the letters of a name, at each place that takes one', () => {
  const which = (f: (w: string) => boolean): string => ['x', 'rate1', 'x₁', 'x²', '_a', '値段', '\\t', '1a', 'a b', '', '①'].filter(f).join(' ');
  assert.equal(which(isName), 'x rate1 x₁ x² _a 値段'); assert.equal(which(isFormName), 'x rate1 _a 値段 \\t'); assert.equal(which(isTypedName), 'x rate1 x₁ _a 値段'); assert.equal(which(isLetter), 'x');
  assert.deepEqual(['a', '9', '_', 'π', '家', '₁', '×', '', undefined].map(isNoteChar), [true, true, true, true, true, false, false, false, false]);
  assert.deepEqual(['_1', '12', 'a', '合計 3'].map(hasNoteLetter), [false, false, true, true]);
});
test('NM04 a line of the notes, a label as a name, the words of a formula, the unknown of a form', () => {
  assert.deepEqual(noteLine(' 家賃 = 85000 JPY'), { name: '家賃', body: '85000 JPY' }); assert.deepEqual(noteLine('a＝5'), { name: 'a', body: '5' });
  for (const t of ['a == 5', '5 = a', 'a + 1 = 2', 'a =', 'x₁ = 5']) assert.equal(noteLine(t), null, t);
  assert.equal(noteName('_Rent (May) '), 'Rent_May'); assert.equal(noteName('--'), '');
  assert.deepEqual(formulaWords('F₁ = 2m*a_x'), [{ name: 'F₁', end: 2 }, { name: 'm', end: 7 }, { name: 'a_x', end: 11 }]);
  assert.equal(wordAs('2 t + \\t + at + t1', 't', '\\t'), '2 \\t + \\t + at + t1');
});
test('NM05 what a name is made of is written in names.ts: elsewhere in the core no more than there was', () => {
  const dir = new URL('../src/', import.meta.url), n: Record<string, number> = {};
  for (const f of readdirSync(dir)) { const k = (readFileSync(new URL(f, dir), 'utf8').match(/\[\\p\{L\}_\]\[\\p\{L\}\\p\{N/g) || []).length; if (k && f !== 'names.ts') n[f] = k; }
  const most: Record<string, number> = { 'texread.ts': 1, 'tree.ts': 1, 'value.ts': 4, 'vars.ts': 1, 'write.ts': 4 }; // (only down)
  assert.deepEqual(Object.keys(n).filter((f) => n[f] > (most[f] || 0)), []);
});
