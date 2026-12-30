// The shared parts of the four invariant tests of stage 0 (handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21):
// tests/ui/test-i1-noeffects.js, test-i2-display.js, test-i3-lastwins.js and test-i4-fresh.js. Not a test by itself.
//
// Each test runs its cases with the app's engine (tests/server/dev_server.py) and its page, and says "N passed, M failed". The cases that
// fail on the version tested and are known (tests/ui/invariants-known.json: the case, why, and who fixes it) do not stop it: until stage 1
// to 3 and the engine's own check are in, their number is the limit (the owner's decision of 12-21 14:37). The exit status is 1 when a
// case fails that is not known (a new fault: report it), and when a known case passes (take it out of the list: the limit goes down).
// KNOWN=none runs as if no case were known (to see every failure of an older version).
const fs = require('fs');
const path = require('path');
const lib = require('./lib-review210.js');
const { sleep } = lib;

// ((K10) a text of the page in a language by its id: tr('<id>', English, Japanese) in app.js, the other languages in i18n-<lang>.js and
// i18n-<lang>-tools.js; the English text when the language has none)
const ASSETS = path.join(__dirname, '..', '..', 'app', 'assets');
const textCache = {};
function textOf(id, lang) {
  const key = (lang || 'en') + ' ' + id;
  if (key in textCache) return textCache[key];
  const src = textCache.app || (textCache.app = ['app.js', 'qc-keys.js'].map((f) => path.join(ASSETS, f)).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n'));
  const q = "'(?:[^'\\\\]|\\\\.)*'|\"(?:[^\"\\\\]|\\\\.)*\"";
  const m = new RegExp("trf?\\('" + id.replace(/\./g, '\\.') + "',\\s*(" + q + "),\\s*(" + q + ")").exec(src);
  const un = (x) => (x ? eval(x) : ''); // (a quoted text of the page's own source)
  let t = m ? un(m[1]) : '';
  if (m && lang === 'ja') t = un(m[2]);
  else if (lang && lang !== 'en') {
    for (const f of ['i18n-' + lang + '.js', 'i18n-' + lang + '-tools.js']) {
      const file = path.join(ASSETS, f);
      if (!fs.existsSync(file)) continue;
      const window = {};
      new Function('window', fs.readFileSync(file, 'utf8'))(window);
      const all = Object.assign({}, ((window.QCALC_I18N || {})[lang] || (() => ({})))().texts || {}, ((window.QCALC_I18N_TOOLS || {})[lang] || (() => ({})))());
      if (all[id]) { t = all[id]; break; }
    }
  }
  return (textCache[key] = t);
}

const KNOWN_FILE = path.join(__dirname, 'invariants-known.json');
function counter(test) {
  let known = {};
  // ((K10) and, in a variant, the cases known to fail there: "I1@de-lima" beside "I1")
  try { const f = process.env.KNOWN === 'none' ? {} : JSON.parse(fs.readFileSync(KNOWN_FILE, 'utf8')); known = Object.assign({}, f[test] || {}, (process.env.INV_VARIANT && f[test + '@' + process.env.INV_VARIANT]) || {}); } catch (e) { known = {}; }
  const C = { passed: 0, failed: 0, errors: [], fails: [], knownFails: [], fixed: [] };
  C.check = (id, name, ok, detail) => {
    if (ok) C.passed++; else { C.failed++; C.fails.push(id); }
    const k = known[id];
    if (!ok && k) C.knownFails.push(id);
    if (ok && k) C.fixed.push(id);
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (!ok && k ? '  [known: ' + k.why + ']' : '') + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, ok ? 300 : Number(process.env.LONG) || 1200) : ''));
  };
  C.skip = (id, name, why) => console.log('SKIP ' + id + '  ' + name + '  | ' + why);
  // ((2.2.1, stage 3, K8) the keys a page left in its storage that the page's registry does not know (QalcCore.persist.PAGE_KEYS): a key
  // saved without its kind and its part of the reset and the data file stops the test (a page with no registry, before stage 3: none)
  C.unregistered = new Set();
  C.done = () => {
    if (C.unregistered.size) console.log('KEYS NOT REGISTERED (QalcCore.persist.PAGE_KEYS): ' + Array.from(C.unregistered).join(', '));
    const fresh = C.fails.filter((id) => !known[id]).concat(C.unregistered.size ? ['K8'] : []);
    console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed' + (C.knownFails.length ? ' (known: ' + C.knownFails.join(', ') + ')' : ''));
    if (fresh.length) console.log('NEW FAULTS (not in tests/ui/invariants-known.json): ' + fresh.join(', '));
    if (C.fixed.length) console.log('PASSING NOW (take them out of tests/ui/invariants-known.json): ' + C.fixed.join(', '));
    process.exitCode = fresh.length || C.fixed.length ? 1 : 0;
  };
  return C;
}
// the page with a setting or a store of its own (lib-review210's open): o.settings are put over its settings
// ((2.2.1, K10, the review of 12-21 18:26 【３】) the same tests where the phone is elsewhere: INV_VARIANT=de-lima (the browser in German,
// the time of Lima), ja-tokyo (Japanese, the time of Tokyo), new (a first use: nothing kept before). ((2.2.1, the owner 12-22) the page in
// German and in Japanese too: the tests find what they tap by its data-* (data-key of a sheet's button, data-menu of the menu, data-act of
// a button of a panel …) and read a text of the page by its id (textOf), not by its English words)
const VARIANTS = { 'de-lima': { lang: 'de', locale: 'de-DE', tz: 'America/Lima' }, 'ja-tokyo': { lang: 'ja', locale: 'ja-JP', tz: 'Asia/Tokyo' }, new: { fresh: true } };
const VARIANT = process.env.INV_VARIANT || '';
if (VARIANT && !VARIANTS[VARIANT]) throw new Error('INV_VARIANT: not one of ' + Object.keys(VARIANTS).join(', '));
async function open(browser, BASE, C, o) {
  o = Object.assign({}, VARIANTS[VARIANT] || {}, o || {});
  // (settings of its own: put in by the init script of lib-review210 with its own, as qalc.settings)
  if (o.settings) o.store = Object.assign({}, o.store, { settings: Object.assign({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }, o.settings) });
  const H = await lib.open(browser, BASE, C, o);
  const close = H.ctx.close.bind(H.ctx);
  H.ctx.close = async () => {
    try {
      const keys = await H.page.evaluate(() => {
        const P = window.QalcCore && window.QalcCore.persist;
        if (!P || !P.PAGE_KEYS) return [];
        const R = P.registry(P.PAGE_KEYS), out = [];
        for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('qalc.') === 0 && !R.entry(k)) out.push(k); }
        return out;
      });
      for (const k of keys) C.unregistered.add(k);
    } catch (e) { }
    return close();
  };
  // what is asked of the engine (the requests of the page, as sent): window.__asks
  await H.page.evaluate(() => {
    window.__asks = [];
    const d = window.QalcDev;
    if (d && d.send && !d.__watched) { const s = d.send.bind(d); d.send = (line) => { try { window.__asks.push(JSON.parse(line)); } catch (e) { } return s(line); }; d.__watched = true; }
  });
  H.asks = () => H.page.evaluate(() => window.__asks.slice());
  // the user's variables and functions of the page's own engine (user_defs, sent through the test server's bridge with an id of its own
  // and its reply taken before the page sees it: after every request sent before it), and whether a name is one of them
  H.defs = () => H.page.evaluate(() => new Promise((resolve) => {
    const B = window.QalcBridge, id = 900000000 + Date.now() % 1e6 * 100 + (window.__askNo = ((window.__askNo || 0) + 1) % 100), orig = B.receiveText;
    const t = setTimeout(() => { B.receiveText = orig; resolve(null); }, 90000);
    B.receiveText = (line) => { try { const o = JSON.parse(line); if (o && o.id === id) { clearTimeout(t); B.receiveText = orig; for (const v of [].concat(o.variables || [], o.functions || [])) for (const n of ['name', 'value', 'expr', 'title']) if (typeof v[n] === 'string') v[n] = v[n].replace(/__v(?![\p{L}\p{N}_])/gu, ''); /* (b is b__v in the engine, NG-844) */ resolve(o); return undefined; } } catch (e) { } return orig(line); };
    window.QalcDev.send(JSON.stringify({ id, cmd: 'user_defs' }));
  }));
  H.defined = async (name) => { const d = await H.defs(); return !!d && [].concat(d.variables || [], d.functions || []).some((v) => v.name.replace(/__v$/, '') === name); };
  // the value of a name, worked out in the input field ('' when it has none: not defined)
  H.value = async (name) => { const r = await H.calc(name); return r.result == null ? '' : String(r.result); };
  H.back = () => H.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(300); } });
  // the graph (2D or 3D): its box, a range, Draw
  H.graph = async (mode) => {
    await H.back();
    await H.menu('plot');
    await sleep(6000);
    await H.page.evaluate((mode) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.seg button')).find((x) => new RegExp('^' + mode).test(x.textContent.trim())); if (b && !b.classList.contains('on')) b.click(); }, mode || '2D');
    await sleep(2500);
  };
  H.draw = async (box, range, ms) => {
    await H.page.evaluate(([box, range]) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p;
      const ta = f.querySelector('textarea'); ta.value = box; ta.dispatchEvent(new InputEvent('input', { bubbles: true }));
      if (range) { const ins = Array.from(f.querySelectorAll('.plot-range input')).filter((i) => i.offsetParent); range.forEach((v, i) => { if (v !== null) { ins[i].value = v; ins[i].dispatchEvent(new InputEvent('input', { bubbles: true })); } }); }
      Array.from(f.querySelectorAll('button.btn.primary')).filter((b) => b.offsetParent)[0].click();
    }, [box, range || null]);
    await sleep(ms || 9000);
  };
  // what the page kept under the keys named (without "qalc."), as the next start of the app reads them: for the store of open()
  H.kept = (keys) => H.page.evaluate((keys) => {
    const out = {};
    for (const k of keys) {
      const line = localStorage.getItem('qalc.' + k);
      if (line === null) continue;
      const m = /^\u0001g\d+\u0001/.exec(line);
      try { out[k] = JSON.parse(m ? line.slice(m[0].length) : line); } catch (e) { }
    }
    return out;
  }, keys);
  // the history written as a CSV file (History › Export the history: the download of the page), and a CSV file read (History › Read a
  // history file; into a history that has lines, "Add them at the end"): the text of the toast
  H.exportCsv = async () => {
    const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 30000 }), H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); }
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(600);
      document.querySelector('#sheet.open button[data-key="export"]').click();
    })]);
    return fs.readFileSync(await dl.path(), 'utf8');
  };
  H.readCsv = async (text) => {
    const [fc] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 30000 }), H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); }
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(600);
      document.querySelector('#sheet.open button[data-key="import"]').click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(1500);
    await H.sheetKey('add');
    let toast = '';
    for (let i = 0; i < 60 && !toast; i++) { await sleep(300); toast = await H.page.evaluate(() => { const t = document.querySelector('#toast'); return t && t.classList.contains('show') ? t.textContent : ''; }); }
    await sleep(1500);
    return toast;
  };
  // the number format changed in the running page (Settings › Number format: 'dot', 'comma', 'space'), back to the calculator
  H.numfmt = async (v) => {
    await H.back();
    await H.menu('settings');
    await sleep(1500);
    const ok = await H.page.evaluate((v) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const sel = Array.from(p.querySelectorAll('select')).find((x) => Array.from(x.options).some((o) => o.value === 'comma') && Array.from(x.options).some((o) => o.value === 'space'));
      if (!sel) return false;
      sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }, v);
    await sleep(1500);
    await H.back();
    return ok;
  };
  // the lines of the history as kept (the generation of the store taken off)
  H.lines = () => H.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  // ((K10) by what does not change with the language) an item of the menu (data-menu: plot, settings, tools …); a button of the open sheet
  // by its key (data-key; the first of the keys given that is there); a button of the open panel (data-act); a text of the page by its id
  H.lang = o.fresh ? 'en' : o.lang || 'en';
  H.menu = (key) => H.page.evaluate((key) => { const b = document.querySelector('#drawer button[data-menu="' + key + '"]'); if (!b) throw new Error('no menu item ' + key); b.click(); }, key);
  H.sheetKey = (...keys) => H.page.evaluate((keys) => { for (const k of keys) { const b = document.querySelector('#sheet.open button[data-key="' + k + '"]'); if (b) { b.click(); return k; } } return false; }, keys);
  H.act = (name) => H.page.evaluate((name) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop() || document; const b = Array.from(p.querySelectorAll('[data-act="' + name + '"]')).find((x) => x.offsetParent); if (!b) return false; b.click(); return true; }, name);
  H.L = (id) => textOf(id, H.lang);
  // a button of the open panel by its text, or of the sheet
  H.tap = (re) => H.page.evaluate((src) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop() || document; const b = Array.from(p.querySelectorAll('button')).find((x) => new RegExp(src).test(x.textContent.trim()) && x.offsetParent); if (!b) return false; b.click(); return true; }, re.source);
  H.sheetTap = (re) => H.page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => new RegExp(src).test(x.textContent)); if (!b) return false; b.click(); return true; }, re.source);
  return H;
}
// a request straight to the test server's own engine (POST engine: one engine for all of them)
async function engineDefined(BASE, name) { const d = await engine(BASE, { cmd: 'user_defs' }); return [].concat(d.variables || [], d.functions || []).some((v) => v.name === name); }
let asked = 700000000; // (the numbers of these requests, one after another)
async function engine(BASE, req) {
  const r = await fetch(BASE.replace(/\/$/, '') + '/engine', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ id: ++asked }, req)) });
  return r.json();
}
module.exports = { chromium: lib.chromium, sleep, counter, open, engine, engineDefined, textOf };
