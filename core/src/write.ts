// QCalc core: a tree (tree.ts) written for the engine, with every bracket and every ×: nothing is left for the engine to guess (2.2.1, D-133). No value is worked
// out here: a number goes as it was typed.
import { unitOf } from './spellings.ts';
import { bodyOf } from './forms.ts';
import { isUnitName, parse, other, unread, mapped, single, valued, letter, parts, uses, variableFirst, whereGives, type Tree, type Factor } from './tree.ts';
import { scan } from './lex.ts';
import { mixed } from './mixed.ts';
import { measureOf } from './measures.ts';
import { CIRCULAR, NUMBER_TEXTS } from './functions.ts';
import { inBrackets } from './names.ts';
import { own, ownBody, ownFunction, ownValue } from './symbols.ts';
import { lettersBefore, putAll, WHOLE, LIMITS, VARIABLE_AT, LETTERS, isUnit, isEngineUnit, engineName, isPair, longOf, type LetterRead } from './vars.ts';
import { isPairWord, sentAs } from './meaning.ts';
import { oneAngle } from './angles.ts';

/** What is said of an expression beside its text: read: the functions whose variable was written second and is put in its place (integrate(f, x, 0, 1)); variable: the letters read as the
 * variable where none is written (diff(2t): t, the only letter there; D-137); large: a
 * factorial too large to be worked out; infinite: a sum or a product to ∞ (the engine works out neither). */
export type Said = { read: string[]; variable: string[]; large: boolean; infinite: boolean; ambiguous?: boolean; per?: string; percent?: boolean; added?: boolean; points?: string; share?: '%' | '‰' }; // (ambiguous: a divisor side by side, 6/2(1 + 2), which others read from the left; per: m·K of 5 W/m·K, by the m alone and times the K: W/(m·K) is another value, WR-6)
// keep: the letters that are given a value from outside (where x = 3; the arguments of a function being defined): the variable of a call may not be one of them;
// define: in the expression of a function (what it uses is written out where it is used); gives: the variable that is given its value here; spent: the parts written out so far
type Where = { readonly top: Tree; readonly deep: number; readonly keep: readonly string[]; readonly said: Said; readonly define: boolean; readonly gives?: string; readonly spent: { n: number }; readonly beside?: boolean; readonly hundred?: boolean };

// (a function that takes what is written in it, a text or a number to look for: replace(600%, 2, 3): the 2 of 10^2 is not the user's, NG-573; roman(20%) is of the text 20/100)
const asWritten = (f: string): boolean => /^(?:replace|roman|atom|planet)$/.test(f) || NUMBER_TEXTS.includes(f);

export const bare = (n: Tree): Tree => (n.k === 'group' ? bare(n.x) : n);
const plain = (n: Tree): boolean => (n.k === 'num' || n.k === 'name' || n.k === 'time' || n.k === 'hole' || n.k === 'call' || n.k === 'matrix' || n.k === 'text' || n.k === 'date' || n.k === 'list' || n.k === 'ref');
// (a percentage in brackets is a number: 2 − (3%) is 1.97, D-137)
// (2x% is the percentage 2x: 100 + 2x% is 110 for x = 5, as in 2.2.0, NG-211. x 10%, with a space before the number, is x × 10%, C6)
const isPercent = (n: Tree): boolean => {
  const x = n.k === 'neg' ? n.x : n;
  if (x.k === 'post') return /^[%‰‱]$/.test(x.op);
  if (x.k !== 'prod' || !x.side) return false;
  const l = x.x[x.x.length - 1], q = x.x[x.x.length - 2].v, v = l.v;
  return l.op === '×' && !l.typed && v.k === 'post' && /^[%‰‱]$/.test(v.op) && (v.x.k !== 'num' || (q.b === v.a && v.a >= 0)) && x.x.every((f, i) => i === 0 || (f.op === '×' && !f.typed));
};

function number(t: string): string { return t.replace('−', '-').replace(/\.$/, '').replace(/^(0[xbo])?\./i, (_m, base: string | undefined) => (base || '') + '0.'); }
// as an operand: in brackets, unless it is one word
const as = (n: Tree, w: Where): string => (plain(n) || n.k === 'group' ? write1(n, w) : '(' + write1(n, w) + ')');

const raised = (e: Tree, w: Where): string => (plain(bare(e)) && !(bare(e).k === 'name' && /\p{L}[23]$/u.test((bare(e) as { name: string }).name)) /* (2^cm2, 2^kWh2: (2^c · m)² for the engine) */ ? as(e, w) : '(' + write1(bare(e), w) + ')');
// before ! and ^: a number with an exponent in brackets too, (1e+1)!
const tight = (n: Tree, w: Where): string => (n.k === 'num' && /^[^x]*e/i.test(n.text) ? '(' + number(n.text) + ')' : as(n, w));
// a number of four digits before two of one or two with the same sign, 2026 − 12 − 23 and 9529 ÷ 7 ÷ 5: in brackets, or the text would be a day where it is read again
const noDay = (s: string, i: number, sign: string, x: readonly { readonly v: Tree; readonly op?: string; readonly sign?: string }[], w: Where): string => {
  const one = x[i + 1], two = x[i + 2], is = (t: typeof one): boolean => !!t && (t.op === sign || t.sign === sign);
  return /^\d{4}$/.test(s) && is(one) && is(two) && /^\d\d?$/.test(as(one.v, w)) && /^\d\d?(?![\d.])/.test(as(two.v, w)) ? '(' + s + ')' : s;
};
const ofUnit = (n: Tree): boolean => n.k === 'num' || (n.k === 'name' && n.as === 'word' && !/^[xyz]$/.test(n.name)) || (n.k === 'pow' && ofUnit(n.base)); // (10 km/2 h is said by nobody to be anything else; 1/2x is, NG-214)
const hasUnit = (n: Tree): boolean => (n.k === 'name' && n.as === 'word') || parts(n).some(hasUnit);
const hasTime = (n: Tree): boolean => n.k === 'time' || parts(n).some(hasTime); // (1:30:00 to s: hours)
// m of /m, and of W/m at the end of a product
function overUnit(f: Factor): Tree | null { return f.op === '/' && isUnitName(f.v) ? f.v : f.op === '' && f.v.k === 'prod' && !f.v.side ? overUnit(f.v.x[f.v.x.length - 1]) : null; }
const unitText = (n: Tree | null): string => (!n ? '' : n.k === 'pow' ? unitText(n.base) + (n.exp.k === 'num' ? ({ '2': '²', '3': '³' } as Record<string, string>)[n.exp.text] || '^' + n.exp.text : '^(' + (n.exp.k === 'neg' && n.exp.x.k === 'num' ? '−' + n.exp.x.text : '…') + ')') : n.k === 'name' ? n.name : '');
function factors(all: readonly Factor[], side: boolean, w: Where): string {
  const x = side ? mixed(all) : all;
  if (x.length === 1) return write1(x[0].v, w);
  let s = noDay(as(x[0].v, w), 0, '/', x, w), last = x[0].v, i = 0, per = '';
  for (const { op, v, typed } of x.slice(1)) {
    i++;
    // (2k, 3M: a thousand and a million right after a number; 2k² is 2000²)
    const u = v.k === 'pow' ? v.base : v, big = side && last.k === 'num' && u.k === 'name' && u.as === 'word' && /^[kM]$/.test(u.name);
    const small = side && last.k === 'num' && u.k === 'name' && /^([mµμ])(°[CF])$/.exec(u.name); // (NG-175: 50 m°C + 1 K; with its prefix the engine took 50 × 273.15 K for it)
    last = v;
    if (small && v === u) s += (small[1] === 'm' ? '*0.001*' : '*0.000001*') + small[2];
    else if (big) { const n = s + '*' + ((u as { name: string }).name === 'k' ? '1000' : '1000000'); s = v.k === 'pow' ? '(' + n + ')^' + raised(v.exp, w) : n; }
    else if (op === '×') { s += '*' + noDay(as(v, w), i, '/', x, w); const u = isUnitName(v) && (side || typed === '·') ? per || unitText(overUnit(i === 1 ? x[0] : x[i - 1])) : ''; per = u && u + '·' + unitText(v); if (per && per !== unitText(v) + '·' + unitText(v)) w.said.per = per; }
    else if (op === '/') { s += '/' + as(v, w); if (v.k === 'prod' && v.side && !v.x.every((q) => ofUnit(q.v))) w.said.ambiguous = true; }
    else if (op === '∩' || op === '∖' || op === '∠') s = '(' + s + op + as(v, w) + ')';
    else if (op === '∪') s = 'union(' + s + ', ' + write1(v, w) + ')';
    else if (op === '.*' || op === './' || op === '.^') s = '(' + s + op + as(v, w) + ')';
    else if (op === '//') s = 'trunc(' + s + '/' + as(v, w) + ')';
    else if (op === 'mod' || op === 'rem' || op === 'div' || op === 'cross' || op === 'dot' || op === 'hadamard') s = op + '(' + s + (v.k === 'hole' ? '' : (x[0].v.k === 'hole' && v === x[1].v ? '' : ', ') + write1(v, w)) + ')';
  }
  return s;
}

