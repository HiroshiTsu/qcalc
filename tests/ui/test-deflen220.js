// QCalc 2.2.0 (ChatGPT's review of 12-20, QRF-41): a definition made on = (name := …, f(x) := …, save(…)) had no limit of length:
// "Save variable" and "Save function" refuse more than 20,000 characters (SAN-01), but := and save() went to the engine as a calculation.
// Now the page refuses a right side of more than 20,000 characters (MAX_INPUT) at once, before anything is sent, after the lines it
// uses (#n) are put in; a calculation that defines nothing has no such limit.
//   DN01 k19 := 19,999 ones: defined (k19 = that number afterwards)
//   DN02 k20 := 20,000 ones: defined
//   DN03 k21 := 20,001 ones: "定義が長すぎます（2 万文字まで）", nothing sent to the engine, no line, k21 not defined
//   DN04 myf(x) := x+x+…+1 (20,001 characters, ChatGPT's example): the same
//   DN05 save(20,001 ones, "s21"): the same
//   DN06 #n put in: a line of 10^19999 (20,000 digits), then kh := #n + 1: refused (20,000 digits and more after #n is put in)
//   DN07 a calculation of a number of 25,000 digits + 1 (no definition): worked out, no message of length
//   DN09 (12-20 11:1x) 1 + save(20,001 ones, "s22"): a save(…) inside the expression defines too (the engine gives 1 + … and defines s22):
//        refused the same
//   DN08 English: "The definition is too long (at most 20,000 characters)"
//   DN-- no page errors
// Usage: node tests/ui/test-deflen220.js http://127.0.0.1:8787/      exit code 0 only when every item passed
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  try {
    // the requests of calc that define (save( or := in them): their length
    const spy = (P) => P.page.evaluate(() => {
      window.__defs = [];
      const orig = window.QalcDev.send.bind(window.QalcDev);
      window.QalcDev.send = (m) => {
        try { const o = JSON.parse(m); if (o.cmd === 'calc' && o.store && /:=|save\(/.test(String(o.expr))) window.__defs.push(String(o.expr).length); } catch (e) { }
        return orig(m);
      };
    });
    const sent = (P) => P.page.evaluate(() => { const s = window.__defs.slice(); window.__defs.length = 0; return s; });
    const J = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP' });
    await spy(J);
    const TOO = '定義が長すぎます（2 万文字まで）';
    const ones = (n) => '1'.repeat(n);
    const ok = async (id, name, expr, k, digits) => {
      const r = await J.calc(expr), s = await sent(J);
      const v = await J.calc(k + ' − ' + ones(digits));
      check(id, name + ': msg "' + r.msg + '", sent ' + JSON.stringify(s) + ', ' + k + ' − that = ' + v.result, r.msg !== TOO && s.length === 1 && v.result === '0', { r: Object.assign({}, r, { expr: String(r.expr).slice(0, 40) }), s, v });
    };
    await ok('DN01', 'k19 := 19,999 ones', 'k19 := ' + ones(19999), 'k19', 19999);
    await ok('DN02', 'k20 := 20,000 ones', 'k20 := ' + ones(20000), 'k20', 20000);
    const refused = async (id, name, expr, k) => {
      const r = await J.calc(expr), s = await sent(J);
      const v = k ? await J.calc(k) : null;
      check(id, name + ': msg "' + r.msg + '", sent ' + JSON.stringify(s) + ', lines added ' + r.added + (k ? ', ' + k + ' = ' + v.result : ''),
        r.msg === TOO && !s.length && r.added === 0 && (!k || !/^1\.111/.test(String(v.result))), { msg: r.msg, s, added: r.added, v });
    };
    await refused('DN03', 'k21 := 20,001 ones', 'k21 := ' + ones(20001), 'k21');
    await refused('DN04', 'myf(x) := x+x+…+1 (20,001 characters)', 'myf(x) := ' + 'x+'.repeat(10000) + '1');
    await refused('DN05', 'save(20,001 ones, "s21")', 'save(' + ones(20001) + ', "s21")', 's21');
    const big = await J.calc('10^19999');
    const n = await J.page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'); return h.length ? h[h.length - 1].n : null; });
    await sent(J);
    if (big.added === 1 && n) await refused('DN06', 'kh := #' + n + ' + 1 (#' + n + ' = 10^19999)', 'kh := #' + n + ' + 1', null);
    else check('DN06', 'the line 10^19999 was not made', false, big);
    await refused('DN09', '1 + save(20,001 ones, "s22")', '1 + save(' + ones(20001) + ', "s22")', 's22');
    const c7 = await J.calc('9'.repeat(25000) + '+1');
    check('DN07', 'a number of 25,000 digits + 1: added ' + c7.added + ', msg "' + c7.msg + '", result ' + String(c7.result).slice(0, 12) + '… (' + String(c7.result || '').replace(/\D/g, '').length + ' digits)',
      c7.added === 1 && c7.msg !== TOO && /^1/.test(String(c7.result)), { added: c7.added, msg: c7.msg });
    await J.ctx.close();
    const E = await open(browser, BASE, C, { lang: 'en', locale: 'en-US' });
    await spy(E);
    const r8 = await E.calc('k21 := ' + ones(20001)), s8 = await sent(E);
    check('DN08', 'English: "' + r8.msg + '"', r8.msg === 'The definition is too long (at most 20,000 characters)' && !s8.length, { msg: r8.msg, s8 });
    await E.ctx.close();
  } catch (e) { check('DN??', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  check('DN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
  process.exitCode = C.failed === 0 && C.passed === 10 ? 0 : 1;
})();
