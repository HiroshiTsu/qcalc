// core/src/answer.ts (fix/answer-forms-221, NG-42 to NG-44): what an answer of the engine says. The texts are those the engine gave (12-23).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { doubleRoot, undone, withoutPolar, leftCall, answerForm, lastForm, refusedExact, noCoulombs, constantKept, withConstant, kindOf, numberOf, ofReply, numberOr, textOf, textOr, cellsOf, came, firstForm, lastPlain, noted, isNote, truthOf, leftOut, withoutAns, pastedNumber, pastedAnswer } from '../src/answer.ts';
import { basePoint } from '../src/lex.ts';
const why = (t: string, o?: { exact?: boolean; angle?: string }): string => undone(t, o).why;

test('AN1 a complex number in polar form is an answer (NG-42)', () => {
  for (const t of ['5(cos(arctan(4/3)) + i × sin(arctan(4/3))) ≈ 5(cos(0.927295218001612) + i × sin(0.927295218001612))', '2(cos(90) + i × sin(90))', 'cos(60) + i × sin(60) ≈ 1(cos(60) + i × sin(60))',
    '[√(2)(cos(45) + i × sin(45))  2] ≈ [1.4142135623731(cos(45) + i × sin(45))  2]', '3(cos(1.5708) + i × sin(1.5708))']) assert.equal(why(t), '', t);
  assert.equal(withoutPolar('2(cos(a) + i × sin(b))'), '2(cos(a) + i × sin(b))'); // (two angles: not a polar form)
  assert.equal(withoutPolar('arccos(1) + i × sin(1)'), 'arccos(1) + i × sin(1)');
  assert.equal(why('(cos(90) + i × sin(90)) + gamma(−1)'), 'pole');
  assert.equal(why('cos(2)'), 'none');
});
test('AN2 "Always exact": what has a value is the answer (NG-43)', () => {
  for (const t of ['cos(2)', 'tan(2)', 'gamma(1.2)', 'gamma(0.2)', 'zeta(3)', 'digamma(2)', '1 / sin(2)', '1 + cos(2)', 'sin(1E30)', 'mod(π, 2)', 'rem(1E30π, π)', '1 + mod(1E30π, π)', 'zeta(1E30)', 'tan(1) / tan(90)', '2 × cos(π / 7)']) assert.equal(why(t, { exact: true }), '', t);
  // (NG-456) beside an unknown the sine of 1 is a number, not something left; a point without a value stays one
  for (const t of ['cos(1) − sin(1)(x − 1) − (cos(1)(x − 1)²) / 2 + O((x − 1)³)', 'tan(1) + (1 + tan(1)²)(x − 1) + O((x − 1)²)', 'sin(2) × x + C']) assert.equal(why(t), '', t);
  for (const [t, w] of [['tan(0.5π) + x', 'pole'], ['sin(1)', 'none'], ['tan(1)', 'pole'], ['sin(1E30) × x', 'large']] as const) assert.equal(why(t), w, t);
  for (const [t, w, name] of [['tan(0.5π)', 'pole', 'tan'], ['tan(π / 2)', 'pole', 'tan'], ['tan((3π) / 2)', 'pole', 'tan'], ['zeta(1)', 'pole', 'zeta'], ['gamma(−1)', 'pole', 'gamma'], ['digamma(0)', 'pole', 'digamma'], ['mod(7, 0)', 'zero', undefined],
    ['factorial(−2)', 'negfact', undefined], ['factorial(100000000000)', 'large', undefined], ['cos(2) + zeta(1)', 'pole', 'zeta'], ['0⁰', 'zeropow', undefined], ['∞ − ∞', 'notdefined', undefined], ['∫(x^x, 0, 1)', 'integral', undefined]] as const) {
    const u = undone(t, { exact: true }); assert.equal(u.why, w, t); assert.equal(u.name, name, t);
  }
  assert.equal(why('tan(90)', { exact: true, angle: 'deg' }), 'pole'); assert.equal(why('tan(0.5π)', { exact: true, angle: 'deg' }), ''); assert.equal(why('tan(100)', { exact: true, angle: 'gra' }), 'pole');
});
test('AN3 the other settings as before', () => {
  for (const [t, w] of [['tan(π / 2) ≈ tan(1.5707963267949)', 'pole'], ['gamma(−1)', 'pole'], ['zeta(3)', 'none'], ['gamma(1.2)', 'large'], ['−0.416146836547142', ''], ['sin(1E30) ≈ −0.0901169019121381', ''], ['2 × 5!', 'large'], ['∑(1/x)', ''], ['Σ(1/x, 1, ∞)', 'sum'],
    ['limit(sin(1/x), 0)', 'limit'], ['[1  2] + [1  2  3]', 'sizes'], ['1 / sin(2) ≈ 1.09975017029462', '']] as const) assert.equal(why(t), w, t);
});
test('AN4 a function of the calculus still there', () => {
  for (const t of ['integrate(x^x)', '∫(x^x, 0, 1)', 'diff(f(x), x)', '2 × limit(x, 0)', 'Σ(x, 1, n)', 'dsolve(y)', '3solve(x)']) assert.equal(leftCall(t), !/^3/.test(t), t);
  for (const t of ['sin(x)', 'different(x)', 'x² + C', '']) assert.equal(leftCall(t), false, t);
  assert.equal(lastForm('a = b ≈ c'), 'c');
});
test('AN5 a complex number read again is the same (NG-44)', () => {
  for (const [a, b] of [['1 cis (−5/6) × π', '1 cis ((−5/6) × π)'], ['2 cis (π / 2) ≈ 2 cis 1.5708', '2 cis (π / 2) ≈ 2 cis 1.5708'], ['5.5242 × cos(2.0355) + 5.5242i × sin(2.0355)', '5.5242(cos(2.0355) + i × sin(2.0355))'],
    ['5 × cos(2) + 4i × sin(2)', '5 × cos(2) + 4i × sin(2)'], ['(0 + 0i)(cos(0.0032±(√(1.24E−87 × δ(6E−45i)))', '0'], ['0 cis 1.57±δ(2)', '0'], ['δ(x)', 'δ(x)'], ['cos(2)', 'cos(2)']] as const) assert.equal(answerForm(a), b, a);
});
test('AN6 the point of an answer in base 11 to 36 (NG-41)', () => {
  const at = (t: string, base = true): boolean => basePoint(t, t.indexOf('.'), base);
  for (const t of ['0.A972', '4.B', '−0.WE', '1A.B3', '[0.A  1]']) { assert.equal(at(t), true, t); assert.equal(at(t, false), true, t); }
  assert.equal(at('B.A'), true); assert.equal(at('B.A', false), false);
  for (const t of ['0.5', 'U.S', 'a1.B', 'x.A', '1.a']) assert.equal(at(t, false), false, t);
  const t0 = Date.now(); assert.equal(at('1'.repeat(200000) + '.A'), false || at('1'.repeat(500) + '.A')); assert.ok(Date.now() - t0 < 500);
});
// (AN7, all the digits of a number in polar form: since refactor/answer-text-221 the engine writes the text that is read again as a + bi, with all of them; fullInput, which made
// them of the value, did nothing in 1,386 answers and was taken out: tests/reading/answer-text.cjs, tests/ui/test-answerforms221.js)
test('AN8 refused by "Always exact" only', () => {
  const err = (text: string): { messages: unknown } => ({ messages: [{ type: 'error', text }] });
  assert.equal(refusedExact(err('Argument 1, Non-negative value, in sqrtpi() must be a number >= 0.')), true);
  assert.equal(refusedExact(err('Argument 2, Rate (λ), in expinv() must be a number >= 0.')), true);
  assert.equal(refusedExact({ result: '2 × ans', messages: [] }), true); assert.equal(refusedExact({ result: 'transpose(x)' }), false);
  for (const t of ['(3 (0.0872664625997165) rad)±(1.5E−16 rad)', '(3 (0.946083070367183) + √(2))±1.5E−15']) assert.equal(refusedExact({ result: t }), true, t);
  for (const t of ['15.0±0.3', '(x + 1)±0.5', '(1.5)±0.1', 'sin(0.946083070367183)', '(0.946083070367183)']) assert.equal(refusedExact({ result: t }), false, t);
  assert.equal(refusedExact({ result: '((56794887 × nounit(R_∞ / electron_u)) / (4.2827494E48α²)) kg' }), true); assert.equal(refusedExact({ result: '3 R_∞ × π' }), false);
  assert.equal(refusedExact(err('Unknown function')), false); assert.equal(refusedExact({}), false);
  assert.equal(why('mod(factorial2(4), e)', { exact: true }), ''); assert.equal(why('factorial2(4)'), 'none');
});
test('AN9 the constant of an antiderivative, not a digit C', () => {
  for (const t of ['Si(x) + C', 'x² / 2 + C', 'C + x', 'C − 2']) { assert.equal(withConstant(t), true, t); assert.equal(withConstant(t, 16), true, t); }
  for (const t of ['0x7B.C', '7B,C', 'C', '−C.C', '0xC']) assert.equal(withConstant(t, 16), false, t);
  assert.equal(withConstant('C'), true); assert.equal(withConstant('2.5'), false);
  // (NG-721: ∫₀² (3 C) x dx = 6 C is an answer in coulombs)
  for (const t of ['6 C', '−1.5 C', '≈ 1.2 C', '6\u202fC', '5 J/C', '2 m·C']) assert.equal(withConstant(t), false, t);
  for (const t of ['x × C', '2.7^x × C', '6 C + C', '5 + C', '−C']) assert.equal(withConstant(t), true, t);
  for (const [t, e] of [['x² + C', 'x² + \\C'], ['2.25x² + 3C', '2.25x² + 3\\C'], ['C / 3 − cos(x)', '\\C / 3 − cos(x)'], ['x³ / 6 + Cx + C', 'x³ / 6 + \\Cx + \\C'], ['e^x × C', 'e^x × \\C'], ['x²yz / 2 + Cyz + Cz', 'x²yz / 2 + \\Cyz + \\Cz'], ['24 C', '24 C'], ['6 J/C', '6 J/C'], ['3 m·C', '3 m·C'], ['20 °C', '20 °C'], ["3'C'", "3'C'"], ['Ci(x) + Cu', 'Ci(x) + Cu'], ['5 C/m²', '5 C/m²']] as const) assert.equal(constantKept(t), e, t);
  assert.equal(noCoulombs('5 C/m² + 3x C + 2C + C'), '5 1/m² + 3x C + 2C + C');
});
test('AN10 a real number in polar form is the number', () => {
  for (const [a, b] of [['(cos(0) + i × sin(0)) × gamma(1.2)', 'gamma(1.2)'], ['2 × sqrtpi(π)(cos(0) + i × sin(0)) ≈ 6.28', '2 × sqrtpi(π) ≈ 6.28'], ['1 / (cos(0) + i × sin(0))', '1 / (cos(0) + i × sin(0))'], ['ln(cos(0) + i × sin(0))', 'ln(cos(0) + i × sin(0))']] as const) assert.equal(answerForm(a), b, a);
});

