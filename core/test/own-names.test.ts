// A variable with the name of a unit or a constant has a name of its own in the engine (NG-844): the text for the engine, and what is read again of an answer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { definitionRead, engineName, ownTyped, unitsKept } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';

const sent = (t: string): unknown => forEngine(parse(t) as Tree);
const all = (names: string[], rows: Record<string, string>, as?: (n: string) => string | undefined): void => {
  useDefined(() => names, undefined, undefined, undefined, as);
  try { for (const [t, want] of Object.entries(rows)) assert.equal(sent(t), want, t); } finally { useDefined(null); }
};
test('ON1 the variable by its name in the engine, the unit written with it as it is', () => {
  all(['m', 'g', 'rate'], { 'm c^2': 'm__v*(c^2)', 'mc²': 'm__v*(c^2)', '5 km': '5*km', '5 cm to m': '(5*cm) to m', '5 kg': '5*kg', '5 m': '5*m__v', 'mx': '(m__v*x)', 'mg': 'm__v*g__v', '5 mg': '5*mg', '2 rate': '2*rate', 'solve(m x = 6, m)': 'solve((\\m*x) = 6, \\m)', 'sin m': 'sin(m__v)' });
  all(['h'], { '2 kWh': '2*kWh', '5 mAh': '5*mAh', '3h': '3*h__v' });
  all([], { 'm := 5 kg': 'm__v := 5*kg', 'm = 3': 'm__v = 3', 'rate := 2': 'rate := 2', 'save(3, "m")': 'save(3, "m__v")', '5 m': '5*m', 'x where m = 3': 'x where \\m = 3' });
});
test('ON2 a name that the engine has as it is (kept by a version before) stays', () => {
  all(['m'], { '2m': '2*m', 'm := 4': 'm := 4' }, (n) => (n === 'm' ? 'm' : undefined));
});
test('ON3 a text of the engine read again: the names as typed, the units apart from them', () => {
  assert.deepEqual([engineName('m'), engineName('rate'), engineName('c'), ownTyped('2 × m__v + rate__v1')], ['m__v', 'rate', 'c__v', '2 × m + rate__v1']);
  useDefined(() => ['m', 'a']);
  try {
    assert.deepEqual(['5 m', '5 mm', '5 km', '2 a__v + 3 a', '5 kg·m/s²', '3'].map(unitsKept), ['5 meter', '5 millimeter', '5 km', '2 a + 3 ares', '5 kg·meter/s²', '3']);
    assert.equal(sent('2 m__v'), '2*m__v');
  } finally { useDefined(null); }
  assert.equal(unitsKept('2 a__v'), '2 a__v'); // (the variable gone: said by the engine, not read as the unit)
});
test('ON4 a definition of the engine read again: m__v is m, and the unit m beside it by its long name; \\m and the other names as they are', () => {
  const of = (t: string): string => definitionRead(t, new Set(['m', 'rate']));
  assert.deepEqual(['2 m__v + 5 m', '\\m + m', '\\m__v', 'rate m', '3 s + 2 km', '5 × 4'].map(of), ['2 m + 5 meter', '\\m + meter', '\\m__v', 'rate meter', '3 s + 2 km', '5 × 4']);
  assert.equal(definitionRead('2 m__v + 5 m', new Set()), '2 m__v + 5 m');
});
test('ON-B a function written out keeps the names of its arguments: the x1 of K(x1) := ½x1 × c is no x · 1 (NG-574)', () => {
  const F: Record<string, { sig: string; expr: string }> = { K: { sig: 'K(x1)', expr: '½x1 × c' }, F: { sig: 'F(tax, ma)', expr: 'bma' }, G: { sig: 'G(x12, v0)', expr: '2mx12 + v0' }, L: { sig: 'L(c, b)', expr: '2Lb c' } };
  useDefined(() => ['c', 'b', 'm', 'L'], (n) => n in F, (n) => F[n] || null);
  try { for (const [t, want] of Object.entries({ 'K(5)': '(((1/2)*(5))*c__v)', 'F(4, 9)': '(b__v*(9))', 'G(6, 4)': '((2*m__v*(6))+(4))' })) assert.equal(sent(t), want, t); } finally { useDefined(null); }
});
