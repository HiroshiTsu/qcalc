// 2.6.0, fix/left-calc-260 (handoff/next-260/LEFT.md, L01 to L08): what was known and not mended yet
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { functionLine, meantBefore, neverChanges, unitsKept } from '../src/vars.ts';
import { ofRow, plainAnswer } from '../src/value.ts';
import { inShare } from '../src/answer.ts';
import { unitForNumber } from '../src/unitwhy.ts';
import { forEngine } from '../src/write.ts';
import { parse, type Tree } from '../src/tree.ts';
import { useDefined } from '../src/symbols.ts';

const withNames = (names: readonly string[], f: () => void): void => { useDefined(() => names); try { f(); } finally { useDefined(null); } };
const engine = (t: string): string => String(forEngine(parse(t) as Tree, { read: [], variable: [], large: false, infinite: false }));

test('LC-1 (L01) a big answer with a unit is a value: its expression, when nothing in it can change, else its decimal and its unit', () => {
  for (const t of ['1E100000 m', '1E100000', '3^200000 m', '2^(100000)', '5 km/h', '-2.5*10^9 kWh']) assert.ok(neverChanges(t), t);
  for (const t of ['5 USD', '€5', 'sin(3)', 'pi^2', 'x m', '5 yen', 'ans + 1']) assert.ok(!neverChanges(t), t);
  withNames(['m', 'a'], () => { for (const t of ['3^200000 m', 'a^200000']) assert.ok(!neverChanges(t), t); });
  const k = ofRow({ result: '1.78214867681232E95424 m', big: true, approx: true, base: 10, prec: 15 } as never)!;
  assert.equal(k.text, '(1.78214867681232E95424 m)'); assert.deepEqual([...k.near], ['1.78214867681232E95424']); assert.ok(!k.exact);
  for (const result of ['"a text"', '[1  2]', '1 h + 30 min', '5 kg + 3 m']) assert.equal(ofRow({ result, big: true, approx: true, base: 10 } as never), null, result);
  for (const [e, a, want] of [['1E100000 m', '1E100000 m', false], ['1E100000*m', '1E100000 m', false], ['3^200000 m', '1E100000 m', true], ['1E100000 km', '1E100000 m', true], ['1E100000', '1E100000', false]] as const) assert.equal(plainAnswer(e, a, true).approx, want, e);
});
test('LC-2 (L02) what a name meant before it was the user\'s: a unit or a constant that people know, not x, n, a', () => {
  for (const n of ['c', 'G']) assert.equal(meantBefore(n), 'constant', n);
  for (const n of ['m', 'h', 's', 'g', 'K', 'km', 'kg', 'USD', 'Ω']) assert.equal(meantBefore(n), 'unit', n);
  for (const n of ['x', 'y', 'z', 'n', 'a', 'b', 'd', 'i', 'rate', 'price', 'R1']) assert.equal(meantBefore(n), '', n);
});
test('LC-4 (L04) the solutions in per cent, each digit of them', () => {
  for (const [a, want] of [['x = 2 or x = −2', 'x = 200% or x = −200%'], ['(x > 1/8) = (x > 0.125)', 'x > 12.5%'], ['x = √(2) ≈ 1.4142135623731 or x = −√(2) ≈ −1.4142135623731', 'x ≈ 141.42135623731% or x ≈ −141.42135623731%'],
    ['x = 0', 'x = 0%'], ['x = 0.005', 'x = 0.5%'], ['x ≥ 0.1 and x ≤ 3', 'x ≥ 10% and x ≤ 300%'], ['x = 1/8 = 0.125', 'x = 12.5%'], ['x ≈ 12345678901234567890.123', 'x ≈ 1234567890123456789012.3%']] as const) assert.equal(inShare(a, '%'), want, a);
  assert.equal(inShare('x = 0.0125', '‰'), 'x = 12.5‰');
  for (const a of ['x > 300 cm', 'x = π', 'true', 'x = y', 'x = 1E20', '5']) assert.equal(inShare(a, '%'), '', a);
});
test('LC-5 (L05) a unit where only a number can be, and where it stands', () => {
  const at = (t: string): string => { const u = unitForNumber(parse(t) as Tree); return u ? u.of + '¦' + t.slice(u.a, u.b) : ''; };
  assert.deepEqual(['2^(1:30)', '2^(1:30 + 0:45)', '2^-1:30', 'ln(1:30)', '2^(1:30 h)', '2^(1:30 + 3 h)'].map(at), ['', '', '', '', '¦(1:30 h)', ''], 'a time is a number there');
  for (const [t, want] of [['2^kWh2', '¦kWh2'], ['2^kWh', '¦kWh'], ['2^(3 m)', '¦(3 m)'], ['1 + 3 × 2^(5 kg)', '¦(5 kg)'], ['(3 m)^(2 s)', '¦(2 s)'], ['sin(5 kg)', 'sin¦5 kg'], ['(5 m)!', '!¦(5 m)'], ['ln(5 m) + 1', 'ln¦5 m'], ['x^(5 kg)', '¦(5 kg)'], ['e^(-2 t)', '¦(-2 t)']]) assert.equal(at(t!), want, t);
  for (const t of ['2^3 m', '5 m^2', 'x^m', 'x^(3 m)', 'a^(2 t)', '(x + 1)^(2 m)', 'e^(3 s/2 s)', 'sin(30°)', 'sin(30 deg)', '2^(50%)', '10^(3 dB)', 'atan(3 m/4 m)', 'e^(i 30°)', 'sqrt(4 m^2)', 'max(3 m, 2 m)', '5!', 'x^n']) assert.equal(at(t), '', t);
  // (a letter that is a variable there is no unit: the t of a sum is no tonne; OD01 of test-owndefs221.js found it)
  for (const t of ['u(x) := sum(t! x, 1, 3, t)', 'sum(sin(2 t), 1, 3, t)', 'integrate(sin(3 s), 0, 1, s)', '∫ ln(2 s) ds', 'f(m) := sin(2 m)', 'f(m) := 2^(3 m)', 'laplace(sin(2 t), t, s)', 'diff(sin(3 h))', 'd/dt (sin(2 t))', 'limit(sin(2 h)/h, 0, h)', 'solve(sin(2 t) = 1, t)', 'sin(2 t) = 1',
    'sin(2 t) where t = 3', 'product(2^(3 m), 1, 2, m)', 'sin(t)', 'h!']) assert.equal(at(t), '', t);
  for (const [t, want] of [['sin(2 m)', 'sin¦2 m'], ['f(x) := x sin(2 m)', 'sin¦2 m'], ['sum(sin(5 kg) t, 1, 3, t)', 'sin¦5 kg'], ['abs(sin(2 m))', 'sin¦2 m']]) assert.equal(at(t!), want, t);
  // (a unit in the value of a name, of ans and of #n)
  const values: Record<string, string> = { w: '5 kg', r: '3', v: '30°', ans: '2 m', '#2': '[1 m  2 m]' }, of = (t: string): string => { const u = unitForNumber(parse(t) as Tree, (n) => (values[n] ? parse(values[n]!) : null)); return u ? u.of + '¦' + t.slice(u.a, u.b) : ''; };
  withNames(['w', 'r', 'v'], () => { for (const [t, want] of [['2^w', '¦w'], ['e^w', '¦w'], ['x^w', '¦w'], ['2^(w)', '¦(w)'], ['sin(w)', 'sin¦w'], ['2^ans', '¦ans'], ['ans!', '!¦ans'], ['2^r', ''], ['w^r', ''], ['sin(v)', ''], ['2^(w/w)', ''], ['2^#2', '']]) assert.equal(of(t!), want, t); });
});
// (2.6.0, the review of the 2nd of January: q(t) := sin(t), N(t) := 100 × 2^(−t/5), ∫ e^(−t) dt and d/dt sin 2t were all refused, t being the tonne; 2.5.1 works them out)
test('LC-10 the variable of a function, a sum, an integral or a derivative is no unit; a unit put in its place is one', () => {
  const at = (t: string): string => { const u = unitForNumber(parse(t) as Tree); return u ? u.of + '¦' + t.slice(u.a, u.b) : ''; };
  for (const t of ['q(t) := sin(t)', 'q(t):=sin(2 t)', 'N(t) := 100 × 2^(−t/5)', 'a(h) := 2^(h/2)', 'u(t) := e^(−t/2 s)', 's(m, s) := 2^m × ln(s)', 'integrate(e^(−t), t, 0, 1)', 'integrate(e^(−t), 0, 1, t)', 'sum(2^m, m, 1, 3)', 'diff(e^(2t), t)', 'diff(sin(2 t))', 'lim(2^h, h, 0)', 'solve(2^(t/2) = 8, t)',
    '2^t where t = 3', '2^(t/2) where t = 3', 'e^(−t/T) where t = 3 and T = 2', '2^x where x = 3 m/1 m', 'q(t) := 2^(t m)']) assert.equal(at(t), '', t);
  for (const [t, want] of [['2^(t/2)', '¦(t/2)'], ['q(x) := 2^(3 m) x', '¦(3 m)'], ['2^x where x = 3 m', '¦x'], ['sin(x) where x = 2 kg', 'sin¦x']] as const) assert.equal(at(t), want, t);
  const bodies: Record<string, { sig: string; expr: string }> = { g: { sig: 'g(x)', expr: '2^x' }, h2: { sig: 'h2(x)', expr: 'g(x) + 1' }, s1: { sig: 's1(t)', expr: 'sin(t)' }, r3: { sig: 'r3(a, b)', expr: 'a^b' }, q2: { sig: 'q2(x)', expr: 'x!' } };
  useDefined(() => Object.keys(bodies), (n) => n in bodies, (n) => (bodies[n] || null) as never, () => null);
  try {
    for (const [t, want] of [['g(3 m)', '¦g(3 m)'], ['g(4)', ''], ['g(3 m/1 m)', ''], ['1 + h2(2 s)', '¦h2(2 s)'], ['h2(5)', ''], ['s1(5 kg)', 'sin¦s1(5 kg)'], ['s1(30°)', ''], ['s1(2)', ''], ['r3(3 m, 2)', ''], ['r3(3 m, 2 m)', '¦r3(3 m, 2 m)'], ['q2(5 m)', '!¦q2(5 m)']] as const) assert.equal(at(t), want, t);
  } finally { useDefined(null); }
});
test('LC-6 (L06) 5 m is five metres, whatever names are the user\'s', () => {
  for (const [names, want] of [[['m'], '5 meter'], [['m', 'meter'], '5 meters'], [['m', 'meter', 'meters'], '5 metre'], [['m', 'meter', 'meters', 'metre', 'metres'], '5 (kilometer/1000)'],
    [['m', 'meter', 'meters', 'metre', 'metres', 'kilometer'], '5 (megameter/1000000)']] as const) withNames(names, () => assert.equal(unitsKept('5 m'), want, names.join()));
  withNames(['s', 'second', 'seconds'], () => assert.equal(unitsKept('9 m/s'), '9 m/(kilosecond/1000)'));
  withNames(['h', 'hour', 'hours'], () => assert.equal(unitsKept('2 h'), '2 hr'));
});
test('LC-9 an angle in an exponent is a number: e^(i 30°)', () => {
  for (const [t, want] of [['e^(i 30°)', 'e^(i*((30*deg)/rad))'], ['e^(30°)', 'e^((30*deg)/rad)'], ['2^((8° − 18′)/(1°))', '2^((((8*deg)/rad)-((18*arcmin)/rad))/(((1*deg)/rad)))'], ['e^(i 30°15′)', 'e^(i*(((30*deg)/rad)+((15*arcmin)/rad)))'], ['e^(i 100 gon)', 'e^(i*100*(gon/rad))'], ['2^(3 rev)', '2^(3*(rev/rad))'], ['e^(-3 i 30° + 2)', 'e^((-(3*i*((30*deg)/rad)))+2)'], ['x^2', 'x^2'], ['sin(30°)^2', 'sin(30*deg)^2'], ['2^(50%)', '2^(50/(10^2))']]) assert.equal(engine(t!), want, t);
});
test('LC-11 log_3(x) = 2 is an equation, x = 9, and no function log_3', () => {
  for (const t of ['log_3(x) = 2', 'log_e(x) = 2', 'log_a(x) = 2', 'log_10(x) = 2', 'log_2(x) = x - 1', 'log3(x) = 2', 'log₃(x) = 2', 'ln(x) = 1']) assert.equal(functionLine(t), null, t);
  for (const t of ['f(x) = 5', 'logo(x) = 5', 'f_3(x) = 5']) assert.ok(functionLine(t), t);
  // (a power of a function before the bracket, typed with the ² key)
  for (const [t, want] of [['sin²(x) = 1/4', '(sin(x)^2) = (1/4)'], ['tan²(x) = 3', '(tan(x)^2) = 3'], ['cos³(x) = 1/8', '(cos(x)^3) = (1/8)'], ['x² = 4', '(x^2) = 4']] as const) { assert.equal(functionLine(t), null, t); assert.equal(engine(t), want, t); }
  // (the s of m/s is a second in s(t) = …; in s(t) = s(t − 1) and h(t) = 2 h it is the function)
  for (const t of ['s(t) = 3 m + 2 m/s × t', 'h(t) = 20 m − 4.9 m/s² × t^2', 's(t) = 1/2 × 9.8 m/s² × t^2', 'm(t) = 2 kg/m × t']) assert.ok(functionLine(t), t);
  for (const t of ['s(t) = s(t − 1) + 1', 'h(t) = 2 h', 'f(x) = f × x']) assert.equal(functionLine(t), null, t);
});
