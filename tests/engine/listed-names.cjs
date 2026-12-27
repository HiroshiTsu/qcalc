// (UL-1) Every unit of the app's list, as the list puts it into the field ("Convert", "Insert", the suggestions): it is read as that unit, not refused and not another one.
// 2.3.1 refused the chain (ch, the PS too), the grain (gr, the gram too) and ten atomic units that the engine lists by inner names (Ha_p_e); no test had asked for the whole list.
//   node tests/engine/listed-names.cjs      the app's engine, under qemu where the computer is not arm64. Exit code 0: all of them
'use strict';
const path = require('node:path'), ROOT = path.join(__dirname, '../..'), { engineOf, Engine } = require('../reading/engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, formatProblem, engineForm, TYPED_AS, HIDDEN_ITEMS };', {});
const O = { angle: 'rad', approx: 'approximate', fraction: 'off', precision: 12, max_decimals: -1, base: 10, notation: 'auto', units: 'base', mixed_units: false, complex: 'rect', grouping: false };
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask (' + at.EXE + ')'); process.exit(2); }
  const E = new Engine(at), bad = []; let n = 0;
  await E.send({ cmd: 'init' });
  const ratio = async (x, y) => { const a = await E.ask({ cmd: 'calc', expr: '(1*(' + x + '))/(1*(' + y + '))', opts: O, timeout: 5000, store: false }); return a && a.ok ? String(a.result) : 'no answer'; };
  for (const u of (await E.send({ cmd: 'catalog', kind: 'units' })).items) {
    if (u.currency || P.HIDDEN_ITEMS.units.includes(u.name)) continue;
    const t = (Object.hasOwn(P.TYPED_AS, u.name) && P.TYPED_AS[u.name]) || u.abbr || u.name; n++;
    for (const x of ['1 m to ' + t, '5 ' + t]) { // (the unit of another quantity is said by the page with the engine: not asked here)
      const stop = P.formatProblem(x), f = stop ? null : P.engineForm(P.normalizeExpr(x));
      if (stop || f.error) { bad.push([u.title, x, stop || f.error]); continue; }
      if (x[0] !== '5' || u.composite || /_c$/.test(u.name) || /^(?:oC|oF|dBm|dBW)$/.test(u.name)) continue; // (of a scale of its own; a unit made of others: the engine does not read the name it lists it by, and has checked the text beside it)
      const r = await ratio(f.expr, '5*' + u.name); if (!/^(?:1|1\.0+|0\.9{9,}\d*)$/.test(r)) bad.push([u.title, x, f.expr, 'is', r, 'of', u.name]);
    }
  }
  E.p.kill(); for (const b of bad) console.log('BAD ' + b.join(' | '));
  console.log(JSON.stringify({ units: n, bad: bad.length })); process.exit(bad.length || n < 380 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
