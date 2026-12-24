// The screens of the page counted by the four measures of appendix E (2.2.1, D-106; QCalc実装5): nothing wider than the screen, cut or
// drawn over something else; 48 px to tap; 4.5:1 of a text against what is behind it; a name to read aloud. What is counted and how:
// tests/ui/lib-ui-audit.js; which screens: tests/ui/lib-ui-screens.js (the tools from the list of Tools itself: a new one is looked at).
//   BASE=http://127.0.0.1:8787/ node tests/ui/test-uiaudit221.js [--write] [--shots <folder>] [--only <regexp of the screens>] [size/language[/dark][/fs] …]
// The numbers of now are the limit (tests/ui/ui-audit-limits.json, by configuration, screen and measure: what is not there is 0), and only
// go down: more than the limit stops the test with each fault and its place; fewer says which limits can go down (--write writes them:
// it never writes a number higher than the one there). MOST: the sum of each measure, here too, so that a limit is not raised in the file
// alone. First UA00: a fault of each kind put into the page must be counted (the measure itself works). The exit status is the verdict.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const { audit } = require('./lib-ui-audit.js');
const { GIAC, LOOKS, LOOK_SCREENS, STARTS, screens, home, still, LINES, sleep } = require('./lib-ui-screens.js');
const FILE = path.join(__dirname, 'ui-audit-limits.json');
// (tap 1040 → 1067: Giac's four answers have limits since release-prep2-221; all of them are keys and fields of the calculator, seen at the same sizes on its other screens)
// ((fix/ui-last-221) dots 68 → 45, over 14 → 0, tap 1067 → 1035: the names of the forms, the box of Σ measured by its letters, the menu of a line really open)
// ((batch rr) tap 1028 → 1030: the button Details of the line 2+3) on hist-search of two forms, see ui-audit-limits.json)
// (2.3.0, feature/ui-230 on batch b10: 1028 → 938 with Simple / Functions / Convert, and the 2 of batch rr above: 940)
// ((2.2.1, b22) tap 1030 → 1032: the ▾ of the one-line hint while typing, 42 and 44 px high at the largest letters. The limit was measured on b21, where NG-150 had
// cut the field and the hint had more room; it is the screen of 2.2.0 again, and a tap anywhere on that line opens it too)
// (2.3.0, D-173 and fix/screens-round3-230: tap 940 → 923, dots 43 → 39, cut 2 → 0: the number of a line is a button now, the views of the 3D graph cover no button)
const MOST = { wide: 0, cut: 0, dots: 39, over: 0, split: 0, tap: 923, color: 0, name: 0 };
// every language at 360 px, the longest also at 320, with the text at 200 %, on its side and wide; the dark look twice
const CONFIGS = ['360x740/en', '360x740/ja', '360x740/de', '360x740/es', '360x740/fr', '360x740/it', '360x740/pt-BR', '360x740/id', '360x740/ko', '360x740/zh-TW',
  '320x640/de', '320x640/ja/dark', '320x640/es/fs', '411x891/fr/fs/dark', '740x360/de', '640x900/fr', '900x1000/de',
  // (a colour and two of the calculators of QCalc Pro, on the screens of LOOK_SCREENS; all twelve: --looks; what is tapped has the size of 360x740/en there)
  '360x740/en/theme:green', '360x740/en/skin:silver', '360x740/en/skin:navy/dark'];
const COMMA = ['de', 'es', 'fr', 'it', 'id', 'pt-BR'];
// (the server as an argument too, as tests/server/run_all.py gives it to every test: it was read as a size of the screen, and nothing was looked at)
const given = process.argv.slice(2), args = given.filter((a) => !/^https?:/.test(a));
const BASE = given.find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/';
const opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const shots = opt('--shots'), only = opt('--only'), wi = args.indexOf('--write'), write = wi >= 0 && !!args.splice(wi, 1);
// (UI_PART=1/2, 2/2: every second configuration, for two jobs of the CI side by side)
const part = /^(\d+)\/(\d+)$/.exec(process.env.UI_PART || '');
const li = args.indexOf('--looks'); if (li >= 0) args.splice(li, 1, ...LOOKS.map((l) => '360x740/en/' + l));
const configs = args.length ? args : part ? CONFIGS.filter((c, i) => i % part[2] === part[1] - 1) : CONFIGS;
const KINDS = Object.keys(MOST);
const errors = [];

async function open(browser, cfg, more) {
  const [size, lang, ...f] = cfg.split('/'), [w, h] = size.split('x').map(Number);
  const kind = f.map((x) => x.split(':')).find((x) => x.length === 2), look = kind ? { [kind[0]]: kind[1], appearance: f.includes('dark') ? 'dark' : 'light' } : null;
  return lib.open(browser, BASE, { errors }, { w, h, lang, numfmt: COMMA.includes(lang) ? 'comma' : 'dot', dark: f.includes('dark'), fresh: !!(more && more.fresh), locale: more && more.fresh ? { ja: 'ja-JP', de: 'de-DE' }[lang] || lang : 'en-US',
    store: Object.assign({}, look ? { settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, look) } : {}, f.includes('fs') ? { 'dev.fontscale': 2 } : {}, more && more.store) });
}
const measure = (page, o) => page.evaluate('(' + audit.toString() + ')(' + JSON.stringify(o || {}) + ')');

