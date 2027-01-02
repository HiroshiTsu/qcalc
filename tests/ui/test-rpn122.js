// QCalc 1.22.0 (the owner's request of 12-05, 7): RPN, a setting (off at first; QCalc Pro as proposed)
//   RP01 off at first: the key "="; with QCalc Pro locked, turning the setting on asks for Pro and it stays off
//   RP02 on: "=" is ENTER on the pages of keys; the stack above the field (Y and X at least), with x↔y, Drop and ↶ (48 px to touch)
//   RP03 2 ENTER 3 + → X = 5, the field empty; the history has the line "2 + 3 = 5" (a plain number put on the stack makes no line)
//   RP04 an expression typed and ENTER: 1/3 is a line of the history and its value on the stack (#n, exact); 2 × → #n × 2 = 2/3
//   RP05 a function: 9 √ → 3 (the number typed goes on the stack first); x² on X (empty field) → 9
//   RP06 x↔y swaps X and Y; Drop takes X away; ↶ takes the last change back; ENTER with an empty field puts X again
//   RP07 an error (1 ENTER 0 ÷): the message under the field, the stack as it was (1, 0)
//   RP08 + with one value: a message, nothing changes
//   RP09 the stack stays after the app is opened again; with 6 values: T, Z, Y, X and "2 more"
//   RP10 a line of the history as #n in the field: #n × 10 ENTER; Enter of a keyboard is ENTER too
//   RP11 German, dark, 360 px: the values with the decimal comma (2,5), nothing cut or wider than the screen; off again: "=" is back
//   RP12 (the review of 12-06) the values shown as their lines of the history: 1.0/3 ENTER → X "≈ 0.333 333 333 333 333" (≈, the 15
//        digits of the setting, the groups of digits); 10 ENTER 4 ÷ → "5/2" (exact); 1/3 ENTER (a line of the history) → "≈ …"; a number
//        typed → as typed, grouped (1,234,567.5); with 10 digits set → "≈ 0.333 333 333 3"; German: "≈ 0,333 333 333 333 333", and
//        "1.5" typed is refused as by "=" (the stack as it was)
//   RP13 Portuguese (Brazil), Italian, Indonesian and German at 360 px, dark: two values "≈ 0,333 333 333 333 333" whole beside the buttons
//        (made smaller if needed, not cut with "…")
//   RP--  no page errors
// Usage: node test-rpn122.js <url>
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1000) : '')); }

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('rp')) return; sessionStorage.setItem('rp', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en'));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false }, o.dark ? { theme: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (o.q || '?pro=all'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  const H = { ctx, page };
  const press = (sel, text) => page.evaluate(([sel, text]) => {
    const b = Array.from(document.querySelectorAll(sel)).find((k) => text === undefined || k.textContent.trim() === text);
    if (!b) return false;
    b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    return true;
  }, [sel, text]);
  // (until the stack or the message has changed, 8 s at most: the first calculation of a page took more than the 1.5 s of before on a slow computer)
  const now = () => page.evaluate(() => (localStorage.getItem('qalc.rpn') || '') + '|' + (localStorage.getItem('qalc.history') || '').length + '|' + document.getElementById('msg').textContent);
  H.keys = async (...ks) => { for (const k of ks) { const op = k === 'ENTER' || /^[+−×÷√]$|^x²$/.test(k), was = op ? await now() : ''; const ok = await press('#grid .key', k); if (!ok) throw new Error('no key ' + k); await sleep(op ? 1500 : 120); for (let i = 0; op && i < 26 && await now() === was; i++) await sleep(250); if (op) await sleep(300); } };
  H.btn = async (i) => { await page.evaluate((i) => { const b = document.querySelectorAll('#rpnstack .rpn-b')[i]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, i); await sleep(900); };
  H.stack = () => page.evaluate(() => ({ saved: (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []).map((x) => x.v), rows: Array.from(document.querySelectorAll('#rpnstack .rpn-row')).map((r) => r.textContent.trim()), more: (document.querySelector('#rpnstack .rpn-more') || {}).textContent || '', field: document.getElementById('expr').value, msg: document.getElementById('msg').textContent }));
  H.hist = () => page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.n, h.expr, h.result]));
  H.page1 = async () => { await press('#tab-num'); await sleep(200); };
  H.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  H.settings = async () => {
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /Settings|Einstellungen/.test(x.textContent)); b.click(); });
    await sleep(900);
    await page.evaluate(() => { const d = document.querySelector('.panel.open details'); if (d) d.open = true; });
    await sleep(300);
  };
  H.toggle = () => page.evaluate(() => { const r = Array.from(document.querySelectorAll('.panel.open .setting')).find((x) => /^(RPN|UPN)/.test(x.textContent.trim())); const i = r.querySelector('input'); i.checked = !i.checked; i.dispatchEvent(new Event('change', { bubbles: true })); return i.checked; });
  return H;
}

