// QCalc 1.22.0 (the owner's choice of 12-05, 1): the natural display (fractions, roots and powers in boxes) on from the start for
// those who install QCalc now; settings saved before stay as they were; the first screen says where to turn it off
//   ND01 a new phone (nothing saved): the setting on (Settings › Input), the row above the keys of the natural display, decided once
//        (qalc.natural122)
//   ND02 the first screen: the line "To type on one line: Settings › Input › Natural display" (a touch area of 48 dp); a tap opens
//        Settings with that row in sight
//   ND03 turned off there: the line goes from the first screen; after the app is opened again it stays off
//   ND04 phones of earlier versions stay as they were: settings without the setting (1.19) → off, with it off (1.21) → off, with it
//        on → on, a history and no settings → off; no line on their first screen
//   ND05 a new user who has calculated (a history, still no settings saved): on after the app is opened again
//   ND06 with it on: an example of the first screen tapped works out; xʸ makes □^(□)-like boxes: 2, xʸ, 3, = gives 8; ÷ held, 1, ▶,
//        4, = gives 1/4 (= 0.25)
//   ND07 #n and the answers of the history: #1 × 2 works out from line 1; a tap on an answer puts it into the field
//   ND08 pasting: an expression pasted works out; rows pasted (1200, 850) bring the sheet of values pasted, as with it off
//   ND09 units: 5 km to m gives 5000 m; the → key of the row above the keys types " to "
//   ND10 a line of the history edited in place: the band, = puts the new line in its place
//   ND--  no page errors
// Usage: node test-natdef122.js <url> [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const J = LANG === 'ja';
const T = (en, ja) => (J ? ja : en);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

// o.settings: the settings saved before (undefined: none), o.hist: a history saved before
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: J ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript(([lang, o]) => {
    try {
      if (sessionStorage.getItem('nd')) return; sessionStorage.setItem('nd', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      if (o.settings) localStorage.setItem('qalc.settings', JSON.stringify(o.settings));
      if (o.hist) localStorage.setItem('qalc.history', JSON.stringify(o.hist));
    } catch (e) { }
  }, [LANG, o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  const H = { ctx, page };
  H.reload = async () => { await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700); };
  H.state = () => page.evaluate(() => {
    const s = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || 'null');
    const line = document.querySelector('#history .empty .empty-nat .linkish');
    const r = line && line.getBoundingClientRect();
    return { settings: s ? s.natural : null, mark: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.natural122')), row: !!document.querySelector('.toolbar.natural, #toolbar.natural, .natural'), line: line ? line.textContent : null, lineH: r ? Math.round(r.height) : 0 };
  });
  H.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  H.eq = async () => { await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); k.click(); }); await sleep(1500); };
  H.calc = async (e) => { await H.type(e); await sleep(400); await H.eq(); };
  H.hist = () => page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => ({ expr: h.expr, result: h.result })));
  H.field = () => page.evaluate(() => document.getElementById('expr').value);
  H.ac = () => page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === 'AC'); if (k) k.click(); });
  // a key of the keypad (the page it is on opened first), touched or held
  H.key = async (label, long) => {
    const ok = await page.evaluate(([label, long]) => {
      const find = () => Array.from(document.querySelectorAll('#keypad .key, .toolbar .key, #toolbar .key')).find((k) => k.textContent.trim() === label && k.getClientRects().length);
      let b = find();
      if (!b) {
        for (const t of ['tab-num', 'tab-fn']) { const tb = document.getElementById(t); if (tb) { tb.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2 })); tb.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2 })); tb.click(); } b = find(); if (b) break; }
      }
      if (!b) return false;
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 }));
      if (!long) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 }));
      return true;
    }, [label, long]);
    if (long) {
      await sleep(750);
      await page.evaluate((label) => { const b = Array.from(document.querySelectorAll('#keypad .key, .toolbar .key, #toolbar .key')).find((k) => k.textContent.trim() === label && k.getClientRects().length); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })); }, label);
    }
    await sleep(120);
    return ok;
  };
  H.toNum = async () => { await page.evaluate(() => { const tb = document.getElementById('tab-num'); if (tb) { tb.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2 })); tb.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2 })); tb.click(); } }); await sleep(150); };
  return H;
}
const settingNat = (page) => page.evaluate(() => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop();
  if (!p) return null;
  const rows = Array.from(p.querySelectorAll('.setting'));
  const row = rows.find((r) => /(Natural display|自然表示)/.test((r.querySelector('.lbl') || {}).textContent || ''));
  if (!row) return { panel: true, row: false };
  const r = row.getBoundingClientRect(), inp = row.querySelector('input[type=checkbox]');
  return { panel: true, row: true, checked: !!(inp && inp.checked), inSight: r.top >= 0 && r.bottom <= innerHeight, hl: row.classList.contains('setting-hl') };
});

