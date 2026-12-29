// (2.2.1, NG-62) The user's own functions and variables in what goes to Giac (cas.js toGiac), which has neither: what they stand for goes in their
// place, or nothing is sent. Until then f was sent as a letter times its argument, and a variable as an unknown. The definitions as the page gives them (useDefined), the bodies as the
// engine writes them. No engine and no Giac: the text only. Usage: node tests/refactor/giac-own-221.cjs [the tree]
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const root = require('../lib/tree.cjs').treeOf().root;
const win = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/assets/qalc-core.js'), 'utf8'), { window: win });
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/assets/cas.js'), 'utf8'), { window: win, QalcCore: win.QalcCore });
const Q = win.QalcCore, to = win.QCAS.toGiac;
const F = { f: ['f(x)', 'factorial(\\x)+\\x'], a: ['a(t)', '\\x^2+1'], b: ['b(x)', 'a(\\x)+a(2*\\x)'], p: ['p(x)', 'c*\\x^2+y'], d: ['d(x, y)', '\\x+(-1)*(2*\\y)'], r: ['r(x)', 'sin(\\x rad)'], o: ['o(x)', 'sin(\\x deg)'],
  j: ['j(x)', 'j(\\x)+1'], g: ['g(x)', 'integrate(\\x*\\t, 0, 1, \\t)'], w: ['w(x)', '\\x*5 g'] };
for (let i = 0; i < 12; i++) F['h' + (i + 1)] = ['h' + (i + 1) + '(x)', i ? 'h' + i + '(\\x)+h' + i + '(\\x)' : '\\x'];
const V = { c: '2', k: '−3', q: '√(2)', u: 'y + 1', n: '[1  2; 3  4]', m: '5 g', l: 'k + q' };
let own = V, bad = 0, all = 0;
Q.symbols.useDefined(() => Object.keys(own), (n) => n in F, (n) => (F[n] ? { sig: F[n][0], expr: F[n][1], body: F[n][1] } : null), (n) => (n in own ? own[n] : null));
function is(id, e, want) { all++; const got = to(e); if (got !== want) { bad++; console.log('FAIL ' + id + ' ' + e + '  | ' + got + '  wanted ' + want); } }
is('GO01', 'integrate(f(x), 1, 2)', 'integrate(factorial(x)+x,x,1,2)');
is('GO01', 'integrate(f(t), t)', 'integrate(factorial(t)+t,t)');
is('GO02', 'laplace(b(t), t, s)', 'laplace((t^2)+1+(((2*t)^2)+1),t,s)'); // a function of another
is('GO03', 'laplace(d(t, t²), t, s)', 'laplace(t+((-1)*(2*(t^2))),t,s)'); // two arguments
is('GO03', 'integrate(d(y, x), 0, 1, x)', 'integrate(y+((-1)*(2*x)),x,0,1)'); // y in the place of x, x in that of y: not one after the other
is('GO04', 'sum(k^n, 0, ∞, n)', 'sum((-3)^n,n,0,inf)');
is('GO04', 'laplace(q t, t, s)', 'laplace(sqrt(2)*t,t,s)');
is('GO04', 'laplace(l t, t, s)', 'laplace(((-3)+sqrt(2))*t,t,s)'); // a value of other variables
is('GO05', 'laplace(p(t), t, s)', 'laplace((2*(t^2))+y,t,s)');
is('GO05', 'integrate(p(y), 0, 1, y)', 'integrate((2*(y^2))+y,y,0,1)');
is('GO05', 'integrate(u, 0, 1)', null); // y only in what u stands for, no variable written: not sure
is('GO06', 'integrate(k^2, 0, 1, k)', 'integrate(k^2,k,0,1)'); // k is the variable there, not −3
is('GO07', 'laplace(r(t), t, s)', 'laplace(sin(t*1),t,s)');
for (const e of ['laplace(o(t), t, s)', 'laplace(w(t), t, s)', 'laplace(m t, t, s)']) is('GO08', e, null); // a unit in it
for (const e of ['laplace(g(t), t, s)', 'laplace(j(t), t, s)', 'laplace(h12(t), t, s)', 'laplace(d(t), t, s)', 'laplace(f t, t, s)']) is('GO09', e, null); // a variable of its own, itself, 4,096 of them, an argument missing, no ( )
own = { x: '5', v: 'x + 1' };
is('GO10', 'integrate(e^(-x), 0, 1, x)', 'integrate(e^(-x),x,0,1)');
is('GO10', 'laplace(x t, t, s)', 'laplace(5*t,t,s)');
is('GO10', 'laplace(v t, t, s)', null); // x + 1 of before x := 5
all++; if (to('e^(-x)', 'x') !== 'e^(-x)' || to('e^(-x)') !== 'e^(-5)') { bad++; console.log('FAIL GO10 a part of an expression under its variable'); }
own = {};
is('GO11', 'laplace(k t, t, s)', 'laplace(k*t,t,s)'); // no value: a letter, as before
// (NG-204) every function that 2.2.0 asked of Giac is asked of it: the names went missing when its text was written from the tree
for (const [f, g] of [['arccosh(x)', 'acosh(x)'], ['arctanh(x)', 'atanh(x)'], ['arcsinh(x)', 'asinh(x)'], ['arcosh(x)', 'acosh(x)'], ['sgn(x)', 'sign(x)'], ['round(x)', 'sign(x)*floor(abs(x)+1/2)'], ['max(2, x)', 'max(2,x)'], ['min(x, 2, 3)', 'min(x,2,3)'], ['gcd(12, 8)*x', 'gcd(12,8)*x'],
  ['arcsin(x)', 'asin(x)'], ['Si(x)', 'Si(x)'], ['zeta(x)', 'Zeta(x)'], ['beta(2, x)', 'Beta(2,x)'], ['erfc(x)', 'erfc(x)']]) is('GO13', 'integrate(' + f + ', x)', 'integrate(' + g + ',x)');
// ((2.3.1) signum is no name of the engine: refused by the reader with a word about its spelling; until 2.3.0 it was sent. sgn is the name)
is('GO13', 'integrate(signum(x), x)', null);
const none = (s) => (win.QCAS.fromGiac(s).none || win.QCAS.fromGiac(s).expr);
for (const [s, want] of [['infinity', 'undef'], ['+infinity', '∞'], ['-infinity', '−∞'], ['(+infinity)!', '∞'], ['[1,infinity]', 'undef']]) { all++; if (none(s) !== want) { bad++; console.log('FAIL GO12 ' + s + '  | ' + none(s) + '  wanted ' + want); } }
console.log((bad ? 'FAIL ' : 'PASS ') + 'giac-own-221: ' + (all - bad) + ' of ' + all);
process.exitCode = bad || all !== 46 ? 1 : 0;
