// (2.1.0, fix/notes-memo-limit, found with B-10 H02) The calculation notes keep 50 memos at most, and lose none of those saved.
//   NM01 50 memos, "+ New memo": "There can be up to 50 memos", still 50 saved (until then a 51st was made and saved)
//   NM02 51 memos saved (made before this limit): the notes open all 51, and a line typed keeps 51 saved (until then 50 opened, and the
//        51st was lost at that save)
//   NM03 51 memos: Export data… writes them all (nothing named), and Import data… of that file shows "memos: 51"
//   NM--  no page errors
// Usage: node test-notememos210.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const TMP = fs.mkdtempSync(path.join(process.env.NM_TMP || os.tmpdir(), 'nm210-'));
const memos = (n) => ({ memos: Array.from({ length: n }, (_, i) => ({ id: i + 1, title: 'M' + (i + 1), lines: ['1 + ' + i] })), cur: 1 });

async function open(browser, notes) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US', acceptDownloads: true });
  await ctx.addInitScript(([notes]) => {
    try {
      if (sessionStorage.getItem('nm')) return; sessionStorage.setItem('nm', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.skintip', '"2026-12-01"');
      localStorage.setItem('qalc.backuptip', '"2026-12-01"'); localStorage.setItem('qalc.settings', '{"natural":false}');
      if (notes) localStorage.setItem('qalc.notes', JSON.stringify(notes));
    } catch (e) { }
  }, [notes]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  const H = { ctx, page };
  H.saved = () => page.evaluate(() => { const t = localStorage.getItem('qalc.notes'); if (!t) return null; const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; const o = JSON.parse(j); return (o && o.kept === 1 ? o.t : o).memos.length; }); // ((2.2.1) kept since stage 3: { kept: 1, nf, t })
  H.notes = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /^\s*\S*\s*Tools\s*$/.test(b.textContent)).click(); await wait(800);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes/.test(b.textContent)).click(); await wait(1500);
    return Array.from(document.querySelectorAll('.panel.open select'))[0].options.length;
  });
  H.settings = async () => {
    await page.evaluate(() => { document.getElementById('btn-menu').click(); }); await sleep(400);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙'); b.click(); }); await sleep(900);
    await page.evaluate(() => { const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; }); await sleep(300);
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  // NM01
  {
    const H = await open(browser, memos(50));
    const n0 = await H.notes();
    await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => /New memo/.test(x.textContent)); b.click(); });
    await sleep(800);
    const sheet = await H.page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent : ''; });
    const n1 = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open select'))[0].options.length), s1 = await H.saved();
    check('NM01', '50 memos, "+ New memo": "There can be up to 50 memos", still 50', n0 === 50 && /up to 50 memos/.test(sheet) && n1 === 50 && s1 === 50, { n0, sheet, n1, s1 });
    await H.ctx.close();
  }
  // NM02
  {
    const H = await open(browser, memos(51));
    const n = await H.notes();
    await H.page.evaluate(() => { const i = document.querySelector('.panel.open .note-line input'); i.focus(); i.value = '2 + 2'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(1500);
    const s = await H.saved();
    check('NM02', '51 memos saved: all 51 open, and still 51 after a line is typed', n === 51 && s === 51, { n, s });
    await H.ctx.close();
  }
  // NM03
  {
    const H = await open(browser, memos(51));
    await H.settings();
    const dl = H.page.waitForEvent('download', { timeout: 30000 }).catch(() => null);
    await H.page.evaluate(() => document.querySelector('.panel.open .backup-out-row').click());
    const d = await Promise.race([dl, sleep(15000).then(() => null)]);
    const sheet = await H.page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent : ''; });
    let f = null;
    if (d) { f = path.join(TMP, 'nm03.json'); await d.saveAs(f); }
    await H.ctx.close();
    let s = '';
    if (f) {
      const G = await open(browser);
      await G.settings();
      const fc = G.page.waitForEvent('filechooser', { timeout: 20000 });
      await G.page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click());
      await (await fc).setFiles(f); await sleep(1200);
      s = await G.page.evaluate(() => { const x = document.querySelector('#sheet.open'); return x ? x.textContent : ''; });
      await G.ctx.close();
    }
    check('NM03', '51 memos: Export data… writes them (nothing named), Import data… shows "memos: 51"', !!f && !sheet && /memos: 51/.test(s), { sheet: sheet.slice(0, 200), s: s.slice(0, 300) });
  }
  check('NM--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