// the units of a level: a number before them is no factor (3 dBm + 3 dBm is not 6 dBm)
const LEVELS: ReadonlySet<string> = new Set(['dBm', 'dBW', 'dB', 'decibel', 'decibels', 'Np', 'neper', 'nepers']);
// the units with a zero of their own: −5 °C is 268.15 K, −(5 °C) is −278.15 K (NG-164: −5 °C + 10 K was −268.15 K, and −40 °C = −40 °F false)
const SHIFTED = /^(?:[mµμ]?°[CF]|[℃℉]|o[CF]|[Cc]elsius|[Cc]entigrades?|[Ff]ahrenheit)$/;
/** Has a unit a zero of its own: °C, °F? */
export const hasZero = (u: string): boolean => SHIFTED.test(u);
// 3 dBm or 5 °C with a minus before it, as (−3) dBm, (−5) °C, and with its spread (−5 °C ± 1 K); null: something else
function leveled(n: Tree): Tree | null {
  if (n.k === 'range' && n.op !== '…') { const l = leveled(n.l); return l && { ...n, l }; }
  if (n.k !== 'prod' || n.x.length < 2 || n.x[1].op !== '×') return null;
  const v = n.x[0].v, u = (n.x.find((f, i) => i > 0 && f.op === '×' && f.v.k === 'name' && f.v.as !== 'own' && SHIFTED.test(f.v.name)) || n.x[1]).v; // (−2x °C too)
  if (u.k !== 'name' || u.as === 'own' || !(LEVELS.has(u.name) ? v.k === 'num' || v.k === 'name' : SHIFTED.test(u.name))) return null;
  const less: Tree = { k: 'neg', x: v, a: v.a, b: v.b };
  return { ...n, x: [{ ...n.x[0], v: less }, ...n.x.slice(1)] };
}
// ---------------------------------------------------------------- per °C (NG-379)
// J/(kg °C) is per kelvin: a difference. The engine takes 1/°C beside a K, or where it puts units together (J and kg), as 1 ÷ 274.15 K and so on: 4186 J/(kg °C) × 2 kg × 10 K was 305 J,
// without a word. °C and °F below the line, with no number before them, go as kelvin and rankine; not where the same product has a °C of its own (3 mV/°C × 50 °C, which the
// engine divides out), an answer or a name of the user's, whose value may be one, and not in what defines a name, whose next use may be × 10 °C.
const ABSOLUTE = /^[mkµμ]?K$|^°(?:R|Ra)$|^(?:kelvins?|rankine|oR|oRa)$/, isF = (n: string): boolean => /F$|℉|ahrenheit/.test(n);
const shiftedName = (n: Tree): boolean => n.k === 'name' && n.as !== 'own' && SHIFTED.test(n.name);
const LOWER = (n: string): string => (/^[mµμ]/.test(n) ? n[0] : '') + (isF(n) ? 'rankine' : 'kelvin');
interface PerDegree { below: number; above: boolean; kelvin: boolean; units: Set<string> }
// A number of degrees per unit (0.5 °C/W, 3 °C/min) is a difference, wherever it stands: beside a K it goes as kelvin, as the engine took it from 0 K. 50 K/(2.5 °C/W) was 0.18 W, not 20 W (NG-173), and
// 0.5 °C/W + 1.2 K/W was 274.85 K/W, not 1.7 (NG-181). Per energy it may be a temperature (25 °C/eV × k): left as it is. all: also what is not divided by
const onlyUnits = (n: Tree): boolean => (n.k === 'name' ? n.as !== 'own' : n.k === 'pow' ? onlyUnits(n.base) : n.k === 'group' ? onlyUnits(n.x) : n.k === 'prod' && n.x.every((f) => onlyUnits(f.v)));
const ofEnergy = (n: Tree): boolean => n.k === 'name' && /^[mkMG]?(?:J|eV|cal|Wh|joules?)$/.test(n.name);
const hasKelvin = (n: Tree): boolean => (n.k === 'name' ? n.as !== 'own' && ABSOLUTE.test(n.name) : parts(n).some(hasKelvin));
function perUnit(n: Tree, all: boolean, below = false): Tree {
  if (n.k === 'group' || n.k === 'neg') return { ...n, x: perUnit(n.x, all, below) };
  if (n.k === 'sum' && all) return { ...n, x: n.x.map((t) => ({ ...t, v: perUnit(t.v, all) })) };
  if (n.k !== 'prod') return n;
  const [t, by] = n.x, q = t.v.k === 'prod' && t.v.x.length === 2 ? t.v : null, d = q && q.x[1].v, is = (all || below) && !!q && q.x[0].v.k === 'num' && !!d && d.k === 'name' && shiftedName(d) && !!by && by.op === '/' && onlyUnits(by.v) && !ofEnergy(by.v);
  return { ...n, x: n.x.map((f, i) => ({ ...f, v: i === 0 && is ? { ...q!, x: [q!.x[0], { ...q!.x[1], v: { ...d!, name: LOWER((d as { name: string }).name) } as Tree }] } : perUnit(f.v, all, f.op === '/') })) };
}
const negative = (e: Tree): boolean => e.k === 'neg' || (e.k === 'group' && negative(e.x)) || (e.k === 'num' && /^[−-]/.test(e.text));
function perDegree(n: Tree, below: boolean, bare: boolean, o: PerDegree): Tree {
  const down = (x: Tree, under: boolean, b = true): Tree => perDegree(x, under, b, o);
  if (n.k === 'name') {
    if (n.as === 'own' || /^ans\d?$/.test(n.name)) o.above = true;
    else if (shiftedName(n)) { if (below && bare) { o.below++; return { ...n, name: LOWER(n.name) }; } o.above = true; } else if (ABSOLUTE.test(n.name)) o.kelvin = true; else if (n.as === 'word' && !/^(?:[xyzeiπ]|pi)$/.test(n.name)) o.units.add(n.name);
    return n;
  }
  if (n.k === 'prod') return { ...n, x: n.x.map((f, i) => ({ ...f, v: down(f.v, f.op === '/' ? !below : below, !(i > 0 && f.op === '×' && n.x[i - 1].v.k === 'num' && (f.v.k === 'name' || below))) })) };
  if (n.k === 'pow') return { ...n, base: down(n.base, negative(n.exp) ? !below : below, true) };
  if (n.k === 'group' || n.k === 'neg') return { ...n, x: down(n.x, below, bare) };
  if (n.k === 'num') return n;
  parts(n).forEach((x) => down(x, false, false)); // (a sum, a function: what is in it stands, and may hold a °C or a K)
  return n;
}
// (m, g, s, mol, A side by side stay as they are; J/(mol °C) too. Two others are put together)
const together = (u: ReadonlySet<string>): boolean => { const l = Array.from(u); return l.length > 1 && !l.every((x) => /^(?:[mkcµμn]?m|[mkµμ]?g|m?s|m?mol|m?A)$/.test(x)) && !(l.length === 2 && l.some((x) => /^m?mol$/.test(x)) && l.some((x) => /^[mk]?[JWNV]$|^[kM]?Pa$/.test(x))); };
/** An angle in an exponent is a number: e^(i 30°) is cos 30° + i sin 30°. The engine has ° as a unit there, and gave e^(30i) to the power of a degree (2.6.0). Minutes and seconds too: 2^((8° − 18′)/(1°)) had only its degrees made a number (RED E13). */
const isAngle = (n: Tree): boolean => (n.k === 'post' && /^(?:°|arcmin|arcsec)$/.test(n.op)) || (n.k === 'name' && n.as === 'word' && /^(?:deg|degrees?|rad|radians?|gra|gradians?|gon|arcmin|arcsec|mrad)$/.test(n.name)), turns = (n: Tree): boolean => isAngle(n) || (n.k === 'group' || n.k === 'neg' ? turns(n.x) : (n.k === 'prod' || n.k === 'sum') && (n.x as readonly { readonly v: Tree }[]).some((q) => turns(q.v)));
function plainAngle(n: Tree): Tree {
  if (!turns(n)) return n;
  const { a, b } = n;
  if (isAngle(n)) return { k: 'group', x: { k: 'prod', side: false, x: [{ op: '', v: n }, { op: '/', v: { k: 'name', name: 'rad', as: 'word', a, b } }], a, b }, a, b } as Tree;
  return (n.k === 'group' || n.k === 'neg' ? { ...n, x: plainAngle(n.x) } : { ...n, x: (n as Extract<Tree, { k: 'prod' }>).x.map((q) => ({ ...q, v: plainAngle(q.v) })) }) as Tree;
}
/** The tree with °C and °F below the line as kelvin and rankine, where the engine would take them from 0 K (NG-379). */
function perKelvin(n: Tree, to = ''): Tree {
  if (n.k === 'to') {
    const mixed = /[/·*^⁻]|\S \S/.test(n.to) && !/^expand|"|'|^[\d.]/.test(n.to), T = /(?<![\p{L}\p{N}_])(?:°[CF]|[CcFf](?:elsius|ahrenheit)|o[CF])(?![\p{L}\p{N}_])|[℃℉]/gu, x = perKelvin(n.x, mixed ? n.to : '');
    if (!mixed || !T.test(n.to)) return x === n.x ? n : { ...n, x };
    const o: PerDegree = { below: 0, above: false, kelvin: false, units: new Set() }; perDegree(n.x, false, true, o);
    return o.above ? n : { ...n, x, to: n.to.replace(T, LOWER) };
  }
  if (n.k === 'sum') { const s = hasKelvin(n) ? perUnit(n, true) as typeof n : n; return { ...s, x: s.x.map((t) => ({ ...t, v: perKelvin(t.v, to) })) }; }
  if (n.k === 'rel') return { ...n, l: n.l.k === 'name' ? n.l : perKelvin(n.l), r: n.l.k === 'name' && !hasKelvin(n.r) ? n.r : perKelvin(n.r) }; // (vol = 10 K/W + 1 °C/W was 284.15 K/W, DF-1)
  if (n.k === 'group' || n.k === 'neg' || (n.k === 'define' && !n.head.includes('(') && hasKelvin(n.x))) return { ...n, x: perKelvin(n.x, to) } as Tree; // (w := 50 K/(90 °F/h) too; not cq := 4186 J/(kg °C), by which °C are multiplied later, nor f(x))
  if (n.k === 'where') { const o: PerDegree = { below: 0, above: false, kelvin: false, units: new Set() }; n.by.forEach((b) => perDegree(b, false, true, o)); return { ...n, x: o.above ? n.x : perKelvin(n.x, to), by: n.by.map((b) => perKelvin(b)) }; }
  if (n.k === 'call' && !VARIABLE_AT[n.name]) return { ...n, args: n.args.map((x) => perKelvin(x)) };
  if (n.k !== 'prod' && n.k !== 'pow') return n;
  const seen = (): PerDegree => ({ below: 0, above: false, kelvin: false, units: new Set() }), first = seen();
  perDegree(n, false, true, first);
  const u = to || first.kelvin || together(first.units) ? perUnit(n, first.kelvin) : n, o = seen(), m = perDegree(u, false, true, o);
  return o.below && !o.above && (to || o.kelvin || together(o.units)) ? m : u;
}
// ---------------------------------------------------------------- the variable of integrate, sum, limit …
// tln t, kln 2k with the variable t, k: t · ln(t), as xln x is read without being told (the letters before the name of a function are factors when one of them is
// the variable; until then t · l · n, and ∫ tln t dt was 1000/3 n t³ mL). The function takes what is written together after it
function runOn(x: readonly Factor[], v: string): readonly Factor[] {
  const at = x.findIndex((q, i) => i + 1 < x.length && q.v.k === 'name' && q.v.as === 'word' && q.v.name.slice(0, lettersBefore(q.v.name, '')).includes(v));
  if (at < 0) return x;
  const w = x[at].v as Tree & { k: 'name' }, n = lettersBefore(w.name, '');
  let to = at + 2;
  while (to < x.length && x[to].v.a === x[to - 1].v.b) to++;
  const own = x.slice(at + 1, to), first = own[0].v, last = own[own.length - 1].v;
  const arg: Tree = own.length > 1 ? { k: 'prod', side: true, x: own.map((q, i): Factor => ({ op: i ? '×' : '', v: q.v })), a: first.a, b: last.b } : first;
  const letters = Array.from(w.name.slice(0, n)).map((c, i): Factor => ({ op: at + i ? '×' : '', v: { k: 'name', name: c, as: /[eiπ]/.test(c) ? 'const' : 'word', a: w.a, b: w.b } }));
  return [...x.slice(0, at), ...letters, { op: '×', v: { k: 'call', name: w.name.slice(n), args: [arg], bare: true, a: w.a + n, b: last.b } }, ...x.slice(to)];
}
// n with the letter v an unknown wherever it stands (2t, πt, xt); all: after a number in what where gives too (x where x = diff(2t): it was the tonne there, and the answer 0, DF-2)
export function free(n: Tree, v: string, all?: unknown): Tree {
  if (n.k === 'call') { // (aln(a) with the variable a: a · ln(a))
    const i = lettersBefore(n.name, '('), f = n.name.slice(i), args = n.args.map((x) => free(x, v, all));
    return i && n.name.slice(0, i).includes(v) ? { k: 'prod', side: true, x: Array.from(n.name.slice(0, i)).map((c, j): Factor => ({ op: j ? '×' : '', v: { k: 'name', name: c, as: c === v ? 'unknown' : 'word', a: n.a, b: n.b } })).concat({ op: '×', v: { ...n, name: f, args } }), a: n.a, b: n.b } : { ...n, args };
  }
  if (n.k === 'prod' && n.side) { const x = runOn(n.x, v); if (x !== n.x) return free({ ...n, x }, v, all); }
  if (n.k !== 'name') return mapped(n, (x) => free(x, v, all));
  if (n.unit && all !== true) return n;
  if (n.name === v && n.as !== 'const') return { ...n, as: 'unknown' };
  return n;
}
/** The arguments of f with the variable where the engine has it (integrate(f, x, 0, 1) is integrate(f, 0, 1, x)), for the drawing. */
export function ordered(f: string, args: readonly Tree[], sure = false): readonly Tree[] {
  if (!VARIABLE_AT[f]) return args;
  const out = variables(f, args, undefined, sure);
  return out.map((x) => args.find((y) => y.k === x.k && y.a === x.a && y.b === x.b && y.b > y.a) || x);
}
// the letter that is the variable when none is written: the only one there is (not π, e, i, a name of the user's, nor km); '': x, or more than one
const DEFAULT: ReadonlySet<string> = new Set(['diff', 'integrate', 'sum', 'product', 'limit', 'solve', 'extremum', 'taylor']);
function onlyLetter(n: Tree): string {
  const l = new Set<string>();
  (function look(x: Tree): void { if (x.k === 'name' && (x.as === 'word' || x.as === 'unknown') && Array.from(x.name).length === 1 && /\p{L}/u.test(x.name)) l.add(x.name); parts(x).forEach(look); })(n);
  const v = Array.from(l);
  return v.length === 1 && v[0] !== 'x' ? v[0] : '';
}
// x := 4 (the unknown of the engine is out of use then): the x of an integral, a derivative, an equation is its variable all the same, as t is after t := 2; written \x (NG-372)
const givenX = (): boolean => own('x');
/** The arguments of a call as the engine has them: the variable in its place, and free where it stands. */
export function variables(f: string, typed: readonly Tree[], said: Said = { read: [], variable: [], large: false, infinite: false }, sure = false, keep: readonly string[] = []): readonly Tree[] {
  const at = VARIABLE_AT[f], short = at && DEFAULT.has(f) && (typed.length === at[0] || (f === 'integrate' && typed.length === 1)), v = short ? onlyLetter(typed[0]) || (givenX() && uses(typed[0], 'x') ? 'x' : '') : '';
  const own: Tree = { k: 'name', name: v, as: 'unknown', a: typed[0].b, b: typed[0].b }, args = v ? typed.concat(own) : typed;
  if (v && !said.variable.includes(v)) said.variable.push(v);
  if (!at || args.length < 2) return args;
  if (WHOLE.has(f)) { // (its variables one or a list of them, free in all that it has)
    const V = at.filter((k) => k < args.length).flatMap((k) => { const x = args[k]; return x.k === 'matrix' ? x.rows.flat() : [x]; }).map(letter);
    return V.length && V.every((v) => v) ? args.map((x) => V.reduce((q, v) => free(q, v!.v, true), x)) : args;
  }
  const F = args[0], n = LIMITS[f];
  let out = args.slice();
  const A = letter(args[1]);
  if (f === 'integrate' && args.length === 2) {
    if (!A) return args;
    if (A.v === 'x' && uses(F, 'x') && !givenX()) return [F];
    const u: Tree = { k: 'name', name: 'undefined', as: 'const', a: F.b, b: F.b };
    out = [F, u, u, args[1]];
  } else if (!sure && !v && n && A && variableFirst(f, args, n, keep)) { // (v: its letter was put in at the end, integrate(y², y, 3) is from y to 3)
    if (!said.read.includes(f)) said.read.push(f);
    out = [F].concat(args.slice(2, 2 + n), args[1], args.slice(2 + n));
  }
  if (f === 'limit' && args.length === 2 && !uses(F, 'x')) { const l = ['y', 'z', 'n'].find((c) => uses(F, c)); if (l) out = [F, args[1], { k: 'name', name: l, as: 'unknown', a: F.b, b: F.b }]; }
  const V = letter(out[at[0]]);
  if (!V || (f === 'replace' && !uses(F, V.v))) return out;
  return out.map((x, i) => (i === 0 || i === at[0] ? free(x, V.v, true) : x));
}

