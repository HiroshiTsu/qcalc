// The time of the readings of an expression on a long run of the same short text (2.2.1, NG-7, D-130): elog1 written 10,000 times, one word of 50,000 characters
// with 10,000 names in it, took 10 s, the square of its length. Each text of UNITS is repeated to two lengths, 25,000 and 50,000 characters, and read by each
// step before the engine (the tree, what is written from it, what is asked of it, giacRefused, engineForm); twice the length may take about twice the time, never four times.
// A step of a new form: add its shortest text here. Node only, no engine.
// node tests/perf/long-runs.cjs [--unit 'elog1']
'use strict';
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf(process.argv[2] && process.argv[2][0] !== '-' ? process.argv[2] : '.');
const page = pageVm(T.at('app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, core: QalcCore };');
const C = page.core, only = process.argv.indexOf('--unit') > 0 ? process.argv[process.argv.indexOf('--unit') + 1] : null;
C.symbols.useDefined(() => ['q', 'xlog', 'elogx', 'b1'], (n) => n === 'h', () => false);
const UNITS = only ? [only] : ['sum(', 'diff(x, x) ', 'sum(k, k, 1, ∞)', 'where ', 'elog1', 'log', 'xlogx', 'log₂', 'log₂7', '∜', '√', '√2!', 'sin', 'sin ', 'sin²', 'x', 'e', 'π', 'pi', 'q', 'q!', 'b1', '1', '1!', '1 !', '0.5!', '0.5 !', '5e-1!', 'e!', '!', '! ', '(', ')', '(1)!', '(1/2)!+', 'sin(1)!', 'xsin(1)!', 'h(1)!', 'min(1,2)!', 'min²(1,2)', 'gcd (1,2)', 'gcd (1;2)', 'max(1;', ';)', '(1)mod 2', '(1)mod(2)', '3!rem(', '1mod', '1mod 2', '1 mod(1,2)', 'ln²(', 'ln²(1;', '1 000%²+', ' 000', 'sln(1,2%)', 'sln(', '2%,', '(2%)', 'diff(', 'diff(x!,x)', 'factorial(', 'subtract(1,', 'subtract(', 'f (', 'a,', '%', '2%', '2%!', '2% mod ', '|', '|x', 'x|', '|x|', '||', 'ln|x|', '²', '3²!', '2^', '^2', '-', 'cosec ', '∏(', 'lim(', '‼', '[1;2]', '[', ';', '"', "'", '\\k', 'ans', '#1', '0x1', '0x1.', '₅C₂', 'α', 'sum(k,1,2,k)', 'a b', ' ', 'nCr'];
const STEPS = { parse: (s) => C.tree.parse(s), forEngine: (s) => C.write.forEngine(C.tree.parse(s)), giacKind: (s) => C.asks.giacKind(C.tree.parse(s)), giacRefused: (s) => C.lex.giacRefused(s), engineForm: (s) => page.engineForm(s) };
const time = (f, s) => { let best = Infinity; for (let i = 0; i < 2; i++) { const t0 = process.hrtime.bigint(); f(s); best = Math.min(best, Number(process.hrtime.bigint() - t0) / 1e6); } return best; };
const bad = [];
let done = 0, worst = 0;
for (const u of UNITS) for (const [name, f] of Object.entries(STEPS)) {
  const at = (n) => u.repeat(Math.ceil(n / u.length)), first = time(f, at(3000));
  // (one that is the square already at 3,000: said without waiting for minutes)
  if (first > 400) { bad.push([u, name, 3000, Math.round(first)]); continue; }
  const slow = () => b > 250 && b > 3 * a || b > 3000;
  let a = time(f, at(25000)), b = a > 4000 ? Infinity : time(f, at(50000));
  for (let i = 0; i < 2 && slow() && b < 8000; i++) { a = Math.min(a, time(f, at(25000))); b = Math.min(b, time(f, at(50000))); } // (the computer may have been busy: once more)
  done++; worst = Math.max(worst, b);
  if (slow()) bad.push([u, name, Math.round(a), Math.round(b)]);
}
for (const [u, name, a, b] of bad) console.log('SLOW  ' + JSON.stringify(u) + ' in ' + name + ': ' + a + ' ms, then ' + b + ' ms for twice the length');
console.log(JSON.stringify({ units: UNITS.length, compared: done, worst: Math.round(worst), slow: bad.length }));
process.exit(bad.length || (!only && done < 300) ? 1 : 0);
