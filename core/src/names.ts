// QCalc core: the names that a user gives a value, and what gives it (2.3.0, handoff/plan/names-230.md). Step 1: the beginning of a definition; it was written
// again in lex.ts (defName, usesText), engine.ts (definitionLength), vars.ts (definitionOf), tree.ts (parseIn) and at four places of the page. Step 2: what a name is made of.

/** The beginning of a definition: x = 5, x := 5, f(p, q) := p² + q. head: all before the right side; args: what is in the brackets, null without them; body: the right side as it was typed. */
/** Has the table o a line k of its own? */
export const has = (o: object, k: string): boolean => Object.prototype.hasOwnProperty.call(o, k);
export type Head = { readonly head: string; readonly name: string; readonly args: string | null; readonly sign: '=' | ':='; readonly body: string };
const HEAD = /^\s*([\p{L}_][\p{L}\p{N}_]*)\s*(?:\(([^()]*)\)\s*)?(:=|=(?!=))/u;
/** The beginning of s, where it is one (x == 5 is none; sin(x) = 1 and ans = 5 have the form of one: who asks decides). */
export function headOf(s: string): Head | null {
  const m = HEAD.exec(s);
  return m && { head: m[0], name: m[1], args: m[2] === undefined ? null : m[2], sign: m[3] as '=' | ':=', body: s.slice(m[0].length) };
}
/** The arguments in the brackets of a definition, p and q of f(p; q), as they were typed; [''] when there is nothing in them, [] without brackets (null). */
export const argsOf = (args: string | null): string[] => (args === null ? [] : args.split(/[,;]/).map((v) => v.trim()));
/** What is in the brackets of f(p, q), f(p, q) :=; '' without them. */
export const inBrackets = (sig: string): string => (/\(([^()]*)\)/.exec(sig) || ['', ''])[1];
/** Is the name one of ans, ans1 … ans9: the last answers, which nobody defines? */
export const isAns = (n: string): boolean => /^ans\d?$/.test(n);
/** The beginning of a line that defines something: not x :== 5, and not ans = 5. */
export const defines = (s: string): Head | null => { const h = headOf(s); return h && !h.body.startsWith('=') && !isAns(h.name) ? h : null; };
/** What a line works out: the right side of a definition, else all of it. */
export const rightOf = (s: string): string => { const h = defines(s); return h ? h.body : s; };

