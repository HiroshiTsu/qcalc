// The same expression is worth the same wherever it is typed (2.2.1, NG-349): a line of the notes and a formula of their table (a name with its value) and #1 of the
// field, against the field itself (… where x = 3). Without brackets: ln x², sin x°, 1/2x, √2x, 2^-x, x%. 2.2.0 had the same faults (ln (3)² is (ln 3)²), so that a
// comparison with it (against-old.cjs) does not show them.
//   node tests/reading/same-doors.cjs [--all]      (the engine under qemu; exit 1 when one differs)
'use strict';
const path = require('node:path'), { pages } = require('./tree-doors.cjs'), { engineOf, Engine } = require('./engine.cjs'), ROOT = path.join(__dirname, '../..');
const TEXTS = `sin 2x|1/2x|ln x²|√2x|−x²|x%|x^2|2x|2x²|x²x|2^x|2^-x|2^2x|x^x|sin x|sin x²|sin² x|sin²x|sin x cos x|√x|√x²|√x+1|x!|2x!|1/x|1/x²|x/2x|3x/4x|e^x|e^2x|e^-x²|e^-x|x x|2 x|2 x²|5/2x|x(2)|x(2+1)|(2)x|2(x)|(1+2)x|x(1+x)|x mod 2|7 mod x|7 rem x|x//2|x/2|x*2|x-1|1-x|1−x−1|10−x+1|x+10%|100+x%|100−x%|100+x|100-x|100*x|x to m|x to hex|√(x)|∛x|∛2x|log x|log₂ x|log₂ 2x|log10 x|log_2 x|log 2x|ln 2x|ln x + 1|ln x/2|ln 2x²|ln x x|abs x|abs −x|⌊x⌋|-x|--x|-x^2|(-x)^2|-x!|3-x²|3−2x²|x²³|x⁻¹|2x⁻¹|x^-1|2^x²|2^x!|x^2!|x^2^2|1/2 x|1/2*x|1/(2x)|x/2/3|½x|2½x|x½|cos 2x+1|sin 2x cos x|tan x/2|sin x/2|sin(x)/2|sin x^2|sin(x)^2|sin -x|sin(-x)|exp x|exp -x²|x ± 1|1 ± x|sin x°|x:2|x < 5|x = 3|x ≥ 3 and x < 9|max(x, 5)|max(x,2x)|gcd(4, x)|[x, 2x]|[x 2x]|[1 x; x 2]|∑(k x, k, 1, 3)|∫(t x, t, 0, 1)|5 km x|x km|x m|2 x m|x² m²|√x m|x kg/m³|1/x m|x/5 s|x m/s|x e 3|x e3|2x e3|x E3|atan x/2|x C 2|x nCr 2|x i|xπ|πx|2πx|2πx²|sin πx|sin 2πx|√(x²+1)|x²+x+1|(x+1)(x−1)|(x+1)²|5x−2x|20 − x × 3|x ÷ 2x|6 ÷ x(1+2)|6/x(3)|x(3)/2|2x(3)|x·x|x×−1|x,5|5,x|5;x|x²−1|100x|100 x%|x%%|x% of 200|x ‰|200×x%|x%×200|x% + 5|(x)%|2x%|x²%|x%²|50 + x%|50 + 2x%|50−x%−x%|3 x^2|x^2 3|x^2x|2^x+1|2^x×3|2^(x+1)|x^1/2|x^(1/2)|x^½|−x^½|−√x|−ln x|−sin x²|cosh x|sinh 2x|arcsin x/9|sin⁻¹ x|sin^-1 x|sin^2 x|sin^2 2x|cis x|∠x|2∠x|x∠30|re x|x & 1|x << 1|~x`.split('|');
const VALUES = ['3', '-2', '1/2', '2+1', '100+10%', '3 cm', '10%'];
// (a percentage of a name is a part of what is before it in the notes: price + tax, NG-625)
const PART = /[+\-−]\s*(?:x(?![\p{L}\d²³⁻^!°(])|10%)/u;
(async () => {
  const E = new Engine(engineOf(ROOT)); await E.send({ cmd: 'init' });
  const P = pages(ROOT).dot; P.connect((q) => E.ask(q));
  const text = (r) => (!r || !r.ok || !r.result ? 'none' : String(r.result).replace(/ {2}\{.*$/, '').replace(/\s/g, ''));
  const sent = async (expr) => text(await P.send('calc', { expr, opts: P.engineOpts.value({ approx: 'approx', precision: 12, grouping: false, fraction: 'decimal', units: 'base' }), timeout: 3000 }));
  const field = async (t) => { if (P.formatProblem(t)) return 'none'; const x = P.engineForm(P.normalizeExpr(t)); return x.error ? 'none' : sent(x.expr); };
  const NUM = /[−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?/g, nums = (s) => (s.match(NUM) || []).map((q) => Number(q.replace(/−/g, '-')));
  const near = (a, b) => { const x = nums(a), y = nums(b); return a === b || (a.replace(NUM, '#') === b.replace(NUM, '#') && x.every((q, i) => Math.abs(q - y[i]) <= 1e-9 * Math.max(1, Math.abs(q)))); };
  let asked = 0, bad = 0;
  for (const v of VALUES) for (const t of TEXTS) {
    if (v === '10%' && PART.test(t)) continue;
    const want = await field(t + ' where x = ' + v), put = (n) => t.replace(/(?<![a-zA-Z])x(?![a-df-zA-Z])/g, n);
    const doors = { notes: async () => sent(P.defs.expand(P.normalizeExpr(t), { x: P.normalizeExpr(v) }, null).expr), table: async () => sent(P.defs.expand(P.normalizeExpr(put('A1')), { A1: P.normalizeExpr(v) }, null).expr) };
    if (!/[=<>≥,;[]/.test(t)) doors.formula = async () => sent(P.own('y = ' + t, 'y', { x: '(' + P.normalizeExpr(v) + ')' })); // (a formula of one's own, y = …: what is asked for with it is y)
    if (v === '3' || v === '-2') doors['#1'] = async () => { const n = v.replace('-', '−'); P.histStore.set([{ n: 1, expr: v, result: n, input: n, base: 10, msgs: [], t: 0, prec: 15 }]); const r = P.expandHistRefs(P.normalizeExpr(put('#1')), 2); P.histStore.set([]); return r.error ? 'none' : sent(r.expr); };
    for (const [door, run] of Object.entries(doors)) {
      const got = await run(), ok = got === 'none' || want === 'none' || near(want, got); // (what is refused says why: no wrong value)
      asked++; if (!ok) bad++;
      if (!ok || (want !== got && process.argv.includes('--all'))) console.log((ok ? '       ' : 'OTHER  ') + door + '  ' + t + '  x = ' + v + '   the field: ' + want.slice(0, 80) + '   here: ' + got.slice(0, 80));
    }
  }
  console.log(JSON.stringify({ asked, bad })); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
