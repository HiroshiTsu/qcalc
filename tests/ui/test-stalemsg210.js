// (2.1.0, fix/stale-message) The message of the calculation before is not left under the field while the next one is worked out:
// = pressed right after typing (before the preview's own message came) kept an error of the line before, and with Giac and its check
// a line may take seconds, so "Could not calculate: the integral could not be found" of ∫₀^(π/4) ln(sin x) dx stood beside ∫₀¹ 2/x² dx
// until its +∞ came (cas-verify.md: the 782 problems read that message as the answer of N16, now and then). Giac's replies for 2/x² are
// held back 1.5 s here (page.route on __dev/giac), so the time between is long enough to see.
//   SM01 a failed integral, then 2/x² typed and = at once: the message under the field, read every 25 ms until the new line, never the
//        old error; the line +∞ comes, with its own note ("Calculated with Giac")
//   SM02 the same with a failed integral after a line that worked: its own error is shown at its end (not cleared by mistake)
//   SM03 typed slowly (the preview's message first: "Press = to calculate it with Giac"), then =: as before, +∞ and its note
//   SM04 Japanese: 「計算できませんでした（積分できませんでした）」 not left; no page errors
// ((2.1.0, fix/cas-wrong) the failed integral is ∫₀¹ ln(1 − 2x)/x dx (the logarithm of a negative number: "the integral could not be
// found"): ∫₀¹ ln(1 + x)/(x − ½) dx, used until then, now says "The integral diverges (x = 1/2 is a pole inside the interval)", D-031)
// Usage: node tests/ui/test-stalemsg210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.route('**/__dev/giac?sid=**', async (route) => {
    const q = route.request();
    let body = null;
    try { body = JSON.parse(q.postData() || ''); } catch (e) { body = null; }
    if (body && /\b2\/x\^2\b/.test(String(body.expr || ''))) await sleep(1500);
    return route.continue();
  });
  await ctx.addInitScript((l) => {
    try {
      if (sessionStorage.getItem('sm')) return; sessionStorage.setItem('sm', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const lines = () => page.evaluate(() => document.querySelectorAll('#history .h-item').length);
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const eq = () => page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '=').click());
  const msg = () => page.evaluate(() => { const m = document.getElementById('msg'); return { text: m.innerText, cls: m.className }; });
  // e typed, = (at once, or after the preview), then the message read every 25 ms until a new line or 20 s: what it showed meanwhile
  const run = async (e, slow) => {
    const n0 = await lines();
    await type(e);
    if (slow) await sleep(1200);
    await eq();
    const seen = [];
    const t0 = Date.now();
    let n = n0;
    while (Date.now() - t0 < 20000) {
      const m = await msg();
      if (!seen.length || seen[seen.length - 1].text !== m.text) seen.push(m);
      n = await lines();
      if (n > n0) break;
      await sleep(25);
    }
    await sleep(600);
    const end = await msg();
    return { seen, end, line: n > n0 ? await page.evaluate(() => { const h = document.querySelectorAll('#history .h-item'); return h[h.length - 1].querySelector('.h-res').innerText; }) : null };
  };
  const settle = () => sleep(2500);
  return { ctx, page, run, settle, msg };
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser, 'en');
  const OLD = /Could not calculate: the integral could not be found/;
  // SM01
  const f1 = await P.run('integrate(ln(1-2*x)/x, 0, 1)');
  await P.settle();
  const a = await P.run('integrate(2/x^2, 0, 1)');
  check('SM01', 'after a failed integral (' + f1.end.text + '), 2/x² with = at once: the messages meanwhile ' + JSON.stringify(a.seen.map((m) => m.text)) + '; the line ' + a.line + ', its note ' + a.end.text,
    OLD.test(f1.end.text) && !a.seen.some((m) => OLD.test(m.text)) && /\+∞/.test(a.line || '') && /Calculated with Giac/.test(a.end.text), a);
  // SM02
  const ok2 = await P.run('1+1'), f2 = await P.run('integrate(ln(1-2*x)/x, 0, 1)');
  check('SM02', 'a failed integral after 1 + 1: its own error at its end (' + f2.end.text + ')', /2/.test(ok2.line || '') && OLD.test(f2.end.text) && /error/.test(f2.end.cls) && f2.line === null, [ok2, f2]);
  await P.settle();
  // SM03
  const s = await P.run('integrate(2/x^2, 0, 1)', true);
  check('SM03', 'typed slowly, then =: ' + JSON.stringify(s.seen.map((m) => m.text)) + '; ' + s.line + ' · ' + s.end.text, /\+∞/.test(s.line || '') && /Calculated with Giac/.test(s.end.text) && !s.seen.some((m) => OLD.test(m.text)), s);
  await P.ctx.close();
  // SM04
  P = await open(browser, 'ja');
  await P.run('integrate(ln(1-2*x)/x, 0, 1)');
  await P.settle();
  const j = await P.run('integrate(2/x^2, 0, 1)');
  check('SM04', '日本語：その間の表示 ' + JSON.stringify(j.seen.map((m) => m.text)) + '、' + j.line + '；no page errors (' + errors.length + ')',
    !j.seen.some((m) => /積分できませんでした/.test(m.text)) && /\+∞/.test(j.line || '') && !errors.length, [j, errors]);
  await P.ctx.close();
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
