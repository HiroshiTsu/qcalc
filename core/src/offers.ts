// QCalc core: what is offered in the row over the field while an expression is typed (2.6.0, D-276). The engine reads 5億, 10 nCr 3 and 5 ft 3 in to cm; what was missing was a key for them. The
// keys stay where they are: the row is another way in. One place decides what is in it, from the text on both sides of the caret; the page draws it (app/assets/qc-offers.js).
//   The rules: the same thing is always at the same place of its set; what cannot be used just now is there and off, so that nothing moves under a finger; and a text put in is one that the engine reads.
import { numberAround as around } from './digits.ts';
import { LANGS } from './symbols.ts';
import type { Lang } from './symbols.ts';

/** One button. id: what it is (its words: the page). face: what stands on it. ins: what it types, back: the caret so many places before its end; neither: the page does what id says. on: can it be used now. */
export type Offer = { readonly id: string; readonly face: string; readonly ins?: string; readonly back?: number; readonly op?: boolean; readonly on: boolean };
/** The set of the row: its name ('' none: the set of before stays, off), and its buttons. */
export type Offers = { readonly set: '' | 'power' | 'functions' | 'sets' | 'letters' | 'unit' | 'number'; readonly list: readonly Offer[] };
/** before, after: the text on both sides of the caret (what is selected in neither). functions: the page of functions is in front. recent: the units used last, by their signs. wide: both pages of keys are side by side. */
export type Typed = { readonly before: string; readonly after: string; readonly functions: boolean; readonly lang: string; readonly recent: readonly string[]; readonly wide?: boolean };

