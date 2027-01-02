// QCalc 2.6.0 (D-260): the screen "Build" of the tool of regular expressions (it-rxbui.js)
//   BU01 the switch: the expression typed is the one built, its characters unchanged; the strings tried go to the two groups; back again
//   BU02 a phone number from nothing: the taps counted, the expression, its sentence, the examples
//   BU03 what is shown agrees: the expression on the parts, in the sentence's parts, in the code and in what the examples say (RegExp of the page)
//   BU04 a field not right: no expression is matched or copied until it is; undo; ↑ ↓; take out
//   BU05 parts from examples: made; another shape said; a bad example that matches said
//   BU06 the edges: a tap puts the string into its group; BU07 a warning corrected; BU08 a group, its name in the replacement; look-ahead kept
//   BU09 every sample: its examples are as wanted, in 10 languages; BU10 10 languages, 360×640, 360×800, 800×360, 200 %, dark: nothing cut or outside
//   BU11 the history: kept and opened again as it was
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8860);
const C = counter(), check = C.check;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), want = (id) => !ONLY.length || ONLY.includes(id);
(async () => {
  const browser = await chromium.launch();
  const start = async (o) => {
    const H = await open(browser, BASE, C, Object.assign({ w: 360, h: 800, pro: true, lang: 'en' }, o)), p = H.page;
    await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(400);
    const X = { H, p, taps: 0 };
    X.tap = async (sel) => { await p.locator('.panel.open ' + sel).first().click(); X.taps++; await sleep(60); };
    X.chip = async (box, text) => { await p.locator('.panel.open ' + box + ' button', { hasText: new RegExp('^' + text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); X.taps++; await sleep(60); };
    X.build = async () => { await X.tap('.it-look >> nth=0'); await p.waitForSelector('.panel.open .rxb-parts', { state: 'attached' }); await sleep(400); await p.evaluate(() => { document.querySelector('.panel.open .rxb-more').open = true; }); await sleep(100); };
    X.sample = async (name) => { await X.tap('.rxm-way[data-k="smp"]'); await X.chip('.rxb-samples', name); };
    X.empty = async () => { await X.tap('.it-look >> nth=1'); await X.type(''); await X.build(); X.taps -= 2; };
    X.fill = async (label, v, nth) => { await p.locator('.panel.open .rxb-ed .it-in[aria-label="' + label + '"]').nth(nth || 0).fill(v); await sleep(40); };
    X.pick = async (label, v) => { await p.locator('.panel.open .rxb-ed select[aria-label="' + label + '"]').first().selectOption(v); X.taps += 2; await sleep(60); };
    X.st = async () => { await sleep(500); return p.evaluate(() => { const q = document.querySelector('.panel.open'), t = (s) => { const e = q.querySelector(s); return e ? e.textContent : null; }, all = (s) => [...q.querySelectorAll(s)].map((e) => e.textContent);
      return { src: q.querySelector('.it-multi').value, parts: all('.rxb-src'), say: t('.rxb-say'), heads: all('.rxb-list:not(.in) > .rxb-part > .rxb-head .rxb-w'), sum: t('.rxb-sum'), lines: all('.rxb-line'), edges: all('.rxb-edge'), warns: all('.rxb-warn'), made: t('.rxb-made'), code: all('.it-code, pre')[0] || '', msg: all('.it-msg').join(''), why: all('.rxb-why').join(''), good: q.querySelector('.rxb-good textarea').value, bad: q.querySelector('.rxb-bad textarea').value, copy: !!q.querySelector('.rxb-copy:not([hidden])') }; }); };
    X.type = async (v) => { await p.locator('.panel.open .it-multi').first().fill(v); await sleep(450); };
    X.ex = async (g, b) => { await p.locator('.panel.open .rxb-good textarea').fill(g); await p.locator('.panel.open .rxb-bad textarea').fill(b); await sleep(450); };
    X.close = () => H.ctx.close();
    return X;
  };
  if (want('BU01')) {
    const X = await start(), bad = [];
    for (const e of ['0\\d{1,4}-\\d{1,4}-\\d{4}', '(?<y>\\d{4})/(0[1-9]|1[0-2])', '(["\'])(?=a).*?\\1', '[\\w.\\-]+@x\\.(com|net)', '(?i)ab+(?-i)c', '^a|b$']) {
      await X.type(e); await X.build(); let s = await X.st();
      if (s.src !== e || s.parts.join('') !== e) bad.push([e, s.src, s.parts]);
      await X.tap('.it-look >> nth=1'); await sleep(400); s = await X.st(); if (s.src !== e) bad.push([e, 'back', s.src]);
    }
    await X.type('\\d+'); await X.build();
    check('BU01', 'typed ↔ built: the same characters', !bad.length, bad);
    await X.close();
  }
  if (want('BU02')) {
    const X = await start(); await X.build(); X.taps = 1;
    await X.empty();
    // (the fine work is there when there is a first part: SCREENS 17)
    const add = async (k) => { if (!await X.p.locator('.panel.open .rxm-box').count()) { await X.tap('.rxm-way[data-k="ask"]'); await X.chip('.rxm-kinds', k); await sleep(300); await X.tap('.rxb-detail .rxb-head'); return; } if (!await X.p.locator('.panel.open .rxb-kinds').count()) await X.tap('.rxb-addb >> nth=-1'); await X.chip('.rxb-detail .rxb-kinds', k); };
    let typed = 0;
    await add('Fixed text'); await X.fill('Text', '0'); X.taps++; typed++;
    await add('Digits'); await X.pick('How many', 'nm'); await X.fill('m (at most)', '4'); X.taps++; typed++;
    await add('Fixed text');
    await add('Digits'); await X.pick('How many', 'nm'); await X.fill('m (at most)', '4'); X.taps++; typed++;
    await add('Fixed text');
    await add('Digits'); await X.pick('How many', 'n'); await X.fill('n', '4'); X.taps++; typed++;
    await X.ex('03-1234-5678\n090-1234-5678', '3-1234-5678');
    const s = await X.st();
    check('BU02', 'a phone number from nothing: ' + X.taps + ' taps, ' + typed + ' characters typed', s.src === '0\\d{1,4}-\\d{1,4}-\\d{4}' && s.say === 'The whole text is: “0”, then 1 to 4 digits, then “-”, then 1 to 4 digits, then “-”, then 4 digits.' && s.sum === 'All 3 examples are as you want.' && s.warns.length === 0, s);
    // from examples: fewer
    const Y = await start(); await Y.build(); Y.taps = 1; await Y.ex('03-1234-5678\n090-1234-5678\n0120-12-3456', '03-1234-567'); await Y.tap('.rxb-from'); const t = await Y.st();
    check('BU02b', 'from three examples: ' + Y.taps + ' taps: ' + t.src, t.src === '\\d{2,4}-\\d{2,4}-\\d{4}' && /from 3 examples/.test(t.made) && /All 4/.test(t.sum), t);
    await X.close(); await Y.close();
  }
  if (want('BU03')) {
    const X = await start({ lang: 'ja' }), bad = [];
    for (const [e, g, b] of [['(?:1[0-2]|[1-9])月', '1月\n12月', '13月\n0月'], ['[ぁ-ゖ]{2,}', 'あい', 'ア\nあ'], ['(cat|dog)s?', 'cat\ndogs', 'cats2'], ['\\d+(?!5)', '12', 'x'], ['a|b\\d', 'a', 'b']]) {
      await X.type(e); await X.build(); await X.ex(g, b); const s = await X.st();
      const re = new RegExp('^(?:' + e + ')$', 'u'), ok = g.split('\n').every((x) => re.test(x)) && b.split('\n').every((x) => !re.test(x)), n = (g + '\n' + b).split('\n').length;
      if (!ok || s.sum !== n + ' 個とも、思ったとおりです。' || s.heads.join('、次に') + '。' !== s.say.replace('文字列全体が：', '')) bad.push([e, s.sum, s.say, s.heads]);
      const wrongMark = s.edges.filter((x) => !/後ろに改行/.test(x)).filter((x) => { const m = /^([✓✗])(.*?)(いちばん|どの部品|終わりの数|範囲より|\d+ 番|全角|大文字|後ろに|前に|1 文字)/u.exec(x); return !m || re.test(m[2].replace(/␣/g, ' ')) !== (m[1] === '✓'); });
      if (wrongMark.length) bad.push([e, wrongMark]);
      await X.tap('.it-look >> nth=1');
    }
    // the wrong ones are said, with the part where it stops
    await X.type('\\d{3}-\\d{4}'); await X.build(); await X.ex('123-456\n123-45678', '123-4567'); const s = await X.st();
    if (s.sum !== '3 個が思ったとおりではありません。' || !/「123-」までは合い、3 番の部品（数字 4 個）で止まりました。残りは「456」。/.test(s.lines.join()) || !/「8」が余りました/.test(s.lines.join())) bad.push([s.sum, s.lines]);
    check('BU03', 'the sentence, the parts, the examples and the RegExp of the page agree; where a string stops is said', !bad.length, bad);
    await X.close();
  }
  if (want('BU04')) {
    const X = await start(), bad = []; await X.type('ab\\d{2,3}c'); await X.build(); await X.tap('.rxb-head >> nth=1');
    await X.fill('n (at least)', 'x'); let s = await X.st(); if (!/whole numbers/.test(s.why) || s.copy || s.sum || s.lines.length || !/not filled/.test(s.say)) bad.push(['x', s]);
    await X.fill('n (at least)', '5'); s = await X.st(); if (!/larger/.test(s.why) || s.sum) bad.push(['5>3', s.why]);
    await X.fill('n (at least)', '１'); s = await X.st(); if (s.src !== 'ab\\d{1,3}c' || s.why || !s.copy) bad.push(['full-width 1', s]);
    await X.chip('.rxb-move', '↑ Up'); s = await X.st(); if (s.src !== '\\d{1,3}abc') bad.push(['up', s.src, s.parts]);
    await X.chip('.rxb-ph', '↶ Undo'); s = await X.st(); if (s.src !== 'ab\\d{1,3}c') bad.push(['undo', s.src]);
    await X.tap('.rxb-del'); s = await X.st(); if (s.src !== 'abc') bad.push(['take out', s.src]);
    await X.tap('.rxb-head >> nth=0'); await X.fill('Text', '1.5'); s = await X.st(); if (s.src.replace(/c$/, '') !== '1\\.5') bad.push(['1.5', s.src]);
    await X.pick('How many', '+'); s = await X.st(); if (s.src.replace(/c$/, '') !== '(?:1\\.5)+') bad.push(['1.5 +', s.src]);
    check('BU04', 'a field not right gives no expression; full-width digits; up, undo, take out; a text with a count in brackets', !bad.length, bad);
    await X.close();
  }
  if (want('BU05')) {
    const X = await start(), bad = []; await X.build();
    await X.ex('12-34\n5678\n99-11', ''); await X.tap('.rxb-from'); let s = await X.st(); if (!/“5678”: at character 5|“5678”: at character/.test(s.made)) bad.push(s.made);
    await X.ex('AB-12\nCD-345', 'XY-99'); await X.tap('.rxb-from'); s = await X.st(); if (s.src !== '[A-Z]{2}-\\d{2,3}' || !/also match “XY-99”/.test(s.made)) bad.push([s.src, s.made]);
    await X.ex('', ''); await X.tap('.rxb-from'); s = await X.st(); if (!/first/.test(s.made)) bad.push(s.made);
    check('BU05', 'parts from examples: made, another shape said, a match that should not be said', !bad.length, bad);
    await X.close();
  }
  if (want('BU06')) {
    const X = await start(), bad = []; await X.type('\\d{3}'); await X.build(); await X.ex('', '');
    let s = await X.st(); const n = s.edges.length; await X.chip('.rxb-edge:has-text("one fewer")', 'That is right'); s = await X.st(); if (s.bad !== '12' || !/as you want/.test(s.sum)) bad.push([s.bad, s.sum, n]);
    await X.chip('.rxb-edge:has-text("one more")', 'Should match'); s = await X.st(); if (s.good !== '1234' || !/1 example is not/.test(s.sum)) bad.push([s.good, s.sum]);
    check('BU06', 'the edges go into the examples by a tap', !bad.length && n >= 4, bad);
    await X.close();
  }
  if (want('BU07')) {
    const X = await start(), bad = []; await X.type('[A-z]+\\d*'); await X.build(); let s = await X.st(); if (s.warns.length !== 1) bad.push(s.warns);
    await X.chip('.rxb-warn', 'Correct it'); s = await X.st(); if (s.src !== '[A-Za-z]+\\d*' || s.warns.length) bad.push([s.src, s.warns]);
    await X.chip('.rxb-ph', '↶ Undo'); s = await X.st(); if (s.src !== '[A-z]+\\d*') bad.push(s.src);
    await X.close();
    const Y = await start(); await Y.build(); await Y.sample('Phone number'); s = await Y.st(); if (s.warns.length) bad.push(s.warns);
    check('BU07', 'a warning put right, and taken back; none for a sample', !bad.length, bad); await Y.close();
  }
  if (want('BU08')) {
    const X = await start(), bad = []; await X.type('(?=.*a)x\\1(b)'.replace('\\1', '')); await X.build(); await X.tap('.rxb-addb >> nth=-1'); await X.chip('.rxb-kinds', 'Group');
    let s = await X.st(); if (!/not filled/.test(s.say)) bad.push(s.say);
    await X.tap('.rxb-part.on .rxb-addb'); await X.chip('.rxb-part.on .rxb-kinds', 'Digits'); s = await X.st(); if (s.src !== '(?=.*a)x(b)(?:\\d)') bad.push(s.src);
    await X.tap('.rxb-list:not(.in) > .rxb-part >> nth=3 >> .rxb-head >> nth=0'); await X.pick('Take it out', 'yes'); await X.fill('Name (optional)', 'day'); s = await X.st(); if (s.src !== '(?=.*a)x(b)(?<day>\\d)' || !/kept as “day”/.test(s.say) || !/kept: no. 1/.test(s.say)) bad.push([s.src, s.say]);
    check('BU08', 'a group with a name; the look-ahead kept as written', !bad.length, bad); await X.close();
  }
  if (want('BU09') || want('BU10')) {
    const bad = [], cut = [], shots = [];
    for (const [k, lang] of ['en', 'ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id'].entries()) {
      for (const o of [{ w: 360, h: 800 }, [{ w: 360, h: 640, big: true }, { w: 800, h: 360, dark: true }, { w: 360, h: 640, dark: true }][k % 3]]) {
        const X = await start(Object.assign({ lang }, o)); await X.build();
        await X.tap('.rxm-way[data-k="smp"]');
        const n = await X.p.locator('.panel.open .rxb-samples .it-ex-b').count();
        if (o.h === 800) for (let j = 0; j < n; j++) { await X.p.locator('.panel.open .rxb-samples .it-ex-b').nth(j).click(); const s = await X.st(); const ng = await X.p.locator('.panel.open .rxb-line.ng').count(); if (ng || !s.lines.length || s.warns.length || s.msg) bad.push([lang, j, s.src, s.sum, s.lines.filter((x) => /^✗/.test(x)), s.warns, s.msg]); }
        // every kind open, a warning and the examples: nothing outside, no word cut, what is tapped 48 px high with its room
        const look = async (what) => { const r = await X.p.evaluate(() => { const q = document.querySelector('.panel.open .panel-body'), W = document.documentElement.clientWidth, out = []; for (const e of q.querySelectorAll('.rxb-more, .rxb-more *, .it-look')) { if (e.closest('details:not([open])') || !e.getClientRects().length) continue; const b = e.getBoundingClientRect(); if (b.right > W + 1 || b.left < -1) out.push(['outside', e.className, e.textContent.slice(0, 40), Math.round(b.right)]); if (e.scrollWidth > e.clientWidth + (e.classList.contains('chip') || e.querySelector('.chip') ? 8 : 2) && e.clientWidth && getComputedStyle(e).display !== 'inline' && !/^(?:TEXTAREA|INPUT|SELECT)$/.test(e.tagName)) out.push(['cut', e.className, e.textContent.slice(0, 40), e.scrollWidth, e.clientWidth]); if (e.tagName === 'BUTTON') { const a = getComputedStyle(e, '::after'), h = b.height + (a.content !== 'none' && a.position === 'absolute' ? Math.max(0, -parseFloat(a.top) || 0) + Math.max(0, -parseFloat(a.bottom) || 0) : 0); if (h < 47) out.push(['low', e.className, e.textContent.slice(0, 30), h]); } } if (q.scrollWidth > q.clientWidth + 1) out.push(['wide', q.scrollWidth]); return out.slice(0, 4); }); if (r.length) cut.push([lang, o, what, r]); };
        await X.empty(); await look('new');
        await X.tap('.rxm-way[data-k="ask"]'); await X.tap('.rxm-kinds [data-k="digit"]'); await sleep(420); // (the fine work is there when there is a part)
        for (let j = 0; j < 12; j++) { const add = X.p.locator('.panel.open .rxb-kinds > button'); if (!await add.count()) { await X.p.locator('.panel.open .rxb-addb').last().click(); await sleep(80); } await X.p.locator('.panel.open .rxb-kinds > button').nth(j).click(); await sleep(420); await look('kind ' + j); }
        await X.tap('.it-look >> nth=1'); await X.type('(?=x)[A-z]+.\\d{3}-(?:\\d+)+'); await X.build(); await X.ex('x1', 'xy.123-4'); await look('warn');
        await X.close();
      }
    }
    check('BU09', 'every sample in 10 languages: its examples as wanted, no warning', !bad.length, bad);
    check('BU10', '10 languages, small, wide, 200 %, dark: nothing cut, outside or too low to tap', !cut.length, cut);
  }
  if (want('BU11')) {
    const X = await start(), bad = []; await X.build(); await X.sample('Time'); await sleep(500);
    await X.p.locator('.panel.open .it-rxb .it-abtn').nth(1).click(); await sleep(600);
    await X.p.evaluate(() => { document.querySelector('.panel.open [aria-label="Back"]').click(); }); await sleep(400);
    await X.p.evaluate(() => window.QalcLearn.it('regex')); await sleep(900); const s = await X.st();
    if (!/2\[0-3\]/.test(s.src) || !/As|as you want/.test(s.sum) || !s.good.startsWith('09:30')) bad.push(s);
    check('BU11', 'closed and opened again: the parts and the examples as they were', !bad.length, bad); await X.close();
  }
  check('BU12', 'no error of the page', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
