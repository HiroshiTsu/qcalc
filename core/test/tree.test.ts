// The tree of an expression as it is typed, and what is written from it for the engine (core/src/tree.ts, write.ts; S1 of handoff/plan/one-parser-221.md). The values
// are asked of the engine by tests/reading (READ=tree); here: what stands where, that nothing is lost, the time and the depth.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unclearBars } from '../src/forms.ts';
import { converted } from '../src/asks.ts';
import { leftName, parse, takesAnswer, type Tree } from '../src/tree.ts';
import { measureOf } from '../src/measures.ts';
import { typedText } from '../src/typed.ts';
import { forEngine, hundreds, letters, slidersPut, substituted, type Said } from '../src/write.ts';
import { putAll } from '../src/vars.ts';
import { inLine, useDefined, useKept } from '../src/symbols.ts';

const sent = (t: string): string => { const n = parse(t); if (n.k === 'other') return 'other: ' + n.why; if (n.k === 'refused') return n.why + ': ' + [n.text, n.first, n.second].filter(Boolean).join(' | '); const e = forEngine(n); return typeof e === 'string' ? e : 'other: ' + e.other; };
const all = (rows: Readonly<Record<string, string>>): void => { for (const [t, want] of Object.entries(rows)) assert.equal(sent(t), want, t); };

