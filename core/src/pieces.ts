// The pieces of a text that are read as one: a number with its sign, its name and its unit ("σ ≈ 700,114", "51 s", "1.07 × 10^−11"), a point, a date with its time, a short part in
// brackets, and an address of IPv6, which may be broken after its colons (2.6.0, D-275). The page keeps a piece on one line and raises the powers; nothing is worked out here, and
// the text of the parts put together is the text that was given.
// (Prose with numbers, not expressions: those are read by lex.ts.)

/** A part of a piece: text, a power (its "^" is not in the text; the page adds it, hidden), or a place where a long address may be broken. */
export type Part = string | { readonly up: string } | { readonly brk: true };
/** keep: on one line. */
export type Piece = { readonly keep: boolean; readonly parts: readonly Part[] };

const SIGN = '[≈±<>≤≥]?\\s?[−+-]?', NUM = '\\d(?:[\\d.,/:\\u2009\\u202f\\u00a0]*\\d)?', POW = '(?:(?:\\s?×\\s?10)?\\^[−-]?\\d+(?:[.,]\\d+)*)?', TIMES = '(?:\\s×\\s\\d{1,6}(?![\\d^]|[.,]\\d))?';
const UNIT = '(?:\\s?(?:%|°|(?:[kMGTPEmµn]i?)?(?:B|bit|bps|Hz|W|s|V|A)(?![\\p{L}\\d])|(?:min|h|d|dBm?|erl)(?![\\p{L}\\d])|[回個台人年日点件本行秒分倍組群](?![\\p{L}])))?';
const NAME = '[\\p{L}|][^\\s,、。:：;()（）=≈]{0,9}\\s[=≈]\\s';
const PIECES = new RegExp([
  '\\d{4}-\\d\\d-\\d\\d(?:T[\\d:.]+(?:Z|[+−-]\\d\\d:\\d\\d)?)?', // a date, with its time
  '(?<![\\p{L}\\d.^(])[（(]?(?:' + NAME + '|≈\\s)\\([−+-]?\\d[^()]{1,44}\\)[)）]?[,;]?', // a point: H ≈ (23.69, 262.8)
  '(?<=^|\\s)(?:（[^（）]{1,20}）|\\([^()]{1,26}\\))(?=$|[\\s,、。·])', // a short part in brackets
  '(?:(?<![\\p{L}\\d.^(])|(?=（))[（(]?(?:(?:\\p{L}\\s[·×]\\s)?' + NAME + ')?' + SIGN + NUM + POW + TIMES + UNIT + '[)）]{0,2}[,;:、。，；：]?'
].join('|'), 'gu');
const POWER = /(?<=[\p{L}\d)])\^([−-]?\d+(?:[.,\u2009\u202f\u00a0]\d+)*|[a-z])(?![\p{L}\d(^])/gu;
const ADDRESS = /((?:[\da-f]{0,4}:){3,}[\da-f.]*(?:\/\d+)?)/i;
const WIDE = /[\u2e80-\u9fff\uac00-\ud7af\uff00-\uffef]/g;

/** The width of a text in halves of a Japanese letter. */
export const halves = (t: string): number => t.length + (t.match(WIDE) || []).length;

function partsOf(t: string): Part[] {
  const out: Part[] = [];
  const plain = (x: string) => {
    if (!x) return;
    x.split(ADDRESS).forEach((y, i) => { if (i % 2) for (const z of y.split(/(?<=:)(?!:)/)) out.push(z, { brk: true }); else if (y) out.push(y); });
  };
  let at = 0;
  for (const m of t.matchAll(POWER)) { plain(t.slice(at, m.index)); out.push({ up: m[1]! }); at = m.index + m[0].length; }
  plain(t.slice(at));
  return out;
}

/** The pieces of a text. cell: of a cell of a table, where a piece is never broken and so may not be wide (26 halves), and a part in brackets without a number is no piece. */
export function piecesOf(text: string, cell: boolean): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(PIECES)) {
    let p = m[0].trim();
    const from = m.index + m[0].indexOf(p), first = cell && halves(p) > 26 ? /^[^(]*≈ \([^,;]+[,;]/.exec(p) : null;
    if (first) p = first[0]; // (of a wide point in a cell: its ≈ with its first number)
    if (!/[\s^(（×/]|^\d{4}-\d/.test(p) || (cell && (halves(p) > 26 || !/\d/.test(p)))) continue;
    if (from > at) out.push({ keep: false, parts: partsOf(text.slice(at, from)) });
    out.push({ keep: true, parts: partsOf(p) });
    at = from + p.length;
  }
  if (at < text.length) out.push({ keep: false, parts: partsOf(text.slice(at)) });
  return out;
}
