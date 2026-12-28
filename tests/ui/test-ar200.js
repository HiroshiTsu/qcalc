// QCalc 2.0.0 (item 33): AR measuring (ARCore) — the tool of the page (ar.js); the AR screen itself is the phone's (ArMeasureActivity,
// tested without a phone by tests/ar/ArGeomTest.java), here stood in for by its events
//   AR01 Tools → “AR measuring (camera)” (found by “tape measure” and by 巻き尺): what to measure (4; floor and box marked ⭐ Pro
//        without Pro), its steps and picture, the units,
//        Start, the note that values are approximate, Google's notice (Google Play Services for AR, the Google Privacy Policy: both
//        links), the camera only while measuring; in the browser: said, Start off, the ruler offered
//   AR02 the phone's states: ready (Start on, nothing said), not installed / old (installed or updated when starting), checking (asked
//        again), unsupported (Start off, the ruler); Start gives the AR screen what to measure, the units, the decimal sign and every
//        text it uses (the keys of ArMeasureActivity's DEFAULTS), once
//   AR03 the values that come back, rounded as on the AR screen, always ≈: distance (and horizontal, height difference), height, floor
//        area (length around, corners), box (width, depth, height, volume from the rounded sizes, weight with the material, another
//        density); imperial (ft in, ft², ft³, lb)
//   AR04 a value tapped: into the input field (the engine's expression: 62 cm × 41 cm × 35 cm to L = 88.97 L), kept in the history with
//        the note “AR: Volume”, copied; “Copy all”
//   AR05 errors said (camera refused; never asked again: the app's settings; camera busy; not installed; unsupported); a cancel says
//        nothing; values that cannot be right are refused
//   AR06 kept: the mode, the units, the material and the last values after a new start; About says what Google collects with AR
//   AR07 distance and height free; floors and boxes QCalc Pro (PRO_GATES.ar_work, the owner's choice of 12-07 23:58): without Pro they
//        ask for Pro (the chips say ⭐ Pro) and distance and height start; with Pro all four start and no chip says Pro
//   AR08 Japanese (the panel, the texts of the AR screen); German at 360 px, dark, text 200 %: decimal comma, nothing wider; no page errors
// Usage: node test-ar200.js <url>
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs');
const path = require('path');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const JAVA = fs.readFileSync(path.join(__dirname, '../../app/src-ar/io/github/hiroshitsu/qcalc/ArMeasureActivity.java'), 'utf8');
const KEYS = Array.from(JAVA.slice(JAVA.indexOf('DEFAULTS = {'), JAVA.indexOf('};', JAVA.indexOf('DEFAULTS = {'))).matchAll(/\{ "(\w+)", "/g)).map((m) => m[1]);
(async () => {
  const browser = await chromium.launch();
  const panelState = (H) => H.page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (s) => { const e = p.querySelector(s); return e && !e.hidden ? e.textContent : ''; };
    return { title: p.querySelector('.ptitle').textContent, modes: Array.from(p.querySelectorAll('.ar-mode')).map((c) => c.textContent + (c.classList.contains('on') ? '*' : '')),
      units: Array.from(p.querySelectorAll('.ar-unit')).map((c) => c.textContent + (c.classList.contains('on') ? '*' : '')), steps: Array.from(p.querySelectorAll('.ar-steps li')).map((l) => l.textContent),
      pic: !!p.querySelector('.ar-pic svg'), state: t('.ar-state'), stateKind: (p.querySelector('.ar-state') || {}).dataset.state, ruler: !!p.querySelector('.ar-state:not([hidden]) .ar-ruler'),
      start: p.querySelector('.ar-start').textContent, startOff: p.querySelector('.ar-start').disabled, msg: t('.ar-msg'), notice: t('.ar-notice'), caution: t('.caution'),
      links: Array.from(p.querySelectorAll('.ar-notice a')).map((a) => a.textContent), res: Array.from(p.querySelectorAll('.ar-res:not([hidden]) .ar-row')).map((r) => [r.querySelector('.geo-name').textContent, r.querySelector('.geo-val').textContent]),
      rtitle: t('.ar-rtitle'), mat: (p.querySelector('.ar-mat') || {}).value || '' };
  });
  const toolOpen = async (H, q) => {
    await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
    await sleep(250);
    await H.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await H.page.locator('#drawer > button').nth(1).click(); await sleep(1200);
    await H.page.evaluate((q) => { const s = document.querySelector('.panel.open .search'); s.value = q; s.dispatchEvent(new Event('input', { bubbles: true })); }, q);
    await sleep(500);
    const found = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-found .tool-row')).map((r) => r.dataset.tool));
    await H.page.locator('.panel.open .tool-found .tool-row[data-tool="ar"]').first().click();
    await sleep(1500);
    return found;
  };
  const send = (H, ev) => H.page.evaluate(async (ev) => { await window.QalcAR.result(ev); await new Promise((r) => setTimeout(r, 300)); }, ev);

  // AR01
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const f1 = await toolOpen(H, 'tape measure');
  const s1 = await panelState(H);
  const urls = await page.evaluate(() => { const got = []; const o = window.open; window.open = (u) => { got.push(u); return null; }; for (const a of document.querySelectorAll('.panel.open .ar-notice a')) a.click(); window.open = o; return got; });
  check('AR01', 'found by “tape measure” (' + f1.join(', ') + '): “' + s1.title + '”, ' + s1.modes.length + ' kinds (' + s1.modes.join(' / ') + '), ' + s1.steps.length + ' steps, units ' + s1.units.join(' / ') +
    '; the notes (approximate, Google Play Services for AR, the camera) and the links ' + urls.join(' '),
    f1.includes('ar') && s1.title === 'AR measuring (camera)' && s1.modes.join('|') === 'Distance*|Height|Floor area  ⭐ Pro|Box: volume, weight  ⭐ Pro' && s1.steps.length === 3 && s1.pic && s1.units[0] === 'Metric (m, cm)' && /\*$/.test(s1.units[1]) &&
    /approximate \(≈\)/.test(s1.caution) && /tape measure/.test(s1.caution) && /runs on Google Play Services for AR \(ARCore\), which is provided by Google and governed by the Google Privacy Policy/.test(s1.notice) &&
    /does not save or send the pictures/.test(s1.notice) && urls[0] === 'https://play.google.com/store/apps/details?id=com.google.ar.core' && urls[1] === 'https://policies.google.com/privacy' &&
    s1.stateKind === 'web' && /works in the QCalc app on Android phones that support ARCore/.test(s1.state) && s1.ruler && s1.startOff, [f1, s1, urls]);

  // AR02 the states, and Start
  const st = {};
  for (const k of ['ready', 'notinstalled', 'old', 'unsupported', 'checking']) {
    await page.evaluate((k) => window.QalcAR.state(k), k); await sleep(200);
    st[k] = await panelState(H);
  }
  await page.evaluate(() => window.QalcAR.state('ready')); await sleep(200);
  const setups = await page.evaluate(async () => {
    const log = [];
    window.QalcNative = { arStart: (s) => log.push(s), arState: () => 'ready' };
    document.querySelector('.panel.open .ar-mode[data-m="height"]').click();   // ((12-07 23:58) the box is QCalc Pro now: Start with the height)
    await new Promise((r) => setTimeout(r, 200));
    document.querySelector('.panel.open .ar-start').click();
    await new Promise((r) => setTimeout(r, 300));
    delete window.QalcNative;
    return log;
  });
  const su = setups.length === 1 ? JSON.parse(setups[0]) : {};
  const missing = KEYS.filter((k) => !(su.t && su.t[k]));
  check('AR02', 'ready: Start on; not installed / old: said; checking: said; unsupported: Start off with the ruler; Start: ' + setups.length + ' call, mode ' + su.mode + ', ' + su.units + ', “' + su.dec + '”, ' +
    Object.keys(su.t || {}).length + ' texts (' + KEYS.length + ' keys of the AR screen, missing: ' + missing.join(' ') + ')',
    !st.ready.state && !st.ready.startOff && /installed from Google Play when you start/.test(st.notinstalled.state) && !st.notinstalled.startOff && /updated from Google Play/.test(st.old.state) &&
    /Checking whether this phone supports AR/.test(st.checking.state) && /does not support ARCore/.test(st.unsupported.state) && st.unsupported.ruler && st.unsupported.startOff &&
    setups.length === 1 && su.mode === 'height' && su.units === 'imperial' && su.dec === '.' && KEYS.length >= 30 && !missing.length && /tap \+/.test(su.t.b1), [st, su, missing]);

  // AR03 values (metric first)
  await page.evaluate(() => document.querySelector('.panel.open .ar-unit[data-u="metric"]').click()); await sleep(200);
  const r3 = {};
  await send(H, { mode: 'dist', len: 1.2345, hor: 1.2, ver: 0.294 }); r3.dist = await panelState(H);
  await send(H, { mode: 'height', h: 1.756 }); r3.height = await panelState(H);
  await send(H, { mode: 'area', area: 11.875, per: 13.7071, n: 5 }); r3.area = await panelState(H);
  await send(H, { mode: 'box', w: 0.6213, d: 0.4089, h: 0.3504 }); r3.box = await panelState(H);
  await page.evaluate(() => { const s = document.querySelector('.panel.open .ar-mat'); s.value = 'water'; s.dispatchEvent(new Event('change')); }); await sleep(200);
  r3.water = await panelState(H);
  await page.evaluate(() => { const s = document.querySelector('.panel.open .ar-mat'); s.value = 'own'; s.dispatchEvent(new Event('change')); }); await sleep(200);
  await page.evaluate(() => { const i = document.querySelector('.panel.open .ar-own'); i.value = '2.7'; i.dispatchEvent(new Event('change')); }); await sleep(200);
  r3.own = await panelState(H);
  await page.evaluate(() => { const s = document.querySelector('.panel.open .ar-mat'); s.value = 'water'; s.dispatchEvent(new Event('change')); }); await sleep(200);
  await page.evaluate(() => document.querySelector('.panel.open .ar-unit[data-u="imperial"]').click()); await sleep(200);
  r3.imp = await panelState(H);
  await send(H, { mode: 'area', area: 11.875, per: 13.7071, n: 5 }); r3.impA = await panelState(H);
  await send(H, { mode: 'dist', len: 0.19, hor: 0.19, ver: 0 }); r3.impD = await panelState(H);
  const vals = (s) => s.res.map((r) => r[1]).join(' | ');
  check('AR03', 'distance ' + vals(r3.dist) + '; height ' + vals(r3.height) + '; floor ' + vals(r3.area) + '; box ' + vals(r3.box) + '; water ' + vals(r3.water).split(' | ').pop() + ', 2.7 g/cm³ ' + vals(r3.own).split(' | ').pop() +
    '; imperial ' + vals(r3.imp) + ' / ' + vals(r3.impA) + ' / ' + vals(r3.impD),
    vals(r3.dist) === '≈ 1.23 m | ≈ 1.20 m | ≈ 29 cm' && r3.dist.rtitle === 'Measured with AR: Distance' && vals(r3.height) === '≈ 1.76 m' && vals(r3.area) === '≈ 11.9 m² | ≈ 13.71 m | 5' &&
    vals(r3.box) === '≈ 62 cm | ≈ 41 cm | ≈ 35 cm | ≈ 89.0 L | ≈ 44.5 kg' && r3.box.mat === 'wood' && vals(r3.water).endsWith('≈ 89.0 kg') && vals(r3.own).endsWith('≈ 240 kg') &&
    vals(r3.imp) === '≈ 2 ft | ≈ 1 ft 4 in | ≈ 1 ft 2 in | ≈ 3.11 ft³ | ≈ 194 lb' && vals(r3.impA) === '≈ 128 ft² | ≈ 45 ft | 5' && vals(r3.impD) === '≈ 7.5 in | ≈ 7.5 in | ≈ 0 in', r3);

  // AR04 a value tapped
  await page.evaluate(() => document.querySelector('.panel.open .ar-unit[data-u="metric"]').click()); await sleep(200);
  await send(H, { mode: 'box', w: 0.6213, d: 0.4089, h: 0.3504 });
  const tap = async (i, what) => {
    await page.evaluate((i) => document.querySelectorAll('.panel.open .ar-row')[i].click(), i); await sleep(500);
    const t = await page.evaluate(() => (document.querySelector('#sheet .stitle') || {}).textContent || '');
    await page.evaluate((what) => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => x.textContent === what); if (b) b.click(); }, what);
    await sleep(900);
    return t;
  };
  const t4a = await tap(3, 'Keep it in the history');
  const h4 = await page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'); const x = h[h.length - 1] || {}; return { expr: x.expr, result: x.result, approx: x.approx, note: x.note }; });
  await page.evaluate(() => { for (let i = 0; i < 3; i++) window.qalcBack(); }); await sleep(300);
  await page.evaluate(() => window.QalcAR.open()); await sleep(800);
  await tap(3, 'Put the expression into the input field');
  await sleep(1500);
  const in4 = await page.evaluate(() => ({ field: document.getElementById('expr').value, preview: (document.querySelector('#preview, .preview, #result-preview') || {}).textContent || '' }));
  await page.evaluate(() => window.QalcAR.open()); await sleep(800);
  const copied = await page.evaluate(async () => {
    const got = []; const nav = navigator.clipboard; try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { got.push(t); return Promise.resolve(); } }, configurable: true }); } catch (e) { }
    document.querySelector('.panel.open .ar-copy').click(); await new Promise((r) => setTimeout(r, 300));
    return got;
  });
  check('AR04', 'the volume tapped (“' + t4a.replace(/\s+/g, ' ') + '”): kept as ' + JSON.stringify(h4) + '; into the input field: “' + in4.field + '” → ' + in4.preview.trim().slice(0, 40) + '; Copy all: ' + JSON.stringify(copied[0] || '').slice(0, 80),
    /Volume/.test(t4a) && h4.expr === '62 cm × 41 cm × 35 cm to L' && /^89[.,]0 L$/.test(h4.result || '') && h4.approx === true && h4.note === 'AR: Volume' && /62 cm × 41 cm × 35 cm to L/.test(in4.field) &&
    /88[.,]97/.test(in4.preview) && /^Width: 62 cm\nDepth: 41 cm\nHeight: 35 cm\nVolume: 89.0 L\nWeight: 89.0 kg$/.test(copied[0] || ''), [t4a, h4, in4, copied]);

  // AR05 errors
  const e5 = {};
  for (const k of ['camera', 'camera-busy', 'notinstalled', 'unsupported', 'failed']) { await send(H, { error: k }); e5[k] = (await panelState(H)).msg; }
  const never = await page.evaluate(async () => {
    const log = []; window.QalcNative = { arSettings: () => log.push('settings') };
    await window.QalcAR.result({ error: 'camera-never' }); await new Promise((r) => setTimeout(r, 300));
    const p = document.querySelector('.panel.open .ar-msg'), b = p.querySelector('.ar-settings'); if (b) b.click();
    delete window.QalcNative;
    return { msg: p.textContent, log };
  });
  const before5 = (await panelState(H)).res;
  await send(H, { cancelled: true });
  await send(H, { mode: 'box', w: -1, d: 0.4, h: 0.3 });
  const after5 = await panelState(H);
  check('AR05', 'camera: “' + e5.camera.slice(0, 50) + '…”; never: “' + never.msg.slice(0, 40) + '…” + settings (' + never.log.join() + '); busy, not installed, unsupported, failed said; cancel: nothing; −1 m: refused (“' + after5.msg + '”)',
    /camera was not allowed/.test(e5.camera) && /allow the camera in the app’s settings/.test(never.msg) && never.log[0] === 'settings' && /Another app is using the camera/.test(e5['camera-busy']) &&
    /is not installed: install it/.test(e5.notinstalled) && /does not support ARCore/.test(e5.unsupported) && /could not be started/.test(e5.failed) &&
    JSON.stringify(after5.res) === JSON.stringify(before5) && /could not be read/.test(after5.msg), [e5, never, after5]);

  // AR06 kept; About
  const H6 = await open(browser, BASE, C, { w: 412, h: 900 });
  await H6.page.evaluate(() => localStorage.setItem('qalc.ar', JSON.stringify({ mode: 'box', units: 'metric', mat: { k: 'iron', own: '' }, last: { mode: 'box', w: 0.3, d: 0.2, h: 0.1 } })));
  await H6.page.evaluate(() => window.QalcAR.open()); await sleep(800);
  const s6 = await panelState(H6);
  await H6.page.evaluate(() => { for (let i = 0; i < 5; i++) window.qalcBack(); document.getElementById('btn-menu').click(); }); await sleep(400);
  await H6.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /About/.test(x.textContent)); if (b) b.click(); }); await sleep(1200);
  const about = await H6.page.evaluate(() => (document.querySelector('.panel.open .ar-about') || {}).textContent || '');
  check('AR06', 'after a new start: ' + s6.modes.filter((m) => /\*$/.test(m)).join() + ', ' + s6.units.filter((m) => /\*$/.test(m)).join() + ', ' + s6.mat + ', ' + vals(s6) + '; About: “' + about.slice(0, 70) + '…”',
    /^Box/.test(s6.modes.find((m) => /\*$/.test(m)) || '') && /^Metric/.test(s6.units.find((m) => /\*$/.test(m)) || '') && s6.mat === 'iron' && vals(s6) === '≈ 30 cm | ≈ 20 cm | ≈ 10 cm | ≈ 6.00 L | ≈ 47.1 kg' &&
    /Google Play Services for AR \(ARCore\)/.test(about) && /Google may collect information about the device and how ARCore is used/.test(about) && /QCalc does not save or send the pictures/.test(about), [s6, about]);

  // AR07 distance and height free; floors and boxes QCalc Pro (the owner's choice of 12-07 23:58)
  const tryAll = (Hx) => Hx.page.evaluate(async () => {
    const log = [], asked = []; window.QalcNative = { arStart: (s) => log.push(JSON.parse(s).mode), arState: () => 'ready' };
    await window.QalcAR.state('ready');
    const startWith = async (m) => {
      document.querySelector('.panel.open .ar-mode[data-m="' + m + '"]').click(); await new Promise((r) => setTimeout(r, 100));
      document.querySelector('.panel.open .ar-start').click(); await new Promise((r) => setTimeout(r, 500));
      const sh = document.getElementById('sheet');
      if (sh.classList.contains('open')) { asked.push(m + ': ' + ((sh.querySelector('.stitle') || {}).textContent || '')); const b = Array.from(sh.querySelectorAll('button')).pop(); if (b) b.click(); await new Promise((r) => setTimeout(r, 400)); }
    };
    for (const m of ['box', 'height', 'area', 'dist']) await startWith(m);
    const modes = Array.from(document.querySelectorAll('.panel.open .ar-mode')).map((c) => c.textContent);
    delete window.QalcNative;
    return { log, asked, modes };
  });
  const g7 = await tryAll(H);
  const H7 = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  await H7.page.evaluate(() => window.QalcAR.open()); await sleep(800);
  const g7b = await tryAll(H7);
  const PRO7 = 'AR measuring of floors and boxes is a QCalc Pro feature';
  check('AR07', 'without Pro: ' + g7.log.join(', ') + ' start, asked for ' + g7.asked.join(' / ') + '; with Pro: ' + g7b.log.join(', ') + ' start, nothing asked (' + g7b.asked.length + '), the chips ' + g7b.modes.join(' / '),
    g7.log.join() === 'height,dist' && g7.asked.join('|') === 'box: ' + PRO7 + '|area: ' + PRO7 && g7.modes.filter((m) => /⭐ Pro$/.test(m)).length === 2 &&
    g7b.log.join() === 'box,height,area,dist' && g7b.asked.length === 0 && g7b.modes.join('|') === 'Distance|Height|Floor area|Box: volume, weight', [g7, g7b]);

  // AR08 Japanese; German 360 px, dark, 200 %
  const J = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', w: 412, h: 900 });
  const fj = await toolOpen(J, '巻き尺');
  const sj = await panelState(J);
  const suj = await J.page.evaluate(async () => {
    const log = []; window.QalcNative = { arStart: (s) => log.push(s), arState: () => 'ready' };
    await window.QalcAR.state('ready'); document.querySelector('.panel.open .ar-start').click(); await new Promise((r) => setTimeout(r, 300));
    delete window.QalcNative; return log.length ? JSON.parse(log[0]) : {};
  });
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await toolOpen(G, 'Maßband');
  await send(G, { mode: 'box', w: 1.2345, d: 0.4089, h: 0.3504 });
  const wG = await G.wide();
  const sG = await panelState(G);
  await G.page.evaluate(() => window.QalcAR.state('unsupported')); await sleep(300);
  await send(G, { error: 'camera-never' });
  const wG2 = await G.wide();
  check('AR08', 'Japanese: “' + sj.title + '”, ' + sj.modes.join(' / ') + '; the AR screen: “' + (suj.t || {}).d1 + '”; German 360 px dark 200 %: ' + vals(sG) + ', nothing wider (' + wG.bad.concat(wG2.bad).join(' ') + '); no page errors (' + C.errors.join(' | ').slice(0, 200) + ')',
    fj.includes('ar') && sj.title === 'AR 計測（カメラ）' && sj.modes[0] === '2 点の距離*' && /Google Play Services for AR（ARCore）で動きます/.test(sj.notice) && (suj.t || {}).d1 === '1 点目に向けて＋をタップ' &&
    /^≈ 1,23 m \| ≈ 41 cm \| ≈ 35 cm \| ≈ 177 L \| /.test(vals(sG)) && sG.title !== 'AR measuring (camera)' && !wG.bad.length && wG.sw <= wG.W + 1 && !wG2.bad.length && wG2.sw <= wG2.W + 1 && C.errors.length === 0,
    [sj, suj.t && suj.t.d1, sG, wG, wG2, C.errors]);

  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
