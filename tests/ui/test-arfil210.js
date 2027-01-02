// QCalc 2.1.0 (feature/ar-filament, D-026, D-027): the AR screen draws the camera's picture with Filament (OpenGL ES), with a switch back to
// the drawing of 2.0.1 (OpenGL ES 2.0) and the frames per second in its corner, for the check of the release on the owner's phone (D-017).
// The AR screen itself is the phone's (ArMeasureActivity, FilamentBackdrop); here the page's side, with the phone stood in for.
//   AF01 Settings › More settings: "AR measuring: draw the camera picture with Filament" (on at first) and "AR measuring: show the frames
//        per second" (off at first), each with its explanation; not in the settings shown before "More settings" is opened
//   AF02 Start gives the AR screen draw "filament" and fps false at first, with the text of its label for Filament (tech_more_fil); the two
//        switched in Settings: draw "gles" and fps true; kept after a new start of the page
//   AF03 "Technologies in use", the row of AR measuring: a build with Filament and the setting on: "… · Filament 1.82.0 · OpenGL ES"; the
//        setting off: "… · OpenGL ES 2.0" and why ("Filament turned off in Settings (…)"); a build without Filament: "… · OpenGL ES 2.0"
//        and nothing said of the setting
//   AF04 what drew the AR screen comes back with its result, its error or its cancel (✕, Back): the row says "The last AR screen was drawn
//        with Filament 1.82.0 · OpenGL ES" (or OpenGL ES 2.0); a cancel shows nothing else (no message, no values)
//   AF05 the 10 languages: the two rows of Settings and the row's new reasons in the language (none left in English); Japanese as written
//   AF--  no page errors
// Usage: node tests/ui/test-arfil210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const EN = {
  fil: 'AR measuring: draw the camera picture with Filament', fps: 'AR measuring: show the frames per second',
  off: /Filament turned off in Settings \("AR measuring: draw the camera picture with Filament"\)/, last: 'The last AR screen was drawn with'
};
const PHONE = { android: '16', sdk: 36, device: 'SHARP SH-M26', abi: 'arm64-v8a', gles: '3.2', vulkan: '1.3.128', vulkanLevel: 1, arcore: '1.52.253020371', filament: true };

// a page with the phone's answers (techInfo: with Filament or not)
async function page(browser, o) {
  o = Object.assign({ phone: PHONE }, o || {});
  return open(browser, BASE, C, Object.assign({ pro: true }, o));
}
async function phone(H, info) {
  await H.page.evaluate((info) => { const d = window.QalcDev; d.techInfo = () => JSON.stringify(info); d.arState = () => 'ready'; }, info);
}
// Settings opened, More settings opened or not: the two rows (label, explanation, checked, inside More settings)
async function settings(H, more) {
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await sleep(250);
  await H.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await H.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
  if (more) { await H.page.evaluate(() => { const d = document.querySelector('.panel.open .adv-settings'); d.open = true; }); await sleep(200); }
  return H.page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const rows = Array.from(p.querySelectorAll('.setting')).filter((r) => r.querySelector('input[type=checkbox]')).map((r) => {
      const lbl = r.querySelector('.lbl'), box = r.querySelector('input[type=checkbox]');
      const vis = r.checkVisibility ? r.checkVisibility() : !!r.offsetParent; // (a closed <details> keeps the sizes of what it hides)
      return { name: lbl.firstChild.textContent, sub: (lbl.querySelector('.s') || {}).textContent || '', on: box.checked, more: !!r.closest('.adv-settings'), vis };
    });
    return rows;
  });
}
async function flip(H, label) {
  await H.page.evaluate((label) => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const r = Array.from(p.querySelectorAll('.setting')).find((x) => x.querySelector('.lbl') && x.querySelector('.lbl').firstChild.textContent === label);
    if (r) r.querySelector('input[type=checkbox]').click(); // (none before this branch: the checks below fail)
  }, label);
  await sleep(300);
}
// the AR tool opened (from the page's stand-in) and Start tapped: what the AR screen is given
async function start(H) {
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await sleep(250);
  await H.page.evaluate(() => window.QalcAR.open()); await H.page.waitForSelector('.panel.open .ar-start', { timeout: 20000 }); await sleep(500);
  await H.page.evaluate(() => window.QalcAR.state('ready')); await sleep(200);
  return H.page.evaluate(async () => {
    const log = [];
    window.QalcNative = { arStart: (s) => log.push(s), arState: () => 'ready' };
    document.querySelector('.panel.open .ar-mode[data-m="dist"]').click();
    await new Promise((r) => setTimeout(r, 200));
    document.querySelector('.panel.open .ar-start').click();
    await new Promise((r) => setTimeout(r, 300));
    delete window.QalcNative;
    return log.map((s) => JSON.parse(s));
  });
}
// "Technologies in use", the row of AR measuring
async function techRow(H) {
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await sleep(250);
  await H.page.evaluate(() => window.qalcOpenTech ? window.qalcOpenTech() : null);
  const has = await H.page.evaluate(() => !!window.qalcOpenTech);
  if (!has) {
    await H.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
    await H.page.evaluate(() => document.querySelector('.panel.open .tech-row-link').click());
  }
  await H.page.waitForFunction(() => { const ps = document.querySelectorAll('.panel.open'); const b = ps[ps.length - 1] && ps[ps.length - 1].querySelector('.panel-body'); return b && b.dataset.tech; }, null, { timeout: 20000 });
  return H.page.evaluate(() => {
    const ps = document.querySelectorAll('.panel.open'), p = ps[ps.length - 1], r = p.querySelector('.tech-row[data-id="ar"]');
    return { state: r.dataset.state, name: r.querySelector('.tech-name').textContent, ver: (r.querySelector('.tech-ver') || {}).textContent || '', why: (r.querySelector('.tech-why') || {}).textContent || '' };
  });
}
const send = (H, ev) => H.page.evaluate(async (ev) => { await window.QalcAR.result(ev); await new Promise((r) => setTimeout(r, 400)); }, ev);
const arPanel = (H) => H.page.evaluate(() => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (s) => { const e = p.querySelector(s); return e && !e.hidden ? e.textContent : ''; };
  return { msg: t('.ar-msg'), res: Array.from(p.querySelectorAll('.ar-res:not([hidden]) .ar-row')).length, toast: (document.querySelector('.toast.show') || {}).textContent || '' };
});

