// QCalc 2.2.0, fix/tabs-crowded (QCalc実装2, 12-20): the tabs of the pages of keys when their names do not fit. The page of symbols ≦∈α
// (D-054 S2) made five tabs, six with Bits: at 360 px with Bits, "Functions" and "Calculus" were cut with "…" (en, de, fr, es, it, pt-BR,
// id), and the five tabs at 320 px too. Crowded, the tabs of words show the signs of their pages, as 123 and ≦∈α do: f(x), ∫, ▦.
//   TB01 the five tabs at 320 px (en, de, fr): no name cut; Functions, Calculus and Matrix show f(x), ∫, ▦; their names for screen
//        readers stay the full names
//   TB02 at 412 px (en, de) the five tabs keep their words (Functions, Funktionen), none cut
//   TB03 six tabs (Bits on) at 360 px: none cut in en, de, fr, es, it, pt-BR, id (the signs); ja, ko, zh-TW keep their words (they fit)
//   TB04 the room changes (320 → 412 → 320, as a phone turned): the words come back, then the signs again
//   TB05 the tab ∫ opens the page Calculus (its keys d/dx and ∫), and is the tab chosen
//   TB06 six tabs at 320 px (en): nothing wider than the row (Bits went under ⌄ by about 30 px), none cut, each tab 40 px or more
//   TB--  no page errors
// Before the fix (integration/2.2.0 cf0171c): TB01, TB03, TB04 and TB06 fail ("…" in Functions, Calculus; Bits under ⌄); TB02 and TB05
// are the controls (pass before too).
// Usage: node test-tabs220.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: o.w, height: 760 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('tb')) return; sessionStorage.setItem('tb', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); if (o.prog) localStorage.setItem('qalc.settings', JSON.stringify({ prog_keys: true }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(o.lang + ' ' + o.w + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  return { ctx, page };
}
// what the tabs show: the text seen (the sign when one is shown), cut or not, the name for screen readers
const tabs = (page) => page.evaluate(() => Array.from(document.querySelectorAll('#pages .ptab')).filter((t) => t.offsetParent).map((t) => {
  const seen = Array.from(t.querySelectorAll('.ptab-t, .ptab-s')).find((s) => getComputedStyle(s).display !== 'none');
  return { id: t.id, seen: seen ? seen.textContent : '', cut: !!seen && seen.scrollWidth > seen.clientWidth + 1, name: t.getAttribute('aria-label') || '' };
}));
const anyCut = (t) => t.some((x) => x.cut);

(async () => {
  const browser = await chromium.launch();
  // TB01
  const t1 = {};
  for (const lang of ['en', 'de', 'fr']) { const P = await open(browser, { lang, w: 320 }); t1[lang] = await tabs(P.page); await P.ctx.close(); }
  check('TB01', 'five tabs at 320 px (en, de, fr): none cut; f(x), ∫, ▦; the names for screen readers kept',
    Object.values(t1).every((t) => t.length === 5 && !anyCut(t) && t.map((x) => x.seen).join(' ') === '123 f(x) ∫ ▦ ≦∈α') &&
    /Function keys|function/i.test(t1.en[1].name) && /Calculus/.test(t1.en[2].name) && /Matrix/.test(t1.en[3].name), t1);
  // TB02
  const t2 = {};
  for (const lang of ['en', 'de']) { const P = await open(browser, { lang, w: 412 }); t2[lang] = await tabs(P.page); await P.ctx.close(); }
  check('TB02', 'five tabs at 412 px (en, de): the words, none cut', !anyCut(t2.en) && !anyCut(t2.de) && t2.en[1].seen === 'Functions' && t2.de[1].seen === 'Funktionen', t2);
  // TB03
  const t3 = {};
  for (const lang of ['en', 'de', 'fr', 'es', 'it', 'pt-BR', 'id', 'ja', 'ko', 'zh-TW']) { const P = await open(browser, { lang, w: 360, prog: true }); t3[lang] = await tabs(P.page); await P.ctx.close(); }
  const cjk = ['ja', 'ko', 'zh-TW'];
  check('TB03', 'six tabs (Bits) at 360 px: none cut; the signs in en, de, fr, es, it, pt-BR, id; the words in ja, ko, zh-TW',
    Object.entries(t3).every(([l, t]) => t.length === 6 && !anyCut(t) && (cjk.includes(l) ? t[1].seen !== 'f(x)' : t[1].seen === 'f(x)' && t[2].seen === '∫' && t[3].seen === '▦')),
    Object.fromEntries(Object.entries(t3).map(([l, t]) => [l, t.map((x) => x.seen + (x.cut ? '(cut)' : '')).join(' ')])));
  // TB04
  const P4 = await open(browser, { lang: 'en', w: 320 });
  const a = (await tabs(P4.page))[1].seen;
  await P4.page.setViewportSize({ width: 412, height: 760 }); await sleep(600);
  const b = (await tabs(P4.page))[1].seen;
  await P4.page.setViewportSize({ width: 320, height: 760 }); await sleep(600);
  const c = (await tabs(P4.page))[1].seen;
  check('TB04', 'the room changes: f(x) at 320, Functions at 412, f(x) at 320 again', a === 'f(x)' && b === 'Functions' && c === 'f(x)', { a, b, c });
  // TB05
  await P4.page.evaluate(() => { const t = document.getElementById('tab-calc'); t.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); t.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); t.click(); });
  await sleep(500);
  const s5 = await P4.page.evaluate(() => ({ on: (document.querySelector('#pages .ptab.on') || {}).id || '', keys: Array.from(document.querySelectorAll('#grid .key')).map((k) => k.textContent).join(' ') }));
  await P4.ctx.close();
  check('TB05', 'the tab ∫ opens the page Calculus and is chosen', s5.on === 'tab-calc' && /d\/dx/.test(s5.keys) && /∫/.test(s5.keys), s5);
  // TB06
  const P6 = await open(browser, { lang: 'en', w: 320, prog: true });
  const s6 = await P6.page.evaluate(() => { const p = document.getElementById('pages'); const w = Array.from(p.querySelectorAll('.ptab')).map((t) => t.getBoundingClientRect().width); return { over: p.scrollWidth - p.clientWidth, minW: Math.round(Math.min(...w)) }; });
  const t6 = await tabs(P6.page);
  await P6.ctx.close();
  check('TB06', 'six tabs at 320 px: nothing wider than the row, none cut, each tab 40 px or more', t6.length === 6 && s6.over <= 0 && !anyCut(t6) && s6.minW >= 40, { s6, t6: t6.map((x) => x.seen + (x.cut ? '(cut)' : '')) });
  check('TB--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
