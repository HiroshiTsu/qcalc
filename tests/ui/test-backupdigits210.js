// (2.1.0, fix/backup-digits, B-10 R6-13: ChatGPT's sixth review of 12-14) Export data… and Import data… bring back the digits shared by the
// shapes, the tanks, the solids, the graph and the 3D picture (Settings: qalc.settings.digits, an object) with its known parts only, each
// checked as the setting reads them; until then the check of the file left it out (not a number, word or yes/no) and they came back as at
// first (recommended, 2, half up, trailing zeros, CSV with all the digits). The digits of each tool (qalc.digits.<tool>) are their own.
//   BD01 (R6-13) 5 significant digits, no trailing zeros, rounded down, CSV as shown, each kind its own (volume 3 decimals), the 3D picture
//        4 significant digits; the price tool 1 decimal: exported, read into another phone: the same digits (the list of Settings reads
//        the same), the price tool's its own
//   BD02 (R6-13) a file whose digits are wrong (10^9 digits, "sideways", "no", a part not known, a kind not known, −3 decimals, a mode
//        not known): each part as the setting reads it (2 digits, half up, trailing zeros, CSV all the digits, volume 2 decimals, the 3D
//        picture recommended), nothing else kept
//   BD03 (R6-13) a file of before (its settings without the digits: a decimal comma): read, the decimal comma there, the digits as at first
//   BD--  no page errors
// Usage: node tests/ui/test-backupdigits210.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const TMP = fs.mkdtempSync(path.join(process.env.BK_TMP || os.tmpdir(), 'bd210-'));
const LINE5 = { expr: '2 + 3', result: '5', base: 10, n: 1, t: 1765000000000 };
const LINE9 = { expr: '9 + 0', result: '9', base: 10, n: 7, t: 1765000000000 };
const file = (name, o) => { const f = path.join(TMP, name); fs.writeFileSync(f, typeof o === 'string' ? o : JSON.stringify(o)); return f; };
const backup = (keys, more) => Object.assign({ format: 'qcalc-backup', version: 1, app: '2.1.0', created: new Date().toISOString(), parts: ['history', 'notes', 'defs', 'settings', 'study'], keys }, more || {});

