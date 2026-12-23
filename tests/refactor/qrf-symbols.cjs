// ChatGPT's review of 2.2.0 (handoff/reviews/chatgpt-20261220-2.2.0/review.md), the items of QCalc実装2 (symbols, sets and logic, the
// dictionary): each fix with its test written first (it failed before the fix). In a Node vm of the page (tests/lib/page-vm.cjs: no
// engine; what is sent to it is compared). The answers of the engine for the same inputs are in the records of the branches.
//   QRF-36 ¬ before numbers, and comparisons of numbers, are not sent to the tool of logic (it read 1 as true, 10 as two bits and > as a
//          character it could not read): ¬0, ¬1, ¬(1), ¬(10), ¬5, ¬(π>2), ¬(1>2), ¬(1≦2), (1<2) ∧ (3>4) go to the engine (D-059 ②: the
//          inversion of the bits before a number, not before a comparison); ¬p, p ∧ q, 1∧0, 1 ⊕ 0, ¬1 ∧ 0 stay with the tool (names of
//          propositions, or 0 and 1 joined by an operator of logic); the preview and = take the same way (one itKindOf)
//   QRF-31 a range of the tool of sets ends, whatever its numbers: {2^53..2^53} (it added the same element for ever: each case runs in a
//          process of its own, stopped after 5 s, qrf-sets-case.cjs), negative and descending ends, 2,000 numbers and not 2,001; "…" with
//          numbers past 2^53 and with decimals, exactly
//   QRF-37 elements are the same only when their numbers are: 9007199254740993 ∉ {9007199254740992}, 1 ∉ {1.0000000000000001}; 1 and 1.0,
//          −0 and 0, 1.50 and 1.5 are one element; the numbers shown as written (not 9007199254740992 for …993)
//   QRF-46 / R-2 the page: 2^5 nCr 2 stopped before the engine with "write comb(n, r)" (English and German); in the German number format
//          1,5 nCr 2 is read (its comma is the decimal sign, looked at as the engine gets it), 1.000 … not taken apart; 5 nCr 2 said as comb(5, 2)
//   QRF-47 the note under the answer reads the expression as it is worked out: with the decimal comma β(1,5) is β × (1,5) (one argument,
//          1.5), not beta; ψ(1,5) is digamma(1,5); ¬(1≦2) is not (1≤2), not the inversion of the bits
// Usage: node tests/refactor/qrf-symbols.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const { spawnSync } = require('node:child_process');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = 'engineReady = true; userDefs = async () => ({ ok: true, variables: [], functions: [] }); window.qa = { itKindOf, store, QalcCore, sy: QalcCore.symbols };';
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };

