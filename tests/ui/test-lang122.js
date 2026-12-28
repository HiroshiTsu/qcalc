// QCalc 1.22.0 (the owner's choice of 12-05, 5): three more languages, Portuguese of Brazil (pt-BR), Indonesian (id) and Italian (it)
//   NL01 each language from the device (pt-PT and pt-BR → pt-BR, in-ID and id-ID → id, it-IT → it): the page in it (html lang), the menu
//        in it, "Same as device (now …)" with its own words
//   NL02 no English left on the screens a person sees first (the first screen, the menu, Settings, Tools, the converter, the calculation
//        notes): no text there is an English text that the language's file translates
//   NL03 the decimal comma of the regions (as in German and French): the key "," (no "."), ";" between the arguments; 1,5 + 1 = 2,5;
//        max(1,5; 2) = 2; 1234567,5 + 1 = 1.234.568,5 (groups of 3 with "."); screen readers hear "1,5 + 1" (until 1.22.0 "1.5 + 1",
//        the engine's form, in every language with the decimal comma)
//   NL04 the user manual opens in the language (the manual in the app, and the web version and the PDF from it); (2.0.0) until 2.0.0
//        there was no manual in these three languages and it opened in English
//   NL05 360 px wide, light and dark: no part of the first screen, the menu, Settings, Tools, the converter or the notes is wider than
//        the screen, and no button or key has its words cut (Italian and Portuguese, the longest words; Indonesian too)
//   NL06 the units and currencies: the kinds and categories in the language; the converter's currency starts from the region's (BRL, IDR,
//        EUR)
//   NL07 the examples of the first screen: Brazil 80 + 10% = 88, Indonesia 150000 − 10% = 135.000, Italy 80 − 15% = 68; the loan opens
//        the loan tool with its amount ((feature/retention-2612) the price is the 2nd of 3 examples, the loan is in Examples and tips)
//   NL08 a message of the engine in the language: log(100) says that log() without a base is the natural logarithm
//   NL09 the calculation notes: the example memo in the language ("totale", "total") adds the lines above it: 94.300 JPY
//   NL10 (found by the full suite of 12-06) a user of 1.10.1 or earlier (history and settings saved, no language chosen) on a phone in
//        Portuguese, Italian or Indonesian keeps English, which those versions showed (oldDeviceLang, Lang.legacy), saved as chosen
//   NL--  no page errors
// Usage: node test-lang122.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const path = require('path');
const BASE = ARGS.base(8787);
const ASSETS = process.env.DEV_ASSETS || path.join(__dirname, '../../app/assets');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
// the texts of a language, read as the page reads them ((2.2.0, D-060【１】) keyed by the sentences' IDs: keyed by their English again
// here, from the calls of the sources, for the checks of English left on the screen)
const { catalog, byEnglish } = require('../lib/i18n-catalog.cjs');
let CAT = null;
function texts(lang) {
  global.window = {};
  delete require.cache[require.resolve(path.join(ASSETS, 'i18n-' + lang + '.js'))];
  require(path.join(ASSETS, 'i18n-' + lang + '.js'));
  const o = window.QCALC_I18N[lang]();
  if (!CAT) CAT = catalog(path.join(ASSETS, '..', '..'));
  return Object.assign({}, o, { texts: byEnglish(o.texts, CAT) });
}

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: o.locale, colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    if (o.langs) Object.defineProperty(navigator, 'languages', { get: () => o.langs });
    try {
      if (sessionStorage.getItem('ln')) return; sessionStorage.setItem('ln', '1'); localStorage.clear();
      if (o.lang) localStorage.setItem('qalc.lang', JSON.stringify(o.lang));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      if (o.dark) localStorage.setItem('qalc.settings', JSON.stringify({ theme: 'dark' }));
      if (o.earlier) { localStorage.setItem('qalc.settings', '{"natural":false}'); localStorage.setItem('qalc.history', JSON.stringify([{ expr: '1+1', result: '2', base: 10, n: 1, t: 1764300000000 }])); }
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(700);
  const H = { ctx, page };
  H.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  H.eq = async () => { await page.evaluate(() => { Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '=').click(); }); await sleep(1500); };
  H.calc = async (e) => { await H.type(e); await sleep(400); await H.eq(); };
  // the answer kept under the field after =
  H.shown = () => page.evaluate(() => { const t = document.body.innerText.split('\n').map((x) => x.replace(/\u00a0/g, ' ').trim()).filter((x) => /^[=≈] /.test(x)); return t.length ? t[t.length - 1] : ''; });
  H.closeAll = () => page.evaluate(() => { for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); });
  H.drawer = async (word) => {
    await H.closeAll(); await sleep(200);
    await page.evaluate((w) => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => x.textContent.indexOf(w) >= 0); b.click(); }, word);
    await sleep(900);
  };
  H.tool = async (toolsWord, name) => {
    await H.drawer(toolsWord);
    await page.evaluate((n) => { const t = Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.indexOf(n) >= 0); t.click(); }, name);
    await sleep(1200);
  };
  return H;
}
// texts on the screen that are English texts the language translates (shown without tr())
async function english(page, tx) {
  return page.evaluate((tx) => {
    const out = new Set();
    const root = Array.from(document.querySelectorAll('.panel.open')).pop() || document.body;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const t = n.textContent.trim(), e = n.parentElement;
      if (!t || !e || e.closest('#drawer:not(.open)') || e.closest('[hidden]') || e.closest('.manual-doc')) continue;
      if (Object.prototype.hasOwnProperty.call(tx, t)) out.add(t);
    }
    for (const e of root.querySelectorAll('[placeholder], [aria-label], [title]')) for (const a of ['placeholder', 'aria-label', 'title']) { const t = (e.getAttribute(a) || '').trim(); if (t && Object.prototype.hasOwnProperty.call(tx, t)) out.add(a + ':' + t); }
    return Array.from(out);
  }, tx);
}
// parts wider than the screen, and buttons, keys and titles whose words do not fit
async function overflow(page) {
  return page.evaluate(() => {
    const W = innerWidth, bad = [];
    if (document.documentElement.scrollWidth > W + 1) bad.push('page ' + document.documentElement.scrollWidth);
    const root = Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app') || document.body;
    for (const e of root.querySelectorAll('button, .key, .stitle, label, select, h2, h3, .chip, .area-chip')) {
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      if (!r.width || cs.visibility === 'hidden' || e.closest('[hidden]')) continue;
      if (e.closest('.vt-wrap, .tbl-wrap, .table-wrap, [style*="overflow"]')) continue;
      const scroller = (x) => { for (let p = x.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
      if (r.right > W + 1 && !scroller(e)) bad.push('wide: ' + e.textContent.trim().slice(0, 40) + ' ' + Math.round(r.right));
      // the words against the room inside the element (its padding taken off)
      if (e.tagName !== 'SELECT' && cs.textOverflow !== 'ellipsis' && e.textContent.trim()) {
        const rg = document.createRange(); rg.selectNodeContents(e);
        const w = rg.getBoundingClientRect().width, room = e.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        if (w > room + 1) bad.push('cut: ' + e.textContent.trim().slice(0, 40) + ' ' + Math.round(w) + '>' + Math.round(room));
      }
    }
    return bad;
  });
}

(async () => {
  const browser = await chromium.launch();
  const L = { it: texts('it'), 'pt-BR': texts('pt-BR'), id: texts('id') };
  const EN = Object.keys(L.it.texts);
  // the English texts each language translates (a text the same in both is not counted: "Standard", "PDF" …)
  const TX = {};
  // (nor an English text that is also a word of the language: Italian "Date" is the translation of "Dates")
  for (const l of Object.keys(L)) { TX[l] = {}; const vals = new Set(Object.values(L[l].texts)); for (const k of Object.keys(L[l].texts)) if (L[l].texts[k] !== k && !vals.has(k) && k.length > 2 && !/^[\d\s.,:;+×−=()%]+$/.test(k)) TX[l][k] = 1; }
  const T = (l, en) => (Object.prototype.hasOwnProperty.call(L[l].texts, en) ? L[l].texts[en] : en);
  const CASES = [['it', 'it-IT', ['it-IT']], ['pt-BR', 'pt-BR', ['pt-BR']], ['id', 'id-ID', ['id-ID']]];

  // NL01
  {
    const out = {};
    for (const [want, locale, langs] of [['pt-BR', 'pt-PT', ['pt-PT']], ['pt-BR', 'pt-BR', ['pt-BR']], ['id', 'id-ID', ['in-ID']], ['id', 'id-ID', ['id-ID']], ['it', 'it-IT', ['it-IT', 'en-US']]]) {
      const H = await open(browser, { locale, langs });
      const s = await H.page.evaluate(() => ({ lang: document.documentElement.lang, menu: Array.from(document.querySelectorAll('#drawer > button')).map((b) => b.textContent.trim()) }));
      await H.drawer('/ Language'); await sleep(400);
      const row = await H.page.evaluate(() => (Array.from(document.querySelectorAll('#sheet.open > button')).map((b) => b.textContent.trim())[0] || ''));
      const own = T(want, 'Settings');
      out[langs[0]] = { lang: s.lang, settings: s.menu.some((m) => m.indexOf(own) >= 0), row, ok: s.lang === want && s.menu.some((m) => m.indexOf(own) >= 0) && /^✓ .+ \/ Same as device \(.+\)$/.test(row) && row.indexOf({ it: 'Italiano', 'pt-BR': 'Português (Brasil)', id: 'Bahasa Indonesia' }[want]) > 0 };
      await H.ctx.close();
    }
    check('NL01', 'pt-PT and pt-BR → Português (Brasil), in-ID and id-ID → Bahasa Indonesia, it-IT → Italiano: the page and the menu in the language, "Same as device" in its words', Object.values(out).every((x) => x.ok), out);
  }

  const shots = {};
  for (const [lang, locale] of CASES) {
    const H = await open(browser, { locale, lang });
    const { page } = H;
    const word = (en) => T(lang, en);
    // NL02 + NL05 on the screens
    const eng = {}, over = {};
    eng.first = await english(page, TX[lang]); over.first = await overflow(page);
    await H.drawer(word('Settings'));
    eng.settings = await english(page, TX[lang]); over.settings = await overflow(page);
    await H.drawer(word('Tools'));
    eng.tools = await english(page, TX[lang]); over.tools = await overflow(page);
    await H.tool(word('Tools'), word('Convert units and currencies'));
    eng.convert = await english(page, TX[lang]); over.convert = await overflow(page);
    // NL06 the converter: the kinds (chips) and the other categories (a list) in the language, the currency of the region first
    // ((2.1.0, fix/test-waits) the kinds and the list of the categories waited for (they come from the engine's list of units: not yet
    // there under qemu when the converter has just opened); at most 60 s
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return !!p && p.querySelectorAll('.conv-kinds button').length > 0 && Array.from(p.querySelectorAll('select')).some((s) => s.options.length > 5); }, null, { timeout: 60000, polling: 100 }).catch(() => { });
    const conv = await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const other = p.querySelector('select[aria-label]:not([aria-label*="1"]):not([aria-label*="2"])');
      return { kinds: Array.from(p.querySelectorAll('.conv-kinds button')).map((b) => b.textContent.trim()), cats: Array.from(p.querySelectorAll('select')).map((s) => Array.from(s.options).map((o) => o.textContent.trim())).find((o) => o.length > 5 && o.length < 80) || [] };
    });
    const cur = await page.evaluate((cw) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const b = Array.from(p.querySelectorAll('.conv-kinds button')).find((x) => x.textContent.trim() === cw);
      if (!b) return { none: true };
      b.click(); return { ok: true };
    }, T(lang, 'Currency'));
    // ((2.1.0, fix/test-waits) the currencies waited for (they come from the engine's list: 1.2 s was too short under qemu); at most 60 s
    const firstCur = { it: 'EUR', 'pt-BR': 'BRL', id: 'IDR' }[lang];
    await page.waitForFunction((c) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return !!p && Array.from(p.querySelectorAll('select')).some((s) => s.value === c); }, firstCur, { timeout: 60000, polling: 100 }).catch(() => { });
    const curList = await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      return Array.from(p.querySelectorAll('select')).map((s) => [s.value]);
    });
    await H.tool(word('Tools'), word('Calculation notes'));
    await sleep(2500);
    eng.notes = await english(page, TX[lang]); over.notes = await overflow(page);
    // NL09
    const notes = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.innerText + '\n' + Array.from(p.querySelectorAll('input, textarea')).map((i) => i.value).join('\n'); });
    await H.closeAll(); await sleep(300);
    const engAll = [].concat(...Object.values(eng)), overAll = [].concat(...Object.values(over));
    check('NL02 ' + lang, 'no English text that the language translates on the first screen, Settings, Tools, the converter and the notes', engAll.length === 0, eng);
    check('NL05 ' + lang, '360 px (light): nothing wider than the screen, no words cut on buttons, keys and titles', overAll.length === 0, over);
    const catOk = conv.kinds.indexOf(T(lang, 'Length')) >= 0 && conv.kinds.indexOf(T(lang, 'Currency')) >= 0 && conv.cats.indexOf(L[lang].categories.Angle) >= 0;
    const first = { it: 'EUR', 'pt-BR': 'BRL', id: 'IDR' }[lang];
    check('NL06 ' + lang, 'the converter: the kinds and categories in the language (' + T(lang, 'Length') + ', ' + T(lang, 'Currency') + ', ' + L[lang].categories.Angle + '), ' + first + ' as the first unit of the currencies', catOk && cur.ok && curList.some((l) => l[0] === first), { conv, cur, curList });
    const tot = (notes.match(/94\.300(?:[,\d]*)?\s*(?:JPY|¥)|¥\s*94\.300|JPY\s*94\.300/) || [''])[0];
    check('NL09 ' + lang, 'the example memo: "' + word('total') + '" adds rent, electricity and water: 94.300 JPY', !!tot && notes.indexOf(word('rent')) >= 0, { tot, notes: notes.slice(0, 400) });

    // NL03
    const keys = await page.evaluate(() => ({ grid: Array.from(document.querySelectorAll('#grid .key')).map((k) => k.textContent.trim()), all: Array.from(document.querySelectorAll('.key')).map((k) => k.textContent.trim()) }));
    await H.calc('1,5 + 1'); const a1 = await H.shown();
    const said = await page.evaluate(() => (document.getElementById('status') || {}).textContent || '');
    await H.calc('max(1,5; 2)'); const a2 = await H.shown();
    await H.calc('1234567,5 + 1'); const a3 = await H.shown();
    check('NL03 ' + lang, 'the decimal comma: the key "," (no "."), ";" between arguments; 1,5 + 1 = 2,5; max(1,5; 2) = 2; 1234567,5 + 1 = 1.234.568,5',
      keys.grid.indexOf(',') >= 0 && keys.grid.indexOf('.') < 0 && keys.all.indexOf(';') >= 0 && a1 === '= 2,5' && a2 === '= 2' && a3 === '= 1.234.568,5' && /^1,5 \+ 1/.test(said), { keys: keys.grid.join(' '), a1, a2, a3, said });
    // NL08
    await H.calc('log(100)');
    const msg = await page.evaluate(() => (document.getElementById('msg') || {}).textContent || document.body.innerText.split('\n').find((x) => /log10\(\)/.test(x)) || '');
    check('NL08 ' + lang, 'a message of the engine in the language (log() without a base)', msg === L[lang].messages['log-base'](), msg);
    // NL07
    await page.evaluate(() => { localStorage.setItem('qalc.history', '[]'); });
    await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    const want = { it: ['80 − 15%', '= 68'], 'pt-BR': ['80 + 10%', '= 88'], id: ['150000 − 10%', '= 135.000'] }[lang];
    const chips = await page.evaluate(() => Array.from(document.querySelectorAll('.ex-chip:not([data-task])')).map((c) => c.textContent.trim()));
    await page.evaluate((t) => { Array.from(document.querySelectorAll('.ex-chip:not([data-task])')).find((c) => c.textContent.trim() === t).click(); }, want[0]);
    await sleep(1500);
    const ex = await H.shown();
    shots[lang] = await page.screenshot();
    await page.evaluate(() => { localStorage.setItem('qalc.history', '[]'); });
    await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    const loanLabel = { it: 'Loan 200,000 · 25 years', 'pt-BR': 'Loan 300,000 · 30 years', id: 'Loan 500,000,000 · 20 years' }[lang];
    // ((feature/retention-2612) 3 examples on the first screen (a fraction, the price, a graph): the loan is in Examples and tips)
    await page.evaluate(async (t) => { (document.querySelector('.empty .ex-more') || document.querySelector('#drawer [data-menu="examples"]')).click(); await new Promise((r) => setTimeout(r, 800));
      Array.from(document.querySelectorAll('.panel.open .ex-row.ex-open')).find((c) => (c.querySelector('.ex-expr') || c).textContent.trim() === t).click(); }, word(loanLabel));
    await sleep(1500);
    const loan = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? Array.from(p.querySelectorAll('input')).map((i) => i.value).slice(0, 4) : null; });
    const amount = { it: '200.000', 'pt-BR': '300.000', id: '500.000.000' }[lang].replace(/\./g, '');
    check('NL07 ' + lang, 'the first screen: ' + want[0] + ' ' + want[1] + ', and "' + word(loanLabel) + '" opens the loan tool with its amount', chips.length === 3 && chips[1] === want[0] && ex === want[1] && !!loan && loan.some((v) => v.replace(/[.\s]/g, '') === amount), { chips, ex, loan });
    await H.closeAll();
    // NL04
    let opened = [];
    await page.exposeFunction('qtOpened', (u) => { opened.push(u); });
    await page.evaluate(() => { window.open = (u) => { window.qtOpened(u); return null; }; });
    await H.drawer(word('Settings'));
    await H.closeAll();
    const man = await page.evaluate(async (w) => {
      // the manual from the menu's "?" / "How to use" (the Examples and tips panel has the link "User manual")
      const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => x.textContent.indexOf(w.tips) >= 0); b.click();
      await new Promise((r) => setTimeout(r, 900));
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const m = Array.from(p.querySelectorAll('button, a')).find((x) => x.textContent.indexOf(w.manual) >= 0);
      if (!m) return { none: true };
      m.click();
      for (let i = 0; i < 40 && !document.querySelector('.panel.open .manual-doc'); i++) await new Promise((r) => setTimeout(r, 250));
      const d = document.querySelector('.panel.open .manual-doc');
      return { lang: d && d.getAttribute('lang'), start: d && d.textContent.slice(0, 80) };
    }, { tips: word('Examples and tips'), manual: word('User manual') });
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.manual-top button')).forEach((b) => b.click()); });
    await sleep(500);
    check('NL04 ' + lang, 'the user manual in ' + lang + ' (2.0.0): the manual in the app, the web version and the PDF (/' + lang + '/)', man.lang === lang && opened.length === 2 && opened.every((u) => u.indexOf('/manual/' + lang + '/') >= 0), { man, opened });
    await H.ctx.close();
    // NL05 dark
    const D = await open(browser, { locale, lang, dark: true });
    const od = { first: await overflow(D.page) };
    await D.drawer(T(lang, 'Settings')); od.settings = await overflow(D.page);
    shots[lang + '-dark'] = await D.page.screenshot();
    await D.ctx.close();
    check('NL05 ' + lang + ' dark', '360 px (dark): nothing wider than the screen, no words cut', [].concat(...Object.values(od)).length === 0, od);
  }
  if (process.env.SHOTS) { const fs = require('fs'); for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(process.env.SHOTS, 'lang122-' + k + '.png'), v); }
  // NL10
  {
    const out = {};
    for (const [locale, langs] of [['pt-BR', ['pt-BR']], ['it-IT', ['it-IT']], ['id-ID', ['in-ID']]]) {
      const H = await open(browser, { locale, langs, earlier: true });
      out[langs[0]] = await H.page.evaluate(() => ({ lang: document.documentElement.lang, saved: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.lang')) }));
      await H.ctx.close();
    }
    check('NL10', 'a user of 1.10.1 or earlier on a phone in Portuguese, Italian or Indonesian keeps English (saved as chosen)', Object.values(out).every((x) => x.lang === 'en' && x.saved === '"en"'), out);
  }
  check('NL--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
