// DW-9 (2.3.1): words that the reader (core/src/spoken.ts) made an expression of and the gate (core/src/evidence.ts) refused do not go to the engine as they
// were typed: "3^2 factorial" was 9 there, with "factorial" left out. Every sentence of a word with a value (English and Japanese words, on the pages of the
// 10 languages), read by the page's own code: it is read by a reader that nothing refuses, or the page says that it cannot be read.
//   RW1  refused by the gate, not read by the words of the language, and not a word said, or left as typed for the boxes of the tools (normalizeExpr): 0
//   RW2  the ones of DW-9 as they are to be read, and the ones that are to be stopped
// Run: node tests/reading/refused-words.cjs [the root of another tree]   (about 30 seconds)
const path = require('path'), fs = require('fs'), ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), A = path.join(ROOT, 'app', 'assets');
const { pageVm } = require('../lib/page-vm.cjs');
const LOC = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const V = ['7', '1,500', '1 500', '1/2', '2 1/2', '2½', '-5', '50%', '3^2', '3²', '2^-3', '10^3', '1.5×10^3', '5!', '3!²', '|−4|', '√16', 'sqrt(9)', 'sin(1)', '(2+3)', '2(8)', '2x', '2π', 'x', 'ans', '#1', '1e3', '0x10', '$20', '12 kg', '5 km', '16 m²', '5 ft 3 in', '3:30', '30°', '5±1', '4 choose 2', '2 thousand 500'];
const F = ['{} factorial', '{} squared', '{} cubed', '{} squared factorial', '{} factorial times 2', '2 + {} factorial', 'square root of {}', 'cube root of {}', 'half of {}', 'sine of {}', 'natural log of {}', '{} to the power of 3', '2 to the power of {}', '{} to the 4th', '{} divided by 4', '100 divided by {}', '{} times 3', '{} plus 5', '{} minus 5', 'add {} and 10', 'subtract {} from 100', '{} percent of 80', '20% of {}', '10% off {}', '{} over 4', '{} point 5', 'three plus {}', 'what is {} times 2',
  '{}の階乗', '{} 階乗', '{}の2乗', '{}の2乗の階乗', 'ルート{}', '{}の平方根', '{}の半分', '{}足す3', '100割る{}', '{}掛ける2', '{}の3割', '200の{}'];
let asked = 0, refused = 0; const silent = [], wrong = [], read = [];
for (const lang of Object.keys(LOC)) {
  const P = pageVm(A, LOC[lang], 'auto', lang, [], 'window.qa = { normalizeExpr, formatProblem, normalizeJa, toInternal, core: QalcCore };'), C = P.core, wf = path.join(A, 'words-' + lang + '.js');
  if (fs.existsSync(wf)) { const w = {}; new Function('window', fs.readFileSync(wf, 'utf8'))(w); C.localwords.useWords(w.QCALC_WORDS[lang]); }
  for (const f of F) for (const v of V) {
    const t = f.replace('{}', v), w = C.lex.wholeNumbers(P.toInternal(P.normalizeJa(t)).trim()); asked++;
    const e = w && C.spoken.spokenExpr(w); if (!e || typeof C.voice.ofVoice(w, e) === 'string' || C.localwords.localExpr(w)) continue;
    refused++; { const n = P.normalizeExpr(t); if (!P.formatProblem(t) && C.phrases && C.phrases.phraseExpr(w, (x) => x, [])) { read.push([lang + '\t' + t, n, e]); continue; } } // (2.3.2: 10% off 3², half of 16 m²: read by phrases.ts; its value is compared below)
    if (!P.formatProblem(t) || C.tree.parse(P.normalizeExpr(t)).k !== 'refused') silent.push(lang + '\t' + t + '\t' + e);
  }
  for (const [t, e] of [['3^2 factorial', '(3^(2))!'], ['2 + 3^2 factorial', '2+(3^(2))!'], ['16 m² factorial', ''], ['3!² factorial', '']]) {
    if (lang === 'es' && !e) continue; // (factorial is a word of the Spanish list, which reads (3!²)!)
    const said = P.formatProblem(t), got = said ? '' : P.normalizeExpr(t).replace(/\s/g, ''); if (got.replace(/\((\d)\)/g, '$1') !== e.replace(/\((\d)\)/g, '$1')) wrong.push(lang + '\t' + t + '\t' + got);
  }
}
(async () => {
const E = require('./engine.cjs'), eng = new E.Engine(E.engineOf(ROOT)); await eng.send({ cmd: 'init' });
const Q = pageVm(A, 'en-US', 'auto', 'en', [], 'window.qa = { normalizeExpr, engineForm };'), of = async (x) => { const r = await eng.ask({ cmd: 'calc', expr: Q.engineForm(x).expr, opts: E.OPTS }); return [E.valueOf(r), r && r.result]; };
for (const [t, n, e] of read) { const a = await of(n), b = await of(e.replace(/^\((.*)−([\d.]+)%\)$/, '($1) × (1 − $2%)')); if (a[0] && b[0] ? Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1]) > 1e-9 * Math.hypot(...b[0]) : !a[1] || a[1] !== b[1]) silent.push(t + '\t' + n + '\t' + e); }
eng.p.kill();
const tell = (id, l, text) => { console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + text + l.length); l.slice(0, 20).forEach((x) => console.log('    ' + x)); };
tell('RW1', silent, asked + ' sentences, ' + refused + ' refused by the gate, not a word said: '); tell('RW2', wrong, 'read or stopped otherwise than wanted: ');
if (asked !== Object.keys(LOC).length * F.length * V.length || refused < 50) { console.log('FAIL RW0  too few sentences (' + asked + ', ' + refused + ' refused)'); process.exit(1); }
process.exit(silent.length || wrong.length ? 1 : 0);
})();
