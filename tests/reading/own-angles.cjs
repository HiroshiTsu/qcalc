// The expressions that QCalc writes itself (samples and lessons of the graphs, examples, cards of 📖, practice, the dictionary of the symbols, the formulas of physics) have the
// same value with the angle setting in radians, degrees and gradians (2.2.1, D-146, R10 of handoff/quality/root-causes-221.md; PH-1, ST-1, SD-1, M4-1 were such texts
// worked out in degrees). They are written in radians, or with ° , and QalcCore.angles.radians makes the text for the setting; each is taken from its table as the page takes it.
//   node tests/reading/own-angles.cjs      Exit code 1: one with another value in another unit, or fewer with an angle than there are
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const ROOT = path.join(__dirname, '../..'), at = engineOf(ROOT);
const HOOK = `let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, problems = Array.from({ length: 300 }, (z, k) => prMake('diff', 1 + k % 3, R));
  window.qa = { S, texts: () => ({ samples: SAMPLES2D.concat(SAMPLES3D, LIFE2D, LIFE3D).filter((d) => !d.k || d.k === 'implicit').flatMap(sampleExprs), lessons: LESSONS2D.filter((d) => !/^[xr] = /.test(d.e[0])).flatMap(sampleExprs),
    examples: EXAMPLES.flatMap((g) => g[1].map((e) => e[0])), cards: LEARN_CARDS().flatMap((c) => c.ex || []),
    practice: problems.map(prHow), how: Object.keys(LESSON_HOW).map((k) => LESSON_HOW[k].how({ a: 1, p: 1, q: 40, w: 2, v: 15, n: 2, b: 0.2, A: 2 })),
    physics: PHYS().flatMap((F) => Object.keys(F[5]).map((k) => QalcCore.angles.radians(F[5][k][1], '').replace(/\\{(\\w+)\\}/g, (m, n) => { const b = F[4].find((x) => x[0] === n) || []; return b[3] === '°' ? '(20°)' : '0.7'; }) + (F[4].some((x) => x[0] === k && x[3] === '°') ? ' to °' : ''))) }),
  dict: (e) => QalcCore.angles.radians(e, S.angle, true), engineForm: (t) => engineForm(normalizeExpr(t)) };`;
(async () => {
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], HOOK, {}), E = new Engine(at), D = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'app/assets/symdict/en.js'), 'utf8'), D);
  await E.send({ cmd: 'init' });
  const dict = [];
  (function walk(v) { if (Array.isArray(v) && v.length >= 2 && v.length <= 3 && v.every((x) => typeof x === 'string') && /[(]/.test(v[0])) dict.push([v[0], v[2] === 'rad']); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })(D.window.QCSymDict.en);
  const by = {};
  for (const unit of ['rad', 'deg', 'gra']) { P.S.angle = unit; const T = JSON.parse(JSON.stringify(P.texts())); T.dictionary = dict.map(([t, a]) => (a ? P.dict(t) : t)); by[unit] = T; }
  const value = async (t, unit) => { const f = P.engineForm(t); if (f.error) return 'refused: ' + f.error; const r = await E.ask({ cmd: 'calc', expr: '(' + f.expr + ')' + (/\bto\b|^(?:limit|diff\([^,]*, x\)|taylor|integrate|romberg|newtonsolve)\(/.test(t) ? '' : ' where x = 1.3 and y = 0.7 and A = 2 and w = 1.1 and p = 0.4 and b = 0.2 and a = 0.9'), opts: Object.assign({}, OPTS, { angle: unit, approx: 'approx', fraction: 'decimal', precision: 14 }), store: false, timeout: 5000, max_chars: 300 }); return String((r && (r.result || r.error)) || 'none'); };
  // (0.5 rad and 0.5: in degrees an answer of an angle is said with its unit)
  const same = (a, b) => { const n = (t) => (t.replace(/−/g, '-').replace(/\s/g, '').replace(/rad$/, '').match(/-?\d+(?:\.\d+)?(?:E[+-]?\d+)?/g) || [t]), p = n(a), q = n(b); return p.length === q.length && p.every((x, i) => x === q[i] || Math.abs(Number(x) - Number(q[i])) <= 1e-10 * Math.max(1, Math.abs(Number(x)))); };
  const bad = [], count = {}, seen = new Set();
  for (const k of Object.keys(by.rad)) for (let i = 0; i < by.rad[k].length; i++) {
    const t = by.rad[k][i]; if (typeof t !== 'string' || !/(?:sin|cos|tan|cot|sec|csc|arg|atan2)/.test(t) || /sinh|cosh|tanh/.test(t) || (k !== 'practice' && seen.has(t))) continue;
    if (k === 'practice') { if (seen.has(t.replace(/\d+/g, '2'))) continue; seen.add(t.replace(/\d+/g, '2')); }
    seen.add(t); count[k] = (count[k] || 0) + 1;
    const v = []; for (const u of ['rad', 'deg', 'gra']) v.push(await value(by[u][k][i], u));
    if (/refused|none|error/i.test(v[0]) || !same(v[0], v[1]) || !same(v[0], v[2])) bad.push(k + ': ' + t + '\n       ' + v.map((x) => x.slice(0, 60)).join('  |  ') + '\n       in degrees: ' + by.deg[k][i]);
  }
  E.p.kill();
  for (const b of bad) console.log('WRONG  ' + b);
  console.log(JSON.stringify({ compared: count, wrong: bad.length }));
  process.exit(bad.length || Object.values(count).reduce((a, b) => a + b, 0) < 40 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
