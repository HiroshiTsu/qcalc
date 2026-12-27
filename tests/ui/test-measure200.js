// QCalc 2.0.0 (group 2, items 10 and 11): the ruler and the protractor on the screen; measuring on the 2D and 3D graphs
//   ME01 Ruler: set with a 1-yen coin (the circle 126 px across = 20 mm: 6.3 px a mm, kept after a start again); A and B 63 px apart read
//        10.0 mm (1.0 cm, 0.39 in); "Add to the total" twice: the total; "Into Shapes and tanks" puts the length (and mm) into Shapes
//   ME02 Protractor: the arms at 0° and 60° read 60.0°, the other side 300.0°; "Into the input field" gives 60°
//   ME03 the 2D graph of x²: Measure, a tap near (1, 1) and near (2, 4) on the line: the points on the line, the distance = √10 ≈ 3.162,
//        the slope = 3, the angle ≈ 71.565°, each by the engine; "Into the history" makes a line of the engine with that value
//   ME04 a tap away from the lines measures the place tapped (made round)
//   ME05 the 3D graph of x² + y²: Measure, two taps on the surface: the points (x, y, z exact) and the distance by the engine, checked by
//        the test from the points shown
//   ME06 German at 360 px: German words, nothing wider than the screen
//   ME--  no page errors
// Usage: node test-measure200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('me')) return; sessionStorage.setItem('me', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  return { ctx, page };
}
const P = (page) => ({
  ev: (f, a) => page.evaluate(f, a),
  click: (sel, text) => page.evaluate(([sel, text]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll(sel)).find((x) => x.textContent.trim() === text && x.getClientRects().length); b.click(); }, [sel, text]),
  tapAt: (x, y, sel) => page.evaluate(([x, y, sel]) => { const w = document.querySelector(sel); const t = document.elementFromPoint(x, y) || w; const ev = (k) => t.dispatchEvent(new PointerEvent(k, { bubbles: true, clientX: x, clientY: y, pointerId: 7, isPrimary: true })); ev('pointerdown'); ev('pointerup'); }, [x, y, sel])
});
(async () => {
  const browser = await chromium.launch();
  const { ctx, page } = await open(browser);
  const H = P(page);
  // ME01
  await H.ev(() => window.QalcLearn.it('ruler')); await sleep(1200);
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const r = p.querySelector('input[type=range]'); r.value = '126'; r.dispatchEvent(new Event('input')); }); await sleep(200);
  await H.click('button', 'Use this size'); await sleep(500);
  const st = await H.ev(() => document.querySelector('.panel.open .it-ruler-st').textContent);
  const mv = async (k, dx) => { await H.ev(([k, dx]) => { const s = document.querySelector('.panel.open .it-ruler-m'); const g = s.querySelectorAll('.it-ruler-h')[k], r = g.querySelector('.it-ruler-hit').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; g.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, clientY: y, pointerId: 1 })); s.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x + dx / 2, clientY: y, pointerId: 1 })); s.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x + dx, clientY: y, pointerId: 1 })); s.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: x + dx, clientY: y, pointerId: 1 })); }, [k, dx]); await sleep(250); };
  // B to 63 px right of A
  const ab = await H.ev(() => Array.from(document.querySelectorAll('.panel.open .it-ruler-h circle')).map((c) => Number(c.getAttribute('cx'))));
  await mv(1, ab[0] + 63 - ab[1]);
  const v10 = await H.ev(() => document.querySelector('.panel.open .it-ruler-v').textContent);
  await H.click('.chip', 'cm'); await sleep(200);
  const vcm = await H.ev(() => document.querySelector('.panel.open .it-ruler-v').textContent);
  await H.click('.chip', 'in'); await sleep(200);
  const vin = await H.ev(() => document.querySelector('.panel.open .it-ruler-v').textContent);
  await H.click('.chip', 'mm'); await sleep(200);
  await H.click('.chip', 'Add to the total and go on'); await sleep(150);
  await H.click('.chip', 'Add to the total and go on'); await sleep(150);
  const vtot = await H.ev(() => document.querySelector('.panel.open .it-ruler-v').textContent);
  await H.click('.chip', 'Clear the total'); await sleep(150);
  await H.click('.it-abtn', 'Into Shapes and tanks'); await sleep(1500);
  const sh = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { t: p.querySelector('.ptitle').textContent, v: Array.from(p.querySelectorAll('.geo-size input')).map((x) => x.value), u: (p.querySelector('.geo-size select') || {}).value }; });
  await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(500);
  await H.ev(() => window.QalcLearn.it('ruler')); await sleep(1200);
  const st2 = await H.ev(() => document.querySelector('.panel.open .it-ruler-st').textContent);
  check('ME01', 'ruler set with a 1-yen coin (6.3 px a mm, kept); 63 px = 10.0 mm = 1.0 cm = 0.39 in; the total of two pieces 30.0 mm; into Shapes as 10 mm', /1 mm = 6\.3 px \(1-yen coin\)/.test(st) && st2 === st && v10 === '10.0 mm' && vcm === '1.0 cm' && vin === '0.39 in' && /total 30\.0 mm/.test(vtot) && /Shapes/.test(sh.t) && sh.v[0] === '10' && sh.u === 'mm', { st, st2, v10, vcm, vin, vtot, sh });
  // ME02
  await H.click('.seg button', 'Protractor'); await sleep(400);
  const pr = await H.ev(() => document.querySelector('.panel.open .it-ruler-v').textContent);
  await H.click('.it-abtn', 'Into the input field'); await sleep(500);
  const ex2 = await H.ev(() => document.getElementById('expr').value);
  check('ME02', 'protractor: 60.0°, the other side 300.0°, 1.0472 rad; into the input field as 60°', /^60\.0° · the other side 300\.0° · 1\.047[0-9] rad$/.test(pr.replace(/\s+/g, ' ')) && ex2 === '60°', { pr, ex2 });
  // ME03
  await page.click('#btn-menu'); await sleep(400);
  await page.locator('#drawer button', { hasText: 'Graph' }).first().click(); await sleep(1500);
  const m2 = page.locator('.panel.open .plot-mode').nth(0);
  await m2.locator('textarea').fill('x^2');
  await m2.locator('.plot-form .plot-range input').nth(0).fill('-1'); await m2.locator('.plot-form .plot-range input').nth(1).fill('3');
  await m2.locator('.plot-form .btn.primary').click(); await sleep(3500);
  await m2.locator('.area-toggle', { hasText: 'Measure' }).click(); await sleep(400);
  for (const [x, y] of [[1.0, 1.0], [2.0, 4.0]]) { const px = await H.ev(([x, y]) => window.QalcLearn.plotPx(x, y), [x, y]); await H.tapAt(px[0] + 1, px[1], '.panel.open .plot-mode canvas'); await sleep(1200); }
  await page.waitForFunction(() => /Distance/.test((document.querySelector('.panel.open .meas-out') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const m3 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { info: p.querySelector('.meas-info').textContent, rows: Array.from(p.querySelectorAll('.meas-row')).map((r) => r.querySelector('.meas-n').textContent.trim() + ' ' + r.querySelector('.meas-v').textContent) }; });
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.meas-row .meas-use').click(); }); await sleep(1800);
  const h3 = await H.ev(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).pop(); return it ? it.querySelector('.h-expr').textContent + ' ⇒ ' + it.querySelector('.h-res').textContent : ''; });
  check('ME03', 'x²: A (1, 1), B (2, 4) on the line; distance = √10 ≈ 3.162…, slope = 3, angle ≈ 71.565…°; the distance into the history', /A \(1, 1\) on x\^2/.test(m3.info.replace(/²/g, '^2')) && /B \(2, 4\)/.test(m3.info) && /^Distance = √\(?10\)? ≈ 3\.162/.test(m3.rows[0] || '') && /^Slope = 3$/.test(m3.rows[1] || '') && /^Angle with the x axis (= arctan\(3\) )?≈ 71\.565/.test(m3.rows[2] || '') && /√10|3\.162/.test(h3), { m3, h3 });
  // ME04 (the graph opened again: "Into the history" closed it)
  await page.click('#btn-menu'); await sleep(400);
  await page.locator('#drawer button', { hasText: 'Graph' }).first().click(); await sleep(2500);
  if (await m2.locator('.area-box button', { hasText: 'Tap two points' }).isHidden()) { await m2.locator('.area-toggle', { hasText: 'Measure' }).click(); await sleep(400); }
  await m2.locator('.area-box button', { hasText: 'Tap two points' }).click(); await sleep(200);
  for (const [x, y] of [[0.5, 6], [2.5, 1]]) { const px = await H.ev(([x, y]) => window.QalcLearn.plotPx(x, y), [x, y]); await H.tapAt(px[0], px[1], '.panel.open .plot-mode canvas'); await sleep(900); }
  await page.waitForFunction(() => /Distance/.test((document.querySelector('.panel.open .meas-out') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const m4 = await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { info: p.querySelector('.meas-info').textContent, rows: Array.from(p.querySelectorAll('.meas-row')).map((r) => r.querySelector('.meas-n').textContent.trim() + ' ' + r.querySelector('.meas-v').textContent) }; });
  const pts4 = (m4.info.match(/\(([^)]*)\)/g) || []).map((t) => t.slice(1, -1).split(', ').map(Number));
  const d4 = pts4.length === 2 ? Math.hypot(pts4[1][0] - pts4[0][0], pts4[1][1] - pts4[0][1]) : NaN;
  const shown4 = Number(((m4.rows[0] || '').match(/[=≈] ([\d.]+)\s*$/) || ['', 'NaN'])[1]);
  check('ME04', 'away from the line: the places tapped (round), the distance between them', pts4.length === 2 && Math.abs(pts4[0][0] - 0.5) < 0.06 && Math.abs(pts4[1][0] - 2.5) < 0.06 && Math.abs(shown4 - d4) < 1e-6 && Math.abs(Number(((m4.rows[1] || '').match(/[=≈] (\S+)$/) || ['', 'NaN'])[1].replace('−', '-')) - (pts4[1][1] - pts4[0][1]) / (pts4[1][0] - pts4[0][0])) < 1e-9, { m4, d4, shown4 });
  // ME05 the 3D graph
  await page.locator('.panel.open button', { hasText: '3D' }).first().click(); await sleep(1000);
  const m3d = page.locator('.panel.open .plot-mode').nth(1);
  await m3d.locator('textarea').fill('x^2 + y^2');
  await m3d.locator('.plot-form .btn.primary').click(); await sleep(4000);
  await m3d.locator('.area-toggle', { hasText: 'Measure' }).click(); await sleep(400);
  const cv = await H.ev(() => { const c = document.querySelectorAll('.panel.open .plot-mode')[1].querySelector('canvas').getBoundingClientRect(); return [c.left, c.top, c.width, c.height]; });
  for (const [fx, fy] of [[0.45, 0.55], [0.6, 0.62]]) { await H.tapAt(cv[0] + cv[2] * fx, cv[1] + cv[3] * fy, '.panel.open .plot-mode canvas'); await sleep(1500); }
  await page.waitForFunction(() => /Distance/.test((document.querySelectorAll('.panel.open .meas-out')[1] || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const m5 = await H.ev(() => { const box = document.querySelectorAll('.panel.open .plot-mode')[1]; return { info: box.querySelector('.meas-info').textContent, rows: Array.from(box.querySelectorAll('.meas-row')).map((r) => r.querySelector('.meas-v').textContent) }; });
  const pts5 = (m5.info.match(/\(([^)]*)\)/g) || []).map((t) => t.slice(1, -1).split(', ').map(Number));
  const okZ = pts5.length === 2 && pts5.every((q) => Math.abs(q[2] - (q[0] * q[0] + q[1] * q[1])) < 1e-9);
  const d5 = okZ ? Math.hypot(pts5[1][0] - pts5[0][0], pts5[1][1] - pts5[0][1], pts5[1][2] - pts5[0][2]) : NaN;
  const shown5 = Number(((m5.rows[0] || '').match(/([\d.]+)\s*$/) || ['', 'NaN'])[1]);
  check('ME05', '3D x² + y²: two points on the surface (z = x² + y² exactly) and their distance by the engine', okZ && Math.abs(shown5 - d5) < 1e-6 * Math.max(1, d5), { m5, d5, shown5 });
  await ctx.close();
  // ME06
  const G = await open(browser, { lang: 'de', locale: 'de-DE', w: 360 });
  const HG = P(G.page);
  await HG.ev(() => window.QalcLearn.it('ruler')); await sleep(1200);
  const g6 = await HG.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { t: p.querySelector('.ptitle').textContent, st: p.querySelector('.it-ruler-st').textContent, sw: p.scrollWidth, cw: p.clientWidth, page: document.documentElement.scrollWidth }; });
  check('ME06', 'German at 360 px: German words, nothing wider than the screen', /Lineal und Winkelmesser/.test(g6.t) && /Noch nicht eingestellt/.test(g6.st) && g6.sw <= g6.cw + 1 && g6.page <= 360, g6);
  await G.ctx.close();
  check('ME--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
