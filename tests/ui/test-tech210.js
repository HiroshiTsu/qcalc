// (2.1.0, feature/tech-status, the owner's request of 12-13 03:02) "Technologies in use": a row in Settings opens the list of what QCalc is
// built with and what this phone lets it use (name and version, in use / available / not available and why), with "Copy the information";
// a 3D view says in its corner what draws it, and a tap there opens the list; the picture shared of a 3D graph does not have it.
// The phone's side (QalcNative.techInfo, arState, appInfo) is given by the test as the SH-M26 would answer (a stand-in in QalcDev).
//   TS01 Settings: the section "This phone" with "Technologies in use"; the list: the engine in use (libqalculate, GMP, MPFR, FLINT with
//        their versions), the formula display (KaTeX) in use, WebGL 2 (ANGLE and what it draws with), Canvas 2D, WebGPU, AR, STEP and IGES
//   TS02 the phone: Android 16 (API 36) · SHARP SH-M26 · arm64-v8a, the WebView, OpenGL ES 3.2 · Vulkan 1.3.128 (level 1); AR available with
//        Google Play Services for AR and its version
//   TS03 AR on a phone that ARCore does not support: not available, with why; the math notation turned off: the display "available", with
//        the setting's name
//   TS04 a 3D graph: its corner says "WebGL 2 · …" (or "Canvas 2D" where there is no WebGL 2); the list then says the 3D drawing is in use
//   TS05 the test switch "3D with WebGL 2" off: the corner says "Canvas 2D", and the list has Canvas 2D in use
//   TS06 a tap on the corner opens the list
//   TS07 the picture shared of the 3D graph is the same with the label in the corner and without it
//   TS08 "Copy the information": the text has the title, the phone and every row with its state
//   TS09 the 10 languages: the list's title, row names and states in the language (none left in English), the row in Settings too
//   TS--  no page errors
// Usage: node tests/ui/test-tech210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

const PHONE = { android: '16', sdk: 36, device: 'SHARP SH-M26', abi: 'arm64-v8a', gles: '3.2', vulkan: '1.3.128', vulkanLevel: 1, webview: '143.0.7499.34', webviewPackage: 'com.google.android.webview', arcore: '1.52.253020371' };
async function open(browser, opts) {
  const o = Object.assign({ lang: 'en', ar: 'ready', settings: {}, gl3d: true }, opts || {});
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    // (the phone's answers, added to the stand-in of the app as it is made: tests/server/dev.js)
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => {
      dev = v;
      v.techInfo = () => JSON.stringify(o.phone);
      v.arState = () => o.ar;
      v.appInfo = () => JSON.stringify({ version: '2.1.0', android: '16', device: 'SHARP SH-M26' });
      v.shareImage = (data) => { (window.__shared = window.__shared || []).push(String(data).slice(0, 4000000)); };
    } });
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
    try {
      if (sessionStorage.getItem('ts')) return; sessionStorage.setItem('ts', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings)));
      if (!o.gl3d) localStorage.setItem('qalc.dev.gl3d', 'false');
    } catch (e) { }
  }, Object.assign({ phone: PHONE }, o));
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
// Settings → "Technologies in use": the rows as the list shows them
async function settingsRow(page) {
  await page.evaluate(() => window.qalcOpen('calc'));
  await sleep(300);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
  return page.evaluate(() => { const r = document.querySelector('.panel.open .tech-row-link'); const t = r && r.previousElementSibling; return r ? { row: r.innerText, section: t ? t.textContent : '' } : null; });
}
async function list(page, how) {
  if (how !== 'open') {
    const r = await settingsRow(page);
    if (!r) return null;
    await page.evaluate(() => document.querySelector('.panel.open .tech-row-link').click());
  }
  await page.waitForFunction(() => { const ps = document.querySelectorAll('.panel.open'); const b = ps[ps.length - 1] && ps[ps.length - 1].querySelector('.panel-body'); return b && b.dataset.tech; }, null, { timeout: 20000 });
  return page.evaluate(() => {
    const ps = document.querySelectorAll('.panel.open'), p = ps[ps.length - 1];
    const rows = Array.from(p.querySelectorAll('.tech-row')).map((r) => ({ id: r.dataset.id, state: r.dataset.state, name: r.querySelector('.tech-name').textContent, stateText: r.querySelector('.tech-state').textContent,
      ver: (r.querySelector('.tech-ver') || {}).textContent || '', why: (r.querySelector('.tech-why') || {}).textContent || '', detail: (r.querySelector('.tech-detail') || {}).textContent || '' }));
    return { title: p.querySelector('.ptitle').textContent, dev: (p.querySelector('.tech-dev') || {}).innerText || '', rows, copy: (p.querySelector('.tech-copy') || {}).textContent || '', intro: p.querySelector('.card').textContent };
  });
}
const row = (L, id) => (L && L.rows.find((r) => r.id === id)) || {};
async function graph3d(page) {
  await page.evaluate(() => window.qalcOpen('calc'));
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((e) => /Graph/.test(e.textContent)).click());
  await sleep(1500);
  await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => b.textContent.includes('z = f(x, y)')).click());
  await sleep(1200);
  await page.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open .sample')).find((x) => /Sphere/.test(x.textContent)); if (s) s.click(); });
  await page.waitForFunction(() => Array.from(document.querySelectorAll('.panel.open .plot-wrap canvas')).some((c) => c.dataset.gl), null, { timeout: 60000 });
  await sleep(1500);
  return page.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open .plot-wrap canvas')).find((x) => x.dataset.gl); const w = c.parentElement; const b = w.querySelector(':scope > .tech-badge'); return { badge: b ? b.textContent : null, label: b ? b.getAttribute('aria-label') : null, gl: JSON.parse(c.dataset.gl) }; });
}