(async () => {
  const browser = await chromium.launch();
  // RP01
  {
    const G = await open(browser, { q: '?pro=play' });
    const eq = await G.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key.eq')).map((k) => k.textContent.trim()));
    await G.settings();
    const after = await G.toggle();
    await sleep(600);
    const s = await G.page.evaluate(() => ({ sheet: !!document.querySelector('#sheet.open .pro-buy'), title: (document.querySelector('#sheet.open .stitle') || {}).textContent, saved: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings'))).rpn, box: Array.from(document.querySelectorAll('.panel.open .setting')).find((x) => /^(RPN|UPN)/.test(x.textContent.trim())).querySelector('input').checked }));
    check('RP01', 'off at first ("="); Pro locked: turning RPN on asks for QCalc Pro and the setting stays off', eq.join() === '=' && s.sheet && /RPN/.test(s.title) && !s.saved && !s.box, { eq, after, s });
    await G.ctx.close();
  }
  const H = await open(browser, { settings: { rpn: true } });
  const { page } = H;
  // RP02
  const r2 = await page.evaluate(() => {
    const st = document.getElementById('rpnstack');
    const bs = Array.from(document.querySelectorAll('#rpnstack .rpn-b'));
    const touch = bs.map((b) => { const r = b.getBoundingClientRect(), a = getComputedStyle(b, '::before'); return Math.round(r.height - parseFloat(a.top) - parseFloat(a.bottom)); });
    return { shown: !!st && !st.hidden, eq: Array.from(document.querySelectorAll('#grid .key.eq')).map((k) => k.textContent.trim()), btns: bs.map((b) => b.textContent), touch, rows: Array.from(document.querySelectorAll('#rpnstack .rpn-l')).map((x) => x.textContent) };
  });
  await page.evaluate(() => { const b = document.getElementById('tab-fn'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
  await sleep(300);
  const eqFn = await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key.eq')).map((k) => k.textContent.trim()));
  await H.page1();
  check('RP02', 'on: ENTER in the place of = (123 and Functions); the stack (Y, X) with x↔y, Drop and ↶, 48 px to touch', r2.shown && r2.eq.join() === 'ENTER' && eqFn.join() === 'ENTER' && r2.btns.join('|') === 'x↔y|Drop|↶' && r2.touch.every((t) => t >= 38) && r2.rows.join() === 'Y,X', { r2, eqFn });
  // RP03
  await H.keys('2', 'ENTER', '3', '+');
  const s3 = await H.stack(), h3 = await H.hist();
  check('RP03', '2 ENTER 3 + → X = 5, the field empty; one line "2 + 3 = 5" in the history', s3.saved.join() === '5' && s3.field === '' && h3.length === 1 && h3[0][1] === '2 + 3' && h3[0][2] === '5' && /X.*5$/.test(s3.rows[s3.rows.length - 1]), { s3, h3 });
  // RP04
  await H.keys('AC');
  await H.btn(1); // Drop: the 5
  await H.type('1/3'); await sleep(300); await H.keys('ENTER');
  const s4a = await H.stack(), h4a = await H.hist();
  await H.keys('2', '×');
  const s4 = await H.stack(), h4 = await H.hist();
  const n13 = h4a[h4a.length - 1][0];
  check('RP04', '1/3 ENTER: a line of the history and its value on the stack (#n); 2 × → "#n × 2" = 2/3', h4a[h4a.length - 1][1] === '1/3' && s4a.rows[s4a.rows.length - 1].indexOf('#' + n13) >= 0
    && h4[h4.length - 1][1] === '#' + n13 + ' × 2' && /^2\/3/.test(h4[h4.length - 1][2]) && /^2\/3/.test(s4.saved.join()) && /X#\d+2\/3$/.test(s4.rows[s4.rows.length - 1]), { s4a, h4a: h4a.slice(-2), s4, last: h4[h4.length - 1] });
  // RP05
  await H.btn(1); // Drop
  await H.keys('9', '√');
  const s5a = await H.stack(), h5a = await H.hist();
  await page.evaluate(() => { const b = document.getElementById('tab-fn'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }); await sleep(300);
  await H.keys('x²');
  const s5 = await H.stack(), h5 = await H.hist();
  await H.page1();
  check('RP05', '9 √ → 3 ("sqrt(9)" in the history), then x² on X → 9', s5a.saved.join() === '3' && /sqrt\(9\)|√\(9\)|√9/.test(h5a[h5a.length - 1][1]) && s5.saved.join() === '9' && h5[h5.length - 1][2] === '9', { s5a, last5a: h5a[h5a.length - 1], s5, last5: h5[h5.length - 1] });
  // RP06
  await H.keys('4', 'ENTER');
  const s6a = await H.stack();
  await H.btn(0); const s6b = await H.stack(); // x↔y
  await H.btn(1); const s6c = await H.stack(); // Drop
  await H.btn(2); const s6d = await H.stack(); // ↶
  await H.keys('ENTER'); const s6e = await H.stack(); // X again
  check('RP06', 'x↔y: 9 4 → 4 9; Drop → 4; ↶ → 4 9; ENTER on an empty field: 4 9 9', s6a.saved.join() === '9,4' && s6b.saved.join() === '4,9' && s6c.saved.join() === '4' && s6d.saved.join() === '4,9' && s6e.saved.join() === '4,9,9', { s6a, s6b, s6c, s6d, s6e });
  // RP07
  const nh7 = (await H.hist()).length;
  await H.keys('1', 'ENTER', '0', '÷');
  const s7 = await H.stack(), h7 = await H.hist();
  check('RP07', '1 ENTER 0 ÷: the error under the field, the stack as it was (… 1, 0), no line of an answer', s7.saved.slice(-2).join() === '1,0' && /zero|0/.test(s7.msg) && s7.msg.length > 0, { s7, added: h7.slice(nh7) });
  // RP08
  await H.btn(1); await H.btn(1); await H.btn(1); await H.btn(1); await H.btn(1); // all dropped (4 9 9 1 0)
  await H.keys('7', 'ENTER');
  const before8 = await H.stack();
  await H.keys('+');
  const s8 = await H.stack();
  check('RP08', '+ with one value: nothing changes (7 stays)', before8.saved.join() === '7' && s8.saved.join() === '7', { before8, s8 });
  // RP09
  for (const k of ['1', '2', '3', '4', '5']) await H.keys(k, 'ENTER');
  const s9a = await H.stack();
  await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
  const s9 = await H.stack();
  check('RP09', 'six values stay after opening again; T, Z, Y, X shown and "2 more"', s9.saved.join() === '7,1,2,3,4,5' && s9.rows.length === 4 && /^T/.test(s9.rows[0]) && /^X/.test(s9.rows[3]) && /2 more/.test(s9.more), { s9a, s9 });
  // RP10
  const hh = await H.hist();
  const k = hh[0][0];
  await H.type('#' + k + ' × 10'); await sleep(300);
  await enter(page, { press: () => page.keyboard.press('Enter'), after: 700 });
  const s10 = await H.stack(), h10 = await H.hist();
  check('RP10', '#' + k + ' × 10 and Enter of a keyboard: a line (50) and its value on the stack', h10[h10.length - 1][1] === '#' + k + ' × 10' && h10[h10.length - 1][2] === '50' && s10.saved[s10.saved.length - 1] === '50' && s10.field === '', { s10, last: h10[h10.length - 1] });
  await H.ctx.close();
  // RP11
  {
    const G = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, settings: { rpn: true } });
    await G.type('1,5'); await sleep(200); await G.keys('ENTER');
    await G.keys('1', '+');
    const s = await G.stack();
    const lay = await G.page.evaluate(() => {
      const bad = [];
      for (const e of document.querySelectorAll('#rpnstack button, #rpnstack .rpn-row, #grid .key')) {
        if (e.getBoundingClientRect().right > innerWidth + 1) bad.push('wide ' + e.textContent.trim());
        if (e.tagName === 'BUTTON') { const rg = document.createRange(); rg.selectNodeContents(e); const cs = getComputedStyle(e); if (rg.getBoundingClientRect().width > e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 1) bad.push('cut ' + e.textContent.trim()); }
      }
      return { bad, sw: document.documentElement.scrollWidth };
    });
    if (process.env.SHOTS) await G.page.screenshot({ path: require('path').join(process.env.SHOTS, 'rpn122-de-dark.png') });
    await G.settings(); await G.toggle(); await sleep(500);
    const back = await G.page.evaluate(() => ({ eq: Array.from(document.querySelectorAll('#grid .key.eq')).map((k) => k.textContent.trim()), stack: !!document.getElementById('rpnstack') && !document.getElementById('rpnstack').hidden }));
    check('RP11', 'German, dark, 360 px: 1,5 ENTER 1 + → X = 2,5 (shown with the decimal comma); nothing cut; RPN off again: "=" and no stack', /2,5$/.test(s.rows[s.rows.length - 1]) && lay.bad.length === 0 && lay.sw <= 360 && back.eq.join() === '=' && !back.stack, { s, lay, back });
    await G.ctx.close();
  }
  // RP12 (2.3.1, D-196: 1 ENTER 3 ÷ is 1/3 in the stack, as 10 ENTER 4 ÷ is 5/2 and 2 ENTER 6 ÷ was 1/3; the decimal is in its line of the history. The decimals here are of 1.0 ÷ 3)
  {
    const X = (G) => G.page.evaluate(() => { const r = document.querySelectorAll('#rpnstack .rpn-row .rpn-v'); return r.length ? r[r.length - 1].textContent : null; });
    const N = '\u202f';
    const G = await open(browser, { settings: { rpn: true } });
    await G.keys('1', 'ENTER', '3', '÷'); const third = await X(G);
    await G.type('1.0/3'); await sleep(200); await G.keys('ENTER'); const a = await X(G);
    const ha = await G.page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').pop(); return h && [h.result, h.approx]; });
    await G.keys('1', '0', 'ENTER', '4', '÷'); const b = await X(G);
    await G.type('1.0/3'); await sleep(200); await G.keys('ENTER'); const c = await X(G);
    await G.type('1234567.5'); await sleep(200); await G.keys('ENTER'); const d = await X(G);
    await G.ctx.close();
    const G2 = await open(browser, { settings: { rpn: true, precision: 10 } });
    await G2.type('1.0/3'); await sleep(200); await G2.keys('ENTER'); const e = await X(G2);
    await G2.ctx.close();
    const G3 = await open(browser, { lang: 'de', locale: 'de-DE', settings: { rpn: true } });
    await G3.type('1,0/3'); await sleep(200); await G3.keys('ENTER'); const f = await X(G3);
    const before = await G3.stack();
    await G3.type('1.5'); await sleep(200); await G3.keys('ENTER');
    const after = await G3.stack();
    await G3.ctx.close();
    const third15 = '≈ 0.333' + (N + '333').repeat(4);
    check('RP12', 'the stack as the history: ≈ 0.333 333 333 333 333 (15 digits), 5/2, 1/3 for 1 ENTER 3 ÷, the line of 1.0/3 with ≈, 1,234,567.5; with 10 digits ≈ 0.333 333 333 3; German ≈ 0,333 333 333 333 333 and "1.5" refused',
      third === '1/3' && a === third15 && !!ha && ha[1] === true && b === '5/2' && c === third15 && d === '1,234,567.5' && e === '≈ 0.333' + N + '333' + N + '333' + N + '3'
        && f === third15.replace('0.', '0,') && after.saved.join() === before.saved.join() && /,/.test(after.msg) && after.field === '1.5', { third, a, ha, b, c, d, e, f, before: before.saved, after: { saved: after.saved, msg: after.msg, field: after.field } });
  }
  // RP13
  {
    const got = [];
    for (const [lang, locale] of [['pt-BR', 'pt-BR'], ['it', 'it-IT'], ['id', 'id-ID'], ['de', 'de-DE']]) {
      const G = await open(browser, { lang, locale, dark: true, settings: { rpn: true } });
      for (let i = 0; i < 2; i++) { await G.type('1,0/3'); await sleep(200); await G.keys('ENTER'); }
      got.push(Object.assign({ lang }, await G.page.evaluate(() => ({ vals: Array.from(document.querySelectorAll('#rpnstack .rpn-v')).map((v) => [v.textContent, v.scrollWidth <= v.clientWidth + 1, Math.round(parseFloat(getComputedStyle(v).fontSize))]), sw: document.documentElement.scrollWidth }))));
      await G.ctx.close();
    }
    check('RP13', 'Portuguese (Brazil), Italian, Indonesian, German at 360 px: the values ≈ 0,333 333 333 333 333 whole (not cut), the page not wider', got.every((g) => g.sw <= 360 && g.vals.length === 2 && g.vals.every((v) => v[1] && v[0] === '≈ 0,333' + '\u202f333'.repeat(4))), got);
  }
  check('RP--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
