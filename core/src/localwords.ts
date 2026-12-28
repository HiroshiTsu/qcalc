// QCalc core: the words of the language that is chosen, for what is worked out every day (2.3.1, D-195): 15% de 200 → 15% of 200, 5 pulgadas a cm → 5 in to cm, 60 km por hora → 60 km/h,
// raíz cuadrada de 16 más 9 → √(16) + 9. The words are in a file of each language (app/assets/words-es.js), read with the texts of that language alone; here is only how they are put
// together. What has one reading is read; what may have two, or is a name of the user's, is left as it was typed, for the tree, which says which word it does not know (D-189).
import { jaNumber } from './spoken.ts';
import { longScale } from './spellings.ts';
import { fractionAt } from './lex.ts';
import { meaningOf } from './meaning.ts';
import { isNoteChar, isTypedName } from './names.ts';
import { givenNames, own, ownFunction } from './symbols.ts';
import { isCode } from './unitcase.ts';
import { measureOf } from './measures.ts';
import { isUnit, meantTo, parse, unitSign, UNREAD } from './tree.ts';

/** The words of one language, each kind as "word word=what it is|…": ops: + − × ÷ ^ of (15% de 200) ofr (200의 15%) fold (2배) to (a cm) per (× or /, por) by (the same, but 5 per m² is the English of the tree) each (/, 60 km par h; × between two amounts, 5 m par 3 m) rate (/ always: 5 m pro 3 m, per 100 g) and (1 h y 30 min) what (nothing); lead: before their value; post: after it (√( and cbrt( go round it, 16의 제곱근);
 * units: as they are typed. digits: a language written without spaces between its words, 5인치를 cm로, and its signs of large numbers, 만=万. long: it counts in Milliarden, its Billion is 10¹² (then billion and trillion are asked, spellings.ts, and its own words written as 2E9, 2E12). */
