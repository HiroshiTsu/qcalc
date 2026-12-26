// (2.3.1, D-189) What whole_words costs: the same calculations as the page sends them (accepted.tsv), asked of one engine without it, with it, and "uses" with "read": true, in turn, so that the
// load of the computer is the same for each. The whole time of each and the middle one, in ms.
//   node tests/engine/whole-words-speed.cjs [engine] [--n 600] [--times 5]
'use strict';
const fs = require('node:fs'), path = require('node:path'); if (process.argv[2] && !process.argv[2].startsWith('--')) process.env.READ_ENGINE = path.resolve(process.argv[2]);
const { Version } = require('../reading/against-old.cjs'), { Engine, engineOf, OPTS } = require('../reading/engine.cjs'), num = (k, d) => Number((process.argv.join(' ').match(new RegExp('--' + k + ' (\\d+)')) || [])[1] || d);
(async () => {
  const ROOT = path.join(__dirname, '../..'), V = await new Version(ROOT).start(), E = new Engine(engineOf(ROOT)), n = num('n', 600), all = fs.readFileSync(path.join(__dirname, '../reading/accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0]).filter((t) => t.trim() && !/^TEX |^,\\t|\\/.test(t)), sent = [];
  await E.send({ cmd: 'init' });
  for (let i = 0; i < n; i++) { const r = await V.type({ t: all[Math.floor((i * all.length) / n)] }); if (!r.no && r.expr) sent.push(r.expr); } // num-ok: a place in the list
  const ways = { without: (expr) => ({ cmd: 'calc', expr, opts: OPTS }), with: (expr) => ({ cmd: 'calc', expr, opts: { ...OPTS, whole_words: true } }), uses: (expr) => ({ cmd: 'uses', expr, read: true, opts: OPTS }) }, t = { without: [], with: [], uses: [] }, order = Object.keys(ways);
  for (const expr of sent) {
    const min = {};
    for (let k = 0; k < num('times', 5); k++) for (const w of k % 2 ? order : order.slice().reverse()) { const a = process.hrtime.bigint(); await E.ask({ ...ways[w](expr), store: false, preview: true, timeout: 5000, max_chars: 2000 }); const d = Number(process.hrtime.bigint() - a) / 1e6; min[w] = Math.min(min[w] === undefined ? Infinity : min[w], d); }
    for (const w of order) t[w].push(min[w]);
  }
  const o = { texts: sent.length }; for (const w of order) { const l = t[w].slice().sort((a, b) => a - b); o[w] = { all: Math.round(l.reduce((a, b) => a + b, 0)), middle: Number(l[l.length >> 1].toFixed(2)), of99: Number(l[Math.floor(l.length * 0.99)].toFixed(2)) }; }
  console.log(JSON.stringify(o)); V.E.p.kill(); E.p.kill(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
