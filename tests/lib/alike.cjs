// Two texts of an expression that are read alike (2.2.1, S5 of handoff/plan/one-parser-221.md): the tree writes the same for the engine for the one and the other, but
// for its brackets. For the tests that compared texts while there was a second reader. W: a context with qalc-core.js.
'use strict';
const assert = require('node:assert/strict');
module.exports = (W) => {
  const C = W.QalcCore;
  const plain = (e) => e.replace(/[()\s]/g, '').replace(/(\d)E(?=[-+\d])/g, '$1e');
  const sent = (t) => { const n = C.tree.parse(String(t)); if (n.k === 'refused' || n.k === 'other') return n.why + ' ' + n.text; const e = C.write.forEngine(n); return typeof e === 'string' ? plain(e) : e.other; };
  return {
    sent, plain, alike: (a, b, m) => assert.equal(sent(a), sent(b), (m === undefined ? '' : m + ': ') + a + ' and ' + b),
    // what the textbook input reads from its LaTeX, as it is typed
    read: (tex) => C.typed.typedText(C.texread.readTeX(tex))
  };
};
