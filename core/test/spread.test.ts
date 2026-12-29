// a ± b in the three readers and writers: as it is typed (tree.ts), as the textbook input has it (texread.ts), as it is written back (typed.ts); NG-509, NG-510, NG-511
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { typedText } from '../src/typed.ts';
import { readTeX } from '../src/texread.ts';
import { useDefined } from '../src/symbols.ts';
import { unsure } from '../src/asks.ts';

const bare = (s: unknown): string => String(s).replace(/ /g, ''), sent = (n: Tree): string => bare(forEngine(n)), read = (t: string): Tree => { const n = parse(t); assert.ok(n.k !== 'other' && n.k !== 'refused', t); return n as Tree; };
// typed; to the engine; the same in the notation
const ROWS: readonly (readonly [string, string, string])[] = [
  ['12±2π', '(12±2)*pi', '12\\pm2\\pi'], ['9±1 m', '(9±1)*m', '9\\pm1\\mathrm{m}'], ['2×9±1', '2*(9±1)', '2\\times9\\pm1'],
  ['9 m±1 cm', '(9*m)±(1*cm)', '9\\mathrm{m}\\pm1\\mathrm{cm}'], ['3×9 m±1 cm', '3*((9*m)±(1*cm))', '3\\times9\\mathrm{m}\\pm1\\mathrm{cm}'], ['9 m±1 cm×2', '((9*m)±(1*cm))*2', '9\\mathrm{m}\\pm1\\mathrm{cm}\\times2'],
  ['9 m±1 cm+3 mm', '((9*m)±(1*cm))+(3*mm)', '9\\mathrm{m}\\pm1\\mathrm{cm}+3\\mathrm{mm}'], ['-9 m±1 cm', '-((9*m)±(1*cm))', '-9\\mathrm{m}\\pm1\\mathrm{cm}'], ['9 m±1 cm±2 mm', '(9*m)±((1*cm)±(2*mm))', '9\\mathrm{m}\\pm1\\mathrm{cm}\\pm2\\mathrm{mm}'],
  ['2 m/s±0.1 m/s', '((2*m)/s)±((0.1*m)/s)', '2\\mathrm{m}/\\mathrm{s}\\pm0.1\\mathrm{m}/\\mathrm{s}'], ['3×2 m/s±0.1 m/s', '3*(((2*m)/s)±((0.1*m)/s))', '3\\times2\\mathrm{m}/\\mathrm{s}\\pm0.1\\mathrm{m}/\\mathrm{s}'],
  ['9 m²±1 m²', '(9*(m^2))±(1*(m^2))', '9\\mathrm{m}^{2}\\pm1\\mathrm{m}^{2}'], ['9 m/2±1', '(9*m)/(2±1)', '9\\mathrm{m}/2\\pm1'], ['6/x±1', '6/(x±1)', '6/x\\pm1'],
  ['2x±1', '(2*x)±1', '2x\\pm1'], ['3(4+5)±1', '(3*(4+5))±1', '3(4+5)\\pm1'], ['30°±1°', '(30*deg)±(1*deg)', '30^{\\circ}\\pm1^{\\circ}'], ['5!±1', '(5!)±1', '5!\\pm1'], ['sin(x)±1', 'sin(x)±1', '\\sin(x)\\pm1'],
  ['9±1%', 'uncertainty(9,1/100)', '9\\pm1\\%'], ['9±1‰', 'uncertainty(9,1/1000)', '9\\pm1‰'], ['9±1‱', 'uncertainty(9,1/10000)', '9\\pm1‱'], ['9 m±1%', 'uncertainty(9*m,1/100)', '9\\mathrm{m}\\pm1\\%'], ['9‰±1‰', 'uncertainty(9/(10^3),1/1000)', '9‰\\pm1‰']
];
// (a ± b ± c as it stands, NG-331: in brackets x ± 5 ± 2 was x ± √29, not x ± 7 as in 2.2.0 and as 10 ± 5 ± 2 is; the numbers are the same)
test('SP1 what ± is of: the number before it, or all that stands side by side (typed, and in the notation)', () => {
  for (const [t, want, tex] of ROWS) { assert.equal(sent(read(t)), want, t); assert.equal(sent(readTeX(tex)), want, tex); }
  for (const [t, want] of [['2^3±1', '(2^3)±1'], ['9 m^2±1 m^2', '(9*(m^2))±(1*(m^2))'], ['9 m^-2±1 m^-2', '(9*(m^(-2)))±(1*(m^(-2)))'], ['9 m/s^2±1 m/s^2', '((9*m)/(s^2))±((1*m)/(s^2))'], ['sin x±1', 'sin(x±1)'], ['30°15′±1′', '((30*deg)+(15*arcmin))±(1*arcmin)'], ['5 ft±3″', '(5*ft)±(3*in)'], ['x^2±1', '(x^2)±1'], ['(3 m)^2±1 m^2', '((3*m)^2)±(1*(m^2))'], ['x^2±1 m', '(x^2)±(1*m)'], ['√9±2', 'sqrt(9±2)'], ['√9 ± 2', 'sqrt(9)±2'], ['9±1 %', '(9±1)/(10^2)'], ['9 m ± 1 %', 'uncertainty(9*m,1/100)'], ['9±1% m', 'rem((9±1),m)']] as const) assert.equal(sent(read(t)), want, t);
});
// the tree without its places and without brackets that change nothing
const shape = (n: Tree): string => JSON.stringify(n, (k, v) => { if (['a', 'b', 'spaced', 'lone', 'wide', 'typed', 'plus'].includes(k)) return undefined; while (v && v.k === 'group') v = v.x; return v; });
test('SP2 what is written from the tree is read back the same', () => {
  const sides = ['9', '9 m', '9 m/s', '9 m²', '9 m^2', '2π', 'x', '2(3)', '5!', '(4+5)', 'x²', '30°', 'sin(x)', '9%'], tails = ['', '%', '‰', '‱'], round = ['A', '3×A', 'A×2', 'A/2', '2(A)', '(A)²', 'A+A', '-A', '(A) x', 'sin(A)', '2^(A)', 'A < 3', '(A)!'];
  let n = 0;
  for (const l of sides) for (const r of sides.slice(0, 8)) for (const p of tails) for (const w of round) {
    const t = w.replace(/A/g, l + ' ± ' + r + (r === '9' ? p : '')), k = parse(t);
    if (k.k === 'other' || k.k === 'refused') continue;
    const back = typedText(k); n++;
    assert.equal(shape(read(back)), shape(k), t + ' → ' + back);
  }
  assert.ok(n > 4000, String(n));
});
// (NG-513 to NG-517: the comparison of 6,840 pairs with 2.2.0, in LaTeX and with a decimal comma)
test('SP4 the textbook input reads as the field: degrees after ±, a quantity by a quantity, the key ×10ⁿ, rows of a matrix, $', () => {
  const T = String.raw, rows: readonly (readonly [string, string])[] = [
    [T`30\pm1\degree`, '(30±1)*deg'], [T`30\pm1^{\circ}`, '(30±1)*deg'], [T`30\degree\pm1\degree`, '(30*deg)±(1*deg)'],
    [T`9\,\mathrm{m}\div2\,\mathrm{s}`, '(9*m)/(2*s)'], [T`12\,\mathrm{V}/3\,\mathrm{A}`, '(12*V)/(3*A)'], [T`50\mathrm{m}\div10\mathrm{m}/\mathrm{s}`, '(50*m)/((10*m)/s)'], [T`9\div2\,\mathrm{g}`, '(9/2)*g'], [T`9\mathrm{m}\div2\,x`, '((9*m)/2)*x'],
    [T`1.5E3`, '1.5E3'], [T`1.5E-3+1`, '1.5E-3+1'], [T`1{,}5E3`, '1.5E3'], [T`\frac{1.5E3}{2E-2}`, '1.5E3/2E-2'], [T`\left(2\right)E3`, '(2)*1E3'], [T`\pi E3`, 'pi*1E3'], [T`1.5E`, '1.5'],
    [T`\left\lbrack1,2;3,4\right\rbrack`, '[1,2;3,4]'], [T`[1;2]`, '[1;2]'], [T`\max\left(1;2\right)`, 'max(1,2)'], [T`9\text{\$}`, '9*$'], [T`9\$`, '9*$']
  ];
  for (const [tex, want] of rows) assert.equal(sent(readTeX(tex)), want, tex);
  // (a text of the field for each, that reads the same)
  for (const [tex, want] of rows) assert.equal(sent(read(typedText(readTeX(tex)))).replace(/[()]/g, ''), want.replace(/[()]/g, ''), tex);
  assert.equal(sent(read(typedText(readTeX(T`9!=2\%`)))), '(9!)=(2/(10^2))');
});
test('SP5 the key ×10ⁿ in the field, with spaces or after what is no plain number; the minutes of a time with decimals', () => {
  for (const [t, want] of [['1.5 E 3', '1.5E3'], ['1.5E 3', '1.5E3'], ['1.5 E −3', '1.5E-3'], ['1000 E 3 m', '1000E3*m'], ['(2)E-3', '(2)*1E-3'], ['π E 3', 'pi*1E3'], ['1:30.5', '1+30.5/60'], ['1.5E3', '1.5E3']] as const) assert.equal(sent(read(t)).replace(/[()]/g, ''), want.replace(/[()]/g, ''), t);
  assert.equal(parse('1.5E').k, 'refused'); // (a number not typed to its end: it was 1.5 with a note, 2.2.0 gave no answer, NG-346)
  useDefined(() => ['E']);
  try { assert.equal(sent(read('2 E 3')), '2*E*3'); assert.equal(sent(readTeX('2E3')), '2*E*3'); } finally { useDefined(null); }
});
test('SP6 a unit with / after mod and after ±, a unit of any kind under a power, the body of Σ, 5 m/s beside a factor', () => {
  const T = String.raw;
  for (const [t, want] of [['7 m/s mod 2 m/s', 'mod((7*m)/s,(2*m)/s)'], ['7 m/s rem 2 m/s × 2', 'rem((7*m)/s,(2*m)/s)*2'], ['7 mod 2/3', 'mod(7,2)/3'], ['5(m/s) ± 1 m/s', '(5*(m/s))±((1*m)/s)'], ['9 m ± 1 cm / s', '((9*m)±(1*cm))/s'], ['2 Wh^2 ± 1 Wh^2', '(2*((W*h)^2))±(1*((W*h)^2))'],
    ['5 kWh^max(1,2)', '5*((kW*h)^max(1,2))'], ['kWh^sqrt(4)', '(kW*h)^sqrt(4)'], ['20 °C^√4', '20*(°C^sqrt(4))']] as const) assert.equal(sent(read(t)), want, t);
  for (const [tex, want] of [[T`\sum_{k=1}^{3}1/k`, 'sum(1/\\k,1,3,\\k)'], [T`\sum_{k=1}^{3}k\bmod2`, 'sum(mod(\\k,2),1,3,\\k)'], [T`\sum_{k=1}^{3}k\times2`, 'sum(\\k,1,3,\\k)*2'], [T`\sum_{k=1}^{3}k+1`, '(sum(\\k,1,3,\\k))+1'],
    [T`5\mathrm{m}/\mathrm{s}3\mathrm{s}`, '((5*m)/s)*(3*s)'], [T`7\mathrm{m}/\mathrm{s}\bmod2\mathrm{m}/\mathrm{s}`, 'mod((7*m)/s,(2*m)/s)'], [T`5\frac{\mathrm{m}}{\mathrm{s}}\pm1\mathrm{m}/\mathrm{s}`, '(5*(m/s))±((1*m)/s)'], [T`20\text{°C}\div2\,\mathrm{min}`, '(20*°C)/(2*min)'],
    [T`12\mathrm{V}\div4\,\Omega`, '(12*V)/(4*Ω)'], [T`5\mathrm{nCr}2+1`, 'comb(5,2)+1'], [T`\operatorname{nCr}\left(5,2\right)`, 'comb(5,2)'], [T`1:30+0:45`, '1+30/60+0+45/60'], [T`\text{1:30:15}`, '1+30/60+15/3600'], [T`\left\{1,2\right\}`, '[1,2]'], [T`\left\{2+3\right\}\times2`, '2+3*2']] as const) assert.equal(sent(readTeX(tex)).replace(/[()]/g, ''), want.replace(/[()]/g, ''), tex);
});
test('SP3 an uncertainty that was asked for is known in both ways it is written to the engine', () => {
  for (const t of ['9±1', 'uncertainty(9, 1/100)/2', '2*interval(1, 2)']) assert.equal(unsure(t), true, t);
  for (const t of ['9+1', 'x', 'sin(2)', '']) assert.equal(unsure(t), false, t);
});
test('SP7 ± is weaker than a power and is of all of it; 1.5×10^3 is one number, before ± and after it (NG-512)', () => {
  const rows: readonly (readonly [string, string, string])[] = [
    ['x^2 ± 1', '(x^2)±1', 'x^{2}\\pm1'], ['x² ± 1', '(x^2)±1', 'x^2\\pm1'], ['10^3 ± 5', '(10^3)±5', '10^{3}\\pm5'], ['5 ± 3^2', '5±(3^2)', '5\\pm3^{2}'], ['5 ± 10^-3', '5±(10^(-3))', '5\\pm10^{-3}'], ['2^3^2 ± 1', '(2^(3^2))±1', '2^{3^{2}}\\pm1'], ['2^-3 ± 1', '(2^(-3))±1', '2^{-3}\\pm1'],
    ['2x^2 ± 1', '(2*(x^2))±1', '2x^{2}\\pm1'], ['3×2^2 ± 1', '3*((2^2)±1)', '3\\times2^{2}\\pm1'], ['2^(3±1)', '2^(3±1)', '2^{3\\pm1}'], ['(2±1)^2', '(2±1)^2', '\\left(2\\pm1\\right)^{2}'], ['x^2 ± 5%', 'uncertainty(x^2,5/100)', 'x^{2}\\pm5\\%'],
    ['1.5×10^3 ± 5', '(1.5*(10^3))±5', '1.5\\times10^{3}\\pm5'], ['1.5·10³ ± 5', '(1.5*(10^3))±5', '1.5\\cdot10^3\\pm5'], ['-1.5×10^3 ± 5', '((-1.5)*(10^3))±5', '-1.5\\times10^{3}\\pm5'], ['1.5×10^-3 ± 2×10^-5', '(1.5*(10^(-3)))±(2*(10^(-5)))', '1.5\\times10^{-3}\\pm2\\times10^{-5}'],
    ['1500 ± 5×10^1', '1500±(5*(10^1))', '1500\\pm5\\times10^{1}'], ['1500 ± 5×2', '(1500±5)*2', '1500\\pm5\\times2'], ['2×1.5×10^3 ± 5', '2*((1.5*(10^3))±5)', '2\\times1.5\\times10^{3}\\pm5'], ['1.5×10^3 ± 5 + 1', '((1.5*(10^3))±5)+1', '1.5\\times10^{3}\\pm5+1'],
    // (NG-820: the unit after it is of all, as in 1500 ± 5 m)
    ['1.5×10^3 ± 5 m', '((1.5*(10^3))±5)*m', '1.5\\times10^{3}\\pm5\\mathrm{m}'], ['10^3 ± 5 m', '((10^3)±5)*m', '10^{3}\\pm5\\mathrm{m}'], ['2×1.5×10^3 ± 5 m', '2*(((1.5*(10^3))±5)*m)', '2\\times1.5\\times10^{3}\\pm5\\mathrm{m}'],
    ['1.5×10^3 ± 5 × 2', '((1.5*(10^3))±5)*2', '1.5\\times10^{3}\\pm5\\times2'], ['1.5×(10^3 ± 5)', '1.5*((10^3)±5)', '1.5\\times\\left(10^{3}\\pm5\\right)'], ['3 m×10^3 ± 5', '(3*m)*((10^3)±5)', '3\\mathrm{m}\\times10^{3}\\pm5'], ['1.5×10^3 ± 5%', 'uncertainty(1.5*(10^3),5/100)', '1.5\\times10^{3}\\pm5\\%'],
    ['1.5×10^3 m ± 5 m', '(1.5*((10^3)*m))±(5*m)', '1.5\\times10^{3}\\mathrm{m}\\pm5\\mathrm{m}'], ['9.1×10^-31 kg ± 2×10^-33 kg', '(9.1*((10^(-31))*kg))±(2*((10^(-33))*kg))', '9.1\\times10^{-31}\\mathrm{kg}\\pm2\\times10^{-33}\\mathrm{kg}'],
    ['1.5×10^3 m/s ± 5 m/s', '(1.5*((10^3)*m)/s)±((5*m)/s)', '1.5\\times10^{3}\\mathrm{m}/\\mathrm{s}\\pm5\\mathrm{m}/\\mathrm{s}'], ['1.5×10^3 m/s ± 5×10^1 m/s', '(1.5*((10^3)*m)/s)±(5*((10^1)*m)/s)', '1.5\\times10^{3}\\mathrm{m}/\\mathrm{s}\\pm5\\times10^{1}\\mathrm{m}/\\mathrm{s}'], ['5 ± 2 ± 1', '5±(2±1)', '5\\pm2\\pm1'], ['x ± 5 ± 2', 'x±(5±2)', 'x\\pm5\\pm2'], ['1.5×10^3 ± 5 ± 2', '(1.5*(10^3))±(5±2)', '1.5\\times10^{3}\\pm5\\pm2']
  ];
  for (const [t, want, tex] of rows) {
    assert.equal(sent(read(t)), want, t); assert.equal(sent(readTeX(tex)), want, tex);
    assert.equal(shape(read(typedText(read(t)))), shape(read(t)), t);
  }
});
const loose = (s: string): string => s.replace(/[()]/g, ''), T = String.raw;
test('SP7 ∫ and its dx, wherever a page has it: in brackets, over a line, with limits below and above (NG-529, NG-530)', () => {
  for (const [t, want] of [['∫(x dx)', 'integrate(x)'], ['2∫(x² dx)+1', '(2*integrate(x^2))+1'], ['∫(t² dt, 0, 1)', T`integrate(\t^2,0,1,\t)`], ['∫(dx/x)', 'integrate(1/x)'], ['∫dx/x', 'integrate(1/x)'], ['∫ x dx/(1+x²)', 'integrate(x/(1+(x^2)))'], ['∫ x dx/2+1', 'integrate(x/2)+1'],
    ['∫_0^1 x dx', 'integrate(x,0,1,x)'], ['∫₀¹ x dx × 2', 'integrate(x,0,1,x)*2'], ['∫_{0}^{2π} sin(x) dx', 'integrate(sin(x),0,2*pi,x)'], ['∫_-1^1 x dx', 'integrate(x,-1,1,x)'], ['∫₁² dt/t', T`integrate(1/\t,1,2,\t)`], ['∫₀¹∫₀¹ x y dx dy', 'integrate(integrate(x*y,0,1,x),0,1,y)'],
    ['∫(x+1)(x-1)dx', 'integrate((x+1)*(x-1))'], ['∫(∫ x dx) dy', 'integrate(integrate(x),undefined,undefined,y)'], ['∫(2x, x)', 'integrate(2*x)']] as const) assert.equal(loose(sent(read(t))), loose(want), t);
  for (const [tex, want] of [[T`\int\frac{dx}{x}`, 'integrate(1/x)'], [T`\int_0^1\frac{x\,dx}{2}+1`, '(integrate(x/2,0,1,x))+1'], [T`\int\frac{1}{x}dx`, 'integrate(1/x)'], [T`\int_1^2\frac{\mathrm{d}t}{t}`, T`integrate(1/\t,1,2,\t)`]] as const) assert.equal(loose(sent(readTeX(tex))), loose(want), tex);
  assert.throws(() => readTeX(T`\frac{dy}{dx}`)); // (it was y/x, NG-535)
});
test('SP8 the textbook input: a binomial, digits that come again, groups as they are printed, the comma of a keyboard, mod as a word, a definition (NG-527, NG-528, NG-531 to NG-534)', () => {
  const all = (rows: readonly (readonly [string, string])[], comma: boolean): void => { for (const [tex, want] of rows) assert.equal(loose(sent(readTeX(tex, undefined, comma))), loose(want), tex); };
  all([[T`\binom{5}{2}`, 'comb(5,2)'], [T`{}_5C_2+1`, 'comb(5,2)+1'], [T`2\times{}_{5}\mathrm{P}_{2}`, '2*perm(5,2)'], [T`0.\overline{3}`, '1/3'], [T`1.1\overline{6}`, '7/6'], [T`2\times0.\overline3`, '2*1/3'], [T`1{,}234.5`, '1234.5'], [T`1{,}234{,}567`, '1234567'], [T`1{,}5`, '1.5'],
    [T`\left|\begin{matrix}1&2\\3&4\end{matrix}\right|`, 'det([1,2;3,4])'], [T`7\operatorname{mod}3`, 'mod(7,3)'], [T`7\mathbin{\mathrm{mod}}3`, 'mod(7,3)'], [T`\operatorname{mod}\left(7,3\right)`, 'mod(7,3)'], [T`a:=5`, 'a__v:=5']], false);
  all([['1.234,5', '1234.5'], ['1.234.567,8', '1234567.8'], ['1.234.567', '1234567'], ['1,5+2', '1.5+2'], [T`1.234{,}5^2`, '1234.5^2'], [T`\max\left(1,5;2\right)`, 'max(1.5,2)'], [T`0{,}1\overline{6}`, '1/6'], [T`0,\overline{3}`, '1/3'], [T`1{,}234`, '1.234'], ['1.234', '1\u2024234']], true);
});
// found by tests/reading/explore.cjs (QCalc実装7, 12-23)
test('EX1 the field: a space more or another kind of space, the E of ×10ⁿ before a unit, !! in a row, a constant in capitals to a power', () => {
  for (const [t, want] of [['5 per  m', '5/m'], ['5\u00a0km\u00a0per\u00a0h', '(5*km)/h'], ['8 fl  oz', '8*fl_oz'], ['8 fl\u00a0oz', '8*fl_oz'], ['6  plus  2', '6+2'], ['1 to partial  fraction', '1 to partial fraction'], ['5 E3m', '5E3*m'], ['5 E3m²', '5E3*(m^2)'], ['5E\u00a0\u00a02', '5E2'], ['(2) E3m', '(2)*1E3*m'],
    ['[3!! 4]', '[3!!,4]'], ['[2 !3]', '[2,!(3)]'], ['[3! 4]', '[3!,4]'], ['PI^ln(2)', 'PI^ln(2)'], ['gamma²(3)', 'gamma(3)^2'], ['2^nx', '(2^n)*x'], ['2^km', '2^km'],
    ['1…2^2', 'colon(1,2^2)'], ['2^(1…3)', '2^(colon(1,3))'], ['2²…6', 'colon(2^2,6)'], ['1…3!', 'colon(1,3!)'], ['ln1.5ᴇ2', 'ln(1.5E2)'], ['π2ᴇ3', 'pi*2E3'], ['x2.5ᴇ−3', 'x*2.5E-3'], ['sin1.5ᴇ−2', 'sin(1.5E-2)'], ['3ᴇ4²', '(3E4)^2'], ['1.5ᴇ2x1.5ᴇ2', '1.5E2*x*1.5E2']] as const) assert.equal(sent(read(t)), bare(want), t);
});
test('EX2 the textbook input: 5!!!, to base 16, a percentage with +, 10% of ln 3, a power of more than a letter', () => {
  for (const [tex, want] of [['5!!!', '5!!!'], ['\\left(5!!\\right)!', '(5!!)!'], ['255\\to\\operatorname{base}\\left(16\\right)', '255 to base 16'], ['255\\to\\mathrm{hex}', '255 to hex'], ['+10\\%+10\\%', '10%+10%'], ['5-+3\\%', '5-3%'], ['e^{\\mathrm{ax}}', 'e^(a x)'], ['5\\mathrm{gm}', '5g'], ['100\\mathrm{kmh}', '100 kph'], ['100\\mathrm{kmh}^{-1}', '100 kmh^-1']] as const) assert.equal(typedText(readTeX(tex)), want, tex);
  assert.equal(typedText(read('100-ln(3) 10%')), '100-ln(3) 10%');
});
