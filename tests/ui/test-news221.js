// (2.6.0) The rows of 2.6 come first of all (TOP), and the link of the first is that of 2.6; those of 2.5.1 are under them with a title now.
// (2.5.1) The rows of 2.5.1 come first (FEW, one sign for each), then those of 2.5 (NOW), of 2.4 (OLD4) and of 2.3.1, each with a title of its own.
// (2.2.1, NG-322; 2.3.0; 2.3.1) The card of what is new: the rows of 2.3.1 (the currencies and the search, the readings that have changed), and under them what was not seen: 2.3,
// corrected; under them, for who did not see it, the row of 2.2.1: the readings of expressions that were corrected (the notes, the tables and the graphs keep only their
// text, so their values change when they are opened, and nothing said why).
//   NX01 the storage that 2.2.0 itself wrote (tests/compat/upgrade-2.2.0, "." Japanese and "," German): the card with its rows and the one of 2.2.1, no row nor link of 2.2;
//        opened again: no card, qalc.news 2.3.1; the history as it was
//   NX02 Try it: the list of the screens (top left); monthly savings drawn; the graph; the list of DEG; ∫x² dx where x = 2 (8/3); the row of 2.2.1: sin^2 30° in the field, 1/4 before "="; the card gone; the link: the section of the manual
//   NX03 one who saw the card of 2.2.1: the rows of 2.3 alone; of 2.2 or older: the row of 2.2.1, the rows of 2.2 and those of 2.1 under them, each under its title
//   NX04 a new phone: no card at the first start, nor at the second one when it has a history (until then the card came there); a phone with only
//        settings of before keeps its card until it has a history
//   NX05 the ten languages, 360 px wide, the text of the phone at 100 % and 200 %: the card, its row and its buttons inside the screen, nothing cut, 48 dp, all of the text in sight without a scroll,
//        in the language (its words, not the English ones), the three examples in it; the longest card (all the rows) too
//   NX-- no page errors
// Usage: node tests/ui/test-news221.js [base url] [folder for the pictures]
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const L = require('../compat/upgrade-2.2.0/lib.cjs');
const BASE = ARGS.base(8787), SHOTS = ARGS.opt('shots', '');
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 1200))); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), errors = [];
const LOCALE = { en: 'en-US', ja: 'ja-JP', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
// in the order of the card (NEWS_25, NEWS_24)
const TOP = 'x² 35 AC 000 .*', FEW = '🔍 = ⚙', NOW = '⌨ ÷ f % 12', OLD4 = '↶ ✎ 🕘 ⋯ ✓', NEW = TOP + ' ' + FEW + ' ' + NOW + ' ' + OLD4, N = NEW.split(' ').length;
const HIST = [['12 * 3', '36'], ['1/4', '0.25']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
// seen: the card last seen ('' none, null: no storage at all, a new phone); raw: a whole storage
async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: o.w || 360, height: 800 }, hasTouch: true, isMobile: true, locale: LOCALE[o.lang || 'en'] });
  const old = { 'qalc.lang': JSON.stringify(o.lang || 'en'), 'qalc.moved112': 'true', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-01-01"', 'qalc.skintip': '"2026-12-01"', 'qalc.backuptip': '"2026-12-01"',
    'qalc.history': JSON.stringify(HIST), 'qalc.histno': '2', 'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, angle: 'rad' }) };
  if (o.seen) old['qalc.news'] = JSON.stringify(o.seen);
  const raw = Object.assign({}, o.raw || (o.seen === null ? { 'qalc.lang': old['qalc.lang'] } : old), o.more || {});
  for (const k of o.without || []) delete raw[k];
  if (o.fs) raw['qalc.dev.fontscale'] = '2';
  await ctx.addInitScript((raw) => { if (sessionStorage.getItem('nx')) return; sessionStorage.setItem('nx', '1'); localStorage.clear(); for (const [k, v] of Object.entries(raw)) localStorage.setItem(k, v); }, raw);
  const page = await ctx.newPage(), P = { ctx, page };
  page.on('pageerror', (e) => errors.push(e.message));
  P.ready = async () => { await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1300); };
  await page.goto(BASE + '?pro=play'); await P.ready();
  P.again = async () => { await page.evaluate(() => window.qalcPause && window.qalcPause()); await page.reload(); await P.ready(); };
  P.get = async (k) => { const t = J(await page.evaluate((k) => localStorage.getItem(k), k)); return t ? JSON.parse(t) : null; };
  P.card = () => page.evaluate(() => { const c = document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)'); if (!c) return null; const t = (s) => Array.from(c.querySelectorAll(s)).map((x) => x.textContent); return { icons: t('.news-row .ico').join(' '), rows: t('.news-x-t'), subs: t('.news-sub'), links: t('.news-more') }; });
  // what of the card is outside the screen, cut, or too low for a finger
  P.fits = () => page.evaluate(() => {
    const c = document.querySelector('#history .news-card'), W = document.documentElement.clientWidth, bad = [];
    if (!c) return ['no card'];
    if (document.documentElement.scrollWidth > W) bad.push('the page is ' + document.documentElement.scrollWidth + ' wide');
    for (const x of [c].concat(Array.from(c.querySelectorAll('*')))) {
      const r = x.getBoundingClientRect(), k = x.className || x.tagName;
      if (r.left < -0.5 || r.right > W + 0.5) bad.push(k + ' sticks out: ' + Math.round(r.left) + ' to ' + Math.round(r.right));
      if (x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline') bad.push(k + ' is cut: ' + x.scrollWidth + ' in ' + x.clientWidth);
      if (x.scrollHeight > x.clientHeight + 1 && /hidden|clip/.test(getComputedStyle(x).overflowY)) bad.push(k + ' is cut below');
      if (x.tagName === 'BUTTON' && r.height < 47.5) bad.push(k + ' is ' + r.height + ' high');
    }
    for (const t of c.querySelectorAll('.news-row')) { const a = t.querySelector('.news-x-t').getBoundingClientRect(), b = t.querySelector('.news-try').getBoundingClientRect(); if (a.right > b.left + 0.5 && a.bottom > b.top + 0.5) bad.push('the text runs under its button'); if (a.width < 100) bad.push('the text is only ' + Math.round(a.width) + ' wide'); }
    const h = document.getElementById('history').getBoundingClientRect(), one = c.querySelector('.news-x-t').getBoundingClientRect();
    if (one.top < h.top || one.bottom > h.bottom + 0.5) bad.push('the text of the row is not all in sight: ' + Math.round(one.bottom - h.bottom));
    return bad;
  });
  return P;
}
(async () => {
  const browser = await chromium.launch(), EN = {};
  // NX01
  for (const [fm, lang] of [['dot', 'ja'], ['comma', 'de']]) {
    const raw = L.inflate(JSON.parse(fs.readFileSync(path.join(__dirname, '../compat/upgrade-2.2.0', fm + '.json'), 'utf8'))), P = await open(browser, { raw, lang }), c = await P.card(), was = JSON.parse(J(raw['qalc.history']));
    const same = JSON.stringify((await P.get('qalc.history')).map((h) => [h.n, h.expr, h.result])) === JSON.stringify(was.map((h) => [h.n, h.expr, h.result]));
    await P.again(); const c2 = await P.card(), seen = await P.get('qalc.news'); await P.again();
    check('NX01', 'the storage of 2.2.0 (' + fm + ', ' + lang + '): the rows of 2.6, 2.5.1, 2.5, 2.4, 2.3.1, 2.3 and 2.2.1, once; the history as it was', J(raw['qalc.news']) === '"2.2"' && !!c && c.icons === NEW + ' Aa 💱 ? kW sin ⅓ ✓ ' + (lang === 'ja' ? '※ ' : '') + '▾ ↕ 📈 √ DEG ✓ ✓' && c.rows.length === N + (lang === 'ja' ? 15 : 14) && c.subs.length === 6 && c.links.length === 5 && same && c2 === null && (await P.card()) === null && seen === '2.6.0', { c, same, c2, seen });
    await P.ctx.close();
  }
  // NX02
  { const got = [];
    const NEWS = { 'x²': () => document.getElementById('expr').value === '120' && !!document.querySelector('.offers, #offers') && /…/.test((document.querySelector('.offers, #offers') || {}).textContent || ''), '35': () => document.getElementById('expr').value === '120 + 35' && /155/.test(document.getElementById('preview').textContent),
      // (worked out at once: "Calculating…", so that AC is the next key; the quick machine may have the answer already)
      'AC': () => document.getElementById('expr').value === 'sum(1/x^3, 1, 9000000)' && (/Calculating/.test(document.body.innerText) || document.querySelectorAll('#history .h-item').length > 2), '000': () => !!document.querySelector('.panel.open[data-panel="unitprice"], .panel.open input'), '.*': () => { const on = document.querySelector('.panel.open .it-look'), i = Array.from(document.querySelectorAll('.panel.open input, .panel.open textarea')).filter((x) => x.offsetParent); return !!on && !!document.querySelector('.panel.open .rxb-parts') && i.length > 0 && !i[0].value && /03-1234|example|e\.g\./.test(i[0].placeholder); },
      '🔍': () => document.querySelectorAll('.panel.open .symfind-key').length > 100, '=': () => document.getElementById('expr').value === 'x^2', '⚙': () => !!document.querySelector('.panel.open .settings-search'),
      '⌨': () => !document.getElementById('kb-bar').hidden, '÷': () => document.getElementById('expr').value === '12', 'f': () => document.getElementById('expr').value === 'f(x) = x^2 + 1', '%': () => document.getElementById('expr').value === '1980 + 8%' && /^=\s2138\.4$/.test(document.getElementById('preview').textContent), '12': () => document.getElementById('expr').value === '250 + 12345' && /12.?595/.test(document.getElementById('preview').textContent) && !document.getElementById('lastnum').hidden,
      '↶': () => document.getElementById('expr').value === '120 × 35', '✎': () => !!document.querySelector('#history .h-item.editing') && document.getElementById('expr').value !== '',
      '🕘': () => document.body.classList.contains('hwide') || !!document.querySelector('.sheet, dialog[open], [role=dialog]'), '⋯': () => !!document.querySelector('.sheet, dialog[open], [role=dialog]'),
      '✓': () => document.getElementById('expr').value === 'mean([1E9 2])' && /500.?000.?001/.test(document.getElementById('preview').textContent) };
    for (const [n, until] of NEW.split(' ').map((k, i) => [i - N, NEWS[k]]).concat([[0, () => document.getElementById('expr').value === '8 hours at $15 an hour' && /\d/.test(document.getElementById('preview').textContent)], [1, () => !!document.querySelector('.panel.open .cur-row[data-code=PEN]')], [2, () => document.getElementById('expr').value === '6:2'], [3, () => document.getElementById('expr').value === '1500 W × 3 h' && /4[.,]5 kW/.test(document.getElementById('preview').textContent)], [4, () => document.querySelector('.ptab.on')?.id === 'tab-fn' && document.getElementById('expr').value === ''], [5, () => document.getElementById('expr').value === '1 ÷ 3' && /1 over 3/.test(document.getElementById('preview').textContent) && /0[.,]333/.test(document.getElementById('preview').textContent)], [6, () => document.getElementById('expr').value === '5 ft in cm' && /152[.,]4/.test(document.getElementById('preview').textContent)], [7, () => !!document.querySelector('#sheet.open [data-key="mode-conv"]')], [8, () => /^#\d+$/.test(document.getElementById('expr').value.trim()) && document.getElementById('history').scrollTop < 2], [9, () => /savings/.test(document.querySelector('.panel.open canvas[data-lesson]')?.dataset.lesson || '')], [10, () => !!document.querySelector('.panel.open .plot-form')], [11, () => !!document.querySelector('#sheet.open [data-key="angle:deg"]')], [12, () => /^∫x² dx where x = 2$/.test(document.getElementById('expr').value) && /8\/3|38/.test(document.getElementById('preview').textContent)],
      [13, () => document.getElementById('expr').value === 'sin^2 30°' && /1\/4|0\.25/.test(document.getElementById('preview').textContent)]])) {
      const P = await open(browser, { seen: '2.2' }); await P.page.evaluate((n) => document.querySelectorAll('.news-card .news-try')[n].click(), N + n); let ok = false;
      for (let i = 0; i < 60 && !ok; i++) { await sleep(200); ok = await P.page.evaluate(until); }
      got.push([n, ok, await P.card()]); await P.ctx.close();
    }
    const P = await open(browser, { seen: '2.5.1' }); await P.page.evaluate(() => document.querySelectorAll('.news-card .news-more .linkish')[0].click()); await sleep(1500);
    const sec = await P.page.evaluate(() => { const x = document.querySelector('.panel.open [data-sec="new-2-6"]'); if (!x) return null; const r = x.getBoundingClientRect(); return { seen: r.top < innerHeight && r.bottom > 0, items: x.querySelectorAll('li').length }; }); await P.ctx.close();
    check('NX02', 'Try it of each row, and the link', got.every((g) => g[1] && !g[2]) && !!sec && sec.seen && sec.items === 9, { got, sec }); }
  // NX02 the row of everyday words, in the nine languages that have it: its example in the field, a value in the preview
  { const got = [];
    for (const lang of Object.keys(LOCALE).filter((l) => l !== 'en')) {
      const P = await open(browser, { seen: '2.3', lang }), c = await P.card(); await P.page.evaluate((n) => document.querySelectorAll('.news-card .news-try')[n].click(), N); let r = null;
      for (let i = 0; i < 60 && !(r && r.ok); i++) { await sleep(200); r = await P.page.evaluate(() => ({ e: document.getElementById('expr').value, p: document.getElementById('preview').textContent, ok: /\d/.test(document.getElementById('preview').textContent) })); }
      if (!r.ok || c.icons !== NEW + ' Aa 💱 ? kW sin ⅓ ✓' + (lang === 'ja' ? ' ※' : '') || !c.rows[N].replace(/’/g, "'").endsWith(r.e)) got.push([lang, r, c.icons, c.rows[N]]); await P.ctx.close();
    }
    check('NX02', 'Try it of the everyday words, in nine languages', !got.length, got); }
  // NX03
  { const got = {}; for (const seen of ['2.5.1', '2.5.0', '2.4.0', '2.3.1', '2.3', '2.2.1', '2.2', '2.1', '2.0', '1.22', '']) { const P = await open(browser, { seen }); const c = await P.card(); got[seen] = c && [c.icons, c.subs.join(' | '), c.links.length].join(' / '); await P.ctx.close(); }
    const all = NEW + ' Aa 💱 ? kW sin ⅓ ✓ ▾ ↕ 📈 √ DEG ✓ ✓ α ÷ ≦∈α ✏️ ∫ 📊 / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 | Also new in 2.3.1 | Also new in 2.3 | Also new in 2.2.1 | Also new in 2.2 | Also new in 2.1 / 7';
    check('NX03', 'the rows of 2.5.1, 2.5, 2.4, 2.3.1, 2.3, 2.2.1, 2.2 and 2.1 for who did not see them', got['2.5.1'] === TOP + ' /  / 1' && got['2.5.0'] === TOP + ' ' + FEW + ' / Also new in 2.5.1 / 1' && got['2.4.0'] === TOP + ' ' + FEW + ' ' + NOW + ' / Also new in 2.5.1 | Also new in 2.5 / 2' && got['2.3.1'] === NEW + ' / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 / 3' && got['2.3'] === NEW + ' Aa 💱 ? kW sin ⅓ ✓ / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 | Also new in 2.3.1 / 4' && got['2.2.1'] === NEW + ' Aa 💱 ? kW sin ⅓ ✓ ▾ ↕ 📈 √ DEG ✓ / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 | Also new in 2.3.1 | Also new in 2.3 / 5' && got['2.2'] === NEW + ' Aa 💱 ? kW sin ⅓ ✓ ▾ ↕ 📈 √ DEG ✓ ✓ / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 | Also new in 2.3.1 | Also new in 2.3 | Also new in 2.2.1 / 5' && got['2.1'] === NEW + ' Aa 💱 ? kW sin ⅓ ✓ ▾ ↕ 📈 √ DEG ✓ ✓ α ÷ ≦∈α / Also new in 2.5.1 | Also new in 2.5 | Also new in 2.4 | Also new in 2.3.1 | Also new in 2.3 | Also new in 2.2.1 | Also new in 2.2 / 6' && got['2.0'] === all && got['1.22'] === all && got[''] === all, got); }
  // NX04
  { const P = await open(browser, { seen: null }), first = await P.card();
    await P.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '1+2'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); });
    for (let i = 0; i < 60 && !((await P.get('qalc.history')) || []).length; i++) await sleep(200);
    const n = ((await P.get('qalc.history')) || []).length; await P.again(); const second = await P.card(); await P.ctx.close();
    const Q = await open(browser, { seen: '2.2', without: ['qalc.history', 'qalc.histno'] }), empty = await Q.card(), kept = await Q.get('qalc.news'); await Q.ctx.close();
    check('NX04', 'a new phone: no card at its first start, nor at the second with a history; one of 2.2.0 with an empty history: not yet, and not lost', first === null && n === 1 && second === null && empty === null && kept === '2.2', { first, n, second, empty, kept }); }
  // NX05
  const bad = [], says = [];
  for (const lang of Object.keys(LOCALE)) for (const big of [false, true]) for (const seen of ['2.2', '2.0']) {
    const P = await open(browser, { lang, fs: big, seen }), f = await P.fits(), c = await P.card(), k = lang === 'ja' ? 1 : 0, t = c ? c.rows[N + 13 + k] : '', two = c ? c.rows.slice(N, N + 7 + k).join(' ') : '', now = c ? c.rows.slice(0, N).join(' ') : '';
    if (f.length) bad.push([lang, big ? '200 %' : '100 %', seen, f]);
    if (seen === '2.2' && !big) { if (lang === 'en') { EN.row = t; EN.two = two; EN.now = c.rows.slice(0, N); } else if (c.rows.slice(0, N).some((x, i) => x === EN.now[i])) says.push([lang, now]); if (!/123/.test(two) || !/1\/3 ≈ 0[.,]333…/.test(two) || !/148/.test(two) || !/5 ft in cm/.test(two) || !/152[.,]4 cm/.test(two) || !/6:2/.test(two) || !/= 4[.,]5 kW·h/.test(two) || (lang !== 'en' && two === EN.two)) says.push([lang, two]); if (!/sin\^2 x/.test(t) || !/50%²/.test(t) || !/0[.,]25/.test(t) || !/3²!/.test(t) || !/9!/.test(t) || (lang !== 'en' && t === EN.row)) says.push([lang, t]); }
    if (seen === '2.0' && lang !== 'en' && c && /Also new|worked out|What is new|Choose the|Pressed the|More room|As you type|Tap a|calculation\?|regular expression\?|Touch and hold/.test(c.subs.concat(c.rows, c.links).join(' '))) says.push([lang, c.subs]);
    if (SHOTS) { await P.page.evaluate(() => { const h = document.getElementById('history'), c = document.querySelector('.news-card'); if (c) h.scrollTop = c.offsetTop - h.offsetTop - 4; }); await sleep(200); await P.page.screenshot({ path: path.join(SHOTS, 'after-360-' + lang + (big ? '-200' : '') + (seen === '2.0' ? '-from20' : '') + '.png') }); }
    await P.ctx.close();
  }
  check('NX05', 'ten languages at 360 px, 100 % and 200 %: nothing cut or outside, 48 dp, in the language with the three examples', !bad.length && !says.length, { bad, says });
  check('NX--', 'no page errors', !errors.length, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
