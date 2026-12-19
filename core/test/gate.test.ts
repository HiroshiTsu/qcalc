// Unit tests of toolAnswer (core/src/engine.ts, 2.2.0 fix/engine-gate-tools): the gate of the tools' questions to the engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toolAnswer } from '../src/engine.ts';

test('toolAnswer: no answer for a failed, timed out, empty reply or one with an error', () => {
  assert.deepEqual(toolAnswer(null, 15), { ok: false, why: 'failed' });
  assert.deepEqual(toolAnswer(undefined, 15), { ok: false, why: 'failed' });
  assert.deepEqual(toolAnswer({ ok: false, result: '2' }, 15), { ok: false, why: 'failed' });
  assert.deepEqual(toolAnswer({ ok: true, timeout: true, result: '2' }, 15), { ok: false, why: 'timeout' });
  assert.deepEqual(toolAnswer({ ok: true, result: '1/0', messages: [{ type: 'warning' }, { type: 'error' }] }, 15), { ok: false, why: 'error' });
  assert.deepEqual(toolAnswer({ ok: true, result: '   ' }, 15), { ok: false, why: 'empty' });
  assert.deepEqual(toolAnswer({ ok: true }, 15), { ok: false, why: 'empty' });
});

test('toolAnswer: an answer as it is (a warning is not an error)', () => {
  assert.deepEqual(toolAnswer({ ok: true, result: ' 2 ' }, 15), { ok: true, text: '2', approx: false });
  assert.deepEqual(toolAnswer({ ok: true, result: '√(2) ≈ 1.414', approx: true, messages: [{ type: 'warning' }] }, 15), { ok: true, text: '√(2) ≈ 1.414', approx: true });
  assert.deepEqual(toolAnswer({ ok: true, result: '3', messages: [null as unknown as { type?: string }] }, 15), { ok: true, text: '3', approx: false });
});

test('toolAnswer: an interval as its right digits, or none when too few are right', () => {
  assert.deepEqual(toolAnswer({ ok: true, result: '0.043865698475518712±1.0E-20' }, 15), { ok: true, text: '0.0438656984755187120', approx: true });
  assert.deepEqual(toolAnswer({ ok: true, result: '1.23±0.05' }, 15), { ok: false, why: 'interval' });
  assert.deepEqual(toolAnswer({ ok: true, result: '1.23±0.05' }, 1), { ok: true, text: '1', approx: true });
  assert.deepEqual(toolAnswer({ ok: true, result: 'x = 2.000000000000000000001±1.0E-21' }, 15), { ok: true, text: 'x = 2.00000000000000000000', approx: true });
  // (the digits that are right as settlePM gives them: 2.000…001±10⁻²¹ is 2.000…00 to 10⁻²⁰; the digits asked are the limit)
  // (a text with ± anywhere, even first, is taken as an interval: approximate)
  assert.deepEqual(toolAnswer({ ok: true, result: '±1' }, 15), { ok: true, text: '±1', approx: true });
  const t = '1.2345678901234567±5.0E-16';
  const n = toolAnswer({ ok: true, result: t }, 99);
  assert.deepEqual(n, { ok: false, why: 'interval' });
});
