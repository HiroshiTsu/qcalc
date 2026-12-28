// The rest of what was known to be wrong with ± , "where" and "to %" (2.3.1, fix/all-3-232, D-227): WH-1, EQ-1, EQ-2, ER-16 to ER-22, UN-1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answerForm, perForm, undone } from '../src/answer.ts';
import { notices, unitWord } from '../src/asks.ts';
import { thinSettled, widthsGiven, withoutGiven } from '../src/engine.ts';
import { bySides } from '../src/sides.ts';
import { answered as shown, isWide, madeBy, onceEach, useMade } from '../src/source.ts';
import { useDefined } from '../src/symbols.ts';
import { parse } from '../src/tree.ts';
import { answered, endsAsked, endsGiven, inputKept, notLost } from '../src/value.ts';
import { forEngine } from '../src/write.ts';

const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k + ' ' + (n.k === 'refused' ? n.first + ' | ' + n.second : '') : String(forEngine(n)); };

test('WH1 each value that where gives is one value: what it is converted to, and its comma', () => {
  const sides = (t: string): string => bySides(t, (x) => x);
  for (const [t, want] of [['x + y where x = 5 ft in cm and y = 3 cm', 'x + y where x = 5 ft and y = 3 cm to cm'], ['x + y where x = 3 cm and y = 5 ft to cm', 'x + y where x = 3 cm and y = 5 ft to cm'], ['x + y where x = 5 ft in cm, y = 3 cm', 'x + y where x = 5 ft, y = 3 cm to cm'],
    ['x·x where x = 5 ft in cm', 'x·x where x = 5 ft'], ['x·2 where x = 5 ft in cm', 'x·2 where x = 5 ft in cm'], ['x·y where x = 5 ft in cm and y = 3 cm', 'x·y where x = 5 ft and y = 3 cm'], ['x to cm where x = 5 ft in m', 'x to cm where x = 5 ft'],
    ['x where x = 1/8 to %', 'x where x = 1/8 to %'], ['x + y where x = 1/8 to % and y = 1', 'x + y where x = 1/8 and y = 1'], ['x + y where x = 255 to hex and y = 1', 'x + y where x = 255 and y = 1'],
    ['x where x = log 8, 2', 'x where x = (log 8, 2)'], ['x + y where x = log 8, 2 and y = 3', 'x + y where x = (log 8, 2) and y = 3'], ['x + y where x = max 3, 5, y = 1', 'x + y where x = (max 3, 5), y = 1'], ['x + y where x = 5 and y = 3', 'x + y where x = 5 and y = 3']] as const) assert.equal(sides(t), want, t);
});
test('EQ1 x = 1/8 to % is x = 12.5%; what is no percentage of anything is not made one', () => {
  assert.equal(sent('x = 1/8 to %'), '(x = (1/8)) to %'); assert.equal(sent('x² = 4 to %'), '(x^2) = 4'); assert.equal(sent('x > 1/8 to %'), 'x > (1/8)');
  assert.equal(onceEach('(x = (1/8)) to %'), '(1/8) to %');
  assert.deepEqual(shown({ result: '(25/2)% = 12.5%', approx: false }, 'x = (1 / 8)', '(x = (1/8)) to %'), { result: 'x = (25/2)% = 12.5%', parsed: 'x = (1 / 8)', approx: false, comparison: true });
  assert.equal(shown({ result: '(12.0±1.0)%', approx: true }, '', '(x = (0.12±0.01)) to %').result, 'x ≈ (12.0±1.0)%');
});
test('EQ2 a percentage in an answer is read again as it is', () => {
  for (const [t, want] of [['12.0±1.0%', '(12.0±1.0)%'], ['−12.0±1.0%', '(−12.0±1.0)%'], ['120±10‰', '(120±10)‰'], ['100 × √(2) × % ≈ 141.42%', '(100 × √(2))% ≈ 141.42%'], ['(100/3)% ≈ 33.3%', '(100/3)% ≈ 33.3%'], ['12.5%', '12.5%'], ['[33.3  50±10]%', '[33.3  50±10]%'], ['5.0±1.0 m', '5.0±1.0 m']] as const) {
    assert.equal(perForm(t), want); assert.equal(answerForm(t), want);
  }
  assert.equal(inputKept('12.0±1.0%', '(12.0±1.0)%', true), '(12.0±1.0)%'); assert.equal(sent('(12.0±1.0)%'), '(12.0±1.0)/(10^2)'); assert.equal(sent('12.0±1.0%'), 'uncertainty(12.0, 1.0/100)');
});
test('ER16 an error with no slope is told so, and a division by zero as one', () => {
  for (const [t, why] of [['0±(0.05i × √(ℑ(1 / √(0))²) + 0.05 × ℜ(1 / √(0)))', 'slope'], ['0±(0 / 0)', 'slope'], ['(1 / 0)±(0.1 / 0²)', 'zero'], ['interval(geodistance(0.6 rad, 2.4 rad), geodistance(0.7 rad, 2.4 rad))', 'slope'], ['0.10±0.50', '']] as const) assert.equal(undone(t).why, why, t);
});
test('ER17 90° ± 1 is asked about, as 90 deg ± 1 is', () => {
  for (const [t, a] of [['90°±1', '90° ± 1°'], ['5° 30′ ± 1', '5° 30′ ± 1′'], ['5′3″ ± 1', '5′3″ ± 1″'], ['(5 kg) ± 0.1', '(5 kg) ± 0.1 kg'], ['(1 h 30 min) ± 5', '(1 h 30 min) ± 5 min']] as const) assert.equal(sent(t).split(' | ')[0]!.replace('refused ', '').replace(/ /g, ''), a.replace(/ /g, ''), t);
  for (const [t, want] of [['90°±1°', '(90*deg)±(1*deg)'], ['90°±1%', 'uncertainty(90*deg, 1/100)'], ['(12.5)±1', '(12.5)±1'], ['(3 kg × 2) ± 1', '((3*kg)*2)±1'], ['30°±x', '(30*deg)±x']] as const) assert.equal(sent(t), want, t);
});
test('ER18 a list, a complex number and two solutions keep the digits of each of their errors', () => {
  const row = (r: string) => ({ approx: true, result: r, prec: 15, base: 10, expr: '' });
  assert.equal(notLost('x ≈ 2.000±0.025 or x ≈ −2.000±0.025', '[2.0  −2.0]', 10, '[interval(1.975, 2.025) interval(-2.025, -1.975)]'), '[2.000±0.025  −2.000±0.025]');
  assert.equal(notLost('[1.234±0.012  2.00±0.46]', '[1.2  2.00±0.46]', 10, '[interval(1.2217, 1.2463) interval(1.544, 2.456)]'), '[1.234±0.0123  2±0.456]');
  assert.deepEqual(answered('3.142±0.013 + 4i', 'interval(3.1293, 3.1539)+4.000*i', row('3.142±0.013 + 4i')), { input: '3.1416±0.0123 + 4i' });
  assert.deepEqual(answered('3.142±0.013 − 4.00±0.23i', 'interval(3.1293, 3.1539)+interval(-4.234, -3.766)*i', row('3.142±0.013 − 4.00±0.23i')), { input: '3.1416±0.0123 − 4±0.234i' });
  // (the 4 of 4/7 is no approximate 0.411 … 0.446: three times it had ±0.22i)
  assert.deepEqual(answered('0.429±0.018 + (4/7) × i', 'interval(0.4109999999999, 0.4461428571428)+0.571428571428*i', row('0.429±0.018 + 0.571428571428571i')), { input: '0.4285714±0.0175714 + (4/7) × i' });
  assert.equal(notLost('[1.234±0.012  2]', '[1.2  2]', 10, 'nothing known'), '');
  // (M+: they are asked for)
  assert.equal(endsAsked('[(1.234±0.012 m)  (2 m)]', 'q'), '[lowerEndpoint(element(q, 1, 1)/(1*m)), upperEndpoint(element(q, 1, 1)/(1*m))]'); assert.equal(endsAsked('[1  2; 3  4.0±1.0]', 'q'), '[lowerEndpoint(element(q, 2, 2)/(1)), upperEndpoint(element(q, 2, 2)/(1))]');
  assert.equal(endsAsked('0.429±0.018 + (4/7) × i', 'q'), '[lowerEndpoint(re(q)), upperEndpoint(re(q)), lowerEndpoint(im(q)), upperEndpoint(im(q))]'); for (const t of ['5.0±1.0', '[1  2]', '3 + 4i', 'x ≈ 1.0±0.1']) assert.equal(endsAsked(t, 'q'), '', t);
  assert.deepEqual(endsGiven('[1.234±0.012  2]', '[1.2217  1.2463]', row('[1.234±0.012  2]')), { input: '[1.234±0.0123  2]' }); assert.equal(endsGiven('[1.234±0.012  2]', 'no', row('')), null);
});
test('ER19 the width that the page gave a decimal is not shown beside an error of its own', () => {
  widthsGiven('1.41421356237310±5E-15');
  const s = '3*(uncertainty(1, 0.1, 0) + 1.41421356237310±5E-15*i)';
  assert.equal(thinSettled({ result: '3.00±0.30 + 4.24264068711930±0.00000000000002i' }, s).result, '3.00±0.30 + 4.2426406871193i');
  assert.equal(thinSettled({ result: '3.00±0.30 + 4.24264068711930±0.00000000000002i' }, '3*2').result, '3.00±0.30 + 4.24264068711930±0.00000000000002i');
});
test('ER20 what y = a·a gave y: y/a has one error of a, as long as a is what it was', () => {
  const v: Record<string, string> = { a: '(12 m)±(1 m)', w: '144±24 m^2' }; let known = true;
  useDefined(() => Object.keys(v), () => false, () => null, (n) => v[n] || null); useMade((n) => (known && n === 'w' ? 'a·a' : ''));
  try {
    assert.equal(onceEach('w/a'), '(((((12*m)+err1*(1*m)))*(((12*m)+err1*(1*m))))/(((12*m)+err1*(1*m)))) where err1 = (0±1)'); known = false;
    assert.match(onceEach('w/a'), /err2/);
    assert.deepEqual(madeBy('w = a·a'), { body: 'a·a', uses: ['a'] });
    for (const t of ['w := a·a', 'w = 5±1', 'w = ans·a', 'w = a·#1', 'w = rand()·a', 'a = a·2', 'a·a', 'w > a']) assert.equal(madeBy(t), null, t);
  } finally { useDefined(null); useMade(null); }
});
test('ER21 stdev, det and others of values with an error are worked out once a little to each side of each', () => {
  assert.equal(onceEach('det([1±0.1, 2; 3, 4])'), 'uncertainty(det([(1), 2; 3, 4]), (sqrt(((det([((1)+1E-5*(0.1)), 2; 3, 4]))-(det([((1)-1E-5*(0.1)), 2; 3, 4])))^2))/2E-5, 0)');
  assert.match(onceEach('stdev(5±0.1, 6±0.2, 7) to %'), /^uncertainty\(stdev\(\(5\), \(6\), 7\), .*, 0\) to %$/); assert.match(onceEach('x = stdev(5±2%, 6)'), /^x = uncertainty\(stdev\(\(5\), 6\), /);
  assert.match(onceEach('[stdev(5±0.1, 6), 5±0.1]'), /^\[uncertainty\(.*, 0\), uncertainty\(\(5\), /); assert.match(onceEach('stdev(x, 6, 7) where x = (5±0.1)'), /^uncertainty\(stdev\(\(+5\)+, 6, 7\), [^w]*, 0\)$/);
  assert.match(onceEach('det([1±0.1, i; 3, 4])'), /\+i\*sqrt\(im\(/);
  for (const t of ['stdev(5, 6, 7)', 'sin(5±0.1)', 'mean(5±0.1, 6)', 'stdev(5±0.1, x) = 3']) assert.doesNotMatch(onceEach(t), /1E-5/, t);
  assert.equal(isWide('stdev(5±0.1, 6)', true), false); assert.equal(isWide('(stdev(5±0.1, x)) = 3', false), true); assert.equal(isWide('integrate((3±0.1)*x, 1, 2±0.1)', false), true); assert.equal(isWide('integrate(x^2, 1±0.1, 2±0.1)', false), false);
});
test('ER22 |list| is of each element', () => {
  assert.doesNotMatch(onceEach('abs([3±0.1, 4±0.2])'), /sqrt/); assert.match(onceEach('abs((5±1)-(6±1))'), /^\(sqrt\(re/);
});
test('UN1 hours (3), mins (m), with a space: times, as cm (3)', () => {
  assert.equal(sent('mins (m)'), 'min*(m)'); assert.equal(sent('5 mins (2)'), '5*min*(2)'); assert.equal(sent('lbs (3)'), 'lb*(3)'); assert.equal(sent('hours (3)'), 'hours*(3)'); assert.equal(sent('mins = 3'), 'mins = 3');
  for (const w of ['hours', 'mins', 'lbs', 'dollars', 'minutes']) assert.equal(unitWord(w), true, w); for (const w of ['foo', 'eigenvalues', 'x']) assert.equal(unitWord(w), false, w);
  assert.equal(notices('mins (3, 4)')!.calls.get('mins'), true); assert.equal(notices('mins (3)')!.calls.get('mins'), false);
});
test('MU-6 (MUTANTS-65) a width is the page\'s own by its form from 14 digits on, and not wider than one of the last place; what is settled keeps fewer than 10 digits as they are', () => {
  for (const [t, own] of [['1.2345678901234±5E-13', true], ['12345678901234±5E0', true], ['12345678901234E3±5E3', true], ['1.2345678901234E5±5E-8', true], ['0.12345678901234±5E-14', true],
    ['1.234567890123±5E-13', false], ['1.2345678901234±5E-12', false], ['1234567890123.4±5E0', false], ['1234567890123456±5E2', false], ['1.2345678901234E5±5E-7', false], ['0.1234567890123±5E-14', false]] as const) assert.equal(withoutGiven(t), own ? t.slice(0, t.indexOf('±')) : t, t);
  const sent = '1.4142135623731±5E-14*3';
  for (const [r, want] of [['3±0.3 + 1.234567890±0.000000001', '3±0.3 + 1.234567890±0.000000001'], ['3±0.3 + 1.2345678901±0.0000000001', '3±0.3 + 1.23456789']] as const) assert.equal(thinSettled({ result: r }, sent).result, want, r);
});
