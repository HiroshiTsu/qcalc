// The net for the gate of the tools' questions to the engine (2.2.0, refactor/engine-gate-tools, D-056 【１】 EngineGate): what the two
// helpers that most tools ask the engine through (askText, until 2.2.1 exactText: 18 places, askNumber, until then numValue: 54) give for the replies the engine can give (an
// answer, an approximation, an error, a warning, a time out, no reply, an interval "a±b" with enough right digits or with too few),
// recorded as a golden file and compared, as tests/refactor/price-split.cjs does. The engine is a stub that gives those replies.
// Usage: node tests/refactor/engine-tools.cjs [checkout]            compare with the original golden and the approved changes
//        node tests/refactor/engine-tools.cjs [checkout] --approve <reason> <ids file>
//        node tests/refactor/engine-tools.cjs [checkout] --out f
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');

const args = process.argv.slice(2);
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out' && args[i - 1] !== '--approve' && args[i - 2] !== '--approve') || '.', 'app/assets');
const GOLDEN = path.join(__dirname, 'engine-tools.golden.json');
const APPROVED = path.join(__dirname, 'engine-tools.approved.json');

// the replies of the stub, by the expression asked
const REPLIES = {
  plain: { ok: true, result: '2' },
  minus: { ok: true, result: '−1.5' },
  fraction: { ok: true, result: '1/2' },
  approx: { ok: true, result: '√(2) ≈ 1.414213562373095', approx: true },
  approxOnly: { ok: true, result: '≈ 0.3333333333333333', approx: true },
  equation: { ok: true, result: 'x = 5' },
  error: { ok: true, result: '1/0', messages: [{ type: 'error', text: 'Division by zero.' }] },
  warning: { ok: true, result: '3', messages: [{ type: 'warning', text: 'Interpreted as …' }] },
  timeout: { ok: true, timeout: true, result: '' },
  noReply: { ok: false },
  empty: { ok: true, result: '' },
  intervalGood: { ok: true, result: '0.043865698475518712±1.0E-20', approx: true },
  intervalBad: { ok: true, result: '1.23±0.05', approx: true },
  intervalExp: { ok: true, result: '1.2345678901234567890E-5±2.0E-25', approx: true },
  intervalInText: { ok: true, result: 'x = 2.000000000000000000001±1.0E-21', approx: true },
  long: { ok: true, result: '1.' + '3'.repeat(300), approx: true }
};
const HOOK = [
  'window.qaReplies=' + JSON.stringify(REPLIES) + ';window.qaAsked=[];',
  "Bridge.send=async(op,x)=>{window.qaAsked.push([op,x&&x.expr,x&&x.opts?Number(x.opts.precision)||null:null]);return JSON.parse(JSON.stringify(window.qaReplies[x&&x.expr]||{ok:false}))};",
  'window.qa={exactText:async(k)=>textOr(await askText(k),"",()=>""),numValue:async(k)=>numberOr(await askNumber(k),NaN,()=>NaN),asked:()=>window.qaAsked.splice(0)};'].join('\n');
const str = (x) => (typeof x === 'number' ? (Number.isNaN(x) ? 'NaN' : String(x)) : x);

async function collect() {
  const out = {};
  const q = pageVm(root, 'en-US', 'dot', 'en', undefined, HOOK);
  for (const k of Object.keys(REPLIES)) {
    out['exactText/' + k] = { value: str(await q.exactText(k)), asked: q.asked().length };
    out['numValue/' + k] = { value: str(await q.numValue(k)), asked: q.asked().length };
  }
  return out;
}

process.exitCode = 1; // fail closed on an early exit
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
(async () => {
  const got = JSON.parse(JSON.stringify(await collect()));
  const ids = Object.keys(got);
  const outAt = args.indexOf('--out');
  if (outAt >= 0) { fs.writeFileSync(args[outAt + 1], JSON.stringify(got, null, 1) + '\n'); console.log(JSON.stringify({ out: args[outAt + 1], cases: ids.length })); process.exitCode = 0; return; }
  const golden = readJson(GOLDEN, null), approved = readJson(APPROVED, {});
  assert(golden && typeof golden === 'object', 'no golden file');
  const apAt = args.indexOf('--approve');
  if (apAt >= 0) {
    const reason = args[apAt + 1], list = fs.readFileSync(args[apAt + 2], 'utf8').split('\n').map((x) => x.replace(/\r$/, '')).filter(Boolean);
    assert(/^[A-Z][A-Za-z0-9-]*$/.test(reason || ''), 'a reason id such as EG1');
    for (const id of list) {
      assert(id in got, 'not a case now: ' + id);
      assert(!(id in golden) || !same(got[id], golden[id]) || id in approved, 'the same as the original, nothing to approve: ' + id);
      const r = approved[id] ? approved[id].reasons : [];
      approved[id] = { reasons: r.indexOf(reason) < 0 ? r.concat(reason) : r, value: got[id] };
    }
    const sorted = {};
    for (const k of Object.keys(approved).sort()) sorted[k] = approved[k];
    fs.writeFileSync(APPROVED, JSON.stringify(sorted, null, 1) + '\n');
    console.log(JSON.stringify({ approved: list.length, reason, total: Object.keys(sorted).length }));
    process.exitCode = 0;
    return;
  }
  const want = Object.assign({}, golden);
  for (const k of Object.keys(approved)) want[k] = approved[k].value;
  const wantIds = Object.keys(want);
  const missing = wantIds.filter((k) => !(k in got)), extra = ids.filter((k) => !(k in want));
  const differ = wantIds.filter((k) => k in got && !same(got[k], want[k]));
  const stale = Object.keys(approved).filter((k) => k in golden && same(approved[k].value, golden[k]));
  const noReason = Object.keys(approved).filter((k) => !Array.isArray(approved[k].reasons) || !approved[k].reasons.length);
  for (const k of differ) console.log('DIFF ' + k + '\n  want ' + JSON.stringify(want[k]) + '\n  got  ' + JSON.stringify(got[k]));
  const ok = !missing.length && !extra.length && !differ.length && !stale.length && !noReason.length && ids.length === wantIds.length;
  console.log(JSON.stringify({ cases: wantIds.length, original: Object.keys(golden).length, approved: Object.keys(approved).length, same: wantIds.length - missing.length - differ.length,
    differ: differ.length, missing: missing.length, extra: extra.length, staleApprovals: stale.length, approvalsWithoutReason: noReason.length, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
