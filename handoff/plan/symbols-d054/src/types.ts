// The ledger of mathematical symbols (D-054): the types. One entry per symbol; the keys, the name search, the templates, the parser,
// the display, the dictionary, the manual and the tests are all made from these entries (handoff/refactor/d054-symbols-design.md §1).
// A plan (plan/symbols-d054, QCalc実装2, 12-19): QCalc実装 moves this file to core/src/symbols/types.ts on top of R1. Strict TypeScript
// with erasable syntax only (the settings of core/: no enums, no namespaces), no imports: the core build may take it as it is.

// ---- languages ------------------------------------------------------------------------------------------------------------------

export const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'] as const;
export type Lang = (typeof LANGS)[number];
/** A text in the 10 languages. English and Japanese are needed now; the other 8 are filled before the dictionary ships (the ledger
 *  check reports what is missing; the build of 2.2.0 makes it an error, design §1). */
export type Text = { readonly en: string; readonly ja: string } & { readonly [L in Exclude<Lang, 'en' | 'ja'>]?: string };

// ---- where a symbol belongs ------------------------------------------------------------------------------------------------------

/** The fields of the key pages and of the dictionary, in the order of use (design §7, D-054 ①). */
export const FIELDS = ['arith', 'relation', 'number', 'set', 'logic', 'function', 'trig', 'explog', 'calculus', 'vector', 'matrix',
  'complex', 'combinatorics', 'probability', 'geometry', 'greek', 'bracket', 'misc'] as const;
export type Field = (typeof FIELDS)[number];
/** When a learner in Japan meets the symbol: elementary school, junior high, senior high, the first years of university, beyond. */
export const STAGES = ['elem', 'jhs', 'hs', 'univ', 'adv'] as const;
export type Stage = (typeof STAGES)[number];

// ---- what the symbol means for QCalc --------------------------------------------------------------------------------------------

/** Binding powers of the Pratt parser (design §2): a larger number binds tighter. Named levels, not an enum (erasable syntax). */
export const BP = {
  relation: 10, // = ≠ < ≤ ∈ … (do not chain without a rule: a < b < c is read as two comparisons joined by "and")
  or: 20, and: 30, not: 35,
  additive: 40, // + − ± ∓ ∪
  multiplicative: 50, // × ÷ · mod ∩
  implicitMul: 55, // 2π, 2(3): see the rule of the entry "implicit multiplication" (it splits: 6 ÷ 2(1 + 2))
  prefix: 60, // − (unary), ¬, √, ∑ … as an operator before its operand
  power: 70, // ^ (right to left: 2^3^2 = 2^9)
  postfix: 80, // ! % ′ ᵀ
} as const;
export type BindingPower = (typeof BP)[keyof typeof BP];

/** How the engine (libqalculate) is given the symbol. Always text (the precision rule: no JavaScript Number on the way). */
export type EngineForm =
  /** a sign between two operands, sent as `to` (≤ → <=) */
  | { readonly as: 'infix'; readonly to: string; readonly bp: BindingPower; readonly assoc: 'left' | 'right' | 'chain' }
  /** a sign before its operand (−x, ¬p, √x) */
  | { readonly as: 'prefix'; readonly to: string; readonly bp: BindingPower }
  /** a sign after its operand (n!, 5 %, Aᵀ) */
  | { readonly as: 'postfix'; readonly to: string; readonly bp: BindingPower }
  /** a function of the engine: `name(…)` with `arity` arguments (a range when some may be left out) */
  | { readonly as: 'function'; readonly name: string; readonly arity: number | readonly [number, number] }
  /** a constant of the engine (π → pi) */
  | { readonly as: 'constant'; readonly to: string }
  /** a pair around its operand (|x| → abs(x), ⌊x⌋ → floor(x)) */
  | { readonly as: 'enclose'; readonly close: string; readonly to: string }
  /** a symbol with boxes to fill (∫, ∑, lim, nCr): `to` is the engine text with {slot} for each box */
  | { readonly as: 'template'; readonly slots: readonly Slot[]; readonly to: string }
  /** the engine reads the character as it is: nothing to do but to keep it */
  | { readonly as: 'same' };

/** A box of a template (design: ◀ ▶ move between the boxes). */
export interface Slot {
  readonly name: string; // the name used in `to` ({from}, {body} …)
  readonly role: 'body' | 'var' | 'from' | 'to' | 'index' | 'arg';
  readonly optional?: boolean; // ∫ without bounds: an antiderivative
  readonly default?: string; // the variable x when it is left empty
}

