// QCalc 2.1.0 (feature/split-exact; ChatGPT's fifth review of 12-13, J5-01 adopted by D-038) Splitting a bill exactly: shares in the
// smallest unit of the money that add up to the total, beside the rounded shares as before; on the page (the tool is JavaScript).
//   SE01 (J5-01) 10,000 yen for 3, in steps of 100: a row "ぴったり（1 円単位）" with "3,334円 × 1 人、3,333円 × 2 人" and "合計 10,000円";
//        the rows of before as they were (3,400円, 200円 too much, 3,300円 with one paying 100 more)
//   SE02 (J5-01) 9,000 for 3: "3,000円 × 3 人"; 7,777 for 1: "7,777円 × 1 人"; 2 for 3: "1円 × 2 人、0円 × 1 人"; 0 for 3: "0円 × 3 人"
//   SE03 (J5-01) 60 totals × people (1 to 1,000,000 yen, 1 to 13 people): the shares add up to the total, the people to the people,
//        and two shares are at most 1 yen apart
//   SE04 (J5-01) dollars (en-US): 100 for 3 is "33.34 × 1 person, 33.33 × 2 people", "adds up to 100.00"; euros (de-DE): "33,34 × 1
//        Person, 33,33 × 2 Personen"; a total of 1000.005 dollars (not in cents): no exact row, the others as before
//   SE05 (J5-01) the row tapped and "Copy the result": the shares and the total copied as one text, as shown (with the groups of digits)
//   SE06 (J5-01) German at 320 px: a share does not break inside ("3.333,33 ×" over "2 Personen"): its spaces are no-break spaces, so
//        that a line breaks only between the shares; the copied text with plain spaces
//   SE--  no page errors
// Usage: node tests/ui/test-splitexact210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await H.tool('split');
  // (the shares with no-break spaces inside: read with plain spaces, SE06 looks at them)
  const exact = (r) => { const e = r.rows.find((q) => /^ぴったり|^Exact|^Genau/.test(q.name)); return e ? Object.assign({}, e, { raw: e.value, value: e.value.replace(/\u00a0/g, ' ') }) : null; };
  const r1 = await H.fill({ total: '10000', n: '3', unit: '100' }), e1 = exact(r1);
  check('SE01', '(J5-01) 10,000 for 3: ぴったり（1 円単位） 3,334円 × 1 人、3,333円 × 2 人, 合計 10,000円; the rows of before as they were',
    !!e1 && e1.name === 'ぴったり（1 円単位）' && e1.value === '3,334円 × 1 人、3,333円 × 2 人' && e1.small === '合計 10,000円' &&
    r1.rows[0].value === '3,400円' && r1.rows[1].value === '200円' && r1.rows[2].value === '3,300円' && /100 多く払う/.test(r1.rows[2].small), r1.rows);
  const f2 = {};
  for (const [t, n] of [['9000', '3'], ['7777', '1'], ['2', '3'], ['0', '3']]) { const e = exact(await H.fill({ total: t, n, unit: '1' })); f2[t + '/' + n] = e && e.value; }
  check('SE02', '(J5-01) 9,000/3, 7,777/1, 2/3, 0/3', f2['9000/3'] === '3,000円 × 3 人' && f2['7777/1'] === '7,777円 × 1 人' && f2['2/3'] === '1円 × 2 人、0円 × 1 人' && f2['0/3'] === '0円 × 3 人', f2);
  // SE03: totals and people from a fixed sequence
  let seed = 12345;
  const rnd = (m) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % m; };
  const bad = [];
  for (let i = 0; i < 60; i++) {
    const t = [1, 7, 99, 1000, 12345, 999999, 1000000][i % 7] + (i < 7 ? 0 : rnd(1000)), n = 1 + rnd(13);
    const e = exact(await H.fill({ total: String(t), n: String(n), unit: '10' }));
    const parts = e ? e.value.split('、').map((p) => /^([\d,]+)円 × (\d+) 人$/.exec(p)) : [];
    const amt = parts.map((m) => (m ? Number(m[1].replace(/,/g, '')) : NaN)), ppl = parts.map((m) => (m ? Number(m[2]) : NaN));
    const sum = amt.reduce((s, a, j) => s + a * ppl[j], 0), cnt = ppl.reduce((s, x) => s + x, 0);
    if (!e || parts.some((m) => !m) || sum !== t || cnt !== n || Math.max(...amt) - Math.min(...amt) > 1 || e.small !== '合計 ' + t.toLocaleString('en-US') + '円') bad.push({ t, n, row: e && [e.value, e.small] });
  }
  check('SE03', '(J5-01) 60 totals × people: the shares add up to the total and the people, at most 1 yen apart', !bad.length, bad.slice(0, 4));
  // SE05: the row tapped, then "Copy the result" (the copy caught where the app hands it to Android)
  await H.fill({ total: '10000', n: '3', unit: '100' });
  const copied = await H.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    window.__copied = null; window.QalcNative = Object.assign(window.QalcNative || {}, { copy: (t) => { window.__copied = t; } });
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), row = Array.from(P.querySelectorAll('.tool-out .geo-row')).find((r) => /ぴったり/.test(r.textContent));
    if (!row) return { none: true };
    row.click(); await wait(500);
    const title = (document.querySelector('#sheet .stitle') || {}).textContent, b = document.querySelector('#sheet button.accent');
    if (b) b.click(); await wait(300);
    return { title, copied: window.__copied };
  });
  check('SE05', '(J5-01) the row tapped, "Copy the result": 3,334円 × 1 人、3,333円 × 2 人（合計 10,000円）', copied.copied === '3,334円 × 1 人、3,333円 × 2 人（合計 10,000円）' && /3,334円 × 1 人、3,333円 × 2 人/.test((copied.title || '').replace(/\u00a0/g, ' ')), copied);
  await H.ctx.close();
  // SE04
  const f4 = {};
  for (const [lang, locale, total] of [['en', 'en-US', '100'], ['de', 'de-DE', '100'], ['en', 'en-US', '1000.005']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await L.tool('split');
    const r = await L.fill({ total, n: '3' }), e = exact(r);
    f4[lang + total] = { name: e && e.name, value: e && e.value, small: e && e.small, rows: r.rows.length, msg: r.msg };
    await L.ctx.close();
  }
  check('SE04', '(J5-01) en 33.34 × 1 person, 33.33 × 2 people (adds up to 100.00); de 33,34 × 1 Person, 33,33 × 2 Personen; 1000.005: no exact row',
    f4.en100.value === '33.34 × 1 person, 33.33 × 2 people' && f4.en100.small === 'adds up to 100.00' && f4.en100.name === 'Exact, in steps of 0.01' &&
    f4.de100.value === '33,34 × 1 Person, 33,33 × 2 Personen' && f4.de100.name === 'Genau aufgeteilt, in Schritten von 0,01' &&
    f4['en1000.005'].value === null && f4['en1000.005'].rows === 3 && !f4['en1000.005'].msg, f4);
  // SE06
  {
    const L = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'auto', w: 320, h: 640, dark: true });
    await L.tool('split');
    const e = exact(await L.fill({ total: '10000', n: '3' }));
    const parts = e ? e.raw.split(', ') : [];
    const copied = await L.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      window.__copied = null; window.QalcNative = Object.assign(window.QalcNative || {}, { copy: (t) => { window.__copied = t; } });
      const P = Array.from(document.querySelectorAll('.panel.open')).pop(), row = Array.from(P.querySelectorAll('.tool-out .geo-row')).find((r) => /Genau/.test(r.textContent));
      if (!row) return null;
      row.click(); await wait(500); const b = document.querySelector('#sheet button.accent'); if (b) b.click(); await wait(300);
      return window.__copied;
    });
    check('SE06', '(J5-01) German 320 px: no plain space inside a share; copied with plain spaces',
      parts.length === 2 && parts.every((p) => !/ /.test(p) && /\u00a0×\u00a0/.test(p)) && copied === '3.333,34 × 1 Person, 3.333,33 × 2 Personen (zusammen 10.000,00)', { parts, copied });
    await L.ctx.close();
  }
  check('SE--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