const infinite = (n: Tree): boolean => { const x = bare(n); return x.k === 'name' && x.as === 'const' && /^(?:∞|inf|infinity)$/.test(x.name); };
// 100 000 000 or more, as a number or a power of 10
function large(n: Tree): boolean {
  const x = bare(n), e = x.k === 'pow' ? bare(x.exp) : null, b = x.k === 'pow' ? bare(x.base) : null;
  if (e && b && b.k === 'num' && b.text === '10') return e.k === 'num' && /^\d+$/.test(e.text) && (e.text.length > 1 || e.text > '7');
  const m = x.k === 'num' ? /^(\d+)(?:\.\d*)?(?:[eE]\+?(\d+))?$/.exec(x.text) : null;
  return m !== null && m[1].replace(/^0+/, '') !== '' && m[1].replace(/^0+/, '').length + Number((m[2] || '0').slice(0, 9)) > 8; // num-ok: count (digits)
}
// the values in the place of the names; a variable of its own in it (sum(t x, 1, 3, t)) that a value has too is given another name first (NG-64)
function putIn(n: Tree, params: readonly string[], values: readonly Tree[], keep: readonly string[]): Tree {
  const f = (x: Tree): Tree => putIn(x, params, values, keep);
  if (n.k === 'call' && VARIABLE_AT[n.name]) {
    const args = variables(n.name, n.args, undefined, n.sure, params), own = apart(n.name, args, keep), to = args.length > 2 ? bare(args[1]) : null, open = n.name === 'integrate' && (!to || (to.k === 'name' && to.name === 'undefined'));
    if (own !== args && !open) return { ...n, args: own.map(f), sure: true };
    // (f(x) = ∫₀¹ x² dx, lim(x², 3), sum(x, 1, 3): their x is their own, whatever f is given; d/dx x³ is worked out, then its x is the value.
    // f(2) was ∫₀¹ 2² dx = 4, and diff(2³) = 0, without a word, NG-725; params: the n of f(n) := sum(k², k, 1, n) is the end of the sum, no variable of it, NG-555)
    const i = VARIABLE_AT[n.name][0], V = args.length > i ? letter(args[i]) : DEFAULT.has(n.name) ? { v: 'x' } : null, k = V ? params.indexOf(V.v) : -1, b = args.length > 1 ? bare(args[1]) : null;
    if (k >= 0 && (n.name === 'diff' ? args.length < 4 : LIMITS[n.name] && args.length > LIMITS[n.name] && !(b && b.k === 'name' && b.name === 'undefined'))) {
      const rest = putIn(args[0], params.filter((_, j) => j !== k), values.filter((_, j) => j !== k), keep), at = { a: n.a, b: n.b }, x: Tree = args.length > i ? args[i] : { k: 'name', name: 'x', as: 'unknown', ...at };
      return { ...n, args: n.name === 'diff' ? [rest, x, args[2] || { k: 'num', text: '1', ...at }, { k: 'group', x: values[k], ...at }] : [rest, ...args.slice(1).map((q, j) => (j + 1 === i ? q : f(q)))], sure: true };
    }
    // (diff(x³, x, 1, 5) is taken at 5: its x is its own, only the place may have the value; f(2) was diff(8, 2, 1, 5), without an answer, NG-740)
    if (k >= 0 && n.name === 'diff') return { ...n, args: [putIn(args[0], params.filter((_, j) => j !== k), values.filter((_, j) => j !== k), keep), args[1], ...args.slice(2).map(f)], sure: true };
    // (f(x) = ∫ x² dx, without limits, is worked out first, in a variable of its own, then that one is the value: f(2) was ∫ 2² dx = 4x + C, and is 8/3 + C; f(x) of integrate(x², x)
    // was +∞, NG-728, NG-739. And f(p) = ∫ p x dx at p = x: the x of the value is not that of the integral, x · x²/2 and not ∫ x² dx, NG-740)
    if (open && V && (k >= 0 || values.some((q) => uses(q, V.v)))) {
      const at = { a: n.a, b: n.b }, name = (t: string, as: 'const' | 'unknown'): Tree => ({ k: 'name', name: t, as, ...at }), v = name(V.v + '__', 'unknown'), no = name('undefined', 'const');
      const body = putIn(args[0], params.map((p, j) => (j === k ? '' : p)).concat(V.v), [...values, v], keep);
      return { k: 'call', name: 'replace', bare: false, args: [{ ...n, args: [body, no, no, v], sure: true }, v, k < 0 ? args[i] || name('x', 'unknown') : { k: 'group', x: values[k], ...at }, { k: 'num', text: '1', ...at }], ...at };
    }
  }
  if (n.k !== 'name') return mapped(n, f);
  const i = n.as === 'const' ? -1 : params.indexOf(n.name);
  return i < 0 ? n : { k: 'group', x: values[i], a: n.a, b: n.b };
}
// has n an integral without limits over the letter v?
const openIntegral = (n: Tree, v: string): boolean => {
  if (n.k === 'call' && n.name === 'integrate') {
    const args = variables('integrate', n.args, undefined, n.sure), V = args.length > 3 ? letter(args[3]) : { v: 'x' }, b = args.length > 1 ? bare(args[1]) : null;
    if (V && V.v === v && (args.length < 3 || (b !== null && b.k === 'name' && b.name === 'undefined'))) return true;
  }
  return parts(n).some((x) => openIntegral(x, v));
};
const lettersIn = (n: Tree): readonly string[] => { const v = letter(n); return v ? [v.v] : parts(n).flatMap(lettersIn); };
const size = (n: Tree): number => parts(n).reduce((s, x) => s + size(x), 1);
// the body of a function of the user's as it was read when it was made, with its arguments known: the x1 of K(x1) := ½x1 × c is one name, not x · 1 (it was 4x for K(5) with c = 8, NG-574)
const readBody = (b: { readonly params: readonly string[]; readonly expr: string }): ReturnType<typeof parse> => { const d = b.params.length ? parse('f(' + b.params.join(', ') + ') := ' + b.expr) : parse(b.expr); return d.k === 'define' ? d.x : d; };
// a function of the user's in n: its expression as a tree, and its arguments; null: none, or not read
function bodyTree(n: Tree): { readonly t: Tree; readonly params: readonly string[] } | null {
  const b = n.k === 'call' ? bodyOf(n.name) : null, t = b ? readBody(b) : null;
  return b && t && t.k !== 'other' && t.k !== 'refused' ? { t, params: b.params } : null;
}
// has n a sum, an integral, a limit … with a variable of its own, or a function of the user's with one? The engine keeps a function without the variable of such a call,
// sum(t x, 1, 3), and takes any unknown there is for it: such a function is written out wherever it is used (NG-63, NG-64)
const binds = (n: Tree, deep = 0): boolean => {
  if (n.k === 'call' && (BOUND.has(n.name) || n.name === 'diff')) return true;
  const b = deep < 7 ? bodyTree(n) : null;
  return (b !== null && binds(b.t, deep + 1)) || parts(n).some((x) => binds(x, deep));
};
// (what is written out in one expression: 20,000 parts; more, functions in functions in functions, is said to be too large: NG-65)
const WRITTEN_MAX = 20000;
// the names in n
const namesIn = (n: Tree): readonly Extract<Tree, { k: 'name' }>[] => (n.k === 'name' ? [n] : parts(n).flatMap(namesIn));
// sin(\x rad), as the engine writes the sin of a definition made in radians: sin(\x). (One in degrees keeps its deg, a unit: not for Giac)
const radians = (n: Tree, inside: boolean): Tree => (n.k === 'name' && n.name === 'rad' && n.as === 'word' && inside ? { k: 'num', text: '1', a: n.a, b: n.b } : mapped(n, (x) => radians(x, inside || (n.k === 'call' && CIRCULAR.includes(n.name)))));
/** A name of the user's own with what it stands for in its place, for Giac, which has neither the functions nor the values (NG-62): f(t) as f's expression with t in it, q as its value;
 * letters: the unknowns that come with it. null where that is not sure to be what the engine works out: a unit in it (5 g), a letter given a value since, a variable of its own that an argument
 * could be taken for (f(x) := integrate(x t, t, 0, 1), f(t)). undefined: not the user's own */
