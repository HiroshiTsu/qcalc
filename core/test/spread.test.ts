// a ± b in the three readers and writers: as it is typed (tree.ts), as the textbook input has it (texread.ts), as it is written back (typed.ts); NG-509, NG-510, NG-511
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { typedText } from '../src/typed.ts';
import { readTeX } from '../src/texread.ts';
import { unsure } from '../src/asks.ts';

const bare = (s: unknown): string => String(s).replace(/ /g, ''), sent = (n: Tree): string => bare(forEngine(n)), read = (t: string): Tree => { const n = parse(t); assert.ok(n.k !== 'other' && n.k !== 'refused', t); return n as Tree; };
// typed; to the engine; the same in the notation
const ROWS: readonly (readonly [string, string, string])[] = [
  ['12±2π', '(12±2)*pi', '12\\pm2\\pi'], ['9±1 m', '(9±1)*m', '9\\pm1\\mathrm{m}'], ['2×9±1', '2*(9±1)', '2\\times9\\pm1'],
  ['9 m±1 cm', '(9*m)±(1*cm)', '9\\mathrm{m}\\pm1\\mathrm{cm}'], ['3×9 m±1 cm', '3*((9*m)±(1*cm))', '3\\times9\\mathrm{m}\\pm1\\mathrm{cm}'], ['9 m±1 cm×2', '((9*m)±(1*cm))*2', '9\\mathrm{m}\\pm1\\mathrm{cm}\\times2'],
  ['9 m±1 cm+3 mm', '((9*m)±(1*cm))+(3*mm)', '9\\mathrm{m}\\pm1\\mathrm{cm}+3\\mathrm{mm}'], ['-9 m±1 cm', '-((9*m)±(1*cm))', '-9\\mathrm{m}\\pm1\\mathrm{cm}'], ['9 m±1 cm±2 mm', '((9*m)±(1*cm))±(2*mm)', '9\\mathrm{m}\\pm1\\mathrm{cm}\\pm2\\mathrm{mm}'],
  ['2 m/s±0.1 m/s', '((2*m)/s)±((0.1*m)/s)', '2\\mathrm{m}/\\mathrm{s}\\pm0.1\\mathrm{m}/\\mathrm{s}'], ['3×2 m/s±0.1 m/s', '3*(((2*m)/s)±((0.1*m)/s))', '3\\times2\\mathrm{m}/\\mathrm{s}\\pm0.1\\mathrm{m}/\\mathrm{s}'],
  ['9 m²±1 m²', '(9*(m^2))±(1*(m^2))', '9\\mathrm{m}^{2}\\pm1\\mathrm{m}^{2}'], ['9 m/2±1', '(9*m)/(2±1)', '9\\mathrm{m}/2\\pm1'], ['6/x±1', '6/(x±1)', '6/x\\pm1'],
  ['2x±1', '(2*x)±1', '2x\\pm1'], ['3(4+5)±1', '(3*(4+5))±1', '3(4+5)\\pm1'], ['30°±1°', '(30*deg)±(1*deg)', '30^{\\circ}\\pm1^{\\circ}'], ['5!±1', '(5!)±1', '5!\\pm1'], ['sin(x)±1', 'sin(x)±1', '\\sin(x)\\pm1'],
  ['9±1%', 'uncertainty(9,1/100)', '9\\pm1\\%'], ['9±1‰', 'uncertainty(9,1/1000)', '9\\pm1‰'], ['9±1‱', 'uncertainty(9,1/10000)', '9\\pm1‱'], ['9 m±1%', 'uncertainty(9*m,1/100)', '9\\mathrm{m}\\pm1\\%'], ['9‰±1‰', 'uncertainty(9/1000,1/1000)', '9‰\\pm1‰']
];
test('SP1 what ± is of: the number before it, or all that stands side by side (typed, and in the notation)', () => {
  for (const [t, want, tex] of ROWS) { assert.equal(sent(read(t)), want, t); assert.equal(sent(readTeX(tex)), want, tex); }
  for (const [t, want] of [['2^3±1', '2^(3±1)'], ['9 m^2±1 m^2', '(9*(m^2))±(1*(m^2))'], ['9 m^-2±1', '(9*(m^(-2)))±1'], ['9 m/s^2±1 m/s^2', '((9*m)/(s^2))±((1*m)/(s^2))'], ['sin x±1', 'sin(x±1)'], ['30°15′±1′', '((30*deg)+(15*arcmin))±(1*arcmin)'], ['5 ft±3″', '(5*ft)±(3*in)'], ['x^2±1', 'x^(2±1)'], ['(3 m)^2±1 m^2', '((3*m)^2)±(1*(m^2))'], ['x^2±1 m', '(x^2)±(1*m)'], ['√9±2', 'sqrt(9±2)'], ['√9 ± 2', 'sqrt(9)±2'], ['9±1 %', '(9±1)/100'], ['9 m ± 1 %', 'uncertainty(9*m,1/100)'], ['9±1% m', 'rem((9±1),m)']] as const) assert.equal(sent(read(t)), want, t);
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
test('SP3 an uncertainty that was asked for is known in both ways it is written to the engine', () => {
  for (const t of ['9±1', 'uncertainty(9, 1/100)/2', '2*interval(1, 2)']) assert.equal(unsure(t), true, t);
  for (const t of ['9+1', 'x', 'sin(2)', '']) assert.equal(unsure(t), false, t);
});
