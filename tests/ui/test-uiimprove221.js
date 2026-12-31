// The improvements of the screens the owner chose for 2.2.1 (D-111, QCalc実装5; feature/ui-221).
//   IA01 (A) the page of symbols: = in the last cell, blue and named "Calculate", works the field out; the = of the relations types it and
//        has another name; the keys as high as before; a field of 20 keys (Greek) has none
//   IC01 (C) a tool of seven calculations or more: one choice with all of them, the answer higher; fewer than seven: the chips as before
//   ID01 (D) a phone on its side: the graph at the right, all of it in sight at once and still when the left side scrolls, 2D and 3D;
//        upright again: one column
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const { sleep } = lib;
const BASE = ARGS.base(8787);
(async () => {
  const C = lib.counter(), browser = await chromium.launch();
  const H = await lib.open(browser, BASE, C, { lang: 'en', w: 360, h: 740 }), p = H.page;
  const type = (v) => p.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const eqs = () => p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).filter((k) => k.textContent.trim() === '=').map((k) => ({ eq: k.classList.contains('eq'), name: k.getAttribute('aria-label') })));
  const field = async (f) => { await p.evaluate((f) => { localStorage.setItem('qalc.symfield', JSON.stringify(f)); document.getElementById('tab-num').click(); document.getElementById('tab-sym').click(); }, f); await sleep(300); };
  const h0 = await p.evaluate(() => document.querySelector('#grid').offsetHeight);
  await field('relation');
  const rel = await eqs(), h1 = await p.evaluate(() => document.querySelector('#grid').offsetHeight), last = await p.evaluate(() => { const g = document.getElementById('grid').getBoundingClientRect(), k = document.querySelector('#grid .key.eq'); if (!k) return null; const r = k.getBoundingClientRect(); return [Math.round(g.right - r.right), Math.round(g.bottom - r.bottom)]; });
  await type('2'); await p.evaluate(() => document.querySelector('#grid .key.sym-key').click()); await sleep(300);
  const typed = await p.evaluate(() => document.getElementById('expr').value);
  await type('6*7'); await sleep(300); await p.evaluate(() => { const k = document.querySelector('#grid .key.eq'); if (k) k.click(); }); await sleep(1500);
  const line = await p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a.length ? a[a.length - 1].result : null; });
  await field('greek'); const greek = await eqs();
  const names = rel.map((x) => x.name);
  C.check('IA01', 'the page of symbols: = works out, the = of the relations types', rel.length === 2 && rel.filter((x) => x.eq).length === 1 && names[0] !== names[1] && rel.find((x) => x.eq).name.startsWith('Calculate') && /=/.test(typed) && line === '42' && h1 === h0 && last && Math.max(...last.map(Math.abs)) <= 2 && !greek.length, { rel, typed, line, h0, h1, last, greek });
  await p.evaluate(() => document.getElementById('tab-num').click());
  await H.tool('algo');
  const many = await p.evaluate(async () => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('.it-mode-pick');
    if (!s) return null;
    const top = Math.round(P.querySelector('.it-ans').getBoundingClientRect().top), n = s.options.length, bad = [];
    for (const o of Array.from(s.options)) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); await new Promise((r) => setTimeout(r, 350)); const f = Array.from(P.querySelectorAll('.it-form')).filter((x) => !x.hidden); if (f.length !== 1 || f[0].dataset.mode !== o.value) bad.push(o.value); }
    return { n, top, bad, chips: P.querySelectorAll('.it-modes').length, name: s.getAttribute('aria-label') };
  });
  await H.tool('regex');
  const few = await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return { pick: !!P.querySelector('.it-mode-pick') }; });
  await H.tool('algo');
  const again = await p.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-mode-pick') || {}).selectedIndex);
  C.check('IC01', 'algorithms: one choice, each calculation opened by it, the answer in the first screen, kept', many && many.n >= 7 && !many.chips && !many.bad.length && many.name && many.top < 480 && !few.pick && again === many.n - 1, { many, few, again });
  await H.ctx.close();
  const G = await lib.open(browser, BASE, C, { lang: 'en', w: 740, h: 360 }), q = G.page;
  await q.evaluate(() => document.querySelector('#drawer [data-menu=plot]').click()); await sleep(1800);
  const at = () => q.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), m = Array.from(P.querySelectorAll('.plot-mode')).find((x) => x.offsetParent), w = m.querySelector('.plot-wrap').getBoundingClientRect(), f = m.querySelector('.plot-form').getBoundingClientRect(), B = P.querySelector('.panel-body'); return { beside: w.left >= f.right, top: Math.round(w.top), bottom: Math.round(w.bottom), h: innerHeight, wide: B.scrollWidth - B.clientWidth, scroll: B.scrollTop }; });
  const scroll = async (y) => { await q.evaluate((y) => { Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.panel-body').scrollTop = y; }, y); await sleep(200); };
  const r = { d2: await at() };
  await scroll(300); r.d2down = await at(); await scroll(0);
  await q.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.seg').querySelectorAll('button')[1].click()); await sleep(2200);
  r.d3 = await at(); await scroll(300); r.d3down = await at(); await scroll(0);
  const whole = (x) => x.beside && x.top >= 50 && x.bottom <= x.h && x.wide <= 0;
  await q.setViewportSize({ width: 360, height: 740 }); await sleep(700); r.upright = await at();
  C.check('ID01', 'on its side the graph is beside the fields, whole, and stays while they scroll; upright: one column', [r.d2, r.d2down, r.d3, r.d3down].every(whole) && r.d2down.scroll > 0 && r.d3down.scroll > 0 && !r.upright.beside, r);
  C.check('IZ99', 'no errors of the page', !C.errors.length, C.errors);
  await browser.close();
  C.done();
})();
