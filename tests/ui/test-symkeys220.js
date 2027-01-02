// QCalc 2.2.0, D-054 S2 (feature/symbols-d054, QCalc実装2, 12-20): the input of symbols.
//   SK01 the tab ≦∈α (named for screen readers) opens the page of symbols at Relations (nothing pinned or used yet): ◀, the field's name
//        ▾, ▶, ⌫ and = ≠ < > ≤ ≥ ≔; 24 keys in all (the blank cells keep it 5 rows, as high as the page 123); ≤ types ≤
//   SK02 ▶ goes to the next field (Numbers); the name ▾ opens the search of 2.5.1 and the 17 fields (each 48 dp or more, inside the screen); Calculus: ∫ Σ ∏ lim
//        d/dx ∂; ∫ opens the form of the integral (as the key ∫ of the page Calculus)
//   SK03 My symbols: the symbols used, the newest first (∫, ≤); ≥ touched and held is pinned (said), then first in My symbols; touched and
//        held again, unpinned
//   SK04 the names typed with the keyboard offer symbols: "integral" a chip ∫ that types integrate() with the caret inside; "せきぶん" in
//        Japanese the same; a sign only for writing (nabla) is not offered
//   SK05 typed with the keyboard: 2<=3 becomes 2≤3 (true), 2 != 3 becomes 2 ≠ 3, 5!=120 stays (after a number: a factorial and =, as
//        typedReplace says); with the setting off
//        (Settings › Input) <= stays
//   SK06 the user's variable given to the core once (useDefined): β = 5, then β + 1 = 6 and β said as no unknown
//   SK07 German at 360 px: the tabs fit (none cut), nothing wider than the screen; the keys of the page of symbols 44 px high or more
//   SK08 (fix/key-page-count, 12-20) the texts count the page ≦∈α: the manual's key-pages in English and Japanese says five pages, has a
//        row ≦∈α and calls Bits the sixth page; the setting of Bits says "A sixth tab" (6 つ目のタブ). Before the fix: four pages, fifth
//   SK10 (R-4 of the reviewer's second review) with 20 symbols pinned, ≥ held: pinned, and the message names the one that came off (the
//        oldest, the last of the list), "(20 at most)"; still 20 pinned. Before: "Pinned to My symbols" only, the oldest gone without a word
//   SK--  no page errors
// Before S2 (feature/symbols-d054 63e85ed, run 12-20): SK01 failed (no tab) and the test stopped at SK02 (no page of symbols to open).
// Usage: node test-symkeys220.js <url>
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 1500))); }

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 860 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('sk')) return; sessionStorage.setItem('sk', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false }));
      if (o.noReplace) localStorage.setItem('qalc.symreplace', 'false');
      if (o.pins) localStorage.setItem('qalc.sympins', JSON.stringify(o.pins));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push((o.lang || 'en') + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const H = { ctx, page };
  H.keys = () => page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).map((k) => k.textContent));
  H.tapKey = async (label) => { const i = (await H.keys()).indexOf(label); if (i < 0) return false; await page.locator('#grid .key').nth(i).tap(); await sleep(400); return true; };
  H.holdKey = async (label) => {
    const i = (await H.keys()).indexOf(label); if (i < 0) return false;
    const r = await page.locator('#grid .key').nth(i).boundingBox();
    await page.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, clientY: y, pointerType: 'touch', isPrimary: true })); }, [r.x + r.width / 2, r.y + r.height / 2]);
    await sleep(700);
    await page.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: x, clientY: y, pointerType: 'touch', isPrimary: true })); }, [r.x + r.width / 2, r.y + r.height / 2]);
    await sleep(400); return true;
  };
  H.field = () => page.evaluate(() => { const x = document.getElementById('expr'); return { v: x.value, at: x.selectionStart }; });
  H.clear = () => page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  H.type = async (s) => { await page.evaluate(() => document.getElementById('expr').focus()); await page.keyboard.type(s, { delay: 40 }); await sleep(900); };
  // (the names are loaded from the engine at the first name typed: the chips come when they are there, at most 5 s)
  H.chips = async (re) => { for (let i = 0; i < 25 && !(await H.state()).chips.some((c) => re.test(c)); i++) await sleep(200); return H.state(); };
  H.state = () => page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), msg: document.getElementById('msg').textContent,
    chips: Array.from(document.querySelectorAll('#suggest .sug')).map((c) => c.textContent), toast: (document.querySelector('.toast') || {}).textContent || '' }));
  H.chooseField = async (name) => {
    await page.locator('#grid .key.sym-field').tap(); await sleep(400);
    const ok = await page.evaluate((name) => { const b = Array.from(document.querySelectorAll('#varpop.sym-fields .key')).find((x) => x.textContent === name); if (b) b.click(); return !!b; }, name);
    await sleep(400); return ok;
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  let H = await open(browser);
  const { page } = H;
  // SK01
  const tab = await page.evaluate(() => { const t = document.getElementById('tab-sym'); return t ? { text: t.textContent, name: t.getAttribute('aria-label') } : null; });
  const h123 = await page.evaluate(() => Math.round(document.getElementById('grid').getBoundingClientRect().height));
  if (tab) await page.locator('#tab-sym').tap(); await sleep(500);
  const k1 = await H.keys(), hSym = await page.evaluate(() => Math.round(document.getElementById('grid').getBoundingClientRect().height));
  await H.tapKey('≤');
  const f1 = await H.field();
  check('SK01', 'the tab ≦∈α: Relations, = ≠ < > ≤ ≥ ≔, 24 keys, as high as 123; ≤ types ≤', !!tab && tab.text === '≦∈α' && /symbol/i.test(tab.name) &&
    k1.slice(0, 4).join('|') === '◀|Relations ▾|▶|⌫' && k1.slice(4, 11).join(' ') === '= ≠ < > ≤ ≥ ≔' && k1.length === 24 && Math.abs(hSym - h123) <= 2 && f1.v === '≤',
  { tab, k1, h123, hSym, f1 });
  // SK02
  await H.clear();
  await H.tapKey('▶');
  const k2a = await H.keys();
  await page.locator('#grid .key.sym-field').tap(); await sleep(400);
  const pop = await page.evaluate(() => { const p = document.getElementById('varpop'); const r = p.getBoundingClientRect(); return { n: p.querySelectorAll('.key').length, minH: Math.min(...Array.from(p.querySelectorAll('.key')).map((k) => k.getBoundingClientRect().height)), left: r.left, right: r.right, w: innerWidth }; });
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#varpop.sym-fields .key')).find((x) => x.textContent === 'Calculus'); if (b) b.click(); }); await sleep(400);
  const k2 = await H.keys();
  await H.tapKey('∫');
  const form = await page.evaluate(() => document.body.classList.contains('cform-open'));
  check('SK02', '▶ Numbers; the search and 17 fields, 48 dp, on the screen; Calculus ∫ ∑ ∏ lim d/dx ∂; ∫ opens the form of the integral',
    k2a[1] === 'Numbers ▾' && pop.n === 18 && pop.minH >= 47.5 && pop.left >= 0 && pop.right <= pop.w && ['∫', '∑', '∏', 'lim', 'd/dx', '∂'].every((x) => k2.includes(x)) && form, { k2a: k2a.slice(0, 4), pop, k2, form });
  await H.ctx.close();
  // SK03 (a new page: ≤ then ∫ used, then My symbols)
  H = await open(browser);
  await H.page.locator('#tab-sym').tap(); await sleep(400);
  await H.tapKey('≤'); await H.chooseField('Calculus'); await H.tapKey('∑');
  await H.page.evaluate(() => { const x = document.querySelector('.cform-close, .cform .close, #cform button[aria-label="Close"]'); if (x) x.click(); }); await sleep(300);
  await H.chooseField('My symbols');
  const k3a = await H.keys();
  await H.chooseField('Relations');
  await H.holdKey('≥');
  const t3 = (await H.state()).toast;
  await H.chooseField('My symbols');
  const k3b = await H.keys();
  await H.holdKey('≥');
  const pins = JSON.parse(J(await H.page.evaluate(() => localStorage.getItem('qalc.sympins'))) || '[]');
  check('SK03', 'My symbols: ∑ then ≤ (the newest first); ≥ held: pinned, said, first; held again: unpinned',
    k3a.slice(4, 6).join(' ') === '∑ ≤' && /Pinned/.test(t3) && /≥/.test(t3) && k3b[4] === '≥' && pins.length === 0, { k3a: k3a.slice(0, 8), t3, k3b: k3b.slice(0, 8), pins });
  await H.ctx.close();
  // SK04 (a new page: the form of ∑ above was left open)
  H = await open(browser);
  await H.type('integral');
  const s4 = await H.chips(/^∫/);
  const i4 = s4.chips.findIndex((c) => /^∫/.test(c));
  if (i4 >= 0) await H.page.locator('#suggest .sug').nth(i4).tap(); await sleep(400);
  const f4 = await H.field();
  await H.clear(); await H.type('nabla');
  const s4b = await H.chips(/^∇/);
  await H.ctx.close();
  const J4 = await open(browser, { lang: 'ja' });
  await J4.type('せきぶん');
  const s4j = await J4.chips(/^∫/);
  await J4.ctx.close();
  check('SK04', '"integral": a chip ∫ typing integrate() with the caret inside; せきぶん in Japanese; nabla not offered',
    i4 >= 0 && f4.v === 'integrate()' && f4.at === 10 && s4j.chips.some((c) => /^∫/.test(c)) && !s4b.chips.some((c) => /^∇/.test(c)), { s4: s4.chips, f4, s4j: s4j.chips, s4b: s4b.chips });
  // SK05
  H = await open(browser);
  await H.type('2<=3'); const a5 = { f: await H.field(), s: await H.state() };
  await H.clear(); await H.type('2 != 3'); const b5 = await H.field();
  await H.clear(); await H.type('5!=120'); const c5 = await H.field();
  await H.ctx.close();
  H = await open(browser, { noReplace: true });
  await H.type('2<=3'); const d5 = await H.field();
  await H.ctx.close();
  check('SK05', '2<=3 → 2≤3 (true); 2 != 3 → 2 ≠ 3; 5!=120 stays; the setting off: <= stays', a5.f.v === '2≤3' && /= (1|true)$/.test(a5.s.pv) && b5.v === '2 ≠ 3' && c5.v === '5!=120' && d5.v === '2<=3',
    { a5, b5, c5, d5 });
  // SK06
  H = await open(browser);
  await H.type('β = 5'); await enter(H.page, { press: () => H.page.keyboard.press('Enter'), after: 700 });
  await H.clear(); await H.type('β + 1'); await H.page.waitForFunction(() => document.getElementById('preview').textContent.trim() || document.getElementById('msg').textContent.trim(), null, { timeout: 30000 }).catch(() => {});
  const s6 = await H.state();
  await H.ctx.close();
  check('SK06', 'β = 5, then β + 1 = 6, β not said as an unknown', /= 6$/.test(s6.pv) && !/unknown/i.test(s6.msg), s6);
  // SK07
  H = await open(browser, { lang: 'de', w: 360 });
  await H.page.locator('#tab-sym').tap(); await sleep(400);
  const s7 = await H.page.evaluate(() => ({ cut: Array.from(document.querySelectorAll('.ptab')).filter((t) => { const s = t.querySelector('.ptab-t') || t; return s.scrollWidth > s.clientWidth + 1; }).map((t) => t.textContent),
    wide: document.documentElement.scrollWidth > innerWidth + 1, minH: Math.min(...Array.from(document.querySelectorAll('#grid .key:not(.sym-blank)')).map((k) => k.getBoundingClientRect().height)) }));
  await H.ctx.close();
  check('SK07', 'German at 360 px: no tab cut, nothing wider than the screen, the keys 44 px high or more', s7.cut.length === 0 && !s7.wide && s7.minH >= 44, s7);
  // SK08 the texts that count the pages of keys (the files the page loads)
  const get = (f) => fetch(new URL(f, BASE)).then((r) => r.text());
  const sec = (js) => { const h = JSON.parse(/QCALC_MANUAL\["[^"]+"\] = (.*);\s*$/s.exec(js)[1]).html; const i = h.indexOf('data-sec="key-pages"'); return h.slice(i, h.indexOf('data-sec=', i + 20)).replace(/<[^>]+>/g, ' '); };
  const m8en = sec(await get('manual/en.js')), m8ja = sec(await get('manual/ja.js')), app8 = await get('app.js');
  const s8 = { en: /five pages/.test(m8en) && /≦∈α/.test(m8en) && /sixth page/.test(m8en) && !/four pages|fifth page/.test(m8en),
    ja: /5 つのページ/.test(m8ja) && /≦∈α/.test(m8ja) && /6 つ目のページ/.test(m8ja) && !/4 つのページ|5 つ目のページ/.test(m8ja),
    set: /'A sixth tab: AND/.test(app8) && /'6 つ目のタブ[：に]/.test(app8) && !/'A fifth tab: AND/.test(app8) };
  check('SK08', 'the manual (en, ja) counts five pages with ≦∈α, Bits the sixth; the setting of Bits says "A sixth tab"', s8.en && s8.ja && s8.set, s8);
  // SK10
  {
    const H0 = await open(browser);
    const ids0 = await H0.page.evaluate(() => { const sy = QalcCore.symbols, out = []; for (const f of sy.KEY_FIELDS) if (f !== 'mine') for (const k of sy.keysOf(f, { pins: [], recent: [] }, 'en')) if (!out.includes(k.id) && k.id !== 'ge') out.push(k.id); return out.slice(0, 20); });
    const last = await H0.page.evaluate((id) => QalcCore.symbols.keyOf(QalcCore.symbols.symbolById(id), 'en').label, ids0[19]);
    await H0.ctx.close();
    const H10 = await open(browser, { pins: ids0 });
    await H10.page.evaluate(() => document.getElementById('tab-sym').click()); await sleep(500);
    if (!(await H10.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).some((k) => k.textContent === '≥')))) {
      await H10.page.evaluate(() => { const f = Array.from(document.querySelectorAll('#grid .key')).find((k) => /▾/.test(k.textContent)); f.click(); }); await sleep(400);
      await H10.page.evaluate(() => { const b = Array.from(document.querySelectorAll('.varpop.sym-fields button')).find((x) => /Relations/.test(x.textContent)); if (b) b.click(); }); await sleep(500);
    }
    await H10.holdKey('≥');
    const s10 = await H10.state();
    const pins10 = JSON.parse(J(await H10.page.evaluate(() => localStorage.getItem('qalc.sympins'))) || '[]');
    await H10.ctx.close();
    check('SK10', '20 pinned, ≥ held: pinned, and the oldest named as come off (20 at most)', pins10.length === 20 && pins10[0] === 'ge' && !pins10.includes(ids0[19]) &&
      s10.toast.includes('was removed') && s10.toast.includes(last) && /20/.test(s10.toast), { toast: s10.toast, last, pins10: pins10.slice(0, 3) });
  }
  check('SK--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
