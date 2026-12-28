// QCalc 2.0.0 (0-C, the review of 12-06): the bit operations
//   BI01 5.5 & 3 =: "AND, OR, XOR and the shifts work on whole numbers" under the field, no line (until then "= 5.5 & 3" without a word);
//        the same for 5.5 | 2, 5.5 xor 2, ~5.5 and 5.5 << 1 (the engine's own message of shift()); 5 & 3 = 1 as before
//   BI02 the band: −13 (signed): a tap on DEC copies "-13" (a program reads it), the band shows "−13"
//   BI03 (found by the monkey of the full suite f200d) a result in binary with its digits in groups and a power (0^x in base 2: the
//        engine writes 0000 0000^x) is shown as the engine wrote it, under the field and in the list, with the natural display on: not
//        drawn as the product 0000 · 0000^x (a space between digits is no multiplication)
//   BI--  no page errors
// Usage: node test-bits200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1000) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 360, height: 780 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('pg')) return; sessionStorage.setItem('pg', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en'));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ prog_keys: true }, o.dark ? { theme: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  const H = { ctx, page };
  const press = (sel, text) => page.evaluate(([sel, text]) => {
    const b = Array.from(document.querySelectorAll(sel)).find((k) => text === undefined || k.textContent.trim() === text);
    if (!b) return false;
    b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    return true;
  }, [sel, text]);
  H.tab = async () => { await press('#tab-prog'); await sleep(400); };
  H.keys = async (...ks) => { for (const k of ks) { await press('#grid .key', k); await sleep(110); } await sleep(900); };
  H.chip = async (i) => { await page.evaluate((i) => { const b = document.querySelectorAll('#progbar .prog-chip')[i]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, i); await sleep(500); };
  H.band = () => page.evaluate(() => {
    const p = document.getElementById('progbar');
    if (!p || p.hidden) return null;
    const v = {};
    for (const x of p.querySelectorAll('.pv')) v[x.querySelector('b').textContent] = x.querySelector('.pv-n').textContent;
    return { chips: Array.from(p.querySelectorAll('.prog-chip')).map((c) => c.textContent), v, note: (p.querySelector('.prog-note') || {}).textContent || '', on: (p.querySelector('.pv.on b') || {}).textContent };
  });
  H.field = () => page.evaluate(() => document.getElementById('expr').value);
  H.ac = () => press('#grid .key', 'AC');
  H.off = () => page.evaluate(() => Array.from(document.querySelectorAll('#grid .key.off')).map((k) => k.textContent.trim()));
  H.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  H.hist = () => page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.expr, h.result]));
  return H;
}

(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, {});
  const eq = async (e) => {
    const n0 = (await H.hist()).length;
    await H.type(e); await sleep(300);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 40 && (await H.hist()).length === n0 && !(await H.page.evaluate(() => document.getElementById('msg').textContent)); i++) await sleep(200); // (until it says something: 1.5 s was not enough on a busy computer)
    await sleep(300);
    const h = await H.hist();
    return { added: h.length - n0, last: h[h.length - 1], msg: await H.page.evaluate(() => document.getElementById('msg').textContent) };
  };
  const MSG = 'AND, OR, XOR and the shifts work on whole numbers';
  const got = {};
  for (const e of ['5.5 & 3', '5.5 | 2', '5.5 xor 2', '~5.5', '5.5 << 1']) got[e] = await eq(e);
  const ok5 = await eq('5 & 3');
  check('BI01', 'a bit operation on 5.5: "' + MSG + '", no line; 5 & 3 = 1', Object.values(got).every((g) => g.added === 0 && g.msg === MSG) && ok5.added === 1 && ok5.last[1] === '1', { got, ok5 });
  // BI02
  await H.page.evaluate(() => { window.__copied = []; if (!navigator.clipboard) Object.defineProperty(navigator, 'clipboard', { value: {} }); navigator.clipboard.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); }; });
  await H.tab();
  await eq('0 - 13');
  const band = await H.band();
  await H.page.evaluate(() => { const x = Array.from(document.querySelectorAll('#progbar .pv')).find((b) => /DEC/.test(b.querySelector('b').textContent)); x.click(); }); await sleep(400);
  const copied = await H.page.evaluate(() => window.__copied);
  check('BI02', '−13: the band shows "−13", DEC copies "-13"', !!band && band.v.DEC === '−13' && copied[0] === '-13', { band, copied });
  await H.ctx.close();
  // BI03
  const B = await open(browser, { settings: { base: 2, math_view: true } });
  const shown = async () => B.page.evaluate(() => {
    const t = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
    const items = Array.from(document.querySelectorAll('#history > .h-item'));
    return { pv: t(document.getElementById('preview')), math: !!document.querySelector('#preview .math, #history .h-res .math'), list: items.map((x) => t(x.querySelector('.h-res'))) };
  });
  const n0 = (await B.hist()).length;
  await B.type('0^x'); await sleep(300);
  await B.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  const h3 = await B.hist(), s3 = await shown();
  await B.type('1+1'); await sleep(300);
  await B.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  const s3b = await shown();
  const r3 = (h3[h3.length - 1] || [])[1] || '', flat = (x) => x.replace(/[\s=≈]/g, '');
  check('BI03', 'base 2, natural display: 0^x = "' + r3 + '" shown as "' + s3.pv + '" under the field and "' + (s3b.list[s3b.list.length - 2] || '') + '" in the list (not 0000 · 0000^x)',
    h3.length === n0 + 1 && /\d \d/.test(r3) && flat(s3.pv).endsWith(flat(r3)) && !/[·⋅×]/.test(s3.pv) && s3b.list.some((x) => flat(x) === flat(r3) && !/[·⋅×]/.test(x)), { h3, s3, s3b });
  await B.ctx.close();
  check('BI--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
