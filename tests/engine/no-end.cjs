// (2.3.0, NG-445, NG-446) Calculations that went round for ever: the memory of the phone was used up (Android ends the engine, or the app, and nothing says why), or the stack was. They end in their time, in
// bounded memory; and what does take more memory than there is, is told so, and the next engine answers.
//   node tests/engine/no-end.cjs [engine]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
// Exit code 0: all as they should be.
'use strict';
const { spawn } = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const EXE = path.resolve(process.argv[2] || path.join(__dirname, '../../app/jniLibs/arm64-v8a/libqalcengine.so')), QEMU = !process.argv[2] && process.arch !== 'arm64';
const RAD = { angle: 'rad', approx: 'auto', precision: 15, base: 10 }, DIGITS60 = { ...RAD, approx: 'approx', precision: 60 };
const calc = (expr, opts = RAD, timeout = 3000) => ({ cmd: 'calc', expr, input: true, store: true, preview: false, opts, timeout });
const CASES = [
  // y ± (… δ(x − …) δ(θ(x − …))): 105 values with an uncertainty, 2^105 parts, 300 MB a second (found by tests/sanitize/equations.cjs)
  ['a condition with an uncertainty, used twice', [calc('y=magnitude(0.5) and (x)/(1.5±0.1)<sin(%)', DIGITS60), { ...calc('pi+1y-abs(y-pi)<1*pi', { ...RAD, angle: 'gra' }), store: false }], (r) => r && r.ok && r.timeout === true && !r.restart, 400],
  // x = f(x) put into itself, until the stack was used up: SIGSEGV
  ['an equation put into the other for ever', [calc('s=solve((1.5)*(1e-30))'), { cmd: 'set_ans', expr: 'abs((z)/(1.5))>=a+h and sgn(x)=inverse(s)', keep: true }], (r) => r && r.ok, 400],
  ['the same as a calculation', [calc('s=solve(1.5)'), calc('x+1>=2 and sgn(x)=inverse(s)')], (r) => r && r.ok, 400],
  // the text of ans, worked out after the answer was given: gamma() of a value with 20,000 digits cannot be stopped, and what was asked next got no answer (NG-465, found by hours of random requests)
  ['a calculation after an ans of 20,000 digits', [calc('gamma(abs(sqrt(0.5*(1.5±0.1))))', { ...RAD, approx: 'exact', precision: 20000 }, 1500), { ...calc('gamma((12.75*k1+x+(1.5±0.1))/ans2)', { ...RAD, approx: 'approx', precision: 20000 }, 1500), store: false }, calc('1+1')], (r) => r && r.result === '2'],
  // more memory than it may take (60 MB here): said, code 5
  ['too much memory', [calc('e^(2n)=c-n', RAD, 8000)], (r) => r && r.ok === false && r.error === 'Not enough memory for the calculation' && r.restart === true, 0, 60],
];
function run([, asks, , , limit]) {
  return new Promise((done) => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'no-end-')), env = { ...process.env, HOME: home, QALCULATE_USER_DIR: home, LANG: 'C.UTF-8', TZ: 'UTC', QALC_CURRENCY: 'JPY' };
    if (limit) env.QALC_MEMORY_MB = String(limit); else delete env.QALC_MEMORY_MB;
    const p = spawn(QEMU ? 'qemu-aarch64-static' : EXE, QEMU ? [EXE] : [], { env, cwd: home, stdio: ['pipe', 'pipe', 'ignore'] }), out = [];
    let buf = '', most = 0;
    const look = setInterval(() => { try { most = Math.max(most, Number(fs.readFileSync('/proc/' + p.pid + '/statm', 'utf8').split(' ')[1]) / 256); } catch { /* it has ended */ } }, 50);
    const late = setTimeout(() => p.kill('SIGKILL'), 60000);
    p.stdin.on('error', () => {});
    const next = () => { const q = [{ cmd: 'init' }, ...asks][out.length]; if (q) p.stdin.write(JSON.stringify({ id: out.length, ...q }) + '\n'); else p.stdin.end(); };
    p.stdout.on('data', (d) => { buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const l = buf.slice(0, k); buf = buf.slice(k + 1); if (!l.startsWith('{"event"')) { out.push(JSON.parse(l)); next(); } } });
    p.on('close', (code, signal) => { clearInterval(look); clearTimeout(late); fs.rmSync(home, { recursive: true, force: true }); done({ last: out.length > asks.length ? out[out.length - 1] : null, code, signal, most: Math.round(most) }); });
    next();
  });
}
(async () => {
  let bad = 0;
  for (const c of CASES) {
    const r = await run(c), ok = c[2](r.last) && !r.signal && (!c[4] || r.code === 5) && (!c[3] || r.most < c[3]);
    if (!ok) bad++;
    console.log((ok ? 'ok  ' : 'NG  ') + c[0] + '   ' + r.most + ' MB   ' + (r.signal || 'code ' + r.code) + '   ' + JSON.stringify(r.last).slice(0, 160));
  }
  console.log(CASES.length - bad + '/' + CASES.length + (bad ? ' NG' : ' ok'));
  process.exit(bad ? 1 : 0);
})();