test('TR1 the order of the signs, every bracket and × written', () => {
  all({
    '1+2×3': '1+(2*3)', '-2^2': '-(2^2)', '2^3^2': '2^(3^2)', '2^-1': '2^(-1)', '1/2x': '1/(2*x)', '1/2 x': '(1/2)*x', '2 x/3 π': '(2*x)/(3*pi)', '6/2(1+2)': '6/(2*(1+2))', '2^3!': '2^(3!)', 'x²⁻¹': 'x^(2-1)', '3⁻¹⁻¹': '3^(-1-1)', 'x²³': 'x^23',
    '3²!': '(3^2)!', '3! !': '3!!', '7 mod 3 + 1': '(mod(7, 3))+1', '5%3': 'rem(5, 3)', '100+10%': '(100)*(1+(10/(10^2)))', '100-10%+5': '((100)*(1-(10/(10^2))))+5', '50%-10%': '(50/(10^2))-(10/(10^2))', '200×15%': '200*(15/(10^2))',
    '12±2π': '(12±2)*pi', '1<<2+1': '1 << (2+1)', '5|3&1': '5 | (3 & 1)', '1<2<3': '(1 < 2) and (2 < 3)', '(2+3': '(2+3)'
  });
});
test('TR13 the text for the engine is read again when it is sent, and stays what it is', () => {
  all({ 'arccosh(2)': 'arcosh(2)', 'arcosh(2)': 'arcosh(2)', 'coth⁻¹(2)': 'arcoth(2)', 'arcsch(3)': 'arcsch(3)', 'arcsinh(2)': 'arsinh(2)', '2026 - 12 - 23': '(2026)-12-23', '(2026)-12-23': '(2026)-12-23',
    '9529÷7÷5': '(9529)/7/5', '3+2026 − 1 − 2': '3+(2026)-1-2', '3×2026 ÷ 1 ÷ 2': '3*(2026)/1/2', '2026 - 12 - x': '2026-12-x', '2026 - 123 - 4': '2026-123-4', '2026-12-23': '"2026-12-23"' });
});
test('TR2 the names: functions without brackets, letters typed on, unknowns', () => {
  all({
    'sin x+1': 'sin(x)+1', 'xln x': 'x*ln(x)', 'sin^2 x': 'sin(x)^2', 'sin⁻¹(1)': 'arcsin(1)', 'cosh⁻¹(2)': 'arcosh(2)', 'arccosh(2)': 'arcosh(2)', 'arcosh(2)': 'arcosh(2)', 'arcsch(2)': 'arcsch(2)', 'arccsch(2)': 'arcsch(2)', 'arcsech(0.5)': 'arsech(0.5)', 'coth⁻¹(2)': 'arcoth(2)', 'log₂8': 'log(8, 2)', 'log₂4 067': 'log(4067, 2)', 'ln2.5x': 'ln(2.5*x)', '√2x': 'sqrt(2*x)', '√2 x': 'sqrt(2)*x',
    'x 2': 'x*2', '2xy²': '2*x*(y^2)', '\\t+1': '\\t+1', 'θ+1': '\\θ+1', '3 ln|x|y': '3*ln(abs(x))*y', '||-3|·2|': 'abs(abs(-3)*2)', 'gcd(12; 8)': 'gcd(12, 8)', '₅C₂': 'comb(5, 2)', 'ζ(2)': 'zeta(2)', 'max²(1, 2)': 'max(1, 2)^2'
  });
});
test('TR3 factorials: ! of any number is sent as it is (R16: the engine has the value of one that is not whole, and its derivative)', () => {
  all({ '5!': '5!', '0.5!': '0.5!', '(6/2)!': '(6/2)!', '(5/2)!': '(5/2)!', 'sin(1)!': 'sin(1)!', 'gcd(4, 6)!': 'gcd(4, 6)!', 'x!': 'x!', 'diff(x!, x)': 'diff(x!, x)', 'factorial(3)!': '(3!)!', '5e+1!': '(5e+1)!', '5e-1!': '(5e-1)!' });
});
test('TR4 the variable of a sum, an integral, a limit: free in all of the expression, and put where the engine has it', () => {
  all({
    'integrate(x^2, x)': 'integrate(x^2)', 'integrate(t^2, t, 0, 3)': 'integrate(\\t^2, 0, 3, \\t)', 'sum(k, k, 1, 10)': 'sum(\\k, 1, 10, \\k)', '∫(2t, 0, 1, t)': 'integrate(2*\\t, 0, 1, \\t)',
    'limit(sin(x)/x, x, 0)': 'limit(sin(x)/x, 0, x)', 'diff(t^3, t)': 'diff(\\t^3, \\t)', 'd/dy(y^3)': 'diff(y^3, y)'
  });
});
test('TR5 units: a number and its unit are divided by together, and 4 h 7 min is one value', () => {
  all({ '6 m/2 m/s': '(6*m)/((2*m)/s)', '6/2 m/s': '((6/2)*m)/s', '5 J/kg K': '((5*J)/kg)*K', '4 h 7 min': '(4*h)+(7*min)', '30°15′': '((30*deg)+(15*arcmin))', '20 °C to °F': '(20*°C) to °F', '2k+1': '(2*1000)+1', '6 m/2 m/s/s': '(6*m)/((2*m)/s/s)', 'km²': 'km^2' });
});
test('TR6 matrices: a space parts two elements where the row has no comma', () => {
  all({ '[1 2; 3 4]': '[1, 2; 3, 4]', '[1 -2]': '[1, -2]', '[1 - 2]': '[1-2]', '[2, 6 969]': '[2, 6969]', '[1 000 2]': '[1, 000, 2]', '[5 m 3 m]': '[5*m, 3*m]', '[5% 10%]': '[5/(10^2), 10/(10^2)]' });
});
test('TR7 a form that is not read is said, never guessed', () => {
  for (const t of ['1.2.3', '1 2 3', '"abc', '%', '!', '1 nand 1 nor 0']) assert.match(sent(t), /^(?:unread|hole): /, t);
});
test('TR11 what is not worked out by decision, with what to say (the reviewer, 12-23 04:04)', () => {
  all({
    '2 0xF': 'unread: 2 0xF', '0xG': 'value: 0xG', '0x+1': '(0*x)+1', '0x²+3': '(0*(x^2))+3', '10%%': 'value: 10%%', '|[3, 4]|': 'bars: |[3, 4]| | abs([3, 4]) | norm([3, 4])', 'x^2 to solve': 'target: solve',
    '[1, 2; 3, 4]^T': 'transpose([1, 2; 3, 4])', '[5% 10%]': '[5/(10^2), 10/(10^2)]', '2∗3': '2*3', '2﹢3': '2+3', '3inf': '3*∞', 'abs([3, 4])': 'abs([3, 4])', '10x+1': '(10*x)+1', '0xF': '0xF', '[2 0xF]': '[2, 0xF]', 'x^T': 'x^T', '90°²': '(90*deg)^2', 'α = 0.5': 'α__v = 0.5', '2 = α': '2 = \\α', 'factorial(kx)': '((k*x)!)', '2026 − 12 − 23': '(2026)-12-23', '2026 / 12 / 23': '(2026)/12/23', 'days(2026-01-01, 2026-12-25)': 'days("2026-01-01", "2026-12-25")', '∫ x² dx + 1': 'integrate(x^2)+1', '∫∫ x dx dy': 'integrate(integrate(x), undefined, undefined, y)', 'nCr(5, 2)': 'comb(5, 2)'
  });
});
test('TR8 the user’s names', () => {
  useDefined(() => ['rate', 'q'], (n) => n === 'f');
  try { all({ '2rate+1': '(2*rate)+1', 'q!': 'q!', 'rate!': 'rate!', 'f(3)': 'f(3)', '2f(3)': '2*f(3)' }); } finally { useDefined(null); }
});
test('TR9 a number stays as it was typed, whatever its length', () => {
  const n = '1' + '23456789'.repeat(25000);
  assert.equal(sent(n + '+0.5'), n + '+0.5');
  assert.equal(sent('1 000 000.5'), '1000000.5');
});
test('TR10 in a time that grows with the length, and nested as deep as the engine takes', () => {
  const N = 20000;
  for (const [t, u] of [['1', '+1'], ['2', '×3'], ['', '2x'], ['', '(x)'], ['', 'x'], ['', 'xsin(1)'], ['1', '+1%'], ['7', ' mod 5'], ['1', ' 000'], ['', '|1|+'], ['1', '=1'], ['', '2max(1,2)']] as const) {
    const t0 = performance.now();
    const r = sent(t + u.repeat(N) + (/\+$/.test(u) ? '1' : ''));
    assert.ok(!/^other/.test(r), u + ': ' + r.slice(0, 60));
    assert.ok(performance.now() - t0 < 3000, u + ': ' + Math.round(performance.now() - t0) + ' ms');
  }
  assert.equal(sent('('.repeat(400) + '1' + ')'.repeat(400)), '('.repeat(400) + '1' + ')'.repeat(400));
  for (const n of [2000, 50000]) { assert.equal(sent('('.repeat(n) + '1' + ')'.repeat(n)), 'other: too deep'); assert.equal(sent('sin '.repeat(n) + '1'), 'other: too deep'); }
});
test('TR13 definitions: the arguments are unknowns, and the variable of a call is not one of them (NG-32, NG-61, VA-1)', () => {
  all({
    'p(r) := r^2 + r!': 'p(\\r) := (\\r^2)+(\\r!)', 'f(p, q) := p q + pq+2q²': 'f(\\p, \\q) := (\\p*\\q)+(\\p*\\q)+(2*(\\q^2))', 'f(rate) := 2rate+1': 'f("rate") := (2*"rate")+1', 'f(p;q;r;s) := p+s': 'f("p_";"q_";"r_";"s_") := "p_"+"s_"',
    'f(p) := p + q where q = 2p': 'f(\\p) := (\\p+\\q) where \\q = (2*\\p)', 'f(x) := 2x+p': 'f(x) := (2*x)+p', 'f(e) := e²': 'f(e) := e^2', 'p := 2p': 'p := 2*p',
    'h(t) := diff(x² t, x)': 'h(\\t) := diff(("x__"^2)*\\t, "x__", 1, x)', 'k(x) := diff(x^3)': 'k(x) := diff("x__"^3, "x__", 1, x)', 'n(t) := integrate(x t, 0, 2, x)': 'n(\\t) := integrate("x__"*\\t, 0, 2, "x__")',
    'diff(x²) where x = 3': 'diff("x__"^2, "x__", 1, x) where x = 3', 'diff(x², x, 2) where x = 3': 'diff("x__"^2, "x__", 2, x) where x = 3', 'sum(k², k, 1, 3) where k = 2': 'sum("k__"^2, 1, 3, "k__") where \\k = 2', 'diff(x² a, x) where a = 3': 'diff((x^2)*\\a, x) where \\a = 3'
  });
});
test('TR12 x! where x has a value, in a graph, and in a function of the user’s own that is differentiated: as it is (R16)', () => {
  all({ 'x! where x = 1.7': '(x!) where x = 1.7', 'x! where x = 3': '(x!) where x = 3', '(x/2)! where x = 6': '((x/2)!) where x = 6' });
  const n = parse('x!/x'); assert.ok(n.k !== 'other' && n.k !== 'refused'); assert.equal(forEngine(n), '(x!)/x');
  const F: Record<string, { sig?: string; expr: string }> = { h: { expr: 'factorial(\\x)' }, g: { expr: 'factorial(\\x)*\\y' }, k: { expr: 'h(x)+1' }, s: { expr: 'x^2' }, r: { expr: 'r(x)!' } };
  useDefined(null, (f) => f in F, (f) => F[f] || null);
  try {
    all({ 'h(x)': 'h(x)', 'diff(h(x), x)': 'diff(h(x), x)', 'diff(g(x, 2), x)': 'diff(g(x, 2), x)', 'diff(k(2x), x)': 'diff(k(2*x), x)', 'diff(s(x), x)': 'diff(s(x), x)' });
    assert.match(sent('diff(r(x), x)'), /^diff\(.*r\(/);
  } finally { useDefined(null); }
});
test('TR14 times, values between commas, not, sets, a transpose, a root with its index; brackets alone are no value', () => {
  all({
    '10:30 + 1:45': '(10+(30/60))+(1+(45/60))', '1:30:15.5': '(1+(30/60)+(15.5/3600))', '1:30:00 to s': '(1+(30/60)+(00/3600))*h to s', '10:30 to time': '(10+(30/60)) to time', '2 × 1:30': '2*(1+(30/60))', '(1:30)': '((1+(30/60)))', '[1:30]': '[colon(1, 30)]', '9.8 m/second2': '(9.8*m)/second2', '5 seconds2': '5*seconds2', '5 arcsecond3': '5*arcsecond3', '5 section2': '5*section2', 'sec2': 'sec(2)', '5 minute2': '5*minute2', '5 abΩ2': '5*abΩ2', '2 statΩ3': '2*statΩ3', '3 kΩ2': '3*kΩ2', '[-1:3]': '[colon(-1, 3)]', '[9:00, 17:30]': '[(9+(00/60)), (17+(30/60))]', '[1:30; 2]': '[(1+(30/60)); 2]', '[1:30 2]': '[(1+(30/60)), 2]', '1, 2+3': '[1, 2+3]', '[[1:30], [2:45]]': '[[(1+(30/60))], [(2+(45/60))]]', '[[1:3], 7]': '[[colon(1, 3)], 7]', '[1 and 0]': '[(1 and 0)]', '[[max([1:3])], [7]]': '[[max([colon(1, 3)])], [7]]', '[7 --3]': '[7, -(-3)]', '[7 −+3]': '[7, -3]', '[5‰ 7]': '[5/(10^3), 7]', '[5‱ 7]': '[5/(10^4), 7]', '[5 nCr 2]': '[comb(5, 2)]', '[30 min (3)]': '[30*min, (3)]', '[30 min(3)]': '[30, min(3)]', '[2 sec (3)]': '[2*s, (3)]', '[7 mod 3 1]': '[mod(7, 3), 1]', 'integral_0^1 x² dx': 'integrate(x^2, 0, 1, x)', 'integral₀¹ x² dx': 'integrate(x^2, 0, 1, x)', '2 int_-1^(π) sin x dx + 1': '(2*integrate(sin(x), -1, pi, x))+1', 'nsin(2)': 'n*sin(2)', 'msin(2)': 'm*sin(2)', 'Asin(2)': 'asin(2)', 'nsec(3)': 'n*sec(3)', 'pnorm(1.96)': 'function: pnorm', 'kg(3)': 'kg(3)', '2nln²(2)': '2*n*(ln(2)^2)', 'ansintegrate(x, x, 0, 2)': 'ans*integrate(x, 0, 2, x)', 'mln 2': 'million*2', '[mod(7, 3)  mod(7, 4)]': '[mod(7, 3), mod(7, 4)]', '[7 mod(7, 4)]': '[7, mod(7, 4)]', '[7 mod (3) 2]': '[mod(7, (3)), 2]', 'replace(600%, 2, 3)': 'replace(600/100, 2, 3)',
    'not 5': '!(5)', 'not 1 > 2': '!(1 > 2)', '!(1 > 2)': '!((1 > 2))', 'not 1 > 2 and 3 > 1': '(!(1 > 2)) and (3 > 1)', '{1, 2} ∪ {2, 3}': 'union([1, 2], [2, 3])', '({1, 2} ∪ {2, 3}) ∩ {2}': '((union([1, 2], [2, 3]))∩(2))',
    '[1, 2; 3, 4]ᵀ': 'transpose([1, 2; 3, 4])', '[1, 2; 3, 4]⊤': 'transpose([1, 2; 3, 4])', '³√27': 'root(27, 3)', '2 × ³√27x': '2*root(27*x, 3)', '3 ³√8': '3*root(8, 3)', '3³√8': '(3^3)*sqrt(8)', '+x': 'x',
    '(': 'value: (', '()': 'value: ()', 'undefined': 'value: undefined', '|': 'value: |'
  });
});
test('TR15 what is still being typed, for its drawing', () => {
  const kinds = (t: string): string => JSON.stringify(parse(t, true), (k, v: unknown) => (/^(?:a|b|spaced|lone|wide)$/.test(k) ? undefined : v));
  assert.equal(kinds('1/'), '{"k":"prod","side":false,"x":[{"op":"","v":{"k":"num","text":"1"}},{"op":"/","v":{"k":"hole"}}]}');
  for (const t of ['2^', '√', 'sin(', 'log(', '1+', '(', '□+1', '2×', '[1 2; ', 'max(1,', '|', '()']) assert.match(kinds(t), /"k":"hole"/, t);
  assert.ok(!/hole/.test(kinds('1/2'))); assert.deepEqual(parse('1/2', true), parse('1/2'));
});
test('TR17 what is after to is read: up to a where, and no sum with a number (NG-68)', () => {
  all({
    'x to hex where x = 255': 'x where x = 255 to hex', 'x km to m where x = 2': '(x*km) where x = 2 to m', '5 km to m + 3': 'target: m + 3', '5 km to m*2': 'target: m*2', '3 h to h + min': '(3*h) to (h)', '3 N to kg + m': '(3*N) to kg + m', '1.5 to 1/8': '1.5 to 1/8', '30 to base 7': '30 to base 7', '5 km to km/h': '(5*km) to km/h', '5 N m to J s^-1 × s': '(5*N*m) to J s^-1 × s', '2nCr(5, 2)': '2*comb(5, 2)',
    '2+3)': '(2+3)', '2)+3)*2': '((2)+3)*2', 'sin(30)) + 1': '(sin(30))+1', '¬p ∨ q': '(~(p)) | q', '¬true': '!(true)', '5|3': '5 | 3', '-nCr(20, 2)': '-comb(20, 2)'
  });
});
test('TR20 !! before = is the double factorial; one ! before = is ≠', () => {
  all({ '5!!=15': '(5!!) = 15', '5!!!=10': '(5!!!) = 10', 'x!=6': 'x != 6', '5! = 120': '(5!) = 120', '5! != 6': '(5!) != 6', '3!!==3': '(3!!) = 3' });
});
test('TR21 a unit whose name begins as a function is the unit (NG-96)', () => {
  all({ '2 second': '2*second', '3 m/seconds': '(3*m)/seconds', arcsecond: 'arcsecond', section: 'section', second_radiation: 'second_radiation', secx: 'sec(x)', 'sec 2': 'sec(2)', 'arcsec(2)': 'arcsec(2)' });
});
test('TR19 a word the engine knows is not cut at a name of the user (NG-74), a variable before a function is a factor (NG-77)', () => {
  useDefined(() => ['ab', 'si', 'ma', 'mi', 'an', 't']);
  try { all({ 'abs(-2)': 'abs(-2)', 'sin(2)': 'sin(2)', 'sinx': 'sin(x)', 'max(2, 3)': 'max(2, 3)', '5 min': '5*min', '1 and 2': '1 and 2', 'ab + 1': 'ab__v+1', 'abx': 'ab__v*x', 'tln 2': 't__v*ln(2)' }); } finally { useDefined(null); }
  all({ 'f(t) := tln t': 'f(\\t) := \\t*ln(\\t)', 'atan t where t = 1': 'atan(\\t) where \\t = 1', 'sin2θ_W': 'sin2θ_W', '0x5F 4D': '0x5F4D', '0x75 42π': '0x7542*pi', '2k!': '(2*1000)!', '2M!': '(2*1000000)!', 'ln 0xF e': 'ln(0xF)*e', '2kx': '2*1000*x' });
});
test('TR18 minutes beside an angle, % of, a root with its index, and what is said, not guessed (NG-69 to 71)', () => {
  all({
    '90° − 30′': '(90*deg)-(30*arcmin)', '15′ + 20′ + 30°': '(15*arcmin)+(20*arcmin)+(30*deg)', '1°/1′': '(1*deg)/(1*arcmin)', '6 ft − 3″': '(6*ft)-(3*in)', '30° + 5 ft': '(30*deg)+(5*ft)',
    '2 × 10% of 50': '2*(10/(10^2))*50', '50% of 30% of 200': '(50/(10^2))*(30/(10^2))*200', '√[3]8': 'root(8, 3)', '√[n](x)': 'root(x, n)', '√[4]': 'sqrt([4])', '√[3, 4]': 'sqrt([3, 4])',
    '5 nCr 2²': 'comb(5, 2^2)', 'y nCr 2': 'unread: nCr', '2^5 nCr 2': 'unread: nCr', 'ln|x|!': 'ln(abs(x)!)', 'ln 2|x|!': 'ln(2*(abs(x)!))',
    'ln⁻¹(2)': 'inverse: ln⁻¹ | 1/ln(x) | e^x', 'exp^-1(2)': 'inverse: exp^-1 | 1/exp(x) | ln(x)', 'H₃': 'value: H₃', 'x₁ x₂ where x₁ = 3, x₂ = 4': '("x₁"*"x₂") where "x₁" = 3 and "x₂" = 4', 'a : b': 'value: : b', '|5|3|': 'value: |5|3|', 'z̄': 'value: z̄', '2ⁿ': 'value: 2ⁿ'
  });
});
test('TR16 the owner’s decisions of 12-23 05:35 (D-137): ln 5!, 2 − (3%), the only letter as the variable; and before or', () => {
  all({
    'ln 5!': 'ln(5!)', 'log₂ 8!': 'log(8!, 2)', 'sin 0.5!': 'sin(0.5!)', '√5!': 'sqrt(5)!', 'ln √5!': 'ln(sqrt(5)!)', '3²!': '(3^2)!', '2 - (3%)': '2-(3/(10^2))', '100 + (10%)': '100+(10/(10^2))', '100 + 10%': '(100)*(1+(10/(10^2)))', '100 + -10%': '(100)*(1+(-(10/(10^2))))',
    'diff(2t)': 'diff(2*\\t, \\t)', 'integrate(2t)': 'integrate(2*\\t, undefined, undefined, \\t)', 'integrate(t², 0, 3)': 'integrate(\\t^2, 0, 3, \\t)', 'diff(2t km)': 'diff(2*\\t*km, \\t)', 'diff(πa²)': 'diff(pi*(\\a^2), \\a)', 'diff(x t)': 'diff(x*t)', 'diff(x²)': 'diff(x^2)', 'diff(e^2)': 'diff(e^2)', 'sum(k, 1, 4)': 'sum(\\k, 1, 4, \\k)',
    '5 and 3 or 0': '(5 and 3) or 0', '1 or 0 and 0': '1 or (0 and 0)', '5 +': '5', '1.5+2.25/': '1.5+2.25', 'max(5,': 'max(5)', '3+sin(': '3', '7 mod': 'hole: 7 mod', '5 nCr': 'hole: 5 nCr', '1 + 5 choose': 'hole: 5 choose', '(5) mod': 'hole: (5) mod', '5+(': '5', '-': 'hole: -', 'union([], [1 2])': 'union([], [1, 2])', '[]': '[]', '2 second': '2*second', 'arcsecond': 'arcsecond', '6 nCr(21, 2)': '6*comb(21, 2)', 'cos nCr(18, 4)': 'cos(comb(18, 4))', '×3': 'hole: ×', '2+*3': 'hole: +*', '7××3': 'hole: ××', 'max(5,)': 'hole: ,)', 'sin': 'sin()', 'max(1,': 'max(1)'
  });
  const said = { read: [], variable: [], large: false, infinite: false }, n = parse('diff(2t)'); assert.ok(n.k !== 'other' && n.k !== 'refused'); forEngine(n, said); assert.deepEqual(said.variable, ['t']);
});
test('TR49 a value in brackets for a limit of an integral or a sum (NG-732)', () => {
  all({ '1 + (integrate(x, 0, y) where y = 2)': '1+(integrate(x, 0, 2))', '1 + (integrate(x y, 0, y) where y = 2)': '1+(integrate(x*(2), 0, 2))', '1 + (sum(k, k, 1, n) where n = 4)': '1+(sum(\\k, 1, 4, \\k))', '1 + (integrate(x^2, x, 0, 1) where x = 3)': '1+(integrate(x^2, 0, 1, x))' });
  for (const t of ['1 + (integrate(x^2, x) where x = 3)', '1 + (integrate(x^2, 0, x) where x = 3)']) assert.equal(parse(t).k, 'refused', t);
});
// (an integral without limits in a variable of its own, and then its value)
const of = (f: string, v: string): string => `replace(integrate(${f}, undefined, undefined, \\x__), \\x__, ${v}, 1)`;
test('TR50 a value in brackets for a letter that the function has and its limit too (NG-841)', () => {
  // (each kept its letter, without a word: ∫₀ᵐ m x dx with m = 2 was 0.5 m³, not 4)
  all({ '(integrate(m x, x, 0, m) where m = 2) + 1': '(integrate((2)*x, 0, 2, x))+1', '(integrate(a x, 0, a, x) where a = 2) + 1': '(integrate((2)*x, 0, 2, x))+1', '(integrate(a x, 0, 3) where a = 2) + 1': '(integrate((2)*x, 0, 3))+1',
    '(integrate(x y, y, 0, x) where x = 2) + 1': '(integrate((2)*y, 0, 2, y))+1', '(limit(a x, x, a) where a = 2) + 1': '(limit((2)*x, 2, x))+1', '(limit(a x, a) where a = 2) + 1': '(limit((2)*x, 2))+1',
    '(diff(a x^2, x, 1, a) where a = 2) + 1': '(diff((2)*(x^2), x, 1, 2))+1', '(diff(a x^2) where a = 2) + 1': '(diff((2)*(x^2)))+1', '(sum(n k, k, 1, n) where n = 3) + 1': '(sum((3)*\\k, 1, 3, \\k))+1', '(sum(n, 1, n) where n = 3) + 1': '(sum(\\n, 1, 3, \\n))+1',
    '(product(n, n, 1, n) where n = 4) + 1': '(product(\\n, 1, 4, \\n))+1', '(taylor(e^(a x), x, 3, a) where a = 2) + 1': '(taylor(e^((2)*x), x, 3, 2))+1', '(diff(a^3, a) where a = 2) + 1': '(diff(\\a^3, \\a, 1, 2))+1', '(solve(a x = 3, x) where a = 2) + 1': '(solve(((2)*x) = 3, x))+1' });
});
test('TR51 nCr and nPr with a power are functions beside something else too, and a name given with = in brackets (NG-823)', () => {
  all({ 'mean(2, nCr^2(2,1))': 'mean(2, comb(2, 1)^2)', '3 + nCr²(4,2)': '3+(comb(4, 2)^2)', '-nPr^4(3,2)': '-(perm(3, 2)^4)', '|nPr⁴(3,2)|': 'abs(perm(3, 2)^4)', '5 nCr 2': 'comb(5, 2)', '(lg = 0) xor 1': '(lg = 0) xor 1', 'lg=0 xor 1': '(lg = 0) xor 1' });
  assert.equal(parse('(ln) + 1').k, 'refused');
});
test('TR52 a value in brackets for a letter of a word: kx, xk² (NG-842)', () => {
  // ((kx where k = 3) + 1 left the k in, and the engine said that it does not know it)
  all({ '(kx where k = 3) + 1': '((3)*x)+1', '1/(kx where k = 3)': '1/((3)*x)', '(integrate(kx, x, 0, k) where k = 2) + 1': '(integrate((2)*x, 0, 2, x))+1', '(5 km where m = 3) + 0': '(5*km)+0' });
});
test('TR54 the letter of a slider is put in where the tree has it: the k of 2kx, not 1000 (NG-147)', () => {
  const at = (t: string, by: Record<string, string>): unknown => sent(slidersPut(t, by));
  assert.deepEqual([at('2kx', { k: '0.7' }), at('2k', { k: '0.7' }), at('sin(2kx)+a', { k: '3', a: '-1' }), at('sin 2ax', { a: '2' }), at('sum(k x, k, 1, 3)', { k: '5' }), at('5 km x', { k: '5' })],
    ['2*(0.7)*x', '2*(0.7)', 'sin(2*(3)*x)+(-1)', 'sin(2*(2)*x)', 'sum(\\k*x, 1, 3, \\k)', '5*km*x']);
  // (2.5.0, T-2: a line that lacks an exponent or what is in brackets stays as typed, so that the graph says what is missing, as it does without a slider; a sin( was drawn as a, a x^ as a x)
  assert.deepEqual(['k sin(', 'k x^', 'k x*('].map((t) => slidersPut(t, { k: '5' })), ['k sin(', 'k x^', 'k x*(']);
  // (and one that ends in + − × ÷ is drawn without it, as in every version)
  assert.deepEqual(['2kx+', '2kx −', 'k x^2×', 'kx/'].map((t) => slidersPut(t, { k: '5' })), ['2*(5)*x', '2*(5)*x', '(5)*(x^2)', '(5)*x']);
});
test('TR53 a percentage right after a power stays right after it when it is written back (NG-840)', () => {
  for (const [t, w] of Object.entries({ '3-erf^x(2)60%': '3-(erf(2)^x)60%', '3-erf^2(2)60%': '3-(erf(2)^2)60%', '100-x^y 10%': '100-x^y 10%' })) { assert.equal(typedText(parse(t) as Tree), w); assert.equal(sent(w), sent(t)); }
});
test('TR15 a function of the user’s own with a sum, an integral, a limit in it is written out where it is used, each variable with a name that the values do not have (NG-63, NG-64, NG-65, NG-67)', () => {
  const F: Record<string, { sig?: string; expr: string }> = { h: { sig: 'h(x)', expr: 'sum(t x, 1, 3, t) + x!' }, w: { sig: 'w(a, b)', expr: 'integrate(a x + b, 0, 1, x)' }, v: { sig: 'v(x)', expr: 'h(x) + 1' }, k: { expr: 'sum(\\t*x, 1, 3, \\t)' }, s: { sig: 's(x)', expr: 'x^2' } };
  useDefined(null, (f) => f in F, (f) => F[f] || null);
  try {
    all({ 'h(2)': '(sum(\\t*(2), 1, 3, \\t)+((2)!))', 'h(t)': '(sum("t__"*(t), 1, 3, "t__")+((t)!))', 'k(3)': '(sum(\\t*(3), 1, 3, \\t))', 'w(x, 2)': '(integrate(((x)*"x__")+(2), 0, 1, "x__"))', 's(3)': 's(3)', 'q(x) := h(x)': 'q(x) := h(x)', 'f(x) := x!': 'f(x) := x!' });
    assert.equal(sent('diff(h(t), t, 1, 2)').replace(/[()]/g, ''), 'diffsum"t__"*\\t, 1, 3, "t__"+\\t!, \\t, 1, 2');
  } finally { useDefined(null); }
  // (its x is that of the integral, the sum, the limit; a derivative is worked out and then taken at the value: f(2) of diff(x^3) was 0 and of ∫₀¹ x² dx 4, NG-725)
  const O: Record<string, string> = { ia: 'integrate(x^2, 0, 1)', ib: 'integrate(x^2, 0, x, x)', da: 'diff(x^3)', db: 'diff(x^3, x)', dc: 'diff(x^3, x, 2)', dd: 'diff(x^3, x, 1, 5)', la: 'limit(x^2, 3)', sa: 'sum(x, 1, 3)', dt: 'diff(t x, t)', xi: 'x + integrate(x, 0, 2)', ix: 'integrate(x^2, x)' };
  useDefined(null, (f) => f in O, (f) => (f in O ? { sig: f + '(x)', expr: O[f] } : null));
  try {
    all({ 'ia(2)': '(integrate(x^2, 0, 1))', 'ib(2)': '(integrate(x^2, 0, 2, x))', 'da(2)': '(diff(x^3, x, 1, 2))', 'db(2)': '(diff(x^3, x, 1, 2))', 'dc(2)': '(diff(x^3, x, 2, 2))', 'la(2)': '(limit(x^2, 3))', 'sa(2)': '(sum(x, 1, 3))', 'xi(2)': '((2)+integrate(x, 0, 2))' });
  } finally { useDefined(null); }
  useDefined(null, (f) => f === 'h', () => ({ sig: 'h(x)', expr: 'integrate(1/2t x, t, 0, 1)' }));
  try { // (said where h is made, not at each use)
    const said = { read: [], variable: [], large: false, infinite: false } as Said; forEngine(parse('h(2)') as Tree, said);
    assert.deepEqual([said.read, said.ambiguous], [[], undefined]);
  } finally { useDefined(null); }
  const G = Object.fromEntries(['a', 'b', 'c', 'd', 'g'].map((f, i, l) => [f + f, { sig: f + f + '(x)', expr: i ? Array(12).fill(l[i - 1] + l[i - 1] + '(x)').join(' + ') : 'sum(t x, 1, 3, t) + x!' }]));
  useDefined(null, (f) => f in G, (f) => G[f] || null);
  try {
    const said = { read: [], variable: [], large: false, infinite: false }, t0 = performance.now(), e = forEngine(parse('diff(gg(x), x, 1, 2)') as Tree, said); // clock-ok: a time
    assert.ok(said.large && typeof e === 'string' && e.length < 400000 && performance.now() - t0 < 3000);
  } finally { useDefined(null); }
});
test('TR19 !! right before = is the double factorial; one ! before = is ≠', () => {
  all({ '5!!=15': '(5!!) = 15', '5!!!=10': '(5!!!) = 10', 'x!=6': 'x != 6', '5! = 120': '(5!) = 120', '5! !=6': '(5!) != 6' });
});
const read = (s: string, except?: string, calls = false): string => { const n = parse(s); return n.k === 'other' || n.k === 'refused' ? '' : letters(n, except, calls).map((r) => r.c + ':' + r.as).join(' '); };
test('TR20 (VA12) the letters read as units, constants and prefixes, wherever they stand', () => {
  for (const [s, want] of [['a x', 'a:unit'], ['2a x', 'a:unit'], ['ax', 'a:unit'], ['a(x+1)', 'a:unit'], ['a²x', 'a:unit'], ['x+2a', 'a:unit'], ['πa', 'a:unit'], ['a x + b', 'a:unit b:unit'], ['bh', ''], ['b·h', 'b:unit h:unit'], ['cx', 'c:constant'], ['2G', 'G:constant'], ['aln x', 'a:unit'],
    ['2k x', 'k:prefix'], ['2 kx', 'k:prefix'], ['2M²', 'M:prefix'], ['k x', ''], ['x2k', ''], ['2x k', ''], ['a x + a', 'a:unit'], ['\\t a', 'a:unit'], ['\\ta', 'a:unit'], ['2\\k', ''], ['"a" + x', ''],
    ['3 kg', ''], ['2 mm', ''], ['30 °C', ''], ['30 °F', ''], ['a max(x, 1)', 'a:unit'], ['abxy', ''], ['axy', 'a:unit'], ['lx', ''], ['sin(x)', ''], ['log(x)', ''], ['e^x', ''], ['i + n', ''], ['a1', ''], ['abcde', ''], ['xyz', ''], ['undefined', ''], ['0x1C', '']] as const) assert.equal(read(s), want, s);
  assert.equal(read('t a', 't'), 'a:unit'); assert.equal(read('t a'), 't:unit a:unit');
  useDefined(() => ['a']); try { assert.equal(read('a x + b'), 'b:unit'); } finally { useDefined(null); }
});
test('TR21 (VA13) the letters in the functions that take a variable only, the variable and what where gives a value not among them', () => {
  for (const [s, want] of [['5 m + integrate(a x, x) + ∫(sum(b x, x, 1, 2), 1)', 'a:unit b:unit'], ['sin(a) + max(1, b)', ''], ['integrate(aln(a), a)', ''], ['integrate(2k x, x)', 'k:prefix'], ['diff(2k²x, x)', 'k:prefix'], ['sum(m t, t, 1, 3) where m = 2', ''],
    ['sum(m t, t, 1, 3)', 'm:unit'], ['integrate(3 kg × x, x)', ''], ['dsolve(diff(y, x) = a y)', 'a:unit'], ['f(a) := integrate(a x + b, x)', 'b:unit'], ['integrate(c x, x)', 'c:constant'], ['2a x', '']] as const) assert.equal(read(s, '', true), want, s);
});
test('TR22 letters run on before a function without brackets, one of them the variable', () => {
  all({ 'integrate(tln t, t)': 'integrate(\\t*ln(\\t), undefined, undefined, \\t)', 'diff(kln 2k, k)': 'diff(\\k*ln(2*\\k), \\k)', 'diff(2tsin t cos t, t)': 'diff(2*\\t*sin(\\t)*cos(\\t), \\t)', 'integrate(tln t², t)': 'integrate(\\t*ln(\\t^2), undefined, undefined, \\t)',
    'integrate(xln x, x)': 'integrate(x*ln(x))', 'integrate(kg t, t)': 'integrate(kg*\\t, undefined, undefined, \\t)' });
});
test('TR23 what 2.2.0 answered and the tree refused at first (NG-102): digits of base 16 after the point, ^^, =<, 1 000e3, the unit rem, time and rand without brackets', () => {
  all({ '0x7B.C': '0x7B.C', '0x0.F7+1': '0x0.F7+1', '5^^3': '5 xor 3', 'x =< 2': 'x <= 2', 'x => 2': 'x >= 2', '1 000e3 + 1': '1000e3+1', 'rem + 1': 'rem+1', '2 rem': '2*rem', '5 rem 3': 'rem(5, 3)', '5 rem + 1 rem': '(5*rem)+(1*rem)', '1 rem to mSv': '(1*rem) to mSv',
    '2*time': '2*time()', '1 + rand': '1+rand()', 'max(rand, 1)': 'max(rand(), 1)', 'rand(6)': 'rand(6)', '| x |+2| y |': 'abs(x)+(2*abs(y))', '2 Second': '2*Second', '3 Meter/Second': '(3*Meter)/Second' });
});
test('TR24 a run of !, of ² or of ₂ is read in the time of its length (NG-112)', () => {
  for (const u of ['!', '²', '₂']) {
    const time = (n: number): number => { let best = Infinity; for (let i = 0; i < 3; i++) { const t = performance.now(); parse('5' + u.repeat(n)); best = Math.min(best, performance.now() - t); } return best; };
    const a = time(50000), b = time(200000);
    assert.ok(b < 100 || b < 10 * a, u + ': ' + a.toFixed(0) + ' ms, ' + b.toFixed(0) + ' ms for four times the length');
  }
});
test('TR25 digits in groups by _, and then letters (NG-114)', () => {
  all({ '9_933x': '9933*x', '5_000km': '5000*km', '1_000π': '1000*pi', '5_000 km': '5000*km', '1_000e3': '1000e3', '1_000e': '1000*e', '1_000sin(1)': '1000*sin(1)', '1_000_000': '1000000' });
  for (const t of ['1_', '1__0', '1_0_']) assert.equal(parse(t).k, 'refused', t);
});
test('TR26 a minus before a level goes with its number: −3 dBm is 0.5 mW (NG-201)', () => {
  all({ '−3 dBm': '(-3)*dBm', '-3dBm to mW': '((-3)*dBm) to mW', '2 × −3 dBm': '2*((-3)*dBm)', '−3 dB': '(-3)*dB', '-(3 dBm)': '-(3*dBm)', '10 dBm − 3 dBm': '(10*dBm)-(3*dBm)', '−3 km': '-(3*km)', '5 arcsec²': '5*(arcsec^2)', 'x/arcsec²': 'x/(arcsec^2)', '3600 arcsec': '3600*arcsec', 'arcsec(2)²': 'arcsec(2)^2' });
});
// ('−5 °C' was looked for as -(5*°C) in TR26: minus 278.15 K, and −5 °C + 10 K was −268.15 K in 2.2.1)
test('TR27 a minus before °C and °F goes with its number, with its spread too (NG-164)', () => {
  all({ '−5 °C': '(-5)*°C', '−5℃ + 10 K': '((-5)*°C)+(10*K)', '−40 °C = −40 °F': '((-40)*°C) = ((-40)*°F)', '20 °C − −5 °C': '(20*°C)-((-5)*°C)', '−2² °C': '(-(2^2))*°C', '−x °C': '(-x)*°C', '−5 °C/min': '((-5)*°C)/min',
    '−5 °C ± 1 K': '((-5)*°C)±(1*K)', '−3 dBm ± 1 dBm': '((-3)*dBm)±(1*dBm)', '−5 celsius + 1 K': '((-5)*celsius)+(1*K)', '−5 fahrenheit': '(-5)*fahrenheit', 'max(−5 °C, 3 °C)': 'max((-5)*°C, 3*°C)',
    '-(5 °C)': '-(5*°C)', '20 °C − 5 °C': '(20*°C)-(5*°C)', '−5 °C²': '-(5*(°C^2))', '−5 K': '-(5*K)', '−5 °': '-(5*deg)' });
});
test('TR28 degrees celsius, deg F and ° C are the units °C and °F, not an angle times them (NG-165)', () => {
  all({ '5 degrees celsius': '5*°C', '−5 degrees Celsius + 1 K': '((-5)*°C)+(1*K)', '98.6 degrees fahrenheit to degrees celsius': '(98.6*°F) to °C', '98.6 deg F to deg C': '(98.6*°F) to °C', '25 ° C to ° F': '(25*°C) to °F', '5degC': '5*°C', '5 °celsius': '5*°C', '5 ° C, 3 ° F': '[5*°C, 3*°F]',
    '30 degrees': '30*degrees', 'sin 30 deg': 'sin(30*deg)', 'pi to deg': 'pi to deg', 'x° C': '(x*deg)*C', '5 deg CO2': 'word: CO2', '1 rad to degrees': '(1*rad) to degrees' });
});
test('an answer after a function without brackets is read before it is put in, with its power (NG-427, NG-349)', () => {
  for (const t of ['log #1, 2', 'ln #1²', 'sin #1°', 'ln ans^2', '1 + cos #1!']) assert.equal(takesAnswer(t), true, t);
  for (const t of ['ln #1', 'sin 2#1²', '#1²', '100 + #1', 'ln ans', 'ln(#1)²']) assert.equal(takesAnswer(t), false, t);
});
test('TR27 what 2.2.0 read right and the tree did not (against-old, NG-205 to NG-211)', () => {
  all({ 'hex(1F)': 'hex(1F)', 'hex 1F + 1': 'hex(1F)+1', 'hex(3)': 'hex(3)', 'base(1F, 16)': 'base(1F, 16)', 'hex(x)': 'hex(x)', 'aα': 'a*\\α', '2aα': '2*a*\\α', 'aθ(2)': 'a*\\θ*(2)', 'xℯ': 'x*e', '2 kx': '2*1000*x', '2 kπ': '2*1000*pi', '0x.8': '0x0.8',
    'rate = 3': 'rate = 3', 'max := 5': 'max := 5', 'max(1, 2) = 5': 'max(1, 2) = 5', 'expand(x)': 'expand(x)',
    '100 + 2x%': '(100)*(1+(2*(x/(10^2))))', '3x% − 2%': '(3*(x/(10^2)))-(2/(10^2))', '4 + x40%': 'word: x40 | x·40', '5 + x 10%': '5+(x*(10/(10^2)))', '5 + 3 × x%': '5+(3*(x/(10^2)))', '100 − 2(3)%': '(100)*(1-(2*((3)/(10^2))))' });
});
test('TR28 the elements of a row, parted by spaces: a currency before its number, unknowns (NG-213)', () => {
  all({ '[1  ¥500]': '[1, ¥*500]', '[54  ¥872; 2  -$3]': '[54, ¥*872; 2, -($*3)]', '[5 $ 3 $]': '[5*$, 3*$]', '[\\x  \\y]': '[x, y]', '[\\a \\b 3]': '[\\a, \\b, 3]', '[1 2e5 3]': '[1, 2e5, 3]', '[1 2e−5 3]': '[1, 2e-5, 3]', '[5 m 3 m]': '[5*m, 3*m]' });
});
test('TR48 changed without a word (NG-325 to NG-336): sets with a row in them, ′ before =, "to" at the end only, the words of LaTeX', () => {
  all({ '{3, (1, 2)}': '(3, (1, 2))', '[1, 2, 3, 4], 25': '([1, 2, 3, 4], 25)', 'characters 12, 5': '(characters(12), 5)', '1, x': '[1, x]', 'T1 = 5, T2 = 6': '[5, 6]', 'x = 3, 4': '[x = 3, 4]', '{(1, 2, 3), (4, 5)}': '((1, 2, 3), (4, 5))', '{[1, 2], 3}': '([1, 2], 3)', '[(1, 2), 3]': '[(1, 2), 3]', '5′ = 60″': '(5*ft) = (60*in)', '3′ = x': '(3*ft) = x', 'x′ + 1': '(x*ft)+1', 'x ± 5 ± 2': 'x±(5±2)', '10 ± 5 ± 2': '10±(5±2)', '2x ± 5 ± 2': '(2*x)±(5±2)', '\\tx': '\\t*x' });
  // (a unit right before a number is of that number: a space parts the elements before it, NG-722; m2 and m3 are powers, [3 A] is one value)
  all({ '[3 A.2]': '[3, A*0.2]', '[A.2  B.5]': '[A*0.2, B*0.5]', '[A0.2 B0.5]': '[A*0.2, B*0.5]', '[1 2; A.2 B.5]': '[1, 2; A*0.2, B*0.5]', '[2 m.5 s]': '[2, m*0.5*s]', '[x.2 A.5]': '[x*0.2, A*0.5]', '[2 km5 3]': 'word: km5', '[2 kg10 3]': 'word: kg10',
    '[2 m3 3]': '[2*m3, 3]', '[2 mm2 3 mm2]': '[2*mm2, 3*mm2]', '[3 A .2]': '[3*A, 0.2]', '[2 m 3 s]': '[2*m, 3*s]', '[3 A]': '[3*A]', '[3 m^2 4]': '[3*(m^2), 4]' });
  const no = (t: string) => { const n = parse(t); return n.k === 'refused' ? [n.why, n.text, n.first, n.second].join('|') : n.k; };
  assert.equal(no('A′ = 3'), 'bars|A′|A × 1′|A_2');
  assert.equal(no("P1'=(0, 0, 1)"), "bars|P1'|P1 × 1′|P1_2");
  assert.equal(no('y′ = 2x'), 'bars|y′|y × 1′|dsolve(diff(y, x) = …)');
  assert.equal(no('y″ = 3'), 'bars|y″|y × 1″|dsolve(diff(y, x, 2) = …)');
  for (const t of ['\\neg x', '\\pi', 'x\\land y', '\\frac{1}{2}']) assert.match(no(t), /^unread\|\\[a-z]+/, t);
  // (what is written is read again on its way out, M+ and #n: the limit x stays a limit, NG-333)
  for (const [t, e] of [['integrate(2x, x, x, 3)', 'integrate(2*x, (x), 3, x)'], ['integrate(y², y, y, 3)', 'integrate(y^2, (y), 3, y)'], ['product(x, x, x, 3)', 'product(x, (x), 3, x)'], ['integrate(2x, x, 3, x)', 'integrate(2*x, 3, x, x)'], ['integrate(2x, x, 0, 3)', 'integrate(2*x, 0, 3, x)'], ['integrate(x y, y, 0, x)', 'integrate(x*y, 0, x, y)'], ['integrate(x y, x, y, 3)', 'integrate(x*y, (y), 3, x)'], ['integrate(x y, y, z, x)', 'integrate(x*y, z, x, y)'], ['integrate(integrate(x y, y, 0, x), x, 0, 1)', 'integrate(integrate(x*y, 0, x, y), 0, 1, x)'], ['limit(x y, y, x)', 'limit(x*y, (x), y)'], ['integrate(y², y, 3)', 'integrate(y^2, (y), 3, y)']]) { all({ [t]: e, [e]: e }); }
  assert.deepEqual(converted('((5*m)+(3*ft)) to cm'), ['', '((5*m)+(3*ft))', ' to cm']);
  assert.deepEqual(converted('255 to base 7'), ['', '255', ' to base 7']);
  for (const t of ['2 + 3', 'total 3', 'x']) assert.deepEqual(converted(t), ['', t, '']);
  assert.deepEqual(converted('(16^2)*percent')[1], '(16^2)*(1/100)');
  assert.deepEqual(converted('expand ((x+1)^2)'), ['expand ', '((x+1)^2)', '']);
  assert.deepEqual(converted('expand ((x+1)^2) to hex'), ['expand ', '((x+1)^2)', ' to hex']);
});

test('TR29 what 2.2.0 answered and the tree refused or read as letters (against-old, NG-215 to NG-219)', () => {
  all({ 'sum(k, k, 1, 10) = 55': 'sum(\\k, 1, 10, \\k) = 55', 'integrate(t^2, t, 0, 3) = 9': 'integrate(\\t^2, 0, 3, \\t) = 9', 'f(x) = x^2': 'f(x) = x^2', 'sin(x) := 3': 'sin(x) := 3',
    '6 plus 2': '6+2', '6 MINUS 2': '6-2', '2 + minus 3': '2+(-3)', '6 times 2': '6*2', 'x per y': 'x/y', '100 km per 2 h': '(100*km)/(2*h)', 'times(2, 3)': 'times(2, 3)', 'per = 3': 'per = 3',
    '3 R_∞': '3*rydberg', '2/R_☉²': '2/(solar_radius^2)', '{(1, 2), (3, 4)}': '[1, 2; 3, 4]', '{(1, 2), 3}': '((1, 2), 3)', '{1, 2}': '[1, 2]' });
  // (NG-818: a row in brackets of its own, worked out, or a matrix; NG-817: { after a space begins an element, as ( and [ do)
  all({ '{((1, 2)), 3}': '(((1, 2)), 3)', '{[[1, 2]], 3}': '([[1, 2]], 3)', '{[1; 2], 3}': '([1; 2], 3)', '{2[1, 2], 3}': '(2*[1, 2], 3)', '{((1, 2)), (3, 4)}': '[1, 2; 3, 4]', '{1…3, 9}': '(colon(1, 3), 9)', '{((3, 4), 2), {1, 2}}': '(((3, 4), 2), [1, 2])', '{(gcd(1, 2), 3), (4, 5)}': '((gcd(1, 2), 3), (4, 5))', '{sin 1, x}': '[sin(1), x]' });
  all({ '[2 3 {1, 2}]': '[2, 3, [1, 2]]', '[{1, 2} π 3]': '[[1, 2], pi, 3]', '[2 {4}]': '[2, (4)]', '[2+3 {1, 2}]': '[2+3, [1, 2]]', '[2, 3{1, 2}]': '[2, 3*[1, 2]]' });
  // (NG-819: value ± one ± another, and the unit of all)
  all({ '5 ± 0.1 ± 0.02 m': '(5±(0.1±0.02))*m', '5±0.1±0.2 m/s': '((5±(0.1±0.2))*m)/s', '5 ± 0.1 ± 0.2π': '(5±(0.1±0.2))*pi', '5 ± 1% ± 0.2 m': '((uncertainty(5, 1/100))±0.2)*m', '10 ± 5 ± 2': '10±(5±2)', 'x ± 5 ± 2': 'x±(5±2)', '9 m ± 1 cm ± 1 mm': '(9*m)±((1*cm)±(1*mm))' });
});
test('TR27 the long names of units, with a prefix, and the units of one sign, are one name (NG-403 to NG-405)', () => {
  all({ '2 picoseconds': '2*picoseconds', '5 picotesla': '5*picotesla', '3 picoton': '3*picoton', '2 exasecond': '2*exasecond', '2 yoctosecond': '2*yoctosecond', '3 Gcd': '3*Gcd', '2 μΩ': '2*μΩ',
    '5 μBa': '5*μBa', '2 yarcsec': '2*yarcsec', '20℃': '20*°C', '5㎏': '5*kg', '3㎡': '3*(m^2)', '10 ㏄': '10*cc', '2 °Ra': '2*°R', '2℧': '2*S', '3 ㎞ to ㎝': '(3*km) to cm' });
  // (㎧, 30˚, 5©: a sign that is none of the calculation is said and not left out, as in 2.2.0: sin 30˚ was the sine of 30 radians, NG-340)
  for (const t of ['3㎧', 'sin 30˚', '5©']) assert.equal(parse(t).k, 'refused', t);
  all({ '5 +': '5', '5√': '5', "5'2": '((5*ft)+(2*in))', "5'11 to cm": '((5*ft)+(11*in)) to cm', "(5′2) × 3": '(((5*ft)+(2*in)))*3' });
  for (const t of ["5'6'", "5' 1/2", "5'2 m", "1'234.5"]) assert.equal(parse(t).k, 'refused', t); // (NG-339)
  // (㎧ is a quotient: left out as before, and said; what they are not: the function, π × a function, the letters of a product)
  all({ 'Gcd(12, 8)': 'gcd(12, 8)', 'picos(3)': 'pi*cos(3)', 'exasin(1)': 'e*x*asin(1)', '2 pin': 'word: pin | p·i·n' });
});
test('TR28 a capital K for the prefix k (D-147): one rule for every unit; not a name of its own, a variable, or K and a sign', () => {
  all({ '2 KiN': '2*KiN', '3 Kid': 'word: Kid | K·i·d', '3 Kib': '3*Kib', '2 Kin': 'word: Kin | K·i·n', '2 Kft': '2*kft', '5 Kg': '5*kg', '5Km': '5*km', '3 Khz': '3*kHz', '3 KHZ': '3*kHz', '2 Kw': '2*kW', '2 KWH': '2*(kW*h)', '1 KPa to atm': '(1*kPa) to atm', '4 KΩ': '4*kΩ', '2 lb to Kg': '(2*lb) to kg', '3 Kcal': '3*kcal', '5 Km²': '5*(km^2)' });
  all({ '5 K g': '5*K*g', '5 K·g': '(5*K)*g', '100 KHR': '100*KHR', '3 Kph': '3*Kph', '300 K': '300*K', '2 Kelvin': '2*Kelvin', KK: 'word: KK | K·K', Kc: 'word: Kc | K·c', '3 KiB': '3*KiB' });
});
// (2.2.0 sent k\\α; as one word the engine read Aωt as A·t, σ, α and θ as its constants and Heaviside's step, without a word)
test('NG-306 a Greek letter after others in a word is a letter of its own', () => {
  all({ 'rλ': 'r*\\λ', 'Aωt': 'A*\\ω*t', '2aθ²': '2*a*(\\θ^2)', 'aθ(2)': 'a*\\θ*(2)', 'nσ+1': '(n*\\σ)+1', 'aθx²': 'a*\\θ*(x^2)', 'abθ': 'ab*\\θ', 'kαx': 'k*\\α*x', 'rλμ': 'r*\\λ*\\μ', 'cosAωt': 'cos(A*\\ω*t)' });
  // (the names of the engine, the units, a name with _ or with a capital Greek letter: as they are)
  all({ 'mα': 'mα', 'aε0': 'a*ε0', '5 μm': '5*μm', '3 kμs': 'word: kμs', 'xα_1': 'xα_1', 'a_θ': 'a_θ', 'Δθ': 'Δθ', 'kΩ': 'kΩ' });
  const long = 'aθ'.repeat(5000), t0 = Date.now(); assert.equal(sent(long).split('\\').length, 5001); assert.ok(Date.now() - t0 < 4000);
});
test('NG-132 a whole word that is a unit is not cut after its k', () => {
  all({ '2 kyd': '2*kyd', '2kyd': '2*kyd', '2 kx': '2*1000*x', '2kx': '2*1000*x', '2 kxy': '2*1000*x*y' });
});
test('TR30 a where inside brackets: its values are put in there (NG-500)', () => {
  all({ '(x+1 where x = 2) − 0': '((2)+1)-0', 'sin(x where x = 2)': 'sin(2)', '((x+1) where x = 2) * 3': '(((2)+1))*3', '(x+y where x = 2, y = 3)²': '((2)+(3))^2', 'max(x where x = 1, 3)': 'max(1, 3)', '(x where x = 2) + x': '((2))+x',
    '(sum(x, x, 1, 3) where x = 2) + 1': '(sum(x, 1, 3, x))+1', '(diff(x², x) where x = 3) + 1': '(diff(x^2, x, 1, 3))+1', '(diff(x²) where x = 3) × 2': '(diff(x^2, x, 1, 3))*2', '(a b where a = 2 and b = 3) + 1': '((2)*(3))+1', '(x + a where x = 2) where a = 5': '((2)+\\a) where \\a = 5' });
  for (const t of ['(∫ x dx where x = 2) + 1', '(x where x > 2) + 1']) assert.equal(parse(t).k, 'refused', t);
  assert.equal(parse('sin(x where x = 2)', true).k, 'call'); // (being typed: the where is there, to be drawn)
});
test('TR31 3 sec with nothing after it: s or sec(…) is said (NG-125)', () => {
  const said = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.first + ' | ' + n.second : n.k; };
  assert.equal(said('3 sec'), '3 s | 3 sec(…)'); assert.equal(said('5 m/sec'), 'm/s | m/sec(…)'); assert.equal(said('100 m / 9.58 sec'), '9.58 s | 9.58 sec(…)'); assert.equal(said('2 min 3 sec + 1'), '3 s | 3 sec(…)');
  for (const t of ['3 sec 2', '3 sec x', 'sec(3)', '3 sec(2)', '2 sec²(3)', '3 sec |x|', '10 arcsec', 'sec 3', '3 seconds']) assert.notEqual(said(t).includes('|'), true, t);
});
test('NG-412 the argument of a function of texts is the text as it was typed; NG-413 the spaces between the digits of a base; NG-414 atom Fe; NG-415 the hadamard of one list', () => {
  all({
    'len(2x)': 'len("2x")', 'characters(1+2i)': 'characters("1+2i")', 'len(π)': 'len("π")', 'len(10%)': 'len("10%")', 'len(x²)': 'len("x²")', 'code(+)': 'code("+")', 'characters(12 34)': 'characters("12 34")', 'len(rate)': 'len("rate")',
    'concatenate(2x, 3, a b)': 'concatenate("2x", 3, "a b")', 'code(2x, 1)': 'code("2x", 1)', 'len²(2x)': 'len("2x")^2', 'len^2 20%': 'len("20%")^2', 'len(2x) where x = 3': 'len("2x") where x = 3', 'f(k) := len(k)': 'f(\\k) := len(\\k)', 'len 2x + 1': 'len("2x")+1',
    'len(abc)': 'len(abc)', 'len(1.5)': 'len(1.5)', 'len(#1)': 'len(#1)', 'len("a b")': 'len("a b")', 'len(ans+1)': 'len(ans+1)',
    'hex(20%)': 'hex("20%")', 'hex 20%': 'hex("20%")', 'bin(1+1)': 'bin("1+1")', 'float(30°)': 'float("30°")', 'hex(12, 1+1)': 'hex(12, 1+1)', 'hex(1F+2)': 'hex(1F+2)', 'f(x) := hex(x+1)': 'f(x) := hex(x+1)',
    'hex(1F 2A)': 'hex("1F 2A")', 'hex(FF 1F)': 'hex("FF 1F")', 'bin(1010 1100)': 'bin("1010 1100")', 'hex(1F)': 'hex(1F)', 'hex 1F': 'hex(1F)', 'base(1F, 16)': 'base(1F, 16)', 'hex 1F 2': 'hex(1F)*2',
    'atom Fe': 'atom(Fe)', '2 atom Fe + 1': '(2*atom(Fe))+1', 'planet mars': 'planet(mars)', 'atom(Fe, weight)': 'atom(Fe, weight)',
    '2hadamard([1 2])': '2*hadamard([1, 2])', '2 hadamard([1 2])': '2*hadamard([1, 2])', 'pi hadamard([1 2])': 'pi*hadamard([1, 2])', '2 hadamard (3)': 'hadamard(2, (3))', '[1 2] hadamard([3 4])': 'hadamard([1, 2], ([3, 4]))', '7 mod(5)': 'mod(7, (5))'
  });
});
test('TR40 factorize, factor and expand before an expression say what is done to it (NG-134)', () => {
  all({ 'factor 360': '360 to factors', 'factorize 360': '360 to factors', 'Factorise x²−1': '((x^2)-1) to factors', 'factor (x²-1)': '((x^2)-1) to factors', 'factorize −360': '(-360) to factors', 'expand (x+1)²': 'expand ((x+1)^2)',
    '(x+1)^2 to expand': 'expand ((x+1)^2)', 'expand (x+y)² where y = 2': 'expand ((x+y)^2) where y = 2', 'factorize 360 to hex': '360 to factors to hex', 'expand (x+1)² to hex': 'expand ((x+1)^2) to hex',
    'factor(360)': 'factor(360)', 'factor(360) + 1': 'factor(360)+1', 'factor = 3': 'factor = 3' });
  const n = parse('expand (x+1)²'); assert.equal(n.k === 'to' && n.x.a, 7);
});
test('TR41 ℜ and ℑ are functions, with a power after their brackets as any (NG-135)', () => {
  all({ 'ℜ(1+2i)^2': 're(1+(2*i))^2', 'ℑ(3+2i)²': 'im(3+(2*i))^2', '2ℜ(z)': '2*re(z)', 'ℑ(1+2i)!': 'im(1+(2*i))!', 'ℑ(1+2i) + 1': 'im(1+(2*i))+1' });
});
test('TR42 bars that pair in two ways of another value, a plain number between them: said (NG-136)', () => {
  for (const t of ['2|-3|4|-5|', '|-3|4|-5|', '|-2|-3|-4|']) { const n = parse(t); assert.equal(n.k === 'refused' && n.why, 'unread', t); assert.equal(unclearBars(t)?.typed, t); }
  all({ '|2|x|-1|': 'abs((2*abs(x))-1)', '|3|x|-4|': 'abs((3*abs(x))-4)', '2|-3|4': '2*abs(-3)*4', '|x|+2|y|': 'abs(x)+(2*abs(y))', '3|-4|+5|-6|': '(3*abs(-4))+(5*abs(-6))' });
});
test('TR43 signs as a page or a keyboard has them (NG-137)', () => {
  // (∠30 is 1∠30, in the unit of angles that is set: cis(30) was of 30 radians whatever is set until 2.3.1, and was the value with degrees, NG-347)
  all({ '“2026-12-23” + 3 days': '"2026-12-23"+(3*days)', 'len(‘abc’)': 'len("abc")', '5’3”': '((5*ft)+(3*in))', '12” to cm': '(12*in) to cm', '5•2+1': '(5*2)+1', '∠30°': '(1∠(30*deg))', '∠30': '(1∠30)', '[1,2,3]⨯[4,5,6]': 'cross([1, 2, 3], [4, 5, 6])' });
  assert.equal(parse('"a “b” c"').k, 'text'); // (within a text they stay)
});
test('TR32 ¬ of ¬5 turns the bits back, ℑ( … ) typed is im, and |−3|4|−5| is read in two ways (NG-221 to NG-223)', () => {
  all({ '¬(¬5)': '~((~(5)))', '¬¬5': '~(~(5))', '¬(¬(1 > 2))': '!((!((1 > 2))))', 'ℑ((−1)^(1/5))^2': 'im((-1)^(1/5))^2', '2ℜ(3 + 4i)': '2*re(3+(4*i))', '|x|+2|−3|': 'abs(x)+(2*abs(-3))', '|x−1|−2|y|': 'abs(x-1)-(2*abs(y))', '|2 |−3|−4|': 'abs((2*abs(-3))-4)' });
  all({ '|2|x|−1|': 'abs((2*abs(x))-1)' });
  for (const t of ['2|−3|4|−5|', '|−3|4|−5|', '|x|y|−1|']) assert.equal(parse(t).k, 'refused', t);
});
test('TR33 log3(9): the base is right before the bracket (NG-224)', () => {
  assert.equal(forEngine(parse('log3(9)') as never), forEngine(parse('log₃(9)') as never));
  assert.equal(forEngine(parse('2 log7(x + 1)²') as never), forEngine(parse('2 log₇(x + 1)²') as never));
  all({ 'log2(8)': 'log2(8)', 'log10(100)': 'log10(100)', 'log23': 'log(23)', 'ln2(3)': 'ln(2*(3))' });
});
test('TR44 a unit of two letters with a power: kWh² is (kWh)² (NG-139)', () => {
  all({ '5 kWh²': '5*((kW*h)^2)', '30 kWh^-1': '30*((kW*h)^(-1))', '3 mAh^2': '3*((mA*h)^2)', '5 kWh^√4': '5*((kW*h)^sqrt(4))', '2 km²': '2*(km^2)', '6 N m²': '6*N*(m^2)', '6 Nm²': '6*(N*(m^2))' });
});
test('TR45 a tree as deep as that of brackets nested too deeply is refused too, however it grew (NG-140)', () => {
  for (const u of ['"', "'", '1±', '(1+']) assert.deepEqual(parse(u.repeat(6000)), { k: 'other', why: 'too deep' }, u);
  for (const u of ['1+', '2×', '5 ']) assert.notEqual(parse(u.repeat(6000) + '1').k, 'other', u); // (long, not deep)
});
test('TR34 log_3(9): the base is after _, in digits, e or π, also in { } and ( ) (NG-313)', () => {
  const as = (a: string, b: string): void => assert.equal(forEngine(parse(a) as never), forEngine(parse(b) as never), a);
  for (const t of ['(9)', ' 9', ' x', 'x', '(9)²', '²(9)', '√3', '|x|', '(x) + 1', ' (9)', '(x) = 2']) for (const b of ['log_3', 'log_{3}', 'log_{ 3 }', 'log_03']) as(b + t, 'log₃' + t);
  as('2xlog_3(9)', '2x log₃(9)'); as('log_2√3', 'log₂√3'); as('log_25(5)', 'log₂₅(5)'); as('log_(3)(9)', 'log₃(9)');
  all({ 'log_0.5(8)': 'log(8, 0.5)', 'log_2.5x': 'log(x, 2.5)', 'log_e(9)': 'log(9, e)', 'log_π 9': 'log(9, pi)', 'log_{pi}(9)': 'log(9, pi)', 'log_e²(9)': 'log(9, e)^2', 'log_e(x) = 2': 'log(x, e) = 2' });
});
test('TR35 log_x(9): a base that is no number is refused, not taken for 0 (NG-315); log_a(x) := … is the own function; log₃(x) = 2 is an equation, not the definition of a function log₃ (NG-316)', () => {
  for (const t of ['log_x(9)', 'log_a 9', 'log_ex', '2log_b(9)', 'log_', 'log_(3) 9', 'log_a(x) = 2']) assert.match(sent(t), /^(?:other|unread)/, t);
  assert.equal(parse('log_a(x) := 2x').k, 'define');
  for (const t of ['log₃(x) = 2', 'log₁₀(x) = 2', 'log_3(x) = 2', 'log3(x) = 2', ' log_{3}(x) = 2']) assert.equal(parse(t).k, 'rel', t);
  for (const t of ['f(x) = 2x', 'logs(x) = 2x']) assert.equal(parse(t).k, 'define', t);
});
test('TR36 9//2 g is (9//2) g, as 9/2 g (NG-314)', () => {
  const same = (t: string): void => assert.equal(forEngine(parse(t.replace('#', '//')) as never), forEngine(parse(t.replace('#', '\\')) as never), t);
  ['9#2 g', '7#2x', '9 m#2 m'].forEach(same);
  all({ '9//2 g': '(trunc(9/2))*g', '7//2 x': '(trunc(7/2))*x', '7//2x': 'trunc(7/(2*x))', '9 m//2 m': 'trunc((9*m)/(2*m))', '10//3//2': 'trunc(trunc(10/3)/2)', '7//2': 'trunc(7/2)' });
});
test('TR37 not before ∧, ∨, & and | is of what stands before the sign (NG-317)', () => {
  all({ 'not 1 ∧ 0': '(!(1)) & 0', 'not 0 | 1': '(!(0)) | 1', 'not 1 > 2 ∧ 1': '(!(1 > 2)) & 1', 'not p ∨ q': '(!(p)) | q', 'not 5 + 1': '!(5+1)', 'not 1 and 0': '(!(1)) and 0' });
});
test('TR38 ¬ beside ∧ and ∨ is "not" when all of it is true or false, and turns the bits over when it is not (NG-318)', () => {
  all({ '0 ∨ ¬1': '0 | (!(1))', '¬0 ∧ 1': '(!(0)) & 1', '¬1 ∨ (1 > 2)': '(!(1)) | (1 > 2)', '¬true ∨ ¬1': '(!(true)) | (!(1))', '1 ∧ (0 ∨ ¬1)': '1 & (0 | (!(1)))', '¬¬1 ∨ 0': '(!(!(1))) | 0', '0 ∨ ¬(1 and 0)': '0 | (!((1 and 0)))', '0 ∨ 1 ∨ ¬1': '0 | 1 | (!(1))' });
  all({ '¬5 ∨ 2': '(~(5)) | 2', '1 ∨ ¬5': '1 | (~(5))', '5 ∨ ¬1': '5 | (~(1))', '¬x ∨ 1': '(~(x)) | 1', '0 | ¬1': '0 | (~(1))', '1 ∧ ¬2 ∧ ¬1': '1 & (~(2)) & (~(1))' });
});
test('TR39 erf2% is of the number, as sin2% and erf 2% (NG-319); not of a function of several, max2, 3)', () => {
  assert.match(sent('max2.5'), /^(?:other|unread)/);
  all({ 'erf2%': 'erf(2/(10^2))', 'zeta2 + 1': 'zeta(2)+1', 'erf2.5': 'erf(2.5)', 'max2': 'max2', '2gamma3!': '2*gamma(3!)', 'atan2(1, 2)': 'atan2(1, 2)', 'min2': 'min2' });
});
test('TR46 a name right after the exponent of the key ×10ⁿ stays: 1.5ᴇ2ln(5) (NG-142)', () => {
  all({ '1.5ᴇ2ln(5)': '1.5E2*ln(5)', '1.5ᴇ2x': '1.5E2*x', '2ᴇ3sin(1)': '2E3*sin(1)', '1.5ᴇ−3x²': '1.5E-3*(x^2)', '1.5ᴇ2log10(x)': '1.5E2*log10(x)', '4ᴇ2kg': '4E2*kg', '1.5 E 3x': '1.5E3*x', '1.5ᴇ2': '1.5E2' });
});
test('TR47 a function that gives a text, in one that takes a text, is worked out: code(char(87)) (NG-143)', () => {
  all({ 'code(char(87))': 'code(char(87))', 'len(roman(5))': 'len(roman(5))', 'code(concatenate("a", "b"))': 'code(concatenate("a", "b"))', 'len(char(5)+char(6))': 'len("char(5)+char(6)")', 'len(2x)': 'len("2x")', 'len(sin(5))': 'len("sin(5)")' });
});
test('TR40 a function with a sign right after it, not its value: the value is missing (NG-320); at the end more may come', () => {
  for (const t of ['log2 + 1', 'exp2·3', 'log10!', 'sin%', 'ln² + 1', '(ln)', '√·3', 'max(ln, 3)', 'sin to 3']) assert.match(sent(t), /^hole/, t);
  all({ 'log2': 'log2()', 'sin²': 'sin()^2', 'exp2−1': 'exp2(-1)', 'rate = 3': 'rate = 3', 'Area = 4': 'Area = 4', '√+x': 'sqrt(x)' });
});

test('R19 units that are parts of one value are added, others multiplied, and nothing is written side by side (mixed.ts)', () => {
  all({ '5 ft 3 in × 2': '((5*ft)+(3*in))*2', '1 mi 3 yd 2 ft 5 in': '(1*mi)+(3*yd)+(2*ft)+(5*in)', '2 L 30 cL': '(2*L)+(30*cL)', '3 in 5 ft': '3*in*5*ft', '9 m 3 in': '9*m*3*in', '3 m 20 cm 5 kg': '((3*m)+(20*cm))*5*kg',
    '3 m 20 km': '3*m*20*km', '2k²': '(2*1000)^2', '3M^2': '(3*1000000)^2', '100+8%+2-5%': '(((100)*(1+(8/(10^2))))+2)*(1-(5/(10^2)))', '10%+20%+5': '(10/(10^2))+(20/(10^2))+5' });
});

test('NG-537 to NG-541 quantities written together, parts of one kind, units of more than one, and what has no value', () => {
  all({ '1h30m': '(1*h)+(30*min)', '1h30': '(1*h)+(30*min)', '1 h 30 m 5 s': '(1*h)+(30*min)+(5*s)', '6ft2in': '(6*ft)+(2*in)', '1m80': '(1*m)+(80*cm)', '1.5m80': 'word: m80', '6ft2': '6*ft2', '5m30s': 'bars: 5m30s | 5 min 30 s | 5 m × 30 s', '1h75': 'word: h75', '5 J2': '5*J2', 'A4 × 2': 'word: A4', 'T2 + 1': 'word: T2', 'm2 to ft2': 'm2 to ft2', '2h30 where h = 3': '(2*\\h*30) where \\h = 3', '1h30m where m = 2': '(1*h*30*\\m) where \\m = 2', '3d4h/2': '((3*d)+(4*h))/2', '(1h05)': '((1*h)+(05*min))',
    '2 kg 300 g': '(2*kg)+(300*g)', '300 g 2 kg': '300*g*2*kg', '2 kg 5 lb': '2*kg*5*lb', '10 s 5 ms': '(10*s)+(5*ms)', '2 cups 3 tbsp': '(2*cups)+(3*tbsp)',
    '5 lbs': '5*lb', '30 mins to h': '(30*min) to h', '3 secs': '3*s', '10 lb to kgs': '(10*lb) to kg', '5 Ns': '5*(N*s)', '8 fl  oz': '8*fl_oz', '5 qt': '5*liq_qt', '2 gal 3 quarts': '(2*gal)+(3*liq_qt)', '2 L to pints': '(2*L) to liq_pt', '8 fl oz/2': '(8*fl_oz)/2', '3 GB / 50 Mbps': '(3*GB)/(50*(Mbit/s))', '6 MB/s to Mbps': '((6*MB)/s) to Mbit/s', '5 ms': '5*ms', 'mins = 3': 'mins = 3', 'mins(3)': 'mins(3)' });
  const why = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.why : n.k; };
  assert.deepEqual(['2 to the 3', 'd/dx', 'dy/dx', '1E-31.000', '1e5.5', '1e5', '0x1E.8'].map(why), ['target', 'hole', 'hole', 'value', 'value', 'num', 'num']);
});
test('NG-573 a percentage in a function that takes what is written, a text or a number to look for, is over 100: replace(600%, 2, 3) is 6, not 600/10^3', () => {
  all({ 'replace(600%, 2, 3)': 'replace(600/100, 2, 3)', 'roman(20%)': 'roman(20/100)', 'replace(5‰, 2, 3) × 2%': 'replace(5/1000, 2, 3)*(2/(10^2))', 'sin(20%)': 'sin(20/(10^2))' });
});
test('NG-240 a percentage goes as a number over a power of ten, so that its exact form is shown; what is said of it is 9 / 100', () => {
  const said = { read: [], variable: [], large: false, infinite: false } as Said;
  assert.equal(forEngine(parse('9%+√2') as Tree, said), '(9/(10^2))+sqrt(2)');
  assert.equal(said.percent, true);
  assert.equal(hundreds('(9 / (10²)) + sqrt(2)'), '(9 / 100) + sqrt(2)');
  assert.equal(hundreds('3 / (10³) + 1 / (10⁴) + 10²'), '3 / 1000 + 1 / 10000 + 10²');
});
test('NG-244 a value put in for a variable keeps what was one argument one argument, and leaves none in its place', () => {
  const at = (t: string, by: Record<string, string>): unknown => forEngine(parse(substituted(t, by)) as Tree);
  const B = { x: '0.7', y: '0.3' };
  for (const [t, e] of [['sin xy', 'sin((0.7)*(0.3))'], ['sin x²', 'sin((0.7)^2)'], ['1/xy', '1/((0.7)*(0.3))'], ['√xy', 'sqrt((0.7)*(0.3))'], ['cos πx', 'cos(pi*(0.7))'], ['sinxy', 'sin((0.7)*(0.3))']]) assert.equal(at(t, B), e, t);
  assert.equal(substituted('sin 2x', B), 'sin 2(0.7)'); // (read the same: the text as it is typed)
  assert.equal(substituted('x²+y²', B), '(0.7)²+(0.3)²');
  assert.equal(substituted('2x + (', B), putAll('2x + (', { x: '(0.7)' })); // (not read: as it was)
});
test('NG-146 the word integral takes its dx as ∫ does: integral x² dx is x³/3 + C, not (x⁴/3 + Cx) d', () => {
  for (const f of ['x² ', '2x ', 'sin x ', '1/x ', 'e^x ', 'x + 1 ', '(x+1)(x-1) ', '(2x) ', 'dx/x|']) {
    const t = f.endsWith('|') ? f.slice(0, -1) : f + 'dx';
    assert.equal(sent('integral ' + t), sent('∫' + t), t);
    assert.equal(sent('Integrate ' + t), sent('∫' + t), t);
  }
  assert.equal(sent('integral t² dt'), sent('∫t² dt'));
  assert.equal(sent('integral xdx'), 'integrate(x)');
  assert.equal(sent('2 integral x dx + 1'), '(2*integrate(x))+1');
  assert.equal(sent('integral ln x dx + integral x dx'), 'integrate(ln(x))+integrate(x)');
  // (as before: arguments in brackets, dm a unit, × before dx, a sum after the brackets, the dx of an ∫ around it)
  assert.equal(sent('integral(x², x, 0, 1)'), 'integrate(x^2, 0, 1, x)');
  assert.equal(sent('integral x dm'), 'integrate(x)*dm');
  assert.equal(sent('integral x² × dx'), 'word: dx | d·x');
  assert.equal(sent('integral(x²) + 3 dx'), 'word: dx | d·x');
  assert.equal(sent('∫ integral(x²) dx'), 'integrate(integrate(x^2))');
});
test('TR50 an integral without limits is worked out before its variable gets a value: f(2) of ∫ x² dx was ∫ 2² dx = 4x + C, and is 8/3 + C (NG-728)', () => {
  const F: Record<string, { sig: string; expr: string }> = { ix: { sig: 'ix(x)', expr: 'integrate(x^2)' }, iy: { sig: 'iy(x)', expr: '1 + integrate(x^2, undefined, undefined, x)' }, ia: { sig: 'ia(a)', expr: 'integrate(a x)' } };
  useDefined(null, (f) => f in F, (f) => F[f] || null);
  try { all({ 'ix(2)': `(${of('(\\x__)^2', '2')})`, 'iy(2)': `(1+${of('(\\x__)^2', '2')})`, 'ia(2)': '(integrate((2)*x))', 'ia(x)': `(${of('(x)*(\\x__)', 'x')})` }); } finally { useDefined(null); }
  all({ '∫x² dx where x = 2': of('(\\x__)^2', '2'), '∫x² dx where y = 2': 'integrate(x^2) where y = 2', 'x² where x = 2': '(x^2) where x = 2' });
});
test('TR51 a sign and a number right after a name, with no space, are of it in a row: [3 m*2 4] is 3, 2 m and 4 (NG-729)', () => {
  all({ '[3 m*2 4]': '[3, m*2, 4]', '[2 s-1]': '[2, s-1]', '[3 m/2 4]': '[3, m/2, 4]', '[5 m/s 3]': '[(5*m)/s, 3]', '[3 kg*m 4]': '[(3*kg)*m, 4]', '[3 m^2 4]': '[3*(m^2), 4]', '[3 m * 2 4]': '[(3*m)*2, 4]' });
});
test('TR52 what is in a definition stands at its place in the whole text (NG-737)', () => {
  const t = 'f(x) := 1 + integrate(cos(x))', n = parse(t) as Tree, at = (x: Tree): string => t.slice(x.a, x.b);
  assert.ok(n.k === 'define' && n.x.k === 'sum'); assert.equal(at((n.x as Extract<Tree, { k: 'sum' }>).x[1].v), 'integrate(cos(x))');
});
test('TR50b an integral without limits in a function is worked out before its variable gets a value: f(2) of ∫ x² dx was ∫ 2² dx = 4x + C, and f(x) of integrate(x^2, x) +∞ (NG-728, NG-739)', () => {
  const F: Record<string, { sig: string; expr: string }> = { ix: { sig: 'ix(x)', expr: 'integrate(x^2)' }, iy: { sig: 'iy(x)', expr: '1 + integrate(x^2, x)' }, ia: { sig: 'ia(a)', expr: 'integrate(a x)' } };
  useDefined(null, (f) => f in F, (f) => F[f] || null);
  try { all({ 'ix(2)': `(${of('(\\x__)^2', '2')})`, 'iy(x)': `(1+${of('(\\x__)^2', 'x')})`, 'ia(2)': '(integrate((2)*x))', 'ia(x)': `(${of('(x)*(\\x__)', 'x')})` }); } finally { useDefined(null); }
});
test('TR53 seconds2 is a power of the unit as meter2 is, not sec(onds2); a chain after where is refused; a letter with its sign leaves the units of the values', () => {
  all({ seconds2: 'seconds2', second1: 'word: second1', meter2: 'meter2', sec5: 'sec(5)', '(\\m*\\g) where \\m = (2*kg) and \\g = ((9.8*m)/(s^2))': '(\\m*\\g) where \\m = (2*kg) and \\g = ((9.8*m)/(s^2))', '\\q where \\q = (2*cm) and \\c = 1 and \\m = 3': '\\q where \\q = (2*cm) and \\c = 1 and \\m = 3' });
  for (const t of ['a where a = 2 = 3', 'a where a = 2 m == 3 m']) assert.equal(parse(t).k, 'refused', t);
});
test('TR55 x == 3 asks and gives x no value: in brackets to the engine, and == again when written back (NG-580); a root of nothing is said', () => {
  all({ 'x == 3': '(x = 3)', 'x = 3': 'x = 3', 'x == 3 to hex': '(x = 3) to hex', '2x == 6': '(2*x) = 6', '∜': 'root()', '∜16': 'root(16, 4)' });
  assert.equal(typedText(parse('x == 3') as Tree), 'x==3');
});
test('TR56 the words of LaTeX that are no letters: not read as 5 × b × mod 3 (NG-581); a letter after \\ stays one', () => {
  for (const t of ['5\\bmod 3', '5\\bmod', '3\\ast 2', '5\\neq 3', '\\max(1,2)', '3\\not=2', '\\Gamma(5)', '2\\mu']) assert.equal(parse(t).k, 'refused', t);
  all({ '\\tx': '\\t*x', '\\m*2': '\\m*2' });
});
test('TR57 to h + min, ft + in, lb + oz: to the first, which the engine writes with the smaller ones (NG-582)', () => {
  all({ '100 min to h + min': '(100*min) to (h)', '1.8 m to ft+in': '(1.8*m) to (ft)', '70 kg to lb + oz': '(70*kg) to (lb)', '5 N to kg + m': '(5*N) to kg + m', '30 h to d + h + min': '(30*h) to (d)' });
});
test('TR58 a minus before degrees of °C or °F goes with their number (NG-583); a power in brackets, or before a space, after a letter and a function (NG-159)', () => {
  all({ '-10 °C = 14 °F': '((-10)*°C) = (14*°F)', '5 °C - 10 °C': '(5*°C)-(10*°C)', '-10 °C/s': '((-10)*°C)/s', '-10 celsius': '(-10)*celsius', '-10 K': '-(10*K)', '-10 F': '-(10*F)', '-x °C': '(-x)*°C', '-2x °C': '(-2)*x*°C', '-(5+5) °C': '(-(5+5))*°C' });
  all({ 'nsin^(2)(3)': 'n*(sin(3)^(2))', 'nsin² 3': 'n*(sin(3)^2)', 'nsin^(-1)(0.5)': 'n*arcsin(0.5)', 'nln^(1/2)(3)': 'n*(ln(3)^(1/2))', 'npsi²(3)': '(npsi^2)*(3)', 'mmin²(3)': '(mmin^2)*(3)' });
});
test('TR59 °C and °F below the line are kelvin and rankine beside a K, a "to" and units that are put together; not beside a °C, ans or a name of one\'s own (NG-379)', () => {
  all({ '4186 J/(kg °C) × 2 kg × 10 K': '(4186*J)/(kg*kelvin)*(2*kg)*(10*K)', '4186 J/(kg °C)': '(4186*J)/(kg*kelvin)', '10 J/°C to J/K': '((10*J)/kelvin) to J/K', '10 J/K to J/°C': '((10*J)/K) to J/kelvin', '3 mV/°F × 9 K': '(3*mV)/rankine*(9*K)', '3 J °C^-1 × 2 K': '(3*J*(kelvin^(-1)))*(2*K)' });
  all({ '10 J/°C': '(10*J)/°C', '3 mV/°C × 50 °C': '(3*mV)/°C*(50*°C)', '10 J/°C × ans': '(10*J)/°C*ans', 'cq := 4186 J/(kg °C)': 'cq := (4186*J)/(kg*°C)', 'cq := 50 K/(90 °F/h)': 'cq := (50*K)/((90*rankine)/h)', '20 °C to °F': '(20*°C) to °F', '10 °C + 5 K': '(10*°C)+(5*K)', '5 J/°C × x where x = 10 °C': '((5*J)/°C*x) where x = (10*°C)', '10 °C/2 °C': '(10*°C)/(2*°C)' });
});
test('TR60 BTU and btu are Btu, after "to" too (NG-380)', () => {
  all({ '12000 BTU/h to kW': '((12000*Btu)/h) to kW', '1 btu to J': '(1*Btu) to J', '3517 W to BTU/h': '(3517*W) to Btu/h', '3 kBTU': '3*kBtu' });
});
test('TR61 a value given with "to" or "where" is given to its name: not in brackets, where the engine only compares (NG-167); x = 5 km to m gives x its value too (2.5.0), x == and (v = 5) are asked', () => {
  all({ 'd = 5 km to m': 'd = (5*km) to m', 'v = 36 km/h to m/s': 'v = ((36*km)/h) to m/s', 'v = 2x where x = 3': 'v = (2*x)/.(x = 3)', 'v = 2x + y where x = 3 and y = 2 m': 'v = ((2*x)+y)/.(x = 3 and y = (2*m))', 'v = x to m where x = 3 km': 'v = x/.(x = (3*km)) to m' });
  all({ 'x = 5 km to m': 'x := (5*km) to m', 'd == 5 km to m': '(d = (5*km)) to m', '(d = 5 km) to m': '(d = (5*km)) to m', '5 km = 5000 m to m': '((5*km) = (5000*m)) to m', 'x + 2 = 5 where x = 3': '((x+2) = 5) where x = 3', 'v = 2x where x = 3 and v = 6': '(\\v = (2*x)) where x = 3 and \\v = 6' });
});
test('TR63 m°C is a thousandth of a degree, after a slash a metre times °C: in a value, after "to" and in an answer used again (NG-175)', () => {
  all({ '50 m°C': '50*0.001*°C', '50 m°C + 1 K': '(50*0.001*°C)+(1*K)', '10000 m°C/W': '(10000*0.001*°C)/W', '5 µ°C': '5*0.000001*°C', '(5 m°C)/W': '(5*0.001*°C)/W', '5 K to m°C': '(5*K) to m°C', '10 K/W to m°C/W': '((10*K)/W) to m°C/W' });
  all({ '0.6 W/m°C': '(0.6*W)/(m*kelvin)', '5 J/(kg m°C)': '(5*J)/(kg*m*kelvin)', '5 J/(kg·m°C)': '(5*J)/(kg*(m*kelvin))', '0.6 W/(m K) to W/m°C': '((0.6*W)/(m*K)) to W/(m*kelvin)', '5 m °C': '5*m*°C', '2 mm°C': '2*mm*°C', '2 kg°C': '2*kg*°C', '5 k°C': '5*1000*°C' });
});
test('TR64 degrees per unit (0.5 °C/W, 3 °C/min) are a difference beside a K, wherever they stand (NG-181); per energy they may be a temperature; without a K they stay', () => {
  all({ '0.5 °C/W + 1.2 K/W': '((0.5*kelvin)/W)+((1.2*K)/W)', '1.2 K/W − 0.5 °C/W': '((1.2*K)/W)-((0.5*kelvin)/W)', '9 °F/h + 1 K/h': '((9*rankine)/h)+((1*K)/h)', '10 K/W + 1 m°C/W': '((10*K)/W)+((1*mkelvin)/W)', '2.5 °C/W × 20 W/(5 K)': '(2.5*kelvin)/W*(20*W)/(5*K)', '25 °C + 10 °C/W × 5 W + 2 K': '(25*°C)+((10*kelvin)/W*(5*W))+(2*K)' });
  all({ '0.5 °C/W + 0.7 °C/W': '((0.5*°C)/W)+((0.7*°C)/W)', '3 °C/min × 20 min + 25 °C': '((3*°C)/min*(20*min))+(25*°C)', '25 °C/eV × 1.38e-23 J/K': '(25*°C)/eV*(1.38e-23*J)/K', '25 °C + 5 K': '(25*°C)+(5*K)', '3 °C/min × 2 h': '(3*°C)/min*(2*h)' });
});
test('TR65 "in" between two amounts that measure the same is "to" (D-181); elsewhere the inch', () => {
  all({ '5 ft in cm': '(5*ft) to cm', '5 km in m': '(5*km) to m', '10 in in cm': '(10*in) to cm', '2 ft in in': '(2*ft) to in', '100 km/h in m/s': '((100*km)/h) to m/s', '20 °C in °F': '(20*°C) to °F', '5 USD in EUR': '(5*USD) to EUR', '(5 ft + 3 in) in cm': '((5*ft)+(3*in)) to cm' });
  // (two amounts side by side, a time, areas and volumes on both sides)
  all({ '5 ft 6 in in cm': '((5*ft)+(6*in)) to cm', '1 h 30 min in min': '((1*h)+(30*min)) to min', '1:30 in min': '(1+(30/60))*h to min', '100 m² in ft²': '(100*(m^2)) to ft²', '100 cm2 in in2': '(100*cm2) to in2', '10 ft³ in L': '(10*(ft^3)) to L', '5 N m in J': '(5*N*m) to J', '60 km/h in (m/s)': '((60*km)/h) to (m/s)' });
  all({ '30 min in 1:30': '30*min*in*(1+(30/60))', '3 kg in 2 lb': '3*kg*in*2*lb', '9 m 3 in in cm': '9*m*3*in*in*cm', '3 m in m^2': '3*m*in*(m^2)' });
  all({ '12 in': '12*in', '5 in cm': '5*in*cm', '5 kg in cm': '5*kg*in*cm', '3 in + 2 in': '(3*in)+(2*in)', '5 in to cm': '(5*in) to cm' });
});
test('TR70 kmh is km/h, before and after "to" alike (D-183); km h and km·h are products, and a name given stays', () => {
  all({ '100 kmh': '100*kph', '100kmh to m/s': '(100*kph) to m/s', '60 mph to kmh': '(60*mph) to kph', '10 m/s to KMH': '((10*m)/s) to kph', '30 mph in kmh': '(30*mph) to kph', '300 km / 100 kmh': '(300*km)/(100*kph)', '(100 kmh)^2': '(100*kph)^2', '100 kmh/s': '(100*kph)/s' });
  all({ '100 km h': '100*km*h', '100 km·h': '(100*km)*h', '100 kmh⁻¹': '100*(km*(h^(-1)))', '5 kWh': '5*(kW*h)', '5 kmh where kmh = 3': '(5*"kmh") where "kmh" = 3', '300 kcal to kcals': '(300*kcal) to kcal', '3 L to 2 qts': '(3*L) to 2 liq_qt' });
});
test('TR69 amounts side by side: added from the largest, also after a factor; the same unit twice, or a larger one after, is a product', () => {
  all({ 'x 5 ft 3 in': 'x*((5*ft)+(3*in))', '2 kg 1 h 5 min 3 s': '2*kg*((1*h)+(5*min)+(3*s))', '5 ft 3 ft': '5*ft*3*ft', '3 m 2 m': '3*m*2*m', '3 in 5 ft': '3*in*5*ft', '20 cm 3 m': '20*cm*3*m', '3 m 20 cm 5 mm': '(3*m)+(20*cm)+(5*mm)' });
});
test('TR68 what an expression measures: every part must be known, and the terms of a sum the same', () => {
  const of = (s: string): string | null => measureOf(parse(s) as Tree);
  assert.deepEqual(['5 ft + 3 in', '100 km/h', '5', '2 m^2', '3 m^-1', '1 h 30 min', '1:30', '(5 kg m)/s²', '4 m³ / 2 m'].map(of), ['L', 'L T-1', '', 'L2', 'L-1', 'T', 'T', 'L M T-2', 'L2']);
  assert.deepEqual(['5 ft + 3 kg', 'x + 3 ft', '3 ft + x', 'x^2', '2 x^2 m', '5 m^x', '5 furlong', '100 km/1:30', 'sin(3 m)'].map(of), Array(9).fill(null));
  assert.deepEqual(['5 s2', '5 kg3', '5 x2'].map(of), [null, null, null]); // (a power is written so of a length only: cm2, ft3)
  assert.deepEqual(['5 cm2', '2 ft3', '3 mm2', '4 m3'].map(of), ['L2', 'L3', 'L2', 'L3']);
  all({ '5 ft + 3 kg in cm': '(5*ft)+(3*kg*in*cm)' });
  // (plural names, ′ and ″, the names that the reading itself gives: a pint is liq_pt, and pt the point)
  all({ '5 meters in cm': '(5*meters) to cm', '3 pounds in kg': '(3*pounds) to kg', '5′ in cm': '(5*ft) to cm', '6″ in cm': '(6*in) to cm', '2 pints in L': '(2*liq_pt) to L', '2 qt in L': '(2*liq_qt) to L', '12 pt in mm': '(12*pt) to mm', '2 cups in mL': '(2*cups) to mL' });
});
test('TR66 9 to cm, 6:2: asked, not guessed (D-181); a time with two figures, a number form, an angle and a unit that is there go on', () => {
  const ask = (s: string): string => { const n = parse(s); return n.k === 'refused' ? n.first + ' | ' + n.second : n.k; };
  assert.deepEqual(['9 to cm', '100 to km', '100 to m', '2+3 to kg', '20 to K', '10 to USD', '6:2', '4:3 + 1'].map(ask), ['9 m to cm | 9 cm', '100 m to km | 100 km', '100 km to m | 100 m', '(2+3) g to kg | (2+3) kg', '20 °C to K | 20 K', '10 EUR to USD | 10 USD', '6:02 | 6 ÷ 2', '4:03 | 4 ÷ 3']);
  assert.deepEqual(['9 m to cm', '0.5 to %', '9 to hex', '45 to deg', '255 to bin', 'x to cm', 'ans to cm', '6:02', '12:30', '10:30 + 1:15', '1:2:3', 'total([1:3])'].map(ask), ['to', 'to', 'to', 'to', 'to', 'to', 'to', 'time', 'time', 'sum', 'time', 'call']);
});
test('TR81 the target of a conversion is meant by what is converted (S-14, S-16, S-23)', () => {
  const ask = (s: string): string => { const n = parse(s); return n.k === 'refused' ? n.first + ' | ' + n.second : n.k; };
  assert.deepEqual(['5k to cm', '2M to km', '5 M to L', '1.5k + 2 to cm'].map(ask), ['5k m to cm | 5k cm', '2M m to km | 2M km', '5 M mL to L | 5 M L', '(1.5k + 2) m to cm | (1.5k + 2) cm']);
  all({ '20 °C to F': '(20*°C) to °F', '68 °F to C': '(68*°F) to °C', '25 celsius to f': '(25*celsius) to °F', '300 K to c': '(300*K) to °C', '5 V to F': '(5*V) to F', '20  C  in  F': '(20*°C) to °F', '90\u00a0m\u00a0in\u00a0h': '(90*min) to h', '20 C to F': '(20*°C) to °F' });
  all({ '3000 rpm to Hz': '(3000*(1/min)) to Hz', '3000 RPM to kHz': '(3000*(1/min)) to kHz', '5 rev/s to Hz': '((5*1)/s) to Hz', '50 Hz to rpm': '((50*Hz)*rev) to rpm', '3000 rpm to rad/s': '(3000*rpm) to rad/s', '60 rpm to rev/s': '(60*rpm) to rev/s' });
});
test('TR84 the words found by the tests of the reading on 12-26: LN(5), aπ, lim x→0 …, and a name with a digit beside another of the user\'s, gm2', () => {
  all({ 'LN(5)': 'ln(5)', 'Ln(5)': 'ln(5)', 'aπ': 'a*pi', 'nπ/2': '(n*pi)/2' });
  for (const t of ['lim x→0 sin(x)/x', 'lim x → 0 (1/x)']) { const n = parse(t); assert.deepEqual(n.k === 'refused' && [n.why, n.text], ['unread', '→'], t); }
  useDefined(() => ['g', 'm2', 'a'], () => false, () => null);
  try { all({ 'foo(p, k2) := pk2': 'foo(\\p, "k2") := \\p*"k2"', 'gm2': 'g__v*m2', 'am2': 'a__v*m2', '5 gm2': '5*g__v*m2' }); } finally { useDefined(null); }
});
test('TR83 what stands after "to" is asked about and read as before it: 1 MB to Mb, 5 mpg to L/100 km', () => {
  for (const [t, one, two] of [['1 MB to Mb', 'to MB', 'to Mbit'], ['5 kN to kn', 'to kN', 'to knot'], ['1 GB to Gb', 'to GB', 'to Gbit'], ['3 m to dry', 'to d·r·y', 'to dr·y']]) { const n = parse(t); assert.deepEqual(n.k === 'refused' ? [n.why, n.first, n.second] : n.k, ['bars', one, two], t); }
  all({ '5 mpg to L/100 km': '(5*mpg) to (L/(100*km))', '5 mpg to L/100km': '(5*mpg) to (L/(100*km))', '5 km to m/s': '(5*km) to m/s' });
});
test('TR82 the angle of cis is in the unit that is set, as after ∠ (S-20)', () => {
  all({ 'cis(60)': '(1∠60)', '5 cis(30)': '5*(1∠30)', 'cis(30°)': '(1∠(30*deg))', 'cis(x)': '(1∠x)', 'cis([30, 60])': '[(1∠30), (1∠60)]' });
});
test('TR67 ⊕ is xor of the bits; min before values and a comma is the function (D-181), after a number and alone the minute', () => {
  all({ '5 ⊕ 3': '5 xor 3', 'min 3, 5': 'min(3, 5)', 'min 3, 5, 1': 'min(3, 5, 1)', '1 + min 3, 5': '1+min(3, 5)', '3 min': '3*min', 'min 3': 'min*3', '5 min 3, 5': '[5*min*3, 5]', '[min 3, 5]': '[min*3, 5]', '1 h 5 min + 3, 5': '[((1*h)+(5*min))+3, 5]' });
});
test('TR62 (2.5 °C/W) that a K is divided by is per kelvin (NG-173); not without a K, beside a °C, in a sum, or a temperature alone', () => {
  all({ '50 K/(2.5 °C/W)': '(50*K)/((2.5*kelvin)/W)', '50 K/(90 °F/h)': '(50*K)/((90*rankine)/h)', '(400 K − 350 K)/(2.5 °C/(W m))': '((400*K)-(350*K))/((2.5*kelvin)/(W*m))' });
  all({ '1/(2.5 °C/W)': '1/((2.5*°C)/W)', '125 °C/(2.5 °C/W)': '(125*°C)/((2.5*°C)/W)', '50 K/(2.5 °C)': '(50*K)/(2.5*°C)', '50 K/(25 °C/2 W)': '(50*K)/((25*°C)/(2*W))', '1.38e-23 J/K × 25 °C / eV': '(1.38e-23*J)/K*(25*°C)/eV', '2 L/(20 °C) × 300 K': '(2*L)/(20*°C)*(300*K)', '2.5 °C/W': '(2.5*°C)/W' });
});

