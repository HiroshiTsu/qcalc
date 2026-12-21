// ((2.2.1, T3 of appendix C of handoff/plan/refactor-prevention-221.md, M2 and M3, the owner 12-22 06:1x) how near a CI job is to its
// time limit, and the core script to its size budget, told before they are passed: CI stopped "check" at its 15 minutes (M2) and
// qalc-core.js passed its budget only when two branches were merged (M3), each with no warning before.
// Usage: node tests/ci/headroom.mjs <the job's timeout in minutes> [--core]
//   time: JOB_START (seconds, written by the job's first step) to now. A warning at 70 %, exit 1 at 85 %.
//   --core: app/assets/qalc-core.js against the budget of core/test/budget.test.ts. A warning at 95 % (the test itself stops at 100 %).
import { readFileSync, statSync } from 'node:fs';

const args = process.argv.slice(2);
const limitMin = Number(args[0]);
let fail = false;
if (!(limitMin > 0)) { console.error('usage: node tests/ci/headroom.mjs <timeout minutes> [--core]'); process.exit(2); }
const start = Number(process.env.JOB_START || 0);
if (start > 0) {
  const used = Date.now() / 1000 - start, share = used / (limitMin * 60);
  const line = 'time: ' + Math.round(used) + ' s of ' + limitMin * 60 + ' s (' + Math.round(share * 100) + ' %)';
  if (share >= 0.85) { console.log('::error::' + line + ' - over 85 %: split the job or make its slowest step faster before it is stopped'); fail = true; }
  else if (share >= 0.7) console.log('::warning::' + line + ' - over 70 %');
  else console.log(line);
} else console.log('time: JOB_START not set (the job has no first step writing it)');
if (args.includes('--core')) {
  const size = statSync('app/assets/qalc-core.js').size;
  const m = /n < (\d+)/.exec(readFileSync('core/test/budget.test.ts', 'utf8'));
  const budget = m ? Number(m[1]) : 0;
  const line = 'core: ' + size + ' bytes of ' + budget + ' (' + Math.round(1000 * size / budget) / 10 + ' %)';
  console.log(budget && size / budget >= 0.95 ? '::warning::' + line + ' - over 95 %: a branch that adds to the core may pass the budget when merged' : line);
}
process.exit(fail ? 1 : 0);
