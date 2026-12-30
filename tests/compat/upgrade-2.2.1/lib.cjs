// The shared parts of tests/ui/test-upgrade221.js and of make.cjs (the sample of what QCalc 2.2.0 keeps): a page of a test server that
// starts with a storage given key by key as the phone has it (the text with its generation), and what a person sees of it.
// Not a test by itself.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// the two samples: Japanese with "." and German with ","
const FORMATS = { dot: { lang: 'ja', locale: 'ja-JP', tz: 'Asia/Tokyo' }, comma: { lang: 'de', locale: 'de-DE', tz: 'Europe/Berlin' } };
// a text written with "." as a person types it in the format: 1.5 → 1,5 and max(1, 2) → max(1; 2)
const typed = (fm, t) => (fm === 'comma' ? t.replace(/,/g, ';').replace(/(\d)\.(?=\d)/g, '$1,') : t);
// the digits of the two long lines are not in the sample's file: 2^664385 (200,000 digits) and 1/7 to 200,000 digits
const LONG = { '@2^664385@': () => String(2n ** 664385n), '@1/7@': () => '142857'.repeat(33334).slice(0, 200000) };
function inflate(raw) { const o = {}; for (const [k, v] of Object.entries(raw)) { let t = v; for (const [m, f] of Object.entries(LONG)) if (t.indexOf(m) >= 0) t = t.split(m).join(f()); o[k] = t; } return o; }
function deflate(raw) { const o = {}; for (const [k, v] of Object.entries(raw)) { let t = v; for (const [m, f] of Object.entries(LONG)) t = t.split(f()).join(m); o[k] = t; } return o; }

