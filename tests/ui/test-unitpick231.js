// QCalc 2.3.1 (feature/currencies-231, D-180): 148 currencies (those of South America, Asia and Europe; on 12-27 those of Africa, North and Central America, the Caribbean and Oceania), and the screen where a currency or a unit is chosen in the converter.
//   UP01 each language: every currency there, each part of the world whole and by the code, the one of the region first of the usual ones     UP02 each has a name, in the language
//   UP03 found by the country, the name, the code and the sign     UP04 units found by name and sign, of every kind, first those of the kind that is open
//   UP05 what is chosen goes into its box; a unit of another kind takes the other box with it to one it can be converted into     UP06 100 PEN, USD, EUR and UAH converted; an amount below one is not 0
//   UP07 the converter, the line that = keeps and the typed conversion have one answer     UP08 kept after a new start, and those chosen last at the top     UP09 every kind opens with a pair that can be converted
//   UP10 a phone in Egypt: its pound is offered, first     UP11 the list of units finds a currency by its name and country     UP12 the tool for foreign stocks takes one from the screen
//   UP13 rows and buttons of 48 px, nothing past the edge (320 px, German; text 200 %)     UP14 with a variable called m (m := 2), mA is still milliampere     UP15 what 2.3.0 kept is shown as it was; something else in the place of the units chosen last does no harm     UP16 decibels are kept in the history (NG-179)     UP-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-unitpick231.js [languages]
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright'), lib = require('./lib-review210.js'), { sleep, keyMode } = lib;
const BASE = ARGS.base(8877), C = lib.counter('UP');
const PAGE = fs.readFileSync(path.join(__dirname, '../../page/app/0170-catalogs.js'), 'utf8');
const TITLES = Object.fromEntries(Array.from(/const CURRENCY_TITLES = \{([^}]*)\}/.exec(PAGE)[1].matchAll(/\b([A-Z]{3}): '([^']*)'/g), (m) => [m[1], m[2]]));
const ALL = 'EUR BTC USD JPY CZK DKK GBP HUF PLN RON SEK CHF ISK NOK TRY AUD BRL CAD CNY HKD IDR ILS INR KRW MXN MYR NZD PHP SGD THB ZAR eurocent US_cent'.split(' ').concat(Object.keys(TITLES));
// the region of the phone, its currency, the parts of the world, and what is typed: the word, the currency that comes first
const LANGS = { en: ['en-US', 'USD', 'Asia and the Middle East|Europe|South America|North and Central America, the Caribbean|Africa|Oceania|Other currencies', 'Peru PEN,germany EUR,₫ VND,dong VND,kenya KES,Jamaica JMD,cfa XAF,paanga TOP,pa’anga TOP'], ja: ['ja-JP', 'JPY', 'アジア・中東|ヨーロッパ|南米|北米・中米・カリブ海|アフリカ|オセアニア|その他の通貨', 'ペルー PEN,ぺるー PEN,ドイツ EUR,ドル USD,ドバイ AED,ソル PEN,twd TWD,エジプト EGP,けにあ KES,フィジー FJD,カメルーン XAF,キューバ CUP'],
  de: ['de-CH', 'CHF', 'Asien und Naher Osten|Europa|Südamerika|Nord- und Mittelamerika, Karibik|Afrika|Ozeanien|Andere Währungen', 'Peru PEN,Arabische AED,Rubel BYN,Ägypten EGP,Marokko MAD'], es: ['es-PE', 'PEN', 'Asia y Oriente Medio|Europa|América del Sur|América del Norte, América Central y el Caribe|África|Oceanía|Otras monedas', 'peru PEN,Alemania EUR,guarani PYG,cuba CUP'],
  fr: ['fr-FR', 'EUR', 'Asie et Moyen-Orient|Europe|Amérique du Sud|Amérique du Nord, Amérique centrale et Caraïbes|Afrique|Océanie|Autres devises', 'Pérou PEN,perou PEN,suisse CHF,Sénégal XOF,maroc MAD,tunisie TND'], it: ['it-IT', 'EUR', 'Asia e Medio Oriente|Europa|America del Sud|America del Nord, America centrale e Caraibi|Africa|Oceania|Altre valute', 'Perù PEN,sterlina GBP,Egitto EGP'],
  id: ['id-ID', 'IDR', 'Asia dan Timur Tengah|Eropa|Amerika Selatan|Amerika Utara, Amerika Tengah, dan Karibia|Afrika|Oseania|Mata uang lain', 'Peru PEN,Vietnam VND,Mesir EGP'], ko: ['ko-KR', 'KRW', '아시아·중동|유럽|남미|북미·중미·카리브해|아프리카|오세아니아|기타 통화', '페루 PEN,독일 EUR,케냐 KES'],
  'pt-BR': ['pt-BR', 'BRL', 'Ásia e Oriente Médio|Europa|América do Sul|América do Norte, América Central e Caribe|África|Oceania|Outras moedas', 'Peru PEN,Alemanha EUR,Angola AOA,moçambique MZN'], 'zh-TW': ['zh-TW', 'TWD', '亞洲與中東|歐洲|南美洲|北美洲、中美洲與加勒比海|非洲|大洋洲|其他貨幣', '秘魯 PEN,德國 EUR,埃及 EGP,斐濟 FJD'] };
