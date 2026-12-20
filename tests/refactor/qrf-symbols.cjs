// ChatGPT's review of 2.2.0 (handoff/reviews/chatgpt-20261220-2.2.0/review.md), the items of QCalc実装2 (symbols, sets and logic, the
// dictionary): each fix with its test written first (it failed before the fix). In a Node vm of the page (tests/lib/page-vm.cjs: no
// engine; what is sent to it is compared). The answers of the engine for the same inputs are in the records of the branches.
//   QRF-36 ¬ before numbers, and comparisons of numbers, are not sent to the tool of logic (it read 1 as true, 10 as two bits and > as a
//          character it could not read): ¬0, ¬1, ¬(1), ¬(10), ¬5, ¬(π>2), ¬(1>2), ¬(1≦2), (1<2) ∧ (3>4) go to the engine (D-059 ②: the
//          inversion of the bits before a number, not before a comparison); ¬p, p ∧ q, 1∧0, 1 ⊕ 0, ¬1 ∧ 0 stay with the tool (names of
//          propositions, or 0 and 1 joined by an operator of logic); the preview and = take the same way (one itKindOf)
// Usage: node tests/refactor/qrf-symbols.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = 'engineReady = true; userDefs = async () => ({ ok: true, variables: [], functions: [] }); window.qa = { itKindOf, store, sy: QalcCore.symbols };';
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };

(async () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK);
  // QRF-36
  const engine = ['¬0', '¬1', '¬(1)', '¬(10)', '¬5', '¬(π>2)', '¬(1>2)', '¬(1≦2)', '(1<2) ∧ (3>4)', '¬(π > 2) ∨ (1 = 1)'];
  const logic = ['¬p', 'p ∧ q', '1∧0', '1 ⊕ 0', '¬1 ∧ 0', 'p → q', 'A ⇒ B', '¬(p ∨ q)'];
  const got = {};
  for (const x of engine.concat(logic)) got[x] = q.itKindOf(x);
  const sent = Object.fromEntries(['¬(π>2)', '¬(1≦2)', '¬(10)'].map((x) => [x, q.sy.readSymbols(x)]));
  check('QRF-36', '¬ before numbers and comparisons of numbers go to the engine; names of propositions and 0, 1 joined by logic stay with the tool',
    engine.every((x) => got[x] === null) && logic.every((x) => got[x] === 'logic') && sent['¬(π>2)'] === '!(π>2)' && sent['¬(1≦2)'] === '!(1≤2)' && sent['¬(10)'] === '¬(10)',
    { wrong: Object.entries(got).filter(([x, k]) => (engine.includes(x) ? k !== null : k !== 'logic')), sent });
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL (exception) ' + (e && e.stack || e)); process.exit(1); });
