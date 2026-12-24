// (2.3.0, NG-656) A list whose making fails says so and has "Try again"; until then "Loading…" (or an empty screen) stayed for good.
//   LS01 the catalogs of functions, variables and units; LS02 a category chosen later; LS03 the converter; LS04 the dictionary of symbols;
//   LS05 the licenses; LS06 the technologies; LS-- no other page errors
// Each: made to fail in the middle of the making, the words and the button in sight, then "Try again" gives the whole list
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-listing230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/');
const C = counter('LS');
(async () => {
  const b = await chromium.launch();
  const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740 }), p = H.page;
  // while BREAK is a word, making that part throws
  await p.evaluate(() => {
    const frag = document.createDocumentFragment.bind(document), add = Element.prototype.append, json = JSON.stringify;
    document.createDocumentFragment = () => { if (window.BREAK === 'rows') throw new Error('broken'); return frag(); };
    Element.prototype.append = function (...a) { const c = String(this.className); if ((window.BREAK === 'select' && this.tagName === 'SELECT') || (window.BREAK === 'sd' && c === 'sd-field') || (window.BREAK === 'sd' && c === 'sd-syms') || (window.BREAK === 'lic' && c === 'card lic')) throw new Error('broken'); return add.apply(this, a); };
    JSON.stringify = function (v, ...r) { if (window.BREAK === 'tech' && Array.isArray(v) && v[0] && v[0].state && v[0].id) throw new Error('broken'); return json.call(JSON, v, ...r); };
  });
  const brk = (w) => p.evaluate((w) => { window.BREAK = w; }, w);
  const see = () => p.evaluate(() => { const vis = (e) => e && e.offsetParent && e.getBoundingClientRect().height > 0, all = [...document.querySelectorAll('.panel.open')], q = all.length ? all[all.length - 1] : document.body; const s = [...q.querySelectorAll('.list-failed')].find(vis), a = [...q.querySelectorAll('.list-again')].find(vis); return { said: s ? s.textContent : '', again: a ? Math.round(a.getBoundingClientRect().height) : 0, wait: [...q.querySelectorAll('.spinner,.form-hint')].filter(vis).filter((e) => e.className === 'spinner' || /^(Loading|Checking)…$/.test(e.textContent)).length }; }); // text-ok: only in English (lang: 'en' above)
  const again = async () => { await brk(''); await p.evaluate(() => { const vis = (e) => e.offsetParent; [...document.querySelectorAll('.list-again')].filter(vis).pop().click(); }); await sleep(1500); };
  const full = (sel) => p.evaluate((sel) => [...document.querySelectorAll('.panel.open')].pop().querySelectorAll(sel).length, sel);
  const one = async (id, what, word, go, sel, least) => {
    await brk(word); await go(); await sleep(1800);
    const z = await see(); let n = 0;
    if (z.again) { await again(); n = await full(sel); }
    C.check(id, what, !!z.said && z.again >= 40 && !z.wait && n >= least && !(await see()).said, [z, n]);
    await brk('');
  };
  const back = async () => { await p.evaluate(() => { for (let i = 0; i < 4 && document.querySelector('.panel.open'); i++) window.qalcBack(); }); await sleep(500); };
  const click = (sel, n = 0) => p.evaluate(([sel, n]) => { const x = [...document.querySelectorAll('.panel.open')].pop().querySelectorAll(sel)[n]; x.click(); }, [sel, n]);
  const door = async (id) => {
    await back(); const w = await p.evaluate(() => window.BREAK); await brk('');
    if (/^cat-/.test(id)) { await p.evaluate((k) => localStorage.setItem('qalc.lists.tab', JSON.stringify(k)), id.slice(4)); await brk(w); await H.menu('lists'); return; }
    await H.menu(id === 'convert' ? 'tools' : id === 'symdict' ? 'learn' : 'about'); await sleep(700);
    if (id === 'convert') { await brk(w); await click('.tool-row[data-tool="convert"]'); }
    else { await brk(w); if (id === 'symdict') await click('.learn-seg [data-lv="sym"]'); else if (id === 'tech') await click('.tech-link'); else await p.evaluate(() => document.querySelector('.panel.open .tech-link').parentNode.previousElementSibling.querySelector('a').click()); }
  };
  try {
    for (const k of ['functions', 'variables', 'units']) await one('LS01', 'the catalog of ' + k, 'rows', () => door('cat-' + k), '.card, .item', 5);
    await one('LS02', 'a category chosen later', 'rows', () => p.evaluate(() => [...document.querySelectorAll('.panel.open .cats button')].filter((x) => x.offsetParent)[2].click()), '.card, .item', 1);
    await one('LS03', 'the converter', 'select', () => door('convert'), '.conv-kinds .geo-chip', 6);
    await one('LS04', 'the dictionary of symbols', 'sd', () => door('symdict'), '.sd-field', 5);
    await one('LS05', 'the licenses', 'lic', () => door('licenses'), '.card.lic', 5);
    await one('LS06', 'the technologies', 'tech', () => door('tech'), '.tech-row', 5);
  } catch (e) { C.check('LS..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  const errs = C.errors.filter((e) => !/broken/.test(String(e)));
  C.check('LS--', 'no other page errors', !errs.length, errs.slice(0, 4));
  await b.close(); C.done();
})();