(async () => {
  const browser = await chromium.launch();
  // TS01, TS02
  let P = await open(browser);
  const sr = await settingsRow(P.page);
  let L = await list(P.page);
  const L1 = L;
  const E = row(L, 'engine');
  check('TS01', 'Settings: "' + (sr && sr.section) + '" › ' + (sr && sr.row.split('\n')[0]) + '; the list: ' + L.rows.map((r) => r.id + ' ' + r.state).join(', '),
    !!sr && sr.section === 'This phone' && /^Technologies in use/.test(sr.row) && L.title === 'Technologies in use' &&
    E.state === 'use' && /libqalculate 5\.\d+\.\d+/.test(E.ver) && /GMP \d/.test(E.ver) && /MPFR \d/.test(E.ver) && /FLINT \d/.test(E.ver) &&
    row(L, 'katex').state === 'use' && /KaTeX \d/.test(row(L, 'katex').ver) && /^WebGL 2/.test(row(L, 'webgl2').ver) && row(L, 'canvas2d').ver === 'Canvas 2D' &&
    !!row(L, 'webgpu').state && /occt-import-js \d/.test(row(L, 'occt').ver) && row(L, 'occt').state === 'ok', L);
  check('TS02', 'the phone: ' + L.dev.replace(/\n/g, ' | ') + '; AR ' + row(L, 'ar').state + ' (' + row(L, 'ar').ver + ')',
    /Android 16 \(API 36\) · SHARP SH-M26 · arm64-v8a/.test(L.dev) && /WebView 143\.0\.7499\.34 \(com\.google\.android\.webview\)/.test(L.dev) && /OpenGL ES 3\.2 · Vulkan 1\.3\.128 \(level 1\)/.test(L.dev) &&
    row(L, 'ar').state === 'ok' && /Google Play Services for AR 1\.52/.test(row(L, 'ar').ver) && /OpenGL ES 2\.0/.test(row(L, 'ar').ver), { dev: L.dev, ar: row(L, 'ar') });
  // TS08 (the copy, in this page)
  await P.page.evaluate(() => { const ps = document.querySelectorAll('.panel.open'); ps[ps.length - 1].querySelector('.tech-copy').click(); });
  await sleep(500);
  const copied = await P.page.evaluate(() => window.__copied.slice(-1)[0] || '');
  check('TS08', 'copied: ' + copied.split('\n').length + ' lines: ' + copied.slice(0, 160).replace(/\n/g, ' | '),
    /^QCalc — technologies in use \(/.test(copied) && /SHARP SH-M26/.test(copied) && /Vulkan 1\.3\.128/.test(copied) && L.rows.every((r) => copied.includes('- ' + r.name + ': ')) && /Calculation engine: In use — libqalculate/.test(copied), copied);
  // TS04, TS06, TS07
  const g = await graph3d(P.page);
  const glOn = !!(g.gl && g.gl.on);
  const L4 = await (async () => { await P.page.evaluate(() => { const b = document.querySelector('.panel.open .plot-wrap > .tech-badge'); b.click(); }); return list(P.page, 'open'); })();
  check('TS04', 'the 3D graph: the corner "' + g.badge + '" (WebGL 2 on: ' + glOn + '); the list: 3D ' + row(L4, 'webgl2').state + ', Canvas 2D ' + row(L4, 'canvas2d').state,
    (glOn ? /^WebGL 2( · (Vulkan|OpenGL ES|OpenGL|Direct3D|Metal))?$/.test(g.badge) && row(L4, 'webgl2').state === 'use' && row(L4, 'canvas2d').state === 'ok' : g.badge === 'Canvas 2D' && row(L4, 'canvas2d').state === 'use') &&
    /^Drawn with .+\. Opens the list of technologies in use$/.test(g.label), { g, rows: L4 && L4.rows });
  check('TS06', 'a tap on the corner opens "' + (L4 && L4.title) + '"', !!L4 && L4.title === 'Technologies in use');
  // (the shared picture: with the label, and with it taken away)
  await P.page.evaluate(() => window.qalcBack()); await sleep(600);
  const shot = async () => {
    await P.page.evaluate(() => { window.__shared = []; Array.from(document.querySelectorAll('.panel.open .plot-ctl .share-g')).pop().click(); });
    for (let i = 0; i < 40; i++) { await sleep(250); const n = await P.page.evaluate(() => (window.__shared || []).length); if (n) break; }
    await sleep(400);
    // (a sheet may ask: picture or moving picture; the picture)
    await P.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /picture|image/i.test(x.textContent) && !/moving/i.test(x.textContent)); if (b) b.click(); });
    for (let i = 0; i < 40; i++) { await sleep(250); const n = await P.page.evaluate(() => (window.__shared || []).length); if (n) break; }
    return P.page.evaluate(() => (window.__shared || [])[0] || '');
  };
  const a = await shot();
  await P.page.evaluate(() => { const b = document.querySelector('.panel.open .plot-wrap > .tech-badge'); if (b) b.remove(); });
  const b = await shot();
  check('TS07', 'the shared picture: ' + a.length + ' characters with the label, ' + b.length + ' without, the same: ' + (a === b), a.length > 1000 && a === b);
  await P.ctx.close();
  // TS05
  P = await open(browser, { gl3d: false });
  const g5 = await graph3d(P.page);
  await P.page.evaluate(() => document.querySelector('.panel.open .plot-wrap > .tech-badge').click());
  const L5 = await list(P.page, 'open');
  check('TS05', 'the switch "3D with WebGL 2" off: the corner "' + g5.badge + '"; Canvas 2D ' + row(L5, 'canvas2d').state + ', WebGL 2 ' + row(L5, 'webgl2').state + ' (' + row(L5, 'webgl2').why + ')',
    g5.badge === 'Canvas 2D' && row(L5, 'canvas2d').state === 'use' && (row(L5, 'webgl2').state === 'no' || /3D with WebGL 2/.test(row(L5, 'webgl2').why)), { g5, rows: L5.rows });
  await P.ctx.close();
  // TS03
  P = await open(browser, { ar: 'unsupported', settings: { math_view: false } });
  L = await list(P.page);
  check('TS03', 'AR: ' + row(L, 'ar').state + ' (' + row(L, 'ar').why + '); the display: ' + row(L, 'katex').state + ' (' + row(L, 'katex').why + ')',
    row(L, 'ar').state === 'no' && /does not support this phone/.test(row(L, 'ar').why) && row(L, 'katex').state === 'ok' && /Math notation for expressions and results/.test(row(L, 'katex').why), { ar: row(L, 'ar'), katex: row(L, 'katex') });
  await P.ctx.close();
  // TS09
  const EN = { title: 'Technologies in use', names: ['Calculation engine', 'Formula display', '3D drawing', '3D drawing without the GPU', 'AR measuring (camera)', 'STEP and IGES files'], states: ['In use', 'Available', 'Not available'], copy: 'Copy the information', section: 'This phone' };
  const bad = [];
  const enWhy = new Set(L1.rows.map((r) => r.why).concat(L.rows.map((r) => r.why)).filter(Boolean)); // (the reasons of the English lists above)
  for (const lang of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    P = await open(browser, { lang });
    const s9 = await settingsRow(P.page);
    const L9 = await list(P.page);
    const left = [];
    if (!s9 || s9.section === EN.section || s9.row.startsWith(EN.title)) left.push('settings row');
    if (L9.title === EN.title) left.push('title');
    if (L9.copy === EN.copy) left.push('copy');
    for (const r of L9.rows) { if (EN.names.includes(r.name)) left.push(r.name); if (EN.states.includes(r.stateText)) left.push(r.stateText); if (r.why && enWhy.has(r.why)) left.push('why: ' + r.why); }
    if (left.length) bad.push(lang + ': ' + left.join(', '));
    await P.ctx.close();
  }
  check('TS09', 'the 10 languages: ' + (bad.length ? bad.join(' / ') : 'no English left in the list or the row of Settings'), bad.length === 0, bad);
  check('TS--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
