// The first three phone screenshots of the listing (store/growth-2612, 12-16), from the app of 2.1.1 itself: the real screens and answers,
// in the language of the listing. Each app screen is shot at 393 × 852 (2×) in a page of the test server, then set in a 1080 × 1920
// picture with a headline band of at most 20 % of the height (one big line, one small line).
//   1 exact: fractions, roots and π kept as they are (the precision: up to 200,000 digits with QCalc Pro (free: 1,000), said in the small line; 12-16, ChatGPT's point: say it is Pro)
//   2 the history used like a table (#1 … #5, #4 + 10 %, #5 / 3 being typed)
//   3 the 2D graph and the 3D graph (3D: QCalc Pro, said in the small line)
// Usage: node store/growth-2612/screens/shoot.cjs <url of the test server> [ja,en]      (out: store/growth-2612/screens/<lang>/)
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const LANGS = (process.argv[3] || 'ja,en').split(',');
const OUT = path.join(__dirname);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TEXT = {
  ja: [['分数・√・π のまま正確', '5√2・π・25/36 のまま。小数は Pro で最大 20 万桁'], ['履歴を表のように使える', '答えに番号。#4 + 10% のように前の答えで計算'], ['グラフと 3D', '関数を入れるだけ。3D グラフは QCalc Pro']],
  en: [['Exact: fractions, √ and π', 'Stays 5√2, π, 25/36. Pro: decimals to 200,000 digits'], ['History works like a table', 'Every answer has a number: #4 + 10% reuses it'], ['Graphs in 2D and 3D', 'Type a function to see it. 3D graphs: QCalc Pro']],
};
async function open(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, locale: lang === 'ja' ? 'ja-JP' : 'en-US', colorScheme: 'light', reducedMotion: 'reduce' });
  await ctx.addInitScript((lang) => {
    try {
      if (sessionStorage.getItem('shot')) return; sessionStorage.setItem('shot', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const type = async (e) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(600); };
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await type(e);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); });
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length > n0; }, n0, { timeout: 60000 });
    await sleep(700);
    const h = await hist(); return h[h.length - 1];
  };
  return { ctx, page, errors, calc, type, hist };
}
const clickText = (page, sel, re) => page.evaluate(([sel, re]) => { const r = new RegExp(re); const x = Array.from(document.querySelectorAll(sel)).find((e) => r.test(e.textContent.trim()) && e.offsetParent !== null); if (x) x.click(); return !!x; }, [sel, re]);
async function scene1(b, lang, file) {
  const s = await open(b, lang), got = [];
  for (const e of ['√8 + √18', '2π/3 + π/3']) got.push([e, (await s.calc(e)).result]);
  await s.type('(1/2 + 1/3)^2');
  await s.page.screenshot({ path: file });
  await s.ctx.close(); return { got, errors: s.errors };
}
async function scene2(b, lang, file) {
  const s = await open(b, lang), got = [];
  for (const e of ['1980 × 3', '450 × 12', '1200 × 2', '#1 + #2 + #3', '#4 + 10%']) got.push([e, (await s.calc(e)).result]);
  await s.type('#5 / 3');
  await s.page.screenshot({ path: file });
  await s.ctx.close(); return { got, errors: s.errors };
}
async function scene3(b, lang, file2d, file3d) {
  let s = await open(b, lang);
  await s.page.evaluate(() => { const x = Array.from(document.querySelectorAll('#drawer button')).find((e) => /Graph|グラフ/.test(e.textContent)); x.click(); });
  await sleep(2500);
  await s.page.screenshot({ path: file2d });
  await clickText(s.page, 'button', '^3D|z = f\\(x, y\\)');
  await sleep(800);
  await clickText(s.page, '.sample', '^(Peaks|山と谷)$');
  await sleep(6000);
  await s.page.evaluate(() => document.querySelectorAll('.tech-badge').forEach((b) => { b.style.visibility = 'hidden'; })); // (as the 3D test: the renderer's name)
  await s.page.screenshot({ path: file3d });
  const errors = s.errors; await s.ctx.close(); return { errors };
}
// one picture of 1080 × 1920: the headline band (at most 20 % of the height: 384 px), then the app in a phone (or two, for the graphs)
async function compose(b, lang, n, shots, file) {
  const [big, small] = TEXT[lang][n - 1], font = "Inter, 'Noto Sans CJK JP'"; // (Inter first in both: its √ and π; the Japanese falls back to Noto Sans CJK JP)
  const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const phone = (f, w, style) => `<div style="position:absolute;${style};width:${w}px;padding:14px;border-radius:52px;background:#0f1530;box-shadow:0 30px 70px rgba(0,0,0,.35)"><img src="${img(f)}" style="display:block;width:100%;border-radius:40px"></div>`;
  const phones = shots.length === 1 ? phone(shots[0], 760, 'left:146px;top:420px') : phone(shots[0], 600, 'left:40px;top:430px') + phone(shots[1], 600, 'left:440px;top:600px');
  const html = `<html><body style="margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:linear-gradient(160deg,#3d6cf2 0%,#1f3cc4 55%,#16248a 100%);font-family:${font}">
    <div style="position:absolute;left:0;right:0;top:0;height:384px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff;text-align:center;padding:0 60px;box-sizing:border-box">
      <div style="font-size:${lang === 'ja' ? 84 : 66}px;font-weight:800;line-height:1.15;letter-spacing:${lang === 'ja' ? '0.02em' : '-0.01em'}">${big}</div>
      <div style="margin-top:22px;font-size:38px;font-weight:500;opacity:.9;line-height:1.3">${small}</div></div>
    ${phones}</body></html>`;
  const page = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.setContent(html); await sleep(500);
  await page.screenshot({ path: file });
  await page.close();
}
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const log = {};
  for (const lang of LANGS) {
    const dir = path.join(OUT, lang, 'raw'); fs.mkdirSync(dir, { recursive: true });
    if (!process.env.COMPOSE_ONLY) log[lang] = { s1: await scene1(b, lang, path.join(dir, '1.png')), s2: await scene2(b, lang, path.join(dir, '2.png')), s3: await scene3(b, lang, path.join(dir, '3-2d.png'), path.join(dir, '3-3d.png')) };
    const out = path.join(OUT, lang);
    await compose(b, lang, 1, [path.join(dir, '1.png')], path.join(out, 'phone-1-exact.png'));
    await compose(b, lang, 2, [path.join(dir, '2.png')], path.join(out, 'phone-2-history.png'));
    await compose(b, lang, 3, [path.join(dir, '3-2d.png'), path.join(dir, '3-3d.png')], path.join(out, 'phone-3-graphs.png'));
  }
  if (!process.env.COMPOSE_ONLY) fs.writeFileSync(path.join(OUT, 'answers.json'), JSON.stringify(log, null, 1));
  console.log(JSON.stringify(log).slice(0, 1500));
  await b.close();
})().catch((e) => { console.error(e); process.exitCode = 1; });
