// QCalc core: what is typed in a numerical tool, read once (2.2.1, S4 of handoff/plan/one-parser-221.md): by the parser of the calculator (tree.ts), written for the
// engine with every bracket (write.ts), and the tree of that very text, from which the tool works out its own values (app/assets/it.js), so that what is drawn and
// what the engine is given cannot be two functions.
import { parse, mapped, type Tree } from './tree.ts';
import { forEngine } from './write.ts';

// log(x) of the tools is the logarithm to base 10, which is said under the field (FX-G); X, Y as x, y
const ofTools = (n: Tree, vars: readonly string[]): Tree => {
  const m = mapped(n, (x) => ofTools(x, vars));
  if (m.k === 'call' && m.name === 'log' && m.args.length === 1 && m.base === undefined) return { ...m, name: 'log10' };
  return m.k === 'name' && m.as !== 'const' && !vars.includes(m.name) && vars.includes(m.name.toLowerCase()) ? { ...m, name: m.name.toLowerCase(), as: 'unknown' } : m;
};
/** What is typed in a tool (in the engine's form of numbers: toInternal), of the variables vars: the text for the engine and the tree of that text; null: nothing typed. */
export function readOf(typed: string, vars: readonly string[]): { readonly tree: Tree; readonly src: string } | { readonly text: string } | null {
  if (!typed.trim()) return null;
  const n = parse(typed);
  if (n.k === 'other') return { text: '' };
  if (n.k === 'refused') return { text: n.text };
  if (n.cut) return { text: n.cut }; // (x + : what is typed in a tool is worked out as it is, nothing left out of it; the calculator says what it left out, D-144)
  const src = forEngine(ofTools(n, vars), undefined, true);
  if (typeof src !== 'string') return { text: '' };
  const back = parse(src);
  if (back.k === 'other' || back.k === 'refused') return { text: '' };
  return { tree: back, src };
}