// a test server of the tree at root with the app's engine; defs: the folder of the definition files the engine finds at its start (as
// the phone has them under files/qalculate/definitions)
async function serve(root, port, defs) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'up221-')), env = Object.assign({}, process.env, { DEV_HOME: home });
  if (defs) {
    const q = process.arch === 'arm64' ? '' : ['/usr/bin/qemu-aarch64-static', '/usr/bin/qemu-aarch64'].find((f) => fs.existsSync(f)) || 'qemu-aarch64-static';
    const sh = path.join(home, 'with-definitions.sh');
    fs.writeFileSync(sh, '#!/bin/sh\nmkdir -p "$QALCULATE_USER_DIR/definitions"\nfor f in variables functions; do [ -f "$QALCULATE_USER_DIR/definitions/$f.xml" ] || cp "' + path.resolve(defs) + '/$f.xml" "$QALCULATE_USER_DIR/definitions/"; done\nexec ' + q + ' "$@"\n');
    fs.chmodSync(sh, 0o755);
    env.DEV_QEMU = sh;
  }
  const p = spawn('python3', ['tests/server/dev_server.py', String(port)], { cwd: root, env, stdio: 'ignore' });
  const base = 'http://127.0.0.1:' + port + '/';
  for (let i = 0; i < 60; i++) { if (await new Promise((r) => http.get(base, (x) => { x.resume(); r(true); }).on('error', () => r(false)))) return { base, home, stop: () => p.kill() }; await sleep(500); }
  p.kill();
  throw new Error('the test server did not start');
}
async function start(browser, base, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true, locale: o.locale, timezoneId: o.tz, acceptDownloads: true });
  await ctx.addInitScript((raw) => { if (sessionStorage.getItem('up')) return; sessionStorage.setItem('up', '1'); localStorage.clear(); for (const [k, v] of Object.entries(raw)) localStorage.setItem(k, v); }, o.raw || {});
  const page = await ctx.newPage(), H = { ctx, page, errors: [], warns: [] };
  page.on('pageerror', (e) => H.errors.push(e.message));
  page.on('console', (m) => { if (/persist:|history:/.test(m.text())) H.warns.push(m.text()); });
  await page.goto(base + '?pro=all');
  H.ready = async () => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 }); await sleep(800); };
  await H.ready();
  H.raw = () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  // the app left (qalcPause) and started again
  H.restart = async () => { await page.evaluate(() => window.qalcPause()); await page.reload(); await H.ready(); };
  H.back = () => page.evaluate(async () => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && (document.querySelector('.panel.open') || document.querySelector('#sheet.open')); i++) { window.qalcBack(); await w(300); } });
  H.tool = async (id) => { await H.back(); await page.evaluate(async (id) => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (!r) throw new Error('no tool ' + id); r.click(); }, id); await sleep(1200); };
  H.menu = async (ico) => { await H.back(); await page.evaluate((ico) => { Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === ico).click(); }, ico); await sleep(1200); };
  H.get = (k) => page.evaluate((k) => { const t = localStorage.getItem(k); if (t === null) return null; const m = /^\u0001g\d+\u0001/.exec(t), j = m ? t.slice(m[0].length) : t; return j === '' ? null : JSON.parse(j); }, k);
  H.hist = async () => (await H.get('qalc.history')) || [];
  H.equals = () => page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  H.field = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); if (v === undefined) return x.value; x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); return v; }, v);
  H.calc = async (t, ms) => {
    await H.back();
    const n = (await H.hist()).length;
    await H.field(t); await sleep(400); await H.equals();
    for (let i = 0; i < (ms || 20000) / 300; i++) { await sleep(300); if ((await H.hist()).length > n) break; if (i > 8 && await page.evaluate(() => !!document.querySelector('#msg.error'))) break; }
    await sleep(300);
    const h = await H.hist();
    return h.length > n ? h[h.length - 1] : { msg: await page.evaluate(() => document.getElementById('msg').textContent) };
  };
  // the menu of line n of the history: the item that has one of these texts
  H.row = async (n, re) => {
    await H.back();
    const e = (await page.evaluateHandle((n) => Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n).querySelector('.h-more'), n)).asElement();
    await e.scrollIntoViewIfNeeded(); await e.click(); await sleep(1200);
    return page.evaluate((re) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => new RegExp(re).test(x.textContent)); if (!b) return ''; b.click(); return b.textContent; }, re.source);
  };
  H.set = (i, v) => page.evaluate(([i, v]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), x = Array.from(p.querySelectorAll('input:not([type=file]):not([type=checkbox]), textarea')).filter((y) => y.offsetParent)[i]; if (!x) return false; x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); return true; }, [i, v]);
  // the main button of the panel on top (Draw of the graphs)
  H.main = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p, b = Array.from(f.querySelectorAll('button.btn.primary')).filter((x) => x.offsetParent)[0]; if (b) b.click(); return !!b; });
  // what the panel on top shows, when it no longer changes: its boxes, what is chosen, its lines with a digit
  H.snap = async (max) => {
    let prev = '', same = 0, s = null;
    for (let i = 0; i < (max || 40) && same < 3; i++) {
      s = await page.evaluate(() => {
        const p = Array.from(document.querySelectorAll('.panel.open')).pop(), vis = (x) => !!x.offsetParent;
        if (!p) return null;
        return {
          // (.it-mode-pick: which calculation of a tool of IT, a list since 2.2.1 where it was a row of buttons: not a box of values)
          // (.whole-probe: the empty, hidden list next to a list of materials that measures whether its choice fits (QC.ui.wholeChoice, 2.2.1): holds no value)
          boxes: Array.from(p.querySelectorAll('input:not([type=file]), textarea, select:not(.it-mode-pick):not(.whole-probe), .cur-btn')).filter(vis).map((x) => (x.matches('.cur-btn') ? x.dataset.code : x.type === 'checkbox' || x.type === 'radio' ? String(x.checked) : x.value)),
          on: Array.from(p.querySelectorAll('button[aria-pressed=true], button[aria-selected=true]')).filter(vis).map((x) => x.textContent.trim()),
          lines: p.innerText.replace(/[ \t\u00a0]+/g, ' ').split('\n').map((t) => t.trim()).filter((t) => /\d/.test(t))
        };
      });
      const j = JSON.stringify(s);
      if (j === prev && !/計算中|Berechn/.test(j)) same++; else same = 0;
      prev = j;
      await sleep(500);
    }
    return s;
  };
  H.graph3d = async () => { await H.menu('📈'); await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.seg button')).find((b) => /^3D/.test(b.textContent.trim())).click(); }); await sleep(4000); };
  // the form ∫: its boxes (vals: typed first)
  H.form = async (vals) => {
    await H.back();
    const r = await page.evaluate(async (vals) => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms));
      document.getElementById('tab-calc').click(); await w(500);
      Array.from(document.querySelectorAll('.key')).find((b) => b.textContent.trim() === '∫').click(); await w(1200);
      const box = (k) => document.querySelector('.cf-box[data-k="' + k + '"]');
      for (const [k, v] of Object.entries(vals || {})) { box(k).focus(); box(k).value = v; box(k).dispatchEvent(new InputEvent('input', { bubbles: true })); await w(400); }
      await w(800);
      return ['f', 'a', 'b'].map((k) => box(k).value);
    }, vals);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('button[data-act="close-form"]')).find((x) => x.offsetParent); if (b) b.click(); });
    await sleep(600);
    return r;
  };
  // (as the page shows them: the text typed, qalc.defs.typed, beside the one that the engine has, (x^2)+1.5: page/app/0030-bridge.js, since 2.2.1)
  H.defs = () => page.evaluate(() => new Promise((res) => {
    let typed = {}; try { typed = JSON.parse((localStorage.getItem('qalc.defs.typed') || '{}').replace(/^\u0001g\d+\u0001/, '')) || {}; } catch (e) { }
    const as = (l, at, k) => (l || []).map((x) => { const t = (typed[at] || {})[x.name]; return t && t[0] === x[k] ? Object.assign({}, x, { [k]: t[1] }) : x; });
    const asTyped = (j) => Object.assign({}, j, { variables: as(j.variables, 'v', 'value'), functions: as(j.functions, 'f', 'expr') });
    const B = window.QalcBridge, id = 900000007, o = B.receiveText;
    B.receiveText = (l) => { try { const j = JSON.parse(l); if (j.id === id) { B.receiveText = o; res(asTyped(j)); return undefined; } } catch (e) { } return o(l); };
    window.QalcDev.send(JSON.stringify({ id, cmd: 'user_defs' }));
  }));
  const settings = async () => { await H.menu('⚙'); await page.evaluate(() => { const d = document.querySelector('.panel.open details.adv-settings'); if (d) d.open = true; }); await sleep(400); };
  // "Export data…" and the history as CSV: the text of the file
  H.saveData = async () => { await settings(); const [d] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.evaluate(() => document.querySelector('.panel.open .backup-out-row').click())]); return fs.readFileSync(await d.path(), 'utf8'); };
  H.readData = async (text) => {
    await settings();
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click())]);
    await fc.setFiles({ name: 'QCalc-backup.json', mimeType: 'application/json', buffer: Buffer.from(text, 'utf8') });
    await sleep(2500);
    await page.evaluate(() => { window.__before = 1; document.querySelector('#sheet.open .backup-go').click(); });
    await page.waitForFunction(() => !window.__before, null, { timeout: 60000 }); await H.ready();
  };
  H.saveCsv = async () => {
    await H.back();
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.evaluate(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), tap = (re) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => re.test(x.textContent)); if (b) b.click(); return !!b; };
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await w(800);
      tap(/書き出|exportieren|speichern/i); await w(2500);
      tap(/このまま|そのまま|trotzdem/i); // (a line that would not come back whole: exported anyway)
    })]);
    return fs.readFileSync(await d.path(), 'utf8');
  };
  H.readCsv = async (text) => {
    await H.back();
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await new Promise((r) => setTimeout(r, 800));
      const b = document.querySelector('#sheet.open button[data-key="import"]') || Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /読み込|einlesen|lesen/i.test(x.textContent));
      b.click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(6000);
  };
  return H;
}
// what a person sees of the sample, for expected.json (2.2.0 started again) and for the version tested (quick: without the tools of IT)
const TOOLS = ['price', 'percent', 'unitprice', 'split', 'loan', 'savings', 'pnl', 'avgcost', 'margin', 'possize', 'yield', 'carry', 'fxstock', 'date', 'time', 'physics', 'stats', 'convert',
  'flat', 'solids', 'tanks', 'sections', 'profile', 'memo', 'area2d', 'revolution'];
