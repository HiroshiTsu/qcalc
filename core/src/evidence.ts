// QCalc core: the evidence of a text that is made of another one (D-189, SOUDAN-231.md 6): what the textbook input wrote (LaTeX) and the expression made of it, what a voice said and the
// expression of it. Whoever makes it (texread.ts, spoken.ts) is large and keeps growing; here a second reader, small and without anything of theirs, writes what was put in as one line, and the line and
// what was made are compared in two ways: the bag of their marks (every digit, point, letter, sign), and their shape (what stands left and right of each sign, what is in which brackets: 8 − 3 is not
// 3 − 8, (2+3)×4 not 2+(3×4), (2^3)^2 not 2^3^2). What is different stops it.
import { gate } from './gate.ts';
import type { Passed, Stop } from './gate.ts';
import { INFIX_NAMES, takingOf } from './functions.ts';
import type { Taking } from './functions.ts';
import { meaningOf } from './meaning.ts';
import { GREEK_FN } from './symbols.ts';
import { LETTERS } from './texread.ts';
import { JA_UNITS } from './spoken.ts';

/** The marks of a text: how often each is in it. */
export type Marks = Map<string, number>;
const put = (m: Marks, k: string, n = 1): void => { const v = (m.get(k) || 0) + n; if (v) m.set(k, v); else m.delete(k); };
// one name for each sign, however it is written
const SAME: Readonly<Record<string, string>> = Object.freeze({ '·': '×', '⋅': '×', '*': '×', '∗': '×', '÷': '/', '∕': '/', '−': '-', '–': '-', '′': "'", '∫': 'integrate', '∑': 'sum', 'Σ': 'sum', '∏': 'product', 'Π': 'product', '∂': 'diff', 'µ': 'μ', '\u2024': '.', 'ϕ': 'φ', 'ϵ': 'ε', 'ϑ': 'θ' });
// a function, by the way it may be written too: |x| and abs(x), ∛x and √ with its 3, Γ(5) and gamma(5), the matrix between bars
const GREEK: ReadonlyMap<string, string> = new Map(Object.entries(GREEK_FN).map(([l, f]): [string, string] => [f.name, l]).concat([['gamma', 'Γ']]));
const AS: Readonly<Record<string, string>> = Object.freeze({ abs: '|', det: '|', norm: '‖', root: '√', sqrt: '√', cbrt: '∛', perm: 'P', comb: 'C', transpose: 'ᵀ' });
const nameOf = (w: string): string => { const x = INFIX_NAMES.includes(w) || w === 'base' ? null : meaningOf(w, '('); return x && x.is === 'function' ? AS[x.name] || GREEK.get(x.name) || x.name : ''; };

