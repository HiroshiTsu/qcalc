// The new way of reading (core/src/tree.ts and write.ts, plan/one-parser-221, S1) in the tests of the readings: READ=tree puts it in the place of the page's
// normalizeExpr and engineForm. A form that is not made into a tree is a refusal that begins with "other: ", counted by its kind (share()).
'use strict';
const on = process.env.READ === 'tree';
const T = on ? require('../../core/src/tree.ts') : null, W = on ? require('../../core/src/write.ts') : null;
const count = { tree: 0, other: {} };
function read(P, typed) {
  const n = T.parse(P.toInternal(P.normalizeJa(typed))), e = n.k === 'other' ? { other: n.why } : W.forEngine(n);
  if (typeof e === 'string') { count.tree++; return { expr: e }; }
  const k = e.other.split(':')[0]; count.other[k] = (count.other[k] || 0) + 1;
  return { refused: 'other: ' + e.other };
}
const share = () => { const n = Object.values(count.other).reduce((a, b) => a + b, 0); return { tree: count.tree, other: n, share: count.tree / Math.max(1, count.tree + n), kinds: count.other }; };
const useDefined = (...a) => { if (on) require('../../core/src/symbols.ts').useDefined(...a); }; // (the user's names, of the core the tree is read with)
module.exports = { on, read, share, useDefined };
