// (2.3.1, D-189) GATE 3 of handoff/plan/no-silent-reading.md, with every unit of the engine to every other: 3 u to v is an amount of v, or the page says that v is no unit of it. The page's own
// Bridge.send and the app's engine. What is right is worked out another way than the gate does it: u and v measure the same when (1 u) / (1 v), or for one over it (1 u) × (1 v), is a plain number.
//   node tests/reading/gate-quantity.cjs [--every N] [--from K]   (every N-th pair; all of them are about 200,000)     --only TEXT    --jobs N
// GQ1 a pair that measures the same: nothing is said, and the answer is in v    GQ2 a pair that does not: no answer, both quantities named (r.gate); one over it, or E = hν and E = kT: said what was done (r.notThat)    GQ3 no door of the page goes round the gate
'use strict';
const path = require('node:path'), fs = require('node:fs'), { pages } = require('./tree-doors.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs'), ROOT = path.join(__dirname, '../..');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; }, EVERY = Number(opt('every', 1)), FROM = Number(opt('from', 0)), ONLY = opt('only', ''), JOBS = Number(opt('jobs', 2));
// (one dimension, another quantity: a frequency, a radioactivity, an absorbed dose and an equivalent dose; written down here by hand, not taken from the page)
const KIND = (u) => (/^Hz$/.test(u) ? 'frequency' : /^(?:Bq|Ci|Rd)$/.test(u) ? 'activity' : /^(?:Gy|rad_radioactivity)$/.test(u) ? 'absorbed' : /^(?:Sv|m?rem)$/.test(u) ? 'equivalent' : '');
const TEMPERATURE = /^(?:°|o?[CFR]$|℃|℉|K$)|celsius|fahrenheit|rankine|kelvin|reaumur|romer/i; // (a temperature is no plain ratio: tested by hand, tests/ui/test-targetnote231.js)
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at); await E.send({ cmd: 'init' });
  const raw = async (expr) => { const r = await E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS, { approx: 'approx', units: 'none' }), timeout: 5000, store: false }); return !!r && r.ok && /^[\d.]+(?:E[-+−]?\d+)?$/.test(String(r.result).split(/ [=≈] /).pop()); };
  const items = (await E.send({ cmd: 'catalog', kind: 'units' })).items, core = pages(ROOT).dot.core;
  const names = Array.from(new Set(items.map((i) => i.abbr || i.name))).filter((u) => u && !TEMPERATURE.test(u) && /^[\p{L}\p{N}_µ°Ω$€£¥₩%'"′″]+$/u.test(u) && core.tree.parse('3 ' + u).k === 'prod');
  // the classes of the units that measure the same: each unit against one of each class
  const firsts = [], cls = new Map(), over = new Set();
  for (const u of names) { let c = -1; for (let i = 0; i < firsts.length && c < 0; i++) if (await raw('(1 (' + u + ')) / (1 (' + firsts[i] + '))')) c = i; if (c < 0) { c = firsts.length; firsts.push(u); } cls.set(u, c); }
  for (let i = 0; i < firsts.length; i++) for (let j = 0; j < firsts.length; j++) if (i !== j && await raw('(1 (' + firsts[i] + ')) × (1 (' + firsts[j] + '))')) over.add(i + ' ' + j);
  E.p.kill();
  const pairs = names.flatMap((u) => names.map((v) => [u, v])).filter(([u, v], i) => (ONLY ? (u + ' to ' + v).includes(ONLY) : i % EVERY === FROM % EVERY)), bad = [], n = { same: 0, over: 0, other: 0, refused: 0, noAnswer: 0 };
  let next = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const P = pages(ROOT).dot, D = new Engine(at); await D.send({ cmd: 'init' }); P.connect((q) => D.ask(q));
    while (next < pairs.length) {
      const [u, v] = pairs[next++], t = '3 ' + u + ' to ' + v, f = P.formatProblem(t) ? { error: 'x' } : P.engineForm(P.normalizeExpr(t));
      if (f.error) { n.refused++; continue; }
      const r = await P.send('calc', { expr: f.expr, opts: P.engineOpts.shown({ approx: 'approx' }), timeout: 5000, preview: true, store: false });
      const stopped = !!r && !r.ok && r.gate === 'quantity';
      if (!r || (!r.ok && !stopped)) { n.noAnswer++; continue; }
      const kinds = [KIND(u), KIND(v)], same = cls.get(u) === cls.get(v) && !(kinds[0] && kinds[1] && kinds[0] !== kinds[1]), turned = over.has(cls.get(u) + ' ' + cls.get(v)), said = !!r.notThat && /a unit of another quantity \((.*)\)$/.exec(r.messages[0].text);
      n[same ? 'same' : turned ? 'over' : 'other']++;
      if (same ? said || stopped : turned ? !said && !stopped : !stopped && !(said && / = [a-z]/.test(said[1])) && u !== 'oz') bad.push((same ? 'GQ1 stopped or said, but it is one: ' : 'GQ2 given: ') + t + ' = ' + (r.result || r.error));
    }
    D.p.kill();
  }));
  // GQ3: the page has one way to the engine (QalcNative.send in Bridge), and each of the ways to ask of the page comes through the gate
  const P = pages(ROOT).dot, D = new Engine(at); await D.send({ cmd: 'init' }); P.connect((q) => D.ask(q));
  const app = fs.readFileSync(path.join(ROOT, 'app/assets/app.js'), 'utf8'), gate = app.match(/Bridge\.quantityGate\(/g) || [];
  if (gate.length !== 1) bad.push('GQ3 the gate is asked in ' + gate.length + ' places, not in the one where every answer comes in');
  for (const [way, ask] of [['send', (e) => P.send('calc', { expr: e, opts: P.engineOpts.shown(), timeout: 5000 })], ['ask', (e) => P.ask('calc', { expr: e, opts: P.engineOpts.shown(), timeout: 5000 })], ['commit', (e) => P.commit('calc', { expr: e, opts: P.engineOpts.shown(), timeout: 5000 })]]) {
    if (!ask || !P[way]) { bad.push('GQ3 no ' + way + ' to try'); continue; }
    for (const e of ['(70*kg) to N', '70 kg to N']) { const r = await ask(e); if (!r || r.ok || r.gate !== 'quantity') bad.push('GQ3 ' + way + ' ' + e + ': not stopped, ' + JSON.stringify(r).slice(0, 160)); }
  }
  D.p.kill();
  for (const b of bad.slice(0, 60)) console.log(b);
  console.log(JSON.stringify({ units: names.length, classes: firsts.length, pairs: pairs.length, ...n, bad: bad.length }));
  process.exit(bad.length || !n.same || !n.other ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
