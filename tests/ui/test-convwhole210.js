// (2.1.0, fix/convert-whole, B-10 R3-07: ChatGPT's third review of 12-13) The converter of units: the whole value in the unit. The
// request was (2 + 3 (m)) / (1 (cm)), the unit on the 3 only: 2 + 3 m to cm was shown "300 + 200 m⁻¹" or refused, and the line kept in
// the history was 2 + 3 m to cm (2 + 300 cm). Now an expression goes in parentheses: (2 + 3) m to cm = 500 cm.
//   CU01 m → cm: 5, 2 + 3, (2 + 3), 1/3: 500, 500, 500, 33.333333 (100/3) cm; the row shows (2 + 3) m
//   CU02 the other way (a value typed in the box of cm): 2 + 3 cm → 0.05 m; °C → °F: 2 + 3 → 41 °F, −5 → 23 °F; −(2 + 3) m → −500 cm
//   CU03 the row kept in the history ("Keep it in the history"): (2 + 3) m to cm = 500 cm, and worked out again (#n edited): 500 cm
//   CU--  no page errors
// Usage: node tests/ui/test-convwhole210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('cu')) return; sessionStorage.setItem('cu', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  // ((2.1.0, fix/test-waits) the screens and the answers waited for, not fixed times (1.8 s was too short with the engine under qemu)
  await page.evaluate(async () => {
    const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 30000);) { if (f()) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
    document.getElementById('btn-menu').click(); await until(() => document.querySelector('#drawer.open'));
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await until(() => document.querySelector('.panel.open .tool-list > *'));
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Convert units and currencies/.test(b.textContent)).click();
    await until(() => document.querySelector('.panel.open .conv-kinds button') && document.querySelectorAll('.panel.open .conv-row select option').length > 1);
  });
  // the kind (its chip, or the list of other kinds), the units by their symbol, a value typed in box a or b: { a, b, row, msg }
  // (the value of before cleared first, so that no conversion of it is left; then the units; then the value: its answer or a message)
  const conv = (kind, ua, ub, box, v) => page.evaluate(async ([kind, ua, ub, box, v]) => {
    const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 60000);) { if (f()) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const [vA0, vB0] = P.querySelectorAll('.conv-row input');
    for (const x of [vA0, vB0]) if (x.value) { x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }
    await until(() => !vA0.value && !vB0.value);
    await new Promise((r) => setTimeout(r, 250)); // (the debounce of the conversion, 150 ms)
    const chip = Array.from(P.querySelectorAll('.conv-kinds button')).find((b) => b.dataset.kind === kind);
    if (chip) { if (!chip.classList.contains('on')) { chip.click(); await until(() => chip.classList.contains('on')); await new Promise((r) => setTimeout(r, 250)); } }
    const [vA, vB] = P.querySelectorAll('.conv-row input'), [uA, uB] = P.querySelectorAll('.conv-row select');
    const pick = (sel, ab) => { const o = Array.from(sel.options).find((x) => x.text.trim().split(/\s+/)[0] === ab); if (o && sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); } return !!o; };
    if (!(await until(() => pick(uA, ua) && pick(uB, ub), 30000))) return { err: 'no unit ' + ua + ' or ' + ub };
    await new Promise((r) => setTimeout(r, 250));
    const inp = box === 'a' ? vA : vB, out = box === 'a' ? vB : vA, msg = P.querySelector('.geo-msg');
    inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
    await until(() => out.value !== '' || (msg && msg.textContent));
    await new Promise((r) => setTimeout(r, 200));
    const row = P.querySelector('.tool-out .geo-row');
    return { a: vA.value, b: vB.value, row: row ? row.textContent.replace(/\s+/g, ' ') : '', msg: (msg || {}).textContent || '' };
  }, [kind, ua, ub, box, v]);
  const n = (t) => String(t || '').replace(/[\s, ]/g, '');
  const r1 = [];
  for (const v of ['5', '2 + 3', '(2 + 3)', '1/3']) r1.push(await conv('Length', 'm', 'cm', 'a', v));
  check('CU01', 'm → cm: ' + r1.map((r) => r.b || r.msg || r.err).join(' | ') + ' · ' + r1[1].row,
    n(r1[0].b) === '500' && n(r1[1].b) === '500' && n(r1[2].b) === '500' && /^33\.33333/.test(n(r1[3].b)) && /\(2 \+ 3\) m/.test(r1[1].row), r1);
  const r2 = [await conv('Length', 'm', 'cm', 'b', '2 + 3'), await conv('Temperature', '°C', '°F', 'a', '2 + 3'), await conv('Temperature', '°C', '°F', 'a', '−5'), await conv('Length', 'm', 'cm', 'a', '−(2 + 3)')];
  check('CU02', 'the other way and temperatures: ' + r2.map((r) => (r.err || r.msg || (r.a + ' / ' + r.b))).join(' | '),
    n(r2[0].a) === '0.05' && /\(2 \+ 3\) cm/.test(r2[0].row) && n(r2[1].b) === '41' && n(r2[2].b) === '23' && n(r2[3].b) === '−500', r2);
  // CU03: kept in the history from the row's sheet
  await conv('Length', 'm', 'cm', 'a', '2 + 3');
  const kept = await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 30000);) { if (f()) return true; await wait(50); } return false; };
    const row = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.tool-out .geo-row');
    if (!row) return 'no row';
    row.click(); await until(() => Array.from(document.querySelectorAll('#sheet.open button')).some((b) => /Keep it in the history/.test(b.textContent)));
    const k = Array.from(document.querySelectorAll('#sheet.open button')).find((b) => /Keep it in the history/.test(b.textContent));
    if (!k) return 'no keep';
    const n0 = (localStorage.getItem('qalc.history') || '').length;
    k.click(); await until(() => (localStorage.getItem('qalc.history') || '').length !== n0); await wait(300);
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    const t = localStorage.getItem('qalc.history') || '[]', h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
    return h.length ? { expr: h[h.length - 1].expr, result: h[h.length - 1].result } : 'none';
  });
  // the kept line worked out again by the engine as it is
  const again = kept && kept.expr ? await page.evaluate((e) => window.QalcLearn.calc(e), kept.expr) : null;
  check('CU03', 'kept: ' + JSON.stringify(kept) + '; worked out again: ' + (again && again.result),
    !!kept && /\(2 \+ 3\) m to cm/.test(kept.expr || '') && /^500 cm$/.test(n(kept.result).replace('cm', ' cm')) && !!again && /^500 cm$/.test(again.result), { kept, again });
  check('CU--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
