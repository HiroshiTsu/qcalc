// QCalc core: the names of the functions of one number that are read without brackets (ln x, sin² x), in one place (2.2.1, refactor/function-names-221,
// D-126). The readers make their lists from it: symbols.ts and forms.ts (what goes to the engine), app/assets/mathview.js (the drawing), the page.
// Until then each had its own copy, and a name added to one was missing in another (exp2 and exp10: exp10(2e-2) was read as exp(10(2e-2))).
// tests/refactor/function-names-221.cjs fails when a list is written by hand again, or when a reader that keeps its own table (app/assets/it.js FX_FN,
// mltex.js) has a name that is not here.

/** The functions of an angle; with h the hyperbolic ones; sin⁻¹ is the inverse of each. */
export const CIRCULAR: readonly string[] = Object.freeze(['sin', 'cos', 'tan', 'sec', 'csc', 'cot']);
const hyper = (l: readonly string[]): string[] => l.map((f) => f + 'h');
/** Those whose power before the argument the engine reads as a textbook does (sin² x is (sin x)²), and whose ⁻¹ is the inverse. */
export const POWERED_NAMES: readonly string[] = Object.freeze(CIRCULAR.concat(hyper(CIRCULAR)));
const INVERSE_NAMES = ['a', 'arc'].flatMap((p) => CIRCULAR.map((f) => p + f)).concat(['a', 'ar', 'arc'].flatMap((p) => hyper(CIRCULAR.slice(0, 3)).map((f) => p + f)));
const PLAIN = ['ln', 'log', 'log2', 'log10', 'exp', 'exp2', 'exp10', 'sqrt', 'cbrt', 'abs', 'floor', 'ceil', 'round'];
/** All of them, the longest first (so that a pattern made of them takes log10, not log). */
export const BARE_NAMES: readonly string[] = Object.freeze(POWERED_NAMES.concat(INVERSE_NAMES, PLAIN).sort((a, b) => b.length - a.length || (a < b ? -1 : 1)));

/** A pattern (its source, no groups) that matches any of the names. */
export const oneOf = (names: readonly string[]): string => names.join('|');
const BARE_SET: ReadonlySet<string> = new Set(BARE_NAMES), POWERED_SET: ReadonlySet<string> = new Set(POWERED_NAMES);
/** Is it the name of a function read without brackets? */
export const isBare = (name: string): boolean => BARE_SET.has(name);
/** … whose power and inverse are written before the argument (sin², sin⁻¹)? */
export const isPowered = (name: string): boolean => POWERED_SET.has(name);
