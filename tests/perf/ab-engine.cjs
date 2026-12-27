// The engine of two versions by turns, asked directly: its start, 300 ordinary expressions, 200,000 digits, and the memory of its process.   node tests/perf/ab-engine.cjs OLD_TREE NEW_TREE [rounds]
'use strict';
const fs = require('node:fs'), { Engine, engineOf, OPTS } = require('../reading/engine.cjs');
const [OLD, NEW, N] = process.argv.slice(2), res = {}, put = (k, s, r, v) => { ((res[k] = res[k] || [])[r] = res[k][r] || [])[s] = v; };
const LIST = Array.from({ length: 300 }, (_, i) => ['12+34*' + i, 'sin(' + i + ')*2.5-sqrt(' + (i + 7) + ')', i + ' km + 300 m', '1/' + (i + 1) + '+3/7', 'integrate(x^2*sin(x), 0, ' + (i + 1) + ')', 'solve(x^2 = ' + (i + 2) + ')'][i % 6]);
const DIGITS = { 'sqrt(2), 200,000 digits': 'sqrt(2)', 'pi^2, 200,000 digits': 'pi^2', '2^600000': '2^600000' };
(async () => {
  for (let r = 0; r < (Number(N) || 7); r++) for (const s of r % 2 ? [1, 0] : [0, 1]) {
    let t = Date.now(); const e = new Engine(engineOf([OLD, NEW][s], true)); await e.send({ cmd: 'init' }); put('start to the first answer', s, r, Date.now() - t);
    const rss = () => Number(/VmRSS:\s+(\d+)/.exec(fs.readFileSync('/proc/' + e.p.pid + '/status', 'utf8'))[1]) / 1024;
    put('memory after the start (MB)', s, r, rss()); await e.send({ cmd: 'calc', expr: '1+1', opts: OPTS, timeout: 5000 });
    t = Date.now(); let bad = 0; for (const x of LIST) { const a = await e.send({ cmd: 'calc', expr: x, opts: OPTS, timeout: 8000 }); if (!a || !a.ok) bad++; } put('300 expressions', s, r, Date.now() - t); if (bad) console.log('no answer to', bad);
    put('memory after 300 expressions (MB)', s, r, rss());
    for (const k in DIGITS) { t = Date.now(); const a = await e.send({ cmd: 'calc', expr: DIGITS[k], opts: Object.assign({}, OPTS, { precision: 200000 }), timeout: 60000 }); if (!a || !a.ok || String(a.result).length < 100000) console.log('short', k, a && String(a.result).length); put(k, s, r, Date.now() - t); }
    e.killed = true; e.p.kill();
  }
  const med = (l) => { const s = l.slice().sort((a, b) => a - b), k = s.length; return k % 2 ? s[k >> 1] : (s[k / 2 - 1] + s[k / 2]) / 2; };
  for (const k in res) { const P = res[k], d = med(P.map((x) => x[1] - x[0])), a = med(P.map((x) => x[0])); console.log(k.padEnd(38), a.toFixed(1).padStart(9), med(P.map((x) => x[1])).toFixed(1).padStart(9), (d >= 0 ? '+' : '') + d.toFixed(1), (100 * d / a).toFixed(1) + '%', 'more in ' + P.filter((x) => x[1] > x[0]).length + ' of ' + P.length); }
  process.exit(0);
})();