const only = ARGS.langs('');
const st = (p) => p.evaluate(() => { const c = document.getElementById('convpane'), [a, b] = c.querySelectorAll('.cp-row input'), [ua, ub] = c.querySelectorAll('.cp-row .cur-btn'); return { a: a.value, b: b.value, ua: ua.dataset.code, ub: ub.dataset.code, msg: c.querySelector('.geo-msg').textContent }; });
const answered = async (p) => { await sleep(500); await p.waitForFunction(() => { const c = document.getElementById('convpane'); return c.querySelectorAll('.cp-row input')[1].value || c.querySelector('.geo-msg').textContent; }, null, { timeout: 20000 }).catch(() => {}); await sleep(400); return st(p); };
const conv = async (p, kind) => { await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 }); if (kind) await setKind(p, kind); };
const setKind = async (p, k) => { await p.evaluate((k) => { const c = document.querySelector('#convpane [data-kind="' + k + '"]'); if (c) c.click(); else { const s = document.querySelector('#convpane .conv-kinds select'); s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, k); await sleep(300); };
const openPick = async (p, i) => { await p.click('#convpane .cp-row:nth-child(' + (i + 1) + ') .cur-btn'); await p.waitForSelector('.panel.open .cur-row'); await sleep(350); };
const rows = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cur-row'), (x) => [x.dataset.code, x.querySelector('.cur-name').firstChild.textContent, (x.querySelector('small') || {}).textContent || '', x.querySelector('b').textContent]));
const find = async (p, q) => { await p.fill('.panel.open .cur-head input', q); await sleep(120); return rows(p); };
const pick = async (p, i, q) => { await openPick(p, i); await find(p, q); await p.keyboard.press('Enter'); return answered(p); };
const type = async (p, v) => { await p.evaluate((v) => { const x = document.querySelector('#convpane .cp-row input'); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, v); await sleep(250); return answered(p); };
const last = (p) => p.evaluate(() => { const l = Array.from(document.querySelectorAll('#history .h-item'), (x) => x.innerText.replace(/\s+/g, ' ').trim()); return l[l.length - 1] || ''; });
const num = (t) => Number(String(t).replace(/−/g, '-').replace(/[^\d.-]/g, ''));
(async () => {
  const browser = await chromium.launch();
  try {
    for (const L of only.length ? only : Object.keys(LANGS)) {
      const [locale, mine, names, words] = LANGS[L], H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: L, numfmt: 'dot', locale }), p = H.page;
      await conv(p, 'Currency'); await openPick(p, 0);
      const parts = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cur-part'), (s) => ({ id: s.dataset.part, name: s.querySelector('h2').textContent, its: Array.from(s.querySelectorAll('.cur-row'), (r) => r.dataset.code) }))), flat = await rows(p);
      const by = Object.fromEntries(parts.map((x) => [x.id, x.its])), world = [].concat(by.asia, by.europe, by.south, by.north, by.africa, by.oceania, by.other), sorted = ['asia', 'europe', 'south', 'north', 'africa', 'oceania'].every((k) => by[k].every((x, i) => !i || by[k][i - 1] < x));
      C.check('UP01 ' + L, 'each currency once in the parts of the world, ' + mine + ' first of the usual ones', world.length === ALL.length && ALL.every((c) => world.includes(c)) && by.usual[0] === mine && by.usual.length >= 9 && sorted && names === ['asia', 'europe', 'south', 'north', 'africa', 'oceania', 'other'].map((k) => parts.find((x) => x.id === k).name).join('|')
        && by.south.length === 12 && by.africa.length === 40 && by.other.join(' ') === 'BTC eurocent US_cent' && ALL.length === 150 && by.asia.includes('JPY') && by.europe.includes('EUR'), { n: world.length, missing: ALL.filter((c) => !world.includes(c)), usual: by.usual.join(' '), parts: parts.map((x) => x.name + ' ' + x.its.length) });
      const english = L === 'en' ? [] : flat.filter(([c, t]) => TITLES[c] === t), none = flat.filter(([, t]) => !t), name = new Map(flat.map((x) => [x[0], x[1]]));
      C.check('UP02 ' + L, 'a name for each, in the language', !english.length && !none.length && new Set(name.values()).size === name.size, { english, none, shown: ['PEN', 'VND', 'UAH', 'USD'].map((c) => name.get(c)).join(' | ') });
      const bad = [], seen = []; for (const w of words.split(',')) { const [q, want] = w.split(' '), r = await find(p, q); seen.push(q + ': ' + r.slice(0, 3).map((x) => x[0] + (x[2] ? ' (' + x[2] + ')' : '')).join(' ')); if (!r[0] || r[0][0] !== want) bad.push(w); }
      C.check('UP03 ' + L, seen.join(' | '), !bad.length, { bad });
      await p.evaluate(() => window.qalcBack()); await sleep(300);
      if (['ja', 'en', 'es', 'de', 'fr'].includes(L)) {
        await setKind(p, 'Length'); await openPick(p, 0);
        const more = { es: { pulgadas: 'in', pies: 'ft', millas: 'mi', grado: 'deg', soles: 'PEN', 'S/': 'PEN', Bs: 'BOB', libras: 'lb', litros: 'L' }, de: { fuss: 'ft', Meilen: 'mi', Stunden: 'h', Grad: 'deg' }, fr: { pouces: 'in', pieds: 'ft', degrés: 'deg' } }[L]; // (as they are typed in a calculation, the plurals too)
        const U = more || (L === 'ja' ? { '℃': 'oC', '°C': 'oC', えん: 'JPY', 馬力: 'hp PS', 坪: '坪', hPa: 'hPa', ヘクトパスカル: 'hPa', m2: 'sqm', 平米: 'sqm', mg: 'mg', マイル: 'mi', ポンド: 'GBP lb', 圧力: 'Pa', 燃費: 'km/L', 摂氏: 'oC', しゃく: '尺', Ω: 'ohm', kw: 'kW', kmh: 'km_p_h', 円: 'JPY' } : { horse: 'hp', psi: 'psi', pound: 'GBP lb', kwh: 'kW_h', celsius: 'oC', mpg: 'mpgUS', pressure: 'Pa', mi: 'mi', milligram: 'mg', μm: 'um_c', um: 'um_c', kmh: 'km_p_h', inches: 'in', feet: 'ft', miles: 'mi' }), wrong = [];
        for (const [q, want] of Object.entries(U)) { const r = (await find(p, q)).map((x) => x[0]); if (!want.split(' ').every((w, i) => r[i] === w)) wrong.push(q + ': ' + r.slice(0, 4)); }
        const none2 = await p.evaluate(() => { const f = document.querySelector('.panel.open .cur-head input'); f.value = 'qqqq'; f.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('.panel.open .cur-list').textContent; });
        C.check('UP04 ' + L, Object.keys(U).length + ' words find their unit; nothing for qqqq: “' + none2 + '”', !wrong.length && none2.length > 5, wrong);
        await p.evaluate(() => window.qalcBack()); await sleep(300);
      }
      if (L === 'ja') {
        const r = []; r.push(await pick(p, 0, 'psi'), await pick(p, 1, 'hPa'), await pick(p, 0, 'PS'), await pick(p, 1, 'kW'), await pick(p, 1, '坪'), await pick(p, 0, 'mg'), await pick(p, 1, 'JPY'));
        const got = r.map((s) => s.ua + '>' + s.ub + '=' + s.b).join(' ');
        C.check('UP05', got, got === 'psi>hPa=68.947573 psi>hPa=68.947573 PS>W=735.49875 PS>kW=0.73549875 sqm>坪=0.3025 mg>kg_c=0.000001 USD>JPY=156.88', got);
        const m = {}; for (const [a, b, v] of [['PEN', 'JPY', '100'], ['USD', 'VND', '100'], ['EUR', 'KWD', '100'], ['UAH', 'EUR', '100'], ['IRR', 'JPY', '1'], ['JPY', 'USD', '5000'], ['LBP', 'USD', '1']]) { await pick(p, 0, a); await pick(p, 1, b); const s = await type(p, v); m[a + ' ' + b] = s.ua === a && s.ub === b ? s.b : JSON.stringify(s); }
        const ok = (k, lo, hi, re) => num(m[k]) > lo && num(m[k]) < hi && re.test(m[k]);
        C.check('UP06', JSON.stringify(m), ok('PEN JPY', 1500, 15000, /\.\d\d$/) && ok('USD VND', 1e6, 5e6, /^\d/) && ok('EUR KWD', 20, 60, /\.\d{3,5}$/) && ok('UAH EUR', 0.5, 10, /\.\d{2,4}$/) && ok('IRR JPY', 0, 0.01, /[1-9]/) && ok('JPY USD', 10, 100, /^\d+\.\d{2,4}$/) && ok('LBP USD', 0, 0.001, /[1-9]/), m);
        await pick(p, 0, 'PEN'); await pick(p, 1, 'JPY'); const shown = await type(p, '100'); C.check('UP06b', 'old rates are said: ' + shown.msg, /更新されていません/.test(shown.msg) && shown.msg.split('⚠').length === 2, shown.msg); await p.evaluate(() => document.querySelector('#convpane .cp-row input').focus()); await p.keyboard.press('Enter'); await sleep(1500); const kept = await last(p);
        await keyMode(p, 'func'); await p.evaluate(() => { const e = document.getElementById('expr'); e.focus(); e.value = '100 PEN to JPY'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(400); await enter(p, { after: 900 }); const typed = await last(p);
        const v = (t) => num((/[=≈] ?([^#]*?)(?: JPY)? ?(?:#|$)/.exec(t) || ['', ''])[1]); C.check('UP07', shown.b + ' | ' + kept + ' | ' + typed, /PEN to JPY/.test(kept) && Math.abs(v(kept) - num(shown.b)) < 0.01 && Math.abs(v(typed) - num(shown.b)) < 0.01, { kept: v(kept), typed: v(typed) });
        await conv(p); await pick(p, 0, 'ARS'); await type(p, '5000'); await p.reload(); await sleep(3000); await conv(p); const s8 = await answered(p); await openPick(p, 1); const top = await p.evaluate(() => { const s = document.querySelector('.panel.open .cur-part'); return s.dataset.part + ' ' + Array.from(s.querySelectorAll('.cur-row'), (x) => x.dataset.code).join(' '); });
        C.check('UP08', 'ARS → JPY, 5000 again; at the top ' + top, s8.ua === 'ARS' && s8.ub === 'JPY' && num(s8.a) === 5000 && !!s8.b && /^last ARS JPY PEN/.test(top), { s8, top }); await p.evaluate(() => window.qalcBack()); await sleep(300);
        const kinds = await p.evaluate(() => Array.from(document.querySelectorAll('#convpane [data-kind]'), (x) => x.dataset.kind).concat(Array.from(document.querySelectorAll('#convpane .conv-kinds select option'), (o) => o.value).filter(Boolean))), fails = [];
        for (const k of kinds) { await setKind(p, k); const s = await type(p, '2'); if (!s.b || (s.msg && k !== 'Currency')) fails.push([k, s]); }
        C.check('UP09', kinds.length + ' kinds, each with a pair that is converted', kinds.length > 20 && !fails.length, fails);
        await p.evaluate(() => { localStorage.setItem('qalc.lists.tab', JSON.stringify('units')); document.querySelector('#drawer button[data-menu="lists"]').click(); }); await p.waitForFunction(() => document.querySelectorAll('.panel.open .item').length > 50, null, { timeout: 30000 });
        const f = {}; for (const q of ['ペルー', 'ディナール', 'ヘクトパスカル', 'Vietnam']) { await p.fill('.panel.open input.search', q); await sleep(500); f[q] = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .item'), (x) => x.innerText.replace(/\s+/g, ' ').slice(0, 60)).join(' / ').slice(0, 300)); }
        C.check('UP11', 'found in the list of units', /PEN/.test(f['ペルー']) && /KWD/.test(f['ディナール']) && /hPa/.test(f['ヘクトパスカル']) && /VND/.test(f.Vietnam), f); await p.evaluate(() => window.qalcBack()); await sleep(300);
        await p.evaluate(() => document.querySelector('#drawer button[data-menu="tools"]').click()); await sleep(700); await p.evaluate(() => document.querySelector('.panel.open .tool-row[data-tool="fxstock"]').click()); await sleep(700); await p.click('.panel.open [data-pick="cur"]'); await p.waitForSelector('.panel.open .cur-row'); await sleep(300);
        const kg = await find(p, 'kg'), tw = await find(p, '台湾'); await p.keyboard.press('Enter'); await sleep(600); const cur = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('[data-k="cur"] input').value);
        C.check('UP12', 'the stock tool: 台湾 → ' + cur + ', and no kilogram there', tw[0][0] === 'TWD' && cur === 'TWD' && !kg.some((x) => x[0] === 'kg_c'), { kg, cur });
      }
      await H.ctx.close();
    }
    if (!only.length) {
      let H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: 'en', numfmt: 'dot', locale: 'en-EG' }); await conv(H.page, 'Currency'); await openPick(H.page, 0);
      const l = (await rows(H.page)).map((x) => x[0]); C.check('UP10', 'a phone in Egypt: EGP first', l[0] === 'EGP' && l.filter((c) => c === 'EGP').length === 2, l.slice(0, 4)); await H.ctx.close();
      for (const [L, w, h, big] of [['de', 320, 568, 0], ['de', 360, 740, 1], ['es', 740, 360, 0]]) {
        H = await lib.open(browser, BASE, C, { w, h, lang: L, numfmt: 'comma', locale: L, big }); const p = H.page, bad = [];
        const look = (at) => p.evaluate((at) => { const out = []; for (const b of document.querySelectorAll(at)) { const r = b.getBoundingClientRect(); if (!r.width) continue; if (r.height < 47.5) out.push(['low', b.textContent.slice(0, 20), r.height]); if (r.right > innerWidth + 1 && !b.closest('.cats')) out.push(['past the edge', b.textContent.slice(0, 20), r.right]); if (b.matches('.cur-row') && b.scrollWidth > b.clientWidth + 1) out.push(['cut', b.textContent.slice(0, 30)]); } if (document.querySelector('.panel.open .panel-body') && document.querySelector('.panel.open .panel-body').scrollWidth > innerWidth + 1) out.push(['wide', '']); return out; }, at);
        await conv(p, 'Currency'); await answered(p); bad.push(...await look('#convpane .cur-btn'), ...await p.evaluate(() => Array.from(document.querySelectorAll('#convpane .cur-name')).filter((x) => !x.hidden && (x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1)).map((x) => ['name cut', x.textContent]))); await openPick(p, 0); bad.push(...await look('.panel.open .cur-row, .panel.open .cur-head .cats button')); await find(p, 'Emir'); bad.push(...await look('.panel.open .cur-row')); await p.evaluate(() => window.qalcBack()); await sleep(300);
        await setKind(p, 'Radioactivity'); await openPick(p, 1); bad.push(...await look('.panel.open .cur-row, .panel.open .cur-head .cats button')); C.check('UP13 ' + L + ' ' + w + (big ? ' text 200 %' : ''), 'whole, and 48 px', !bad.length, bad.slice(0, 6)); await H.ctx.close();
      }
      H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: 'en', numfmt: 'dot', locale: 'en-US' }); const p = H.page; await keyMode(p, 'func'); await p.evaluate(() => { const e = document.getElementById('expr'); e.focus(); e.value = 'm := 2'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await p.keyboard.press('Enter'); await sleep(1500);
      await conv(p); const a = await pick(p, 0, 'mA'), b = await pick(p, 1, 'mg'), c = await pick(p, 0, 'bel'); C.check('UP14', 'm := 2: 1 ' + a.ua + ' = ' + a.b + ' ' + a.ub + ', 1 ' + b.ua + ' = ' + b.b + ' ' + b.ub + '; 1 bel = ' + c.b + ' ' + c.ub, a.ua === 'mA' && a.ub === 'A' && a.b === '0.001' && b.ua === 'kg_c' && b.ub === 'mg' && num(b.b) === 1e6 && c.ub === 'dB' && c.b === '10', { a, b, c }); await H.ctx.close();
      H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: 'en', numfmt: 'dot', locale: 'en-US' }); { const q = H.page, l = []; for (const e of ['20 dB', '3 dB + 3 dB', '1 bel to dB', '#1 * 2']) { await q.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new Event('input', { bubbles: true })); }, e); await sleep(300); await q.keyboard.press('Enter'); for (let i = 0; i < 40; i++) { await sleep(300); if (i > 3 && /[=≈]/.test(await last(q)) && (await last(q)) !== l[l.length - 1]) break; } l.push(await last(q)); } // (until the line is there: the first one waits for the names)
        C.check('UP16', l.map((x) => x.slice(0, 26)).join(' | '), /= 20 dB/.test(l[0]) && /= 6 dB/.test(l[1]) && /[=≈] 10 dB/.test(l[2]) && /= 40 dB/.test(l[3]), l); await H.ctx.close(); }
      for (const [n, recent] of [['none', undefined], ['an object', { a: 1 }], ['names that are no more', ['zz', 5, null, 'km_c']]]) {
        const H2 = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: 'en', numfmt: 'dot', locale: 'en-US', store: Object.assign({ settings: { angle: 'deg', auto_rates: false }, conv: { kind: 'Length', a: 'mi', b: 'm', va: '3' }, 'conv.recent': [{ kind: 'Length', a: 'mi', b: 'm' }] }, recent === undefined ? {} : { 'units.recent': recent }) }), q = H2.page;
        await conv(q); const s = await answered(q); await openPick(q, 0); const top = await q.evaluate(() => document.querySelector('.panel.open .cur-part').dataset.part + ' ' + document.querySelectorAll('.panel.open .cur-row.on').length); C.check('UP15', 'kept: ' + n + ': 3 ' + s.ua + ' = ' + s.b + ' ' + s.ub + ', at the top ' + top, s.ua === 'mi' && s.ub === 'm' && num(s.b) === 4828.032 && top === (n[0] === 'n' && n !== 'none' ? 'last 2' : 'usual 2'), { s, top }); await H2.ctx.close();
      }
    }
  } finally { await browser.close(); }
  C.done();
})().catch((e) => { console.error(e); process.exit(1); });
