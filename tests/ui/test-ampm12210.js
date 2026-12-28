// (2.1.0, fix/time-ampm-twelve, B-10 C2: ChatGPT's sixth review of 12-14, the owner's choice) The tool Times: 午前12時 and 午後12時 are
// read two ways (midnight or noon); both were 12:00 (an end at 1:00 gave 13 hours). The box is marked and two choices are offered,
// "深夜 0:00" and "正午 12:00", which put the box right. "12時間" (a length) and 午前0時, 午後0時, 12時 are not asked about. On the page.
//   AP01 (C2) hours worked, start 午前12時, end 1:00, no break: "「午前12時」は、深夜 0:00 とも正午 12:00 とも読めます。どちらですか？", the
//        box of the start marked, the choices 深夜 0:00 and 正午 12:00, no rows (it was 13:00)
//   AP02 (C2) 深夜 0:00 tapped: the box 0:00, worked 1:00
//   AP03 (C2) end 午後12時 after a start 9:00: asked; 正午 12:00 tapped: the box 12:00, worked 3:00
//   AP04 (C2) 午前12時半: the choices 深夜 0:30 and 正午 12:30
//   AP05 (C2) not asked: 午前0時 (worked 1:00 to 1:00 is 1:00), 午後0時 (12:00), 12時 (12:00), and h:mm ± h:mm with 12時間 + 1:00 = 13:00
//   AP06 (C2) English: "“午前12時” is read two ways: midnight 0:00 or noon 12:00. Which one?", Midnight 0:00 / Noon 12:00
//   AP--  no page errors
// Usage: node tests/ui/test-ampm12210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const acts = (H) => H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(P.querySelectorAll('.geo-msg-acts button')).map((b) => b.textContent); });
const tap = async (H, re) => { await H.page.evaluate((re) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(P.querySelectorAll('.geo-msg-acts button')).find((x) => new RegExp(re).test(x.textContent)); if (b) b.click(); }, re); await sleep(700); return H.read(); };
const worked = (r) => ((r.rows || []).find((x) => /勤務時間|Hours worked/.test(x.name)) || {}).value;
(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
    await H.tool('time');
    const a = await H.fill({ mode: 'work', t1: '午前12時', t2: '1:00', brk: '0:00', wage: '' }), aa = await acts(H);
    check('AP01', '午前12時 → 1:00: ' + JSON.stringify([a.msg, a.bad, aa, a.rows.length]), /「午前12時」は、深夜 0:00 とも正午 12:00 とも読めます。どちらですか？/.test(a.msg) && a.bad.indexOf('t1') >= 0 && JSON.stringify(aa) === '["深夜 0:00","正午 12:00"]' && !a.rows.length, a);
    const b = await tap(H, '^深夜');
    check('AP02', '深夜 0:00 tapped: the box ' + b.boxes.t1 + ', worked ' + worked(b), b.boxes.t1 === '0:00' && worked(b) === '1:00' && !b.msg, b);
    const c = await H.fill({ mode: 'work', t1: '9:00', t2: '午後12時', brk: '0:00', wage: '' }), cc = await acts(H);
    const c2 = await tap(H, '^正午');
    check('AP03', '9:00 → 午後12時: ' + JSON.stringify([c.bad, cc]) + '; 正午 12:00 tapped: ' + c2.boxes.t2 + ', worked ' + worked(c2), c.bad.indexOf('t2') >= 0 && JSON.stringify(cc) === '["深夜 0:00","正午 12:00"]' && c2.boxes.t2 === '12:00' && worked(c2) === '3:00', { c, cc, c2 });
    await H.fill({ mode: 'work', t1: '午前12時半', t2: '1:00', brk: '0:00', wage: '' });
    const dd = await acts(H);
    check('AP04', '午前12時半: ' + JSON.stringify(dd), JSON.stringify(dd) === '["深夜 0:30","正午 12:30"]', dd);
    const e1 = await H.fill({ mode: 'work', t1: '午前0時', t2: '1:00', brk: '0:00', wage: '' }), e2 = await H.fill({ mode: 'work', t1: '午後0時', t2: '13:00', brk: '0:00', wage: '' }), e3 = await H.fill({ mode: 'work', t1: '12時', t2: '13:00', brk: '0:00', wage: '' });
    const e4 = await H.fill({ mode: 'add', t1: '12時間', t2: '1:00', op: 'plus' });
    check('AP05', 'not asked: 午前0時 ' + worked(e1) + ', 午後0時 ' + worked(e2) + ', 12時 ' + worked(e3) + ', 12時間 + 1:00 = ' + (e4.rows[0] || {}).value,
      worked(e1) === '1:00' && worked(e2) === '1:00' && worked(e3) === '1:00' && (e4.rows[0] || {}).value === '13:00' && !e1.msg && !e2.msg && !e3.msg && !e4.msg, { e1, e2, e3, e4 });
    await H.ctx.close();
  }
  {
    const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US', numfmt: 'auto' });
    await H.tool('time');
    const a = await H.fill({ mode: 'work', t1: '午前12時', t2: '1:00', brk: '0:00', wage: '' }), aa = await acts(H);
    check('AP06', 'English: ' + JSON.stringify([a.msg, aa]), /“午前12時” is read two ways: midnight 0:00 or noon 12:00\. Which one\?/.test(a.msg) && JSON.stringify(aa) === '["Midnight 0:00","Noon 12:00"]', a);
    await H.ctx.close();
  }
  check('AP--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exit(2); });
