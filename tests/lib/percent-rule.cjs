// (W41, feature/next-40b) The answers kept before 12-27 have "25 %" in every language. The page now writes the sign as the language does (QC.percentSign of
// qc-one.js): 25% but in German, Spanish and French. The kept answers are not written again: this rule reads them as the page writes now, in the words and
// the values shown only (never expr nor exact: what goes to the engine did not change), and the comparison after it is as strict as before.
'use strict';
const SPACED = /^(?:lang\/)?(?:de|es|fr)\b/, SHOWN = new Set(['msg', 'name', 'small', 'value', 'head', 'rows', 'table', 'note', 'text', 'title']);
let n = 0;
const one = (v, key) => (typeof v === 'string' ? (key ? v.replace(/(\d)[ \u00a0]%/g, '$1%') : v) : Array.isArray(v) ? v.map((x) => one(x, key))
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'exact' || k === 'expr' ? x : one(x, SHOWN.has(k))])) : v);
exports.percentRule = (id, value) => { if (SPACED.test(id)) return value; const v = one(value, false); if (JSON.stringify(v) !== JSON.stringify(value)) n++; return v; };
exports.count = () => n;
