// (2.3.1, ER-21) A function of values with an error, a ± b, against the differences of its plain values: stdev(5±0.1, 6±0.2, 7) was 1.01±0.11, for 1.000±0.050, and det([1±0.1, 2; 3, 4]) −2.12±0.81, for
// −2.00±0.40, for the engine works them out of copies of their values, each with an error by itself. Every function in FORMS is sent as the page sends it (QalcCore.source.onceEach); what is wanted of it:
// its value, and the width √Σ((f(a + b/10) − f(a − b/10)) / 0.2)² of the engine's own plain answers.
//   WIDE, NARROW   the width is more than 15 % over that, or 12 % under it       MOVED   its middle is another value       FORM   no number with a ±
//   node tests/reading/spread-functions.cjs [ROOT] [--all: every function of the engine's list too, printed, none fails]
'use strict';
const path = require('node:path'), ROOT = path.resolve(process.argv.slice(2).filter((x) => x[0] !== '-')[0] || path.join(__dirname, '../..')), ALL = process.argv.includes('--all');
const { Version } = require(path.join(ROOT, 'tests/reading/against-old.cjs'));
const SETS = [[[3.2, 4.7, 6.1, 7.9, 2.3], [0.02, 0.03, 0.01, 0.05, 0.02]], [[0.32, 0.47, 0.61, 0.79, 0.23], [0.002, 0.003, 0.001, 0.005, 0.002]]];
// (~: with values under 1 only. Over it betainc is a complex number that takes this engine many seconds)
const FORMS = ('stdev(A, B, C)|stdevp(A, B, C)|var(A, B, C)|varp(A, B, C)|stderr(A, B, C)|meandev(A, B, C)|rms(A, B, C)|mean(A, B, C)|median(A, B, C)|geomean(A, B, C)|harmmean(A, B, C)|iqr([A, B, C, D])|quartile([A, B, C, D], 1)|decile([A, B, C, D], 3)'
  + '|percentile([A, B, C, D], 30)|cov([A, B, C], [1, 2, 5])|pearson([A, B, C], [1, 3, 2])|poolvar(A, B, C)|ttest([A, B, C], [D, E, 1.5])|weighmean(A, B)|det([A, B; C, D])|det([A, B, 1; C, D, 2; E, 1, 3])|permanent([A, B; C, D])|inverse([A, B; C, D])'
  + '|norm([A, B, C])|dot([A, B], [C, D])|atan2(A, B)|hypot(A, B)|arg(A + B*i)|product(A + x, 1, 3, x)|sum(A*x^2, 1, 3, x)|expondist(1, A)|normdist(A, B, C)|logistic(A, B)|pareto(A, B, 2)|poisson(1, A)|rayleigh(A, B)|gammadist(A, B, C)'
  + '|weibulldist(A, B, 2)|betadist(A, B, C)|tdist(A, B)|igamma(A, B)|~betainc(A, B, C)|zeta(A, B)|2*stdev(A, B, C) + 1|[det([A, 2; 3, 4]), B]|det([A, B; C, D])*i + 2|A^B|gamma(A)|erf(A)|sqrt(A + B*i)').split('|');
