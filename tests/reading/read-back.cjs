// The expression that the LaTeX of the textbook input is, as the page reads it (Bridge.readTeX, page/app/0030-bridge.js): into the tree and as it is typed
// (core/src/texread.ts, typed.ts), typed to its end or not; throws while a box is empty and for what is not an expression. W: a context with qalc-core.js.
'use strict';
module.exports = (W) => (latex) => {
  const { typed, texread } = W.QalcCore, t = typed.typedText(texread.readTeX(latex));
  if (t.includes('□')) throw new Error('a box is still empty');
  return t;
};
