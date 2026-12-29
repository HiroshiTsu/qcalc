// QCalc core: the gate of the answers of the engine (R3, refactor-design.md version 7 §4: EngineGate; core/src/engine.ts, window.QalcCore.engine: a name of a module is one word for the build). What goes to the engine is text
// only, and an answer whose digits may be lost (an interval "a±b", ≈ 0, fewer digits than asked) is worked out again with more digits,
// 4 × P + 20 at a time, at most 3 times, within the time limit (fix/interval-answer of 2.1.0, written once here). The engine is given
// to the gate (ask), so that the tests give it a false one (one that loses digits, is slow, stops, throws: ENG-FAKE). The texts of the
// answers are read with BigInt: no JavaScript Number for a value (the exponents of the texts are counts within ±4000 here).

// a number "a±b" in a text: its sign, a, a's exponent, b, b's exponent (the number never from inside a run of digits: 2.2.0)
const PM_NUM = /([−-]?)((?<!\d)\d+(?:\.\d+)?)(?:E([−+-]?\d+))?±(\d+(?:\.\d+)?)(?:E([−+-]?\d+))?/g;
const parts = (m: string, e: string | undefined): { d: bigint; x: number } => {
  const [i, f = ''] = m.split('.');
  return { d: BigInt(i + f), x: (e ? Number(String(e).replace('−', '-')) : 0) - f.length }; // num-ok: count (an exponent of an answer of the engine)
};
// v (in units of 10^x) rounded to units of 10^p, half away from 0
const roundTo = (v: bigint, p: number, x: number): bigint => {
  const k = p - x;
  if (k <= 0) return v * 10n ** BigInt(-k);
  const q = 10n ** BigInt(k), h = q / 2n;
  return v >= 0n ? (v + h) / q : -((-v + h) / q);
};

/**
 * Each "a±b" of a text as the digits of it that are right (those where a − b and a + b round the same), written with a's exponent; a
 * "±0" or one whose two parts are too far apart (more than 4000 places) loses its "±…". (Moved as it was from settlePM of app.js.)
 */
// (in base 16, 2 and 8, 0x1B.000±0x0.07A, 1010 0011.0001101±0000.0000001, 07.31±00.01: their digits are no decimals, 1010 0011.0001 became 1010 11.0001. The places
// before the first one of the width are kept; a width of 1 or more stays as it is. NG-727)
const PM_BASED = /(0x[\dA-F]+(?:\.[\dA-F]+)?|(?<![\d.])(?:[01]{4} )*[01]{4}(?:\.[01]+)?(?=±0)|(?<![\d.])0[0-7]+(?:\.[0-7]+)?(?=±0\d))±(0x[\dA-F]+(?:\.[\dA-F]+)?|0\d+(?:\.\d+)?)(?![\dE])/g;
const settleBased = (text: string): string => text.replace(PM_BASED, (all: string, a: string, b: string) => {
  const m = /^(?:0x)?0+(?:\.(0*))?/.exec(b)!, [w, f] = a.split('.');
  return /^(?:0x)?0+(?:\.|$)/.test(b) ? (f && m[1] ? w + '.' + f.slice(0, m[1].length) : w) : all.replace('±', '\u0001');
});
import { defines } from './names.ts';
import { bareIn } from './width.ts';

export function settlePM(text: string): string {
  return (/±0[x\d]/.test(text) ? settleBased(String(text)) : String(text)).replace(PM_NUM, (all: string, sg: string, am: string, ae: string | undefined, bm: string, be: string | undefined) => {
    try {
      const A = parts(am, ae), B = parts(bm, be);
      if (B.d === 0n || Math.abs(A.x - B.x) > 4000) return all.replace(/±.*$/, '');
      const x = Math.min(A.x, B.x);
      const a = (sg ? -1n : 1n) * A.d * 10n ** BigInt(A.x - x), b = B.d * 10n ** BigInt(B.x - x);
      const lead = (v: bigint): number => (v < 0n ? -v : v).toString().length - 1 + x;
      const lb = lead(b), top = a === 0n ? lb : Math.max(lb, lead(a));
      let p = lb, got: bigint | null = null;
      for (; p <= top; p++) { const lo = roundTo(a - b, p, x); if (lo === roundTo(a + b, p, x)) { got = lo; break; } }
      if (got === null) { p = top; got = roundTo(a, p, x); }
      const E = ae ? Number(String(ae).replace('−', '-')) : 0, q = p - E; // num-ok: count (the exponent of a)
      const neg = got < 0n, s0 = (neg ? -got : got).toString();
      let s: string;
      if (q >= 0) s = s0 + '0'.repeat(q);
      else { const s1 = s0.padStart(-q + 1, '0'); s = s1.slice(0, s1.length + q) + '.' + s1.slice(s1.length + q); }
      return (neg ? '−' : '') + s + (ae ? 'E' + ae : '');
    } catch (e) { return all; }
  }).replace(/\u0001/g, '±');
}

