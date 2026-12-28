// The unit an answer is shown in (core/src/answerunit.ts): what is a value and no unit. Every unit of the engine: tests/reading/unit-shown.cjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answerUnit } from '../src/answerunit.ts';
import { useDefined } from '../src/symbols.ts';
import { parse } from '../src/tree.ts';

test('CU-1: a name given to a constant is no unit: v := G, then v × 1 was shown as 1 G, and w := m_e, w × 2 as 2 m_e', () => {
  const unit = (typed: string, answer: string, own: Record<string, string>): string => {
    useDefined(() => Object.keys(own), () => false, () => null, (x) => own[x] || '');
    try { return answerUnit(parse(typed), parse(answer), (x) => (own[x] ? parse(own[x]!) : null)); } finally { useDefined(null); }
  };
  assert.equal(unit('v × 1', '0.06674 mm³/(kg·s²)', { v: 'G' }), '');
  assert.equal(unit('w × 2', '1.82187674 rg', { w: 'm_e' }), '');
  assert.equal(unit('q × 1', '899.377374 km/ms', { q: '3 c' }), '');
  assert.equal(unit('f × 1', '1000z h', { f: 'kHz' }), ''); // (KZ-1: khz of 2.2.0, kept as 1000z h, was 1/(3600000000z) kHz, one over it)
  assert.equal(unit('k × 3', '62.76 kJ', { k: '5 kcal' }), 'kcal'); // (an amount keeps its unit)
});
