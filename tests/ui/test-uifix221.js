// The faults of the screens put right in 2.2.1 that the measures of test-uiaudit221.js do not see (QCalc実装5, handoff/integration/fix-ui-221.md).
//   UF01 a tool with nothing typed asks for its values in gray and marks no box; a wrong value is still red (UI-03)
//   UF02 while a panel, a sheet or the menu is open, what is under it is inert, it has a name and the focus; back in the field after (UI-13)
//   UF03 the hint of the axes of the 2D graph goes with the graph (UI-08)
//   UF05 closing a sheet over a tool does not give the focus back to a box (the phone's keyboard)
//   UF04 lines being chosen: every answer whole at 360 px, and as wide as before after "Done" (UI-02)
//   UF07 the answer after = is whole when its growth takes longer than on a fast phone (UL-01: "= 5" was cut by a third, and stayed so)
//   UF08 every material of AR measuring, CAD, the solids and the solid from a profile whole in its box at 360 and 320 px (UL-02)
//   UF09 "Variables 1" over the field: 48 px to touch (UL-10)
//   UF06 the sentence that says which part two surfaces enclose stays on the screen (UI-19)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const { sleep } = lib;
const { tap, tool, home } = require('./lib-ui-screens.js');
const BASE = ARGS.base(8787);
(async () => {
  const C = lib.counter(), browser = await chromium.launch();
  const H = await lib.open(browser, BASE, C, { lang: 'en', w: 360, h: 740 }), p = H.page;
  const top = () => p.evaluate(() => { const a = document.activeElement, t = document.querySelector('#sheet.open') || document.querySelector('#drawer.open') || Array.from(document.querySelectorAll('.panel.open')).pop(); return { app: document.getElementById('app').inert, name: t ? t.getAttribute('aria-label') || '' : null, inside: !!t && t.contains(a), field: a === document.getElementById('expr') }; });
  const msg = () => p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), m = P.querySelector('.geo-msg'), v = getComputedStyle(document.documentElement); const c = document.createElement('i'); c.style.color = 'var(--danger)'; P.append(c); const red = getComputedStyle(c).color; c.remove(); return { text: m.textContent, red: getComputedStyle(m).color === red, bad: P.querySelectorAll('[aria-invalid="true"]').length }; });
  const seen = {};
  for (const t of ['price', 'loan', 'physics']) { await H.tool(t); await sleep(400); seen[t] = await msg(); }
  await H.tool('loan'); await H.fill({ amount: '1.2.3' }).catch(() => 0);
  const boxes = await H.read();
  await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); P.querySelectorAll('input').forEach((x) => { if (x.offsetParent) { x.value = '1.2.3'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); } }); });
  await sleep(700);
  const wrong = await msg();
  C.check('UF01', 'nothing typed: asked in gray, no box marked; "1.2.3": red, the box marked', Object.values(seen).every((m) => m.text && !m.red && !m.bad) && wrong.red && wrong.bad > 0, { seen, wrong, boxes: Object.keys(boxes.boxes) });
  await H.page.evaluate(async () => { for (let i = 0; i < 6; i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 120)); } });
  await sleep(400);
  const r = { start: await top() };
  await p.tap('#btn-menu'); await sleep(400); r.menu = await top();
  await p.tap('#drawer [data-menu="settings"]'); await sleep(600); r.settings = await top();
  await p.evaluate(() => window.qalcBack()); await sleep(600); r.after = await top();
  await p.tap('#btn-hist'); await sleep(400); await p.tap('#hist-more'); await sleep(400); r.sheet = await top();
  await p.evaluate(() => { window.qalcBack(); window.qalcBack(); }); await sleep(400); r.after2 = await top();
  C.check('UF02', 'the menu, a panel, a sheet: the rest inert, a name, the focus; then the field', [r.menu, r.settings, r.sheet].every((x) => x.app && x.name && x.inside) && [r.start, r.after, r.after2].every((x) => !x.app && x.field), r);
  // a box of a tool with the focus, a sheet over it closed: the box is not given the focus again (the phone's keyboard would open)
  await H.tool('loan'); await H.fill({ amount: '1000', rate: '1', years: '2' });
  await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); P.querySelector('input').focus(); P.querySelector('.geo-row').click(); });
  await sleep(500);
  const over = await top();
  await p.evaluate(() => window.qalcBack()); await sleep(400);
  const kb = await p.evaluate(() => { const a = document.activeElement; return { tag: a.tagName, inPanel: !!a.closest('.panel.open') }; });
  C.check('UF05', 'a sheet over a tool closed: the focus in the tool, not in a box that opens the keyboard', over.inside && kb.inPanel && kb.tag !== 'INPUT', { over, kb });
  await p.evaluate(() => { localStorage.removeItem('qalc.revhint'); });
  await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((q) => setTimeout(q, 400)); document.querySelector('.panel.open .tool-row[data-tool="revolution"]').click(); });
  const toast = () => p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show') ? t.textContent : ''; });
  let hint = '';
  for (let i = 0; i < 60 && !hint; i++) { await sleep(150); hint = await toast(); }
  await p.evaluate(async () => { for (let i = 0; i < 3; i++) window.qalcBack(); });
  await sleep(300);
  const left = await toast();
  C.check('UF03', 'the hint of the axes is shown over the graph and goes with it', /axis/.test(hint) && !left, { hint, left });
  await H.calc('2^200'); await H.calc('100 km/h to m/s');
  const cut = () => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-res')).filter((x) => x.offsetParent && x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent.trim()));
  const size = () => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-res .r-line')).map((x) => getComputedStyle(x).fontSize).join());
  await p.tap('#btn-menu'); await sleep(400); await p.evaluate(() => window.qalcBack()); await sleep(500); // (the line kept in the field goes to the history first)
  const b0 = await size();
  await p.evaluate(async () => { (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await new Promise((q) => setTimeout(q, 300)); document.querySelector('#sheet [data-key="h-select"]').click(); });
  await sleep(500);
  const cutNow = await cut();
  await p.evaluate(() => window.qalcBack()); await sleep(500);
  C.check('UF04', 'choosing lines: no answer cut; the sizes as before after it', !cutNow.length && await size() === b0, { cutNow, b0, after: await size() });
  await p.evaluate(async () => {
    const q = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await q(400); document.querySelector('#drawer [data-menu="plot"]').click(); await q(600);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    P.querySelector('.seg').querySelectorAll('button')[1].click(); await q(1000);
    const f = Array.from(P.querySelectorAll('.plot-mode')).find((x) => x.offsetParent), t = f.querySelector('textarea');
    t.value = 'x^2-3\nsin(x)'; t.dispatchEvent(new InputEvent('input', { bubbles: true }));
    Array.from(f.querySelectorAll('button.btn.primary')).find((x) => x.offsetParent).click(); await q(1500);
    const v = f.querySelector('.vol-toggle'); if (!v.classList.contains('on')) v.click();
  });
  let enc = null;
  for (let i = 0; i < 100 && !(enc && enc.text); i++) { await sleep(200); enc = await p.evaluate(() => { const e = document.querySelector('.panel.open .enc-text'), b = e.closest('.panel-body'); e.scrollIntoView({ block: 'center' }); return { text: e.textContent, right: Math.round(e.getBoundingClientRect().right), wide: b.scrollWidth - b.clientWidth }; }); }
  if (process.env.UF_SHOT) await p.screenshot({ path: process.env.UF_SHOT, type: 'jpeg', quality: 70 });
  C.check('UF06', 'the part two surfaces enclose: its sentence on the screen', enc.text.length > 60 && enc.right <= 360 && enc.wide <= 1, enc);
  {
    const G = await lib.open(browser, BASE, C, { w: 360, h: 740, lang: 'pt-BR', numfmt: 'comma' }), r = [];
    await G.page.addStyleTag({ content: '.entry.kept .preview { transition-duration: .6s !important; }' });
    // ((2.2.1, D-140) 2+3+ with its note under the answer; it was 2+*3), which is refused now)
    for (const e of ['2+3+', '1/3+1/7', '2^200', '100 km/h to m/s']) {
      await G.calc(e); await sleep(900);
      r.push(await G.page.evaluate(() => { const v = document.getElementById('preview'); return [v.textContent.slice(0, 12), v.clientHeight, v.scrollHeight, getComputedStyle(v).fontSize]; }));
    }
    C.check('UF07', 'the kept answer whole after a slow growth', r.length === 4 && r[0][0].startsWith('=') && r.every((x) => x[2] <= x[1] + 1), r);
    await G.ctx.close();
  }
  for (const [lang, w, h, fs] of [['ja', 360, 740, 1], ['es', 320, 640, 2]]) {
    const G = await lib.open(browser, BASE, C, { w, h, lang, numfmt: lang === 'es' ? 'comma' : 'dot', store: { 'dev.fontscale': fs } }), q = G.page, cut = {};
    const each = (sel) => q.evaluate(async (sel) => {
      const at = () => Array.from(document.querySelectorAll('.panel.open ' + sel)).find((x) => x.offsetParent && !x.classList.contains('whole-probe')), out = [], n = at().options.length;
      for (let i = 0; i < n; i++) {
        const s0 = at(); s0.selectedIndex = i; s0.dispatchEvent(new Event('change', { bubbles: true }));
        await new Promise((r) => setTimeout(r, 120));
        const e = at(), c = getComputedStyle(e), g = document.createElement('canvas').getContext('2d');
        g.font = c.fontWeight + ' ' + c.fontSize + ' ' + c.fontFamily;
        const t = e.selectedOptions[0].textContent, over = g.measureText(t).width - (e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - 16);
        if (over > 1 || !t.trim()) out.push(t + ' +' + Math.round(over));
      }
      return n > 10 ? out : ['only ' + n];
    }, sel);
    await tool(q, 'ar'); await q.waitForFunction(() => window.QalcAR && document.querySelector('.panel.open .ar-mode'), null, { timeout: 20000 });
    await q.evaluate(() => window.QalcAR.result({ mode: 'box', w: 0.62, d: 0.41, h: 0.35 })); await q.waitForSelector('.panel.open .ar-mat'); await sleep(400); cut.ar = await each('.ar-mat');
    await home(q); await tool(q, 'cad'); await tap(q, '.cad-sample[data-s="part"]'); await q.waitForSelector('.panel.open .cad-mat', { timeout: 30000 }); await sleep(800); cut.cad = await each('.cad-mat');
    for (const t of ['solids', 'profile']) { await home(q); await tool(q, t); await q.waitForSelector('.panel.open .geo-weight select', { timeout: 20000 }); await sleep(800); cut[t] = await each('.geo-weight select'); }
    C.check('UF08', lang + ' ' + w + ' px: every material whole', Object.values(cut).every((x) => !x.length), cut);
    await G.ctx.close();
  }
  {
    const G = await lib.open(browser, BASE, C, { w: 360, h: 740, lang: 'de', numfmt: 'comma' }), q = G.page;
    await G.calc('zk := 2');
    await q.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = 'zk'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(900);
    const h = await q.evaluate(() => { const b = document.getElementById('varsbtn'), r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, own = (v) => { const e = document.elementFromPoint(x, v); return !!e && (e === b || b.contains(e)); }; let a = y, c = y; while (own(a - 0.5)) a -= 0.5; while (own(c + 0.5)) c += 0.5; return c - a; });
    C.check('UF09', 'the button of one\'s own variables over the field: 48 px to touch', h >= 47, h);
    await G.ctx.close();
  }
  C.check('UF99', 'no errors of the page', !C.errors.length, C.errors);
  await browser.close();
  C.done();
})();
