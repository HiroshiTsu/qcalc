// What the tree wrote for the engine is read once more on its way out (Bridge.send, page/app/0030, after engineForm): the second reading must write the same text,
// or one with the same value. 2.2.1, G of handoff/plan/one-parser-221.md: "2026 - 12 - 23" was written 2026-12-23 and then read as a date.
//   node tests/reading/read-twice.cjs [--n 5000] [--seed 1] [--show 60]        Exit code 0: no expression is read another way the second time.
'use strict';
const path = require('node:path');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const { GROUPS } = require('./shadow-texts.cjs');
const { maker, write, Undecided } = require('./tree-write.cjs');
const { KINDS } = require('./tree-kinds.cjs');
const N = Number(opt('n', 5000)), SEED = Number(opt('seed', 1)), ROOT = path.join(__dirname, '../..');
(async () => {
  const ps = pages(ROOT), at = engineOf(ROOT), L = [], count = { texts: 0, read: 0, sameText: 0, sameValue: 0, other: 0, differ: 0 }, bad = [];
  for (const g of Object.keys(GROUPS)) for (const q of GROUPS[g](N, SEED)) if (!q.loose) L.push(q);
  for (const k of ['trees'].concat(Object.keys(KINDS))) { const K = KINDS[k], next = K ? K.maker(SEED) : maker(SEED); for (let i = 0; i < N; i++) { const t = next(); try { L.push({ t: (K ? K.write : write)(t), comma: !!(t.way && t.way.comma) }); } catch (e) { if (!(e instanceof Undecided)) throw e; } } }
  const E = new Engine(at); await E.send({ cmd: 'init' });
  const seen = new Set(), KNOWN = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, 'tree-known.json'), 'utf8')).filter((k) => k.kind === 'forms').map((k) => ({ re: new RegExp(k.form, 'u') })); // (handed over, not mended yet)
  for (const q of L) {
    const P = q.comma ? ps.comma : ps.dot, T = P.core.tree, W = P.core.write, once = (t) => { const n = T.parse(t); if (n.k === 'other' || n.k === 'refused') return n; const e = W.forEngine(n); return typeof e === 'string' ? e : { k: 'other', why: e.other }; };
    count.texts++;
    let a; try { a = once(P.normalizeExpr(P.normalizeJa(q.t))); } catch (e) { continue; }
    if (typeof a !== 'string') continue;
    count.read++;
    const b = once(a);
    if (a === b) { count.sameText++; continue; }
    if (b.k === 'other') { count.other++; continue; } // (goes on as it is written)
    if (/\(\s*[,)]|,\s*[,)]/.test(a)) { count.other++; continue; } // (a value left out, rem(#1, piPtround()): the engine says so in both)
    if (seen.has(a)) continue; seen.add(a);
    if (typeof b === 'string') { // (brackets more or fewer: the values are asked)
      const v = []; for (const expr of [a, b]) v.push(await E.ask({ cmd: 'calc', expr: expr + ' where x = 1.7', opts: OPTS, store: false, timeout: 4000, max_chars: 4000 }));
      const [x, y] = v.map(valueOf), text = (r) => String((r && (r.result || r.error)) || '');
      if (x && y ? close(x, y) : text(v[0]) === text(v[1])) { count.sameValue++; continue; }
      if (/#\d/.test(a)) { count.other++; continue; } // (a line of the history that is not there: no value in both)
      if (/\(\s*,|\(\s*\)/.test(a)) { count.other++; continue; } // (a value left out in it: no expression)
      const kn = KNOWN.find((k) => k.re.test(q.t)); if (kn) { count.known = (count.known || 0) + 1; continue; }
      bad.push([q.t, a, b, text(v[0]).slice(0, 40), text(v[1]).slice(0, 40)]);
    } else bad.push([q.t, a, 'refused: ' + b.text, '', '']);
    count.differ++;
  }
  for (const b of bad.sort((x, y) => x[0].length - y[0].length).slice(0, Number(opt('show', 60)))) console.log('TWICE  ' + b[0] + '   first ' + b[1] + ' = ' + b[3] + '   then ' + b[2] + ' = ' + b[4]);
  console.log(JSON.stringify(count));
  E.p.kill(); process.exit(bad.length || count.read < count.texts * 0.3 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
