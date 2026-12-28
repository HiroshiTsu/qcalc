// QCalc 2.3.1 (fix/leftover-3-231): what was left "for the next version", on the page (what is typed is in tests/reading/leftover-231.cjs).
//   LF01 an exact answer of a tool has no ≈: the expected value of a die is 3.5 (it was ≈ 3.5), counts divided by their total 1.12; probabilities that are no such numbers stay ≈
//   LF02 the eigenvalues that are whole numbers or fractions are those (λ = 3, 1; it was ≈ 2.0000 for some 3 × 3), the others stay ≈
//   AN01 arcsin(0.5) + 30° (AN-1): what the engine read is shown as it was typed while it is typed, with no function of the engine's own; 60 after =, and in the line kept
//   LF-- no page errors
// Usage: node tests/ui/test-leftover231.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check, flat = (t) => String(t).replace(/[\s\u2009\u202f\u00a0]/g, '');
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C), { page } = H;
  await H.openTool('prob'); await H.mode('exp');
  const E = []; for (const x of ['1 1/6\n2 1/6\n3 1/6\n4 1/6\n5 1/6\n6 1/6', '0 12\n1 25\n2 8\n3 5', '0 0.5\n100 0.3\n1000 0.15\n10000 0.05', '1 1/3\n2 1/7']) E.push(flat((await H.set({ x })).ansV));
  check('LF01', 'a die 3.5, counts 1.12, the lottery 680: no ≈; 1/3 and 1/7 as they are', E[0] === 'E[X]=3.5' && E[1] === 'E[X]=1.12' && E[2] === 'E[X]=680' && /^E\[X\](?:=1\.3$|=13\/10)/.test(E[3]), E);
  await page.evaluate(() => window.qalcBack()); await sleep(500);
  await H.openTool('linalg'); await H.mode('eig');
  const L = []; for (const M of ['2 1\n1 2', '2 0 0\n0 3 4\n0 4 9', '1/2 0\n0 1/3', '2 1\n1 3']) L.push(flat((await H.set({ m: M })).ansV));
  check('LF02', 'λ = 3, 1; 11, 2, 1; 1/2, 1/3; (5 ± √5)/2 stays ≈', L[0] === 'λ=3,1' && L[1].replace('λ=', '').split(',').sort().join() === '1,11,2' && L[2] === 'λ=1/2,1/3' && /^λ=?≈3\.6180339\d+,≈1\.3819660\d+$/.test(L[3]), L);
  await page.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); }); await sleep(600);
  const typed = async (t) => { await page.evaluate((t) => { const e = document.querySelector('#expr'); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(1500); return page.evaluate(() => (document.querySelector('.parsed-row') || {}).innerText || ''); };
  const R = [await typed('arcsin(0.5) + 30°'), await typed('sin(arcsin(0.5) + 30°)')];
  check('AN01', 'the line of what was read has no radtodef', R.every((t) => !/radtodef/.test(t)) && /30/.test(R[0]), R);
  check('LF--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await browser.close();
  console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.message).slice(0, 300)); process.exit(1); });