export type LocalWords = { readonly ops: string; readonly lead: string; readonly post: string; readonly units: string; readonly ones?: string; readonly halves?: string; readonly more?: string; readonly rates?: string; readonly small?: string; readonly cents?: string; readonly nums?: string; readonly digits?: string; readonly long?: boolean; readonly pct?: string; readonly pm?: string; readonly told?: Readonly<Record<string, string>> };
type Kind = 'op' | 'lead' | 'post' | 'unit' | 'one' | 'half' | 'rate' | 'num' | 'more' | 'cents'; // (one, half, rate: a unit after un, media, a la; more: … y media)
type Tok = { readonly k: Kind | 'num' | 'name' | 'sign'; v: string; readonly sp: boolean; local?: boolean; readonly raw?: string; readonly typed?: string; readonly bad?: boolean }; // (raw: the word of the cents as it was typed)
let words: ReadonlyMap<string, readonly [Kind, string]> | null = null, most = 1, long = false, glued: ReadonlyMap<string, string> | null = null, big = /(?!)/uy;
let tiny: ReadonlySet<string> = new Set();
let says: Readonly<Record<string, string>> = {}, pct = /(?!)/u;
// (5 plus or minus 0.1, 5 plus minus 0,1, 5 más o menos 0,1, 5プラスマイナス0.1: the sign ±, between a value and what is after it. In Japanese and German it was 5 + (−0.1), in the others an unknown word, ER-13)
const PM = 'plus[ -]or[ -]minus|plus ?/ ?minus|give or take', spreadWords = (p = '±', glue = false): RegExp => new RegExp('(?<=[\\p{L}\\p{N}\\p{Sc}%°′″!)\\]] *)' + '(?:' + (glue ? p + '|' : '') + '(?<!\\p{L})(?:' + PM + (glue ? '' : '|' + p) + ')(?!\\p{L}))(?= *[\\p{L}\\p{N}\\p{Sc}.(√])', 'giu');
let pm = spreadWords();
/** t with the words of the language for ± as that sign. */
export const plusMinus = (t: string): string => (own('plus') ? t : t.replace(pm, '±'));
/** The words of the language that is chosen; null: English and Japanese, whose words spoken.ts has. */
export function useWords(t: LocalWords | null | undefined): void {
  tiny = new Set(((t && t.small) || '').split(' ')); words = null; glued = null; most = 1; pct = t && t.pct ? new RegExp(t.pct + '\\s*[?？]?$', 'iu') : /(?!)/u; pm = t ? spreadWords(t.pm, t.digits !== undefined) : spreadWords(); says = (t && t.told) || {}; longScale(!!t && t.long === true); long = !!t && t.long === true;
  if (!t) return;
  const m = new Map<string, readonly [Kind, string]>();
  for (const [k, l] of [['unit', t.units], ['post', t.post], ['lead', t.lead], ['op', t.ops]] as [Kind, string][]) for (const p of l.split('|')) {
    const i = p.lastIndexOf('=');
    for (const w of p.slice(0, i).split(',')) { m.set(w, [k, p.slice(i + 1)]); most = Math.max(most, t.digits === undefined ? w.split(' ').length : w.length); }
  }
  // (un metro, um dólar em reais, das Kilo: one of it, where a unit of the table comes next. um was µm: um metro 1 mm², PT-1; dos, tres, cuatro: the numbers up to ten)
  // (media hora, une demi-heure, mezz'ora: the half of it; 2 horas y media: 2.5 h)
  const units = Array.from(m).filter(([, is]) => is[0] === 'unit');
  for (const [k, l] of [['one', t.ones], ['half', t.halves], ['rate', t.rates]] as [Kind, string | undefined][]) for (const a of (l || '').split(',').filter(Boolean)) for (const [w, is] of units) if (!m.has(a + ' ' + w)) { m.set(a + ' ' + w, [k, is[1]]); most = Math.max(most, a.split(' ').length + w.split(' ').length); }
  for (const w of (t.more || '').split(',').filter(Boolean)) m.set(w, ['more', '.5']);
  for (const w of (t.cents || '').split(',').filter(Boolean)) m.set(w, ['cents', 'cents']);
  for (const p of (t.nums || '').split('|').filter(Boolean)) { const [w, v] = p.split('='); m.set(w, ['num', v]); }
  // (the English of the tree where celsius is a word of the table too: 5 degrees celsius, R-05)
  if (t.digits === undefined) for (const w of ['celsius', 'fahrenheit']) for (const d of ['degree ', 'degrees ']) if (m.has(w)) m.set(d + w, m.get(w)!);
  words = m;
  if (t.digits === undefined) return;
  glued = new Map(t.digits.split('|').filter(Boolean).map((p) => p.split('=') as [string, string]));
  // (一百零二 is 102, 兩萬 20000)
  const all = Array.from(glued), figure = (v: string): boolean => /^[〇一二三四五六七八九]$/.test(v), c = all.filter(([, v]) => !figure(v)).map(([k]) => k).join('') + '百千万億兆', small = '〇一二三四五六七八九十' + all.filter(([, v]) => figure(v)).map(([k]) => k).join('');
  big = new RegExp(`(?:\\d+(?:\\.\\d+)?|[${small}]+)[${c}][\\d${small}${c}]*(?: \\d+[${c}]*)*|[${small}百千]+`, 'uy');
}
const BIG = /^(?:thousand|million|billion|trillion|dozen)$/; // (part of the number before it: 5 mil al cuadrado is of the 5000, it was 5 × 1000², W-7)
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
    // (an article or a preposition of one or two letters in a phrase is no name: a raiz de 16 with an a was a × √16, 2 a la 3 2 × a × l × a × 3, W-1)
    if (is) return (w.includes(' ') ? w.split(' ').some((x) => own(x) ? x.length > 1 || /^(?:one|rate)$/.test(is[0]) : ownFunction(x)) : mine(w)) ? null : { n: w.length, is };
  }
  return null;
}
// what u measures; a unit after it is one of its parts when it is of the same (2 horas un minuto), but 8 horas al día are hours of each day
/** What a unit measures, as money is '$'. */
export const kindOf = (u: string): string | null => { const n = parse('1 ' + u); return n.k === 'refused' || n.k === 'other' ? null : u === 'dozen' ? '12' : measureOf(n); };
const money = (x: Tok | undefined): boolean => !!x && (/^[€$£¥₩₹]$/.test(x.v) || ((x.k === 'unit' || x.k === 'name') && isCode(x.v) && !own(x.v)));
const forEach = (p: Tok, u: string, said: boolean): boolean => { const a = money(p) ? '$' : p.k === 'unit' ? kindOf(p.v) : null, b = kindOf(u); return !!a && !!b && a !== '12' && (a !== b || (said && a === 'T' && meaningOf(p.v).is === 'unit' && p.v !== u)); };
// (2½ and 5±1 are one number: Quadratwurzel aus 2½ was √(2)½, sinus de 5±1 sin(5)±1; DW-3; ½ alone is one too: ½ per 3 was a third of it in Italian)
function tokens(t: string): Tok[] | null {
  const out: Tok[] = [], re = glued ? /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?(?:[¼-¾⅐-⅞]|±\d+(?:\.\d+)?)?|\.\d+|[¼-¾⅐-⅞])|([A-Za-zµμΩπ_\\#°][A-Za-zµμΩ\d_]*[²³]?)|[^]/uy : /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?(?:[¼-¾⅐-⅞]|±\d+(?:\.\d+)?)?|\.\d+|[¼-¾⅐-⅞])|([\p{L}_\\#µ°][\p{L}\p{M}\p{N}_]*)|[^]/uy;
  let sp = false;
  for (let i = 0; i < t.length; ) {
    if (/[ \u00a0]/.test(t[i])) { sp = true; i++; continue; }
    big.lastIndex = i;
    const f = /\p{L}/u.test(t[i]) ? wordsAt(t, i) : null, p = out[out.length - 1], alone = !p || p.k === 'op' || p.k === 'lead' || /^[-+−×÷*/^=(,;]$/.test(p.v), w = f && ((f.is[0] === 'lead' && t[i + 1] === ' ' && own(t[i]) && !!p && p.k !== 'op' && p.k !== 'lead' && !/^[-+−×÷*/^=(,;]$/.test(p.v)) /* (2 a raiz de 3: 2a√3) */ || ((f.is[1] === 'hundred' || /^(?:one|half|rate|num)$/.test(f.is[0])) && !((alone ? f.is[0] !== 'rate' : (!/^(?:one|half|rate)$/.test(f.is[0]) && p!.k === 'unit' && BIG.test(p!.v))) && !/^(?:cents|ratus)$/i.test(t.slice(i, i + f.n)))) /* (cent fois 3 is 300; 5 cent is money, VO-1) */ || (/^pie$/i.test(t.slice(i, i + f.n)) && !(p && ((p.k === 'num' && sp) || (p.local && p.k === 'op') || p.v === '/'))) || (t[i + f.n] === '(' && /^(?:unit|post)$/.test(f.is[0]))) ? null : f; // (real(3+4i) is a function: it was 3+4i reais, 90 yen; pie and 2pie are π and e of the keys too: only 5 pie and a pie are feet, R-11)
    const n = !w && glued && big.exec(t), v = n ? gluedNumber(n[0].replace(/ /g, '')) : '';
    if (n && v) { out.push({ k: 'num', v, sp, local: !/^\d+$/.test(n[0]) }); i += n[0].length; sp = false; continue; }
    // (10 euros l'heure, 60 km a la hora, 5 Euro das Kilo, 8 horas al día: for each of them, VO-5)
    if (f && !alone && /^(?:one|rate)$/.test(f.is[0]) && (p!.local || p!.k === 'num' || (out[out.length - 2] || p!).k === 'num') && forEach(p!.k === 'num' && money(out[out.length - 2]) ? out[out.length - 2]! : p!, f.is[1], f.is[0] === 'rate')) { out.push({ k: 'op', v: 'rate', sp, local: true }, { k: 'unit', v: f.is[1], sp: false, local: true }); i += f.n; sp = false; continue; }
    // (15 l'heure was 15 L·h, 15 all'ora in Albanian money)
    if (f && p && p.k === 'num' && /^(?:l|all) /.test(t.slice(i, i + f.n))) { const v = t.slice(i, i + f.n).split(' ')[0]!; out.push({ k: 'name', v, sp, typed: v, bad: true }); i += f.n; sp = false; continue; }
    // (deux cents, 5 ratus: the hundreds of the digit before; 5 cent and 3 cents are money)
    if (f && !glued && f.is[1] === 'hundred' && p && p.k === 'num' && /^[1-9]$/.test(p.v) && (p.local || !/^cents?$/i.test(t.slice(i, i + f.n)))) { p.v += '00'; p.local = true; i += f.n; sp = false; continue; }
    const q = w ? '' : fractionAt(t.slice(i));
    if (q && !(p && (p.k === 'num' || (!p.local && /^[/÷^]$/.test(p.v))))) { out.push({ k: 'num', v: `(${q})`, sp }); i += q.length; sp = false; continue; }
    // (un millón, cien, mil with no number before: a number of its own, so that la mitad de un millón and 15% de cien are read too)
    if (w && !glued && w.is[1] === 'hundred') { out.push({ k: 'num', v: '100', sp, local: true }); i += w.n; }
    else if (w && w.is[0] === 'num') { out.push({ k: 'num', v: w.is[1], sp, local: true }); i += w.n; }
    else if (w && !glued && alone && w.is[0] !== 'half' && BIG.test(w.is[1])) { out.push({ k: 'num', v: '1', sp, local: true }, { k: 'unit', v: w.is[1], sp: true, local: true }); i += w.n; }
    else if (w && w.is[0] === 'cents') { out.push({ k: 'unit', v: 'cents', sp, local: true, raw: t.slice(i, i + w.n) }); i += w.n; }
    else if (w && w.is[0] === 'more') { const n = p && p.k === 'num' ? p : out[out.length - 2]; /* (dos y medio) */ if (!p || !/^(?:unit|num)$/.test(p.k) || !n || n.k !== 'num' || !/^\d+$/.test(n.v)) return null; n.v += '.5'; p.local = true; i += w.n; }
    else if (w && /^(?:one|half)$/.test(w.is[0])) { out.push({ k: 'num', v: w.is[0] === 'one' ? '1' : '0.5', sp, local: true }, { k: 'unit', v: w.is[1], sp: true, local: true }); i += w.n; } else if (w) { out.push({ k: w.is[0] as Tok['k'], v: w.is[1], sp, local: true, typed: t.slice(i, i + w.n) }); i += w.n; } else {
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
const chance = (x: Tok | undefined): boolean => !!x && !x.local && (x.k === 'name' || x.k === 'unit') && /^\p{L}+$/u.test(x.v) && !/^(?:ans|[xz])$/i.test(x.v) && !SIGNS.test(x.v) && !mine(x.v) && (!meaningOf(x.v, '(').is.startsWith('function') || /^(?:Si|Ci|Chi)$/.test(x.v) || (long && /^im$/i.test(x.v))); // (50 Euro im Monat was 0: the imaginary part of a month; Si 5 dólares en euros €1.36: the sine integral)
const coin = (x: Tok | undefined): boolean => !!x && x.k === 'unit' && !!x.local && /^(?:[A-Z]{3}|\p{Sc})$/u.test(x.v);
// (5 no metros, 3 metros + das Meter, 5 cm dem 30 Stunden: a small word of the language beside a word of it; 5 l, 5 ha and 5 mi are litres, hectares and miles, 5 mA is typed so, WD-3)
const little = (x: Tok, a: Tok | undefined, b: Tok | undefined): boolean => !x.local && !!x.v && tiny.has(x.v.toLowerCase()) && (x.v.length === 1 ? true : /^(?:\p{L}\p{Ll}*|\p{Lu}+)$/u.test(x.v)) && !(a && a.k === 'num' && !coin(b) && /^(?:a|l|d|c|ha|mi|\p{Lu})$/u.test(x.v)) && !mine(x.v);
function stray(l: readonly Tok[], i: number): boolean {
  const x = l[i], a = l[i - 1], b = l[i + 1], c = l[i + 2];
  if (x.bad || (little(x, a, b) && (x.sp || !a) && (!b || b.sp || (b.k === 'sign' && b.v !== '(')) && l.some((y) => y.local && y.k !== 'op'))) return true;
  if (!b) return false;
  if (x.k === 'op' && x.v === 'to' && !glued && ((b.k === 'op' && b.v === 'to' && !(a && a.k === 'num')) || (b.k === 'num' && b.local && !!a && a.k === 'unit') || (a && a.k === 'num' && !money(l[i - 2]) && b.k === 'unit' && (x.typed || '').toLowerCase() !== 'in'))) return b.sp; // (5 Dollar in zu Euro, 5 zu Dollar)
  if (!a && !glued && x.k === 'op' && x.v === 'to' && (x.typed || '').length > 1) return b.k === 'num' || b.k === 'unit'; // (zu 5 Dollar in Euro)
  // (일달러, 分美元, 5일달러: a day or a minute times money; 5百萬美元 is a number)
  if (x.k === 'unit' && x.local && glued) return !BIG.test(x.v) && (coin(b) || (b.k === 'num' && coin(c) && !coin(x) && !(a && a.k === 'num'))); // (2小時15美元 goes to the tree, which asks: × or for each. "小時" was said to be no unit, SC-2)
  // (sin 5 dólares: without; tan 5 metros; más o menos: about)
  if (/^(?:sin|tan)$/i.test(x.v) && !glued) { const u = b.k === 'num' ? c : b; return b.sp && !!u && u.k === 'unit' && !!u.local && !/^(?:deg|°|rad|gra|arc)/.test(u.v); }
  if (a && a.local && a.k === 'op' && b.local && b.k === 'op' && chance(x)) return x.sp && b.sp && a.v === '+' && b.v === '−';
  // (5 euro e 50 was 680 €, 1 kg e 200 544 kg, by the e of 2.718; 3 kg a 5 €/kg 15 a·€: the and, the at of the language; 3 km e 2 m is read)
  if (x.typed && !glued && (x.typed.length === 1 ? /^(?:and|to)$/ : x.typed.toLowerCase() === 'in' ? /(?!)/ : /^to$/).test(x.v)) return x.sp && b.sp && b.k === 'num' && !!a && (a.k === 'unit' || money(a) || (a.k === 'num' && !!l[i - 2] && /\p{Sc}/u.test(l[i - 2]!.v))) && !(x.v === 'and' && c && c.k === 'unit');
  if (!chance(x) || !b.sp) return false;
  const next = b.k === 'num' || (b.k === 'unit' && !!b.local);
  if (!a || a.v === 'what') return next || ((chance(b) || (x.v.length > 1 && b.k === 'name' && !b.local && chance(x))) && !!c && c.sp && c.k === 'num'); // (quanto é o dólar em reais)
  if (!x.sp || !next) return false;
  // (5 a 10 metros was 5000 m³, the a an are; 5 no dólares en euros €0. 5 k dólares and 5 million dólares are amounts)
  if (a.k === 'num') return /^[aeouy]$/i.test(x.v) || (x.v.length > 1 && !BIG.test(x.v) && !money(x) && coin(b));
  return a.v === 'to' ? b.k === 'unit' : a.k === 'unit' && (!!a.local || /^[aeouy]$/i.test(x.v)); // (5 N m segundos is typed so)
}
/**
 * The digits of 3萬5千 and 3만 5천. In Chinese the last digit is of the place below: 一百二 is 120, 三千五 3500, 一萬二 12000 (102 is 一百零二), where Japanese has 102 and 3005 (SC-2). 十二 is 12 in both.
 */
function gluedNumber(t: string): string {
  const of = (x: string): string => jaNumber(x.replace(/[^\d.]/g, (c) => glued!.get(c) || c)), m = glued!.has('萬') ? /^(.*([百千萬億]))([一二三四五六七八九1-9])$/.exec(t) : null;
  if (!m) return of(t);
  const a = of(m[1]!), below = { 百: 10n, 千: 100n, 萬: 1000n, 億: 10000000n }[m[2]!]!;
  return /^\d+$/.test(a) ? String(BigInt(a) + BigInt(of(m[3]!)) * below) : '';
}
/** The expression that t is in the words of the language, as it is typed in signs; '' when there is none of them in it, or they can be read in two ways. names: those of a note. */
export function localExpr(t: string, names: readonly string[] = []): string {
  // (2 millions d'euros was in km·s·¥, 2 kg d'or 2 kg·d·ft: the d of a day, VO-10. What is not read then names its word)
  const of = words && !glued && !own('d') ? (words.has('de') ? 'de ' : words.has('di') ? 'di ' : '') : '', d = of && /(?<=[\p{L}%] ?)(?<!\p{L})d['’](\p{L}{2,})/iu.exec(t);
  return d ? exprOf(t.replace(/(?<=[\p{L}%] ?)(?<!\p{L})d['’](?=\p{L}{2})/giu, of), names) || d[1] + UNREAD : exprOf(t, names);
}
function exprOf(t: string, names: readonly string[]): string {
  // (un'ora, l'heure, une demi-heure)
  if (words && !glued) t = t.replace(/(?<!\p{L})(un|l|all|mezz)['’](?=\p{L}{2})/giu, (_, w: string) => w.toLowerCase() + ' ').replace(/(?<!\p{L})(demi)-(?=\p{L}{3})/giu, '$1 ');
  if (!words || t.length > 300 || /["'\\]/.test(t) || !(glued ? /[^\x00-\x7f]/ : /\p{L}{2}|\p{L} /u).test(t)) return '';
  if (glued && (Array.from(givenNames()).some((n) => /[^\x00-\x7f]/.test(n) && t.includes(n)) || Array.from(t.matchAll(/([^\x00-\x7f⁻¹²³⁰-⁹]+)(?:[⁻¹²³⁰-⁹]+|\^-?\d+)?\(/g)).some((m) => Array.from(m[1]).some((_, i, l) => ownFunction(l.slice(i).join('')))))) return '';
  const l = tokens(t.replace(/[¿?？]/g, ' ').trim());
  // (ans is the answer before, in every language: it is the years of French only in 2 ans en jours and 3 ans et 6 mois; 5 + 2, then ans × 2 was 2 years, R-04)
  if (l) l.forEach((x, i) => { const n = l[i + 1]; if (x.v === 'ans' && x.local) l[i] = l[i - 1] && l[i - 1].k === 'num' && n && n.local && /^(?:to|and)$/.test(n.v) ? { ...x, v: 'year' } : { k: 'name', v: 'ans', sp: x.sp }; });
  // (5 euros con 50, 5 reais e 50 centavos, 5 euros 50 centimes: the cents of that money, 5.50; centavos of no money are not read, MO-1)
  if (l && !glued) for (let i = l.length - 1; i > 0; i--) {
    const cents = l[i].raw !== undefined, n = cents ? l[i - 1] : l[i], j = cents ? i - 1 : i, and = !!l[j - 1] && l[j - 1].local === true && l[j - 1].v === 'and' ? 1 : 0, u = l[j - 1 - and];
    const fits = money(u) && (u!.k === 'unit' || and === 1 || cents) && !!l[j - 2 - and] && l[j - 2 - and].k === 'num' && n.k === 'num' && (cents ? /^\d{1,2}$/ : /^\d\d$/).test(n.v) && (cents || !l[i + 1] || /^(?:op|sign)$/.test(l[i + 1].k));
    if (fits) { l[j - 2 - and].v += '.' + n.v.padStart(2, '0'); l[j - 1 - and] = { k: 'unit', v: u!.v, sp: u!.sp, local: true }; l.splice(j - and, i - j + 1 + and); i = j - 1 - and; } else if (cents && !fits) { if (meaningOf(l[i].raw!.toLowerCase()).is !== 'unit') return ''; l[i] = { k: 'unit', v: l[i].raw!, sp: l[i].sp }; } // (50 Cent in German)
  }
  // (in German the tree reads the rest its own way, das 5 Dollar in Euro with an inch: the word is given back as one that nobody has, and the page names it)
  const odd = l ? l.findIndex((_, i) => stray(l, i)) : -1;
  if (odd >= 0) return !glued && (l![odd].typed || (odd > 0 && l![odd - 1].v === '+') || l!.some((x) => x.local && (x.k !== 'op' || (x.typed || '').length === 1 && x.sp))) ? (l![odd].typed || l![odd].v) + UNREAD : '';
  if (!l || !l.some((x) => x.local) || names.some((n) => t.split(/[^\p{L}\p{N}_]+/u).includes(n))) return '';
  let out = '', told = false, from = 0; // (from: where the last value begins)
  const value = (x: Tok | undefined): boolean => !!x && (x.k === 'num' || x.k === 'name' || x.k === 'lead' || (x.k === 'sign' && /[(√−-]/.test(x.v))), ended = (x: Tok | undefined): boolean => !!x && (/^(?:num|name|unit|post)$/.test(x.k) || /[)%²³°!]/.test(x.v));
  const put = (s: string, sp = true): void => { out += (sp && out && !/[(√ /]$/.test(out) ? ' ' : '') + s; };
  // (the value of raíz de, seno de: a number, a name, or what is in brackets; with its degrees)
  // whole: of la mitad de, el doble de, with any unit. What is typed on to it goes with it, as after sin and √ in signs (sin 2π, √2^2): seno de 2π was sin(2)π, seno de 30° was sin(30)°
  const operand = (i: number, whole = false): number => {
    if (!l[i]) return -1;
    if (l[i].v === '(') { let d = 0; for (let j = i; j < l.length; j++) if (l[j].v === '(') d++; else if (l[j].v === ')' && !--d) return j; return -1; }
    if (l[i].k === 'lead') return operand(i + 1, whole);
    if (l[i].k !== 'num' && l[i].k !== 'name') return -1;
    if (l[i + 1] && l[i + 1].k === 'unit') return whole || (l[i + 1].v === 'deg' || BIG.test(l[i + 1].v)) ? i + 1 : -1;
    if (l[i + 1] && l[i + 1].v === '%' && l[i + 2] && l[i + 2].local && l[i + 2].v === 'of') return operand(i + 3, whole); // (raíz de 20% de 200 is of the 40, W-3)
    const root = l[i - 1].v[0] === '√'; // (√4! is (√4)! in signs, sin 3! the sine of 6)
    for (let n = l[i + 1]; n && !n.local; n = l[i + 1]) {
      if (/^[°%²³]$/.test(n.v) || (n.v === '!' && !root && !n.sp) || (n.k === 'name' && !n.sp)) i++;
      else if (n.v === '^') { const e = operand(i + 2 + (l[i + 2] && /[−-]/.test(l[i + 2].v) ? 1 : 0)); if (e < 0) return -1; i = e; } else break;
    }
    return i;
  };
  // (5 m por 3 m and 60 km/h por 2 h are products; 250 kcal por 100 g, 90 km por 2 h may be a rate: asked, as 5 by 3 is, R-06)
  const times = (i: number): string => { let k = i + 1; while (l[k] && l[k].k === 'lead') k++; // (por la mitad de 100 g too)
    const a = l[i - 1], b = l[k + 1], unit = (x: Tok): string => { const n = parse('1 ' + x.v); return (n.k !== 'refused' && n.k !== 'other' && measureOf(n)) || x.v; }; return a.k === 'unit' && l[k] && l[k].k === 'num' && b && b.k === 'unit' && !(l[i - 2] && l[i - 2].v === '/') && !(i > 2 && l[i - 2].local && /^(?:per|each|rate|by)$/.test(l[i - 2].v)) && unit(a) !== unit(b) ? 'by' : '×'; };
  // where the value that ends at i begins: a number or a name with its unit and signs, or what is in brackets
  const begins = (i: number): number => {
    while (i > 0 && (/^(?:unit|post)$/.test(l[i].k) || /^(?:[°%²³!]|fold)$/.test(l[i].v))) i--;
    if (l[i].v === ')') { let d = 0; for (; i > 0; i--) if (l[i].v === ')') d++; else if (l[i].v === '(' && !--d) break; if (i && (l[i - 1].k === 'lead' || /^[√∛]$/.test(l[i - 1].v) || (l[i - 1].k === 'name' && !l[i].sp))) i--; }
    while (i > 0 && l[i].k === 'name' && !l[i].sp && /^(?:num|name)$/.test(l[i - 1].k)) i--;
    if (i > 1 && l[i - 1].k === 'lead' && l[i - 1].v === '%') i--;
    return i > 1 && l[i - 1].v === 'ofr' ? base(i - 2) : i; // (200의 10%의 제곱: of the 20)
  };
  // and with the power that was typed before it: 2^3의 2배 is of the 8 (it was 2^(3 × 2), W-2)
  const base = (i: number): number => { let s = begins(i); while (s > 1 && l[s - 1].v === '^' && !l[s - 1].local) s = begins(s - 2); return s; };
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
    if (x.k === 'num' && a && a.k === 'num' && (x.local || a.local)) return glued ? '' : a.v + ' ' + x.v; // (cent deux, seratus dua: 102, no product; 3千5 in Japanese, 8百8十9: digits beside each other were one long number, 310005, SC-2)
    if (x.k === 'num' || x.k === 'name') { put('', sp); from = out.length; }
    if (x.k === 'num' && x.local) { told = true; out += x.v; }
    else if (!x.local) put(x.v, sp && x.k !== 'num' && x.k !== 'name');
    else if (x.k === 'unit') { if (b && b.k === 'num' && !(a && a.k === 'num')) return ''; told = true; // (攝氏25度)
      const power = long && /^(?:b|tr)illion$/.test(x.v) ? (x.v[0] === 'b' ? '9' : '12') : '';
      if (!power) put(x.v, !(a && a.v === '/'));
      else if (!ended(a)) put('1E' + power);
      else if (a!.k !== 'num') { open(begins(i - 1)); put('× 10^' + power + ')'); }
      else if (/E/i.test(a!.v) || (l[i - 2] && l[i - 2].v === '^')) return '';
      // (3/4 Milliarden, 2½ Milliarden, DW-3)
      else if (!/^[\d.]+$/.test(a!.v)) put('× 10^' + power, false); else out += 'E' + power; }
    else if (x.k === 'post' && x.v.endsWith('(')) { if (!a || a.k !== 'num' || (l[i - 2] && l[i - 2].v === '^') || (l[i - 3] && l[i - 3].v === '^' && /^[−-]$/.test(l[i - 2].v))) return ''; out = out.slice(0, from) + x.v + out.slice(from) + ')'; }
    else if (x.k === 'post') { if (!ended(a) || (b && (b.v === '(' || b.k === 'num'))) return ''; // (2factorial(x), 2 cube 3)
      const times = x.v[0] === '×', s = times ? leads(base(i - 1)) : base(i - 1), power = begins(i - 1) !== s || l.slice(s, i).some((z) => z.v === 'ofr');
      const one = times ? tight(s) : /^[\^!]/.test(x.v) && (power || /^(?:\^|[²³]$)/.test(a!.v) || (a!.k === 'post' && a!.v[0] === '×') || BIG.test(a!.v)); // (10 ÷ 4の半分; 3の2乗の3乗 is (3^2)^3, xの半分の2乗 (x/2)^2, x^3の2乗 (x^3)^2)
      if (one) open(s);
      if (one && !times) put(')', false);
      put(x.v, false); if (one && times) put(')', false); }
    else if (x.k === 'lead') { const times = x.v.endsWith('×'), e = operand(i + 1, times), one = times && tight(i); if (e < 0) return ''; if (x.v === '%') per.add(e); else put((one ? '(' : '') + x.v); if (one) shut.push(e); if (x.v.endsWith('(')) shut.push(e); } // (百分之15)
    else if (x.v === 'what') { if (i && !(glued && i === l.length - 1)) return ''; }
    else if (x.v === 'fold') { if (!a || a.k !== 'num' || !l[i - 2] || l[i - 2].v !== 'ofr') return ''; }
    else if (x.v === 'ofr') { if (!ended(a) || !b || !((b.k === 'num' && l[i + 2] && /^(?:%|fold)$/.test(l[i + 2].v)) || (b.k === 'lead' && b.v === '%'))) return ''; const s = leads(base(i - 1)); if (tight(s)) { open(s); shut.push(b.k === 'num' ? i + 2 : operand(i + 2)); } put('×'); } // (200의 15%, 200的百分之15, 3의 2배)
    else if (x.v === 'of' && a && a.k === 'unit' && BIG.test(a.v) && b && (b.k === 'unit' || money(b))) told = true; // (2 millones de euros)
    else if (x.v === 'of') { if (!a || !value(b) || !(a.v === '%' || (a.k === 'num' && a.v[0] === '(' && !(l[i - 2] && l[i - 2].v !== '+')))) return ''; const s = begins(i - 1); if (a.v === '%' && tight(s)) { const e = operand(i + 1, true); if (e < 0) return ''; open(s); shut.push(e); } put(a.v === '%' ? 'of' : '×'); } // (10 entre 10% de 200: by the 20, W-3)
    else if (x.v === 'to' && a && b && !glued && b.k === 'name' && meantTo(out, l.slice(i + 1).map((z) => z.v).join(''))) { told = true; put('to'); } // (5 Liter in ml, 100 euros en usd: in small letters, IN-1)
    else if (x.v === 'to') { if (!a || !(a.k === 'unit' || /^(?:\)|\^[23])$/.test(a.v) || /^[A-Z]{3}$/.test(a.v) || (glued && (a.k === 'name' || (a.k === 'num' && !!l[i - 2] && l[i - 2].v === '^')))) || !b || !(b.k === 'unit' || /^[A-Z]{3}$|^[°€$£¥]/.test(b.v))) return ''; put('to'); } // (を…に, 를…로, 換成 are nothing else: #1をcmに, ansをmに, 25 m^2を坪に)
    else if (x.v === 'per' || x.v === 'by') { if (!ended(a) || !b || (x.v === 'by' && b.k === 'name')) return ''; if (value(b)) put(times(i)); else if (b.k === 'unit' && a.k !== 'num') put('/', false); else return ''; }
    else if (x.v === 'each') { if (!a || a.k !== 'unit' || !b) return ''; if (b.k === 'unit') put('/', false); else if (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit') put(times(i)); else return ''; }
    else if (x.v === 'rate') { if (!a || !(a.k === 'unit' || a.v === '°' || money(a) || (a.k === 'num' && money(l[i - 2]))) || !b || !(b.k === 'unit' || (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit'))) return ''; put('/', false); if (b.k === 'num') { put('(', false); shut.push(i + 2); } }
    else if (x.v === 'and') { if (!a || a.k !== 'unit' || !b || b.k !== 'num' || !l[i + 2] || l[i + 2].k !== 'unit') return '';
      if (i > sum) { // (one value beside anything else: 3 horas y 30 minutos por 2 is 7 h, it was 4 h; 10 m menos 3 m y 20 cm)
        let s = i - 2, e = i + 2;
        while (s > 1 && l[s - 1].k === 'unit' && l[s - 2].k === 'num') s -= 2;
        for (let j = e + 1; l[j]; j = e + 1) { if (l[j].v === 'and' && l[j].local) j++; if (l[j] && l[j].k === 'num' && l[j + 1] && l[j + 1].k === 'unit') e = j + 1; else break; }
        sum = e;
        if (l[s] && l[s].k === 'num' && (s > 0 || (l[e + 1] && !/^(?:to|what)$/.test(l[e + 1].v)))) { open(s); shut.push(e); }
      }
      put('+'); }
    else if (x.v === '^') { if (!ended(a) || !value(b)) return ''; if ((a!.k === 'post' && !a!.v.endsWith('(')) || BIG.test(a!.v)) { open(base(i - 1)); put(')', false); } /* (3 al cubo elevado a 2: (3^3)^2, W-4) */
      put('^', false); if (b.v !== '(') { put('(', false); const e = b.k === 'lead' || (l[i + 2] && l[i + 2].v === '%' && l[i + 3] && l[i + 3].v === 'of') ? operand(i + 1) : i + 1 + (/[−-]/.test(b.v) ? 1 : 0); if (e < 0) return ''; shut.push(e); } }
    else { if (!value(b) || (!ended(a) && x.v !== '−')) return ''; put(x.v);
      if (x.local && x.v === '÷' && b!.k === 'num' && l[i + 2] && l[i + 2].k === 'unit' && BIG.test(l[i + 2].v) && !(long && /^(?:b|tr)illion$/.test(l[i + 2].v) && /^[\d.]+$/.test(b!.v))) { put('('); shut.push(i + 2); } } // (10 divisé par 2 millions is by the two million, it was 5 million; 10 ÷ 2 million in signs is as it was, DW-3)
    if (per.has(i)) out += '%';
    while (shut.length && shut[shut.length - 1] === i) { out += ')'; shut.pop(); }
  }
  return told && !shut.length ? out.replace(/\(\((\d[\d.]*\/\d[\d.]*)\)\)/g, '($1)') : '';
}
const PER_CENT = /\s+(?:to\s+(?:per ?cents?|(?:an? )?percentages?)|(?:in|into|as)\s+(?:%|per ?cents?|(?:an? )?percentages?))\s*\??$/i;
/** What is asked for as a per cent, 1/8 of "1/8 as a percentage", "1/8 in Prozent", 1/8をパーセントに: the page works out … to %. '' when it is not: 5 km in %, a name of the user's. names: those of a note.
 * (1/8 in % was 1/8 inch × 1 %, and 1/8 to percent, which the page itself says to type, was refused: more-2b) */
export function percentAsked(t: string, names: readonly string[] = []): string {
  const m = t.length > 300 ? null : PER_CENT.exec(t) || pct.exec(t), x = m ? t.slice(0, m.index).trim() : '';
  if (!m || (m[0].match(/\p{L}+/gu) || []).some((n) => own(n) || names.includes(n))) return '';
  let i = x.length;
  while (i && isNoteChar(x[i - 1])) i--;
  const w = x.slice(i); // (the name it ends with)
  return (isTypedName(w) ? own(w) || names.includes(w) || /^(?:ans|pi|π|e)$/.test(w) : /[\d)\]²³!%‰]$/.test(x)) ? x : '';
}
/** What is said of the words of every day that are another thing after a number, each with its sentence: 5 ans in French is 5 × the answer before, not 5 years. t: the text as it was typed.
 * comma: the decimal sign of the numbers in the sentences. ans only after a space: 5ans is of the key. A name of the user's is that name. */
export function toldOf(t: string, comma = true): { readonly word: string; readonly say: string }[] {
  const e = oneAmount(localExpr(t) || t); // (5 ans en jours is 5 years: nothing to say)
  return Object.keys(says).filter((w) => !mine(w) && new RegExp('(?<![\\p{L}_#\\d.,])[\\d.,]*\\d' + (w === 'ans' ? '[ \u00a0]+' : '[ \u00a0]*') + w + '(?![\\p{L}\\d_(])', 'u').test(e)).map((word) => ({ word, say: comma ? says[word] : says[word].replace(/(\d),(?=\d)/g, '$1.') }));
}
const PLACES: Readonly<Record<string, number>> = Object.freeze({ thousand: 3, million: 6, billion: 9, trillion: 12 });
/**
 * t with its numbers in words of size as one number each: 2 million 500 thousand and 2 thousand 500 are 2500000 and 2500, as people say an amount of money (1 millón 200 mil, 1 juta 200 ribu, which are
 * read as 1 million 200 thousand). They stood side by side, so that they were multiplied: 200,000,000,000 (SC-1). Each part has to fit into the zeros of the one before it: 3 thousand 2 million is left.
 */
export function oneAmount(t: string): string { return coins(scales(t)); }
function scales(t: string): string {
  if (!/\d(?: +(?:thousand|million|billion|trillion)|E(?:9|12) )/i.test(t) || Object.keys(PLACES).some((w) => own(w))) return t;
  return t.replace(/(?<![\p{L}\p{N}_.,^])(\d{1,6})(?: +(thousand|million|billion|trillion)|E(9|12))((?: +\d{1,6}(?:(?: +(?:thousand|million|billion|trillion)|E(?:9|12))(?![\p{L}\p{N}_(])|(?![\p{L}\p{N}_.,^!²³⁰-⁹]| *(?:thousand|million|billion|trillion|\^|!))))+)/giu, (all, n: string, w: string | undefined, e: string | undefined, rest: string) => {
    let places = w ? PLACES[w.toLowerCase()]! : Number(e), sum = BigInt(n) * 10n ** BigInt(places); // num-ok: index (9 or 12)
    for (const m of rest.matchAll(/ +(\d+)(?: +(thousand|million|billion|trillion)|E(9|12))?/gi)) {
      const at = m[2] ? PLACES[m[2].toLowerCase()]! : m[3] ? Number(m[3]) : 0, v = BigInt(m[1]!) * 10n ** BigInt(at); // num-ok: index
      if (places === 0 || v >= 10n ** BigInt(places) || v === 0n) return all;
      sum += v; places = at;
    }
    return String(sum);
  });
}
// 5 dollars 50 cents, 3 EUR 50, 5 dollars and 50 cents, $5 and 50 cents: 5.50 of that money (they were multiplied: 5 dollars 50 cents was 2.5 $², 3 Euro 50 mal 2 was 300 €; MO-1). Two digits, unless cents
// is said; what has no cents (yen, rupiah) is left, and pounds, which are a weight too
const SMALL = '(?:[Cc]ents?|¢)(?![\\p{L}\\p{N}_(])', COINS = new RegExp('(?<![\\p{L}\\p{N}_.,^])(?:(\\d{1,12}) ?(dollars?|euros?|[A-Z]{3}(?![\\p{L}\\p{N}_])|[€$£])|([€$£]) ?(\\d{1,12}))(?: and)? +(?:(\\d{1,2}) ?' + SMALL + '|(\\d{2})(?= *(?:$|[-+−×÷*/)=,]|(?:plus|minus|times|to|in)(?![\\p{L}\\p{N}_]))))', 'gu');
const WHOLE = /^(?:JPY|KRW|VND|IDR|CLP|ISK|PYG|UGX|RWF|XAF|XOF|XPF|KMF|DJF|GNF|BIF|VUV|HUF)$/;
function coins(t: string): string {
  if (!/\d +(?:and +)?\d|[A-Za-z€$£] ?(?:and +)?\d/.test(t)) return t;
  return t.replace(COINS, (all, n: string | undefined, money: string | undefined, sign: string | undefined, m: string | undefined, cents: string | undefined, two: string | undefined) => {
    if (money && (own(money) || WHOLE.test(money) || (/^[A-Z]/.test(money) && !isCode(money)))) return all;
    const v = (n || m) + '.' + (cents || two)!.padStart(2, '0');
    return sign ? sign + v : v + ' ' + money;
  });
}