test('TR-R1 (R-01, R-03 of fix-regress-4-231.md) with a letter of the user\'s: kg/m3, m/s2 and 5 m2 stay the units, R1 and 2m2 are asked, and a function that is not known is no product', () => {
  const own = (names: string[], want: Record<string, string>): void => { useDefined(() => names, () => false, () => null); try { all(want); } finally { useDefined(null); } };
  own(['m'], { '7850 kg/m3': '(7850*kg)/m3', '5 m2': '5*m2', '5 cm2': '5*cm2', '9.8 m/s2': '(9.8*m__v)/s2', '7850 kg/m^3': '(7850*kg)/(m__v^3)', '2m2': 'bars: 2m2 | 2m^2 | 2m × 2', 'm2 + 1': 'bars: m2 | m^2 | m × 2' });
  own(['s'], { '9.8 m/s2': '(9.8*m)/s2', '5 km/s2': '(5*km)/s2', 's2': 'bars: s2 | s^2 | s × 2' });
  own(['R'], { '1/R1 + 1/R2': 'word: R1 | R·1', 'R2': 'bars: R2 | R^2 | R × 2', '2R': '2*R__v' });
  own(['l', 'a', 'p', 'c', 'e', 'v', 't', 's'], { 'laplace(v t, t, s)': 'laplace(v*t__v, t__v, s__v)', 'ilaplace(1/s, s, t)': 'ilaplace(1/s__v, s__v, t__v)', 'pace(2, 3)': 'word: pace', 'cap(2)': 'c__v*a__v*p*(2)' });
  own(['h', 'p', 'n'], { '5 to hex16': '5 to hex16', '5 to fp32': '5 to fp32', '5 to bin16': '5 to bin16' });
  own([], { '60 km/h by 2 h': 'bars: by | × | ÷', '5 m by 3 m': 'bars: 5 m by 3 m | 5 m × 3 m | 5 m ÷ 3 m', 'x by y': 'bars: by | × | ÷', '5 gm2': '5*gm2', '3 gm²': '3*(g*(m^2))', '5 gm': '5*g' }); // (R-06, R-07)
  own(['e', 'x', 'p', 'a', 'n', 'd'], { 'expand((x+1)^2)': 'expand((x+1)^2)', 'expand (x+1)^2': 'expand ((x+1)^2)' });
});
// (CU-1, CU-2, 2.3.1) two currencies whose code is a name of the calculator too: NPR beside nPr, AWG (the Aruban florin) beside the wire gauge
test('NPR and AWG as money', () => {
  for (const t of ['100 USD to NPR', '100 usd to npr', '100 AWG to JPY', '100 AWG to €', '100 AWG → USD', '(1 (AWG)) / (1 (USD))', '22.375 (AWG)']) { const k = parse(t).k; assert.ok(k !== 'refused' && k !== 'other', t); }
  assert.equal(parse('5 to nPr').k, 'refused'); assert.equal(parse('5 to ncr').k, 'refused'); assert.match(sent('AWG(12)'), /^awg\(12\)$/i);
});
// (CU-3, 2.3.2) sek, mnt and kzt beside a money are the krona, the tögrög and the tenge; alone, or beside a time or each other, they are asked back as before
test('a word that is a unit or a money, converted from or to money', () => {
  for (const [t, w] of [['100 usd to sek', 'SEK'], ['$5 to mnt', 'MNT'], ['100 USD → kzt', 'KZT']] as const) { const n = parse(t); assert.ok(n.k === 'to' && n.to === w, t); }
  for (const [t, w] of [['100 sek to jpy', '100 SEK to JPY'], ['100 mnt to €', '100 MNT to €'], ['100 Sek to usd', '100 SEK to USD']] as const) assert.equal(sent(t).toUpperCase(), sent(w).toUpperCase(), t);
  for (const t of ['100 sek', '30 sek to min', '5 mnt to s', '60 sek to mnt']) assert.equal(parse(t).k, 'refused', t);
});
test('money by money for each hour is as metres by metres a second (VO-6): $100 ÷ $20/h is 5 h, as 100 $ ÷ 20 $/h', () => {
  for (const [t, want] of [['$100 ÷ $20/h', '$100 ÷ ($20/h)'], ['$100/$20/h', '$100 ÷ ($20/h)'], ['100 dollars ÷ 20 dollars/hour', '100 dollars ÷ (20 dollars/hour)'], ['100 dollars ÷ 20 dollars per hour', '100 dollars ÷ (20 dollars/hour)'], ['3 ÷ 4 yen/kg', '3 ÷ (4 yen/kg)'], ['$5/2 kg', '$5 ÷ (2 kg)'],
    ['100 USD ÷ 20 USD/h', '100 USD ÷ (20 USD/h)']] as const) assert.equal(sent(t), sent(want), t);
  all({ '$100 ÷ $20 × 3': '($*100)/($*20)*3', '$100/4': '($*100)/4', '1/2 dollars': '(1/2)*dollars', '10/2 dollars': '(10/2)*dollars', '$5/2': '($*5)/2' });
  // (÷ $1 is by a dollar: it went into what was before it, 6 km/2 h ÷ $3 was 6 km ÷ (2 h ÷ $3), 2.3.0 too)
  all({ '$5/2 kg ÷ $1': '($*5)/(2*kg)/($*1)', '6 km/2 h ÷ $3': '(6*km)/(2*h)/($*3)', '10 kg ÷ 2 kg/$': '(10*kg)/((2*kg)/$)', '$6/2 h/$3': '($*6)/(2*h)/($*3)', '$12/3 kg': '($*12)/(3*kg)', '2×$2/2 h': '2*($*2)/(2*h)', '4 dollars/4 dollars/h': '(4*dollars)/((4*dollars)/h)', ['8 ÷ $5/3 ' + 'km']: '8/($*5)/(3*km)' });
});