/**
 * The significant digits right in each "a±b" of a text, the fewest of them: 0 when one has none ("−1.1E37±2.2E37", "0±2048"),
 * Infinity for "±0" or a text with none (a count, compared with the digits asked). (Moved as it was from pmRight of app.js.)
 */
export function pmRight(text: string): number {
  let least = Infinity;
  String(text).replace(PM_NUM, (all: string, sg: string, am: string, ae: string | undefined, bm: string, be: string | undefined) => {
    let n = 0;
    try {
      const A = parts(am, ae), B = parts(bm, be);
      if (B.d === 0n) n = Infinity;
      else if (Math.abs(A.x - B.x) <= 4000) {
        const x = Math.min(A.x, B.x), a = (sg ? -1n : 1n) * A.d * 10n ** BigInt(A.x - x), b = B.d * 10n ** BigInt(B.x - x);
        const lead = (v: bigint): number => (v < 0n ? -v : v).toString().length - 1 + x;
        const top = a === 0n ? lead(b) : Math.max(lead(b), lead(a));
        for (let p = lead(b); p <= top; p++) { const lo = roundTo(a - b, p, x); if (lo === roundTo(a + b, p, x)) { n = lo === 0n ? 0 : (lo < 0n ? -lo : lo).toString().length; break; } }
      }
    } catch (e) { n = 0; }
    least = Math.min(least, n);
    return all;
  });
  return least;
}

/**
 * (fix/hist-table-220, HT-1: the reviewer's review of the history table, 12-20) Whether an answer made from approximate values that the page
 * gave the engine ("#1" of an approximate line, as "a±b") has no digit to show: an "a±b" whose a is not 0 and of which no digit is right
 * (pmRight 0: "3.5±3.5", the interval [0, 7] of #1 × 1E30 mod 7), or an interval the engine wrote as "interval(lo, hi)". Until then such an
 * answer was shown as a's first digit ("≈ 4"; the answer is 2). "0±b" is not lost (≈ 0, as #1 − #1 of an approximate line).
 */