export function opened(n: Tree): { readonly tree: Tree; readonly letters: readonly string[] } | null | undefined {
  const f = n.k === 'call' && ownFunction(n.name) ? n : null;
  if (!f && !(n.k === 'name' && (n.as === 'own' || (n.as === 'word' && ownFunction(n.name))))) return undefined;
  const b = f ? bodyOf(f.name) : null, value = n.k === 'name' && n.as === 'own' ? ownValue(n.name) : null, text = b ? b.expr : value, params = b ? b.params : [];
  if (text === null || (f && (f.inverse || f.base !== undefined || params.length !== f.args.length))) return null;
  const read = b ? readBody(b) : parse(text);
  if (read.k === 'other' || read.k === 'refused') return null;
  const t = radians(read, false);
  const names = namesIn(t).filter((x) => x.as !== 'const' && !params.includes(x.name));
  if (names.some((x) => (x.as === 'word' && !/^[xyz]$/.test(x.name)) || x.as === 'ans' || (x.as === 'own' && /^[xyz]$/.test(x.name)))) return null;
  if (f && binds(t) && f.args.some((x) => namesIn(x).some((y) => y.as !== 'const'))) return null;
  const tree = f ? putIn(params.reduce(free, t), params, f.args, []) : t;
  return { tree, letters: names.filter((x) => x.as === 'unknown' || x.as === 'word').map((x) => x.name) };
}
/** typed with the expressions and the values of the user's own that it uses after it: what is looked for in it (a sin in degrees) is found in them too. */
export function withOwn(typed: string): string {
  const seen = new Set<string>();
  let out = typed;
  (function add(s: string): void {
    for (const [w] of s.matchAll(/[\p{L}_][\p{L}\p{N}_]*/gu)) for (let i = 0; i < w.length; i++) for (const n of i ? [w.slice(i)] : [w].concat(Array.from(w))) {
      if (seen.has(n)) continue;
      seen.add(n);
      const b = bodyOf(n), t = b ? b.expr : ownValue(n);
      if (t) { out += ' ' + t; add(t); }
    }
  })(typed);
  return out;
}
// has n a variable of the user's that has another name in the engine (m__v), here or in a function in it? f(x) := a x + b before a = 2 has the are in the engine, and is of that 2: so it is
// written out too, with the a of now (NG-844)
const renamed = (n: Tree, params: readonly string[], deep = 0): boolean => {
  if (n.k === 'name') return !params.includes(n.name) && n.as === 'own' && engineName(n.name) !== n.name;
  const b = deep < 7 ? bodyTree(n) : null;
  return (b !== null && renamed(b.t, b.params, deep + 1)) || parts(n).some((x) => renamed(x, params, deep));
};
// has n the variable v in it, here or in a function in it? n := f(n), f(x) := n x + 12: the engine puts the value of before in the place of n in what is typed, not in f, and went on without
// an end: it stopped, and every name of the day was gone with it (2.3.1, LB-6). So f is written out there
const within = (n: Tree, v: string, params: readonly string[], deep = 0): boolean => {
  if (n.k === 'name') return n.name === v && !params.includes(v);
  const b = deep < 7 ? bodyTree(n) : null;
  return (b !== null && within(b.t, v, b.params, deep + 1)) || parts(n).some((x) => within(x, v, params, deep));
};
function written(n: Extract<Tree, { k: 'call' }>, w: Where): Tree | null {
  if (ownBody(n.name) === null || w.deep > 7 || w.spent.n > WRITTEN_MAX) return null;
  const b = bodyTree(n), keep = n.args.flatMap(lettersIn);
  if (!b || b.params.length !== n.args.length || w.define || !(binds(b.t) || renamed(b.t, b.params) || (w.gives !== undefined && within(b.t, w.gives, b.params)))) return null;
  w.spent.n += size(b.t);
  if (w.spent.n > WRITTEN_MAX) { w.said.large = true; return null; }
  return putIn(b.params.reduce(free, b.t), b.params, n.args, keep);
}
// diff(x², x) where x = 3, and in h(t) := diff(x² t, x): the engine puts the value, or its own first argument, in the place of the variable too (diff(9, 3); 3x² for
// h(x)). So the variable has a name of its own there; a derivative is the one at x: diff(x__² t, x__, 1, x) (NG-61, VA-1)
const BOUND: ReadonlySet<string> = new Set(['integrate', 'sum', 'product', 'limit', 'solve', 'extremum', 'newtonsolve', 'secantsolve', 'romberg', 'montecarlo', 'genvector']);
function apart(f: string, args: readonly Tree[], keep: readonly string[]): readonly Tree[] {
  if (!keep.length || !(f === 'diff' || BOUND.has(f)) || (f === 'integrate' && args.length < 3)) return args;
  const i = VARIABLE_AT[f][0], at = { a: args[0].a, b: args[0].b }, given = args.length > i, V = given ? letter(args[i]) : { v: 'x' };
  if (!V || V.v.endsWith('__') || !keep.includes(V.v) || (!given && !uses(args[0], 'x'))) return args;
  const x = given ? args[i] : { k: 'name' as const, name: 'x', as: 'unknown' as const, ...at }, own: Tree = { k: 'name', name: V.v + '__', as: 'unknown', quoted: true, ...at };
  const out = args.slice();
  out[0] = named(args[0], V.v, own); out[i] = own;
  if (f === 'diff') { out[2] = args[2] || { k: 'num', text: '1', ...at }; out[3] = args[3] || x; }
  return out;
}
/** s with by[v], each in brackets, for each variable v (x and y of a function, the letters of the sliders); put: what finds their places. ((NG-244) In the text as it is typed
 * a bracket after a function is its argument: sin xy with x = 0.7 was sin(0.7) × y, sin x² was sin(0.7)², 1/xy was (1/0.7) × y, and sin ax with a = 2 was sin(2) × x.) So it is
 * put into the text as the tree writes it, with every bracket and ×, unless the typed one is read the same with a number there. */
