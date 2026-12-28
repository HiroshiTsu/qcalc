// The definite integrals, sums, limits and derivatives of steps.jsonl (steps.py: sgn, abs, floor, ceil, round, mod, rem, trunc, frac, heaviside, if, min, max; the values by mpmath),
// typed in the field and worked out as = does without Giac: the answer beside the value (NG-258).
//   node tests/engine/steps/steps.cjs [tree of files] [--file F.jsonl] [--jobs 2] [--part 1/4] [--out wrong.tsv] [--known steps-known.tsv]
// Another engine: READ_ENGINE=…/libqalcengine.so. Every line: right, WRONG (another value, and no word), wrong, said (another value and a message that is more than "approximated"),
// not worked out (the integral itself, no answer, out of time). Exit code 1: a WRONG that is not in --known (id, a tab …), or fewer asked than there are
'use strict';
const { inPart } = require('../../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path');
const { Version } = require('../../reading/against-old.cjs'), { valueOf } = require('../../reading/engine.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = argv[0] && !argv[0].startsWith('--') ? path.resolve(argv[0]) : path.join(__dirname, '../../..'), JOBS = Number(opt('jobs', 2)), [PART, OF] = opt('part', '1/1').split('/').map(Number);
const L = fs.readFileSync(opt('file', path.join(__dirname, 'steps.jsonl')), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((q) => inPart(JSON.stringify(q), PART, OF));
const KNOWN = new Set(opt('known', '') ? fs.readFileSync(opt('known', ''), 'utf8').split('\n').map((l) => l.split('\t')[0]).filter((x) => /^\d+$/.test(x)) : []);
const PLAIN = /Definite integral was approximated|limit\(\) is incomplete|Read in the order|No unknown variable|taken as the unit|read as|was read/; // (a message that says nothing against the value)
(async () => {
  const rows = [], count = {}; let k = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const W = await new Version(ROOT).start();
    while (k < L.length) {
      const q = L[k++], r = await W.type({ t: q.t }), want = Number(q.v); // num-ok: a value of the test
      const last = r.no ? '' : String(r.raw).split(/ [≈=] /).pop().replace(/±.*$/, ''), v = last && !/[a-z]\(/.test(last) ? valueOf({ ok: true, result: last }) : null, said = (r.said || []).filter((m) => !PLAIN.test(m));
      const wide = /±([\d.]+(?:E[−-]?\d+)?)/.exec(String(r.raw)), few = (last.match(/^[−-]?[\d.]+/) || [''])[0].replace(/[^\d]/g, '').replace(/^0+/, '').length; // (0.33±0.01, or few digits because the rest is not sure)
      const off = v ? Math.hypot(v[0] - want, v[1] || 0) : 0, ok = v && off <= Math.max(1e-9 * Math.max(1, Math.abs(want)), wide ? 1.01 * Number(wide[1].replace('−', '-')) : 0, r.text && /^≈/.test(r.text) && few < 9 ? 0.6 * Math.pow(10, Math.ceil(Math.log10(Math.abs(want) || 1)) - few) : 0);
      const is = !v ? 'not worked out' : ok ? 'right' : said.length ? 'wrong, said' : 'WRONG';
      count[q.kind] = count[q.kind] || {}; count[q.kind][is] = (count[q.kind][is] || 0) + 1; rows.push(Object.assign({ is, got: r.no ? 'no: ' + r.no : r.text, said }, q));
    }
    W.E.p.kill();
  }));
  rows.sort((a, b) => a.id - b.id);
  if (opt('out', '')) fs.writeFileSync(opt('out', ''), '# id, what is wrong, the text, the value (mpmath), the answer, what is said\n' + rows.filter((r) => r.is !== 'right').map((r) => [r.id, r.is, r.t, r.v, String(r.got).slice(0, 120), r.said.join(' / ').slice(0, 120)].join('\t')).join('\n') + '\n');
  const bad = rows.filter((r) => r.is === 'WRONG' && !KNOWN.has(String(r.id)));
  for (const r of bad.slice(0, Number(opt('show', 40)))) console.log('WRONG  ' + r.id + '  ' + r.t + '   ' + String(r.got).slice(0, 70) + '   right: ' + r.v);
  console.log(JSON.stringify({ asked: rows.length, of: L.length, count, newWrong: bad.length }));
  process.exit(bad.length || rows.length < L.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
