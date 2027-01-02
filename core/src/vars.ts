// QCalc core: the variable of an expression, in one place (2.2.1, refactor/calculus-sweep-221): where a letter or a name stands in it as the variable (2x, x²,
// x²y, πt, xln x, |x|, \t), and which argument of integrate, sum, limit … is the variable. Until then eight places of the page asked patterns of their own, each
// wrong for some form, and the engine was sent the variable as the lower limit: integrate(2x, x) = −∞, integrate(x², x) = +∞, without a word.
// tests/refactor/vars-221.cjs has every function and form; core/tools/ratchet.mjs (varRegex) stops a pattern for it anywhere else.
import { scan } from './lex.ts';
import { argsOf, headOf, inBrackets, isTypedName, nameWords } from './names.ts';
import { givenNames, own, ownAs, ownFunction, twinOf } from './symbols.ts';
import { COMPOSITE, LONG, LONG_PREFIXES, FIXED, MONEY, SHORT, SHORT_PREFIXES } from './units.ts';
import { bodyOf } from './forms.ts';
import { anyCase, isCode, isLined } from './unitcase.ts';
import { unitOf } from './spellings.ts';
import { BARE_NAMES, CALL_NAMES, INFIX_NAMES, OTHER_NAMES, REST_NAMES, SPELT, isBare, isOther } from './functions.ts';

/** A place of the variable: [a, b), with its \ or its quotes, and whether it is written as an unknown there (\t, 't'); word: letters before it in the same word. */
export type Place = { readonly a: number; readonly b: number; readonly unknown: boolean; readonly word: boolean };

const NAMES = [...BARE_NAMES, ...OTHER_NAMES].sort((a, b) => b.length - a.length), INFIX: ReadonlySet<string> = new Set(INFIX_NAMES);
// the units of two and three letters (libqalculate 5.13.2), and those of one that a prefix goes before (kg, ft, ms; yL): such a word is the unit
// (and the constant whose name begins with that of a function: 2 seconds was 2/cos(onds), NG-96)
const UNITS: ReadonlySet<string> = new Set(('Ba Bq Ci Da EB GB Gy Ha Hz MB Mx Np Oe PB PS Pa Rd Ry St Sv TB Wb au bu cL cP cd ch cm dB dL dd dm dr eV fc ft gf gi gr ha hg hp in kB kJ kg km lb li lm lx ly mL mi mm nm oC oF oR oz pc ph pk pt rd sb sr th tr yd'
  + ' atm bar bit cal cup deg dyn erg fur gal hph kat kph lbf min mol mph nmi ohm ozf ppm ppb psi rad rem rpm sec tsubo tsp ton yr day oct'
  + ' second_radiation').split(' '));
const PREFIXED = /^(?:da|[QRYZEPTGMkhcdmuμµnpfazyrq])(?:[gmstLJWVNACKFHTSBdab]|bar|bit|ohm)$/; // (one letter, and the three that are no abbreviations; the rest: units.ts)
// ((2.2.1, NG-403, NG-405, D-146) and every name that the engine has, from its own data (units.ts): a long name with or without a long prefix (one of three letters, cup, only with it: a, b, c may be variables), a short one after a short
// prefix. 2 picoseconds was 2π/sin(…), pi · cosec(onds); 2 μBa was the Bohr magneton and a. A phone's keyboard begins with a capital: 2 Second; a long name has no case)
const longName = (w: string): boolean => { const l = w.toLowerCase(); return (l.length > 3 && LONG.has(l)) || COMPOSITE.has(l) || LONG_PREFIXES.some((p) => l.startsWith(p) && LONG.has(l.slice(p.length))); };
const shortName = (w: string): boolean => SHORT_PREFIXES.some((p) => w.startsWith(p) && SHORT.has(w.slice(p.length))) && !/^(?:[a-tv-z]in|pinch|[A-Z]i[a-z]{2})$/.test(w); // (5 pin was 5 pico-inches, µin is one; Gift 1024³ feet, Mist)
export const isUnit = (w: string): boolean => UNITS.has(w) || PREFIXED.test(w) || (w.length < 28 && (longName(w) || shortName(w)));
/** A constant of the engine by its name (a value of its own: [1  euler] has two elements; million, percent, ppm stay with their number, and π, e, i are not here). */
export const isConstant = (w: string): boolean => /^(?:euler|catalan|golden|omega|pythagoras|apery|plastic|tau|(?:deuteron|electron|helion|neutron|proton|tau|muon|triton|alpha_particle)_(?:u|eV|mass)|quark_[a-z]|(?:higgs|[wz])_boson|(?:[a-z]+_)?compton_wavelength(?:_2pi)?|(?:Hz|m|J|K|kg)_to_(?:Hz|m|J|K|kg)|pauli_\d|(?:characteristic_imped|conductance_quant|inverse_conductance_quant)(?:ance|um)|(?:electric|magnetic|newtonian|hartree|gas|atomic_mass|electronvolt)_constant|planck(?:2pi)?|standard_gravity|bohr_(?:magneton|radius)|coulombs_constant|elementary_charge|josephson(?:_conventional)?|magnetic_flux_quantum|nuclear_magneton|klitzing(?:_conventional)?|classical_electron_radius|fermi_coupling|fine_structure|quantum_circulation(?:_2)?|rydberg|thomson_cross_section|weinberg|w_z_ratio|lattice_(?:spacing|parameter)_Si(?:220)?|avogadro|boltzmann|molar_(?:mass|planck)|faraday|(?:first|second)_radiation(?:_sr)?|loschmidt_(?:100|atm)|(?:ideal_gas_molar|sackur_tetrode)(?:_atm)?|stefan|wien_(?:frequency|displacement)|HiggsBoson|FineStructure|FermiCoupling|LatticeParameterSi|SackurTetrode(?:Atm|100))$/.test(w);
const isFunction = (w: string): boolean => isBare(w) || isOther(w) || INFIX.has(w);
const CONSTANT = /^(?:pi|e|i|inf|infinity|undefined|ans\d?|true|false|C|π)$/;
const given = (w: string): boolean => own(w) || twinOf(w) !== '';

