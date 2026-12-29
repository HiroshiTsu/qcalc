// (2.2.0, refactor/parts-qc, D-056 【３】) The decimals moved from app.js (page/app/0440) to qc-num.js, the first of the page's own scripts
// under the namespace QC, are the same, as tests/refactor/math3d.cjs checks for math3d.js:
//   QN01 each of the seven has the same code in qc-num.js as in app.js of the commit before (the code of each function, without comments)
//   QN02 app.js has none of them any more and takes all seven from QC.num at the top of the page's function; index.html loads qc-num.js
//        after qalc-core.js and before app.js
//   QN03 the same answers as before on 20,000 random decimals (signs, zeros, exponents from −30 to 30, up to 60 digits) and the edges
// Usage, from the root of the repository: node tests/refactor/qc-num.cjs [the commit before; default: the parent of the commit that
// added qc-num.js]
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
// (".", the root as the other tests take it: the default)
const BEFORE = (process.argv[2] === '.' ? '' : process.argv[2]) || (execFileSync('git', ['log', '-n', '1', '--diff-filter=A', '--format=%H', '--', 'app/assets/qc-num.js'], { encoding: 'utf8' }).trim() || 'HEAD') + '~1';
const NAMES = ['decAlign', 'decAdd', 'decMul', 'decNeg', 'decCmp', 'decDivText', 'decText'];
let passed = 0, failed = 0;
function check(id, name, f) {
  try { f(); passed++; console.log('PASS ' + id + '  ' + name); } catch (e) { failed++; console.log('FAIL ' + id + '  ' + name + '  | ' + String(e.message).slice(0, 400)); }
}
// the code of a function of the level of two spaces (one line for a const arrow, to its "  }" for a function), comments left out
function piece(js, name) {
  const lines = js.split('\n');
  const at = lines.findIndex((l) => l.startsWith('  function ' + name + '(') || l.startsWith('  const ' + name + ' = '));
  assert(at >= 0, name + ' not found');
  let b = at;
  if (!lines[at].endsWith(';')) while (lines[b] !== '  }') b++;
  return lines.slice(at, b + 1).join('\n');
}
const oldApp = execFileSync('git', ['show', BEFORE + ':app/assets/app.js'], { encoding: 'utf8', maxBuffer: 1 << 26 });
const newApp = fs.readFileSync('app/assets/app.js', 'utf8');
const qn = fs.readFileSync('app/assets/qc-num.js', 'utf8');
const html = fs.readFileSync('app/assets/index.html', 'utf8');
check('QN01', 'the seven functions have the same code as in app.js of ' + BEFORE, () => {
  for (const n of NAMES) assert.equal(piece(qn, n), piece(oldApp, n), n);
});
check('QN02', 'app.js takes all seven from QC.num at the top of start() and defines none; qc-num.js after the core, before app.js', () => {
  for (const n of NAMES) assert(!new RegExp('^\\s*(function ' + n + '\\(|const ' + n + ' = )', 'm').test(newApp), n + ' still in app.js');
  const m = /\n  const start = \(function start\(\) \{\n(?:  \/\/[^\n]*\n)*  const \{ ([^}]*) \} = QC\.num;/.exec(newApp);
  assert(m, 'no destructuring of QC.num at the top of start()');
  assert.deepEqual(m[1].split(',').map((s) => s.trim()).sort(), NAMES.slice().sort());
  // ((2.3.1) in this order; other scripts may stand between, as qc-keys.js and pro/ do since)
  const at = ['qalc-core.js', 'qc-num.js', 'app-1.js'].map((f) => html.indexOf('<script src="' + f + '"'));
  assert(at[0] > 0 && at[0] < at[1] && at[1] < at[2], JSON.stringify(at));
});
// the functions before (from the old app.js) and after (qc-num.js run as the page runs it)
const old = vm.runInNewContext(NAMES.map((n) => piece(oldApp, n)).join('\n') + '\n({' + NAMES.join(',') + '})', { BigInt, Math });
const win = {};
win.addEventListener = () => {};
vm.runInNewContext(qn, { window: win, document: { addEventListener() {} }, BigInt, Math, Object }); // (the rest of the file listens to the page)
const next = win.QC.num;
check('QN03', 'the same answers on 20,000 random decimals and the edges', () => {
  let seed = 20261220;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const dec = () => { const k = 1 + rnd(60); let s = ''; for (let i = 0; i < k; i++) s += rnd(10); return { m: (rnd(3) ? 1n : -1n) * BigInt(s), e: rnd(61) - 30 }; };
  const edges = [{ m: 0n, e: 0 }, { m: 0n, e: -5 }, { m: -1n, e: 0 }, { m: 1n, e: -1 }, { m: 999n, e: 3 }, { m: -5n, e: -1 }];
  // (compared as texts: the two come from two contexts, whose arrays and objects have other prototypes)
  const txt = (x) => JSON.stringify(x, (k, v) => (typeof v === 'bigint' ? v.toString() + 'n' : v));
  const same = (a, b, what) => assert.equal(txt(a), txt(b), what);
  for (let i = 0; i < 20000; i++) {
    const a = i < edges.length ? edges[i] : dec(), b = dec(), c = dec(), n = rnd(40), d = 1 + rnd(1000);
    same(next.decAlign(a, b), old.decAlign(a, b), 'decAlign');
    same(next.decAdd(a, b, c), old.decAdd(a, b, c), 'decAdd');
    same(next.decMul(a, b, c), old.decMul(a, b, c), 'decMul');
    same(next.decNeg(a), old.decNeg(a), 'decNeg');
    same(next.decCmp(a, b), old.decCmp(a, b), 'decCmp');
    same(next.decDivText(a, d, n), old.decDivText(a, d, n), 'decDivText');
    same(next.decText(a), old.decText(a), 'decText');
  }
  assert(Object.isFrozen(next));
});
console.log(passed + ' passed, ' + failed + ' failed');
process.exitCode = failed || passed !== 3 ? 1 : 0;
