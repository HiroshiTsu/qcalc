// QCalc 2.0.0 (the review of 12-07 14:38, item 5): the tools of IT give no infinite value and no NaN as an answer
//   NF01 numbers too large refused with the reason (1e309 in a field with or without a unit; qty() as numIn())
//   NF02 a result that would be infinite or not a number: an error with the reason, never "Infinity" or "NaN" (RPN 1 ÷ 0, z with α = 0,
//        Euler and gradient descent that grow without bound, line utilization, dBm, the baud rate of 0, the clock of 0, Erlang's wait)
//   NF03 the modes about IEEE 754 still show ∞ and NaN; an availability of 100 % says "停止なし" (was "Infinity ナイン"); the examples
//        still give their answers; no page errors
// Usage: node test-nonfinite200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const BAD = /(^|[^A-Za-z])-?(Infinity|NaN)(?![A-Za-z])/;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  const { page } = H;
  const run = async (tool, mode, v) => {
    await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300);
    await page.evaluate((id) => window.QalcLearn.it(id), tool);
    await page.waitForSelector('.panel.open .it-tool .it-form:not([hidden])', { timeout: 20000 }); await sleep(700);
    await H.mode(mode);
    const s = await H.set(v);
    const all = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelector('.it-form:not([hidden])').textContent; });
    return { err: s.err || '', bad: BAD.test(JSON.stringify(s)) || BAD.test(all), ans: s.ans || '', all };
  };
  const pcm = async (v) => {
    await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300);
    await page.evaluate(() => window.QalcLearn.it('pcm')); await sleep(1200);
    return page.evaluate(async (v) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ins = p.querySelectorAll('input'), map = { f: 0, n: 1, ch: 2, t: 3, fm: 4 };
      for (const k of Object.keys(v)) { const i = ins[map[k]]; i.value = v[k]; i.dispatchEvent(new Event('input', { bubbles: true })); }
      await new Promise((r) => setTimeout(r, 1500));
      return p.querySelector('.panel-body').textContent;
    }, v);
  };
  const big = [['prob', 'z', { m: '1e309' }, 'x̄：大きすぎます'], ['linalg', 'euler', { y0: '1e309' }, 'y₀：大きすぎます'], ['ml', 'gd', { x0: '1e309' }, 'x₀：大きすぎます'],
    ['sysperf', 'util', { size: '1e309', cnt: '100/s', speed: '1 Mbps' }, '大きすぎます：1e309'], ['sysperf', 'erl', { a: '10', c: '12', tgt: '1 %', ts: '1e308 min' }, '大きすぎます：1e308 min']];
  const r1 = [];
  for (const [t, m, v, want] of big) { const r = await run(t, m, v); r1.push([t + '/' + m, r.err === want && !r.bad, r.err]); }
  const p1 = await pcm({ f: '1e309' }), p2 = await pcm({ f: '44.1 kHz', fm: '1e309' });
  check('NF01', 'too large refused with the reason (numIn, qty)', r1.every((x) => x[1]) && /大きすぎます：1e309/.test(p1) && /大きすぎます：1e309/.test(p2) && !BAD.test(p1 + p2), [r1, p1.slice(0, 200), p2.slice(0, 200)]);
  const NONE = 'この値では答えが数になりません（無限大か、数でない値になります。0 で割る、途中で大きくなりすぎる など）。値を確かめてください。';
  const cases = [['syntax', 'rpn', { x: '1 0 /', dir: 'post' }, '0 では割れません：1 ÷ 0'], ['syntax', 'rpn', { x: '(2 + 3) / (1 - 1)', dir: 'in' }, '0 では割れません：5 ÷ 0'],
    ['prob', 'z', { m: '52.1', mu: '50', s: '6', n: '36', a: '0', mu1: '53' }, 'α：0 より大きく 1 より小さい値にしてください'],
    ['linalg', 'euler', { f: 'y^2', x0: '0', y0: '1e200', h: '1', xe: '3', ex: '' }, NONE], ['ml', 'gd', { f: 'x^2', x0: '1e10', eta: '1e300', n: '20' }, NONE],
    ['sysperf', 'util', { size: '1e300', cnt: '1e300/s', speed: '1 Mbps' }, NONE], ['emb', 'db', { x: '4000 dBm', kind: 'p', g: '' }, '値：−300〜300 dB にしてください'],
    ['emb', 'db', { x: '20 dBm', kind: 'p', g: '+400' }, '1 段目：−300〜300 dB にしてください'], ['emb', 'baud', { f: '16 MHz', b: '0' }, 'ボーレート：1 以上にしてください'],
    ['emb', 'baud', { f: '0 MHz', b: '9600' }, 'クロック：0 より大きくしてください']];
  const r2 = [];
  for (const [t, m, v, want] of cases) { const r = await run(t, m, v); r2.push([t + '/' + m, r.err === want && !r.bad, r.err]); }
  check('NF02', 'no Infinity or NaN: errors with the reason', r2.every((x) => x[1]), r2);
  const ie = await run('numrep', 'ieee', { x: 'inf', f: 'single' }), na = await run('numrep', 'ieee', { x: 'nan', f: 'single' });
  const sla = await run('prac', 'sla', { a: '100 %', parts: '' });
  const ok1 = await run('prob', 'z', { m: '52.1', mu: '50', s: '6', n: '36', a: '0.05', mu1: '53' }), ok2 = await run('emb', 'baud', { f: '16 MHz', b: '115200', os: '16', fr: 'int' });
  check('NF03', 'IEEE 754 still shows ∞ and NaN; 100 % availability: 停止なし; the examples answer; no page errors', !ie.err && /\+∞/.test(ie.all) && !na.err && /NaN/.test(na.all) && !sla.err && !sla.bad && /停止なし/.test(sla.all)
    && !ok1.err && /棄却/.test(ok1.ans) && !ok2.err && /誤差/.test(ok2.ans) && C.errors.length === 0, [ie.err, na.err, sla.ans, ok1.ans, ok2.ans, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