(async () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK);
  // QRF-36
  const { sent: sentAs } = require('../lib/alike.cjs')(q);
  const engine = ['¬0', '¬1', '¬(1)', '¬(10)', '¬5', '¬(π>2)', '¬(1>2)', '¬(1≦2)', '(1<2) ∧ (3>4)', '¬(π > 2) ∨ (1 = 1)'];
  const logic = ['¬p', 'p ∧ q', '1∧0', '1 ⊕ 0', '¬1 ∧ 0', 'p → q', 'A ⇒ B', '¬(p ∨ q)'];
  const got = {};
  for (const x of engine.concat(logic)) got[x] = q.itKindOf(x);
  const sent = Object.fromEntries(['¬(π>2)', '¬(1≦2)', '¬(10)'].map((x) => [x, sentAs(x)]));
  check('QRF-36', '¬ before numbers and comparisons of numbers go to the engine; names of propositions and 0, 1 joined by logic stay with the tool',
    engine.every((x) => got[x] === null) && logic.every((x) => got[x] === 'logic') && sent['¬(π>2)'] === '!pi>2' && sent['¬(1≦2)'] === '!1<=2' && sent['¬(10)'] === '~10',
    { wrong: Object.entries(got).filter(([x, k]) => (engine.includes(x) ? k !== null : k !== 'logic')), sent });
  // QRF-46, R-2 (the page: formatProblem, symbolNote)
  {
    const H46 = 'engineReady = true; userDefs = async () => ({ ok: true, variables: [], functions: [] }); window.qa = { formatProblem, symbolNote };';
    const en = pageVm(root, 'en-US', 'dot', 'en', [], H46), de = pageVm(root, 'de-DE', 'comma', 'de', [], H46);
    const g = { en: en.formatProblem('2^5 nCr 2'), en2: en.formatProblem('5 nCr 2'), de: de.formatProblem('2^5 nCr 2'), de2: de.formatProblem('1,5 nCr 2'), note: en.symbolNote('5 nCr 2 + 1') };
    check('QRF-46', 'the page stops 2^5 nCr 2 with "write comb(n, r)" (en, de), reads 1,5 nCr 2 in German, says 5 nCr 2 as comb(5, 2)',
      /2\^5 nCr 2/.test(g.en) && /comb\(n, r\)/.test(g.en) && g.en2 === '' && /comb\(n, r\)/.test(g.de) && g.de2 === '' && /5 nCr 2/.test(g.note) && /comb\(5, 2\)/.test(g.note), g);
  }
  // QRF-47 (the page: symbolNote, in German with the decimal comma)
  {
    const de = pageVm(root, 'de-DE', 'comma', 'de', [], 'engineReady = true; userDefs = async () => ({ ok: true, variables: [], functions: [] }); window.qa = { symbolNote, normalizeExpr, engineForm };');
    const n = { beta: de.symbolNote('β(1,5)'), psi: de.symbolNote('ψ(1,5)'), not: de.symbolNote('¬(1≦2)'), sentBeta: de.engineForm(de.normalizeExpr('β(1,5)')).expr, sentPsi: de.engineForm(de.normalizeExpr('ψ(1,5)')).expr };
    check('QRF-47', 'the note reads as the calculation: β(1,5) a letter times (1,5), ψ(1,5) digamma, ¬(1≦2) not (German, decimal comma)',
      n.sentBeta === '\\β*(1.5)' && /×/.test(n.beta) && !/beta/.test(n.beta) && n.sentPsi === 'digamma(1.5)' && /digamma/.test(n.psi) && /„nicht“|nicht/.test(n.not) && !/Bits/.test(n.not), n);
  }
  // QRF-31 and QRF-37: the tool of sets, each case in a process of its own with a time limit
  const sets = (x) => { const r = spawnSync(process.execPath, [path.join(__dirname, 'qrf-sets-case.cjs'), root, x], { encoding: 'utf8', timeout: 5000 });
    return r.error || r.status !== 0 ? { hung: true } : JSON.parse(r.stdout.trim().split('\n').pop()); };
  const S31 = [
    ['0 ∈ {9007199254740992..9007199254740992}', { answer: 'false' }],
    ['{9007199254740992..9007199254740994}', { answer: '{9007199254740992, 9007199254740993, 9007199254740994}' }],
    ['{−3..−1}', { answer: '{−3, −2, −1}' }], ['{3..1}', { answer: '{1, 2, 3}' }], ['{−1..−3} ∪ {0}', { answer: '{−3, −2, −1, 0}' }],
    ['|{1..2000}|', { answer: '2000' }], ['|{0..1999}|', { answer: '2000' }], ['{1..2001}', { error: 'A range of more than 2000 numbers' }],
    ['{−9007199254740993..9007199254740993}', { error: 'A range of more than 2000 numbers' }],
    ['{9007199254740992, 9007199254740993, …, 9007199254740996}', { answer: '{9007199254740992, 9007199254740993, 9007199254740994, 9007199254740995, 9007199254740996}' }],
    ['{0.1, 0.2, …, 0.5}', { answer: '{0.1, 0.2, 0.3, 0.4, 0.5}' }], ['{1, …, 4}', { answer: '{1, 2, 3, 4}' }], ['{0.5, …, 3}', { answer: '{0.5, 1.5, 2.5, 3}' }], ['{5, …, 1}', { answer: '{1, 2, 3, 4, 5}' }], ['{1, 3, …, 4}', { answer: '{1, 3, 4}' }], ['{10, 8, …, 2}', { answer: '{2, 4, 6, 8, 10}' }],
    ['{1, 2, …, 5000}', { error: 'A range of more than 2000 numbers' }],
  ];
  const g31 = S31.map(([x, w]) => [x, w, sets(x)]), bad31 = g31.filter(([x, w, g]) => JSON.stringify(g) !== JSON.stringify(w));
  check('QRF-31', 'ranges of sets end (2^53, negative, descending, 2,000 yes and 2,001 no; "…" past 2^53 and with decimals exactly)', bad31.length === 0, bad31.map(([x, w, g]) => ({ x, want: w, got: g })));
  const S37 = [
    ['9007199254740993 ∈ {9007199254740992}', { answer: 'false' }], ['9007199254740993 ∉ {9007199254740992}', { answer: 'true' }],
    ['1 ∈ {1.0000000000000001}', { answer: 'false' }], ['1 ∉ {1.0000000000000001}', { answer: 'true' }],
    ['|{1, 1.0}|', { answer: '1' }], ['|{−0, 0}|', { answer: '1' }], ['1.50 ∈ {1.5}', { answer: 'true' }],
    ['{9007199254740993, 9007199254740992}', { answer: '{9007199254740992, 9007199254740993}' }], ['|{9007199254740993, 9007199254740992}|', { answer: '2' }],
    ['{12345678901234567890}', { answer: '{12345678901234567890}' }], ['{0.30, 0.1, −2, 007}', { answer: '{−2, 0.1, 0.3, 7}' }],
  ];
  const g37 = S37.map(([x, w]) => [x, w, sets(x)]), bad37 = g37.filter(([x, w, g]) => JSON.stringify(g) !== JSON.stringify(w));
  check('QRF-37', 'the same element only for the same number (2^53 + 1, 1.0000000000000001), 1 = 1.0, −0 = 0; shown as written', bad37.length === 0, bad37.map(([x, w, g]) => ({ x, want: w, got: g })));
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL (exception) ' + (e && e.stack || e)); process.exit(1); });
