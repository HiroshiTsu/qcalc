// QCalc 2.1.0 (fix/date-tool, fix/lang-input, fix/loan-tiny, fix/stats-tolerance; the reviews of ChatGPT of 12-13): the shared parts of
// the tests test-datetool210.js, test-langinput210.js, test-loan210.js, test-statstol210.js and test-statprop210.js. Not a test by itself.
// The app's page on the test server (tests/server/dev_server.py, the engine under qemu): a language, a number format, a saved state;
// a tool opened from the list of Tools (its row data-tool), its boxes filled and its chips tapped as a person does, what it shows read.
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function counter() {
  const c = { passed: 0, failed: 0, errors: [] };
  c.check = (id, name, ok, detail) => { if (ok) c.passed++; else c.failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, ok ? 400 : 1600) : '')); };
  c.done = () => { console.log('\n' + c.passed + ' passed, ' + c.failed + ' failed'); process.exitCode = c.failed ? 1 : 0; };
  return c;
}
// o: { lang, numfmt ('dot', 'comma', 'space' or 'auto'), locale, w, h, dark, big (text 200 %), store: { key: value } (qalc.<key>) }
// ((2.2.1, K10) and tz: the time zone of the browser (timezoneId); fresh: a first use, nothing kept before but o.store (no language, no
// settings, none of the notes seen))
async function open(browser, BASE, C, o) {
  // ((K10) a first use keeps a number format the test asks for: its own data, not a default of these tests)
  if (o && o.fresh && o.numfmt) o = Object.assign({}, o, { store: Object.assign({}, o.store, { settings: Object.assign({}, (o.store || {}).settings, { numfmt: o.numfmt }) }) });
  o = Object.assign({ lang: 'en', numfmt: 'dot', w: 411, h: 891 }, o || {});
  const ctx = await browser.newContext({ viewport: { width: o.w, height: o.h }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light', timezoneId: o.tz || undefined });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('r210')) return; sessionStorage.setItem('r210', '1'); localStorage.clear();
      if (o.fresh) { for (const [k, v] of Object.entries(o.store || {})) localStorage.setItem('qalc.' + k, JSON.stringify(v)); return; }
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false, numfmt: o.numfmt }, o.dark ? { appearance: 'dark' } : {})));
      for (const [k, v] of Object.entries(o.store || {})) localStorage.setItem('qalc.' + k, JSON.stringify(v));
    } catch (e) { }
  }, o);
  if (o.big) await ctx.addInitScript(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important}'; document.addEventListener('DOMContentLoaded', () => document.head.append(st)); });
  if (o.before) await ctx.addInitScript(o.before); // (a function that runs in the page before its own scripts)
  const page = await ctx.newPage();
  page.on('pageerror', (e) => C.errors.push(o.stack ? String(e.stack).split('\n').slice(0, 5).join(' ') : e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(500);
  const H = { ctx, page };
  // a tool of the list of Tools (its id: 'date', 'loan', 'stats' …)
  H.tool = async (id) => {
    await page.evaluate(async (id) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); }
      window.qalcOpen('tools'); await wait(700);
      const row = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]');
      if (!row) throw new Error('no tool ' + id);
      row.click();
    }, id);
    await sleep(900);
  };
  // the boxes of a simple tool set ({ k: value }; a choice: its value), then what it shows
  H.fill = async (vals) => {
    await page.evaluate(async (vals) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      for (const [k, v] of Object.entries(vals || {})) {
        const row = P.querySelector('[data-k="' + k + '"]');
        if (!row) throw new Error('no box ' + k);
        const inp = row.querySelector('input, textarea');
        if (inp) { inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); }
        else { const b = row.querySelector('button[data-v="' + v + '"]'); if (!b) throw new Error('no choice ' + k + '=' + v); b.click(); }
        await wait(60);
      }
    }, vals);
    await sleep(450);
    return H.read();
  };
  // a chip of a box (the mini chips beside it), by its place
  H.chip = async (k, i) => {
    const t = await page.evaluate(([k, i]) => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = P.querySelectorAll('[data-k="' + k + '"] .tool-mini-chips button')[i || 0];
      if (!b) return null;
      b.click();
      return b.textContent;
    }, [k, i]);
    await sleep(450);
    return Object.assign(await H.read(), { chip: t });
  };
  // what a simple tool shows: its rows (name, small, value), the message, the boxes marked wrong, the table
  H.read = () => page.evaluate(() => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), t = (x) => (x ? x.textContent : '');
    const outs = P.querySelector('.tool-out');
    return {
      rows: outs && !outs.hidden ? Array.from(outs.querySelectorAll('.geo-row')).map((r) => ({ name: t((r.querySelector('.geo-name') || {}).firstChild), small: t(r.querySelector('.geo-name small')), value: t(r.querySelector('.geo-val')) })) : [],
      msg: Array.from(P.querySelectorAll('.geo-msg')).map(t).join(' ').trim(), bad: Array.from(P.querySelectorAll('[aria-invalid="true"]')).map((x) => (x.closest('[data-k]') || {}).dataset ? x.closest('[data-k]').dataset.k : '?'),
      table: Array.from(P.querySelectorAll('.tool-table tr')).map((r) => Array.from(r.cells).map(t)),
      boxes: Object.fromEntries(Array.from(P.querySelectorAll('[data-k]')).map((r) => [r.dataset.k, (r.querySelector('input, textarea') || {}).value]).filter((x) => x[1] !== undefined))
    };
  });
  // the input field of the calculator: an expression typed and the key = pressed; the line it added to the history (its expression and
  // result as saved, the result as shown) and the message under the field
  H.calc = async (expr) => {
    const hist = () => page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
    await page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); } });
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.classList.contains('eq') && (k.firstChild ? k.firstChild.textContent : '').trim() === '=').click());
    // (until the line is added or a message is shown: the engine under qemu may take seconds)
    let h = [];
    for (let i = 0; i < 40; i++) { await sleep(300); h = await hist(); if (h.length > n0 || (i > 3 && await page.evaluate(() => !!((document.getElementById('msg') || {}).textContent || '').trim()))) break; }
    await sleep(300);
    h = await hist();
    const line = h.length > n0 ? h[h.length - 1] : null;
    const shown = await page.evaluate(() => { const r = Array.from(document.querySelectorAll('#history .h-item .h-res')).pop(); return r ? r.textContent.replace(/[\s\u00a0\u202f]+/g, ' ').trim() : ''; });
    return { added: h.length - n0, expr: line ? line.expr : null, result: line ? line.result : null, shown: line ? shown : '', msg: await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '') };
  };
  // nothing wider than the screen in the panel on top (tables scroll in their own boxes)
  H.wide = () => page.evaluate(() => ({ W: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth }));
  return H;
}
// ((2.3.0, feature/mode-title-230) Simple, Functions or Convert ('easy', 'func', 'conv') chosen as a finger does: the button at the top left, then the list
async function keyMode(page, id) { await page.click('#mode-btn'); await page.waitForSelector('#sheet.open [data-key="mode-' + id + '"]'); await sleep(260); await page.click('#sheet.open [data-key="mode-' + id + '"]'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await sleep(260); }
// (the engine is there: its version stands in the menu)
const ready = (page, ms) => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: ms || 120000 });
// ((2.5.1, ES01) an act after which the app starts its page again: Replace of a data file, Reset, another language. The new page is waited
// for by its own load, asked for before the act, then its engine. Never a sleep: on a busy computer the page went 1 to 3 s after the tap,
// so what came next was read from the page that was going, or from one half there)
const reloads = async (page, act, ms) => { const l = page.waitForEvent('load', { timeout: ms || 120000 }), r = await Promise.all([l, act()]); await ready(page, ms); return r[1]; };
module.exports = { chromium, sleep, counter, open, keyMode, ready, reloads };
