// (2.1.0, fix/backup-safety, B-10 H01–H03 of ChatGPT's review of 12-13) Reset everything, Import data… and Export data… change nothing
// they cannot finish, and Export data… writes no file that Import data… would refuse.
//   BK01 H01  Reset everything (the history) when the copy for Undo cannot be written (qalc.resetundo refused, the storage full): nothing
//             cleared, the page not started again, and said (until then: the history cleared, without Undo)
//   BK02 H01  Import data… in the same state: the history of before (2 + 3 = 5) stays, said (until then: the file's 9, without Undo)
//   BK03 H01  Import data… when the copy for Undo is kept but the file's history cannot be written: what was there is put back (the history
//             and its number qalc.histno as before), no "Data imported", said (until then: "Data imported" with the old history and the new
//             qalc.histno)
//   BK04 H01  the app ended while a data file was read in (the copy for Undo and the mark of a change not finished, the history of the
//             file written): at the next start what was there before is put back (the history and the variable bkv = 42 of before), said
//   BK05 H02  a file whose history has a line without its answer ({"expr":"2+2"}): not read, said, the history of before stays (until
//             then: read, and the history empty at the next start)
//   BK06 H02  a file whose variables have no value ({"name":"a"}): not read (until then: read as "variables: 0", which deletes one's own)
//   BK07 H02  a file with 301 lines of history: not read (until then: 300 kept without a word)
//   BK08 H02  a file made by QCalc with an empty history, a line of a tool of IT and a memo: read (an empty history is one's choice)
//   BK09 H03  a history of 4,028,888 characters (202 lines of 19,900): Export data… says what is too large and writes no file; "Export
//             without them" writes one without the history, which Import data… takes (until then: a file that Import data… refused)
//   BK10 H03  16.1 MB in UTF-8 (two parts of 2.8 million characters "計"): not written, said with the size and the largest part (until
//             then: written, and refused when read)
//   BK11 H03  Export data… then Import data… of the same file: all its parts are read (history with a line of a tool, a memo, a variable)
//   BK12 H01  a file read in as before: "Data imported" with Undo (the mark of the change done), and Undo brings back the history of before
//   BK13 H03  a variable of 30,103 digits (bkl = 2^100000; Import data… takes values of 20,000 characters at most): Export data… names it,
//             and without it writes a file with the other variable, which Import data… takes (until then: the file was written, and
//             Import data… left bkl out without a word)
//   BK--      no page errors
// Usage: node test-backup210.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const TMP = fs.mkdtempSync(path.join(process.env.BK_TMP || os.tmpdir(), 'bk210-'));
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
  // ((2.2.1) the line waited for, up to 20 s: 1.5 s was not enough with the phone's engine under qemu (BK04 failed now and then, its answer
  // 43 came later))
  H.enter = async (s) => {
    const had = (await H.hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
    await sleep(300);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    for (let k = 0; k < 100 && (await H.hist()).length <= had; k++) await sleep(200);
    await sleep(300);
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  // BK01
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    await H.fail({ key: 'qalc.resetundo' });
    await H.mark();
    await H.reset(['history']); await sleep(3000);
    const same = await H.marked(); if (!same) { await H.ready(); await sleep(800); }
    const h = await H.hist(), s = await H.sheet();
    check('BK01', 'Reset (the history) with the copy for Undo refused: the history (2 + 3 = 5) kept, the page not started again, said',
      same && h.length === 1 && h[0][1] === '2 + 3' && /Nothing was changed/.test(s), { same, h, s });
    await H.ctx.close();
  }
  // BK02
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const f = file('bk02.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 }));
    const s0 = await H.read(f);
    await H.fail({ key: 'qalc.resetundo' });
    await H.mark();
    await H.replace(); await sleep(3000);
    const same = await H.marked(); if (!same) { await H.ready(); await sleep(800); }
    const h = await H.hist(), s = await H.sheet(), ru = await H.got('qalc.resetundo');
    check('BK02', 'Import data… with the copy for Undo refused: the history of before (2 + 3 = 5) stays, said',
      /lines: 1/.test(s0) && same && h.length === 1 && h[0][1] === '2 + 3' && /Nothing was changed/.test(s) && !ru, { s0, same, h, s, ru: !!ru });
    await H.ctx.close();
  }
  // BK03
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const f = file('bk03.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 }));
    await H.read(f);
    await H.fail({ key: 'qalc.history', has: '9 + 0' });
    await H.mark();
    await H.replace(); await sleep(3000);
    const same = await H.marked(); if (!same) { await H.ready(); await sleep(800); }
    const h = await H.hist(), no = await H.got('qalc.histno'), s = await H.sheet(), t = await H.toast(), ru = await H.got('qalc.resetundo'), st = await H.got('qalc.resetstep');
    check('BK03', 'Import data… whose history cannot be written: the history and qalc.histno as before, no "Data imported", said',
      h.length === 1 && h[0][1] === '2 + 3' && no === 1 && !/Data imported/.test(t) && /could not be saved/.test(s) && !ru && !st, { same, h, no, s, t, ru: !!ru, st });
    await H.ctx.close();
  }
  // BK04
  {
    const at = Date.now() - 60000;
    const ru = { at, kind: 'import', keys: ['qalc.history', 'qalc.histno', 'qalc.draft', 'qalc.memory', 'qalc.histimport'], data: { 'qalc.history': [LINE5], 'qalc.histno': 1 },
      defs: { variables: [{ name: 'bkv', value: '42', temporary: false }], functions: [] }, parts: ['history', 'defs'], failed: 0 };
    const H = await open(browser, { seed: { 'qalc.history': [LINE9], 'qalc.histno': 7, 'qalc.resetundo': ru, 'qalc.resetstep': { at, open: true } } });
    await sleep(2500);
    const h = await H.hist(), no = await H.got('qalc.histno'), s = await H.sheet(), r = await H.got('qalc.resetundo'), st = await H.got('qalc.resetstep');
    await H.page.evaluate(() => { const b = document.querySelector('#sheet.open button'); if (b) b.click(); }); await sleep(400);
    await H.enter('bkv + 1');
    const h2 = await H.hist();
    check('BK04', 'the app ended while a file was read in: at the start the history (2 + 3 = 5), qalc.histno 1 and the variable bkv = 42 of before back, said',
      h.length === 1 && h[0][1] === '2 + 3' && no === 1 && /did not finish/.test(s) && !r && !st && h2.length === 2 && h2[1][2] === '43', { h, no, s, r: !!r, st, h2 });
    await H.ctx.close();
  }
  // BK05
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const s = await H.read(file('bk05.json', backup({ 'qalc.history': [{ expr: '2+2' }] })));
    const shown = await H.page.evaluate(() => !!document.querySelector('#sheet.open .backup-go'));
    if (shown) { await H.replace(); await sleep(3000); await H.ready(); await sleep(800); }
    const h = await H.hist(), raw = await H.page.evaluate(() => localStorage.getItem('qalc.resetstep'));
    check('BK05', 'a file whose history has a line without its answer: not read, said, the history of before stays (and no mark written at the start)',
      !shown && /History/.test(s) && /cannot be restored/.test(s) && h.length === 1 && h[0][1] === '2 + 3' && raw === null, { s, shown, h, raw });
    await H.ctx.close();
  }
  // BK06
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const s = await H.read(file('bk06.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 }, { defs: { variables: [{ name: 'a' }], functions: [] } })));
    const shown = await H.page.evaluate(() => !!document.querySelector('#sheet.open .backup-go'));
    check('BK06', 'a file whose variable has no value: not read (not "variables: 0"), said', !shown && /variables and functions/.test(s) && /cannot be restored/.test(s), { s, shown });
    await H.ctx.close();
  }
  // BK07
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const lines = Array.from({ length: 301 }, (_, i) => ({ expr: String(i) + ' + 1', result: String(i + 1), base: 10, n: i + 1, t: 1765000000000 }));
    const s = await H.read(file('bk07.json', backup({ 'qalc.history': lines, 'qalc.histno': 301 })));
    const shown = await H.page.evaluate(() => !!document.querySelector('#sheet.open .backup-go'));
    check('BK07', 'a file with 301 lines of history: not read (not 300 of them without a word)', !shown && /History/.test(s) && /cannot be restored/.test(s), { s, shown });
    await H.ctx.close();
  }
  // BK08
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const s = await H.read(file('bk08a.json', backup({ 'qalc.history': [], 'qalc.histno': 0, 'qalc.notes': { memos: [{ id: 1, title: 'Bk', lines: ['a = 2', 'a × 3'] }], cur: 1 } }, { defs: { variables: [], functions: [] } })));
    await H.replace(); await sleep(3000); await H.ready(); await sleep(800);
    // ((2.2.1) since stage 3 (K4) the calculation notes are kept as { kept: 1, nf, t: the notes })
    const h = await H.hist(), kept = await H.got('qalc.notes'), n = kept && kept.t ? kept.t : kept;
    await H.ctx.close();
    const G = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    const tool = { tool: 'it-base', icon: '🔢', tin: '255', expr: '', result: '0xFF', state: null, base: 10, angle: 'rad', msgs: [], t: 1765000000000, n: 4 };
    const s2 = await G.read(file('bk08b.json', backup({ 'qalc.history': [LINE9, tool], 'qalc.histno': 7 })));
    await G.replace(); await sleep(3000); await G.ready(); await sleep(800);
    const g = await G.got('qalc.history');
    check('BK08', 'a file with an empty history and a memo, then one with a line of a tool of IT: both read',
      /lines: 0/.test(s) && /memos: 1/.test(s) && h.length === 0 && !!n && n.memos[0].title === 'Bk' && /lines: 2/.test(s2) && !!g && g.length === 2 && g[1].tool === 'it-base' && g[1].result === '0xFF',
      { s, h, n: n && n.memos.length, s2, g: g && g.map((x) => [x.expr, x.tool, x.result]) });
    await G.ctx.close();
  }
  // BK09
  {
    const H = await open(browser, { memory: true, big: 'key' });
    const e1 = await H.export();
    const over = /History: 4,0\d\d,\d\d\d characters \(4,000,000 at most\)/.test(e1.sheet);
    let e2 = { file: null };
    if (over) {
      const dl = H.page.waitForEvent('download', { timeout: 30000 }).catch(() => null);
      await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export without them/.test(x.textContent)); if (b) b.click(); });
      const d = await Promise.race([dl, sleep(15000).then(() => null)]);
      if (d) { e2.file = path.join(TMP, 'bk09b.json'); await d.saveAs(e2.file); }
    }
    await H.ctx.close();
    let s = '', size = 0, hasHist = null;
    const f = e2.file || e1.file;
    if (f) {
      size = fs.statSync(f).size;
      try { hasHist = Object.prototype.hasOwnProperty.call(JSON.parse(fs.readFileSync(f, 'utf8')).keys, 'qalc.history'); } catch (e) { }
      const G = await open(browser);
      s = await G.read(f);
      await G.ctx.close();
    }
    check('BK09', 'a history of 4,028,888 characters: Export data… names it and writes no file; without it, a file that Import data… takes',
      over && !e1.file && !!e2.file && hasHist === false && /Import data: choose what to restore/.test(s), { sheet: e1.sheet.slice(0, 300), first: !!e1.file, size, hasHist, s: s.slice(0, 300) });
  }
  // BK10
  {
    const H = await open(browser, { memory: true, big: 'total' });
    const e = await H.export();
    await H.ctx.close();
    let s = '';
    if (e.file) { const G = await open(browser); s = await G.read(e.file); await G.ctx.close(); }
    check('BK10', 'two parts of 2.8 million "計" (16.1 MB in UTF-8): not written, said with the size and the largest part',
      !e.file && /16\.1 MB \(16 MB at most\)/.test(e.sheet) && /largest/.test(e.sheet), { sheet: e.sheet.slice(0, 300), file: e.file && fs.statSync(e.file).size, s: s.slice(0, 200) });
  }
  // BK11
  {
    const tool = { tool: 'it-base', icon: '🔢', tin: '255', expr: '', result: '0xFF', state: null, base: 10, angle: 'rad', msgs: [], t: 1765000000000, n: 2 };
    const H = await open(browser, { seed: { 'qalc.history': [LINE5, tool], 'qalc.histno': 2, 'qalc.notes': { memos: [{ id: 1, title: 'Bk', lines: ['a = 2', 'a × 3'] }], cur: 1 } } });
    await H.enter('bkw := 6');
    const e = await H.export();
    await H.ctx.close();
    let s = '';
    if (e.file) { const G = await open(browser); s = await G.read(e.file); await G.ctx.close(); }
    check('BK11', 'Export data… then Import data… of that file: its history (3 lines, one of a tool), memo and variable all there',
      !!e.file && /lines: 3/.test(s) && /memos: 1/.test(s) && /variables: 1, functions: 0/.test(s), { sheet: e.sheet, s: s.slice(0, 400) });
  }
  // BK12
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    await H.read(file('bk12.json', backup({ 'qalc.history': [LINE9], 'qalc.histno': 7 })));
    await H.replace(); await sleep(2500); await H.ready(); await sleep(600);
    const h1 = await H.hist(), t1 = await H.toast(), st1 = await H.got('qalc.resetstep');
    const undone = await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
    await sleep(3000); await H.ready(); await sleep(800);
    const h2 = await H.hist(), no2 = await H.got('qalc.histno'), ru = await H.got('qalc.resetundo'), st2 = await H.got('qalc.resetstep');
    check('BK12', 'a file read in (9), "Data imported" with Undo (the mark done), Undo: the history (2 + 3 = 5) and qalc.histno 1 back, the copy and the mark gone',
      h1.length === 1 && h1[0][1] === '9 + 0' && /Data imported/.test(t1) && !!st1 && st1.open === false && undone && h2.length === 1 && h2[0][1] === '2 + 3' && no2 === 1 && !ru && !st2,
      { h1, t1, st1, undone, h2, no2, ru: !!ru, st2 });
    await H.ctx.close();
  }
  // BK13
  {
    const H = await open(browser, { seed: { 'qalc.history': [LINE5], 'qalc.histno': 1 } });
    await H.enter('bkl = 2^100000');
    await H.enter('bks := 7');
    const e1 = await H.export();
    const named = /Variable bkl: a value of 30,10\d characters \(20,000 at most\)/.test(e1.sheet) && !/bks/.test(e1.sheet);
    let f = null;
    if (named) {
      const dl = H.page.waitForEvent('download', { timeout: 30000 }).catch(() => null);
      await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export without them/.test(x.textContent)); if (b) b.click(); });
      const d = await Promise.race([dl, sleep(15000).then(() => null)]);
      if (d) { f = path.join(TMP, 'bk13.json'); await d.saveAs(f); }
    }
    await H.ctx.close();
    let s = '', names = null;
    if (f) {
      try { names = JSON.parse(fs.readFileSync(f, 'utf8')).defs.variables.map((v) => v.name); } catch (e) { }
      const G = await open(browser); s = await G.read(f); await G.ctx.close();
    }
    check('BK13', 'a variable of 30,103 digits: Export data… names it (not bks); without it, a file with bks only, which Import data… takes',
      !e1.file && named && !!f && JSON.stringify(names) === '["bks"]' && /variables: 1, functions: 0/.test(s), { sheet: e1.sheet.slice(0, 300), names, s: s.slice(0, 300) });
  }
  check('BK--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
