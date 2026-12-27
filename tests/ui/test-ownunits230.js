// QCalc 2.3.0 (NG-361, NG-362, NG-364): the user's names beside the units, on the screen: m := 2, g := 9.8, L := 3 … change no conversion and no tool.
//   OW01 the field: 5 PLN to EUR, 500 KRW to USD, 30 mpg to km/L are what they are without the names (5 PLN was 1.5 kg²/s³)
//   OW02 Convert: length, money, mass, time (7.5 m was 3.75 cm); = keeps the line, and #n of it goes on   OW03 the tools: a rectangle of 3 m and 250 cm, the price of 500 g and 1 kg, F = ma
//   OW-- no page errors
// Usage: node tests/ui/test-ownunits230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { keyMode } = require('./lib-review210.js');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(-900))); }
const NAMES = ['m := 2', 's := 3', 'g := 9.8', 'c := 2', 'k := 3', 'L := 3', 'W := 8', 'P := 4', 'N := 7', 'a := 5', 'h := 4'], errs = [];
(async () => {
  const browser = await chromium.launch(), got = [];
  for (const names of [[], NAMES]) {
    const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' }), page = await ctx.newPage(), out = {};
    page.on('pageerror', (e) => errs.push(e.message));
    await page.addInitScript(() => { for (const [k, v] of Object.entries({ lang: 'en', moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); });
    await page.goto(BASE + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    // a line and its answer
    const line = async (t) => {
      await page.locator('#expr').fill(t); await page.locator('#expr').press('Enter');
      await page.waitForFunction(() => document.querySelector('.entry.kept') && /^[=≈]/.test(document.getElementById('preview').textContent.trim()), null, { timeout: 30000 }).catch(() => {}); await sleep(200);
      return page.evaluate(() => document.getElementById('preview').textContent.replace(/[\s\u2009\u202f]+/g, ' ').trim());
    };
    for (const n of names) await line(n);
    for (const t of ['5 PLN to EUR', '500 KRW to USD', '30 mpg to km/L', '2 KiB to byte', '4 tau']) out[t] = await line(t);
    // Convert
    await keyMode(page, 'conv'); await page.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5 && document.querySelector('.cp-row select').options.length > 3, null, { timeout: 60000 });
    const conv = (kind, from, to, v) => page.evaluate(async ([kind, from, to, v]) => {
      const c = document.getElementById('convpane'), wait = (ms) => new Promise((r) => setTimeout(r, ms)), chip = Array.from(c.querySelectorAll('.geo-chip')).find((x) => x.dataset.kind === kind), r = chip.getBoundingClientRect();
      if (!chip.classList.contains('on')) { for (const t of ['pointerdown', 'pointerup']) chip.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: r.x + 5, clientY: r.y + 5, pointerId: 1 })); chip.click(); await wait(500); }
      const [a, b] = c.querySelectorAll('.cp-row input'), [ua, ub] = c.querySelectorAll('.cp-row select'), pick = (s, u) => { s.value = Array.from(s.options).find((o) => o.value === u || o.textContent.split('  ')[0] === u).value; };
      pick(ua, from); pick(ub, to); a.value = v; b.value = ''; c.querySelector('.geo-msg').textContent = ''; a.dispatchEvent(new Event('input', { bubbles: true }));
      for (let i = 0; i < 200 && !b.value && !c.querySelector('.geo-msg').textContent; i++) await wait(50);
      return b.value + '|' + c.querySelector('.geo-msg').textContent;
    }, [kind, from, to, v]);
    for (const q of [['Currency', 'EUR', 'PLN', '5'], ['Mass', 'g', 'lb', '500'], ['Time', 's', 'min', '90'], ['Length', 'm', 'cm', '7.5']]) out[q.join(' ')] = await conv(...q);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
    await keyMode(page, 'func'); await sleep(400);
    out['ans × 2'] = await line('ans × 2');
    // the tools
    const tool = async (name, steps) => {
      await page.evaluate(() => { for (let i = 0; i < 12 && window.qalcBack(); i++); }); await sleep(500);
      await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(500);
      await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click()); await sleep(700);
      await page.evaluate((n) => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.includes(n)).click(), name); await sleep(1500);
      for (const [k, v] of steps) {
        await page.evaluate(([k, v]) => {
          const P = Array.from(document.querySelectorAll('.panel.open')).pop();
          if (k === 'tap') { Array.from(P.querySelectorAll('button')).find((b) => b.textContent.includes(v)).click(); return; }
          if (k === 'choose') { const s = Array.from(P.querySelectorAll('select')).find((x) => Array.from(x.options).some((o) => (o.textContent + ' ').startsWith(v + ' '))); s.value = Array.from(s.options).find((o) => (o.textContent + ' ').startsWith(v + ' ')).value; s.dispatchEvent(new Event('change', { bubbles: true })); return; }
          const x = Array.from(P.querySelectorAll('input')).filter((y) => y.offsetParent && y.type !== 'checkbox')[k]; x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true }));
        }, [k, v]); await sleep(500);
      }
      let was = ''; for (let i = 0; i < 40; i++) { await sleep(500); const t = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' ')); if (t === was && i > 3) break; was = t; }
      return was;
    };
    const area = await tool('Flat shapes', [['tap', 'Rectangle'], ['choose', 'm'], [0, '3'], [1, '250 cm']]), price = await tool('Unit price', [[0, '298'], [1, '500 g'], [2, '498'], [3, '1 kg']]), force = await tool('Physics formulas', [['choose', 'Equation of motion'], [0, '3'], [1, '4']]);
    out.area = (/[=≈] ?[\d.,]+ ?c?m²/.exec(area) || [area.slice(0, 300)])[0]; out.price = (/[AB] is cheaper [\d.,]+/.exec(price) || [price.slice(0, 300)])[0]; out.force = (/F = [\d.,]+ N/.exec(force) || [force.slice(-300)])[0];
    got.push(out); await ctx.close();
  }
  const [a, b] = got, same = (l) => l.filter((k) => a[k] !== b[k]).map((k) => [k, a[k], b[k]]), of = Object.keys(a);
  check('OW01', 'the field', !same(of.slice(0, 5)).length && /€/.test(a['5 PLN to EUR']), same(of.slice(0, 5)).concat([a['5 PLN to EUR']]));
  check('OW02', 'Convert', !same(of.slice(5, 10)).length && a['Length m cm 7.5'] === '750|' && /1,?500 ?cm|15 ?m/.test(a['ans × 2']), same(of.slice(5, 10)).concat([a['Length m cm 7.5'], a['ans × 2']]));
  check('OW03', 'the tools', !same(['area', 'price', 'force']).length && /75,?000 ?cm²|7\.5 ?m²/.test(a.area) && /^B is cheaper/.test(a.price) && /12/.test(a.force), same(['area', 'price', 'force']).concat([a.area, a.price, a.force]));
  check('OW--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
