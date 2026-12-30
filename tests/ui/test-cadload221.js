// QCalc 2.2.1 (fix/cad-load-221; CD-1, CD-3 of handoff/reviews/qcalc-impl4-all.md): the CAD tool with two things asked one after the other.
//   CL01 a STEP file is being read (seconds) and a drawing is opened meanwhile: the drawing stays on screen when the STEP file is ready
//        (until then the part took its place, with nothing tapped)
//   CL02 a file that cannot be read, asked before the one on screen, says nothing over it
//   CL03 the cut of a large mesh moved while the cut before is measured, and that one fails: the cut of now is measured (until then "The cut
//        could not be measured")
//   CL04 (2.5.1) the tool left while a STEP file is read: nothing opens by itself when it is ready; the model waits in the tool, and its
//        button shows it (until then the 3D view came seconds later over the calculator)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-cadload221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('CL');
(async () => {
  const browser = await chromium.launch();
  const info = (H) => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (s) => ((p.querySelector(s) || {}).innerText || '').replace(/\s+/g, ' ').trim(); return { name: t('.cad-name'), sub: t('.cad-sub'), msg: t('.cad-msg') }; });
  const wait = async (H, f, ms) => { for (let i = 0; i < ms / 300; i++) { await sleep(300); const x = await info(H); if (f(x)) return x; } return info(H); };
  try {
    const H = await open(browser, BASE, C, { settings: {} });
    // the reader's workers as the page sees them: every answer of a job of kind __hold.op is kept back __hold.ms, or given as a failure
    await H.page.evaluate(() => {
      const W = window.Worker; window.__done = 0;
      window.Worker = function (u) {
        const w = new W(u); let h = null;
        const ops = new Map(), post = w.postMessage.bind(w);
        w.postMessage = (m, t) => { ops.set(m.id, m.op || 'occt'); post(m, t || []); };
        Object.defineProperty(w, 'onmessage', { set(f) { h = f; }, get: () => h });
        w.addEventListener('message', (e) => { const op = ops.get(e.data.id), F = window.__hold; const give = () => { window.__done++; h(F && F.op === op && F.fail && F.fail-- > 0 ? { data: { id: e.data.id, ok: false, code: 'timeout' } } : e); }; if (F && F.op === op) setTimeout(give, F.ms); else give(); });
        return w;
      };
    });
    await H.tool('cad'); await sleep(1500);
    const tap = (s) => H.page.evaluate((s) => Array.from(document.querySelectorAll('.panel.open .cad-sample[data-s="' + s + '"]')).pop().click(), s);
    // CL01
    await H.page.evaluate(() => { window.__hold = { op: 'occt', ms: 4000 }; });
    await tap('step'); await sleep(700); await tap('logo');
    const first = await wait(H, (x) => /SVG/.test(x.sub), 15000);
    await H.page.waitForFunction(() => window.__done > 0, null, { timeout: 90000 }); await sleep(1500);
    const after = await info(H);
    C.check('CL01', 'a drawing opened while a STEP file is read stays', /SVG/.test(first.sub) && after.name === first.name && /SVG/.test(after.sub), { first, after });
    // CL02
    await H.page.evaluate(() => { window.__done = 0; window.__hold = { op: 'occt', ms: 3000, fail: 1 }; });
    await tap('step'); await sleep(400); await tap('logo'); await H.page.waitForFunction(() => window.__done > 0, null, { timeout: 90000 }); await sleep(800);
    const bad = await info(H);
    C.check('CL02', 'a file that failed, asked before the one on screen, says nothing', /SVG/.test(bad.sub) && !bad.msg, bad);
    // CL04
    const up = () => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).map((x) => x.dataset.panel || x.className));
    await H.page.evaluate(() => { window.__done = 0; window.__hold = { op: 'occt', ms: 2500 }; });
    await tap('step'); await sleep(500); await H.back(); await H.page.waitForFunction(() => !document.querySelector('.panel.open'), null, { timeout: 20000 });
    await H.page.waitForFunction(() => window.__done > 0, null, { timeout: 90000 }); await sleep(1500); const late = await up();
    await H.tool('cad'); const kept = await wait(H, (x) => /STEP/.test(x.sub), 15000);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cad-3d')).pop().click()); await H.page.waitForFunction(() => document.querySelectorAll('.panel.open').length > 1, null, { timeout: 20000 }).catch(() => null); const seen = await up();
    C.check('CL04', 'the tool left while a file is read: its 3D view waits for its button', !late.length && /STEP/.test(kept.sub) && seen.includes('plot'), { late, kept, seen });
    await H.back(); await H.tool('cad'); await sleep(800);
    // CL03: a mesh of more triangles than are drawn (a wavy sheet as an STL of 420 × 420 × 2)
    await H.page.evaluate(() => {
      window.__hold = null;
      const n = 420, B = new ArrayBuffer(84 + n * n * 2 * 50), V = new DataView(B); V.setUint32(80, n * n * 2, true);
      const z = (i, j) => 5 * Math.sin(i / 9) * Math.cos(j / 11); let at = 84;
      const tri = (...p) => { at += 12; for (const [i, j] of p) { for (const q of [i, j, z(i, j)]) { V.setFloat32(at, q, true); at += 4; } } at += 2; };
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { tri([i, j], [i + 1, j], [i, j + 1]); tri([i + 1, j], [i + 1, j + 1], [i, j + 1]); }
      window.QCAD.load('wave.stl', new Uint8Array(B));
    });
    const big = await wait(H, (x) => /STL/.test(x.sub), 60000);
    const t3 = await H.page.evaluate(async () => {
      const cut = (window.QCAD._.state.model || {}).cut, sl = (ms) => new Promise((r) => setTimeout(r, ms));
      if (!cut) return { none: true };
      window.__hold = { op: 'section', ms: 600, fail: 1 };
      cut.set({ on: true, axis: 0, f: 0.3 }); await sl(50); cut.set({ f: 0.6 });
      for (let i = 0; i < 60; i++) { await sl(250); if (cut.exact && !cut.exact.err) break; }
      return { exact: cut.exact, c: cut.value(), text: cut.text() };
    });
    C.check('CL03', 'the cut moved while the one before is measured, which fails: measured', !!t3.exact && !t3.exact.err && t3.exact.c === t3.c, { big, t3 });
  } catch (e) { C.check('CL..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('CL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
