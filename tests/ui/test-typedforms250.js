// QCalc 2.5.0 (feature/tools-250, T-5, D-244 no. 12): a word no tool is found for (BMI, 電気代, 偏差値) shows calculations that can be typed.
//   TF01 in each of the 10 languages: the words of that language find their example, in that language
//   TF02 a tap: the expression is in the input field, Tools is closed, nothing worked out or added to the history; ↶ brings back what was typed
//   TF03 a price is left to be typed (□): the number typed next goes there; every other example gives an answer as it is
//   TF04 a word with a tool shows the tool, not the examples; a word of nothing the message of before; a word inside another is not one (submission)
//   TF-- no page errors
// Run: node tests/ui/test-typedforms250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787), C = counter();
const WORDS = { en: { bmi: 'BMI', elec: 'electricity bill', tscore: 't-score', ideal: 'ideal weight', speed: 'average speed', fuel: 'fuel cost', burn: 'calories burned', steps: 'steps', paint: 'paint', gpa: 'GPA' },
  ja: { bmi: 'BMI 計算', elec: '電気代の計算', tscore: '偏差値', ideal: '標準体重', speed: '平均の速さ', fuel: 'ガソリン代', burn: '消費カロリー', steps: '歩数', paint: 'ペンキ', gpa: 'GPA' },
  de: { bmi: 'BMI', elec: 'Stromkosten', fuel: 'Spritkosten' }, es: { bmi: 'IMC', elec: 'recibo de la luz', speed: 'velocidad media' }, fr: { bmi: 'IMC', elec: 'électricité', paint: 'peinture' },
  id: { bmi: 'BMI', elec: 'listrik', fuel: 'bensin' }, it: { bmi: 'IMC', elec: 'bolletta', fuel: 'benzina' }, ko: { bmi: 'BMI', elec: '전기 요금', steps: '걸음 수' }, 'pt-BR': { bmi: 'IMC', elec: 'conta de luz', fuel: 'combustível' }, 'zh-TW': { bmi: 'BMI', elec: '電費', tscore: '偏差值' } };
const VALUE = { bmi: /20\.76/, tscore: /60/, ideal: /63\.58/, speed: /80/, burn: /90/, steps: /5\.6/, paint: /13\.3/, gpa: /3\.4/ };
(async () => {
  const browser = await chromium.launch(), bad = { TF01: [], TF02: [], TF03: [], TF04: [] };
  const look = (H, q) => H.page.evaluate(async (q) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    if (!document.querySelector('.panel.open input.search')) { window.qalcOpen('tools'); await wait(600); }
    const s = document.querySelector('.panel.open input.search'); s.value = q; s.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(80);
    return { forms: Array.from(document.querySelectorAll('.tool-found [data-form]')).map((x) => [x.dataset.form, x.innerText.replace(/\s+/g, ' ')]), tools: document.querySelectorAll('.tool-found .tool-row').length, text: document.querySelector('.tool-found').innerText };
  }, q);
  const field = (H) => H.page.evaluate(() => ({ v: document.getElementById('expr').value, at: document.getElementById('expr').selectionStart, panels: document.querySelectorAll('.panel.open').length, lines: document.querySelectorAll('#history .h-item').length }));
  const tap = async (H, id) => { await H.page.evaluate((id) => document.querySelector('.tool-found [data-form="' + id + '"]').click(), id); await sleep(700); };
  const seen = {};
  for (const [lang, ws] of Object.entries(WORDS)) {
    const H = await open(browser, BASE, C, { lang, locale: lang, numfmt: 'auto' });
    for (const [id, w] of Object.entries(ws)) {
      const r = await look(H, w), f = r.forms.find((x) => x[0] === id);
      if (!f) { bad.TF01.push([lang, w, r.text.slice(0, 80)]); continue; }
      (seen[id] = seen[id] || {})[lang] = f[1];
      if (lang !== 'en' && seen[id].en === f[1]) bad.TF01.push([lang, w, 'in English', f[1]]);
      const wide = await H.wide(); if (wide.sw > wide.W) bad.TF01.push([lang, w, wide]);
    }
    if (lang === 'de') { const r = await look(H, 'BMI'); if (!/1,70\^2/.test(r.text)) bad.TF01.push(['de', 'the decimal comma', r.text]); }
    if (lang === 'en') {
      await H.page.evaluate(() => { while (document.querySelector('.panel.open')) { window.qalcBack(); return; } }); await sleep(400);
      await H.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '7+8'; x.setSelectionRange(3, 3); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300);
      const n0 = (await field(H)).lines;
      await look(H, 'BMI'); await tap(H, 'bmi'); const a = await field(H);
      await H.page.evaluate(() => { const b = document.querySelector('.step[aria-label="Undo"]'); b.click(); }); await sleep(400);
      const b = await field(H);
      if (!(/60 ?\/ ?1\.70\^2/.test(a.v) && a.panels === 0 && a.lines === n0 && b.v === '7+8')) bad.TF02.push([a, b]);
      for (const id of Object.keys(ws).filter((x) => (seen[x] || {}).en)) {
        await look(H, ws[id]); await tap(H, id); const f = await field(H), price = !VALUE[id];
        if (price) { if (!/× ?$/.test(f.v) || f.at !== f.v.length) bad.TF03.push([id, f]); }
        const q = await H.calc(price ? f.v + '2' : f.v);
        if (!q.added || !(VALUE[id] || (id === 'elec' ? /7\.2/ : /20/)).test(q.shown)) bad.TF03.push([id, f.v, q]);
      }
      const T = await look(H, 'loan'), N = await look(H, 'qwertyuiop'), S = await look(H, 'submission');
      if (!(T.tools > 0 && !T.forms.length && !N.forms.length && /No tool was found/.test(N.text) && !S.forms.length)) bad.TF04.push([T, N, S]); // text-ok: this page is opened in English
    }
    await H.ctx.close();
  }
  // the textbook input: the price typed after the ×
  const M = await open(browser, BASE, C, { lang: 'en', store: { settings: { natural: true, textbook: true, auto_rates: false, numfmt: 'dot' } } });
  await look(M, 'electricity'); await tap(M, 'elec'); await sleep(800);
  for (const k of ['3', '1']) { await M.page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim().startsWith(k)).click(), k); await sleep(250); }
  const m = await field(M); if (!/1\.2 ?× ?3 ?× ?31$/.test(m.v)) bad.TF03.push(['textbook', m]);
  await M.ctx.close();
  C.check('TF01', 'the words of 10 languages', !bad.TF01.length && Object.keys(seen.bmi || {}).length === 10, bad.TF01.slice(0, 8));
  C.check('TF02', 'a tap puts it in the input field, ↶ brings back what was typed', !bad.TF02.length, bad.TF02);
  C.check('TF03', 'the examples give answers, a price is typed at the end', !bad.TF03.length, bad.TF03.slice(0, 6));
  C.check('TF04', 'a word with a tool, and a word of nothing', !bad.TF04.length, bad.TF04);
  C.check('TF--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
