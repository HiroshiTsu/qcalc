// QCalc core: the mathematical symbols written for the engine (D-054 ③, 2.2.0). The ledger of the symbols (plan/symbols-d054, QCalc実装2)
// measured 2.1.1: symbols of textbooks and of the standard that the field sent to the engine as they were, and that the engine read
// wrongly (≦ ≧, ¬, ₅C₂, log₂(8)) or not at all (Γ(5), ∜, ℯ, ⅈ, ‖v‖). toEngine writes them in the engine's form, as the page does with
// nCr( and ∛. It works on the text only (no number is read: the precision rule), in time linear in the length (each pass reads the text
// once; the parentheses are matched once per pass), and gives the same string back when none of these symbols is in it.
// The symbols whose meaning is to be decided by the owner (the README of plan/symbols-d054: log without a base, 6÷2(1+2), a Greek letter
// alone, ≈ ≒ in a calculation, 0^0) and ′ ″ (feet and inches, or minutes and seconds of an angle) are not changed here.

const SUB: { readonly [c: string]: string } = Object.freeze({ '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ᵣ': 'r' });
const subDigits = (s: string): string => { let o = ''; for (const c of s) o += SUB[c]; return o; };
const isWord = (c: string | undefined): boolean => !!c && /[\p{L}\p{N}_]/u.test(c);
const ANY = /[≦≧¬₀-₉ₙᵣΓ∜ℯⅇⅈ‖]/u;

// the index of the ")" that closes each "(" of s (−1 when it is not closed), in one pass
function closers(s: string): Int32Array {
  const out = new Int32Array(s.length).fill(-1), open: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 40) open.push(i);
    else if (c === 41 && open.length) out[open.pop() as number] = i;
  }
  return out;
}
// edits of s, apart and in order: each deletes `del` characters at `at` and puts `ins` there
type Edit = { at: number; del: number; ins: string };
function apply(s: string, edits: Edit[]): string {
  if (!edits.length) return s;
  edits.sort((a, b) => a.at - b.at);
  let out = '', last = 0;
  for (const e of edits) { out += s.slice(last, e.at) + e.ins; last = e.at + e.del; }
  return out + s.slice(last);
}

// log₂(x) → log(x, 2): "log" not inside a longer name, subscript digits, spaces, then a "(" that is closed
function logBase(s: string): string {
  if (s.indexOf('log') < 0) return s;
  const close = closers(s), edits: Edit[] = [];
  for (let i = s.indexOf('log'); i >= 0; i = s.indexOf('log', i + 3)) {
    if (isWord(s[i - 1])) continue;
    let j = i + 3, base = '';
    while (j < s.length && SUB[s[j]] !== undefined && /\d/.test(SUB[s[j]])) { base += SUB[s[j]]; j++; }
    if (!base) continue;
    let k = j;
    while (k < s.length && (s[k] === ' ' || s[k] === '\u00a0')) k++;
    if (s[k] !== '(' || close[k] < 0) continue;
    edits.push({ at: i, del: k - i, ins: 'log' }, { at: close[k], del: 0, ins: ', ' + base });
  }
  return apply(s, edits);
}

// ∜(x) → root((x), 4), ∜16 → root(16, 4)
function fourthRoot(s: string): string {
  if (s.indexOf('∜') < 0) return s;
  const close = closers(s), edits: Edit[] = [];
  for (let i = s.indexOf('∜'); i >= 0; i = s.indexOf('∜', i + 1)) {
    let k = i + 1;
    while (k < s.length && s[k] === ' ') k++;
    if (s[k] === '(' && close[k] >= 0) { edits.push({ at: i, del: k - i, ins: 'root(' }, { at: close[k] + 1, del: 0, ins: ', 4)' }); continue; }
    let e = k;
    while (e < s.length && (isWord(s[e]) || s[e] === '.')) e++;
    if (e > k) edits.push({ at: i, del: k - i, ins: 'root(' }, { at: e, del: 0, ins: ', 4)' });
  }
  return apply(s, edits);
}

