// QCalc core: the angles of the expressions that QCalc writes itself: the samples of the graphs, the dictionary of the symbols, the formulas of physics (2.2.1, D-146,
// R10 of handoff/quality/root-causes-221.md). They are written once, in radians, as a book has them, and radians() gives the text that means the same with the
// angle setting of the calculator. Until then each table had its own way ("@" and {…} for " rad", a pattern in the dictionary, " rad" typed by hand), and what was
// typed without one was worked out in degrees (PH-1, ST-1, SD-1, M4-1). tests/reading/own-angles.cjs works out every one of them in the three units.
import { parse, type Tree } from './tree.ts';
import { mapped, parts } from './tree.ts';
import { CIRCULAR, oneOf } from './functions.ts';
import { ownValue } from './symbols.ts';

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

// ---------------------------------------------------------------- an inverse function beside an angle (AN-1)
// arcsin(0.5) is a number in the unit of the settings (30, 0.523…), and 30° is an angle with its unit: the engine left arcsin(0.5) + 30° as it is, and arcsin(0.5) = 30° was false,
// whatever the unit is. The angle with a unit goes as a number in that unit too: 180° − 60° − arcsin(0.5) is 90 in degrees. In sin( … ) it is the other way round, as sin takes both,
// but not mixed. Only where every part is one of the two (arctan(1) + 45° + 1 stays as it is typed: 1 what?)
const WITH_UNIT = /^(?:°|deg|degrees?|rad|radians?|gra|gradians?|gon|arcmin|arcsec|mrad)$/;
const pure = (n: Tree): boolean => n.k === 'num' || (n.k === 'name' ? n.as === 'const' && /^(?:π|pi|e)$/.test(n.name) : /^(?:group|neg|pow|prod|sum|call)$/.test(n.k) && !(n.k === 'call' && (n.inverse || INVERSE.test(n.name))) && parts(n).every(pure));
/** 'unit': an angle with its unit, 45°, π/4 rad, 10°5′; 'number': of an inverse function, 2 arctan(1), arcsin(0.5) − arcsin(0.1), with angles with a unit beside it or not; '': anything else. */
type Kind = 'unit' | 'number' | '';
// (a name of the user's own is what its value is: θ := 30° an angle with its unit, a := arcsin(0.5) a number of an inverse function)
function ofOwn(name: string): Kind {
  const v = ownValue(name), t = v !== null && v.length < 200 && /°|rad|deg|gra|arc|\barg\b/.test(v) ? parse(v) : null;
  return t && t.k !== 'other' && t.k !== 'refused' ? kind(t) : '';
}
const kind1 = (n: Tree): Kind => (n.k === 'post' ? (WITH_UNIT.test(n.op) && pure(n.x) ? 'unit' : '') : n.k === 'name' ? (n.as === 'own' ? ofOwn(n.name) : n.as === 'word' && WITH_UNIT.test(n.name) ? 'unit' : '')
  : n.k === 'call' && (n.inverse ? CIRCULAR.includes(n.name) : INVERSE.test(n.name)) ? 'number' : '');
