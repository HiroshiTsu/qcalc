// What the page sends to Giac (cas.js toGiac) never changes Giac's session (K2 of handoff/plan/refactor-prevention-221.md, the review
// of 12-21 17:4x, RF-1). Giac keeps what is stored in it for the next request: "5=>a" and "a=<5" are stores in Giac, but "≥" and "≤" for
// the engine (it reads 5=>3 as 5 ≥ 3), so an expression with them sent to Giac (laplace, partfrac, an integral to ∞, a sum, the
// fallbacks; also when a line or a cell of the notes is worked out again) defined a in Giac, and every later answer of Giac with a was
// worked out with 5 (integrate(a*x, x) = 5x²/2, laplace(k*t, t, s) = 3/s²), with no notice, until Giac started again.
// Run: node --test tests/refactor/giac-no-store.cjs
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const { test } = require('node:test');
// ((2.2.1 stage 4, K7) cas.js reads what Giac is not asked for with the core (QalcCore.lex.giacRefused), loaded before it as in the page)
const win = {};
vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: win });
vm.runInNewContext(fs.readFileSync('app/assets/cas.js', 'utf8'), { window: win, QalcCore: win.QalcCore });
const { toGiac } = win.QCAS;

// the ways to store in Giac (or change its session) that the characters of an expression could make
const STORES = [
  'integrate(x,x)+(5=>a)', 'laplace(t,t,s)+(3=>k)', 'integrate(x=>a,x)', 'integrate(x,x)=>b', 'partfrac(1/(x^2-1),x)+(2=>c)',
  'integrate(x,x)+(a=<2)', 'integrate(x =< 2,x)', 'integrate(x = > 2,x)', 'integrate(x=>=2,x)',
  'x:=5', 'integrate(a:=x,x)', 'sto(5,a)', 'assume(x>0)', 'purge(x)', 'restart', 'integrate(x,x)+Digits', 'angle_radian(0)',
  'approx_mode(1)', 'complex_mode(1)', 'cas_setup(0,0,0,1,0)', 'integrate(x$3,x)', "integrate(f'(x),x)", 'integrate(x@sin,x)',
];
for (const e of STORES) test('no request to Giac for ' + e, () => assert.equal(toGiac(e), null));

// what goes to Giac as before (the comparisons the engine writes ≥ and ≤ are sent as >= and <=)
const SAME = [
  ['integrate(x^2,x)', 'integrate(x^2,x)'], ['laplace(t,t,s)', 'laplace(t,t,s)'], ['solve(x^2=4,x)', 'solve(x^2=4,x)'],
  ['integrate(x>=2,x)', 'integrate(x>=2,x)'], ['integrate(x <= 2,x)', 'integrate(x<=2,x)'], // ((CA-1, 2.2.1) x! written factorial(x): "x!=6" of x! = 6 was "not equal" for Giac)
  ['integrate(x=2,x)', 'integrate(x=2,x)'], ['integrate(x==2,x)', 'integrate(x=2,x)'], // ((2.2.1, one parser) == is = for the tree, for the engine and for Giac: = stores nothing)
  ['integrate(x!,x)', 'integrate(factorial(x),x)'], ['integrate(a*x, x)', 'integrate(a*x,x)'],
];
for (const [e, g] of SAME) test('Giac is asked ' + e + ' as before', () => assert.equal(toGiac(e), g));
