// The gate of the tools' questions to the engine (2.2.0, fix/engine-gate-tools). Until 2.2.1 toolAnswer of core/src/engine.ts; now the kinds of answer.ts (kindOf with the digits
// asked), the same replies.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kindOf, type Reply } from '../src/answer.ts';
const at = (r: Reply | null | undefined, want: number): string => { const k = kindOf(r, want); return k.kind === 'value' || k.kind === 'form' ? k.text + (k.approx ? ' (≈)' : '') : k.kind + ('why' in k ? ' ' + k.why : ''); };

test('no answer for a failed, timed out, empty reply or one with an error', () => {
  assert.equal(at(null, 15), 'absent lost'); assert.equal(at(undefined, 15), 'absent lost');
  assert.equal(at({ ok: false, result: '2' }, 15), 'absent lost');
  assert.equal(at({ ok: true, timeout: true, result: '2' }, 15), 'absent late');
  assert.equal(at({ ok: true, result: '1/0', messages: [{ type: 'warning' }, { type: 'error' }] }, 15), 'novalue error');
  assert.equal(at({ ok: true, result: '   ' }, 15), 'novalue empty'); assert.equal(at({ ok: true }, 15), 'novalue empty');
});
test('an answer as it is (a warning is not an error)', () => {
  assert.equal(at({ ok: true, result: ' 2 ' }, 15), '2');
  assert.equal(at({ ok: true, result: '√(2) ≈ 1.414', approx: true, messages: [{ type: 'warning' }] }, 15), '√(2) ≈ 1.414 (≈)');
  assert.equal(at({ ok: true, result: '3', messages: [null] }, 15), '3');
});
test('an interval as its right digits, or none when too few are right', () => {
  assert.equal(at({ ok: true, result: '0.043865698475518712±1.0E-20' }, 15), '0.0438656984755187120 (≈)');
  assert.equal(at({ ok: true, result: '1.23±0.05' }, 15), 'novalue unsure'); assert.equal(at({ ok: true, result: '1.23±0.05' }, 1), '1 (≈)');
  // (the digits that are right as settlePM gives them: 2.000…001±10⁻²¹ is 2.000…00 to 10⁻²⁰; the digits asked are the limit)
  assert.equal(at({ ok: true, result: 'x = 2.000000000000000000001±1.0E-21' }, 15), 'x = 2.00000000000000000000 (≈)');
  assert.equal(at({ ok: true, result: '±1' }, 15), '±1');
  assert.equal(at({ ok: true, result: '1.2345678901234567±5.0E-16' }, 99), 'novalue unsure');
});
