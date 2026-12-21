// Runs ChatGPT's 37 cases (tests/refactor/chatgpt-review-221.cjs) and passes only when every case ran, the ones that fail are
// exactly the ones in KNOWN, and none of KNOWN passes (then take it out of KNOWN). The answer is the exit code, from the events
// of node:test, not from the text it prints.
import { run } from 'node:test';
import process from 'node:process';

const FILE = 'tests/refactor/chatgpt-review-221.cjs';
const CASES = 37;
// The cases the owner decided otherwise (handoff/plan/decisions.md). Each is a reason, not a fault.
const KNOWN = {
  'A5 a different exact expression behind a decimal must not pass as lossless':
    'D-080 (1): a line that reads back as an honest approximation (≈, such as √2) is not warned before it is written out',
  'A6 fitHistory, 6 x 200000 digits: old truncated line remains unusable, last value intact':
    'D-080 (2): big stays as it is (giving it back makes bigExact work out the expression read from the file)',
  'A9 while RPN ENTER is waiting for the engine preserve new input and selection':
    'D-078: A9 is judged by the generation of the edits (exprEl.edits). Stage 2 (K3) looks at it again with numbers per operation (ChatGPT plan 5)',
};

const passed = [], failed = [];
for await (const ev of run({ files: [FILE], concurrency: 1 })) {
  if (ev.data?.nesting !== 0 || ev.data?.details?.type === 'suite') continue;
  if (ev.type === 'test:pass') passed.push(ev.data.name);
  else if (ev.type === 'test:fail') failed.push([ev.data.name, String(ev.data.details?.error?.cause ?? ev.data.details?.error ?? '').split('\n')[0]]);
}
const problems = [];
if (passed.length + failed.length !== CASES) problems.push(`${passed.length + failed.length} cases ran, not ${CASES}`);
for (const [name, why] of failed) if (!KNOWN[name]) problems.push(`NEW FAILURE: ${name}: ${why}`);
for (const name of Object.keys(KNOWN)) {
  if (passed.includes(name)) problems.push(`now passes, take it out of KNOWN: ${name}`);
  else if (!failed.some(([n]) => n === name)) problems.push(`did not run: ${name}`);
}
console.log(`ChatGPT's 37 cases: ${passed.length} passed, ${failed.length} failed (${Object.keys(KNOWN).length} known, decided by the owner)`);
for (const p of problems) console.log(p);
process.exitCode = problems.length ? 1 : 0;
