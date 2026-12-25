// (2.3.0, NG-433 to NG-435) Expressions that can be read, made at random by a small grammar and sent to the engine built with the sanitizers (build.sh), libqalculate included: equations above all, then
// calculations, graphs and definitions, each after the others in one engine (ans, ans2 … go on). fuzz.sh changes texts byte by byte and seldom comes to an equation that is solved; x - pi = 2pi was such a one.
//   node tests/sanitize/equations.cjs <engine> <folder for what is found> [seconds, 300] [seed, of the clock]
// Found: the engine ended by itself (a signal, or a code that is not its own: 3 not stopped in time, 4 its state not sure, 5 no memory). found.jsonl: every request since the engine started (at most 2 000), how it ended, its report.
// The exit code: 0 nothing found, 1 something found, 2 it did not run.
'use strict';
const { spawn } = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const [exe, out, secs = '300', seed = String(Date.now() % 1e9)] = process.argv.slice(2);
if (!exe || !out) { console.log('equations.cjs <engine> <folder> [seconds] [seed]'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
let state = (Number(seed) * 2654435761 + 1) >>> 0;
const r = (n) => { state ^= state << 13; state >>>= 0; state ^= state >>> 17; state ^= state << 5; state >>>= 0; return state % n; };
const pick = (a) => a[r(a.length)], words = (s) => s.split(' ');
const VALUES = [...words('x x x x y n z a pi pi e e i 1 2 3 4 5 7 10 0 0.5 1.5 1/2 2/3 1.5±0.1 2±0.5 interval(1,2) sqrt(2) sqrt(3) ln(2) c h m s kg km inch % ans ans2 golden infinity 1e30 1e-30 -1'), '5 m', '3 kg', '20 °C'];
const ONE = words('sqrt cbrt ln ln log10 exp exp sin cos tan asin acos atan sinh cosh tanh asinh acosh atanh abs sgn floor ceil round frac int gamma factorial erf erfc re im arg conj sec csc cot sinc lambertw zeta digamma Ei Si Ci li total mean median det inverse transpose norm magnitude sort factors divisors isprime nextprime expand factorize solve degree coefficient sech heaviside dirac');
const TWO = words('log log root atan2 mod rem gcd lcm binomial perm max min hypot diff integrate solve limit cross dot polylog besselj bessely gammainc igamma beta if multisolve power quotient remainder resultant');
const COMPARE = words('= = = = < > <= >= !='), TO = ['factors', 'fraction', 'hex', 'expand', 'partial fraction', 'm', 'polar', 'optimal', 'cis', 'angle', 'mixed', 'sexa', 'deg', 'exp'];
function value(depth) {
  if (depth <= 0 || r(5) === 0) return pick(VALUES);
  const k = r(12), a = () => value(depth - 1), b = () => value(depth - 2);
  if (k < 3) return `${a()}${pick(['+', '-'])}${a()}`;
  if (k < 5) return `(${a()})${pick(['*', '/'])}(${a()})`;
  if (k < 6) return pick([`(${a()})^2`, `(${a()})^3`, `(${a()})^(1/2)`, `(${a()})^(-1)`, `(${a()})^(${b()})`]);
  if (k < 9) return `${pick(ONE)}(${a()})`;
  if (k < 10) return `${pick(TWO)}(${a()}, ${b()}${r(3) ? '' : ', ' + pick(VALUES)})`;
  if (k < 11) { const n = 1 + r(3), row = () => Array.from({ length: n }, b).join(', '); return r(2) ? `[${row()}]` : `[${Array.from({ length: n }, row).join('; ')}]`; }
  return `-(${a()})`;
}
const equation = (l, m) => value(l) + pick(COMPARE) + value(m);
// an equation as it is typed: one unknown, the same approximate value on both sides, a logarithm or a power beside the unknown
function typed() {
  const x = pick(['x', 'x', 'y', 'n']), v = pick(['pi', 'e', 'sqrt(2)', 'ln(2)', '1.5±0.1', 'c', 'golden', '2', '0.3', 'sin(1)']), k = 1 + r(9), c = pick(COMPARE);
  const f = [`${x}-${v}`, `${v}+${k}${x}`, `${x}^2-${v}${x}`, `ln(${k}${x})`, `log(${k}${x}, ${pick(['2', 'm', '20', v])})`, `${x}*ln(${x})`, `${v}^${x}`, `${x}^${x}`, `sin(${k}${x})`, `cosh(${x})-${v}*sinh(${x})`, `abs(${x}-${v})`, `sqrt(${x}+${v})`, `${x}/(${x}-${v})`, `e^(${k}${x})`, `${x}*e^${x}`, `root(${x}, 3)`];
  const g = () => pick(f) + (r(3) ? '' : pick(['+', '-', '*']) + pick(f));
  return `${g()}${c}${pick([v, `${k}*${v}`, `${k}`, '0', g(), `${v}-${x}`])}`;
}
function text() {
  const k = r(24);
  let t = k < 7 ? typed() : k < 11 ? equation(2 + r(2), 1 + r(2)) : k < 12 ? equation(2, 1) + pick([' and ', ' or ', ' xor ']) + equation(1, 1) : k < 13 ? `multisolve([${typed()}, ${equation(1, 1)}], [x, y])`
    : k < 15 ? `integrate(${value(2)}${r(2) ? `, ${pick(['0', '1', '-1'])}, ${pick(['2', 'pi', 'infinity'])}` : ''}${r(2) ? '' : ', x'})` : k < 16 ? `diff(${value(3)}, x)` : k < 17 ? `limit(${value(2)}, ${pick(['0', 'infinity', '1', '-infinity', 'pi'])})`
      : k < 18 ? `solve(${typed()}, ${pick(['x', 'y', 'n'])})` : k < 19 ? `${value(3)} where x=${pick(VALUES)}` : k < 20 ? `sum(${value(2)}, 1, ${pick(['5', '10', 'n'])}, ${pick(['x', 'n'])})` : value(3);
  if (r(8) === 0) t += ' to ' + pick(TO);
  return t.slice(0, 300);
}
const OPTS = [{ angle: 'rad', approx: 'auto', precision: 15, base: 10, units: 'auto' }, { angle: 'deg', approx: 'exact', fraction: 'fraction', precision: 15, base: 10 }, { angle: 'rad', approx: 'approx', precision: 60, base: 10, complex: 'polar' },
  { angle: 'gra', approx: 'auto', precision: 15, base: 16 }, { angle: 'rad', approx: 'auto', precision: 15, base: 2, structuring: 'factorize' }, { angle: 'rad', approx: 'exact', fraction: 'mixed', precision: 15, base: 10, structuring: 'expand', notation: 'sci' }];
function request() {
  const k = r(20), expr = text(), rest = { opts: pick(OPTS), timeout: 400 };
  if (k < 3) return { cmd: 'plot', exprs: [expr], min: '-3', max: '3', steps: 20, var: 'x', ...rest };
  if (k < 4) return { cmd: 'set_ans', expr, keep: true };
  if (k < 5) return { cmd: 'define_var', name: 'fuzzv', value: expr, ...rest };
  return { cmd: 'calc', expr, input: true, store: r(2) === 1, ...rest };
}
// (the stack: the sanitizers' frames are several times as large as the app's; what goes round for ever still ends)
let p = null, buf = '', on = null, err = '', asked = 0, found = 0, slow = 0, memory = 0, last = [];
function start() {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'equations-')), me = spawn('/bin/sh', ['-c', 'ulimit -s 65536; exec "$0"', path.resolve(exe)], { cwd: home, stdio: 'pipe', env: { ...process.env, HOME: home, QALCULATE_USER_DIR: home, LANG: 'C.UTF-8', TZ: 'JST-9', QALC_CURRENCY: 'JPY',
    ASAN_OPTIONS: 'detect_leaks=0:quarantine_size_mb=64:detect_stack_use_after_return=0', UBSAN_OPTIONS: 'print_stacktrace=1:halt_on_error=1' } });
  p = me; buf = ''; err = ''; last = [];
  const asked = last;
  me.stdin.on('error', () => {}); me.stderr.on('data', (d) => { err = (err + d).slice(0, 12000); });
  me.stdout.on('data', (d) => { if (p !== me) return; buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const l = buf.slice(0, k); buf = buf.slice(k + 1); if (!l.startsWith('{"event":') && on) { const f = on; on = null; f(l); } } });
  me.on('error', () => { console.log('it did not run: ' + exe); process.exit(2); });
  me.on('close', (code, signal) => {
    fs.rmSync(home, { recursive: true, force: true });
    // (SIGKILL: the memory of this computer is used up, by the sanitizers)
    // ((2.3.0, NG-445) or it said itself that it has no memory, code 5: both are kept in memory.jsonl to be looked at; what takes more and more is worth finding)
    if ((signal === 'SIGKILL' || code === 5) && !me.stopped) { memory++; fs.appendFileSync(path.join(out, 'memory.jsonl'), JSON.stringify({ how: signal || code, asked }) + '\n'); }
    else if (!me.stopped && (signal || ![0, 3, 4, 5].includes(code))) { found++; fs.appendFileSync(path.join(out, 'found.jsonl'), JSON.stringify({ how: signal || code, asked, report: err }) + '\n'); }
    if (p === me) { start(); if (on) { const f = on; on = null; f(null); } }
  });
}
const ask = (q) => new Promise((done) => {
  const me = p, late = setTimeout(() => { slow++; me.stopped = true; me.kill('SIGKILL'); }, 60000);
  on = (l) => { clearTimeout(late); done(l); }; last.push(q); me.stdin.write(JSON.stringify({ id: 1, ...q }) + '\n');
});
(async () => {
  start();
  if (!await ask({ cmd: 'init' })) { console.log('it did not run: ' + err.slice(0, 300)); process.exit(2); }
  for (const until = Date.now() + Number(secs) * 1000; Date.now() < until;) { await ask(request()); if (++asked % 40 === 0) await ask({ cmd: 'delete_def', name: 'fuzzv' }); if (asked % 2000 === 0) { p.stopped = true; p.kill(); start(); await ask({ cmd: 'init' }); } }
  p.stopped = true; p.kill();
  console.log(`equations: ${asked} requests, seed ${seed}, ended by itself ${found}, no reply in a minute ${slow}, out of memory ${memory}`);
  process.exit(found ? 1 : 0);
})();
