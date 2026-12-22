// Long answers: trees of functions (tree-write.cjs) worked out by the page with 1,000 and 5,000 digits; every digit shown against mpmath with 60 digits
// more (tree-oracle.py, TREE_DIGITS). 2.2.1, the reviewer 12-23. An answer of decimals alone, as = works it out (settleLoss).
//   node tests/reading/tree-digits.cjs [tree of files] [--digits 1000] [--n 300] [--seed 1] [--jobs 2] [--out file.json]
// A failure: a digit shown that is wrong (off by more than half a unit of the last one: ≈; not the value: =), fewer digits than the setting with no
// word, another number. Exit code 0 only when nothing fails and enough were compared.
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = argv[0] && !argv[0].startsWith('--') ? path.resolve(argv[0]) : path.join(__dirname, '../..');
const DIGITS = Number(opt('digits', 1000)), N = Number(opt('n', 300)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length))), LIMIT = Number(opt('limit', 60000));
process.env.TREE_DIGITS = String(DIGITS);
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { write, maker, free, barsClear, Undecided } = require('./tree-write.cjs');
const { Oracle, X } = require('./oracle.cjs');
const { pages, says } = require('./tree-doors.cjs');
// (over 2,000 digits without gamma, digamma and zeta: mpmath takes minutes for one)
const ONLY = { fns: DIGITS > 2000 ? /^(?:sin|cos|tan|sec|csc|cot|ln|exp|sqrt|√|cbrt|∛|tanh|sinh|cosh|log10|log2|exp2|exp10|abs|asin|acos|atan|asinh|acosh|atanh|erf|erfc|atan2|sq|power)$/ : /^(?:sin|cos|tan|sec|csc|cot|ln|exp|sqrt|√|cbrt|∛|tanh|sinh|cosh|log10|log2|exp2|exp10|abs|asin|acos|atan|asinh|acosh|atanh|gamma|erf|erfc|digamma|zeta|atan2|sq|power)$/ };
const plain = (t) => t.replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/×10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (m, e) => 'E' + Array.from(e).map((c) => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join(''));
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask (' + at.EXE + ')'); process.exit(2); }
  const next = maker(SEED, ONLY), seen = new Set(), bad = [], count = { right: 0, wrong: 0, fewer: 0, none: 0 }, none = [], drop = { unclear: 0, novalue: 0 };
  let done = 0, most = 0, t0 = Date.now(), exact = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = new Oracle(), E = new Engine(at), P = pages(ROOT).dot;
    await O.ready; await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
    Object.assign(P.S, { precision: DIGITS });
    while (done < N) {
      const tree = next(); tree.way = {};
      let typed; try { typed = write(tree); } catch (e) { if (e instanceof Undecided) { drop.unclear++; continue; } throw e; }
      if (['num', 'var', 'const'].includes(tree.k) || typed.length > 60 || seen.has(typed) || !barsClear(typed)) { drop.unclear++; continue; }
      seen.add(typed);
      const v = await O.ask(tree);
      if (v.v === null) { drop.novalue++; continue; }
      const f = P.engineForm(P.normalizeExpr(typed));
      if (f.error) { drop.unclear++; continue; }
      if (done >= N) break;
      done++;
      const expr = f.expr + (free(tree, 'x') ? ' where x = ' + X : ''), opts = Object.assign({}, OPTS, { precision: DIGITS, approx: 'approx' }), a = Date.now();
      let r = await P.send('calc', { expr, opts, store: false, timeout: LIMIT, max_chars: DIGITS * 3 + 5000 });
      if (r && r.ok && r.result && !r.timeout) r = await P.settleLoss(r, expr, opts, LIMIT);
      most = Math.max(most, Date.now() - a);
      const shown = r && r.ok ? plain(String(r.result).split(/ [≈=] /).pop()) : '', word = says(r);
      if (!/^-?\d+(?:\.\d+)?(?:E[+-]?\d+)?$/.test(shown)) { count.none++; none.push(typed + ': ' + (r && r.timeout ? 'time' : word || (r && (r.error || String(r.result).slice(0, 60))))); continue; }
      const c = await O.ask(tree, shown);
      if (c.v === null || c.good === undefined) { count.none++; none.push(typed + ': mpmath: ' + c.why); continue; }
      const near = !!r.approx || / ≈ /.test(String(r.result)); // (1/7 ≈ 0.142857…: the decimal after ≈)
      if (!near) exact++;
      // (fewer digits shown than the setting: zeros at the end that are left out, or digits that are missing)
      const miss = Math.max(0, DIGITS - c.digits), is = c.same ? 'right' : !near || Number(c.off) > 0.5001 ? 'wrong' : Number(c.off) <= 0.5001 * Math.pow(10, -miss) || word ? 'right' : 'fewer';
      count[is]++;
      if (is !== 'right') bad.push({ is, typed, expr, digits: c.digits, right: c.good, off: c.off, approx: near, got: shown.slice(0, 24) + '…' + shown.slice(-12), want: c.v, word });
    }
    O.end(); E.p.kill();
  }));
  bad.sort((a, b) => a.typed.length - b.typed.length);
  for (const b of bad.slice(0, 40)) console.log((b.is === 'wrong' ? 'WRONG  ' : 'FEWER  ') + b.typed + '  ' + b.digits + ' digits shown, ' + b.right + ' right, off by ' + b.off + ' of the last  got ' + (b.approx ? '≈ ' : '= ') + b.got + '  right ' + b.want + (b.word ? '  {' + b.word.slice(0, 80) + '}' : ''));
  if (none.length) console.log('no number  ' + none.sort((a, b) => a.length - b.length).slice(0, 12).join('   '));
  if (opt('out', null)) fs.writeFileSync(opt('out'), JSON.stringify({ bad, none }, null, 1));
  console.log(JSON.stringify({ digits: DIGITS, seed: SEED, compared: done, count, exact, dropped: drop, slowest: most, seconds: Math.round((Date.now() - t0) / 1000) }));
  const enough = done >= N && count.right >= N * 0.9;
  if (!enough) console.log('too few expressions compared');
  process.exit(bad.length || !enough ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
