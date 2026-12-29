// The LaTeX that other programs and people write, read as it is drawn (2.3.2, fix/more-6f-231, TX-1 … TX-3). Each is read by texread.ts and passes the gate of evidence.ts, which reads
// the LaTeX another way
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readTeX } from '../src/texread.ts';
import { typedText } from '../src/typed.ts';
import { ofTeX } from '../src/evidence.ts';
import { isStop } from '../src/gate.ts';
const read = (t: string): string => { const s = typedText(readTeX(t, (l) => 'fgh'.includes(l))), g = ofTeX(t, s, false); return isStop(g) ? 'STOP ' + String(g.what) + ': ' + s : s; };
const all = (l: readonly (readonly [string, string])[]): void => { for (const [t, want] of l) assert.equal(read(t), want, t); };

test('TX-1 the values of a function within { }, as SymPy writes them: a power after them is of the function, as it is drawn', () => {
  all([['\\ln{\\left(2 \\right)}^{2}', 'ln(2)^2'], ['\\log{\\left(2+3 \\right)}^{2}', 'log(2+3)^2'], ['\\sin{\\left(\\frac{\\pi}{6} \\right)}^{2}', 'sin(π/6)^2'], ['\\operatorname{asin}{\\left(\\frac{1}{2} \\right)}^{2}', 'asin(1/2)^2'],
    ['\\frac{\\log{\\left(5 \\right)}^{2}}{2}', 'log(5)^2/2'], ['\\ln{(2+3)}^2', 'ln(2+3)^2'], ['\\ln{\\left(2+3 \\right)}!', 'ln(2+3)!'], ['\\sin^{2}{\\left(x \\right)}', 'sin(x)^2'], ['\\max{\\left(2,3 \\right)}', 'max(2, 3)'], ['f{\\left(x \\right)}', 'f(x)']]);
  // (the same without the braces)
  for (const t of ['\\ln{\\left(2+3 \\right)}^{2}', '\\cos{\\left(\\frac{x}{3} \\right)}^{3}', '\\operatorname{erf}{\\left(x-1 \\right)}^{2}']) assert.equal(read(t), read(t.replace('{\\left', '\\left').replace('\\right)}', '\\right)')), t);
});
test('TX-1 controls: what is in the braces besides the bracket is of the function', () => all([['\\ln{2}^2', 'ln(2^2)'], ['\\ln 2^2', 'ln(2^2)'], ['\\ln{\\left(2\\right)+3}', 'ln((2)+3)'], ['{\\left(2+3\\right)}^{2}', '(2+3)^2'], ['e^{\\left(2+3\\right)}', 'e^(2+3)']]));
test('TX-2 a derivative at a point, with spaces and \\substack', () => all([['\\left. \\frac{d}{d x} x^{2} \\right|_{ x=2 }', 'diff(x^2, x, 1, 2)'], ['\\left. \\frac{d}{d x} x^{2} \\left(2 + 3\\right) \\right|_{\\substack{ x=2 }}', 'diff(x^2 (2+3), x, 1, 2)']]));
test('TX-3 brackets of another size, units in one \\text, °C, μ before its unit, \\boxed, \\mathrm {d}', () => all([['\\big(2+3\\big)^2', '(2+3)^2'], ['\\Big|\\frac{1}{2}-1\\Big|', 'abs(1/2-1)'], ['\\pi\\big(2\\big)', 'π (2)'],
  ['9.8\\,\\text{m/s}^2', '9.8 m/s^2'], ['5\\text{ kg}\\times 9.8\\text{ m/s}^2', '5 kg×9.8 m/s^2'], ['9.8\\,\\text{m/s²}', '9.8 m/s^2'], ['9.8\\,\\mathrm{m/s^2}', '9.8 m/s^2'], ['5\\,\\mathrm{m\\cdot s}', '5 m·s'], ['3\\,\\mathrm{N\\,m}', '3 N m'],
  ['1\\,\\mathrm{kg\\,m^2\\,s^{-2}}', '1 kg m^2 s^-2'], ['100\\,\\text{km/h} \\to \\text{m/s}', '100 km/h to m/s'], ['25^{\\circ}\\mathrm{C}', '25°C'], ['25^\\circ C', '25°C'], ['77\\,^{\\circ}F', '77°F'], ['2\\,\\mu\\mathrm{m}', '2 μm'], ['10\\,\\mu s', '10 μs'],
  ['\\boxed{42}', '42'], ['\\int _{0}^{1}x^{2}\\,\\mathrm {d} x', 'integrate(x^2, 0, 1)']]));
