// QCalc 1.22.0 (the owner's request of 12-05, 6): the programmer's page of keys
//   (fix/tabs-crowded, 12-20: the page of symbols ≦∈α of D-054 S2 made Bits the sixth tab: PG01 and PG11 count 6 and 5 tabs, not 5 and 4;
//   at 360 px the names of words show the signs f(x), ∫, ▦ when they would be cut — test-tabs220.js)
//   PG01 a fifth tab "Bits" (the setting on): at 360 px the five tabs fit in English, German, Italian and Japanese (at 320 px a long
//        name may end in "…"); the page has 30 keys in 6
//        columns (AND OR XOR NOT ⌫ AC, << >> ( ) A–F, the digits, × − + =), every key 48 px high or more, and the band above them
//   PG02 typed in decimal: 12 AND 10 = 8; the band: HEX 0000 0008, DEC 8, OCT 10, BIN in groups of 4 (32 bits, signed, at first);
//        A–F are off
//   PG03 typed in hexadecimal (the chip "In"): F, 3 make 0xF3 (the prefix put in front once), 0xF3 XOR 0xFF = 12; A–F on, and the
//        history keeps "0xF3 xor 0xFF" (worked out the same anywhere)
//   PG04 NOT: ~0 in 8 bits unsigned is FF = 255, signed −1; in 16 bits FFFF; the width and the sign are the chips
//   PG05 shifts: 1 << 4 = 16, 256 >> 2 = 64; 1 << 40 in 32 bits: "Not within 32 bits: the lowest 32 bits are shown"
//   PG06 typed in binary: 2–9 and A–F off; 1, 0, 1, 0 make 0b1010; 0b1010 OR 0b0101 = 15 (BIN …1111)
//   PG07 64 bits: the bits in two lines of 32, nothing wider than the band
//   PG08 not a whole number (7/2): the band says it shows whole numbers only; a tap on a value copies it (0xF3, with its prefix)
//   PG09 the answers are lines of the history: #n works (#1 << 1 = 16); the base, width and sign stay after the app is opened again
//   PG10 German (decimal comma): DEC with the groups of the region (1.000.000), HEX unchanged; dark, 360 px: nothing cut
//   PG11 the page is a setting (More settings), off at first (four tabs); Tools → "Programmer keys" turns it on and opens it
//   PG--  no page errors
// Usage: node test-prog122.js <url>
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
  // PG01
  {
    const out = {};
    for (const [lang, w] of [['en', 360], ['de', 360], ['it', 360], ['ja', 360], ['en', 320], ['de', 320], ['it', 320]]) {
      const H = await open(browser, { lang, w, locale: { en: 'en-US', de: 'de-DE', it: 'it-IT', ja: 'ja-JP' }[lang] });
      await H.tab();
      const m = await H.page.evaluate(() => {
        const tabs = Array.from(document.querySelectorAll('#pages .ptab'));
        const cut = tabs.filter((t) => { const s = t.querySelector('.ptab-t'); return s.scrollWidth > s.clientWidth; /* (1 px over already shows "…") */ }).map((t) => t.textContent);
        const g = document.getElementById('grid'), keys = Array.from(g.querySelectorAll('.key'));
        const cols = getComputedStyle(g).gridTemplateColumns.split(' ').length;
        const r = keys.map((k) => k.getBoundingClientRect());
        return { tabs: tabs.map((t) => t.textContent), cut, n: keys.length, cols, minH: Math.min(...r.map((x) => x.height)), minW: Math.min(...r.map((x) => x.width)), band: !!document.getElementById('progbar') && !document.getElementById('progbar').hidden, sw: document.documentElement.scrollWidth, on: document.getElementById('tab-prog').classList.contains('on') };
      });
      out[lang + w] = m;
      await H.ctx.close();
    }
    const ok = Object.entries(out).every(([k, m]) => m.tabs.length === 6 && (m.cut.length === 0 || k.slice(-3) === '320') && m.n === 30 && m.cols === 6 && m.minH >= 47.5 && m.minW >= 44 && m.band && m.on && m.sw <= +k.slice(-3));
    check('PG01', 'a sixth tab (after ≦∈α, D-054 S2); the six tabs fit at 360 px (en, de, it, ja; at 320 px "…" may cut a long name); 30 keys in 6 columns, 48 px high or more; the band', ok, out);
  }
  const H = await open(browser, {});
  const { page } = H;
  await H.tab();
  // PG02
  await H.keys('1', '2', 'AND', '1', '0', '=');
  const b2 = await H.band(), f2 = await H.field(), off2 = await H.off();
  check('PG02', 'decimal: 12 AND 10 = 8, the band HEX 0000 0008, DEC 8, OCT 10, BIN in groups of 4 (32 bits, signed); A–F off',
    f2 === '12 & 10' && b2.v.HEX === '0000 0008' && b2.v.DEC === '8' && b2.v.OCT === '10' && b2.v.BIN === '0000 0000 0000 0000 0000 0000 0000 1000' && b2.chips.join('|') === 'In: DEC|32 bit|signed' && ['A', 'B', 'C', 'D', 'E', 'F'].every((x) => off2.indexOf(x) >= 0) && off2.length === 6, { f2, b2, off2 });
  // PG03
  await H.ac(); await H.chip(0);
  await H.keys('F', '3', 'XOR', 'F', 'F');
  const f3 = await H.field(), off3 = await H.off(), b3a = await H.band();
  await H.keys('=');
  const b3 = await H.band(), h3 = await H.hist();
  check('PG03', 'hexadecimal: F, 3 make 0xF3; 0xF3 XOR 0xFF = 12 (HEX 0000 000C); A–F on; the history keeps "0xF3 xor 0xFF"',
    f3 === '0xF3 xor 0xFF' && off3.length === 0 && b3a.on === 'HEX' && b3.v.HEX === '0000 000C' && b3.v.DEC === '12' && h3.some((x) => x[0] === '0xF3 xor 0xFF' && x[1] === '12'), { f3, off3, b3, h3 });
  // PG04
  await H.ac(); await H.chip(1); await H.chip(1); // 32 → 64 → 8
  await H.chip(2); // unsigned
  await H.keys('NOT', '0', '=');
  const b4u = await H.band();
  await H.chip(2); // signed
  const b4s = await H.band();
  await H.chip(1); // 16 bits
  const b4w = await H.band();
  check('PG04', 'NOT 0: 8 bits unsigned FF = 255, signed −1; 16 bits FFFF', b4u.chips[1] === '8 bit' && b4u.chips[2] === 'unsigned' && b4u.v.HEX === 'FF' && b4u.v.DEC === '255' && b4u.v.BIN === '1111 1111'
    && b4s.v.DEC === '−1' && b4s.v.HEX === 'FF' && b4w.v.HEX === 'FFFF' && b4w.v.DEC === '−1', { b4u, b4s, b4w });
  // PG05
  await H.chip(1); // 32
  await H.chip(0); await H.chip(0); await H.chip(0); // HEX → BIN → OCT → DEC
  await H.ac(); await H.keys('1', '<<', '4', '=');
  const b5a = await H.band();
  await H.ac(); await H.keys('2', '5', '6', '>>', '2', '=');
  const b5b = await H.band();
  await H.ac(); await H.keys('1', '<<', '4', '0', '=');
  const b5c = await H.band();
  check('PG05', 'shifts: 1 << 4 = 16, 256 >> 2 = 64; 1 << 40 does not fit in 32 bits and says so', b5a.v.DEC === '16' && b5b.v.DEC === '64' && b5c.v.HEX === '0000 0000' && /^Does not fit in 32 bits: the lowest 32 bits are shown/.test(b5c.note) && b5a.note === '', { b5a, b5b, b5c });
  // PG06
  await H.ac(); await H.chip(0); await H.chip(0); // DEC → HEX → BIN
  const off6 = await H.off();
  await H.keys('1', '0', '1', '0', 'OR', '0', '1', '0', '1');
  const f6 = await H.field();
  await H.keys('=');
  const b6 = await H.band();
  check('PG06', 'binary: 2–9 and A–F off; 0b1010 OR 0b0101 = 15', ['2', '3', '4', '5', '6', '7', '8', '9', 'A', 'F'].every((x) => off6.indexOf(x) >= 0) && off6.indexOf('1') < 0 && off6.indexOf('0') < 0
    && f6 === '0b1010 | 0b0101' && b6.v.DEC === '15' && /1111$/.test(b6.v.BIN), { off6, f6, b6 });
  // PG07
  await H.chip(1); // 64
  const b7 = await H.band();
  const lay7 = await page.evaluate(() => { const p = document.getElementById('progbar'), r = p.getBoundingClientRect(); return { right: Math.max(...Array.from(p.querySelectorAll('*')).map((x) => x.getBoundingClientRect().right)), band: r.right, lines: Math.round(p.querySelector('.pv-bin .pv-n').getBoundingClientRect().height / parseFloat(getComputedStyle(p.querySelector('.pv-bin .pv-n')).lineHeight)) }; });
  check('PG07', '64 bits: two lines of 32 bits, nothing wider than the band', b7.v.BIN.split('\n').length === 2 && b7.v.BIN.split('\n').every((l) => l.replace(/ /g, '').length === 32) && lay7.right <= lay7.band + 1 && lay7.lines === 2, { bin: b7.v.BIN, lay7 });
  await H.chip(1); // 8
  await H.chip(1); // 16
  await H.chip(1); // 32
  await H.chip(0); await H.chip(0); // BIN → OCT → DEC
  // PG08
  await H.ac(); await H.type('7/2'); await sleep(1200);
  const b8 = await H.band();
  await H.ac(); await H.type('0xF3'); await sleep(1200);
  await page.evaluate(() => { window.__copied = []; if (!navigator.clipboard) Object.defineProperty(navigator, 'clipboard', { value: {} }); navigator.clipboard.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); }; });
  await page.evaluate(() => Array.from(document.querySelectorAll('#progbar .pv')).find((x) => x.querySelector('b').textContent === 'HEX').click());
  await sleep(300);
  const copied = await page.evaluate(() => window.__copied);
  check('PG08', '7/2: the band says it shows whole numbers only; a tap on HEX copies 0xF3', /whole numbers/.test(b8.note) && b8.v.HEX === '—' && copied[0] === '0xF3', { b8, copied });
  // PG09
  await H.ac(); await H.type('#1 << 1'); await sleep(400); await H.keys('=');
  const b9 = await H.band();
  await page.evaluate(() => { const b = document.querySelectorAll('#progbar .prog-chip'); });
  await H.chip(1); await H.chip(2); // 64 bits, unsigned
  await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
  await H.tab();
  const b9r = await H.band();
  check('PG09', '#1 << 1 = 16 (line 1 is 12 & 10 = 8); the base, width and sign stay after opening again', b9.v.DEC === '16' && b9r.chips.join('|') === 'In: DEC|64 bit|unsigned', { b9, b9r });
  await H.ctx.close();
  // PG10
  {
    const G = await open(browser, { lang: 'de', locale: 'de-DE', dark: true });
    await G.tab();
    await G.type('1000000'); await sleep(1200);
    const b = await G.band();
    const lay = await G.page.evaluate(() => {
      const bad = [];
      for (const e of document.querySelectorAll('#progbar button, #grid .key, #pages .ptab')) {
        const rg = document.createRange(); rg.selectNodeContents(e);
        const cs = getComputedStyle(e), room = e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        if (rg.getBoundingClientRect().width > room + 1 && !e.classList.contains('ptab')) bad.push(e.textContent.trim());
        if (e.getBoundingClientRect().right > innerWidth + 1) bad.push('wide ' + e.textContent.trim());
      }
      return { bad, sw: document.documentElement.scrollWidth };
    });
    if (process.env.SHOTS) await G.page.screenshot({ path: require('path').join(process.env.SHOTS, 'prog122-de-dark.png') });
    check('PG10', 'German, dark, 360 px: DEC 1.000.000 (groups of the region), HEX 000F 4240; nothing cut or wider than the screen', b.v.DEC === '1.000.000' && b.v.HEX === '000F 4240' && lay.bad.length === 0 && lay.sw <= 360, { b, lay });
    await G.ctx.close();
  }
  // PG11
  {
    const G = await open(browser, { settings: { prog_keys: false } });
    const t0 = await G.page.evaluate(() => Array.from(document.querySelectorAll('#pages .ptab')).map((t) => t.textContent));
    await G.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /Tools/.test(x.textContent)); b.click(); });
    await sleep(900);
    await G.page.evaluate(() => { const s = document.querySelector('.panel.open input[type="search"]'); s.value = 'hex'; s.dispatchEvent(new Event('input', { bubbles: true })); });
    await sleep(500);
    const found = await G.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).map((b) => b.textContent.trim()).filter((t) => /Programmer keys/.test(t)).length);
    await G.page.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Programmer keys/.test(b.textContent)); t.click(); });
    await sleep(1200);
    const after = await G.page.evaluate(() => ({ tabs: Array.from(document.querySelectorAll('#pages .ptab')).map((t) => t.textContent), on: (document.querySelector('#pages .ptab.on') || {}).textContent, panels: document.querySelectorAll('.panel.open').length, band: !!document.getElementById('progbar') && !document.getElementById('progbar').hidden, saved: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings'))).prog_keys }));
    check('PG11', 'off at first: five tabs (with ≦∈α); Tools → "Programmer keys" (found by "hex") turns the setting on and opens the page', t0.length === 5 && found >= 1 && after.tabs.length === 6 && after.on === 'Bits' && after.panels === 0 && after.band && after.saved === true, { t0, found, after });
    await G.ctx.close();
  }
  check('PG--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