// (whole numbers, digits and texts: another value for each step, or none at all)
const NONE = /^(?:rand|save|delete|plot|export|load|command|now|today|time|error|warning|message|register|stack|title|interval|uncertainty|lowerEnd|upperEnd|midpoint|sleep|csv|random|answer|expression|output|process|foreach|function|replace|strip|if|for|int2|code|char|roman|bijective|bin|oct|hex|base|bcd|to|str|parse|len|date|day|week|month|year|add|lunar|next|stamp|unix|utc|elements|atom)/i;
const SHAPES = ['A', 'A, B', 'A, B, C', 'A, B, C, D', '[A, B, C, D]', '[A, B, C], [D, E, 1.5]', '[A, B; C, D]', '[A, B, C, D], 1', 'A, 2', '1, A', '2, A', 'A, B, 2'];
const nums = (t) => String(t).replace(/−/g, '-').match(/-?\d+(?:\.\d+)?(?:E[-+]?\d+)?(?:±\d+(?:\.\d+)?(?:E[-+]?\d+)?)?/g) || [];
(async () => {
  const V = await new Version(ROOT).start(), C = V.P.dot.core, opts = { precision: 15, angle: 'rad', approx: 'approx', fraction: 'decimal' };
  const f = async (t) => { const r = await V.E.ask({ cmd: 'calc', expr: C.source.onceEach(t), opts, timeout: ALL ? 800 : 8000, store: false, preview: true }); return !r || !r.ok || r.timeout || (r.messages || []).some((m) => m.type === 'error') ? '' : String(r.result).split(' ≈ ').pop(); };
  const list = ALL ? (await V.E.ask({ cmd: 'catalog', kind: 'functions' })).items.map((x) => x.name).filter((n) => !NONE.test(n)).flatMap((n) => SHAPES.map((s) => n + '(' + s + ')')) : FORMS;
  let done = 0, none = 0; const bad = [];
  for (const q0 of list) {
    const q = q0.replace('~', '');
    let told = 'no value';
    for (const [val, sd] of q === q0 ? SETS : SETS.slice(1)) {
      const put = (d) => q.replace(/(?<![\p{L}\p{N}_])[A-E](?![\p{L}\p{N}_(])/gu, (c) => { const i = 'ABCDE'.indexOf(c); return d === 'pm' ? `(${val[i]}±${sd[i]})` : `(${(val[i] + (d && d[0] === i ? d[1] * sd[i] : 0)).toFixed(6)})`; });
      const plain = await f(put()), at = nums(plain).map(Number);
      if (!at.length || /[a-z]{3,}\(/.test(plain)) continue;
      const wide = at.map(() => 0); let odd = false;
      for (const i of [0, 1, 2, 3, 4].filter((i) => new RegExp('(?<![\\w])' + 'ABCDE'[i] + '(?![\\w(])').test(q))) {
        const up = nums(await f(put([i, 0.1]))).map(Number), down = nums(await f(put([i, -0.1]))).map(Number);
        if (up.length !== at.length || down.length !== at.length) { odd = true; break; }
        at.forEach((_, k) => { const g = (up[k] - down[k]) / 0.2; wide[k] += g * g; if (Math.abs(up[k] + down[k] - 2 * at[k]) > Math.abs(g) * 0.05 + 1e-9) odd = true; });
      }
      if (odd) continue; // (a jump, or a kink)
      const got = await f(put('pm')), g = nums(got).map((x) => x.split('±').map(Number)); let why = g.length !== at.length ? 'FORM' : '';
      g.forEach(([m, w = 0], k) => { const s = Math.sqrt(wide[k] || 0); why = why || (w > s * 1.15 + 1e-9 ? 'WIDE' : w < s * 0.88 - 1e-9 ? 'NARROW' : Math.abs(m - at[k]) > s * 0.5 + Math.abs(at[k]) * 1e-6 ? 'MOVED' : ''); });
      done++; told = why && why.padEnd(7) + put('pm') + '  ' + got.slice(0, 120) + '   wanted ' + at.map((x, k) => x.toPrecision(6) + '±' + Math.sqrt(wide[k]).toPrecision(3)).join(' ').slice(0, 120); if (why) break;
    }
    if (told === 'no value') { none++; if (!ALL) bad.push('no value  ' + q); } else if (told) bad.push(told);
  }
  for (const b of bad.slice(0, ALL ? 1e9 : 40)) console.log((ALL ? '' : 'WRONG  ') + b);
  console.log(JSON.stringify({ functions: list.length, checked: done, none, wrong: bad.length }));
  V.E.p.kill('SIGKILL'); process.exit(ALL ? 0 : bad.length ? 1 : 0);
})();
