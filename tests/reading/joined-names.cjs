// Names defined by the user (m1 = 5, cost = 80, ab := 3), the arguments of a function (F(m2) := …) and letters given by where, in one expression (2.2.1, NG-552 on): where
// NG-826 to NG-833 and NG-546 to NG-551 meet in the same lines of tree.ts. Each comes with its value, worked out here: what the names inside are is decided before the text is written.
//   made(seed, n)   [{ steps, right, tag }], as defs-texts.cjs has them: against-old.cjs DIR --texts defs asks both versions
'use strict';
const LONG = ['m1', 'm2', 'x1', 'x2', 'y1', 'v0', 'r1', 'R1', 'cost', 'rate', 'tax', 'ab', 'kx', 'T0', 'price', 'ma', 'mg', 'x12', 't1'], ONE = Array.from('mgaktnrvbcdhpqxGFVRLP');
const FUNCTION = /^(?:ln|abs|bin|sin|cos|tan|min|max|det|dim|sgn|lcm|gcd|mod|rem|div|and|not|nor|dot|log|exp|cot|sec|csc|pv|pmt|hp|cat|rad|ph)$/i;
function made(seed0, n) {
  let seed = seed0 * 7919 + 13;
  const rnd = (k) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % k; }, pick = (l) => l[rnd(l.length)], out = [], seen = new Set();
  while (out.length < n) {
    const some = (k) => { const s = new Set(); while (s.size < k) s.add(pick(rnd(5) < 3 ? LONG : ONE)); return Array.from(s); };
    const val = () => 2 + rnd(8), own = {}, args = {}, by = {}, steps = [];
    for (const v of some(1 + rnd(3))) { const eq = pick([' = ', ' := ', ' = ']), product = /^.[xyz]$/.test(v) && v[0] in own; own[v] = val(); steps.push(v + (product ? ' := ' : eq) + own[v]); } // (kx = 3 after k = 2 is the equation k · x = 3, as in 2.2.0)
    const kind = pick(['where', 'function', 'function', 'both', 'plain']), f = pick(['F', 'f', 'K', 'foo'].filter((c) => !(c in own)));
    if (kind === 'function' || kind === 'both') for (const v of some(1 + rnd(2))) if (v !== f) args[v] = val();
    if (kind === 'where' || kind === 'both') for (const v of some(1 + rnd(2))) if (v !== f && !(kind === 'both' && v in own)) by[v] = val();
    if (kind !== 'plain' && !Object.keys(args).length && !Object.keys(by).length) continue;
    const here = kind === 'where' ? by : args, env = Object.assign({}, own, kind === 'where' ? by : null, args), names = Object.keys(env).filter((v) => v !== f), singles = names.filter((v) => v.length === 1);
    // a product of names: [text, value]
    const term = () => {
      let t = pick(['', '', '2', '3', '½']), v = t === '½' ? 0.5 : t ? Number(t) : 1, bad = false;
      const k = 1 + rnd(3);
      for (let i = 0; i < k; i++) {
        const run = singles.length > 0 && names.length > 1 && rnd(3) === 0, w = run ? [pick(singles), pick(names)] : [pick(names)], s = w.join('');
        // (run together: one at least is given here; letters that all are the user's own may be a unit, dd and pt, as in 2.2.0)
        if (run && (FUNCTION.test(s) || LONG.includes(s) || w[0] === 'i' || !w.some((c) => c in here) || names.some((n) => n.length > 1 && n !== w[1] && s.includes(n)))) { bad = true; break; }
        const p = pick(['', '', '', '²', '^2']);
        t += (i ? pick([' ', ' ', '·', ' × ', '*']) : '') + s + p;
        w.forEach((c, j) => { v *= Math.pow(env[c], p && j === w.length - 1 ? 2 : 1); });
      }
      return bad ? null : [t, v];
    };
    const a = term(), b = rnd(3) === 0 ? term() : null, d = rnd(3) === 0 ? pick(names) : '';
    if (!a) continue;
    let t = a[0], v = a[1];
    if (d) { const p = pick(['', '^2', '²']); t += pick(['/', ' / ']) + d + p; v /= Math.pow(env[d], p ? 2 : 1); }
    if (b) { t += ' + ' + b[0]; v += b[1]; }
    const given = () => ' where ' + Object.keys(by).map((c) => c + ' = ' + by[c]).join(pick([' and ', ', ']));
    if (kind === 'function' || kind === 'both') {
      if (!Object.keys(args).length) continue;
      steps.push(f + '(' + Object.keys(args).join(', ') + ') := ' + t);
      const byName = {}; for (const c of Object.keys(args)) byName[c] = String(args[c]);
      let call = f + '(' + Object.keys(args).map((c) => byName[c]).join(', ') + ')';
      if (kind === 'both' && Object.keys(by).length) { const c = pick(Object.keys(by)), k = pick(['', '2']); call = rnd(2) ? k + call + ' ' + c : call + ' + ' + (k || '') + c; v = call.includes(' + ') ? v + (k ? 2 : 1) * by[c] : (k ? 2 : 1) * v * by[c]; call += given(); }
      steps.push(call);
    } else steps.push(t + (kind === 'where' ? given() : ''));
    const key = steps.join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ steps, right: v, tag: 'joined:' + kind });
  }
  return out;
}
module.exports = { made };
