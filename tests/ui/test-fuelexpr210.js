// (2.1.0, fix/fuel-expr, B-10 R3-13: ChatGPT's third review, D-035) The fuel economy of the converter with an expression, as the other
// kinds of units: worked out by the engine, then taken only as a number without a unit, finite and above 0. On the app's page with the
// engine of the test server (the conversion itself is JavaScript). The answers are waited for (no fixed wait).
//   FE01 km/L → L/100 km: 2 + 3 → 20, 1/3 → 300, 100 / 6.5 → 6.5, (4) → 25; a plain 15 → 6.67 as before (they were refused but 15)
//   FE02 refused: 2 km (a unit), 0, −5, 1/0, abc: "Enter a number above 0, such as 15", no value in the other (2.3.1, WA-3: 10^400 is worked out in decimals, 1E-398; it was refused as past JavaScript's numbers)
//        box. ("2 +" is read by the engine as 2, as in the other kinds: 50)
//   FE03 the other way (a value typed in the box of L/100 km): 10 / 2 → 20 km/L; mpg (US) 30 + 6 → 15.31 km/L
//   FE--  no page errors
// Usage: node tests/ui/test-fuelexpr210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('fe')) return; sessionStorage.setItem('fe', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await page.evaluate(async () => {
    const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 15000);) { if (f()) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
    document.getElementById('btn-menu').click();
    await until(() => document.querySelector('#drawer.open'));
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click();
    await until(() => document.querySelector('.panel.open .tool-list > *'));
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Convert units and currencies/.test(b.textContent)).click();
    await until(() => document.querySelector('.panel.open .conv-kinds button[data-kind="fuel"]'));
  });
  // a value typed in box a or b with the units by their first word: the other box and the message, once the answer is there
  const conv = (ua, ub, box, v) => page.evaluate(async ([ua, ub, box, v]) => {
    const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 15000);) { if (f()) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const chip = P.querySelector('.conv-kinds button[data-kind="fuel"]');
    if (!chip.classList.contains('on')) { chip.click(); await until(() => chip.classList.contains('on')); }
    const [vA, vB] = P.querySelectorAll('.conv-row input'), [uA, uB] = P.querySelectorAll('.conv-row select');
    const pick = (sel, ab) => { const o = Array.from(sel.options).find((x) => x.text.trim().split(/\s+/)[0] === ab); if (o && sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); } return !!o; };
    if (!pick(uA, ua) || !pick(uB, ub)) return { err: 'no unit ' + ua + ' or ' + ub };
    const inp = box === 'a' ? vA : vB, out = box === 'a' ? vB : vA, msg = P.querySelector('.geo-msg');
    inp.value = ''; inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
    await until(() => out.value === '' && !msg.textContent);
    inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
    const done = await until(() => out.value !== '' || msg.textContent);
    return { v, out: out.value, msg: msg.textContent, done };
  }, [ua, ub, box, v]);
  const n = (t) => String(t || '').replace(/[\s,]/g, '');
  const r1 = [];
  for (const v of ['2 + 3', '1/3', '100 / 6.5', '(4)', '15']) r1.push(await conv('km/L', 'L/100', 'a', v));
  check('FE01', 'km/L → L/100 km: ' + r1.map((r) => r.v + ' → ' + (r.out || r.msg || r.err)).join(' | '),
    n(r1[0].out) === '20' && n(r1[1].out) === '300' && n(r1[2].out) === '6.5' && n(r1[3].out) === '25' && n(r1[4].out) === '6.67', r1);
  const r2 = [];
  for (const v of ['2 km', '0', '−5', '1/0', 'abc', '10^400']) r2.push(await conv('km/L', 'L/100', 'a', v));
  check('FE02', 'refused, but 10^400: ' + r2.map((r) => r.v + ' → ' + (r.out ? r.out : r.msg ? 'refused' : r.err || 'nothing')).join(' | '),
    r2.slice(0, 5).every((r) => r.out === '' && /number above 0/.test(r.msg)) && n(r2[5].out) === '1E-398', r2);
  const r3 = [await conv('km/L', 'L/100', 'b', '10 / 2'), await conv('km/L', 'mpg', 'b', '30 + 6')];
  check('FE03', 'the other way: ' + r3.map((r) => r.v + ' → ' + (r.out || r.msg || r.err)).join(' | '), n(r3[0].out) === '20' && n(r3[1].out) === '15.31', r3);
  check('FE--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
