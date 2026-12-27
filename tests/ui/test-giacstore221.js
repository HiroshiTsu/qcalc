// RF-1 of the review of 12-21 (K2, handoff/plan/refactor-prevention-221.md): what the page sends to Giac does not store in Giac's
// session. "3 => k" is "3 ≥ k" for the engine but a store in Giac: sent with laplace (a function only Giac has), k stayed 3 in Giac, and
// laplace(k*t, t, s) was 3/s² afterwards, until Giac started again. GS01 the second answer has k; GS02 = after the first line still
// works out laplace(t, t, s) with Giac; GS-- no page errors.
// Usage: node tests/ui/test-giacstore221.js http://127.0.0.1:8787/   (the server with DEV_GIAC; NODE_PATH with playwright)
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', settings: {}, giac: true }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    if (!o.giac) {
      let dev;
      Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => { dev = v; delete v.giacSend; delete v.giacPresent; delete v.giacCancel; } });
    }
    try {
      if (sessionStorage.getItem('gc')) return; sessionStorage.setItem('gc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings)));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  // the preview (its answer or its words) once it has settled, then =: the new line (its answer and whether Giac worked it out), or the message
  const calc = async (e, wait) => {
    const n0 = (await hist()).length;
    await type(e);
    let pre = '', last = '', same = 0;
    for (let i = 0; i < 60; i++) {
      await sleep(200);
      pre = await page.evaluate(() => (document.getElementById('preview').innerText.trim() + ' | ' + ((document.getElementById('msg') || {}).textContent || '')).trim());
      // ((the review of 12-13, LOW-6) an empty preview is not settled until 4 s: the hint "Press = to calculate it with Giac" comes
      // 0.8 s after the typing, and on a slow machine (the engine and Giac under qemu) the empty preview was the same four times, so
      // = was pressed before it came (GC11 failed twice))
      const empty = pre.replace(/[\s|]/g, '') === '';
      same = pre === last && !/Calculating|計算中/.test(pre) && (!empty || i >= 20) ? same + 1 : 0; last = pre;
      if (same >= 4) break;
    }
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < (wait || 240); i++) {
      await sleep(250);
      const h = await hist();
      const msg = await page.evaluate(() => { const m = document.getElementById('msg'); return m && /error/.test(m.className) ? m.textContent : ''; });
      if (h.length > n0) {
        await sleep(400);
        const shown = await page.evaluate(() => { const it = document.querySelectorAll('#history .h-item'); const x = it[it.length - 1]; return x ? { giac: !!x.querySelector('.h-cas'), cas: (x.querySelector('.h-cas') || {}).textContent || '' } : {}; });
        const line = h[h.length - 1];
        // (kept: the words under the answer kept in the field, where "Calculated with Giac" shows at once)
        const kept = await page.evaluate(() => ((document.getElementById('msg') || {}).textContent || '').trim());
        return { line: String(line.result), giac: shown.giac, casText: shown.cas, cas: line.cas || null, pre, msg: '', kept };
      }
      if (msg && i > 8) return { line: null, msg, pre };
    }
    return { line: null, msg: 'no answer', pre };
  };
  return { ctx, page, calc, type, hist };
}

(async () => {
  const browser = await chromium.launch();
  const P = await open(browser);
  const a = await P.calc('laplace(t, t, s) + (3 => k)');
  const b = await P.calc('laplace(k*t, t, s)');
  check('GS00', 'the line with "3 => k" is not answered by Giac (no 1/s² + 3: the engine reads 3 ≥ k)', !(a.giac && /\+\s*3\b/.test(String(a.line))), a);
  check('GS01', 'laplace(k*t, t, s) after a line with "3 => k": k/s², not 3/s²', !!b.line && /k/.test(b.line) && !/(^|[^0-9.])3\s*\/\s*'?s/.test(b.line), b);
  const c = await P.calc('laplace(t, t, s)');
  check('GS02', 'laplace(t, t, s) is still worked out by Giac: 1/s²', !!c.line && /^1\s*\/\s*'?s'?²$/.test(c.line.trim()) && c.giac, c);
  await P.ctx.close();
  await browser.close();
  check('GS--', 'no page errors', errors.length === 0, errors);
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
