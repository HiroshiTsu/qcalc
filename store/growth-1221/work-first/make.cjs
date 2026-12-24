// The listing materials of G3 (handoff/growth-1221, D-088): the first phone screenshot and the feature graphic, said for the people who
// come now (students from the Play search, in English): "a scientific calculator for school", exact answers in degrees. The screen is the
// app of feature/growth-221 itself (a new phone: degrees from the start, ?newuser=1 of the test server), its answers kept in answers.json.
// No price, rank, "free" or other app's name. The headline band is 20 % of the picture at most (one big line, one small line).
// Usage: node store/growth-1221/make.cjs <url of the test server of feature/growth-221>      (out: store/growth-1221/)
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8793/';
const OUT = __dirname;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const EXPRS = ['1280 + 10%', '#1 × 12', '6 ft to cm', 'sin(30)'];
const HEAD = ['Work, school, everyday use', 'Exact fractions, numbered history, works offline'];
(async () => {
  const b = await chromium.launch();
  // the app's screen: a new phone (degrees), three answers
  const ctx = await b.newContext({ viewport: { width: 393, height: 876 }, deviceScaleFactor: 2, locale: 'en-US', colorScheme: 'light', reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('shot')) return; sessionStorage.setItem('shot', '1'); localStorage.clear(); localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); } catch (e) { } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?newuser=1');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const got = [];
  for (const e of EXPRS) {
    const n0 = (await hist()).length;
    await page.evaluate(() => document.getElementById('expr').focus()); await page.keyboard.press('Control+A'); await page.keyboard.press('Delete');
    await page.keyboard.type(e, { delay: 15 }); await sleep(400); await page.keyboard.press('Enter');
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).length > n0; }, n0, { timeout: 60000 });
    await sleep(700);
    const h = await hist(); got.push([e, h[h.length - 1].result]);
  }
  const chip = await page.evaluate(() => document.getElementById('chip-angle').textContent);
  const raw = path.join(OUT, 'raw-1.png');
  await page.screenshot({ path: raw });
  await ctx.close();
  fs.writeFileSync(path.join(OUT, 'answers.json'), JSON.stringify({ base: BASE, chip, got, errors }, null, 1));
  // the phone screenshot, 1080 × 1920
  const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const font = "Inter, 'Noto Sans CJK JP', sans-serif";
  const p1 = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p1.setContent(`<html><body style="margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:linear-gradient(160deg,#3d6cf2 0%,#1f3cc4 55%,#16248a 100%);font-family:${font}">
    <div style="position:absolute;left:0;right:0;top:0;height:384px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff;text-align:center;padding:0 60px;box-sizing:border-box">
      <div style="font-size:64px;font-weight:800;line-height:1.15;letter-spacing:-0.01em">${HEAD[0]}</div>
      <div style="margin-top:22px;font-size:38px;font-weight:500;opacity:.9;line-height:1.3">${HEAD[1]}</div></div>
    <div style="position:absolute;left:146px;top:420px;width:760px;padding:14px;border-radius:52px;background:#0f1530;box-shadow:0 30px 70px rgba(0,0,0,.35)"><img src="${img(raw)}" style="display:block;width:100%;border-radius:40px"></div>
  </body></html>`);
  await sleep(500); await p1.screenshot({ path: path.join(OUT, 'phone-1-work-en.png') }); await p1.close();
  // the feature graphic, 1024 × 500, and the same shown small (256 px)
  const frac = (a, c) => `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle"><span>${a}</span><span style="width:100%;border-top:6px solid #16236e;margin:6px 0"></span><span>${c}</span></span>`;
  const card = (html, rot, top, left, size) => `<div style="position:absolute;top:${top}px;left:${left}px;transform:rotate(${rot}deg);background:#fff;color:#16236e;border-radius:28px;box-shadow:0 18px 40px rgba(0,0,0,.28);padding:18px 30px;font:800 ${size}px ${font}">${html}</div>`;
  const pf = await b.newPage({ viewport: { width: 1024, height: 500 } });
  await pf.setContent(`<html><body style="margin:0;width:1024px;height:500px;overflow:hidden;position:relative;background:linear-gradient(150deg,#3d6cf2 0%,#1f3cc4 60%,#16248a 100%);font-family:${font};color:#fff">
    <div style="position:absolute;left:84px;top:110px;width:520px">
      <div style="font-size:96px;font-weight:800;letter-spacing:-0.02em;line-height:1">QCalc</div>
      <div style="margin-top:22px;font-size:46px;font-weight:800;line-height:1.15">Scientific calculator</div>
      <div style="margin-top:14px;font-size:29px;font-weight:700;opacity:.92">Work · school · everyday use</div>
    </div>
${card('1280 + 10% = 1408', -4, 52, 560, 38)}${card('sin 30° = ' + frac(1, 2), 4, 176, 640, 42)}${card('6 ft = 182.88 cm', -3, 352, 566, 40)}
  </body></html>`);
  const fg = path.join(OUT, 'feature-work-en.png');
  await sleep(300); await pf.screenshot({ path: fg }); await pf.close();
  const ps = await b.newPage({ viewport: { width: 256, height: 125 } });
  await ps.setContent(`<img src="${img(fg)}" style="width:256px;height:125px;display:block">`); await ps.screenshot({ path: path.join(OUT, 'feature-work-en-small.png') }); await ps.close();
  await b.close();
  console.log(JSON.stringify({ chip, got, errors }));
})().catch((e) => { console.error(e); process.exitCode = 1; });
