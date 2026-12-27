// QCalc 2.3.1 (fix/more-7d-231, M7-3): what is under the root of √(1 + f′²) when the engine writes it √(1 / e^(2x) + 1). It was read as 1 / √(e^(2x) + 1), by the exact integral and by the numeric one alike.
//   AT01 the length of e^(−x) from 0 to 1.5 is 1.7136166, with 2^(−x), −e^(−x), ln(x + 1), √(4 − x²) against the lengths of 200,000 chords
//   AT02 the surface z = e^(−x) over 0 … 2 × −1 … 1 is 4.4428373 (and the floor, 4)
//   AT03 the solid of e^(−x) from 0 to 1.5 around the x axis: 5.7982836 of curved surface
//   AT04 (fix/more-7e-231) the plane x − y/2 over 0 … 2 × −1 … 1: 3/2 × 4, and the floor, 10 ("could not calculate" until then)
//   AT-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-arctext231.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('AT');
const F = [['e^(−x)', (x) => Math.exp(-x)], ['2^(−x)', (x) => 2 ** -x], ['−e^(−x)', (x) => -Math.exp(-x)], ['ln(x + 1)', (x) => Math.log(x + 1)], ['√(4 − x^2)', (x) => Math.sqrt(4 - x * x)]];
const chords = (f, a, b) => { let s = 0; const n = 200000; for (let i = 0; i < n; i++) s += Math.hypot((b - a) / n, f(a + (b - a) * (i + 1) / n) - f(a + (b - a) * i / n)); return s; };
const last = (t) => Number(((/[≈=] ?([\d.]+)$/.exec(t.replace(/[\s,]/g, '')) || [])[1]));
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { h: 900, store: { rev: { axis: 'x', k: '0', open: false, kind: 'rev' } } }), p = H.page;
  const press = (re) => p.evaluate((s) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), x = Array.from(P.querySelectorAll('button')).find((q) => q.offsetParent && new RegExp(s).test(q.textContent)); x.click(); }, re); // text-ok: the page is in English in this test
  // (the text of the results once it stands still)
  const read = async (sel) => { let t = '', n = 0; for (let i = 0; i < 160 && n < 5; i++) { await sleep(250); const u = await p.evaluate((s) => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(s)).filter((x) => x.offsetParent || s === '.geo-row').map((x) => x.textContent.replace(/\s+/g, ' ')).join(' # '), sel); n = u === t && u.length > 4 && !/…/.test(u) ? n + 1 : 0; t = u; } return t; }; // text-ok: the page is in English in this test
  await H.graph('2D');
  const bad = [];
  for (const [i, [t, f]] of F.entries()) {
    await H.draw(t, ['0', '1.5'], 2000);
    if (!i) { await press('^Area and length'); await sleep(500); await press('^Length$'); }
    await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [n, v] of [['from x =', '0'], ['to x =', '1.5']]) { const x = Array.from(P.querySelectorAll('input')).find((q) => q.getAttribute('aria-label') === n); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } });
    const got = await read('.area-out'), v = last(got), want = chords(f, 0, 1.5);
    if (!(Math.abs(v - want) <= 1e-6 * want)) bad.push([t, got, want]);
  }
  C.check('AT01', 'the length of curves whose slope is 1 / e^x', !bad.length, bad);
  await H.draw('e^(−x)', ['0', '1.5'], 2000); await press('^Make a solid'); await sleep(500);
  const solid = await read('.geo-row'), s = /curved surfaces\)[^≈]*≈ ?([\d.\s]+)/.exec(solid);
  C.check('AT03', 'the curved surface of the solid', !!s && Math.abs(Number(s[1].replace(/\s/g, '')) - 5.798283636) < 2e-6, solid);
  await H.graph('3D'); await H.draw('e^(−x)', ['0', '2', '−1', '1'], 2500); await press('^Volume and surface');
  const area = await read('.area-out');
  C.check('AT02', 'the area of the surface', /Surface area ≈ 8\.442 ?837/.test(area), area);
  await H.draw('x − y/2', ['0', '2', '−1', '1'], 2500);
  const plane = await read('.area-out');
  C.check('AT04', 'the area of a plane', /Surface area (?:= )?10(?!\d|\.)/.test(plane), plane);
  C.check('AT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
