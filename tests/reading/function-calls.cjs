// (AD-1) A name before a bracket is the function, whatever English word it is too. add(5)(2) and times(3, 4)(2) were 0 without a word: the guards of the words (partOnly, leftOver) marked the name as not read,
// and the engine worked out what was left. Every function and unit name that the core knows, and the words, in the forms in which a call is written:
//   f(5)(2) and so on is f(5) times what comes after it: the same expression, or refused as f(5) alone is; and the mark of a word that is not read never goes to the engine
//   node tests/reading/function-calls.cjs [ROOT]     (no engine; some seconds)
'use strict';
const path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv.slice(2).filter((x) => x[0] !== '-')[0] || path.join(__dirname, '../..'));
const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'auto', 'en', [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };', {}), MARK = P.core.localwords.UNREAD;
const names = new Set('add subtract multiply times divide plus minus over cube square factorial percent root sum total half double triple twice sin cos tan ln log exp sqrt cbrt abs round floor ceil mean median min max gcd lcm comb perm mod rem sgn re im arg conj raise hypot power inverse of and to in by per'.split(' '));
const add = (s) => { for (const y of String(s).split(/[ |,=+*]+/)) if (/^\p{L}[\p{L}\d_]*$/u.test(y)) names.add(y); };
const walk = (m, d) => { if (d > 4 || !m) return; if (typeof m === 'string') add(m); else if (m instanceof Map) m.forEach((v, k) => add(k)); else if (Array.isArray(m) || m instanceof Set) m.forEach((v) => typeof v === 'string' && add(v)); else if (typeof m === 'object') for (const [k, v] of Object.entries(m)) { add(k); walk(v, d + 1); } };
walk(P.core.functions, 0); walk(P.core.units, 0);
const read = (t) => { if (P.formatProblem(t)) return ''; const r = P.engineForm(P.normalizeExpr(t), 'deg'); return r.error ? '' : r.expr; };
// (what is written after the call f(5), and what it is in the expression)
const AFTER = [['(2)', '*(2)'], [' (2)', '*(2)'], ['(2)(3)', '*(2)*(3)'], ['(1+1)', '*(1+1)'], ['*3', '*3'], ['+1', '+1'], ['/2', '/2']], MORE = ['f(5±1)', 'f(5)+(2)(3)', 'f((5)(2))', 'f(3, 4)(2)', 'f(5)%', 'f(5)!', 'f(5)²', 'f²(5)', 'f³ (5)', '2f(5)', 'f(5 km)', 'f(5)π', 'f(1/2)', 'f(3/4%)', '(f(5))/2/4'];
const bad = [], count = { names: names.size, calls: 0, asked: 0, same: 0, refused: 0 }, plain = (e) => e.replace(/[() ]/g, '');
for (const f of names) {
  const one = read(f + '(5)'); if (!one) continue; count.calls++;
  for (const [t, e] of AFTER) { count.asked++; const got = read(f + '(5)' + t); if (!got) { count.refused++; if (t !== ' (2)') bad.push(f + '(5)' + t + '  refused, and ' + f + '(5) is ' + one); } else if (plain(got) === plain(one + e) && !got.includes(MARK)) count.same++; else bad.push(f + '(5)' + t + '  ' + got + '   not ' + one + e); }
  for (const F of MORE) { count.asked++; const t = F.replace('f', () => f), got = read(t); if (got.includes(MARK)) bad.push(t + '  ' + got + '   a word that is not read, sent to the engine'); else if (got) count.sent = (count.sent || 0) + 1; else count.refused++; }
}
for (const b of bad.slice(0, 40)) console.log('WRONG  ' + b);
console.log(JSON.stringify(Object.assign(count, { wrong: bad.length }))); process.exit(bad.length || count.calls < 300 ? 1 : 0);
