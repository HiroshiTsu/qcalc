// QCalc, the next version (feature/next-20), GE-1: a size of a shape typed as an expression (3 / 2, 1 + 1/2, or a diameter, which is halved) with a unit chosen has the values of the same size
// typed as one number, with a unit of the volumes and the areas and in the tanks with heads; they were "—" (and in 2.3.0 "≈ 942.478 × cbrt(L)² + …").
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-geoexpr.js
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = { errors: [] };
const T = [['flat', 'Circle', { r: '1.5' }, 0], ['solids', 'Cylinder', { r: '1.5', h: '3' }, 0], ['solids', 'Ellipsoid', { a: '1.5', b: '3', c: '1' }, 0], ['tanks', 'Horizontal cylinder', { r: '1.5', L: '3', h: '1' }, 0], ['tanks', 'Vertical cylinder', { r: '1.5', H: '3', h: '1' }, 'Dished (ASME F&D)']];
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  for (const [tool, shape, sizes, head] of T) {
    const H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', tz: 'UTC', pro: 'all' }); await H.tool(tool);
    const got = await H.page.evaluate(async ([shape, sizes, head]) => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = [...document.querySelectorAll('.panel.open')].pop(), vis = (q) => [...P.querySelectorAll(q)].filter((x) => x.offsetParent), btn = (t) => [...P.querySelectorAll('button')].find((x) => x.textContent.trim() === t);
      const more = vis('.geo-more')[0]; if (more && /^More/.test(more.textContent)) more.click(); await w(60);
      vis('.geo-chip').find((x) => x.lastChild.textContent === shape).click(); await w(60);
      for (const [l, v] of [['Unit of the lengths', 'm'], ['Unit of the volumes', 'L'], ['Unit of the areas', 'cm^2']]) { const s = [...P.querySelectorAll('select')].find((x) => x.getAttribute('aria-label') === l); s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); await w(60); }
      if (head) { btn(head).click(); await w(100); }
      const read = async (r, dia) => {
        const d = btn(dia ? 'Diameter' : 'Radius'); if (d && d.offsetParent && !d.classList.contains('on')) { d.click(); await w(100); }
        for (const [k, v] of Object.entries(Object.assign({}, sizes, r))) { const x = [...P.querySelectorAll('input[data-p]')].find((q) => q.dataset.p === k); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }
        await w(400); let t = '', s = 0; for (let i = 0; i < 80 && s < 12; i++) { await w(60); const u = vis('.geo-row:not(.geo-wrow)').map((x) => x.querySelector('.geo-val').innerText.replace(/\s+/g, ' ')).join(' | '); s = u === t && !/…/.test(u) && !vis('.geo-out')[0].inert ? s + 1 : 0; t = u; } return t.replace(/=[^≈|]*(?=≈)/g, '');
      };
      const k = Object.keys(sizes)[0], out = { num: await read({}) };
      for (const e of ['3 / 2', '1 + 1/2', '(1 + 2) / 2']) out[e] = await read({ [k]: e });
      if (k === 'r') { out.dia3 = await read({ r: '3' }, true); out['dia1 + 2'] = await read({ r: '1 + 2' }, true); }
      return out;
    }, [shape, sizes, head]);
    for (const [k, v] of Object.entries(got)) { const ok = k === 'num' ? !/—/.test(v) && /L|cm²/.test(v) : v === got.num; n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + shape + ' ' + k + (ok ? '' : ' | ' + v + ' | ' + got.num)); }
    await H.ctx.close();
  }
  n++; if (C.errors.length) bad++; console.log((C.errors.length ? 'FAIL ' : 'PASS ') + 'no page errors ' + C.errors.slice(0, 3).join('|'));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
