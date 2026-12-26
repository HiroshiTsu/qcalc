// QCalc core: the evidence of a text that is made of another one (D-189, SOUDAN-231.md 6): what the textbook input wrote (LaTeX) and the expression made of it, what a voice said and the
// expression of it. Whoever makes it is large and keeps growing; here only the marks of both are counted, without the maker: every digit, every point, every word or letter, every sign. A mark that is
// in one and not in the other, and that no rule of the notation explains, stops it. Nothing here reads an expression.
import { gate } from './gate.ts';
import type { Passed, Stop } from './gate.ts';
import { INFIX_NAMES } from './functions.ts';
import { meaningOf } from './meaning.ts';
import { GREEK_FN } from './symbols.ts';
import { LETTERS } from './texread.ts';
import { JA_UNITS } from './spoken.ts';

/** The marks of a text: how often each is in it. */
export type Marks = Map<string, number>;
const put = (m: Marks, k: string, n = 1): void => { const v = (m.get(k) || 0) + n; if (v) m.set(k, v); else m.delete(k); };
// one name for each sign, however it is written
const SAME: Readonly<Record<string, string>> = Object.freeze({ '·': '×', '⋅': '×', '*': '×', '∗': '×', '÷': '/', '∕': '/', '−': '-', '–': '-', '′': "'", ',': ';', '∫': 'f:integrate', '∑': 'f:sum', 'Σ': 'f:sum', '∏': 'f:product', 'Π': 'f:product', '∂': 'f:diff', 'µ': 'μ', '\u2024': 'point', 'ϕ': 'φ', 'ϵ': 'ε', 'ϑ': 'θ', '\\': '' });
const IGNORED = /[\s()[\]{};,"“”&\u00a0□\uE000]/;
// a function, by the way it may be written too: |x| and abs(x), ∛x and √ with its 3, sin⁻¹ and arcsin, Γ(5) and gamma(5), the matrix between bars
const GREEK: ReadonlyMap<string, string> = new Map(Object.entries(GREEK_FN).map(([l, f]): [string, string] => [f.name, l]).concat([['gamma', 'Γ']]));
const AS: Readonly<Record<string, string>> = Object.freeze({ abs: '||', det: '||', norm: '‖‖', cbrt: '√3', root: '√', sqrt: '√', perm: 'P', comb: 'C', transpose: '^T' });
function fn(m: Marks, f: string): void {
  const inv = /^(?:arc|ar)(?=\w)/.exec(f), of = inv ? nameOf(f.slice(inv[0].length)) : '';
  if (AS[f]) for (const c of AS[f]) put(m, c); else if (GREEK.has(f)) put(m, GREEK.get(f)!); else if (of) { put(m, 'f:' + of); put(m, '^'); put(m, '-'); put(m, '1'); } else put(m, 'f:' + f);
}
const nameOf = (w: string): string => { const x = INFIX_NAMES.includes(w) || w === 'base' ? null : meaningOf(w, '('); return x && x.is === 'function' ? x.name : ''; };
// a word: the function that it names before a bracket, a unit by the name it has in the engine, or its letters one by one (abx, a·b·x)
function word(m: Marks, w: string, called: boolean): void {
  if (w === 'rem') { put(m, '%'); return; } // (5%x is a remainder in the field too)
  const f = called ? nameOf(w) : '', u = !f && w.length > 1 ? meaningOf(w) : null;
  if (f) fn(m, f); else for (const c of u && u.is === 'unit' ? u.name : w) put(m, SAME[c] === undefined || /\p{L}/u.test(c) && !/[ΣΠ]/.test(c) ? c : SAME[c]);
}
const sign = (m: Marks, k: string): void => { if (k === '″') put(m, "'", 2); else if (k === '∛') fn(m, 'cbrt'); else if (k.length > 1) for (const c of k) put(m, c); else if (SAME[k] !== '') put(m, SAME[k] === undefined ? k : SAME[k]); };
/** The marks of an expression, as it is typed. */
export function marksOf(s: string): Marks {
  const m: Marks = new Map();
  for (const k of s.matchAll(/(\p{L}[\p{L}_]*)(?=(\d*(?:\^[-−]?\d+|[⁻¹²³]+)?\()?)|(\d)|(\.)(?=\d)|<=|>=|!=|:=|[^]/gu)) {
    if (k[1]) word(m, k[1], !!k[2]); else if (k[4]) put(m, 'point'); else if (!IGNORED.test(k[0])) sign(m, k[0]);
  }
  return m;
}
/** What is in made and not in from, and the other way round: the first mark of each that no allowance explains ('' for none). may: of each mark how many may be gone (−) or be new (+). */
export function differs(from: Marks, made: Marks, gone: Marks, more: Marks): string {
  for (const [k, n] of from) if (n - (made.get(k) || 0) > (gone.get(k) || 0)) return k;
  for (const [k, n] of made) if (n - (from.get(k) || 0) > (more.get(k) || 0)) return k;
  return '';
}

// ---- the LaTeX of the textbook input
const SIGN: Readonly<Record<string, string>> = Object.freeze({ times: '×', cdot: '×', ast: '×', div: '/', pm: '±', mp: '∓', '%': '%', degree: '°', circ: '°', le: '≤', leq: '≤', leqq: '≤', leqslant: '≤', ge: '≥', geq: '≥', geqq: '≥', geqslant: '≥', ne: '≠', neq: '≠', lt: '<', gt: '>', approx: '≈', equiv: '=',
  prime: "'", ldots: '…', dots: '…', cdots: '…', neg: '¬', lnot: '¬', '$': '$', int: 'f:integrate', intop: 'f:integrate', sum: 'f:sum', prod: 'f:product', partial: 'd', differentialD: 'd', binom: 'C', lfloor: 'f:floor', lceil: 'f:ceil', lvert: '|', rvert: '|', vert: '|', '|': '‖', lVert: '‖', rVert: '‖' });
const SAID: Readonly<Record<string, string>> = Object.freeze({ bmod: 'mod', mod: 'mod', land: 'and', wedge: 'and', and: 'and', lor: 'or', vee: 'or', or: 'or', to: 'to', rightarrow: 'to', longrightarrow: 'to', mapsto: 'to' });
const SILENT = /^(?:left|right|[,;:! ]|q?quad|enspace|(?:thin|med|thick|negthin|nobreak)space|(?:display|text)style|mathstrut|(?:no)?limits|rfloor|rceil|[lr]brack|[{}\\]|middle|placeholder|square|over(?:line)?|begin|end|mathbin)$/;
// what stands below and above ∫, Σ, ∏ and lim is no power, the = below a Σ and the → of a lim no sign of the expression: they are taken away there, and nowhere else
function limitsOff(s: string): string {
  let out = '', at = 0;
  for (const m of s.matchAll(/\\(?:int|intop|sum|prod|lim)(?![A-Za-z])/g)) {
    let i = m.index + m[0].length;
    if (i < at) continue;
    out += s.slice(at, i);
    for (let g; (g = /^(?: |\\(?:no)?limits(?![A-Za-z]))*([_^]) */.exec(s.slice(i))); ) {
      let j = i + g[0].length, deep = 0;
      const from = j;
      do { if (s[j] === '\\') j += (/^\\[A-Za-z]+/.exec(s.slice(j)) || ['12'])[0].length - 1; else if (s[j] === '{') deep++; else if (s[j] === '}') deep--; j++; } while (deep > 0 && j < s.length);
      const t = s.slice(from, j);
      out += ' ' + (g[1] === '^' ? limitsOff(t) : m[0] === '\\lim' ? t.replace(/\\(?:to|rightarrow)(?![A-Za-z])/, ' ').replace(/\^ *(?:\{ *([+-]) *\}|([+-]))/, (_, a?: string, b?: string) => ((a || b) === '+' ? ' 1 ' : ' -1 ')) : t.replace('=', ' '));
      i = j;
    }
    at = i;
  }
  return out + s.slice(at);
}
/** The marks of a LaTeX, with what the notation itself explains: the d of dx, the = below a Σ, the power that is a limit. */
export function marksOfTeX(latex: string, comma: boolean): { readonly marks: Marks; readonly gone: Marks; readonly more: Marks; readonly over: number } {
  const marks: Marks = new Map(), gone: Marks = new Map([['×', Infinity]]), more: Marks = new Map([['×', Infinity]]), over: Marks = new Map();
  let s = limitsOff(latex).replace(/\\(?:left|right) *\./g, ' ').replace(/\\_/g, '_').replace(/\.\\wedge(?![a-z])/g, '.^').replace(/(\d)[Eᴇ] *$/, '$1').replace(/\.(?= *\\overline)/g, ' ').replace(/\\(?:begin|end) *\{(\w+)\*?\}(?: *\{[lcr|]*\})?/g, (_, e: string) => (e === 'vmatrix' ? ' | ' : ' '));
  s = s.replace(/\{,\}/g, () => { if (!comma) put(more, 'point'); return comma ? ',' : ' '; });
  // (1.234.567 and 1.234,5 are 1234567 and 1234.5; 1.234 keeps its point, and is asked)
  if (comma) s = s.replace(/(?<![\d.])\d{1,3}(?:\.\d{3})+(?![\d.])(,(?=\d))?/g, (n, c?: string) => (c || n.split('.').length > 2 ? n.replace(/\./g, '') : n)).replace(/(\d),(?=\d)/g, '$1.');
  // (nCr and nPr of the keys; ₅C₂)
  s = s.replace(/\\(?:mathrm|operatorname|text) *\{n([CP])r\}/g, ' $1 ').replace(/\^( *\{?\d+\}? *[CP] *_)/g, '$1');
  // (0.1\overline{6} is the fraction 1/6: its digits are others)
  if (/\\overline *\{? *\d/.test(s)) for (const c of '0123456789/') { put(gone, c, 99); put(more, c, 99); }
  if (/\\overline *\{? *\d/.test(s)) put(gone, 'point', 99);
  // (d/dx, d²/dx²: the function, its variable, and the order once)
  const D = '(?:\\\\(?:mathrm|operatorname) *\\{d\\}|\\\\differentialD *|\\\\partial *|d)', N = ' *(?:\\^ *(?:\\{ *(\\d+) *\\}|(\\d)))? *';
  s = s.replace(new RegExp('\\\\[dtc]?frac *\\{ *' + D + N + '(?=[^}]*\\} *\\{ *' + D + ')', 'g'), (_, a?: string, b?: string) => { put(marks, 'f:diff'); return ' {'; });
  // (its order is said twice)
  s = s.replace(new RegExp('(\\} *\\{ *)' + D + '( *\\p{L}) *\\^', 'gu'), (t, a: string, v: string) => (marks.has('f:diff') ? a + v + ' ' : t)).replace(new RegExp('(\\{ *\\} *\\{ *)' + D, 'g'), '$1');
  // (a value put in, … |_{x = 3}: where x = 3; of a derivative its place)
  s = s.replace(/\\right *(?:\||\\vert) *_ *\{( *\p{L} *=)?/gu, (_, v?: string) => (marks.has('f:diff') && v ? (put(more, '1'), ' {') : ' {\\text{where}' + (v || '')));
  // (+5, −+5: a plus that adds nothing)
  s = s.replace(/((?:^|[-−+({[=,;]|\\(?:times|cdot|div|pm|left *[([])) *)\+/g, '$1 ');
  // (the d of dx, and the x that an ∫ over x is written without; dx/x is 1/x)
  if (/\\int(?:op)?(?![A-Za-z])/.test(s)) {
    let n = (s.match(/\\int(?:op)?(?![A-Za-z])/g) || []).length;
    s = s.replace(new RegExp('\\{ *' + D + '(\\p{L}) *\\}', 'gu'), (t, v: string) => (n ? ' {1 ' + t.slice(1).replace(new RegExp(D), '').replace(v, () => { n--; return v === 'x' ? (put(over, 'x'), ' ') : v; }) : t));
    for (let k = n; k > 0; k--) s = s.replace(new RegExp(D + ' *(\\p{L}|\\\\[a-z]+|\\\\mathit *\\{\\w\\})(?![^]*' + D + ' *(?:\\p{L}|\\\\[a-z]+|\\\\mathit))', 'u'), (_, v: string) => (v === 'x' ? (put(over, 'x'), ' ') : ' ' + v + ' '));
  }
  for (const k of s.matchAll(/\\(text|mathrm|mathit|textrm|mathbf|mathsf|operatorname|textit|mbox|mathnormal|mathup) *\{([^{}]*)\}(?=( *(?:\^ *(?:\{[^{}]*\}|\w))? *(?:\\left *)?\()?)|\\([A-Za-z]+|[^A-Za-z])|(\p{L})|(\d)|(\.)(?=\d)|[^]/gu)) {
    if (k[1]) { for (const p of k[2].matchAll(/(\p{L}[\p{L}_]*)|\\([A-Za-z]+)|(\.)(?=\d)|[^\s\\]/gu)) if (p[1]) word(marks, p[1], !!k[3] || k[1] === 'operatorname'); else if (p[2]) named(p[2]); else if (p[3]) put(marks, 'point'); else if (!IGNORED.test(p[0])) sign(marks, p[0]); } else if (k[4]) named(k[4]); else if (k[5]) put(marks, SAME[k[5]] || k[5]);
    else if (k[7]) put(marks, 'point'); else if (!IGNORED.test(k[0]) && k[0] !== '_') sign(marks, k[0]);
  }
  function named(c: string): void {
    if (/^[dtc]?frac$/.test(c)) put(marks, '/'); else if (c === 'sqrt') put(marks, '√');
    else if (SIGN[c]) { put(marks, SIGN[c]); if (c === 'circ' || c === 'prime') put(gone, '^'); }
    else if (SAID[c]) for (const l of SAID[c]) put(marks, l);
    else if (LETTERS.has(c)) { const l = LETTERS.get(c)!; put(marks, SAME[l] || l); } else if (!SILENT.test(c) && nameOf(c)) fn(marks, nameOf(c)); else if (!SILENT.test(c)) put(marks, '\\' + c);
  }
  return { marks, gone, more, over: over.get('x') || 0 };
}
/** The first mark of the LaTeX that the expression made of it has not, or that it has and the LaTeX has not; '' when all is there. */
export const texDiffers = (latex: string, made: string, comma: boolean): string => { const t = marksOfTeX(latex, comma); let n = t.over; return differs(t.marks, marksOf(made.replace(/, \\?x\)/g, (v) => (n-- > 0 ? ')' : v))), t.gone, t.more); };
/** The gate behind the reader of the textbook input: made, when all of the LaTeX is in it; else what is not. */
export const ofTeX = (latex: string, made: string, comma: boolean): Passed<string> | Stop => stopAt('textbook', made, texDiffers(latex, made, comma));
// (a mark as it is said: sin, not f:sin)
const stopAt = (name: string, made: string, mark: string): Passed<string> | Stop => gate(name, made, () => (mark ? { what: mark.replace(/^f:|^\\\\/, '').replace('point', '.') } : null)) as Passed<string> | Stop;

// ---- what a voice said (spoken.ts): the numbers are added up word by word here, not read by its patterns; every other word has its marks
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
  const rest = total % ONE;
  return total / ONE + (rest ? '.' + String(rest).padStart(15, '0').replace(/0+$/, '') : '');
}
// (the words, each with what it is: a longer one before one that it begins with. ~ is nothing by itself)
const SPOKEN: readonly (readonly [string, string])[] = [['multiplied by|times|multiply|product|かけて|かける|掛けて|掛ける|倍', '×'], ['divided by|divide|over|割って|割る|わって|わる|分の', '/'], ['plus|add|sum|足して|足す|たして|たす|プラス', '+'],
  ['minus|negative|subtract|difference|off|引いて|引く|引き|引|ひいて|ひく|マイナス|オフ', '-'], ['squared', '^2'], ['cubed', '^3'], ['power|raised to|乗', '^'], ['factorial|階乗', '!'], ['cube root', '√3'], ['square root|平方根|ルート', '√'], ['per ?cent|パーセント', '%'], ['degrees?|度', '°'],
  ['half|半分', '1/2'], ['quarters?', '/4'], ['pi|円周率|パイ', 'π'], ['cosine|cos|コサイン', 'f:cos'], ['tangent|tan|タンジェント', 'f:tan'], ['sine|sin|サイン', 'f:sin'], ['natural log', 'f:ln'], ['the|of|and|by|from|to|into|between|what|whats|is|calculate|equals?|の|は|いくつ|イコール|かっこ閉じる?|かっことじる|かっこ|括弧閉じる?|括弧|’s|\'s|[?=]', '~']];
const NUMBERS = '(?:(?:' + [...VALUE_OF.keys(), 'hundred', '[mbtr]+illion', 'thousand'].join('|') + ')(?![a-z])|[\\d〇一二三四五六七八九十百千万億兆.点]+)';
/** The marks of what was said. */
export function marksOfVoice(said: string): Marks {
  const m: Marks = new Map();
  let s = said.toLowerCase().replace(/[\u00a0\s]+/g, ' ').replace(/(\d) ?x ?(?=\d)/g, '$1×').replace(/²/g, '^2').replace(/³/g, '^3').replace(/の半分/g, '/2').trim();
  // (add 5 and 6 and 7: a + for each value after the first)
  if (/^(?:what(?: i|')s )?(?:add|(?:the )?sum of) /.test(s)) { const n = (s.match(/(?<!hundred|thousand|illion) and /g) || []).length; if (n > 1) put(m, '+', n - 1); }
  const take = (r: RegExp): string => { const k = r.exec(s); if (k) s = s.slice(k[0].length); return k ? k[0] : ''; };
  const num = (t: string): void => { for (const c of t) put(m, c === '.' ? 'point' : c); };
  while (s) {
    let w = '';
    if (take(/^ /)) continue;
    // (3割5分: 35 %; 5 to the 3rd; three point one four)
    if ((w = take(/^(?:\d|[一二三四五六七八九十])割(?:(?:\d|[一二三四五六七八九])分)?(?![るっり])/))) { const [a, b] = w.split('割'); num(String(Number(valueOf([...a])) * 10 + Number(b ? valueOf([b[0]]) : 0))); put(m, '%'); continue; } // num-ok: count
    if ((w = take(/^(?:to the |to )?(?:\d+(?:st|nd|rd|th)|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)s?(?: power)?(?![a-z])/))) {
      const n = /\d+/.exec(w), at = ['second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'].findIndex((o) => w.includes(o));
      num(n ? n[0] : String(at + 2)); put(m, /^to|power/.test(w) ? '^' : '/'); continue;
    }
    if ((w = take(/^(?:and )?(?:a|one) (?:half|third|quarter)(?![a-z])/))) { if (/^and/.test(w)) put(m, '+'); num('1'); put(m, '/'); num(/half/.test(w) ? '2' : /third/.test(w) ? '3' : '4'); continue; }
    if (take(new RegExp('^to the (?=' + NUMBERS + ')'))) { put(m, '^'); continue; }
    if ((w = take(new RegExp('^point(?: (?:\\d|' + [...VALUE_OF.keys()].slice(0, 10).join('|') + ')(?![a-z]))+')))) { put(m, 'point'); num(w.split(' ').slice(1).map((d) => (VALUE_OF.has(d) ? VALUE_OF.get(d) : d)).join('')); continue; }
    if ((w = take(new RegExp('^' + NUMBERS + '(?:[ -]*(?:(?<=hundred |thousand |illion )and )?' + NUMBERS + ')*')))) { num(valueOf(w.match(/[a-z]+|[\d.]+|[^\sa-z\d.]/g)!.filter((x) => x !== 'and' && x !== '-'))); continue; }
    const k = SPOKEN.find(([r]) => new RegExp('^(?:' + r + ')(?![a-z])').test(s));
    if (k) { take(new RegExp('^(?:' + k[0] + ')')); if (k[1][0] === 'f') put(m, k[1]); else for (const c of k[1]) if (c !== '~') put(m, c); continue; }
    // (a unit or a name as it is written, or what it is called)
    const u = Array.from(JA_UNITS.keys()).find((x) => s.startsWith(x));
    if (u) { s = s.slice(u.length); for (const c of JA_UNITS.get(u)!) put(m, c.toLowerCase()); } else { sign(m, IGNORED.test(s[0]) ? '\\' : s[0]); s = s.slice(1); }
  }
  return m;
}
/** The gate behind spoken.ts: made, when every number, sign and unit that was said is in it, and nothing else. */
export function ofVoice(said: string, made: string): Passed<string> | Stop {
  const free: Marks = new Map([['×', Infinity]]);
  return stopAt('voice', made, differs(marksOfVoice(said), marksOf(made.toLowerCase()), free, free));
}
