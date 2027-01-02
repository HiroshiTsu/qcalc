// The steps of a job of .github/workflows/check.yml, run on this computer, several at a time (2.6.0). On 2027-01-02 two checks in a row
// failed for what only the job "check" asks and nobody had run before the push: a list of scripts, an Italian sign, a stand-in without its parts.
//   node tests/ci/here.mjs                 the job "check" (no engine, no browser): about 4 minutes with 4 at a time
//   node tests/ci/here.mjs --jobs 2        so many at a time (4)
//   node tests/ci/here.mjs --only paste    the steps whose name or command has this text; --list says them and runs nothing
//   node tests/ci/here.mjs --job guard     another job (one without a matrix)
// What is left out: getting the tools, and the steps about the time of the job on GitHub. The exit status is 1 when a step fails.
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const JOB = opt('job', 'check'), ONLY = opt('only', ''), N = Math.max(1, Number(opt('jobs', 4)) || 4);
const LEFT = [/^npm ci\b/, /JOB_START=/, /tests\/ci\/headroom\.mjs/, /playwright(@\S+)? install/, /^(sudo )?apt/];

// (a small reader of this one file: the steps of a job are "      - " at six spaces, their run: one line or a block after "|")
function stepsOf(text, job) {
  const lines = text.split('\n'), from = lines.findIndex((l) => l === '  ' + job + ':');
  if (from < 0) throw new Error('no job ' + job + ' in check.yml');
  let to = lines.findIndex((l, i) => i > from && /^ {2}[\w-]+:/.test(l)); if (to < 0) to = lines.length;
  const out = []; let now = null;
  for (let i = from; i < to; i++) {
    const head = /^ {6}- (.*)$/.exec(lines[i]), line = head ? '        ' + head[1] : lines[i];
    if (head) out.push(now = { name: '', run: '' });
    if (!now) continue;
    const name = /^ {8}name: (.*)$/.exec(line), run = /^ {8}run: (.*)$/.exec(line);
    if (name) now.name = name[1].replace(/^(['"])(.*)\1$/, '$2').replace(/''/g, "'");
    if (run) {
      if (!/^[|>][-+]?$/.test(run[1])) now.run = /^".*"$/.test(run[1]) ? JSON.parse(run[1]) : /^'.*'$/.test(run[1]) ? run[1].slice(1, -1).replace(/''/g, "'") : run[1];
      else { const block = []; while (i + 1 < to && (/^ {10}/.test(lines[i + 1]) || lines[i + 1] === '')) block.push(lines[++i].slice(10)); now.run = block.join('\n'); }
    }
  }
  return out.filter((s) => s.run);
}
const all = stepsOf(readFileSync(join(ROOT, '.github/workflows/check.yml'), 'utf8'), JOB);
const steps = all.filter((s) => !LEFT.some((r) => r.test(s.run)) && (!ONLY || (s.name + '\n' + s.run).includes(ONLY)));
if (argv.includes('--list')) { for (const s of steps) console.log(s.run.split('\n')[0] + '\t' + s.name); process.exit(0); }
if (!steps.length) { console.error('no step has “' + ONLY + '”'); process.exit(2); }
const failed = [], t0 = Date.now(); let next = 0, done = 0;
const one = () => new Promise((end) => {
  const s = steps[next++]; if (!s) return end();
  const p = spawn('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', s.run], { cwd: ROOT, env: { ...process.env, CI: '' }, stdio: ['ignore', 'pipe', 'pipe'] });
  let out = ''; for (const f of [p.stdout, p.stderr]) f.on('data', (d) => { out = (out + d).slice(-60000); });
  p.on('close', (code) => {
    done++;
    if (code) { failed.push(s); console.log(`\nFAIL ${s.name}\n     ${s.run.split('\n')[0]}\n` + out.trimEnd().split('\n').slice(-25).map((l) => '     ' + l.slice(0, 300)).join('\n')); }
    else if (process.stdout.isTTY) process.stdout.write(`\r${done}/${steps.length}`);
    end(one());
  });
});
await Promise.all(Array.from({ length: Math.min(N, steps.length) }, one));
console.log(`\n${JOB}: ${steps.length - failed.length} of ${steps.length} steps passed, ${failed.length} failed, ${Math.round((Date.now() - t0) / 1000)} s`);
for (const s of failed) console.log('  ' + s.run.split('\n')[0].replace(/^node tests\/ci\/counted\.mjs (--test )?/, ''));
process.exit(failed.length ? 1 : 0);
