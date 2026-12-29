// Which jobs of .github/workflows/check.yml run on which branch, and what a push does to the jobs of the push before it (item 38 of QUEUE-231.md, 12-27; QCalc実装2 began it, QCalc実装3).
// A branch of work runs the quick jobs; the branches where work is put together or released, a pull request and a commit that says [all checks] run all of them. This reads the "if" and the
// "concurrency" of each job and works them out for the names below, as GitHub does.
// Usage: node tests/ci/scope.cjs                       exit 1 when a job runs where it should not, or does not where it should
//        node tests/ci/scope.cjs <branch> [message]    the jobs of a push to that branch
'use strict';
const fs = require('node:fs'), path = require('node:path');
const file = process.env.SCOPE_YML || path.join(__dirname, '..', '..', '.github', 'workflows', 'check.yml');
const [head, body] = fs.readFileSync(file, 'utf8').split('\njobs:\n');
const QUICK = ['check', 'guard', 'merged', 'changed', 'reading'], SLOW = ['mutate', 'invariants', 'walk', 'ui', 'shape'];
const bare = (t) => String(t || '').replace(/\s+#.*$/, '').replace(/^\$\{\{\s*|\s*\}\}$/g, '');
const one = (t, re) => (re.exec(t) || [])[1];
const jobs = new Map(body.split(/\n(?= {2}[a-z]\w*:\n)/).map((t) => [one(t, /^\s*([a-z]\w*):\n/), {
  if: bare(one(t, /\n {4}if: (.*)/)) || 'true', group: one(t, /\n {4}concurrency:\n {6}group: (.*)/) || '', cancel: bare(one(t, /\n {4}concurrency:\n {6}group: .*\n {6}cancel-in-progress: (.*)/)),
  matrix: /\n {6}matrix:\n/.test(t), text: t }]).filter((x) => x[0]));
// the few words of GitHub's expressions that these lines use (another one throws); none of them looks at capitals
const low = (x) => String(x == null ? '' : x).toLowerCase();
const work = (cond, branch, event, message) => new Function('startsWith', 'contains', 'fromJSON', 'github', 'return !!(' + cond + ')')(
  (a, b) => low(a).startsWith(low(b)), (a, b) => (Array.isArray(a) ? a.some((x) => low(x) === low(b)) : low(a).includes(low(b))), JSON.parse,
  { ref_name: branch, event_name: event || 'push', event: { head_commit: event ? null : { message: message || 'a commit' } } });
const at = (branch, event, message) => [...jobs].filter(([, j]) => work(j.if, branch, event, message)).map(([n]) => n);
if (process.argv[2]) { console.log(at(process.argv[2], '', process.argv[3]).join(' ')); process.exit(0); }

let bad = 0; const check = (what, ok, got) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok ? '' : ': ' + got)); };
const same = (l, want) => [...l].sort().join() === [...want].sort().join();
const lists = [...body.matchAll(/fromJSON\('(\["feature\/[^']*\])'\)/g)].map((m) => m[1]), frames = JSON.parse(lists[0] || '[]');
const rest = QUICK.filter((x) => x !== 'merged');
check('every job is in one of the two lists of this test', same(jobs.keys(), QUICK.concat(SLOW)), [...jobs.keys()].join());
for (const b of ['feature/next-8', 'feature/next-20b', 'feature/next-38', 'feature/words-lang-231', 'fix/more-2-231', 'refactor/one-parser-221']) check(b + ': the quick jobs only', same(at(b), QUICK), at(b));
for (const b of ['test/tree-cover-221', 'docs/manual-221', 'plan/names-230', 'spike/x', 'store/growth-1226', 'build/x', 'perf/x']) check(b + ': the quick jobs without merged', same(at(b), rest), at(b));
for (const b of frames.concat(['feature/names-231', 'stage/2.3.2', 'integration/2.3.2', 'review/integ-1', 'release/2.3.2', 'main', 'a-name-of-no-kind'])) check(b + ': all but merged', same(at(b), rest.concat(SLOW)), at(b));
check('a branch of work with [all checks] in its message: all', same(at('fix/x', '', 'Fix [all checks]'), QUICK.concat(SLOW)), at('fix/x', '', 'Fix [all checks]'));
check('a pull request: all but merged', same(at('12/merge', 'pull_request'), rest.concat(SLOW)), at('12/merge', 'pull_request'));
check('the slow jobs have one and the same "if"', new Set(SLOW.map((j) => jobs.get(j) && jobs.get(j).if)).size === 1, SLOW.map((j) => jobs.get(j) && jobs.get(j).if).join(' | '));
check('the names of the frames are the same in every list, and there is one', frames.length > 0 && new Set(lists).size === 1 && lists.length === SLOW.length + 3, lists.join(' '));
{ const to = bare(one(jobs.get('merged').text, /\n {6}INTEGRATION: (.*)/)); check('merged puts the branch together with the frame of now', to === frames[frames.length - 1], to); }
// what a push does to the push before it
check('no concurrency of the whole run (it would stop the slow jobs too)', !/^concurrency:/m.test(head), 'there is one');
const groups = [...jobs].map(([, j]) => j.group);
check('every job has a group of its own, for its branch', groups.every((g) => g.endsWith('-${{ github.ref }}')) && new Set(groups).size === jobs.size, groups.join(' | '));
check('the parts of a job do not wait for each other', [...jobs].every(([, j]) => !j.matrix || j.group.includes('${{ strategy.job-index }}')), groups.join(' | '));
for (const [n, j] of jobs) for (const b of ['fix/x', 'feature/names-231', frames[0]]) {
  const want = SLOW.includes(n) || ((n === 'reading' || n === 'changed') && b !== 'fix/x') ? false : true;
  if (work(j.cancel, b) !== want) check(n + ' on ' + b + ': the next push ' + (want ? 'stops it' : 'lets it come to its end'), false, j.cancel);
}
// a step that fails does not hide the ones after it
{ const t = jobs.get('check').text.split('        id: tools\n'), steps = (t[1] || '').split(/\n(?=(?: {6}#.*\n)* {6}- )/).slice(1).map((s) => s.replace(/^(?: {6}#.*\n)+/, ''));
  const left = steps.filter((s) => !s.includes("\n        if: ${{ !cancelled() && steps.tools.outcome == 'success' }}\n")).map((s) => s.split('\n')[0].trim());
  check('check: every step is run whatever failed before it (' + steps.length + ' steps)', steps.length > 100 && !left.length, left.join(' | ')); }
// on GitHub: a branch that looks like a frame and runs the quick jobs only
{ const b = process.env.GITHUB_EVENT_NAME === 'push' ? process.env.GITHUB_REF_NAME || '' : '';
  if (/^feature\/next-\d{3,}/.test(b)) check('this branch, ' + b + ', runs all of them', SLOW.every((x) => at(b).includes(x)), 'put its name in the lists of .github/workflows/check.yml, or name the frame stage/<version>'); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
