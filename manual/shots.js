// Takes the photos of the web version of the user manual (docs/manual/<lang>/img/*.jpg), each in its
// language, from the app's page on a test server, with the places of the numbered marks
// (img/<name>.json). Only for the web version: the manual inside the app has no photos.
// Needs Node.js and Playwright (as the tests); run again when the screens change, then manual/build.py.
// The Pro panel is taken before Google Play sends the price (?pro=play-noprice): the price is set in Play
// Console and shown on Google Play's purchase screen, so the manual shows none.
// A photo that could not be taken as meant is told (ERROR) and is not written, and the exit status is 1.
// Usage: node manual/shots.js <base url of the page> [langs, e.g. ja,en] [photos, e.g. tanks,profile]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8790/';
const LANGS = (process.argv[3] || 'ja,en,de,es,fr,ko,zh-TW,it,pt-BR,id').split(',');
const ONLY = process.argv[4] ? process.argv[4].split(',') : null;
const OUT = process.env.SHOTS_OUT || path.join(__dirname, '..', 'docs', 'manual'); // (SHOTS_OUT: another folder, to try the script without touching the photos)
const LOCALE = { ja: 'ja-JP', en: 'en-US', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', ko: 'ko-KR', 'zh-TW': 'zh-TW', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' }; // ((2.0.0, group 6) ten languages
// ((2.2.1) numbers typed as the language writes them: 1.08 with a point is not taken where the comma is the decimal sign)
const COMMA = ['de', 'es', 'fr', 'it', 'pt-BR', 'id'];
const num = (page, t) => (COMMA.includes(page.lang) ? t.replace(/(\d)\.(\d)/g, '$1,$2') : t);
const W = 360, H = 720;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HIST = {
  ja: [['1/3 + 1/4', '7/12', '0.5833333333'], ['60 mph to km/h', '', '96.56064 km/h'], ['sqrt(2)', '√2', '1.414213562']],
  en: [['1/3 + 1/4', '7/12', '0.5833333333'], ['60 mph to km/h', '', '96.56064 km/h'], ['sqrt(2)', '√2', '1.414213562']]
};
async function start(browser, lang, q) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5, hasTouch: true, locale: LOCALE[lang] });
  await ctx.addInitScript((l) => {
    try {
      if (sessionStorage.getItem('sh')) return;
      sessionStorage.setItem('sh', '1');
      localStorage.setItem('qalc.lang', JSON.stringify(l));
      localStorage.setItem('qalc.settings', JSON.stringify({ auto_rates: false, angle: 'deg' })); // ((2.2.1) as on a new phone: degrees
      localStorage.setItem('qalc.angle221', 'true');
      localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.news', JSON.stringify('1.15'));
      localStorage.setItem('qalc.defaults115', 'true'); // (1.15.0: a new phone, 15 digits in groups)
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.lang = lang;
  await page.goto(BASE + (q || '?pro=all'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 90000 });
  await sleep(700);
  return { ctx, page };
}
const home = (page) => page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
// ((2.2.1) a row of the menu by its name: counted, "pro" gave the settings once a row was added)
async function menu(page, k) {
  await home(page);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.locator('#drawer > button[data-menu="' + k + '"]').click({ timeout: 5000 }); await sleep(1200);
}
// ((2.2.1) an example is shown in a frame of its own, "Your own values stay": taken over, so that the results are in the photo)
const useExample = async (page) => { await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .tool-try-use, .panel.open .stat-try-use')).filter((x) => x.offsetParent).pop(); if (b) b.click(); }); await sleep(600); await until(page, () => !document.getElementById('toast').classList.contains('show'), 'the end of the message'); await sleep(600); };
async function tool(page, k, chip) {
  await menu(page, 'tools');
  await page.locator('.panel.open .tool-row[data-tool="' + k + '"]').first().click(); await sleep(2200);
  if (chip !== undefined) { await page.evaluate((n) => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); const c = b.querySelectorAll('.area-chip')[n]; if (c) c.click(); }, chip); await sleep(2800); await useExample(page); }
}
async function type(page, s) {
  s = num(page, s);
  await page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  await sleep(500);
}
// ((2.2.1) until something is as meant, 30 s at most: with fixed waits, a slow engine left lines and results out of the photos)
const until = (page, f, what) => page.waitForFunction(f, null, { timeout: 30000 }).catch(() => { throw new Error('not seen: ' + what); });
// ((2.3.1) no row of results still waiting, a … in the place of its value: three languages had such a photo of the tank)
const worked = (page) => until(page, () => !Array.from(document.querySelectorAll('.panel.open .geo-out *')).some((x) => !x.children.length && x.getClientRects().length && x.textContent.trim() === '…'), 'every result (… is still shown)');
async function eq(page) {
  const n = () => page.evaluate(() => JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^\u0001g\d+\u0001/, '')).length);
  const n0 = await n();
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); if (k) k.click(); });
  for (let i = 0; await n() <= n0; i++) { if (i > 100) throw new Error('no answer to ='); await sleep(300); }
  await sleep(1200);
}
// the centres of elements, as fractions of the screen (for the numbered marks)
const centres = (page, sels) => page.evaluate(([sels, W, H]) => sels.map((s) => {
  // ((2.2.1) in the panel on top: Tools, under it, has chips of its own)
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), e = s.startsWith('.panel.open ') ? P && Array.from(P.querySelectorAll(s.slice(12))).find((x) => x.offsetParent) : document.querySelector(s);
  if (!e) return [0.5, 0.5];
  const r = e.getBoundingClientRect();
  return [Math.min(0.97, Math.max(0.03, (r.left + r.width / 2) / W)), Math.min(0.97, Math.max(0.03, (r.top + r.height / 2) / H))];
}), [sels, W, H]);
// the results of a tool in sight (below the boxes)
const outInView = (page) => page.evaluate(async () => {
  const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop();
  const o = b && b.querySelector('.geo-out');
  if (o) { b.scrollTop += o.getBoundingClientRect().top - b.getBoundingClientRect().top - 140; }
  await new Promise((r) => setTimeout(r, 400));
});
const SHOTS = {
  async main(page) {
    for (const x of ['1/3 + 1/4', '60 mph to km/h', 'sqrt(2)']) { await type(page, x); await eq(page); }
    await type(page, '2 + 3 × 4');
    return centres(page, ['#btn-menu', '.chips', '#btn-hist', '#history', '#expr', '.pages-row', '#grid', '#grid .key:last-child', '#mode-btn']);
  },
  async tools(page) { await menu(page, 'tools'); },
  async price(page) {
    await tool(page, 'price', 0);
    return centres(page, ['.panel.open .help-btn', '.panel.open .area-chip', '.panel.open .geo-size input', '.panel.open .geo-out .geo-row']); // (the note and the hint, 5 and 6 of the drawing, are below the photo: their marks fell anywhere)
  },
  async loan(page) { await tool(page, 'loan', 0); },
  async convert(page) { await tool(page, 'convert'); await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); const i = b.querySelector('.conv-row input'); i.value = '5'; i.dispatchEvent(new Event('input', { bubbles: true })); }); await until(page, () => /3[.,]106/.test(Array.from(document.querySelectorAll('.panel.open .panel-body')).pop().textContent), '3.106 mi'); await sleep(500); },
  // ((2.3.0) the screen Conversion, chosen at the top left: 5 km typed with its keys)
  async modes(page) {
    await page.locator('#mode-btn').click(); await page.locator('#sheet.open [data-key="mode-conv"]').click(); await sleep(800);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.offsetParent && x.textContent.trim() === '5'); k.click(); });
    await until(page, () => Array.from(document.querySelectorAll('#convpane input')).some((x) => x.offsetParent && /3[.,]106/.test(x.value)), '3.106 mi');
  },
  // ((2.3.0) the keys of the calculator for the formula of a graph, and the formula in mathematical notation under its box)
  async fieldkeys(page) {
    await menu(page, 'plot');
    const box = page.locator('.panel.open .plot-form textarea:visible');
    await box.click(); await until(page, () => { const k = document.querySelector('.panel.open .fieldpad'); return !!k && !!k.offsetParent; }, 'the keys for the formula');
    await box.fill('x^2+y^2=1'); await until(page, () => { const v = document.querySelector('.panel.open .fp-view'); return !!v && !v.hidden && !!v.querySelector('.katex, .mx'); }, 'the notation under the box');
    await sleep(500);
  },
  async stats(page) { await tool(page, 'stats', 0); },
  async notes(page) { await tool(page, 'memo', 0); await sleep(1500); },
  async tanks(page) {
    await tool(page, 'tanks');
    await page.evaluate(async (vals) => {
      const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(), wait = (ms) => new Promise((x) => setTimeout(x, ms));
      const d = Array.from(b.querySelectorAll('button')).find((x) => /^(直径|Diameter|Durchmesser|Diámetro|Diamètre|지름|直徑|Diametro|Diâmetro)$/.test(x.textContent.trim()));
      if (d) { d.click(); await wait(300); }
      const ins = Array.from(b.querySelectorAll('.geo-size input')).slice(0, 3);
      vals.forEach((v, i) => { if (ins[i]) { ins[i].value = v; ins[i].dispatchEvent(new Event('input', { bubbles: true })); } });
      const u = Array.from(b.querySelectorAll('select')).find((s) => Array.from(s.options).some((o) => o.value === 'm'));
      if (u) { u.value = 'm'; u.dispatchEvent(new Event('change', { bubbles: true })); }
    }, ['1', '2', '0.3'].map((x) => num(page, x)));
    await sleep(3000);
    await outInView(page);
  },
  async profile(page) { await tool(page, 'profile', 0); await sleep(1500); await outInView(page); },
  // (1.12.0, D6) a lying tank with semi-elliptical 2:1 heads in 3D, about 62 % full (D 1.2 m, L 2.4 m, in litres)
  async shapes3d(page) {
    await tool(page, 'tanks');
    await page.evaluate(async (vals) => {
      const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(), wait = (ms) => new Promise((x) => setTimeout(x, ms));
      const head = Array.from(b.querySelectorAll('.head-row button')).find((x) => /2:1/.test(x.textContent)); if (head) { head.click(); await wait(800); }
      const d = Array.from(b.querySelectorAll('button')).find((x) => /^(直径|Diameter|Durchmesser|Diámetro|Diamètre|지름|直徑|Diametro|Diâmetro)$/.test(x.textContent.trim()));
      if (d) { d.click(); await wait(300); }
      const u = Array.from(b.querySelectorAll('select')).find((s) => Array.from(s.options).some((o) => o.value === 'm'));
      if (u) { u.value = 'm'; u.dispatchEvent(new Event('change', { bubbles: true })); await wait(400); }
      const v = Array.from(b.querySelectorAll('select')).find((s) => Array.from(s.options).some((o) => o.value === 'L'));
      if (v) { v.value = 'L'; v.dispatchEvent(new Event('change', { bubbles: true })); await wait(400); }
      const ins = Array.from(b.querySelectorAll('.geo-size input')).slice(0, 3);
      vals.forEach((x, i) => { if (ins[i]) { ins[i].value = x; ins[i].dispatchEvent(new Event('input', { bubbles: true })); } });
    }, ['1.2', '2.4', '0.711'].map((x) => num(page, x)));
    await sleep(2500);
    await page.evaluate(() => { const b = document.querySelector('.panel.open .geo-3d'); if (b) b.click(); });
    await sleep(4500);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop = 0; });
    await sleep(300);
  },
  async area(page) {
    await menu(page, 'plot');
    const m2 = page.locator('.panel.open .plot-mode').nth(0);
    await m2.locator('textarea').fill('√(x)'); await m2.locator('.plot-form .plot-range input').nth(0).fill(num(page, '-0.5')); await m2.locator('.plot-form .plot-range input').nth(1).fill(num(page, '2.5'));
    await m2.locator('.plot-form .btn.primary').click(); await sleep(2500);
    await m2.locator('.area-toggles .area-toggle:not(.rev-toggle)').click(); await sleep(600);
    const ab = m2.locator('.area-box').nth(1);
    await ab.locator('input[placeholder="a"]').fill('0'); await ab.locator('input[placeholder="b"]').fill('2'); await ab.locator('input[placeholder="b"]').press('Enter');
    // ((2.3.1) until the area is there and shown in the graph: with 4 s, six languages had a photo without it)
    await until(page, () => { const m = document.querySelector('.panel.open .plot-mode'); return /1[.,]885\s?618/.test(m.textContent); }, 'the area 1.885 618');
    await sleep(3000); // (the page scrolls to the result by itself: after that, not before)
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop = 120; });
    await sleep(400);
  },
  async solid(page) {
    await menu(page, 'plot');
    const m2 = page.locator('.panel.open .plot-mode').nth(0);
    await m2.locator('textarea').fill('x\nx^2'); await m2.locator('.plot-form .plot-range input').nth(0).fill(num(page, '-0.5')); await m2.locator('.plot-form .plot-range input').nth(1).fill(num(page, '1.5'));
    await m2.locator('.plot-form .btn.primary').click(); await sleep(2500);
    await m2.locator('button.rev3d').click(); await sleep(6000);
    // (1.12.0, BG20: with Pro, ⟳ 3D shows the solid in 3D; this photo is of the 2D graph: "← Back to 2D")
    for (let i = 0; i < 100; i++) {
      const back = await page.evaluate(() => { const b = document.querySelector('.panel.open .rev3d-back'); if (b && !b.hidden && b.getClientRects().length) { b.querySelector('.btn').click(); return true; } return false; });
      if (back) { await sleep(7000); break; } // (the hint about the axes is shown on coming back: wait until it is gone)
      await sleep(200);
    }
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); b.scrollTop = 120; });
    await sleep(400);
  },
  async graph3d(page) {
    await menu(page, 'plot');
    await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => /^3D/.test(b.textContent.trim())).click()); await sleep(1500);
    await page.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open .plot-mode'))[1]; const s = c && Array.from(c.querySelectorAll('.area-chip, .sample, button')).find((b) => /球|Sphere|Kugel|Esfera|Sphère|구|球體|Sfera|Bola/.test(b.textContent)); if (s) s.click(); });
    await until(page, () => Array.from(document.querySelectorAll('.panel.open .plot-mode button')).some((b) => b.offsetParent && b.textContent.trim() === '1:1' && b.classList.contains('on')), 'the sphere drawn');
    await sleep(3000);
  },
  async history(page) {
    await home(page);
    for (const x of ['1500 × 1.08', '2 + 3 × 4']) { await type(page, x); await eq(page); }
    await page.evaluate(() => document.getElementById('btn-hist').click()); await sleep(800);
  },
  async form(page) {
    await home(page);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.ptab, .pages button')).find((x) => /解析|Calculus|Analysis|Análisis|Analyse|해석|미적분|微積分|Kalkül|Cálculo|Calcul|Analisi|Kalkulus/.test(x.textContent)); if (b) b.click(); }); await sleep(500);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '∫'); if (k) k.click(); }); await sleep(1200);
    await page.keyboard.type('x^2'); await until(page, () => Array.from(document.querySelectorAll('.katex-html')).some((x) => x.getClientRects().length && /x3.*C/.test(x.textContent.replace(/[^\w]/g, ''))), 'the antiderivative'); await sleep(1200);
    // ((2.5.1) the whole integral with both of its limits: once the answer came the form had scrolled to it in some languages, and not in others)
    await page.evaluate(() => { for (let e = document.querySelector('input:focus, textarea:focus'); e; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 1 && e.scrollTop) e.scrollTop = 0; }); await sleep(300);
  },
  // ((2.0.0, group 6) the photos of 2.0: the index of IT math, the login screen as a finite automaton (a work example), the STEP plate
  // in the CAD tool with the wall of its big hole measured, and AR measuring with a box measured (the result as the AR screen gives it)
  async itindex(page) { await tool(page, 'itmath'); await sleep(800); },
  async automata(page) {
    await tool(page, 'automata');
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-ex-b')).pop(); if (b) b.click(); });
    await sleep(2500);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(), s = b && b.querySelector('.it-auto'); if (s) b.scrollTop += s.getBoundingClientRect().top - b.getBoundingClientRect().top - 150; });
    await sleep(600);
  },
  async cadstep(page) {
    await home(page);
    await page.evaluate(() => window.QalcCad.open({ sample: 'step' }));
    await page.waitForFunction(() => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.stats && S.model); }, null, { timeout: 90000 });
    await sleep(3000);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.cad-mode[data-m="face"]'); if (b && !b.classList.contains('on')) b.click(); });
    await sleep(500);
    const at = await page.evaluate(() => { const M = window.QCAD._.state.model, c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model), r = c.getBoundingClientRect(), q = M.P3([40, 36, 6]); return [r.left + q[0], r.top + q[1]]; });
    await page.mouse.click(at[0], at[1]);
    await sleep(1500);
    // (the face's area, diameter and depth in sight under the lower part of the model)
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.panel-body')).pop() || p, r = p.querySelector('.cad-mres'); const row = r && r.querySelectorAll('.geo-row')[2]; if (b && row) b.scrollTop += row.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom + 12; });
    await sleep(600);
  },
  async ar(page) {
    await home(page);
    await page.evaluate(() => window.QalcAR.open()); await sleep(1200);
    await page.evaluate(() => window.QalcAR.state('ready')); await sleep(300);
    await page.evaluate(() => { const u = document.querySelector('.panel.open .ar-unit[data-u="metric"]'); if (u) u.click(); const m = document.querySelector('.panel.open .ar-mode[data-m="box"]'); if (m) m.click(); });
    await sleep(300);
    await page.evaluate(() => window.QalcAR.result({ mode: 'box', w: 0.6213, d: 0.4089, h: 0.3504 })); await sleep(800);
    await page.evaluate(() => { const s = document.querySelector('.panel.open .ar-mat'); if (s) { s.value = 'wood'; s.dispatchEvent(new Event('change')); } });
    await sleep(600);
  },
    async settings(page) { await menu(page, 'settings'); },
  async pro(page) { await menu(page, 'pro'); },
  // ((1.19.0) the tiles of the themes, in Black & Gold: the setting at the top of the screen)
  async themes(page) {
    await page.evaluate(() => { const s = JSON.parse((localStorage.getItem('qalc.settings') || '{}').replace(/^\u0001g\d+\u0001/, '')); s.skin = 'black'; localStorage.setItem('qalc.settings', JSON.stringify(s)); });
    await page.reload();
    await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 90000 });
    await sleep(700);
    await menu(page, 'settings');
    await page.evaluate(() => { const r = document.querySelector('.panel.open .setting-skin'); const b = Array.from(document.querySelectorAll('.panel.open .panel-body')).pop(); if (r && b) b.scrollTop += r.getBoundingClientRect().top - b.getBoundingClientRect().top - 8; });
    await sleep(400);
  }
};
(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const lang of LANGS) {
    const dir = path.join(OUT, lang, 'img');
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, run] of Object.entries(SHOTS)) {
      if (ONLY && ONLY.indexOf(name) < 0) continue;
      const { ctx, page } = await start(browser, lang, name === 'pro' ? '?pro=play-noprice' : '?pro=all');
      let marks = null;
      try { marks = await run(page); await worked(page); } catch (e) { console.log(lang, name, 'ERROR', e.message.split('\n')[0]); bad++; await ctx.close(); continue; }
      await sleep(300);
      await page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 72 });
      if (marks) fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify({ marks }));
      console.log(lang, name, fs.statSync(path.join(dir, name + '.jpg')).size);
      await ctx.close();
    }
  }
  await browser.close();
  if (bad) { console.log(bad + ' photos not taken'); process.exitCode = 1; }
})().catch((e) => { console.error(e); process.exit(1); });
