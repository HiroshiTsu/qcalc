// QCalc, the next version (feature/next-20b), GE-2: an approximate value with a unit, kept from a tool, is approximate as #n: the area of a circle of 3 m kept, then #1 × 2, was
// "= 56.548667764616278292 m²" ("=", with digits that are not known). A value that is exact stays exact (controls: 12 m², 9π without a unit).
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-keptunit231.js
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = { errors: [] };
// the shape, its sizes, the unit, the row kept; what #1 × 2 gives: ≈ or =, and its text
const T = [['Circle', { r: '3' }, 'm', /^Area/, true, /^56\.5486677646163 m²$/], ['Circle', { r: '3' }, '', /^Area/, false, /^18π ≈ 56\.5486677646163$/], ['Rectangle', { a: '3', b: '4' }, 'm', /^Area/, false, /^24 m²$/]];
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const check = (id, ok, info) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' | ' + JSON.stringify(info))); };
  for (const [shape, sizes, unit, row, near, shown] of T) {
    const H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', tz: 'UTC', pro: 'all' }), p = H.page; await H.tool('flat');
    await p.evaluate(async ([shape, sizes, unit, row]) => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = [...document.querySelectorAll('.panel.open')].pop(), vis = (q) => [...P.querySelectorAll(q)].filter((x) => x.offsetParent);
      const more = vis('.geo-more')[0]; if (more && /^More/.test(more.textContent)) more.click(); await w(60);
      vis('.geo-chip').find((x) => x.lastChild.textContent === shape).click(); await w(60);
      const s = [...P.querySelectorAll('select')].find((x) => x.getAttribute('aria-label') === 'Unit of the lengths'); s.value = unit; s.dispatchEvent(new Event('change', { bubbles: true }));
      const ins = [...P.querySelectorAll('input[data-p]')].filter((x) => x.offsetParent);
      for (const [i, v] of Object.values(sizes).entries()) { ins[i].value = v; ins[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }
      const area = () => vis('.geo-row').find((x) => new RegExp(row).test(x.innerText.trim())); for (let i = 0; i < 60 && !/\d/.test((area() || {}).innerText || ''); i++) await w(100);
      await w(1500); area().click(); await w(600);
      [...document.querySelectorAll('button')].find((x) => x.offsetParent && /^Keep it in the history/.test(x.textContent)).click(); await w(1500);
    }, [shape, sizes, unit, row.source]);
    for (let i = 0; i < 4; i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(200); }
    await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()); await p.keyboard.insertText('#1 × 2'); await p.waitForTimeout(250); await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
    const h = await p.evaluate(() => JSON.parse(localStorage.getItem('qalc.history').replace(/^[^[]*/, '')).map((x) => [x.expr, x.result, !!x.approx]));
    check('KU ' + shape + ' ' + (unit || 'no unit') + ': #1 × 2 says ' + (near ? '≈' : '='), h.length === 2 && h[1][2] === near && shown.test(h[1][1]), h);
    await H.ctx.close();
  }
  check('KU-- no page errors', !C.errors.length, C.errors.slice(0, 3));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
