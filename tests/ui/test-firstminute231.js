// QCalc 2.3.1 (feature/first-minute-231, D-196, the first minute of a new user).
//   FM01 on the page Functions a key that opens a bracket (sin … atan, ln, log₁₀, ∛, eˣ, |x|) goes back to 123, with the caret in the bracket: sin 3 0 = without a tab in between
//   FM02 the others stay on the page (n!, x², e, i, °, x⁻¹, a/b); a selection that went into the brackets stays too; the pages Calculus and 123 as before
//   FM03 turned off in the settings, in landscape and with two pages side by side: the page stays
//   FM04 the natural display and the textbook input too
//   FM05 the first screen of a new user: the last line has Simple, Scientific and Conversion, the one in use marked; a tap changes the screen, and it is kept
//   FM06 gone after one calculation, and it does not come back when the history is cleared; never for one who has used QCalc before
//   FM07 nothing wider than the screen, every button 48 px to touch and none over another, at 360 px and with text at 200 %
//   FM-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-firstminute231.js [--langs en,ja] [--shots DIR]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), arg = (n) => ARGS.opt(n, null);
const ALL = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'], C = counter(), SHOTS = arg('shots');
const tools = (p) => ({
  keys: async (l) => { for (const t of l) { const ok = await p.evaluate((t) => { const tab = document.getElementById('tab-' + t); if (tab) { tab.click(); return true; } const b = Array.from(document.querySelectorAll('.key')).find((b) => { const r = b.getBoundingClientRect(); return b.offsetParent && b.textContent.trim() === t && r.left >= 0 && r.right <= innerWidth + 2; }); if (b) b.click(); return !!b; }, t); if (!ok) throw new Error('no key ' + t); await sleep(150); } },
  now: () => p.evaluate(() => { const f = document.getElementById('expr'), on = document.querySelector('.ptab.on'); return { page: on ? on.id.slice(4) : '', expr: f.value, at: f.selectionStart, preview: document.getElementById('preview').innerText }; }),
  put: (t, a, b) => p.evaluate(([t, a, b]) => { const f = document.getElementById('expr'); f.focus(); f.value = t; f.setSelectionRange(a === undefined ? t.length : a, b === undefined ? t.length : b); f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [t, a, b])
});
const line = (p) => p.evaluate(() => { const g = document.querySelector('.first-modes'); return g ? Array.from(g.children).map((b) => ({ m: b.dataset.mode, on: b.getAttribute('aria-pressed') === 'true', t: b.textContent, r: (({ left, right, top, bottom }) => [left, right, top, bottom])(b.getBoundingClientRect()) })) : null; });
(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser, BASE, C, { lang: 'en' }), p = H.page, T = tools(p), back = [], stay = [];
    for (const k of ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log₁₀', '∛', 'eˣ', '|x|']) { await T.put(''); await T.keys(['fn', k]); const s = await T.now(); back.push([k, s.page, s.expr, s.expr[s.at - 1]]); }
    C.check('FM01', 'back to 123, the caret in the bracket', back.every((x) => x[1] === 'num' && x[3] === '('), back);
    await T.put(''); await T.keys(['fn', 'sin', '3', '0', ')', '+', '1']); await sleep(1200); const s30 = await T.now();
    C.check('FM01', 'sin 3 0 ) + 1 without a tab', s30.expr === 'sin(30)+1', s30);
    for (const k of ['x²', 'x⁻¹', 'n!', 'e', 'i', '°']) { await T.put('5'); await T.keys(['fn', k]); stay.push([k, (await T.now()).page]); }
    await T.put('30', 0, 2); await T.keys(['fn', 'sin']); const sel = await T.now();
    await T.put(''); await T.keys(['calc', 'sin']); const calc = (await T.now()).page; await T.put(''); await T.keys(['calc', 'xʸ']); const calcUp = (await T.now()).page; await T.put(''); await T.keys(['num', '√']); const num = (await T.now()).page;
    C.check('FM02', 'the others stay', stay.every((x) => x[1] === 'fn') && calc === 'num' && calcUp === 'calc' && num === 'num' && sel.page === (sel.expr[sel.at - 1] === '(' ? 'num' : 'fn'), { stay, sel, calc, calcUp, num });
    await H.ctx.close();
    for (const [name, o] of [['turned off', { store: { settings: { key_back: false } } }], ['landscape', { w: 780, h: 360 }], ['two pages', { w: 1280, h: 900 }]]) {
      const H2 = await open(browser, BASE, C, Object.assign({ lang: 'en' }, o)), T2 = tools(H2.page); await T2.keys(['fn', 'sin']); const s = await T2.now();
      C.check('FM03', name + ': the page stays', s.page === 'fn' && s.expr === 'sin()', s); await H2.ctx.close();
    }
    for (const [name, set] of [['natural', { natural: true }], ['textbook', { textbook: true }]]) {
      const H3 = await open(browser, BASE, C, { lang: 'en', store: { settings: set } }), T3 = tools(H3.page); await sleep(1500);
      await T3.keys(['fn', '∛']); const a = await T3.now(); await T3.keys(['8']); let b = await T3.now(); for (let i = 0; i < 20 && !b.preview.trim(); i++) { await sleep(400); b = await T3.now(); }
      C.check('FM04', name + ': ∛ 8', a.page === 'num' && /2/.test(b.preview), [a, b]); await H3.ctx.close();
    }
  }
  for (const lang of (arg('langs') || ALL.join(',')).split(',')) {
    for (const [w, big] of [[360, false], [360, true]]) {
      const H = await open(browser, BASE, C, { lang, w, h: 780, big, fresh: true, store: { lang } }), p = H.page; await sleep(400);
      if (SHOTS && (lang === 'ja' || lang === 'es' || lang === 'en')) await p.screenshot({ path: SHOTS + '/first-' + lang + '-' + w + (big ? '-200' : '') + '.png' });
      const l = await line(p) || [], wide = await H.wide(), over = l.some((a, i) => l.some((b, j) => j > i && a.r[0] < b.r[1] - 1 && b.r[0] < a.r[1] - 1 && a.r[2] < b.r[3] - 1 && b.r[2] < a.r[3] - 1));
      const last = await p.evaluate(() => { const e = document.querySelector('.empty'); return !!e && !!e.lastElementChild && e.lastElementChild.classList.contains('first-modes'); });
      C.check('FM07', lang + ' ' + w + (big ? ' 200 %' : ''), l.length === 3 && last && wide.sw <= wide.W && !over && l.every((b) => b.r[0] >= 0 && b.r[1] <= w && b.r[3] - b.r[2] + 14 >= 48), { l, wide });
      if (big) { await H.ctx.close(); continue; }
      const tap = (m) => p.evaluate((m) => document.querySelector('.first-modes [data-mode=' + m + ']').click(), m), root = () => p.evaluate(() => ({ easy: document.documentElement.classList.contains('km-easy'), conv: document.documentElement.classList.contains('km-conv'), kept: localStorage.getItem('qalc.keymode'), name: document.querySelector('.mode-name').textContent }));
      const on = (x) => (x || []).filter((b) => b.on).map((b) => b.m).join();
      await tap('easy'); await sleep(400); const e = await root(), le = await line(p); await tap('conv'); await sleep(600); const c = await root(), lc = await line(p);
      if (SHOTS && lang === 'ja') await p.screenshot({ path: SHOTS + '/first-ja-conv.png' });
      await tap('func'); await sleep(400); const f = await root(), lf = await line(p);
      C.check('FM05', lang + ' the three screens', on(l) === 'func' && e.easy && on(le) === 'easy' && /easy/.test(e.kept) && c.conv && on(lc) === 'conv' && !f.easy && !f.conv && on(lf) === 'func' && e.name === le[0].t && c.name === lc[2].t, { e, c, f });
      if (lang === 'en' || lang === 'ja') {
        await H.calc('2+3'); const after = await line(p); await p.reload(); await sleep(2500); const again = await line(p);
        await p.evaluate(() => { localStorage.removeItem('qalc.history'); }); await p.reload(); await sleep(2500); const cleared = await line(p), empty = await p.evaluate(() => !!document.querySelector('.empty'));
        C.check('FM06', lang + ' gone after one calculation, for good', after === null && again === null && cleared === null && empty, { after, again, cleared, empty });
      }
      await H.ctx.close();
    }
  }
  const old = await open(browser, BASE, C, { lang: 'en' }), was = await line(old.page), empty = await old.page.evaluate(() => !!document.querySelector('.empty')); await old.ctx.close();
  C.check('FM06', 'not for one who has used QCalc before', was === null && empty, was);
  C.check('FM--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
