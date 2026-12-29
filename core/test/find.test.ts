// The search of the history (2.4.0, H-1): core/src/find.ts. On the screen: tests/ui/test-histfind240.js.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { found } from '../src/find.ts';

const line = (n: number, expr: string, ...texts: string[]) => (q: string): boolean => found(q.split(' ').filter(Boolean), { n, expr }, [expr, ...texts], (w) => w.replace(/,/g, ''));
const yes = (f: (q: string) => boolean, ...l: string[]): void => { for (const q of l) assert.equal(f(q), true, q); };
const no = (f: (q: string) => boolean, ...l: string[]): void => { for (const q of l) assert.equal(f(q), false, q); };

test('as it is shown and as it was typed', () => {
  yes(line(14, '1980*1.1', '= 2178'), '1980*1.1', '1980 × 1.1', '1980×1.1', '1980 * 1.1', '1980', '2178', '1,980', '= 2178', '1980 ·');
  yes(line(3, 'sqrt(2)', '≈ 1.4142'), '√2', '√(2)', 'sqrt', 'sqrt(2)', 'sqrt 2');
  yes(line(3, '√(2)', '≈ 1.4142'), '√2', '√(2)', 'sqrt', 'sqrt(2)');
  yes(line(4, 'sin(30°)', '= 1/2'), 'sin30', 'sin(30', 'sin 30', '1÷2');
  yes(line(5, 'x^2+1', '= x2 + 1'), 'x2', 'x^2 + 1', 'x^2+1');
  yes(line(6, '2pi', '≈ 6.28'), 'π', '2π', 'pi');
});
test('and nothing else', () => {
  no(line(14, '1980*1.1', '= 2178'), '1980+1.1', '1980/1.1', 'rent', '1981');
  no(line(3, 'sqrt(2)', '≈ 1.4142'), '√3', 'sin');
  no(line(7, '[1 2]', '= [1 2]'), '12');
  no(line(8, '2*(3+4)', '= 14'), '(2*3)');
});
test('#8: line 8 and those that use it', () => {
  yes(line(8, '1+1', '= 2'), '#8');
  yes(line(9, '#8*2', '= 4'), '#8', '#9');
  no(line(80, '#81*2', '= 4'), '#8');
  no(line(9, '"#8"', '= "#8"'), '#8');
});
