// QCalc実装2's two LOW notes on fix/input-hist-220 (tests/refactor/input-hist-low.cjs), with the app's own engine: what the notice of a
// space between digits quotes is read by the engine as the number it names.
//   LW01  for each case, the notice (the page's VM, number format of the case) quotes “typed” and names joined: the engine's answer to
//         typed and to joined are the same, and typed is the whole run that was typed (the engine's answer to the input is that too)
// Usage: node tests/ui/test-ihlow220.js http://127.0.0.1:8787/   (tests/server/dev_server.py: its /engine; exit 0 only when all pass)
'use strict';
const ARGS = require('../lib/testrun.cjs');
const path = require('node:path');
const { pageVm } = require(path.resolve('tests/lib/page-vm.cjs'));
const BASE = (ARGS.base(8787)).replace(/\/?$/, '/');
let passed = 0, failed = 0, id = 7000;
function check(tid, name, ok, detail) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + tid + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 600) : ''));
}
async function engine(expr) {
  const r = await fetch(BASE + 'engine', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: ++id, cmd: 'calc', expr, opts: { approx: 'exact' }, timeout: 20000, store: false }) });
  const o = await r.json();
  return o.result !== undefined ? String(o.result) : 'error: ' + (o.error || JSON.stringify(o.messages || o.msgs || ''));
}
(async () => {
  const cases = [['dot', '0.5 0.5'], ['dot', '0.5 0.5 0.5'], ['dot', '1.5 2.5'], ['dot', '1 2.5'], ['dot', '1 234.5 6'], ['dot', '1234 567.5'],
    ['dot', '1.5 2'], ['dot', '1 2'], ['dot', '2 3/4'], ['dot', '0.33 333'], ['comma', '0,5 0,5'], ['comma', '1.234,5 6'], ['comma', '1,5 2'],
    ['space', '1 234,5 6']];
  const vms = {};
  for (const [fmt, raw] of cases) {
    const q = vms[fmt] || (vms[fmt] = pageVm(path.resolve('app/assets'), 'en-US', fmt, 'en', [], 'window.qa = { formatProblem, toInternal };'));
    const said = q.formatProblem(raw) || '';
    const m = /“(.+?)” would be (.+?)\. (?:Type|For)/.exec(said);
    if (!m) { check('LW01', fmt + ' ' + JSON.stringify(raw) + ': no notice', false, said); continue; }
    const [a, b, c] = [await engine(q.toInternal(m[1])), await engine(q.toInternal(m[2])), await engine(q.toInternal(raw))];
    check('LW01', fmt + ' ' + JSON.stringify(raw) + ': “' + m[1] + '” → ' + a + ' | ' + m[2] + ' → ' + b + ' | the input → ' + c, a === b && a === c && !/^error/.test(a), said);
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