// ---- the kinds of a reply (2.2.1, refactor/reply-kinds-221, R5 and R6). The texts and the messages are those the engine gave (12-23)
const ok = (result: string, more: object = {}): object => ({ ok: true, result, messages: [], ...more });
const kind = (r: object | null, want?: number): string => { const k = kindOf(r as Parameters<typeof kindOf>[0], want); return k.kind + ('why' in k ? ' ' + k.why : ''); };
const num = (r: object | null): string => { const n = numberOf(kindOf(r as Parameters<typeof kindOf>[0])); return n.kind === 'number' ? String(n.x) : n.kind + ' ' + n.why; };

test('RK1 a value, and an expression with letters', () => {
  for (const t of ['5000 m', '288/5 = 57 + 3/5 = 57.6', '[1  2]', 'true', '26.85 °C', '"2026-11-19"', '1 − i', '+∞', '1E309', 'π', '√(2) ≈ 1.4142135623731', '1.381616326919808 YC·m⁵', '4.7 GA·B']) assert.equal(kind(ok(t)), 'value', t);
  // (NG-720: the coulombs are a unit, not the constant)
  for (const t of ['24 C', '−3 C', '1.2E−4 C', '24\u202fC', '6 J/C', '3 C·m', '3 m·C', '5 C/m²', '10 C²', '[(1 C)  (2 C)]', '1.4142135623731 C', '20 °C']) assert.equal(kind(ok(t)), 'value', t);
  for (const t of ['x² + C', 'C', '2C', '2.718^x × C', '−1 / (x + C)', '5 + C', '3x C + C', 'C + 1', '1 / C']) assert.equal(kind(ok(t)), 'form', t);
  for (const t of ['2x + 1', '−x²', 'sin(x)²', '[x  −1; 1  2]', 'x² + C', 'x = 3', '1 + ln(x)', '2\\t + 1', '"rate" + 1', '256 − x']) assert.equal(kind(ok(t)), 'form', t);
  const k = kindOf(ok('288/5 = 57 + 3/5 ≈ 57.6', { approx: true }) as { ok: true });
  assert.deepEqual(k, { kind: 'value', text: '288/5 = 57 + 3/5 ≈ 57.6', first: '288/5', last: '57.6', approx: true, exact: true, numeric: false, byZero: false, notAt: [] });
  const n = kindOf(ok('0.7468', { approx: true, messages: [{ type: 'warning', text: 'Definite integral was approximated.' }, { type: 'warning', text: 'To avoid division by zero, the following must be true: x != 0 and x != 1/2.' }] }) as { ok: true });
  assert.ok(n.kind === 'value' && !n.exact && n.numeric); assert.deepEqual(n.kind === 'value' && n.notAt, ['0', '1/2']);
});
test('RK2 not worked out, no value, too large: three things', () => {
  for (const [t, w] of [['integrate(x^x, 0, 1)', 'left integral'], ['∫(x^x, 0, 1) ≈ ∫(x^x, 0, 1)', 'left integral'], ['limit(sin(1 / x), 0)', 'left limit'], ['Σ(1 / k, 1, ∞)', 'left sum'], ['solve(x^5 + x = 1)', 'left none'], ['zeta(3)', 'left none'], ['√([1  2; 3  4])', 'left matpower'],
    ['tan(π / 2) ≈ tan(1.5707963267949)', 'novalue pole'], ['gamma(−1)', 'novalue pole'], ['∞ − ∞', 'novalue notdefined'], ['0⁰', 'novalue zeropow'], ['factorial(−2)', 'novalue negfact'], ['[1  2] + [1  2  3]', 'novalue sizes'], ['', 'novalue empty'],
    ['factorial(100000000000)', 'large']] as const) assert.equal(kind(ok(t)), w, t);
  assert.equal(kind(ok('(1 / 0) A·B', { messages: [{ type: 'warning', text: 'Division by zero.' }] })), 'novalue zero');
  assert.equal(kind(ok('3^1000000000', { messages: [{ type: 'error', text: 'Floating point overflow' }] })), 'large');
  assert.equal(kind(ok('0', { messages: [{ type: 'warning', text: 'Floating point underflow' }] })), 'value');
  const e = kindOf({ ok: true, result: '3 fB·B', messages: [{ type: 'warning', text: 'w' }, { type: 'error', text: '"v" is not a valid variable/function/unit.' }] });
  assert.deepEqual(e, { kind: 'novalue', why: 'error', message: '"v" is not a valid variable/function/unit.' });
  // (how it was asked: "Always exact" keeps cos(2), its answer)
  assert.equal(kind(ok('cos(2)', { asked: { exact: true } })), 'value'); assert.equal(kind(ok('cos(2)')), 'left none');
  const p = kindOf(ok('gamma(−1)') as { ok: true }); assert.deepEqual(p, { kind: 'novalue', why: 'pole', call: 'gamma(−1)', name: 'gamma' });
});
test('RK3 no answer came is never "no value"', () => {
  for (const [r, w] of [[null, 'lost'], [{ ok: false, code: 'timeout', error: 'No reply' }, 'late'], [{ ok: false, timeout: true, restart: true, code: 'timeout' }, 'late'], [ok('', { timeout: true }), 'late'], [ok('12', { timeout: true }), 'late'],
    [{ ok: false, code: 'cancelled' }, 'stopped'], [{ ok: false, code: 'crash' }, 'stopped'], [{ ok: false, error: 'Not enough memory for the calculation', restart: true }, 'stopped'], [{ ok: false, code: 'engine', error: 'x' }, 'lost'],
    [{ ok: false, code: 'absent', error: 'giac' }, 'lost'], [{ ok: false, error: 'Cannot connect to the calculation engine' }, 'lost'], [ok('', { deferred: true }), 'later']] as const) { assert.equal(kind(r), 'absent ' + w); assert.equal(num(r), 'absent ' + w); }
  // (not sent, by the page, with its reason: no value, and asking again gives the same)
  for (const r of [{ ok: false, error: 'A value is missing', messages: [] }, { ok: false, code: 'ref', error: 'There is no answer for “#3” yet', messages: [] }, { ok: false, refused: true, error: 'Not drawn', messages: [] }, { ok: false, code: 'refused', error: 'giac' }]) assert.equal(kind(r), 'novalue refused');
});
test('RK4 the digits that are certain', () => {
  assert.equal(kind(ok('1.23±0.05'), 10), 'novalue unsure'); assert.equal(kind(ok('1.23±0.05')), 'value');
  const k = kindOf(ok('1.23456789012345±0.00000000000002') as { ok: true }, 10); assert.ok(k.kind === 'value' && !k.text.includes('±'), JSON.stringify(k));
});
test('RK5 the number, or why there is none', () => {
  for (const [t, w] of [['288/5 = 57 + 3/5 = 57.6', '57.6'], ['−8', '-8'], ['≈ 0.7390851332', '0.7390851332'], ['1.5E−7', '1.5e-7'], ['1 234.5', '1234.5'], ['x = 3', '3'], ['5000 m', 'novalue form'], ['1 − i', 'novalue complex'], ['2 cis 1.5708', 'novalue complex'], ['+∞', 'novalue notdefined'], ['1E309', 'novalue large'],
    ['2x + 1', 'novalue form'], ['[1  2]', 'novalue form'], ['gamma(−1)', 'novalue pole'], ['integrate(x^x, 0, 1)', 'novalue left'], ['factorial(1E12)', 'novalue large'], ['', 'novalue empty']] as const) assert.equal(num(ok(t)), w, t);
});
test('RK6 each kind has its way', () => {
  const all = {  value: (a: { last: string }, form: boolean): string => a.last + form, none: (k: { kind: string }): string => k.kind, absent: (w: string): string => w };
  assert.deepEqual([ok('2 = 4/2'), ok('x + 1'), ok('0⁰'), ok('factorial(1E12)'), ok('Σ(x)'), { ok: true, deferred: true }].map((r) => ofReply(kindOf(r as { ok: true }), all)), ['4/2false', 'x + 1true', 'novalue', 'large', 'left', 'later']);
});
test('RK7 with what stands for none, and what is done when no answer came', () => {
  const n = (r: object | null): string => String(numberOr(numberOf(kindOf(r as { ok: true })), 'none', (w) => 'no answer: ' + w)), s = (r: object | null): string => textOr(textOf(kindOf(r as { ok: true })), 'none', (w) => 'no answer: ' + w);
  assert.deepEqual([ok('2.5'), ok('i'), { ok: true, timeout: true }].map(n), ['2.5', 'none', 'no answer: late']);
  assert.deepEqual([ok('√(2) ≈ 1.41', { approx: true }), ok('2x + C'), ok('integrate(x^x)'), ok('gamma(−1)'), ok('factorial(1E12)'), null].map(s), ['√(2)', '2x + C', 'none', 'none', 'none', 'no answer: lost']);
});
test('RK8 the cells of a row: one without a value is no fault of the others', () => {
  assert.deepEqual(cellsOf(ok('[1.5  (1 / 0)  2i]', { messages: [{ type: 'warning', text: 'Division by zero.' }] }) as { ok: true }), { kind: 'cells', cells: ['1.5', '(1 / 0)', '2i'], error: false });
  assert.deepEqual(cellsOf(ok('[√(2)  1] ≈ [1.41  1]', { messages: [{ type: 'error', text: 'x' }] }) as { ok: true }), { kind: 'cells', cells: ['1.41', '1'], error: true });
  assert.deepEqual([ok('3'), ok('')].map((r) => cellsOf(r as { ok: true })), [{ kind: 'cells', cells: ['3'], error: false }, { kind: 'cells', cells: [], error: false }]);
  assert.deepEqual([null, ok('', { timeout: true })].map((r) => cellsOf(r as { ok: true })), [{ kind: 'absent', why: 'lost' }, { kind: 'absent', why: 'late' }]);
});
test('RK9 the forms of a text, whether one came, and what the messages are about', () => {
  assert.equal(firstForm('√(2) = x ≈ 1.41'), '√(2)'); assert.equal(lastPlain('≈ 1 234.5'), '1234.5'); assert.equal(lastPlain('4/3 = 1 + 1/3 ≈ 1.33'), '1.33');
  assert.deepEqual([ok('integrate(x^x)'), ok(''), null, ok('2', { timeout: true }), ok('2', { deferred: true }), { ok: false, result: '2' }].map((r) => came(r as { ok: true })), [true, false, false, false, false, false]);
  assert.deepEqual(['Misplaced operator(s) "*/" ignored', "Misplaced ')' ignored.", 'x'].map((text) => leftOut({ text })), ['*/', ')', null]);
  const m = [null, { type: 'warning', text: 'limit() is incomplete and unreliable.' }, { type: 'error', text: 'Argument 1 in factorial2() must be an integer.' }];
  // (NG-462) the solution of a differential equation for one x alone
  assert.ok(noted([{ text: 'The solution requires that x = 0.' }], 'onlyAt') && !noted([{ text: 'The solution requires that x != 0.' }], 'onlyAt'));
  assert.ok(noted(m, 'limit') && noted({ ok: true, messages: m }, 'dfact') && !noted(m, 'zero') && !noted(null, 'zero') && isNote(m[1], 'limit') && !isNote(null, 'limit'));
});
test('RK10 a comparison', () => { assert.deepEqual([ok('true'), ok('1'), ok('false'), ok('0'), ok('x > 1'), ok('true', { timeout: true }), null].map((r) => truthOf(r as { ok: true })), [true, true, false, false, null, null, null]); });
test('AN-C the constant that the engine has marked is left as it is, and the coulombs beside it (NG-576)', () => {
  for (const t of ["2x C + 'C'", "3'C'x + 5 C", 'x² + \\C + 2 C']) assert.equal(constantKept(t), t);
});
test('LB-2 an exact form that has ans in it is not given: ans + #1 with #1 = π (2.3.1)', () => {
  for (const [t, w] of [['π + ans ≈ 9.42477796076938', '9.42477796076938'], ['ans / π ≈ 2 m', '2 m'], ['[(π + ans)  2] ≈ [6.28  2]', '[6.28  2]'], ['1 + π / ans2 ≈ 3.86', '3.86'], ['x = π + ans ≈ 6.28', 'x = 6.28'],
    ['x = √(ans) ≈ 2 or x = −√(ans) ≈ −2', 'x = 2 or x = −2']]) assert.equal(withoutAns(t), w);
  for (const t of ['2π ≈ 6.28318530717959', 'π + ans', '"ans" ≈ 2', 'transpose(x) ≈ 2', 'ansα ≈ 2', '1/3 ≈ 0.333', 'x = √(2) ≈ 1.41', '5', '']) assert.equal(withoutAns(t), t);
});
test('EQ3 a double root found from both its sides is one solution; two that are close stay two', () => {
  assert.equal(doubleRoot('x ≈ 1.79176 or x ≈ 1.791759', 15), 'x ≈ 1.791759'); assert.equal(doubleRoot('x ≈ −0.49999 or x ≈ −0.499993', 15), 'x ≈ −0.499993');
  for (const t of ['x ≈ 1.41421356237309 or x ≈ 1.4142135623731', 'x ≈ 1.41 or x ≈ 1.41', 'x ≈ 1.79176 or x ≈ −1.791759', 'x ≈ 1.79 or x ≈ 1.85123', 'x = 2 or x = 3', 'x ≈ 1.79176', '5']) assert.equal(doubleRoot(t, 15), t);
});
test('AS-1 an answer in two forms pasted back is its exact form; a comparison, an equation and a definition stay what they are', () => {
  for (const [t, m, w] of [['27/32 = 0.84375', '.', '27/32'], ['27/32 = 0,84375', ',', '27/32'], ['1 + 27/64 = 1.421875', '.', '1 + 27/64'], ['−1 − 1/2 = −1.5', '.', '−1 − 1/2'], ['−17/500 = −0.034', '.', '−17/500'], ['12 345/2 = 6 172.5', '.', '12 345/2'], ['12,345/2 = 6,172.5', '.', '12,345/2'], ['12.345/2 = 6.172,5', ',', '12.345/2'], ['5/2 m = 2.5 m', '.', '5/2 m'],
    ['7/12 ≈ 0.583333333333333', '.', '7/12'], ['√(2) ≈ 1.4142135623731', '.', '√(2)'], ['π/2 ≈ 1,5707963267949', ',', 'π/2'], [' 5/2 = 2.5 \n', '.', '5/2']] as const) assert.equal(pastedAnswer(t, m), w, t);
  for (const t of ['x = 5', '1/2 = 0.6', '1/2 = 0.5 m', '5/2 m = 2.5 cm', '3 + 4 = 7', '6/3 = 2 = 2', '2x ≈ 3', 'x ≈ 0.785', '1/0 = 0', '27/32', '0.84375', '', '1/2 = x', 'a := 1/2', '1/2 = 0.5\n1/4 = 0.25', '−1 + 1/2 = 0.5']) assert.equal(pastedAnswer(t, '.'), null, t);
  assert.equal(pastedAnswer('1/8 = 0.125', ','), null); // (0.125 is 125 with a decimal comma)
});
test('AN12 a function outside its range that came back as it was typed is no answer (2.3.2, EQ-1)', () => {
  for (const [t, w] of [['root(−16, 4)', 'evenroot'], ['root(−5, 6) + 1', 'evenroot'], ['5^(1/4) × e^(1/4) × root(−1, 4) ≈ 1.92006584190108 × root(−1, 4)', 'evenroot'], ['erfinv(2)', 'pole'], ['arg(0)', 'pole'], ['bessely(3, 0)', 'pole'], ['binomial(−2, −3)', 'none'], ['even(2.5)', 'none'],
    ['1.77245385090552 − igamma(0.5, −2)', 'none'], ['root(−8, 3)', 'none']] as const) assert.equal(why(t), w, t);
  // "Always exact" keeps what has a value; beside an unknown it stays, as before
  for (const t of ['erfinv(0.5)', 'root(2, 3)', 'bessely(1, 2)', 'arg(3)', 'Li(2, 0.5)']) assert.equal(why(t, { exact: true }), '', t);
  for (const t of ['root(−16, 4)', 'erfinv(2)', 'arg(0)']) assert.notEqual(why(t, { exact: true }), '', t);
  for (const t of ['x + root(−16, 4)', 'root(x, 4)', '2 × ∛(5)', '√(2) ≈ 1.4142135623731']) assert.equal(why(t), '', t);
});