// the large numbers as they are said, in the languages (what the engine reads after a number, tests/ui/test-typing260.js TY05); and a tenth, which is how a reduction is said in Japanese
const MANY: { readonly [L in Lang]: readonly string[] } = {
  en: ['thousand', 'million', 'billion'], ja: ['万', '億', '割'], ko: ['만', '억'], 'zh-TW': ['萬', '億'], de: ['Tausend', 'Millionen'], es: ['mil', 'millones'], fr: ['mille', 'millions'], it: ['mila', 'milioni'], 'pt-BR': ['mil', 'milhões'], id: ['ribu', 'juta']
};
/** The page of units of the row: its groups, each with the twelve signs at most that stand in one screen. */
export const UNIT_PAD: readonly (readonly [string, readonly string[]])[] = Object.freeze([
  ['length', ['m', 'km', 'cm', 'mm', 'ft', 'in', 'yd', 'mi', 'nmi', 'µm', 'nm', 'au']],
  ['mass', ['kg', 'g', 'mg', 't', 'lb', 'oz', 'µg', 'ct']],
  ['time', ['h', 'min', 's', 'ms', 'd', 'week', 'month', 'year']],
  ['area', ['m²', 'km²', 'cm²', 'mm²', 'ha', 'ft²', 'in²', 'acre']],
  ['volume', ['L', 'mL', 'm³', 'cm³', 'dL', 'gal', 'cup', 'tbsp', 'tsp', 'fl_oz']],
  ['speed', ['km/h', 'm/s', 'mph', 'knot']],
  ['data', ['GB', 'MB', 'kB', 'TB', 'GiB', 'MiB', 'bit', 'byte', 'Mbit/s', 'Gbit/s', 'MB/s', 'kbit/s']],
  ['electric', ['W', 'kW', 'V', 'A', 'mA', 'Ω', 'kΩ', 'F', 'µF', 'Hz', 'kHz', 'MHz', 'GHz', 'kWh', 'J', 'kJ']],
]);
const GROUP = new Map<string, string>(UNIT_PAD.flatMap(([g, l]) => l.map((u) => [u, g] as const)));
// what goes with a unit in one measure, 5 ft 3 in, 2 h 35 min; and what it is turned into first
const WITH: { readonly [u: string]: readonly string[] } = { ft: ['in'], in: ['ft'], h: ['min', 's'], min: ['s', 'h'], lb: ['oz'], oz: ['lb'], kg: ['g'], g: ['kg'], m: ['cm'], cm: ['m', 'mm'], km: ['m'], d: ['h'], L: ['mL'], mL: ['L'] };
const INTO: { readonly [u: string]: readonly string[] } = {
  ft: ['cm', 'm'], in: ['cm', 'mm'], yd: ['m'], mi: ['km'], nmi: ['km'], m: ['ft', 'cm'], cm: ['in', 'm'], mm: ['in', 'cm'], km: ['mi', 'm'], lb: ['kg'], oz: ['g'], kg: ['lb', 'g'], g: ['oz', 'kg'], h: ['min', 's'], min: ['h', 's'], s: ['min', 'h'], d: ['h'],
  'ft²': ['m²'], 'm²': ['ft²'], ha: ['m²'], acre: ['m²', 'ha'], L: ['gal', 'mL'], mL: ['fl_oz', 'L'], gal: ['L'], cup: ['mL'], tbsp: ['mL'], tsp: ['mL'], fl_oz: ['mL'], 'km/h': ['m/s', 'mph'], 'm/s': ['km/h'], mph: ['km/h'], knot: ['km/h'],
  GB: ['GiB', 'MB'], MB: ['MiB', 'GB'], GiB: ['GB'], MiB: ['MB'], TB: ['GB'], kB: ['MB'], 'Mbit/s': ['MB/s'], 'MB/s': ['Mbit/s'], 'Gbit/s': ['MB/s'], kWh: ['kJ'], kJ: ['kWh'], J: ['kWh']
};
const SIGNS = [...GROUP.keys()].sort((a, b) => b.length - a.length);
// (a unit put in has a space after it: a 3 typed next to ft is ft³, and 5 ft 3 in was 141 L without a word)
// a number at the end, typed alone: not the digits of a name, of #12 or of 0xFF
const NUMBER = /(?:^|[^\p{L}\p{N}_#.,\\])\d[\d.,\u00a0\u202f]*$/u;
const VALUE = /[\p{L}\p{N}_)\]²³!%°π]\s*$/u; // (an operand ends here: a power can follow)
/** The unit that t ends in, after a number (5 ft, 3.6m), or ''. */
export function unitAtEnd(t: string): string {
  const s = t.trimEnd();
  for (const u of SIGNS) if (s.endsWith(u) && /[\d\s)]$/u.test(s.slice(0, -u.length)) && NUMBER.test(s.slice(0, -u.length).trimEnd())) return u;
  return '';
}
/** The units in t after a number, the last one first. */
function unitsIn(t: string): string[] {
  const out: string[] = [];
  for (const m of t.matchAll(/\d\s?([\p{L}µΩ][\p{L}_²³/]*)/gu)) if (GROUP.has(m[1]!) && !out.includes(m[1]!)) out.unshift(m[1]!);
  return out;
}
// a letter that stands for a value: x, y, z, or \t. Not one inside a word or a function (max, exp)
const LETTER = /(?<![\p{L}_\\"#])(?:[xyz]|\\\p{L})(?![\p{L}\d_"])/u, HEX = /(?<![\d.])0x[\da-f]*/gi;
const put = (id: string, face: string, ins: string, on: boolean, o: { back?: number; op?: boolean } = {}): Offer => ({ id, face, ins, on, ...o });
const act = (id: string, face: string, on: boolean): Offer => ({ id, face, on });

