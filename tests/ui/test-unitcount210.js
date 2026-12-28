// (2.1.0, fix/unit-count-format, B-10 R6-15: ChatGPT's sixth review of 12-14) The unit price tool: an amount without a unit is a count
// of pieces only when it is one number in the number format (spaces only between groups of three digits) with at most one word of
// pieces after it; "2個3個" and "2 3" were read as 23 (every word of pieces and every space taken out), now the box of A is marked with
// how to write it. On the page, with the engine (the weights and volumes).
//   UC01 (R6-15) A 100円 for "2個3個", B 100円 for 4個: A's box marked, "A の量は 500 g、1 L、6（個）のように書いてください", no rows
//        (it was A per piece 100 / 23)
//   UC02 (R6-15) "2 3": the same
//   UC03 (R6-15) "2個": 50.0 per piece; "1 000": 0.10 per piece (100 / 1000); "1,000" (a decimal point): the same; "1 0000": marked
//   UC04 (R6-15) a count with the word of pieces of each language, 600 for 6: 100 per piece (de 6 Stück, es 6 piezas, fr 6 pièces,
//        id 6 buah, it 6 pezzi, ko 6개, pt-BR 6 peças, zh-TW 6 個, en 6 pcs); "6 buah" was not read (refused)
//   UC05 (R6-15) the weights and the volumes as before: 298 for 500 g / 498 for 1 kg, 158 for 1 L / 98 for 500 mL
//   UC--  no page errors
// Usage: node tests/ui/test-unitcount210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const LOC = { ja: 'ja-JP', en: 'en-US', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', id: 'id-ID', it: 'it-IT', ko: 'ko-KR', 'pt-BR': 'pt-BR', 'zh-TW': 'zh-TW' };
(async () => {
  const browser = await chromium.launch();
  const fill = async (H, v) => { await H.fill(v); await sleep(1800); return H.read(); };
  {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
    await H.tool('unitprice');
    const a = await fill(H, { p1: '100', q1: '2個3個', p2: '100', q2: '4個' });
    check('UC01', '「2個3個」: ' + JSON.stringify([a.msg, a.bad, a.rows.length]), a.bad.indexOf('q1') >= 0 && /A の量は 500 g、1 L、6（個）のように書いてください/.test(a.msg) && !a.rows.length, a);
    const b = await fill(H, { p1: '100', q1: '2 3', p2: '100', q2: '4個' });
    check('UC02', '「2 3」: ' + JSON.stringify([b.msg, b.bad, b.rows.length]), b.bad.indexOf('q1') >= 0 && /A の量は/.test(b.msg) && !b.rows.length, b);
    const row = (r) => (r.rows.find((x) => /^A の単価/.test(x.name)) || {}).value;
    const c1 = await fill(H, { p1: '100', q1: '2個', p2: '100', q2: '4個' }), c2 = await fill(H, { p1: '100', q1: '1 000', p2: '100', q2: '4個' }), c3 = await fill(H, { p1: '100', q1: '1,000', p2: '100', q2: '4個' }), c4 = await fill(H, { p1: '100', q1: '1 0000', p2: '100', q2: '4個' });
    check('UC03', '2個 ' + row(c1) + ', 1 000 ' + row(c2) + ', 1,000 ' + row(c3) + ', 1 0000 ' + JSON.stringify(c4.bad), row(c1) === '50.0' && row(c2) === '0.10' && row(c3) === '0.10' && c4.bad.indexOf('q1') >= 0 && !c4.rows.length, { c1, c2, c3, c4 });
    const w = await fill(H, { p1: '298', q1: '500 g', p2: '498', q2: '1 kg' }), l = await fill(H, { p1: '158', q1: '1 L', p2: '98', q2: '500 mL' });
    check('UC05', 'weights ' + JSON.stringify(w.rows.map((x) => x.value)) + ', volumes ' + JSON.stringify(l.rows.map((x) => x.value)),
      w.rows.length === 3 && /^B が安い/.test(w.rows[0].name) && w.rows[1].value === '59.6' && w.rows[2].value === '49.8' && l.rows.length === 3 && l.rows[1].value === '15.8' && l.rows[2].value === '19.6', { w, l });
    await H.ctx.close();
  }
  {
    const got = {}, bad = [];
    for (const [lang, q] of [['de', '6 Stück'], ['es', '6 piezas'], ['fr', '6 pièces'], ['id', '6 buah'], ['it', '6 pezzi'], ['ko', '6개'], ['pt-BR', '6 peças'], ['zh-TW', '6 個'], ['en', '6 pcs']]) {
      const H = await open(browser, BASE, C, { lang, locale: LOC[lang], numfmt: 'auto' });
      await H.tool('unitprice');
      const r = await fill(H, { p1: '600', q1: q, p2: '600', q2: '3' });
      got[lang] = { bad: r.bad, rows: r.rows.map((x) => x.value), msg: r.msg };
      if (r.bad.length || r.rows.length !== 3 || !/^100\b|^100[.,]0/.test(r.rows[1].value)) bad.push(lang);
      await H.ctx.close();
    }
    check('UC04', 'a count with the word of pieces of each language: ' + (bad.length ? 'not read: ' + bad.join(', ') : 'all read as 6'), !bad.length, got);
  }
  check('UC--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exit(2); });
