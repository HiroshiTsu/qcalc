// Which jobs of .github/workflows/check.yml run on which branch (item 38 of QUEUE-231.md). A push to a branch of one item of the next version (feature/next-<n>) runs the quick jobs only; every
// other branch, a pull request, and the frame where the items are put together run all of them. This reads the "if" of each job and works it out for the branches below, as GitHub does.
// Usage: node tests/ci/scope.cjs            exit 1 when a job runs where it should not, or does not where it should
//        node tests/ci/scope.cjs <branch>   the jobs of a push to that branch
'use strict';
const fs = require('node:fs'), path = require('node:path');
const yml = fs.readFileSync(path.join(__dirname, '..', '..', '.github', 'workflows', 'check.yml'), 'utf8').split('\njobs:\n')[1];
const QUICK = ['check', 'guard', 'merged', 'reading'], SLOW = ['mutate', 'invariants', 'walk', 'ui', 'shape'];
const jobs = new Map(yml.split(/\n(?= {2}[a-z]\w*:\n)/).map((t) => [(/^\s*([a-z]\w*):\n/.exec(t) || [])[1], ((/\n {4}if: (.*)/.exec(t) || [])[1] || 'true').replace(/^\$\{\{\s*|\s*\}\}$/g, '')]).filter((x) => x[0]));
// the few words of GitHub's expressions that the "if" lines use (another one throws)
const runs = (cond, branch, event) => new Function('startsWith', 'contains', 'fromJSON', 'github', 'return !!(' + cond + ')')((a, b) => a.toLowerCase().startsWith(b.toLowerCase()), (a, b) => a.includes(b), JSON.parse, { ref_name: branch, event_name: event || 'push' });
const at = (branch, event) => [...jobs].filter(([, c]) => runs(c, branch, event)).map(([n]) => n);
if (process.argv[2]) { console.log(at(process.argv[2]).join(' ')); process.exit(0); }
let bad = 0; const check = (what, ok, got) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok ? '' : ': ' + got)); };
check('every job is in one of the two lists', [...jobs.keys()].sort().join() === QUICK.concat(SLOW).sort().join(), [...jobs.keys()].join());
const has = (l, want) => want.every((x) => l.includes(x)), none = (l, not) => not.every((x) => !l.includes(x));
for (const b of ['feature/next-8', 'feature/next-20b', 'feature/next-23', 'feature/next-38']) { const l = at(b); check(b + ': the quick jobs only', has(l, QUICK) && none(l, SLOW), l); }
const frames = JSON.parse((/fromJSON\('(\[[^']*\])'\)/.exec(jobs.get('walk')) || [])[1] || '[]');
check('a frame of the next version is named', frames.length > 0, frames);
for (const b of frames.concat(['feature/names-231', 'fix/more-2-231', 'refactor/x', 'integration/2.3.2', 'release/2.3.2', 'review/integ-1', 'stage/2.3.0-e', 'main'])) { const l = at(b); check(b + ': every slow job, and check, guard, reading', has(l, SLOW.concat('check', 'guard', 'reading')), l); }
{ const l = at('feature/next-38', 'pull_request'); check('a pull request of one item: all', has(l, SLOW), l); }
check('the slow jobs have one and the same "if"', new Set(SLOW.map((j) => jobs.get(j))).size === 1, SLOW.map((j) => jobs.get(j)).join(' | '));
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