// (WR, 2.3.2) one meaning written in several ways is one value: handoff/integration/fix-more-3g-231.md
test('WR01 the number and its unit after ÷ are one, however they are written: $, the letters of a money before it, a fraction, brackets before', () => {
  for (const [t, want] of [['USD 100 ÷ USD 20/h', '(USD 100) ÷ ((USD 20)/h)'], ['USD 100/USD 20/h', '(USD 100) ÷ ((USD 20)/h)'], ['15 euros/25 euros/km', '(15 euros) ÷ ((25 euros)/km)'], ['100 USD/USD 20', '(100 USD) ÷ (USD 20)'], ['100/USD 20', '100 ÷ (USD 20)'], ['75 W × EUR 15÷0.75€/km', '75 W × (EUR 15) ÷ ((0.75 €)/km)'],
    ['10 L ÷ ½ L/min', '10 L ÷ ((½ L)/min)'], ['10 L ÷ 1½ L/min', '10 L ÷ ((1½ L)/min)'], ['USD ½ ÷ USD ½/h', '(USD ½) ÷ ((USD ½)/h)'], ['(15 mL)÷3 min', '(15 mL) ÷ (3 min)'], ['($3 + $5)/$2/h', '($3 + $5) ÷ (($2)/h)'], ['(3 km + 5 km)/2 km/h', '(3 km + 5 km) ÷ ((2 km)/h)'], ['(6 m)²/2 m', '(6 m)² ÷ (2 m)'],
    ['12 m ÷ 2 m ÷ $ 4', '(12 m) ÷ (2 m) ÷ ($ 4)']] as const) assert.equal(sent(t).replace(/[()]/g, ''), sent(want).replace(/[()]/g, ''), t);
  all({ 'USD 100/USD 20/h': '(USD*100)/((USD*20)/h)', '(15 mL)÷3 min': '(15*mL)/(3*min)', '10 L ÷ ½ L/min': '(10*L)/(((1/2)*L)/min)', '100/USD 20': '100/(USD*20)', '(9)/2 g': '((9)/2)*g', '9/2 g': '(9/2)*g', '60km/h × 1/2 h': '((60*km)/h*1/2)*h', '(4 m)×3/2 s': '((4*m)*3/2)*s', '(6 m)²/2 m': '((6*m)^2)/(2*m)' });
});
test('WR02 the unit after ÷ is all of it: N·m, kg·m/s², MB·s⁻¹, W/(m·K), kg/m3', () => {
  all({ '10 J ÷ 2 N·m': '(10*J)/((2*N)*m)', '10 J ÷ 2 N*m': '(10*J)/((2*N)*m)', '10 J ÷ 2 N×m': '(10*J)/((2*N)*m)', '10J÷2N×m': '(10*J)/(2*N)*m', '10J/2N*m': '(10*J)/(2*N)*m', '10J/2N·m': '(10*J)/((2*N)*m)', '10 J ÷ 2 N × m': '(10*J)/(2*N)*m', '10 J ÷ 2 N * m': '(10*J)/(2*N)*m', '10 J ÷ 2 N·3 m': '(10*J)/(2*N)*(3*m)', '10 N ÷ 2 kg·m/s²': '(10*N)/((2*kg)*m/(s^2))', '10 MB ÷ 200 MB·s⁻¹': '(10*MB)/((200*MB)*(s^(-1)))',
    '20 GB ÷ 120 MB/s · $ 15/s': '(20*GB)/((120*MB)/s)*($*15)/s', '12 m ÷ 2 W/(m·K)': '(12*m)/((2*W)/(m*K))', '12 m ÷ 2 W/(3 m)': '(12*m)/(2*W)/(3*m)', '12 m ÷ 2 W/(x)': '(12*m)/(2*W)/(x)', '2 m³ ÷ 2 kg/m3': '(2*(m^3))/((2*kg)/m3)', '10/5 N·m': '((10/5)*N)*m' });
});
test('WR03 for each of them, wherever it stands: 4 L a minute, EUR 12.5 a liter, 5 a day; miles, feet are "to"', () => {
  all({ '4 L a minute': '(4*L)/minute', '30L a minute × 60 s': '(30*L)/minute*(60*s)', '¾ L a minute': '((3/4)*L)/minute', 'EUR 12.5 a liter': '(EUR*12.5)/liter', '€10 a liter × 300 m²': '(€*10)/liter*(300*(m^2))', '100 L ÷ 4 L a minute': '(100*L)/((4*L)/minute)', '15 USD a day × 5 percent': '(15*USD)/day*(5*percent)', '5 MB a second / 60': '(5*MB)/second/60',
    '5 a day × 7 days': '5/day*(7*days)', '5 m² a day': '(5*(m^2))/day', '(2+3) L each minute': '((2+3)*L)/minute', '2 dollars a kilos': '(2*dollars)/kg', '5 a meter': '5*a*meter', '3 a + 2': '(3*a)+2', '3 m a': '3*m*a', '5 a': '5*a' });
  for (const t of ['5 km a miles', '5 m a feet', '100 dollars a euros']) assert.equal(parse(t).k, 'to', t);
});
test('WR04 the words of the signs before a bracket, a fraction and a root; ×(a, b) stays the function', () => {
  all({ '5 $ ÷ 3 times (6)': '(5*$)/3*(6)', '3 times(6)': '3*(6)', '2 times(3, 4)': '2*times(3, 4)', 'times(2, 3)': 'times(2, 3)', '30 MB minus (25 MB)': '(30*MB)-(25*MB)', '100 plus (3)': '100+(3)', '8 dollars divided by ¾ minutes': '(8*dollars)/((3/4)*minutes)', '0.5$ divided by 1.2 hr': '(0.5*$)/(1.2*hr)', '8 multiplied by √4': '8*sqrt(4)', '2.5 euros over 8': '(2.5*euros)/8',
    '(8%) of 200': '(8/(10^2))*200', '15 percent of 1/4 MB': '((15*percent)*1/4)*MB' });
  for (const t of ['60 km/h by 2 h', '5 divided', '5 minus', 'over 8', '(x) of 3', '½ sec', '2½ sec + 1 s', '(3 + 2) sec']) assert.equal(parse(t).k, 'refused', t);
});
test('WR05 square meters, cubic feet, meters squared: the power is of the unit', () => {
  all({ '4 square meters': '4*(meters^2)', '20m÷1.2 square meters': '(20*m)/(1.2*(meters^2))', '100 sq ft': '100*(ft^2)', '3 cubic meters to L': '(3*(meters^3)) to L', '5 m² to square feet': '(5*(m^2)) to feet^2', '5 L to cu in': '(5*L) to in^3', '5 kg per square meter': '(5*kg)/(meter^2)', '9.8 meters per second squared': '(9.8*meters)/(second^2)', '(3+2) squared': '(3+2)^2', 'x squared plus 2': '(x^2)+2',
    'square 5': 'square(5)', 'square(3) m': 'square(3)*m', '2 square x': '2*square(x)' });
  for (const t of ['4 squared meters', '5 m squared', '2sin(30) squared', '3 ft 2 in squared', '2½ minus 3/4 squared', 'x + 3 million squared', 'sin 30 squared', '5 squared 3', 'cubic x']) assert.equal(parse(t).k, 'refused', t);
});
test('WR06 5 W/m·K is by the m alone, as it was, and it is said', () => {
  const per = (t: string): string | undefined => { const said: Said = { read: [], variable: [], large: false, infinite: false }; forEngine(parse(t) as Tree, said); return said.per; };
  for (const [t, want] of [['5 W/m·K', 'm·K'], ['5 W/m K', 'm·K'], ['5 W/m*K', 'm·K'], ['5 W/m²·K·s', 'm²·K·s'], ['10 W ÷ 2 W/m·K', 'm·K'], ['5 W/m × K', undefined], ['5 W/(m·K)', undefined], ['60 km/h h', undefined], ['5 N·m/s', undefined], ['5 kg·m/s²', undefined]] as const) assert.equal(per(t), want, t);
  all({ '5 W/m·K': '(5*W)/m*K', '5 J/kg K': '((5*J)/kg)*K' });
});
test('WR07 a name, ans and #1 that hold a value with a unit are divided as it is: F/2 h after F := 100 km is by the 2 h, and half of it in hours after F := 9 (WR-13)', () => {
  const values: Record<string, string> = { F: '100 km', k: '9', w: '100 km ± 1 km', '#1': '100 km', '#2': '9', ans: '100 km', ans2: '9' };
  try {
    useDefined(() => ['F', 'k', 'w'], () => false, () => null, (n) => values[n] ?? null); useKept((n, line) => (line === 7 ? '9' : values[n] ?? null));
    all({ 'F/2 h': 'F__v/(2*h)', '2F/2 h': '(2*F__v)/(2*h)', 'k/2 h': '(k/2)*h', 'w/2 h': 'w/(2*h)', 'ans/2 h': 'ans/(2*h)', 'ans2/2 h': '(ans2/2)*h', 'ans/50 km/h': 'ans/((50*km)/h)', 'F ÷ 2 h': 'F__v/(2*h)' });
    values.F = '9'; values.ans = '9'; all({ 'F/2 h': '(F__v/2)*h', 'ans/2 h': '(ans/2)*h' }); values.F = '100 km'; values.ans = '100 km'; all({ 'F/2 h': 'F__v/(2*h)', 'ans/2 h': 'ans/(2*h)' }); // (the last readings are kept)
    assert.equal(inLine(7, () => sent('ans/2 h')), '(ans/2)*h');
    for (const [t, half] of [['#1/2 h', false], ['#2/2 h', true]] as const) { const n = parse(t); assert.equal(n.k === 'prod' && n.side, half, t); } // (half of it, times h)
  } finally { useDefined(null); useKept(null); }
  all({ 'x/5 s where x = 3 cm': '(x/(5*s)) where x = (3*cm)', 'x/5 s where x = 3': '((x/5)*s) where x = 3', '2x/5 s where y = 1 and x = ½ m': '((2*x)/(5*s)) where y = 1 and x = ((1/2)*m)' });
});

