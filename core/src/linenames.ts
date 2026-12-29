// QCalc core: the names (a := 5, f(x) := a x) as they are at a line of the history (2.4.0, G-3). One place decides which definition a line goes on from: that of the newest
// line above it. The page gives the engine those (0150: giveNames, giveLine) before a line is worked out again, and asks nothing else.
// ((2.3.1, LB-3 to LB-5) price := 100, n := 3, price × n, price := 200, and n edited to 4: the line is 400, not the 800 of the price of now.)
import { unitWord } from './asks.ts';
import type { HistoryRow } from './history.ts';
import { lineUses } from './lex.ts';
import { argsOf, defines, rightOf } from './names.ts';
import { parse } from './tree.ts';

type Row = Pick<HistoryRow, 'expr' | 'uses' | 'n' | 'own'> & Partial<Pick<HistoryRow, 'cmp' | 'result'>>;
type Rows = readonly Row[];
/** What the engine has of a name now. has: the definition of that line. line: the line it is of (null: of none that is known). known: it is a name of the user. ready: the names were read once. */
export type Now = { has(nm: string, h: Row): boolean; line(nm: string): { h: Row } | null; known: ((nm: string) => boolean) & { ready?: boolean } };

/**
 * The name that a line gave a value to, or null. (ES-1, the full test of 2.4.0.) That it begins as a definition does is not enough: x = 5 ft to cm is solved (x = 152.4 cm), x = 3/4 = 0.75
 * and x = 5 > 3 are compared, x = 2, x = −2 is a list, f(x) = 4 is solved for x: x has after them what it had before, or no value. x = 2x + 1 gives x a value when it has one, and is solved
 * when it has none, and k = 5 m to cm, x = 2y where y = 3 too: the answer says which (a line typed just now has none: it is taken for a definition then).
 */
export function gives(h: Row): string | null {
  const e = String(h.expr), d = defines(e);
  if (!d || d.sign === ':=') return d && d.name;
  if (d.args !== null || !d.body.trim() || h.cmp === true || String(h.result).startsWith(d.name + ' = ')) return null;
  const k = parse(e).k;
  return k === 'list' || k === 'logic' || (k !== 'rel' && /^(?:true|false)$/.test(String(h.result))) ? null : d.name;
}
const begins = (h: Row, nm: string): boolean => { const d = defines(String(h.expr)); return !!d && d.name === nm && gives(h) === nm; };
/** The newest line above place `to` that defines nm, or −1. */
export function above(rows: Rows, nm: string, to: number): number {
  for (let j = to - 1; j >= 0; j--) if (begins(rows[j]!, nm)) return j;
  return -1;
}
/**
 * The names that the text e goes on from, in it and as the engine read it (uses). The one place that says so: the arguments of a function are names of its own line alone, x of f(x) := k x + 1
 * is no x of another line (Q-2, ChatGPT's review of 2.4.0: with x := 9 below it, the function was said to have lost its x, and f(3) was not worked out again). A line that gives no value
 * goes on from the name it begins with too: x := 7, x = 3/4 = 0.75 is false, and true after x := 0.75. h: the line, when e is still its text.
 */
export function namesOf(e: string, uses?: Parameters<typeof lineUses>[1], h?: Row | null): string[] {
  const t = String(e), d = gives(h || { expr: t }) === null ? null : defines(t), args = argsOf(d && d.args);
  return lineUses(d ? rightOf(t) : t, uses).names.filter((nm) => args.indexOf(nm) < 0);
}
/** The names a line goes on from. */
export const used = (h: Row): string[] => namesOf(String(h.expr), h.uses, h);
/** Is it the definition of a function? */
export const isFunction = (e: string): boolean => { const d = defines(String(e)); return !!d && d.args !== null; };
/** The names in the definition of line k; of one that goes on from itself (total := total + 1) also those of the definition above it, total := rate × 2: the engine has it as rate × 2 + 1 (HC-2). */
export function inDefinition(rows: Rows, k: number, nm: string): string[] {
  const u = used(rows[k]!), up = u.indexOf(nm) >= 0 ? above(rows, nm, k) : -1;
  return u.filter((x) => x !== nm).concat(up >= 0 ? inDefinition(rows, up, nm) : []);
}

/**
 * The names a line at place i needs, as [name, the line that defines it there], what a definition needs before it. A variable is what it was given, c := a × 3, with the a of now, as a
 * function is (the engine keeps the expression: after a := 10, c is 30): so the names in both are those of place i too.
 */
export function at(rows: Rows, i: number, names: readonly string[]): [string, number][] {
  const seen = new Set<string>(), out: [string, number][] = [];
  const add = (l: readonly string[]): void => { for (const nm of l) if (!seen.has(nm)) { seen.add(nm); const k = above(rows, nm, i); if (k >= 0) { add(inDefinition(rows, k, nm)); out.push([nm, k]); } } };
  add(names);
  return out;
}
/** Those whose definition at place i is another one than the engine has now. */
export const past = (rows: Rows, i: number, names: readonly string[], now: Now): [string, number][] => at(rows, i, names).filter(([nm, k]) => !now.has(nm, rows[k]!));

/**
 * The first name that line h, at place i, was worked out with and whose definition is gone from the lines above it, or ''. (G-3: b := 1, a := 5, a × b, a := 7, the line a := 5 deleted and
 * b edited to 2: a × b was 14 with no word, the a of a line below it.) No line above it defines the name, and what the engine has of it now is of a line at or below this one (deleted since,
 * too), or it is a name the user had defined and the engine has none now (QCalc closed since: a × b was "2 a", two ares). A name of Lists, or of a line above deleted that the engine still
 * has, is as it was. h: the line itself; a name typed into it just now (not in what it was) is that of now, as shown while it was typed.
 */
export function gone(rows: Rows, i: number, names: readonly string[], h: Row | undefined, now: Now): string {
  const row = rows[i], seen = new Set<string>();
  if (!row || !now.known.ready) return '';
  const was = row === h ? used(row) : names, u = (row.uses || {}) as { names?: string[]; own?: string[] }, mine = (u.own || []).concat(row.own || []), n = Number(row.n); // num-ok: count
  const lost = (nm: string): boolean => {
    const x = now.line(nm);
    if (x) { const j = rows.indexOf(x.h); return j < 0 ? Number(x.h.n) > n : j >= i; } // num-ok: count
    if (rows.some((y, j) => j >= i && begins(y, nm))) return true;
    // (own: the names of the user when the line was made; a line of 2.3 has none, and the engine names no unit there: a was no are)
    return !now.known(nm) && (mine.indexOf(nm) >= 0 || ((u.names || []).indexOf(nm) >= 0 && unitWord(nm)));
  };
  const look = (l: readonly string[]): string => {
    for (const nm of l) {
      if (seen.has(nm)) continue;
      seen.add(nm);
      const k = above(rows, nm, i), f = k < 0 ? (lost(nm) ? nm : '') : look(inDefinition(rows, k, nm));
      if (f) return f;
    }
    return '';
  };
  return look(names.filter((nm) => was.indexOf(nm) >= 0));
}
