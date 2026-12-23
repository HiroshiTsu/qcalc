// What passes for a proof in against-right.cjs (2.2.1, NG-326): a value that is worked out, or a decision by its number. "By eye" does not, and one such entry fails here.
//   node --test tests/reading/proved.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { faults } = require('./against-right.cjs');
const PY = process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3';

test('PV01 every text of against-right.json has its calculation, and a reason is a decision or a text that 2.2.0 reads the same way', () => { assert.deepEqual(faults(), []); });
test('PV02 looked at is no reason, nor a decision that is not in the list, nor the answer copied', () => {
  for (const e of [{ how: 'by eye', value: '3' }, { calc: '3', how: 'by eye' }, { calc: '' }, { why: 'D-137' }, { calc: '3', why: 'by eye' }, { calc: '3', why: 'D-999' }, { calc: '3', why: 'the reading that is decided' }, { calc: "shown('[2.07944154167984  2]')" }]) assert.ok(faults({ '.log 8, 2': e }).length, JSON.stringify(e));
  assert.deepEqual(faults({ '.log 8, 2': { calc: '3' }, '.100 + (10%)': { why: 'D-137', calc: '100.1' }, '.5%|x|': { why: '2.2.0: 5%x', calc: '1' } }), []);
});
test('PV03 worked.py tells a wrong value, unit, sign, width and letter', (t) => {
  if (spawnSync(PY, ['-c', 'import mpmath']).status !== 0) return t.skip('no mpmath');
  const q = [
    ['right', { now: '3', calc: '3' }], ['wrong', { now: '[(3 × ln(2))  2] ≈ [2.07944154167984  2]', calc: '3' }], ['right', { now: '1/3 ≈ 0.333333333333333', calc: '1/3' }], ['wrong', { now: '0.3333', calc: '1/3' }],
    ['right', { now: '3 km', calc: '3000*m' }], ['wrong', { now: '3 m', calc: '3000*m' }], ['wrong', { now: '3 kg', calc: '3000*m' }], ['wrong', { now: '−9.000±0.010 m', calc: 'pmv(9*m, 0.01*m)' }], ['wrong', { now: '9.00±0.10 m', calc: 'pmv(9*m, 0.01*m)' }],
    ['right', { now: 'x² / 2 + C', calc: 'x**2/2 + C' }], ['wrong', { now: 'y² / 2 + C', calc: 'x**2/2 + C' }], ['wrong', { now: '[2  1]', calc: '[1, 2]' }], ['wrong', { now: '"2024-03-02"', calc: 'months(D(2024,1,31), 1)' }],
    ['same', { now: '−5 °C', old: '23 °F' }], ['same', { now: '0.5', old: '1/2' }], ['another', { now: '2', old: '3' }],
    ['three', { now: '3.390±0.015', of: '1.13' }], ['wrong', { now: '3.40', of: '1.13' }], ['wrong', { now: '3.0E600000±1.5E600000', of: '1E600000' }], ['three', { now: '3E600000', of: '1E600000' }]];
  const out = spawnSync(PY, [path.join(__dirname, 'worked.py')], { input: q.map((l) => JSON.stringify(l[1])).join('\n') + '\n', encoding: 'utf8' });
  assert.deepEqual(out.stdout.trim().split('\n').map((l, i) => [JSON.parse(l).replace(/:.*/, ''), JSON.stringify(q[i][1])]), q.map((l) => [l[0], JSON.stringify(l[1])]));
});
