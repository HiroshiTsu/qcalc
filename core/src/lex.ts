// QCalc core: the one reading of the words of an expression (2.2.1 stage 4, K7: until then each reader of the page had its own
// regular expressions). No Number for a value.

/** A word: [a, b) of the text and its kind; a text with its quotes (unclosed: to the end). */
export type TokenKind = 'num' | 'name' | 'text' | 'ref' | 'space' | 'op';
export type Token = { readonly k: TokenKind; readonly a: number; readonly b: number };

const NAME_START = /[\p{L}_]/u, NAME_PART = /[\p{L}\p{N}_]/u, DIGIT = /[0-9０-９]/, SPACE = /\s/u;
// (a quote right after these is a unit: 5'3", x')
const VALUE_END = /[\p{L}\p{N}_)\]'"′″]/u;

// the end of a number at i: 0x1F, 0b101, 0o17, 1.5, .5, 1.5E+3, 2e−7
function numberEnd(s: string, i: number): number {
  const base = /^0([xbo])/i.exec(s.slice(i, i + 2));
  if (base) {
    const digits = base[1].toLowerCase() === 'x' ? /[0-9A-Fa-f]/ : base[1].toLowerCase() === 'b' ? /[01]/ : /[0-7]/;
    let j = i + 2;
    while (j < s.length && digits.test(s[j])) j++;
    if (j > i + 2) return j;
  }
  let j = i;
  while (j < s.length && DIGIT.test(s[j])) j++;
  if (s[j] === '.' && (DIGIT.test(s[j + 1] || '') || j > i)) { j++; while (j < s.length && DIGIT.test(s[j])) j++; }
  const e = /^[eE][+\-−]?[0-9]/.exec(s.slice(j, j + 3));
  if (e && j > i) { j += e[0].length; while (j < s.length && DIGIT.test(s[j])) j++; }
  return j;
}

/** The tokens of s. A quote starts a text (to the same quote, or the end) as the engine reads it, unless right after a value (a unit:
 * 5'3", x'); 2'm' is a text. */
export function scan(s: string): Token[] {
  const t = String(s == null ? '' : s), out: Token[] = [];
  let i = 0;
  const push = (k: TokenKind, b: number): void => { out.push({ k, a: i, b }); i = b; };
  while (i < t.length) {
    const c = t[i];
    if (SPACE.test(c)) { let j = i + 1; while (j < t.length && SPACE.test(t[j])) j++; push('space', j); continue; }
    if (c === '"' || c === "'") {
      const close = t.indexOf(c, i + 1), adj = i > 0 && VALUE_END.test(t[i - 1]);
      if (!adj || (close > i + 1 && NAME_START.test(t[i + 1]))) { push('text', close < 0 ? t.length : close + 1); continue; }
      push('op', i + 1); continue;
    }
    if (c === '#') { let j = i + 1; if (t[j] === '?') j++; else while (j < t.length && /[0-9]/.test(t[j])) j++; if (j > i + 1) { push('ref', j); continue; } }
    if (DIGIT.test(c) || (c === '.' && DIGIT.test(t[i + 1] || ''))) { push('num', numberEnd(t, i)); continue; }
    if (NAME_START.test(c)) { let j = i + 1; while (j < t.length && NAME_PART.test(t[j])) j++; push('name', j); continue; }
    push('op', i + 1);
  }
  return out;
}

/** s with each text as one space. */
export function outsideTexts(s: string): string {
  const t = String(s == null ? '' : s);
  return scan(t).map((k) => (k.k === 'text' ? ' ' : t.slice(k.a, k.b))).join('');
}

/** s with f applied to each part outside its texts. */
export function mapOutsideTexts(s: string, f: (part: string) => string): string {
  const t = String(s == null ? '' : s), out: string[] = [];
  let part = '';
  for (const k of scan(t)) {
    if (k.k === 'text') { out.push(f(part), t.slice(k.a, k.b)); part = ''; } else part += t.slice(k.a, k.b);
  }
  out.push(f(part));
  return out.join('');
}

/** The names outside the texts, each once (2budget uses budget; 'budget' is a text). */
export function namesIn(s: string): string[] {
  const t = String(s == null ? '' : s), seen: string[] = [];
  for (const k of scan(t)) if (k.k === 'name') { const n = t.slice(k.a, k.b); if (seen.indexOf(n) < 0) seen.push(n); }
  return seen;
}

/** The #n outside the texts: their digits as texts, '?' for #?. */
export function refsIn(s: string): string[] {
  const t = String(s == null ? '' : s), out: string[] = [];
  for (const k of scan(t)) if (k.k === 'ref') out.push(t.slice(k.a + 1, k.b));
  return out;
}

/** ans, ans2 … ans9 outside the texts: 1, 2 … 9 (counts). */
export function ansIn(s: string): number[] {
  const t = String(s == null ? '' : s), out: number[] = [];
  for (const k of scan(t)) {
    if (k.k !== 'name') continue;
    const m = /^ans([1-9]?)$/.exec(t.slice(k.a, k.b));
    if (m) out.push(m[1] ? m[1].charCodeAt(0) - 48 : 1);
  }
  return out;
}
