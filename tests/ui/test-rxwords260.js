// QCalc 2.6.0 (D-260, item 6): the screen "Build" of the regular expressions in the eight other languages (its texts: i18n-<language>-tools.js)
//   RW01 360×780, and 360×780 at 200 % dark: nothing cut, outside or too low to tap, in every way in, every sample, every condition and the
//        questions of every kind of box, in the eight languages
//   RW02 no sign and no technical word outside the expression, the column "Part", the diagram in signs and what was typed
//   RW03 no English left: each text shown is one of the language's own (what was typed, the code and the names of programs apart)
//   RW04 what an expression is, in one sentence: put together of the texts of the language, for the forms that are the most used
//   SHOTS=folder: pictures too. LANGS=de,fr: these alone
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8861), SHOTS = process.env.SHOTS || '';
const C = counter(), check = C.check;
const LANGS = (process.env.LANGS || 'de,es,fr,id,it,ko,pt-BR,zh-TW').split(',');
// (the words of one who writes expressions, not of one who looks for a postal code)
const JARGON = { de: /regulär|quantor|lookahead|lookbehind|escape|metazeichen|zeichenklasse|rückreferenz|erfassungsgruppe/i, es: /cuantificador|lookahead|lookbehind|escape|metacar|clase de caracteres|referencia hacia atrás|captura/i, fr: /quantificateur|lookahead|lookbehind|échappement|métacar|classe de caractères|référence arrière|captur/i,
  id: /kuantor|lookahead|lookbehind|escape|metakarakter|kelas karakter|referensi balik|tangkap/i, it: /quantificatore|lookahead|lookbehind|escape|metacar|classe di caratteri|riferimento all|cattur/i, ko: /수량자|전방|후방|이스케이프|메타 ?문자|문자 클래스|역참조|캡처/, 'pt-BR': /quantificador|lookahead|lookbehind|escape|metacar|classe de caracteres|referência para trás|captura/i, 'zh-TW': /量詞|環視|先行|後行|跳脫|中繼字元|字元類別|反向參照|擷取/ };
const SAY = { '[A-Z]{2}-\\d{4}': { de: 'Der ganze Text ist: 2 Großbuchstaben, dann „-“, dann 4 Ziffern.', es: 'El texto entero es: 2 letras mayúsculas, luego «-», luego 4 dígitos.', fr: 'Le texte entier est : 2 majuscules, puis « - », puis 4 chiffres.', id: 'Seluruh teks: 2 huruf besar, lalu “-”, lalu 4 digit.', it: 'Il testo intero è: 2 lettere maiuscole, poi «-», poi 4 cifre.', ko: '텍스트 전체가: 영문 대문자 2개, 이어서 ‘-’, 이어서 숫자 4개.', 'pt-BR': 'O texto inteiro é: 2 letras maiúsculas, depois “-”, depois 4 dígitos.', 'zh-TW': '整段文字是：大寫英文字母 2 個，接著是「-」，接著是數字 4 個。' },
  '[a-z]+\\d*x{1,3}': { de: 'Der ganze Text ist: 1 oder mehr Kleinbuchstaben, dann 0 oder mehr Ziffern, dann „x“ 1- bis 3-mal.', es: 'El texto entero es: 1 o más letras minúsculas, luego 0 o más dígitos, luego «x» de 1 a 3 veces.', fr: 'Le texte entier est : 1 ou plusieurs minuscules, puis 0, 1 ou plusieurs chiffres, puis « x » de 1 à 3 fois.', id: 'Seluruh teks: 1 atau lebih huruf kecil, lalu 0 atau lebih digit, lalu “x” 1 sampai 3 kali.', it: 'Il testo intero è: 1 o più lettere minuscole, poi 0 o più cifre, poi «x» da 1 a 3 volte.', ko: '텍스트 전체가: 영문 소문자 1개 이상, 이어서 숫자 0개 이상, 이어서 ‘x’ 1~3번.', 'pt-BR': 'O texto inteiro é: 1 ou mais letras minúsculas, depois 0 ou mais dígitos, depois “x” de 1 a 3 vezes.', 'zh-TW': '整段文字是：小寫英文字母 1 個以上，接著是數字 0 個以上，接著是「x」 1～3 次。' } };
