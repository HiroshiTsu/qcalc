// core/src/answer.ts (fix/answer-forms-221, NG-42 to NG-44): what an answer of the engine says. The texts are those the engine gave (12-23).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { undone, withoutPolar, leftCall, answerForm, lastForm, fullInput, refusedExact, withConstant, kindOf, numberOf, ofNumber, ofReply, numberOr, textOf, textOr, cellsOf, came, firstForm, lastPlain, noted, isNote, truthOf, leftOut } from '../src/answer.ts';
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
  for (const t of ['cos(2)', 'tan(2)', 'gamma(1.2)', 'gamma(0.2)', 'zeta(3)', 'digamma(2)', '1 / sin(2)', '1 + cos(2)', 'sin(1E30)', 'mod(π, 2)', 'tan(1) / tan(90)', '2 × cos(π / 7)']) assert.equal(why(t, { exact: true }), '', t);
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
test('AN7 #n of a complex number in polar form has all the digits', () => {
  const v = 'interval(7.28996526325393279, 7.28996526325393281)*(1.00000*i*sin(interval(1.3635537176043104, 1.3635537176043106) rad)+cos(interval(1.3635537176043104, 1.3635537176043106) rad))';
  assert.equal(fullInput('7.2900(cos(1.3636 rad) + i × sin(1.3636 rad))', v), '7.28996526325393279(cos(1.3635537176043104 rad) + i × sin(1.3635537176043104 rad))');
  assert.equal(fullInput('7.2900(cos(−1.3636°) + i × sin(−1.3636°))', v.replace(/1\.36/g, '-1.36').replace(/rad/g, 'deg')), '7.28996526325393279(cos(−1.3635537176043104 °) + i × sin(−1.3635537176043104 °))');
  // (NG-95) an exact form with a decimal in it stays: a real cosine, and a polar number whose angle is the one typed
  for (const [t, w] of [['cos(1.7 rad)', 'interval(-0.12884449429552468, -0.12884449429552466)'], ['2 / cos(1.7 rad)', 'interval(-15.5, -15.4)'], ['cos(1.5°)^2', 'interval(0.99931, 0.99932)'],
    ['cos(1.7 rad) + i × sin(1.7 rad)', '1.000*i*sin(1.7000 rad)+cos(1.7000 rad)'], ['cos(1.5 rad) + 2 × sin(1.5 rad)', 'interval(2.06, 2.07)']] as const) assert.equal(fullInput(t, w), t);
  for (const t of ['√(π² + ln(2)²)(cos(arctan(π / ln(2)) × rad) + i × sin(arctan(π / ln(2)) × rad))', 'cos(2 rad)', '1.5 + 8i']) assert.equal(fullInput(t, v), t); // (the exact form is better)
  const t0 = Date.now(), d = '1.' + '0'.repeat(200000) + '1'; assert.ok(fullInput('cos(1.5 rad) + i × sin(1.5 rad)', 'interval(' + d + ', ' + d + ')*i*sin(interval(1, 2))').startsWith(d)); assert.ok(Date.now() - t0 < 500);
});
test('AN8 refused by "Always exact" only', () => {
  const err = (text: string): { messages: unknown } => ({ messages: [{ type: 'error', text }] });
  assert.equal(refusedExact(err('Argument 1, Non-negative value, in sqrtpi() must be a number >= 0.')), true);
  assert.equal(refusedExact(err('Argument 2, Rate (λ), in expinv() must be a number >= 0.')), true);
  assert.equal(refusedExact({ result: '2 × ans', messages: [] }), true); assert.equal(refusedExact({ result: 'transpose(x)' }), false);
  assert.equal(refusedExact(err('Unknown function')), false); assert.equal(refusedExact({}), false);
  assert.equal(why('mod(factorial2(4), e)', { exact: true }), ''); assert.equal(why('factorial2(4)'), 'none');
});
test('AN9 the constant of an antiderivative, not a digit C', () => {
  for (const t of ['Si(x) + C', 'x² / 2 + C', 'C + x', 'C − 2']) { assert.equal(withConstant(t), true, t); assert.equal(withConstant(t, 16), true, t); }
  for (const t of ['0x7B.C', '7B,C', 'C', '−C.C', '0xC']) assert.equal(withConstant(t, 16), false, t);
  assert.equal(withConstant('C'), true); assert.equal(withConstant('2.5'), false);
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
  const by = { number: (x: number): string => 'x' + x, novalue: (w: string): string => 'n' + w, absent: (w: string): string => 'a' + w }, all = { value: (a: { last: string }, form: boolean): string => a.last + form, none: (k: { kind: string }): string => k.kind, absent: (w: string): string => w };
  assert.deepEqual([ok('2'), ok('i'), null].map((r) => ofNumber(numberOf(kindOf(r as { ok: true })), by)), ['x2', 'ncomplex', 'alost']);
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
  assert.ok(noted(m, 'limit') && noted({ ok: true, messages: m }, 'dfact') && !noted(m, 'zero') && !noted(null, 'zero') && isNote(m[1], 'limit') && !isNote(null, 'limit'));
});
test('RK10 a comparison', () => { assert.deepEqual([ok('true'), ok('1'), ok('false'), ok('0'), ok('x > 1'), ok('true', { timeout: true }), null].map((r) => truthOf(r as { ok: true })), [true, true, false, false, null, null, null]); });