test('LO-1 a function at the end with nothing after it, and how it is written (9 square root was 9)', () => {
  for (const [t, name, way] of [['9 square root', 'square root', 'square root(9)'], ['100 log', 'log', 'log(100)'], ['30 sin(', 'sin', 'sin(30)'], ['9√(', '√', '√(9)'], ['2½ sin', 'sin', 'sin(2½)'], ['(2+3) sqrt', 'sqrt', 'sqrt(2+3)'], ['sqrt(9) factorial', 'factorial', 'factorial(sqrt(9))'],
    ['2+3 sin', 'sin', ''], ['5 root', 'root', ''], ['2+√(', '√', ''], ['5 km sqrt', 'sqrt', '']]) { const l = leftName(t); assert.ok(l, t); assert.deepEqual([l.name, l.way], [name, way], t); }
  for (const t of ['5 +', '2 × (', '5 mod', '5 nCr', 'sin', 'sin(', 'sin 5', '5 pi', '100 to', '9', '']) assert.equal(leftName(t), null, t);
});

test('SD1 the unit of an angle after a function without brackets is of the angle: sin 30 degrees was sin(30) × 1°, 0.5°', () => {
  all({
    'sin30 degrees': 'sin(30*degrees)', 'cos² 60 deg + 1': '(cos(60*deg)^2)+1', '2 sin 30 deg cos 60 deg': '2*sin(30*deg)*cos(60*deg)', 'tan x rad': 'tan(x*rad)', 'sin 30 deg × 2': 'sin(30*deg)*2', 'sin 30°': 'sin(30*deg)',
    'sin 30 km': 'sin(30)*km', 'asin 0.5 deg': 'asin(0.5)*deg', 'sin⁻¹ 0.5 deg': 'arcsin(0.5)*deg', 'sin 2 x': 'sin(2)*x', '0.4 sin(2x) rad': '0.4*sin(2*x)*rad',
    // (what cannot be meant is not worked out)
    'sin(30) deg': 'unread: deg', 'sin 1/2 deg': 'unread: deg', 'sin 30 deg²': 'unread: deg', '(2 sin 30) deg + 1': 'unread: deg', 'sin 30 deg 15': 'unread: 15'
  });
});