/** What the page of functions has in the row. */
function functionsFor(tail: string): Offer[] {
  const n = NUMBER.test(tail);
  return [put('log2', 'log₂', 'lb()', true, { back: 1 }), put('ncr', 'nCr', 'comb(, )', true, { back: 3 }), put('npr', 'nPr', 'perm(, )', true, { back: 3 }), put('mod', 'mod', ' mod ', n || VALUE.test(tail)),
      put('gcd', 'gcd', 'gcd(, )', true, { back: 3 }), put('lcm', 'lcm', 'lcm(, )', true, { back: 3 }), put('round', 'round', 'round()', true, { back: 1 }), put('floor', '⌊x⌋', 'floor()', true, { back: 1 }), put('ceil', '⌈x⌉', 'ceil()', true, { back: 1 })];
}
/** The row for what is typed. */
export function offers(t: Typed): Offers {
  const before = t.before, tail = before.trimEnd(), lang: Lang = (LANGS as readonly string[]).includes(t.lang) ? t.lang as Lang : 'en';
  // xʸ just pressed: what most powers are, in one tap, and out of its box again
  if (/\^\(?$/.test(tail) && !/^\s*[^\s□)]/u.test(t.after)) return { set: 'power', list: [act('p2', '²', true), act('p3', '³', true), act('p-1', '⁻¹', true), act('p1/2', '¹⁄₂', true)] };
  if (t.functions) return { set: 'functions', list: functionsFor(tail) };
  // sets, {1, 2, 3} ∪ {3, 4}: what goes between two of them, and the next one
  if (/^[^"]*\{/.test(before) && before.split('{').length === before.split('}').length) {
    const done = tail.endsWith('}');
    return { set: 'sets', list: [put('union', '∪', ' ∪ ', done), put('inter', '∩', ' ∩ ', done), put('minus', '∖', ' ∖ ', done), put('braces', '{ }', '{}', !done && /[∪∩∖(]$/.test(tail), { back: 1 })] };
  }
  const all = before + t.after;
  if (LETTER.test(all.replace(HEX, '0')) && !/["{]/.test(all)) {
    const value = VALUE.test(tail), eq = /=/.test(all), whole = value && !t.after.trim();
    return { set: 'letters', list: [put('sq', 'x²', '^2', value, { op: true }), put('y', 'y', 'y', true), put('eq', '=', ' = ', value && !/=/.test(all)), put('le', '≤', '≤', value && !/[=<>≤≥]/.test(all)),
      act('solve', '', whole), act('graph', '', whole && !/[<>≤≥]/.test(all)), act('more', '', whole && eq), act('factor', '', whole && !/[=<>≤≥]/.test(all))] };
  }
  const u = unitAtEnd(tail), number = NUMBER.test(tail), used = unitsIn(before);
  if (u && !/\bto\b|→/.test(all)) {
    const into = INTO[u] || [], rest = UNIT_PAD.find(([g]) => g === GROUP.get(u))![1].filter((x) => x !== u && !into.includes(x)).slice(0, 4);
    return { set: 'unit', list: [act('units', '', true), ...[...into, ...rest].map((x) => put('to ' + x, '→ ' + x, ' to ' + x, true))] };
  }
  if (number || u) {
    // (5 ft 3: in, then what was used in this expression, then what was used last)
    const near = [...(used[0] ? [...(WITH[used[0]] || []), ...used] : []), ...t.recent].filter((x, i, l) => GROUP.has(x) && l.indexOf(x) === i).slice(0, 4);
    return { set: 'number', list: [act('units', '', number), ...MANY[lang].map((w) => put('many ' + w, w, lang === 'ja' || lang === 'ko' || lang === 'zh-TW' ? w : ' ' + w, number && !/[.,]$/.test(tail))), put('deg', '°', '°', number), ...near.map((x) => put('unit ' + x, x, ' ' + x + ' ', number)), ...(t.wide ? functionsFor(tail) : [])] };
  }
  return t.wide ? { set: 'functions', list: functionsFor(tail) } : { set: '', list: [] };
}
/** The number that the caret at c is in or beside, as [start, end): a tap on it chooses all of it, to be typed over. null: none there (a name, x2, #12), or it is a part of something else (12:30, 5km). Where a number begins
 * and ends: digits.ts. (It had a rule of its own here, without the decimal comma, the brackets and the groups: of max(900,500) both values were chosen, of 1 234 567 the 234, of 12,5 in German none.) comma: the decimal sign is one. */
export function numberAround(text: string, c: number, comma: boolean): readonly [number, number] | null {
  const r = around(text, c, comma);
  return r && /\d/.test(text.slice(r[0], r[1])) && !/[:\p{L}_]/u.test(text[r[1]] || '') ? r : null;
}
/** Is the line one quotient of numbers, 3200 ÷ 4800 or (1250 − 980) ÷ 980, which may be looked at in per cent? */
export function isShare(expr: string): boolean {
  let n = 0, cut = '';
  for (const c of expr) { if (c === '(') n++; if (!n) cut += c; if (c === ')' && --n === 0) cut += 'P'; }
  return !/[%=<>\p{L}#]/u.test(expr) && /^\s*(?:[\d.,]+|P)\s*[÷/]\s*(?:[\d.,]+|P)\s*$/.test(cut);
}
