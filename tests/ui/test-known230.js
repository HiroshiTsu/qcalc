// QCalc 2.3.0 (fix/known-230, D-170): what a line keeps for the next calculations, on the screen, with the app's own engine (tests/server/dev_server.py).
//   KN01  q3 = sin(1), 2q3 (#2), q3 = 5, #2 × 3: 5.0488…, not 30 (NG-579)          KN02  a = 5±0.1, 2a: 10±0.2 (it was 10), M+: 10 ± 0.2, and not the name (NG-577, NG-579)
//   KN03  ∫ (2 C) dx (#n), × 3: the constant and the coulombs apart (NG-576)         KN04  5 °F² M+: 125/81 K², 5 squares of a difference of 5/9 K (NG-570; 66641.4225 K² until NG-379)       KN05  integral_0^1 x² dx = 1/3 (NG-575)
//   KN06  2 digits: w = #1 of an integral, w: no ±; w = 3±0.5: with it (NG-578)      KN--  no page errors
//   KN08  tax(t) := t^2 × 110% answers t² × 110% (NG-584); -10 °C = 14 °F (NG-583)
//   KN07  x == 3, x + 1: x has no value (NG-580); 5\bmod 3 = 2 (NG-581)
// Usage: node tests/ui/test-known230.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(detail).slice(0, 600)); }
(async () => {
  const browser = await chromium.launch(), errs = [];
  const open = async (more) => {
    const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
    await ctx.addInitScript((settings) => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
      for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false', 'qalc.settings': settings })) localStorage.setItem(k, v); } catch (e) {} },
    JSON.stringify(Object.assign({ natural: false, auto_rates: false, keep_eq: false, memkeys: true, math_view: false }, more)));
    const page = await ctx.newPage(); page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(BASE + '?pro=all');
    await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
    await sleep(1200);
    const set = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
    const lines = () => page.evaluate(() => document.querySelectorAll('.h-res').length), last = () => page.evaluate(() => { const l = document.querySelectorAll('.h-res'); return l.length ? l[l.length - 1].textContent.replace(/[\s\u202f]/g, '') : ''; });
    return {
      eq: async (v) => { const n = await lines(); await set(v); await sleep(200); await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); for (let i = 0; i < 80 && (await lines()) === n; i++) await sleep(250); await sleep(500); return (await lines()) > n ? last() : 'no line'; },
      plus: async (v) => { for (const [k, x] of [['MC', null], ['M+', v]]) { if (x !== null) await set(x); await sleep(300); await page.evaluate((k) => Array.from(document.querySelectorAll('#memrow .key')).find((b) => b.textContent.trim() === k).click(), k); await sleep(600); }
        for (let i = 0; i < 40 && /empty/.test(await page.evaluate(() => document.getElementById('mem-val').textContent)); i++) await sleep(250); return page.evaluate(() => document.getElementById('mem-val').textContent.replace(/\s/g, '')); },
      close: () => ctx.close()
    };
  };
  let p = await open({});
  await p.eq('q3 = sin(1)'); await p.eq('2q3'); await p.eq('q3 = 5');
  const kept = await p.eq('#2 × 3');
  check('KN01', 'the line keeps its value when the name has another one', /^≈5\.0488259088\d*$/.test(kept), { kept });
  await p.eq('a = 5±0.1');
  const wide = await p.eq('2a'), mem = await p.plus('2a');
  check('KN02', '2a with a = 5±0.1 has its ±, on the line and in the memory', /^≈10(\.0+)?±0\.20?$/.test(wide) && /10(\.0+)?±0\.20?$/.test(mem), { wide, mem });
  const both = await p.eq('∫ (2 C) dx'), n = await p.eq('ans × 3');
  check('KN03', 'the constant of the integral and the coulomb', /^=2xC\+C$/.test(both) && !/C.*C.*C/.test(n) && /3C/.test(n) && /6xC/.test(n), { both, n });
  const cold = await p.plus('5 °F²');
  check('KN04', '5 °F² in the memory', /\(125\/81\)K²$/.test(cold), { cold });
  const third = await p.eq('integral_0^1 x² dx');
  check('KN05', 'integral_0^1 x² dx', /^=1\/3≈0\.3333/.test(third), { third });
  await p.eq('x == 3'); const free = await p.eq('x + 1'), rest = await p.eq('5\\bmod 3');
  check('KN07', 'x == 3 gives x no value (NG-580); 5\\bmod 3 is 2 (NG-581)', /^=x\+1$/.test(free) && /^=2$/.test(rest), { free, rest });
  const fn = await p.eq('tax(t) := t^2 × 110%'), use = await p.eq('tax(2)'), below = await p.eq('-10 °C = 14 °F');
  check('KN08', 'a function defined: its body as typed (NG-584); -10 °C is 14 °F (NG-583)', /^=t²×110%$/.test(fn) && /4\.4$/.test(use) && /^=?true$/.test(below), { fn, use, below });
  await p.close(); p = await open({ precision: 2 });
  await p.eq('integrate(e^(-x^3), 0, 1)'); await p.eq('w = #1');
  const near = await p.eq('w'), sin = await p.eq('sin(w)'); await p.eq('w = 3±0.5');
  const own = await p.eq('2w');
  check('KN06', 'w = #1 with 2 digits has no ± of its own; w = 3±0.5 has', /^≈0\.8\d?$/.test(near) && /^≈0\.7\d?$/.test(sin) && /^≈6(\.0)?±1(\.0)?$/.test(own), { near, sin, own });
  await p.close();
  check('KN--', 'no page errors', errs.length === 0, errs);
  console.log(`\n${passed} passed, ${failed} failed`);
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
