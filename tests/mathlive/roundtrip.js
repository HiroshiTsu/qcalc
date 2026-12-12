// (2.1.0 PoC-1, spike/mathlive) The round trip of the textbook input: an expression as typed → its TeX (QMath.toTeX, as the page draws
// it) → MathLive's math-field (its value set, the LaTeX it keeps read back) → QalcLatex.toExpr (mltex.js) → the engine. The engine's
// reading ("parsed") and its answer of the expression from the textbook input are compared with those of the expression as typed:
//   same      the same reading
//   value     another reading, the same answer (the same meaning written otherwise: "(x)^(2)" and "x²"; e^10 and 22026.4657948067)
//   CHANGED   another answer: the meaning changed (the case that must not be)
//   no-tex    QMath.toTeX cannot draw it (the textbook input is not given it)
//   error     mltex.js could not read the LaTeX (said to the user; nothing is worked out)
// The expressions: the 700 cases of tests/refcheck (python3 tests/refcheck/refcheck.py shown --list) and the edge cases of
// tests/mathlive/edges.json. Usage: node tests/mathlive/roundtrip.js <url of the test server> <cases.json> [out.json]
const { chromium } = require('playwright');
const fs = require('node:fs');
const BASE = process.argv[2];
const cases = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).concat(JSON.parse(fs.readFileSync(__dirname + '/edges.json', 'utf8')));
const OPTS = { angle: 'rad', approx: 'auto', fraction: 'auto', precision: 15, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false, structuring: 'simplify' };
let id = 1;
async function engine(expr, c) {
  const r = await fetch(BASE + 'engine', { method: 'POST', body: JSON.stringify({ id: id++, cmd: 'calc', expr, opts: Object.assign({}, OPTS, { precision: c.prec || 15, angle: c.angle || 'rad' }), store: false, timeout: 8000, max_chars: 4000 }) });
  return r.json();
}
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => window.QMath, null, { timeout: 60000 });
  await page.addScriptTag({ url: 'mathlive/mathlive.min.js' });
  await page.addScriptTag({ url: 'mltex.js' });
  await page.waitForFunction(() => window.customElements.get('math-field') && window.QalcLatex, null, { timeout: 30000 });
  const conv = await page.evaluate((list) => {
    const mf = document.createElement('math-field');
    document.body.appendChild(mf);
    return list.map((c) => {
      const t = window.QMath.toTeX(c.expr);
      if (!t) return { tex: null };
      mf.value = t.tex;
      const kept = mf.getValue('latex');
      try { const r = window.QalcLatex.toExpr(kept); return { tex: t.tex, kept, expr: r.expr, unsure: r.unsure }; } catch (e) { return { tex: t.tex, kept, error: e.message }; }
    });
  }, cases);
  await browser.close();
  const rows = [], count = {};
  for (let i = 0; i < cases.length; i++) {
    const c = cases[i], v = conv[i];
    let status;
    const row = { id: c.id, expr: c.expr, tex: v.tex, kept: v.kept, back: v.expr, error: v.error, unsure: v.unsure };
    if (!v.tex) status = 'no-tex';
    else if (v.error) status = 'error';
    else {
      const a = await engine(c.expr, c), b = await engine(v.expr, c);
      row.parsed = [a.parsed, b.parsed];
      row.result = [a.result || a.error, b.result || b.error];
      // (the value: the decimal after ≈ when there is one; "e^10 ≈ 22026.4657948067" and "22026.4657948067" are the same value)
      const val = (r) => String(r.result || r.error || '').split(' ≈ ').pop();
      if (a.parsed === b.parsed) status = 'same';
      else if ((a.result || a.error) === (b.result || b.error) || (a.result && val(a) === val(b))) status = 'value';
      else status = 'CHANGED';
    }
    row.status = status;
    count[status] = (count[status] || 0) + 1;
    rows.push(row);
    if (status === 'CHANGED' || status === 'error') console.log(status, c.id, JSON.stringify(c.expr), '→', JSON.stringify(v.kept), '→', JSON.stringify(v.expr || v.error), row.result ? '| ' + JSON.stringify(row.result).slice(0, 160) : '');
  }
  console.log(JSON.stringify(count));
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify({ count, rows }, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
