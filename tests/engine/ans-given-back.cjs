// (2.3.1, D-189; SOUDAN-231.md, ChatGPT 2) The text that the engine writes of ans (the event "ans", kept by the app: Engine.java) is read by a new engine with whole_words, and is the same ans:
// that text goes through the gate of the engine too, and nothing that the engine itself wrote is refused there.
//   node tests/engine/ans-given-back.cjs [engine] [--every n]      the texts: tests/reading/accepted.tsv, as the page sends them
//   AB1 every ans is taken back   AB2 it is the ans that a new engine has without whole_words   AB3 a text with a word that is no name (of an older version, a deleted variable) is not taken, and ans stays
'use strict';
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path');
if (process.argv[2] && !process.argv[2].startsWith('--')) process.env.READ_ENGINE = path.resolve(process.argv[2]);
const ROOT = path.join(__dirname, '../..'), { Version } = require('../reading/against-old.cjs'), { Engine, engineOf, OPTS } = require('../reading/engine.cjs');
const every = Number((process.argv.join(' ').match(/--every (\d+)/) || [])[1] || 1), WHOLE = { ...OPTS, whole_words: true };
(async () => {
  const V = await new Version(ROOT).start(), E = V.E, F = new Engine(engineOf(ROOT)), G = new Engine(engineOf(ROOT)), no = [], other = []; let n = 0, value = null; await F.send({ cmd: 'init' }); await G.send({ cmd: 'init' });
  const listen = () => { p = E.p; let rest = ''; p.stdout.on('data', (d) => { const l = (rest + d).split('\n'); rest = l.pop(); for (const x of l) if (x.startsWith('{"event":"ans"')) value = JSON.parse(x).value; }); };
  let p = null; listen();
  const texts = fs.readFileSync(path.join(__dirname, '../reading/accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0]).filter((t) => t.trim() && !/^TEX |^,\\t|\\/.test(t)).filter((t) => eachOf(t, every));
  const ask = (e, expr) => e.ask({ cmd: 'calc', expr, opts: OPTS, store: false, preview: true, timeout: 5000, max_chars: 2000 });
  for (const t of texts) {
    value = null; if (E.p !== p) listen(); const r = await V.type({ t }); if (r.no || !r.expr || !value) continue; // (no answer: no ans)
    // (the last text sent for t may be another one than its own, #n × 3: what matters is the ans that the engine has now)
    const kept = value; await G.ask({ cmd: 'set_ans', expr: kept, timeout: 15000 }); const was = await ask(G, 'ans'); n++;
    const s = await F.ask({ cmd: 'set_ans', expr: kept, opts: WHOLE, timeout: 15000 });
    if (!s || !s.set) { no.push(t + ' → ' + String(kept).slice(0, 80) + ': ' + JSON.stringify(s).slice(0, 160)); continue; }
    const is = await ask(F, 'ans'); if (was && is && was.result !== is.result) other.push(t + ' → ' + String(kept).slice(0, 80) + ': ' + String(was.result).slice(0, 60) + ' / ' + String(is.result).slice(0, 60));
  }
  const bad = [];
  await F.ask({ cmd: 'set_ans', expr: '7', opts: WHOLE });
  for (const opts of [OPTS, WHOLE]) for (const t of ['kk*2', '3*kk + 1', '2*length', '5*uAh7', '5*cm4'].slice(0, opts === OPTS ? 2 : 5)) { const s = await F.ask({ cmd: 'set_ans', expr: t, opts }), a = await ask(F, 'ans'); if ((s && s.set) || a.result !== '7') bad.push(t + ' ' + JSON.stringify([s, a.result])); }
  for (const [id, what, l] of [['AB1', 'the ans that the engine wrote is taken', no], ['AB2', 'and it is the same', other], ['AB3', 'a text with a word that is no name is not, and ans stays', bad]]) { console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + what + ' (' + n + ')'); for (const x of l.slice(0, 40)) console.log('    ' + x); }
  for (const e of [E, F, G]) e.p.kill(); process.exit(no.length || other.length || bad.length || !n ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
