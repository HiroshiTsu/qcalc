// QCalc core: the LaTeX of the textbook input (MathLive's, and what QMath draws) read into the tree of an expression (2.2.1, S3 of handoff/plan/one-parser-221.md).
// Until then mltex.js wrote a text with brackets by guess, which was read again: a space lost (0xF e), a date made of three numbers, a divisor grown.
// The layout says what belongs together ({ }, the bar of a fraction, a root), so the tree is made straight from it. The levels, from the outside:
//   to, where · or · and · = < > · + − · × ÷ mod rem %, from the left · a sign · factors side by side · ^ ! % ° · one thing
// What follows ÷ is its divisor up to the next sign or space (7 ÷ 2π is 7 ÷ (2π); C7, the owner, 12-22). A box that is still empty is a hole; what is not typed
// yet (2+, sin, max(1,) a hole that is open, and a bracket or a bar that is not closed yet is closed where its layout ends, as in the field.
import { has } from './names.ts';
import { SPELT, BARE_NAMES, isPowered, takingOf } from './functions.ts';
import { GREEK_FN, own as owns, ownFunction } from './symbols.ts';
import { angles, isCoin, isQuantity, isUnitName, unitsOnly, nameAs, parse, uncertain, isMeasuredNumber, setOf, measured, isNumber, oneNumber, beginsMeasured, type Factor, type Term, type Tree, logical } from './tree.ts';
import { typedText } from './typed.ts';
import { meaningOf } from './meaning.ts';

type Tok = { readonly t: 'cs' | 'ch' | 'num' | 'str'; readonly v: string; readonly unk?: boolean; readonly dec?: true }; // (dec: a number whose decimal sign is {,})
const NAMES: ReadonlyMap<string, string> = new Map(BARE_NAMES.map((n) => [n, n] as [string, string]).concat([['lg', 'lg'], ['lb', 'log2'], ['Re', 're'], ['Im', 'im']],
  ['max', 'min', 'gcd', 'det', 'arg', 'deg', 'dim', 'ker', 'Pr', 'sgn'].map((n) => [n, n] as [string, string])));
export const LETTERS: ReadonlyMap<string, string> = Object.freeze(new Map(('pi π infty ∞ infin ∞ exponentialE e imaginaryI i imaginaryJ i ell ℓ alpha α beta β gamma γ delta δ epsilon ε varepsilon ε zeta ζ eta η theta θ vartheta θ iota ι ' +
  'kappa κ lambda λ mu μ nu ν xi ξ rho ρ sigma σ tau τ upsilon υ phi φ varphi φ chi χ psi ψ omega ω hbar ℏ Gamma Γ Delta Δ Theta Θ Lambda Λ Xi Ξ Pi Π Sigma Σ Phi Φ Psi Ψ Omega Ω')
  .split(' ').reduce((l: [string, string][], w, i, all) => { if (i % 2) l.push([all[i - 1], w]); return l; }, [])));
const SPACE = new Set([',', ';', ':', '!', ' ', 'quad', 'qquad', 'enspace', 'thinspace', 'medspace', 'thickspace', 'negthinspace', 'nobreakspace', 'displaystyle', 'textstyle', 'mathstrut', 'limits', 'nolimits']);
const COMPARE: ReadonlyMap<string, string> = new Map([['=', '='], ['<', '<'], ['>', '>'], ['lt', '<'], ['gt', '>'], ['le', '≤'], ['leq', '≤'], ['ge', '≥'], ['geq', '≥'], ['leqq', '≤'], ['geqq', '≥'], ['leqslant', '≤'], ['geqslant', '≥'], ['ne', '≠'], ['neq', '≠'], ['approx', '≈'], ['equiv', '='], ['≤', '≤'], ['≥', '≥'], ['≠', '≠'], ['≈', '≈']]);
const PRODUCT: ReadonlyMap<string, string> = new Map([['times', '×'], ['cdot', '×'], ['ast', '×'], ['*', '×'], ['×', '×'], ['·', '×'], ['div', '÷'], ['÷', '÷'], ['/', '/'], ['bmod', 'mod'], ['mod', 'mod']]);
const LOGIC: ReadonlyMap<string, string> = new Map([['land', 'and'], ['wedge', 'and'], ['and', 'and'], ['lor', 'or'], ['vee', 'or'], ['or', 'or']]);
const WORDS: readonly string[] = ['mod', 'rem', 'div', 'cross', 'dot', 'hadamard']; // (between two values, \mathrm{rem})
const TO = new Set(['to', 'rightarrow', 'longrightarrow', 'mapsto']);
const TEXT = new Set(['text', 'mathrm', 'mathit', 'textrm', 'mathbf', 'mathsf', 'operatorname', 'textit', 'mbox', 'mathnormal', 'mathup']);
const TIME = /^\d+:\d{1,2}(?::\d{1,2})?(?:\.\d+)?$/;
const GROUPED = /^\d{1,3}(?:\.\d{3})+$/;
/** The point of 1.234 where the decimal sign is a comma: 1234 or 1,234? The field is given the point as it is, and asks. */
export const ASKED = '\u2024';
const LETTER = /^\p{L}$/u, NOWHERE = { a: -1, b: -1 } as const;

