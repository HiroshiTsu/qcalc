// QCalc 2.6.0 (fix/left-words-260; handoff/next-260/LEFT.md, L30 to L36): what was known and left, all of it in 2.6.0.
//   LW01 (L31) a row of categories that goes on has a button at its end (the lists of functions, units and constants, the units to choose, Tools, the samples of a graph), 48 px to touch, and none where all fit
//   LW02 (L31) it opens the row: every button seen whole, none past the side; one tapped is chosen and it is a row again with it in sight; Back closes it, and not the screen; 320 px, text 200 %, ten languages
//   LW03 (L31) a group of Tools chosen in the open row is the one the list goes to   LW04 (L30) French: on the screens no ordinary space before : ; ? ! » nor after «
//   LW05 (L35) what the functions do, in the nine other languages: none is left in English, and a word of the English still finds it   LW06 (L36) no material and no weight below 0
// Usage: node tests/ui/test-left260.js http://127.0.0.1:8787/ [LW02 …]
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), ONLY = ARGS.words(/^LW\d+$/), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
(async () => {
  const errs = [], browser = await chromium.launch();
  const open = async (o = {}) => {
    const c = await browser.newContext({ viewport: { width: o.w || 360, height: o.h || 780 }, hasTouch: true, isMobile: true, locale: 'en-US' }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(([lang, fs]) => {
      if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ lang, 'dev.fontscale': fs, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v));
    }, [o.lang || 'en', o.fs || 1]);
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500);
    return p;
  };
  const part = async (ids, f) => { if (ONLY.length && !ids.some((x) => ONLY.includes(x))) return; try { await f(); } catch (e) { check(ids[0], 'done to the end', false, String(e && e.stack || e)); } };
  const calc = async (p, l) => { for (const x of l) { await p.locator('#expr').fill(x); await enter(p); } };
  const line = async (p, n, key) => {
    const m = p.locator('#history .h-item').filter({ has: p.locator('.h-no', { hasText: new RegExp('^#' + n + '$') }) }).first().locator('.h-more');
    await m.scrollIntoViewIfNeeded(); await sleep(150); await m.evaluate((b) => b.click()); await p.waitForSelector('#sheet.open'); await sleep(350); await p.locator('#sheet.open button[data-key="' + key + '"]').evaluate((b) => b.click()); await sleep(450);
  };
  const toast = (p) => p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show') ? t.textContent : ''; });
  const tool = async (p, id) => { await p.evaluate(async (id) => {
    for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); }
    window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]').click();
  }, id); await sleep(1500); };
  const shown = (p, s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => x.textContent.trim()), s);
  const put = (p, s, i, v) => p.evaluate(([s, i, v]) => { const x = Array.from(document.querySelectorAll('.panel.open ' + s))[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [s, i, v]);

  const lists = async (p) => { await p.evaluate(() => { document.querySelector('#btn-menu').click(); document.querySelector('#drawer [data-menu="lists"]').click(); }); await p.waitForSelector('.panel.open .list-tabs'); await sleep(2000); };
  // the last band in sight: its button, its buttons
  const band = (p) => p.evaluate(() => {
    const b = Array.from(document.querySelectorAll('.band')).filter((x) => x.offsetWidth && x.closest('.panel.open, .convpane')).pop(); if (!b) return null;
    const s = b.firstElementChild, m = b.querySelector('.band-all'), r = (e) => e.getBoundingClientRect(), f = r(s);
    return { more: !m.hidden && m.offsetWidth > 0, text: m.textContent, high: r(m).height, right: Math.round(innerWidth - r(m).right), open: b.classList.contains('band-open'), goes: s.scrollWidth > s.clientWidth + 1, n: s.children.length,
      cut: Array.from(s.children).filter((x) => { const q = r(x); return q.left < f.left - 1 || q.right > f.right + 1; }).length, wide: document.documentElement.scrollWidth - innerWidth, on: (() => { const o = s.querySelector('.on'); if (!o) return null; const q = r(o); return q.left >= f.left - 1 && q.right <= f.right + 1; })() };
  });
  const tap = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.band')).filter((x) => x.offsetWidth && x.closest('.panel.open, .convpane')).pop().querySelector('.band-all').click());
  await part(['LW01', 'LW02', 'LW03'], async () => {
    const seen = {}, bad = [];
    let p = await open({ lang: 'ja' }); await lists(p);
    for (const [i, n] of [[0, 'functions'], [1, 'units'], [2, 'constants']]) { await p.evaluate((i) => document.querySelectorAll('.panel.open .list-tabs button')[i].click(), i); await sleep(1500); seen[n] = await band(p); }
    await p.evaluate(() => document.querySelectorAll('.panel.open .list-tabs button')[0].click()); await sleep(1200);
    await tap(p); await sleep(200); const a = await band(p); await p.evaluate(() => window.qalcBack()); await sleep(300); const b = await band(p);
    check('LW02', 'Back closes the open row, and not the screen', a.open && !!b && !b.open, [a, b]);
    await tap(p); await sleep(200); await p.evaluate(() => { const l = document.querySelectorAll('.panel.open .cats button'); l[l.length - 1].click(); }); await sleep(500); const c = await band(p), rows = await p.evaluate(() => new Set(Array.from(document.querySelectorAll('.panel.open .item .c')).map((x) => x.textContent.split(' / ')[0])).size);
    check('LW02', 'the one tapped is chosen, in a row again, in sight', !c.open && c.on === true && rows === 1, [c, rows]);
    await tool(p, 'convert'); await p.evaluate(() => document.querySelector('.panel.open .cur-btn').click()); await sleep(900); seen.choose = await band(p);
    await p.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } window.qalcOpen('tools'); }); await sleep(900); seen.tools = await band(p);
    await tap(p); await sleep(300); const want = await p.evaluate(() => { const l = Array.from(document.querySelectorAll('.tool-jump button')), x = l[l.length - 3]; x.click(); return x.textContent.trim(); }); await sleep(1300);
    const at = await p.evaluate(() => { const j = document.querySelector('.tool-jump').getBoundingClientRect().bottom, h = Array.from(document.querySelectorAll('.tool-lists .section-title')).find((x) => x.getBoundingClientRect().bottom > j); return [h.textContent.trim(), Math.round(h.getBoundingClientRect().top - j)]; });
    check('LW03', 'Tools goes to the group chosen in the open row', at[0] === want && at[1] >= 0 && at[1] < 60, [want, at]);
    await p.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } document.querySelector('#btn-menu').click(); document.querySelector('#drawer [data-menu="plot"]').click(); }); await sleep(4000); seen.samples = await band(p);
    check('LW01', 'the button at the end of six rows', Object.values(seen).every((x) => x && (x.more ? x.high >= 47.5 && x.right >= 0 && x.right < 40 : !x.goes)) && ['functions', 'units', 'tools', 'samples'].every((k) => seen[k].more), seen);
    await p.context().close();
    for (const o of [{ lang: 'en', w: 320 }, { lang: 'ja', fs: 2 }, { lang: 'de', w: 320, fs: 2 }, { lang: 'es' }, { lang: 'fr', fs: 2 }, { lang: 'it' }, { lang: 'pt-BR', fs: 2 }, { lang: 'id' }, { lang: 'ko' }, { lang: 'zh-TW', fs: 2 }, { lang: 'en', w: 1000, h: 800 }]) {
      p = await open(o); await lists(p); const x = await band(p); if (o.w === 1000) { if (x.more !== x.goes && x.more) bad.push([o, x]); await p.context().close(); continue; }
      await tap(p); await sleep(300); const y = await band(p); if (!x.more || x.wide > 1 || !y.open || y.cut || y.wide > 1 || y.text === x.text) bad.push([o, x, y]); await p.context().close();
    }
    check('LW02', 'open, every button whole: ten languages, 320 px, text 200 %', !bad.length, bad);
  });
  await part(['LW04'], async () => {
    const p = await open({ lang: 'fr' }), bad = [], look = async (n) => { for (const t of await p.evaluate(() => { const o = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const e = w.currentNode.parentElement; if (e && e.offsetParent && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(e.tagName)) o.push(w.currentNode.data); } return o; })) if (/\p{L} [:;?!»](?=[\s\u00a0).,]|$)|« /u.test(t)) bad.push([n, t.slice(0, 80)]); };
    for (const id of ['loan', 'percent', 'profile', 'tanks', 'cad', 'ruler', 'memo', 'convert', 'sets', 'regex']) { try { await tool(p, id); } catch (e) { bad.push([id, String(e).slice(0, 80)]); } await look(id); }
    await lists(p); await look('lists'); await p.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } document.querySelector('#btn-menu').click(); document.querySelector('#drawer [data-menu="settings"]').click(); }); await sleep(900); await look('settings');
    check('LW04', 'no line of French begins with its sign', !bad.length, bad); await p.context().close();
  });
  await part(['LW05'], async () => {
    const all = async (p) => { for (let k = 0, n = -1; k < 40; k++) { const m = await p.evaluate(() => { const b = document.querySelector('.panel.open .panel-body'); b.scrollTop = b.scrollHeight; return document.querySelectorAll('.panel.open .item').length; }); if (m === n && k > 4) break; n = m; await sleep(150); } return p.evaluate(() => Object.fromEntries(Array.from(document.querySelectorAll('.panel.open .item')).map((x) => [x.querySelector('.n').textContent.split('(')[0], (x.querySelector('.d') || {}).textContent || '']))); };
    const e = await open({}); await lists(e); const en = await all(e), names = Object.keys(en).filter((k) => en[k]), bad = []; await e.context().close();
    for (const lang of ['ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
      const p = await open({ lang }); await lists(p); const now = await all(p), left = names.filter((k) => k in now && (!now[k] || now[k] === en[k]));
      await p.locator('.panel.open .search').fill('annuity'); await sleep(700); const f = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .item .n')).map((x) => x.textContent.split('(')[0]));
      // ((2.6.0, the owner's answer of 01-02) the English name is not beside the name any more, in any of the nine; the row opened has it, and the search above finds it)
      const row = await p.evaluate(async () => { const r = Array.from(document.querySelectorAll('.panel.open .item')).find((x) => x.querySelector('.n').textContent.startsWith('ipmt')); if (!r) return null; const shown = (x) => !!x && x.offsetHeight > 0, was = shown(r.querySelector('.e')); (r.querySelector('.n')).click(); await new Promise((g) => setTimeout(g, 300)); const e = document.querySelector('.panel.open .item.expanded .e'); return { was, e: shown(e) ? e.textContent : '', lang: e && e.lang }; });
      if (!row || row.was || !/[a-z]{4}/i.test(row.e) || row.lang !== 'en') bad.push([lang, 'the English name', row]);
      if (left.length || Object.values(now).filter(Boolean).length < 200 || !f.includes('ipmt')) bad.push([lang, left.slice(0, 8), Object.values(now).filter(Boolean).length, f]); await p.context().close();
    }
    check('LW05', 'what the functions do, in nine languages', names.length >= 200 && !bad.length, [names.length, bad]);
  });
  await part(['LW06'], async () => {
    const p = await open({ lang: 'ja' }); await tool(p, 'profile');
    const set = async (rows) => { await p.evaluate((rows) => { const t = document.querySelectorAll('.panel.open .pf-table'); rows.forEach((v, i) => { const x = t[1].querySelectorAll('input')[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, rows); await sleep(600); /* (until it has said something, and that stays: the first one waits for the engine) */ await p.waitForFunction(() => { const t = Array.from(document.querySelectorAll('.panel.open .geo-out, .panel.open .geo-msg')).map((x) => x.textContent).join('|'), was = window.__said; window.__said = t; return t.replace(/\|/g, '').trim() && !/…/.test(t) && t === was; }, null, { polling: 500, timeout: 60000 }).catch(() => {}); return [await shown(p, '.geo-out .geo-name'), await shown(p, '.geo-out .geo-val'), (await shown(p, '.geo-msg')).join()]; };
    const a = await set(['0', '900', '1', '900']), b = await set(['0', '5', '60', '5']);
    check('LW06', 'the inner larger than the outer: no value below 0', /外側より大きい/.test(a[2]) && a[0].length >= 3 && !a[1].some((x) => /−/.test(x)) && !a[0].some((x) => /^(材料|重さ)/.test(x)) && b[0].some((x) => /^材料/.test(x)) && b[0].some((x) => /^重さ/.test(x)), [a, b]);
    await p.context().close();
  });
  if (!ONLY.length) check('LW--', 'no page errors', !errs.length, errs);
  console.log(passed + ' passed, ' + failed + ' failed');
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
