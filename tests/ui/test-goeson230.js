// QCalc 2.3.0 (NG-374): what goes on from the answer after =, given as one piece (a phone's keyboard, the voice): GO01 "to m", "mod 3" with a space after ans, "× 2" as before   GO02 to := 3 and mod := 2 are no
//   ans…: refused as the words they are, and no variable "ansto" is made
// Usage: node tests/ui/test-goeson230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail))); };
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, { errors: [] }, { lang: 'en', numfmt: 'dot', w: 411, h: 891, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
  const go = async (first, piece) => {
    await p.locator('#expr').fill(''); await p.locator('#expr').pressSequentially(first); await p.locator('#expr').press('Enter');
    await p.waitForFunction(() => document.querySelector('.entry.kept') && /^[=≈]/.test(document.getElementById('preview').textContent.trim()), null, { timeout: 20000 }); await sleep(400);
    await p.locator('#expr').focus(); await p.keyboard.insertText(piece); await sleep(400);
    const field = await p.locator('#expr').inputValue(); await enter(p, { after: 900 });
    return [field, await p.evaluate(() => (document.querySelector('.entry.kept') ? document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim() : ''))];
  };
  const a = [await go('5 km', 'to m'), await go('17', 'mod 5'), await go('6', '×2')];
  check('GO01', 'goes on from ans', /^ans to m$/.test(a[0][0]) && /5,?000 m/.test(a[0][1]) && a[1][0] === 'ans mod 5' && a[1][1] === '= 2' && /^ans ?×2$/.test(a[2][0]) && a[2][1] === '= 12', a);
  const b = [await go('7', 'to := 3'), await go('7', 'mod := 2')], names = await p.evaluate(() => document.getElementById('varsbtn').textContent);
  check('GO02', 'a definition is no ans…', b.every((x) => !/^ans/.test(x[0])), [b, names]);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