// UA00: one fault of each kind added to the menu, counted
async function selfCheck(browser) {
  const H = await open(browser, '360x740/en'), p = H.page;
  await p.evaluate(() => document.getElementById('btn-menu').click());
  await sleep(500);
  const before = await measure(p);
  await p.evaluate(() => {
    const d = document.createElement('div');
    d.innerHTML = '<button style="width:20px;height:20px;padding:0;margin:20px;display:block" aria-label="small">a</button><button style="width:60px;height:60px;display:block"></button>' +
      '<p style="color:#bbb;background:#fff">Pale words</p><p style="width:700px;white-space:nowrap">Words that go on and on past the edge of the screen and are not seen by anyone</p>' +
      '<p style="width:60px;overflow:hidden;white-space:nowrap">Words that are cut here</p><p style="width:60px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">Words that are shortened</p>' +
      '<p style="width:60px;overflow-wrap:anywhere">Temperaturunterschied</p>' +
      '<p style="margin:0">Words under others</p><p style="margin:-18px 0 30px">Words over others</p>';
    document.getElementById('drawer').append(d);
  });
  const after = await measure(p), missed = KINDS.filter((k) => !(after[k].length > before[k].length));
  await H.ctx.close();
  console.log((missed.length ? 'FAIL' : 'PASS') + ' UA00  a fault of each kind put into the page is counted' + (missed.length ? '  | not counted: ' + missed.join(', ') : ''));
  return !missed.length;
}

