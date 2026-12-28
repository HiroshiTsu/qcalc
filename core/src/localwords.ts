// QCalc core: the words of the language that is chosen, for what is worked out every day (2.3.1, D-195): 15% de 200 → 15% of 200, 5 pulgadas a cm → 5 in to cm, 60 km por hora → 60 km/h,
// raíz cuadrada de 16 más 9 → √(16) + 9. The words are in a file of each language (app/assets/words-es.js), read with the texts of that language alone; here is only how they are put
// together. What has one reading is read; what may have two, or is a name of the user's, is left as it was typed, for the tree, which says which word it does not know (D-189).
import { jaNumber } from './spoken.ts';
import { longScale } from './spellings.ts';
import { meaningOf } from './meaning.ts';
import { givenNames, own, ownFunction } from './symbols.ts';
import { measureOf } from './measures.ts';
import { isUnit, meantTo, parse, unitSign } from './tree.ts';

/** The words of one language, each kind as "word word=what it is|…": ops: + − × ÷ ^ of (15% de 200) ofr (200의 15%) fold (2배) to (a cm) per (× or /, por) by (the same, but 5 per m² is the English of the tree) each (/, 60 km par h; × between two amounts, 5 m par 3 m) rate (/ always: 5 m pro 3 m, per 100 g) and (1 h y 30 min) what (nothing); lead: before their value; post: after it (√( and cbrt( go round it, 16의 제곱근);
 * units: as they are typed. digits: a language written without spaces between its words, 5인치를 cm로, and its signs of large numbers, 만=万. long: it counts in Milliarden, its Billion is 10¹² (then billion and trillion are asked, spellings.ts, and its own words written as 2E9, 2E12). */
