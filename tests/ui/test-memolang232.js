// (2.3.2, LG-1) The notes in another language: a memo keeps its lines as they were typed, and its words were read by the words of the language in use. 10 升 of a Chinese page is 10 L, of a
// Japanese one 18.04 L; 12 mil is 12000 in Spanish and 12 miles in Indonesian: other values without a word; mitad de 9 was unknown. The words are written as signs when the language is chosen.
//   ML01 the same results after the language is chosen in the settings (setLanguage), and after the language of the phone changed (qalcLanguage)
//   ML02 a line without words of the language stays as it was typed: a name, a comment, English, 2,5 + 1 with the decimal comma
//   ML03 a table: the formula of a column and a cell
//   ML04 back in the first language: the same results
//   ML06 to ML08 (NW-1) the words of a line with a name: 15% de precio, mitad de media; Hälfte von Preis in the formula of a table
//   ML09, ML10 the language changed while the app was closed; the formulas of a graph, the draft, a box of a tool
// Run: node tests/ui/test-memolang232.js http://127.0.0.1:PORT/
const { chromium, sleep, textOf } = require('./lib-invariants.js'), ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8787), errors = []; let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); };
const ready = async (page) => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(900); };
async function start(browser, lang, memos, more) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => { try {
    if (sessionStorage.getItem('ml')) return; sessionStorage.setItem('ml', '1'); localStorage.clear();
    for (const [k, v] of Object.entries({ lang: o.lang, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false }, notes: { memos: o.memos, cur: 1 }, ...o.more })) localStorage.setItem('qalc.' + k, JSON.stringify(v));
  } catch (e) { } }, { lang, memos, more: more || {} });
  const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message)); await page.goto(BASE + '?pro=all'); await ready(page); return page;
}
// the lines and their results as the notes show them
async function shown(page) {
  const lang = await page.evaluate(() => document.documentElement.lang);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => document.querySelector('#drawer [data-menu="tools"]').click()); await sleep(900);
  await page.evaluate((t) => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.includes(t)).click(), textOf('t.calculation-notes.3f9344', lang)); // text-ok: by textOf, the text of the page's language
  let r = [], was = '';
  for (let i = 0; i < 60; i++) {
    await sleep(500);
    r = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => [l.querySelector('input').value, ((l.querySelector('.note-res') || {}).firstChild || {}).textContent || '']).concat(Array.from(document.querySelectorAll('.panel.open .note-table tr')).map((t) => Array.from(t.querySelectorAll('input,td,th')).map((c) => c.value || c.textContent).filter(Boolean))));
    if (i > 3 && JSON.stringify(r) === was && !(await page.evaluate(() => !!document.querySelector('.panel.open [data-old]')))) break; // (data-old: from that line on not worked out yet) was = JSON.stringify(r);
  }
  return r;
}
const values = (r) => r.map((l) => l[1].replace(/\s|[\u2009\u202f\u00a0]/g, ''));
const choose = async (page, lang, how) => {
  if (how === 'phone') await page.evaluate((l) => { localStorage.setItem('qalc.lang', JSON.stringify(l)); window.qalcLanguage(l); }, lang);
  else { // (in the settings, as a user does)
    await page.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 300)); } document.getElementById('btn-menu').click(); }); await sleep(400);
    await page.evaluate(() => document.querySelector('#drawer [data-menu="settings"]').click()); await sleep(1200);
    await page.evaluate((l) => { const s = Array.from(document.querySelectorAll('.panel.open select')).find((x) => Array.from(x.options).some((o) => o.value === 'zh-TW')); s.value = l; s.dispatchEvent(new Event('change', { bubbles: true })); }, lang);
  }
  await page.waitForFunction((l) => document.documentElement.lang === l, lang, { timeout: 60000 }); await ready(page);
};
(async () => {
  const browser = await chromium.launch();
  const CASES = [['zh-TW', 'ja', ['10 升', '10 升 + 1 L', 'x = 9的平方根', 'x × 2'], ['', '', '', 'x × 2'], 'settings'],
    ['es', 'id', ['12 mil', 'media = mitad de 9', 'media + 1', '# nota: mitad de 9', '3 km + 2 m', 'half of 9'], ['', '', 'media + 1', '# nota: mitad de 9', '3 km + 2 m', 'half of 9'], 'phone'],
    ['it', 'en', ['5 per 3', 'radice quadrata di 9', '15% di 200', '#1 + #2'], ['', '', '', '#1 + #2'], 'settings'],
    ['de', 'ja', ['Hälfte von 7,5', '2,5 + 1', '3 mal 4'], ['', '', ''], 'phone']];
  for (const [a, b, lines, same, how] of CASES) {
    const page = await start(browser, a, [{ id: 1, title: 'Memo 1', lines }]), one = await shown(page);
    await choose(page, b, how); const two = await shown(page);
    const num = (r) => values(r).map((v) => v.replace(/[.,]/g, '.'));
    check('ML01', `${a} → ${b} (${how}): the same results`, JSON.stringify(num(one)) === JSON.stringify(num(two)) && num(one).every((v, i) => !v === /^#\s/.test(lines[i])), { one, two });
    check('ML02', `${a} → ${b}: the other lines as they were typed`, same.every((t, i) => !t || two[i][0] === t), two.map((l) => l[0]));
    await choose(page, a, how); const back = await shown(page);
    check('ML04', `${b} → ${a}: the same again`, JSON.stringify(num(one)) === JSON.stringify(num(back)), back);
    await page.context().close();
  }
  const T = await start(browser, 'es', [{ id: 1, title: 'T', kind: 'table', lines: [''], table: { cols: [{ n: 'Cosa', f: '' }, { n: 'Precio', f: '' }, { n: 'Medio', f: 'Precio × 2' }], rows: [['pan', '12 mil', ''], ['mitad', 'raíz cuadrada de 9', '']] } }]), t1 = await shown(T);
  await choose(T, 'id', 'settings'); const t2 = await shown(T), kept = await T.evaluate(() => { const t = localStorage.getItem('qalc.notes'); return t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; });
  check('ML03', 'a table: the cells, and its formula as it was', !/mitad de|mil"|raíz/.test(kept) && /"mitad"/.test(kept) && /24[.,\s\u202f\u2009]?000/.test(JSON.stringify(t1)) && /24[.,\s\u202f\u2009]?000/.test(JSON.stringify(t2)), { t1, t2, kept: kept.slice(0, 400) });
  // (NW-1: a name of the memo beside the words, in every place where a number stands)
  const N = await start(browser, 'es', [{ id: 1, title: 'N', lines: ['precio = 80', 'media = 4,5 × 2'.replace(',', '.'), '15% de precio', 'mitad de media', 'precio al cuadrado', 'raíz cuadrada de media más precio', '2 × mitad de precio'] }]), n1 = values(await shown(N));
  check('ML06', 'the words of a line with a name', ['12', '4.5', '6400', '83', '80'].every((v, i) => n1[i + 2].replace(/^=/, '').split('=').pop() === v), n1);
  await N.context().close();
  const NT = await start(browser, 'de', [{ id: 1, title: 'T', kind: 'table', lines: [''], table: { cols: [{ n: 'Ware', f: '' }, { n: 'Preis', f: '' }, { n: 'Halb', f: 'Hälfte von Preis' }], rows: [['Brot', '12', '']] } }]), n2 = await shown(NT);
  check('ML07', 'the words of a formula of a table with the name of a column', n2.some((r) => r.includes('Brot') && r.includes('6')), n2);
  await choose(NT, 'en', 'phone'); const n3 = await shown(NT);
  check('ML08', 'the same table in another language', n3.some((r) => r.includes('Brot') && r.includes('6')), n3); await NT.context().close();
  // (the language of the phone changed while QCalc was not running: only the mark of the words says it; the graphs, a box of a tool, the draft)
  const P = await start(browser, 'es', [{ id: 1, title: 'M', lines: ['12 mil', 'mitad de 9'] }], { 'plot.exprs': 'raíz cuadrada de x\nx + 1', draft: '15% de 200', 'tool.price': { f: '.,', a: '12 mil' } }), p1 = values(await shown(P));
  await P.waitForFunction(() => /es/.test(localStorage.getItem('qalc.wordslang') || ''), null, { timeout: 20000 });
  await P.evaluate(() => localStorage.setItem('qalc.lang', JSON.stringify('id'))); await P.reload(); await P.waitForFunction(() => document.documentElement.lang === 'id'); await ready(P); await sleep(1500);
  const p2 = values(await shown(P)), keptNow = await P.evaluate(() => Object.fromEntries(['plot.exprs', 'draft', 'tool.price', 'wordslang'].map((k) => [k, (localStorage.getItem('qalc.' + k) || '').replace(/^\u0001[^\u0001]*\u0001/, '')])));
  check('ML09', 'the language changed while the app was closed: the same results', JSON.stringify(p1) === JSON.stringify(p2) && p1.every(Boolean), { p1, p2 });
  check('ML10', 'the formulas of the graph, the draft and a box of a tool too', !/raíz|15% de|mil"/.test(JSON.stringify(keptNow)) && /√\(x\)/.test(keptNow['plot.exprs']) && /x \+ 1/.test(keptNow['plot.exprs']) && /id/.test(keptNow.wordslang), keptNow);
  check('ML05', 'no error of the page', !errors.length, errors);
  console.log(passed + ' passed, ' + failed + ' failed'); await browser.close(); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
