// How many checks a test did, read from what it writes, and the least it must do (tests/ci/min-checks.tsv). Used by the tests themselves (testrun.cjs), by tests/ci/counted.mjs, and read the same
// by tests/server/run_all.py.
'use strict';
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'ci', 'min-checks.tsv'), ROOT = path.join(__dirname, '..', '..');
const SUMS = [/\b(\d+) passed, (\d+) failed\b/, /\bpassed (\d+),? failed (\d+)\b/, /\b(\d+) pass(?:es)?, (\d+) fail\b/];
// (the scripts beside the engine end with a line of JSON, or a sentence, that says how many they compared: the first of these names it has. tests/ci/checks.py has the same list)
const NAMES = ['checks', 'compared', 'checked', 'asked', 'cases', 'steps', 'texts', 'expressions', 'requests', 'tests', 'answers', 'looked', 'patterns', 'names', 'symbols', 'languages', 'examples', 'read', 'typed', 'rows', 'units', 'made', 'found', 'right', 'mutants'];
const SAID = [/\b\d+\/(\d+) (?:ok|right|correct)\b/, /^(?:refcheck \w+: )?(\d+) cases\b/, /\b(\d+) (?:looked at|lines read|translated texts)\b/, /^(?:#|ℹ) pass (\d+)$/];
const ROW = /\| ok \|$|^[A-Z]\w* \{"pass":true\b/; // (a line of a table, or of check6-strict.cjs, that passed)
const inJson = (l) => { if (l[0] !== '{') return 0; try { const j = JSON.parse(l), n = (v) => (typeof v === 'number' ? v : v && typeof v === 'object' && !Array.isArray(v) ? Object.values(v).reduce((s, x) => s + (typeof x === 'number' ? x : 0), 0) : 0); return n(j[NAMES.find((k) => n(j[k]))]) || n(j.passed) + n(j.failed); } catch (e) { return 0; } };
/** Text in pieces → { checked, skipped, unknownFails }: the lines PASS, FAIL and SKIP, or the sums "N passed, M failed" where those are more; else what a script says it compared. */
function counter() {
  let rest = '', lines = 0, sums = 0, skipped = 0, unknown = 0, said = 0;
  const one = (l) => {
    if (/^\s*(?:PASS|FAIL)\b/.test(l)) { lines++; if (/^\s*FAIL\b/.test(l) && !l.includes('[known:')) unknown++; return; }
    if (/^\s*SKIP\b/.test(l)) { skipped++; return; }
    for (const re of SUMS) { const m = re.exec(l); if (m) { sums += Number(m[1]) + Number(m[2]); return; } }
    for (const re of SAID) { const m = re.exec(l); if (m) { said += Number(m[1]); return; } }
    said += ROW.test(l) ? 1 : inJson(l.trim());
  };
  return { add(t) { const l = (rest + t).split('\n'); rest = l.pop(); l.forEach(one); }, end() { if (rest) one(rest); rest = ''; return { checked: Math.max(lines, sums) || said, skipped, unknownFails: unknown }; } };
}
// (what a run by hand narrows a test with; a row of the table names it: "tests/ui/test-x.js de QUICK=1")
const NARROW = ['ONLY', 'LANGS', 'QUICK', 'SHORT', 'ALL', 'SWEEP', 'SWEEP_ONLY', 'SWEEP_SETS', 'CASES', 'SETS', 'FROM', 'UI_PART', 'TOOLS', 'N', 'SEED', 'ROUNDS', 'INV_VARIANT'];
const LOOKS = /^--(?:jobs|shots|minutes|show|report|say|long)$/; // (options that change how it runs or what it shows, not what it checks)
/** The name of a run: the file from the root, its arguments but for the address, and the variables that narrow it, where the file reads them. */
function keyOf(file, args) {
  const f = path.relative(ROOT, path.resolve(file)).split(path.sep).join('/'), a = [];
  for (let i = 0; i < args.length; i++) { const t = args[i]; if (!t || /^(?:https?:\/\/|\/)/.test(t)) continue; /* (the address, and folders of this computer) */ if (LOOKS.test(t)) { if (args[i + 1] && !args[i + 1].startsWith('--')) i++; continue; } if (/^--(?:jobs|shots)=/.test(t)) continue; a.push(t); }
  let src = ''; try { src = fs.readFileSync(path.resolve(file), 'utf8'); } catch (e) { /* (the name alone) */ }
  for (const v of NARROW) if (process.env[v] && (new RegExp('env\\.' + v + '\\b').test(src) || v === 'LANGS' && /ARGS\.langs\(/.test(src))) a.push(v + '=' + process.env[v]);
  return [f, ...a].join(' ');
}
let table = null;
const rows = () => { if (!table) { table = new Map(); try { for (const l of fs.readFileSync(FILE, 'utf8').split('\n')) { const m = /^([^#\t][^\t]*)\t(\d+|-)(?:\t|$)/.exec(l); if (m) table.set(m[1], m[2] === '-' ? '-' : Number(m[2])); } } catch (e) { /* none yet */ } } return table; };
/** The row of a run: how many it checks at least, '-' (judged by its exit status alone), or undefined. */
const rowOf = (key) => rows().get(key);
const floorOf = (file, args) => Number(rowOf(keyOf(file, args))) || 1;
module.exports = { counter, keyOf, rowOf, floorOf, rows, FILE };
