// The same value written in many ways has one answer (2.3.2, WR): the ways of tests/reading/same-ways.py, each through the page's own code (with its notes and refusals) and the app's engine, over
// the value that Python worked out for all of them. What the page refuses with a reason is only counted: nothing silent. Also the answer as it is shown, typed again.
//   node tests/reading/same-ways.cjs [--seed 1] [--n 100] [--units 0.4] [--words 0] [--long 0.5] [--comma: numbers with a decimal comma, on a German page] [--tex: as LaTeX, by the textbook input's reader]
// Exit code 1: one of them has another value; 2: nothing was asked.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), { execFileSync } = require('node:child_process'), { Version } = require('./against-old.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), has = (k) => argv.includes('--' + k), COMMA = has('comma'), TEX = has('tex');
const list = JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, 'same-ways.py'), ...argv.filter((a) => a !== '--comma')], { maxBuffer: 1 << 28 }).toString());
const near = (t, e) => { const x = Number(String(t).replace('−', '-').split('±')[0].replace(/^[≈= ]+|[≈= ]+$/g, '') || NaN); return Math.abs(x - 1) < e; };
(async () => {
  const V = await new Version(ROOT).start(), P = COMMA ? V.P.comma : V.P.dot, D = V.P.dot, wrong = [], n = { ways: 0, right: 0, refused: 0 };
  let read = null;
  if (TEX) { const c = vm.createContext({ window: {} }); for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'), c); read = require('./read-back.cjs')(c.window); }
  const value = async (e, page) => { const r = await V.ask(page, e, page.optsFor(e)); return r && r.ok && !r.timeout && !(r.messages || []).some((m) => m.type === 'error') ? String(r.result) : 'no answer'; };
  for (const q of list) for (const way of q.ways) {
    n.ways++;
    let t = COMMA ? way.replace(/(?<=\d)\.(?=\d)/g, ',') : way;
    if (TEX) try { t = D.toDisplay(read(way)); } catch (e) { n.refused++; continue; }
    const r = await V.type({ t, comma: COMMA });
    if (r.no) { n.refused++; continue; }
    const x = await value('(' + r.expr + ')/(' + q.want + ')', D);
    if (!near(x, 1e-6)) { wrong.push([way, r.raw, 'times ' + x, r.expr]); continue; }
    // (the answer typed again: its last form; money is shown to a hundredth)
    const l = r.raw.split('  {')[0].split(/ [≈=] /), shown = l[l.length - 1].replace(/^≈ */, ''), k = TEX ? null : P.engineForm(P.normalizeExpr('(' + P.normalizeJa(shown) + ')')), y = !k ? '1' : k.error ? k.error : await value('(' + k.expr + ')/(' + q.want + ')', D);
    if (near(y, /[¥$€]/.test(shown) ? 2e-2 : 1e-6)) n.right++; else wrong.push([way, 'typed again: ' + shown, 'times ' + y, k.expr]);
  }
  for (const w of wrong.slice(0, 40)) console.log('WRONG  ' + w.join('  |  '));
  console.log(JSON.stringify(Object.assign(n, { wrong: wrong.length })));
  process.exit(wrong.length ? 1 : n.right ? 0 : 2);
})();
