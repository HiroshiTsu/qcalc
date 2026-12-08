// The screens of the tablet images of 2.0 (the review of 12-08 16:30), taken as those of 1.16 were (store/tools/shots.js of
// docs/store-1.16: the app at 600 x 800 CSS px for 7 inches and 800 x 1080 for 10 inches, 1.8 device pixels a CSS px) and as the
// phone images of 2.0 (store/screenshots/<lang>/phone-*): the app of 2.0.0 on the test server, the real answers, Pro unlocked
// (?pro=all) to show CAD and 3D. Where the parts cut out of a screen are goes to boxes.json (CSS px).
// Usage: FG_BASE=http://127.0.0.1:8787/ node capture-tab.js <raw dir> <7|10> [langs] [scenes]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = process.env.FG_BASE || 'http://127.0.0.1:8787/', OUT = process.argv[2];
const SIZE = { 7: [600, 800], 10: [800, 1080] }[process.argv[3]], DPR = 1.8;
const LANGS = (process.argv[4] || 'de,en,es,fr,id,it,ja,ko,pt-BR,zh-TW').split(',');
const ONLY = process.argv[5] ? process.argv[5].split(',') : null;
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE', es: 'es-MX', fr: 'fr-FR', ko: 'ko-KR', 'zh-TW': 'zh-TW', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' };
async function start(browser, lang, dark) {
  const ctx = await browser.newContext({ viewport: { width: SIZE[0], height: SIZE[1] }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true, locale: LOCALE[lang], colorScheme: dark ? 'dark' : 'light' });
  await ctx.addInitScript(([l, dark]) => {
    try {
      if (sessionStorage.getItem('st')) return; sessionStorage.setItem('st', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ auto_rates: false }, dark ? { appearance: 'dark' } : {})));
    } catch (e) { }
  }, [lang, !!dark]);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 90000 });
  await sleep(700);
  return { ctx, page, errs };
}
const H = (page) => ({
  type: async (s) => { await page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s); await sleep(500); },
  eq: async () => { await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); if (k) k.click(); }); await sleep(1800); },
  lastRowTop: async () => { await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), f = p.querySelector('.it-form:not([hidden])'), ins = f.querySelectorAll('.it-in'), row = ins[ins.length - 1].parentElement; b.scrollTop += row.getBoundingClientRect().top - b.getBoundingClientRect().top - 8; }); await sleep(700); },
  mode: (k) => page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const c = p.querySelector('.it-modes [data-k="' + k + '"]'); if (c) c.click(); }, k),
  menu: async (n) => { await page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; }); await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400); await page.locator('#drawer > button').nth(n).click(); await sleep(1300); },
  // (a box cut by the top of the panel's body by a few px (the bottom of a row of buttons above): scrolled on until it is out of
  // sight, so that no sliver of it is left under the bar; then a box cut by the bottom is reported)
  tidyTop: async () => {
    const r = await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), br = b.getBoundingClientRect();
      const boxes = () => Array.from(b.querySelectorAll('button, input, textarea, select, .it-ans, table, svg, canvas, .geo-row, summary, .chip')).filter((e) => e.offsetParent || e.tagName === 'svg');
      let worst = 0;
      for (const e of boxes()) { const q = e.getBoundingClientRect(); if (q.top < br.top - 0.5 && q.bottom > br.top + 0.5 && q.bottom - br.top < 40) worst = Math.max(worst, q.bottom - br.top); }
      if (worst > 0) b.scrollTop += Math.ceil(worst) + 2;
      const cut = boxes().filter((e) => { const q = e.getBoundingClientRect(); return q.height > 0 && q.top < br.bottom - 0.5 && q.bottom > br.bottom + 0.5; }).map((e) => e.tagName + ':' + (e.textContent || '').trim().slice(0, 20));
      return { moved: Math.ceil(worst), cutAtBottom: cut.slice(0, 3) };
    });
    console.log('  tidy top:', JSON.stringify(r));
    await sleep(300);
  },
  // (the panel scrolled so that an element is `off` px under the top of its body)
  scrollTo: (sel, off) => page.evaluate(([sel, off]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), e = typeof sel === 'string' ? p.querySelector(sel) : null; if (b && e) b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - off; }, [sel, off])
});
const R = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; };
const SCENES = {
  // 1 the history beside the keys (the two columns of a tablet): the calculation of the phone image (#1 … #6) and #6 × 12, an exact
  // root (10 inches: an integral and an equation too, the history being higher), and a conversion kept after = under the history
  // (its next steps, Details and Convert…, fit beside the keys in every language; those of a whole number, with Prime factors and
  // In hex, went out of the column in German and French)
  async history(page, h) {
    const more = SIZE[0] >= 800 ? ['integrate(x^2 × sin(x), 0, π)', 'solve(x^2 − 5x + 6 = 0)'] : [];
    for (const x of ['1980 × 3', '450 × 12', '1200 × 2', '#1 + #2 + #3', '#4 + 10%', '#5 / 3', '#6 × 12', '√(8)'].concat(more, ['60 mph to km/h'])) { await h.type(x); await h.eq(); }
    const chips = await page.evaluate(() => { const c = Array.from(document.querySelectorAll('.step-chip')).filter((x) => x.offsetParent); if (!c.length) return 'no next steps'; const row = c[0].parentElement, last = c[c.length - 1].getBoundingClientRect(), hist = document.getElementById('history').getBoundingClientRect(); return c.map((x) => x.textContent.trim()).join(' | ') + (row.scrollWidth > row.clientWidth + 1 || last.right > hist.right + 1 ? '  CUT' : '  fit'); });
    console.log('  next steps:', chips);
    return null;
  },
  // 2 IT: the circuit of an expression with its truth table, the row of the inputs at the top as on the phone
  async circuit(page, h) {
    await page.evaluate(() => window.QalcLearn.it('circuit')); await sleep(2000); await h.mode('circuit'); await sleep(2800);
    await h.lastRowTop(); await h.tidyTop();
    return null;
  },
  // 3 CAD (QCalc Pro): the sample plate (DXF), its big hole measured (circle or arc: a tap on its line, at (76, 40) mm: the centre is
  // (60, 40), the radius 16), the drawing and the values in the screen
  async cad(page, h) {
    await page.evaluate(() => window.QalcCad.open({ sample: 'plate' }));
    await page.waitForFunction(() => !!(window.QCAD && window.QCAD._.state.doc), null, { timeout: 30000 }); await sleep(1500);
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.cad-mode[data-m="circ"]').click(); }); await sleep(500);
    await page.evaluate(() => window.QCAD._.state.view.cv.scrollIntoView({ block: 'center' })); await sleep(500);
    const at = await page.evaluate(() => { const V = window.QCAD._.state.view, r = V.cv.getBoundingClientRect(), q = V.toScreen([76, 40]); return [r.left + q[0], r.top + q[1]]; });
    await page.mouse.click(at[0], at[1]); await sleep(1500);
    // (the measuring modes at the top if the values then fit under the drawing; else the values at the bottom)
    await page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop();
      const m = p.querySelector('.cad-modes') || p.querySelector('.cad-mode').parentElement, res = p.querySelector('.cad-mres');
      const bt = b.getBoundingClientRect().top;
      b.scrollTop += m.getBoundingClientRect().top - bt - 8;
      const over = res.getBoundingClientRect().bottom + 8 - b.getBoundingClientRect().bottom;
      if (over > 0) b.scrollTop += over;
    });
    await sleep(700); await h.tidyTop();
    const t = await page.evaluate(() => { const r = document.querySelector('.panel.open .cad-mres'); return r ? r.textContent.slice(0, 50) : 'NO RESULT'; });
    console.log('  cad result:', t);
    return null;
  },
  // 4a the 2D graph of √x with the area from 0 to 2 (its value written in the graph): the graph cut out
  async graph2d(page, h) {
    await h.menu(2);
    const m2 = page.locator('.panel.open .plot-mode').nth(0);
    await m2.locator('textarea').fill('√(x)'); await m2.locator('.plot-form .plot-range input').nth(0).fill('-0.5'); await m2.locator('.plot-form .plot-range input').nth(1).fill('2.5');
    await m2.locator('.plot-form .btn.primary').click(); await sleep(2500);
    await m2.locator('.area-toggles .area-toggle:not(.rev-toggle)').click(); await sleep(600);
    const ab = m2.locator('.area-box').nth(1);
    await ab.locator('input[placeholder="a"]').fill('0'); await ab.locator('input[placeholder="b"]').fill('2'); await ab.locator('input[placeholder="b"]').press('Enter');
    await sleep(4000);
    return page.evaluate(() => {
      const m = Array.from(document.querySelectorAll('.panel.open .plot-mode'))[0], cv = Array.from(m.querySelectorAll('canvas')).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
      const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop += cv.getBoundingClientRect().top - b.getBoundingClientRect().top - 10;
      const r = cv.parentElement.getBoundingClientRect(); return [r.left, r.top, r.width, r.height];
    });
  },
  // 4b the 3D graph of sin(x) × cos(y) (QCalc Pro): the view cut out
  async graph3d(page, h) {
    await h.menu(2);
    await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => /^3D/.test(b.textContent.trim())).click()); await sleep(1500);
    const m3 = page.locator('.panel.open .plot-mode').nth(1);
    await m3.locator('textarea').fill('sin(x) × cos(y)');
    const r = m3.locator('.plot-range input'), n = await r.count(), vals = ['-π', 'π', '-π', 'π'];
    for (let i = 0; i < Math.min(n, 4); i++) await r.nth(i).fill(vals[i]);
    await m3.locator('.btn.primary').first().click(); await sleep(6500);
    await page.evaluate(() => { const m = Array.from(document.querySelectorAll('.panel.open .plot-mode'))[1], cv = Array.from(m.querySelectorAll('canvas')).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop += cv.getBoundingClientRect().top - b.getBoundingClientRect().top - 10; });
    await sleep(1500);
    return page.evaluate(() => { const m = Array.from(document.querySelectorAll('.panel.open .plot-mode'))[1], cv = Array.from(m.querySelectorAll('canvas')).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; const r = cv.parentElement.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  },
  // 5 the ten languages in the dark (the sheet of the language as it opens: on a tablet its title and all the rows are seen)
  async lang(page, h) {
    for (const x of ['1/3 + 1/4', '√2 × √8']) { await h.type(x); await h.eq(); }
    await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await page.locator('#drawer > button').nth(7).click(); await sleep(1500);
    // (7 inches: the sheet is 22 px higher than the room it has; its rows are not scrolled (the title would be cut), and a row cut by
    // the bottom of the screen is left out of the picture: the screen is kept down to the top of that row, as [0, 0, w, h])
    return page.evaluate(() => {
      const sh = document.getElementById('sheet'), H = innerHeight;
      const cut = Array.from(sh.querySelectorAll('button')).find((b) => { const r = b.getBoundingClientRect(); return r.top < H && r.bottom > H + 1; });
      return cut ? [0, 0, innerWidth, Math.floor(cut.getBoundingClientRect().top)] : null;
    });
  }
};
(async () => {
  const browser = await chromium.launch();
  for (const lang of LANGS) {
    const dir = path.join(OUT, lang); fs.mkdirSync(dir, { recursive: true });
    for (const [name, run] of Object.entries(SCENES)) {
      if (ONLY && ONLY.indexOf(name) < 0) continue;
      const { ctx, page, errs } = await start(browser, lang, name === 'lang');
      let box = null;
      try { box = await run(page, H(page), lang); } catch (e) { console.log(lang, name, 'ERROR', e.message.split('\n')[0]); }
      await sleep(400);
      const bf = path.join(dir, 'boxes.json'); const boxes = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, 'utf8')) : {};
      boxes[name] = box; fs.writeFileSync(bf, JSON.stringify(boxes));
      const tmp = path.join(dir, name + '.tmp.png');
      await page.screenshot({ path: tmp }); fs.renameSync(tmp, path.join(dir, name + '.png'));
      console.log(lang, name, fs.statSync(path.join(dir, name + '.png')).size, box ? JSON.stringify(box.map(Math.round)) : '', errs.length ? 'PAGE ERRORS ' + errs.join(' | ').slice(0, 200) : '');
      await ctx.close();
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
