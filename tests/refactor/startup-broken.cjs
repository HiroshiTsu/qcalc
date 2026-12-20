// The start with a storage broken (2.2.0, ChatGPT's review of 12-20, QRF-38 and QRF-39): what a backup or a storage may hold never stops
// the start, and the numbers of the lines stay unique. In a Node vm of the page (tests/lib/page-vm.cjs): the start runs to boot() (the
// engine is not started there); a start that throws fails.
//   SB38a qalc.touched {}, 42, "x", ["precision", 5, {}, "nope", "precision"], ["precision"]: the start runs, the key is cleared or kept
//         as a list of names of settings ("precision" once), and a second start runs too
//   SB38b the data file with qalc.touched {} is read without it (the other settings kept); with ["precision"] it is taken
//   SB39a a line of a tool with n { "toString": 0 }: the start runs and the line gets a number
//   SB39b a line with n 2^53 and two new lines: three different numbers, each 9 digits at most, #n of the new ones found
//   SB39c two lines with the same number: the later one loses it; 999,999,999 is kept (9 digits), 1,000,000,000 is not. ((fix/qrf-52-78,
//         QRF-70 of ChatGPT's 2nd review) the last number is then 999,999,999: no number is given any more until the history is cleared, so
//         the later 5 and the line of 10 digits have none ("#?"); until then a number no line had was given again, as #1 to a new line)
//   SB39d qalc.histno 10^11: the next number is not above 999,999,999; at 999,999,999 a new line gets no number (QRF-70: none is given
//         twice; = says before that the numbers ran out, histStore.room)
//   SB39e the data file: a line of a tool with n {}, two lines with the same n, and histno 10^11: read, n taken away and the histno left out
// Usage: node tests/refactor/startup-broken.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = "window.qa = { store, history: () => history, histNo: () => histNo, numberLines, touched: () => Array.from(touched), backupCheck, lineRefs: (e) => expandLineRefs(e, (n) => { const h = history.find((x) => x.n === n); return h ? h.result : null; }) };";
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const start = (history, more) => { try { return pageVm(root, 'en-US', 'dot', 'en', history, HOOK, more); } catch (e) { return { error: String(e && e.message || e).slice(0, 120) }; } };
const raw = (q, k) => { const v = q.store.get(k, undefined); return v; };
const BACKUP = (keys) => JSON.stringify({ format: 'qcalc-backup', version: 1, keys });

// SB38a
{
  const out = [];
  for (const [v, want] of [[{}, null], [42, null], ['x', null], [['precision', 5, {}, 'nope', 'precision'], ['precision']], [['precision'], ['precision']]]) {
    const q = start([], { 'qalc.touched': v });
    if (q.error) { out.push([JSON.stringify(v), q.error]); continue; }
    const kept = raw(q, 'qalc.touched');
    const again = start([], { 'qalc.touched': kept === undefined ? null : kept });
    if (JSON.stringify(kept === undefined ? null : kept) !== JSON.stringify(want) || again.error || JSON.stringify(q.touched()) !== JSON.stringify(want || [])) out.push([JSON.stringify(v), kept, again.error || 'ok']);
  }
  check('SB38a', 'a broken qalc.touched never stops the start; kept as names of settings only', out.length === 0, out);
}
// SB38b
{
  const q = start([]);
  const r1 = q.backupCheck(BACKUP({ 'qalc.touched': {}, 'qalc.settings': { precision: 20 } })), r2 = q.backupCheck(BACKUP({ 'qalc.touched': ['precision'] }));
  check('SB38b', 'the data file: qalc.touched {} left out (the other settings read), ["precision"] taken', !r1.error && !('qalc.touched' in r1.keys.settings) && !!r1.keys.settings['qalc.settings'] && !r2.error && JSON.stringify(r2.keys.settings['qalc.touched']) === '["precision"]', [r1.error || Object.keys(r1.keys.settings), r2.error || r2.keys.settings]);
}
// SB39a
{
  const q = start([{ tool: 'sets', tin: '', result: '1', n: { toString: 0 } }]);
  check('SB39a', 'a line of a tool with n {"toString":0}: the start runs, the line numbered', !q.error && Number.isInteger(q.history()[0].n) && q.history()[0].n > 0, q.error || q.history());
}
// SB39b
{
  const q = start([{ expr: '1', result: '1', n: 9007199254740992 }]);
  let ns = null;
  if (!q.error) { q.history().push({ expr: '2', result: '2' }, { expr: '3', result: '3' }); q.numberLines(); ns = q.history().map((h) => h.n); }
  const found = ns && q.lineRefs('#' + ns[2] + ' + 1');
  check('SB39b', 'a line with 2^53 and two new lines: three numbers, different, 9 digits at most; #n of a new one found', !!ns && new Set(ns).size === 3 && ns.every((n) => Number.isInteger(n) && n > 0 && n <= 999999999) && found && !found.error, q.error || { ns, found });
}
// SB39c
{
  const q = start([{ expr: '1', result: '1', n: 5 }, { expr: '2', result: '2', n: 5 }, { expr: '3', result: '3', n: 999999999 }, { expr: '4', result: '4', n: 1000000000 }]);
  const ns = q.error ? null : q.history().map((h) => h.n);
  check('SB39c', 'the same number on two lines: the later loses it; 999,999,999 kept, 1,000,000,000 not; no number given past it (QRF-70)', !!ns && ns[0] === 5 && !ns[1] && ns[2] === 999999999 && !ns[3], q.error || ns);
}
// SB39d
{
  const q1 = start([{ expr: '1', result: '1', n: 3 }], { 'qalc.histno': 1e11 });
  let n1 = null;
  if (!q1.error) { q1.history().push({ expr: '2', result: '2' }); q1.numberLines(); n1 = q1.history()[1].n; }
  const q2 = start([{ expr: '1', result: '1', n: 1 }, { expr: '2', result: '2', n: 999999999 }], { 'qalc.histno': 999999999 });
  let n2 = null;
  if (!q2.error) { q2.history().push({ expr: '3', result: '3' }, { expr: '4', result: '4' }); q2.numberLines(); n2 = q2.history().map((h) => h.n); }
  check('SB39d', 'histno 10^11: the next number 9 digits at most; at 999,999,999 the new lines get none (QRF-70)', n1 !== null && n1 <= 999999999 && n1 > 3 && !!n2 && n2[0] === 1 && n2[1] === 999999999 && !n2[2] && !n2[3], [q1.error || n1, q2.error || n2]);
}
// SB39e
{
  const q = start([]);
  const r = q.backupCheck(BACKUP({ 'qalc.history': [{ tool: 'sets', tin: '', result: '1', n: {} }, { expr: '1', result: '1', n: 7 }, { expr: '2', result: '2', n: 7 }], 'qalc.histno': 1e11 }));
  const h = r.keys && r.keys.history['qalc.history'];
  check('SB39e', 'the data file: n {} taken away, the second n 7 taken away, histno 10^11 left out', !r.error && !!h && !('n' in h[0]) && h[1].n === 7 && !('n' in h[2]) && !('qalc.histno' in r.keys.history), r.error || r.keys.history);
}
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed || passed !== 7 ? 1 : 0);
