// QCalc core: the names that a user gives a value, and what gives it (2.3.0, handoff/plan/names-230.md). Step 1: the beginning of a definition, read at one place; it was written
// again in lex.ts (defName, usesText), engine.ts (definitionLength), vars.ts (definitionOf), tree.ts (parseIn) and at four places of the page.

/** The beginning of a definition: x = 5, x := 5, f(p, q) := p² + q. head: all before the right side; args: what is in the brackets, null without them; body: the right side as it was typed. */
export type Head = { readonly head: string; readonly name: string; readonly args: string | null; readonly sign: '=' | ':='; readonly body: string };
const HEAD = /^\s*([\p{L}_][\p{L}\p{N}_]*)\s*(?:\(([^()]*)\)\s*)?(:=|=(?!=))/u;
/** The beginning of s, where it is one (x == 5 is none; sin(x) = 1 and ans = 5 have the form of one: who asks decides). */
export function headOf(s: string): Head | null {
  const m = HEAD.exec(s);
  return m && { head: m[0], name: m[1], args: m[2] === undefined ? null : m[2], sign: m[3] as '=' | ':=', body: s.slice(m[0].length) };
}
/** Is the name one of ans, ans1 … ans9: the last answers, which nobody defines? */
export const isAns = (n: string): boolean => /^ans\d?$/.test(n);
/** The beginning of a line that defines something: not x :== 5, and not ans = 5. */
export const defines = (s: string): Head | null => { const h = headOf(s); return h && !h.body.startsWith('=') && !isAns(h.name) ? h : null; };
/** What a line works out: the right side of a definition, else all of it. */
export const rightOf = (s: string): string => { const h = defines(s); return h ? h.body : s; };
