// QCalc (fix/more-4g-231): the engine asked directly for random values in bases 2 to 36, as lines of JSON for bases-random.py.   node tests/engine/bases-random.cjs TREE [seed] [count] | python3 tests/engine/bases-random.py
const { Engine, engineOf, OPTS } = require('../reading/engine.cjs'), [TREE, SEED, N] = process.argv.slice(2);
let s = Number(SEED || 1) >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (l) => l[int(0, l.length - 1)];
(async () => { const e = new Engine(engineOf(TREE, true)); await e.send({ cmd: 'init' });
  for (let i = 0; i < Number(N || 600); i++) {
    const a = int(2, 9999), b = int(1, 60), [t, py] = pick([['sqrt(' + a + ')', 'mp.sqrt(' + a + ')'], ['1/' + b + '!', 'F(1,math.factorial(' + b + '))'], [a + '/' + (b + 1), 'F(' + a + ',' + (b + 1) + ')'], ['e^' + b, 'mp.exp(' + b + ')'], ['e^-' + b, 'mp.exp(-' + b + ')'], [a + '*10^-' + b, 'F(' + a + ',10**' + b + ')'], ['ln(' + a + ')', 'mp.log(' + a + ')'], [a + '.' + b, "F('" + a + '.' + b + "')"], ['pi*' + a, 'mp.pi*' + a]]);
    const base = pick([2, 8, 12, 12, 16, 16, 3, 5, 7, 20, 36]), precision = pick([5, 10, 15, 15, 20, 40]), byTo = i % 3 === 0;
    const r = await e.send({ cmd: 'calc', expr: t + (byTo ? ' to base ' + base : ''), opts: Object.assign({}, OPTS, { precision, approx: 'approx', fraction: 'decimal', base: byTo ? 10 : base }), timeout: 8000 });
    console.log(JSON.stringify({ t, py, base, precision, byTo, result: r && r.result, approx: r && r.approximate, msg: r && r.messages })); }
  e.killed = true; e.p.kill(); process.exit(0); })();