// a text in quotes, \text{“50 \%”}, as mathview.js writes it: one token, with its spaces and signs (until then "50%" was read back as "50" and "a b" as "ab", NG-416)
const QUOTED = /\\text\{“((?:[^”\\]|\\[\s\S])*)”\}/;
const UNESCAPED: Readonly<Record<string, string>> = Object.freeze({ '\\backslash{}': '\\', '\\sim{}': '~', '\\hat{}': '^' });
// 0.1(6), 0.1666…: the fraction that it is, 1/6 (from the notation with a line above the digits that come again)
function recurring(t: string): readonly [string, string] {
  const [, a, b, c] = /^(\d*)\.(\d*)\((\d+)\)$/.exec(t) as RegExpExecArray;
  const p = BigInt(a + b + c) - BigInt(a + b || '0'), q = 10n ** BigInt(b.length) * (10n ** BigInt(c.length) - 1n);
  let x = p, y = q;
  while (y) [x, y] = [y, x % y];
  return [String(p / x), String(q / x)];
}
// (2.3.2, TX-3) as formulas are written by others: \big( … \big) is a bracket of another size; \text{m/s}, \mathrm{kg\,m^2\,s^{-2}} are their units one by one; \mu\mathrm{m} is μm
const isUnit = (w: string): boolean => { const m = meaningOf(w); return m.is === 'unit'; };
export const plainer = (s: string): string => s.replace(/\\(?:big|Big|bigg|Bigg)[lrm]? *(?![A-Za-z])/g, '')
  // (25^{\circ}\mathrm{C}, 25^\circ C; 2\,\mu\mathrm{m}, 10\,\mu s after a number)
  .replace(/(?:\{\})?\^ *(?:\\circ|\{ *\\circ *\}) *(?:\\,|\\ )? *(?:\\(?:mathrm|text|textrm) *\{ *([CF]) *\}|([CF])(?![A-Za-z_^({]| *\\left))/g, (_, a?: string, b?: string) => '\\,\\mathrm{°' + (a || b) + '}')
  .replace(/\\(?:mu|upmu|textmu) *\\(?:mathrm|text|textrm) *\{ *([A-Za-z]{1,3}) *\}|(?<=\d(?:\\[, ;]| )*)\\mu *([A-Za-z])(?![A-Za-z_({])/g, (all, a?: string, b?: string) => (isUnit('μ' + (a || b)) ? '\\mathrm{μ' + (a || b) + '}' : all))
  .replace(/\\(?:mathrm|text|textrm|mbox) *\{((?:[^{}\\]|\\(?:cdot|times|,|;| |%|mu|Omega)|\^ *\{ *[-−]?\d+ *\})+)\}/g, (all, t: string) => {
    const u = t.replace(/\\mu *(?=[A-Za-z])/g, 'μ').replace(/\\Omega *(?![A-Za-z])/g, 'Ω'), l = u.replace(/\\(?:cdot|times)(?![A-Za-z])/g, '·').match(/[\p{L}µ°]+/gu) || [];
    return /[/·^⁻²³]|\\(?:cdot|times|,)|[\p{L}] +[\p{L}]/u.test(u.trim()) && !/[^\p{L}µ°\s/·*^{}()\d⁻⁰¹²³⁴⁵⁶⁷⁸⁹\-−\\,;]/u.test(u) && l.length > 0 && l.every(isUnit) ? '\\,' + u.replace(/\\[A-Za-z]+|[\p{L}µ°]+/gu, (w) => (w[0] === '\\' ? w : '\\mathrm{' + w + '}')) : all;
  });
// comma: the decimal sign is ",": 1,5 and 1.234,5 as they are typed on a keyboard, and the values are apart by ";" (NG-528)
function tokens(s: string, comma: boolean): Tok[] {
  return s.split(QUOTED).flatMap((x, i): Tok[] => (i % 2 ? [{ t: 'str', v: x.replace(/\\(?:backslash|sim|hat)\{\}|\\[{}_#$%& ]/g, (c) => UNESCAPED[c] || c.slice(1)) }] : signs(x, comma)));
}
function signs(s: string, comma: boolean): Tok[] {
  const out: Tok[] = [];
  // (a ² from a keyboard; \left.2t: no sign on the left, not 0.2)
  // (1{,}234.5 and 1{,}234{,}567 with a decimal point: the groups as they are printed, NG-533)
  if (!comma) s = s.replace(/(?<![\d.}])\d{1,3}(?:(?:\{,\}\d{3}){2,}(?!\d|\{,\})|(?:\{,\}\d{3})+(?=\.\d))/g, (n) => n.replace(/\{,\}/g, ''));
  // (5, with a decimal comma, its digits still to come: 5. as with a point; 5 , + 3 could not be shown, NG-661)
  else s = s.replace(/(?<![\d.}])(\d+)\{,\}(?! *(?:\d|\{?,))/g, '$1.');
  // (7 \operatorname{mod} 3, 7 \mathbin{\mathrm{mod}} 3, NG-532)
  s = s.replace(/\\mathbin *\{ *(?:\\(?:mathrm|operatorname|text) *\{)?(mod|rem|div|cross|dot|hadamard)\}(?:(?<=\{\w+\})\})?|\\operatorname *\{(mod|rem|div)\}(?! *(?:\(|\\left))/g, (_m, a: string, b: string) => '\\mathrm{' + (a || b) + '}');
  // (MathLive writes the names it does not know so, of the keys ₙCᵣ and ₙPᵣ: {perm}(5, 2) could not be read, NG-162)
  s = s.replace(/\\operatorname *\{ *\\(?:mathrm|text) *\{([A-Za-z]+)\} *\}/g, '\\operatorname{$1}');
  s = plainer(s);
  for (const m of s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (u) => '^{' + Array.from(u, (c) => '0123456789-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)]).join('') + '}').matchAll(/\\([A-Za-z]+) *|\\([\s\S])|(\d+(?:\.\d+|\.(?![\d.]))?|(?<!\\(?:left|right) *)\.\d+)(?:\{,\}(\d+))?|\s+|(\\$)|([\s\S])/gu)) {
    if (m[1] !== undefined || m[2] !== undefined) out.push({ t: 'cs', v: m[1] !== undefined ? m[1] : m[2] });
    // (MathLive writes a decimal comma as {,}: 1{,}5)
    else if (m[3] !== undefined) { if (m[4] === undefined || !m[3].includes('.')) out.push(m[4] === undefined ? { t: 'num', v: m[3] } : { t: 'num', v: m[3] + '.' + m[4], dec: true }); else out.push({ t: 'num', v: m[3] }, { t: 'ch', v: ',' }, { t: 'num', v: m[4] }); } else if (m[5] !== undefined) throw new Error('a lone \\');
    else if (m[6] !== undefined) out.push({ t: 'ch', v: m[6] });
  }
  if (comma) for (let i = 0; i < out.length; i++) {
    if (out[i].t !== 'num' || out[i].dec) continue;
    let whole = out[i].v, n = i;
    while (out[n + 1] && out[n + 1].t === 'num' && /^\.\d{3}$/.test(out[n + 1].v) && GROUPED.test(whole)) whole += out[++n].v; // (1.234.567 is 1.234 and .567)
    const sign = out[n + 1], d = out[n + 2], dec = sign && sign.t === 'ch' && sign.v === ',' && d && d.t === 'num' && /^\d+$/.test(d.v) ? d.v : null, grouped = GROUPED.test(whole);
    if (dec !== null && (grouped || /^\d+$/.test(whole))) out.splice(i, n - i + 3, { t: 'num', v: whole.replace(/\./g, '') + '.' + dec, dec: true });
    else if (grouped) out.splice(i, n - i + 1, { t: 'num', v: n > i ? whole.replace(/\./g, '') : whole.replace('.', ASKED) });
  }
  // (0.1\overline{6}: the digits that come again, NG-527)
  for (let i = 1; i + 1 < out.length; i++) {
    if (out[i].t !== 'cs' || out[i].v !== 'overline') continue;
    const braces = out[i + 1].v === '{', d = out[i + (braces ? 2 : 1)], l = out[i - 1];
    if (!d || d.t !== 'num' || !/^\d+$/.test(d.v) || (braces && (!out[i + 3] || out[i + 3].v !== '}'))) continue;
    // (0.1 before it, or 0 and the sign alone: 0. and 0{,})
    const pointed = l.t === 'num' && l.v.includes('.'), from = pointed ? i - 1 : l.v === '}' && i > 3 && out[i - 2].v === ',' && out[i - 3].v === '{' ? i - 4 : l.v === '.' || (comma && l.v === ',') ? i - 2 : -1, a = out[from];
    if (!a || a.t !== 'num' || !(pointed || /^\d+$/.test(a.v))) continue;
    out.splice(from, i - from + (braces ? 4 : 2), { t: 'num', v: a.v + (pointed ? '' : '.') + '(' + d.v + ')' });
    i = from;
  }
  // (the groups of the digits of one number, 1\,000\,000 and 0.583\,333: two numbers side by side are drawn with a dot)
  for (let i = 0; i < out.length; i++) {
    if (out[i].t !== 'num') continue;
    const whole = !out[i].v.includes('.') && out[i].v.length < 4;
    while (whole || out[i].v.includes('.')) {
      const s = out[i + 1], n = out[i + 2], dec = out[i].v.includes('.');
      if (!s || !n || s.t !== 'cs' || s.v !== ',' || n.t !== 'num' || !(dec ? /^\d{1,3}$/ : /^\d{3}(?:\.\d*)?$/).test(n.v)) break;
      out.splice(i, 3, { t: 'num', v: out[i].v + n.v });
    }
  }
  // (1:30 and 1:30:15 from a keyboard: a time)
  for (let i = 0; i + 2 < out.length; i++) {
    if (out[i].v === '{' && i > 0 && TEXT.has(out[i - 1].v)) { while (i < out.length && out[i].v !== '}') i++; continue; }
    let n = i;
    while (n + 2 < out.length && n < i + 4 && out[n].t === 'num' && out[n + 1].t === 'ch' && out[n + 1].v === ':' && out[n + 2].t === 'num') n += 2;
    const s = out.slice(i, n + 1).map((t) => t.v).join('');
    if (n > i && TIME.test(s)) out.splice(i, n - i + 1, { t: 'cs', v: 'text' }, { t: 'ch', v: '{' }, ...Array.from(s, (v): Tok => ({ t: 'ch', v })), { t: 'ch', v: '}' });
  }
  // (1.5E3 and 1.5E-3 of the key ×10ⁿ: one number, NG-516)
  if (!owns('E')) for (let i = 0; i < out.length; i++) {
    if (out[i].t !== 'ch' || out[i].v !== 'E') continue;
    const at = out[i + 1], sign = !!at && at.t === 'ch' && /^[-−+]$/.test(at.v) ? 1 : 0, n = out[i + 1 + sign], l = out[i - 1], one = !!l && l.t === 'num' && !/e/i.test(l.v);
    if (n && n.t === 'num' && /^\d+$/.test(n.v)) { out.splice(one ? i - 1 : i, (one ? 3 : 2) + sign, { t: 'num', v: (one ? l.v : '1') + 'E' + (sign ? at.v.replace('−', '-') : '') + n.v }); if (one) i--; } else if (one && i === out.length - 1) out.pop(); // (1.5E, its power still to come: 1.5)
  }
  return out;
}

// (\mathrm{gm}: the unit that is meant, as in the field, D-184)
const unitNamed = (w: string, after: string): string => { const m = meaningOf(w, after); return m.is === 'unit' || m.is === 'value' ? m.name : w; };
/** Reads the LaTeX; throws an Error for a layout that is no expression. isFunction: is this letter before a bracket a function (else a factor)? */
export function readTeX(latex: string, isFunction: (letter: string) => boolean = (l) => 'fghO'.includes(l), comma = false): Tree {
  const T = tokens(latex, comma);
  // (kx where x = 4, kx = 5: a name that is given a value there is that name, not k · x)
  const told = new Set(/\|_/.test(latex) ? Array.from(latex.slice(latex.lastIndexOf('|_')).matchAll(/\\mathrm *\{([A-Za-z]{2,5})\} *=/g), (m) => m[1]) : []);
  let p = 0, inBars = 0; // (inBars: a | here closes the one that is open)
  const fail = (why: string): never => { throw new Error(why); };
  const ch = (v: string, k = 0): boolean => { const t = T[p + k]; return !!t && t.t === 'ch' && t.v === v; };
  const cs = (v: string, k = 0): boolean => { const t = T[p + k]; return !!t && t.t === 'cs' && t.v === v; };
  const need = (v: string): void => { if (!ch(v)) fail('a ' + (v === '}' ? '{' : v === ')' ? '(' : v === ']' ? '[' : v) + ' is not closed'); p++; };
  const spaces = (): boolean => { const from = p; while (T[p] && T[p].t === 'cs' && SPACE.has(T[p].v)) p++; return p !== from; };
  const mk = <X extends object>(x: X): X & typeof NOWHERE => Object.assign({}, NOWHERE, x);
  const hole = (): Tree => mk({ k: 'hole' as const });
  const none = (): Tree => mk({ k: 'hole' as const, open: true as const });
  // the end of the layout that p is in: of it all, of a { }, of a \left … \right, of a cell
  const ends = (): boolean => { const t = T[p]; return !t || (t.t === 'ch' && t.v === '}') || (t.t === 'cs' && (t.v === 'right' || t.v === 'end' || t.v === '\\')) || (t.t === 'ch' && t.v === '&'); };
  // the end of what a bracket or a bar opened; not typed yet at the end of its layout
  const shut = (v: string): void => { if (!ends()) need(v); else if (ch(v)) p++; };
  const name = (n: string, unk?: boolean): Tree => mk({ k: 'name' as const, name: n, as: unk ? 'unknown' as const : nameAs(n) });
  const num = (text: string): Tree => mk({ k: 'num' as const, text });
  const call = (n: string, args: readonly Tree[], inv?: boolean): Tree => mk(inv ? { k: 'call' as const, name: n, args, bare: false, inverse: true as const } : { k: 'call' as const, name: n, args, bare: false });
  const sure = (n: string, args: readonly Tree[]): Tree => mk({ k: 'call' as const, name: n, args, bare: false, sure: true as const });
  const group = (l: readonly Tree[]): Tree => (l.length === 1 ? mk({ k: 'group' as const, x: l[0] }) : mk({ k: 'list' as const, x: l }));
  const prod = (side: boolean, x: readonly Factor[]): Tree => mk({ k: 'prod' as const, side, x });
  // a letter, or the function that it is before its values: f(x), Γ(5), ζ(2), β(1, 2)
  function letter(l: string): Tree {
    const g = has(GREEK_FN, l) ? GREEK_FN[l] : l === 'Γ' ? { name: 'gamma', args: [1] } : null, from = p;
    const a = LETTER.test(l) && (g || isFunction(l)) ? brackets() : null;
    if (a && (!g || g.args.includes(a.length))) return call(g ? g.name : l, a);
    p = from;
    return name(l);
  }
  // the word of a \mathrm{…}, \text{…}: its characters
  function word(): string {
    if (!ch('{')) { const t = T[p++]; return t ? LETTERS.get(t.v) || t.v : ''; }
    let s = '', deep = 0;
    for (p++; T[p]; p++) {
      const t = T[p];
      if (ch('}') && deep === 0) { p++; return s; }
      if (ch('{')) deep++; else if (ch('}')) deep--;
      s += t.t === 'cs' ? (/^[_ $%#&]$/.test(t.v) ? t.v : SPACE.has(t.v) ? ' ' : LETTERS.get(t.v) || '') : t.v;
    }
    return fail('a { is not closed');
  }
  // {…} as an expression, or without braces one character, as TeX takes it (\frac14 is 1/4, \sqrt23 is √2 · 3)
  function box(): Tree {
    spaces();
    if (ch('{')) { p++; const e = ch('}') ? hole() : whole(); need('}'); return e; }
    const t = T[p] || fail('something is missing at the end');
    if (t.t === 'num') { if (t.v.length > 1) T.splice(p, 1, { t: 'num', v: t.v[0] }, { t: 'num', v: t.v.slice(1) }); return num(T[p++].v); }
    return one();
  }
  // values between "," up to the end (not taken); rows: a ";" begins the next row of a matrix (a function's values may have it between them: a decimal comma)
  function rows(end: () => boolean): Tree[][] {
    const all: Tree[][] = [[]];
    list(end, all);
    return all;
  }
  function list(end: () => boolean, all?: Tree[][]): Tree[] {
    let out: Tree[] = all ? all[0] : [];
    const was = taking;
    if (all) taking = false;
    for (;;) {
      spaces();
      out.push(end() || ends() || ch(',') || ch(';') ? none() : whole());
      if (ch(',') || ch(';')) { if (all && ch(';')) all.push(out = []); p++; continue; }
      if (end() || ends()) { taking = was; return out; }
      fail(T[p] ? 'left over: ' + T[p].v : 'a bracket is not closed');
    }
  }
  // {\left(2\right)} at p, a { } with one bracket in it and nothing else, as SymPy writes the values of a function: \ln{\left(2\right)}^{2} is drawn as \ln\left(2\right)^2
  // is, and is (ln 2)² as that one (2.3.2, TX-1: it was ln(2²))
  function braced(): boolean {
    if (!ch('{') || !(ch('(', 1) || (cs('left', 1) && ch('(', 2)))) return false;
    for (let i = p + 1, d = 0; i < T.length; i++) { const { t, v } = T[i]; if (t === 'ch' && '({['.includes(v)) d++; else if (t === 'ch' && ')}]'.includes(v) && --d === 0) return !!T[i + 1] && T[i + 1].t === 'ch' && T[i + 1].v === '}'; }
    return false;
  }
  // (…) or \left(…\right), its values; null: none here
  function brackets(alone = false): Tree[] | null {
    if (!alone && braced()) { p++; const l = brackets(); need('}'); return l; }
    const was = taking;
    taking = alone;
    if (ch('(')) { p++; const l = list(() => ch(')')); shut(')'); taking = was; return l; }
    if (cs('left') && ch('(', 1)) { p += 2; const l = list(() => cs('right')); p += 2; taking = was; return l; }
    taking = was;
    return null;
  }
  // (NG-428) \log 8, 2 is log(8, 2) and \gcd 12, 18 gcd(12, 18), as in the field: the values after a comma, not in [ ] nor as a value of a function
  let taking = true;
  function valuesOf(n: string): Tree[] {
    const f = taking ? takingOf(n) : undefined;
    if (!f) return [side(false, true) || none()];
    taking = false;
    // (\gcd 12 + 6, 18 is of 12 + 6, as in the field: gcd 12 alone is nothing. It was the list of gcd(12) + 6 and 18)
    const l: Tree[] = [];
    do { if (l.length) p++; spaces(); l.push(f.kind === 'two' && l.length + 1 < f.most && commaAhead() ? whole() : ch('-') || ch('−') ? (p++, spaces(), mk({ k: 'neg' as const, x: side(false, true) || none() })) : side(false, true) || none()); } while (l.length < f.most && (ch(',') || ch(';')) && T[p + 1]);
    taking = true;
    return l;
  }
  // does a comma come before this bracket, or this pair of bars, ends?
  function commaAhead(): boolean {
    for (let i = p, d = 0; i < T.length; i++) {
      const { t, v } = T[i];
      if (t === 'cs' ? v === 'left' || v === 'begin' : t === 'ch' && '([{'.includes(v)) { d++; if (v === 'left') i++; } else if (t === 'cs' ? v === 'right' || v === 'end' : t === 'ch' && ')]}'.includes(v)) { if (--d < 0) return false; if (v === 'right') i++; } else if (!d && t === 'ch' && v === '|') return false; else if (!d && t === 'ch' && (v === ',' || v === ';')) return true;
    }
    return false;
  }
  // hex(1F), base(1F, 16): one number, the digits of another base (NG-205)
  function digits(n: string): void {
    const a = p + (cs('left') ? 2 : 1), of = n === 'hex' ? /^[\dA-Fa-f]+$/ : /^[\dA-Za-z]+$/;
    if (!T[a] || T[a].t !== 'num' || !/^\d+$/.test(T[a].v)) return;
    let q = a, v = '';
    while (T[q] && (T[q].t === 'num' || T[q].t === 'ch') && of.test(T[q].v)) v += T[q++].v;
    T.splice(a, q - a, { t: 'num', v });
  }
  // a function: its powers before the argument, then (…) or the factors after it (\sin 2x is sin(2x)), up to the next function
  function func(n: string): Tree {
    let sub: Tree | null = null, sup: Tree | null = null;
    for (;;) { if (ch('_') && !sub) { p++; sub = box(); } else if (ch('^') && !sup) { p++; sup = box(); } else if (!spaces()) break; }
    if (n === 'hex' || n === 'base') digits(n);
    const args = brackets() || (sub ? [side(false, true) || none()] : valuesOf(n));
    if (sub && n !== 'log') fail('a subscript on ' + n);
    const base = sub && sub.k === 'num' && /^\d+$/.test(sub.text) && args.length === 1 ? sub.text : '';
    const y = sup && sup.k === 'group' ? sup.x : sup, inverse = !!y && y.k === 'neg' && y.x.k === 'num' && y.x.text === '1' && isPowered(n);
    const f: Tree = base ? mk({ k: 'call' as const, name: n, args, bare: false, base }) : call(n, sub ? args.concat(sub) : args, inverse);
    return sup && !inverse ? mk({ k: 'pow' as const, base: f, exp: sup }) : f;
  }
  // the expression after ∑, ∏, lim, d/dx: the factors after it
  // (all up to the next sign, × or ÷; a quotient written on one line and a remainder are in it: Σ 1/k, Σ k mod 2, NG-523)
  const body = (): Tree => {
    let e = side(false, false) || fail('a big operator without its expression');
    for (spaces(); ch('/') || cs('bmod'); spaces()) { const op = T[p++].v === '/' ? '/' : 'mod', of = (op === 'mod' || isQuantity(e)) && quantity(); e = prod(false, [...(e.k === 'prod' && !e.side ? e.x : [{ op: '', v: e }]), { op, v: of ? perUnits(side(false, false) as Tree) : side(true, false) || none() }]); }
    return e;
  };
  const variable = (): Tree => { const e = one(); return e.k === 'name' ? e : fail('the variable'); };
  // the values below and above ∫, ∑, ∏, lim
  function limits(): { sub: Tree | null; sup: Tree | null } {
    let sub: Tree | null = null, sup: Tree | null = null;
    for (;;) { if (ch('_') && !sub) { p++; sub = box(); } else if (ch('^') && !sup) { p++; sup = box(); } else if (!spaces()) return { sub, sup }; }
  }
  // is it the d of dx, at place k: its length, or 0
  const dAt = (k: number): number => (T[k] && T[k].t === 'cs' && (T[k].v === 'mathrm' || T[k].v === 'operatorname') && T[k + 1] && T[k + 1].v === '{' && T[k + 2] && T[k + 2].v === 'd' && T[k + 3] && T[k + 3].v === '}' ? 4
    : T[k] && ((T[k].t === 'ch' && T[k].v === 'd') || (T[k].t === 'cs' && T[k].v === 'differentialD')) ? 1 : 0);
  // a letter at place k: a variable (\mathit{t} too, and a name, \text{x₁}, \mathrm{rate})
  const letterAt = (k: number): boolean => !!T[k] && ((T[k].t === 'cs' && /^(?:text|mathrm)$/.test(T[k].v) && !!T[k + 2] && T[k + 1].v === '{' && LETTER.test(T[k + 2].v) && !dAt(k)) || (T[k].t === 'ch' && LETTER.test(T[k].v)) || (T[k].t === 'cs' && (T[k].v === 'mathit' || (LETTER.test(LETTERS.get(T[k].v) || '') && T[k].v !== 'pi'))));
  // ∫ \frac{dx}{x}, ∫ \frac{x\,dx}{1+x^2}: the d and its letter at the end of the numerator put after the fraction, when there is none beside it (NG-530)
  function overFraction(): void {
    const close = (k: number): number => { let d = 0; for (let i = k; i < T.length; i++) { if (T[i].t === 'ch' && T[i].v === '{') d++; else if (T[i].t === 'ch' && T[i].v === '}' && --d === 0) return i; } return -1; };
    let deep = 0, at = -1;
    for (let k = p; k < T.length; k++) {
      const { t, v } = T[k];
      if (t === 'cs' && /^[dtc]?frac$/.test(v) && deep === 0 && T[k + 1] && T[k + 1].v === '{') { if (at < 0) at = k; k = close(k + 1); if (k < 0) return; if (T[k + 1] && T[k + 1].v === '{') { k = close(k + 1); if (k < 0) return; } else k++; continue; }
      if ((t === 'ch' && '{(['.includes(v)) || (t === 'cs' && v === 'left')) deep++; else if ((t === 'ch' && '})]'.includes(v)) || (t === 'cs' && v === 'right')) { if (--deep < 0) break; }
      if (deep === 0 && ((dAt(k) && letterAt(k + dAt(k))) || (t === 'cs' && v === 'int'))) return;
    }
    if (at < 0) return;
    const end = close(at + 1);
    let d = end - 1;
    while (d > at + 1 && !(dAt(d) && letterAt(d + dAt(d)))) d--;
    const n = d > at + 1 ? dAt(d) : 0, dx = n ? T.slice(d, end) : [];
    if (!n || !(dx.length === n + 1 || (dx[n] && dx[n].t === 'cs' && dx.length === n + 1))) return;
    const stop = T[end + 1] && T[end + 1].v === '{' ? close(end + 1) : end + 1;
    if (stop < 0 || stop >= T.length) return;
    const alone = T.slice(at + 2, d).every((q) => q.t === 'cs' && SPACE.has(q.v));
    T.splice(at, stop - at + 1, ...T.slice(at, d), ...(alone ? [{ t: 'num' as const, v: '1' }] : []), ...T.slice(end, stop + 1), ...dx);
  }
  function integral(): Tree {
    const { sub, sup } = limits();
    overFraction();
    // (the last d and a letter at this level ends it)
    let deep = 0, at = -1, inner = 0; // (inner: the ∫ inside, each with a d of its own)
    for (let k = p; k < T.length && deep >= 0; k++) {
      const v = T[k].v, c = T[k].t;
      if ((c === 'ch' && '{(['.includes(v)) || (c === 'cs' && v === 'left')) deep++; else if ((c === 'ch' && '})]'.includes(v)) || (c === 'cs' && v === 'right')) deep--;
      else if (deep === 0 && c === 'cs' && /^int(?:op)?$/.test(v)) inner++;
      else if (deep === 0 && dAt(k) && letterAt(k + dAt(k))) { if (inner) { inner--; k += dAt(k); } else { at = k; if (dAt(k) === 4) break; } }
    }
    if (at === -1) fail('an integral without d x');
    // (what is before it, an expression of its own: ∫ dx is ∫ 1 dx)
    const rest = T.splice(at);
    spaces();
    const f = p === T.length ? num('1') : whole();
    if (p !== T.length) fail('left over: ' + T[p].v);
    T.push(...rest);
    p += dAt(p);
    const v = variable();
    if (!sub && !sup) return sure('integrate', [f, v]);
    return sure('integrate', [f, sub || fail('an integral with one limit'), sup || fail('an integral with one limit'), v]);
  }
  // \frac{d}{dx} f, \frac{d^{2}}{dx^{2}} f; null: an ordinary fraction (p as it was)
  function derivative(): Tree | null {
    const from = p, dOf = (k: number): number => dAt(k) || (T[k] && T[k].t === 'cs' && T[k].v === 'partial' ? 1 : 0); // (∂/∂x too)
    const no = (): null => { p = from; return null; };
    if (!ch('{') || !dOf(p + 1)) return no();
    p += 1 + dOf(p + 1);
    let order: Tree | null = null;
    if (ch('^')) { p++; order = box(); }
    if (!ch('}') || !ch('{', 1) || !dOf(p + 2)) return no();
    p += 2 + dOf(p + 2);
    if (!letterAt(p)) return no();
    const v = variable();
    if (ch('^')) { p++; box(); }
    if (!ch('}')) return no();
    p++;
    const own = ch('(') || (cs('left') && ch('(', 1)), f = own ? body() : products(); // (without brackets: the whole product, as d/dx x² × 3 typed)
    if (f.k === 'hole' && f.open) fail('a big operator without its expression');
    // (d/dx x² + 1 can be read in two ways: written as it stands, and said by the tree, NG-133)
    spaces();
    if (f.k !== 'group' && (ch('+') || ch('-') || ch('−'))) return mk({ k: 'call' as const, name: 'diff', args: order ? [f, v, order] : [f, v], bare: true });
    return call('diff', order ? [f, v, order] : [f, v]);
  }
  // \frac{dy}{dx} at p: nobody said what y is (NG-535: it was y/x)
  const rate = (): boolean => { const a = p + 1, n = dAt(a), b = a + n + 1; return ch('{') && !!n && !!letterAt(a + n) && !!T[b] && T[b].v === '}' && !!T[b + 1] && T[b + 1].v === '{' && !!dAt(b + 2) && !!letterAt(b + 2 + dAt(b + 2)); };
  // \left. f \right|_{x=a}: the derivative at a, else f where x = a
  function valueAt(e: Tree, from: number): Tree {
    if (!ch('_')) return group([e]);
    p++;
    const c = box();
    if (c.k === 'logic' && c.op === 'and' && c.x.every((q) => q.k === 'rel' && q.op === '=' && q.l.k === 'name') && !(from > 0 || p < T.length)) return mk({ k: 'where' as const, x: e, by: c.x });
    if (c.k !== 'rel' || c.op !== '=' || c.l.k !== 'name') return fail('a value at a point without x = a');
    const v = c.l.name;
    if (e.k === 'call' && e.name === 'diff' && e.args.length < 4 && e.args[1].k === 'name' && e.args[1].name === v) return call('diff', [e.args[0], e.args[1], e.args[2] || num('1'), c.r]);
    // ("where" is of the whole expression: beside something else there is no place for it)
    if (from > 0 || p < T.length) fail('a value at a point beside something else');
    return mk({ k: 'where' as const, x: e, by: [c] });
  }
  function matrix(): Tree {
    const env = word(), rows: Tree[][] = [];
    if (!/^(?:[bpBv]?matrix|array|smallmatrix)$/.test(env)) fail('\\begin{' + env + '}');
    if (env === 'array' && ch('{')) word();
    for (let row: Tree[] = []; ;) {
      spaces();
      row.push(ch('&') || cs('\\') || cs('end') ? hole() : whole());
      if (ch('&')) { p++; continue; }
      if (row.length > 1 || row[0].k !== 'hole' || !cs('end')) rows.push(row);
      if (cs('\\')) { p++; row = []; continue; }
      if (!cs('end')) fail('a matrix is not closed');
      p++; word();
      const m = mk({ k: 'matrix' as const, rows });
      return env === 'vmatrix' ? call('det', [m]) : m;
    }
  }
  // ¬ and the factors after it: false or true of a comparison, else its bits turned over; not and the comparison after it (as tree.ts reads them in the field)
  function not(sign: boolean): Tree {
    const x = sign ? side(false, false) || none() : compare(), y = x.k === 'group' ? x.x : x;
    return mk({ k: 'not' as const, op: !sign || y.k === 'rel' || y.k === 'logic' || (y.k === 'not' && y.op !== '~') || (y.k === 'name' && /^(?:true|false)$/.test(y.name)) ? '!' : '~', x });
  }
  // {}_5C_2, _5P_2, {}^5C_2 at p: 5 nCr 2, 5 nPr 2 (NG-527); null: none (p stays)
  function choose(): Tree | null {
    const was = p;
    if (ch('{') && ch('}', 1)) p += 2;
    if (ch('_') || ch('^')) {
      p++;
      const t = T[p], n = t && (ch('{') || t.t === 'num' || (t.t === 'ch' && LETTER.test(t.v))) ? box() : null, c = T[p], w = !n || !c ? '' : c.t === 'ch' ? T[p++].v : TEXT.has(c.v) && p++ >= 0 ? word().trim() : '';
      if (n && /^[CP]$/.test(w) && ch('_')) { p++; return call(w === 'C' ? 'comb' : 'perm', [n, box()]); }
    }
    p = was;
    return null;
  }
  // one thing, without what stands after it (^, !, %)
  function one(): Tree {
    const t = T[p++] || fail('something is missing at the end'), v = t.v;
    if (t.t === 'num') return v.includes('(') ? group([prod(false, recurring(v).map((n, i) => ({ op: i ? '/' : '', v: num(n) })))]) : num(v);
    if (t.t === 'str') return mk({ k: 'text' as const, text: '"' + v + '"' });
    if (t.t === 'ch') {
      if (v === '_' || v === '^' || v === '{') { p--; const c = choose(); if (c) return c; p++; }
      if (v === '{') { p--; return box(); }
      if (v === '(') { p--; return group(brackets(true) as Tree[]); }
      if (v === '[') { const l = rows(() => ch(']')); shut(']'); return mk({ k: 'matrix' as const, rows: l }); }
      if (v === '|') { inBars++; const e = whole(); inBars--; shut('|'); return call('abs', [e]); }
      if (v === '∞' || LETTER.test(v)) return letter(v);
      if (v === '□') return hole();
      if (v === '¬') return not(true);
      return fail(v === '^' || v === '_' ? 'a script without a base' : 'left over: ' + v);
    }
    if (v === 'left') {
      const from = p - 1, o = T[p++], b = o ? o.v : '';
      if (b === '(') { p -= 2; return group(brackets(true) as Tree[]); }
      if (b === '[' || b === 'lbrack') { const l = rows(() => cs('right')); p += 2; return mk({ k: 'matrix' as const, rows: l }); }
      if (!/^(?:\.|\||l?vert|\{|lbrace|langle|lfloor|lceil|Vert|lVert)$/.test(b)) fail('\\left' + b);
      if (b === '{' || b === 'lbrace') { const l = list(() => cs('right')); p += 2; return l.length > 1 ? mk(setOf(l)) : group(l); } // ({1, 2}, as in the field)
      spaces();
      const plain = cs('begin') && T.slice(p + 2, p + 8).map((q) => q.v).join('') === 'matrix' && ch('}', 8); // (a matrix without brackets of its own between two bars: its determinant, NG-531)
      const e = cs('right') ? none() : whole();
      if (!cs('right')) fail('a \\left is not closed');
      p += 2;
      if (b === '.') return valueAt(e, from);
      if (b === 'Vert' || b === 'lVert' || (o.t === 'cs' && b === '|')) return call('norm', [e]);
      return b === '|' || b === 'vert' || b === 'lvert' ? call(plain && e.k === 'matrix' ? 'det' : 'abs', [e]) : b === 'lfloor' ? call('floor', [e]) : b === 'lceil' ? call('ceil', [e]) : group([e]);
    }
    if (v === 'vert' || v === 'lvert' || v === 'lfloor' || v === 'lceil') {
      const e = whole(), c = T[p] ? T[p].v : '';
      if (c !== { vert: 'vert', lvert: 'rvert', lfloor: 'rfloor', lceil: 'rceil' }[v]) fail('a \\' + v + ' is not closed');
      p++;
      return v === 'lfloor' ? call('floor', [e]) : v === 'lceil' ? call('ceil', [e]) : call('abs', [e]);
    }
    if (/^[dtc]?frac$/.test(v)) { const d = derivative(); if (d) return d; if (rate()) fail('a derivative without its function'); const l = box(); return prod(false, [{ op: '', v: l }, { op: '/', v: box() }]); }
    if (v === 'sqrt') {
      let n: Tree | null = null;
      if (ch('[')) { p++; n = ch(']') ? hole() : whole(); need(']'); }
      const e = box();
      return n === null ? call('sqrt', [e]) : n.k === 'num' && n.text === '3' ? call('cbrt', [e]) : call('root', [e, n]);
    }
    if (v === 'substack' || v === 'boxed') return box(); // (one line of it: \right|_{\substack{x=1}})
    if (/^[dt]?binom$/.test(v)) return call('comb', [box(), box()]);
    if (v === 'neg' || v === 'lnot') return not(true);
    if (v === 'int' || v === 'intop') return integral();
    if (v === 'sum' || v === 'prod') {
      const { sub, sup } = limits();
      if (!sub || !sup) return fail('a sum without its limits');
      if (sub.k !== 'rel' || sub.op !== '=' || sub.l.k !== 'name') return fail('the index of a sum');
      return sure(v === 'sum' ? 'sum' : 'product', [body(), sub.r, sup, sub.l]);
    }
    if (v === 'lim') {
      spaces();
      if (!ch('_') || !ch('{', 1)) fail('a limit without its variable');
      p += 2;
      spaces();
      const x = variable();
      spaces();
      if (!T[p] || !TO.has(T[p].v)) fail('the variable of a limit');
      p++;
      // (x → 2⁺: from the right)
      let dir: Tree | null = null;
      const end = ((): number => { let deep = 0, k = p; for (; T[k]; k++) { if (T[k].t === 'ch' && T[k].v === '{') deep++; else if (T[k].t === 'ch' && T[k].v === '}' && deep-- === 0) break; } return k; })();
      const braced = !!T[end - 1] && T[end - 1].v === '}', at = end - (braced ? 2 : 1), s = T[at], from = at - (braced ? 2 : 1);
      if (s && s.t === 'ch' && (s.v === '+' || s.v === '-') && T[from] && T[from].v === '^' && (!braced || T[from + 1].v === '{')) { dir = s.v === '+' ? num('1') : mk({ k: 'neg' as const, x: num('1') }); T.splice(from, end - from); }
      const a = whole();
      need('}');
      const f = body();
      return sure('limit', dir ? [f, a, x, dir] : [f, a, x]);
    }
    if (v === 'begin') return matrix();
    if (TEXT.has(v)) {
      const s = word().trim();
      if (s === '¬' || s === 'not') return not(s === '¬');
      if (v === 'mathnormal' || v === 'mathup') return /^[\d.]+$/.test(s) ? num(s) : name(s);
      if (/^(?:0[xX](?=[ .]*[\dA-Fa-f])[\dA-Fa-f ]*(?:\.[\dA-Fa-f]+)?|0[bB][01 ]+(?:\.[01]+)?|0[oO][0-7 ]+(?:\.[0-7]+)?)$/.test(s)) return num(s.replace(/ /g, ''));
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) return mk({ k: 'date' as const, text: '"' + s + '"' });
      if (TIME.test(s)) return mk({ k: 'time' as const, text: s });
      if (v === 'mathit') return name(s, true);
      if (v === 'operatorname' || (s.length > 1 && /^[A-Za-z]+$/.test(s) && (ch('(') || cs('left')) && parse(s + '(1)').k === 'call')) return func(s === 'nCr' ? 'comb' : s === 'nPr' ? 'perm' : s === 'Re' || s === 'Im' ? s.toLowerCase() : ownFunction(s) ? s : SPELT.get(s) || s);
      if (v === 'mathrm' && /^[A-Za-z]$/.test(s) && isUnitName(name(s))) return { ...name(s), unit: true } as Tree; // (3\,\mathrm{m}: written with its space, 3 m, NG-549)
      const letters = /^[A-Za-z]{2,5}$/.test(s) && !told.has(s) && meaningOf(s).is === 'unknown' ? parse(s) : null; // (\\mathrm{ax}, which the textbook input makes of ax: the letters of a formula, as in the field)
      if (letters && letters.k === 'prod') return letters;
      return s ? name(unitNamed(s, ch('^') && ch('{', 1) && ch('-', 2) ? '^-' : '')) : fail('\\' + v + ' without a word'); // (\mathrm{gm}: as in the field, D-184)
    }
    if (v === '$') return name('$');
    if (v === 'placeholder' || v === 'square') { if (v === 'placeholder' && ch('{')) word(); return hole(); }
    if (NAMES.has(v)) return func(NAMES.get(v) as string);
    if (LETTERS.has(v)) return letter(LETTERS.get(v) as string);
    return fail(v === 'right' ? 'a \\right without \\left' : '\\' + v);
  }
  // one thing with its powers, !, %, °, ′ (each on all before it: 3!² is (3!)²)
  function factor(e: Tree = one(), after = false): Tree { // (after: a ±, the next one is of the two)
    for (;;) {
      if (ch('^')) {
        p++;
        if (cs('circ') || cs('degree') || (ch('{') && (cs('circ', 1) || cs('degree', 1)) && ch('}', 2))) { p += ch('{') ? 3 : 1; e = mk({ k: 'post' as const, op: '°', x: e }); continue; }
        if (ch('{') && cs('prime', 1) && ch('}', 2)) { p += 3; e = mk({ k: 'post' as const, op: '′', x: e }); continue; }
        const x = box();
        e = e.k === 'matrix' && x.k === 'name' && x.name === 'T' ? call('transpose', [e]) : mk({ k: 'pow' as const, base: e, exp: x });
        continue;
      }
      // ({^{\circ}}: the degree sign that takes a power after it)
      if (ch('{') && ch('^', 1) && ch('{', 2) && cs('circ', 3) && ch('}', 4) && ch('}', 5)) { p += 6; e = mk({ k: 'post' as const, op: '°', x: e }); continue; }
      // (5 nCr 2 of the key nCr)
      { const from = p; spaces(); const n = T[p] && TEXT.has(T[p].v) ? (isWord('nCr') ? 'comb' : isWord('nPr') ? 'perm' : '') : ''; if (n) { p += 6; spaces(); e = call(n, [e, starts() ? factor() : none()]); continue; } p = from; }
      if (T[p] && T[p].v === 'text' && (isWord('‰') || isWord('‱'))) { const op = isWord('‰') ? '‰' : '‱'; p += 4; e = mk({ k: 'post' as const, op, x: e }); continue; }
      // (± between two numbers is before all but !, as in the field: 12 ± 2π is (12 ± 2) · π; after anything else side() and products() take it, NG-510)
      { const from = p; spaces(); if ((!after && (cs('pm') || ch('±')) && (isMeasuredNumber(e) || e.k === 'hole') && !coinAfter()) || cs('ldots') || ch('…')) { const op = cs('pm') || ch('±') ? '±' : '…'; p++; spaces(); const r = starts() ? op === '±' ? tens(factor(one(), true), () => factor(one(), true)) : factor() : none(); e = mk(op === '±' ? (r.k === 'post' && /^[°′″]$/.test(r.op) ? { k: 'post' as const, op: r.op, x: mk(uncertain(e, r.x)) } : uncertain(e, r)) : { k: 'range' as const, op, l: e, r }); continue; } p = from; }
      const t = T[p], op = !t ? '' : t.t === 'cs' ? ({ '%': '%', degree: '°', circ: '°' } as Record<string, string>)[t.v] || '' : '!%°‰‱'.includes(t.v) ? t.v : t.v === "'" || t.v === '′' ? '′' : '';
      if (!op || (op === '%' && remains())) return e;
      p++;
      let bangs = op;
      if (op === '!') while (ch('!')) { p++; bangs += '!'; } // (5!!! is one factorial, not (5!!)!)
      e = mk({ k: 'post' as const, op: op === '!' ? bangs : op === '′' && (ch("'") || ch('′')) && p++ >= 0 ? '″' : op, x: e });
    }
  }
  // ± $5: of the $100 before it, not of the 100 (as in the field, ER-11)
  function coinAfter(): boolean { const was = p++; spaces(); const c = unit() && isCoin(one()); if (c) spaces(); const yes = c && !!T[p] && T[p].t === 'num'; p = was; return yes; }
  // what stands after a value, with none before it yet: % ° ! ^ ±
  const posts = (): boolean => ch('^') || ch('!') || ch('%') || ch('°') || cs('%') || cs('degree') || cs('circ') || cs('pm') || ch('±');
  // (5% 3 is a remainder, as in the field; (5%)3 has its brackets)
  function remains(): boolean { const from = p++; spaces(); const yes = starts(); p = from; return yes; }
  // may a factor begin here?
  function starts(): boolean {
    const t = T[p];
    if (!t) return false;
    if (t.t === 'num' || t.t === 'str') return true;
    if (t.t === 'ch' && t.v === '_') { const was = p, yes = choose() !== null; p = was; return yes; }
    if (t.t === 'ch') return '{([□∞¬'.includes(t.v) || (t.v === '|' && !inBars) || LETTER.test(t.v);
    return !(PRODUCT.has(t.v) || COMPARE.has(t.v) || LOGIC.has(t.v) || TO.has(t.v) || /^(?:right|rvert|vert|rfloor|rceil|end|\\|pm|mp|mathbin|%|degree|circ|colon)$/.test(t.v) || (t.v === 'mathrm' && T[p + 2] && T[p + 1].v === '{' && WORDS.some(isInfix)) || (t.v === 'text' && ['‰', 'and', 'or', 'xor', 'nand', 'nor'].some(isWord)));
  }
  // \mathrm{rem}, \text{and}: is the word at p this one?
  const isWord = (w: string): boolean => ch('{', 1) && T.slice(p + 2, p + 2 + w.length).map((x) => x.v).join('') === w && ch('}', 2 + w.length);
  // … and between two values? (rem with none after it is the unit: 2\,\mathrm{rem}, NG-102)
  const isInfix = (w: string): boolean => {
    if (!isWord(w) || w !== 'rem') return isWord(w);
    const was = p;
    p += 6; spaces();
    const more = starts() || ch('-') || ch('−');
    p = was;
    return more;
  };
  // factors side by side; toSpace: up to a space (the divisor of ÷); arg: the argument of a function without brackets, up to the next function. null: none
  // 30°15′20″ and 5′3″ side by side are one value (tree.ts, minutes)
  function parted(x: readonly Tree[], apart: ReadonlySet<Tree>): Tree[] {
    const out: Tree[] = [];
    for (let i = 0; i < x.length; i++) {
      const n = x[i], v: Term[] = [{ sign: '+', v: n }];
      if (n.k === 'post' && (n.op === '°' || n.op === '′')) for (const [m, op] of n.op === '°' ? [['′', 'arcmin'], ['″', 'arcsec']] : [['″', '″']]) {
        const y = x[i + 1];
        if (y && y.k === 'post' && y.op === m && y.x.k === 'num') { v.push({ sign: '+', v: mk({ k: 'post' as const, op, x: y.x }) }); i++; }
        // (5°26, 5'6: the last one without its sign, as on one line; 5° × 26 is no text of one line then, and the field gave nothing, TB-1)
        else if (y && y.k === 'num' && i + 2 === x.length && !apart.has(y) && n.x.k === 'num' && (n.op === '′' ? !/^\d{3}/.test(y.text) : !n.x.text.includes('.') && /^[1-5]?\d$/.test(y.text) && v.length === (op === 'arcmin' ? 1 : 2))) { v.push({ sign: '+', v: mk({ k: 'post' as const, op, x: y, bare: true as const }) }); i++; }
      }
      out.push(v.length === 1 ? n : group([mk({ k: 'sum' as const, x: v })]));
    }
    return out;
  }
  // r, or r × 10^3 where that stands: one number after ±, as before it (tree.ts, NG-512)
  function tens(r: Tree, more: () => Tree | null): Tree {
    const was = p;
    spaces();
    if (isNumber(r) && T[p] && PRODUCT.get(T[p].v) === '×') {
      p++; spaces();
      if (T[p] && T[p].t === 'num' && T[p].v === '10' && ch('^', 1)) return prod(false, [{ op: '', v: r }, { op: '×', v: more() || none() }]);
    }
    p = was;
    return r;
  }
  const pm = (): boolean => { spaces(); return cs('pm') || ch('±'); };
  function side(toSpace: boolean, arg: boolean, after = false): Tree | null { // (after: a ±)
    const x: Tree[] = [], apart = new Set<Tree>(); // (apart: with a space before it)
    let minus = '', gapped = false;
    spaces();
    if (ch('-') || ch('−')) { p++; minus = '−'; spaces(); }
    while (starts() && !(arg && x.length > 0 && T[p].t === 'cs' && (NAMES.has(T[p].v) || T[p].v === 'operatorname'))) { const wide = x.length > 0 && gapped; x.push(factor(one(), after)); if (wide) apart.add(x[x.length - 1]); const gap = spaces(); gapped = !!gap; if (x.length === 1 && isCoin(x[0]) && T[p] && T[p].t === 'num') continue; /* (100 ÷ $20: by the $20) */ if (gap && toSpace) break; if (toSpace && x.length === 1 && isUnitName(x[0]) && !unit()) break; } // (5 m/s sin x: the 5 m/s times it, NG-522)
    if (!x.length) return minus ? mk({ k: 'neg' as const, x: none() }) : null;
    const y = parted(x, apart);
    let e: Tree = y.length === 1 ? y[0] : prod(true, y.map((v, i) => ({ op: i ? '×' : '', v })));
    // (9 m ± 1 cm; after the unit in 2 m/s ± 0.1 m/s it is of all of it: products())
    while (!after && pm() && !((toSpace || within) && unitsOnly(e))) { p++; const per = quantity(), r = tens(side(false, arg, true) || none(), () => side(false, arg, true)); e = mk(uncertain(e, per || (r.k === 'prod' && !r.side && isQuantity(r)) ? perUnits(r) : r)); }
    return minus ? mk({ k: 'neg' as const, x: e }) : e;
  }
  function product(toSpace: boolean): Tree {
    spaces();
    if (ch('+') || ch('-') || ch('−')) { const plus = T[p++].v === '+', e = product(toSpace); return plus ? Object.assign({}, e, { plus: true as const }) : mk({ k: 'neg' as const, x: e }); }
    return side(toSpace, false) || (posts() ? factor(none()) : none());
  }
  // is there a unit at p?
  function unit(): boolean {
    const was = p, yes = !!T[p] && (T[p].t === 'ch' ? LETTER.test(T[p].v) || /\p{Sc}/u.test(T[p].v) : T[p].v === '$' || TEXT.has(T[p].v) || LETTERS.has(T[p].v)) && isUnitName(one());
    p = was;
    return yes;
  }
  // a number and a unit after it, at p; 60±5 km/h too (ER-6)
  function quantity(): boolean {
    const was = p;
    spaces();
    let yes = !!T[p] && T[p].t === 'num';
    if (yes) { p++; if (pm()) { p++; spaces(); if (T[p] && T[p].t === 'num') p++; } spaces(); yes = unit(); } else if (T[p] && /^[dt]?frac$/.test(T[p].v) && [1, 4].every((k) => ch('{', k) && T[p + k + 1].t === 'num' && ch('}', k + 2))) { p += 7; spaces(); yes = unit(); } else if (unit() && isCoin(one())) { spaces(); yes = !!T[p] && T[p].t === 'num'; } // ($100 ÷ $20/h, USD 100 ÷ USD 20/h: as in the field, WR-1)
    p = was;
    return yes;
  }
  // 10 m and /s after it, 2 N and ·m; 2 W and /(m·K) (WR-2, WR-10)
  function perUnits(l: Tree): Tree {
    for (let r = l; ;) {
      spaces();
      const was = p;
      const by = ch('/') || cs('div') ? '/' : ch('·') || cs('cdot') ? '×' : '';
      if (!by) return r;
      p++;
      const u = side(true, false);
      if (!u || !(isUnitName(u) || (by === '/' && u.k === 'group' && unitsOnly(u)))) { p = was; return r; }
      r = prod(false, [...(r.k === 'prod' && !r.side ? r.x : [{ op: '', v: r }]), { op: by, v: u }]);
    }
  }
  // l and the ± at p, with what is after it
  function spread(l: Tree): Tree {
    const q = measured(l);
    p++;
    const per = quantity();
    let r = tens(side(false, false, true) || none(), () => side(false, false, true));
    if (per || (r.k === 'prod' && !r.side && isQuantity(r))) r = perUnits(r); // (5 (m/s) ± 1 m/s too)
    const n = mk(uncertain(q.l, r));
    return q.before.length ? oneNumber(q.before.concat({ op: '×', v: n }), 0) : n;
  }
  // (within: in a value after × or ÷, whose unit takes no ± for itself: 5 N·m ± 0.1 N·m, ER-9)
  let within = false;
  function products(): Tree { const was = within; within = false; const r = factors(); within = was; return r; }
  function factors(): Tree {
    let l = product(false), row: Factor[] | null = null; // (row: the factors that l is made of, when it was made here)
    for (;;) {
      spaces();
      const t = T[p];
      if (!t) return l;
      if (pm()) {
        l = spread(l);
        row = l.k === 'prod' && !l.side ? l.x.slice() : null;
        continue;
      }
      let op = PRODUCT.get(t.v) || '';
      if (op) p++;
      else if (t.v === '%' && remains()) { op = '%'; p++; } else if (t.v === 'mathbin' && ch('{', 1) && cs('%', 2) && ch('}', 3)) { op = '%'; p += 4; } else if (t.v === 'mathbin' && ch('{', 1) && ch('.', 2) && (cs('times', 3) || cs('div', 3) || cs('wedge', 3)) && ch('}', 4)) { op = cs('times', 3) ? '.*' : cs('div', 3) ? './' : '.^'; p += 5; } else if (t.v === 'mathrm' && WORDS.some(isInfix)) { op = WORDS.find(isInfix) as string; p += 3 + op.length; }
      // (3 ÷ 2 x: a factor after the space, on all before it)
      else if (starts()) { const r = side(false, false) as Tree; l = prod(true, [{ op: '', v: l }, { op: '×', v: r }]); row = null; continue; } else return l;
      // (9 m ÷ 2 s and 50 m ÷ 10 m/s: a quantity by a quantity, as in the field, NG-514)
      const by = op === 'mod' || op === 'rem' || op === '%' ? quantity() : (op === '÷' || op === '/') && isQuantity(l) && quantity();
      within = true; let r = by ? perUnits(side(false, false) as Tree) : product(op === '÷' || op === '/'); within = false;
      if (by && op !== 'mod' && op !== 'rem' && op !== '%' && pm() && isQuantity(r)) r = spread(r); // (100 km ÷ 60 km/h ± 5 km/h, ER-9)
      const f: Factor = op === '÷' ? { op: '/', v: r, typed: '÷' } : op === '%' ? { op: 'rem', v: r, typed: '%' } : { op, v: r };
      row = row ? row.concat(f) : [{ op: '', v: l }, f];
      l = prod(false, row);
      if (op === '×' && beginsMeasured(r)) { l = oneNumber(row, 0); row = l.k === 'prod' && !l.side ? l.x.slice() : null; } // (1.5 × 10^3 ± 5: 1.5 × 10^3 is one number)
    }
  }
  function sum(): Tree {
    const from = p, x: Term[] = [{ sign: '+', v: products() }];
    for (;;) {
      spaces();
      const sign = ch('+') ? '+' as const : ch('-') || ch('−') ? '−' as const : null;
      if (!sign) {
        // (a date, with two digits for the month and the day: 2026-12-23. 4878 − 7 − 2 is a subtraction: the reviewer, 12-23, NG-26)
        const d = x.length === 3 && p - from === 5 ? T.slice(from, p).map((t) => t.v).join('') : '';
        if (/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/.test(d)) return mk({ k: 'date' as const, text: '"' + d + '"' });
        return x.length === 1 ? x[0].v : mk({ k: 'sum' as const, x });
      }
      p++;
      x.push({ sign, v: products() });
    }
  }
  // 1 < 2 < 3 is 1 < 2 and 2 < 3
  function compare(): Tree {
    const l: Tree[] = [], first = sum();
    let last = first;
    for (;;) {
      spaces();
      const op = T[p] && COMPARE.get(T[p].v);
      if (!op) return !l.length ? first : l.length === 1 ? l[0] : mk({ k: 'logic' as const, op: 'and', x: l });
      p++;
      const r = sum();
      l.push(mk({ k: 'rel' as const, op, l: last, r }));
      last = r;
    }
  }
  // (one word of the level again and again is one row)
  function logic(words: readonly string[], inner: () => Tree): Tree {
    let l = inner(), op = '', x: Tree[] = [];
    for (;;) {
      spaces();
      const t = T[p], here = t ? (t.v === 'text' ? words.find(isWord) : words.find((w) => LOGIC.get(t.v) === w)) : undefined;
      if (here === undefined) return l;
      p += t.v === 'text' ? 3 + here.length : 1;
      x = (here === op ? x : [l]).concat(inner());
      op = here;
      l = mk({ k: 'logic' as const, op, x: /^(?:and|or)$/.test(op) ? x.map((q) => logical(q)) : x });
    }
  }
  function whole(): Tree {
    const l = logic(['xor'], () => logic(['or', 'nor'], () => logic(['and', 'nand'], compare)));
    if (!T[p] || T[p].t !== 'cs' || !TO.has(T[p].v)) return l;
    p++;
    const u = whole();
    return mk({ k: 'to' as const, x: l, to: u.k === 'name' ? u.name : u.k === 'call' && u.name === 'base' && u.args.length === 1 ? 'base ' + typedText(u.args[0]) : u.k === 'hole' && u.open ? '\uE000' : typedText(u) }); // (hex and ° are read only after to)
  }
  spaces();
  // (a := 5, f(x) := x²: NG-534)
  const at = T.findIndex((t, k) => t.t === 'ch' && t.v === ':' && !!T[k + 1] && T[k + 1].v === '=');
  if (at > 0) {
    const head = T.slice(p, at).filter((t) => !(t.t === 'cs' && (SPACE.has(t.v) || TEXT.has(t.v) || t.v === 'left' || t.v === 'right')) && !/^[{}]$/.test(t.v)).map((t) => (t.t === 'cs' ? LETTERS.get(t.v) || '\\' + t.v : t.v)).join('');
    if (/^[\p{L}_][\p{L}\p{N}_]*(?:\([^()]*\))?$/u.test(head)) { p = at + 2; spaces(); const x = whole(); if (p < T.length) fail('left over: ' + T[p].v); return mk({ k: 'define' as const, head: head + ' :=', x: angles(x) }); }
  }
  let e = whole();
  // (a ")" too many closes all before it: 2)·3 is (2)·3)
  while (ch(')')) { T.unshift({ t: 'ch', v: '(' }); p = 0; e = whole(); }
  if (p < T.length && ch(',')) { const l = [e]; while (ch(',')) { p++; l.push(whole()); spaces(); } e = mk({ k: 'list' as const, x: l, open: true }); } // (1, 2)
  if (p < T.length) fail('left over: ' + T.slice(p).map((t) => t.v).join(''));
  return angles(e);
}
