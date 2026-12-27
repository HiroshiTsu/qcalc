// (C-3 of handoff/agents/qcalc-impl.md, 12-12) The 3D drawings before and after a change, pixel by pixel. Each scene is drawn in a
// fresh page with the same view (412 × 900, device scale 1, light, English, reduced motion), shot when no request to the engine is
// waiting (and none for 1 s) and three shots 0.5 s apart are the same, and compared with the scene of another version of the page (--ref) or with pictures saved before (--against):
//   the share of the pixels that differ and the largest difference of a channel (0..255).
// Scenes: the 3D graph (sphere, doughnut, peaks), the solid of revolution (torus) in 3D, tanks with liquid behind glass (a lying
// cylinder, a cone point down: transparent faces over each other), a solid (cone), and the CAD sample part.
//   R00 the renderer (WebGL's, or none) and the version of Chromium: pictures are compared only with pictures of the same
//   R01… one line per scene: the same scene drawn twice in this page has no difference (no jitter), and then the comparison
// Usage:
//   node tests/ui/test-render3d.js <url> --ref <url of the page before>   (both drawn here and now)
//   node tests/ui/test-render3d.js <url> --save <folder>                   (the pictures and the renderer, as the reference)
//   node tests/ui/test-render3d.js <url> --against <folder>                (against a folder saved with the same renderer)
//   --only id,id   --tol share,max   (allowed: default 0.0001,1)   SHOTS=<folder> keeps the pictures that differ
// What is allowed ((the review of 12-13, LOW-6) the torus of R04 drawn by the same version in two pages differed by 1 in 0.0022 % of its
// pixels, while each page drew it twice the same; the rounding of a software renderer at the edges of triangles, as it seems): against
// the other version (--ref, --against), a channel may differ by 1 (of 255) in at most 0.01 % of the pixels (37 of the 412 × 900); more, or
// a difference of 2 or more anywhere, is a difference. --tol 0,0 asks for exactly the same pixels. Twice in this page: always the same.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const BASE = args[0] && !args[0].startsWith('--') ? args[0] : 'http://127.0.0.1:8787/';
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const REF = opt('--ref'), SAVE = opt('--save'), AGAINST = opt('--against'), ONLY = (opt('--only') || '').split(',').filter(Boolean);
const [TOL_SHARE, TOL_MAX] = (opt('--tol') || '0.0001,1').split(',').map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, info) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(info === undefined ? '' : info).slice(0, 600));
}

// ---- the scenes
const top = (p) => p.evaluate(() => { const ps = document.querySelectorAll('.panel.open'); return ps.length ? ps[ps.length - 1].querySelector('.ptitle').textContent : ''; });
async function clickText(p, sel, text, exact) {
  // (tried for up to 10 s: a part of the panel may be drawn again after the click before)
  let ok = false;
  for (let i = 0; i < 20 && !ok; i++) {
    if (i) await sleep(500);
    ok = await p.evaluate(([sel, text, exact]) => {
    const ps = document.querySelectorAll('.panel.open'), root = ps.length ? ps[ps.length - 1] : document;
    const x = Array.from(root.querySelectorAll(sel)).find((e) => (exact ? e.textContent.trim() === text || e.title === text : e.textContent.includes(text)) && e.offsetParent);
    if (x) x.click();
    return !!x;
    }, [sel, text, !!exact]);
  }
  if (!ok) throw new Error('not found: ' + text);
  await settle(p);
}
// (the text of the panel the same for 1 s: what the click started has come back from the engine)
async function settle(p) {
  let last = null;
  for (let i = 0; i < 30; i++) {
    await sleep(500);
    const t = await p.evaluate(() => { const ps = document.querySelectorAll('.panel.open'); return (ps.length ? ps[ps.length - 1] : document.body).textContent; });
    if (t === last && i >= 2) return;
    last = t;
  }
}
// (a text in the panel, as a sign that a calculation for it has come back)
async function waitText(p, text) {
  await p.waitForFunction((t) => { const ps = document.querySelectorAll('.panel.open'); return ps.length && ps[ps.length - 1].textContent.replace(/\s/g, '').includes(t); }, text, { timeout: 30000 });
  await sleep(500);
}
async function tool(p, name) {
  await p.evaluate(() => window.qalcOpen('tools'));
  await sleep(1200);
  await clickText(p, 'button, .tool', name);
}
const SCENES = [
  { id: 'graph-sphere', title: 'the 3D graph: sphere', run: async (p) => { await graph3d(p); await clickText(p, '.sample', 'Sphere', true); } },
  { id: 'graph-doughnut', title: 'the 3D graph: doughnut', run: async (p) => { await graph3d(p); await clickText(p, '.sample', 'Doughnut', true); } },
  { id: 'graph-peaks', title: 'the 3D graph: peaks (a surface with its colours)', run: async (p) => { await graph3d(p); await clickText(p, '.sample', 'Peaks', true); } },
  // (the torus: its volume 2π²·3·1² = 59.2176… shown before "View in 3D", or the solid before it would be the one turned)
  { id: 'rev-torus', title: 'solid of revolution: torus in 3D', run: async (p) => { await tool(p, 'Solid of revolution'); await clickText(p, 'button', 'Torus', true); await waitText(p, '59.217'); await clickText(p, 'button', 'View in 3D', false); } },
  { id: 'tank-lying', title: 'tank: lying cylinder, liquid behind glass', run: async (p) => { await tool(p, 'Tanks: liquid and level'); await clickText(p, 'button', 'Horizontal cylinder', true); await clickText(p, 'button', '⟳3D', true); } },
  { id: 'tank-cone', title: 'tank: cone point down (transparent faces over each other)', run: async (p) => { await tool(p, 'Tanks: liquid and level'); await clickText(p, 'button', 'Cone, point down', true); await clickText(p, 'button', '⟳3D', true); } },
  { id: 'solid-cone', title: 'solid: cone', run: async (p) => { await tool(p, 'Solids'); await clickText(p, 'button', 'Cone', true); await clickText(p, 'button', '⟳3D', true); } },
  { id: 'cad-part', title: 'CAD: the sample part', model: true, run: async (p) => { await p.evaluate(() => window.QalcCad.open({ sample: 'part' })); await sleep(2500); } }
].filter((s) => !ONLY.length || ONLY.includes(s.id));
async function graph3d(p) {
  await p.evaluate(() => { const x = Array.from(document.querySelectorAll('#drawer button')).find((e) => /Graph/.test(e.textContent)); x.click(); });
  await sleep(1500);
  await clickText(p, 'button', 'z = f(x, y)', false);
}

