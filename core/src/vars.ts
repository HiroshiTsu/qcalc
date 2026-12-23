// QCalc core: the variable of an expression, in one place (2.2.1, refactor/calculus-sweep-221): where a letter or a name stands in it as the variable (2x, x²,
// x²y, πt, xln x, |x|, \t), and which argument of integrate, sum, limit … is the variable. Until then eight places of the page asked patterns of their own, each
// wrong for some form, and the engine was sent the variable as the lower limit: integrate(2x, x) = −∞, integrate(x², x) = +∞, without a word.
// tests/refactor/vars-221.cjs has every function and form; core/tools/ratchet.mjs (varRegex) stops a pattern for it anywhere else.
import { scan } from './lex.ts';
import { closeOf, givenNames } from './symbols.ts';
import { BARE_NAMES, OTHER_NAMES, INFIX_NAMES, isBare, isOther } from './functions.ts';

/** A place of the variable: [a, b), with its \ or its quotes, and whether it is written as an unknown there (\t, 't'); word: letters before it in the same word. */
export type Place = { readonly a: number; readonly b: number; readonly unknown: boolean; readonly word: boolean };

const NAMES = [...BARE_NAMES, ...OTHER_NAMES].sort((a, b) => b.length - a.length), INFIX: ReadonlySet<string> = new Set(INFIX_NAMES);
// the units of two and three letters (libqalculate 5.13.2), and those of one that a prefix goes before (kg, ft, ms; yL): such a word is the unit
// (and the units and the constant whose names begin with that of a function, sec, arcsec: 2 seconds was 2/cos(onds), NG-96)
const UNITS: ReadonlySet<string> = new Set(('Ba Bq Ci Da EB GB Gy Ha Hz MB Mx Np Oe PB PS Pa Rd Ry St Sv TB Wb au bu cL cP cd ch cm dB dL dd dm dr eV fc ft gf gi gr ha hg hp in kB kJ kg km lb li lm lx ly mL mi mm nm oC oF oR oz pc ph pk pt rd sb sr th tr yd'
  + ' atm bar bit btu cal cup deg dyn erg fur gal hph kat kph lbf min mol mph nmi ohm ozf ppm ppb psi rad rem rpm sec tex tsp ton yr day oct'
  + ' second seconds arcsecond arcseconds section sections second_radiation').split(' '));
const PREFIXED = /^(?:da|[QRYZEPTGMkhcdmuμµnpfazyrq])(?:[gmstLJWVNACKFHTSBdab]|eV|Hz|Pa|cd|lm|lx|ly|oz|Bq|Gy|Sv|Wb|mol|bar|bit|cal|rad|dyn|ohm|pc|ha|hp|ft|in|yd)$/;
// (a phone's keyboard begins with a capital: 2 Second, 2 SECOND; the engine does not mind it in a word)
export const isUnit = (w: string): boolean => UNITS.has(w) || PREFIXED.test(w) || (w.length > 5 && w.length < 24 && UNITS.has(w.toLowerCase()));
/** A constant of the engine by its name (a value of its own: [1  euler] has two elements; million, percent, ppm stay with their number, and π, e, i are not here). */
export const isConstant = (w: string): boolean => /^(?:euler|catalan|golden|omega|pythagoras|apery|plastic|tau|(?:deuteron|electron|helion|neutron|proton|tau|muon|triton|alpha_particle)_(?:u|eV|mass)|quark_[a-z]|(?:higgs|[wz])_boson|(?:[a-z]+_)?compton_wavelength(?:_2pi)?|(?:Hz|m|J|K|kg)_to_(?:Hz|m|J|K|kg)|pauli_\d|(?:characteristic_imped|conductance_quant|inverse_conductance_quant)(?:ance|um)|(?:electric|magnetic|newtonian|hartree|gas|atomic_mass|electronvolt)_constant|planck(?:2pi)?|standard_gravity|bohr_(?:magneton|radius)|coulombs_constant|elementary_charge|josephson(?:_conventional)?|magnetic_flux_quantum|nuclear_magneton|klitzing(?:_conventional)?|classical_electron_radius|fermi_coupling|fine_structure|quantum_circulation(?:_2)?|rydberg|thomson_cross_section|weinberg|w_z_ratio|lattice_(?:spacing|parameter)_Si(?:220)?|avogadro|boltzmann|molar_(?:mass|planck)|faraday|(?:first|second)_radiation(?:_sr)?|loschmidt_(?:100|atm)|(?:ideal_gas_molar|sackur_tetrode)(?:_atm)?|stefan|wien_(?:frequency|displacement)|HiggsBoson|FineStructure|FermiCoupling|LatticeParameterSi|SackurTetrode(?:Atm|100))$/.test(w);
const isFunction = (w: string): boolean => isBare(w) || isOther(w) || INFIX.has(w);
const CONSTANT = /^(?:pi|e|i|inf|infinity|undefined|ans\d?|true|false|C|π)$/;
const given = (w: string): boolean => { for (const n of givenNames()) if (n === w) return true; return false; };

