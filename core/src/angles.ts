// QCalc core: the angles of the expressions that QCalc writes itself: the samples of the graphs, the dictionary of the symbols, the formulas of physics (2.2.1, D-146,
// R10 of handoff/quality/root-causes-221.md). They are written once, in radians, as a book has them, and radians() gives the text that means the same with the
// angle setting of the calculator. Until then each table had its own way ("@" and {…} for " rad", a pattern in the dictionary, " rad" typed by hand), and what was
// typed without one was worked out in degrees (PH-1, ST-1, SD-1, M4-1). tests/reading/own-angles.cjs works out every one of them in the three units.
import { parse, type Tree } from './tree.ts';
import { parts } from './write.ts';
import { CIRCULAR, oneOf } from './functions.ts';

/** A whole turn in the unit: 2π, 360 or 400, as it is written in an expression. */
export const fullTurn = (unit: string): string => ({ deg: '360', gra: '400' } as Record<string, string>)[unit] || '2π';

const INVERSE = new RegExp('^(?:a(?:rc)?(?:' + oneOf(CIRCULAR) + '|tan2)|arg)$');
// (an argument that " rad" can follow with no brackets: 3x, 2, √(x), π/6)
const plain = (n: Tree): boolean => /^(?:num|name|call|group|pow)$/.test(n.k) || (n.k === 'prod' && (!!n.side || n.x.every(({ v }) => v.k === 'num' || (v.k === 'name' && v.as === 'const')))); // (π/6)
/** An expression written in radians as one with the same answer in the unit of the settings: sin(3x) → sin(3x rad), sin(x + 1) → sin((x + 1) rad). An argument with an
 *  angle of its own (30°, x rad) stays, and so does one with {name}, a place that a value with its own unit is put in later. unit '': for every setting (nothing is left to
 *  it). answer: the answer in radians too, arcsin(1) → arcsin(1) to rad. */
export function radians(text: string, unit: string, answer = false): string {
  if (unit === 'rad') return text;
  const box: string[] = [], s = text.replace(/\{\w+\}/g, (m) => { box.push(m); return '\\v₀'; }), t = parse(s), at: [number, string][] = [];
  if (t.k === 'other' || t.k === 'refused') throw Error('radians: ' + text);
  (function walk(n: Tree): void {
    if (n.k === 'call' && !n.inverse && CIRCULAR.includes(n.name) && n.args.length === 1) {
      const x = n.args[0], b = !plain(x);
      if (!/°|\\v|(?<!\p{L})(?:rad|deg|gra)(?!\p{L})/u.test(s.slice(x.a, x.b))) at.push([x.a, b ? '(' : ''], [x.b, (b ? ')' : '') + ' rad']);
    }
    parts(n).forEach(walk);
  })(t);
  let out = s, k = 0;
  for (const [i, w] of at.sort((p, q) => q[0] - p[0])) out = out.slice(0, i) + w + out.slice(i);
  return out.replace(/\\v₀/g, () => box[k++]) + (answer && t.k === 'call' && (t.inverse || INVERSE.test(t.name)) ? ' to rad' : '');
}