(async () => {
  const browser = await chromium.launch();
  // ND01–ND03, ND05, ND06–ND10: a new phone
  {
    const H = await open(browser, {});
    const { page } = H;
    const s1 = await H.state();
    await page.evaluate(() => { const b = document.getElementById('menu-btn') || document.querySelector('[aria-label="Menu"], [aria-label="メニュー"]'); }); // (nothing: Settings is opened by the line below)
    check('ND01', 'a new phone: the natural display on, the row above the keys of the natural display, decided once (qalc.natural122 true)', s1.row && s1.mark === 'true' && s1.settings === null, s1);
    // (2.3.1, D-196: the last line of the first screen is the choice of Simple, Scientific and Conversion, tests/ui/test-firstminute231.js; the line that said where to turn this off is gone)
    check('ND02a', 'the first screen: no line about the natural display', !s1.line && await page.evaluate(() => !!document.querySelector('#history .empty > .first-modes:last-child')), s1);
    await page.evaluate(() => { document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="settings"]').click(); });
    await sleep(600);
    const n2 = await settingNat(page);
    check('ND02b', 'Settings has the row of the natural display, on', !!n2 && n2.row && n2.checked, n2);
    // ND03: off there
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const row = Array.from(p.querySelectorAll('.setting')).find((r) => /(Natural display|自然表示)/.test(r.textContent)); const i = row.querySelector('input[type=checkbox]'); i.click(); });
    await sleep(300);
    await page.evaluate(() => window.qalcBack()); await sleep(500);
    const s3 = await H.state();
    await H.reload();
    const s3b = await H.state();
    check('ND03', 'turned off: the line goes from the first screen, the row of the natural display goes; still off after the app is opened again', s3.line === null && !s3.row && s3.settings === false && s3b.line === null && !s3b.row && s3b.settings === false, { s3, s3b });
    await H.ctx.close();
  }
  {
    const H = await open(browser, {});
    const { page } = H;
    // ND06: an example of the first screen
    const ex = await page.evaluate(() => { const c = document.querySelector('#history .ex-chips .ex-chip:not(.ex-open)'); const t = c ? c.textContent : ''; if (c) c.click(); return t; });
    await sleep(600);
    if (!(await H.hist()).length) await H.eq();
    const h6 = await H.hist();
    check('ND06a', 'with it on: an example of the first screen (' + ex + ') tapped works out', h6.length === 1 && !!h6[0].result && !/rror|エラー/.test(h6[0].result), h6);
    await H.ac(); await H.toNum();
    await H.key('2'); await H.key('xʸ'); await H.key('3');
    const f6 = await H.field();
    await H.eq();
    const h6b = await H.hist();
    check('ND06b', '2, xʸ (a box), 3, =: 8', /\^\(?3\)?$/.test(f6) && h6b.length === 2 && h6b[1].result === '8', { f6, last: h6b[h6b.length - 1] });
    await H.ac(); await H.toNum();
    await H.key('÷', true); await H.key('1'); await H.key('▶'); await H.key('4');
    const f6c = await H.field();
    await H.eq();
    const h6c = await H.hist();
    check('ND06c', '÷ held (a fraction), 1, ▶, 4, =: 1/4 (0.25)', /\(1\)\s*\/\s*\(4\)/.test(f6c) && h6c.length === 3 && /^(1\/4|0[.,]25)$/.test(h6c[2].result.replace(/\s/g, '')), { f6c, last: h6c[2] });
    // ND05: opened again (a history, still no settings saved): on
    await H.reload();
    const s5 = await H.state();
    check('ND05', 'a new user with a history and no settings saved: still on after the app is opened again', s5.row && s5.mark === 'true' && s5.settings === null, s5);
    // ND07: #n and an answer tapped
    await H.calc('#2 × 2');
    const h7 = await H.hist();
    await H.ac();
    await page.evaluate(() => { const r = document.querySelectorAll('#history .h-item .h-res')[1]; r.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, clientX: 10, clientY: 10 })); r.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7, clientX: 10, clientY: 10 })); r.click(); });
    await sleep(500);
    const f7 = await H.field();
    check('ND07', '#2 × 2 works out from line 2 (16); a tap on the answer of line 2 puts it into the field', h7.length === 4 && h7[3].result === '16' && /8/.test(f7), { last: h7[3], f7 });
    // ND08: pasting
    await H.ac();
    await page.evaluate(() => document.getElementById('expr').focus());
    await page.keyboard.insertText('sqrt(16) + 1');
    await sleep(400);
    await H.eq();
    const h8 = await H.hist();
    await H.ac();
    const stopped = await page.evaluate(() => { const b = document.getElementById('expr'); b.focus(); const dt = new DataTransfer(); dt.setData('text/plain', '1200\n850'); return !b.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); });
    await sleep(600);
    const sh8 = await page.evaluate(() => ({ open: document.getElementById('sheet').classList.contains('open'), text: document.getElementById('sheet').innerText.slice(0, 200) }));
    await page.evaluate(() => window.qalcBack()); await sleep(400);
    check('ND08', 'an expression pasted works out (5); rows pasted bring the sheet of values pasted', h8.length === 5 && h8[4].result === '5' && stopped && sh8.open && /1200|1,200|1 200/.test(sh8.text), { last: h8[4], stopped, sh8 });
    // ND09: units
    await H.ac();
    await H.calc('5 km to m');
    const h9 = await H.hist();
    await H.ac(); await H.toNum();
    await H.key('5'); await H.key('→');
    const f9 = await H.field();
    check('ND09', '5 km to m: 5000 m; → of the row above the keys types " to "', h9.length === 6 && /^5[,.\s ]?000 m$/.test(h9[5].result) && / to $/.test(f9), { last: h9[5], f9 });
    await H.ac();
    // ND10: a line edited in place
    await page.evaluate(() => { const e = document.querySelectorAll('#history .h-item .h-expr')[1]; e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, clientX: 10, clientY: 10 })); e.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7, clientX: 10, clientY: 10 })); e.click(); });
    await sleep(700);
    const band = await page.evaluate(() => { const b = document.getElementById('hist-edit'); return !!b && !b.hidden; });
    await H.type('2^5'); await sleep(400); await H.eq();
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => /(Only this line|この行だけ)/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
    const h10 = await H.hist();
    check('ND10', 'a line edited in place: the band, = puts 2^5 = 32 in its place (6 lines as before)', band && h10.length === 6 && h10[1].result === '32', { band, h10 });
    await H.ctx.close();
  }
  // ND04: phones of earlier versions
  {
    const cases = [['1.19 (settings without it)', { settings: { angle: 'rad', precision: 15 } }, false], ['1.21 (it off)', { settings: { angle: 'rad', natural: false } }, false],
      ['1.21 (it on)', { settings: { angle: 'rad', natural: true } }, true], ['a history, no settings', { hist: [{ expr: '1 + 1', result: '2', base: 10, t: 1764300000000 }] }, false]];
    const got = [];
    for (const [name, o, want] of cases) {
      const H = await open(browser, o);
      const s = await H.state();
      if (o.hist) await H.page.evaluate(() => { localStorage.setItem('qalc.history', '[]'); });
      got.push({ name, want, row: s.row, line: s.line, mark: s.mark });
      await H.ctx.close();
    }
    check('ND04', 'earlier versions stay as they were: ' + got.map((g) => g.name + ' → ' + (g.want ? 'on' : 'off')).join(', ') + '; no line on their first screen',
      got.every((g) => g.row === g.want && g.mark === 'false') && got.every((g) => g.line === null), got);
  }
  check('ND--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
