// (2.1.0, fix/limit-sides, the owner's decision of 12-13 15:31; B-9: one_sided_limit) A limit from both sides with no value found
// whose one-sided limits differ: "The limit does not exist (from the left −2, from the right 2)", in the 10 languages
//   LS01 limit(2·|x|/x, 0) (Giac: "the one-sided limits are distinct"; until then the engine's "Unable to find limit.",
//        Japanese "極限を求められませんでした"), floor(x) (−1 and 0), arctan(1/x) (−π/2 and π/2), e^(1/x) (Giac: undef; 0 and +∞)
//        (not sgn(x) and heaviside(x) at 0: the engine answers them, 0 and 1/2, their values at the point: a wrong answer of before,
//        reported on 12-13, not changed here)
//   LS02 as before: limit(3·|x|/x, 0, x, 1) = 3 (one side asked), limit(sin(1/x), 0) "the limit does not exist", limit(sin(x)/x, 0) = 1
//   LS03 the message in Japanese, German and Korean
//   LS04 the calculation notes: the same message
//   LS--  no page errors
// Usage: node tests/ui/test-limitsides210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en' }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const asked = [];
  await ctx.route('**/__dev/giac?sid=**', async (route) => {
    const q = route.request();
    let b = null;
    if (q.method() === 'POST') { try { b = JSON.parse(q.postData() || ''); if (b && b.expr) asked.push(b.expr); } catch (e) { } }
    if (b && b.expr && o.fake && o.fake[0].test(b.expr)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: b.id, ok: true, result: o.fake[1], ms: 1 }) });
    return route.continue();
  });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ls')) return; sessionStorage.setItem('ls', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings || {})));
      if (o.notes) localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines: o.notes }], cur: 1 }));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const norm = (q) => String(q || '').replace(/\s/g, '');
  const type = async (e) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); };
  // the preview under the field once it settles
  const preview = async (e) => {
    await type(e);
    let last = '', same = 0;
    for (let i = 0; i < 100; i++) {
      await sleep(200);
      const t = await page.evaluate(() => (document.getElementById('preview') || {}).textContent || '');
      same = t && t === last && !/Calculating|計算中/.test(t) ? same + 1 : 0; last = t;
      if (same >= 5) break;
    }
    await key('AC'); await sleep(300);
    return last;
  };
  // = for e: its own new line ({ line, giac }) or the message under the field once the page is idle
  const calc = async (e) => {
    const n0 = (await hist()).length, a0 = asked.length;
    await type(e);
    await sleep(400);
    await key('=');
    let out = null, still = 0;
    for (let i = 0; i < 450; i++) {
      await sleep(200);
      const h = (await hist()).slice(n0), mine = h.find((l) => norm(l.input) === norm(e) || norm(l.expr) === norm(e));
      if (mine) { out = { line: String(mine.result), giac: !!mine.cas, check: mine.cas ? mine.cas.check : null, asked: asked.length - a0 }; break; }
      const st = await page.evaluate(() => { const m = document.getElementById('msg'); return { msg: m && /error/.test(m.className) ? m.textContent : '', busy: /Calculating|計算中/.test((document.getElementById('preview') || {}).textContent || '') }; });
      still = st.msg && !st.busy ? still + 1 : 0;
      if (still >= 10) { out = { line: null, msg: st.msg }; break; }
    }
    await key('AC'); await sleep(300);
    return out || { line: null, msg: 'no answer' };
  };
  return { ctx, page, calc, preview, asked };
}

(async () => {
  const browser = await chromium.launch();
  const SIDES = /^The limit does not exist \(from the left (.+), from the right (.+)\)$/;
  let P = await open(browser);
  // LS01
  const p = [];
  for (const e of ['limit(2*abs(x)/x, 0, x)', 'limit(floor(x), 0, x)', 'limit(atan(1/x), 0, x)', 'limit(exp(1/x), 0, x)']) p.push(await P.calc(e));
  const lr = p.map((r) => { const m = SIDES.exec(r.msg || ''); return m ? m[1] + ' | ' + m[2] : null; });
  check('LS01', 'sides: ' + p.map((r) => r.line || r.msg).join(' / '), JSON.stringify(lr) === JSON.stringify(['−2 | 2', '−1 | 0', '−π / 2 | π / 2', '0 | +∞']) && p.every((r) => r.line === null), p);
  // LS02
  const q = [];
  for (const e of ['limit(3*abs(x)/x, 0, x, 1)', 'limit(sin(1/x), 0, x)', 'limit(sin(x)/x, 0, x)']) q.push(await P.calc(e));
  check('LS02', 'as before: ' + q.map((r) => r.line || r.msg).join(' / '), q[0].line === '3' && q[1].msg === 'Could not calculate: the limit does not exist' && q[2].line === '1', q);
  await P.ctx.close();
  // LS03
  const say = {};
  for (const lang of ['ja', 'de', 'ko']) { P = await open(browser, { lang }); say[lang] = (await P.calc('limit(2*abs(x)/x, 0, x)')).msg; await P.ctx.close(); }
  check('LS03', 'ja: ' + say.ja + ' | de: ' + say.de + ' | ko: ' + say.ko,
    say.ja === '極限はありません（左から −2、右から 2）' && say.de === 'Der Grenzwert existiert nicht (von links −2, von rechts 2)' && say.ko === '극한이 없습니다(좌극한 −2, 우극한 2)', say);
  // LS04 the calculation notes (opened as a finger does, from Tools)
  P = await open(browser, { notes: ['limit(2*abs(x)/x, 0, x)'] });
  await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  let N = null;
  for (let i = 0; i < 200; i++) {
    await sleep(300);
    const r = await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ text: l.querySelector('input').value, res: (l.querySelector('.note-res') || {}).textContent || '' })));
    if (r.length && r.every((x) => !x.text.trim() || x.res)) { N = r; break; }
  }
  await P.ctx.close();
  check('LS04', 'the calculation notes: ' + JSON.stringify(N), !!N && /The limit does not exist \(from the left −2, from the right 2\)/.test(N[0].res), N);
  check('LS--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