// ---- drawing a scene in a fresh page and shooting it when it stays the same
async function shoot(browser, base, scene) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, deviceScaleFactor: 1, locale: 'en-US', colorScheme: 'light', reducedMotion: 'reduce' });
  // (the requests to the engine and their replies counted: the picture is shot only when no request is waiting (LOW-3 of the review of
  // 12-12: with the slower engine under qemu the surface of "peaks" came after the canvas had stayed empty for 0.5 s, and an empty
  // picture was taken))
  await ctx.addInitScript(() => {
    window.__r3dPending = new Set();
    window.__r3dLast = performance.now();
    let dev, br;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => {
      dev = v;
      const send = v.send.bind(v);
      v.send = (line) => { try { const o = JSON.parse(line); if (o && o.id !== undefined) window.__r3dPending.add(o.id); } catch (e) { } window.__r3dLast = performance.now(); send(line); };
    } });
    Object.defineProperty(window, 'QalcBridge', { configurable: true, get: () => br, set: (v) => {
      br = v;
      if (v && typeof v.receiveText === 'function') {
        const rt = v.receiveText.bind(v);
        v.receiveText = (line) => { try { const o = JSON.parse(line); if (o && o.id !== undefined && !('event' in o)) window.__r3dPending.delete(o.id); } catch (e) { } window.__r3dLast = performance.now(); return rt(line); };
      }
    } });
  });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('r3d')) return;
      sessionStorage.setItem('r3d', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
    } catch (e) { }
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  try {
    await p.goto(base + '?pro=all');
    await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(800);
    await scene.run(p);
    const handle = await p.evaluateHandle((model) => {
      const ps = document.querySelectorAll('.panel.open'), root = ps.length ? ps[ps.length - 1] : document;
      const cs = Array.from(root.querySelectorAll('canvas')).filter((c) => c.offsetParent && (!model || c.dataset.model));
      cs.sort((a, b) => b.width * b.height - a.width * a.height);
      const c = cs[0];
      if (c) c.scrollIntoView({ block: 'center' });
      return c || null;
    }, !!scene.model);
    const el = handle.asElement();
    if (!el) throw new Error('no 3D canvas (' + (await top(p)) + ')');
    // (no request to the engine waiting, and none sent or answered for 1 s; at most 120 s)
    const quiet = await p.waitForFunction(() => window.__r3dPending.size === 0 && performance.now() - window.__r3dLast > 1000, null, { timeout: 120000, polling: 200 }).then(() => true, () => false);
    if (!quiet) throw new Error('the engine did not finish in 120 s (' + (await p.evaluate(() => window.__r3dPending.size)) + ' requests waiting)');
    // ((2.1.0, feature/tech-status) the small label of what draws the view, in its upper left corner, is a part of the page over the
    // canvas, not of the drawing: hidden for the shots, so that versions with and without it compare their drawings)
    await p.evaluate(() => document.querySelectorAll('.tech-badge').forEach((b) => { b.style.visibility = 'hidden'; }));
    // (then three shots 0.5 s apart the same)
    let last = null, png = null, same = 0;
    for (let i = 0; i < 60; i++) {
      await sleep(500);
      png = await el.screenshot();
      same = last && png.equals(last) ? same + 1 : 0;
      if (same >= 2) break;
      last = png;
      if (i === 59) throw new Error('the drawing did not settle in 30 s');
    }
    return { png, errors, title: await top(p) };
  } finally {
    await ctx.close();
  }
}

