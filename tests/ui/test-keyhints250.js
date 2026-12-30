// (2.5.0, D-242, K-9) The small letters above the keys (a theme) can be turned off in the settings.
//   KH01 on at first: with a theme the letters are there; without one, or on a low screen, they are not, whatever the switch says
//   KH02 off in the settings: gone at once, the keys as large as before and the room of the letters given to the history; on again: as before
//   KH03 off: holding a key does what it did (a/b, y z t, the card of Learn)       KH04 kept when the app is opened again, and in what "Save data" writes
//   KH05 settings that do not have it (an earlier version, a reset): on       KH06 the switch and its words in the 10 languages, nothing cut at 320 px       KH-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-keyhints250.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const C = counter('KH'), LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'], T0 = { angle: 'rad', skin: 'black' };
const SW = '.setting[data-key="key_hints"] input';
const ROW = '.setting[data-key="key_hints"]';
(async () => {
  const b = await chromium.launch();
  try {
    const start = (o) => open(b, BASE, C, Object.assign({ lang: 'en', w: 360, h: 780 }, o));
    const look = (p) => p.evaluate(() => { const k = Array.from(document.querySelectorAll('.grid .key')).filter((x) => x.offsetParent), q = k.map((x) => x.getBoundingClientRect()); return { n: document.querySelectorAll('.khint').length, keys: k.length, w: Math.round(q[0].width), h: Math.round(q[0].height), hist: document.getElementById('history').clientHeight }; });
    const settings = async (H) => { const p = H.page; await H.menu('settings'); await p.waitForSelector(ROW, { timeout: 20000 }); await sleep(500); await p.locator(ROW).scrollIntoViewIfNeeded(); };
    const g1 = []; for (const [o, want] of [[{ settings: T0 }, true], [{ settings: { angle: 'rad' } }, false], [{ settings: T0, h: 640 }, false], [{ settings: Object.assign({ key_hints: false }, T0) }, false]]) { const H = await start(o); const s = await look(H.page); g1.push([s.n, want]); await H.ctx.close(); }
    C.check('KH01', 'with a theme, on a screen high enough', g1.every(([n, w]) => (n > 0) === w), g1);
    const H = await start({ settings: T0 }), p = H.page, T = taps(H);
    const s0 = await look(p); await settings(H); await p.locator(ROW).tap(); await sleep(300); await p.evaluate(() => window.qalcBack()); await sleep(600); const s1 = await look(p);
    await settings(H); await p.locator(ROW).tap(); await sleep(300); await p.evaluate(() => window.qalcBack()); await sleep(600); const s2 = await look(p);
    C.check('KH02', 'off and on in the settings', s0.n > 0 && s1.n === 0 && s1.keys === s0.keys && s1.w === s0.w && s1.h === s0.h && s1.hist > s0.hist && JSON.stringify(s2) === JSON.stringify(s0), [s0, s1, s2]);
    await settings(H); await p.locator(ROW).tap(); await sleep(300); await p.evaluate(() => window.qalcBack()); await sleep(600);
    const hold = async (t) => { const [x, y] = await T.place(t); await p.mouse.move(x, y); await p.mouse.down(); await sleep(900); await p.mouse.up(); await sleep(500); };
    const seen = () => p.evaluate(() => [document.getElementById('expr').value, Array.from(document.querySelectorAll('.panel.open')).map((x) => x.textContent.slice(0, 40)).join()]);
    await hold('÷'); const h1 = await seen(); await T.key('AC'); await hold('√'); await sleep(1500); const h2 = await seen(); await p.evaluate(() => window.qalcBack()); await sleep(500);
    C.check('KH03', 'holding a key does what it did', h1[0].length > 0 && h1[0] !== '÷' && h2[1].length > 0, [h1, h2]);
    const kept = (await H.kept(['settings'])).settings; await p.reload(); await p.waitForSelector('.grid .key', { timeout: 60000 }); await sleep(1500); const s4 = await look(p);
    C.check('KH04', 'kept', kept.key_hints === false && s4.n === 0 && s4.hist === s1.hist, [kept.key_hints, s4]);
    await H.ctx.close();
    { const R = await start({ settings: { angle: 'rad', skin: 'black' } }), s = (await R.kept(['settings'])).settings; const v = await look(R.page); C.check('KH05', 'settings without it (an earlier version, or reset): on', v.n > 0 && s.key_hints !== false, [v.n, s.key_hints]); await R.ctx.close(); }
    const bad = [], names = new Set();
    for (const lang of ARGS.langs(LANGS)) {
      const L = await start({ lang, w: 320, h: 640, settings: T0 }); await settings(L);
      const r = await L.page.evaluate((q) => { const i = document.querySelector(q), row = i.closest('.setting'), R = row.getBoundingClientRect(), I = i.getBoundingClientRect(); return { text: row.innerText.trim(), cut: row.scrollWidth > row.clientWidth + 1 || I.right > innerWidth || R.left < 0, name: row.querySelector('.lbl').innerText.trim().length }; }, SW);
      if (r.cut || r.name < 20) bad.push([lang, r]); names.add(r.text); await L.ctx.close();
    }
    C.check('KH06', 'the switch in ' + names.size + ' languages', !bad.length && names.size === ARGS.langs(LANGS).length, bad);
    C.check('KH--', 'no page errors', !C.errors.length, C.errors);
  } finally { await b.close(); }
  console.log(`\n${C.passed} passed, ${C.failed} failed`); process.exit(C.failed ? 1 : 0);
})();
