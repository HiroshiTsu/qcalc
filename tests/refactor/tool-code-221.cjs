// fix/tool-code-221 (2.2.1, CG-1 and CG-2 of handoff/reviews/qcalc-impl4-all.md): the code that the IT tools write (app/assets/it.js).
//   CD01  the Verilog of an automaton, followed word by word from its text, accepts what the automaton accepts, also where a symbol has no
//         transition (the state stayed, and "ba" was accepted by a b-less start); a complete automaton: no state added
//   CD02  the Python of a power set runs for numbers and words together (no sorted( ) of them)
// node --test tests/refactor/tool-code-221.cjs, on another tree: node tests/refactor/tool-code-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (x) => x });
const { auto, sets } = W.QIT._;
const verilog = (A) => auto.autoCode(A).find((x) => x[0] === 'v')[2];
// the state after each symbol, read from the text of the module; true when the last one is accepted
function follow(v, S, w) {
  const to = {};
  let cur = null, m;
  for (const l of v.split('\n')) {
    if ((m = /^ {6}\d+'d(\d+): case/.exec(l))) cur = to[m[1]] = {};
    else if (cur && (m = /^ {8}\d+'d(\d+): state <= \d+'d(\d+);/.exec(l))) cur[m[1]] = m[2];
    else if (cur && (m = /^ {8}default: state <= (?:\d+'d(\d+)|state);/.exec(l))) { cur.other = m[1]; cur = null; }
  }
  let q = /if \(rst\) state <= \d+'d(\d+)/.exec(v)[1];
  for (const c of w) { const t = to[q] || {}, k = t[S.indexOf(c)]; q = k !== undefined ? k : t.other !== undefined ? t.other : q; }
  return Array.from(/assign acc = (.*);/.exec(v)[1].matchAll(/'d(\d+)\)/g)).some((x) => x[1] === q);
}
const words = [''];
for (let l = 1; l <= 5; l++) for (let i = 0; i < 2 ** l; i++) words.push(i.toString(2).padStart(l, '0').replace(/0/g, 'a').replace(/1/g, 'b'));
test('CD01 the Verilog of an automaton accepts the same words', () => {
  for (const t of ['start p\naccept q\np a q\nq b p\nq a q', 'start p\naccept q\np a q\nq b p', 'start p\naccept p r\np a q\nq a r\nq b p\nr b r', 'start p\naccept q\np a q\np b p\nq a q\nq b p']) {
    const A = auto.autoParse(t), v = verilog(A);
    for (const w of words) assert.equal(follow(v, A.S, w), auto.autoRun(A, w).ok, t + ' | ' + w);
    assert.equal(/= dead/.test(v), !/p b p\nq a q\nq b p/.test(t));
  }
});
test('CD02 the Python of a power set', () => {
  const d = sets.setDefs('C = {x, 1}');
  const py = sets.setCode(sets.setParse('P(C)'), d.defs, d.order).find((x) => x[0] === 'py')[2];
  assert.match(py, /itertools\.combinations\(/); assert.doesNotMatch(py, /sorted\(/);
});