// a function's name at the end of w, after letters that are factors (xln of xln x, ysin of ysin(y)): how many letters are before it; 0: none
export function lettersBefore(w: string, after: string): number {
  if (isFunction(w)) return 0;
  const f = NAMES.find((n) => n.length < w.length && w.endsWith(n) && (isBare(n) || after === '('));
  return f && !given(w) ? w.length - f.length : 0;
}
// where v (one letter) stands in the word w as a factor. w: letters; the engine reads a word it does not know as the product of what it knows in it
export function inWord(w: string, v: string, after: string): number[] {
  if (w === v) return [0];
  if (!w.includes(v) || given(w) || isFunction(w)) return [];
  const n = lettersBefore(w, after), p = n ? w.slice(0, n) : w;
  // (x1, x_2: names of their own; ym with the variable m is y times m; four letters or more: a word)
  if (/[^\p{L}]/u.test(p) || (p !== v && (CONSTANT.test(p) || (UNITS.has(p) || (isUnit(p) && !(/^[yz]/.test(p) && p.slice(1) === v)))))) return [];
  if (p.length > 3 && !Array.from(p).every((c) => c === v || 'xyzπei'.includes(c))) return [];
  return Array.from(p).flatMap((c, i) => (c === v ? [i] : []));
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
/** s with by[v] in every place of each variable v of by: at once, so that what is put in is not read again. */
export function putAll(s: string, by: Readonly<Record<string, string>>): string {
  const t = String(s == null ? '' : s), all = Object.keys(by).flatMap((v) => placesOf(t, v).map((p) => ({ p, to: by[v] }))).sort((q, r) => q.p.a - r.p.a);
  let out = '', at = 0;
  // (brackets after a letter are a product: πx is π × (…), not a function π(…))
  for (const { p, to } of all) { out += t.slice(at, p.a) + (p.word && to[0] === '(' ? ' × ' : '') + to; at = p.b; }
  return out + t.slice(at);
}
export const put = (s: string, v: string, by: string): string => putAll(s, { [v]: by });
// how the engine is given the variable v: x, y and z are its unknowns; \t (t alone is the tonne); a longer name in quotes
const unknown = (v: string): string => (v.length > 1 ? '"' + v + '"' : 'xyz'.includes(v) ? v : '\\' + v);

/** An argument that is a variable alone: its letter or name, and whether it is written as an unknown (\t); null when it is anything else (0, 2x, e, π, ln). */
export function variableIn(arg: string | undefined): { readonly v: string; readonly unknown: boolean } | null {
  const m = /^\s*(\\?)([\p{L}_][\p{L}\p{N}_]*)\s*$/u.exec(arg || '');
  if (!m || /^[^a-zA-Zα-ορ-ωϕϑϵϱ_]/u.test(m[2]) || /[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(m[2])) return null;
  return m[1] || (!/^[ei]$/.test(m[2]) && (m[2] === 'C' || !CONSTANT.test(m[2])) && !isBare(m[2]) && !INFIX.has(m[2])) ? { v: m[2], unknown: !!m[1] } : null;
}

/** Where each function has its variables among its arguments (the engine's order). The first is the variable of the expression, the first argument; a function with more
 *  than one, or with others than the first to work out (a loop), has them in all its arguments (WHOLE). Kept to the engine's data by tests/refactor/vars-names-221.cjs. */
export const VARIABLE_AT: Readonly<Record<string, readonly number[]>> = Object.freeze({ diff: [1], integrate: [3], sum: [3], product: [3], limit: [2], solve: [1], extremum: [1], newtonsolve: [2], secantsolve: [3], romberg: [5], montecarlo: [4],
  taylor: [1], genvector: [4], coeff: [2], lcoeff: [1], tcoeff: [1], degree: [1], ldegree: [1], punit: [1], primpart: [1], pcontent: [1], bernoulli: [1], elasticity: [2], replace: [1], solve2: [2, 3], multisolve: [1], multilimit: [1],
  select: [2], find: [2], foreach: [3, 4], for: [1, 6], while: [3], process: [1, 3, 4], processm: [1, 3, 4, 5], csum: [4, 5, 7, 8], entrywise: [2, 4, 6] });
/** The other names the engine has for them; the page and Giac are given the first one. A name of letters is also read in capitals, as the engine does (Integrate). */
export const OTHER_NAME: Readonly<Record<string, string>> = Object.freeze({ integral: 'integrate', '∫': 'integrate', derivative: 'diff', 'Σ': 'sum', '∑': 'sum', 'Π': 'product', '∏': 'product' });
export const WHOLE: ReadonlySet<string> = Object.freeze(new Set(['bernoulli', 'solve2', 'multisolve', 'multilimit', 'select', 'find', 'foreach', 'for', 'while', 'process', 'processm', 'csum', 'entrywise']));
// the limits: the two or the one it has before the variable, which people write after it
export const LIMITS: Readonly<Record<string, number>> = Object.freeze({ integrate: 2, sum: 2, product: 2, limit: 1 });
const CALL = new RegExp('(' + Object.keys(VARIABLE_AT).concat(Object.keys(OTHER_NAME)).join('|') + ')[ \\u00a0]*\\(', 'giu');
const nameOf = (w: string): string => { const l = /^[a-z0-9]+$/i.test(w) ? w.toLowerCase() : w; return OTHER_NAME[l] || (l in VARIABLE_AT ? l : ''); };

/** The names that an expression decides itself, for all of it: those that where gives a value (rate rate where rate = 1.2) and those that stand where a function has
 * its variable (diff(x₁², x₁), integrate(2rate, rate), solve(…, [a₁, a₂])). They are read before the names of the engine (NG-92, NG-93). */
export function decidedNames(s: string): readonly string[] {
  const out = new Set<string>(), L = scan(s).filter((t) => t.k !== 'space'), text = (i: number): string => (L[i] ? s.slice(L[i].a, L[i].b) : '');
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
  // (rate = 3, max = 5: a variable with the name of a function of the engine, not a function without values, NG-210)
  if (isName(0) && (isBare(text(0)) || isOther(text(0))) && (text(1) === '=' || (text(1) === ':' && text(2) === '=')) && text(2) !== '=') out.add(text(0));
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
  return Array.from(out).filter((v) => !/^(?:e|i|pi|π|inf|infinity|undefined|true|false|ans\d?|where|and)$/.test(v));
}
// integrate(f, x, 1, 2) as other calculators write it (true), or the engine's integrate(f, 1, 2, x)? Asked of the letters: the one written \t, then the one that f
// has, then x; of two that f has, sum(k n, k, 1, n), the first when a number follows it
function variableFirst(f: string, args: readonly string[], n: number): boolean {
  const A = variableIn(args[1]), B = variableIn(args[1 + n]);
  if (!A || !B) return !!A;
  if (A.unknown !== B.unknown) return A.unknown;
  const a = uses(f, A.v), b = uses(f, B.v);
  if (a !== b) return a;
  if (A.v === 'x' || B.v === 'x') return A.v === 'x';
  return n === 1 || !/\p{L}/u.test(args[2]);
}
function readCall(f: string, args: readonly string[]): { args: string[]; order: boolean } | null {
  const F = args[0], n = LIMITS[f];
  if (WHOLE.has(f)) {
    // (a list of variables: [t, s], [t s])
    const V = VARIABLE_AT[f].filter((k) => k < args.length).flatMap((k) => (/^\s*\[([^[\]]*)\]\s*$/.exec(args[k]) || ['', args[k]])[1].trim().split(/\s*[,;]\s*|\s+/)).map(variableIn);
    if (!V.length || V.some((v) => !v)) return null;
    return { args: args.map((t) => V.reduce((q, v) => put(q, v!.v, unknown(v!.v)), t)), order: false };
  }
  let out = args.slice(), order = false;
  const at = VARIABLE_AT[f][0];
  if (f === 'integrate' && args.length === 2) {
    const V = variableIn(args[1]);
    if (!V) return null;
    // (the engine's own choice when x is there)
    if (V.v === 'x' && uses(F, 'x')) return { args: [F], order: false };
    out = [F, ' undefined', ' undefined', ' ' + V.v];
  } else if (n && args.length >= n + 2 && args.length <= (f === 'limit' ? 4 : n + 2) && variableFirst(F, args, n)) {
    out = [F].concat(args.slice(2, 2 + n), args[1], args.slice(2 + n)); order = true;
  }
  // (limit takes x when none is given; the engine takes y, then z, for the others when there is no x)
  if (f === 'limit' && args.length === 2 && !uses(F, 'x')) { const l = ['y', 'z', 'n'].find((v) => uses(F, v)) || (/\\\p{L}/u.exec(F) || [''])[0]; if (l) return readCall(f, [F, args[1], ' ' + l]); }
  const V = variableIn(out[at]);
  if (!V) return null;
  if (f === 'replace' && !uses(F, V.v)) return null;
  out[0] = put(F, V.v, unknown(V.v)); out[at] = put(out[at], V.v, unknown(V.v));
  return { args: out, order };
}
// f where k = 2 (and t = 3): the letters given a value there are variables of f (kln k: k times ln k, not kl·n)
const WHERE = /^([\s\S]*?[^\p{L}\p{N}_])where\s+([\s\S]+)$/u, GIVEN = /^(\s*)(\\?[\p{L}_][\p{L}\p{N}_]*)(\s*=(?!=)[\s\S]*)$/u;
function readWhere(s: string): string {
  const m = WHERE.exec(s);
  if (!m) return s;
  let f = m[1];
  const parts = m[2].split(/(,|(?<![\p{L}\p{N}_])and(?![\p{L}\p{N}_]))/u).map((p, i) => {
    const g = i % 2 ? null : GIVEN.exec(p), V = g && variableIn(g[2]);
    if (!g || !V || !uses(f, V.v)) return p;
    f = put(f, V.v, unknown(V.v));
    return g[1] + unknown(V.v) + g[3];
  });
  return f + 'where ' + parts.join('');
}
// f(p) := 2p + p!: the engine keeps its own functions in \x, \y, \z, and puts them only where it reads the argument as something it knows: p, 2q, 3k² were left out
// or taken as 1000 (f(3) = 1). So the arguments, and their places in the body, are written as unknowns. With more than three, the engine's 4th, 5th … are named
// a, b … themselves: such a letter has a _ after it
const DEFINITION = /^(\s*[\p{L}_][\p{L}\p{N}_]*\s*\()([^()]*)(\)\s*:=)([\s\S]*)$/u;
function readDefinition(s: string): string {
  const m = DEFINITION.exec(s);
  if (!m) return s;
  const parts = m[2].split(/([,;])/), by: Record<string, string> = {}, many = parts.length > 5;
  const args = parts.map((a) => {
    const V = variableIn(a);
    if (!V) return a;
    by[V.v] = many && /^[a-w]$/.test(V.v) ? '"' + V.v + '_"' : unknown(V.v);
    return a.replace(/\S+/, () => by[V.v]);
  });
  return m[1] + args.join('') + m[3] + putAll(m[4], by);
}
/** f(p, q) := p² + q as it was typed: { sig: f(p, q), expr: p² + q }; null: no such definition, or one with ans in it (its value is of then). */
export function definitionOf(s: string): { sig: string; expr: string } | null {
  const m = DEFINITION.exec(s);
  return m && !/(?<![\p{L}\p{N}_])ans\d?(?![\p{L}\p{N}_])/u.test(m[4]) ? { sig: (m[1] + m[2]).replace(/\\|["'\s]/g, '').replace(/[,;]/g, ', ') + ')', expr: m[4].trim() } : null;
}
/** The name and the arguments, and the expression, of a function as the engine writes them, as they were typed: q("rate", \p), 'p'² → q(rate, p), p². */
export function definitionTyped(sig: string, expr: string): { sig: string; expr: string } {
  const names = (/\(([^()]*)\)/.exec(sig) || ['', ''])[1].split(/[,;]/).map((a) => a.trim().replace(/^(?:\\|["'])|["']$/g, '')), typed = (n: string): string => n.replace(/^([a-w])_$/, '$1');
  return { sig: sig.replace(/\\(?=\p{L})|["']/gu, '').replace(/(?<![\p{L}\p{N}_])([a-w])_(?![\p{L}\p{N}_])/gu, '$1'), expr: scan(expr).map((k) => { const w = expr.slice(k.a, k.b), n = k.k === 'text' ? w.slice(1, -1) : ''; return n && names.includes(n) ? typed(n) : w; }).join('') };
}
type Call = { readonly at: number; readonly name: string; readonly typed: string; readonly open: number; close: number; readonly cuts: number[]; readonly inside: Call[]; now: string };
const OPENS = '([{';
/** s with the variable of every call of a function that has one in its place and as an unknown; read: the functions whose arguments were put in another order
 *  than they were written (an indefinite integral is not said: its + C says so); endless: a sum or a product goes to ∞. */
export function readCalls(s: string): { expr: string; read: string[]; endless: boolean } {
  const read: string[] = [];
  let endless = false;
  let t = String(s == null ? '' : s);
  const end = (q: string): { expr: string; read: string[]; endless: boolean } => ({ expr: readDefinition(q.includes('where') ? readWhere(q) : q), read, endless });
  const calls = Array.from(t.matchAll(CALL)).filter((m) => {
    let b = m.index;
    while (/[\p{L}\p{N}_\\]/u.test(t.charAt(b - 1)) && m.index - b !== 60) b--;
    const before = t.slice(b, m.index);
    return nameOf(m[1]) && !given(m[1]) && (/^\d*$/.test(before) || m[1].length === 1 || (!before.includes('\\') && lettersBefore(before.replace(/^\d+/, '') + m[1], '(') > 0));
  }).map((m): Call => ({ at: m.index, name: nameOf(m[1]), typed: m[1], open: m.index + m[0].length - 1, close: t.length, cuts: [], inside: [], now: '' }));
  if (!calls.length) return end(t);
  const all: Call = { at: 0, name: '', typed: '', open: 0, close: t.length, cuts: [], inside: [], now: '' };
  // (each bracket and comma looked at once: the end of each call, its arguments and the calls inside it. The time grows with the length, not its square: tests/perf/long-runs.cjs)
  const open: { readonly call: Call | null; readonly around: Call }[] = [];
  let k = 0, around = all;
  for (const m of t.matchAll(/[([{)\]},;]/g)) {
    const top = open[open.length - 1];
    if (OPENS.includes(m[0])) {
      const call = k < calls.length && calls[k].open === m.index ? calls[k++] : null;
      if (call) around.inside.push(call);
      open.push({ call, around });
      if (call) around = call;
    } else if (m[0] === ',' || m[0] === ';') { if (top && top.call) top.call.cuts.push(m.index); } else if (top) {
      if (top.call) top.call.close = m.index;
      around = top.around; open.pop();
    }
  }
  // the text from a to b, with the calls of c in it as they are now (n: the first of them not written yet)
  const text = (c: Call, a: number, b: number, n: { i: number }): string => {
    let out = '', from = a;
    for (; n.i < c.inside.length && c.inside[n.i].at < b; n.i++) { const q = c.inside[n.i]; out += t.slice(from, q.at) + q.now; from = q.close; }
    return out + t.slice(from, b);
  };
  // (from the last to the first: the calls inside are read first; the closing bracket is not of the text of a call)
  for (const c of calls.reverse()) {
    const n = { i: 0 }, args = c.cuts.concat(c.close).map((b, i) => text(c, i ? c.cuts[i - 1] + 1 : c.open + 1, b, n)), r = args.length > 1 ? readCall(c.name, args) : null;
    if (r && r.order) read.push(c.name);
    if (c.name === 'sum' || c.name === 'product') endless = endless || /^\s*\+?\s*(?:∞|infinity)\s*$/.test((r ? r.args : args)[2] || '');
    // (";" stays as it is typed in a call that is not written in another way)
    const same = args.map((a, i) => (i ? t[c.cuts[i - 1]] : '') + a);
    c.now = (c.typed.length === 1 && /\p{L}/u.test(t.charAt(c.at - 1)) ? ' ' : '') + c.name + '(' + (r ? r.args.join(',') : same.join(''));
  }
  t = text(all, 0, t.length, { i: 0 });
  return end(t);
}
/** s with a space between y or z and the function it is a factor of: yln(y), zsin(z), which the engine reads as units (yL·n, zs·in); it reads xln(x). */
export function apart(s: string): string {
  const t = String(s == null ? '' : s);
  if (!/[yz]\p{L}{2}/u.test(t)) return t;
  return scan(t).map((k) => {
    const w = t.slice(k.a, k.b), n = k.k === 'name' && t[k.a - 1] !== '\\' ? lettersBefore(w, t[k.b] || '') : 0;
    return n && /^[xyzπei]*[yz]$/.test(w.slice(0, n)) && !(w[n - 1] === 'z' && w.slice(n) === 'cos') ? w.slice(0, n) + ' ' + w.slice(n) : w;
  }).join('');
}

/** A letter read as something of the engine's, not as a letter: the unit (a: the are), the constant (c: the speed of light) or the prefix (the k of 2k: 1000). */
export type LetterRead = { readonly c: string; readonly as: 'unit' | 'constant' | 'prefix' };
/** The letters alone that the engine (5.13.2) reads so; a k or an M only right after a number. Kept to its data by tests/refactor/vars-names-221.cjs. */
export const LETTERS: Readonly<Record<LetterRead['as'], string>> = Object.freeze({ unit: 'abdghlmostuABCDFHJKLNPRSTUVWΩ', constant: 'cG', prefix: 'kM' });