export type LocalWords = { readonly ops: string; readonly lead: string; readonly post: string; readonly units: string; readonly digits?: string; readonly long?: boolean; readonly told?: Readonly<Record<string, string>> };
type Kind = 'op' | 'lead' | 'post' | 'unit';
type Tok = { readonly k: Kind | 'num' | 'name' | 'sign'; readonly v: string; readonly sp: boolean; readonly local?: boolean; readonly whose?: boolean; readonly adj?: boolean };
let words: ReadonlyMap<string, readonly [Kind, string]> | null = null, most = 1, long = false, glued: ReadonlyMap<string, string> | null = null, big = /(?!)/uy;
let says: Readonly<Record<string, string>> = {};
/** The words of the language that is chosen; null: English and Japanese, whose words spoken.ts has. */
export function useWords(t: LocalWords | null | undefined): void {
  words = null; glued = null; most = 1; says = (t && t.told) || {}; longScale(!!t && t.long === true); long = !!t && t.long === true;
  if (!t) return;
  const m = new Map<string, readonly [Kind, string]>();
  for (const [k, l] of [['unit', t.units], ['post', t.post], ['lead', t.lead], ['op', t.ops]] as [Kind, string][]) for (const p of l.split('|')) {
    const i = p.lastIndexOf('=');
    for (const w of p.slice(0, i).split(',')) { m.set(w, [k, p.slice(i + 1)]); most = Math.max(most, t.digits === undefined ? w.split(' ').length : w.length); }
  }
  // (the English of the tree where celsius is a word of the table too: 5 degrees celsius, R-05)
  if (t.digits === undefined) for (const w of ['celsius', 'fahrenheit']) for (const d of ['degree ', 'degrees ']) if (m.has(w)) m.set(d + w, m.get(w)!);
  words = m;
  if (t.digits === undefined) return;
  glued = new Map(t.digits.split('|').filter(Boolean).map((p) => p.split('=') as [string, string]));
  const c = Array.from(glued.keys()).join('') + '百千万億兆', small = '〇一二三四五六七八九十';
  big = new RegExp(`(?:\\d+(?:\\.\\d+)?|[${small}]+)[${c}][\\d${small}${c}]*(?: \\d+[${c}]*)*|[${small}百千]+`, 'uy');
}
const BIG = /^(?:thousand|dozen|(?:m|b|tr)illion)$/; // (part of the number before it: 5 mil al cuadrado is of the 5000, it was 5 × 1000², W-7)
const mine = (w: string): boolean => own(w) || ownFunction(w) || (w.length < 4 && w.length > 1 && Array.from(w).every((c) => own(c))); // (más(x) := x + 1 too; an with an a and an n of the user's is a · n in French too, as on the English page, R-10)
const read = (w: string): boolean => meaningOf(w).is !== 'unknown' || meaningOf(w, '(').is !== 'unknown';
// (R-09: is w a word of the language as it is spelt? Nouns are written small, with a capital, or all in capitals: Stunde, STUNDE. aN, poR, mAs are units or letters: 5 aN was 5 years in French.
// What has another meaning with its capitals is that; and AN, An, two letters, are left to the tree, which stops: A·N, or ans?)
const spelt = (w: string): boolean => w.split(' ').every((x, _, l) => { const low = x.toLowerCase(); return x === low || (x.length > 2 && (x === x.toUpperCase() || x === x[0].toUpperCase() + low.slice(1)) && (l.length > 1 || read(low) || !read(x))); });
// the longest of the words that t begins with at i: raíz cuadrada de before raíz
function wordsAt(t: string, i: number): { readonly n: number; readonly is: readonly [Kind, string] } | null {
  if (glued) {
    for (let j = Math.min(t.length, i + most * 2); j > i; j--) {
      const w = t.slice(i, j), is = w.endsWith(' ') ? undefined : /[A-Z]/.test(w) && !spelt(w) ? undefined : words!.get(w.replace(/ /g, '').toLowerCase());
      if (is && !(/[a-z]$/i.test(w) && /^[a-z]/i.test(t.slice(j)))) return mine(w) ? null : { n: j - i, is };
    }
    return null;
  }
  const ends: number[] = [], re = /[\p{L}\p{M}]+(?: |(?![\p{L}\p{M}\p{N}_]))/uy;
  re.lastIndex = i;
  for (let m; ends.length < most && (m = re.exec(t)); ) { ends.push(m.index + m[0].trimEnd().length); if (!m[0].endsWith(' ')) break; }
  for (; ends.length; ends.pop()) {
    const w = t.slice(i, ends[ends.length - 1]), is = spelt(w) ? words!.get(w.toLowerCase()) : undefined; // (3 km y 2 m, not 3 km Y 2 m)
    // (an article or a preposition of one or two letters in a phrase is no name: a raiz de 16 with an a was a × √16, 2 a la 3 2 × a × l × a × 3, W-1; but a metros with an a of the user's is a times it)
    if (is) return (w.includes(' ') ? w.split(' ').some((x) => own(x) ? x.length > 1 || is[0] === 'unit' : ownFunction(x)) : mine(w)) ? null : { n: w.length, is };
  }
  return null;
}
/** 3/4, typed without spaces, is one value for the words beside it: raíz cuadrada de 3/4, 3/4 al cuadrado, 10 entre 3/4, 3/4 Milliarden, 1/4의 절반. It was √(3)/4, 3/4², 10 ÷ 3/4, 3 ÷ 4000000000 (DW-3). Not in 1/2/3, 3/4², 1 3/4, nor 10/2만, by the 20000. */
export function fractionAt(t: string, i: number, large: RegExp): string {
  const m = /^\d+(?:\.\d+)?\/(\d+(?:\.\d+)?)(?![\d.,/÷^!%°²³⁰-⁹¼-¾⅐-⅞±]|[eE][+−-]?\d)/.exec(t.slice(i));
  large.lastIndex = m ? i + m[0].length - m[1]!.length : 0;
  return !m || (large.exec(t) || [''])[0].length > m[1]!.length ? '' : m[0];
}
// (2½ and 5±1 are one number: Quadratwurzel aus 2½ was √(2)½, sinus de 5±1 sin(5)±1; DW-3; ½ alone is one too: ½ per 3 was a third of it in Italian)
function tokens(t: string): Tok[] | null {
  const out: Tok[] = [], re = glued ? /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?(?:[¼-¾⅐-⅞]|±\d+(?:\.\d+)?)?|\.\d+|[¼-¾⅐-⅞])|([A-Za-zµμΩπ_\\#°][A-Za-zµμΩ\d_]*[²³]?)|[^]/uy : /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?(?:[¼-¾⅐-⅞]|±\d+(?:\.\d+)?)?|\.\d+|[¼-¾⅐-⅞])|([\p{L}_\\#µ°][\p{L}\p{M}\p{N}_]*)|[^]/uy;
  let sp = false;
  for (let i = 0; i < t.length; ) {
    if (/[ \u00a0]/.test(t[i])) { sp = true; i++; continue; }
    big.lastIndex = i;
    const f = /\p{L}/u.test(t[i]) ? wordsAt(t, i) : null, p = out[out.length - 1], w = f && ((f.is[0] === 'lead' && t[i + 1] === ' ' && own(t[i]) && !!p && p.k !== 'op' && p.k !== 'lead' && !/^[-+−×÷*/^=(,;]$/.test(p.v)) /* (2 a raiz de 3: 2a√3) */ || (/^pie$/i.test(t.slice(i, i + f.n)) && !(p && ((p.k === 'num' && sp) || (p.local && p.k === 'op') || p.v === '/'))) || (t[i + f.n] === '(' && /^(?:unit|post)$/.test(f.is[0]))) ? null : f; // (real(3+4i) is a function: it was 3+4i reais, 90 yen; pie and 2pie are π and e of the keys too: only 5 pie and a pie are feet, R-11)
    const n = !w && glued && big.exec(t), v = n ? glue(n[0].replace(/ /g, '')) : '';
    if (n && v) { out.push({ k: 'num', v, sp, local: !/^\d+$/.test(n[0]) }); i += n[0].length; sp = false; continue; }
    const art = w && w.is[0] === 'unit' && p && (p.k === 'unit' || p.k === 'num') ? (p.k === 'unit' ? /^(?:um|uma|o|a) /i : /^[oa] /i).exec(t.slice(i, i + w.n)) : null; // (10 dólares a hora, 60 km a hora, 5 a hora are per hour, not times it: the a is a word alone, stray)
    if (art) { out.push({ k: 'name', v: art[0].trim(), sp }); i += art[0].length; sp = true; continue; }
    const q = w ? '' : fractionAt(t, i, big);
    if (q && !(p && (p.k === 'num' || (!p.local && /^[/÷^]$/.test(p.v))))) { out.push({ k: 'num', v: `(${q})`, sp }); i += q.length; sp = false; continue; }
    if (w) { out.push({ k: w.is[0], v: w.is[1], sp, local: true, whose: /^[の의的]/.test(t.slice(i)), adj: !glued && !/^(?:zum|im|al|au|ao) /i.test(t.slice(i)) }); i += w.n; } else {
      re.lastIndex = i;
      const m = re.exec(t)!;
      if (glued && !m[1] && !m[2] && /\p{L}/u.test(m[0])) return null; // (a word that is not in the table)
      out.push({ k: m[1] ? 'num' : m[2] ? ((isUnit(m[2].replace(/[²³]$/, '')) && !own(m[2])) || /^°[CF]$/.test(m[2]) ? 'unit' : 'name') : unitSign(m[0]) ? 'unit' : 'sign', v: m[0], sp }); i += m[0].length; // (25℃を華氏に, 5㎝をmmに: ℃ and ㎝ are units)
    }
    sp = false;
  }
  return out;
}
// (words that are no words of the table but are units or names by chance, WD-1: o dólar em reais was in B·BRL, the o a byte; e 5 dólares en euros €11.95, by the e of 2.718; no total 5 dólares ¥0;
// 10 dólares a hora in a·$·h, the a a year. They stop here, and the tree says which word it does not know. What is a name of the user's, a function (sin 5 grados) and the answer before are read)
const SIGNS = /^(?:plus|minus|times|over|by|of|and|to|in|mod|per|div|divided|multiplied|squared|cubed)$/i; // (the English words of the tree: 3 Tausend minus 5)
const chance = (x: Tok | undefined): boolean => !!x && !x.local && (x.k === 'name' || x.k === 'unit') && /^\p{L}+$/u.test(x.v) && !/^(?:ans|[xz])$/i.test(x.v) && !SIGNS.test(x.v) && !mine(x.v) && !meaningOf(x.v, '(').is.startsWith('function');
/** What is put behind a word that is not to be read by its letters (the page leaves it out where it names the word). */
export const UNREAD = 'ʼ';
function stray(l: readonly Tok[], i: number): boolean {
  const x = l[i], a = l[i - 1], b = l[i + 1], c = l[i + 2];
  if (!b) return false;
  // (일달러, 分美元, 5일달러: a day or a minute times money; 5百萬美元 is a number)
  if (x.k === 'unit' && x.local && b.k === 'unit' && b.local && glued) return /^(?:[A-Z]{3}|\p{Sc})$/u.test(b.v) && !BIG.test(x.v);
  if (!chance(x) || !b.sp) return false;
  const next = b.k === 'num' || (b.k === 'unit' && !!b.local);
  if (!a || a.v === 'what') return next || ((chance(b) || (x.v.length > 1 && b.k === 'name' && !b.local && chance(x))) && !!c && c.sp && c.k === 'num'); // (quanto é o dólar em reais)
  if (!x.sp || !next) return false;
  // (5 a 10 metros was 5000 m³, the a an are; 5 no dólares en euros €0. 5 k dólares and 5 million dólares are amounts)
  if (a.k === 'num') return /^[aeouy]$/i.test(x.v) || (x.v.length > 1 && !BIG.test(x.v) && b.k === 'unit' && /^(?:[A-Z]{3}|\p{Sc})$/u.test(b.v));
  return a.v === 'to' ? b.k === 'unit' : a.k === 'unit' && (!!a.local || /^[aeouy]$/i.test(x.v)); // (5 N m segundos is typed so)
}
/**
 * The digits of 3萬5千 and 3만 5천. In Chinese the last digit is of the place below: 一百二 is 120, 三千五 3500, 一萬二 12000 (102 is 一百零二), where Japanese has 102 and 3005 (SC-2). 十二 is 12 in both.
 */
function glue(t: string): string {
  const of = (x: string): string => jaNumber(x.replace(/[^\d.]/g, (c) => glued!.get(c) || c)), m = glued!.has('萬') ? /^(.*([百千萬億]))([一二三四五六七八九1-9])$/.exec(t) : null;
  if (!m) return of(t);
  const a = of(m[1]!), below = { 百: 10n, 千: 100n, 萬: 1000n, 億: 10000000n }[m[2]!]!;
  return /^\d+$/.test(a) ? String(BigInt(a) + BigInt(of(m[3]!)) * below) : '';
}
// ---- what a word takes is the whole value beside it, or the text is not read (the rule of 12-28: DW-3 to DW-8, one at a time, each left another)
const MONEY = /^\p{Sc}$/u, SUFFIX = /^[°%!²³¹⁰-⁹⁺⁻±]$/;
/** Where the bracket that opens at i is shut; -1: nowhere. */
const shutOf = (l: readonly Tok[], i: number): number => { let d = 0; for (let j = i; l[j]; j++) if (l[j]!.v === '(') d++; else if (l[j]!.v === ')' && !--d) return j; return -1; };
const real = (z: Tok | undefined): boolean => !!z && z.k === 'unit' && !BIG.test(z.v); // (a unit, and no mil or millones)
const kindOf = (z: Tok): string => { const n = parse('1 ' + z.v); return (n.k !== 'refused' && n.k !== 'other' && measureOf(n)) || ''; };
/** 9 or 12, the zeros of the long billion and trillion; '' for any other word. */
const zeros = (x: Tok): string => (long && /^(?:b|tr)illion$/.test(x.v) ? (x.v[0] === 'b' ? '9' : '12') : '');
const calls = (x: Tok): boolean => x.k === 'name' && (ownFunction(x.v) || meaningOf(x.v, '(').is.startsWith('function'));
const amount = (x: Tok): boolean => /^(?:\p{Sc}|[A-Z]{3})$/u.test(x.v) || (real(x) && x.v !== 'deg'); // (what no root and no sine is of)
/** The end of the value that begins at i, with all that is beside it: numbers, names, units, brackets, signs before and behind it, and powers. Its ends are those of the text and of brackets, words, + − × ÷, and the / that is not of a unit. */
function endOf(l: readonly Tok[], i: number): number {
  let j = i;
  for (let x; (x = l[j]); ) {
    const p = j > i ? l[j - 1] : undefined, b = l[j + 1];
    if (x.local && x.k !== 'num' && x.k !== 'unit' && !(x.v === '%' && x.k === 'post')) break;
    if (x.k === 'name' && !x.local && SIGNS.test(x.v) && !mine(x.v)) break; // (16 plus 9 in French)
    if (x.v === '(') { j = shutOf(l, j) + 1; if (!j) return -1; }
    else if (/^(?:num|name|unit)$/.test(x.k) || MONEY.test(x.v) || /^[√∛∜]$/.test(x.v) || (p && SUFFIX.test(x.v)) || (x.v === '%' && x.local)) j++;
    else if (p && x.v === '^' && !x.local) j += b && /^[−-]$/.test(b.v) ? 2 : 1;
    else if (p && x.v === '/' && !x.sp && b && b.k === 'unit' && !b.sp) j++; // (5 m/s, 3 €/kg)
    else break;
  }
  return j;
}
const on = (z: Tok | undefined): boolean => !!z && !z.local && z.k === 'sign' && !/^[-+−×÷*·(),;=<>]$/.test(z.v) && !(z.v === '/' && z.sp);
const beside = (z: Tok | undefined, own: string, word: string): boolean => !z || own.includes(z.v) || (z.local ? word.includes(z.k) : SIGNS.test(z.v)); // (what may stand next to a 3/4: it is a value of its own there)
const torn = (l: readonly Tok[]): boolean => l.some((z, k) => z.k === 'num' && /^\(.*\//.test(z.v) && !(beside(l[k - 1], '(-+−×*·,;', 'op lead') && (beside(l[k + 1], ')-+−×÷*·,;%', 'op post') || l[k + 1]!.k === 'unit'))); // (√3/4, 3/4π, 3/4(2): the 3/4 is no value of its own in signs; (1/2 menos 12) al cuadrado is)
/** What stands before a unit or a percent in words is one value for it: 5±1 por ciento, 7% metro (rem(7, m)), 2 mil 500 metros. */
function boxes(l: readonly Tok[], read: (l: readonly Tok[]) => string): Tok[] | null {
  const out: Tok[] = [];
  let from = 0, d = 0;
  for (const z of l) {
    d += z.v === '(' ? 1 : z.v === ')' ? -1 : 0;
    const q = out.slice(from), x = q[0], here = !d && z.local && (z.v === '%' || real(z));
    if (here && z.v === '%' && out.some(amount)) return null; // (60 km/h por ciento)
    if (here && q.length && !((x!.k === 'name' && !!q[1] && q[1].k === 'num') || q[q.length - 1]!.v === '/' || (q.length === 1 && x!.k !== 'num') || (z.v === 'deg' && (q.length > 1 && calls(q[q.length - 2]!) || q.some((y) => /^[a-z]+\d+$/i.test(y.v)))) /* (100 tan30度: the tree has it as tan 30 deg) */ || (/^[\d.]+$|^\(/.test(x!.v) && (q.length === 1 || (q.length === 2 && BIG.test(q[1]!.v)) || (x!.v === '(' && shutOf(q, 0) === q.length - 1))) || (z.k === 'unit' && q.some(amount)))) {
      const v = one1(q, read); if (!v) return null;
      out.splice(from, q.length, { k: 'num', v: boxed(v), sp: x!.sp });
    }
    out.push(z); if (!d && real(z)) from = out.length;
  }
  return out;
}
/** The tokens with each value that a word takes as one: 2π al cuadrado, √16의 절반, raíz de 2 mil 500, 1分30秒の2乗. null: something beside it is not known, or it may be read in two ways. read: the text of the tokens in brackets. */
function wholes(l: readonly Tok[], read: (l: readonly Tok[]) => string): Tok[] | null {
  const out: Tok[] = [];
  for (let i = 0; i < l.length; ) {
    const e = endOf(l, i), p = out[out.length - 1], n = l[e], x = l[i]!;
    if (e < 0) return null;
    if (e === i) { out.push(x); i++; continue; }
    const typed = l.slice(i, e), run = boxes(typed, read); if (!run || torn(run)) return null;
    const last = run[run.length - 1]!, f = run.findIndex((z) => z.v === '(');
    const group = f >= 0 && f < 2 && (f === 0 || ((calls(x) || /^[√∛]$/.test(x.v)) && !run[1]!.sp)) && shutOf(run, f) === run.length - 1;
    const plain = group || (run.length === 1 && ((x.k === 'name' && !/.[¼-¾⅐-⅞π]$/.test(x.v)) || (x.k === 'num' && /^(?:[\d.]+|\([^()]*\))$/.test(x.v))));
    const w = p && /^[−-]$/.test(p.v) && out.length > 1 && out[out.length - 2]!.v === '^' ? out[out.length - 2] : p; // (2 elevado a -2 mil)
    const pre = w && w.local && (w.k === 'lead' || /^(?:[\^÷]|of)$/.test(w.v) || (w.v === '×' && run.some((z) => z.v.includes('±')))) ? w : undefined, after = n && n.local && (n.k === 'post' || n.v === '^' || n.v === 'ofr') ? n : undefined;
    const one = run.length === 2 && x.k === 'num' && last.k === 'unit' && /^[\d.]+$/.test(x.v); // (5 km, 5 mil)
    const keep = plain || (p && p.v === 'ofr') || (n && n.v === 'of') || (!pre && !after)
      || (after && after.adj && after.k === 'post' && after.v[0] === '^' && real(last) && (one || x === last) && kindOf(last) === kindOf({ ...last, v: 'm' })) // (metros cuadrados; not 5 km/h cuadrado)
      || (one && !BIG.test(last.v) && (!pre || /(?:[÷×]|of)$/.test(pre.v)) && (!after || after.v[0] === '×' || after.v === 'ofr'));
    if (keep && run.some((z, k) => BIG.test(z.v) && !!run[k + 1] && run[k + 1]!.k === 'num') && (zeros(last) || !one1(run, read))) return null; // (3 millones 200 mil billones; 7,5 mil 40, 100 mil 200 mil: no number, they were multiplied, DW-8)
    // (12 horas 3 ½ minutos: the tree adds whole numbers and decimals side by side, 5 pies 6 pulgadas, and multiplies a fraction: s², DW-5)
    if (run.some((z, k) => { const y = run[k + 2], u = run[k + 1], v = run[k + 3]; return !!v && y!.k === 'num' && u!.k === 'unit' && v.k === 'unit' && /[¼-¾⅐-⅞/]/.test(z.v + y!.v); })) return null;
    // (raíz de 1/2/4, de 9‰, ans/2의 제곱: something is typed on to the value; but raíz de ans/2 is √ans/2, as in signs. 3 horas y 30 minutos al cuadrado. 10 metros/2, 2 horas 30 minutos/2, 60 km/2 horas are as in signs; mitad de 10 metros/2 and 15% de 100 euros/3 are the same either way)
    const free = !after && (!pre || /^of$|×$/.test(pre.v)) && /^(?:nb?u)+$/.test(run.map((z) => (z.k === 'num' && /^[\d.]+$/.test(z.v) ? 'n' : BIG.test(z.v) ? 'b' : real(z) ? 'u' : 'x')).join(''));
    if ((pre || after || run.some((z) => z.local && (z.v === '%' || real(z)))) && ((on(n) && !(n!.v === '/' && (free || (plain && x.k === 'name' && !after && pre!.v !== 'factorial(')))) || (!x.sp && on(p) && !(free && p!.v === '/' && real(out[out.length - 2]))) || (after && p && p.v === 'and'))) return null;
    // (raíz de 16 factorial is of the 16!, as in English; ルート16の階乗: SL-2)
    if (pre && pre.v.endsWith('(') && after && after.v === '!' && !run.some(amount)) { const v = one1(run, read); if (!v) return null; out.push({ k: 'num', v: boxed(v) + '!', sp: x.sp }); i = e + 1; continue; }
    if (keep) {
      if (run.length < typed.length || f < 0) { if (f >= 0) return null; out.push(...run); i = e; } else for (const stop = i + f + 1; i < stop; ) out.push(l[i++]!);
      continue;
    }
    // (raíz de 16 m, 2 elevado a 3 km; 5 km al cuadrado, 5미터 제곱: 5 km² or (5 km)²; 5미터의 제곱 is of the 5 m)
    // (2x al cuadrado: 2x² or 4x²)
    if (after && /^[!^]|\($/.test(after.v) && x.k === 'num' && run[1] && run[1].k === 'name' && !/^(?:π|pi)$/.test(run[1].v)) return null;
    if (run.some(amount) && ((pre && /[(^]$/.test(pre.v)) || (after && (/[(!]$/.test(after.v) || (after.v[0] === '^' && !after.whose))))) return null;
    const text = one1(run, read);
    if (!text) return null;
    out.push({ k: 'num', v: pre && pre.v.endsWith('(') ? text : boxed(text), sp: x.sp }); i = e;
  }
  return out;
}
const boxed = (s: string): string => { let d = 0; return /^\d[\d.]*(?:E\d+)?$/.test(s) || s[0] === '(' && !Array.from(s).some((c, k) => { d += c === '(' ? 1 : c === ')' ? -1 : 0; return !d && k < s.length - 1; }) ? s : `(${s})`; };
/** One value as it is typed in signs; '' when the tree does not know it. */
function one1(run: readonly Tok[], read: (l: readonly Tok[]) => string): string {
  let s = '';
  if (torn(run)) return '';
  for (let k = 0; k < run.length; k++) {
    const x = run[k]!, p = run[k - 1];
    if (x.v === '(') { const e = shutOf(run, k); if (e < 0) return '';
      const inner = run.slice(k + 1, e), v = inner.some((z) => z.local && z.k !== 'num' && z.k !== 'unit') ? read(inner) : one1(inner, read); if (!v) return ''; s += (x.sp && s ? ' ' : '') + '(' + v + ')'; k = e; continue; }
    const n = zeros(x); if (n) { if (!s) return ''; if (/^[\d.]+$/.test(p!.v)) s += 'E' + n; else s = `(${s} × 10^${n})`; continue; }
    if (x.k === 'num' && p && p.k === 'num') return '';
    s += (s && (x.sp || (x.local && x.k === 'unit' && !(p && p.v === '/')) || (x.k === 'num' && p && p.k === 'unit')) ? ' ' : '') + x.v;
  }
  s = oneAmount(s);
  if (/(?:thousand|illion|dozen)\b.*\d/.test(s)) return ''; // (3 mil 2 millones)
  return parse(s).k === 'refused' ? '' : s;
}
/** The expression that t is in the words of the language, as it is typed in signs; '' when there is none of them in it, or they can be read in two ways. names: those of a note. */
export function localExpr(t: string, names: readonly string[] = []): string {
  if (!words || t.length > 300 || /["'\\]/.test(t) || !(glued ? /[^\x00-\x7f]/ : /\p{L}{2}|\p{L} /u).test(t)) return '';
  if (glued && (Array.from(givenNames()).some((n) => /[^\x00-\x7f]/.test(n) && t.includes(n)) || Array.from(t.matchAll(/([^\x00-\x7f⁻¹²³⁰-⁹]+)(?:[⁻¹²³⁰-⁹]+|\^-?\d+)?\(/g)).some((m) => Array.from(m[1]).some((_, i, l) => ownFunction(l.slice(i).join('')))))) return '';
  const l = tokens(t.replace(/[¿?？]/g, ' ').trim());
  // (ans is the answer before, in every language: it is the years of French only in 2 ans en jours and 3 ans et 6 mois; 5 + 2, then ans × 2 was 2 years, R-04)
  if (l) l.forEach((x, i) => { const n = l[i + 1]; if (x.v === 'ans' && x.local) l[i] = l[i - 1] && l[i - 1].k === 'num' && n && n.local && /^(?:to|and)$/.test(n.v) ? { ...x, v: 'year' } : { k: 'name', v: 'ans', sp: x.sp }; });
  // (in German the tree reads the rest its own way, das 5 Dollar in Euro with an inch: the word is given back as one that nobody has, and the page names it)
  const odd = l ? l.findIndex((_, i) => stray(l, i)) : -1;
  if (odd >= 0) return !glued && l!.some((x) => x.local && x.k !== 'op') ? l![odd].v + UNREAD : '';
  if (!l || !l.some((x) => x.local) || names.some((n) => t.split(/[^\p{L}\p{N}_]+/u).includes(n))) return '';
  return written(l);
}
function written(all: readonly Tok[]): string {
  const l = wholes(all, written);
  if (!l) return '';
  let out = '', told = false, from = 0; // (from: where the last value begins)
  const value = (x: Tok | undefined): boolean => !!x && (x.k === 'num' || x.k === 'name' || x.k === 'lead' || (x.k === 'sign' && /[(√−-]/.test(x.v))), ended = (x: Tok | undefined): boolean => !!x && (/^(?:num|name|unit|post)$/.test(x.k) || /[)%²³°!]/.test(x.v));
  const put = (s: string, sp = true): void => { out += (sp && out && !/[(√ /]$/.test(out) ? ' ' : '') + s; };
  // (the value of raíz de, seno de: a number, a name, or what is in brackets; with its degrees)
  // (its unit too: what has to be in brackets is in them, by wholes. What is typed on to it goes with it, as after sin and √ in signs (sin 2π, √2^2): seno de 2π was sin(2)π, seno de 30° was sin(30)°
  const opd = (i: number): number => {
    if (!l[i]) return -1;
    if (l[i].v === '(') return shutOf(l, i);
    if (l[i].k === 'lead') return opd(i + 1);
    if (l[i].k !== 'num' && l[i].k !== 'name') return -1;
    if (l[i + 1] && l[i + 1].k === 'unit') return i + 1;
    if (l[i + 1] && l[i + 1].v === '%' && l[i + 2] && l[i + 2].local && l[i + 2].v === 'of') return opd(i + 3); // (raíz de 20% de 200 is of the 40, W-3)
    return i;
  };
  // (5 m por 3 m and 60 km/h por 2 h are products; 250 kcal por 100 g, 90 km por 2 h may be a rate: asked, as 5 by 3 is, R-06)
  const times = (i: number): string => { let k = i + 1; while (l[k] && l[k].k === 'lead') k++; // (por la mitad de 100 g too)
    const a = l[i - 1], b = l[k + 1], unit = (x: Tok): string => kindOf(x) || x.v; return a.k === 'unit' && l[k] && l[k].k === 'num' && b && b.k === 'unit' && !(l[i - 2] && l[i - 2].v === '/') && !(i > 2 && l[i - 2].local && /^(?:per|each|rate|by)$/.test(l[i - 2].v)) && unit(a) !== unit(b) ? 'by' : '×'; };
  // where the value that ends at i begins: a number or a name with its unit and signs, or what is in brackets
  const base = (i: number): number => {
    while (i > 0 && (/^(?:unit|post)$/.test(l[i].k) || /^(?:[°%²³!]|fold)$/.test(l[i].v))) i--;
    if (l[i].v === ')') { let d = 0; for (; i > 0; i--) if (l[i].v === ')') d++; else if (l[i].v === '(' && !--d) break; if (i && (l[i - 1].k === 'lead' || /^[√∛]$/.test(l[i - 1].v) || (l[i - 1].k === 'name' && !l[i].sp))) i--; }
    if (i > 1 && l[i - 1].k === 'lead' && l[i - 1].v === '%') i--;
    return i > 1 && l[i - 1].v === 'ofr' ? base(i - 2) : i; // (200의 10%의 제곱: of the 20)
  };
  // and with the power that was typed before it: 2^3의 2배 is of the 8 (it was 2^(3 × 2), W-2)

  const leads = (i: number): number => { while (i > 0 && l[i - 1].k === 'lead') i--; return i; }; // (10÷ルートxの半分)
  const at: number[] = []; // (where each begins in out)
  const open = (i: number): void => { const w = /^ */.exec(out.slice(at[i]))![0].length; out = out.slice(0, at[i] + w) + '(' + out.slice(at[i] + w); for (let j = i + 1; j < at.length; j++) at[j]++; };
  const tight = (i: number): boolean => i > 0 && /^[÷/^]$/.test(l[i - 1].v); // (what comes next is one value for it: 10 entre la mitad de 4 is 10 ÷ ((1/2)×4) = 5, it was 80)
  let sum = -1; // (the end of the last 3 horas y 30 minutos)
  const shut: number[] = [], per = new Set<number>(); // (where the brackets that were opened end)
  for (let i = 0; i < l.length; i++) {
    const x = l[i], a = l[i - 1], b = l[i + 1], sp = x.sp || (!!a && ((!!a.local && a.k === 'op') || (a.k === 'unit' && x.k === 'num'))); // (3公尺50公分: 3 m 50 cm)
    at.push(out.length);
    if (x.local && x.v !== 'what' && (x.v !== 'to' || glued) && x.k !== 'unit') told = true; // (5 m a cm: the tree reads it, but not 10kmをmiに, 10 km를 mi로, 10 km 換成 mi)
    if (x.k === 'num' && a && a.k === 'num' && (x.local || a.local)) return ''; // (3千5 in Japanese, 8百8十9: digits beside each other were one long number, 310005, SC-2)
    if (x.k === 'num' || x.k === 'name') { put('', sp); from = out.length; }
    if (x.k === 'num' && x.local) { told = true; out += x.v; }
    else if (!x.local) put(x.v, sp && x.k !== 'num' && x.k !== 'name');
    else if (x.k === 'unit') { if (b && (b.k === 'num' || (/^°[CF]$/.test(x.v) && !b.local && /^[#√(]|^ans$/.test(b.v))) && !(a && a.k === 'num')) return ''; told = true; // (攝氏25度)
      const power = zeros(x);
      if (!power) put(x.v, !(a && a.v === '/'));
      else if (!ended(a)) put('1E' + power);
      else if (a!.k !== 'num') { open(base(i - 1)); put('× 10^' + power + ')'); }
      else if (/E/i.test(a!.v) || (l[i - 2] && l[i - 2].v === '^')) return '';
      // (3/4 Milliarden, 2½ Milliarden, DW-3)
      else if (!/^[\d.]+$/.test(a!.v)) put('× 10^' + power, false); else out += 'E' + power; }
    else if (x.k === 'post' && x.v.endsWith('(')) { if (!a || a.k !== 'num' || (l[i - 2] && (l[i - 2].v === '^' || l[i - 2].v === '%'))) return ''; out = out.slice(0, from) + x.v + out.slice(from) + ')'; }
    else if (x.k === 'post') { if (!ended(a) || (b && (b.v === '(' || b.k === 'num'))) return ''; // (2factorial(x), 2 cube 3)
      const times = x.v[0] === '×', s = times ? leads(base(i - 1)) : base(i - 1), power = l.slice(s, i).some((z) => z.v === 'ofr');
      const one = times ? tight(s) : /^[\^!]/.test(x.v) && (power || /^(?:\^|[²³]$)/.test(a!.v) || (a!.k === 'post' && a!.v[0] === '×')); // (10 ÷ 4の半分; 3の2乗の3乗 is (3^2)^3, xの半分の2乗 (x/2)^2, x^3の2乗 (x^3)^2)
      if (one) open(s);
      if (one && !times) put(')', false);
      put(x.v, false); if (one && times) put(')', false); }
    else if (x.k === 'lead') { const times = x.v.endsWith('×'), e = opd(i + 1), one = times && tight(i); if (e < 0) return ''; if (x.v === '%') per.add(e); else put((one ? '(' : '') + x.v); if (one) shut.push(e); if (x.v.endsWith('(')) shut.push(e); } // (百分之15)
    else if (x.v === 'what') { if (i && !(glued && i === l.length - 1)) return ''; }
    else if (x.v === 'fold') { if (!a || a.k !== 'num' || !l[i - 2] || l[i - 2].v !== 'ofr') return ''; }
    else if (x.v === 'ofr') { if (!ended(a) || !b || !((b.k === 'num' && l[i + 2] && /^(?:%|fold)$/.test(l[i + 2].v)) || (b.k === 'lead' && b.v === '%'))) return ''; const s = leads(base(i - 1)); if (tight(s)) { open(s); shut.push(b.k === 'num' ? i + 2 : opd(i + 2)); } put('×'); } // (200의 15%, 200的百分之15, 3의 2배)
    else if (x.v === 'of') { if (!a || !value(b) || !(a.v === '%' || (a.k === 'num' && a.v[0] === '(' && !(l[i - 2] && l[i - 2].v !== '+')))) return ''; const s = base(i - 1); if (a.v === '%' && tight(s)) { const e = opd(i + 1); if (e < 0) return ''; open(s); shut.push(e); } put(a.v === '%' ? 'of' : '×'); } // (10 entre 10% de 200: by the 20, W-3)
    else if (x.v === 'to' && a && b && !glued && b.k === 'name' && meantTo(out, l.slice(i + 1).map((z) => z.v).join(''))) { told = true; put('to'); } // (5 Liter in ml, 100 euros en usd: in small letters, IN-1)
    else if (x.v === 'to') { if (!a || !(a.k === 'unit' || /^(?:\)|\^[23])$/.test(a.v) || /^[A-Z]{3}$/.test(a.v) || (glued && (a.k === 'name' || (a.k === 'num' && !!l[i - 2] && (l[i - 2].v === '^' || a.v[0] === '('))))) || !b || !(b.k === 'unit' || /^[A-Z]{3}$|^[°€$£¥]/.test(b.v))) return ''; put('to'); } // (を…に, 를…로, 換成 are nothing else: #1をcmに, ansをmに, 25 m^2を坪に)
    else if (x.v === 'per' || x.v === 'by') { if (!ended(a) || !b || (x.v === 'by' && b.k === 'name')) return ''; if (value(b)) put(times(i)); else if (b.k === 'unit' && a.k !== 'num') put('/', false); else return ''; }
    else if (x.v === 'each') { if (!a || a.k !== 'unit' || !b) return ''; if (b.k === 'unit') put('/', false); else if (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit') put(times(i)); else return ''; }
    else if (x.v === 'rate') { if (!a || !(a.k === 'unit' || /^[°€$£¥]$/.test(a.v)) || !b || !(b.k === 'unit' || (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit'))) return ''; put('/', false); if (b.k === 'num') { put('(', false); shut.push(i + 2); } }
    else if (x.v === 'and') { if (!a || a.k !== 'unit' || !b || b.k !== 'num' || !l[i + 2] || l[i + 2].k !== 'unit') return '';
      if (i > sum) { // (one value beside anything else: 3 horas y 30 minutos por 2 is 7 h, it was 4 h; 10 m menos 3 m y 20 cm)
        let s = i - 2, e = i + 2;
        while (s > 1 && l[s - 1].k === 'unit' && l[s - 2].k === 'num') s -= 2;
        for (let j = e + 1; l[j]; j = e + 1) { if (l[j].v === 'and' && l[j].local) j++; if (l[j] && l[j].k === 'num' && l[j + 1] && l[j + 1].k === 'unit') e = j + 1; else break; }
        sum = e;
        if (l[s] && l[s].k === 'num' && (s > 0 || (l[e + 1] && !/^(?:to|what)$/.test(l[e + 1].v)))) { open(s); shut.push(e); }
      }
      put('+'); }
    else if (x.v === '^') { if (!ended(a) || !value(b)) return ''; if (a!.k === 'post' && !a!.v.endsWith('(')) { open(base(i - 1)); put(')', false); } /* (3 al cubo elevado a 2: (3^3)^2, W-4) */
      put('^', false); if (b.v !== '(') { put('(', false); const e = b.k === 'lead' || (l[i + 2] && l[i + 2].v === '%' && l[i + 3] && l[i + 3].v === 'of') ? opd(i + 1) : i + 1 + (/[−-]/.test(b.v) ? 1 : 0); if (e < 0) return ''; shut.push(e); } }
    else { if (!value(b) || (!ended(a) && x.v !== '−')) return ''; put(x.v); }
    if (per.has(i)) out += '%';
    while (shut.length && shut[shut.length - 1] === i) { out += ')'; shut.pop(); }
  }
  return told && !shut.length ? out.replace(/\(\((\d[\d.]*\/\d[\d.]*)\)\)/g, '($1)') : '';
}
/** What is said of the words of every day that are another thing after a number, each with its sentence: 5 ans in French is 5 × the answer before, not 5 years. t: the text as it was typed.
 * comma: the decimal sign of the numbers in the sentences. ans only after a space: 5ans is of the key. A name of the user's is that name. */
export function toldOf(t: string, comma = true): { readonly word: string; readonly say: string }[] {
  const e = localExpr(t) || t; // (5 ans en jours is 5 years: nothing to say)
  return Object.keys(says).filter((w) => !mine(w) && new RegExp('(?<![\\p{L}_#\\d.,])[\\d.,]*\\d' + (w === 'ans' ? '[ \u00a0]+' : '[ \u00a0]*') + w + '(?![\\p{L}\\d_(])', 'u').test(e)).map((word) => ({ word, say: comma ? says[word] : says[word].replace(/(\d),(?=\d)/g, '$1.') }));
}
const PLACES: Readonly<Record<string, number>> = Object.freeze({ thousand: 3, million: 6, billion: 9, trillion: 12 });
/**
 * t with its numbers in words of size as one number each: 2 million 500 thousand and 2 thousand 500 are 2500000 and 2500, as people say an amount of money (1 millón 200 mil, 1 juta 200 ribu, which are
 * read as 1 million 200 thousand). They stood side by side, so that they were multiplied: 200,000,000,000 (SC-1). Each part has to fit into the zeros of the one before it: 3 thousand 2 million is left.
 */
export function oneAmount(t: string): string {
  if (!/\d(?: +(?:thousand|(?:m|b|tr)illion)|E(?:9|12) )/i.test(t) || Object.keys(PLACES).some((w) => own(w))) return t;
  return t.replace(/(?<![\p{L}\p{N}_.,^])(\d{1,6})(?: +(thousand|(?:m|b|tr)illion)|E(9|12))((?: +\d{1,6}(?:(?: +(?:thousand|(?:m|b|tr)illion)|E(?:9|12))(?![\p{L}\p{N}_(])|(?![\p{L}\p{N}_.,^!²³⁰-⁹]| *(?:thousand|(?:m|b|tr)illion|\^|!))))+)/giu, (all, n: string, w: string | undefined, e: string | undefined, rest: string) => {
    let places = w ? PLACES[w.toLowerCase()]! : Number(e), sum = BigInt(n) * 10n ** BigInt(places); // num-ok: index (9 or 12)
    for (const m of rest.matchAll(/ +(\d+)(?: +(thousand|(?:m|b|tr)illion)|E(9|12))?/gi)) {
      const at = m[2] ? PLACES[m[2].toLowerCase()]! : m[3] ? Number(m[3]) : 0, v = BigInt(m[1]!) * 10n ** BigInt(at); // num-ok: index
      if (places === 0 || v >= 10n ** BigInt(places) || v === 0n) return all;
      sum += v; places = at;
    }
    return String(sum);
  });
}
