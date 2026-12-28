// QCalc (fix/more-4c-231): the programmer's page (Bits) with expressions made at random: the band (HEX, DEC, OCT, BIN) in every width and sign, and the answer kept, as lines of JSON for prog-random.py,
// which works each out with Python's whole numbers. Not a test of the full run.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/prog-random.js [N] [seed] | python3 tests/ui/prog-random.py
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), N = Number(ARGS.opt('n', 150)), sleep = (ms) => new Promise((r) => setTimeout(r, ms)), errors = [];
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

let s = Number(ARGS.opt('seed', 1)) >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (l) => l[int(0, l.length - 1)];
// [typed, for Python]; every part of two in brackets
const whole = () => { const n = BigInt(int(0, 2 ** 31)) * (rnd() < 0.3 ? BigInt(int(1, 2 ** 30)) : 1n) >> BigInt(int(0, 30)), b = pick([10, 10, 16, 2, 8]), t = n.toString(b).toUpperCase(); return [{ 10: '', 16: '0x', 2: '0b', 8: '0o' }[b] + t, String(n)]; };
const expr = (d) => { if (!d) { const w = whole(); return rnd() < 0.15 ? ['(−' + w[0] + ')', '(-' + w[1] + ')'] : w; } const a = expr(d - 1), r = rnd(); if (r < 0.15) return ['~(' + a[0] + ')', '~(' + a[1] + ')']; if (r < 0.4) { const k = int(0, 20), o = pick(['<<', '>>']); return ['(' + a[0] + ' ' + o + ' ' + k + ')', '(' + a[1] + o + k + ')']; } const b = expr(int(0, d - 1)), [x, y] = pick([/* (as the keys write them) */ [' & ', '&'], [' | ', '|'], [' xor ', '^'], [' + ', '+'], [' − ', '-'], [' × ', '*']]); return ['(' + a[0] + x + b[0] + ')', '(' + a[1] + ' ' + y + ' ' + b[1] + ')']; };
(async () => {
  const browser = await chromium.launch(), H = await open(browser, { w: 411 }); await H.tab(); await H.type('1 + 1'); await sleep(2500); // (the engine is awake)
  for (let i = 0; i < N; i++) {
    const [t, py] = expr(int(0, 3)); if (rnd() < 0.3) await H.chip(1); if (rnd() < 0.3) await H.chip(2);
    await H.type(t.replace(/^\((.*)\)$/, (x, y) => { let d = 0; for (const c of y) { if (c === '(') d++; if (c === ')' && --d < 0) return x; } return y; })); await sleep(700); let was = '', b = null; for (let k = 0; k < 30; k++) { b = await H.band(); const n = JSON.stringify(b); if (n === was) break; was = n; await sleep(150); }
    const shown = await H.page.evaluate(() => { const p = document.querySelector('#preview'); return p ? p.innerText.replace(/\s+/g, ' ') : ''; });
    console.log(JSON.stringify({ t, py, b, shown }));
  }
  if (errors.length) console.log(JSON.stringify({ errors })); await browser.close();
})();
