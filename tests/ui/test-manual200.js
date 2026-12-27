// QCalc 2.0.0 (group 6): the "?" of the tools of 2.0, and the user manual in the app in the ten languages
//   MH01 every tool of 2.0 (the index of IT math, the 27 tools of IT with the ruler, the CAD tool, AR measuring): its "?" (through the
//        card of Learn when one opens: its "How to use") opens the user manual at the section of the tool, at the top of the screen
//   MH02 a model of the CAD tool in the 3D view: "?" opens the section "Models in 3D" of the CAD tool (not the solids of the shapes)
//   MH03 the manual in the app at 360 px with the text at 200 %, in each of the ten languages: in the language, every section of 2.0
//        there, nothing wider than the screen (a table scrolls in its own box), no text cut (no box that hides what does not fit)
//   MH04 the web version (docs/manual/<lang>/index.html, with its photos) at 360 px with the text at 200 %, in each language: nothing
//        wider than the screen, no text past the edge (a table scrolls in its own box)
//   MH--  no page errors
// Usage: node test-manual200.js [base url] [languages, such as de,it]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANGS = ARGS.langs('en,ja,de,es,fr,ko,zh-TW,it,pt-BR,id');
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1500) : '')); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const LOCALE = { ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', ko: 'ko-KR', 'zh-TW': 'zh-TW', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', en: 'en-US' };
// the tools of IT and the sections of the manual their "?" opens (app.js: HELP)
const IT = { ruler: 'ruler', sets: 'sets', logic: 'logic', simplify: 'simplify', automata: 'automata', regex: 'regex', machines: 'machines', pcm: 'pcm', graph: 'graph-theory',
  pert: 'pert', pda: 'pda', turing: 'turing', numrep: 'numrep', circuit: 'circuit', coding: 'coding', syntax: 'syntax', algo: 'algo', prob: 'prob-more', linalg: 'linalg',
  sysperf: 'sysperf', mgmt: 'mgmt', ntheory: 'ntheory', ml: 'ml', prac: 'prac', testd: 'testd', emb: 'emb', gfx: 'gfx' };
// the sections of 2.0 that must be in every manual
const SECS200 = ['new-2-0', 'it', 'it-start', 'it-index', 'it-input', 'cad', 'cad-open', 'cad-2d', 'cad-3d', 'cad-measure', 'cad-values', 'cad-trial',
  'ar', 'ar-start', 'ar-dist', 'ar-height', 'ar-area', 'ar-box', 'ar-accuracy', 'graph-measure'].concat(Object.values(IT));
async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: o.h || 900 }, hasTouch: true, isMobile: true, locale: LOCALE[o.lang] || 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('mh')) return; sessionStorage.setItem('mh', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.settings', '{"natural":false}');
    } catch (e) { }
  }, [o]);
  if (o.big) await ctx.addInitScript(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important}'; document.addEventListener('DOMContentLoaded', () => document.head.append(st)); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(o.lang + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
