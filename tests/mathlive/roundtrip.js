// (2.1.0, feature/mathlive) The round trip of the textbook input, through the app (the setting "Textbook input" on): an expression as typed in
// the field → drawn in the app's math-field as an answer put in or ans would be (QMath.toTeX with \t as \mathit{t}) → read back from it as a
// key or the keyboard would leave it (mltex.js, QalcLatex.toExpr, and the app's tidying: × for *, no brackets around one number): what the
// field then holds (window.qalcTextbookSet). (spike/mathlive, PoC-1, gave the math-field's LaTeX to mltex.js itself.) The field's text is
// compared with the expression as typed, first by the engine's reading ("parsed", the two sent to the engine as they are), then, where
// the readings differ, by what the app shows for each, typed into the field and worked out with = (tests/refcheck/app-shown.js: the order
// of the arguments of sum and integrate, Giac and the other changes of the app):
//   same      the same reading
//   value     another reading, the same answer shown (the same meaning written otherwise: "(x)^(2)" and "x²"; exp(10) and e^10), or no
//             answer and the same message for both
//   CHANGED   another answer shown: the meaning changed (the case that must not be)
//   no-tex    QMath.toTeX cannot draw it (the textbook input is not given it)
//   error     mltex.js could not read the LaTeX (said to the user; nothing is worked out)
// The messages under the field that differ (a note such as "Read in the order …") are listed, not counted.
// The expressions: the 700 cases of tests/refcheck (python3 tests/refcheck/refcheck.py shown --list) and the edge cases of
// tests/mathlive/edges.json. Usage: node tests/mathlive/roundtrip.js <url of the test server> <cases.json> [out.json]
const { chromium } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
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
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('rt')) return; sessionStorage.setItem('rt', '1'); localStorage.clear(); localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify({ textbook: true, numfmt: 'dot' })); } catch (e) { } });
  const page = await ctx.newPage();
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => window.QMath && window.qalcTextbookSet && document.getElementById('mlfield'), null, { timeout: 60000 });
  const conv = await page.evaluate((list) => list.map((c) => {
    const r = window.qalcTextbookSet({ text: c.expr });
    if (r.bad === 'text') return { tex: null };
    return r.bad ? { tex: r.kept, kept: r.kept, error: r.bad } : { tex: r.kept, kept: r.kept, expr: r.field };
  }), cases);
  await browser.close();
  const rows = [];
  for (let i = 0; i < cases.length; i++) {
    const c = cases[i], v = conv[i];
    const row = { id: c.id, expr: c.expr, tex: v.tex, back: v.expr, error: v.error };
    if (!v.tex) row.status = 'no-tex';
    else if (v.error) row.status = 'error';
    else {
      const a = await engine(c.expr, c), b = await engine(v.expr, c);
      row.parsed = [a.parsed, b.parsed];
      row.status = a.parsed === b.parsed ? 'same' : 'app';
    }
    rows.push(row);
  }
  // the readings that differ: what the app shows for each
  const differ = rows.filter((r) => r.status === 'app');
  if (differ.length) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ml-rt-'));
    const byId = new Map(cases.map((c) => [c.id, c]));
    const run = (name, pick) => {
      const list = differ.map((r) => Object.assign({}, byId.get(r.id), { expr: pick(r) }));
      fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify(list));
      execFileSync(process.execPath, [path.join(__dirname, '../refcheck/app-shown.js'), '--url', BASE, '--cases', path.join(dir, name + '.json'), '--out', path.join(dir, name + '-out.json')], { stdio: ['ignore', 'ignore', 'inherit'] });
      return new Map(JSON.parse(fs.readFileSync(path.join(dir, name + '-out.json'), 'utf8')).results.map((x) => [x.id, x])); // (by id: not in the order given)
    };
    const A = run('typed', (r) => r.expr), B = run('field', (r) => r.back);
    // the answer: the text shown after its last = or ≈ (= e¹⁰ ≈ 22 026.465… and ≈ 22 026.465… are the same answer)
    const answer = (x) => ((x && x.shown) || []).map((s) => s.v).join('').replace(/\s+/g, ' ').split(/[=≈]|\\approx/).pop().trim();
    const msg = (x) => ((x && x.msg && x.msg.text) || '').trim();
    differ.forEach((r) => {
      const a = A.get(r.id), b = B.get(r.id);
      r.shown = [answer(a), answer(b)];
      // (no answer for either: the same message, an error such as "r" read as a unit, is the same meaning)
      if (!r.shown[0] && !r.shown[1]) { r.shown = [msg(a), msg(b)]; r.status = r.shown[0] === r.shown[1] ? 'value' : 'CHANGED'; return; }
      r.status = r.shown[0] === r.shown[1] ? 'value' : 'CHANGED';
      if (msg(a) !== msg(b)) r.msg = [msg(a), msg(b)];
    });
  }
  const count = {};
  for (const r of rows) {
    count[r.status] = (count[r.status] || 0) + 1;
    if (r.status === 'CHANGED' || r.status === 'error') console.log(r.status, r.id, JSON.stringify(r.expr), '→', JSON.stringify(r.back || r.error), r.shown ? '| ' + JSON.stringify(r.shown).slice(0, 200) : '');
  }
  for (const r of rows) if (r.msg) console.log('message', r.id, JSON.stringify(r.expr), '→', JSON.stringify(r.back), '|', JSON.stringify(r.msg));
  console.log(JSON.stringify(count));
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify({ count, rows }, null, 1));
  process.exitCode = count.CHANGED || count.error ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
