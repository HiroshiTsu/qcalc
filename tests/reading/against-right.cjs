// Where a value differs and 2.2.0 said nothing, a reason is not enough (the reviewer 12-23 18:06: the reasons go by the form of a text, and hid d/dx x² and others). Such a
// difference passes only when the present answer is right by a value worked out without the app: right.py (its own small reading, mpmath), against-right.json (one by one, looked at
// by eye), the same number written another way, or for the next line and the memory three times the answer.
'use strict';
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { OPTS, valueOf } = require('./engine.cjs');
const HAND = require('./against-right.json');
const near = (a, b) => !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-8 * Math.max(1e-300, Math.hypot(...b));
const key = (r) => (r.comma ? ',' : '') + r.t;
/** rows: the differences; ask(P, expr, opts): the present engine; pages: { dot, comma }. Sets r.why, or takes it away. */
module.exports = async function judge(rows, ask, pages) {
  const silent = rows.filter((r) => /^(?:value|next|memory)$/.test(r.d) && !(r.old.said || []).length);
  const out = spawnSync('python3', [path.join(__dirname, 'right.py')], { input: silent.map((r) => JSON.stringify(r.comma ? '' : r.t)).join('\n') + '\n', encoding: 'utf8', maxBuffer: 1e8 });
  if (out.status !== 0) throw new Error('right.py: ' + out.stderr);
  const rights = out.stdout.split('\n').filter(Boolean).map((l) => JSON.parse(l)), P = pages.dot, count = {};
  const number = async (t) => {
    let e; try { e = P.engineForm('(' + t + ') where x = 1.7 and y = 2.3'); } catch (x) { return null; }
    if (!e || e.error) return null;
    const r = await ask(P, e.expr, Object.assign({}, OPTS, { approx: 'approximate', complex: 'rect' }));
    if (!r || !r.ok || !r.result || (r.messages || []).some((m) => m.type === 'error')) return null;
    return valueOf({ ok: true, result: String(r.result).split(/ [≈=] /).pop() });
  };
  for (const [i, r] of silent.entries()) {
    const right = rights[i] && rights[i].map(Number), h = HAND[key(r)]; // num-ok: a value of the test
    const now = r.now.input ? await number(r.now.input) : null, old = r.old.input ? await number(r.old.input) : null;
    let by = '';
    if (r.d === 'value') by = right ? (near(now, right) ? 'mpmath' : '') : near(now, old) ? 'the same number' : '';
    else {
      // (as the page shows it, 3.39 of 1.13: right as far as its digits go; 3.390±0.015: within its width. Not (…)±(√(…)), which is no number)
      const t = String(r.now[r.d === 'next' ? 'next' : 'mem']), w = /^([^±()[\]{}]*)±([\d.E−-]+)(.*)$/.exec(t), v = await number(w ? w[1] + w[3] : t), m = /^−?[\d.]+/.exec(t), dot = m ? m[0].indexOf('.') : -1; // num-ok: count
      const e = /^−?[\d.]+E(−?\d+)/.exec(t), unit = m ? Math.pow(10, (dot < 0 ? -(/0*$/.exec(m[0])[0].length) * -1 : -(m[0].length - dot - 1)) + (e ? Number(e[1].replace('−', '-')) : 0)) : 0, most = Math.max(w ? 2 * Number(w[2].replace('−', '-')) : 0, 0.6 * unit); // num-ok: count
      if (v && now && (near(v, [3 * now[0], 3 * now[1]]) || (Number.isFinite(most) && now[1] === 0 && Math.abs(v[0] - 3 * now[0]) <= most))) by = 'three times the answer';
      else if (t.replace(/'([xyz])'/g, '$1') === String(r.old[r.d === 'next' ? 'next' : 'mem']).replace(/'([xyz])'/g, '$1')) by = 'the same letter';
    }
    // (each kind of difference of a text has its own: { value, next, memory, how })
    if (!by && h && h[r.d] !== undefined && h[r.d] === (r.d === 'value' ? r.now.raw : r.d === 'next' ? r.now.next : r.now.mem)) by = 'by eye';
    if (!by && r.d === 'value' && /montecarlo|\brand/i.test(r.t)) by = 'another at each time';
    if (by) count[by] = (count[by] || 0) + 1;
    r.right = by || undefined; r.want = right || undefined; r.number = now || undefined; r.was = old || undefined;
    if (!by) { r.why = ''; r.unproved = true; }
  }
  return Object.assign({ silent: silent.length }, count);
};
