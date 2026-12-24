// The functions Giac may be asked for (bridge/giac-engine.cc GIAC_ALLOWED; 2.2.1, R18, D-154) are those that QCalc writes, and no others: a function
// added to cas.js FN and not to the table would be "refused" for the user; one left in the table after cas.js lost it is a door that nobody needs.
//   AL01 each function of cas.js FN, with 1 to 4 arguments of every kind: the names in what toGiac writes are in the table
//   AL02 the requests that the page (page/app/*giac*) and cas.js (transforms, RULES) write themselves
//   AL03 each name of the table is written by one of them (but those of the answers, the last group of the table)
// Run: node tests/cas-text/allowed.cjs
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), ROOT = path.join(__dirname, '../..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const win = {}, cas = read('app/assets/cas.js');
vm.runInNewContext(read('app/assets/qalc-core.js'), { window: win });
vm.runInNewContext(cas, { window: win, QalcCore: win.QalcCore });
const src = read('bridge/giac-engine.cc'), table = /GIAC_ALLOWED\[\] = \{([\s\S]*?)\n\};/.exec(src)[1], [mine, answers] = table.split('// in the answers').map((t) => Array.from(t.replace(/\/\/.*/g, '').matchAll(/"(\w+)"/g), (m) => m[1]));
const all = new Set(mine.concat(answers)), names = (t) /* (y(x) and polylog(2, x): names that Giac has no function for) */ => Array.from(String(t).replace(/'[^']*'/g, '').matchAll(/([A-Za-z_]\w*)\(/g), (m) => m[1]).filter((n) => !/^(?:qr_|qcalc_)\w*$|^(?:if|for|while|return|y|polylog)$/.test(n));
const written = new Map(), from = (what, t) => { for (const n of names(t)) if (!written.has(n)) written.set(n, what + ': ' + String(t).slice(0, 80)); };
// AL01
const FN = Array.from(new Set(Array.from(cas.slice(cas.indexOf('const FN = {'), cas.indexOf('function alone')).matchAll(/[A-Za-z][A-Za-z0-9]+/g), (m) => m[0]))), KINDS = ['x', '2', 'x^2', '[[1,2],[3,4]]', '[1,2]', 'x^2 = 4', 'diff(y, x) = y', 't', 's', 'undefined'];
let asked = 0;
for (const f of FN) for (let n = 1, l = ['']; n <= 4; n++) {
  l = n === 4 ? ['x^2,0,1,x', 'x,0,1,1', 'x^2,2,x,1', 'x^2,2,x,-1', '4,6,8,10'] : l.flatMap((a) => KINDS.map((k) => (a ? a + ',' + k : k)));
  for (const a of l) { const g = win.QCAS.toGiac(f + '(' + a + ')'); if (g) { asked++; from('cas.js FN ' + f, g); } }
}
for (const e of ['x!', '√x', '∛x', '|x|', 'log₂8', '-3!', '1/[[1,2],[3,4]]', '[[1,2],[3,4]]^-1']) from('cas.js', win.QCAS.toGiac(e));
// AL02 (the texts in quotes of the page's requests: 'singular(' + fg + …)
const pages = fs.readdirSync(path.join(ROOT, 'page/app')).filter((f) => /giac/.test(f)).map((f) => 'page/app/' + f);
for (const f of pages) for (const line of read(f).split('\n')) for (const m of line.matchAll(/(?:\bg\(|Bridge\.giac\('eval', \{ expr: )((?:'[^']*'|[^'])*?)(?:, timeout|\);|$)/g)) for (const q of m[1].matchAll(/'([^']*)'/g)) from(f, q[1]);
for (const line of cas.slice(cas.indexOf('async function transformIs')).split('\n').slice(0, 40)) for (const m of line.matchAll(/ask\((.*)\)/g)) for (const q of m[1].matchAll(/'([^']*)'/g)) from('cas.js transforms', q[1]);
from('cas.js transforms', 'invlaplace(');
// (the checks of an answer, cas.js checks: until NG-900 this looked at the requests of the page alone, and the check of eigenvectors asked for four functions that are refused)
{ const at = cas.indexOf('function checks('), part = cas.slice(at, cas.indexOf('\n  window.QCAS', at)); let n = 0; for (const line of part.split('\n')) if (/\bgiac\(|\bgrid\(/.test(line) && !/^\s*\/\//.test(line)) for (const q of line.matchAll(/'([^']*)'/g)) { n++; from('cas.js checks', q[1]); } if (at < 0 || n < 4) { console.log('FAIL the requests of the checks are not found', n); process.exit(1); } }
from('the rules', win.QCAS.rulesDefs());
const missing = Array.from(written).filter(([n]) => !all.has(n)), unused = mine.filter((n) => !written.has(n));
console.log((missing.length ? 'FAIL' : 'PASS') + ' AL01 AL02 every function QCalc writes for Giac may be asked for (' + written.size + ' functions, ' + asked + ' requests of FN)', missing);
console.log((unused.length ? 'FAIL' : 'PASS') + ' AL03 each function of the table is written (' + mine.length + '; ' + answers.length + ' of the answers)', unused);
process.exit(missing.length || unused.length || asked < 300 || mine.length < 60 ? 1 : 0);
