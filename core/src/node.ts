// QCalc core: the nodes of the tree of an expression (2.2.1, handoff/plan/one-parser-221.md, D-133). An expression is read once, by tree.ts (S1); the calculation, the
// drawing (app/assets/mathview.js), the textbook input (texread.ts), Giac and the graphs are all made from this tree. The types only: nothing here runs.
// (Written by S3 before tree.ts was there: QCalc実装 changes them as S1 needs, and tells the board.)
/** The place in the text typed: from a, up to b (not b itself), with its own brackets and bars. −1: from no text. */
export type At = { readonly a: number; readonly b: number };
export type Term = { readonly sign: '+' | '−' | '±' | '∓'; readonly pct: boolean; readonly v: Node };
export type Node = At & (
  | { readonly k: 'num'; readonly text: string } // as typed, never a Number (200,000 digits)
  | { readonly k: 'name'; readonly name: string; readonly as: 'const' | 'var' | 'unknown' | 'unit' | 'own' }
  | { readonly k: 'ref' | 'ans' | 'text' | 'date'; readonly text: string }
  | { readonly k: 'hole' } // nothing typed yet, or □
  | { readonly k: 'call'; readonly name: string; readonly args: readonly Node[]; readonly bare: boolean; readonly inv?: boolean } // (sin x: bare; sin⁻¹(x): arcsin, inv; √ is sqrt)
  | { readonly k: 'pow'; readonly base: Node; readonly exp: Node } // (sin²(x): pow of the call)
  | { readonly k: 'mul'; readonly how: '×' | 'tight' | 'space'; readonly x: readonly Node[] }
  | { readonly k: 'div'; readonly op: '/' | '÷'; readonly l: Node; readonly r: Node }
  | { readonly k: 'mod' | 'rem' | 'compare' | 'logic'; readonly op: string; readonly l: Node; readonly r: Node }
  | { readonly k: 'add'; readonly x: readonly Term[] }
  | { readonly k: 'neg' | 'post'; readonly op: string; readonly x: Node }
  | { readonly k: 'abs' | 'norm'; readonly x: Node }
  | { readonly k: 'group' | 'interval'; readonly x: readonly Node[] } // ((1, 2) too: more than one)
  | { readonly k: 'matrix'; readonly rows: readonly (readonly Node[])[] }
  | { readonly k: 'to' | 'where' | 'define'; readonly x: Node; readonly by: Node }
  | { readonly k: 'other' });