// ---- the letters of a name (step 2): each place that takes one, with the letters that it takes; the places differ as they did (NG-356 and NG-359 make them one)
const ANY = /^[\p{L}_][\p{L}\p{N}_]*$/u, FORM = /^\\?[\p{L}_][\p{L}\p{Nd}_]*$/u, TYPED = /^[\p{L}_][\p{L}\d_₀-₉]*$/u, LETTER = /^[a-zA-Z]$/;
const NOTE = 'A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u024F\\u0370-\\u03FF\\u0400-\\u04FF\\u3040-\\u30FF\\u3400-\\u9FFF\\uAC00-\\uD7AF\\uF900-\\uFAFF';
const NOTE_PART = NOTE + '0-9₀-₉'; // (x₁, 値段₂: a name of its own, as in the field; x₁ = 5 was no line with a name, NG-356)
const NOTE_CHAR = new RegExp('[' + NOTE_PART + ']'), NOTE_LETTER = new RegExp('[' + NOTE.replace('_', '') + ']'), NOTE_OTHERS = new RegExp('[^' + NOTE_PART + ']+', 'g');
const NOTE_LINE = new RegExp('^\\s*([' + NOTE + '][' + NOTE_PART + ']*)\\s*[=＝]\\s*([^=].*)$');
/** The new name of a variable or a function of the user's. */
export const isName = (w: string): boolean => ANY.test(w);
/** The letter or the name in the box of a form: x, rate, \t. */
export const isFormName = (w: string): boolean => FORM.test(w);
/** What "rate1 = 5" typed without := can define, by its letters: no x² (that is an equation). */
export const isTypedName = (w: string): boolean => TYPED.test(w);
/** A letter that can have a slider. */
export const isLetter = (w: string): boolean => LETTER.test(w);
/** Is c a letter, a digit or _ of a name in the notes; '' and undefined are none. */
export const isNoteChar = (c: string | undefined): boolean => !!c && NOTE_CHAR.test(c);
/** Is there a letter of a name in s? */
export const hasNoteLetter = (s: string): boolean => NOTE_LETTER.test(s);
/** A line of the notes, or a column, that has a name: 家賃 = 85000. */
export function noteLine(s: string): { readonly name: string; readonly body: string } | null { const m = NOTE_LINE.exec(s) || noteWords(s); return m && { name: m[1]!.trim(), body: m[2]! }; }
// ((2.6.0, D-275) a name of several words, or with brackets behind it, as people write a list of costs: Heizung und Wasser = 120, 送料（3 月分） = 800. Until then the words were read as units, and the message spoke of
// them: "the supplier in Manchester = …" is not something to convert to.) Six letters in words of three at least (or four signs of Japanese, Chinese or Korean), and nothing but words, whole numbers, spaces, commas and
// brackets: x y = 6, sin theta = 0.5, 2 kg = … and f(x) = … are no names, as before.
const PHRASE = new RegExp('^\\s*([' + NOTE + '][' + NOTE_PART + '\\s,、・&\'’()（）]*)[=＝]\\s*([^=].*)$');
const noteWords = (s: string, m = PHRASE.exec(s)): readonly (string | undefined)[] | null => // (no function: with its brackets, or before a word)
  m && !/\w\(|^(sin|cos|tan|log|ln|exp|sqrt) /.test(m[1]!) && (m[1]!.match(/[\u3040-\uD7AF]{2}|\p{L}{3}/gu) || []).length > 1 ? m : null;
/** A label as a name in the notes: "Rent (May)" is Rent_May; '' when nothing of it is left. */
export const noteName = (label: string): string => label.replace(NOTE_OTHERS, '_').replace(/^_+|_+$/g, '');
/** Has a line typed in a box a number, an answer before or an unknown in it? What has none is a choice or a name. */
export const hasValue = (t: string): boolean => /[\d#½¼¾]|(?<![\p{L}\d_])(?:ans|[xyzt]|pi)(?![A-Za-z\d_])/u.test(t) || /[〇一二三四五六七八九十百千万]/.test(t);
/** The words of a formula of the user's own (physics) that can be its letters, and where they end. */
export const formulaWords = (s: string): readonly { readonly name: string; readonly end: number }[] => Array.from(s.matchAll(/[A-Za-zα-ωΑ-Ω][A-Za-z0-9_α-ωΑ-Ω₀-₉]*/g), (m) => ({ name: m[0], end: m.index! + m[0].length }));
/** A text of the notes for the readers of words: each name in it as an answer before, #900001 …, which they read as one value (15% de precio, mitad de media, 距離の半分), and back: the names in what was made of it, '' when
    one of them is lost or there twice. null: no name is in the text. (A name is that name even where it is a word too, mitad = 3.) */
export function namesAsRows(t: string, names: readonly string[]): { readonly text: string; readonly back: (made: string) => string } | null {
  const by = (/ where (.*)$/su.exec(t) || ['', ''])[1]!.split(/ and |[,;]/).map((x) => (/^\s*([^\s=]+)\s*=(?!=)/u.exec(x) || ['', ''])[1]!); // (x + y where x = 5 ft in cm and y = 3 cm after y = 3: that y is the one "where" gives, WH-2)
  const l = names.filter((n) => n && n !== 'ans' && !by.includes(n)).sort((a, b) => b.length - a.length), used: string[] = [];
  const cjk = (c: string | undefined): boolean => !!c && /[\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/.test(c), one = (c: string | undefined): boolean => isNoteChar(c) && !cjk(c);
  let text = '';
  for (let i = 0; i < t.length;) {
    const n = l.find((x) => t.startsWith(x, i) && (cjk(x[0]) || !one(t[i - 1]) || /\d/.test(t[i - 1])) && (cjk(x[x.length - 1]) || !one(t[i + x.length])));
    if (n) { used.push(n); text += '#' + (900000 + used.length); i += n.length; } else text += t[i++];
  }
  return !used.length ? null : { text, back: (made) => (used.every((_, k) => made.split('#' + (900001 + k)).length === 2) ? made.replace(/#(9\d{5})/g, (all, k: string) => used[+k - 900001] || all) : '') }; // num-ok: index
}
/** All that has the form of a name in t. */
export const nameWords = (t: string): readonly string[] => t.match(/[\p{L}_][\p{L}\p{N}_]*/gu) || [];
/** t with the word `from` as `to` (t of a form as \t: the unknown, not the tonne); \t as it was typed stays. */
export const wordAs = (t: string, from: string, to: string): string => t.replace(/\\?[\p{L}_][\p{L}\p{Nd}_]*/gu, (w) => (w === from ? to : w));

// ---- the words of an expression, which are no names (NG-357): after to := 5 the page said that to is 5, and 2 to was 2. core/test/names.test.ts asks the tree for each word that it knows
const WORDS = new Set('to where and or xor nand nor not mod div cross dot hadamard undefined nCr nPr'.split(' '));
/** Is one of the names in an expression of the engine? */
export const usesOne = (e: string, names: readonly string[]): boolean => (e.match(/[\p{L}_][\p{L}\p{N}_]*/gu) || []).some((w) => names.includes(w));
/** Is n a word of an expression, that a value cannot be given to: to, where, and, mod, nCr? */
export const isWord = (n: string): boolean => WORDS.has(n);
/** The word that a definition gives a value to, or takes as an argument; '' when there is none. */
export const wordNamed = (h: Head): string => [h.name].concat(argsOf(h.args)).find(isWord) || '';