test('SD3 the word of a number is of the number: √4 million was √4 × 10⁶, 2 million^2 2 × 10¹²', () => {
  all({
    '√4 million': 'sqrt(4*million)', 'ln 2 million x': 'ln(2*million)*x', 'round 2.7 thousand': 'round(2.7*thousand)', 'abs -5 million': 'abs(-(5*million))', '√25 percent': 'sqrt(25)*percent', '3 × 2 million^2': '3*((2*million)^2)', '5 thousand!': '(5*thousand)!',
    '1/2 million': '(1/2)*million', '√4 k': 'sqrt(4)*k', '√4 + 3 million': 'sqrt(4)+(3*million)', 'sqrt(4) million': 'sqrt(4)*million'
  });
});

test('AD1 add (1+3) km and 7 km was 1, the "and" of logic: a sentence that is not read is said', () => {
  all({ 'add (1+3) km and 7 km': 'unread: add (1+3)', 'add(5, 6)': 'add(5, 6)', 'add([1, 2, 3])': 'add([1, 2, 3])', 'add(5)': 'add(5)', 'add(5)^2': 'add(5)^2', 'add(1+3) km and 7 km': 'unread: add(1+3)', 'add(5) and 6': 'unread: add(5)' }); // (add(5) is the function: a call by its bracket, with no "and" after it)
});