test('IP-1 one number pasted with its digits in groups is that number, not the values between its commas', () => {
  for (const [t, mark, want] of [['1,234.5', '.', '1234.5'], ['1,234', '.', '1234'], ['12,345,678\r\n', '.', '12345678'], ['¥1,234', '.', '¥1234'], ['$1,234.56', ',', '$1234,56'], ['−1,234', '.', '−1234'], ['1,234 km/h', '.', '1234 km/h'], ['1,234%', '.', '1234%'],
    ['1.234,5', '.', '1234.5'], ['EUR 1.234,50', '.', 'EUR 1234.50'], ['1 234,50 €', '.', '1234.50 €'], ['1’234.5', '.', '1234.5'], ["1'234'567", '.', '1234567']] as const) { assert.equal(pastedNumber(t, mark), want, t); assert.equal(pastedAnswer(t, mark), want, t); }
  for (const [t, mark] of [['1,2,3', '.'], ['1,23', '.'], ['1,234', ','], ['1.234', '.'], ['1.234', ','], ['1.234,5', ','], ['0,123', '.'], ['1,234 + 5', '.'], ['1,234,5', '.'], ['192.168.001', '.'], ['1 234.5', '.'], ['(1,234', '.'], ['5', '.'], ['', '.']] as const) assert.equal(pastedNumber(t, mark), null, t);
});
test('R12 (2.4.0): odd, even, whole, one and zero are told on the digits of a number, not as a double', () => {
  const why = (t: string): string => undone(t, { exact: true }).why, long = '1.' + '0'.repeat(1998) + '1', nines = '9'.repeat(1999);
  for (const [t, want] of [['root(−8, 9007199254740993)', ''], ['root(−8, 9007199254740992)', 'evenroot'], ['root(−8, ' + nines + '7)', ''], ['root(−8, ' + nines + '8)', 'evenroot'], ['root(−8, 1E30)', 'evenroot'], ['root(−8, 3)', ''], ['root(−8, 6 / 3)', 'evenroot'], ['root(−8, 6 / 2)', ''], ['root(−8, 2.5)', ''], ['root(8, 4)', ''],
    ['zeta(1)', 'pole'], ['zeta(1.0)', 'pole'], ['zeta(3 / 3)', 'pole'], ['zeta(10E−1)', 'pole'], ['zeta(1.0000000000000001)', ''], ['zeta(0.99999999999999999999)', ''], ['zeta(' + long + ')', ''], ['zeta(−1)', ''], ['zeta(2)', ''],
    ['beta(2, −1)', 'pole'], ['beta(2, −1.00000000000000000001)', ''], ['digamma(−3)', 'pole'], ['digamma(−3.00000000000000000001)', ''], ['digamma(−6 / 2)', 'pole'], ['digamma(−7 / 2)', ''],
    ['erfinv(1.0000000000000001)', 'pole'], ['erfinv(1)', ''], ['erfinv(0.5)', ''], ['erfinv(−3 / 2)', 'pole'], ['erfinv(−1000)', 'pole'], ['erfinv(1E−400)', ''], ['mod(5, 0)', 'zero'], ['mod(5, 1E−400)', ''], ['arg(0)', 'pole'], ['arg(1E−400)', '']] as const) assert.equal(why(t), want, t.slice(0, 60));
});
test('A14 (2.4.0): a tangent near a pole and not at it has a value', () => {
  for (const [t, angle, w] of [['tan(89.99999999)', 'deg', ''], ['tan(90)', 'deg', 'pole'], ['tan(270)', 'deg', 'pole'], ['tan(180)', 'deg', ''], ['cot(180)', 'deg', 'pole'], ['cot(90)', 'deg', ''], ['sec(−90)', 'deg', 'pole'], ['tan(99.9999999999)', 'gra', ''], ['tan(100)', 'gra', 'pole'], ['csc(200)', 'gra', 'pole'], ['tan(1.570796326)', 'rad', ''], ['tan(π / 2)', 'rad', 'pole'], ['tan(1.5707963267949)', 'rad', 'pole']] as const) assert.equal(undone(t, { exact: true, angle }).why, w, t + ' ' + angle);
});