export function substituted(s: string, by: Readonly<Record<string, string>>, put: (t: string, by: Readonly<Record<string, string>>) => string = putAll): string {
  const all = Object.keys(by), of = (f: (v: string, i: number) => string) => Object.fromEntries(all.map((v, i) => [v, '(' + f(v, i) + ')'])), num = of((_v, i) => '7.0' + (i + 1) + '03');
  const read = (t: string): string => { const n = parse(t), e = n.k === 'refused' || n.k === 'other' ? '' : forEngine(n); return typeof e === 'string' ? e : ''; };
  const w = read(s), bare = (t: string): string => t.replace(/\((7\.0\d+03)\)/g, '$1');
  return put(!w || bare(read(put(w, num))) === bare(read(put(s, num))) ? s : w, of((v) => by[v]));
}
// s for the engine, read as the line with where: each name of all is known to the tree as a value (xa² is x · a²), and is written as the line that stands for it; null: not read, or it
// cannot be put in there. The one way in for the notes, a formula of one's own and the sliders
function readWith(s: string, all: readonly { readonly n: string; readonly to: string }[]): string | null {
  const n = parse(s + ' where ' + all.map((v) => v.n + ' = ' + v.to).join(' and '));
  if (n.k !== 'where' || n.by.length !== all.length) return null;
  const t = all.reduce((x: Tree | null, v) => x && valued(x, v.n, { k: 'ref', text: v.to, a: 0, b: 0 }), n.x), w = t && forEngine(t);
  return typeof w === 'string' ? w : null;
}
/** s with the values of the letters of its sliders (by), each in brackets, where the tree has the letters: the k of 2kx is that letter, not 1000 as the text for the engine has it (NG-147);
 * as it is typed where that is read the same. A line not finished with + − × ÷ is drawn without it, as it always was (2kx +); one that lacks an exponent or what is in brackets
 * (k x^, k sin( ) stays as typed: what is missing is said, k x was drawn for it (2.5.0, T-2). */
export function slidersPut(s: string, by: Readonly<Record<string, string>>): string {
  const all = Object.keys(by).filter((v) => s.includes(v)).map((n, i) => ({ n, to: '#' + (9000001 + i) })), c = parse(s), end = c.k !== 'other' && c.k !== 'refused' && c.cut ? c.b : s.length,
    w = all.length && /^[\s+\-−×*÷/·]*$/.test(s.slice(end)) ? readWith(s.slice(0, end), all) : null; // num-ok: an index // (2kx +, not typed to its end)
  const of = new Map(all.map((v) => [v.to, by[v.n]!]));
  return w === null ? s : w.replace(/#9\d{6}(?!\d)/g, (k) => (of.has(k) ? '(' + of.get(k) + ')' : k));
}
/** The line s of the notes with each of names, by its place in the list, as the line #9000001, #9000002 … that is not there: its names are where the tree has them when where gives them
 * their values (xy, ax, 2sinθ; sin 2θ is of 2θ), not where a pattern finds a word (NG-836). typed: s with them put in as words; it is kept where it is read the same, or s is not read. */
export function namesPut(s: string, names: readonly string[], typed: string): string {
  const all = names.map((n, i) => ({ n, to: '#' + (9000001 + i) })).filter((v) => s.includes(v.n)); // num-ok: an index
  if (!all.length) return typed;
  // (5 mm with an m above it, x kg: the unit of the value before it, as it was; bare, ma is m · a)
  const measured = scan(s).some((k) => { const w = s.slice(k.a, k.b); return k.k === 'name' && w.length > 1 && isEngineUnit(w) && !names.includes(w) && Array.from(w).every((c) => names.includes(c)) && /[\p{L}\p{N})½¼¾⅓][ \u00a0]*$/u.test(s.slice(0, k.a)); });
  // (5 mm to m: what it is converted to is the metre)
  const o = measured ? parse(s) : null, cut = (t: string): number => t.length - (/\s*(?:(?<![\p{L}\p{N}_])to(?![\p{L}\p{N}_])|→)(?!.*(?:(?<![\p{L}\p{N}_])to(?![\p{L}\p{N}_])|→)).*$/su.exec(t) || [''])[0].length;
  if (o) return o.k === 'to' && names.includes(o.to) ? typed.slice(0, cut(typed)) + s.slice(cut(s)) : typed;
  const w = readWith(s, all), t = parse(typed), same = t.k === 'refused' || t.k === 'other' ? '' : forEngine(t);
  return w === null || w === same ? typed : w;
}
/** Is there a letter or a root in it: something beside which the engine leaves a number as it was typed, (5)*pi (2.3.1, D-195)? */
export const lettered = (t: string): boolean => /[\p{L}√∛∜]/u.test(t);
/** What the engine read (its text), without the 1 × that an answer put in as a value has in what was sent, (1*(5))*pi: (1 × 5) × pi is 5 × pi. As many as were
 *  sent, from the left; a number alone loses its brackets too. (2.3.1, D-195: the reading is told above the field when it says more than what was typed) */
