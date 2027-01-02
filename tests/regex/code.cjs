// The code of Replace and Split run in the real programs (node, python3, java, perl, sed): the same as the matches of the page say
// node tests/regex/code.cjs --real
const { conv: C } = require('./load.cjs')(), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const X = [['(\\d{4})-(\\d\\d)', '$2/$1', '2026-12 and 2025-01'], ['(?=a)a/b', 'x', '1a/b2'], ['(?<=@)example', 'X', 'q@example'], ['(?=@)@example', 'X@Y', 'q@example.'], ["(?='a')'a'/", '$&/', "q'a'/r"], ['/|@', '-', 'a/b@c'], ["'", '"', "a'b"], ['(,)\\s*', ';', 'a, b,c'],
  ['(a)\\1', '<$1>', 'xaay'], ['[@/]+', '', 'a@/b'], ['(?>a+)?b', 'z', 'aab b c'], ['x*?y', '', 'xxyz y'], ['(?i)AB', '.', 'ab aB x'], ['\\$', '$$', 'a$b'], ['(?<y>\\d+)', '[$<y>]', 'a12b3'], ['\\\\', '/', 'a\\b']];
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rxcode-')), bad = [], q = JSON.stringify; let n = 0;
const run = (c, a, input) => { const r = spawnSync(c, a, { input, encoding: 'utf8', cwd: dir }); return r.status === 0 ? c === 'node' ? r.stdout : r.stdout.replace(/\n$/, '') : 'ERROR ' + r.stderr.slice(0, 200); };
const java = [];
for (const [e, r, s] of X) {
  const t = C.rxParse(e), o = {}, re = new RegExp(C.rxSource(t, 'js', o), 'gu' + (o.flags || ''));
  const want = { rep: s.replace(re, r), split: (() => { const l = []; let at = 0; for (const m of s.matchAll(re)) { l.push(s.slice(at, m.index)); at = m.index + m[0].length; } l.push(s.slice(at)); return l.join('\n'); })() };
  for (const [k, list] of [['rep', C.rxReplaceCode(t, r)], ['split', C.rxSplitCode(t)]]) for (const [id, name, code] of list) {
    const one = code.replace('"…"', q(s)).replace(/;$/, '');
    if (id === 'java') { java.push([e, k, want[k], one]); continue; }
    const got = id === 'js' ? run('node', ['-e', 'process.stdout.write([' + one + '].flat().join("\\n"))']) : id === 'py' ? run('python3', ['-c', one.replace(/\nre\.(\w+)\(/, '\nx=re.$1(') + '\nprint("\\n".join(x) if isinstance(x,list) else x)']) : run('bash', ['-c', code], s + '\n');
    n++; if (got !== want[k]) bad.push([name, k, e, got, want[k]]);
  }
}
fs.writeFileSync(path.join(dir, 'M.java'), 'public class M { public static void main(String[] a) { ' + java.map(([, k, , c]) => k === 'rep' ? 'System.out.print(' + c + ' + "\\u0001");' : 'System.out.print(String.join("\\n", ' + c + ') + "\\u0001");').join('\n') + ' } }');
const out = run('java', ['M.java']).split('\u0001'); java.forEach(([e, k, w], j) => { n++; if (out[j] !== w) bad.push(['Java', k, e, out[j], w]); });
console.log((bad.length ? 'FAIL' : 'PASS') + ' CD01 ' + X.length + ' expressions, ' + n + ' programs of Replace and Split: as the page says ' + JSON.stringify(bad).slice(0, 1500)); process.exit(bad.length ? 1 : 0);
