// The rows of tests/ci/min-checks.tsv, the least number of checks of each test, put in from what was counted:
//   node tests/ci/min-checks.mjs --from FILE [--lower]     FILE: lines "name<Tab>checked<Tab>skipped" (tests/ci/counted.mjs --learn FILE), or a summary.tsv of tests/server/run_all.py or of the full test (tests/ci/merge.py)
// The row is the number itself, or nine tenths of it over 200: how many texts, patterns and random cases there are moves with the app. A row only goes up; with --lower also down (checks taken away on purpose: say why in the commit). A row "-" stays.
import fs from 'node:fs'; import { createRequire } from 'node:module';
const { rows, FILE } = createRequire(import.meta.url)('../lib/checks.cjs');
const at = process.argv.indexOf('--from'), lower = process.argv.includes('--lower');
if (at < 0) { console.log('--from FILE'); process.exit(2); }
const all = new Map(rows()), text = fs.readFileSync(process.argv[at + 1], 'utf8').split('\n').filter(Boolean), head0 = (text[0] || '').split('\t'), summary = ['job', 'passed', 'failed', 'state'].every((x) => head0.includes(x)), at0 = (l, name) => l.split('\t')[head0.indexOf(name)]; let up = 0, down = 0;
for (const l of summary ? text.slice(1) : text) {
  // (summary.tsv of run_all.py, and the one of the full test, tests/ci/merge.py, which has the place and the group before: by the names of the columns)
  const c = summary ? ['job', 'passed', 'failed', 'state'].map((x) => at0(l, x)) : l.split('\t'); let key = c[0], n = Number(c[1]) + Number(c[2] || 0);
  if (summary) { if (!/^OK/.test(c[3]) || Number(c[2])) continue; const m = /^UI-(test-.+?)(?:-(ja|en))?$/.exec(c[0]); key = m && fs.existsSync('tests/ui/' + m[1] + '.js') ? 'tests/ui/' + m[1] + '.js' + (m[2] ? ' ' + m[2] : '') : 'job ' + c[0]; }
  if (n > 200) n = Math.floor(n * 0.9);
  const was = all.get(key); if (!n || was === '-') continue;
  if (was === undefined || n > was) { all.set(key, n); up++; } else if (n < was && lower) { all.set(key, n); down++; } else if (n < was) console.log('fewer than its row: ' + key + ' ' + n + ' < ' + was);
}
const src = fs.readFileSync(FILE, 'utf8').split('\n'), head = src.filter((l) => l.startsWith('#')), why = new Map(src.filter((l) => /\t-\t/.test(l)).map((l) => [l.split('\t')[0], l.split('\t')[2]]));
fs.writeFileSync(FILE, head.concat(Array.from(all).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, v]) => k + '\t' + v + (v === '-' ? '\t' + (why.get(k) || '') : ''))).join('\n') + '\n');
console.log(up + ' rows up or new, ' + down + ' down, ' + all.size + ' in all');
