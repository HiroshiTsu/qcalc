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
export function settlePM(text: string): string {
  return String(text).replace(PM_NUM, (all: string, sg: string, am: string, ae: string | undefined, bm: string, be: string | undefined) => {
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
  });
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

/** A reply of the engine, as far as the gate reads it. */
export type Reply = { readonly timeout?: boolean; readonly input?: string };
/** What a reply worked out with more digits gave: its exact form and decimal, or ≈ 0 (zero). */
export type Found = { exact: string; dec: string; whole?: boolean; zero?: boolean; input?: string };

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
  let P = o.prec, found: Found | null = null, zeros = 0, timedOut = false;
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
    if (f) found = Object.assign(f, { input: (q && q.input) || '' });
  }
  return { found, P, timedOut };
}

// ---- (2.2.0, fix/engine-gate-tools, D-056 【１】 EngineGate for the tools) a question of a tool, as the gate takes its reply

/** A reply of the engine to a question of a tool, as far as the gate reads it. */
export type ToolReply = {
  readonly ok?: boolean;
  readonly timeout?: boolean;
  readonly result?: string;
  readonly approx?: boolean;
  readonly messages?: readonly { readonly type?: string }[];
};
/** What the gate gives a tool: the text of the answer, or why there is none. */
export type ToolAnswer = { ok: true; text: string; approx: boolean } | { ok: false; why: 'failed' | 'timeout' | 'error' | 'empty' | 'interval' };

/**
 * The answer of a tool's question as the gate takes it: none when the reply failed, timed out, said an error or gave nothing; an answer
 * with an interval "a±b" (the engine could not make all the digits asked certain) as the digits of it that are right (settlePM), or none
 * when fewer than want significant digits are right (pmRight), as the answers of the calculator are taken (lossKind of app.js: "settle"
 * or "interval"); else the text as it is. want: the digits asked of the engine. Until then a tool took "1.23±0.05" as an expression or
 * as no number at all, and an answer that came with an error as an answer.
 */
export function toolAnswer(r: ToolReply | null | undefined, want: number): ToolAnswer {
  if (!r || !r.ok) return { ok: false, why: 'failed' };
  if (r.timeout) return { ok: false, why: 'timeout' };
  if ((r.messages || []).some((m) => !!m && m.type === 'error')) return { ok: false, why: 'error' };
  const t = String(r.result == null ? '' : r.result).trim();
  if (!t) return { ok: false, why: 'empty' };
  if (t.indexOf('±') < 0) return { ok: true, text: t, approx: !!r.approx };
  if (pmRight(t) < want) return { ok: false, why: 'interval' };
  return { ok: true, text: settlePM(t), approx: true };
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
  const m = /^([\p{L}_][\p{L}\p{N}_]*)\s*(?:\([^()]*\))?\s*:?=(?!=)/u.exec(t);
  if (m && !/^ans\d?$/.test(m[1])) longest = Array.from(t.slice(m[0].length).trim()).length;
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
// ((2.2.1, the whole review of 12-21, WW-4) the kept answers the page works out from expressions, in which a name may mean something else
// after a definition: each made through defCache, so that clearDefCaches (invalidateCatalogs of the page, on every change of a definition)
// empties them all. Until then each was emptied by name, and three were missed: the surface of a solid of revolution of ff(x) stayed that of
// the old ff (revArcCache), and so could its roots (revSolveCache) and the regions between two surfaces (encCache)
const defCaches: Array<{ clear(): void }> = [];
/** A kept answer of the page (a Map), registered to be emptied when a definition changes. */
export function defCache<K, V>(map: Map<K, V>): Map<K, V> {
  defCaches.push(map);
  return map;
}
/** Every kept answer registered with defCache emptied. */
export function clearDefCaches(): void {
  for (const m of defCaches) m.clear();
}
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
