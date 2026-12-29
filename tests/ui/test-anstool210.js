// (2.1.0, fix/ans-tool-lines, B-10 A02: ChatGPT's second review of 12-13) ans, ans2 … are the lines whose answers the engine kept as its
// ans when = was pressed. A line of a tool of IT (its answer is text) and a result kept in the history without the engine are none of
// them. Until then ans2 of a line was the line two above it whatever it was: 7, 20, a line of a tool, then ans2 + 1 was 8 after = (the
// engine's ans2: 7) and (20) + 1 when it was worked out again; the lines that went on from 7 were not found when 7 was edited.
//   AT01 7, 20, {1, 2} ∪ {3} (a line of the tool of sets), ans2 + 1 = 8 (the engine); that line edited in place into ans2 + 2: 9 (it was
//        (20) + 2 = 22)
//   AT02 7 edited into 10: the line ans2 + 2 goes on from it (the question "work the lines below out again too?"), 12 (it was not found:
//        9 stayed)
//   AT03 a history of a version before 2.1.0 (no h.ansAt): 7, 20, a line of a tool, ans2 + 1 edited into ans2 + 3: 10 (the lines above it
//        the engine kept; it was (20) + 3 = 23)
//   AT04 a line whose ans is no longer in the history (deleted): edited, "#2: that line is no longer in the history", not worked out with
//        another line's answer
//   AT05 the app started again with the newest line a line of a tool (255, the tool of bases) after 20: ans + 1 = 21 (the engine's ans the
//        line 20, not the tool's 255: it was 256)
//   AT06 a result of a tool kept in the history ("Keep it in the history" of the price tool) after 7 and 20: ans2 + 1 = 8, that line
//        edited into ans2 + 2: 9 (it was (20) + 2 = 22); the kept line has noans
//   AT--  no page errors
// Usage: node tests/ui/test-anstool210.js http://127.0.0.1:8787/   (a test server: tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', history: null, ansFromPage: false }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('at')) return; sessionStorage.setItem('at', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(Math.max(...o.history.map((h) => h.n)))); }
      if (o.ansFromPage) localStorage.setItem('qalc.ansFromPage', 'true');
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const msg = () => page.evaluate(() => { const m = document.getElementById('msg'); return m ? m.textContent : ''; });
  const calc = async (e) => { const n0 = (await hist()).length; await type(e); await sleep(300); await key('='); for (let i = 0; i < 150 && (await hist()).length === n0; i++) await sleep(200); await sleep(500); await key('AC'); await sleep(300); };
  // line k (0 from the top) edited in place into e, and = ({ asked: the sheet "work the lines below out again too?" came (answered with
  // all), msg: the message under the field when no answer came })
  const edit = async (k, e, done) => {
    const ex = await page.$$('.h-expr');
    await ex[k].click(); await sleep(600);
    await type(e); await sleep(300); await key('=');
    let asked = false, m = '';
    for (let i = 0; i < 100; i++) {
      await sleep(200);
      const all = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Also the|下の/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
      if (all) { asked = true; await sleep(300); }
      const h = await hist();
      if (done && done(h)) break;
      m = await msg();
      if (!done && m) break;
    }
    await sleep(800);
    return { asked, msg: m };
  };
  return { ctx, page, hist, calc, edit, type, key, msg };
}