(async () => {
  const browser = await chromium.launch();
  for (const lang of LANGS) {
    const cut = [], bad = [], left = [];
    for (const o of [{ lang }, { lang, big: true, dark: true }]) {
      const H = await open(browser, BASE, C, Object.assign({ w: 360, h: 780, pro: true }, o)), p = H.page, q = (s) => p.locator('.panel.open ' + s);
      const tap = async (s) => { await q(s).first().click({ timeout: 6000 }); await sleep(90); };
      await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(300);
      await q('.it-multi').first().fill(''); await sleep(350); await tap('.it-look'); await p.waitForSelector('.panel.open .rxm-ways'); await sleep(450);
      if (!o.big) for (const [e, w] of Object.entries(SAY)) check('RW04', lang + ': ' + e, (await p.evaluate((e) => window.QIT._.rxb.sentence(window.QIT._.rxb.read(e), false), e)).replace(/\u00a0|\u202f/g, ' ') === w[lang], await p.evaluate((e) => window.QIT._.rxb.sentence(window.QIT._.rxb.read(e), false), e));
      // (what the page says in English for its IDs: the texts that are the same in the language are its own all the same)
      let n = 0;
      const look = async (what) => {
        const r = await p.evaluate(() => {
          const q = document.querySelector('.panel.open .panel-body'), W = document.documentElement.clientWidth, out = [], words = [];
          for (const e of q.querySelectorAll('.it-rxb, .it-rxb *, .it-look')) {
            if (e.closest('details:not([open])') && e.tagName !== 'SUMMARY' || !e.getClientRects().length || e.closest('svg')) continue;
            const b = e.getBoundingClientRect(), chip = e.classList.contains('chip') || e.querySelector('.chip');
            if (b.right > W + 1 || b.left < -1) out.push(['outside', e.className, e.textContent.slice(0, 60)]);
            if (e.scrollWidth > e.clientWidth + (chip ? 8 : 2) && e.clientWidth && getComputedStyle(e).display !== 'inline' && !/^(?:TEXTAREA|INPUT|SELECT)$/.test(e.tagName) && !e.closest('.it-dia') && !e.querySelector('.it-dia')) out.push(['cut', e.className, e.textContent.slice(0, 60), e.scrollWidth, e.clientWidth]);
            if (e.tagName === 'BUTTON') { const a = getComputedStyle(e, '::after'), h = b.height + (a.content !== 'none' && a.position === 'absolute' ? Math.max(0, -parseFloat(a.top) || 0) + Math.max(0, -parseFloat(a.bottom) || 0) : 0); if (h < 47) out.push(['low', e.className, e.textContent.slice(0, 30), h]); }
          }
          if (q.scrollWidth > q.clientWidth + 1) out.push(['wide', q.scrollWidth, q.clientWidth]);
          for (const box of q.querySelectorAll('.it-rxb')) { const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (!e.getClientRects().length || e.closest('.rxb-expr, .rxm-src, .rxm-goods, .rxm-t, .rxb-t, .rxb-warn, .it-fold .it-fold .it-note, select, svg') || e.closest('details:not([open])') && e.tagName !== 'SUMMARY') continue; words.push(n.textContent); } }
          return { out: out.slice(0, 4), words };
        });
        if (r.out.length) cut.push([o.big ? '200 %' : '100 %', what, r.out]);
        for (const t of r.words) { const s = t.replace(/„[^“]*“|“[^”]*”|«[^»]*»|「[^」]*」|‘[^’]*’/g, ''); if (/[\\[\]{}^$|*]|\(\?|(?:^|\s)\+(?:\s|$)/.test(s.replace(/\(! # % …\)|（! # % 等）|\(! # % 등\)|[¥$€]/g, '').replace(/[^,、]* \+ [^,、]*/g, '')) || JARGON[lang].test(s)) bad.push([what, t]); if (/\b(?:the|digits?|letters?|characters?|which|what|must|not|this|these|with|and)\b/i.test(s) && !/\bt[oe]xt\b/i.test(s) && !(lang === 'id' && /\bdigit\b/i.test(s))) left.push([what, t]); }
        if (SHOTS) { await p.evaluate(() => { const b = document.querySelector('.panel.open .panel-body'); b.scrollTop = 0; const e = ['.rxm-cd[open] .rxm-qb', '.rxm-cd[open] .rxm-cl', '.rxm-q .rxm-qb', '.rxm-kinds', '.rxm-ask .rxm-qb'].map((x) => b.querySelector(x)).find((x) => x && x.getClientRects().length); if (e && e.getBoundingClientRect().bottom > 740) b.scrollTop = e.getBoundingClientRect().top - 90; }); await p.screenshot({ path: SHOTS + '/' + lang + (o.big ? '-big' : '') + '-' + String(n++).padStart(2, '0') + '-' + what.replace(/\W+/g, '_') + '.png' }); }
      };
      const opened = (sel) => p.evaluate((sel) => { for (const d of document.querySelectorAll('.panel.open ' + sel)) d.open = true; }, sel);
      const way = async (k) => { if (!await q('.rxm-ways[data-way="' + k + '"]').count() && await q('.rxm-way[data-k="' + k + '"]').count()) await tap('.rxm-way[data-k="' + k + '"]'); };
      const sample = async (j) => { await way('smp'); try { await q('.rxb-samples .it-ex-b').nth(j).click({ timeout: 8000 }); } catch (e) { await p.screenshot({ path: '/tmp/stuck.png' }); console.log(C.errors); throw e; } await sleep(420); };
      const box = async (j) => { const b = q('.rxm-boxes > .rxm-row > .rxm-box'); if (await b.count()) { await (j < 0 ? b.last() : b.nth(j)).click(); await sleep(150); } };
      await look('empty'); for (const k of ['ask', 'say', 'smp', 'ex']) { await way(k); await sleep(100); await look('way ' + k); }
      await way('smp'); const many = await q('.rxb-samples .it-ex-b').count();
      for (let j = 0; j < many; j += o.big ? many - 1 : 1) { // (at 200 %: the first and the last, as the other screens below are the wider ones)
        await sample(j); await look('sample ' + j); await box(0); await look('sample ' + j + ' box'); }
      // the kinds, the plain ones and the others, each with its questions
      await sample(0); await way('ask'); await tap('.rxm-next'); await look('kinds'); await opened('.rxm-kinds details'); await sleep(100); await look('more kinds');
      const ks = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-kinds [data-k]')).map((x) => x.dataset.k));
      for (const k of o.big ? ks.filter((x) => /^(?:range|date|code|flags|place|set)$/.test(x)) : ks) { const kind = q('.rxm-kinds [data-k="' + k + '"]'); if (!await kind.count()) { await way('ask'); if (await q('.rxm-next').count()) await tap('.rxm-next'); } await opened('.rxm-kinds details'); if (!await kind.count()) continue; await kind.first().click({ timeout: 6000 }); await sleep(320); await opened('.rxm-q details'); await sleep(60); await look('kind ' + k); await sample(0); await way('ask'); if (await q('.rxm-next').count()) await tap('.rxm-next'); }
      // the conditions
      await sleep(500); await sample(2); await q('.rxm-cd > summary').click(); await sleep(100); await look('conditions');
      // (in four, one open at a time: REVIEW-2)
      for (const g of await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-cgb')).map((x) => x.dataset.g))) {
        if (!await q('.rxm-cgb.on[data-g="' + g + '"]').count()) await q('.rxm-cgb[data-g="' + g + '"]').click(); await sleep(120); await look('conditions ' + g);
        const cs = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-cl [data-k]')).map((x) => x.dataset.k).filter((k) => !/^(?:ci|lines|word)$/.test(k)));
        for (const k of cs) { for (let n = 0; n < 4 && !await q('.rxm-cl .on[data-k="' + k + '"]').count(); n++) { await q('.rxm-cl [data-k="' + k + '"]').click(); await sleep(120); } if (!await q('.rxm-cl .on[data-k="' + k + '"]').count()) cut.push(['not opened', k]); await look('condition ' + k); }
      }
      // kept with a name; a text tried (L51: the name went outside at 200 %)
      await tap('.rxm-keep'); await look('a name'); await q('.rxm-keepb .it-in').fill('ABC'); await tap('.rxm-keepgo'); await sleep(300); await look('kept'); await q('.rxm-try .it-in').fill('x'); await sleep(200); await look('tried');
      // what is asked; an example that should not match; the parts one by one
      await sample(0); await way('ex'); await q('.rxm-in .it-in').first().fill('ID-07'); await tap('.rxm-in .btn'); await sleep(450); await look('asked'); if (await q('.rxm-nokn').count()) { await tap('.rxm-nokn'); await sleep(400); await look('asked 2'); } if (await q('.rxm-ng').count()) { await tap('.rxm-ng'); await sleep(420); await look('a no'); }
      await opened('.it-rxb details'); await sleep(300); await look('parts, all open');
      if (SHOTS) for (let y = 1; y < 9; y++) { const at = await p.evaluate((y) => { const b = document.querySelector('.panel.open .panel-body'); b.scrollTop = y * 640; return b.scrollTop; }, y); await sleep(60); await p.screenshot({ path: SHOTS + '/' + lang + (o.big ? '-big' : '') + '-z' + y + '.png' }); if (at < y * 640) break; }
      await H.ctx.close();
    }
    check('RW01', lang + ': nothing cut, outside or too low to tap (360×780, 200 % dark)', !cut.length, cut);
    check('RW02', lang + ': no sign and no technical word', !bad.length, bad.slice(0, 8));
    check('RW03', lang + ': no English left', !left.length, left.slice(0, 8));
  }
  check('RW09', 'no error on the page', !C.errors.length, C.errors.slice(0, 4));
  await browser.close();
  console.log('test-rxwords260: ' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