// ¬(…) → !(…) when the parentheses hold a comparison or logic (¬(1 > 2), ¬(p ∧ q)): the logical not. Otherwise ¬ stays with the engine,
// which reads it as the not of the bits (¬5 = −6, as 2.0.0 decided: IN05 of test-input200): the meaning of ¬ is split between logic and
// the bits of an integer, and only an argument that is true or false is plainly logic
const LOGIC = /[<>≤≥=≠∧∨⊻⇒⇔]|(?<![\p{L}_])(?:and|or|xor|not|true|false)(?![\p{L}_])/gu;
function notOfLogic(s: string): string {
  if (s.indexOf('¬') < 0) return s;
  // (where the signs and words of logic are, counted once: then whether the parentheses of each ¬ hold one is a subtraction, so that
  // ¬(¬(¬(…))) stays linear)
  const before = new Int32Array(s.length + 1);
  LOGIC.lastIndex = 0;
  for (let m = LOGIC.exec(s); m; m = LOGIC.exec(s)) before[m.index + 1] = 1;
  for (let i = 1; i <= s.length; i++) before[i] += before[i - 1];
  const close = closers(s), edits: Edit[] = [];
  for (let i = s.indexOf('¬'); i >= 0; i = s.indexOf('¬', i + 1)) {
    let k = i + 1;
    while (k < s.length && (s[k] === ' ' || s[k] === '\u00a0')) k++;
    if (s[k] === '(' && close[k] >= 0 && before[close[k]] - before[k + 1] > 0) edits.push({ at: i, del: k - i, ins: '!' });
  }
  return apply(s, edits);
}

// ‖v‖ → norm(v), pairs from the left (a ‖ without its pair is left)
function norms(s: string): string {
  if (s.indexOf('‖') < 0) return s;
  const edits: Edit[] = [];
  for (let i = s.indexOf('‖'); i >= 0;) {
    const j = s.indexOf('‖', i + 1);
    if (j < 0) break;
    edits.push({ at: i, del: 1, ins: 'norm(' }, { at: j, del: 1, ins: ')' });
    i = s.indexOf('‖', j + 1);
  }
  return apply(s, edits);
}

// ℯ ⅇ → e, ⅈ → i, apart from a number or a name next to it (2ℯ → 2 e)
function letters(s: string): string {
  if (!/[ℯⅇⅈ]/u.test(s)) return s;
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c !== 'ℯ' && c !== 'ⅇ' && c !== 'ⅈ') { out += c; continue; }
    out += (isWord(s[i - 1]) ? ' ' : '') + (c === 'ⅈ' ? 'i' : 'e') + (isWord(s[i + 1]) ? ' ' : '');
  }
  return out;
}

/**
 * The expression with the symbols of the ledger the engine does not read written in its form: ≦ ≧ → ≤ ≥, ¬(a comparison) → !(…), ₙCᵣ ₙPᵣ ₙHᵣ → comb,
 * perm, comb(n + r − 1, r), log₂(x) → log(x, 2), Γ( → gamma(, ∜x → root(x, 4), ℯ ⅇ → e, ⅈ → i, ‖v‖ → norm(v). The same string when
 * there is none of them.
 */
export function toEngine(expr: string): string {
  let s = String(expr);
  if (!ANY.test(s)) return s;
  s = notOfLogic(s.replace(/≦/g, '≤').replace(/≧/g, '≥'));
  // (a run of subscripts read from its start only: (?<!…) keeps a long run that is not ₙCᵣ in linear time)
  s = s.replace(/(?<![₀-₉ₙ])([₀-₉ₙ]+)([CPH])([₀-₉ᵣ]+)/gu, (all: string, n: string, k: string, r: string, at: number) => {
    const N = subDigits(n), R = subDigits(r), pre = isWord(s[at - 1]) ? ' ' : '';
    return pre + (k === 'C' ? 'comb(' + N + ', ' + R + ')' : k === 'P' ? 'perm(' + N + ', ' + R + ')' : 'comb(' + N + ' + ' + R + ' - 1, ' + R + ')');
  });
  s = logBase(s);
  s = s.replace(/Γ(?=[ \u00a0]*\()/g, 'gamma');
  s = fourthRoot(s);
  s = letters(s);
  return norms(s);
}
