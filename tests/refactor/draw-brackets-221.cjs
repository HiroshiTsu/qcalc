// refactor/draw-brackets-221 (2.2.1): which parts of a drawn expression get brackets of their own is decided in one place of app/assets/mathview.js, the table
// shut: for the drawing (QMath.toTeX) and for the words of a screen reader (QMath.speak).
//   (2.3.2, SP-1: what is said in brackets though the drawing has none, in one place too: the table heard, beside compound)
//   DB01  no other place decides: the questions behind the table (complexBase, openEnd, divided, hasSci, simpleArg) are asked in its section alone, and
//         nothing else puts a part in brackets by a condition of its own
// node --test tests/refactor/draw-brackets-221.cjs, on another tree: node tests/refactor/draw-brackets-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), src = T.read('app/assets', 'mathview.js'), W = { console };
W.window = W;
vm.createContext(W);
for (const t of [T.read('app/assets', 'qalc-core.js'), src]) vm.runInContext(t, W);
const { QMath } = W;
// the lines outside the section that decide about brackets
function elsewhere(text) {
  const from = text.indexOf('  // does the node need parentheses as the base'), to = text.indexOf('  const paren = (s) =>');
  assert.ok(from > 0 && to > from, 'the section');
  const lines = (text.slice(0, from) + text.slice(to)).split('\n').filter((l) => !/^\s*\/\//.test(l));
  return lines.filter((l) => /\b(?:complexBase|openEnd|divided|hasSci|isSci|simpleArg)\b/.test(l) || (/\?[^:]*\b(?:W\.)?paren\(/.test(l) && !/shut\b|heard\b|compound\(|RADICAL|P\.paren/.test(l))).map((l) => l.trim().slice(0, 120));
}
test('DB01 one place', () => {
  assert.deepEqual(elsewhere(src), []);
  // (and the check sees one that is added)
  for (const l of ["        const a = n.a.t === 'pow' ? paren(T(n.a)) : T(n.a);", '        if (openEnd(n.b)) return 1;', "      case 'x': return n.wide ? W.paren(S(n.a)) : S(n.a);"]) assert.equal(elsewhere(src.replace("      case 'frac': {", l + "\n      case 'frac': {")).length, 1, l);
});
const plain = (t) => t.replace(/\\htmlClass\{q-caret\}\{\\kern0pt\}/g, '');
// (the marks of the natural display taken off: \htmlData{…}{x} is x)
function bare(t) {
  let s = plain(t);
  for (let m; (m = /\\html(?:Data|Class)\{[^{}]*\}\{/.exec(s));) {
    let k = m.index + m[0].length, d = 1;
    for (; k < s.length && d; k++) { if (s[k] === '\\') k++; else if (s[k] === '{') d++; else if (s[k] === '}') d--; }
    s = s.slice(0, m.index) + s.slice(m.index + m[0].length, k - 1) + s.slice(k);
  }
  return s;
}
test('DB02 the natural display, with its caret, has the brackets and the dots of the plain drawing', () => {
  for (const f of ['x 0x1F', '2!0x1F/π', '7 mod (4)0x1E³', '(x+1)2 3', 'x² 5', '2 5²', '7 mod 2e3', '7÷2π', '3 0x1F²']) for (let at = 0; at <= f.length; at++) {
    const a = QMath.toTeX(f, {}), b = QMath.toTeX(f, { sel: [at, at] });
    if (a && b) { const up = (t) => t.replace(/\\mathrm\{(0[^{}]*)\}/g, '$1'); assert.equal(up(bare(b.tex)), up(a.tex), f + ' at ' + at); } // (a caret inside 0x1F: its letters slanted, no more)
  }
});
test('DB03 the words have the brackets of the drawing, and 5%3 is a remainder', () => {
  const W3 = new Proxy({}, { get: (t, k) => (k === 'paren' ? (x) => '(' + x + ')' : k === 'bin' ? (op, a, b) => a + ' ' + op + ' ' + b : k === 'num' || k === 'id' ? (x) => x : k === 'post' ? (op, a) => a + op : (...a) => k + '[' + a.join(', ') + ']') });
  for (const [f, want] of [['7÷2π', '7 ÷ (2 π)'], ['7÷2', '7 ÷ 2'], ['7 mod 2e3', '7 mod (sci[2, 3])'], ['5%3', '5 rem 3'], ['17 rem 5', '17 rem 5'], ['5%', '5%'], ['7 mod (4)0x1E³', '7 mod ((4) pow[0x1E, 3, 3])']]) assert.equal(QMath.speak(f, W3), want, f);
});