// where a function's name begins and ends in w, after factors, something run on after it: sinx 0 3, xln2x 1 3
function runOn(w: string): readonly [number, number] {
  for (let a = 0; a === 0 || /[xyzπt]/.test(w.charAt(a - 1)); a++) for (let b = Math.min(w.length - 1, a + 8); b > a + 1; b--) if (isBare(w.slice(a, b))) return [a, b];
  return [0, 0];
}
// names that other programs have after a letter, one word: pnorm(1.96), covar, amean (a misspelt function is said), and the words of two letters
const WORDY: ReadonlySet<string> = new Set('norm var mean median mode stdev total len text char date time dist rand code if re im'.split(' '));
// (what has a key, and a letter before it: 2kmax(1, 3))
export const hasKey = (f: string): boolean => /^(?:abs|max|min|gcd|lcm|comb|perm|sum|product|integrate|diff|limit|gamma|zeta|erf|factorial|floor|ceil|sgn|arg|conj|det|inverse|transpose|solve|root)$/.test(f);
/**
 * How many letters of the word w, before a bracket, are values run on before a function: 2 of pigamma, 3 of ansln, xpisin; 0: none. The values are ans, π and x, y, z, before any function, and e before one that
 * has a key (eabs; eint and edate are names in other programs, as imax is). Asked before a function is looked for from the end of the word: that found igamma after a p, and sln after an.
 */
export function valuesThen(w: string): number {
  const known = (f: string): boolean => isFunction(f) || CALL_NAMES.includes(f);
  if (known(w) || given(w)) return 0;
  for (let k = 0; k < w.length;) {
    const m = /^(?:ans[1-9]?|pi|[xyzπe])/.exec(w.slice(k));
    if (!m) return 0;
    k += m[0].length;
    const f = w.slice(k);
    if (known(f) && (m[0] !== 'e' || hasKey(f))) return k;
  }
  return 0;
}
/**
 * A function's name at the end of w, after letters that are factors (xln of xln x, ysin of ysin(y)): how many letters are before it; 0: none. The one place for it: the tree reads nsin(2) as
 * n × sin(2) by it (it was 2 ns·in, nanoseconds and inches, without a word, in 2.2.0 too), and who looks for a variable in a word (NG-159). Before a bracket: one letter, a name of the
 * user's (A of Asin(2) only so: else it is asin), ans, or letters that all are factors (mine).
 */
export function lettersBefore(w: string, after: string, mine: (c: string) => boolean = () => false): number {
  if (isFunction(w) || given(w)) return 0;
  const v = after === '(' ? valuesThen(w) : 0;
  if (v) return v;
  // (nlog₂(8), nlog12(144): with its base; nnCr(5, 2). A function that is the whole word was sent back above)
  const b = after === '(' ? /(?:log(?:[₀-₉]+|\d+)|nCr|nPr|dirac|min|psi|phi|rem|trace|arcsec)$/.exec(w) : null, f = b ? b[0] : NAMES.find((n) => w.endsWith(n) && (isBare(n) || (after === '(' && !WORDY.has(n)))), k = f ? w.length - f.length : 0;
  if (!k || after !== '(') return k;
  const p = w.slice(0, k), low = w.toLowerCase();
  if (own(p) || /^ans[1-9]?$/.test(p)) return k;
  if (unitOf(w) /* (pint(2); nmin(1, 3) is of min, as min(1, 3) is) */ || (low !== w && isFunction(low))) return 0;
  return (k === 1 && /\p{L}/u.test(p)) || Array.from(p).every((c) => 'xyzπei'.includes(c) || mine(c)) ? k : 0;
}
// where v (one letter) stands in the word w as a factor. w: letters; the engine reads a word it does not know as the product of what it knows in it
export function inWord(w: string, v: string, after: string): number[] {
  if (w === v) return [0];
  if (!w.includes(v) || given(w) || isFunction(w)) return [];
  // (x1x, rate2x with the names x1 and rate2: the name and what is after it, as tree.ts reads them, NG-831)
  for (let i = w.length - 1; i > 1; i--) if (/[\d₀-₉]/.test(w.charAt(i - 1)) && !/[\d₀-₉]/.test(w.charAt(i)) && given(w.slice(0, i))) return inWord(w.slice(i), v, after).map((k) => k + i);
  // (sinx, 2sint, xlnx: a function and what is run on after it, NG-837)
  const [from, at] = runOn(w);
  if (at && !isUnit(w) && Array.from(w.slice(at)).every((c) => c === v || 'xyzπ0123456789'.includes(c))) return Array.from(w).flatMap((c, i) => (c === v && (i < from || i >= at) ? [i] : []));
  const n = lettersBefore(w, after, (c) => c === v), p = n ? w.slice(0, n) : w;
  // (x1, x_2: names of their own; ym with the variable m is y times m; four letters or more: a word)
  if (/[^\p{L}]/u.test(p) || (p !== v && (CONSTANT.test(p) || (UNITS.has(p) || (isUnit(p) && !(/^[yz]/.test(p) && p.slice(1) === v)))))) return [];
  if (p.length > 3 && !Array.from(p).every((c) => c === v || 'xyzπei'.includes(c))) return [];
  return Array.from(p).flatMap((c, i) => (c === v ? [i] : []));
}
const ownName = given;
/** The places in the word w (as it is typed, letters run on) of the one-letter names, each a factor: xy with x and y, ax with a, 2sinθ's θ. All of w names: their product, but not
 * where it is the unit of a number (value: 3 ma). The one way in for who puts values in for names in a text of one's own: the notes and the sliders (NG-836, NG-839). */