/** The three kinds of D-054 ②. */
export type Meaning =
  /** QCalc computes with it */
  | { readonly kind: 'compute'; readonly engine: EngineForm }
  /** its meaning differs between countries, levels or fields: QCalc takes `rule`, shows how it read it (the rule of the app: the
   *  reading under the field), and the dictionary lists the `readings` */
  | { readonly kind: 'split'; readonly engine: EngineForm; readonly rule: Text; readonly readings: readonly Text[] }
  /** a symbol for writing, not for calculating (∀, ∴): the calculation field says why (`why`); a note may hold it */
  | { readonly kind: 'notation'; readonly why: Text };

// ---- the standards and Japanese schools -----------------------------------------------------------------------------------------

/** What the standard and Japanese schools do with the symbol, in this entry's meaning. The international standard is
 *  ISO 80000-2:2019, which JIS Z 8000-2:2022 follows (JIS Z 8201:1981 was withdrawn when JIS Z 8000-2 was made). */
export interface Standards {
  /** listed: the standard uses this symbol for this meaning; other: it uses another symbol (see `note`); absent: not in it;
   *  unverified: not checked against the text of the standard */
  readonly iso: 'listed' | 'other' | 'absent' | 'unverified';
  /** Japanese textbooks (the course of study): same as the standard, a different habit (`note`), or not taught */
  readonly jp: 'same' | 'differs' | 'absent';
  readonly note?: Text;
}

// ---- examples (the runnable manual, design §3) ------------------------------------------------------------------------------------

export interface Example {
  /** typed as a user would type or paste it (Unicode allowed) */
  readonly input: string;
  /** the same in the textbook input (MathLive's LaTeX), when the symbol has a form there */
  readonly tex?: string;
  /** the answer: a decimal (up to 20 significant digits, rounded), an exact integer or fraction, or true / false */
  readonly expect: string;
  /** the same answer worked out apart, as an expression of mpmath (Python), for tools/ref.py (design §3: two calculators agree) */
  readonly ref: string;
  /** the angle unit the example needs, when it has one */
  readonly angle?: 'rad' | 'deg';
}

// ---- the entry ------------------------------------------------------------------------------------------------------------------

export interface SymbolEntry {
  /** a stable id: ASCII, lowercase, words joined by "-" */
  readonly id: string;
  /** the characters: the main one first, then others that mean the same (≤, ≦). Several characters may make one symbol (nCr) */
  readonly chars: readonly string[];
  /** ASCII typed for it, replaced as one types (design ⑥: <= → ≤), when the setting is on */
  readonly ascii?: readonly string[];
  /** LaTeX commands or forms (the first is the one QCalc writes) */
  readonly latex: readonly string[];
  readonly name: Text;
  /** how it is read aloud (Japanese: よみ), also the name of the key for screen readers */
  readonly reading: Text;
  /** more names for the search by name (nabla, ナブラ, せきぶん …) */
  readonly aliases?: readonly string[];
  readonly field: Field;
  readonly stage: Stage;
  /** one or two lines: what it stands for and when it is used (in our own words, design §1 and D-054) */
  readonly summary: Text;
  readonly meaning: Meaning;
  readonly std: Standards;
  /** compute and split: one example or more; notation: none needed */
  readonly examples: readonly Example[];
  /** a usual mistake or trap, for the dictionary */
  readonly trap?: Text;
  /** ids of related entries */
  readonly related?: readonly string[];
}

// ---- what QCalc does today (measured by tools/measure.mjs, not written by hand) --------------------------------------------------

/** ok: the right answer (or, for the display, drawn); differs: an answer, but another one, or read with another meaning; no: not
 *  read (an error, or the symbol dropped); na: no example or no form there */
export type Mark = 'ok' | 'differs' | 'no' | 'na';

export interface Measured {
  readonly id: string;
  /** the engine alone (the character sent as it is) */
  readonly engine: Mark;
  /** the field of QCalc as one types: normalizeExpr and the rest of the page, then the engine */
  readonly plain: Mark;
  /** the textbook input: MathLive's LaTeX read by mltex.js, then as plain */
  readonly textbook: Mark;
  /** the math view: QMath.toTeX of the expression, drawn by KaTeX without an error */
  readonly display: Mark;
  /** the key pages of QCalc that have it (a key or a key's long press), or [] */
  readonly keys: readonly string[];
  /** per example: what the engine read (parsed) and answered, for the table */
  readonly detail: readonly { readonly input: string; readonly parsed: string; readonly got: string; readonly plain: Mark; readonly engine: Mark; readonly textbook: Mark; readonly display: Mark }[];
}
