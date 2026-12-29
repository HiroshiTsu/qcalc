// The word of a number is of the number (SD-3, 2026-12-28): √4 million was 2 × 10⁶ (√4 mil 2000), ln 2 million 693,147, round 2.7 thousand 3000, 2 million^2 2 × 10¹², without a word, in 2.3.0 too.
// The words of the ten languages for large numbers, after a function without brackets and before a power, are read as the same number in digits is; the values are worked out by the engine.
// node tests/reading/scale-words.cjs [ROOT]   Exit code 1: one differs; 2: nothing was compared
'use strict';
const path = require('node:path'), fs = require('node:fs'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv.slice(2).find((x) => !x.startsWith('-')) || path.join(__dirname, '../..'));
const LANGS = {
  en: ['en-US', 'dot', { hundred: 1e2, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12, dozen: 12 }], ja: ['ja-JP', 'dot', { 千: 1e3, 万: 1e4, 百万: 1e6, 億: 1e8 }], ko: ['ko-KR', 'dot', { 천: 1e3, 만: 1e4, 백만: 1e6, 억: 1e8 }], 'zh-TW': ['zh-TW', 'dot', { 千: 1e3, 萬: 1e4, 百萬: 1e6, 億: 1e8 }],
  de: ['de-DE', 'comma', { Tausend: 1e3, Millionen: 1e6, Milliarden: 1e9 }], es: ['es-ES', 'comma', { mil: 1e3, millones: 1e6 }], fr: ['fr-FR', 'comma', { mille: 1e3, millions: 1e6, milliards: 1e9 }], it: ['it-IT', 'comma', { mila: 1e3, milioni: 1e6, miliardi: 1e9 }], 'pt-BR': ['pt-BR', 'comma', { mil: 1e3, milhões: 1e6, bilhões: 1e9 }], id: ['id-ID', 'comma', { ribu: 1e3, juta: 1e6, miliar: 1e9 }]
};
const FORMS = { '√N': Math.sqrt, 'sqrt N': Math.sqrt, 'cbrt N': Math.cbrt, 'ln N': Math.log, 'lg N': Math.log10, 'abs -N': (n) => n, 'round N': (n) => n, 'floor N': (n) => n, '√N + 1': (n) => Math.sqrt(n) + 1, '2 √N': (n) => 2 * Math.sqrt(n), 'N^2': (n) => n * n, 'N²': (n) => n * n, '1 + N^2': (n) => 1 + n * n };
let compared = 0, stopped = 0, wrong = 0;
const bad = (what, ...more) => { wrong++; if (wrong < 60) console.log('DIFFERS ' + what + '\n    ' + more.join('\n    ')); };
(async () => {
  const { engineOf, Engine, OPTS } = require('./engine.cjs'), E0 = engineOf(ROOT);
  if (!E0.there) { console.log('no engine here'); process.exit(process.env.CI ? 2 : 0); }
  const E = new Engine(E0); await E.send({ cmd: 'init' });
  for (const [lang, [loc, nf, words]] of Object.entries(LANGS)) {
    const P = pageVm(path.join(ROOT, 'app/assets'), loc, nf, lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };'), Q = P.qa || P, f = path.join(ROOT, 'app/assets/words-' + lang + '.js');
    if (fs.existsSync(f)) { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); Q.core.localwords.useWords(w.QCALC_WORDS[lang]); }
    for (const [w, size] of Object.entries(words)) for (const k of [4, 27, 2.5]) for (const [form, right] of Object.entries(FORMS)) for (const gap of /[^\x00-\xff]/.test(w) && !/õ/.test(w) ? ['', ' '] : [' ']) {
      if (/round|floor/.test(form) && !Number.isInteger(k * size)) continue;
      const t = form.replace('N', String(k).replace('.', nf === 'comma' ? ',' : '.') + gap + w); compared++;
      const p = Q.formatProblem(t), g = p ? { error: p } : Q.engineForm(Q.normalizeExpr(t));
      if (g.error) { stopped++; if (process.argv.includes('--stopped')) console.log('stopped  ' + lang + '  ' + t + '  ' + g.error.slice(0, 90)); continue; }
      const r = await E.ask({ cmd: 'calc', expr: '(' + g.expr + ') + 0.0', opts: Object.assign({}, OPTS, { angle: 'rad', approx: 'always', fraction: 'decimal' }), store: false, timeout: 4000, max_chars: 200 }), s = String(r && r.result).split(/ [=≈] /).pop().replace(/[ \u2009,]/g, '').replace(/×10\^?/, 'e').replace(/−/g, '-'), n = Number(s.replace(/e\((-?\d+)\)/, 'e$1')), want = right(k * size);
      if (!(Math.abs(n - want) <= 1e-9 * Math.max(1, Math.abs(want)))) bad(lang + '  ' + t, 'read: ' + g.expr + ' = ' + s, 'right: ' + want);
    }
  }
  E.p.kill();
  console.log(JSON.stringify({ compared, stopped, wrong }));
  process.exit(wrong ? 1 : compared > 800 ? 0 : 2);
})().catch((e) => { console.error(e); process.exit(2); });