(async () => {
  const browser = await chromium.launch();
  // AF01
  let H = await page(browser);
  await phone(H, PHONE);
  const s0 = await settings(H, false);
  const s1 = await settings(H, true);
  const f = s1.find((r) => r.name === EN.fil) || {}, p = s1.find((r) => r.name === EN.fps) || {};
  const f0 = s0.find((r) => r.name === EN.fil) || {};
  check('AF01', 'More settings: "' + f.name + '" ' + (f.on ? 'on' : 'off') + ', "' + p.name + '" ' + (p.on ? 'on' : 'off') + '; hidden before More settings is opened: ' + !f0.vis,
    f.on === true && f.more && /OpenGL ES 2\.0 as in versions up to 2\.0\.1/.test(f.sub) && p.on === false && p.more && /in brackets/.test(p.sub) && f0.more && !f0.vis, { f, p, f0 });
  // AF02
  const a = (await start(H))[0] || {};
  await settings(H, true);
  await flip(H, EN.fil); await flip(H, EN.fps);
  const b = (await start(H))[0] || {};
  await H.page.reload();
  await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const c = (await start(H))[0] || {};
  check('AF02', 'Start: at first draw "' + a.draw + '", fps ' + a.fps + ', the label "' + ((a.t || {}).tech_more_fil || '').slice(0, 50) + '…"; switched: draw "' + b.draw + '", fps ' + b.fps + '; after a new start of the page: "' + c.draw + '", ' + c.fps,
    a.draw === 'filament' && a.fps === false && /drawn with Filament \(OpenGL ES\)/.test((a.t || {}).tech_more_fil || '') && /OpenGL ES 2\.0/.test((a.t || {}).tech_more || '') &&
    b.draw === 'gles' && b.fps === true && c.draw === 'gles' && c.fps === true, { a, b, c });
  // AF03 (the setting off now)
  await phone(H, PHONE);
  const r3off = await techRow(H);
  await settings(H, true); await flip(H, EN.fil);
  const r3on = await techRow(H);
  await phone(H, Object.assign({}, PHONE, { filament: false }));
  const r3no = await techRow(H);
  check('AF03', 'the row: with Filament "' + r3on.ver + '"; the setting off "' + r3off.ver + '" (' + r3off.why + '); a build without it "' + r3no.ver + '" (' + r3no.why + ')',
    /^ARCore · Google Play Services for AR 1\.52\.253020371 · Filament 1\.82\.0 · OpenGL ES$/.test(r3on.ver) && !/Filament turned off/.test(r3on.why) &&
    /· OpenGL ES 2\.0$/.test(r3off.ver) && EN.off.test(r3off.why) && /· OpenGL ES 2\.0$/.test(r3no.ver) && !/Filament/.test(r3no.why) && r3on.state === 'ok', { r3on, r3off, r3no });
  // AF04
  await phone(H, PHONE);
  const r4a = await techRow(H);
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await H.page.evaluate(() => window.QalcAR.open()); await H.page.waitForSelector('.panel.open .ar-start', { timeout: 20000 }); await sleep(400);
  const before = await arPanel(H);
  await send(H, { cancelled: true, drawn: 'filament' });
  const cancel = await arPanel(H);
  const r4b = await techRow(H);
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await H.page.evaluate(() => window.QalcAR.open()); await H.page.waitForSelector('.panel.open .ar-start', { timeout: 20000 }); await sleep(400);
  await send(H, { mode: 'dist', len: 1.2345, hor: 1.2, ver: 0.294, drawn: 'gles' });
  const val = await arPanel(H);
  const r4c = await techRow(H);
  await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
  await H.page.evaluate(() => window.QalcAR.open()); await H.page.waitForSelector('.panel.open .ar-start', { timeout: 20000 }); await sleep(400);
  await send(H, { error: 'camera-busy', drawn: 'filament' });
  const err = await arPanel(H);
  const r4d = await techRow(H);
  check('AF04', 'before: "' + r4a.why + '"; a cancel with Filament: "' + r4b.why + '"; values with OpenGL ES 2.0: "' + r4c.why + '"; an error with Filament: "' + r4d.why + '"',
    !r4a.why.includes(EN.last) && r4b.why.endsWith(EN.last + ' Filament 1.82.0 · OpenGL ES') && r4c.why.endsWith(EN.last + ' OpenGL ES 2.0') && r4d.why.endsWith(EN.last + ' Filament 1.82.0 · OpenGL ES') &&
    cancel.msg === before.msg && cancel.res === before.res && val.res >= 1 && /Another app is using the camera/.test(err.msg), { r4a, r4b, r4c, r4d, before, cancel, val, err });
  await H.ctx.close();
  // AF05
  const bad = [], ja = {};
  for (const lang of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    H = await page(browser, { lang, settings: { ar_filament: false } });
    await phone(H, PHONE);
    const s = await settings(H, true);
    const names = s.map((r) => r.name), subs = s.map((r) => r.sub);
    await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
    await H.page.evaluate(() => window.QalcAR.open()); await H.page.waitForSelector('.panel.open .ar-start', { timeout: 20000 }); await sleep(400);
    await send(H, { cancelled: true, drawn: 'filament' });
    const r = await techRow(H);
    const left = [];
    if (names.includes(EN.fil) || names.includes(EN.fps)) left.push('settings');
    if (subs.some((x) => /^Off: drawn with OpenGL ES 2\.0|^In the label in the corner of the AR screen/.test(x))) left.push('explanations');
    if (/Filament turned off in Settings|The last AR screen was drawn with/.test(r.why)) left.push('why: ' + r.why);
    if (!/Filament 1\.82\.0 · OpenGL ES/.test(r.why)) left.push('no drawn: ' + r.why);
    if (left.length) bad.push(lang + ': ' + left.join(', '));
    if (lang === 'ja') { ja.names = names.filter((n) => /^AR 計測/.test(n)); ja.why = r.why; }
    await H.ctx.close();
  }
  check('AF05', 'the 10 languages: ' + (bad.length ? bad.join(' / ') : 'nothing left in English') + '; Japanese: ' + (ja.names || []).join(' / ') + ' — ' + ja.why,
    bad.length === 0 && (ja.names || []).join('|') === 'AR 計測：カメラの映像を Filament で描く|AR 計測：1 秒あたりのコマ数（FPS）を表示' &&
    /設定（「AR 計測：カメラの映像を Filament で描く」）で Filament がオフになっています。最後の AR の画面は Filament 1\.82\.0 · OpenGL ES で描きました$/.test(ja.why || ''), { bad, ja });
  check('AF--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