// ---- one text in parts
type Part = { readonly k: 'num' | 'fn' | 'word' | 'sign'; readonly v: string; readonly sp: boolean; readonly takes?: Taking };
function partsOf(text: string): Part[] {
  const out: Part[] = [];
  let sp = false;
  const add = (k: Part['k'], v: string, takes?: Taking): void => { out.push({ k, v, sp, takes }); sp = false; };
  for (const m of text.replace(/\u2024/g, '.').matchAll(/(\d+(?::\d+)*(?:\.\d*)?|\.\d+)(?:[EᴇE]([+\-−]?)(\d+(?:\.\d+)?))?|(a(?:rc)?tan2(?![\p{L}\d])|\p{L}[\p{L}_]*|°\s?[CF](?!\p{L}))(?=(\d*(?:\^(?:[-−]?\d+|\{[^{}]*\}|\([^()]*\))|_\([^()]*\))? *[(\u2061])?)|[\s\u2061]+|:=|[^]/gu)) {
    const c = m[0];
    if (/^[\s\u2061]/.test(c) || c === '\\') { sp = sp || c !== '\\'; continue; }
    if (m[1]) add('num', m[1].replace(/\.$/, '') + (m[3] ? 'E' + m[2].replace('−', '-') + m[3] : ''));
    else if (m[4]) {
      // (a function before its brackets, and without them where it is one that is read so; a unit by the name it has in the engine; the letters of any other word one by one)
      const w = SAME[c] || c.replace(/\s/, ''), f = c.length > 1 || m[5] !== undefined || w !== c ? nameOf(w) : '', u = (f && m[5] !== undefined) || w.length < 2 ? null : meaningOf(w);
      if (m[5] !== undefined && (w === 'Γ' || Object.prototype.hasOwnProperty.call(GREEK_FN, w))) add('fn', w); else if (/^(?:to|where|and|or|xor|mod|rem|not)$/.test(w)) add('sign', w); else if (f && (!u || u.is === 'function')) { const x = meaningOf(w, '('); add('fn', f, x.is === 'function' ? takingOf(x.name) : undefined); }
      else if (u && u.is === 'unit') add('word', u.name); else for (const l of w) add('word', SAME[l] || l);
    } else if (/\p{Sc}/u.test(c)) add('word', c); else if (c === '″') { add('sign', "'"); add('sign', "'"); } else add(/[√∛]/.test(c) ? 'fn' : 'sign', SAME[c] || c);
  }
  // (5%x is a remainder in the field, 5 rem x)
  return out.map((p, j) => (p.v === '%' && out[j + 1] && (out[j + 1].k !== 'sign' || out[j + 1].v === '(') ? { ...p, v: 'rem' } : p));
}
/** The marks of a text: its numbers, functions, letters and signs, each with how often it is there; not the brackets, nor ×, which side by side is. */
export function marksOf(text: string): Marks {
  const m: Marks = new Map();
  for (const p of partsOf(text)) if (!/^[()[\]{},;×_"“”□\uE000]$/.test(p.v)) put(m, p.v);
  return m;
}
/** The first mark of from that made has not, or the other way round; '' when they have the same. */
export function differs(from: Marks, made: Marks): string {
  for (const [k, n] of from) if ((made.get(k) || 0) !== n) return k;
  for (const k of made.keys()) if (!from.has(k)) return k;
  return '';
}

// ---- the shape of a text
const LOW: readonly RegExp[] = [/^where$/, /^to$/, /^(?:and|or|xor|∧|∨)$/, /^(?::=|[=<>≤≥≠≈])$/];
/** What stands on each side of each sign, with every bracket: (8 - 3), (3^(2^2)). null: not read here (a ±, a text in quotes). Products and quotients are one row of factors, those above and those below. */
export function shapeOf(text: string, tex = false): string | null { // (tex: a line of lineOfTeX, whose spaces say nothing)
  const P = partsOf(text), NONE = {};
  let i = 0, taking = true; // (may a function without brackets have values after a comma here?)
  const inside = <T>(f: () => T): T => { const was = taking; taking = false; const v = f(); taking = was; return v; };
  const is = (v: string, k = 0): boolean => !!P[i + k] && P[i + k].k === 'sign' && P[i + k].v === v, no = (): never => { throw NONE; };
  const need = (v: string): void => { if (is(v)) i++; else if (i < P.length) no(); }; // (a bracket that is not closed yet)
  const low = (n: number): string => {
    if (n === LOW.length) return sum();
    let out = low(n + 1), was = out, k = 0;
    // (1/3 = 2/6 = 0.5 is 1/3 = 2/6 and 2/6 = 0.5, as it is written for the field: it was stopped, R-02)
    for (; P[i] && P[i].k === 'sign' && LOW[n].test(P[i].v); k++) { const s = P[i++].v, r = low(n + 1), chain = n === LOW.length - 1 && k > 0; out = chain ? '(' + out + ' and (' + was + ' ' + s + ' ' + r + '))' : '(' + out + ' ' + s + ' ' + r + ')'; was = r; }
    return out;
  };
  function sum(): string {
    const l: string[] = [];
    do { const minus = (is('+') || is('-')) && P[i++].v === '-', t = product(minus); l.push(t); } while (is('+') || is('-'));
    return l.length > 1 ? '(' + l.join(' ') + ')' : l[0][0] === '+' ? l[0].slice(2) : '(' + l[0] + ')';
  }
  // (a·b/c is a·b over c, and 1/2x is 1 over 2x, 1/2 x a half of x, 10 m/2 s 10 m over 2 s, as in the field; −2 × −3 has its signs in front; −7 mod 3 is of −7)
  function product(minus: boolean, bare = false): string { // (bare: of a function without brackets: what stands side by side, up to the next function)
    let up: string[] = [], down: string[] = [], under = false;
    const add = (e: string): void => {
      if (/^\(- /.test(e) && plain(e.slice(3, -1))) { minus = !minus; e = e.slice(3, -1); }
      // (at its own " / ", not at one inside it: [1 / √([1 / 2])] over 3 was not put into the row, and \frac{\frac{1}{\sqrt{\frac{1}{2}}}}{3} was stopped, 2.3.2)
      const at = e[0] === '[' ? slash(e) : 0, a = e.slice(1, at), b = e.slice(at + 3, -1);
      if (at && plain(a) && plain(b)) { (under ? down : up).push(...cut(a)); (under ? up : down).push(...cut(b)); } else (under ? down : up).push(e);
    };
    const row = (): string => (up.length === 1 && !down.length ? up[0] : '[' + up.join(' ') + ' / ' + down.join(' ') + ']');
    add(factor());
    while (P[i] && !(bare && (P[i].k === 'fn' || !starts()))) {
      if (is('×')) { i++; under = false; add(factor()); } else if (is('/')) { i++; under = true; add(factor()); } else if (is('mod') || is('rem')) {
        const o = P[i++].v, l = row(); up = ['(' + (minus ? '(- ' + l + ')' : l) + ' ' + o + ' ' + factor() + ')']; down = []; minus = under = false;
        if (tex && starts()) no();
      } else if (starts()) {
        const unit = P[i].k === 'word' && P[i - 1].k === 'num';
        if (under && !tex && P[i].sp && !unit) under = false;
        if (tex && under && unit) no(); // (9 ÷ 2 cm, 50 m ÷ 10 m/s: whose is the unit?)
        add(factor());
      } else break;
    }
    return (minus ? '- ' : '+ ') + row();
  }
  // (is a text of factors one that can be put into the row around it: no bracket cut)
  const plain = (t: string): boolean => { let d = 0; for (const c of t) { if ('[({'.includes(c)) d++; else if ('])}'.includes(c) && --d < 0) return false; if (d === 0 && c === '/') return false; } return d === 0; };
  const slash = (t: string): number => { for (let j = 0, d = 0; j < t.length; j++) { if ('[({'.includes(t[j])) d++; else if ('])}'.includes(t[j])) d--; else if (d === 1 && t.startsWith(' / ', j)) return j; } return 0; };
  const cut = (t: string): string[] => { const l = ['']; let d = 0; for (const c of t) { if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; if (c === ' ' && !d) l.push(''); else l[l.length - 1] += c; } return l.filter(Boolean); };
  const starts = (): boolean => !!P[i] && (P[i].k !== 'sign' || /^[([{¬]$/.test(P[i].v));
  function factor(): string {
    if (is('-') || is('+')) { const m = P[i++].v; const f = factor(); return m === '-' ? '(- ' + f + ')' : tex ? f : '(+ ' + f + ')'; }
    let e = atom();
    for (; P[i]; ) {
      if (is('^')) { i++; e = '(' + e + '^' + power() + ')'; } else if (P[i].k === 'sign' && /^[!%°'‰]$/.test(P[i].v)) e = '(' + e + P[i++].v + ')'; else break;
    }
    return e;
  }
  // (^{…} of a LaTeX is closed; ^2!, ^3^2 and ^-3^2 of a text go on)
  function power(): string { if (is('{')) { i++; const e = low(0); need('}'); return e; } return factor(); }
  const list = (shut: string): string[] => { const l: string[] = []; while (P[i] && !is(shut)) { l.push(is(',') || is(';') ? '' : low(0)); if (is(',') || is(';')) l.push(P[i++].v === ';' && shut === ']' ? ';' : ','); else if (P[i] && !is(shut)) no(); } need(shut); return l; };
  function atom(): string {
    const p = P[i++] || no();
    if (p.k === 'fn') return called(p.v, p.takes);
    if (p.k !== 'sign') return p.v;
    if (p.v === '(') { const l = list(')'); return l.length === 1 ? l[0] : '(' + l.join('') + ')'; }
    if (p.v === '{') { const e = low(0); need('}'); return e; }
    if (p.v === '[') return '{' + inside(() => list(']')).join('') + '}';
    if (p.v === '¬' || p.v === 'not') return '(¬' + factor() + ')';
    if (/^[∞…]$/.test(p.v)) return p.v;
    return no();
  }
  // (without brackets: \log 8, 2 is of both, as in the field; not inside a bracket of values, nor as the value of another function)
  function called(f: string, takes?: Taking): string {
    let base = '', exp = '';
    if (is('_')) { i++; base = atom(); }
    if (is('^')) { i++; exp = is('{') || is('(') ? power() : factorOfPower(); }
    let l: string[];
    if (is('(')) { i++; l = inside(() => list(')')); } else {
      const one = (): string => { const e = starts() ? product(false, true) : is('-') ? '- ' + factor().slice(3, -1) : no(); return e[0] === '+' ? e.slice(2) : '(' + e + ')'; }, most = taking && takes ? takes.most : 1, all = most > 1 && takes!.kind === 'two';
      l = most < 2 ? [one()] : inside(() => { const o = [all && comma() ? low(0) : one()]; for (let n = 1; n < most && (is(',') || is(';')) && P[i + 1]; n++) { i++; o.push(',', all && n + 1 < most && comma() ? low(0) : one()); } return o; });
    }
    if (f === '∛') { f = '√'; l.push(',', '3'); }
    if (base) l.push(',', base);
    // (∫ over x may leave its x out)
    if (f === 'integrate' && l[l.length - 1] === 'x' && (l.length === 3 || l.length === 7)) l = l.slice(0, -2);
    // (lim of y → x: with two letters the field has the variable first or the value, and says which; here they are in the order of the alphabet)
    if (f === 'limit' && l.length > 4 && /^\p{L}\p{L}$/u.test(l[2] + l[4])) [l[2], l[4]] = [l[2], l[4]].sort();
    const c = f === 'ᵀ' ? '(' + l.join('') + '^T)' : f + '(' + l.join('') + ')';
    return exp ? '(' + c + '^' + exp + ')' : c;
  }
  // (a comma ahead, before what is around this closes)
  const comma = (): boolean => { for (let j = i, d = 0; j < P.length; j++) { const v = P[j].k === 'sign' ? P[j].v : ''; if (/^[([{]$/.test(v)) d++; else if (/^[)\]}]$/.test(v) && --d < 0) return false; else if (!d && /^[,;]$/.test(v)) return true; } return false; };
  const factorOfPower = (): string => { const minus = is('-') ? P[i++].v : '', p = P[i++] || no(); return minus ? '(- ' + p.v + ')' : p.v; };
  if (P.some((p) => p.k === 'sign' && /^[±∓"“”□\uE000]$/.test(p.v))) return null;
  try { const e = list('').join(''); return i === P.length ? e : null; } catch (x) { if (x === NONE || x instanceof RangeError) return null; throw x; }
}

// ---- the LaTeX of the textbook input as one line
const SIGN: Readonly<Record<string, string>> = Object.freeze({ times: '×', cdot: '×', ast: '×', div: '/', pm: '±', mp: '∓', degree: '°', circ: '°', le: '≤', leq: '≤', leqq: '≤', leqslant: '≤', ge: '≥', geq: '≥', geqq: '≥', geqslant: '≥', ne: '≠', neq: '≠', lt: '<', gt: '>', approx: '≈', equiv: '=', prime: "'", ldots: '…', dots: '…', cdots: '…',
  neg: '¬', lnot: '¬', partial: ' d ', differentialD: ' d ', bmod: ' mod ', mod: ' mod ', land: ' and ', wedge: ' and ', and: ' and ', lor: ' or ', vee: ' or ', or: ' or ', to: ' to ', rightarrow: ' to ', longrightarrow: ' to ', mapsto: ' to ', lbrack: '[', rbrack: ']', '|': '‖' });
const SILENT = /^(?:[,;:! ]|q?quad|enspace|(?:thin|med|thick|negthin|nobreak)space|(?:display|text)style|mathstrut|(?:no)?limits|middle|(?:big|Big|bigg|Bigg)[lrm]?)$/, TEXT = /^(?:text|mathrm|mathit|textrm|mathbf|mathsf|operatorname|textit|mbox|mathnormal|mathup|mathbin)$/;
// ( … ) and nothing after its end
const lone = (e: string): boolean => { let d = 0; for (let i = 0; i < e.length; i++) { if (e[i] === '(') d++; else if (e[i] === ')' && --d === 0) return i === e.length - 1; if (!d) return false; } return false; };
/** A LaTeX as one line, as it would be typed, every group in its brackets. */
export function lineOfTeX(latex: string, comma: boolean): string {
  // (1{,}234{,}567 and 1{,}234.5 are groups with a decimal point, 1{,}5 is 1.5; every pattern begins at a number's first digit: 200,000 of them are read once)
  let s = latex.replace(/(?<!\d)\d+(?:\{,\}\d+)+(?:\.\d+)?/g, (n) => (comma ? n.replace(/\{,\}/g, ',') : n.split('{,}').join(n.includes('.') || n.split('{,}').length > 2 ? '' : '.'))).replace(/\{,\}/g, ',').replace(/\\_/g, '_').replace(/(\d)[Eᴇ] *$/, '$1');
  // (1.234.567 and 1.234,5 are 1234567 and 1234.5; 1.234 keeps its point, and is asked)
  if (comma) s = s.replace(/(?<![\d.])\d{1,3}(?:\.\d{3})+(?![\d.])(,(?=\d))?/g, (n, c?: string) => (c || n.split('.').length > 2 ? n.replace(/\./g, '') : n)).replace(/(\d),(?=\d)/g, '$1.');
  // (0.1\overline{6}: the fraction 1/6)
  if (s.includes('\\overline')) s = s.replace(/(?<!\d)(\d*)(?:[.,](\d*))? *\\overline *(?:\{(\d+)\}|(\d))/g, (_, a: string, b = '', c?: string, d?: string) => {
    const r = c || d || '', n = BigInt(a + b + r) - BigInt(a + b || '0'), q = 10n ** BigInt(b.length) * (10n ** BigInt(r.length) - 1n), g = (x: bigint, y: bigint): bigint => (y ? g(y, x % y) : x), k = g(n, q);
    return '{' + n / k + '/' + q / k + '}';
  });
  // (1\,000\,000 and 0.583\,333)
  s = s.replace(/(?<![\d.])\d*(?:\.\d+)?(?:\\,\d{1,3}(?!\d))+/g, (n) => (/^\d*\./.test(n) || /^\d{1,3}(?:\\,\d{3})+$/.test(n) ? n.replace(/\\,/g, '') : n));
  // (MathLive writes the names of its keys so: lcm, sgn, Re; stopped until U-16)
  s = s.replace(/\\operatorname *\{ *\\(?:mathrm|text) *\{([A-Za-z]+)\} *\}/g, '\\operatorname{$1}');
  s = s.replace(/\\(mathrm|mathit|operatorname|text) +(?=\{)/g, '\\$1'); // (\mathrm {d} x, as an encyclopedia has it)
  // (\mu\mathrm{m}, 10\,\mu s: the micro of a unit)
  s = s.replace(/\\mu *(?:\\(?:mathrm|text|textrm) *\{ *([A-Za-z]{1,3}) *\}|([A-Za-z])(?![A-Za-z]))/g, (all, a: string, b: string, at: number, of: string) => (meaningOf('μ' + (a || b)).is === 'unit' && (a || /\d(?:\\[, ;]| )*$/.test(of.slice(Math.max(0, at - 20), at))) ? '\\mathrm{μ' + (a || b) + '}' : all));
  const T = s.match(/\\[A-Za-z]+|\\[^]|[^]/g) || [];
  let i = 0, of = ''; // (of: the variable of the dx that was met)
  const blank = (): void => { while (T[i] === ' ' || (T[i] && T[i][0] === '\\' && SILENT.test(T[i].slice(1)))) i++; };
  const until = (end: (t: string) => boolean): string => { let o = ''; while (i < T.length && !end(T[i])) o += item(); i++; return o; };
  const group = (): string => { blank(); if (T[i] === '{') { i++; return until((t) => t === '}').trim(); } return item().trim(); };
  const raw = (): string => { blank(); let o = '', d = 0; if (T[i] !== '{') return T[i++] || ''; for (; i < T.length; i++) { if (T[i] === '{' && !d++) continue; if (T[i] === '}' && !--d) { i++; break; } o += T[i]; } return o; };
  // (what is below and above a sign)
  const ends = (): { sub: string; sup: string } => { const o = { sub: '', sup: '' }; for (blank(); T[i] === '_' || T[i] === '^'; blank()) if (T[i++] === '_') o.sub = group(); else o.sup = group(); return o; };
  // (the body of Σ, ∏, lim, d/dx: up to the next sign that is in no bracket of its own: d/dx (x² + 1), d/dx sin(x) were stopped, R-02)
  const body = (): string => { let o = '', d = 0; const was = of; blank(); if (/^[-−]$/.test(T[i] || '')) o = T[i++]; while (i < T.length && of === was && (d > 0 || !/^(?:[-+−=<>,;)}&·×÷]|\\(?:times|cdot|div|pm|to|rightarrow|right|end|le|leq|ge|geq|ne|neq|approx|land|lor|\\))$/.test(T[i]))) { if (T[i] === '(') d++; else if (T[i] === ')') d--; o += item(); } return o; };
  // (min, a function here and no minute: with the sign for "of" after it)
  const applied = (f: string): string => ' ' + f + (f === 'min' ? '\u2061 ' : ' ');
  function item(): string {
    const t = T[i++], c = t.slice(1);
    // ({\left(2 + 3\right)}: its bracket alone, TX-1)
    if (t === '{') { const e = until((x) => x === '}'); return e.trim().length > 1 && !lone(e.trim()) && /[-+−×/=]/.test(e) ? '{' + e + '}' : e; }
    if (t === '^') { const e = group(); return /^[°'"]+$/.test(e) ? e : '^{' + e + '}'; }
    if (t === '_') return '_(' + group() + ')';
    if (t === '|') { const e = until((x) => x === '|'); return 'abs(' + e + ')'; }
    // (dx, in an integral that has none yet)
    const d = t === 'd' || t === '\\differentialD' || (/^\\(?:mathrm|operatorname)$/.test(t) && T[i] === '{' && T[i + 1] === 'd' && T[i + 2] === '}');
    if (of === '?' && d) { const at = i; if (t !== 'd' && t !== '\\differentialD') i += 3; blank(); const v = /^(?:\p{L}|\\[a-z]+)$/u.test(T[i] || '') ? group() : ''; if (v) { of = v; return ''; } i = at; }
    if (/^[Eᴇ]$/.test(t) && /[\d.]/.test(T[i - 2] || '') && /^(?:\d|[-+−]\d)/.test((T[i] || '') + (T[i + 1] || ''))) return 'E';
    if (/^\p{L}$/u.test(t)) return ' ' + t + ' ';
    if (t[0] !== '\\') return t;
    if (SILENT.test(c)) return ' ';
    if (/^[dtc]?frac$/.test(c)) {
      const at = i, a = raw(), b = raw(), D = '(?:\\\\(?:mathrm|operatorname) *\\{?d\\}?|\\\\differentialD|\\\\partial|d)', m = new RegExp('^ *' + D + ' *(?:\\^ *(\\d|\\{\\d+\\}))? *([^]*)$').exec(a), n = new RegExp('^ *' + D + ' *(\\p{L}|\\\\[a-z]+)(?: *\\^ *(?:\\d|\\{\\d+\\}))? *$', 'u').exec(b.replace(/\\mathit *\{(\w)\}|\\mathit *(\w)/, '$1$2'));
      if (m && n && (of !== '?' || m[2] === '') && (m[2] === '' || /^[^\p{L}]|^\p{L}$/u.test(m[2]))) { const e = m[2] ? lineOfTeX(m[2], comma) : body(), v = lineOfTeX(n[1], comma), k = (m[1] || '').replace(/[{}]/g, ''); return ' diff(' + e + ',' + v + (k ? ',' + k : '') + ')'; }
      i = at;
      const up = group() || '1', low = group();
      return '{{' + up + '}/{' + low + '}}';
    }
    if (c === 'sqrt') { blank(); const n = T[i] === '[' ? (i++, until((x) => x === ']')) : ''; return ' √(' + group() + (n ? ',' + n : '') + ')'; }
    if (c === 'placeholder' || c === 'square') { blank(); if (c[0] === 'p' && T[i] === '{') raw(); return '□'; }
    if (c === 'substack' || c === 'boxed') { const e = group(); return c === 'boxed' && /[-+−×/=]/.test(e) ? '{' + e + '}' : e; }
    if (c === 'binom') return ' comb(' + group() + ',' + group() + ')';
    if (c === 'left') {
      blank(); const open = T[i++], e = until((x) => x === '\\right'); blank(); const shut = T[i++];
      if (open === '.') { const v = ends().sub; return /^ *diff\(/.test(e) && !/ and /.test(v) ? e.trim().replace(/\)$/, (e.match(/,/g) || []).length < 2 ? ',1,' : ',') + v.replace(/^.*=/, '') + ')' : e + ' where ' + v; }
      if (open === '\\{' && /[,;]/.test(e)) return '[' + e.replace(/;/g, ',') + ']';
      const f = ({ '|': 'abs(', '\\vert': 'abs(', '\\lvert': 'abs(', '\\|': 'norm(', '\\Vert': 'norm(', '\\lfloor': 'floor(', '\\lceil': 'ceil(' } as Record<string, string>)[open];
      return f ? (f === 'abs(' && /^\s*\[/.test(e) ? ' det(' : ' ' + f) + e + ')' : (open === '\\lbrack' ? '[' : open === '\\{' ? '(' : open) + e + (shut === '\\rbrack' ? ']' : shut === '\\}' ? ')' : shut);
    }
    if (c === 'lfloor' || c === 'lceil' || c === 'lvert' || c === 'lVert') { const shut = '\\r' + c.slice(1); return ({ lfloor: ' floor(', lceil: ' ceil(', lvert: ' abs(', lVert: ' norm(' } as Record<string, string>)[c] + until((x) => x === shut) + ')'; }
    if (c === 'begin') {
      const env = raw(); if (T[i] === '{') raw();
      const e = until((x) => x === '\\end'); raw();
      const m = '[' + e.replace(/\\\\|⏎/g, ';').replace(/&/g, ',').replace(/;\s*$/, '') + ']';
      return env === 'vmatrix' ? ' det(' + m + ')' : m;
    }
    if (c === '\\') return '⏎';
    if (c === 'int' || c === 'intop') { const l = ends(), was = of; let e = ''; of = '?'; while (i < T.length && of === '?') e += item(); const v = of; of = was; return ' integrate(' + (e.trim() || '1') + (l.sub || l.sup ? ',' + l.sub + ',' + l.sup : '') + ',' + v + ')'; }
    if (c === 'sum' || c === 'prod') { const l = ends(), [v, a] = l.sub.split('='); return (c === 'sum' ? ' sum(' : ' product(') + body() + ',' + a + ',' + l.sup + ',' + v + ')'; }
    if (c === 'lim') { const [v, a = ''] = ends().sub.split(' to '), m = /^([^]*)\^\{([-+−])\}\s*$/.exec(a); return ' limit(' + body() + ',' + (m ? m[1] : a) + ',' + v + (m ? (m[2] === '+' ? ',1' : ',-1') : '') + ')'; }
    if (TEXT.test(c)) {
      const w = raw().replace(/\\(?:cdot|times)(?![A-Za-z])/g, '·').replace(/\\[,; ]/g, ' ').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (u) => '^' + Array.from(u, (d) => '0123456789-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(d)]).join('')).replace(/\\([A-Za-z]+) ?/g, (x, l: string) => LETTERS.get(l) || x).replace(/\\(?=[%$&# ])/g, '');
      if (c === 'mathbin') return w === '.\\wedge' ? ' .^ ' : w.includes('\\') ? lineOfTeX(w, comma) : ' ' + w + ' ';
      const k = /^n([CP])r$/.exec(w);
      blank();
      if (c === 'operatorname' && w === 'min') return applied(w);
      return k ? (/^(?:\(|\\left)$/.test(T[i] || '') ? (k[1] === 'C' ? ' comb' : ' perm') : ' ⟨' + k[1] + '⟩ ') : ' ' + w + ' ';
    }
    if (SIGN[c]) return SIGN[c];
    if (LETTERS.has(c)) return ' ' + LETTERS.get(c)! + ' ';
    if (/^[%$&#{}]$/.test(c)) return c === '{' ? '(' : c === '}' ? ')' : c;
    const f = nameOf(c);
    if (!f) return ' \\' + c + ' ⟨?⟩ ';
    // (sin⁻¹ is arcsin; a function without brackets is followed by its power, then by what it is of)
    blank();
    if (T[i] === '^') { const at = i; i++; const e = group(); if (/^[-−]1$/.test(e) && nameOf('arc' + c)) return ' arc' + c + ' '; i = at; }
    return applied(c);
  }
  let line = until(() => false);
  // (5 nCr 2, ₅C₂)
  line = line.replace(/(\d+|\p{L}|\([^()]*\)) *⟨([CP])⟩ *((?:\d+|\p{L}|\([^()]*\))(?:\^\{[^{}]*\})?)/gu, (_, n: string, f: string, r: string) => (f === 'C' ? ' comb(' : ' perm(') + n + ',' + r + ')').replace(/(?:_\((\d+)\)|\^\{(\d+)\}) +([CP]) +_\((\d+)\)/g, (_, a: string, b: string, f: string, r: string) => (f === 'C' ? ' comb(' : ' perm(') + (a || b) + ',' + r + ')');
  return line.replace(/⏎/g, ';').replace(/° +(?=[CF] )/g, '° ').replace(/((?:^|[-+−({[=,;×/±])\s*)\+/g, '$1'); // (5 − +3: a plus that adds nothing)
}

/** What is in one of the two and not in the other, or stands otherwise in them; '' when they are the same. */
export function apart(line: string, made: string, tex = true): string {
  const mark = differs(marksOf(line), marksOf(made)), a = shapeOf(line, tex), b = a === null ? null : shapeOf(made);
  return a !== null && b !== null ? (a === b ? '' : mark || made) : mark;
}
const stopAt = (name: string, made: string, look: () => string): Passed<string> | Stop => gate(name, made, () => { const w = look(); return w ? { what: w.length > 40 ? w.slice(0, 39) + '…' : w } : null; }) as Passed<string> | Stop;
/** The gate behind the reader of the textbook input: made, when it is what the LaTeX says; else what is different. */
export const ofTeX = (latex: string, made: string, comma: boolean): Passed<string> | Stop => stopAt('textbook', made, () => apart(lineOfTeX(latex, comma), made));

// ---- what a voice said (spoken.ts) as one line: the numbers are added up word by word here, not read by its patterns
const VALUE_OF: ReadonlyMap<string, number> = new Map('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((w, i): [string, number] => [w, i])
  .concat('twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').map((w, i): [string, number] => [w, 20 + 10 * i])));
const TIMES_OF: Readonly<Record<string, number>> = Object.freeze({ hundred: 2, thousand: 3, million: 6, billion: 9, trillion: 12, 十: 1, 百: 2, 千: 3, 万: 4, 億: 8, 兆: 12 }); // (powers of ten)
/** The value of number words, 2 hundred and five, 1.5万, 三千五百, in digits. */
function valueOf(l: readonly string[]): string {
  const ONE = 10n ** 15n; // (counted in 10⁻¹⁵, so that 1.5万 is whole)
  const num = (t: string): bigint => { const [a, b = ''] = t.split('.'); return BigInt(a || '0') * ONE + BigInt(b.padEnd(15, '0').slice(0, 15)); };
  let total = 0n, below = 0n, digits = '';
  for (const w of l) {
    const k = TIMES_OF[w], d = '〇一二三四五六七八九'.indexOf(w), v = VALUE_OF.get(w);
    if (k === undefined && v === undefined) { digits += d >= 0 ? d : w === '点' ? '.' : w; continue; }
    if (k !== undefined && k < 4 && !/[a-z]/.test(w)) below += (digits ? num(digits) : ONE) * 10n ** BigInt(k); else {
      if (digits) below += num(digits);
      if (v !== undefined) below += BigInt(v) * ONE; else { below = (below || ONE) * 10n ** BigInt(k); if (k > 2) { total += below; below = 0n; } }
    }
    digits = '';
  }
  total += below + (digits ? num(digits) : 0n);
  // (七百四点九〇 is 704.90, as it is said)
  const rest = total % ONE, said = digits.includes('.') ? digits.length - digits.indexOf('.') - 1 : 0;
  return total / ONE + (rest || said ? '.' + String(rest).padStart(15, '0').replace(/0+$/, '').padEnd(said, '0') : '');
}
const NUMBERS = '(?:(?:' + [...VALUE_OF.keys(), 'hundred', '[mbtr]+illion', 'thousand'].join('|') + ')(?![a-z])|[\\d〇一二三四五六七八九十百千万億兆.点]+)';
const NUMBER = new RegExp(NUMBERS + '(?:[ -]*(?:(?<=(?:hundred|thousand|illion)[ -]*)and (?!\\d))?' + NUMBERS + ')*', 'g');
// (each word and what it is in a line; a longer one before one that it begins with)
const SPOKEN: readonly (readonly [string, string])[] = [['multiplied by|times|multiply|かけて|かける|掛けて|掛ける', '×'], ['divided by|divide|over|割って|割る|わって|わる', '/'], ['plus|add|足して|足す|たして|たす|プラス', '+'], ['minus|negative|subtract|引いて|引く|ひいて|ひく|マイナス', '-'],
  ['squared', '^2 '], ['cubed', '^3 '], ['(?:raised )?to the power(?: of)?|raised to|to the(?= *[-\\d])', '^'], ['factorial|階乗', '!'], ['(?:the )?cube root(?: of)?', '∛'], ['(?:the )?square root(?: of)?|ルート', '√'], ['(?:the )?(?:sine of|sin)|サイン', ' sin '], ['(?:the )?(?:cosine of|cos)|コサイン', ' cos '],
  ['(?:the )?(?:tangent of|tan)|タンジェント', ' tan '], ['(?:the )?natural log of', ' ln '], ['per ?cent|パーセント', '%'], ['degrees?|度', '°'], ['pi|円周率|パイ', 'π'], ['かっこ閉じる?|かっことじる|括弧閉じる?', ')'], ['かっこ|括弧', '('], ['what is|what.s|whats|how much is|convert|calculate|equals?|is|いくつ|イコール|は|[?=]', ' ']];
const WORDS_OF: readonly (readonly [RegExp, string])[] = SPOKEN.map(([w, to]) => [new RegExp('(?<![a-z](?=[a-z]))(?:' + w + ')(?!(?<=[a-z])[a-z])', 'g'), to]);
const TENTHS = /([\d〇一二三四五六七八九十])割(?:([\d〇一二三四五六七八九])分)?(?![るっり])/g, ORDER = 'second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth';
const ONE = '((?:\\([^()]*\\)|[¥$€£₩]?[\\d.]+(?: ?[a-zµμ°]{1,3}(?![a-z]))?[¥$€£₩%°]*|π|[a-z](?![a-z])))';
/** What was said, as it would be typed. */
export function lineOfVoice(said: string): string {
  let s = said.toLowerCase().replace(/[\u00a0\s]+/g, ' ').replace(/(\d) ?x ?(?=\d)/g, '$1×').replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d ?(?![xyz]\^)[a-zµμ]{1,3})\^(?=-?\d)/g, '$1\uE0F0').trim();
  const each = (r: string, by: (...a: string[]) => string): void => { s = s.replace(new RegExp(r, 'g'), (_, ...a: string[]) => by(...a)); };
  // (3 分の 5: the spaces of a Japanese line say nothing; a hundred, a dozen: the article of a number, VO-1)
  s = s.replace(/(?<=[ぁ-んァ-ヶー一-龠〇]) +| +(?=[ぁ-んァ-ヶー一-龠〇])/g, '');
  each('(?<![a-z\\d])an? dozen(?![a-z])', () => '12'); s = s.replace(/(?<![a-z])half an? ([a-z]{3,})(?![a-z(])/g, (all, u: string) => (meaningOf(u).is === 'unit' ? '0.5 ' + u : all)).replace(/ times (?:an?|each|every) (second|minute|hour|day|week|month|year)(?![a-z])/g, '/$1').replace(/(?<![a-z\d])(an?|each|every) ([a-z]{3,})(?![a-z(])/g, (all, w: string, u: string, i: number, t: string) => {
    if (meaningOf(u).is !== 'unit') return all;
    const b = /(?:(?<![a-z])([a-z]+)|\d ?[\p{Sc}%]) $|\p{Sc} ?[\d.,]+(?: thousand| [mb]illion)? $|[\d.\p{No})] $/u.exec(t.slice(0, i)); // (12 dollars an hour, $12 an hour: for each of them, VO-5)
    return b && (!b[1] || b[1] === 'percent' || /^(?:unit|two)$/.test(meaningOf(b[1]).is)) ? '/' + u : w[0] === 'a' ? '1 ' + u : all;
  }); each('(?<![a-z\\d])an? (?=(?:hundred|thousand|[mbtr]+illion)(?![a-z]))', () => 'one ');
  JA_UNITS.forEach((u, w) => { if (/[ァ-ヶ]/.test(w)) s = s.split(w).join(' ' + u.toLowerCase() + ' '); });
  // (3割5分: 35 %; the third power, 3rd; three point one four)
  s = s.replace(TENTHS, (_, a: string, b?: string) => String(BigInt(valueOf([a])) * 10n + BigInt(b ? valueOf([b]) : '0')) + '%');
  each('(?:to the )(\\d+)(?:st|nd|rd|th)(?: power)?', (n) => '^' + n); each('(?:to the )(' + ORDER + ')(?: power)?(?![a-z])', (o) => '^' + String(ORDER.split('|').indexOf(o) + 2));
  each('(?<![a-z])(and )?(?:a|one) (half|third|quarter)(?![a-z])', (and, w) => (and ? '&' : '') + '(1/' + (w === 'half' ? '2' : w === 'third' ? '3' : '4') + ')');
  each('(?<![a-z])half(?![a-z])', () => '(1/2)');
  each('point((?: (?:\\d|' + [...VALUE_OF.keys()].slice(0, 10).join('|') + ')(?![a-z]))+)', (d) => 'point ' + d.replace(/[a-z]+/g, (w) => String(VALUE_OF.get(w))).replace(/\D/g, '').replace(/\d/g, (c) => String.fromCharCode(0xE200 + Number(c)))); // num-ok: index (the digits after a point are no number of their own: "point zero eight" was 8, and 50.08 was stopped, VO-2)
  s = s.replace(NUMBER, (t) => valueOf(t.match(/[a-z]+|[\d.]+|[^\sa-z\d.]/g)!.filter((x) => x !== 'and' && x !== '-')) + (/ $/.test(t) ? ' ' : ''));
  each('([\\d.]+) ?&\\((1/\\d)\\)', (n, h) => '(' + n + '+' + h + ')');
  each('([\\d.]+) ([a-z]{3,}) ?&\\((1/\\d)\\)', (n, u, h) => '(' + n + '+' + h + ') ' + u); // (an hour and a half)
  each('(\\d+) point ([\uE200-\uE209]+) ?', (a, b) => a + '.' + b.replace(/./g, (c) => String(c.charCodeAt(0) - 0xE200)) + ' ');
  // (2.5 1000000 of two point five million)
  each('(\\d+)\\.(\\d+) (1(?:000)+)(?!\\d)', (a, b, z) => { const n = z.length - 1; return String(BigInt(a + b.slice(0, n).padEnd(n, '0'))) + (b.length > n ? '.' + b.slice(n) : ''); });
  each('(\\d+) (' + ORDER.slice(7) + '|quarter)s?(?![a-z])', (n, o) => '(' + n + '/' + (o === 'quarter' ? '4' : String(ORDER.split('|').indexOf(o) + 2)) + ')');
  each('(?:divided by|over|割って|割る|わって|わる) ?(\\d+/\\d+)(?![\\d./])( ?[a-zµμ]{1,3}(?![a-z]))?', (q, u) => (u ? '/((' + q + ')' + u + ')' : '/(' + q + ')')); // (WR-7)
  s = s.replace(/(?<![\d./^(])\d+\/\d+(?= [a-zµμ]{1,3}(?![a-z]))/g, '($&)'); // (1/4 m: a quarter of a metre)
  each('(?:(?:raised )?to the power(?: of)?|raised to|to the) +(-|minus |negative )?(\\d+/\\d+)(?![\\d./])', (m, q) => '^(' + (m ? '-' : '') + q + ')'); // (8 to the power of 1/3 is 2, WR-7)
  for (const [r, to] of WORDS_OF.slice(-1)) s = s.replace(r, to);
  s = s.trim();
  // (a sentence that begins with a verb: add 5 and 6; subtract 3 from 10)
  const v = /^(add|(?:the )?(?:sum of|difference (?:of|between)|product of)|subtract|multiply|divide) (.*)$/.exec(s);
  if (v) {
    const sign = /add|sum/.test(v[1]) ? '+' : /diff|sub/.test(v[1]) ? '-' : /div/.test(v[1]) ? '/' : '×', l = v[2].split(/ (?:and|to|by|from|into) (?!the )/), by = / (from|into) /.test(v[2]);
    return '(' + (by ? l.reverse() : l).map(lineOfVoice).join(')' + sign + '(') + ')';
  }
  // (3 cubed squared, 2^3 squared: of all before it; 4 divided by half of 4: by the 2. What was read is kept as one sign until all are; what is in brackets first)
  const kept: string[] = [], KEPT = '([\uE100-\uE1FF]|(?:' + ONE.slice(1, -1).replace('[^()]*', '(?:(?!の| (?:squared|cubed|of|raised|to)(?![a-z]))[^()])*').replace('|[a-z]', '|(?<![a-z])[a-z]') + ')(?:\\^(?:[\\d.]+|\\([^()]*\\)))?!?)';
  const on = (r: string, by: (...a: string[]) => string, first = true): void => {
    for (let was = ''; was !== s && kept.length < 200;) { was = s; s = s.replace(new RegExp(first ? KEPT + r : r + KEPT), (_, ...a: string[]) => { kept.push(by(...a)); return String.fromCharCode(0xE0FF + kept.length); }); }
  };
  s = s.replace(/(?<![a-z])pi(?![a-z])/g, 'π').replace(/ ?degrees?(?![a-z])/g, '°').replace(/ ?per ?cent(?![a-z])/g, '%');
  for (let n = 0; n < 5; n++) { // ((half of 7) cubed: the powers, then of, and again for what was in brackets)
  on(' ?(?:(squared|cubed)|(?:raised )?to(?: the power(?: of)?)? (\\d+))(?![\\w.]| ?[%°])', (a, w, n) => { const m = w && /^[\d.]+ ?(?![xyz]$)[a-zµμ]{1,3}$/.test(a); return (m ? '(' + a + '\uE0F0' : '((' + a + ')^') + (n || (w === 'squared' ? '2' : '3')) + ')'; }); // (5 km squared is 5 km², WR-9)
  on('([\\d.]+%|\\(\\d/\\d\\)) of (?!the )', (p, a) => '(' + p + '×' + a + ')', false);
  }
  for (const [r, to] of WORDS_OF) s = s.replace(r, to);
  s = s.replace(/ +/g, ' ').replace(/ (?=[の%°!])/g, '');
  each(ONE + '分の([\\d.]+|[a-z])', (a, b) => '(' + b + '/' + a + ')');
  s = s.replace(/時間/g, ' h ').replace(/(\d ?)分/g, '$1 min ').replace(/秒/g, ' s ').replace(/ドル/g, '$').replace(/ユーロ/g, '€').replace(/ +(?=の)/g, '');
  // (5の2乗, 9の平方根, 10の半分, 10の3倍, 1000円の3割引, 200の10%, 100の5分の3; 15% off 80, 20% of 50, half of 10)
  // (and on: 3の2乗の3乗 is of the 3の2乗)
  on('の(?:' + ONE + '乗|(!|平方根|半分)|' + ONE + '倍|([\\d.]+%) ?(引き?|off|オフ|増し?)?|(\\([^()]*\\)))', (a, p, w, k, pc, off, f) => (p ? '((' + a + ')^' + p + ')' : w ? (w === '!' ? '((' + a + ')!)' : w === '半分' ? '(' + a + '/2)' : '√(' + a + ')') : '(' + a + (off ? (/増/.test(off) ? '+' : '-') : '×') + (k || pc || f) + ')'));
  s = s.replace(/(?<![\d.])([\d.]+(?:\p{Sc}| ?(?![xyz])[a-zµμ]{1,3}(?![a-z])))[² ]*(?=[\^!])/gu, '($1)'); // (5 km to the power of 3 is of the 5 km, 5 km^3 of the km)
  each('([\\d.]+%) off ' + ONE, (p, a) => '(' + a + '-' + p + ')');
  for (let n = kept.length; n > 0; n--) s = s.split(String.fromCharCode(0xE0FF + n)).join(kept[n - 1]);
  for (const [r, to] of WORDS_OF) s = s.replace(r, to); // ((5 plus 2) cubed: the words in what was kept)
  return s.replace(/([%)]) of /g, '$1×').replace(/\uE0F0/g, '^');
}
/** The gate behind spoken.ts: made, when it is what was said. */
export const ofVoice = (said: string, made: string): Passed<string> | Stop => stopAt('voice', made, () => apart(lineOfVoice(said), made.toLowerCase(), false));