test('LN1 2 hours 30, 5 feet 6, 6 foot 2, 5 pounds 3 are asked about as 2 h 30 and 5 ft 6 are (2 hours 30 was 60 hours, without a word)', () => {
  for (const [t, a, b] of [['2 hours 30', '2 hours 30 min', '2 hours × 30'], ['1 hour 15', '1 hour 15 min', '1 hour × 15'], ['5 feet 6', '5 feet 6 in', '5 feet × 6'], ['6 foot 2', '6 foot 2 in', '6 foot × 2'], ['5 pounds 3', '5 pounds 3 oz', '5 pounds × 3'], ['1 meter 80', '1 meter 80 cm', '1 meter × 80'], ['1 kilo 500', '1 kilo 500 g', '1 kilo × 500'], ['3 days 4', '3 days 4 h', '3 days × 4'], ['10 minutes 30', '10 minutes 30 s', '10 minutes × 30']] as const) {
    const n = parse(t); assert.deepEqual(n.k === 'refused' && [n.why, n.first, n.second], ['bars', a, b], t);
  }
  for (const t of ['2 hours 30 minutes', '5 feet 6 inches', '2 hours × 30', '2 hours 30%', '3 dollars 5', '5 miles 3', '1 meter 5']) { const n = parse(t); assert.ok(n.k !== 'refused' || n.why !== 'bars', t); }
});