const top = (page) => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? (p.querySelector('.ptitle') || {}).textContent || '' : ''; });
// "?" of the panel on top; a card of Learn: its "How to use"; then where the manual is
async function help(page) {
  const before = await top(page);
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.panel-bar .help-btn')).pop().click(); });
  await page.waitForFunction((b) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && ((p.querySelector('.ptitle') || {}).textContent || '') !== b; }, before, { timeout: 15000 }).catch(() => { });
  await sleep(500);
  const viaCard = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = p && p.querySelector('.lc-manual'); if (b && !p.querySelector('.manual-doc')) { b.click(); return (p.querySelector('.ptitle') || {}).textContent || true; } return false; });
  if (viaCard) { await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && p.querySelector('.manual-doc section[data-sec]'); }, null, { timeout: 15000 }).catch(() => { }); }
  await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && p.querySelector('.manual-doc section[data-sec]'); }, null, { timeout: 15000 }).catch(() => { });
  await sleep(600);
  const r = await page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), doc = p && p.querySelector('.manual-doc');
    if (!doc) return { manual: false, title: p ? (p.querySelector('.ptitle') || {}).textContent : '' };
    const b = p.querySelector('.panel-body'), br = b.getBoundingClientRect();
    // the section on top: the last one whose heading starts at or above the top of the screen (a few pixels below it allowed)
    let at = null;
    for (const s of doc.querySelectorAll('section[data-sec]')) { const h = s.querySelector('h1, h2, h3, h4') || s; if (h.getBoundingClientRect().top <= br.top + 8) at = s; }
    const h = at && (at.querySelector('h1, h2, h3, h4') || at);
    return { manual: true, sec: at ? at.dataset.sec : null, head: h ? h.textContent.slice(0, 70) : '', dy: h ? Math.round(h.getBoundingClientRect().top - br.top) : null, end: b.scrollTop + b.clientHeight >= b.scrollHeight - 2 };
  });
  r.card = viaCard;
  return r;
}
async function closeAll(page) {
  for (let i = 0; i < 8; i++) { const n = await page.evaluate(() => document.querySelectorAll('.panel.open').length); if (!n) break; await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.panel-bar .icon-btn').click(); }); await sleep(450); }
}
(async () => {
  const browser = await chromium.launch();
  // ---- MH01 and MH02 (English, 412 px)
  {
    const { ctx, page } = await open(browser, { lang: 'en' });
    const rows = [], bad = [];
    const run = async (name, sec, opener) => {
      await closeAll(page);
      await page.evaluate(opener[0], opener[1]);
      await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && p.querySelector('.panel-bar .help-btn'); }, null, { timeout: 30000 }).catch(() => { });
      await sleep(1200);
      const tool = await top(page);
      const r = await help(page);
      const ok = r.manual && r.sec === sec && (Math.abs(r.dy) <= 8 || r.end);
      rows.push([name, tool, sec, r.sec, r.head, r.dy, r.card]);
      if (!ok) bad.push([name, tool, sec, r]);
    };
    await run('itindex', 'it-index', [() => window.QalcPractice.itIndex(), null]);
    for (const [id, sec] of Object.entries(IT)) await run(id, sec, [(id) => window.QalcLearn.it(id), id]);
    await run('cad', 'cad', [() => window.QalcCad.open(), null]);
    await run('ar', 'ar', [() => window.QalcAR.open(), null]);
    for (const r of rows) console.log('     ' + r.map((x) => String(x)).join(' | '));
    check('MH01', 'the "?" of the index of IT math, the 27 tools of IT, CAD and AR measuring: the manual at the section of the tool, at the top (' + rows.length + ' tools)',
      rows.length === 30 && bad.length === 0, bad);
    // MH02 a model in the 3D view
    await closeAll(page);
    await page.evaluate(() => window.QalcCad.open({ sample: 'part' }));
    await page.waitForFunction(() => Array.from(document.querySelectorAll('.panel.open canvas')).some((c) => c.dataset.model && c.offsetParent), null, { timeout: 60000 }).catch(() => { });
    await sleep(1500);
    const t3 = await top(page);
    const r3 = await help(page);
    check('MH02', 'a model of the CAD tool in the 3D view: "?" opens "Models in 3D" of the CAD tool (cad-3d), not a card of the solids',
      r3.manual && r3.sec === 'cad-3d' && !r3.card && Math.abs(r3.dy) <= 8, [t3, r3]);
    await ctx.close();
  }
  // ---- MH03 the manual at 360 px, text 200 %, in each language
  const res = [];
  for (const lang of LANGS) {
    const { ctx, page } = await open(browser, { lang, w: 360, h: 740, big: true });
    // (the manual opened as from any tool: a card of Learn, then its "How to use"; the whole manual is checked, not only what is in sight)
    await page.evaluate(() => window.QalcLearn.open('graph', 'graph-2d'));
    await page.waitForSelector('.panel.open .lc-manual', { timeout: 15000 }).catch(() => { });
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .lc-manual')).pop(); if (b) b.click(); });
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p && p.querySelector('.manual-doc section[data-sec]'); }, null, { timeout: 30000 }).catch(() => { });
    await sleep(1200);
    const r = await page.evaluate((SECS) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), doc = p && p.querySelector('.manual-doc');
      if (!doc) return { doc: false };
      const W = document.documentElement.clientWidth, wide = [], cut = [];
      const name = (e) => (e.closest('section[data-sec]') || {}).dataset ? (e.closest('section[data-sec]').dataset.sec + ' ' + (e.className || e.tagName)) : (e.className || e.tagName);
      // every box: inside the screen unless in a table's own scroll box; none hides text that does not fit
      for (const e of p.querySelectorAll('*')) {
        if (e.closest('.m-tw') && !e.classList.contains('m-tw')) continue;
        const q = e.getBoundingClientRect();
        if (q.width && (q.right > W + 1 || q.left < -1)) wide.push(name(e) + ' ' + Math.round(q.left) + '–' + Math.round(q.right));
        const cs = getComputedStyle(e);
        if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.textOverflow === 'ellipsis') && e.scrollWidth > e.clientWidth + 1 && e.textContent.trim()) cut.push(name(e) + ' ' + e.scrollWidth + '>' + e.clientWidth);
        if ((cs.overflowY === 'hidden' || cs.overflowY === 'clip') && e.scrollHeight > e.clientHeight + 1 && e.textContent.trim() && !e.matches('.panel, .panel-body, body, html')) cut.push(name(e) + ' h ' + e.scrollHeight + '>' + e.clientHeight);
      }
      // every line of text: inside the screen (a long word that does not wrap shows here, not in its box)
      const tw = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT), rg = document.createRange();
      let n = 0, words = [];
      for (let t = tw.nextNode(); t; t = tw.nextNode()) {
        if (!t.nodeValue.trim() || t.parentElement.closest('.m-tw')) continue;
        n++;
        rg.selectNodeContents(t);
        for (const q of rg.getClientRects()) if (q.width && (q.right > W + 1 || q.left < -1) && t.nodeValue.split('').some((c, i) => { if (/\s/.test(c)) return false; rg.setStart(t, i); rg.setEnd(t, i + 1); const z = rg.getBoundingClientRect(); return z.right > W + 1 || z.left < -1; })) /* (a wide space hangs over the edge at the end of a line, and nothing of it is seen) */ { words.push(name(t.parentElement) + ' “' + t.nodeValue.trim().slice(0, 30) + '” ' + Math.round(q.right)); break; }
      }
      const secs = new Set(Array.from(doc.querySelectorAll('section[data-sec]')).map((s) => s.dataset.sec));
      return { doc: true, lang: doc.getAttribute('lang'), W, sw: document.documentElement.scrollWidth, n, wide: wide.slice(0, 8), cut: cut.slice(0, 8), words: words.slice(0, 8),
        missing: SECS.filter((s) => !secs.has(s)), fs: parseFloat(getComputedStyle(doc).fontSize), title: (p.querySelector('.ptitle') || {}).textContent };
    }, SECS200);
    res.push([lang, r]);
    check('MH03-' + lang, lang + ' at 360 px, text 200 %: the manual in ' + lang + ' (' + (r.n || 0) + ' lines of text, ' + (r.fs || 0) + ' px), every section of 2.0, nothing wider, no text cut',
      r.doc && r.lang === lang && r.missing.length === 0 && r.wide.length === 0 && r.cut.length === 0 && r.words.length === 0 && r.sw <= r.W + 1 && r.fs >= 24, r);
    await ctx.close();
  }
  // ---- MH04 the web version
  const path = require('path'), DOCS = process.env.MANUAL_DOCS || path.join(__dirname, '..', '..', 'docs', 'manual');
  for (const lang of LANGS) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    await ctx.addInitScript(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important}'; document.addEventListener('DOMContentLoaded', () => document.head.append(st)); });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push('web ' + lang + ': ' + e.message));
    await page.goto('file://' + path.join(DOCS, lang, 'index.html'));
    await sleep(1500);
    const r = await page.evaluate(() => {
      const W = document.documentElement.clientWidth, wide = [], words = [];
      const name = (e) => { const s = e.closest('section[data-sec], section[id]'); return (s ? (s.dataset.sec || s.id) + ' ' : '') + (e.className || e.tagName); };
      for (const e of document.body.querySelectorAll('*')) {
        if (e.closest('.m-tw') && !e.classList.contains('m-tw')) continue;
        const q = e.getBoundingClientRect();
        if (q.width && (q.right > W + 1 || q.left < -1)) wide.push(name(e) + ' ' + Math.round(q.left) + '–' + Math.round(q.right));
      }
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange();
      let n = 0;
      for (let t = tw.nextNode(); t; t = tw.nextNode()) {
        if (!t.nodeValue.trim() || t.parentElement.closest('.m-tw, script, style')) continue;
        n++;
        rg.selectNodeContents(t);
        for (const q of rg.getClientRects()) if (q.width && (q.right > W + 1 || q.left < -1) && t.nodeValue.split('').some((c, i) => { if (/\s/.test(c)) return false; rg.setStart(t, i); rg.setEnd(t, i + 1); const z = rg.getBoundingClientRect(); return z.right > W + 1 || z.left < -1; })) /* (a wide space hangs over the edge at the end of a line, and nothing of it is seen) */ { words.push(name(t.parentElement) + ' “' + t.nodeValue.trim().slice(0, 30) + '” ' + Math.round(q.right)); break; }
      }
      return { W, sw: document.documentElement.scrollWidth, n, imgs: document.images.length, wide: wide.slice(0, 8), words: words.slice(0, 8), fs: parseFloat(getComputedStyle(document.querySelector('.m-doc')).fontSize) };
    });
    check('MH04-' + lang, lang + ', the web version at 360 px, text 200 % (' + r.n + ' lines of text, ' + r.imgs + ' photos and pictures, ' + r.fs + ' px): nothing wider, no text past the edge',
      r.sw <= r.W + 1 && r.wide.length === 0 && r.words.length === 0 && r.imgs > 20 && r.fs >= 24, r);
    await ctx.close();
  }
  check('MH--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('RESULT: ' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
