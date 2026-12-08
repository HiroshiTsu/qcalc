// The screens of the feature graphic of 2.0 (the review of 12-08 15:22), taken as the phone images of store/screenshots/<lang>/ were:
// the app of 2.0.0 on the test server (the page and the engine, as for tests/ui), each language, 360 x 720 dp at 3x (PNG). The real
// app with real answers; Pro unlocked (?pro=all) to show CAD. Where the parts shown are on each screen goes to boxes.json.
// Usage: FG_BASE=http://127.0.0.1:8787/ node capture-fg.js <raw dir> [langs] [scenes]
// Then: python3 -I trim-crops.py <raw dir> <langs>; node compose-fg.js <raw dir> <out dir> [langs] (store/feature-graphic-2.0-<lang>.png)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = process.env.FG_BASE || 'http://127.0.0.1:8787/', OUT = process.argv[2];
const LANGS = (process.argv[3] || 'ja,en,de,es,fr,ko,zh-TW,it,pt-BR,id').split(',');
const ONLY = process.argv[4] ? process.argv[4].split(',') : null;
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE', es: 'es-MX', fr: 'fr-FR', ko: 'ko-KR', 'zh-TW': 'zh-TW', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' };
const CUR = { ja: 'JPY', ko: 'KRW', 'zh-TW': 'TWD', id: 'IDR', 'pt-BR': 'BRL', en: 'EUR', de: 'EUR', es: 'EUR', fr: 'EUR', it: 'EUR' };
const TALL = { subnet: 840, circuit: 840, graph2d: 840, graph3d: 840 };   // (the two phones side by side: a 21:9 phone)
async function start(browser, lang, dark, hgt) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: hgt || 720 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, locale: LOCALE[lang], colorScheme: dark ? 'dark' : 'light' });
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
  home: () => page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; }),
  type: async (s) => { await page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s); await sleep(500); },
  eq: async () => { await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); if (k) k.click(); }); await sleep(1800); },
  fold: async () => { await page.evaluate(() => { const f = document.querySelector('.kb-fold'); if (f) f.click(); }); await sleep(900); },
  scrollTo: (sel, off) => page.evaluate(([sel, off]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop() || p, e = p.querySelector(sel); if (b && e) b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - off; }, [sel, off]),
  lastRowTop: async () => { await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), f = p.querySelector('.it-form:not([hidden])'), ins = f.querySelectorAll('.it-in'), row = ins[ins.length - 1].parentElement; b.scrollTop += row.getBoundingClientRect().top - b.getBoundingClientRect().top - 8; }); await sleep(700); },
  mode: (k) => page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const c = p.querySelector('.it-modes [data-k="' + k + '"]'); if (c) c.click(); }, k),
  menu: async (n) => { await page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; }); await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400); await page.locator('#drawer > button').nth(n).click(); await sleep(1300); }
});
const SCENES = {
  async hist(page, h) {
    for (const x of ['1980 × 3', '450 × 12', '1200 × 2', '#1 + #2 + #3', '#4 + 10%', '#5 / 3']) { await h.type(x); await h.eq(); }
    await h.fold();
  },
  // (the IT tools: the panel scrolled so that the row of the last field (its label and box) is at the top, the answer and the picture below)
  async subnet(page, h) {
    await page.evaluate(() => window.QalcLearn.it('prac')); await sleep(2800);
    await h.lastRowTop();
  },
  async circuit(page, h) {
    await page.evaluate(() => window.QalcLearn.it('circuit')); await sleep(2000); await h.mode('circuit'); await sleep(2800);
    await h.lastRowTop();
  },
  async cad(page, h) {
    // the sample plate (DXF) in the CAD tool, its big hole measured (円・円弧): the panel "CAD drawings and models" itself (the STEP model
    // opens in the 3D view of the graph, whose title is "Graph")
    await page.evaluate(() => window.QalcCad.open({ sample: 'plate' })); await sleep(4000);
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.panel-body')).pop(); b.scrollTop = 250; }); await sleep(600);
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.cad-mode[data-m="circ"]').click(); }); await sleep(500);
    const at = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const cv = Array.from(p.querySelectorAll('canvas')).find((x) => x.getBoundingClientRect().width > 250); const r = cv.getBoundingClientRect(); return [r.left + r.width * 0.5 + 41, r.top + r.height * 0.4744]; });
    await page.mouse.click(at[0], at[1]); await sleep(1500);
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop(), r = p.querySelector('.cad-mres'); if (b && r) b.scrollTop += r.getBoundingClientRect().top - 560; });
    await sleep(700);
    const t = await page.evaluate(() => { const r = document.querySelector('.panel.open .cad-mres'); return r ? r.textContent.slice(0, 40) : 'NO RESULT'; });
    console.log('  cad result:', t);
  },
  async ruler(page, h) {
    await page.evaluate(() => window.QalcLearn.it('ruler')); await sleep(2200);
    await page.evaluate(() => { const b = document.querySelector('.panel.open .it-ruler button.btn'); if (b) b.click(); }); await sleep(900);
    await page.evaluate(() => { const s = document.querySelector('.panel.open .seg.mini'); if (s && s.children[1]) s.children[1].click(); }); await sleep(1300);
  },
  async graph2d(page, h) {
    await h.menu(2);
    const m2 = page.locator('.panel.open .plot-mode').nth(0);
    await m2.locator('textarea').fill('√(x)'); await m2.locator('.plot-form .plot-range input').nth(0).fill('-0.5'); await m2.locator('.plot-form .plot-range input').nth(1).fill('2.5');
    await m2.locator('.plot-form .btn.primary').click(); await sleep(2500);
    await m2.locator('.area-toggles .area-toggle:not(.rev-toggle)').click(); await sleep(600);
    const ab = m2.locator('.area-box').nth(1);
    await ab.locator('input[placeholder="a"]').fill('0'); await ab.locator('input[placeholder="b"]').fill('2'); await ab.locator('input[placeholder="b"]').press('Enter');
    await sleep(4000);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop = 120; });
    await sleep(500);
  },
  async graph3d(page, h) {
    await h.menu(2);
    await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => /^3D/.test(b.textContent.trim())).click()); await sleep(1500);
    const m3 = page.locator('.panel.open .plot-mode').nth(1);
    await m3.locator('textarea').fill('sin(x) × cos(y)');
    const r = m3.locator('.plot-range input');
    const n = await r.count();
    const vals = ['-π', 'π', '-π', 'π'];
    for (let i = 0; i < Math.min(n, 4); i++) await r.nth(i).fill(vals[i]);
    await m3.locator('.btn.primary').first().click(); await sleep(6500);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); const c = b && b.querySelector('canvas'); if (b && c) b.scrollTop += c.getBoundingClientRect().top - b.getBoundingClientRect().top - 210; });
    await sleep(800);
  },
  async units(page, h, lang) {
    for (const x of ['60 mph to km/h', '5 ft 11 in to cm', '350 °F to °C', '2 TB to GiB', '100 USD to ' + CUR[lang]]) { await h.type(x); await h.eq(); }
    await h.fold();
  },
  async steps(page, h) {
    await h.type('integrate(x × e^x)'); await h.eq();
    await page.evaluate(() => { const c = Array.from(document.querySelectorAll('.step-chip')).find((x) => x.offsetParent); if (c) c.click(); }); await sleep(2500);
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-all'); if (b) b.click(); }); await sleep(2500);
  },
  async ar(page, h) {
    await page.evaluate(() => window.QalcAR.open()); await sleep(2500);
  },
  async lang(page, h) {
    for (const x of ['1/3 + 1/4', '√2 × √8']) { await h.type(x); await h.eq(); }
    await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await page.locator('#drawer > button').nth(7).click(); await sleep(1500);
    // (the list scrolled so that its first row (the device's language) is at the top of the sheet: the ten languages below it)
    await page.evaluate(() => { const sh = document.getElementById('sheet'); const bs = Array.from(sh.querySelectorAll('button')), i = bs.findIndex((x) => /^(✓\s*)?English$/.test(x.textContent.trim())); if (i < 1) return; const en = bs[i - 1]; let sc = en.parentElement; while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; if (sc && sc !== document.body) sc.scrollTop += en.getBoundingClientRect().top - sc.getBoundingClientRect().top - 6; }); await sleep(600);
  }
};
(async () => {
  const browser = await chromium.launch();
  for (const lang of LANGS) {
    const dir = path.join(OUT, lang); fs.mkdirSync(dir, { recursive: true });
    for (const [name, run] of Object.entries(SCENES)) {
      if (ONLY && ONLY.indexOf(name) < 0) continue;
      const { ctx, page, errs } = await start(browser, lang, name === 'lang', TALL[name]);
      try { await run(page, H(page), lang); } catch (e) { console.log(lang, name, 'ERROR', e.message.split('\n')[0]); }
      await sleep(300);
      // (the parts of the screen the feature graphic shows, in CSS px of the page (x3 in the PNG): where they are on this screen, in
      // this language, as the page laid them out)
      const box = await page.evaluate((name) => {
        const R = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; };
        const p = Array.from(document.querySelectorAll('.panel.open')).pop();
        if (name === 'hist') { const it = Array.from(document.querySelectorAll('#history .h-item')).filter((x) => x.offsetParent).slice(0, 5); if (it.length < 5) return null; const a = it[0].getBoundingClientRect(), b = it[4].getBoundingClientRect(); return [0, a.top, innerWidth, b.bottom - a.top]; }
        if (name === 'circuit') {
          const s = p && p.querySelector('svg.it-circ:not(.it-gate1)'); if (!s) return null;
          const r = s.getBoundingClientRect();
          // the line under the picture: "A = 0, B = 0, C = 0 → Y = 1"
          const ln = Array.from(p.querySelectorAll('div, p, span')).filter((e) => !e.children.length && /→\s*Y\s*=/.test(e.textContent) && e.getBoundingClientRect().top >= r.bottom - 2).sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top)[0];
          const bottom = ln ? ln.getBoundingClientRect().bottom : r.bottom;
          return [r.left, r.top, r.width, bottom - r.top];
        }
        if (name === 'cad') { const cv = p && Array.from(p.querySelectorAll('canvas')).find((x) => x.getBoundingClientRect().width > 250); return cv ? R(cv) : null; }
        return null;
      }, name);
      const bf = path.join(dir, 'boxes.json'); const boxes = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, 'utf8')) : {};
      boxes[name] = box; fs.writeFileSync(bf, JSON.stringify(boxes));
      await page.screenshot({ path: path.join(dir, name + '.png') });
      console.log(lang, name, fs.statSync(path.join(dir, name + '.png')).size, errs.length ? 'PAGE ERRORS ' + errs.join(' | ').slice(0, 200) : '');
      await ctx.close();
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