test('TB-1 5°26 and 5′6 in the textbook input are what they are on one line; with a space, a sign or a letter they are not', () => all([['5^{\\circ}26', '5°26′'], ['5^{\\circ}26+1', '5°26′+1'], ["5'6", '5′6″'], ['5^{\\circ}\\times 2', '5°×2'], ['5.5^{\\circ}2', '5.5°2']]));
test('TX-3 controls', () => all([['\\mu s', 'μ s'], ['2\\mu x', '2μ x'], ['\\frac{\\mu}{2}', 'μ/2'], ['30^\\circ', '30°'], ['3\\ \\text{kWh}', '3 kWh'], ['100\\,\\text{km}/\\text{h}', '100 km/h'], ['4.7\\,\\mathrm{k}\\Omega', '4.7k Ω'], ['\\sin(30^{\\circ})', 'sin(30°)']]));
test('TX-4 not stopped: a fraction over a fraction with a root of a fraction in it, an integral of a derivative', () => all([['\\frac{\\frac{1}{\\sqrt{\\frac{1}{2}}}}{3}', '1/√(1/2)/3'], ['\\frac{\\frac{1}{\\sqrt{\\frac{1}{2}}}}{\\sqrt{3}}', '1/√(1/2)/√(3)'],
  ['\\int_{1}^{2} \\frac{\\mathrm{d}}{\\mathrm{d}x}x^{2}\\,\\mathrm{d}x', 'integrate(diff(x^2, x), 1, 2)'], ['\\int_1^2 \\frac{dx}{x}', 'integrate(1/x, 1, 2)']]));
test('TX-4 controls: the gate still stops what is not the LaTeX', () => {
  for (const [tex, made] of [['\\frac{\\frac{1}{\\sqrt{\\frac{1}{2}}}}{3}', '1/(√(1/2)/3)'], ['\\ln{\\left(2+3 \\right)}^{2}', 'ln((2+3)^2)'], ['\\int_{1}^{2} \\frac{d}{dx}x^{2}\\,dx', 'integrate(diff(x^3, x), 1, 2)'], ['\\sin{\\left(\\frac{1}{2} \\right)} 12', 'sin((1/2)12)'], ['9.8\\,\\text{m/s}^2', '9.8 (m/s)^2'], ['2\\,\\mu\\mathrm{m}', '2 m']] as const) assert.ok(isStop(ofTeX(tex, made, false)), tex + ' as ' + made);
});
test('PT-DM the last of degrees, minutes, seconds and of feet without its sign, as on one line; the gate stops one that is not so (2.3.1, DK04)', () => {
  for (const [tex, want] of [['5\\degree2', '5°2′'], ['5\\degree30\'20', '5°30′20″'], ['5\'11', '5′11″'], ['\\sin(5\\degree30)', 'sin(5°30′)'], ['\\frac{5\\degree30}{2}', '5°30′/2'], ['5\\degree30+1', '5°30′+1'], ['5\\degree30x', '5°30x'], ['5\\degree30.5', '5°30.5'], ['5\\degree75', '5°75'], ['5.5\\degree30', '5.5°30'], ['x\\degree2', 'x°2'], ['5\'123', '5′123'], ['5\\degree30\'', '5°30′']] as const) assert.equal(read(tex), want, tex);
  assert.equal(isStop(ofTeX('5\\degree30x', '5°30′x', false)), true); assert.equal(isStop(ofTeX('5\\degree75', '5°75′', false)), true);
});
