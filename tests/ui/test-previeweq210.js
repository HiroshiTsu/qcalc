// (2.1.0, fix/preview-after-eq, the reviewer's of 12-13) The preview under the field and = in degrees, after fix/cas-wrong (Giac works in
// radians: in degrees or gradians an expression with sin, cos … is not given to it):
//   PE01 = pressed while the preview is still being worked out (its reply held back 2.5 s here, as with a slow engine: under qemu it took
//        that long by itself), in degrees, laplace(sin(t), t, s): = says at once "the symbolic calculations (Giac) work in radians", and
//        the preview's reply that comes after it is not shown. Until then it replaced the message ("≈ 5.12… × sin(1 t) × pGy·s·rad·m²…",
//        "Did you mean replace?"), and test-caswrong210 CW03 and CW04 found no answer under qemu
//   PE02 the preview alone in degrees, laplace(sin(t), t, s): the same message as =, not the engine's reading of laplace as units
//   PE03 in radians as before: the preview says "Press = to calculate it with Giac", = gives 1 / (s² + 1)
//   PE04 in degrees, an integral the engine works out itself (∫₀⁹⁰ sin x dx = 180/π): its preview shown as before, not the message
//   PE05 after an =, a new expression is previewed as before (the number of = does not hold back the previews asked after it)
//   PE06 PE02's message in Japanese and German
//   PE--  no page errors
// Usage: node tests/ui/test-previeweq210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en' }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  // (o.slow: the preview's requests to the engine, calc with timeout 1500 and no store, held back that many ms)
  if (o.slow) {
    await ctx.route('**/__dev/send?**', async (route) => {
      const q = route.request();
      let b = null;
      try { b = JSON.parse(q.postData() || ''); } catch (e) { }
      if (b && b.cmd === 'calc' && b.timeout === 1500 && !b.store) await sleep(o.slow);
      return route.continue();
    });
  }
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('pe')) return; sessionStorage.setItem('pe', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings || {})));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const type = async (e) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); };
  const state = () => page.evaluate(() => { const m = document.getElementById('msg'), p = document.getElementById('preview'); return { msg: m.textContent, error: /error/.test(m.className), preview: p.textContent }; });
  // the state under the field once it has not changed for 2 s (and is not "Calculating"), within ms
  const settled = async (ms) => {
    let last = '', same = 0, s = null;
    const end = Date.now() + ms;
    while (Date.now() < end) {
      await sleep(250);
      s = await state();
      const k = JSON.stringify(s);
      same = k === last && !/Calculating|計算中|Berechn/.test(s.preview) ? same + 1 : 0; last = k;
      if (same >= 8) break;
    }
    return s;
  };
  return { ctx, page, hist, key, type, state, settled };
}

(async () => {
  const browser = await chromium.launch();
  const ANGLE = /^Could not calculate: the symbolic calculations \(Giac\) work in radians; set the angle to radians$/;
  const LAP = 'laplace(sin(t), t, s)';
  // PE01
  let P = await open(browser, { settings: { angle: 'deg' }, slow: 2500 });
  let n0 = (await P.hist()).length;
  await P.type(LAP); await sleep(400); await P.key('=');
  await sleep(500);
  const atOnce = await P.state();
  await sleep(4000); // (the preview's reply came meanwhile)
  const after = await P.settled(20000), n1 = (await P.hist()).length;
  check('PE01', '= during the preview, degrees: at once "' + atOnce.msg + '"; after the preview\'s reply "' + after.msg + '" (error: ' + after.error + '), preview "' + after.preview.slice(0, 40) + '", lines ' + (n1 - n0),
    ANGLE.test(atOnce.msg) && atOnce.error && ANGLE.test(after.msg) && after.error && !/[≈=]/.test(after.preview) && !/pGy/.test(after.preview) && n1 === n0, { atOnce, after });
  await P.ctx.close();
  // PE02
  P = await open(browser, { settings: { angle: 'deg' } });
  await P.type(LAP);
  const pv = await P.settled(60000);
  check('PE02', 'the preview in degrees: "' + pv.msg + '", preview "' + pv.preview.slice(0, 40) + '"', ANGLE.test(pv.msg) && !/pGy|≈/.test(pv.preview) && !/replace/.test(pv.msg), pv);
  // PE04 (the same page)
  await P.key('AC'); await sleep(300);
  await P.type('integrate(sin(x), 0, 90)');
  const pi = await P.settled(60000);
  check('PE04', 'the engine\'s own integral in degrees: preview "' + pi.preview + '", message "' + pi.msg + '"', /57[.,]29/.test(pi.preview) && !ANGLE.test(pi.msg), pi);
  await P.ctx.close();
  // PE03
  P = await open(browser);
  await P.type(LAP);
  const pr = await P.settled(60000);
  n0 = (await P.hist()).length;
  await P.key('=');
  let line = null;
  for (let i = 0; i < 300 && !line; i++) { await sleep(200); const h = (await P.hist()).slice(n0); if (h.length) line = h[h.length - 1]; }
  check('PE03', 'radians: preview "' + pr.msg + '"; = ' + (line && line.result), /^Press = to calculate it with Giac/.test(pr.msg) && !!line && /^1 \/ \('?s'?² \+ 1\)$/.test(String(line.result)), { pr, line });
  // PE05 (the same page)
  await P.key('AC'); await sleep(300);
  n0 = (await P.hist()).length;
  await P.type('2+3'); await sleep(1500); await P.key('=');
  for (let i = 0; i < 100; i++) { await sleep(200); if ((await P.hist()).length > n0) break; }
  const l5 = (await P.hist()).slice(n0).pop();
  await sleep(500);
  await P.type('4*5');
  const p20 = await P.settled(30000);
  check('PE05', 'after = (2 + 3 = ' + (l5 && l5.result) + '), 4 × 5 previewed: "' + p20.preview + '"', !!l5 && String(l5.result) === '5' && /20/.test(p20.preview), { l5, p20 });
  await P.ctx.close();
  // PE06
  const say = {};
  for (const lang of ['ja', 'de']) { P = await open(browser, { lang, settings: { angle: 'deg' } }); await P.type(LAP); say[lang] = (await P.settled(60000)).msg; await P.ctx.close(); }
  check('PE06', 'ja: ' + say.ja + ' | de: ' + say.de, say.ja === '計算できませんでした（記号計算（Giac）はラジアンで計算します。角度をラジアンにしてください）' &&
    say.de === 'Nicht berechenbar: das symbolische Rechnen (Giac) rechnet im Bogenmaß; den Winkel auf Bogenmaß stellen', say);
  check('PE--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
