// QCalc 2.2.1 (the owner's choice of 12-21 16:1x, G2 of handoff/growth-1221, D-088): degrees from the start for those who install QCalc
// now, and one line when a sine, cosine or tangent of an angle written in degrees is worked out in radians. In 28 days of Play Console
// (12-21), 48 phones opened QCalc and 4 still used it 7 days later; sin(30) in radians gave ≈ −0.988 with no word.
//   GA01 a new page of the tests (no ?newuser=1): radians as before (the tests of the other features are not changed); decided once
//        (qalc.angle221 false)
//   GA02 a new phone (?newuser=1, which stands for the app's first start in the tests): degrees (the RAD/DEG chip and Settings), decided
//        once (qalc.angle221 true); still degrees after the app is opened again
//   GA03 a phone with settings saved before (radians) and ?newuser=1: radians, as it was
//   GA04 a phone with a history and no settings saved and ?newuser=1: radians (someone who used QCalc before)
//   GA05 radians: sin(30) = → the line of the history has the note (radians, 30°)
//   GA06 radians: no note for sin(30°), sin(π/6), cos(1), tan(45 deg)
//   GA07 degrees: sin(30) = 1/2 (0.5), with no note
//   GA08 radians, the edges: cos(−45), tan(360) and sin(15) have the note; sin(14) and sin(361) do not
//   GA--  no page errors
// Usage: node test-growth221.js <url> [ja|en]      exit code 0 only when every item passed
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('en');
const J = LANG === 'ja';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
const unmark = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);

// o.settings: the settings saved before; o.hist: a history saved before; o.newuser: the app's first start
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: J ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript(([lang, o]) => {
    try {
      if (sessionStorage.getItem('ga')) return; sessionStorage.setItem('ga', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      if (o.settings) localStorage.setItem('qalc.settings', JSON.stringify(o.settings));
      if (o.hist) localStorage.setItem('qalc.history', JSON.stringify(o.hist));
    } catch (e) { }
  }, [LANG, o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all' + (o.newuser ? '&newuser=1' : ''));
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await ready(); await sleep(700);
  const H = { ctx, page };
  H.reload = async () => { await page.reload(); await ready(); await sleep(700); };
  H.state = () => page.evaluate((u) => {
    const get = (k) => { const t = localStorage.getItem(k); return t === null ? null : JSON.parse(((x) => (x && x.charCodeAt(0) === 1 ? x.slice(x.indexOf('\u0001', 2) + 1) : x))(t)); };
    const s = get('qalc.settings');
    return { chip: (document.querySelector('#chip-angle .chip-unit') || {}).textContent, angle: s ? s.angle : null, mark: get('qalc.angle221') };
  });
  // types an expression and presses =; the last line of the history (its result and notes)
  H.calc = async (expr) => {
    const n0 = await page.evaluate(() => { const t = localStorage.getItem('qalc.history'); return t ? JSON.parse(((x) => (x && x.charCodeAt(0) === 1 ? x.slice(x.indexOf('\u0001', 2) + 1) : x))(t)).length : 0; });
    await page.evaluate(() => { const f = document.getElementById('expr'); f.focus(); });
    await page.keyboard.press('Control+A'); await page.keyboard.press('Delete');
    await page.keyboard.type(expr, { delay: 15 });
    await sleep(500);
    await page.keyboard.press('Enter');
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history'); if (!t) return false; const a = JSON.parse(((x) => (x && x.charCodeAt(0) === 1 ? x.slice(x.indexOf('\u0001', 2) + 1) : x))(t)); return a.length > n0 && a[a.length - 1].result; }, n0, { timeout: 60000 });
    await sleep(300);
    return page.evaluate(() => { const a = JSON.parse(((x) => (x && x.charCodeAt(0) === 1 ? x.slice(x.indexOf('\u0001', 2) + 1) : x))(localStorage.getItem('qalc.history'))); const h = a[a.length - 1]; return { result: h.result, notes: (h.msgs || []).map((m) => m.text) }; });
  };
  return H;
}
const NOTE = J ? /ラジアン/ : /radians/;

(async () => {
  const browser = await chromium.launch();
  try {
    { const H = await open(browser, {}); const s = await H.state(); check('GA01', 'a new page of the tests: radians, decided once (false)', s.chip === 'RAD' && s.mark === false, s);
      const a = await H.calc('sin(30)');
      check('GA05', 'radians: sin(30) has the note', NOTE.test(a.notes.join(' ')) && /30°/.test(a.notes.join(' ')), a);
      const b = [await H.calc('sin(30°)'), await H.calc('sin(pi/6)'), await H.calc('cos(1)'), await H.calc('tan(45 deg)')];
      check('GA06', 'radians: no note for sin(30°), sin(π/6), cos(1), tan(45 deg)', b.every((x) => !NOTE.test(x.notes.join(' '))), b);
      const e1 = [await H.calc('cos(-45)'), await H.calc('tan(360)'), await H.calc('sin(15)')], e0 = [await H.calc('sin(14)'), await H.calc('sin(361)')];
      check('GA08', 'radians, the edges: cos(−45), tan(360), sin(15) noted; sin(14), sin(361) not', e1.every((x) => NOTE.test(x.notes.join(' '))) && e0.every((x) => !NOTE.test(x.notes.join(' '))), { e1, e0 });
      await H.ctx.close(); }
    { const H = await open(browser, { newuser: true }); const s1 = await H.state(); await H.reload(); const s2 = await H.state();
      check('GA02', 'a new phone: degrees, decided once (true), still degrees when opened again', s1.chip === 'DEG' && s1.mark === true && s2.chip === 'DEG' && s2.mark === true, [s1, s2]);
      const a = await H.calc('sin(30)');
      check('GA07', 'degrees: sin(30) = 1/2 with no note', /1\/2|0\.5/.test(a.result) && !NOTE.test(a.notes.join(' ')), a);
      await H.ctx.close(); }
    { const H = await open(browser, { newuser: true, settings: { angle: 'rad', precision: 15 } }); const s = await H.state();
      check('GA03', 'settings saved before (radians): radians', s.chip === 'RAD' && s.mark === false, s); await H.ctx.close(); }
    { const H = await open(browser, { newuser: true, hist: [{ n: 1, expr: '1+1', result: '2' }] }); const s = await H.state();
      check('GA04', 'a history and no settings: radians', s.chip === 'RAD' && s.mark === false, s); await H.ctx.close(); }
  } catch (e) { failed++; console.log('FAIL GA..  ' + String(e && e.stack || e).slice(0, 600)); }
  check('GA--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(JSON.stringify({ passed, failed, ok: failed === 0 && passed === 9 }));
  process.exitCode = failed === 0 && passed === 9 ? 0 : 1;
})();
