// The expression that the LaTeX of the textbook input is, as the page reads it (Bridge.readTeX, page/app/0030-bridge.js): into the tree and as it is typed
// (core/src/texread.ts, typed.ts); what the tree does not read by mltex.js. W: a context with qalc-core.js and mltex.js.
'use strict';
module.exports = (W) => (latex) => {
  const { typed, texread } = W.QalcCore;
  try { const t = typed.typedText(texread.readTeX(latex)); if (!t.includes('□')) return t; } catch (e) { }
  return W.QalcLatex.tidy(W.QalcLatex.toExpr(latex).expr);
};