const IT = ['sets', 'logic', 'simplify', 'automata', 'regex', 'machines', 'pcm', 'graph', 'pert', 'pda', 'turing', 'numrep', 'circuit', 'coding', 'syntax', 'algo', 'sysperf', 'mgmt', 'ntheory', 'prac', 'testd', 'emb', 'gfx', 'prob', 'ml', 'linalg'];
async function look(H, touch, quick) {
  const o = { field: await H.field() };
  o.history = (await H.hist()).map((h) => Object.assign({}, h, { result: h.result.length > 400 ? h.result.length + ' ' + h.result.slice(0, 20) + '…' + h.result.slice(-20) : h.result, input: h.input && h.input.length > 400 ? h.input.length : h.input }));
  o.settings = await H.get('qalc.settings'); o.memory = await H.get('qalc.memory');
  const d = await H.defs(); o.defs = { variables: d.variables.filter((v) => !v.temporary), functions: d.functions };
  for (const id of TOOLS.concat('3d', quick ? [] : IT)) {
    if (id === '3d') await H.graph3d(); else await H.tool(id);
    // (the solids are worked out in parts: looked at when nothing changed for 4 s)
    if (/area2d|revolution/.test(id)) for (let was = '', same = 0, n = 0; same < 4 && n < 60; n++) { await sleep(1000); const now = JSON.stringify(await H.snap()); same = now === was ? same + 1 : 0; was = now; }
    o[id] = await H.snap();
    if (IT.indexOf(id) >= 0) o[id] = { boxes: o[id].boxes };
    // (touch: the first boxes typed again as they are, and Draw: the page writes them in its own form; of the converter the first only: since
    // 2.2.1 the second one typed is kept as typed (CV-2), here the rounded 7.9224827 mi, and the first is worked out from it)
    if (touch) { for (let i = 0; i < (id === 'convert' ? 1 : 3); i++) await H.page.evaluate((i) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), x = Array.from(p.querySelectorAll('input:not([type=file]):not([type=checkbox]), textarea')).filter((y) => y.offsetParent)[i]; if (x) x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, i); if (/area2d|revolution|3d/.test(id)) { await H.main(); await sleep(6000); } else await sleep(600); }
  }
  o.form = await H.form();
  return o;
}
// line 4 (1/3) edited to 2/3 (the lines that use it follow), then #n, ans, the user's variable and function, and the long line used
async function goOn(H, fm) {
  await H.restart(); // (the history in view, no form open)
  await H.row(4, /式を編集|Ausdruck bearbeiten/); await sleep(800);
  await H.field('2/3'); await sleep(500); await H.equals();
  // (the sheet "The 2 lines below use its answer …": its first button works them out again too)
  await H.page.waitForFunction(() => document.querySelector('#sheet.open button'), null, { timeout: 60000 }); await sleep(400);
  await H.page.evaluate(() => document.querySelector('#sheet.open button').click()); await sleep(6000); await H.back();
  const out = (await H.hist()).filter((h) => [4, 12, 13].indexOf(h.n) >= 0).map((h) => [h.n, h.expr, h.result]);
  for (const e of ['#4 + #12', 'ans * 2', 'svf(2.5) + svv', '#1 mod 1000007', '#2 * 7 - 1', '#31 * 2', '5 m', '5 L to mL', '#35 + 1']) { const r = await H.calc(typed(fm, e), 60000); out.push([e, r.result || r.msg]); }
  return out;
}
module.exports = { look, goOn, IT, chromium, sleep, FORMATS, typed, inflate, deflate, serve, start };
