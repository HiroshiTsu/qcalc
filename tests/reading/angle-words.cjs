// The unit of an angle after a function without brackets is of the angle (SD-1, 2026-12-28): sin30度, sin 30 degrees, sen 30 grados were sin(30) × 1°: 0.5° in degrees, −0.988° in radians.
// In the ten languages, six functions, the words for a degree, and in English the other units of an angle: each is read as the same with brackets, sin(30 deg), and some are worked out, in degrees and in radians.
// node tests/reading/angle-words.cjs [ROOT]   Exit code 1: one differs; 2: nothing was compared
'use strict';
const path = require('node:path'), fs = require('node:fs'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../..'));
const LANGS = { en: ['en-US', 'dot', 'deg degree degrees rad radian radians gra gradian gradians gon arcmin mrad'], ja: ['ja-JP', 'dot', '度'], ko: ['ko-KR', 'dot', '도'], 'zh-TW': ['zh-TW', 'dot', '度'], de: ['de-DE', 'comma', 'Grad'], es: ['es-ES', 'comma', 'grados'],
  fr: ['fr-FR', 'comma', 'degrés'], it: ['it-IT', 'comma', 'gradi'], 'pt-BR': ['pt-BR', 'comma', 'graus'], id: ['id-ID', 'comma', 'derajat'] };
// (… N: the angle, with the unit W or in brackets)
const FORMS = ['F N W', 'F² N W', '2 F N W + 1', 'F N W × 3', 'F N W / 2', 'F N W + cos 60 W', 'F N W cos 60 W', '√(F N W)', 'F -N W', 'F N W = 1/2'], SENO = new Set(['es', 'it', 'pt-BR']);
let compared = 0, stopped = 0, wrong = 0;
const bad = (what, ...more) => { wrong++; if (wrong < 40 || process.argv.includes("--all")) console.log('DIFFERS ' + what + '\n    ' + more.join('\n    ')); }, at = {};
for (const [lang, [loc, nf, words]] of Object.entries(LANGS)) {
  const P = pageVm(path.join(ROOT, 'app/assets'), loc, nf, lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };'), Q = P.qa || P, f = path.join(ROOT, 'app/assets/words-' + lang + '.js');
  if (fs.existsSync(f)) { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); Q.core.localwords.useWords(w.QCALC_WORDS[lang]); }
  const read = at[lang] = (t) => { const p = Q.formatProblem(t); if (p) return 'refused: ' + p.slice(0, 80); const g = Q.engineForm(Q.normalizeExpr(t)); return g.error ? 'refused: ' + g.error.slice(0, 80) : g.expr; }, same = (e) => e.replace(/\(-(\d[\d.]*|x)\)\*(\w+)/g, '-($1*$2)'); // (−30 deg: −30 of them, or 30 of them less)
  for (const F of ['sin', 'cos', 'tan', 'cot', 'sec', 'csc'].concat(SENO.has(lang) ? ['sen', 'tg'] : [])) for (const n of ['30', '45', '12' + (nf === 'comma' ? ',' : '.') + '5', 'x']) for (const W of words.split(' ')) for (const form of FORMS) {
    if (n === 'x' && (lang !== 'en' || form.includes('='))) continue;
    // (30度: with no space, and with one; 2 F: sin30度 has none before the number either)
    for (const s of new Set([form, form.replace(/ W/g, 'W'), form.replace(/F N W/g, 'FNW')])) {
      if (n === 'x' && s !== form) continue;
      if (/FNW/.test(s) && ((lang === 'en' && !/^deg/.test(W)) || s.includes('='))) continue; // (sin30deg = 1/2 gives the name sin30deg a value)
      const put = (t, w) => t.replace(/F/g, F).replace(/N/g, n).replace(/W/g, w), x = read(put(s, W)), u = lang === 'en' ? W : 'deg', y = read(put(form.replace(/(-?N|60) W/g, '($1 W)'), u));
      compared++;
      if (/^refused/.test(x) && !/^refused/.test(y) && (/\dGrad/.test(put(s, W)) || (/^[a-z]/.test(words) && s.includes('FNW')) || (lang !== 'en' && /^2 F/.test(s)))) { stopped++; continue; } // (45Grad: deg or gra? tan45grados: no known name; 2 sin30度: the words put brackets round 2 sin30, so the tree stops)
      if (same(x) !== same(y) || /^refused/.test(y)) bad(lang + '  ' + put(s, W), 'read: ' + x, 'with brackets: ' + y);
    }
  }
}
// what stays: a function of another kind, a length
const STAY = { 'sin 30 km': 'sin(30)*km', 'asin 0.5 deg': 'asin(0.5)*deg', 'sin 2 x': 'sin(2)*x', 'ln 5 rad': 'ln(5)*rad' };
// (30度15分 was 30° × 15 min; the minutes of an angle, 2.3.2)
for (const [lang, t, want] of [['en', 'sin 30 deg 15 arcmin', 'sin((30*deg)+(15*arcmin))'], ['en', '30 degrees 15 minutes', '(30*deg)+(15*arcmin)'], ['en', 'sin 30 degrees 15 minutes 20 seconds', 'sin((30*deg)+(15*arcmin)+(20*arcsec))'], ['ja', 'sin 30度15分', 'sin((30*deg)+(15*arcmin))'], ['ja', '30度15分20秒', '(30*deg)+(15*arcmin)+(20*arcsec)'], ['ko', '30도 15분', '(30*deg)+(15*arcmin)'], ['zh-TW', '30度15分', '(30*deg)+(15*arcmin)'], ['es', '30 grados 15 minutos', '(30*deg)+(15*arcmin)'], ['de', '30 Grad 15 Minuten', '(30*deg)+(15*arcmin)'], ['fr', '30 degrés 15 minutes', '(30*deg)+(15*arcmin)'], ['it', '30 gradi 15 minuti', '(30*deg)+(15*arcmin)'], ['pt-BR', '30 graus 15 minutos', '(30*deg)+(15*arcmin)'], ['id', '30 derajat 15 menit', '(30*deg)+(15*arcmin)']]) { compared++; const got = at[lang](t); if (got !== want && got !== '(' + want + ')') bad(lang + '  ' + t, got, want); }
for (const [t, want] of Object.entries(STAY)) { compared++; if (at.en(t) !== want) bad(t, at.en(t), want); }
for (const t of ['sin(30) deg', 'sin 1/2 deg', 'sin 30 deg²', '(2 sin 30) deg', 'sin 30 deg 15']) { compared++; if (!/^refused/.test(at.en(t))) bad(t, at.en(t), 'refused'); }
(async () => {
  const { engineOf, Engine, OPTS } = require('./engine.cjs'), E0 = engineOf(ROOT);
  if (!E0.there) { console.log('no engine here: the values were not worked out'); if (process.env.CI) process.exit(2); }
  else {
    const E = new Engine(E0); await E.send({ cmd: 'init' });
    const VALUES = [['en', 'sin 30 degrees', 0.5], ['ja', 'sin30度', 0.5], ['ja', 'cos60度', 0.5], ['ja', 'tan45度 + 1', 2], ['ko', 'sin 30도', 0.5], ['zh-TW', 'sin30度', 0.5], ['es', 'sen 30 grados', 0.5], ['de', 'sin 30 Grad', 0.5], ['fr', 'cos 60 degrés', 0.5], ['it', 'sen 30 gradi', 0.5], ['pt-BR', 'sen 30 graus', 0.5], ['id', 'sin 30 derajat', 0.5], ['en', 'sin 0.5 rad', Math.sin(0.5)], ['en', 'cos 100 gon + 1', 1]];
    for (const angle of ['deg', 'rad']) for (const [lang, t, want] of VALUES) {
      const r = await E.ask({ cmd: 'calc', expr: at[lang](t), opts: Object.assign({}, OPTS, { angle }), store: false, timeout: 3000, max_chars: 200 }), said = String(r && r.result), got = parseFloat(said.split(/ [=≈] /).pop().replace('−', '-').replace(/^1\/2$/, '0.5'));
      compared++;
      if (!(Math.abs(got - want) < 1e-9) || /[°a-z]/i.test(said)) bad(lang + '  ' + t + ' (' + angle + ')', said, String(want));
    }
    E.p.kill();
  }
  console.log(JSON.stringify({ compared, stopped, wrong }));
  process.exit(wrong ? 1 : compared > 2000 ? 0 : 2);
})().catch((e) => { console.error(e); process.exit(2); });
