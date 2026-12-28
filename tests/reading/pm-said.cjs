// One uncertain value in the ways that people write it, in the ten languages (2.3.2, ER-11 … ER-13): 100 ± 5, 100±5, 100 +/- 5, 100 plus or minus 5, 100 más o menos 5, 100プラスマイナス5; with a unit
// after both or after the last, with an error in per cent, and money by its sign and by its code, before and after: $100 ± $5 (it was $ × (100 ± $) × 5), $100 USD (it was in ¥²), 100 USD ± 5 USD.
// Each has to have the answer of (100 ± 5) × 1 of its unit, letter for letter.
// node tests/reading/pm-said.cjs [--n 60] [--seed 1] [--list]   n: texts of each language. Exit code 1: one differs or is refused; 2: nothing was compared
'use strict';
const path = require('node:path');
const ROOT = path.join(__dirname, '../..'), { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); }, N = opt('n', 60);
let seed = opt('seed', 1) * 48271 % 2147483647;
const rnd = (a, b) => { seed = seed * 48271 % 2147483647; return a + seed % (b - a + 1); }, pick = (l) => l[rnd(0, l.length - 1)];
const LOCALE = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' };
const SAID = { en: ['plus or minus', 'plus-or-minus', 'give or take', 'plus/minus'], ja: ['プラスマイナス', 'プラス・マイナス'], ko: ['플러스마이너스', '플러스 마이너스'], 'zh-TW': ['正負', '加減'], de: ['plus minus', 'plusminus', 'plus/minus', 'plus oder minus'], es: ['más o menos', 'más menos', 'mas o menos'], fr: ['plus ou moins'], it: ['più o meno', 'piu o meno'], 'pt-BR': ['mais ou menos', 'mais menos'], id: ['plus minus', 'kurang lebih', 'plus/minus'] };
const GLUED = /^(?:ja|zh-TW)$/, UNITS = ['', '', 'm', 'cm', 'kg', 'h', 'km/h', '°C', 'V', 'N·m', 'W/(m·K)', 'm²', 'g/mL'], COINS = [['$', 'USD'], ['€', 'EUR'], ['£', 'GBP'], ['¥', 'JPY'], ['₩', 'KRW']];
// [the text, the value it is]
function one(lang) {
  const v = pick(['5', '12', '100', '250', '3.5', '0.8', '1.25', '1000']), w = pick(['1', '0.2', '0.05', '3', '0.5']), pct = pick(['1', '5', '2.5']), said = rnd(0, 2) ? pick(SAID[lang]) : '', sign = said ? pick(GLUED.test(lang) ? [said, ' ' + said + ' '] : [' ' + said + ' ']) : pick(['±', ' ± ', ' ± ', ' +/- ', '+/-']);
  const part = rnd(0, 3) === 0;
  if (rnd(0, 2) === 0) { // money
    const [c, code] = pick(COINS), amount = (n) => pick([c + n, c + n, n + ' ' + c, n + c, c + ' ' + n, n + ' ' + code, code + ' ' + n, c + n + ' ' + code, n + ' ' + c + ' ' + code, code + ' ' + c + n]);
    if (part) return [amount(v) + sign + pct + '%', '(' + v + '±' + (v * pct / 100) + ') ' + code];
    const a = amount(v);
    return [a + sign + (/^\p{Sc}[\d.]+$/u.test(a) && rnd(0, 3) === 0 ? w : amount(w)), '(' + v + '±' + w + ') ' + code];
  }
  const u = pick(UNITS), at = (n) => n + (u ? pick([' ', ' ', '']) + u : '');
  if (part) return [at(v) + sign + pct + '%', '(' + v + '±' + (v * pct / 100) + ')' + (u && ' ' + u)];
  return [(u && rnd(0, 1) ? at(v) : v) + sign + at(w), '(' + v + '±' + w + ')' + (u && ' ' + u)];
}
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.log('no engine here: not run'); process.exit(process.env.CI ? 2 : 0); }
  const E = new Engine(at); await E.send({ cmd: 'init' });
  let compared = 0, wrong = 0;
  for (const lang of Object.keys(SAID)) {
    const dot = /^(?:en|ja|ko|zh-TW)$/.test(lang), P = pageVm(path.join(ROOT, 'app/assets'), LOCALE[lang], dot ? 'dot' : 'comma', lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem };', {}), seen = new Set();
    const answer = async (typed) => { const t = dot ? typed : typed.replace(/(?<=\d)\.(?=\d)/g, ','), no = P.formatProblem(t), f = no ? { error: no } : P.engineForm(P.normalizeExpr(t)); if (f.error) return 'refused: ' + f.error; const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: Object.assign({}, OPTS, { mixed_units: false }), store: false, timeout: 3000, max_chars: 300 }); return r ? String(r.result) : 'no answer'; };
    for (let i = 0; i < N; i++) {
      const [t, same] = one(lang);
      if (seen.has(t)) continue;
      seen.add(t); compared++;
      const got = await answer(t), want = await answer(same);
      if (got !== want || !want.includes('±')) { wrong++; if (wrong < 60) console.log('DIFFERS ' + lang + '  ' + t + '\n    ' + got + '\n    ' + want + '  ' + same); } else if (process.argv.includes('--list')) console.log(lang + '  ' + t + '  →  ' + got);
    }
  }
  console.log(JSON.stringify({ compared, wrong }));
  process.exit(wrong ? 1 : compared ? 0 : 2);
})();