export function namesIn(w: string, names: readonly string[], after = '', value = false): readonly { readonly at: number; readonly name: string }[] {
  const l = Array.from(w), one = names.filter((n) => Array.from(n).length === 1);
  if (l.length > 1 && !value && !isFunction(w) && !given(w) && l.every((c) => one.includes(c))) return l.map((name, at) => ({ at, name }));
  return one.flatMap((name) => inWord(w, name, after).map((at) => ({ at, name }))).sort((p, q) => p.at - q.at);
}
/** Every place of s where v (a letter, or a longer name: rate, x_1) is the variable; not in a text, a unit (lx) or a function's name (exp). */
export function placesOf(s: string, v: string): Place[] {
  const t = String(s == null ? '' : s), out: Place[] = [];
  if (!v || !t.includes(v)) return out;
  for (const k of scan(t)) {
    let a = k.a, w = t.slice(a, k.b);
    // (an answer of the engine has 't' for \t; x, y and z are never written so: "x" is a text)
    if (k.k === 'text' && w.slice(1, -1) === v && !'xyz'.includes(v)) out.push({ a, b: k.b, unknown: true, word: false });
    if (k.k !== 'name') continue;
    if (t[a - 1] === '\\') {
      if (w === v || (v.length === 1 && w[0] === v && !/[\p{N}_]/u.test(w[1]))) out.push({ a: a - 1, b: a + v.length, unknown: true, word: false });
      if (w === v) continue;
      a++; w = w.slice(1);
    }
    for (const i of v.length === 1 ? inWord(w, v, t[k.b] || '') : w === v && t[k.b] !== '(' ? [0] : []) out.push({ a: a + i, b: a + i + v.length, unknown: false, word: a + i > k.a });
  }
  return out;
}
/** Is v a variable of s? */
export const uses = (s: string, v: string): boolean => placesOf(s, v).length > 0;
// does a function's name end t: sin, xln
const ended = (t: string): boolean => { const w = (/\p{L}*$/u.exec(t) || [''])[0]; return isBare(w) || lettersBefore(w, '') > 0; };
/** s with by[v] in every place of each variable v of by: at once, so that what is put in is not read again. */
export function putAll(s: string, by: Readonly<Record<string, string>>): string {
  const t = String(s == null ? '' : s), all = Object.keys(by).flatMap((v) => placesOf(t, v).map((p) => ({ p, to: by[v] }))).sort((q, r) => q.p.a - r.p.a);
  let out = '', at = 0;
  // (brackets after a letter are a product: πx is π × (…), not a function π(…))
  for (const { p, to } of all) { out += t.slice(at, p.a) + (p.word && to[0] === '(' && !ended(t.slice(0, p.a)) ? ' × ' : '') + to; at = p.b; }
  return out + t.slice(at);
}
export const put = (s: string, v: string, by: string): string => putAll(s, { [v]: by });
/** r(θ) of a polar line with θ as \t, the unknown t: kθ is k times t, not kt, the kilotonne. (NG-241) Until 2.2.1 it went as " t " with its spaces, and a space parts what
 * is written together: r = sin 2θ was sin(2) × θ, a spiral, and 1/2θ was θ/2; y = sin 2x never was. The space after it stays before a letter, a digit or a bracket: sinθcosθ
 * is sin(θ) × cos(θ), as in 2.2.0, not sin(θ × cos(θ)), and \to would be →. */
