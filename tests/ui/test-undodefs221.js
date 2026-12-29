// (2.2.1, fix/undo-defs-221, RS-1 and UD-a, UD-b, UD-c of QCalc実装2's review 221g) Undo of "Import data…" and "Reset everything…" when it cannot
// be finished at once: the engine not ready, stopped in the middle, the storage full. The page and the real engine.
//   UD01 (UD-a) a data file read in, Undo while the engine is not ready; the next start: the variables and functions of before, none of the file
//   UD02 (UD-b) reset, Undo with one function that is not made; meanwhile a variable that came back is changed and one deleted; the next start: the
//        function is back, what was changed stays
//   UD03 (UD-c) reset of the history and the notes, Undo with the notes not held (the storage full); a line calculated meanwhile; the next start:
//        the notes are back, the line stays
//   UD--  no page errors
// Usage: node test-undodefs221.js <url>
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
const FILE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ud221-')), 'data.json');
fs.writeFileSync(FILE, JSON.stringify({ format: 'qcalc-backup', version: 1, app: '2.2.0', created: new Date().toISOString(), parts: ['defs'], keys: {}, defs: { variables: [{ name: 'imp', value: '9' }, { name: 'kv', value: '100' }], functions: [{ name: 'impf', sig: 'impf(x)', expr: 'x + 9' }] } }));
let appNo = 0;
async function open(browser) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript((app) => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage && k === sessionStorage.getItem('ud.full') && String(v).indexOf('kept memo') >= 0) throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
      return set.call(this, k, v);
    };
    if (sessionStorage.getItem('ud')) return;
    sessionStorage.setItem('ud', '1'); localStorage.clear();
    const p = (k, v) => localStorage.setItem('qalc.' + k, typeof v === 'string' && k === 'dev.app' ? v : JSON.stringify(v));
    p('dev.app', app); p('lang', 'en'); p('moved112', true); p('news', '9.99'); p('defaults115', true); p('angle221', true); p('try3d', '2026-11-01');
    p('skintip', '2026-12-01'); p('backuptip', '2026-12-01'); p('settings', { natural: false, auto_rates: false });
    p('notes', { memos: [{ id: 1, title: 'M', lines: ['kept memo'] }], cur: 1 });
  }, 'ud221-' + Date.now() + '-' + (++appNo));
  const page = await ctx.newPage(), H = { page, ctx, hold: false, stop: null };
  page.on('pageerror', (e) => errors.push(e.message));
  // the faults: hold, the engine gives no answer at all (not ready); stop(o), this request is stopped
  await page.route('**/__dev/send*', async (route) => {
    let o = null;
    try { o = JSON.parse(route.request().postData() || 'null'); } catch (e) { /* (not a request of the page) */ }
    if (H.hold) return route.fulfill({ status: 200, body: '' });
    if (o && H.stop && H.stop(o)) {
      // (the server keeps the order of the requests: another question goes in its place)
      await route.continue({ postData: JSON.stringify({ id: 'none', cmd: 'user_defs' }) });
      page.evaluate((id) => window.QalcBridge.receiveText(JSON.stringify({ id, ok: false, code: 'cancelled', error: 'The calculation was stopped' })), o.id).catch(() => { });
      return undefined;
    }
    return route.continue();
  });
  H.ready = async () => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800); };
  H.raw = (cmd, o) => page.evaluate(([cmd, o]) => new Promise((done) => {
    const id = 't' + Date.now() + '-' + (window.__askNo = (window.__askNo || 0) + 1), B = window.QalcBridge, old = B.receiveText;
    B.receiveText = (l) => { const j = JSON.parse(l); if (j.id === id) { B.receiveText = old; done(j); } else old.call(B, l); };
    (window.QalcNative || window.QalcDev).send(JSON.stringify(Object.assign({ id, cmd, timeout: 5000 }, o)));
  }), [cmd, o || {}]);
  // (what the engine has: with the brackets the page writes it with, (x^2)+1; as it is shown, test-owndefs221.js)
  H.defs = async () => { const d = await H.raw('user_defs'); return d.variables.map((v) => v.name + '=' + v.value).concat(d.functions.map((f) => f.name + '=' + f.expr.replace(/[()\s]/g, ''))).sort(); };
  H.got = (k) => page.evaluate((k) => { const t = localStorage.getItem(k); if (t === null) return null; const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return j === '' ? null : JSON.parse(j); }, k);
  H.enter = async (s) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, s); await sleep(300);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  };
  H.settings = async () => {
    await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
    await page.evaluate(() => { document.querySelector('.panel.open details.adv-settings').open = true; }); await sleep(300);
  };
  H.reloads = async (f, ms) => { const l = page.waitForEvent('load', { timeout: ms || 40000 }); await f(); await l; };
  H.undo = async () => { await page.waitForFunction(() => Array.from(document.querySelectorAll('#toast button')).some((x) => /Undo/.test(x.textContent)), null, { timeout: 8000 }); return page.evaluate(() => Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)).click()); };
  H.reset = async (parts) => {
    await H.settings();
    await page.evaluate(() => document.querySelector('.panel.open .reset-all-row').click()); await sleep(600);
    await page.evaluate((parts) => { for (const i of document.querySelectorAll('#sheet .reset-row input')) if (i.checked !== (parts.indexOf(i.dataset.part) >= 0)) i.click(); }, parts); await sleep(200);
    await H.reloads(() => page.evaluate(() => document.querySelector('#sheet .reset-go').click()));
    await H.ready();
  };
  H.open = () => H.got('qalc.resetstep').then((s) => !!(s && s.open));
  await page.goto(BASE + '?pro=all'); await H.ready();
  await H.raw('define_func', { name: 'fq', expr: 'x^2 + 1' }); await H.raw('define_var', { name: 'kv', value: '2.5' }); await H.raw('define_var', { name: 'av', value: '3' });
  H.was = await H.defs();
  return H;
}
(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser);
    await H.settings();
    const fc = H.page.waitForEvent('filechooser', { timeout: 20000 });
    await H.page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click());
    await (await fc).setFiles(FILE); await sleep(1200);
    await H.reloads(() => H.page.evaluate(() => document.querySelector('#sheet.open .backup-go').click()));
    await H.ready();
    const read = await H.defs();
    // (the page of now opened with an engine that does not answer: Undo shows, and is pressed)
    H.hold = true;
    await H.reloads(() => H.page.reload());
    await H.reloads(() => H.undo());
    const mid = await H.open();
    H.hold = false;
    await H.reloads(() => H.page.reload()); await H.ready(); await sleep(4000);
    const now = await H.defs();
    check('UD01', 'Undo of a data file while the engine is not ready: the next start has those of before, none of the file', read.some((x) => /^impf?=/.test(x)) && mid && JSON.stringify(now) === JSON.stringify(H.was) && !(await H.open()), { was: H.was, read, now });
    await H.ctx.close();
  }
  {
    const H = await open(browser);
    await H.reset(['defs']);
    const gone = await H.defs();
    H.stop = (o) => o.cmd === 'define_func' && o.name === 'fq';
    await H.reloads(() => H.undo()); await H.ready(); await sleep(5000);
    const mid = await H.defs(), kept = await H.open();
    await H.raw('define_var', { name: 'kv', value: '7' }); await H.raw('delete_def', { kind: 'variable', name: 'av' });
    H.stop = null;
    await H.reloads(() => H.page.reload()); await H.ready(); await sleep(4000);
    const now = await H.defs(), fq = H.was.filter((x) => /^fq=/.test(x));
    check('UD02', 'one function not made: the next start makes it, and what was changed meanwhile stays', !gone.length && mid.length === 2 && kept && JSON.stringify(now) === JSON.stringify(fq.concat('kv=7')) && !(await H.open()), { was: H.was, mid, now });
    await H.ctx.close();
  }
  {
    const H = await open(browser);
    await H.enter('10/4');
    await H.reset(['history', 'notes']);
    const gone = [(await H.got('qalc.history') || []).length, JSON.stringify(await H.got('qalc.notes'))];
    await H.page.evaluate(() => sessionStorage.setItem('ud.full', 'qalc.notes'));
    await H.reloads(() => H.undo()); await H.ready(); await sleep(1500);
    const kept = await H.open();
    await H.enter('8 × 2');
    await H.page.evaluate(() => sessionStorage.removeItem('ud.full'));
    await H.reloads(() => H.page.reload()); await H.ready(); await sleep(1500);
    const h = (await H.got('qalc.history') || []).map((x) => [x.n, x.expr]), notes = JSON.stringify(await H.got('qalc.notes'));
    check('UD03', 'the notes not held: the next start has them, and the line calculated meanwhile stays', gone[0] === 0 && !/kept memo/.test(gone[1]) && kept && h.length === 2 && h[0][1] === '10/4' && h[1][0] === 2 && /kept memo/.test(notes) && !(await H.open()), { gone, kept, h, notes });
    await H.ctx.close();
  }
  check('UD--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 4 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
