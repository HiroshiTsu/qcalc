// QCalc 2.2.1 (fix/shape-sizes-221; GR-20 of handoff/reviews/qcalc-impl2-all.md): the limits of the sizes of "Shapes" and "Tanks" hold for sizes with
// their own units and for expressions as for plain numbers, with the app's engine.
//   SS01 a tank 3 m high with the liquid at 4 m, 400 cm or 2×2: refused with the reason (133.3 % full until then)
//   SS02 a pipe with r 3 cm in R 2 cm: refused (−157.08 cm³ until then); a cap of 5 m on a sphere of radius 2 m; sides 1 m, 1 m, 3 m; √10 sides
//   SS03 (controls) sizes just at the limit are worked out: h = H as 300 cm and 3 m, h = 2×√2 in a sphere of radius √2, r 19 mm in R 2 cm
//   SS04 one size with a unit and the others without: the same unit for all, in a tank with heads too (— until then), and the limit holds
//   SS-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-shapesizes221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('SS');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { settings: {} }), p = H.page;
  const val = (s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ').trim()), s);
  let tool = '';
  const run = async (kind, name, sizes, head) => {
    if (tool !== kind) { if (tool) await H.back(); await H.tool(kind); await sleep(1500); tool = kind; }
    const found = await p.evaluate((name) => {
      const q = Array.from(document.querySelectorAll('.panel.open')).pop(), find = () => Array.from(q.querySelectorAll('.geo-chip')).find((x) => x.offsetParent && x.textContent.trim() === name); // text-ok: the name of the shape, in English only
      let c = find(); if (!c) { const m = q.querySelector('.geo-more'); if (m) m.click(); c = find(); }
      if (!c) return Array.from(q.querySelectorAll('.geo-chip')).map((x) => x.textContent.trim());
      c.click(); return true;
    }, name);
    if (found !== true) return { msg: 'no shape ' + name, found };
    await sleep(500);
    if (head) { await p.evaluate((i) => Array.from(document.querySelectorAll('.panel.open .head-row .seg button')).filter((x) => x.offsetParent)[i].click(), head); await sleep(600); }
    await p.evaluate((sizes) => { const i = Array.from(document.querySelectorAll('.panel.open .geo-sizes input')); sizes.forEach((v, k) => { i[k].value = v; i[k].dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, sizes);
    let t = '', n = 0;
    for (let i = 0; i < 80 && n < 4; i++) { await sleep(400); const u = JSON.stringify([await val('.geo-msg'), await val('.geo-out .geo-val')]); n = u === t ? n + 1 : 0; t = u; }
    const [m, v] = JSON.parse(t); return { msg: m.join(' '), v: v.slice(0, 3) };
  };
  const refused = async (id, name, a, re) => { const r = await run(...a); C.check(id, name, re.test(r.msg) && (r.v || []).every((x) => !/\d/.test(x)), r); };
  const worked = async (id, name, a, re) => { const r = await run(...a); C.check(id, name, !r.msg && re.test((r.v || []).join(' | ')), r); };
  try {
    const T = 'Vertical cylinder', TH = /higher than the tank/;
    for (const h of ['4 m', '400 cm', '4']) await refused('SS01', 'H 3 m, h ' + h, ['tanks', T, ['1 m', '3 m', h]], TH);
    await refused('SS01', 'H 3, h 2×2', ['tanks', T, ['1', '3', '2×2']], TH);
    await worked('SS03', 'H 3 m, h 300 cm: full', ['tanks', T, ['1 m', '3 m', '300 cm']], /100 ?%/);
    await worked('SS03', 'a sphere r √2, h 2×√2: full', ['tanks', 'Sphere', ['√2', '2×√2']], /100 ?%/);
    await refused('SS01', 'a sphere r 1 m, h 2.1 m', ['tanks', 'Sphere', ['1 m', '2.1 m']], TH);
    await refused('SS02', 'a pipe R 2 cm, r 3 cm', ['solids', 'Pipe', ['2 cm', '3 cm', '10 cm']], /inner size/);
    await worked('SS03', 'a pipe R 2 cm, r 19 mm', ['solids', 'Pipe', ['2 cm', '19 mm', '10 cm']], /12[.,]?252/) /* (12.2522 cm³ since 2.3.2: in the unit that was typed; 12,252.2 mm³ before) */;
    await refused('SS02', 'a cap h 5 m, r 2 m', ['solids', 'Spherical cap', ['2 m', '5 m']], /cap is at most/);
    await refused('SS02', 'sides 1 m, 1 m, 3 m', ['flat', 'Triangle (3 sides)', ['1 m', '1 m', '3 m']], /do not make a triangle/);
    await refused('SS02', '√10 sides', ['flat', 'Regular polygon', ['√10', '1']], /number of sides/);
    await worked('SS03', '2×3 sides', ['flat', 'Regular polygon', ['2×3', '1']], /2\.598/);
    await worked('SS04', 'R 2 cm, r 1, h 10: all in cm', ['solids', 'Pipe', ['2 cm', '1', '10']], /94\.24/);
    const one = await run('tanks', T, ['1 m', '3 m', '1 m'], 1), mix = await run('tanks', T, ['1 m', '3', '1'], 1);
    C.check('SS04', 'a tank with heads: 1 m, 3, 1 as 1 m, 3 m, 1 m', !mix.msg && /\d/.test(mix.v[0]) && JSON.stringify(mix.v) === JSON.stringify(one.v), { one, mix });
    await refused('SS04', 'a tank with heads: 1 m, 3, 9', ['tanks', T, ['1 m', '3', '9'], 1], TH);
  } catch (e) { C.check('SS..', String(e && e.stack || e).slice(0, 400), false); }
  C.check('SS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await H.ctx.close(); await browser.close();
  C.done();
})();
