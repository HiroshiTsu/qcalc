// QCalc 2.0.0 (the owner's request of 12-07 15:00: what was put off during 2.0.0) — the tool of graphics and games:
//   GM01 a Bézier curve in 3D (x y z): P (0,0,0) (2,0,3) (4,4,3) (4,6,0) at t = 0.5 → B = (2.75, 2.25, 2.25), length ≈ 9.305019606 (mpmath
//        9.30501960635…), checked by the engine; drawn in the oblique view
//   GM02 up to 10 control points (a curve of degree 9 in 2D); 11 refused ("10 行までです"); 2D and 3D mixed refused
//   GM03 slerp from q (0° about z) to q₂ (90° about x): Ω = 45°, at t = 0.5 one rotation of 45° about (1, 0, 0) and v(t) = (0, 0.707…, 0.707…);
//        q · q₂ < 0 → the shorter way said; slerp without q₂ refused
//   GM04 colours in linear light: #FF0000 → #00FF00 at t = 0.5 is #BCBC00 (in sRGB numbers #808000); no page errors
// Usage: node test-gfxmore200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  const { page } = H;
  const txt = () => page.evaluate(() => { const f = document.querySelector('.panel.open .it-form:not([hidden])').cloneNode(true); f.querySelectorAll('.it-say').forEach((x) => x.remove()); return f.textContent.replace(/[\s   ]+/g, ' '); }); // (the line for a screen reader away: it follows a second later)
  await H.openTool('gfx');
  await H.mode('bez');
  let s = await H.set({ p: '0 0 0\n2 0 3\n4 4 3\n4 6 0', t: '0.5' });
  let a = await txt();
  const svg3 = await page.evaluate(() => !!document.querySelector('.panel.open .it-form:not([hidden]) svg .it-ch-ax'));
  check('GM01', 'Bézier in 3D: B(0.5) = (2.75, 2.25, 2.25), length ≈ 9.305019606, checked', /B\(0\.5\) = \(2\.75, 2\.25, 2\.25\)/.test(s.ans) && /9\.305 ?019 ?6/.test(a) && /エンジンで確かめました/.test(a) && svg3, [s.ans, s.sub, a.slice(0, 300)]);
  s = await H.set({ p: Array.from({ length: 10 }, (_, i) => i + ' ' + (i % 2 ? 3 : 0)).join('\n'), t: '0.5' });
  const s11 = await H.set({ p: Array.from({ length: 11 }, (_, i) => i + ' 0').join('\n'), t: '0.5' });
  const mix = await H.set({ p: '0 0 0\n1 1', t: '0.5' });
  check('GM02', 'up to 10 points; 11 refused; 2D and 3D mixed refused', /B\(0\.5\) = /.test(s.ans) && !s.err && /10 行までです/.test(s11.err) && /2行目：数が3個必要です/.test(mix.err.replace(/\s+/g, '')), [s.ans, s11.err, mix.err]);
  await H.mode('quat');
  s = await H.set({ ax: '0 0 1', th: '0', v: '0 1 0', ax2: '1 0 0', th2: '90', st: '0 0.25 0.5 0.75 1' });
  a = await txt();
  const row = await page.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) table')).pop(); return Array.from(t.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)); });
  const s2 = await H.set({ ax: '0 0 1', th: '0', v: '0 1 0', ax2: '1 0 0', th2: '270', st: '0.5' });
  const a2 = await txt();
  const s3 = await H.set({ ax: '0 0 1', th: '90', v: '1 0 0', ax2: '', th2: '', st: '0.5' });
  check('GM03', 'slerp: Ω = 45°, t = 0.5 → 45° about (1, 0, 0), v(t) = (0, 0.707…, 0.707…); the shorter way; without q₂ refused', /Ω = 45°/.test(a) && row.length === 5 && /^45°/.test(row[2][2]) && /\(1, 0, 0\)/.test(row[2][2]) && /0\.707/.test(row[2][3])
    && /−q₂/.test(a2) && /q₂）も入れてください/.test(s3.err), [row, a.slice(0, 200), a2.slice(0, 200), s3.err]);
  await H.mode('lerp');
  s = await H.set({ a: '#FF0000', b: '#00FF00', t: '0.5', ease: 'lin', v: '', sp: 'light' });
  const lin = await txt();
  const s4 = await H.set({ sp: 'srgb' });
  const srgb = await txt();
  check('GM04', 'colours in linear light: #BCBC00 (sRGB numbers #808000); no page errors', /#BCBC00/.test(lin) && /#808000/.test(srgb) && !/#BCBC00/.test(srgb) && C.errors.length === 0, [lin.slice(0, 300), srgb.slice(0, 200), C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
