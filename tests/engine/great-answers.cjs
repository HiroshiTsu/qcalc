// (2.2.1, NG-431) Answers with an exponent of many millions, kept as ans: the reply, the event "ans" that follows it (it is under no limit of time) and the next calculation, each within its time.
// Until then the event after awg(1, -2^31) took 12 seconds on a computer: 10^(2*10^8) was worked out with all its digits. The digits are compared with mpmath's (worked out once, below).
//   node tests/engine/great-answers.cjs [engine] [--slow ms, 4000]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
// The exit code is 0 only when all are right and none is late.
const { spawn } = require('child_process'), path = require('path');
const args = process.argv.slice(2), at = args.indexOf('--slow'), SLOW = at < 0 ? 4000 : +args.splice(at, 2)[1];
const { EXE, QEMU } = args.length ? { EXE: path.resolve(args[0]), QEMU: null } : require('../reading/engine.cjs').engineOf(path.resolve(__dirname, '../..'));
// [expression, digits that both ends of the value in the event must begin with, its exponent (mpmath, 60 digits)]
const all = [
  ['e^(2^29)', '3.7667457287178190251616', 233160074], ['e^(-2^29)', '2.6548115323419902937144', -233160075], ['e^12345678.5', '1.1166102628558926024283', 5361660],
  ['-e^(7*10^8)', '-2.149197265633979936842', 304006137], ['2^(5*10^8+0.5)', '9.6051819359854599196798', 150514997],
];
const p = spawn(QEMU || EXE, QEMU ? [EXE] : [], { stdio: ['pipe', 'pipe', 'inherit'] }), bad = [];
let buf = '', on = null, ended = false;
p.stdout.setEncoding('utf8');
p.stdout.on('data', (d) => { buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const l = JSON.parse(buf.slice(0, k)); buf = buf.slice(k + 1); if (on) on(l); } });
p.on('close', (code) => { if (!ended) { console.log('NG  the engine ended with ' + code); process.exit(1); } });
// (until: the line that is waited for; the lines, and the ms)
const ask = (q, until) => new Promise((done) => { const lines = [], t = Date.now(); on = (l) => { lines.push(l); if (until(l)) { on = null; done([lines, Date.now() - t]); } }; p.stdin.write(JSON.stringify(q) + '\n'); });
(async () => {
  await ask({ cmd: 'init', id: 0 }, (l) => l.id === 0);
  let ok = 0;
  const line = async (expr, check) => {
    const [L, ms] = await ask({ cmd: 'calc', id: 1, expr, store: true, timeout: 20000, opts: { angle: 'rad', approx: 'auto', precision: 15, base: 10, units: 'auto' } }, (l) => l.event === 'ans' || l.ok === false || l.timeout);
    const [N, next] = await ask({ cmd: 'calc', id: 2, expr: '1+1', timeout: 20000 }, (l) => l.id === 2), ev = L[L.length - 1];
    const why = ev.event !== 'ans' ? 'no answer' : check(ev.value) || (ms > SLOW ? ms + ' ms' : next > SLOW ? 'the next one took ' + next + ' ms' : N[0].result !== '2' ? 'then 1+1 = ' + N[0].result : '');
    if (why) bad.push(expr + ': ' + why); else ok++;
  };
  for (const [expr, digits, exp] of all) await line(expr, (v) => { const m = /^interval\((\S+)E(-?\d+), (\S+)E(-?\d+)\)$/.exec(v); return m && m[1].startsWith(digits) && m[3].startsWith(digits) && +m[2] === exp && +m[4] === exp ? '' : v; });
  await line('awg(1, -2^31)', (v) => (/E216266786/.test(v) ? '' : v));
  ended = true; p.stdin.end();
  bad.forEach((b) => console.log('NG  ' + b)); console.log(ok + '/' + (all.length + 1) + ' ok');
  process.exit(!bad.length && ok === all.length + 1 ? 0 : 1);
})();