async function walk(browser, cfg) {
  const H = await open(browser, cfg), R = {};
  // (each line is in the history before the next: on a busy computer one was missing now and then, and the lines counted on "calc" were others)
  for (const [i, e] of LINES.entries()) {
    await H.calc(COMMA.includes(cfg.split('/')[1]) ? e.replace('.', ',') : e); // (50000*1.1 with "," set was refused, and never in the history there)
    await H.page.waitForFunction((n) => { const t = localStorage.getItem('qalc.history') || '[]'; try { return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).length >= n; } catch (x) { return false; } }, i + 1, { timeout: 60000 }).catch(() => { throw new Error('the line ' + e + ' did not come'); });
  }
  const tools = await H.page.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 500)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
  if (tools.length < 40) throw new Error(cfg + ': the list of Tools has only ' + tools.length);
  // (--looks: the screens of LOOKS; a server with Giac: its answers too)
  const giac = !cfg.includes(':') && await H.page.evaluate(() => fetch('__dev/giac').then((r) => r.json()).then((o) => o === true).catch(() => false));
  for (const s of screens(tools).concat(giac ? GIAC : [])) {
    if (cfg.includes(':') && !s.quiet && !LOOK_SCREENS.test(s.id)) continue;
    if (only && !s.quiet && !new RegExp(only).test(s.id)) continue;
    let a = null;
    try {
      await home(H.page);
      if (await s.run(H) === false || s.quiet) continue;
      await H.page.evaluate(() => document.getElementById('toast').classList.remove('show')); // (a short message of the screen before)
      await still(H.page);
      // (what the screen says it opens is open: a tap that did nothing measured the calculator again, as the menu of a line did)
      const got = await H.page.evaluate(() => ({ sheet: !!document.querySelector('#sheet.open'), panel: (Array.from(document.querySelectorAll('.panel.open')).pop() || { dataset: {} }).dataset.panel || '' }));
      // (no word of the program where a value is missing: a tap on an answer of AR said "undefined", a file without a date "null"; the engine's
      // own names of arguments, .item .n, may say undefined)
      const bare = await H.page.evaluate(() => { const r = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app'), w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) if (/\bundefined\b|\[object |\bNaN\b|^\s*null\s*$/.test(n.data) && !n.parentElement.closest('.item .n, .item .d, code, script, style, option, .manual')) return n.parentElement.className + ': ' + n.data.slice(0, 80); return ''; });
      if (bare) throw new Error('a word of the program: ' + bare);
      const want = (s.opens || []).filter((x) => x.startsWith('panel ')).map((x) => x.slice(6));
      if (want.length ? !want.some((w) => (w.endsWith('*') ? got.panel.startsWith(w.slice(0, -1)) && got.panel : got.panel === w)) : (s.opens || []).length && !got.sheet) throw new Error('did not open ' + s.opens.join(', '));
      if (shots) await H.page.screenshot({ path: path.join(shots, cfg.replace(/[^\w.-]+/g, '-') + '_' + s.id + '.jpg'), type: 'jpeg', quality: 60 });
      a = await measure(H.page, { tap: s.tap !== false && !cfg.includes(':'), few: s.long, hist: s.id === 'calc' || /^hist-s/.test(s.id) });
    } catch (e) { R[s.id] = { error: String(e.message).split('\n')[0] }; continue; }
    R[s.id] = a;
  }
  const kept = await H.page.evaluate(() => JSON.parse(((t) => (t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history') || '[]')));
  await H.ctx.close();
  for (const [id, m] of STARTS) if ((!cfg.includes(':') || LOOK_SCREENS.test(id)) && (!only || new RegExp(only).test(id))) {
    try {
      const G = await open(browser, cfg, m.lines ? { store: Object.assign({ history: kept }, m.store) } : m);
      if (m.url) { await G.page.goto(BASE + m.url); await sleep(1500); }
      if (m.run) await m.run(G);
      await sleep(600);
      await G.page.evaluate(() => document.getElementById('toast').classList.remove('show'));
      await still(G.page);
      if (shots) await G.page.screenshot({ path: path.join(shots, cfg.replace(/[^\w.-]+/g, '-') + '_' + id + '.jpg'), type: 'jpeg', quality: 60 });
      R[id] = await measure(G.page, { tap: m.tap !== false && !cfg.includes(':'), hist: m.hist });
      await G.ctx.close();
    } catch (e) { R[id] = { error: String(e.message).split('\n')[0] }; }
  }
  return R;
}

(async () => {
  const limits = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  let bad = await selfCheck(browser) ? 0 : 1, lower = 0, looked = 0;
  const left = configs.slice(), result = {};
  await Promise.all(Array.from({ length: Number(process.env.UI_JOBS) || 6 }, async () => { while (left.length) { const c = left.shift(); try { result[c] = await walk(browser, c); } catch (e) { result[c] = { start: { error: String(e.message).split('\n')[0] } }; } } }));
  await browser.close();
  const told = [];
  const next = JSON.parse(JSON.stringify(limits));
  for (const cfg of configs) {
    const lim = limits[cfg] || {}, out = {}, more = [];
    for (const [id, a] of Object.entries(result[cfg])) {
      looked++;
      if (a.error) { bad++; more.push('  ' + id + ': not looked at: ' + a.error); told.push(cfg + ' ' + id + ' not looked at: ' + a.error); if (lim[id]) out[id] = lim[id]; continue; }
      for (const k of KINDS) {
        const n = a[k].length, l = (lim[id] || {})[k] || 0;
        if (n > l && !(write && !(cfg in limits))) { bad++; more.push('  ' + id + ' ' + k + ': ' + n + ' (limit ' + l + ')'); told.push(cfg + ' ' + id + ' ' + k + ' ' + n + '>' + l + ' ' + JSON.stringify(a[k][0]).slice(0, 160)); for (const f of a[k].slice(0, 6)) more.push('      ' + JSON.stringify(f)); }
        if (n < l) lower++;
        const keep = write && !(cfg in limits) ? n : Math.min(n, l);
        if (keep) (out[id] = out[id] || {})[k] = keep;
      }
    }
    // (without Giac its answers are not looked at: their limits stay)
    for (const { id } of GIAC) if (lim[id] && !(id in result[cfg])) out[id] = lim[id];
    // (a configuration whose page did not start: its limits stay as they are)
    if (result[cfg].start) { /* kept */ } else if (!only) next[cfg] = out;
    else for (const id of Object.keys(result[cfg])) { next[cfg] = next[cfg] || {}; if (out[id]) next[cfg][id] = out[id]; else delete next[cfg][id]; }
    console.log((more.length ? 'FAIL' : 'PASS') + ' UA  ' + cfg + ': ' + Object.keys(result[cfg]).length + ' screens' + (more.length ? '\n' + more.join('\n') : ''));
  }
  // (in the CI, what failed as annotations of the run too: read without the log)
  if (process.env.GITHUB_ACTIONS && told.length) for (let i = 0; i < Math.min(told.length, 60); i += 12) console.log('::error title=ui-audit::' + told.slice(i, i + 12).join('%0A'));
  const sum = Object.fromEntries(KINDS.map((k) => [k, Object.values(write ? next : limits).reduce((n, c) => n + Object.values(c).reduce((m, s) => m + (s[k] || 0), 0), 0)]));
  if (write) { fs.writeFileSync(FILE, JSON.stringify(next, null, 1) + '\n'); console.log('written: ' + path.relative(process.cwd(), FILE)); }
  console.log('limits in all: ' + JSON.stringify(sum) + '  MOST: ' + JSON.stringify(MOST));
  for (const k of KINDS) if (sum[k] > MOST[k]) { bad++; console.log('FAIL UA99  the limits of ' + k + ' add up to ' + sum[k] + ', more than ' + MOST[k]); }
  if (errors.length) { bad++; console.log('FAIL UA98  errors of the page: ' + errors.slice(0, 5).join(' | ')); }
  if (lower) console.log(lower + ' limits can go down: run it with --write');
  console.log('\n' + looked + ' screens looked at, ' + bad + ' failed');
  process.exitCode = bad ? 1 : 0;
})();
