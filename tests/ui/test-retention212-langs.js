// The first examples, "Everyday examples" and the strip of the Pro panel in the 10 languages (feature/retention-2612; made by QCalc実装2
// for its independent review of 12-19, handoff/reviews/claude2-20261219-retention-2612/probe-retention.js, moved here as it asked (R-1)).
// In the 10 languages, at 360 × 740 and 320 × 640 (the narrowest phones), with the fonts of the full test:
//   P1 the first screen offers 3 examples; each fits the screen; the fraction's spoken name is in the language (not the English text,
//      except in English)
//   P2 "Examples and tips" opens with "Everyday examples" in the language: the unit and the loan of the language; nothing wider than the
//      screen
//   P3 the Pro panel, Google Play, not bought: the strip first (high precision and 6 photos of the language, every photo loaded, every
//      caption in the language); nothing but the strip's own photos wider than the screen; where "Buy" is (how far down it went)
//   P4 the Pro panel when bought (?pro=all): no strip; the build without Google Play Billing (no ?pro): no Pro in the menu
//   P5 no page errors
// Usage: node tests/ui/test-retention212-langs.js http://127.0.0.1:8787/ [out.json]      exit code 0 only when every item passed
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = ARGS.base(8787);
const OUT = ARGS.words()[0] || '';
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
const SIZES = [[360, 740], [320, 640]];
const LOCALE = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const rows = [], errors = [];
function check(id, name, ok, detail) {
  if (ok) passed++; else failed++;
  rows.push({ id, name, ok, detail });
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 600)));
}
async function open(browser, lang, w, h, pro) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: LOCALE[lang] });
  await ctx.addInitScript((lang) => {
    try {
      if (sessionStorage.getItem('pr')) return; sessionStorage.setItem('pr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(lang + ' ' + w + ': ' + e.message));
  await page.goto(BASE + (pro ? '?pro=' + pro : ''));
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  return { ctx, page };
}
// the elements of a box wider than the screen (outside 0 … width), but those inside a box that scrolls sideways
const WIDE = `(root, W) => {
  const out = [];
  for (const e of root.querySelectorAll('*')) {
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    let s = e.parentElement, inScroller = false;
    while (s && s !== root.parentElement) { const cs = getComputedStyle(s); if (/(auto|scroll)/.test(cs.overflowX) && s.scrollWidth > s.clientWidth + 1) { inScroller = true; break; } s = s.parentElement; }
    if (inScroller) continue;
    if (r.right > W + 0.5 || r.left < -0.5) out.push((e.className || e.tagName) + ' ' + Math.round(r.left) + '–' + Math.round(r.right) + ' "' + (e.textContent || '').trim().slice(0, 30) + '"');
  }
  return out.slice(0, 6);
}`;
(async () => {
  const browser = await chromium.launch();
  try {
    for (const lang of LANGS) {
      for (const [w, h] of SIZES) {
        const tag = lang + ' ' + w + '×' + h;
        let { ctx, page } = await open(browser, lang, w, h, 'play');
        const first = await page.evaluate(`(() => { const W = innerWidth; const chips = Array.from(document.querySelectorAll('.empty .ex-chip:not([data-task])'));
          return { n: chips.length, texts: chips.map((c) => c.textContent.trim()), say: chips[0] ? chips[0].getAttribute('aria-label') || '' : '',
            wide: chips.filter((c) => { const r = c.getBoundingClientRect(); return r.right > W + 0.5 || r.left < -0.5; }).map((c) => c.textContent.trim()),
            emptyWide: (${WIDE})(document.querySelector('.empty') || document.body, W) }; })()`);
        const sayOk = lang === 'en' ? /Fractions stay exact/.test(first.say) : lang === 'ja' ? /分数のまま正確に/.test(first.say) : first.say && !/Fractions stay exact/.test(first.say);
        check('P1 ' + tag, 'first screen: 3 examples that fit, the fraction named in the language', first.n === 3 && !first.wide.length && !first.emptyWide.length && sayOk, first);
        const ex = await page.evaluate(`(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const W = innerWidth;
          (document.querySelector('.empty .ex-more') || document.querySelector('#drawer [data-menu="examples"]')).click(); await wait(900);
          const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const g = p && p.querySelector('.ex-group');
          return { title: g ? g.querySelector('.ex-title').textContent : '', rows: g ? Array.from(g.querySelectorAll('.ex-row')).map((r) => r.textContent.trim().slice(0, 60)) : [],
            wide: p ? (${WIDE})(p, W) : ['no panel'] }; })()`);
        const titleOk = lang === 'en' ? ex.title === 'Everyday examples' : lang === 'ja' ? ex.title === '身近な例' : ex.title && ex.title !== 'Everyday examples';
        check('P2 ' + tag, 'Examples and tips: "' + ex.title + '", the unit and the loan, nothing wider', titleOk && ex.rows.length === 2 && !ex.wide.length, ex);
        await ctx.close();
        ({ ctx, page } = await open(browser, lang, w, h, 'play'));
        const pro = await page.evaluate(`(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const W = innerWidth, H = innerHeight;
          document.getElementById('btn-menu').click(); await wait(500);
          const b = Array.from(document.querySelectorAll('#drawer button')).find((x) => /QCalc Pro/.test(x.textContent)); if (!b) return { menu: false };
          b.click(); await wait(1800);
          const p = document.querySelector('.panel.open'); const strip = p && p.querySelector('.pro-strip');
          const items = strip ? Array.from(strip.querySelectorAll('figure')) : [];
          const imgs = items.map((f) => f.querySelector('img')).filter(Boolean);
          const buy = p && p.querySelector('.pro-buy'); const br = buy ? buy.getBoundingClientRect() : null;
          return { menu: true, strip: !!strip, firstChild: strip ? strip === strip.parentElement.firstElementChild : false, n: items.length,
            digits: !!(items[0] && items[0].querySelector('.pro-digits')), srcs: imgs.map((i) => i.getAttribute('src')),
            loaded: imgs.map((i) => i.complete && i.naturalWidth > 0), caps: items.map((f) => (f.querySelector('figcaption') || {}).textContent || ''),
            alts: imgs.map((i) => i.alt || ''), stripRight: strip ? Math.round(strip.getBoundingClientRect().right) : null,
            buyTop: br ? Math.round(br.top) : null, buyBottom: br ? Math.round(br.bottom) : null, H, wide: p ? (${WIDE})(p, W) : [] }; })()`);
        const langPhotos = pro.srcs && pro.srcs.length === 6 && pro.srcs.every((s) => s.indexOf('pro/' + lang + '/') === 0);
        check('P3 ' + tag, 'Pro panel (Play, not bought): strip first, high precision + 6 photos of the language, loaded, captions, nothing wider',
          pro.menu && pro.strip && pro.firstChild && pro.n === 7 && pro.digits && langPhotos && pro.loaded.every(Boolean) && pro.caps.every((c) => c.length > 5)
            && pro.alts.every((a) => a.length > 1) && pro.stripRight <= w + 0.5 && !pro.wide.length, pro);
        rows.push({ id: 'BUY ' + tag, name: 'where "Buy" is in the Pro panel (px from the top; the screen is ' + h + ' high)', ok: true, detail: { top: pro.buyTop, bottom: pro.buyBottom, inSight: pro.buyBottom != null && pro.buyBottom <= h } });
        await ctx.close();
      }
    }
    // P4 the other billing states (in one language: they do not depend on it)
    for (const [mode, name] of [['all', 'bought (or the test build): no strip'], ['', 'no Google Play Billing: no Pro in the menu']]) {
      const { ctx, page } = await open(browser, 'de', 360, 740, mode);
      const s = await page.evaluate(`(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        document.getElementById('btn-menu').click(); await wait(500);
        const b = Array.from(document.querySelectorAll('#drawer button')).find((x) => /QCalc Pro/.test(x.textContent)); if (!b) return { menu: false };
        b.click(); await wait(1500); const p = document.querySelector('.panel.open'); return { menu: true, strip: !!(p && p.querySelector('.pro-strip')) }; })()`);
      check('P4 ' + (mode || 'none'), name, mode === 'all' ? s.menu && !s.strip : !s.menu, s);
      await ctx.close();
    }
  } finally { await browser.close(); }
  check('P5', 'no page errors', errors.length === 0, errors.slice(0, 4));
  const want = LANGS.length * SIZES.length * 3 + 2 + 1;
  console.log(JSON.stringify({ passed, failed, want, ok: failed === 0 && passed === want }));
  console.log(passed + ' passed, ' + failed + ' failed'); // (the count tests/server/run_all.py reads)
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ base: BASE, passed, failed, want, rows }, null, 1));
  process.exitCode = failed === 0 && passed === want ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