export const angleAsT = (s: string): string => s.replace(/\\?(?:θ|theta)(?=([\p{L}\d_(])?)/gu, (_all, next?: string) => '\\t' + (next ? ' ' : ''));
/** The variable v (t, the parameter of a line; a unit for the engine) as the engine's x: \x beside a letter or a digit after it, so that it stays apart from them (a\t is
 * a times x, not ax; NG-241). */
export const asX = (s: string, v: string): string => put(s, v, '\\x').replace(/(?<!\p{L}[\p{N}_]*)\\x(?![\p{L}\p{N}_])/gu, 'x');

/** Where each function has its variables among its arguments (the engine's order). The first is the variable of the expression, the first argument; a function with more
 *  than one, or with others than the first to work out (a loop), has them in all its arguments (WHOLE). Kept to the engine's data by tests/refactor/vars-names-221.cjs. */
export const VARIABLE_AT: Readonly<Record<string, readonly number[]>> = Object.freeze({ diff: [1], integrate: [3], sum: [3], product: [3], limit: [2], solve: [1], extremum: [1], newtonsolve: [2], secantsolve: [3], romberg: [5], montecarlo: [4],
  taylor: [1], genvector: [4], coeff: [2], lcoeff: [1], tcoeff: [1], degree: [1], ldegree: [1], punit: [1], primpart: [1], pcontent: [1], bernoulli: [1], elasticity: [2], replace: [1], solve2: [2, 3], multisolve: [1], multilimit: [1],
  select: [2], find: [2], foreach: [3, 4], for: [1, 6], while: [3], process: [1, 3, 4], processm: [1, 3, 4, 5], csum: [4, 5, 7, 8], entrywise: [2, 4, 6] });
/** The other names they have, the engine's and those QCalc reads (lim, ∂, ∏); the page and Giac are given the first one. A name of letters is also read in capitals, as
 * the engine does (Integrate). The one table of them: tree.ts takes it into the names it writes another way (NG-130: lim was in that table alone, so lim(k₂, 4, k₂) did not
 * know its variable). */
export const OTHER_NAME: Readonly<Record<string, string>> = Object.freeze({ integral: 'integrate', '∫': 'integrate', derivative: 'diff', '∂': 'diff', lim: 'limit', 'Σ': 'sum', '∑': 'sum', 'Π': 'product', '∏': 'product' });
export const WHOLE: ReadonlySet<string> = Object.freeze(new Set(['bernoulli', 'solve2', 'multisolve', 'multilimit', 'select', 'find', 'foreach', 'for', 'while', 'process', 'processm', 'csum', 'entrywise']));
// the limits: the two or the one it has before the variable, which people write after it
export const LIMITS: Readonly<Record<string, number>> = Object.freeze({ integrate: 2, sum: 2, product: 2, limit: 1 });
/** The function of VARIABLE_AT that a word names, by another name or in capitals too; '' for none. */
export const nameOf = (w: string): string => { const l = /^[a-z0-9]+$/i.test(w) ? w.toLowerCase() : w; return OTHER_NAME[l] || (l in VARIABLE_AT ? l : ''); };

/** The names that an expression decides itself, for all of it: those that where gives a value (rate rate where rate = 1.2) and those that stand where a function has
 * its variable (diff(x₁², x₁), integrate(2rate, rate), solve(…, [a₁, a₂])). They are read before the names of the engine (NG-92, NG-93). */
export function decidedNames(s: string, S = scan(s)): readonly string[] {
  const out = new Set<string>(), L = S.filter((t) => t.k !== 'space'), text = (i: number): string => (L[i] ? s.slice(L[i].a, L[i].b) : '');
  const isName = (i: number): boolean => !!L[i] && L[i].k === 'name' && /^\p{L}/u.test(text(i));
  const call = (w: string): string => { if (nameOf(w)) return nameOf(w); for (let j = 1; j < Math.min(w.length, 24); j++) if (nameOf(w.slice(j))) return nameOf(w.slice(j)); return ''; };
  // args: of each value the names it is (a name alone, or a list of them), null: something else
  type Frame = { f: string; args: (string[] | null)[]; now: string[] | null; any: boolean; list: boolean };
  const open: Frame[] = [], frame = (f: string, list: boolean): Frame => ({ f, args: [], now: [], any: false, list });
  const end = (q: Frame): void => { q.args.push(q.any ? q.now : null); q.now = []; q.any = false; };
  const shut = (q: Frame): void => {
    end(q);
    const up = open[open.length - 1];
    if (q.list) { if (up) { up.now = !up.any && q.args.every((x) => x !== null) ? q.args.flatMap((x) => x!) : null; up.any = true; } return; }
    if (up) { up.now = null; up.any = true; }
    const at = VARIABLE_AT[q.f], n = LIMITS[q.f], c = q.args.length;
    if (at) q.args.forEach((x, i) => { if (x && (at.includes(i) || (i === 1 && ((n !== undefined && c >= n + 2) || (q.f === 'integrate' && c === 2))))) x.forEach((v) => out.add(v)); });
  };
  let where = false;
  // (rate = 3, max = 5: a variable with the name of a function of the engine, not a function without values, NG-210; Area = 4 too, NG-320)
  // (in brackets the same: (lg = 0) xor 1, as lg = 0 xor 1 is written back, NG-823)
  const f = L.findIndex((t, i) => text(i) !== '(');
  if (isName(f) && [text(f), text(f).toLowerCase()].some((w) => isBare(w) || isOther(w)) && text(f + 1) === '=' && text(f + 2) !== '=') out.add(text(f)); // (max := 3 is a definition, read before it comes here)
  for (let i = 0; i < L.length; i++) {
    const v = text(i), q = open[open.length - 1];
    if (v === 'where') where = true;
    if (where && isName(i) && text(i + 1) === '=' && /^(?:where|and|,|\\)$/.test(text(i - 1))) out.add(v);
    if (v === '(' || v === '[' || v === '{') { open.push(frame(v === '(' ? call(text(i - 1)) : '', v !== '(')); continue; }
    if (!q) continue;
    if (v === ')' || v === ']' || v === '}') { open.pop(); shut(q); } else if (v === ',' || v === ';') end(q);
    else if (v !== '\\') { if (q.any || !isName(i)) q.now = null; else q.now = [v]; q.any = true; }
  }
  while (open.length) shut(open.pop()!);
  if (text(0).length > 1 && Array.from(text(0)).every((c) => out.has(c)) && !L.some((_, i) => i > 1 && text(i) === text(0) && text(i + 1) === '=')) out.delete(text(0)); // (pV = nRT where p = 1, V = 2 …: p · V, not the name pv, NG-548)
  return Array.from(out).filter((v) => !/^(?:e|i|pi|π|inf|infinity|undefined|true|false|ans\d?|where|and)$/.test(v));
}
// f(p) := 2p + p!: the engine keeps its own functions in \x, \y, \z, and puts them only where it reads the argument as something it knows: p, 2q, 3k² were left out
// or taken as 1000 (f(3) = 1). So the arguments, and their places in the body, are written as unknowns. With more than three, the engine's 4th, 5th … are named
// a, b … themselves: such a letter has a _ after it
/** f(p, q) := p² + q as it was typed: { sig: f(p, q), expr: p² + q }; null: no such definition, or one with ans in it (its value is of then). */
export function definitionOf(s: string): { sig: string; expr: string } | null {
  const h = headOf(s);
  return h && h.args !== null && h.sign === ':=' && !/(?<![\p{L}\p{N}_])ans\d?(?![\p{L}\p{N}_])/u.test(h.body) ? { sig: (h.name + '(' + h.args).replace(/\\|["'\s]/g, '').replace(/[,;]/g, ', ') + ')', expr: h.body.trim() } : null;
}
/** The name and the arguments, and the expression, of a function as the engine writes them, as they were typed: q("rate", \p), 'p'² → q(rate, p), p². */
export function definitionTyped(sig: string, expr: string): { sig: string; expr: string } {
  const names = argsOf(inBrackets(sig)).map((a) => a.replace(/^(?:\\|["'])|["']$/g, '')), typed = (n: string): string => n.replace(/^([a-w])_$/, '$1');
  return { sig: sig.replace(/\\(?=\p{L})|["']/gu, '').replace(/(?<![\p{L}\p{N}_])([a-w])_(?![\p{L}\p{N}_])/gu, '$1'), expr: scan(expr).map((k) => { const w = expr.slice(k.a, k.b), n = k.k === 'text' ? w.slice(1, -1) : ''; return n && names.includes(n) ? typed(n) : w; }).join('') };
}
/** ((2.2.2, NG-439) ansπ, ansα: ans times it for the engine, one word here: written apart, but for a name of the user's (mine) and in a text. */
export function ansApart(s: string, mine: (w: string) => boolean): string {
  return scan(s).map((k) => { const w = s.slice(k.a, k.b); return k.k === 'name' && /^[πθ]?ans[1-5]?[^\x00-\x7f]/.test(w) && !mine(w) ? w.replace(/ans[1-5]?/, ' $& ').trim() : w; }).join('');
}
/** The units s with names of the user's in them, so that they are units by themselves: km/L with a variable L is km/daL (a prefix makes it no name of the user's: the quantity is the same). null: such a name takes none (mi). */
export function notMine(s: string): string | null {
  let all = true;
  const t = scan(s).map((k) => { const w = s.slice(k.a, k.b); if (k.k !== 'name' || !own(w)) return w; if (!isUnit('da' + w) || own('da' + w)) all = false; return 'da' + w; }).join('');
  return all ? t : null;
}
/** Is every name of the user's in the units s one that the engine has under another name (ft: ft__v)? Then s is units as it stands there. false: no such name in s, or one made before 2.3.1 (USD) that hides the unit. */
export function standsApart(s: string): boolean {
  const mine = scan(s).filter((k) => k.k === 'name').map((k) => s.slice(k.a, k.b)).filter(own);
  return mine.length > 0 && mine.every((w) => engineName(w) !== w);
}
/** name := body and name = body ('' for no name alone on the left); kept: the engine keeps the value by itself (name = …, with no := or save in it). */
export function nameAndBody(s: string): { name: string; body: string; kept: boolean; saves: boolean } {
  const h = headOf(s), m = h && h.args === null && !h.body.startsWith('=') ? h : null, body = m ? m.body.trimStart() : '', saves = /:=|save\s*\(/.test(body);
  return { name: m ? m.name : '', body, kept: !!m && m.sign === '=' && !saves, saves };
}
type Call = { readonly at: number; readonly name: string; readonly typed: string; readonly open: number; close: number; readonly cuts: number[]; readonly inside: Call[]; now: string };

/** A letter read as something of the engine's, not as a letter: the unit (a: the are), the constant (c: the speed of light) or the prefix (the k of 2k: 1000). */
export type LetterRead = { readonly c: string; readonly as: 'unit' | 'constant' | 'prefix' };
/** The letters alone that the engine (5.13.2) reads so; a k or an M only right after a number. Kept to its data by tests/refactor/vars-names-221.cjs. */
export const LETTERS: Readonly<Record<LetterRead['as'], string>> = Object.freeze({ unit: 'abdghlmostuABCDFHJKLNPRSTUVWΩ', constant: 'cG', prefix: 'kM' });
/** What people take a name for before they give it a value of their own: c the speed of light, m the metre, km; '' for what nobody has in mind (x and n, which are unknowns of the engine, a the are, b the barn) and for
 * the other constants (phi). (2.6.0, L02: after x = 5 "a global unit or variable was deactivated" was said, and after c = 5 nothing) */
export const meantBefore = (n: string): 'unit' | 'constant' | '' => (Array.from(n).length === 1 ? LETTERS.constant.includes(n) ? 'constant' : 'mgshtlLAKNJWVCFTHΩ'.includes(n) ? 'unit' : '' : isEngineUnit(n) ? 'unit' : '');
// ---- the units in the values that where gives (NG-549)
const ONE_UNIT = /^[gmstLJWVNACKFHTSBdabhlΩ]$/, UNIT_POWER = '(?:\\^(?:[+\\-−]?\\d+|\\([^()]*\\))|[⁰¹²³⁴-⁹⁻]+)?';
const RUN = new RegExp('(?<![\\p{L}\\p{N}_])[\\d.,½⅓¼¾⁰¹²³⁴-⁹]*[\\d½⅓¼¾⁰¹²³⁴-⁹](?:[eEᴇ][+\\-−]?\\d+)?([ \\u00a0]*)(\\p{L}+' + UNIT_POWER + '(?:(?:[ \\u00a0]*[/÷·⋅][ \\u00a0]*|[ \\u00a0]+)\\p{L}+' + UNIT_POWER + ')*)', 'gu');
/**
 * Where the units stand in the values of a where: 1/2 m v² where m = 2 kg and v = 3 m/s has the metre there, not the m of 2 kg; V = 12 V the volt. A name right
 * after a number, and those that go on with it (/ · and a space, not ×). 2a and 2a/b,
 * nothing between, of letters that are all given plain numbers, stay their product, and 2a and 3t whatever a and t are: with h = 3m and m = 2 kg it is 3 metres, with V = 2a and a = 3 cm it is twice a.
 * names: the letters given a value.
 */
export function unitsOfValues(s: string, names: readonly string[]): ReadonlySet<number> {
  const out = new Set<number>(), w = /(?<![\p{L}\p{N}_])where(?![\p{L}\p{N}_])/u.exec(s);
  if (!w) return out;
  const heads = Array.from(s.slice(w.index).matchAll(/(?:where|and|,)[ \u00a0]*(\\?)(\p{L}[\p{L}\p{N}_]*)[ \u00a0]*=(?!=)/gu)).map((m) => ({ slash: !!m[1], name: m[2], a: w.index + m.index!, b: w.index + m.index! + m[0].length }));
  const slashed = heads.some((h) => h.slash);
  type Run = { readonly of: string; readonly at: readonly { readonly w: string; readonly a: number }[]; readonly tight: boolean };
  const runs: Run[] = [], measured = new Set<string>(), given = (u: string): boolean => Array.from(u).every((c) => names.includes(c));
  heads.forEach((h, i) => {
    const end = i + 1 < heads.length ? heads[i + 1].a : s.length;
    // (\q where \q = (2*cm) and \c = 1 and \m = 3, as the engine writes it: the unknowns have their \, so cm is the centimetre there, NG-568)
    if (slashed) for (const u of s.slice(h.b, end).matchAll(/(?<![\\\p{L}\p{N}_])\p{L}+(?![\p{L}\p{N}_]|\s*\()/gu)) if (!'xyz'.includes(u[0]) && !ownName(u[0]) && (ONE_UNIT.test(u[0]) || isUnit(u[0]))) { out.add(h.b + u.index!); measured.add(h.name); }
    for (const m of s.slice(h.b, end).matchAll(RUN)) {
      const from = h.b + m.index! + m[0].length - m[2].length, at: { w: string; a: number }[] = [];
      for (const u of m[2].matchAll(/\p{L}+/gu)) { if ('xyz'.includes(u[0]) || ownName(u[0]) || !(ONE_UNIT.test(u[0]) || isUnit(u[0]))) break; at.push({ w: u[0], a: from + u.index! }); }
      if (!at.length) continue;
      const r: Run = { of: h.name, at, tight: m[1] === '' };
      if (at.some((u) => !given(u.w) || (h.name.length === 1 && u.w.includes(h.name))) || (!r.tight && !/^[ab]$/.test(at[0].w))) { at.forEach((u) => out.add(u.a)); measured.add(h.name); } else runs.push(r);
    }
  });
  for (const r of runs) if (!r.at.some((u) => /[abdhtl]$/.test(u.w)) && r.at.some((u) => Array.from(u.w).some((c) => measured.has(c)))) r.at.forEach((u) => out.add(u.a));
  return out;
}
// ---- a variable with the name of a unit or a constant (NG-844)
// The engine puts a unit out of use while a variable has its name, and with it whatever is written in it: after m := 5 kg, m c² was 11.23 TN·g²/pm (the c of the engine is 299792458 m/s),
// after m = 3, 5 cm was 13.49 GHz, 5 km refused, 7 Da a ninth, 1 inch to cm wrong. So such a variable has a name of its own there, m__v, and the unit stays. Only here, in write.ts, which
// writes the names, and in the bridge, which reads them back, is that name known
const AS = '__v', LONG_NAME: Readonly<Record<string, string>> = Object.freeze({ a: 'ares', b: 'barn', d: 'day', g: 'gram', h: 'hour', l: 'liter', m: 'meter', o: 'byte', s: 'second', t: 'tonne', u: 'dalton', A: 'ampere', B: 'byte', C: 'coulomb', D: 'debye', F: 'farad', H: 'henry', J: 'joule',
  K: 'kelvin', L: 'liter', N: 'newton', P: 'poise', R: 'roentgen', S: 'siemens', T: 'tesla', U: 'RackUnit', V: 'volt', W: 'watt', Ω: 'ohm' });
const LONG_PREFIX: Readonly<Record<string, string>> = Object.freeze({ Q: 'quetta', R: 'ronna', Y: 'yotta', Z: 'zetta', E: 'exa', P: 'peta', T: 'tera', G: 'giga', M: 'mega', k: 'kilo', h: 'hecto', da: 'deca', d: 'deci', c: 'centi', m: 'milli', μ: 'micro', µ: 'micro', u: 'micro', n: 'nano', p: 'pico', f: 'femto', a: 'atto', z: 'zepto', y: 'yocto', r: 'ronto', q: 'quecto' });
// (names of two letters or more that are no prefix and a unit: ft is no femtotonne)
const LONG_WHOLE: Readonly<Record<string, string>> = Object.freeze({ gr: 'grain', dz: 'dozen', ft: 'foot', in: 'inch', yd: 'yard', mi: 'mile', lb: 'pound', oz: 'ounce', ch: 'chain', ha: 'hectare', min: 'minute', cd: 'candela', Pa: 'pascal', Hz: 'hertz', Wb: 'weber', Gy: 'gray', mol: 'mole', rad: 'radian', deg: 'degree', cal: 'calorie' });
export const longOf = (w: string): string => {
  const last = Array.from(w).pop() || '', pre = w.slice(0, w.length - last.length), long = LONG_NAME[last];
  return LONG_WHOLE[w] || (!long || SHORT.has(w) || (pre && !LONG_PREFIX[pre]) ? w : (LONG_PREFIX[pre] || '') + long);
};
// (SHORT: also the letters that are not a to z, Ω, Å, ℓ, whose variable took ohm and liter away, NG-443)
// (2.3.1: whatever may stand after "to" as a unit, the money, a unit with its prefix and US_gal too: with USD := 3 the engine gave ¥5950 USD for 100 EUR to USD, with dm := 7 3 m/h to dm/h in dm × m)
// (the short names, the long ones and COMPOSITE are in isEngineUnit)
const taken = (n: string): boolean => (Array.from(n).length === 1 ? LETTERS.unit.includes(n) || LETTERS.constant.includes(n) || SHORT.has(n) || n === 'α' : isConstant(n) || isEngineUnit(n) || isLined(n) || anyCase(n) || isCode(n));
/** The name of the user's variable n in the engine: the one it has there, or for a new one n, and n__v where n is a unit or a constant. */
export const engineName = (n: string): string => ownAs(n) || (taken(n) ? n + AS : n);
/** Two units in one word: kWh, mAh. */
export const isPair = (w: string): boolean => /^[kMGTmµμ]?(?:Wh|VA|Ah|VAr)$/.test(w);
/** A word that is a unit of the engine as it stands, whatever letters are the user's: beside isUnit the money (PLN), the units made of others (ksi, mpg), those of two and three letters that isUnit
 * leaves to the variables of a call (nat), KiB. NG-362: with L := 3, 5 PLN was 5 P · 3 · N, without a word. */
export const isEngineUnit = (w: string): boolean => { const l = w.toLowerCase(); return isUnit(w) || isPair(w) || FIXED.has(w) || SHORT.has(w) || LONG.has(l) || MONEY.has(l) || /^[KMGTPEZY]i(?:B|bit)$/.test(w); };
// (and its values with a name: 5 tau with t := 2 was 5 t · a · u, phi with h := 4 p · h · i)
const VALUES = /^(?:alpha|avogadro|conductance_quantum|crore|dz|googol|gro(?:ss)?|lakh|no|now|pcm|phi|planck|rho|score|standard_gravity(?:_unit)?|thousand|tomorrow|uptime|yes)$/;
export const isValueName = (w: string): boolean => VALUES.test(w);
/** A word that the engine has a unit or a value under, as it stands: it is not taken apart into the user's letters, nor into one and a function (5 are with a := 5 was a and re, NG-367). */
export const isEngineWord = (w: string): boolean => isEngineUnit(w) || isConstant(w) || isValueName(w);
const everyOwn = (w: string): boolean => Array.from(w).every(given);
/** An expression of numbers, + − × ÷ ^ ( ) and units of the engine that are always the same: no money, no name of the user's (2^100000, 3^200000 m). Worked out again at any time it has the same value (2.6.0, L01: a
 * line with a unit whose exact answer is too long to keep could not be used as #n). */
export const neverChanges = (s: string): boolean => /^[0-9.+−*/×÷^()\s-]+$/.test(scan(s).reduceRight((t, k) => {
  const w = s.slice(k.a, k.b), unit = k.k === 'name' && (Array.from(w).length === 1 ? LETTERS.unit.includes(w) : isEngineUnit(w)) && !MONEY.has(w.toLowerCase()) && !isCode(w) && !given(w) && !everyOwn(w);
  return unit || k.k === 'num' ? t.slice(0, k.a) + '1' + t.slice(k.b) : t;
}, s));
/** An answer of the engine to be read again (its input): the user's names as typed, m__v is m, and its units, where a variable of the user's has the same name, by their long names: 5 m with m = 3 is five metres, 5 meter. */
// (2.3.1, NG-196: signs of the engine that are read otherwise when they are typed, 200 ma is milliares there, and 200 mA to the one who types it; 5 mb are millibarns, and asked: MB or Mbit; 5 ch are chains and 5 gr grains, and asked: PS, g; zg is a zeptogram, and z × g for the reader; qm is a quectometre, and a square metre to a German: 1/c × 1 C D × 3 was C²·m², U-22)
const READ_OTHERWISE = /^(?:ch|gr|ma|mh|ah|uh|pa|qm|qt|hs|Th|Md|EL|[mkMGdr]b|[yz][A-Za-zΩ])$/, OTHERWISE = /(?<![\p{L}\p{N}_])(?:ch|gr|ma|mh|ah|uh|pa|qm|qt|hs|Th|Md|EL|[mkMGdr]b|[yz][A-Za-zΩ])(?![\p{L}\p{Nd}_])/u;
// (the long name given too, byte := 5 or m := 3 and meter := 2: the engine has it with an s as well, 10584000 bytes; until 2.5.0 #n of 10584000 byte was 10584000 × 5, ChatGPT 12-30)
// (and that one too, m, meter and meters all the user's: the other spelling, metre, or else a thousandth of the kilometer; 2.6.0, L06: #n of 5 m was 5 × meter)
const apart = (l: string): string => {
  if (l.length < 3 || !given(l)) return l;
  const british = l.replace(/(met|lit)er$/, '$1re'), free = (n: string): boolean => !given(n) && isEngineUnit(n), names = [l === 'foot' ? 'feet' : l === 'inch' ? 'inches' : l + 's', british, british + 's', ...(l === 'hour' ? ['hr', 'hrs'] : [])], one = names.find(free);
  const by = one ? undefined : ([['kilo', '/1000'], ['mega', '/1000000'], ['milli', '*1000'], ['giga', '/1000000000']] as const).find(([p]) => free(p + l));
  return one || (by ? '(' + by[0] + l + by[1] + ')' : l);
};
export function unitsKept(s: string): string {
  if (!s.includes(AS) && !OTHERWISE.test(s) && !Array.from(givenNames()).some((n) => taken(n) || isEngineUnit(n))) return s;
  return scan(s).map((k) => {
    const w = s.slice(k.a, k.b);
    if (k.k === 'name' && w.endsWith(AS)) return given(w.slice(0, -AS.length)) ? w.slice(0, -AS.length) : w; // (gone since: said, not read as the unit)
    return k.k !== 'name' || s[k.a - 1] === '\\' || !(given(w) || everyOwn(w) || READ_OTHERWISE.test(w)) ? w : apart(longOf(w));
  }).join('');
}
/** Is there a name of the user's in a unit that unitsKept could not write another way (mi := 11, and miles per hour)? */
export const unitTaken = (s: string): boolean => scan(s).some((k) => k.k === 'name' && given(s.slice(k.a, k.b)));
/** G and c of a formula of the page: the engine's constants, whatever the user has given. */
export const constantsKept = (s: string): string => scan(s).reduceRight((t, k) => { const w = s.slice(k.a, k.b); return (w === 'G' || w === 'c') && given(w) && s[k.a - 1] !== '{' ? t.slice(0, k.a) + (w === 'G' ? 'newtonian_constant' : 'speed_of_light') + t.slice(k.b) : t; }, s);
/** A value typed in a box of a tool that takes quantities: a unit beside its number is the unit, whatever names are the user's (500 g with g := 9.8, 3 m/s with m and s given); a name alone is the user's. */
export function unitsBeside(s: string): string {
  let on = false, out = '', from = 0;
  for (const k of scan(s)) {
    const w = s.slice(k.a, k.b);
    if (k.k === 'name') { out += s.slice(from, k.a) + (on && (given(w) || everyOwn(w)) ? longOf(w) : w); from = k.b; }
    on = k.k === 'num' || (on && (k.k === 'name' || w === '/' || w === '^' || !w.trim()));
  }
  return out + s.slice(from);
}
/** A text of the engine with the user's names as they were typed: m__v is m, t__v² is t² and 7.0t__v 7.0t (t := 12±1, then t·t, was shown "t__v² ≈ 144±24", ER-10). */
export const ownTyped = (s: string): string => (s.includes(AS) ? s.replace(/(?<![\p{L}_])([\p{L}_][\p{L}\p{N}_]*?)__v(?![\p{L}\p{Nd}_])/gu, '$1') : s);
/** The same for a definition, to be read again: its units kept apart from the names (2 m__v + 5 m: 2 m + 5 meter). names: those that the engine has under another name. */
export function definitionRead(s: string, names: ReadonlySet<string>): string {
  if (!names.size) return s;
  return scan(s).map((k) => { const w = s.slice(k.a, k.b); return k.k !== 'name' || s[k.a - 1] === '\\' ? w : w.endsWith(AS) ? w.slice(0, -AS.length) : names.has(w) && LONG_NAME[w] ? LONG_NAME[w] : w; }).join('');
}
/** ((2.3.1, MG-3) t as a function of x, for a graph, a table or a definition: 2 x 3 is 6x there, not the 2 × 3 of two amounts (phrases.ts). */
export const functionOfX = (t: string): string => t.replace(/(?<=[\p{L}\p{N})²³°%]) x (?=[\d(.√∛π])/gu, ' × x × ');
/** What a line f(x) = … gives when it is a definition: the line with := for = (text), f, whether f is a function of the user's already (known: it may be an equation then), and whether it has one
 * value whatever x is (constant: f(x) = 5), which could be read as an equation too: the page says how it was read. */
export type FunctionLine = { readonly text: string; readonly name: string; readonly known: boolean; readonly constant: boolean };
/**
 * f(x) = x² + 1 as a line that defines f, as it is written in a textbook; null for what stays an equation: a function there is (sin(x) = 1), or one with a factor or its base before the bracket
 * (xln(x) = 2, log3(x) = 2), a variable of the user's (a(x) = 6 is a × x), x, y, z, e, i, π and ans, what is in the brackets not a letter or a name each once, a right side with f itself, with
 * another = < > or a "where". (2.5.0)
 * f(x) = 5 gives f one value (2.6.0), where there is no f yet, or one that is such a value itself (f(x) = 6 after it has no x to be solved for). It stays an equation with an f of x (solved for
 * x), and where the word has a meaning of its own: km(x) = 10, percent(x) = 5, xy(x) = 5, ab(x) = 6 with a and b given; and with no value on the right (f(x) = y, f(a) = b).
 */
export function functionLine(s: string): FunctionLine | null {
  const h = headOf(s), l = h && h.sign === '=' && h.args !== null ? argsOf(h.args) : [];
  if (!h || !l.length || !l.every((v, i) => isTypedName(v) && l.indexOf(v) === i && !isBuiltIn(v))) return null;
  if (isBuiltIn(h.name) || /^[xyz]$/.test(h.name) || own(h.name) || withFunction(h.name) || /[=<>≤≥≠:]|(?<!\p{L})where(?!\p{L})/u.test(h.body) || nameWords(h.body.replace(PER_UNIT, '$1')).includes(h.name)) return null;
  const constant = !l.some((v) => uses(h.body, v)), known = ownFunction(h.name);
  if (constant && (l.includes(h.name) || hasMeaning(h.name) || !isValue(h.body) || (known && !isConstantFunction(h.name)))) return null;
  return { text: h.head.slice(0, -1) + ':=' + h.body, name: h.name, known, constant };
}
// (the s of m/s, of 9.8 m/s², is the second, not the function of s(t) = 3 m + 2 m/s × t, which was "false")
const PER_UNIT = /((?<![\p{L}\p{N}_])(?:km|cm|mm|m|rad|L|mL|g|kg|J|kJ|W|N|V|A|C|Mbit|MB|GB|bit)²?[/·⋅] ?)(?:s|h|min|m|K|L|g|kg)(?![\p{L}\p{N}_(])[²³]?/gu;
/** Has the function n of the user's one value, whatever it is given (f(x) := 5)? */
export const isConstantFunction = (n: string): boolean => { const b = bodyOf(n); return !!b && !b.params.some((v) => uses(b.expr, v)); };
// xln, nsin, pisin: factors and a function; log3, ln₂, sin2: a function and a number (an equation with x on the right as well: xln(x) = x + 1 made a function xln, until 2.5.1)
// (log_3(x) = 2, log_e(x) = 2: a logarithm with its base, as the tree reads it. Of f(x) = 5 they were functions with one value, and log_3(27) was 2)
const withFunction = (w: string): boolean => { if (/^log_/.test(w)) return true; let e = w.length; while (e && /[\d₀-₉]/.test(w[e - 1]!)) e--; const k = valuesThen(w) || lettersBefore(w, '('), f = w.slice(0, e); return (k > 0 && isBare(w.slice(k))) || (f !== w && isBare(f.toLowerCase())); };
// a word with a meaning of its own before a bracket: a unit or a value of two letters or more, x, y and z run on, the user's own letters, half and twice
const hasMeaning = (w: string): boolean => Array.from(w).length > 1 && (isEngineWord(w) || unitOf(w) !== '' || /^[xyz]+$|^(?:half|twice|double|thrice|triple|quarter|sqr|percent|permille|hundred|thousand|million|billion|trillion)$/i.test(w) || everyOwn(w));
// a right side that has a value: a number, #3, ans, π or a name of the user's in it, and no unknown of its own
const isValue = (s: string): boolean => !['x', 'y', 'z'].some((v) => uses(s, v)) && !/(?<!\p{L})(?:or|and)(?!\p{L})/u.test(s) && scan(s).some((k) => { const w = s.slice(k.a, k.b); return k.k === 'num' || (k.k === 'name' ? given(w) || ownFunction(w) || CONSTANT.test(w) || isConstant(w) : w.startsWith('#')); });
/** ((2.6.0, FD-E6) the text of a function as the engine is given it, a number of more than 9,000 digits as the sum of its parts: the engine keeps a function as a text, and writes one of more than
 * 10,000 digits with some 45 of them: h(x) := 1234567890… (12,000 digits), and h(1) mod 1000007 was 242791, not 679112. */
export function digitsKept(s: string): string {
  const most = 9000;
  return s.length <= most ? s : scan(s).reduceRight((t, k) => {
    const m = k.k === 'num' && k.b - k.a > most ? /^(\d*)(?:\.(\d*))?(?:[eE]([+−-]?\d+))?$/.exec(s.slice(k.a, k.b)) : null, d = m ? m[1] + (m[2] || '') : '', parts: string[] = [];
    for (let to = d.length; to > 0; to -= most) parts.unshift(d.slice(Math.max(0, to - most), to) + (to < d.length ? '*10^' + (d.length - to) : ''));
    return m ? t.slice(0, k.a) + '((' + parts.join('+') + ')' + (m[2] ? '/10^' + m[2].length : '') + (m[3] ? '*10^(' + m[3] + ')' : '') + ')' + t.slice(k.b) : t;
  }, s);
}
// (as the reader takes the name: Cos(x) = x, SIN(x) = x and Γ(x) = x are equations, as cos(x) = x is, ChatGPT 12-30)
const isBuiltIn = (w: string): boolean => /^(?:e|i|π|pi|ans\d?|[ΓℜℑΣΠ]|nCr|nPr)$/.test(w) || /^(?:lim|choose)$/i.test(w) || isConstant(w) || SPELT.has(w.toLowerCase()) || (Array.from(w).length > 1 ? [w, w.toLowerCase()] : [w]).some((x) => isFunction(x) || CALL_NAMES.includes(x) || REST_NAMES.includes(x));