test('LO-3 a form after "to" stands alone or first: pi to 4 decimals was 4 × 7.85E21 dm·aL·s', () => {
  for (const w of ['decimals', 'decimal', 'binary', 'fraction', 'polar', 'factors', 'scientific', 'optimal', 'octal', 'mixed']) { assert.equal(parse('5 to ' + w).k, 'to', w); assert.equal(parse('5 to 4 ' + w).k, 'refused', '4 ' + w); }
  for (const t of ['pi to 4 decimal places', 'pi to decimal places', '5 km to 3 decimals']) assert.equal(parse(t).k, 'refused', t);
  for (const t of ['60 to base 7', '90 km/h to base units', '5 m to mixed ft', '5 to hex32', 'now to utc+9', '0.3 to 1/8', '1/3 to 12 h', 'pi to 3 pi', '5 km to 2 m', '5 to 2 hex']) assert.equal(parse(t).k, 'to', t);
});
test('MM-1: a metre and its centimetres by their names are one length, as 1 m 80 cm is: 1 meter 80 cm was 0.8 m²', () => {
  for (const [t, e] of Object.entries({ '1 meter 80 cm': '(1*meter)+(80*cm)', '2 metres 30 centimetres': '(2*metres)+(30*centimetres)', '3 liters 500 ml': '(3*liters)+(500*ml)', '2 kilograms 300 grams': '(2*kilograms)+(300*grams)', '1 tonne 200 kg': '(1*tonne)+(200*kg)', '3 cm 2 meters': '3*cm*2*meters' })) assert.equal(forEngine(parse(t) as never), e, t);
});
