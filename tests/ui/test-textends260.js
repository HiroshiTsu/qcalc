// (2.6.0, D-272) what was typed, reached and brought back with fewer touches:
// I1: 1.234 pasted where the decimal sign is ",": not guessed, two buttons write 1234 or 1,234, ↶ has the text as it was pasted.
// I2: ⇤ and ⇥ put the caret at the start and the end of a long number with one touch, and are no step of ↶.
// I4: ↶ held shows what the field held before; the one chosen is there, ↷ goes on again.
// BASE=http://127.0.0.1:8765/ node tests/ui/test-textends260.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open: openPage } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const BASE = ARGS.base(8765), C = counter('TE');
let n = 0, bad = 0;
const ok = (c, name, got) => { n++; if (!c) bad++; C.check('TE' + String(n).padStart(2, '0'), name, !!c, c ? '' : JSON.stringify(got)); };
(async () => {
  const b = await chromium.launch();
  let T = null;
  const open = async (o) => { const H = await openPage(b, BASE, C, Object.assign({ w: 360, h: 740 }, o)); await sleep(700); T = taps(H); return H.page; };
  const val = (p) => p.evaluate(() => document.querySelector('#expr').value);
  const at = (p) => p.evaluate(() => document.querySelector('#expr').selectionStart);
  const put = async (p, v, s) => { await p.evaluate(([v, s]) => { const e = document.querySelector('#expr'); e.focus(); e.value = v; e.setSelectionRange(s, s); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [v, s]); await p.waitForTimeout(250); };
  const end = (p, d) => p.locator('.numend[data-d="' + d + '"]');
  const sees = (p, d) => end(p, d).evaluate((x) => !x.hidden && getComputedStyle(x).visibility !== 'hidden' && x.getBoundingClientRect().width > 0).catch(() => false);
  const clip = (p, t) => p.evaluate((t) => { const d = new DataTransfer(); d.setData('text/plain', t); document.querySelector('#expr').dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, t);

  let p = await open({});
  // I2
  await put(p, '12+345678', 9);
  ok(await sees(p, -1), 'I2 ⇤ is there at the end of 345678');
  if (await sees(p, -1)) {
    await end(p, -1).tap(); await p.waitForTimeout(200);
    ok(await at(p) === 3, 'I2 one touch: before the 3', await at(p));
    ok(await sees(p, 1), 'I2 ⇥ is there');
    if (await sees(p, 1)) { await end(p, 1).tap(); await p.waitForTimeout(200); }
    ok(await at(p) === 9, 'I2 and back after the 8', await at(p));
    await put(p, '1,234.5678+1', 5);
    await end(p, -1).tap(); await p.waitForTimeout(150);
    ok(await at(p) === 0, 'I2 the groups and the decimals are one number', await at(p));
    await p.locator('.numend[data-d="1"]').evaluate((x) => x.click()); await p.waitForTimeout(150);
    ok(await at(p) === 10, 'I2 its end', await at(p));
    ok(await val(p) === '1,234.5678+1', 'I2 nothing written', await val(p));
  }
  await put(p, '12+34', 5);
  ok(!await sees(p, -1), 'I2 not for two figures');
  await put(p, '123456+', 7);
  ok(!await sees(p, -1), 'I2 not after a sign');
  // I4
  await T.key('AC');
  await p.evaluate(() => QC.steps.begin(true));
  for (const k of ['1', '2', '+', '3', '4']) await T.key(k, 250);
  const hold = async () => { const r = await p.locator('#undo').boundingBox(), cdp = await p.context().newCDPSession(p); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width / 2, y: r.y + r.height / 2 }] }); await sleep(650); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(350); };
  await hold();
  const rows = await p.locator('#sheet button.step-to').allTextContents();
  ok(rows[0] === '12+3' && rows[1] === '12+', 'I4 what was there before, the newest first', rows);
  ok(await val(p) === '12+34', 'I4 the touch that held is no step', await val(p));
  if (rows.length > 1) {
    await p.locator('#sheet button.step-to').nth(1).tap(); await p.waitForTimeout(400);
    ok(await val(p) === '12+', 'I4 the one chosen', await val(p));
    await p.locator('#redo').tap(); await p.waitForTimeout(200);
    ok(await val(p) === '12+3', 'I4 ↷ goes on', await val(p));
    await p.locator('#redo').tap(); await p.waitForTimeout(200);
    ok(await val(p) === '12+34', 'I4 ↷ to the last', await val(p));
    await p.locator('#undo').tap(); await p.waitForTimeout(200);
    ok(await val(p) === '12+3', 'I4 a short touch is one step as before', await val(p));
  }
  await p.context().close();

  // the textbook input
  p = await open({ settings: { natural: true, textbook: true } });
  await T.key('AC');
  await T.keys('12+345678'.split(''));
  await p.waitForTimeout(500);
  if (await val(p) === '12+345678') {
    ok(await sees(p, -1), 'I2 textbook ⇤');
    if (await sees(p, -1)) {
      await end(p, -1).tap(); await p.waitForTimeout(200);
      await T.key('9'); await p.waitForTimeout(400);
      ok(await val(p) === '12+9345678', 'I2 textbook: typed at the start of the number', await val(p));
    }
  } else ok(false, 'textbook typed', await val(p));
  await p.context().close();

  // I1
  p = await open({ lang: 'de', numfmt: 'comma' });
  const two = () => p.evaluate(() => [...document.querySelectorAll('#suggest button')].filter((x) => x.getBoundingClientRect().width).map((x) => x.textContent));
  for (const [i, want] of [[0, '1234'], [1, '1,234']]) {
    await put(p, '', 0); await p.evaluate(() => QC.steps.begin(true));
    await clip(p, '1.234'); await p.waitForTimeout(400);
    ok(await val(p) === '1.234', 'I1 as it was pasted', await val(p));
    const l = await two();
    ok(l.length >= 2 && l[0].includes('1234') && l[1].includes('1,234'), 'I1 the two readings', l);
    if (l.length < 2) break;
    await p.locator('#suggest button').nth(i).tap(); await p.waitForTimeout(400);
    ok(await val(p) === want, 'I1 chosen', [await val(p), want]);
    await p.locator('#undo').tap(); await p.waitForTimeout(300);
    ok(await val(p) === '1.234', 'I1 ↶: the text as it was', await val(p));
  }
  for (const t of ['1.234,5', '1.234.567', '1,234', '0.234', '1.2345', '[1.234 2]']) {
    await put(p, '', 0); await clip(p, t); await p.waitForTimeout(300);
    ok(!(await two()).some((x) => /Tausender/.test(x)), 'I1 not asked: ' + t, await two());
  }
  await p.context().close();
  p = await open({});
  await put(p, '', 0); await clip(p, '1.234'); await p.waitForTimeout(300);
  ok(!(await p.evaluate(() => [...document.querySelectorAll('#suggest button')].map((x) => x.textContent))).some((x) => /thousands/.test(x)), 'I1 not where the decimal sign is "."');
  C.check('TE--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
