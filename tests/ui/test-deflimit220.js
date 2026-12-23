// QCalc 2.2.0 (fix/san01-definitions, SAN-01, D-060【２】): a definition had no time limit: a function of 20,000 x (xxx…x) took
// 7.9 s on a computer and 42 s under qemu to define, the engine answering nothing else meanwhile. The page now sends a time limit
// with each definition (10 s) and the engine stops one past it (+3 s), saying so; a definition longer than 20,000 characters (the
// page's MAX_INPUT) is refused at once.
//   DL01 "Save function" sends define_func with timeout 10000
//   DL02 a function of x + 19,998 ẋ (20 s on a computer to define; with an x since 2.2.1: one without x, y or z is refused, NG-354), sent with a limit of 1 s by the test: "定義に時間がかかりすぎたため
//        中止しました（保存していません）" within 1 + 3 s (and a margin), and it is not in the list (not saved)
//   DL03 then, on the new engine, f2 = x^2 is saved ("保存しました"), and f2(3) = 9
//   DL04 a variable of 20,001 characters: "定義が長すぎます（2 万文字まで）" at once (1 s)
//   DL05 English: "The definition is too long (at most 20,000 characters)"
//   DL06 German (the text of i18n-de.js): "Die Definition ist zu lang (höchstens 20.000 Zeichen)"
//   DL-- no page errors
// Usage: node tests/ui/test-deflimit220.js http://127.0.0.1:8787/      exit code 0 only when every item passed
// (the test server's engine must be one with the fix: tests/phase1/engine-defs.py)
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const C = counter(), check = C.check;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  try {
    const spy = (P) => P.page.evaluate(() => {
      window.__sent = [];
      const orig = window.QalcDev.send.bind(window.QalcDev);
      // (the time limit the page sent is recorded; then, for the test of the reply, made 1 s, so that the engine stops the definition
      // on any computer: the page's 10 s could be enough for a fast one)
      window.QalcDev.send = (m) => {
        try {
          const o = JSON.parse(m);
          if (/^define_/.test(o.cmd)) { window.__sent.push({ cmd: o.cmd, timeout: o.timeout, len: String(o.expr || o.value || '').length }); if (window.__short) { o.timeout = 1000; m = JSON.stringify(o); } }
        } catch (e) { }
        return orig(m);
      };
    });
    const openDefs = (P) => P.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); }
      document.getElementById('btn-menu').click(); await wait(500);
      const b = Array.from(document.querySelectorAll('#drawer button, #drawer a, #drawer [role="button"]')).find((x) => /📚/.test(x.textContent));
      b.click(); await wait(900);
      return !!document.querySelector('.panel.open .dv-list');
    });
    // fill a field of the panel (0: the variable's name, 1: its value, 2: the function's name, 3: its expression), tap a button, and
    // wait for a new toast; [toast, seconds]
    const save = (P, vals, button, limit) => P.page.evaluate(async ([vals, button, limit]) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const Pn = Array.from(document.querySelectorAll('.panel.open')).pop();
      const ins = Pn.querySelectorAll('input');
      for (const [i, v] of Object.entries(vals)) { ins[i].value = v; ins[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }
      const t = document.getElementById('toast');
      t.textContent = ''; t.classList.remove('show');
      const b = Array.from(Pn.querySelectorAll('button')).find((x) => x.textContent.trim() === button);
      const t0 = performance.now();
      b.click();
      while (performance.now() - t0 < limit * 1000) { await wait(100); if (t.textContent.trim()) break; }
      return [t.textContent.trim(), (performance.now() - t0) / 1000];
    }, [vals, button, limit]);
    const listed = (P) => P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .dv-name')).map((x) => x.textContent.trim()));
    // DL01–DL04 (Japanese)
    const J = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', store: { 'lists.tab': 'defs' } });
    await spy(J);
    const opened = await openDefs(J);
    // (ẋ, U+1E8B, 3 bytes: 20,000 of them took 20 s on a computer, 20,000 x 7.9 s; sent with a limit of 1 s, see spy)
    await J.page.evaluate(() => { window.__short = true; });
    const [m2, s2] = await save(J, { 2: 'f20k', 3: 'x+' + '\u1e8b'.repeat(19998) }, '関数を保存', 40);
    await J.page.evaluate(() => { window.__short = false; });
    const sent = await J.page.evaluate(() => window.__sent.slice());
    check('DL01', 'define_func sent with ' + JSON.stringify(sent[0] || null), opened && sent.length === 1 && sent[0].cmd === 'define_func' && sent[0].timeout === 10000 && sent[0].len === 20000, sent);
    await sleep(800);
    const names2 = await listed(J);
    check('DL02', 'x + 19,998 ẋ: "' + m2 + '" in ' + s2.toFixed(1) + ' s; listed ' + JSON.stringify(names2),
      m2 === '定義に時間がかかりすぎたため中止しました（保存していません）' && s2 < 1 + 3 + 4 && !names2.some((n) => /f20k/.test(n)), { m2, s2, names2 });
    const [m3, s3] = await save(J, { 2: 'f2', 3: 'x^2' }, '関数を保存', 60);
    await sleep(800);
    const names3 = await listed(J);
    const c3 = await J.calc('f2(3)');
    check('DL03', 'f2 = x^2: "' + m3 + '" (' + s3.toFixed(1) + ' s), listed ' + JSON.stringify(names3) + '; f2(3) = ' + c3.result,
      m3 === '保存しました' && names3.some((n) => /^f2\b/.test(n)) && c3.result === '9', { m3, names3, c3 });
    await openDefs(J);
    const [m4, s4] = await save(J, { 0: 'vlong', 1: '1' + '+1'.repeat(10000) }, '変数を保存', 20);
    check('DL04', 'a value of 20,001 characters: "' + m4 + '" in ' + s4.toFixed(1) + ' s', m4 === '定義が長すぎます（2 万文字まで）' && s4 < 1.5, { m4, s4 });
    await J.ctx.close();
    // DL05 (English)
    const E = await open(browser, BASE, C, { lang: 'en', locale: 'en-US', store: { 'lists.tab': 'defs' } });
    await openDefs(E);
    const [m5] = await save(E, { 2: 'g', 3: 'x'.repeat(20001) }, 'Save function', 20);
    check('DL05', 'en, 20,001 x: "' + m5 + '"', m5 === 'The definition is too long (at most 20,000 characters)', m5);
    await E.ctx.close();
    // DL06 (German: the text of the language file)
    const D = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', store: { 'lists.tab': 'defs' } });
    await openDefs(D);
    const btn = await D.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button.btn.primary')).map((b) => b.textContent.trim()));
    const [m6] = await save(D, { 2: 'g', 3: 'x'.repeat(20001) }, btn[1], 20);
    check('DL06', 'de, 20,001 x: "' + m6 + '"', m6 === 'Die Definition ist zu lang (höchstens 20.000 Zeichen)', { m6, btn });
    await D.ctx.close();
  } catch (e) { check('DL??', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  check('DL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done && C.done();
  process.exitCode = C.failed === 0 && C.passed === 7 ? 0 : 1;
  console.log(JSON.stringify({ passed: C.passed, failed: C.failed }));
})();
