// (2.6.0, D-276) Typing made easier, with real touches as a new user (360 × 780).
//   TY01  ▶ goes out of a power, a fraction, a root one at a time, on one line, in the natural display and in the textbook input: √(3² + 4²) is 5 (NG-1401)
//   TY04  every unit of the page of units has an answer; the large numbers are read in the ten languages (the row over the field, D-276)
//   TY05  neither a key nor the field moves when the row comes and goes: the same places as with it turned off in the settings
//   TY06  the ways of the eight proposals, each with its answer and its taps (WAYS: what, the taps, the answer, how many)
//   TY07  a number tapped: chosen, typed over; an operator goes on after it; a second tap puts the caret there
//   TY08  = with the phone's keyboard (NG-1404)      TY09  no row in Simple, Conversion, RPN, a form, with the phone's keyboard, on a low screen, when it is off
//   TY10  Back closes the page of units; ⌫ takes back what a button put in
//   TY13  from what an older version kept: settings without the one of the row, no units used in it (qalc.units.typed), something else kept there; a unit used is offered after the next start
//   TY14  the converter at 360 px: Area (面積) can be tapped in the row of kinds, beside the button of all of them
//   TY12  the button of the last number leaves the notation its place
//   TY11  every size, dark and letters 200 %, ten languages: nothing wider than the screen, 48 px to touch, a line of the history in sight
//   TY02  10 ₙCᵣ 3 in the order it is said (NG-1402)      TY03  "+ Add an equation": the next key goes into the new one (NG-1403)
// Run: node tests/ui/test-typing260.js http://127.0.0.1:PORT/ [--only TY01,TY03]
const L = require('./lib-typing260.js'), { sleep } = L, ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8961);
const only = String(ARGS.opt('--only') || '').split(',').filter(Boolean);
let bad = 0, n = 0;
const check = (id, name, ok, got) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (ok ? '' : ' ' + JSON.stringify(got))); };
const T = [];
T.push(['TY01', async (open) => {
  for (const [way, settings] of [['natural', undefined], ['textbook', { natural: true, textbook: true, angle: 'rad', lang: 'ja' }]]) {
    for (const [name, s, re] of [['√(3² + 4²)', '√ 3 xʸ 2 ▶ + 4 xʸ 2 =', /= 5(?!\d)/], ['(3² + 1) ÷ 2, in the upper box', '#.key[aria-label^="分数"] 3 xʸ 2 ▶ + 1 ▶ 2 =', /= 5(?!\d)/], ['2 to the (1/2 + 1)', '2 xʸ #.key[aria-label^="分数"] 1 ▶ 2 ▶ + 1 ▶ × 2 =', /5\.656/], ['∛(2³ + 19)', '@fn ∛ @num 2 xʸ 3 ▶ + 19 =', /= 3(?!\d)/]]) {
      const { ctx, p, D } = await open({ settings }); if (settings) await p.waitForSelector('math-field'); await sleep(300);
      await D.run(s); const g = await D.until(re, 9000); check('TY01', way + ': ' + name, g.ok && !p.errs.length, [g.expr, g.last.slice(0, 80), p.errs]); await ctx.close();
    }
  }
}]);
T.push(['TY02', async (open) => {
  for (const [way, settings] of [['natural', undefined], ['textbook', { natural: true, textbook: true, angle: 'rad', lang: 'ja' }], ['one line', { natural: false, angle: 'rad', lang: 'ja' }]]) {
    const { ctx, p, D } = await open({ settings }); if (settings && settings.textbook) await p.waitForSelector('math-field');
    await D.run('10 @sym 記号の分野 場合の数 ₙCᵣ @num 3 ='); let g = await D.until(/= 120(?!\d)/, 9000); check('TY02', way + ': 10 ₙCᵣ 3', g.ok, [g.expr, g.last.slice(0, 80)]);
    await D.run('AC 2 × 5 @sym ₙPᵣ @num 2 ='); g = await D.until(/= 40(?!\d)/, 9000); check('TY02', way + ': 2 × 5 ₙPᵣ 2', g.ok, [g.expr, g.last.slice(0, 80)]);
    if (way !== 'textbook') { await D.run('AC @sym ₙCᵣ @num 6 ▶ 2 ='); g = await D.until(/= 15(?!\d)/, 9000); check('TY02', way + ': with nothing before it, two places as until now', g.ok, [g.expr, g.last.slice(0, 80)]); }
    await D.run('AC 10 @sym ₙCᵣ'); await D.tap('css', '.key.ctl'); g = await D.state(); check('TY02', way + ': ⌫ takes the key back', g.expr.trim() === '10', g.expr); await ctx.close();
  }
}]);
T.push(['TY03', async (open) => {
  const { ctx, D } = await open(); await D.run('@fn solve @num x + !x y □2 5 "式を追加 x − !x y □4 1 "計算する'); const g = await D.until(/x = 3.*y = 2/); check('TY03', 'x + y = 5, x − y = 1', g.ok, [g.expr, g.last.slice(0, 90)]); await ctx.close();
}]);
T.push(['TY04', async (open) => {
  const { ctx, p } = await open(), bad = [];
  const units = await p.evaluate(() => QalcCore.offers.UNIT_PAD.flatMap(([, l]) => l));
  const ask = (q, e) => q.evaluate(async (e) => { const r = await fetch('engine', { method: 'POST', body: JSON.stringify({ id: 1, cmd: 'calc', expr: e }) }).then((x) => x.json()); return { r: r.result || '', m: (r.messages || []).map((x) => x.text).join(' '), ok: r.ok }; }, e);
  for (const u of units) { const a = await ask(p, '3 ' + u + ' + 3 ' + u); if (!a.ok || a.m || !/^(≈ )?\(?[\d.]+/.test(a.r)) bad.push([u, a]); }
  check('TY04', units.length + ' units, 3 u + 3 u', !bad.length, bad.slice(0, 5)); await ctx.close();
  for (const l of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    const s = await open({ store: { lang: l, langinit: 1 } }), got = [], words = await s.p.evaluate((l) => QalcCore.offers.offers({ before: '5', after: '', functions: false, lang: l, recent: [] }).list.filter((x) => x.id.startsWith('many ')).map((x) => x.face), l);
    const size = { 万: 1e4, 億: 1e8, 割: 0.1, 만: 1e4, 억: 1e8, 萬: 1e4, billion: 1e9, thousand: 1e3, Tausend: 1e3, mil: 1e3, mille: 1e3, mila: 1e3, ribu: 1e3 };
    for (const w of words) { await s.D.run('AC 5 ›' + w + ' × 2 ='); const want = Math.round((size[w] || 1e6) * 10), text = (x) => ((x.last || '') + ' ' + x.live).replace(/[\s\u00a0\u202f\u2009.,’']/g, ''); let t = ''; for (let i = 0; i < 40 && !t.includes('=' + want); i++) { await sleep(300); t = text(await s.D.state()); } if (!t.includes('=' + want)) got.push([w, t]); }
    check('TY04', l + ': ' + words.join(', '), words.length > 1 && !got.length, got); await s.ctx.close();
  }
}]);
T.push(['TY05', async (open) => {
  for (const [w, h, big, set] of [[360, 780, false, {}], [360, 780, false, { textbook: true }], [360, 780, true, {}], [360, 640, false, {}], [360, 640, true, {}], [320, 640, false, {}], [320, 640, false, { natural: false }]]) {
    const places = {}, what = w + '×' + h + (big ? ' letters 200 %' : '') + ' ' + JSON.stringify(set); let seen = 0;
    for (const on of [true, false]) {
      const { ctx, p, D } = await open({ w, h, settings: Object.assign({ natural: true, angle: 'rad', offers: on }, set, big ? { text_size: 'custom', text_custom: 2, text_size_h: 'custom', text_custom_h: 2 } : {}) }), l = [];
      for (const s of ['2 + 3 =', '5', '+', '3', '×', '( 2', '⌫', '+ 7', 'AC', '√ 3', 'xʸ', '2', '@fn', '@num', 'AC', '9']) { await D.run(s); let now = '', was = ' '; for (let i = 0; i < 20 && (now !== was || i < 2); i++) { await sleep(350); was = now; now = await p.evaluate(() => JSON.stringify(['.key.eq', '#toolbar', '.entry .preview', '#mathview', '#mlfield', '#expr'].map((q) => { const x = [...document.querySelectorAll(q)].find((x) => x.offsetParent), r = x && x.getBoundingClientRect(); return r && r.height > 2 ? [q, Math.round(r.left), Math.round(r.top)] : q; }))); if (await p.evaluate(() => /計算中/.test(document.querySelector('.entry').innerText))) now = String(i); } if (on) seen += await p.evaluate(() => +!!document.querySelector('#offers')?.offsetParent); l.push(now); }
      places[on] = l; await ctx.close();
    }
    const moved = places.true.map((x, i) => [i, x, places.false[i]]).filter(([, a, b]) => a !== b);
    check('TY05', what + ': the same places with the row (there after ' + seen + ' of ' + places.true.length + ') and without it', !moved.length && (seen > 5 || big || h < 700), moved.slice(0, 2));
  }
}]);
const WAYS = [
  ['5980 − 3割', '5980 − 3 ›割 =', /= 4186/, 8], ['5億 × 3 %', '5 ›億 × 3 % =', /15,000,000/, 6], ['100万 × 1.03^10', '100 ›万 × 1.03 xʸ 10 =', /1,343,916/, 13],
  ['5 ft 3 in, in cm', '5 ›単位… ›ft 3 ›in ›→_cm =', /160\.02 cm/, 7], ['2 h 35 min + 1 h 50 min', '2 ›単位… ›時間 ›h 35 ›min + 1 ›h 50 ›min =', /4 h \+ 25 min/, 14], ['12 kg + 350 g', '12 ›単位… ›重さ ›kg + 350 ›g =', /12\.35 kg/, 11], ['2.5 m × 3.6 m', '2.5 ›単位… ›m × 3.6 ›m =', /9 m²/, 11],
  ['500 GB in GiB', '500 ›単位… ›データ ›GB ›→_GiB =', /465\.66/, 8], ['log₂ 8', '@fn ›log₂ 8 =', /= 3/, 4], ['10 nCr 3', '10 @fn ›nCr 3 =', /= 120/, 6], ['13 mod 5', '13 @fn ›mod 5 =', /= 3/, 6], ['gcd(48, 36)', '@fn ›gcd 48 , 36 =', /= 12/, 8], ['⌊7.8⌋', '@fn ›⌊x⌋ 7.8 =', /= 7/, 6],
  ['round(1234.567, 1)', '@fn ›round 1234.567 , 1 =', /1234\.6/, 13], ['x² − 5x + 6 = 0', 'x ›x² − 5 x + 6 ›解く', /x = 3.*x = 2/, 8], ['2x + 3 = 11', '2 x + 3 ›= 11 =', /x = 4/, 8], ['x + y = 5, x − y = 1', 'x + ›y ›= 5 ›もう_1_つの式 x − !x y #.cf-next 1 "計算する', /x = 3.*y = 2/, 13], ['factors of x² − 5x + 6', 'x ›x² − 5 x + 6 ›因数分解', /\(x − 3\)\(x − 2\)|\(x − 2\)\(x − 3\)/, 8],
  ['2x − 3 ≤ 5', '2 x − 3 ›≤ 5 =', /x ≤ 4/, 7], ['√(3² + 4²)', '√ 3 xʸ ›² + 4 xʸ ›² =', /= 5(?!\d)/, 9], ['π × 4² × 10', 'π × 4 xʸ ›² × 10 =', /502\.65/, 9], ['2³', '2 xʸ ›³ =', /= 8/, 4], ['5⁻¹', '5 xʸ ›⁻¹ =', /0\.2/, 4], ['9^(1/2)', '9 xʸ ›¹⁄₂ =', /= 3/, 4], ['3200 of 4800 in %', '3200 ÷ 4800 = "％で', /66\.66/, 11], ['980 → 1250 in %', '( 1250 − 980 ) ÷ 980 = "％で', /27\.55/, 16]
];
T.push(['TY06', async (open) => {
  for (const [what, way, re, most] of WAYS) { const { ctx, p, D } = await open(); let g = {}, e = ''; try { await D.run(way); g = await D.until(re, 12000); } catch (x) { e = x.message.slice(0, 160); } const k = D.n; check('TY06', what + ' (' + k + ' taps)', !e && g.ok && k <= most && !p.errs.length, [e, k, g.expr, (g.last || '').slice(0, 90), p.errs]); await ctx.close(); }
  const { ctx, p, D } = await open(); await D.run('x ›x² − 2 x − 3 ›グラフ'); await sleep(900); check('TY06', 'the graph (8 taps)', D.n === 8 && (await D.state()).panel === 'plot' && !p.errs.length, [D.n, await D.state()]); await ctx.close();
  for (const [what, way, re] of [['textbook: √(3² + 4²)', '√ 3 xʸ ›² + 4 xʸ ›² =', /= 5(?!\d)/], ['textbook: 5億 × 3 %', '5 ›億 × 3 % =', /15,000,000/], ['textbook: x² − 5x + 6 = 0', 'x ›x² − 5 x + 6 ›解く', /x = 3.*x = 2/], ['textbook: 5 ft 3 in', '5 ›単位… ›ft 3 ›in ›→_cm =', /160\.02/], ['textbook: log₂ 8', '@fn ›log₂ 8 =', /= 3/], ['textbook: gcd(48, 36)', '@fn ›gcd 48 , 36 =', /= 12/]]) { const s = await open({ settings: { natural: true, textbook: true, angle: 'rad' } }); await s.p.waitForSelector('math-field'); let g = {}, e = ''; try { await s.D.run(way); g = await s.D.until(re, 12000); } catch (x) { e = x.message.slice(0, 160); } check('TY06', what, !e && g.ok, [e, g.expr, (g.last || '').slice(0, 90)]); await s.ctx.close(); }
}]);
T.push(['TY07', async (open) => {
  const { ctx, p, D } = await open({ settings: { natural: true, angle: 'rad' } }); const tapNum = async (t, line, P = p) => { const [x, y] = await P.evaluate(([t, line]) => {
    const q = line ? null : [...document.querySelectorAll('#mathview [data-qi]')].filter((x) => x.textContent.replace(/[^\d]/g, '') === t && (() => { const r = x.getBoundingClientRect(), on = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!on && !!on.closest('#mathview'); })())[0]; if (q) { const r = q.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }
    const e = document.getElementById('expr'), c = getComputedStyle(e), r = e.getBoundingClientRect(), g = document.createElement('canvas').getContext('2d'), w = (x) => g.measureText(x).width, i = e.value.indexOf(t); g.font = c.font; // (the line itself: no notation while it says no more than the line)
    const from = /right|end/.test(c.textAlign) ? r.right - parseFloat(c.paddingRight) - w(e.value) : r.left + parseFloat(c.paddingLeft); return [from + w(e.value.slice(0, i)) + w(t) / 2, r.y + r.height / 2]; }, [t, line]); await P.touchscreen.tap(x, y); await sleep(350); }, sel = async () => { const s = await D.state(); return s.expr.slice(s.s, s.e) + '@' + s.s; };
  await D.run('1234 + 5678'); await tapNum('1234'); const a = await sel(), lit = await p.evaluate(() => document.querySelectorAll('#mathview .q-sel').length); await D.run('1934'); const b = (await D.state()).expr;
  await tapNum('5678'); await D.run('×'); const c = (await D.state()).expr; await D.run('⌫'); await sleep(600); await tapNum('5678', true); await sleep(300); const d1 = await sel(); await tapNum('5678', true); await sleep(300); const d2 = await sel();
  check('TY07', 'chosen and seen, typed over', a === '1234@0' && b === '1934+5678', [a, lit, b]); check('TY07', 'an operator goes on after it', c === '1934+5678×', c); check('TY07', 'a second tap: the caret', d1 === '5678@5' && d2[0] === '@', [d1, d2]);
  await D.run('AC √ 1234 ▶ + 5678'); await tapNum('1234'); const n1 = await sel(), n2 = await p.evaluate(() => document.querySelectorAll('#mathview .q-sel').length); await D.run('99'); const n3 = (await D.state()).expr; check('TY07', 'in the notation, under a root: seen as chosen, typed over', n1.startsWith('1234@') && n2 > 0 && n3 === '√(99)+5678', [n1, n2, n3]); await ctx.close();
  const t = await open({ settings: { natural: true, textbook: true, angle: 'rad' } }); await t.p.waitForSelector('math-field');
  const mathTap = async (k) => { const [x, y] = await t.p.evaluate((k) => { const m = document.querySelector('math-field'), b = m.getElementInfo(k).bounds; return [b.left + b.width * 0.7, b.top + b.height / 2]; }, k); await t.p.touchscreen.tap(x, y); await sleep(400); }, part = () => t.p.evaluate(() => { const m = document.querySelector('math-field'); return m.selectionIsCollapsed ? '' : m.getValue(m.selection, 'latex'); }), val = async () => (await t.D.state()).expr;
  await t.D.run('√ 1234 ▶ + 5678'); await mathTap(2); const m1 = await part(); await t.D.run('99'); const m2 = await val(), end = await t.p.evaluate(() => document.querySelector('math-field').lastOffset); await mathTap(end - 1); const m3 = await part(); await t.D.run('×'); const m4 = await val();
  check('TY07', 'textbook: chosen under a root, typed over; an operator goes on after it', m1 === '1234' && /^√\(99\)\s?\+\s?5678$/.test(m2) && m3 === '5678' && /5678\s?×/.test(m4), [m1, m2, m3, m4]);
  // (2.6.0, the review of the 2nd of January: of two values in brackets one is chosen, and a number with a decimal comma)
  for (const [lang, way, t, want] of [['ja', 'max ( 900 , 500 )', '900', /^900@4$/], ['de', '12 , 5 + 3', '12,5', /^12,5@0$/]]) { const s = await open({ lang, settings: { natural: false, angle: 'rad', numfmt: lang === 'de' ? 'comma' : 'dot' } }), v = lang === 'de' ? '12,5+3' : 'max(900,500)'; await s.p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(400);
    await s.p.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.setSelectionRange(0, 0); }); await tapNum(t, true, s.p); await sleep(200);
    const got = await s.p.evaluate(() => { const x = document.getElementById('expr'); return x.value.slice(x.selectionStart, x.selectionEnd) + '@' + x.selectionStart; }); check('TY07', lang + ' ' + v + ': ' + t, want.test(got) && !s.p.errs.length, [got, s.p.errs]); await s.ctx.close(); }
  await t.D.run('⌫'); await mathTap(end - 1); await mathTap(end - 1); check('TY07', 'textbook: a second tap: the caret', (await part()) === '', await part()); await t.ctx.close();
}]);
T.push(['TY13', async (open) => {
  const old = { lang: 'ja', langinit: 1, settings: { natural: true, angle: 'deg', keep_eq: true }, 'units.recent': ['kg', 'lb'], history: [{ expr: '5 ft to cm', result: '152.4 cm', t: 1 }] };
  const ids = (p) => p.evaluate(() => [...document.querySelectorAll('#offers button')].map((b) => b.dataset.id));
  for (const [what, typed, want] of [['2.5.1', undefined, []], ['a unit that there is no more, and no text', ['foo', 5, null, 'kg'], ['unit kg']], ['no list', { a: 1 }, []], ['a text', 'kg', []]]) {
    const { ctx, p, D } = await open({ store: Object.assign({}, old, typed === undefined ? {} : { 'units.typed': typed }) }); await D.run('5'); await sleep(400); const a = await ids(p);
    check('TY13', 'from ' + what, a[0] === 'units' && JSON.stringify(a.filter((x) => x.startsWith('unit '))) === JSON.stringify(want) && !p.errs.length, [a, p.errs]);
    if (typed === undefined) { await D.run('›単位… ›ft'); await sleep(900); await p.reload(); await sleep(2500); await D.run('AC 7'); await sleep(400); const b = await ids(p), deg = await p.evaluate(() => document.getElementById('chip-angle').textContent); check('TY13', 'the unit used, after the next start; the settings as they were', b.includes('unit ft') && /DEG|度/.test(deg), [b, deg]); }
    await ctx.close();
  }
}]);
T.push(['TY14', async (open) => {
  const { ctx, p } = await open({ store: { keymode: 'conv', lang: 'ja', langinit: 1 } }); await sleep(800);
  const a = await p.evaluate(() => { const b = [...document.querySelectorAll('.conv-kinds .geo-chip')].find((x) => x.textContent === '面積'), r = b.getBoundingClientRect(), on = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2), all = document.querySelector('.conv-kinds-band .band-all').getBoundingClientRect(); return [on === b, Math.round(r.right), Math.round(all.left), Math.round(all.height)]; });
  check('TY14', 'the middle of 面積 in sight', a[0] && a[3] >= 48, a); await ctx.close();
}]);
T.push(['TY12', async (open) => { // the button of the last number leaves the notation its place
  for (const lang of ['ja', 'de', 'en']) { const { ctx, p, D } = await open({ store: { lang, langinit: 1, settings: { natural: true } } }); await D.run('1234 + 5678'); await sleep(700); const a = await p.evaluate(() => { const m = document.getElementById('mathview'); return [m.scrollWidth - m.clientWidth, document.getElementById('lastnum').hidden]; }); check('TY12', lang + ': 1234 + 5678 whole, beside the button or without it', a[0] <= 1, a); await ctx.close(); }
}]);
T.push(['TY08', async (open) => { const { ctx, D } = await open(); await D.run('#k-kbd ~0xff #.kb-eq'); const g = await D.until(/= 255/, 9000), l = (await D.state()).last; check('TY08', '0xff and =', g.ok && /0xff/.test(l), [g.expr, l]); await ctx.close(); }]);
T.push(['TY09', async (open) => {
  const seen = (p) => p.evaluate(() => { const x = document.getElementById('offers'); return !!x && !!x.offsetParent; });
  for (const [what, o, way] of [['Simple', { store: { keymode: 'easy', lang: 'ja', langinit: 1 } }, '5'], ['Conversion', { store: { keymode: 'conv', lang: 'ja', langinit: 1 } }, '5'], ['the phone’s keyboard', {}, '5 #k-kbd'], ['a form', {}, '@fn solve @num 5'], ['a low screen', { w: 780, h: 360 }, '5'], ['off in the settings', { settings: { offers: false, angle: 'rad' } }, '5'], ['RPN', { settings: { rpn: true, angle: 'rad' } }, '5'], ['after =', {}, '5 + 3 ='], ['after AC', {}, '5 AC'], ['nothing typed', {}, '']]) { const { ctx, p, D } = await open(o); if (way) await D.run(way); await sleep(way.endsWith('=') ? 1500 : 500); check('TY09', 'no row: ' + what, !(await seen(p)) && !p.errs.length, p.errs); await ctx.close(); }
}]);
T.push(['TY10', async (open) => {
  const { ctx, p, D } = await open(); await D.run('5 ›単位…'); const a = await p.evaluate(() => [!!document.querySelector('.unitpad'), window.qalcBack(), !!document.querySelector('.unitpad'), document.getElementById('expr').value]); check('TY10', 'Back closes the units, and nothing else', JSON.stringify(a) === '[true,true,false,"5"]', a);
  for (const [s, w] of [['›単位… ›ft', '5'], ['›万', '5'], ['AC x ›x²', 'x'], ['AC 3 xʸ ›²', '3^']]) { await D.run(s); await D.run('⌫'); const e = (await D.state()).expr.trimEnd(); check('TY10', s + ', ⌫', e === w || e.startsWith(w) && e.length <= w.length + 3, e); } await ctx.close();
}]);
T.push(['TY11', async (open) => {
  const C = []; for (const l of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) C.push([l, 360, 780, 'normal', false]); C.push(['de', 320, 640, 'normal', false], ['ja', 360, 780, 'xlarge', true], ['de', 360, 780, 'xlarge', false], ['ja', 800, 1280, 'normal', true]);
  for (const [l, w, h, size, dark] of C) {
    const { ctx, p, D } = await open({ w, h, dark, store: { lang: l, langinit: 1 }, settings: undefined }), wrong = []; if (size !== 'normal') { await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('qalc.settings') || '{}'); s.text_size = 'custom'; s.text_custom = 2; s.text_size_h = 'custom'; s.text_custom_h = 2; localStorage.setItem('qalc.settings', JSON.stringify(s)); }); await p.reload(); await sleep(2500); }
    for (const way of ['5', 'AC 3 xʸ', size === 'normal' ? 'AC x' : 'AC', 'AC @fn'].filter((x) => x !== 'AC')) { await D.run(way); await sleep(500); const g = await p.evaluate(() => { const o = document.getElementById('offers'), out = [], r0 = o && o.getBoundingClientRect(); if (!o || !o.offsetParent) return document.querySelector('.entry.low-offers') ? [] : ['no row']; /* (the history comes first: fitEntry) */ if (r0.left < -1 || r0.right > innerWidth + 1) out.push('wider'); for (const b of o.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.height + 10 < 47.5 || r.width + 6 < 47.5) out.push('small ' + b.textContent); for (const k of b.children) { const q = k.getBoundingClientRect(); if (q.left < r.left - 1 || q.right > r.right + 1 || q.top < r.top - 1 || q.bottom > r.bottom + 1) out.push('cut ' + b.textContent); } if (b.getBoundingClientRect().top < r0.top - 1) out.push('up'); } const hh = document.getElementById('history').clientHeight; if (hh < 40) out.push('history ' + hh); if (document.documentElement.scrollWidth > innerWidth) out.push('page wider'); const e = document.querySelector('.key.eq').getBoundingClientRect(); if (e.bottom > innerHeight + 1) out.push('= is under the screen'); return out; }); if (g.length) wrong.push([way, g.slice(0, 3)]); }
    await D.run('@num AC 5'); await p.evaluate(() => document.querySelector('#offers button').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await sleep(300);
    const u = await p.evaluate(() => { const d = document.querySelector('.unitpad'); if (!d) return ['no units']; const out = []; for (const b of d.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.height < 47) out.push('low ' + b.textContent + ' ' + Math.round(r.height)); } const f = d.querySelector('.up-foot').getBoundingClientRect(); if (f.bottom > innerHeight + 1) out.push('foot'); return out; }); if (u.length) wrong.push(['units', u.slice(0, 3)]);
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + [l, w, size, dark ? 'dark' : 'light'].join('-') + '.png' });
    check('TY11', [l, w + '×' + h, size, dark ? 'dark' : 'light'].join(' '), !wrong.length && !p.errs.length, [wrong, p.errs]); await ctx.close();
  }
}]);
module.exports = { T, check };
if (require.main === module) (async () => {
  const b = await L.chromium.launch();
  for (const [id, f] of T) if (!only.length || only.includes(id)) { try { await f((o) => L.open(b, BASE, o)); } catch (e) { check(id, 'ran', false, e.message.slice(0, 300)); } }
  await b.close(); console.log(JSON.stringify({ pass: !bad, checks: n, bad })); process.exit(bad ? 1 : 0);
})();