// o.seed: { key: value } written to localStorage once (as JSON); o.memory: the page's localStorage is a Map with no limit (a phone keeps
// large values in its files: the limit of localStorage in the browser would stop the test before QCalc does), o.big: its contents made
// in the page (BK09, BK10)
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US', acceptDownloads: true });
  await ctx.addInitScript(([o]) => {
    try {
      if (o.memory) {
        const m = new Map();
        const fake = { getItem: (k) => (m.has(String(k)) ? m.get(String(k)) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(String(k)); },
          clear: () => m.clear(), key: (i) => (Array.from(m.keys())[i] === undefined ? null : Array.from(m.keys())[i]), get length() { return m.size; } };
        Object.defineProperty(window, 'localStorage', { value: fake, configurable: true });
        if (o.big === 'key') {
          const one = '1+'.repeat(9949) + '1';
          fake.setItem('qalc.history', JSON.stringify(Array.from({ length: 202 }, (_, i) => ({ expr: one, result: '9950', base: 10, n: i + 1, t: 1765000000000 }))));
          fake.setItem('qalc.histno', '202');
        }
        if (o.big === 'total') {
          const w = '計'.repeat(400000);
          fake.setItem('qalc.history', JSON.stringify(Array.from({ length: 7 }, (_, i) => ({ expr: w, result: '1', base: 10, n: i + 1, t: 1765000000000 }))));
          fake.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'M', lines: Array.from({ length: 28 }, () => '計'.repeat(100000)) }], cur: 1 }));
        }
      } else {
        // (the storage full for one key: sessionStorage bk.fail = { key, has }, a write of that key (with that text in it) refused)
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (k, v) {
          if (this === window.localStorage) {
            let f = null;
            try { f = JSON.parse(sessionStorage.getItem('bk.fail') || 'null'); } catch (e) { }
            if (f && k === f.key && (!f.has || String(v).indexOf(f.has) >= 0)) throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
          }
          return set.call(this, k, v);
        };
        if (sessionStorage.getItem('bk')) return;
        sessionStorage.setItem('bk', '1'); localStorage.clear();
      }
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.skintip', '"2026-12-01"');
      localStorage.setItem('qalc.backuptip', '"2026-12-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false }));
      for (const [k, v] of Object.entries(o.seed || {})) localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await ready(); await sleep(700);
  const H = { ctx, page, ready };
  const got = (k) => page.evaluate((k) => { const t = localStorage.getItem(k); if (t === null) return null; const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return j === '' ? null : JSON.parse(j); }, k);
  H.got = got;
  H.hist = async () => ((await got('qalc.history')) || []).map((h) => [h.n, h.expr, h.result]);
  H.mark = () => page.evaluate(() => { window.__bk = 1; });
  H.marked = () => page.evaluate(() => window.__bk === 1);
  H.sheet = () => page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent : ''; });
  H.toast = () => page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
  H.fail = (f) => page.evaluate((f) => { if (f) sessionStorage.setItem('bk.fail', JSON.stringify(f)); else sessionStorage.removeItem('bk.fail'); }, f);
  H.settings = async () => {
    await page.evaluate(() => { document.getElementById('btn-menu').click(); }); await sleep(400);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙'); b.click(); });
    // ((2.2.1) waited for: 0.9 s was not enough with a slow engine, and the test ended with an exception)
    await page.waitForSelector('.panel.open details.adv-settings', { state: 'attached', timeout: 30000 }); await sleep(900);
    await page.evaluate(() => { const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; }); await sleep(300);
  };
  // Reset everything with the parts given (the others unticked)
  H.reset = async (parts) => {
    await H.settings();
    await page.evaluate(() => document.querySelector('.panel.open .reset-all-row').click()); await sleep(600);
    await page.evaluate((parts) => { for (const i of document.querySelectorAll('#sheet .reset-row input')) if (parts.indexOf(i.dataset.part) < 0) i.click(); }, parts); await sleep(200);
    await page.evaluate(() => document.querySelector('#sheet .reset-go').click());
  };
  // Import data… of a file: the text of the sheet that shows (what is in it, or why it is not read)
  H.read = async (f) => {
    await H.settings();
    const fc = page.waitForEvent('filechooser', { timeout: 20000 });
    await page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click());
    await (await fc).setFiles(f); await sleep(1200);
    return H.sheet();
  };
  H.replace = () => page.evaluate(() => { const b = document.querySelector('#sheet.open .backup-go'); if (b) b.click(); return !!b; });
  // Export data…: the file written (its path), or null, and the text of the sheet that shows
  H.export = async () => {
    await H.settings();
    const dl = page.waitForEvent('download', { timeout: 30000 }).catch(() => null);
    await page.evaluate(() => document.querySelector('.panel.open .backup-out-row').click());
    const d = await Promise.race([dl, sleep(15000).then(() => null)]);
    const p = d ? path.join(TMP, 'out-' + Date.now() + '.json') : null;
    if (d) await d.saveAs(p);
    return { file: p, sheet: await H.sheet() };
  };
  H.enter = async (s) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
    await sleep(300);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await sleep(1500);
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  const DIG = { mode: 'sig', n: 5, per: true, kinds: { vol: { mode: 'dec', n: 3 } }, pic: { mode: 'sig', n: 4 }, round: 'down', zeros: false, csv: 'shown' };
  const list = (H) => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .digits-link')).map((b) => b.textContent.replace(/\s+/g, ' ').trim()));
  const J = (x) => JSON.stringify(x);
  // BD01
  {
    const H = await open(browser, { seed: { 'qalc.settings': { natural: false, digits: DIG }, 'qalc.digits.price': { m: 'dec', n: 1 } } });
    await H.settings();
    const l0 = await list(H);
    const e = await H.export();
    await H.ctx.close();
    const G = await open(browser);
    const s = e.file ? await G.read(e.file) : '';
    await G.replace(); await sleep(2500); await G.ready(); await sleep(600);
    const st = await G.got('qalc.settings'), price = await G.got('qalc.digits.price');
    await G.settings();
    const l1 = await list(G);
    check('BD01', 'the digits exported and read back: ' + J(st && st.digits) + '; the price tool ' + J(price) + '; the list of Settings the same',
      !!e.file && !!st && J(st.digits) === J(DIG) && J(price) === J({ m: 'dec', n: 1 }) && J(l0) === J(l1) && l0.some((t) => /5 significant/.test(t)), { sheet: s.slice(0, 200), st, price, l0, l1 });
    await G.ctx.close();
  }
  // BD02
  {
    const bad = { mode: 'sig', n: 1e9, per: 1, kinds: { bogus: { mode: 'dec', n: 1 }, vol: { mode: 'dec', n: -3 } }, pic: { mode: 'xx', n: 4 }, round: 'sideways', zeros: 'no', csv: 'x', extra: '<b>x</b>' };
    const G = await open(browser);
    await G.read(file('bd02.json', backup({ 'qalc.settings': { natural: false, digits: bad } })));
    await G.replace(); await sleep(2500); await G.ready(); await sleep(600);
    const st = await G.got('qalc.settings');
    const want = { mode: 'sig', n: 2, per: true, kinds: { vol: { mode: 'dec', n: 2 } }, pic: { mode: 'auto', n: 4 }, round: 'half', zeros: true, csv: 'full' };
    check('BD02', 'wrong digits in a file: ' + J(st && st.digits), !!st && J(st.digits) === J(want), { st, want });
    await G.ctx.close();
  }
  // BD03
  {
    const G = await open(browser, { seed: { 'qalc.settings': { natural: false, digits: DIG } } });
    await G.read(file('bd03.json', backup({ 'qalc.settings': { natural: false, numfmt: 'comma' } })));
    await G.replace(); await sleep(2500); await G.ready(); await sleep(600);
    const st = await G.got('qalc.settings');
    await G.settings();
    const l = await list(G);
    check('BD03', 'a file of before (no digits): ' + J(st), !!st && st.numfmt === 'comma' && st.digits === undefined && !l.some((t) => /5 significant/.test(t)), { st, l });
    await G.ctx.close();
  }
  check('BD--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