export function pmLost(text: string): boolean {
  const t = String(text);
  if (/(^|[^\p{L}\p{N}_])interval\s*\(/u.test(t)) return true;
  let lost = false;
  t.replace(PM_NUM, (all: string, sg: string, am: string) => {
    if (!lost && /[1-9]/.test(am) && pmRight(all) === 0) lost = true;
    return all;
  });
  return lost;
}

/** Is a value with a ± of its own in this text for the engine? */
export const hasOwnSpread = (t: string): boolean => /(?<![\p{L}\p{N}_])uncertainty\(/u.test(t);
const WIDTH = /(?<![\p{L}\p{N}_.])\d+(?:\.\d+)?(?:E[−+-]?\d+)?±\d(?:\.\d+)?E[−-]?\d+(?![\d.])/gu, asGiven = (t: string): string => t.replace(/−/g, '-');
const given = new Set<string>();
/** The value of the memory, whose approximate parts have the width that the page gave them (1.63186960841805±5E-15): the page says so whenever it has one (PM-1). A ± of the user's is measured: not said. */
export const widthsGiven = (t: string): void => { for (const [w] of t.matchAll(WIDTH)) given.add(asGiven(w)); };
const typed = new Set<string>();
const long = (all: string): boolean => {
  const [v, u] = asGiven(all).split('±') as [string, string], [m, x = '0'] = v.split('E') as [string, string?], f = (m.split('.')[1] || '').length;
  return m.replace('.', '').replace(/^0+/, '').length > 13 && Number(u.split('E')[1]) <= Number(x) - f; // num-ok: count (exponents)
};
/** The widths typed by hand that look as the page's own do (1.23456789012345±5E-15), from another day, as widthsTyped gave them. */
export const widthsKept = (list: readonly unknown[]): void => { for (const w of list) if (typeof w === 'string') typed.add(w); };
/** The text of the field as it was typed just now, and before: a width that looks as the page's own and was not there before is the user's (PM-2). The list to keep, the newest 100; null: nothing new. */
export function widthsTyped(t: string, before: string): readonly string[] | null {
  const was = new Set((before.match(WIDTH) || []).map(asGiven)), now = (t.match(WIDTH) || []).filter(long).map(asGiven).filter((w) => !was.has(w) && !given.has(w) && !typed.has(w));
  for (const w of now) typed.add(w);
  return now.length ? [...typed].slice(-100) : null;
}
/**
 * A text without the ± that the page itself gave a decimal: 1.63186960841805±5E-15 of the memory, as MR puts an approximate value into the field. What is worked out of it has no ± (MK-2: MR × 3 was
 * 4.89560882525415±0.00000000000002, #1 × 3 is 4.89560882525415). A ± that a person types stays: 1.2345678±5E-8 was 1.234568, its ± and a digit gone (PM-1).
 */
export const withoutGiven = (t: string): string => t.replace(WIDTH, (all) => {
  // (of 14 digits or more it is the page's by its form as well: a line of the day before, its memory gone. Not one that was typed: PM-2)
  return given.has(asGiven(all)) || (long(all) && !typed.has(asGiven(all))) ? all.slice(0, all.indexOf('±')) : all;
});
/** The reply r to sent, which has an error of its own and beside it a decimal with the width that the page gave it: 3.00±0.30 + 4.24264068711930±0.00000000000002i of (1±0.1) + √2 i is
 * 3.00±0.30 + 4.2426406871193i (ER-19). */
export function thinSettled<R extends { result?: unknown }>(r: R, sent: string): R {
  if (r && typeof r.result === 'string' && r.result.includes('±') && withoutGiven(sent) !== sent) r.result = r.result.replace(PM_NUM, (all) => (pmRight(all) < 10 ? all : bareIn(settlePM(all))));
  return r;
}
/** A reply of the engine, as far as the gate reads it. */
export type Reply = { readonly timeout?: boolean; readonly input?: string };
/** What a reply worked out with more digits gave: its exact form and decimal, or ≈ 0 (zero). */
export type Found = { exact: string; dec: string; whole?: boolean; zero?: boolean; few?: boolean; input?: string };

/** What the gate needs: the digits asked (prec), the most the engine takes (max), the time, the engine (ask) and how a reply is read. */
export type RaiseInput = {
  readonly prec: number;
  readonly max: number;
  readonly limitMs: number;
  readonly start: number;
  readonly now: () => number;
  readonly stopped?: () => boolean;
  /** the same expression asked with precision digits, within left ms (null: no reply) */
  readonly ask: (precision: number, left: number) => Promise<Reply | null>;
  /** what a reply gives (lossFound of app.js): Found, { zero: true }, or null */
  readonly read: (q: Reply | null) => Found | null;
  /** ≈ 0 twice is an answer of 0 (the kind "zero" with "Always approximate"); else ≈ 0 goes on to more digits */
  readonly zeroSettles: boolean;
};

/**
 * The answer worked out again with more digits: 4 × P + 20 at a time (not above max), at most 3 times, while more than 200 ms are left
 * and the request is not stopped. Gives what was found (or null), the digits of the last try (P) and whether the time ran out.
 * (The loop of settleLoss of app.js, moved as it was.)
 */
export async function raiseDigits(o: RaiseInput): Promise<{ found: Found | null; P: number; timedOut: boolean }> {
  let P = o.prec, found: Found | null = null, zeros = 0, few = '', timedOut = false;
  for (let i = 0; i < 3 && !found; i++) {
    const next = Math.min(4 * P + 20, o.max);
    if (next <= P) break;
    P = next;
    const left = o.limitMs - (o.now() - o.start);
    if (left < 200 || (o.stopped && o.stopped())) { timedOut = left < 200; break; }
    const q = await o.ask(P, left);
    if (q && q.timeout) { timedOut = true; break; }
    const f = o.read(q);
    if (f && f.zero) { if (o.zeroSettles && ++zeros >= 2) found = { exact: '', dec: '0', zero: true }; continue; }
    // (NG-821: 0.5 of mod(0.5, π), a decimal that ends: the same with 80 and 340 digits, so nothing is lost)
    if (f && f.few) { if (f.dec !== few) { few = f.dec; continue; } }
    if (f) found = Object.assign({}, f, { input: (q && q.input) || '' });
  }
  return { found, P, timedOut };
}

/** ((2.2.0, QRF-41) the longest right side of a definition, in characters: the engine's MAX_DEF_INPUT (bridge/qalc-engine.cc, SAN-01),
 * the same number as the page's MAX_INPUT */
export const MAX_DEF_INPUT = 20000;
/**
 * ((2.2.0, ChatGPT's review of 12-20, QRF-41) the length of the right side of a definition the engine makes when it works out expr, in
 * characters (code points, as the engine's utf8_chars counts them: the limit of define_var and define_func, MAX_DEF_INPUT): "name := body",
 * "name(args) := body", "name = body" (a name alone on the left: the engine defines it) and every "save(body, …)" in the expression (the
 * engine works out 1 + save(5, "s9") as 6 and defines s9; two save(…) define two): the longest of them. -1 for an expression that defines
 * nothing ("x^2 = 4", "a == b", "ans = 5", "mysave(…)", "save" in quotes). Until then a definition on = had no limit of length: the page
 * and the engine checked only "Save variable" and "Save function"; ((12-20 11:1x) and first only a save(…) at the start was seen)
 */
export function definitionLength(expr: string): number {
  const t = String(expr).trim();
  let longest = -1;
  const h = defines(t);
  if (h) longest = Array.from(h.body.trim()).length;
  // every save( outside quotes, not the end of a longer name
  let quote = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c !== 's' || (i > 0 && /[\p{L}\p{N}_]/u.test(t[i - 1]))) continue;
    const s = /^save\s*\(/.exec(t.slice(i, i + 40));
    if (!s) continue;
    const n = firstArgLength(t.slice(i + s[0].length));
    if (n > longest) longest = n;
  }
  return longest;
}
/**
 * ((2.2.1, the whole review of 12-21, WW-3) whether working out expr would change something in the engine, as the graphs must not: the
 * engine's plot and plot3d work out what they are given without the check of the calc preview (deferred), so that a line of a graph
 * with a definition ran it (zv := x^2 drawn: zv was 99.55…; x + save(7, "zq"): zq was 7). True for a definition (definitionLength ≥ 0),
 * a := anywhere outside quotes, and a call of a function that the engine counts as changing something (changes_something in
 * bridge/qalc-engine.cc: save, export, command, register, stack, plot), also after a number (2save(1, "a") is 2 × save(…) and defines a).
 * Text in closed quotes is not read. A line y = f(x) is sent as f(x) and an equation as the difference of its sides: neither is caught
 */
export function changesSomething(expr: string): boolean {
  const t = String(expr).replace(/"[^"]*"|'[^']*'/g, '""');
  return definitionLength(expr) >= 0 || /:=/.test(t) || /(?<![\p{L}_])(?:save|export|command|register|stack|plot)\s*\(/u.test(t);
}
/**
 * ((2.2.1, stage 1 of the refactoring, K2) whether an expression may be worked out on its own, not after "=": the opposite of
 * changesSomething. The one test of the page for what it works out by itself (a line worked out again for #n, the values of the notes and
 * the history, the lines and ranges of the graphs); "=" and the screen of definitions ask with Bridge.commit instead
 */
export function isAutoSafe(expr: string): boolean {
  return !changesSomething(expr);
}
// ((2.2.1, the whole review of 12-21, WW-4) defCache and clearDefCaches, the registry of the kept answers emptied on a change of a definition,
// were replaced by stage 3 (K4) with the page's Bridge.fresh (core/src/fresh.ts: derivedCache, emptied by the version of the definitions)
// the characters of the first argument of a call, from just after its "(": up to the first comma outside quotes and brackets; -1 when the
// call ends before one
function firstArgLength(rest: string): number {
  let depth = 0, quote = '';
  for (let i = 0; i < rest.length; i++) {
    const c = rest[i];
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[' || c === '{') depth++;
    else if (c === ')' || c === ']' || c === '}') { if (depth === 0) return -1; depth--; }
    else if (c === ',' && depth === 0) return Array.from(rest.slice(0, i).trim()).length;
  }
  return -1;
}
