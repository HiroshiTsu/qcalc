// (PA-1) A price for an amount, times an amount of the same kind, in the ten languages: 1 hour $20 × 8 hours, 1 Stunde 50 Euro × 8 Stunden, 100グラム200円 × 350グラム. Until 2.3.1 the three were multiplied,
// 325,309,896,291 ¥·s², without a word. Every unit word of every table (and the English and Japanese ones) with every other of the same kind, in the four orders and with the two signs: refused, or the
// same amount of money as (price ÷ amount) × amount written with signs. What is no price is left: another kind beside it stays the product that it was.
//   node tests/reading/price-ways.cjs [ROOT] [--every 1]
'use strict';
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path'), args = process.argv.slice(2).filter((x) => x[0] !== '-' && !/^\d+$/.test(x)), ROOT = path.resolve(args[0] || path.join(__dirname, '../..')), i = process.argv.indexOf('--every'), EVERY = i < 0 ? 1 : Number(process.argv[i + 1]);
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const LOC = { es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const MONEY = { es: ['5 euros', 'EUR'], 'pt-BR': ['5 reais', 'BRL'], fr: ['5 euros', 'EUR'], it: ['5 euro', 'EUR'], de: ['5 Euro', 'EUR'], id: ['5 rupiah', 'IDR'], en: ['5 dollars', 'USD'], ja: ['5円', 'JPY'], ko: ['5원', 'KRW'], 'zh-TW': ['5台幣', 'TWD'] };
const OWN = { en: 'hour hours minute minutes day days kg kilo kilos gram grams g pound pounds ounce ounces m meter meters foot feet yard yards mile miles liter liters gallon gallons cup cups acre acres dozen kWh'.split(' '), ja: '時間 分 日 キログラム グラム kg g メートル m センチ リットル L ミリリットル 平米 坪 キロメートル'.split(' ') };
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.log('no engine here: skipped'); process.exit(process.env.CI ? 1 : 0); }
  const E = new Engine(at), bad = [], sum = {}; await E.send({ cmd: 'init' });
  for (const lang of Object.keys(LOC)) {
    const w = {}, f = path.join(ROOT, 'app/assets', 'words-' + lang + '.js'); if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(w);
    const L = w.QCALC_WORDS && w.QCALC_WORDS[lang], P = pageVm(path.join(ROOT, 'app/assets'), LOC[lang], 'dot', lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };');
    if (L && L.units && P.core.localwords) P.core.localwords.useWords(L);
    const cjk = /ja|ko|zh/.test(lang), j = cjk ? '' : ' ', sp = lang === 'ko' ? ' ' : j, [m, code] = MONEY[lang], S = sum[lang] = { asked: 0, right: 0, refused: 0 };
    const unit = new Map(); // (word → the unit it stands for, as the page reads it)
    const words = OWN[lang] || L.units.split('|').flatMap((p) => p.slice(0, p.lastIndexOf('=')).split(','));
    for (const x of words) { if (P.formatProblem('1' + j + x)) continue; const e = P.normalizeExpr('1' + j + x), u = /^1 ?(\D\S*(?:\^\d)?)$/.exec(e); if (u) unit.set(x, u[1]); }
    const kind = new Map(), k = (u) => { if (!kind.has(u)) kind.set(u, P.core.localwords.kindOf(u) || (/[坪]/.test(u) ? u : null)); return kind.get(u); };
    const list = Array.from(unit).filter(([, u]) => k(u) && k(u) !== '$' && k(u) !== 'one' && !/^[°%]/.test(u)), ask = new Map(); let n = 0;
    const value = async (t) => { if (ask.has(t)) return ask.get(t); const g = P.engineForm(t); if (g.error) return null; const r = await E.ask({ cmd: 'calc', expr: g.expr, opts: Object.assign({}, OPTS, { units: 'base' }), store: false, timeout: 4000, max_chars: 200 }); const v = r && r.ok ? String(r.result) : null; ask.set(t, v); return v; };
    for (const [x, u] of list) for (const [y, v] of list) {
      if (k(u) !== k(v) || !eachOf(lang + ' ' + x + ' ' + y, EVERY)) continue; n++;
      const a = ['1', '2'][n % 2] + j + x, b = '3' + j + y, one = a.startsWith('1') ? u : '(2 ' + u + ')', want = await value('5 ' + code + '/' + one + ' * 3 ' + v);
      const forms = [[a + sp + m + ' × ' + b, 1], [m + sp + a + ' × ' + b, cjk ? 0 : 1], [b + ' × ' + a + sp + m, 1], [a + sp + m + '*' + b, 1]];
      const t = forms[n % 4]; if (!t[1]) continue; S.asked++;
      const p = P.formatProblem(t[0]); if (p) { S.refused++; bad.push(lang + '  ' + t[0] + '  refused: ' + p.slice(0, 60)); continue; }
      const got = await value(P.normalizeExpr(t[0])); if (got !== want) bad.push(lang + '  ' + t[0] + '  ' + P.normalizeExpr(t[0]) + '  ' + got + ', not ' + want); else S.right++;
    }
  }
  for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
  console.log(JSON.stringify(sum)); console.log(JSON.stringify({ checked: Object.values(sum).reduce((a, s) => a + s.right, 0), wrong: bad.length })); E.p.kill(); process.exit(bad.length || Object.values(sum).some((s) => s.asked < 20) ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.stack).slice(0, 400)); process.exit(1); });