// ---- the pixels of two pictures compared in a page
async function compare(browser, a, b) {
  const p = await browser.newPage();
  try {
    return await p.evaluate(async ([a, b]) => {
      const load = (s) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('picture')); i.src = 'data:image/png;base64,' + s; });
      const [A, B] = await Promise.all([load(a), load(b)]);
      if (A.width !== B.width || A.height !== B.height) return { size: [A.width, A.height, B.width, B.height], share: 1, max: 255 };
      const px = (I) => { const c = document.createElement('canvas'); c.width = I.width; c.height = I.height; const g = c.getContext('2d'); g.drawImage(I, 0, 0); return g.getImageData(0, 0, I.width, I.height).data; };
      const da = px(A), db = px(B);
      let n = 0, max = 0;
      for (let i = 0; i < da.length; i += 4) {
        const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2]), Math.abs(da[i + 3] - db[i + 3]));
        if (d) { n++; if (d > max) max = d; }
      }
      return { size: [A.width, A.height], share: n / (da.length / 4), pixels: n, max };
    }, [a.toString('base64'), b.toString('base64')]);
  } finally { await p.close(); }
}

async function renderer(browser) {
  const p = await browser.newPage();
  try {
    return await p.evaluate(() => {
      try {
        const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl');
        if (!g) return 'no WebGL';
        const d = g.getExtension('WEBGL_debug_renderer_info');
        return (g instanceof WebGL2RenderingContext ? 'WebGL 2: ' : 'WebGL 1: ') + (d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER));
      } catch (e) { return 'error ' + e.message; }
    });
  } finally { await p.close(); }
}

(async () => {
  const browser = await chromium.launch();
  const env = { renderer: await renderer(browser), chromium: browser.version(), view: '412x900@1 light en reduced-motion' };
  let saved = null;
  if (AGAINST) {
    try { saved = JSON.parse(fs.readFileSync(path.join(AGAINST, 'env.json'), 'utf8')); } catch (e) { saved = null; }
  }
  check('R00', 'the renderer: ' + env.renderer + ', Chromium ' + env.chromium + (saved ? ' (the folder: ' + saved.renderer + ', ' + saved.chromium + ')' : ''),
    !saved || (saved.renderer === env.renderer && saved.chromium === env.chromium), env);
  if (SAVE) { fs.mkdirSync(SAVE, { recursive: true }); fs.writeFileSync(path.join(SAVE, 'env.json'), JSON.stringify(env, null, 1)); }
  let k = 0;
  for (const s of SCENES) {
    const id = 'R' + String(++k).padStart(2, '0');
    try {
      const one = await shoot(browser, BASE, s), two = await shoot(browser, BASE, s);
      const jitter = await compare(browser, one.png, two.png);
      let other = null, diff = null;
      if (REF) other = (await shoot(browser, REF, s)).png;
      else if (AGAINST) { try { other = fs.readFileSync(path.join(AGAINST, s.id + '.png')); } catch (e) { other = null; } }
      if (other) diff = await compare(browser, one.png, other);
      if (SAVE) fs.writeFileSync(path.join(SAVE, s.id + '.png'), one.png);
      if (process.env.SHOTS && jitter.pixels) {
        fs.mkdirSync(process.env.SHOTS, { recursive: true });
        fs.writeFileSync(path.join(process.env.SHOTS, s.id + '-first.png'), one.png);
        fs.writeFileSync(path.join(process.env.SHOTS, s.id + '-second.png'), two.png);
      }
      if (process.env.SHOTS && diff && diff.pixels) {
        fs.mkdirSync(process.env.SHOTS, { recursive: true });
        fs.writeFileSync(path.join(process.env.SHOTS, s.id + '-now.png'), one.png);
        fs.writeFileSync(path.join(process.env.SHOTS, s.id + '-ref.png'), other);
      }
      const within = (d) => !!d && d.size.length === 2 && d.share <= TOL_SHARE && d.max <= TOL_MAX;
      // (twice the same: one pixel of 178,000 may be one step of 255 lighter, by the rounding of the renderer without a graphics card on a busy machine: the full test of e97ab228)
      const ok = jitter.max <= 1 && jitter.pixels <= 3 && one.errors.length === 0 && (!REF && !AGAINST || within(diff));
      const what = diff ? (diff.size.length > 2 ? 'sizes differ ' + diff.size.join('/') : (100 * diff.share).toFixed(4) + ' % of the pixels differ, largest ' + diff.max) : REF || AGAINST ? 'no reference' : 'drawn';
      check(id, s.title + ': twice the same (' + jitter.pixels + ' pixels); ' + what, ok, { scene: s.id, size: jitter.size, jitter, diff, errors: one.errors, panel: one.title });
    } catch (e) {
      check(id, s.title, false, { scene: s.id, error: String(e.message || e).slice(0, 300) });
    }
  }
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
