// QCalc 2.3.1 (fix/similar-5-231): faults of the kinds found before, looked for in the tools (handoff/integration/fix-similar-5-231.md), with the app's engine.
//   T06 uniform acceleration, the time at x: the first time from 0 on (thrown up at 10 m/s from a cliff of 20 m: 3.2838 s, not −1.243 s), a = 0, never there
//   T01 a price below 1 is not shown as 0.00: average cost, break-even price, margin call, unit price, fuel economy; prices of 1 or more as before
//   T03 the shapes: while the answers for new sizes are worked out, the old ones are marked as such (inert: they do nothing, and are dimmed after 0.25 s)
//   T02 the converter: 1,234.5 is 1234.5 (1.234,5 with a comma)      T04 a tank: −5 as the height is not positive (not "higher than the tank")
//   T05 a tank: how full, in % only, no fraction beside it      T12 the physics formulas: 10^999 and 10^−999 are written, not left out
//   T14 statistics of 1e-10, 1 and 1e10: every digit shown is right (no zeros past those of the calculation)
//   T15 the equations of a regression, as they are shown (10 digits), give the values of the curve at the data: x near 1, 1000002, 1.7 × 10^9, 0.0002
//   T16 a box of a list: 1,234.5 alone is said (it was 1 and 234.5); 100,200 and 1, 234.5 are lists
//   T21 a density of 7850 alone is asked about (it was 7850 g/cm³); 7850 kg/m3, 7.85, 7850 g/cm3 as typed
//   T-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-similar5-231.js [--only T06]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const L = require('./lib-sweep2.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const C = counter('T'), want = (id) => !ONLY || ONLY === id;
(async () => {
  const b = await chromium.launch();
  const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, pro: true, store: { settings: { natural: false, auto_rates: false } } }), p = H.page;
  await sleep(1200); await p.evaluate(L.inPage);
  // a tool of money with its boxes filled: { name of a row: its value }, and its line of the history
  const tool = (id, v) => p.evaluate(async ([id, v]) => {
    const S = window.__sw; await S.tool(id); await S.wait(300); const P = S.top();
    const rows = [...P.querySelectorAll('.geo-size[data-k]')];
    for (const r of rows) { const x = [...r.querySelectorAll('.seg button')].find((b) => b.dataset.v === String(v[r.dataset.k])); if (x && x.getAttribute('aria-pressed') !== 'true') x.click(); }
    for (const r of rows) { const x = r.querySelector('input, textarea'); if (x && r.dataset.k in v) S.set(x, v[r.dataset.k]); }
    await S.wait(80); const z = await S.settle(() => S.read(), 8000); return Object.fromEntries((z.rows || []).concat([['msg', z.msg]]));
  }, [id, v]);
  if (want('T06')) {
    const bad = [];
    for (const [v, w] of [[{ v0: '10', a: '-9.8', x: '-20' }, 3.283783], [{ v0: '10', a: '2', x: '56' }, 4], [{ v0: '10', a: '-9.8', x: '3' }, 0.365437], [{ v0: '-10', a: '2', x: '-9' }, 1], [{ v0: '-10', a: '2', x: '11' }, 11],
      [{ v0: '10', a: '0', x: '40' }, 4], [{ v0: '36 km/h', a: '-9.8', x: '-20' }, 3.283783], [{ v0: '0', a: '2', x: '9' }, 3], [{ v0: '10', a: '-9.8', x: '20' }, null], [{ v0: '10', a: '2', x: '-60' }, null], [{ v0: '10', a: '0', x: '-40' }, null], [{ v0: '10', a: '2', x: '-5' }, null]]) {
      const r = await p.evaluate(async (v) => { const P = window.QalcPhysics, F = P.list().find((f) => f[0] === 'uam2'), a = await P.solve(F, 't', v); return a.msg ? { msg: a.msg } : { num: a.pr.num, expr: a.expr }; }, v);
      if (w === null ? !r.msg : !(Math.abs(r.num - w) < 1e-5)) bad.push([v, r, w]);
    }
    C.check('T06', 'the first time at x, from 0 on', !bad.length, bad);
  }
  if (want('T01')) {
    const bad = [], see = (what, got, w) => { if (got !== w) bad.push([what, got, w]); };
    let r = await tool('avgcost', { mode: 'avg', buys: '0.00012 100000\n0.0001 200000' }); see('average cost', r['Average cost'], '0.000107');
    r = await tool('avgcost', { mode: 'avg', buys: '1000 100\n900 200' }); see('average cost of 1 or more', r['Average cost'], '933.33');
    r = await tool('avgcost', { mode: 'avg', buys: '0.5 100' }); see('average cost with two decimals', r['Average cost'], '0.50');
    r = await tool('pnl', { buy: '0.00012', sell: '0.0002', n: '100000', feeBuy: '0', feeSell: '0' }); see('break-even price', r['Break-even price'], '0.00012'); see('the profit, money', r['Profit or loss'], '+8.00');
    r = await tool('margin', { cash: '10', coll: '0', side: 'long', entry: '0.0012', n: '30000', now: '0.0011', cost: '0' }); see('margin-call price', r['Margin-call price'], '0.00111');
    r = await tool('unitprice', { p1: '0.001', q1: '500 kg', p2: '0.002', q2: '700 kg' }); see('unit price', r['A per 100 g'], '0.0000002');
    r = await tool('unitprice', { p1: '3', q1: '1 lb', p2: '6', q2: '1 kg' }); see('unit price as before', r['A per 100 g'], '0.6614');
    r = await p.evaluate(async () => { const S = window.__sw; await S.tool('convert'); await S.wait(1500); const P = S.top(); P.querySelector('.conv-kinds [data-kind="fuel"]').click(); await S.wait(150); const v = P.querySelectorAll('.conv-row input'), u = P.querySelectorAll('.conv-row select'); for (const s of u) { s.value = 'kmL'; if (!s.value) s.selectedIndex = 0; s.dispatchEvent(new Event('change', { bubbles: true })); } S.set(v[0], '0.0012'); await S.wait(300); return (await S.settle(() => v[1].value, 5000)); });
    see('fuel economy', r, '0.0012');
    C.check('T01', 'a small price is not 0.00', !bad.length, bad);
  }
  if (want('T03')) {
    const r = await p.evaluate(async () => {
      const S = window.__sw; await S.tool('flat'); await S.wait(900); S.top().querySelectorAll('.geo-chips button')[1].click(); await S.wait(300);
      const P = S.top(), i = [...P.querySelectorAll('.geo-size input')].filter((x) => x.offsetParent), rows = () => [...P.querySelectorAll('.geo-row')].filter((x) => x.offsetParent && x.dataset.value);
      S.set(i[0], '5 cm'); S.set(i[1], '3'); await S.settle(() => rows().map((x) => x.textContent), 8000);
      const old = rows().map((x) => x.textContent), out = []; S.set(i[0], '5 ft 6 in'); S.set(i[1], '3 ft');
      const all = [...P.querySelectorAll('.geo-row')].filter((x) => old.includes(x.textContent));
      for (let k = 0; k < 120; k++) { all.forEach((x, j) => { if (old.includes(x.textContent) && !x.closest('[inert]')) out.push(k + ':' + j); }); await S.wait(25); }
      return { old, out: out.slice(0, 5), n: out.length, now: all.map((x) => x.textContent), live: all.map((x) => !x.closest('[inert]')) };
    });
    C.check('T03', 'an answer for the sizes of before is marked as old', r.old.length === 2 && !r.n && r.now.every((x) => !r.old.includes(x)) && r.live.every(Boolean), r);
  }
  if (want('T02')) {
    const r = await p.evaluate(async () => { const S = window.__sw; await S.tool('convert'); await S.wait(1500); S.top().querySelector('.conv-kinds [data-kind="Length"]').click(); await S.wait(300); const v = S.top().querySelectorAll('.conv-row input'), out = []; for (const t of ['1234.5', '1,234.5', '1,234,567', '1234567', '1,23']) { S.set(v[0], t); await S.wait(300); out.push(await S.settle(() => [v[1].value, S.read().msg], 6000)); } return out; });
    C.check('T02', 'a grouped number in the converter', r[0][0] && r[0][0] === r[1][0] && !r[1][1] && r[2][0] && r[2][0] === r[3][0] && !r[4][0] && !!r[4][1], r);
  }
  if (want('T04') || want('T05')) {
    const r = await p.evaluate(async () => { const S = window.__sw; await S.tool('tanks'); await S.wait(900); const out = []; for (const v of [['4', '3', '-5'], ['4', '3', '-5 cm'], ['2', '5', '1.08']]) { if (v[2] === '1.08') { S.top().querySelectorAll('.geo-chips button')[1].click(); await S.wait(300); } Array.from(S.top().querySelectorAll('.geo-size input')).filter((x) => x.offsetParent).slice(0, 3).forEach((x, k) => S.set(x, v[k])); await S.wait(400); const z = await S.settle(() => S.read(), 8000); out.push([z.msg, (z.rows.find((q) => /^Full/.test(q[0])) || [])[1]]); } return out; });
    C.check('T04', 'a negative height', /positive/.test(r[0][0]) && /positive/.test(r[1][0]), r);
    C.check('T05', 'how full, in %', /^=\s21\.6\s%$/.test(r[2][1] || ''), r[2]);
  }
  if (want('T12')) {
    const r = await p.evaluate(async () => { const S = window.__sw; await S.tool('physics'); await S.wait(500); const s = S.top().querySelector('.phys-sel'); s.value = 'newton'; s.dispatchEvent(new Event('change', { bubbles: true })); await S.wait(300); const out = []; for (const [m, a] of [['1e999', '2'], ['1e-999', '2'], ['3', '2']]) { const i = S.top().querySelectorAll('.phys-field input'); S.set(i[0], m); S.set(i[1], a); await S.wait(300); await S.settle(() => S.read(), 6000); const q = S.top().querySelector('.geo-out-main'); out.push(q ? q.dataset.value : S.read().msg); } return out; });
    C.check('T12', 'beyond the numbers of JavaScript', /^2(?:\.0+)? × 10⁹⁹⁹ N$/.test(r[0]) && /^2(?:\.0+)? × 10⁻⁹⁹⁹ N$/.test(r[1]) && /^6(?:\.0+)? N$/.test(r[2]), r);
  }
  if (want('T14')) {
    const G = await open(b, BASE, C, { lang: 'en', pro: true, settings: { natural: false, auto_rates: false, numfmt: 'dot' }, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' }, stats: { cols: 1, rows: [['1e-10', ''], ['1', ''], ['1e10', '']], px: '', mode: 'data', model: 'linear', fmt: '.,' } } }); await sleep(1000); await G.page.evaluate(L.inPage);
    const r = Object.fromEntries(await G.page.evaluate(async () => { const S = window.__sw; await S.tool('stats'); return S.settle(() => { const q = S.read().rows; return q.length ? q : S.notYet(); }, 9000); }));
    // (worked out with fractions: mean (10^10 + 1 + 10^-10)/3, sum 10^10 + 1 + 10^-10, σ 4714045207.6746…, s 5773502691.6075…; the digits after the last shown are left out)
    const right = { Mean: '3333333333.6666666667', Sum: '10000000001.0000000001', 'Standard deviation (sample)': '5773502691.6075825', 'Standard deviation (population)': '4714045207.6746146' }, off = [];
    for (const k of Object.keys(right)) { const t = String(r[k]).replace(/,/g, ''), d = (t.split('.')[1] || '').length; if (!/^\d+\.\d+$/.test(t) || Math.abs(Number(t.split('.')[0]) - Number(right[k].split('.')[0])) > 0 || Math.abs(Number('0.' + t.split('.')[1]) - Number('0.' + right[k].split('.')[1])) > 1.01 * 10 ** -d) off.push([k, r[k], right[k]]); }
    C.check('T14', 'the digits of a mean', !off.length, off); await G.ctx.close();
  }
  if (want('T15')) {
    const bad = [], seen = [];
    for (const [x0, dx, ys] of [[1, 1, [2.1, 3.9, 6.2, 7.8, 9]], [1000001, 1, [5, 7, 8, 12, 11]], [1700000000, 60, [1, 4, 9, 15, 27]], [0.0001, 0.0001, [2e-5, 5e-5, 7e-5, 6e-5, 9e-5]], [-2000, 7, [3, 1, 0, 2, 8]]]) {
      const xs = ys.map((_y, i) => Number((x0 + i * dx).toPrecision(12)));
      const G = await open(b, BASE, C, { lang: 'en', pro: true, settings: { natural: false, auto_rates: false, numfmt: 'dot' }, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' }, stats: { cols: 2, rows: xs.map((x, i) => [String(x), String(ys[i])]), px: '', mode: 'data', model: 'linear', fmt: '.,' } } }); await sleep(900); await G.page.evaluate(L.inPage);
      const rows = await G.page.evaluate(async () => { const S = window.__sw; await S.tool('stats'); return S.settle(() => { const q = S.read().rows; return q.length > 5 ? q : S.notYet(); }, 15000); }); await G.ctx.close();
      for (const [name, d] of [['Regression line', 1], ['Quadratic', 2], ['Cubic', 3]]) {
        // the least squares here: orthogonal polynomials on equal steps (no large x)
        const n = ys.length, u = ys.map((_y, i) => i - (n - 1) / 2), P = [u.map(() => 1)];
        for (let k = 1; k <= d; k++) { let q = u.map((v) => v ** k); for (const p of P) { const t = q.reduce((a, v, i) => a + v * p[i], 0) / p.reduce((a, v) => a + v * v, 0); q = q.map((v, i) => v - t * p[i]); } P.push(q); }
        const fit = u.map((_v, i) => P.reduce((a, p) => a + p[i] * p.reduce((s, v, j) => s + v * ys[j], 0) / p.reduce((s, v) => s + v * v, 0), 0)), spread = Math.max(...ys) - Math.min(...ys);
        const t = (rows.find((q) => q[0] === name) || [])[1] || ''; seen.push(name + ' ' + t);
        const js = t.replace(/^y = /, '').replace(/[,\u202f]/g, '').replace(/−/g, '-').replace(/ × 10\^(-?\d+)/g, 'e$1').replace(/([\d.]) ?(?=x|\()/g, '$1*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/(^|[ (])-(x|\()/g, '$1-1*$2');
        let f = null; try { f = new Function('x', 'return ' + js); } catch (e) { /* said below */ }
        if (!f || xs.some((x, i) => !(Math.abs(f(x) - fit[i]) <= 2e-6 * spread))) bad.push([xs[0], name, t, f ? xs.map(f) : js, fit]);
      }
    }
    C.check('T15', 'the equations as shown', !bad.length && seen.length === 15, bad.length ? bad.slice(0, 5) : seen.slice(3, 9));
  }
  if (want('T16')) {
    const r = await p.evaluate(async () => { const S = window.__sw; await S.tool('sysperf'); await S.wait(900); const s = S.top().querySelector('.it-mode-pick'); s.value = 'mtbf'; s.dispatchEvent(new Event('change', { bubbles: true })); await S.wait(300); const out = [];
      for (const t of ['1,234.5', '1234.5', '100,200', '1, 234.5']) { const x = Array.from(S.top().querySelectorAll('input.it-in[data-k="mtbf"], [data-k="mtbf"] input')).filter((q) => q.offsetParent)[0]; S.set(x, t); await S.wait(300); await S.settle(() => Array.from(S.top().querySelectorAll('.it-out, .it-ans-v')).map((q) => q.textContent), 4000); const see = (c) => Array.from(S.top().querySelectorAll(c)).filter((q) => q.offsetParent), m = see('.it-msg, .geo-msg, .it-err').map((q) => q.textContent).join(''), v = see('.it-ans-v')[0]; out.push([t, m, v ? v.textContent.slice(0, 40) : '']); } return out; });
    // (100,200 is refused too since VL-2 of fix-more-4-231.md: 120,000 hours were 120 and 0, two devices, with no word)
    C.check('T16', 'a grouped number in a list', [r[0], r[2]].every((q) => /thousands separators/.test(q[1]) && !q[2]) && [r[1], r[3]].every((q) => !q[1] && !!q[2]), r);
  }
  if (want('T21')) {
    const r = await p.evaluate(async () => { const S = window.__sw; await S.tool('profile'); await S.wait(900); const s = Array.from(S.top().querySelectorAll('select')).find((x) => Array.from(x.options).some((o) => o.value === 'own')); s.value = 'own'; s.dispatchEvent(new Event('change', { bubbles: true })); await S.wait(200);
      const i = S.top().querySelector('input[aria-label="Density"]'), out = []; for (const t of ['7850', '7850 kg/m3', '7.85', '22.6', '7850 g/cm3', '1 000 kg/m3']) { S.set(i, t); await S.wait(300); const w = () => (Array.from(S.top().querySelectorAll('.geo-row')).find((x) => /^Weight/.test(x.textContent)) || { textContent: '' }).textContent.replace(/\s+/g, ' '); for (let k = 0; k < 60 && !w(); k++) await S.wait(100); await S.settle(w, 5000); out.push(w()); } return out; });
    C.check('T21', 'a density of kg/m³ typed without its unit', /check the density/.test(r[0]) && /^Weight7\.85 g/.test(r[1]) && r[1] === r[2] && /22\.6 g/.test(r[3]) && !/check/.test(r[4]) && /check/.test(r[5]), r);
  }
  C.check('T--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
