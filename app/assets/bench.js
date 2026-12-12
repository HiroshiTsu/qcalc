'use strict';
// (spike/ap-baseline, PoC-0 of handoff/plan/next-gen-plan.md §8, 12-12) The page of measurements of the test build, for the phone
// with Android's Advanced Protection ON (SH-M26): not in the app. The menu's "Baseline measurement (test build)" runs, in order:
//   env    the WebView (its version from the app), the screen, the processors, the memory the page is told
//   katex  1,000 expressions drawn with KaTeX (the kinds the app draws), 5 times: the median and each time
//   js     JavaScript: BigInt (2^100000 × 3^60000 written out), 2,000,000 sin and cos, 200,000 numbers sorted, a JSON of 1 MB written
//          and read; 5 times each
//   wasm   the STEP sample of the CAD tool (occt-import-js, WebAssembly): the first time (its files from the app and the module
//          made) and the second time
//   fps    the 3D view turned as a finger would for 5 s, the drawings counted: the sphere and the doughnut of the 3D graph, the torus
//          of the solid of revolution, a lying tank with liquid behind glass, a cone point down (transparent faces over each other)
//   gpu    navigator.gpu: there or not, and whether requestAdapter() gives an adapter (WebGPU); WebGL 2 and its renderer
//   ans_set (MEDIUM-1 of the review of 12-12) set_ans of e^π, ln 2 and √2 with 200,000 digits (and 15, and without the digits, as
//          before 2.1.0), then 1 + 1: the time until its answer, in the running engine
//   memory the app's process (Debug.getMemoryInfo, the app's QalcNative.benchMemory) and the engine's (its VmRSS and VmHWM)
// "ans after a restart" (the menu's other buttons): a line e^π or ln 2 made with 200,000 digits, the app closed and opened again by
// the person, and at the start the time from the page's start to the engine ready and to the first answer of 1 + 1.
// The results are shown as JSON with a button to copy them. Nothing is sent anywhere.
window.QalcBench = (() => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
  const median = (a) => { const b = a.slice().sort((x, y) => x - y); const n = b.length; return n ? (n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2) : null; };
  const r1 = (x) => Math.round(x * 10) / 10;
  let box = null, log = null, running = false;
  const say = (t) => { if (log) { log.textContent += t + '\n'; log.scrollTop = log.scrollHeight; } try { console.info('QCalcBench ' + t); } catch (e) { } };
  const N = () => window.QalcNative || null;

  // ---- the DOM of the app (the same ways a person goes)
  const topPanel = () => { const ps = document.querySelectorAll('.panel.open'); return ps.length ? ps[ps.length - 1] : null; };
  async function clickText(sel, text, exact) {
    for (let i = 0; i < 40; i++) {
      const root = topPanel() || document;
      const x = Array.from(root.querySelectorAll(sel)).find((e) => (exact ? e.textContent.trim() === text || e.title === text : e.textContent.includes(text)) && e.offsetParent);
      if (x) { x.click(); await settle(); return; }
      await sleep(250);
    }
    const tp = topPanel(), t = tp && tp.querySelector('.ptitle');
    throw new Error('not found: ' + text + ' (the panel on top: ' + (t ? t.textContent : 'none') + ')');
  }
  async function settle() {
    let last = null;
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const p = topPanel(), t = p ? p.textContent : '';
      if (t === last && i >= 3) return;
      last = t;
    }
  }
  // (back as the phone's back button does, then the calculator: a 3D view opened over a tool is closed too)
  const closeAll = async () => {
    for (let i = 0; i < 12 && document.querySelector('.panel.open'); i++) { try { window.qalcBack(); } catch (e) { } await sleep(250); }
    try { window.qalcOpen('calc'); } catch (e) { }
    await sleep(600);
  };
  async function tool(name) { window.qalcOpen('tools'); await sleep(800); await clickText('button, .tool', name, false); }
  async function graph3d() {
    const b = Array.from(document.querySelectorAll('#drawer button')).find((e) => /Graph|グラフ/.test(e.textContent));
    if (!b) throw new Error('no Graph in the menu');
    b.click();
    await settle();
    await clickText('button', 'z = f(x, y)', false);
  }

  // ---- env
  function env() {
    let info = {};
    try { info = JSON.parse((N() && N().benchInfo && N().benchInfo()) || '{}'); } catch (e) { info = { error: String(e) }; }
    return Object.assign(info, {
      userAgent: navigator.userAgent, screen: [screen.width, screen.height], viewport: [innerWidth, innerHeight], dpr: devicePixelRatio,
      cores: navigator.hardwareConcurrency || null, deviceMemoryGB: navigator.deviceMemory || null, crossOriginIsolated: !!window.crossOriginIsolated,
      wasm: typeof WebAssembly === 'object', sharedArrayBuffer: typeof SharedArrayBuffer === 'function'
    });
  }

  // ---- KaTeX: 1,000 expressions of the kinds the app draws
  function katexList() {
    const L = [];
    for (let i = 1; i <= 1000; i++) {
      const a = i % 97 + 2, b = i % 13 + 3, c = i % 7 + 1;
      switch (i % 10) {
        case 0: L.push(`\\frac{${a}}{${b}} + \\frac{${c}}{${a + b}} = \\frac{${a * (a + b) + c * b}}{${b * (a + b)}}`); break;
        case 1: L.push(`\\sqrt{${a}} \\approx ${Math.sqrt(a).toFixed(12)}`); break;
        case 2: L.push(`\\int_{0}^{${c}} x^{${b}} \\sin(${a}x)\\,\\mathrm{d}x`); break;
        case 3: L.push(`\\sum_{k=1}^{${a}} \\frac{1}{k^{${c}}}`); break;
        case 4: L.push(`\\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${a + c} \\end{bmatrix}^{-1}`); break;
        case 5: L.push(`x = \\frac{-${b} \\pm \\sqrt{${b}^2 - 4 \\cdot ${c} \\cdot ${a}}}{2 \\cdot ${c}}`); break;
        case 6: L.push(`${a}\\,\\mathrm{km} \\to ${r1(a * 0.621371)}\\,\\mathrm{mi}`); break;
        case 7: L.push(`\\lim_{x \\to 0} \\frac{\\sin(${a}x)}{x} = ${a}`); break;
        case 8: L.push(`e^{i\\pi} + ${c} = ${c - 1}, \\quad \\Gamma\\left(\\frac{${c}}{2}\\right)`); break;
        default: L.push(`\\left(${a} + \\frac{${b}}{${c}}\\right)^{${c}} \\cdot \\pi^{2}`);
      }
    }
    return L;
  }
  async function katexTest() {
    if (!window.katex) return { error: 'no KaTeX' };
    const L = katexList(), host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:0;top:0;width:360px;opacity:0.01;pointer-events:none;z-index:-1';
    document.body.append(host);
    const times = [];
    try {
      for (let r = 0; r < 5; r++) {
        host.textContent = '';
        await frame();
        const t0 = performance.now();
        for (const t of L) { const d = document.createElement('div'); window.katex.render(t, d, { throwOnError: false, displayMode: false }); host.append(d); }
        host.getBoundingClientRect(); // (the layout of the 1,000, as the page shows them)
        times.push(performance.now() - t0);
        await sleep(200);
      }
    } finally { host.remove(); }
    return { n: L.length, runs: times.map(r1), median_ms: r1(median(times)) };
  }

  // ---- JavaScript
  async function jsTest() {
    const W = {
      bigint: () => { const x = (2n ** 100000n) * (3n ** 60000n); return x.toString().length; },
      float: () => { let s = 0; for (let i = 0; i < 2000000; i++) s += Math.sin(i * 1e-3) * Math.cos(i * 7e-4); return s; },
      sort: () => { let z = 12345; const a = new Float64Array(200000); for (let i = 0; i < a.length; i++) { z = (z * 1103515245 + 12345) % 2147483648; a[i] = z; } return Array.from(a).sort((x, y) => x - y)[100]; },
      json: () => { const o = []; for (let i = 0; i < 20000; i++) o.push({ n: i, expr: 'sqrt(' + i + ')', result: String(Math.sqrt(i)) }); const t = JSON.stringify(o); return JSON.parse(t).length + t.length; }
    };
    const out = {};
    for (const [k, f] of Object.entries(W)) {
      const times = [];
      for (let r = 0; r < 5; r++) { await sleep(50); const t0 = performance.now(); f(); times.push(performance.now() - t0); }
      out[k] = { runs: times.map(r1), median_ms: r1(median(times)) };
    }
    return out;
  }

  // ---- WebAssembly: the STEP sample of the CAD tool
  async function stepOnce() {
    await tool('CAD');
    const p0 = topPanel(), before = (p0.querySelector('.cad-info') || {}).textContent || '';
    const t0 = performance.now();
    const chip = p0.querySelector('.cad-sample[data-s="step"]');
    if (!chip) throw new Error('no STEP sample');
    chip.click();
    // (read: the line of the tool says what the file is, or the model is shown in 3D)
    for (let i = 0; i < 1200; i++) {
      await sleep(50);
      const info = document.querySelector('.panel.open .cad-info'), msg = document.querySelector('.panel.open .cad-msg');
      const model = Array.from(document.querySelectorAll('.panel.open canvas')).some((c) => c.dataset.model && c.offsetParent);
      if (msg && msg.textContent.trim()) return { ms: r1(performance.now() - t0), error: msg.textContent.trim().slice(0, 200) };
      const said = info ? info.textContent.trim() : '';
      if ((said && said !== before.trim() && !/…/.test(said)) || model) return { ms: r1(performance.now() - t0), info: (info && info.textContent.trim().slice(0, 120)) || '', model };
    }
    return { error: 'not read in 60 s' };
  }
  async function wasmTest() {
    const first = await stepOnce();
    await closeAll();
    const second = await stepOnce();
    await closeAll();
    return { first, second };
  }

  // ---- 3D: the drawings in 5 s while the view is turned as a finger would
  async function turnFor(ms) {
    const ps = topPanel();
    const cs = Array.from((ps || document).querySelectorAll('canvas')).filter((c) => c.offsetParent).sort((a, b) => b.width * b.height - a.width * a.height);
    const c = cs[0];
    if (!c) throw new Error('no 3D canvas');
    c.scrollIntoView({ block: 'center' });
    await sleep(500);
    const r = c.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    const ev = (type, x, y) => c.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, buttons: type === 'pointerup' ? 0 : 1 }));
    ev('pointerdown', x0, y0);
    let x = x0;
    for (let i = 0; i < 4; i++) { x += 3; ev('pointermove', x, y0); await frame(); }
    const d0 = window.__bench3dDraws || 0, t0 = performance.now();
    let frames = 0, k = 0, worst = 0, last = t0;
    while (performance.now() - t0 < ms) {
      k++;
      x = x0 + 60 * Math.sin(k / 20);
      ev('pointermove', x, y0 + 20 * Math.sin(k / 33));
      await frame();
      const now = performance.now();
      worst = Math.max(worst, now - last); last = now; frames++;
    }
    const t = performance.now() - t0, draws = (window.__bench3dDraws || 0) - d0;
    ev('pointerup', x, y0);
    await sleep(800);
    return { seconds: r1(t / 1000), drawings: draws, fps: r1(draws / (t / 1000)), animation_frames: frames, longest_frame_ms: r1(worst), canvas: [c.width, c.height] };
  }
  const SCENES = [
    ['sphere', async () => { await graph3d(); await clickText('.sample', 'Sphere', true); }],
    ['doughnut', async () => { await graph3d(); await clickText('.sample', 'Doughnut', true); }],
    ['torus of revolution', async () => { await tool('Solid of revolution'); await clickText('button', 'Torus', true); await clickText('button', 'View in 3D', false); }],
    ['lying tank, liquid behind glass', async () => { await tool('Tanks: liquid and level'); await clickText('button', 'Cylinder lying down', true); await clickText('button', '⟳3D', true); }],
    ['cone point down, transparent faces over each other', async () => { await tool('Tanks: liquid and level'); await clickText('button', 'Cone, point down', true); await clickText('button', '⟳3D', true); }]
  ];
  async function fpsTest() {
    const out = {};
    for (const [name, open] of SCENES) {
      try {
        await closeAll();
        await open();
        await sleep(1500);
        out[name] = await turnFor(5000);
      } catch (e) { out[name] = { error: String(e && e.message || e) }; }
      say('fps ' + name + ': ' + JSON.stringify(out[name]));
    }
    await closeAll();
    return out;
  }

  // ---- WebGPU and WebGL 2
  async function gpuTest() {
    const out = { navigatorGpu: !!navigator.gpu };
    if (navigator.gpu) {
      const t0 = performance.now();
      try {
        const a = await Promise.race([navigator.gpu.requestAdapter(), sleep(5000).then(() => 'timeout')]);
        if (a === 'timeout') out.adapter = 'timeout';
        else if (!a) out.adapter = null;
        else {
          let info = {};
          try { const i = a.info || (a.requestAdapterInfo && await a.requestAdapterInfo()); if (i) info = { vendor: i.vendor, architecture: i.architecture, device: i.device, description: i.description }; } catch (e) { }
          out.adapter = Object.assign({ features: Array.from(a.features || []).slice(0, 30), maxTextureDimension2D: a.limits && a.limits.maxTextureDimension2D }, info);
          try { const d = await a.requestDevice(); out.device = !!d; d.destroy && d.destroy(); } catch (e) { out.device = 'error ' + e.message; }
        }
      } catch (e) { out.adapter = 'error ' + e.message; }
      out.adapter_ms = r1(performance.now() - t0);
    }
    try {
      const c = document.createElement('canvas'), g = c.getContext('webgl2');
      out.webgl2 = !!g;
      if (g) { const d = g.getExtension('WEBGL_debug_renderer_info'); out.renderer = d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); out.maxTexture = g.getParameter(g.MAX_TEXTURE_SIZE); }
    } catch (e) { out.webgl2 = 'error ' + e.message; }
    return out;
  }

  function memory() {
    try { return JSON.parse((N() && N().benchMemory && N().benchMemory()) || '{}'); } catch (e) { return { error: String(e) }; }
  }

  // ---- ans given back after a restart (MEDIUM-1 of the review of 12-12). In this engine, as the app does at its start: set_ans of
  // the newest line with its digits (not waited for), then the first calculation, 1 + 1; the time until its answer. The start of the
  // engine itself is not in it: "ans after a restart" below measures the whole, with the app opened again.
  async function ansSetTest() {
    const send = window.__benchSend;
    if (!send) return { error: 'no engine' };
    const opts = Object.assign({}, window.__benchOpts ? window.__benchOpts() : {}, { precision: 15 });
    const one = async (expr, precision) => {
      const t0 = performance.now();
      const s = send('set_ans', precision ? { expr, precision } : { expr });
      const r = await send('calc', { expr: '1+1', opts, timeout: 60000, store: false, preview: false });
      const t1 = performance.now(), sr = await s;
      return { first_1plus1_ms: r1(t1 - t0), answer: r && r.result, set: !!(sr && sr.set) };
    };
    const out = {};
    for (const [name, expr] of [['e^π', 'e^π'], ['ln 2', 'ln(2)'], ['√2', '√(2)']]) {
      out[name + ', 200000 digits'] = await one(expr, 200000);
      out[name + ', 15 digits'] = await one(expr, 15);
      out[name + ', no precision (before 2.1.0)'] = await one(expr, 0);
      say('ans_set ' + name + ': ' + JSON.stringify(out[name + ', 200000 digits']));
    }
    const t0 = performance.now();
    const r = await send('calc', { expr: 'e^π', opts: Object.assign({}, opts, { precision: 200000 }), timeout: 120000, store: false, preview: false, max_chars: 1000 });
    out['calc of e^π with 200000 digits (for comparison)'] = { ms: r1(performance.now() - t0), ok: !!(r && r.ok) };
    await send('set_ans', { expr: '0', precision: 15 });
    return out;
  }
  // The whole, with the app opened again: a line made with 200,000 digits (as a person would), then the app closed and opened again by
  // the person; at the start, the time from the page's start to the engine ready and to the answer of the first 1 + 1. Then the
  // precision as it was, and a line "1" so that the next starts are not slowed.
  const RKEY = 'qalc.bench.restart';
  async function restartPrepare(expr) {
    if (!window.__benchLine) return;
    say('making the line ' + expr + ' with 200,000 digits (a few seconds)…');
    const t0 = performance.now();
    const made = await window.__benchLine(expr, expr === '1' ? 15 : 200000);
    const ms = r1(performance.now() - t0);
    try { localStorage.setItem(RKEY, JSON.stringify({ expr, was: made.was, line: made.line, made_ms: ms, at: Date.now() })); } catch (e) { say('could not keep the note: ' + e); return; }
    say('the line: ' + JSON.stringify(made.line) + ' (' + ms + ' ms)');
    say('NOW: close QCalc (baseline) completely (the recent apps: swipe it away), wait 5 s, and open it again. The result is shown at the start.');
  }
  async function restartMeasure(note) {
    const t_page = r1(performance.now());
    for (let i = 0; i < 1200 && !(window.__benchSend && /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || '')); i++) await sleep(25);
    const t_ready = r1(performance.now());
    const opts = Object.assign({}, window.__benchOpts ? window.__benchOpts() : {}, { precision: 15 });
    const r = await window.__benchSend('calc', { expr: '1+1', opts, timeout: 60000, store: false, preview: false });
    const t_answer = r1(performance.now());
    // (and whether ans came back: its first digits)
    const a = await window.__benchSend('calc', { expr: 'ans', opts, timeout: 60000, store: false, preview: false });
    const res = { kind: 'qcalc-baseline-restart', version: 1, time: new Date().toISOString(), line: note.expr, line_made_ms: note.made_ms, line_kept: note.line,
      ms_from_page_start: { bench_loaded: t_page, engine_ready: t_ready, first_1plus1: t_answer }, answer: r && r.result,
      ms_engine_ready_to_answer: r1(t_answer - t_ready), ans_after_restart: a && (a.result || a.error), env: env(), memory: memory() };
    // (the precision as it was, and the lines of the measurement taken away: the line made and the line "1" made now)
    try {
      if (window.__benchLine) {
        const one = await window.__benchLine('1', note.was || 15);
        const drop = [note.line && note.line.n, one.line && one.line.n].filter((n) => n);
        if (window.__benchDrop) res.lines_taken_away = window.__benchDrop(drop);
      }
    } catch (e) { res.restore = String(e); }
    show(res);
  }
  function show(res) {
    openBox('The result of a measurement after a restart.');
    const text = JSON.stringify(res, null, 1);
    log.textContent = text;
    boxText = text;
    copyBtn.disabled = false;
  }
  let copyBtn = null, boxText = '';
  function openBox(title, buttons) {
    if (box) box.remove();
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:var(--bg,#fff);color:var(--fg,#111);display:flex;flex-direction:column;padding:12px;gap:8px;font:13px/1.4 system-ui';
    const head = document.createElement('div');
    head.textContent = title;
    log = document.createElement('pre');
    log.style.cssText = 'flex:1;overflow:auto;white-space:pre-wrap;margin:0;font:12px/1.35 monospace';
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    copyBtn = document.createElement('button');
    const close = document.createElement('button');
    copyBtn.textContent = 'Copy the results'; close.textContent = 'Close';
    copyBtn.className = close.className = 'btn';
    copyBtn.disabled = true;
    copyBtn.onclick = async () => {
      try { if (N() && N().copy) N().copy(boxText); else await navigator.clipboard.writeText(boxText); copyBtn.textContent = 'Copied'; } catch (e) { copyBtn.textContent = 'Could not copy'; }
    };
    close.onclick = () => { box.remove(); box = null; running = false; };
    for (const b of buttons || []) row.append(b);
    row.append(copyBtn, close);
    box.append(head, log, row);
    document.body.append(box);
  }
  const button = (text, f) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = text; b.onclick = f; return b; };
  // the menu's item: the buttons
  async function menu() {
    if (running) return;
    await closeAll();
    openBox('Baseline measurement (test build, PoC-0). "Measure all" takes about 3 minutes: keep the phone still and the screen on. "ans after a restart" asks you to close the app and open it again.', [
      button('Measure all', () => run()),
      button('ans after a restart: e^π, 200,000 digits', () => restartPrepare('e^π')),
      button('… ln 2, 200,000 digits', () => restartPrepare('ln(2)')),
      button('… a line "1" (for comparison)', () => restartPrepare('1'))
    ]);
  }
  // at the start of the page: a measurement after a restart waiting (once)
  try {
    const t = localStorage.getItem(RKEY);
    if (t) {
      localStorage.removeItem(RKEY);
      const note = JSON.parse(t);
      if (note && Date.now() - note.at < 3600000) setTimeout(() => restartMeasure(note).catch((e) => show({ error: String(e) })), 0);
    }
  } catch (e) { }

  async function run(only) {
    if (running) return;
    running = true;
    await closeAll();
    openBox('Baseline measurement (test build, PoC-0): measuring. Keep the phone still and the screen on; it takes about 3 minutes.');
    const res = { kind: 'qcalc-baseline', version: 2, time: new Date().toISOString() };
    const steps = [['env', async () => env()], ['memory_start', async () => memory()], ['katex', katexTest], ['js', jsTest], ['gpu', gpuTest],
      ['wasm_step', wasmTest], ['fps', fpsTest], ['ans_set', ansSetTest], ['memory_end', async () => memory()]];
    // (the panels of the app are opened under the box: it is hidden while a scene is measured, and shown again)
    for (const [k, f] of steps.filter(([k]) => !Array.isArray(only) || only.includes(k))) {
      say('… ' + k);
      const hide = k === 'fps' || k === 'wasm_step';
      if (hide) box.style.display = 'none';
      try { res[k] = await f(); } catch (e) { res[k] = { error: String(e && e.message || e) }; }
      if (hide) box.style.display = 'flex';
      say(k + ': ' + JSON.stringify(res[k]));
      if (!box) return;
      document.body.append(box);
    }
    boxText = JSON.stringify(res, null, 1);
    log.textContent = boxText;
    copyBtn.disabled = false;
    say('done');
  }
  return { run, menu };
})();
