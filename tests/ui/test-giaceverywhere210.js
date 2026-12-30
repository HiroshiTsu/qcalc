// (2.1.0, LOW-5 of the review of 12-13; the owner's answer: "Giac everywhere") Giac where an expression is worked out other than with =:
// a line of the history edited in place, the lines below worked out again with it, a line worked out with other digits, the lines of the
// calculation notes. Up to now these asked the engine only: an integral to ∞ edited into a line was "the integral could not be found",
// eigenvalues in the notes were units multiplied.
//   GE01 2 + 3 edited in place into ∫₀^∞ sin x / x dx: π/2 ≈ 1.5707963…, "Calculated with Giac" under the line
//   GE02 that line edited back into 2 + 4: 6, without "Calculated with Giac" (until now it stayed, with Giac's old answer kept for #n)
//   GE03 the line below that goes on from it (ans × 2), worked out again: 2 + 3 edited into eigenvalues([[2,1],[1,2]]) and the line below
//        sum(ans) = 4 (Giac's [1 3])
//   GE04 the line of Giac worked out with 50 digits: π/2 to 50 digits (1.5707963267948966192313216916397514420985846996875…)
//   GE05 the calculation notes: ∫₀^∞ sin x / x dx = π/2 and eigenvalues([[2,1],[1,2]]) = [1 3], each with "Calculated with Giac";
//        2 + 3 = 5 without it
//   GE06 Japanese: 「Giac で計算」 in the notes
//   GE08 a line with units (3 m × 2 = 6 m) edited into 2 + 3: the units of its old answer not kept (they were, since 1.18.0)
//   GE07 without Giac (a build without it): ∫₀^∞ sin x / x dx in the notes says that the integral could not be found, as after = (it was
//        "= Si(x) + C", a wrong answer)
//   GE--  no page errors
// Usage: node tests/ui/test-giaceverywhere210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', notes: null, giac: true }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    // (a build without Giac, as test-giac210.js GC10: the test server's Giac not offered to the page)
    if (!o.giac) {
      let dev;
      Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => { dev = v; delete v.giacSend; delete v.giacPresent; delete v.giacCancel; } });
    }
    try {
      if (sessionStorage.getItem('ge')) return; sessionStorage.setItem('ge', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      if (o.notes) localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines: o.notes }], cur: 1 }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const lines = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => ({ expr: (x.querySelector('.h-expr') || {}).textContent || '', cas: (x.querySelector('.h-cas') || {}).textContent || '' })));
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const calc = async (e) => { const n0 = (await hist()).length; await type(e); await sleep(300); await key('='); for (let i = 0; i < 150 && (await hist()).length === n0; i++) await sleep(200); await sleep(500); await key('AC'); await sleep(300); };
  // line k (0 from the top) edited in place into e, and = (the sheet "work the lines below out again too" answered with all)
  const edit = async (k, e, wantResult) => {
    const ex = await page.$$('.h-expr');
    await ex[k].click(); await sleep(600);
    await type(e); await sleep(300); await key('=');
    for (let i = 0; i < 150; i++) {
      await sleep(200);
      const all = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Also the|下の/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
      if (all) await sleep(300);
      const h = await hist();
      if (h[k] && h[k].expr === e && (!wantResult || wantResult(h))) break;
    }
    await sleep(800);
  };
  return { ctx, page, hist, lines, calc, edit, type, key };
}
async function notes(P) {
  await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  for (let i = 0; i < 100; i++) {
    await sleep(300);
    const r = await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ text: l.querySelector('input').value, res: (l.querySelector('.note-res') || {}).textContent || '', cas: (l.querySelector('.note-cas') || {}).textContent || '' })));
    if (r.length && r.every((x) => !x.text.trim() || x.res)) return r;
  }
  return null;
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  await P.calc('2+3');
  await P.calc('17');
  // GE01
  await P.edit(0, 'integrate(sin(x)/x, 0, ∞)', (h) => /1\.5707963/.test(String(h[0].result)));
  let h = await P.hist(), L = await P.lines();
  check('GE01', '2 + 3 edited into ∫₀^∞ sin x / x dx: ' + h[0].result + ' (' + L[0].cas + ')', /^π\s*\/\s*2 ≈ 1\.5707963/.test(String(h[0].result)) && L[0].cas === 'Calculated with Giac' && !!h[0].cas, { h0: h[0], l0: L[0] });
  // GE04
  await P.page.evaluate(() => { const m = document.querySelectorAll('#history .h-item')[0].querySelector('.h-more'); const b = m.getBoundingClientRect(); const ev = (t) => m.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); m.click(); });
  await sleep(500);
  for (const k of ['others', 'digits']) { await P.page.evaluate((k) => document.querySelector('#sheet.open button[data-key="' + k + '"]').click(), k); await sleep(200); } // (2.4.0, K-2: behind "Others")
  await sleep(500);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).find((b) => /^50 digits$/.test(b.textContent.trim())).click());
  let sheetText = '';
  for (let i = 0; i < 100 && !/digits:/.test(sheetText); i++) { await sleep(200); sheetText = await P.page.evaluate(() => (document.querySelector('#sheet.open .stitle') || {}).textContent || ''); }
  const d50 = sheetText.replace(/[^\d.]/g, '').replace(/^50/, '');
  check('GE04', 'the line of Giac with 50 digits: ' + sheetText.replace(/\s+/g, ' ').slice(0, 120), /1\.57079632679489661923132169163975144209858469968/.test(d50), sheetText);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).find((b) => /Cancel/.test(b.textContent)).click());
  await sleep(400);
  // GE02
  await P.edit(0, '2+4', (h) => String(h[0].result) === '6');
  h = await P.hist(); L = await P.lines();
  check('GE02', 'edited back into 2 + 4: ' + h[0].result + ', "' + L[0].cas + '"', String(h[0].result) === '6' && !L[0].cas && !h[0].cas, { h0: h[0], l0: L[0] });
  await P.ctx.close();
  // GE03
  P = await open(browser);
  await P.calc('2+3');
  await P.calc('total(ans)');
  await P.edit(0, 'eigenvalues([[2,1],[1,2]])', (h) => /\[1\s+3\]/.test(String(h[0].result)) && String(h[1].result) === '4');
  h = await P.hist(); L = await P.lines();
  check('GE03', 'the line edited into eigenvalues: ' + h[0].result + ' (' + L[0].cas + '); the line below total(ans) = ' + h[1].result, /^\[1\s+3\]$/.test(String(h[0].result)) && L[0].cas === 'Calculated with Giac' && String(h[1].result) === '4', { h });
  await P.ctx.close();
  // GE08
  P = await open(browser);
  await P.calc('3 m × 2');
  const u0 = (await P.hist())[0];
  await P.edit(0, '2+3', (h) => String(h[0].result) === '5');
  const u1 = (await P.hist())[0];
  check('GE08', 'a line with units (' + u0.result + ', units ' + JSON.stringify(u0.units) + ') edited into 2 + 3: ' + u1.result + ', units ' + JSON.stringify(u1.units), !!u0.units && String(u1.result) === '5' && !u1.units, { u0, u1 });
  await P.ctx.close();
  // GE05
  P = await open(browser, { notes: ['integrate(sin(x)/x, 0, ∞)', 'eigenvalues([[2,1],[1,2]])', '2+3'] });
  let N = await notes(P);
  // (the results as the notes show them: "= " and the digits in groups, 1.570 796 3…)
  const plain = (t) => String(t || '').replace(/[\s\u202f\u2009]/g, '');
  check('GE05', 'the notes: ' + JSON.stringify(N), !!N && /π\/2≈1\.5707963/.test(plain(N[0].res)) && N[0].cas === 'Calculated with Giac' && /\[13\]/.test(plain(N[1].res)) && N[1].cas === 'Calculated with Giac' && plain(N[2].res) === '=5' && !N[2].cas, N);
  await P.ctx.close();
  // GE06
  P = await open(browser, { lang: 'ja', notes: ['eigenvalues([[2,1],[1,2]])'] });
  N = await notes(P);
  check('GE06', '日本語：' + JSON.stringify(N), !!N && /\[13\]/.test(plain(N[0].res)) && N[0].cas === 'Giac で計算', N);
  await P.ctx.close();
  // GE07
  P = await open(browser, { giac: false, notes: ['integrate(sin(x)/x, 0, ∞)', '2+3'] });
  N = await notes(P);
  check('GE07', 'without Giac, the notes: ' + JSON.stringify(N), !!N && /the integral could not be found/.test(N[0].res) && !/Si\(x\)/.test(N[0].res) && plain(N[1].res) === '=5', N);
  await P.ctx.close();
  check('GE--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
