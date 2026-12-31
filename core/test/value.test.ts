// core/src/value.ts (refactor/kept-values-221): what a line of the history gives the next calculation. The functions are those of page/app/0120 of
// 2.2.0 and 2.2.1, moved: the texts are the same, only the types were added.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasOwnSpread } from '../src/engine.ts';
import { moneyShown, moneyBare, moneySpread, moneyLong, shownForm, withoutWidth, nearShown, moneyPlain, otherMoney, widthLost, ownSpread, typedSpread, firstPart, wrapValue, legacyInsertText, approxDecimal, wideDec, insertText, halfUlp, applyUnc, decParts, sigDigits, roundSig, decAgree, decNoEndZeros, ofRow, measured, measuredText, answered, replied, asksFar, forEngine, toItem, ofItem, truthOf, plainAnswer, shownDecimal, decOf, turned, isTurned, inUnit, unitBy, forUnit, solutions, inputKept } from '../src/value.ts';

test('VA1 half a unit of the last digit', () => {
  for (const [a, b] of [['0.78343051', '5E-9'], ['12', '5E-1'], ['1.25E7', '5E4'], ['−1.5E−3', '5E-5'], ['0', '0'], ['0.000', '0'], ['0E5', '0'], ['3/7', ''], ['1.13000000000000', '5E-15'], ['1E+4', '5E3']] as const) assert.equal(halfUlp(a), b, a);
});
test('VA2 the approximate decimals of an expression with their width', () => {
  assert.equal(applyUnc('1.414 + 1', ['1.414']), '(1.414±5E-4) + 1');
  assert.equal(applyUnc('−2.5 × x', ['−2.5']), '−(2.5±5E-2) × x');
  assert.equal(applyUnc('1.13 + 11.13 + 1.131 + x1.13 + 1.13E5', ['1.13000000000000']), '(1.13±5E-15) + 11.13 + 1.131 + x1.13 + 1.13E5');
  assert.equal(applyUnc('1.23E+4 × 2', ['1.23E+4']), '(1.23E+4±5E1) × 2');
  assert.equal(applyUnc('(1.13±5E-3) + 1.13 ± 2', ['1.13']), '(1.13±5E-3) + 1.13 ± 2'); // (has one already)
  assert.equal(applyUnc('1.5 + 1.50', ['1.50']), '(1.5±5E-3) + (1.5±5E-3)');
  // (NG-324: what one of them has got is not read again for the next, and the digits of an exponent are none of them)
  assert.equal(applyUnc('0.814920390890472i / (16 s²)', ['0.814920390890472', '16.0000000000000']), '(0.814920390890472±5E-16)i / ((16±5E-14) s²)');
  assert.equal(applyUnc('16 + 0.814920390890472', ['16.0000000000000', '0.814920390890472']), '(16±5E-14) + (0.814920390890472±5E-16)');
  assert.equal(applyUnc('2.5E-16 + 16 + 1E16', ['16.0']), '2.5E-16 + (16±5E-2) + 1E16');
  for (const u of [undefined, [], ['x'], [null], 'abc']) assert.equal(applyUnc('1.5', u), '1.5');
});
test('VA3 one term', () => {
  for (const t of ['5', '−1.5E−3', 'x_1', 'π', '[1 2; 3 4]', '"a b"', 'sqrt(2)', 'ln(sin(1 rad))', '1E30']) assert.equal(wrapValue(t), t);
  for (const t of ['3/7', 'sin(1) + cos(1)', '2 m', 'f(1)(2)', '1.5E+3']) assert.equal(wrapValue(t), '(' + t + ')');
  assert.equal(firstPart('π² − 4 ≈ 5.87'), 'π² − 4'); assert.equal(firstPart('1/2 = 0.5'), '1/2'); assert.equal(firstPart(''), '');
});
test('VA4 what a line gives', () => {
  assert.equal(insertText({ input: '7/3', result: '2 + 1/3 ≈ 2.33' }), '(7/3)'); assert.equal(insertText({ input: "2'k' + 1", result: '' }), '(2\\k + 1)');
  assert.equal(insertText({ input: '1.13000000000000', approx: true, result: '1.13' }), '1.13'); assert.equal(insertText({ input: '1.130', approx: false, result: '1.13' }), '1.130');
  for (const no of [{ big: true }, { cut: true }, { tool: 'x', input: undefined }]) assert.equal(insertText({ input: '5', result: '5', ...no }), null);
  assert.equal(insertText({ tool: 'logic', input: '1', result: '1 (true)' }), '1'); // (the number of a line of a tool, NG-735)
  assert.equal(insertText({ input: 'ans + 1', result: 'ans + 1 ≈ 2.414' }), '2.414'); assert.equal(insertText({ input: 'ans', result: 'ans' }), null);
});
test('VA5 a line with its displayed text only', () => {
  for (const [h, w] of [[{ result: '0xFF 00' }, '0xFF00'], [{ result: '−1010 1010', base: 2 }, '(−0b10101010)'], [{ result: '17', base: 8 }, '(0o17)'], [{ result: 'XVI', base: -1 }, null], [{ result: 'FF.8', base: '16' }, '(0xFF.8)'],
    [{ result: 'x = 2', cmp: true }, '2'], [{ result: 'x = 2 or x = −2', cmp: true }, null], [{ result: 'true', cmp: true }, null], [{ result: '1/3 ≈ 0.333' }, '(1/3)'], [{ result: '1\u202f234.5', base: 10 }, '1234.5'], [{ result: '' }, null]] as const) assert.equal(legacyInsertText(h), w, JSON.stringify(h));
});
test('VA6 the decimal of an approximate value', () => {
  assert.equal(approxDecimal('0.78', true), '0.78'); assert.equal(approxDecimal('(-1\u202f234.5)', true), '−1234.5'); assert.equal(approxDecimal('0.78', false), '');
  for (const t of ['3/7', '√(2)', '1.13 m', '', null, undefined]) assert.equal(approxDecimal(t, true), '', String(t));
  assert.equal(wideDec({ input: '1.1300', approx: true }), '1.1300');
  for (const no of [{ approx: false }, { shownRound: true }, { big: true }, { cut: true }, { tool: 'x' }, { input: '' }, { input: 5 }]) assert.equal(wideDec({ input: '1.1300', approx: true, ...no }), '');
});
test('VA7 decimals as whole numbers', () => {
  assert.deepEqual(decParts('1.25E7'), { d: 125n, x: 5, e: '7' }); assert.deepEqual(decParts('−0.50'), { d: -50n, x: -2, e: undefined }); assert.equal(decParts('x'), null); assert.equal(decParts(null), null);
  for (const [t, n] of [['0.7834305107', 10], ['1.25E7', 3], ['120', 3], ['0.000', 1], ['x', 0], ['1.130', 4], ['−12', 2]] as const) assert.equal(sigDigits(t), n, t);
  for (const [t, k, w, u] of [['1.23456', 3, '1.23', '1E-2'], ['−1.235', 3, '−1.24', '1E-2'], ['123456', 2, '120000', '1E4'], ['9.99E5', 2, '10.0E5', '1E4'], ['0.00012345', 2, '0.00012', '1E-5'], ['1.5', 5, '1.5', '5E-2'], ['x', 2, 'x', '']] as const) assert.deepEqual(roundSig(t, k), { text: w, ulp: u }, t);
  assert.ok(decAgree('1.13', '1.1349')); assert.ok(decAgree('1.63186960841805', '1.631869608418051348')); assert.ok(!decAgree('1.13', '1.15')); assert.ok(!decAgree('2.63186960841800', '2.6318696084180513')); assert.ok(!decAgree('x', '1')); assert.ok(!decAgree('1E5000', '1'));
  for (const [t, w] of [['1.500', '1.5'], ['1.000E3', '1E3'], ['120', '120'], ['5.0', '5']] as const) assert.equal(decNoEndZeros(t), w);
});

