// A text read as the page reads it (2.3.2, fix/test-base-232): what is wrong with its form (formatProblem), then normalizeExpr with the words of the language and what the page stops
// (partOnly, leftOver, stopped), then the tree. Until 12-28 six tests of tests/reading asked the readers of the core one by one, spokenExpr, localExpr, tree.parse: a copy of the page's way
// that knew nothing of its gates (2 minutes cube was stopped by the page, and words-signs.cjs had a value for it). tests/refactor/read-by-page.cjs: no test does it again without saying why.
//   P: what pageVm gives, with normalizeJa, formatProblem, normalizeExpr and core (tree-doors.cjs pages())
'use strict';
const refused = (why) => ({ k: 'refused', why: 'format', a: 0, b: 0, said: why });
/** The tree that the page has for a text. */
const treeOf = (P) => (t) => { const j = P.normalizeJa(t).trim(), n = P.core.tree.parse(P.normalizeExpr(j)); if (n.k === 'refused') return n; const no = P.formatProblem(j); return no ? refused(String(no)) : n; }; // (its own refusal says more than the text of formatProblem)
/** What the engine is sent for a text, or 'refused'. */
const readAs = (P) => { const tree = treeOf(P); return (t) => { const n = tree(t); return n.k === 'refused' || n.k === 'other' ? 'refused' : String(P.core.write.forEngine(n)); }; };
module.exports = { treeOf, readAs };