(async () => {
  const browser = await chromium.launch();
  const num = (h) => h.map((l) => (l.tool ? '[' + l.tool + ' ' + l.result + ']' : l.expr + ' = ' + l.result));
  // AT01, AT02
  let P = await open(browser);
  await P.calc('7'); await P.calc('20'); await P.calc('{1,2} ∪ {3}'); await P.calc('ans2+1');
  const h1 = await P.hist();
  await P.edit(3, 'ans2+2', (h) => h[3] && h[3].expr === 'ans2+2' && h[3].result !== h1[3].result);
  const h2 = await P.hist();
  check('AT01', 'after =: ' + num(h1).join(' | ') + '; edited: ' + num(h2)[3], h1.length === 4 && !!h1[2].tool && h1[3].result === '8' && !/20/.test(String(h1[3].input || '')) &&
    h2[3].expr === 'ans2+2' && h2[3].result === '9', { h1, h2 });
  const e2 = await P.edit(0, '10', (h) => h[0] && h[0].expr === '10' && h[3] && h[3].result === '12');
  const h3 = await P.hist();
  check('AT02', '7 edited into 10: ' + num(h3).join(' | ') + (e2.asked ? ' (asked)' : ' (not asked)'), e2.asked && h3[0].result === '10' && h3[3].result === '12', { e2, h3 });
  await P.ctx.close();
  // AT03 (a history of a version before 2.1.0)
  const t0 = new Date(2026, 11, 13, 9, 0, 0).getTime();
  const old = [
    { n: 1, expr: '7', result: '7', base: 10, angle: 'rad', msgs: [], t: t0 },
    { n: 2, expr: '20', result: '20', base: 10, angle: 'rad', msgs: [], t: t0 + 1000 },
    { n: 3, tool: 'base', icon: '◆', tin: '0xFF', expr: '', result: '255', state: null, base: 10, angle: 'rad', msgs: [], t: t0 + 2000 },
    { n: 4, expr: 'ans2+1', result: '8', base: 10, angle: 'rad', msgs: [], t: t0 + 3000 }];
  P = await open(browser, { history: old });
  await P.edit(3, 'ans2+3', (h) => h[3] && h[3].expr === 'ans2+3');
  const h4 = await P.hist();
  check('AT03', 'a history of before: ans2+1 edited into ans2+3 = ' + h4[3].result, h4[3].result === '10', h4);
  await P.ctx.close();
  // AT04 (line 2 deleted: its number in ansAt)
  const gone = [
    { n: 1, expr: '7', result: '7', base: 10, angle: 'rad', msgs: [], t: t0, ansAt: [] },
    { n: 3, expr: 'ans+1', result: '21', base: 10, angle: 'rad', msgs: [], t: t0 + 2000, ansAt: [2, 1] }];
  P = await open(browser, { history: gone });
  const e4 = await P.edit(1, 'ans+2', null);
  const h5 = await P.hist();
  check('AT04', 'ans of a line deleted: ' + (e4.msg || h5[1].result), /#2: that line is no longer in the history/.test(e4.msg) && h5[1].expr === 'ans+1' && h5[1].result === '21', { e4, h5 });
  await P.ctx.close();
  // AT05 (started again, the newest line a line of a tool)
  P = await open(browser, { history: old.slice(0, 3), ansFromPage: true });
  await sleep(1500);
  await P.calc('ans+1');
  const h6 = await P.hist();
  check('AT05', 'started again after a line of a tool: ans + 1 = ' + h6[3].result, h6[3].result === '21', h6);
  await P.ctx.close();
  // AT06 (a result of the price tool kept in the history)
  P = await open(browser);
  await P.calc('7'); await P.calc('20');
  const kept = await P.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    const t = Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Price: discount and tax/.test(b.textContent));
    if (!t) return 'no price tool';
    t.click(); await wait(900);
    const box = Array.from(document.querySelectorAll('.panel.open .tool-fields input')).find((x) => x.offsetParent);
    if (!box) return 'no box';
    box.value = '1000'; box.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(900);
    const k = Array.from(document.querySelectorAll('.panel.open .tool-acts button')).find((b) => /Keep in the history/.test(b.textContent));
    if (!k) return 'no keep';
    k.click(); await wait(600);
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    return 'kept';
  });
  await sleep(600);
  await P.calc('ans2+1');
  const h7 = await P.hist();
  await P.edit(3, 'ans2+2', (h) => h[3] && h[3].expr === 'ans2+2');
  const h8 = await P.hist();
  check('AT06', 'a kept result (' + kept + '): ' + num(h7).join(' | ') + '; edited: ' + (h8[3] ? h8[3].result : ''), kept === 'kept' && h7.length === 4 && h7[2].noans === true && h7[3].result === '8' && h8[3].result === '9', { kept, h7, h8 });
  await P.ctx.close();
  check('AT--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