// ---- the value kept (NG-119)
const V = 'interval(0.3902418618635325715785998735924052, 0.3902418618642754878694368447639759)', INT = 'integrate(sqrt(sin(x^3)), 0, 1)';
test('VA8 the value of a line, of every version', () => {
  const k = ofRow({ input: '1.13000000000000', result: '1.13', approx: true, prec: 15, expr: 'exp(ln(1.13))' })!;
  assert.deepEqual(k, { text: '1.13', exact: false, near: ['1.13000000000000'], digits: 15, from: 'exp(ln(1.13))' });
  assert.deepEqual(ofRow({ input: '7/3', result: '7/3 ≈ 2.33', prec: 15 }), { text: '(7/3)', exact: true, near: [], digits: 15, from: '' });
  assert.equal(ofRow({ input: '√(2)', result: '1.414', approx: true })!.exact, true); // (an exact form shown ≈)
  assert.equal(ofRow({ input: '1648', result: '1600', approx: true, shownRound: true })!.exact, true);
  // (2.2.0: no list, the long decimal nobody typed; 1.x: the text shown only; too long to keep: the decimal shown; none)
  assert.deepEqual(ofRow({ input: '390.241861864 mm', result: '390.241861864 mm', approx: true, prec: 15, expr: INT + ' m' })!.near, ['390.241861864']);
  assert.deepEqual(ofRow({ result: '0.78343051', approx: true })!.near, ['0.78343051']);
  assert.deepEqual(ofRow({ result: '1.07150860718627', approx: true, big: true, prec: 15 }), { text: '1.07150860718627', exact: false, near: ['1.07150860718627'], digits: 15, from: '' });
  for (const h of [{ result: 'x', big: true }, { result: '5', cut: true }, { result: '5', tool: 'x' }, { result: '1A', base: 12, big: true }]) assert.equal(ofRow(h), null, JSON.stringify(h));
  assert.deepEqual(ofRow({ input: '1.13 m', approx: true, near: ['1.13000000000000', 'x', 5] })!.near, ['1.13000000000000']);
});
test('VA9 what a line keeps of an answer', () => {
  const h = { approx: true, prec: 15, expr: 'exp(ln(1.13))' }, one = 'interval(1.129999999999999999999999999999999, 1.130000000000000000000000000000001)';
  assert.deepEqual(answered('1.13', one, h), { input: '1.13000000000000' }); assert.deepEqual(answered('1.13 m', one + ' m', h), { input: '1.13 m', near: ['1.13000000000000'] });
  assert.deepEqual(answered('0.390241861864', V, h), { input: '0.390241861864' }); assert.deepEqual(answered('√(2)', 'interval(1.41, 1.42)', h), { input: '√(2)' });
  assert.deepEqual(answered('1.13', one, { ...h, approx: false }), { input: '1.13' }); assert.deepEqual(answered('1.13', '', h), { input: '1.13' });
  const line = { input: '0.390241861864', result: '0.390241861864', approx: true, prec: 15 };
  assert.deepEqual(answered('0.390241861864 + 1', 'interval(1.39024186186353, 1.39024186186428)', { ...h, expr: 'ans + 1' }, [line]), { input: '0.390241861864 + 1', near: ['0.390241861864'] });
  assert.deepEqual(answered('5 + 1.13', 'x', h, [{ input: '5', result: '5' }]), { input: '5 + 1.13' });
  // (a long decimal that is exact there: said so, or it would be taken for one the engine rounded)
  assert.deepEqual(answered('2.46913578024691 √(2) m', 'interval(3.49, 3.50) m', h), { input: '2.46913578024691 √(2) m', near: [] });
  assert.equal(ofRow({ ...h, input: '2.46913578024691 √(2) m', near: [] })!.exact, true);
  assert.deepEqual(replied('1.13', '4.2E−45', h), { input: '1.13000000000000' }); assert.deepEqual(replied('2.631869608418', '0.000000000000055', h), { input: '2.631869608418' });
  assert.deepEqual(replied('1.13', '', h), { input: '1.13' }); assert.deepEqual(replied('1.13', '0', { prec: 15 }), { input: '1.13' });
  assert.equal(asksFar('1.13', h), true); for (const [t, r] of [['1.13000000000000', h], ['1.13', { prec: 15 }], ['√(2)', h], ['1.13', { approx: true }]] as const) assert.equal(asksFar(t, r), false, t);
});
test('VA10 what the engine is given', () => {
  const k = ofRow({ input: '1.13000000000000', approx: true, prec: 15 })!;
  assert.deepEqual(forEngine(k, 15), { text: '1.13±5E-15', plain: '1.13', p: 15, low: false }); assert.equal(forEngine(k, 40).low, true);
  assert.deepEqual(forEngine(k, 40, '1.' + '13'.padEnd(44, '0')), { text: '1.13±5E-45', plain: '1.13', p: 15, low: false });
  assert.deepEqual(forEngine(ofRow({ input: '−1.234567890123456', approx: true })!, 2), { text: '−1.23456789012±1E-11', plain: '−1.23456789012', p: 16, low: false });
  assert.deepEqual(forEngine(ofRow({ input: '1.13 m + 2', approx: true, near: ['1.13000000000000'], prec: 15 })!, 40), { text: '((1.13±5E-15) m + 2)', plain: '(1.13 m + 2)', p: 15, low: true });
  assert.deepEqual(forEngine(ofRow({ input: '7/3', prec: 15 })!, 40), { text: '(7/3)', plain: '(7/3)', p: 15, low: false });
});
test('VA11 on the stack of RPN', () => {
  for (const h of [{ input: '1.13000000000000', approx: true, prec: 15 }, { input: '1.13 m', approx: true, near: ['1.13000000000000'], prec: 15 }, { input: '7/3', approx: false, prec: 15 }, { input: '√(2)', approx: true, prec: 15 }]) {
    const k = ofRow(h)!, it = toItem(k), back = ofItem(it.x, h.approx, it.w, 15);
    assert.deepEqual({ ...back, from: '' }, { ...k, from: '' }, h.input);
  }
  assert.deepEqual(ofItem('1.13', true, undefined, 0).near, ['1.13']); assert.deepEqual(ofItem('390.241861864 mm', true, undefined, 15).near, ['390.241861864']); assert.equal(ofItem('1.13', false, ['1.13'], 15).exact, true);
});
test('VA12 the decimal shown', () => {
  assert.equal(shownDecimal({ result: '√(2) ≈ 1.414\u202f213' }), '1.414213'); assert.equal(shownDecimal({ result: '1.5', base: '10' }), '1.5');
  for (const h of [{ result: '1.5', cut: true }, { result: '1.5', base: 16 }, { result: '1.5 m' }, {}]) assert.equal(shownDecimal(h), '');
});
test('VA13 a value known further than its digits say (NG-603)', () => {
  const row = { expr: '#2 + 2', result: '34.26896792032', approx: true, prec: 15, base: 10 }, f = answered('34.26896792032', 'interval(34.26896792032145, 34.26896792032155)', row), h = { ...row, ...f }, k = ofRow(h);
  assert.deepEqual(f, { input: '34.26896792032', near: ['34.26896792032~34.2689679203215±5E-14'] }); assert.ok(k); assert.equal(decOf(k.near[0]), '34.26896792032');
  assert.deepEqual(forEngine(k, 15), { text: '34.2689679203215±5E-14', plain: '34.2689679203215', p: 15, low: false }); assert.equal(forEngine(k, 40).low, true);
  assert.equal(forEngine(k, 40, '34.268967920321530821').text, '34.268967920321530821±5E-19'); assert.equal(insertText(h), '34.26896792032');
  const it = toItem(k); assert.deepEqual(it, { x: '34.26896792032', w: f.near }); assert.deepEqual(ofItem(it.x, true, it.w, 15).near, f.near);
  assert.equal(applyUnc('34.26896792032 × 2', f.near), '(34.2689679203215±5E-14) × 2'); assert.equal(applyUnc('-34.5 × 2', ['−34.5~−34.51±1E-3']), '-(34.51±1E-3) × 2');
  // the entry of another answer, or no entry at all: the decimal of the line
  assert.equal(forEngine(ofRow({ ...h, input: '35.26896792032' })!, 15).text, '35.26896792032±5E-12'); assert.equal(forEngine(ofRow({ ...h, near: ['34.26896792032~x'] })!, 15).text, '34.26896792032±5E-12');
});
test('NG-234 the ± of a value is written apart from how far an approximate decimal is right', () => {
  for (const [a, b] of [['4.5±2.3 m', 'uncertainty(4.5, 2.3, 0) m'], ['2.00±0.10 + 3.00±0.20i', 'uncertainty(2.00, 0.10, 0) + uncertainty(3.00, 0.20, 0)i'], ['1.5E−7±2E−9', 'uncertainty(1.5E−7, 2E−9, 0)']] as const) {
    assert.equal(ownSpread(a), b); assert.equal(typedSpread(b), a); assert.ok(hasOwnSpread(b) && !hasOwnSpread(a));
  }
  assert.equal(ownSpread('"4±1"'), '"4±1"'); assert.equal(ownSpread('1/3'), '1/3');
  const own = ofRow({ input: '4.5±2.3 m', result: '4.5±2.3 m', approx: true, expr: '4.5±2.3 m', prec: 15 })!, near = ofRow({ input: '1.13000000000000', result: '1.13', approx: true, expr: 'exp(ln(1.13))', prec: 15 })!;
  assert.equal(forEngine(own, 15).text, '(uncertainty(4.5, 2.3, 0) m)'); assert.equal(forEngine(near, 15).text, '1.13±5E-15');
});
test('VL-W 5 m ± 1 cm keeps its width where the exact form of the engine has none (NG-733)', () => {
  for (const [r, i, b, w] of [['5.000±0.010 m', '5.0 m', 10, true], ['2.00±0.10 kg', '2.00±0.10 kg', 10, false], ['1.13 m', '1.13 m', 10, false], ['5.000±0.010 m', '5.0 m', undefined, true], ['0x5.0±0x0.1', '5', 16, false]] as const) assert.equal(widthLost(r, i, b), w, r);
});
test('VL-M a width typed with ± is the value’s own (5 ± 0.1), one the page gives a decimal is not (NG-734)', () => {
  const m = (h: Parameters<typeof ofRow>[0]) => measured(ofRow(h)!);
  assert.deepEqual(m({ input: '5.00±0.10', result: '5.00±0.10', approx: true }), { text: '5.00±0.10', plain: '5.00', p: 0, low: false });
  assert.deepEqual(m({ result: '5.000±0.010 m', approx: true }), { text: '5.000±0.010 m', plain: '5.000 m', p: 0, low: false });
  assert.equal(m({ input: '0.78343051', result: '0.78343051', approx: true, prec: 8 }), null); assert.equal(m({ input: '7/3', result: '7/3' }), null);
  assert.deepEqual(['5.00±0.10', '15±3', '0.78343051±5E-9', '1.5', '34.2689679203215±5.5E-14'].map(measuredText), [true, true, false, false, false]);
});
test('KV-K what is kept: not a power of °F (NG-570), not the name of a decimal (NG-579); the ± of an approximate line is none of a name (NG-578)', () => {
  assert.equal(widthLost('66641.4225 K²', '5 °F²', 10), true); assert.equal(widthLost('5 °F', '5 °F', 10), false); assert.equal(widthLost('1500 A²', '15 abA²', 10), false);
  assert.deepEqual(shownForm('2 a ≈ 10.00±0.20', ''), { result: '10.00±0.20', approx: false });
  assert.deepEqual(shownForm('2 q ≈ 1.68', '1.682941969615793'), { result: '2 q ≈ 1.68', approx: true });
  assert.deepEqual(shownForm('√(2) ≈ 1.41', '√(2)'), { result: '√(2) ≈ 1.41', approx: false });
  assert.equal(withoutWidth('0.80751±5E-6 m'), '0.80751 m');
  // (MK-2)
  assert.deepEqual(['(5.81285627135378±5E-15) €/kg', '1.63186960841805±5E-15', '[(1.63186960841805±5E-15)  2]', '(1.63186960841805±5E-15) + 2i', '5.00±0.10', '1/3'].map(nearShown), ['5.81285627135378 €/kg', '1.63186960841805', '[1.63186960841805  2]', '1.63186960841805 + 2i', '', '']);
});
test('VA-BR4 an amount of a line in its own money, and a price shown in another (2.3.2, BR-4)', () => {
  assert.deepEqual(['((€*(5.60224089635854±5E-15)))', '(22.3750000252436±5E-14) (AWG)', 'CHF*(5.30196078431373±5E-15)', 'CHF (5.30196078431373±5E-15)', '€(87.88890841975±5E-12)', '((355.801714031464±5E-13)*¥)/lb', '(1.63186960841805±5E-15) + 1', '$(4.5±0.1)', '€(5.00±5E-3)'].map(moneyPlain),
    ['((€*5.60224089635854))', '22.3750000252436 (AWG)', 'CHF*5.30196078431373', 'CHF 5.30196078431373', '€87.88890841975', '((355.801714031464±5E-13)*¥)/lb', '(1.63186960841805±5E-15) + 1', '$(4.5±0.1)', '€(5.00±5E-3)']); // (the ± that a person typed stays)
  assert.deepEqual([['784.4 ¥/h', '5 $/h'], ['884.4 ¥/h', '5 $/h + 100 ¥/h'], ['784.4 ¥/h', 'ans × 2'], ['3000 ¥/h', '1000 ¥/h × 3'], ['3 L/h', '3 L/h'], ['784.4 ¥/h', '5 USD/h']].map(([a, t]) => otherMoney(a!, t!)), [true, true, true, false, false, true]);
});
test('VA-T true and false in the memory are 1 and 0', () => { assert.deepEqual(['true', 'false', 'x = 3', '1', undefined].map(truthOf), ['1', '0', '', '', '']); });
test('VA-P 0 for −0, and = for a number with all its digits: 1E400001 (2.3.0)', () => {
  const at = (e: string, a: string, x = true): string => { const r = plainAnswer(e, a, x); return (r.approx ? '≈ ' : '= ') + r.result; };
  assert.deepEqual([at('-1e-9', '−0'), at('1-1.001', '−0 m'), at('[-0.001, 1]', '[−0  1]'), at('x', '−0 + 2i'), at('x', '−0.5'), at('x', '−0.05 + 2i'), at('x', '3 − 0i')], ['≈ 0', '≈ 0 m', '≈ [0  1]', '≈ 0 + 2i', '≈ −0.5', '≈ −0.05 + 2i', '≈ 3 − 0i']);
  assert.deepEqual([at('1e400001', '1E400001'), at('10^400001', '1E400001'), at('12.50e400001', '1.25E400002'), at('1e400001+1', '1E400001'), at('1.23456789012345678e400001', '1.23456789012346E400001'), at('1.5e3', '1500', false)], ['= 1E400001', '= 1E400001', '= 1.25E400002', '≈ 1E400001', '≈ 1.23456789012346E400001', '= 1500']);
});
test('VA-P the minus of a number in base 16 stays: −0x4, not 0x4 (NG-168)', () => {
  for (const a of ['−0x4', '−0x0.8', '[−0x1  0xF]', '−0b101', '−04', '-0x4 m']) assert.equal(plainAnswer('x', a, false).result, a, a);
});
test('turned: a value kept as arctan(2) in degrees is 63.43 in radians too; turned again and back it is what it was (NG-172)', () => {
  assert.equal(turned('2 × arctan(2)', 'deg', 'rad'), '2 × (arctan(2) × 180 / π)');
  assert.equal(turned('(π × arctan(2)) / 180', 'deg', 'gra'), '(π × (arctan(2) × 9 / 10)) / 180');
  assert.equal(turned('[arctan(2)  3  arcsin(0.2)]²', 'rad', 'gra'), '[(arctan(2) × π / 200)  3  (arcsin(0.2) × π / 200)]²');
  assert.equal(turned('arctan(arcsin(0.3) + 1)²', 'gra', 'deg'), '(arctan((arcsin(0.3) × 10 / 9) + 1) × 10 / 9)²');
  for (const t of ['sin(20°)', 'arsinh(3)', '\\arctan', '5', '7/3 m', 'myarctan(2)']) assert.equal(turned(t, 'deg', 'rad'), t);
  for (const [a, b] of [['deg', 'deg'], ['', 'rad'], ['deg', '']] as const) assert.equal(turned('arctan(2)', a, b), 'arctan(2)');
  const units = ['rad', 'deg', 'gra'];
  for (const t of ['2 × arctan(2) + arcsin(arctan(0.3))', '(arccos(0.3))']) for (const a of units) for (const b of units) for (const c of units) {
    assert.equal(turned(turned(t, a, b), b, c), turned(t, a, c), a + b + c); assert.equal(turned(turned(turned(t, a, b), b, c), c, a), t, a + b + c + a);
  }
});
test('insertText in the unit of now, and in the one of a line worked out again (NG-172)', () => {
  const h = { input: 'arctan(2)', result: '63.434948822922', angle: 'deg', base: 10 };
  try {
    unitBy(() => 'rad');
    assert.equal(insertText(h), '(arctan(2) × 180 / π)'); assert.ok(isTurned(h)); assert.equal(inUnit('deg', () => insertText(h)), 'arctan(2)'); assert.equal(forUnit('3 arctan(2)', h), '3 (arctan(2) × 180 / π)');
    assert.throws(() => inUnit('deg', () => { throw Error('x'); })); assert.equal(insertText(h), '(arctan(2) × 180 / π)');
    assert.equal(insertText({ ...h, angle: undefined }), 'arctan(2)'); assert.ok(!isTurned({ ...h, angle: 'rad' })); assert.equal(inUnit('', () => insertText(h)), '(arctan(2) × 180 / π)');
  } finally { unitBy(() => ''); }
});
test('solutions: what is shown, where the text of the engine is an equation again (NG-171)', () => {
  assert.deepEqual(solutions('x ≈ 1.81159008298246 or x = 0', 'x = 0 or e^(3 − x) − x^2 = 0', 10, 15), { input: '[1.81159008298246  0]', near: ['1.81159008298246'] });
  assert.deepEqual(solutions('x ≈ −19.35', 'x⁵ = −17', undefined, 5), { input: '−19.35' }); assert.deepEqual(solutions('x = 2 or x = −3', 'x² = 4', 10, 15), { input: '[2  −3]' });
  for (const [r, i, b] of [['x ≈ 1.8', '1.8', 10], ['x ≈ −19.35', 'x⁵ = −17', 10], ['x ≈ 1.8 or y = 0', 'x = 0', 10], ['x > 2 or x < −2', 'x > 2 or x < −2', 10], ['x = 10', 'x = 0', 16], ['x = 0 or 2^x × x^2 = 1', 'x = 0 or 2^x × x^2 = 1', 10]] as const) assert.equal(solutions(r, i, b, 15), null, r);
  assert.equal(insertText({ input: 'x = 0 or 2^x × x^2 = 1', result: '', base: 10 }), null);
});
test('inputKept: an amount of money by a rate with every digit, moneyShown: as it is shown; a list in the order of the answer (MK-1, MK-3)', () => {
  // (until 2.3.1 the line kept what is shown, 6 digits at least: 5 ¥ to $ × 1000 was $31.8711 and 2 500 000 ¥ to $ and back ¥2,499,999)
  for (const [i, w] of [['$113.780000000000', '$113.78'], ['−€87.8889084197574', '−€87.8889084197574'], ['CHF 94.6400000000000', 'CHF 94.64'], ['₩154505.000000000', '₩154505'], ['€1318333626296361/5000000000000', '€263.666725259272'], ['$159355742296919/5000000000000000', '$0.0318711484593838']] as const) assert.equal(inputKept(i, i, true), w);
  for (const t of ['1.54829219575800 $/lb', '$100 + €3', '2.50', '3.14159265358979', '$5 × sin(1)', '1.50000000000000 m', '€5/7', '¥1500', '¥1568817/700']) assert.equal(inputKept(t, t, true), t, t);
  // (typed, and exact: the answer is in the money of the phone; every digit is kept, and there is no width)
  for (const [i, r] of [['€15241.5765279684', '¥2720621'], ['€12345.678', '¥2203704'], ['$1234567.891', '−$3'], ['€1.23456789', ''], ['€1.23456789', undefined]] as const) assert.equal(inputKept(i, r, true), i);
  assert.deepEqual(answered('€15241.5765279684', '', { result: '¥2720621', approx: true, prec: 15 } as never), { input: '€15241.5765279684' });
  // (another base, another notation, few digits: the same goes on; one that was typed is left as it is)
  for (const r of ['$ × 0x0.0829', '−$3.19E−2']) assert.equal(inputKept('$0.0318711484593800', r, true), '$0.03187114845938');
  assert.equal(inputKept('¥17850.0000000000', '¥1.785E4', true), '¥17850'); for (const r of ['¥ × 0x3039.AD9', '¥030071.53310550345', '¥12345.68']) assert.equal(inputKept('¥12345.6780', r, true), '¥12345.6780');
  assert.equal(inputKept('€87.888900', '€87.8889', true, 8), '€87.8889'); assert.equal(inputKept('€87.888900', '€87.8889', true, 15), '€87.888900'); assert.equal(inputKept('€87.8889084197500', '€87.8889', true, 0), '€87.88890841975');
  for (const t of ['$113.780000000000', '€1318333626296361/5000000000000']) assert.equal(inputKept(t, t, false), t);
  for (const [i, w] of [['−€87.8889084197574', '−€87.8889'], ['PEN 339.813006830086', 'PEN 339.813'], ['¥15688.1701529267', '¥15688.17'], ['€6727.29917384426', '€6727.2992'], ['¥193680.971611883', '¥193680.97'], ['¥1936810.97117244', '¥1936811'], ['€878889084.197574', '€878889084'],
    ['$0.0318711484593838', '$0.0319'], ['$0.0000637422969187676', '$0.0000637'], ['€0.878889084197574', '€0.8789'], ['€99999.9999999999', '€100000'], ['$113.78', '$113.78'], ['¥5000', '¥5000'], ['1.5 m', '1.5 m'], ['', '']] as const) assert.equal(moneyShown(i), w);
  assert.equal(moneySpread('(−¥3633.0263)±(¥2.321E−12)'), '−¥3633.0263±2.321E−12'); assert.equal(moneySpread('(¥5)±($1)'), '(¥5)±($1)'); assert.equal(moneySpread('4.5±2.3 m'), '4.5±2.3 m');
  for (const t of ['¥220368.96', '−$40.392', '$0.00000006375']) assert.deepEqual(answered(t, '', { result: t, approx: true, prec: 15 } as never), { input: t }, t);
  for (const [t, w] of [['11.3480052371202 (AWG) × 3', ['11.3480052371202']], ['(¥5923.22552293901) × 3', ['5923.22552293901']], ['(¥*5923.22552293901)*3', ['5923.22552293901']], ['(PEN*67.9286200653342)*3', ['67.9286200653342']], ['((€*(87.8889084197570±5E-14)))*1000', ['87.888908419757']], ['$0.0000123456 × 3', []], ['3.14159265358979 × ¥5', []], ['¥5923.2255 × 3', []]] as const) assert.deepEqual(moneyLong(t), w, t);
  assert.equal(moneyBare('€(87.8889084197574±5E-14)'), '€87.8889084197574'); assert.equal(moneyBare('1.63±5E-15'), '1.63±5E-15');
  assert.deepEqual(answered('€87.8889084197574', '', { result: '€87.8889', approx: true, prec: 15 } as never), { input: '€87.8889084197574', near: ['87.8889084197574'] });
  assert.equal(inputKept('[(2 − √(2))  (2 + √(2))  −1]', '[−1  0.585786437626905  3.4142135623731]', true), '[−1  (2 − √(2))  (2 + √(2))]');
});
test('Q-8 (2.4.0): the zeros at the end of the second number too, 5.1E3±0.50E1: as before, when they were found by a slow pattern', () => {
  for (const [t, want] of [['5.1E3±0.50E1', '5.1E3±0.5E1'], ['0.500', '0.5'], ['5.00', '5'], ['1.50E3', '1.5E3'], ['100', '100'], ['1.05', '1.05'], ['2.0E3±0.50E1', '2E3±0.50E1']] as const) assert.equal(decNoEndZeros(t), want, t);
});
test('an estimate of a tool is approximate for #n and M+, however few its digits are (ChatGPT 12-30, R05: 3.1364 of the Monte Carlo was exact)', () => {
  const row = { tool: 'prob', input: '3.1364', noans: true, approx: true, result: 'pi ≈ 3.1364' };
  assert.deepEqual([ofRow({ ...row, near: ['3.1364'] })?.exact, ofRow({ ...row, near: ['3.1364'] })?.near, ofRow(row)?.exact], [false, ['3.1364'], true]); // (0.5 of another tool, worked out as a decimal of the machine, is 0.5)
});