function kind(n: Tree): Kind {
  if (n.k === 'group' || n.k === 'neg') return kind(n.x);
  if (n.k === 'sum') { const l = n.x.map((t) => kind(t.v)); return l.includes('') ? '' : l.includes('number') ? 'number' : 'unit'; }
  if (n.k !== 'prod') return kind1(n);
  const of = n.x.filter((f) => !pure(f.v)); // (a number of times one angle: 2 arctan(1), 3 × 30°, π/4 rad)
  return of.length === 1 && /^[×·*]?$/.test(of[0].op) && n.x.every((f) => /^[×·*/÷]?$/.test(f.op)) ? kind(of[0].v) : '';
}
const at = (n: Tree) => ({ a: n.a, b: n.b }), named = (name: string, n: Tree): Tree => ({ k: 'name', name, as: 'word', ...at(n) });
const toDefault = (x: Tree): Tree => ({ k: 'call', name: 'radtodef', args: [x], bare: false, ...at(x) }); // (the engine's: a number of radians in the unit of the settings)
const asNumber = (n: Tree): Tree => toDefault({ k: 'prod', side: false, x: [{ op: '', v: { k: 'group', x: n, ...at(n) } }, { op: '/', v: named('rad', n) }], ...at(n) });
const asAngle = (n: Tree): Tree => ({ k: 'prod', side: false, x: [{ op: '', v: { k: 'group', x: n, ...at(n) } }, { op: '×', v: named('rad', n) }, { op: '/', v: toDefault({ k: 'num', text: '1', ...at(n) }) }], ...at(n) });
const TOGETHER = /^(?:max|min|mod|rem)$/;
const has = (n: Tree, f: (x: Tree) => boolean): boolean => f(n) || parts(n).some((x) => has(x, f));
/** The tree with one kind of angle where the two stand beside each other. */
export const oneAngle = (n: Tree): Tree => (has(n, (x) => kind1(x) === 'number') && has(n, (x) => kind1(x) === 'unit') ? together(n, false) : n);
function together(n: Tree, inside: boolean): Tree {
  // (the kinds of the parts as they are typed: what is changed below has none)
  const mixed = (l: readonly Tree[]): boolean => { const k = l.map(kind); return k.includes('unit') && k.includes('number') && !k.includes(''); };
  const one = (x: Tree, inSum = false): Tree => { const k = kind(x), y = together(x, inside && inSum); return inside && inSum ? (k === 'number' ? asAngle(y) : y) : k === 'unit' ? asNumber(y) : y; };
  if (n.k === 'sum') return mixed(n.x.map((t) => t.v)) ? { ...n, x: n.x.map((t) => ({ ...t, v: one(t.v, true) })) } : { ...n, x: n.x.map((t) => ({ ...t, v: together(t.v, inside) })) };
  if (n.k === 'rel' && mixed([n.l, n.r])) return { ...n, l: one(n.l), r: one(n.r) };
  if (n.k === 'call') {
    if (TOGETHER.test(n.name) && mixed(n.args)) return { ...n, args: n.args.map((x) => one(x)) };
    return { ...n, args: n.args.map((x) => together(x, !n.inverse && CIRCULAR.includes(n.name))) };
  }
  if (n.k === 'prod' && n.x.length === 2 && /^(?:mod|rem)$/.test(n.x[1].op) && mixed([n.x[0].v, n.x[1].v])) return { ...n, x: n.x.map((f) => ({ ...f, v: one(f.v) })) };
  if (n.k === 'prod' && !inside) { const by = n.x.filter((f) => !pure(f.v)); if (by.length === 2 && by.some((f) => /^[/÷]$/.test(f.op)) && mixed(by.map((f) => f.v))) return { ...n, x: n.x.map((f) => ({ ...f, v: one(f.v) })) }; } // (arcsin(0.5)/45° is 2/3)
  if (n.k === 'define') return { ...n, x: together(n.x, false) };
  return mapped(n, (x) => together(x, inside && /^(?:group|neg|prod)$/.test(n.k)));
}
/** What the engine says that it read, with the angles of oneAngle() as they were typed: arctan(1) + radtodef((45 degrees) / radian) is arctan(1) + (45 degrees). */
export function anglesTyped(s: string): string {
  if (!s.includes('radtodef(')) return s;
  const close = (i: number): number => { let d = 0; for (let k = i; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')' && --d === 0) return k; } return -1; };
  const open = (i: number): number => { let d = 0; for (let k = i; k >= 0; k--) { if (s[k] === ')') d++; else if (s[k] === '(' && --d === 0) return k; } return -1; };
  let out = '', i = 0;
  while (i < s.length) {
    const at = s.indexOf('radtodef(', i); if (at < 0) break;
    const end = close(at + 8), x = end < 0 ? '' : s.slice(at + 9, end), over = / \/ radtodef\($/.test(s.slice(0, at + 9)) ? open(at - 4) : -1;
    const given = over >= i ? /^\((.*?)(?: ×)? radians?\)$/.exec(s.slice(over, at - 3)) : null;
    if (x === '1' && given) out += s.slice(i, over) + given[1]; // ((X radians) / radtodef(1): X)
    else if (/^\(.*\) \/ radian$/.test(x)) out += s.slice(i, at) + x.slice(0, -9);
    else { out += s.slice(i, at + 9); i = at + 9; continue; } // (typed so)
    i = end + 1;
  }
  return out + s.slice(i);
}
