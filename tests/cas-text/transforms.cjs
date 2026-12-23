// (2.2.1, CA-8) A transform of Giac that is not its integral is not shown: cas.js transforms (the check casCheck uses for laplace and
// ilaplace) with the app's Giac. RIGHT: known transforms, none may be called contradicted, and most verified. WRONG: what Giac answers
// wrongly now (12-22): never verified, and contradicted. A corrected Giac would make a WRONG one verified: then it moves to RIGHT
// (laplace(abs(t^2-4)): right since Giac e6a23b06, D-153).
// Usage, from the root: node tests/cas-text/transforms.cjs --giac "<command>"
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), cp = require('node:child_process'), rl = require('node:readline');
const cmd = process.argv[process.argv.indexOf('--giac') + 1].split(' ');
const win = {};
vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: win });
vm.runInNewContext(fs.readFileSync('app/assets/cas.js', 'utf8'), { window: win, QalcCore: win.QalcCore });
const RIGHT = ['laplace(t, t, s)', 'laplace(sin(t), t, s)', 'laplace(e^(-t)*cos(2t), t, s)', 'laplace(t*sin(3t), t, s)', 'laplace(1, t, s)', 'laplace(t^2 e^(-t) sin(t), t, s)', 'laplace(\\k*t, t, s)',
  'laplace(e^(-\\a*t), t, s)', 'laplace(cosh(2t), t, s)', 'laplace(sin(t)/t, t, s)', 'laplace(1/(t+1), t, s)', 'laplace(abs(t-3), t, s)', 'laplace(abs(t^2-4), t, s)', 'laplace(t^(1/3), t, s)', 'laplace(2^t, t, s)', 'laplace(sin(\\w*t), t, s)', 'laplace(t^3+2t)',
  'ilaplace(1/(s^2+1), s, t)', 'ilaplace(1/s^2, s, t)', 'ilaplace(1/(s-\\a), s, t)', 'ilaplace((s+1)/(s^2+2s+5), s, t)', 'ilaplace(1/(s*(s+1)), s, t)', 'ilaplace(e^(-2s)/s, s, t)'];
const WRONG = ['laplace(sqrt(t), t, s)', 'laplace(1/sqrt(t), t, s)', 'laplace(t^1.5, t, s)', 'laplace(1/(t^2+1), t, s)', 'laplace(e^(-t^2), t, s)', 'laplace(erf(t), t, s)', 'laplace(sqrt(t+1), t, s)',
  'laplace(abs(2^t-4), t, s)', 'laplace(floor(t), t, s)', 'laplace(ceil(t), t, s)', 'laplace(2floor(t)+t, t, s)', '1 + 2*laplace(sqrt(t), t, s)'];
const c = cp.spawn(cmd[0], cmd.slice(1), { stdio: ['pipe', 'pipe', 'ignore'] }), wait = [];
rl.createInterface({ input: c.stdout }).on('line', (l) => { const w = wait.shift(); if (w) w(JSON.parse(l)); });
c.on('exit', (n) => { if (!process.exitCode && wait.length) { console.log('FAIL Giac ended ' + n); process.exit(1); } });
const ask = async (e) => { const r = await new Promise((ok) => { wait.push(ok); c.stdin.write(JSON.stringify({ id: 1, cmd: 'eval', expr: e, timeout: 8000 }) + '\n'); }); return r.ok ? String(r.result).trim() : null; };
(async () => {
  const r = [], w = [];
  for (const e of RIGHT) r.push([e, await win.QCAS.transforms(e, ask)]);
  for (const e of WRONG) w.push([e, await win.QCAS.transforms(e, ask)]);
  let bad = 0;
  const check = (id, ok, what, got) => { console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + what + '  | ' + JSON.stringify(got)); if (!ok) bad++; };
  check('CL01', r.every((x) => x[1] !== 'contradicted') && r.filter((x) => x[1] === 'verified').length >= RIGHT.length - 3, RIGHT.length + ' right transforms: none contradicted, all but 3 at most verified', r.filter((x) => x[1] !== 'verified'));
  check('CL02', w.every((x) => x[1] === 'contradicted'), WRONG.length + ' wrong ones contradicted', w.filter((x) => x[1] !== 'contradicted'));
  check('CL03', await win.QCAS.transforms('integrate(x, 0, 1)', ask) === null, 'an expression without a transform: null', null);
  process.exitCode = bad ? 1 : 0;
  c.stdin.end();
})();