export function valuesRead(read: string, sent: string): string {
  let n = sent.split('(1*(').length - 1, out = read, at = 0;
  for (; n > 0; n--) {
    const i = out.indexOf('1 × ', at);
    if (i < 0) break;
    at = i + 1;
    if (i && !/[(\[\s−-]/.test(out[i - 1])) { n++; continue; } // (21 × 5)
    let e = i + 4;
    while (e < out.length && /[\d.,\u202f\u2009]/.test(out[e])) e++;
    if (out[e] === '(') { let d = 0; do { if (out[e] === '(') d++; else if (out[e] === ')') d--; e++; } while (d && e < out.length); } // (1 × (1 / 3))
    const alone = out[i - 1] === '(' && out[e] === ')' && e > i + 4 && (i < 2 || /[(\s,;−-]/.test(out[i - 2]));
    out = alone ? out.slice(0, i - 1) + out.slice(i + 4, e) + out.slice(e + 1) : out.slice(0, i) + out.slice(i + 4);
    at = alone ? Math.max(i - 1, 0) : i;
  }
  return out;
}
/** A text of the engine with such names as they were typed: "t__" is \t. */
/** What the engine says it read of a percentage, 9 / (10²), as it is said: 9 / 100 (for a text written with said.percent). */
export const hundreds = (t: string): string => t.replace(/\(10([²³⁴])\)/g, (_all, p: string) => '1' + '0'.repeat('  ²³⁴'.indexOf(p)));
export const namesTyped = (t: string): string => t.replace(/(["'])(\p{L}[\p{L}\p{N}]*)__\1/gu, (_all, _q, v: string) => (/^[xyz]$/.test(v) ? v : '\\' + v));
// n with another name in the place of the unknown v
const named = (n: Tree, v: string, to: Tree): Tree => (n.k !== 'name' ? mapped(n, (x) => named(x, v, to)) : n.name === v && n.as !== 'const' ? to : n);
// f(p, q) := p² + q: the arguments are unknowns, there and in what they are in (NG-32; the engine's own are \\x \\y \\z, then a, b …: with more than three, p_)
// (NG-167) v = 36 km/h to m/s gives v its value, as v = 36 km/h does; so does v = 2x where x = 3. In brackets the engine only compared it (d = 5 km to m was false, v no name). x = 5 km to m is solved.
const unknownIn = (n: Tree): boolean => (n.k === 'name' ? /^[xyz]$/.test(n.name) : parts(n).some(unknownIn)), ofUnknown = (n: Tree): boolean => n.k === 'rel' && !(n.op === '=' && n.l.k === 'name' && !unknownIn(n.r));
const gives = (n: Tree): n is Extract<Tree, { readonly k: 'rel' | 'bits' | 'range' }> => n.k === 'rel' && n.op === '=' && !n.asks && n.l.k === 'name' && !n.l.quoted && n.l.as !== 'ans' && !/^[xyz]$/.test(n.l.name);
function define(n: Extract<Tree, { k: 'define' }>, w: Where): string {
  const m = /^([^(]*\()([^()]*)(\)\s*:=)$/.exec(n.head);
  const v0 = /^\\?([\p{L}_][\p{L}\p{N}_]*)(?=\s*:?=$)/u.exec(n.head);
  if (!m) return (v0 ? engineName(v0[1]) + n.head.slice(v0[0].length) : n.head) + ' ' + write1(n.x, v0 ? { ...w, gives: v0[1] } : w); // (m := 3, NG-844)
  const many = m[2].split(/[,;]/).length > 3, keep = ['x', 'y', 'z'];
  let body = n.x;
  // (f(x, kx): the longer names are unknowns before the letters in them, NG-557)
  for (const v of m[2].split(/[,;]/).map((t) => t.trim()).filter((t) => /^\p{L}{2,}$/u.test(t))) body = free(body, v);
  const args = m[2].split(/([,;]\s*)/).map((t, i) => {
    const v = /^\\?([\p{L}_][\p{L}\p{N}_]*)$/u.exec(t.trim());
    if (i % 2 || !v || /^(?:e|i|π|pi)$/.test(v[1])) return t;
    const own: Tree = { k: 'name', name: many && /^[a-w]$/.test(v[1]) ? v[1] + '_' : v[1], as: 'unknown', a: 0, b: 0, quoted: many && /^[a-w]$/.test(v[1]) };
    keep.push(own.name); body = named(free(body, v[1]), v[1], own);
    return write1(own, w);
  });
  return m[1] + args.join('') + m[3] + ' ' + write1(body, { ...w, top: n, define: true, keep, hundred: true }); // (its text is shown: x% + 1 is \x/100 + 1 there, and what is worked out is f(9), whose form is its own, NG-371)
}
// 3000 rpm to Hz: 50 turns in a second, 50 Hz; and 50 Hz to rpm. To the engine a turn is an angle, 2π rad, and it answered 314 Hz·rad (S-14)
const HERTZ = /^[kMG]?Hz$/, ROTATING = /^(?:rpm|rev\/(?:s|min))$/i, TURN = /^(?:rpm|revs?|turns?)$/i;
/** What a where is of, with the values that it gives put in. */
const filled = (n: Extract<Tree, { readonly k: 'where' }>, w: Where): Tree => { const by = whereGives(n.by), v = by.map((y) => y.l.name); return putIn(v.reduce(free, n.x), v, by.map((y) => y.r), w.keep); };
function counted(n: Tree, to: string): Tree {
  const { a, b } = n, times = (v: Tree, op: '×' | '/', u: string): Tree => ({ k: 'prod', side: false, x: [{ op: '', v }, { op, v: { k: 'name', name: u, as: 'word', a, b } }], a, b }), one: Tree = { k: 'num', text: '1', a, b };
  const plain = (x: Tree): Tree => (x.k !== 'name' || !TURN.test(x.name) ? mapped(x, plain) : /^rp/i.test(x.name) ? times(one, '/', 'min') : one);
  return HERTZ.test(to) ? plain(n) : measureOf(n) === 'T-1' ? times(n, '×', 'rev') : n;
}
function call(n: Extract<Tree, { k: 'call' }>, w: Where): string {
  const own = written(n, w);
  if (own) { // (how its body was read is said where it is made, not where it is used)
    const said: Said = { read: [], variable: [], large: false, infinite: false }, s = '(' + write1(own, { ...w, deep: w.deep + 1, said }) + ')';
    w.said.large = w.said.large || said.large; w.said.infinite = w.said.infinite || said.infinite;
    return s;
  }
  let name = (n.inverse ? 'arc' : '') + n.name; // (the engine has arsinh, not arcsinh)
  if (/^arc(?:sin|cos|tan|cot|sec|csc)h$/.test(name)) name = 'ar' + name.slice(3);
  if (name === 'solve' && n.args.length === 2 && bare(n.args[0]).k === 'matrix' && bare(n.args[1]).k === 'matrix') name = 'multisolve';
  let args = apart(n.name, variables(n.name, n.args, w.said, n.sure, w.keep), w.keep);
  if (name === 'cis' && args.length === 1) { // (its angle in the unit that is set, S-20: the engine takes that of cis in radians. Of a matrix, each value of it: cis([30 60]) was of radians still, without a word)
    const x = bare(args[0]);
    return x.k === 'matrix' && !x.rows.flat().some((v) => /^(?:time|range)$/.test(v.k)) ? as({ ...x, rows: x.rows.map((r) => r.map((v) => ({ ...n, args: [v] }))) }, w) : '(1∠' + as(x, w) + ')';
  }
  const arg = (x: Tree): string => write1(bare(x), asWritten(name) && !w.hundred ? { ...w, hundred: true } : w);
  if (/^(?:sum|product)$/.test(name) && args.length >= 3 && infinite(args[2])) w.said.infinite = true;
  if (/^factorial2?$/.test(name) && args.length === 1 && large(args[0])) w.said.large = true;
  // (save(3, "m"): the page brings a temporary variable back so, NG-844)
  if (n.name === 'save' && args.length > 1) { const v = bare(args[1]), t = v.k === 'text' ? v.text.slice(1, -1) : v.k === 'name' ? v.name : ''; if (/^[\p{L}_][\p{L}\p{N}_]*$/u.test(t) && engineName(t) !== t) args = args.map((x, i): Tree => (i === 1 ? { k: 'text', text: '"' + engineName(t) + '"', a: v.a, b: v.b } : x)); }
  if (n.name === 'root4') return args[0].k === 'hole' ? 'root()' : 'root(' + arg(args[0]) + ', 4)'; // (∜ alone was 0, where √ and ∛ say what is missing)
  if (args.length === 1 && args[0].k === 'hole' && /^(?:now|today|yesterday|tomorrow|uptime)$/.test(name)) return name; // (now() was now × 0 for the engine, = 0: D-195)
  if (n.base !== undefined) return 'log(' + arg(args[0]) + ', ' + (n.base === 'π' ? 'pi' : n.base) + ')';
  if (name === 'factorial' && args.length === 1 && args[0].k !== 'hole') return '(' + factorial('!', args[0].k === 'name' ? { k: 'group', x: args[0], a: args[0].a, b: args[0].b } : args[0], w) + ')';
  // (integrate(2x, x, x, 3) is integrate(2*x, (x), 3, x): without the brackets it was read again as from 3 to x, and the memory kept −∫, NG-333)
  const again = LIMITS[name] && !n.sure && args.length > 2 && variableFirst(name, args.map(bare), LIMITS[name], w.keep);
  return name + '(' + args.filter((x) => x.k !== 'hole').map((x, i) => (again && i === 1 ? '(' + arg(x) + ')' : arg(x))).join(', ') + ')';
}
// (x! of any number is the engine's: gamma(x + 1) where it is not whole, in a derivative and a graph too; the patch factorial, R16)
function factorial(op: string, x: Tree, w: Where): string {
  if (large(x)) w.said.large = true;
  return tight(x, w) + op;
}
// a ± b ± c: its values
const spreads = (n: Tree): Tree[] => (n.k === 'range' && n.op === '±' ? [...spreads(n.l), n.r] : [n]);

// (NG-582: 100 min to h + min, 1.8 m to ft + in: the first unit, of which the engine writes the rest in the smaller ones, 1 h + 40 min; the sum as it stands is one unit of
// its own, (100/61)(1 h + 1 min))
const PARTED = /^(?:(d|days?|h|hours?|hr|min|minutes?)(?: ?\+ ?(?:h|hours?|hr|min|minutes?|s|sec|seconds?))+|(ft|feet|foot) ?\+ ?(?:in|inch|inches)|(lb|lbs|pounds?) ?\+ ?(?:oz|ounces?))$/;
const parted = (to: string): string => { const m = PARTED.exec(to); return m ? '(' + (m[1] || m[2] || m[3]) + ')' : to; }; // (in brackets: "to h" alone is that unit as a decimal, TO_ONE of the page)
// (50 Mbps, 5 kWh, 5 uAh: written out by sentAs, meaning.ts; NG-540, U-09)
const REL: Readonly<Record<string, string>> = { '=': ' = ', '≠': ' != ', '≤': ' <= ', '≥': ' >= ', '<': ' < ', '>': ' > ', '∈': ' ∈ ', '∉': ' ∉ ' };
function write1(n: Tree, w: Where): string {
  switch (n.k) {
    case 'num': return number(n.text);
    case 'text': case 'date': case 'ref': return n.text;
    case 'name': {
      // (5 kWh2 is 5 kWh², as cm2 is cm²: the 2 was of the h alone, 64.8 GJ·s; and qt after sin2 is the quart that it is by itself, not a quectotonne. 2.3.2)
      const sq = n.as === 'word' ? /^([kMGTmμµ]?(?:Wh|Ah|VA|VAh))([23])$/.exec(n.name) : null, alike = n.as === 'word' && /^(?:qts?|quarts?|pints?)$/.test(n.name) ? unitOf(n.name) : '';
      if (sq && !own(n.name)) return '(' + sentAs(sq[1]!, true) + '^' + sq[2] + ')';
      if (alike && !own(n.name)) return sentAs(alike, true);
      return n.as === 'unknown' ? (n.quoted ? '"' + n.name + '"' : /^[xyz]$/.test(n.name) && !own(n.name) ? n.name : /[₀-₉]$/.test(n.name) || !/^.(?:_[\p{L}\d_]?)?$/u.test(n.name) ? '"' + n.name + '"' : '\\' + n.name) : n.name === 'π' && n.as !== 'own' ? 'pi' : n.as === 'own' ? engineName(n.name) : n.name === 'inf' ? '∞' : sentAs(/^(?:[yz](?!d$)[A-Za-zΩ]|zd|dz)$/.test(n.name) ? longOf(n.name) : n.name, true); // (5 ys, a yoctosecond: read once more, ys after a sign would be y · s)
    }
    case 'group': return '(' + write1(n.x, w) + ')'; // (the brackets typed stay; (10:30) is a time, D-138)
    case 'call': return call(n, w);
    // (kWh², mAh^-1, VA²: one unit, with its power; the engine takes kW and h², in two: NG-139)
    // (Nm² is N · m², kmh⁻¹ km · h⁻¹)
    case 'pow': { const e = plainAngle(n.exp); return n.base.k === 'name' && n.base.as === 'word' && !isPair(n.base.name) && isPairWord(n.base.name) ? sentAs(n.base.name).replace(/[^*]+$/, (u) => '(' + u + '^' + raised(e, w) + ')') : (n.base.k !== 'name' || n.base.as !== 'word' ? tight(n.base, w) : isPair(n.base.name) ? '(' + sentAs(n.base.name) + ')' : tight(n.base, w)) + '^' + raised(e, w); }
    // (mins (m), lbs (3): the unit, as before any other sign; before a bracket it was min · s for the engine, UN-1)
    case 'prod': return factors(n.side ? n.x.map((f, i) => { const v = f.v, u = v.k === 'name' && v.as === 'word' && (n.x[i + 1] || f).v.k === 'group' ? unitOf(v.name) : ''; return u && v.k === 'name' && !own(v.name) ? { ...f, v: { ...v, name: u } } : f; }) : n.x, n.side, w);
    // (−3 dBm is the level (−3) dBm, 0.5 mW, not −(3 dBm): the minus goes with the number, NG-201)
    case 'neg': { const l = leveled(n.x); return l ? write1(l, w) : '-' + as(n.x, w); }
    case 'time': { const [h, m, s] = n.text.split(':'); return '(' + h + '+(' + m + '/60)' + (s ? '+(' + s + '/3600)' : '') + ')'; }
    case 'hole': return ''; // (the engine says what it leaves out)
    case 'sum': {
      // (A + B% is A × (1 + B/100), from the left; a percentage added to percentages alone is a number: 50% − 10% is 40%)
      let s = noDay(as(n.x[0].v, w), 0, '−', n.x, w), only = isPercent(n.x[0].v), i = 0, whole = true; // (whole: s is a sum, or one term of it)
      if (n.x[0].sign === '−') s = '-' + s;
      for (const t of n.x.slice(1)) {
        i++;
        const pc = isPercent(t.v), sign = t.sign === '−' ? '-' : '+';
        s = pc && !only ? '(' + s + ')*(1' + sign + as(t.v, w) + ')' : (whole ? s : '(' + s + ')') + sign + noDay(as(t.v, w), i, '−', n.x, w);
        whole = !pc || only; only = only && pc;
      }
      return s;
    }
    case 'post': {
      if (n.x.k === 'hole') other('no value');
      if (/^!/.test(n.op)) return factorial(n.op, n.x, w);
      const x = as(n.x, w);
      // ((NG-240) 9% goes as 9/10^2: of 9/100 + √2 the engine shows the decimals alone, as its exact form is the text itself, and 9% + √2 lost its √2 + 9/100, which 2.2.0 showed)
      // (the power in its own bracket: the engine is left nothing to guess, tests/reading/engine-read.cjs)
      const p = (w.hundred ? { '%': '100', '‰': '1000', '‱': '10000' } : { '%': '(10^2)', '‰': '(10^3)', '‱': '(10^4)' })[n.op];
      if (p) { w.said.percent = true; return x + '/' + p; }
      return x + '*' + (n.op === '°' ? 'deg' : n.op === '′' ? 'ft' : n.op === '″' ? 'in' : n.op);
    }
    case 'rel': if (w.top === n && w.gives === undefined && gives(n) && n.l.k === 'name') return write1(n, { ...w, gives: n.l.name }); // (n = f(n), LB-6)
      if (n.asks && w.top === n && n.l.k === 'name') return '(' + rel(n.l, w) + REL[n.op] + rel(n.r, w) + ')'; // (NG-580: in brackets the engine compares, or solves for x; without them x = 3 gives x the value)
      return (n.op === '=' && w.top === n && n.l.k === 'name' && n.l.b - n.l.a === 1 ? engineName(n.l.name) : n.op === '=' && w.top === n && n.l.k === 'name' && (n.l.as === 'word' || n.l.as === 'own') && engineName(n.l.name) !== n.l.name ? engineName(n.l.name) : rel(n.l, w)) + REL[n.op] + rel(n.r, w);
    case 'logic': if (n.x.some((x) => x.k === 'hole')) other('no value'); return n.x.map((x) => as(x, w)).join(' ' + n.op + ' ');
    case 'bits': return as(n.l, w) + ' ' + n.op + ' ' + as(n.r, w);
    case 'range': if (spreads(n).length > 2) w.said.added = true; // (5 ± 0.1 ± 0.2: said, ER-4)
      { const l = n.l.k === 'group' ? n.l.x : n.l; if (n.op === '±%' && l.k === 'post' && l.op === '%' && l.x.k === 'num' && n.r.k === 'num') w.said.points = l.x.text + '|' + n.r.text; } // (45% ± 3%: 3 % of the 45 %, where 45% + 3% is 48 %: said, ER-14)
      return n.op === '…' ? 'colon(' + write1(n.l, w) + ', ' + write1(n.r, w) + ')' : n.op !== '±' ? 'uncertainty(' + write1(n.l, w) + ', ' + as(n.r, w) + { '±%': '/100)', '±‰': '/1000)', '±‱': '/10000)' }[n.op] : spreads(n).map((x) => as(x, w)).reduceRight((r, x) => x + '±' + (r.includes('±') ? '(' + r + ')' : r)); // (x ± 5 ± 2 is x±(5±2), ±7 as in 2.2.0; (x±5)±2 is ±√29 for the engine, and 10 ± 5 ± 2 was ±7: NG-331)
    case 'not': if (n.x.k === 'hole') other('no value'); return n.op + '(' + write1(n.x, w) + ')';
    // (T1 = 5, T2 = 6: a name with its value is the value, as T1 = 5 alone is; between other values the engine compared them, 0. x = 3 stays an equation, NG-334)
    case 'list': {
      const v = n.x.map((x) => (x.k === 'rel' && x.op === '=' && x.l.k === 'name' && (x.l.as === 'own' || (x.l.as === 'word' && !'xyz'.includes(x.l.name))) ? x.r : x)); // (with a defined too: a = 5, b = 2 was 0 and 0)
      return n.open && v.every(single) ? '[' + v.map((x) => write1(x, w)).join(', ') + ']' : '(' + n.x.map((x) => write1(x, w)).join(', ') + ')';
    }
    case 'matrix': { // ([10:30], alone in its brackets: the row 10 to 30, D-138, and [-1:3] −1 to 3; beside others 9:00 is a time, as in 2.2.0: [9:00, 17:30], NG-558)
      const one = n.rows.length === 1 && n.rows[0].length === 1 ? n.rows[0][0] : null, t = one && (one.k === 'neg' ? one.x : one);
      if (one && t && t.k === 'time' && !w.beside) return '[colon(' + (one === t ? '' : '-') + t.text.split(':').join(', ') + ')]';
      const at: Where = Object.assign({}, w, { beside: !one && n.rows.every((r) => r.every((x) => x.k === 'matrix')) }); // ([[1:30], [2:45]], a row in brackets each: two times, as in 2.2.0, NG-561)
      return '[' + n.rows.map((r) => r.map((x) => {
        const t = write1(x, x.k === 'matrix' ? at : Object.assign({}, w, { beside: false }));
        return r.length < 2 && /^(?:logic|bits|to)$/.test(x.k) ? '(' + t + ')' : t; // ([1 and 0]: the engine parts a row with no comma at its spaces, 1 na·d and 0, NG-562)
      }).join(', ')).join('; ') + ']';
    }
    // (expand is a word of the engine before the expression only)
    // (to L/100 km: the 100 km below, for the engine too; it read L/100 · km)
    case 'to': if (/\/\s*\d+\s*\p{L}/u.test(n.to)) { const t = parse(n.to); if (t.k !== 'refused' && t.k !== 'other') return write1({ ...n, to: as(t, w) }, w); }
      // (x = 5 ft to cm gives x its value, as k = 5 m to cm and x = 5 ft do: the engine solved it for x, and x had none. x to cm = 5 ft is solved (sides.ts). With an unknown at the right, x = 2y to cm, it is an equation; 2.5.0)
      if (w.top === n && n.x.k === 'rel' && n.x.op === '=' && !n.x.asks && n.x.l.k === 'name' && /^[xyz]$/.test(n.x.l.name) && !unknownIn(n.x.r)) { const r = { ...n, x: n.x.r }; return engineName(n.x.l.name) + ' := ' + write1(r, { ...w, top: r }); }
      // (x² = 4 to % is no percentage of anything: the engine said 100(x = −2)%, EQ-1; x = 1/8 to % is one, source.ts)
      // (and its solutions are given in per cent: answer.inShare, L04)
      if (/^[%‰]$/.test(n.to) && ofUnknown(n.x)) { w.said.share = n.to as '%' | '‰'; return write1(n.x, w); }
      // (v: what is converted, 50 Hz of vol = 50 Hz to rpm too; and vol = 1:30:00 to s was 90 s, DF-1; x where x = 1:30:00 to s, DF-2)
      const v = n.x.k === 'rel' && gives(n.x) ? n.x.r : n.x, turn = HERTZ.test(n.to) || ROTATING.test(n.to), long = /^(?:d|days?|h|hours?|min|minutes?|s|seconds?|ms)$/.test(n.to) && hasTime(v);
      if (n.x.k === 'where' && (turn || long) && whereGives(n.x.by).length === n.x.by.length) return write1({ ...n, x: bare(filled(n.x, w)) }, w);
      if (turn) return (v === n.x ? as(counted(v, n.to), w) : write1({ ...n.x, r: counted(v, n.to) } as Tree, w)) + ' to ' + n.to;
      if (/^expand(?: |$)/.test(n.to)) return 'expand ' + (n.x.k === 'where' ? write1(n.x, w) : as(n.x, w)) + n.to.slice(6); return (n.x.k === 'where' || gives(n.x) ? write1(n.x, w) : as(n.x, w)) + (long && !hasUnit(v) ? '*h' : '') + ' to ' + sentAs(parted(n.to));
    case 'where': {
      // (the engine reads all after its to as the unit: x where x = 255 to hex, NG-68)
      if (n.x.k === 'to') return write1({ ...n.x, x: { ...n, x: n.x.x } }, w);
      const by = whereGives(n.by), given = by.map((y) => y.l);
      // (∫ x² dx where x = 2: the engine put the 2 in first, NG-728)
      if (given.length === n.by.length && given.some((l) => openIntegral(n.x, l.name))) return write1(filled(n, w), w);
      // (the letters given a value are unknowns in it: 2k where k = 3)
      const names = given.filter((l) => l.as === 'word' || l.as === 'unknown').map((l) => l.name).sort((p, q) => q.length - p.length), f = (x: Tree): Tree => names.reduce(free, x); // (kx where x = 4, kx = 5: the longer name first, or it was k · x, NG-557)
      if (gives(n.x) && !given.some((l) => l.name === (n.x as { l: { name?: string } }).l.name)) return write1(n.x.l, w) + ' = ' + as(f(n.x.r), { ...w, keep: w.keep.concat(given.map((l) => l.name)) }) + '/.(' + n.by.map((x) => write1(f(x), w)).join(' and ') + ')'; // (NG-167)
      return as(f(n.x), { ...w, keep: w.keep.concat(given.map((l) => l.name)) }) + ' where ' + n.by.map((x) => write1(f(x), w)).join(' and ');
    }
    case 'define': return define(n, w);
  }
}
const rel = (n: Tree, w: Where): string => (n.k === 'name' || n.k === 'num' ? write1(n, w) : as(n, w));

/** The expression of a tree for the engine; { other }: a form that is not written yet, and why. said: filled with what is said of it; inFunction: the expression of a function saved, in x, y and z. */
export function forEngine(n: Tree, said?: Said, inFunction = false): string | { readonly other: string } {
  try { n = inFunction ? n : perKelvin(oneAngle(n)); return write1(n, { top: n, deep: 0, keep: inFunction ? ['x', 'y', 'z'] : [], define: inFunction, spent: { n: 0 }, said: said || { read: [], variable: [], large: false, infinite: false } }); } catch (e) { return { other: unread(e).why }; }
}
/** Each letter of an expression that the engine reads as a unit, a constant or a prefix, once (S4; until then read from its text, vars.ts): in 2a, ax, a(x + 1),
 * a²x; not an unknown (\t), a variable, a letter that where gives a value, one of except, of a unit as it is written (kg), or of a longer name. calls: only in
 * the functions that take a variable. */
export function letters(n: Tree, except = '', calls = false): LetterRead[] {
  const out: LetterRead[] = [];
  const word = (name: string, not: string, num: boolean): void => {
    const w = name.slice(0, lettersBefore(name, '') || name.length); // (aln x)
    if (w.length > 4 || /[^\p{L}]/u.test(w) || (w.length > 1 && isUnit(w))) return;
    Array.from(w).forEach((c, i) => {
      if ('xyzπei'.includes(c) || not.includes(c) || out.some((r) => r.c === c)) return;
      const as = LETTERS.unit.includes(c) ? 'unit' : LETTERS.constant.includes(c) ? 'constant' : num && i === 0 && LETTERS.prefix.includes(c) ? 'prefix' : null;
      if (as) out.push({ c, as });
    });
  };
  const look = (x: Tree, not: string, told: boolean, num: boolean): void => {
    if (x.k === 'name') { if (told && x.as === 'word') word(x.name, not, num); return; }
    if (x.k === 'prod') { x.x.forEach((f, i) => look(f.v, not, told, x.side && i > 0 && x.x[i - 1].v.k === 'num')); return; }
    if (x.k === 'pow') { look(x.base, not, told, num); look(x.exp, not, told, false); return; }
    if (x.k === 'where') { look(x.x, not + whereGives(x.by).map((b) => b.l.name).join(''), told, false); x.by.forEach((b) => look(b.k === 'rel' ? b.r : b, not, told, false)); return; }
    if (x.k === 'define') { look(x.x, not + inBrackets(x.head), told, false); return; }
    if (x.k === 'call') {
      const before = lettersBefore(x.name, '('), name = before ? x.name.slice(before) : x.name;
      if (told && before) word(x.name.slice(0, before), not, num);
      for (const a of variables(name, x.args)) look(a, not, told || !!VARIABLE_AT[name] || name === 'dsolve', false);
      return;
    }
    parts(x).forEach((y) => look(y, not, told, false));
  };
  look(n, except, !calls, false);
  return out;
}
