// QCalc core: the search of the history (2.4.0, H-1). A line is found by what it shows and by what was typed, however either is written: until then the search looked in 1980*1.1 alone, and
// 1980 × 1.1, as the line shows it, √2, sin30 and #8 found nothing.
import { refsIn } from './lex.ts';

const SIGNS: Readonly<Record<string, string>> = { '×': '*', '·': '*', '⋅': '*', '∗': '*', '÷': '/', '⁄': '/', '∕': '/', '−': '-', '–': '-' };
/** One form of a text of the search: no spaces, no ^ (x² is x2 when its letters are made plain), one sign for × · *, one for ÷ /, √ for sqrt, π for pi. */
export const plain = (t: string): string => t.replace(/[×·⋅∗÷⁄∕−–]/g, (c) => SIGNS[c]!).replace(/\*\*/g, '^').replace(/(?<!\p{L})sqrt/gu, '√').replace(/(?<!\p{L})cbrt/gu, '∛').replace(/(?<!\p{L})pi(?!\p{L})/gu, 'π').replace(/[\s^\u200b]/g, ''); // regex-ok: a text looked for, not an expression that is read
const bare = (t: string): string => t.replace(/[()]/g, '');

/** Has a line every word looked for? texts: what it shows and what was typed, made plain (small letters, no accents); ungroup: a number without its groups. */
export function found(words: readonly string[], line: { n?: number; expr: string }, texts: readonly string[], ungroup: (w: string) => string): boolean {
  const hay = texts.join('\n'), forms = plain(hay.replace(/\n/g, '\u0001')), open = bare(forms);
  return words.every((w) => {
    const no = /^#(\d{1,9})$/.exec(w);
    if (no) return line.n === Number(no[1]) || refsIn(line.expr).indexOf(no[1]!) >= 0; // num-ok: index
    if (hay.indexOf(w) >= 0 || (/\d/.test(w) && hay.indexOf(ungroup(w)) >= 0)) return true;
    const p = /[^\d.,]/.test(w) ? plain(w) : ''; // (a number alone: not across a space, 12 in [1 2])
    return !!p && (forms.indexOf(p) >= 0 || (p.indexOf('(') < 0 && p.indexOf(')') < 0 && open.indexOf(p) >= 0));
  });
}
