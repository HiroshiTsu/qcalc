// QCalc 2.0.0 (group 3): the shared parts of the tests of the tools of modes (it-*.js): a page, a tool opened, a mode chosen, the fields
// filled (by their keys) and the answer read. Used by test-*200.js of group 3; not a test by itself.
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function counter() {
  const c = { passed: 0, failed: 0, errors: [] };
  c.check = (id, name, ok, detail) => { if (ok) c.passed++; else c.failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1600) : '')); };
  return c;
}
async function open(browser, BASE, C, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: o.h || 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('g3')) return; sessionStorage.setItem('g3', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false }, o.dark ? { appearance: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  if (o.big) await ctx.addInitScript(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important}'; document.addEventListener('DOMContentLoaded', () => document.head.append(st)); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => C.errors.push(e.message));
  await page.goto(BASE + (o.pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(400);
  const H = { ctx, page };
  H.openTool = async (id, state) => {
    await page.evaluate(([id, state]) => window.QalcLearn.it(id, state ? { state } : undefined), [id, state || null]);
    await page.waitForSelector('.panel.open .it-tool .it-form', { timeout: 20000 });
    await sleep(900);
  };
  // the mode chosen (its chip), then the answer waited for
  H.mode = async (k) => {
    await page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const c = p.querySelector('.it-modes [data-k="' + k + '"]'), s = p.querySelector('.it-mode-pick'); if (c) c.click(); else if (s) { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, k); // ((2.2.1, C) seven or more: one choice
    await page.waitForSelector('.panel.open .it-form[data-mode="' + k + '"]:not([hidden])', { timeout: 10000 });
    await sleep(700);
    return H.state();
  };
  // fields by their keys (a pick field: its value chosen); the answer of the visible form waited for
  H.set = async (v) => {
    await page.evaluate((v) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])');
      f._last = 'X'; f._err = 'X';
      let any = null;
      for (const k of Object.keys(v)) {
        const inp = f.querySelector('.it-in[data-k="' + k + '"]');
        if (inp) { inp.value = v[k]; any = inp; continue; }
        const chip = Array.from(f.querySelectorAll('.it-picks .chip')).find((c) => c.dataset.v === String(v[k]) && c.closest('.it-pickrow'));
        if (chip) { chip.click(); }
      }
      if (any) any.dispatchEvent(new Event('input', { bubbles: true }));
    }, v);
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])'); return f._last !== 'X' || f._err !== 'X'; }, null, { timeout: 15000 }).catch(() => { });
    await sleep(60);
    return H.state();
  };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])') || p;
    const t = (x) => (x ? x.textContent : '');
    return { ans: t(f.querySelector('.it-ans')), ansV: t(f.querySelector('.it-ans-v')), msg: t(f.querySelector('.it-msg')), err: f._err || '', notes: Array.from(f.querySelectorAll('.it-out .it-note')).map(t),
      steps: Array.from(f.querySelectorAll('.it-steps3 li')).map(t), rows: Array.from(f.querySelectorAll('.it-out .it-tbl tr')).map((r) => Array.from(r.cells).map(t)),
      mode: f.dataset ? f.dataset.mode : '', has: !!f._last && f._last !== 'X', last: f._last && f._last !== 'X' ? { answer: f._last.answer || '', copy: f._last.copy || '' } : null };
  });
  // nothing wider than the screen in the panel (the tables and the code scroll in their own boxes)
  H.wide = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, bad = [];
    for (const e of p.querySelectorAll('*')) {
      if (e.closest('.tbl-wrap, .it-tw, .it-code, .it-tm-tape, .it-dia, .it-scroll')) continue;
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > W + 1 || r.left < -1)) bad.push((e.className || e.tagName) + ':' + Math.round(r.left) + '–' + Math.round(r.right));
    }
    return { W, bad: bad.slice(0, 8), sw: document.documentElement.scrollWidth };
  });
  return H;
}
module.exports = { chromium, sleep, counter, open };
