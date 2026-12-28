// (2.3.2) What 2.3.1 refused though it has one reading only, and is read again: a fraction and words in brackets, an amount with a / typed on to it, the full stop of a sentence, 100 tan30度, サイン30度の2乗.
// ROWS: text and the value, decided by hand; '' is refused, since it may be read in two ways. Then texts made of the words of the tables (app/assets/words-*.js), against the same in signs.
//   node tests/reading/words-read.cjs [ROOT] [--n 60: the texts of each form and language]
'use strict';
const fs = require('node:fs'), path = require('node:path'), argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf(n); return i < 0 ? d : argv[i + 1]; };
const ROOT = path.resolve(argv[0] && argv[0][0] !== '-' ? argv[0] : path.join(__dirname, '../..')), A = path.join(ROOT, 'app/assets'), N = Number(opt('--n', 60));
const { engineOf, Engine, OPTS } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const LOC = { en: 'en-US', es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' }, GLUED = /^(?:ja|ko|zh-TW)$/;
// [language, what is typed, its value: a number, with its unit in the base units]
const ROWS = [
  ['es', '(1/2 menos 12) al cuadrado entre 2', '66.125'], ['es', 'la mitad de (3/4 más 1)', '0.875'], ['ko', '루트(120더하기2/3)', '10.984838035522724'], ['ko', '(3/4 마이너스 2억) 곱하기 3', '-599999997.75'],
  ['es', '(1 - 3/4) al cuadrado', '0.0625'], ['de', 'die Hälfte von (3/4 plus 1)', '0.875'], ['zh-TW', '根號(3/4加8)', '2.9580398915498083'], ['ja', '(3/4引く1/4)の2乗', '0.25'],
  ['es', '2 horas 30 minutos/2', '4500 s'], ['es', '2 horas y 30 minutos/2', '4500 s'], ['de', '2 Stunden 30 Minuten/2', '4500 s'], ['es', '2 mil metros/4', '500 m'], ['es', 'mitad de 10 metros/2', '2.5 m'], ['es', 'la mitad de 10 metros/2', '2.5 m'],
  ['de', '15% von 100 Meter/3', '5 m'], ['es', '15% de 100 metros/3', '5 m'], ['ja', '2時間30分/2', '4500 s'], ['es', '10 metros/2', '5 m'],
  ['ja', 'ルート5.', '2.23606797749979'], ['ja', '三 割る 5.', '0.6'], ['ja', '5.足す2', '7'], ['ko', '루트 16.', '4'], ['es', 'raíz de 16.', '4'], ['de', 'Wurzel aus 16.', '4'], ['en', 'square root of 16.', '4'], ['zh-TW', '根號16.', '4'],
  ['ja', '100 tan45度', '100'], ['ko', '100 tan 45도', '100'], ['es', '100 tan 45 grados', '100'], ['ja', '2 sin30度', '1'], ['zh-TW', '100 tan45度', '100'],
  ['ja', 'サイン30度の2乗', '0.25'], ['ja', 'コサイン60度の2乗', '0.25'], ['ko', '사인 30도의 제곱', '0.25'], ['es', 'seno de 30 grados al cuadrado', '0.25'], ['ja', 'サイン30度の2乗足すコサイン30度の2乗', '1'],
  ['ja', 'コサイン3分の1', '0.999983076857744'], ['ja', '2 の10 乗', '1024'], ['ja', '90分 の3分の1', '1800 s'], ['ja', '三分の二の3乗 足す 2π', '6.579481603475883'],
  // (as before)
   ['ja', 'ルート16の半分', '2'], ['ko', '루트16의 절반', '2'], ['zh-TW', '根號16的一半', '2'], ['ja', 'ルート9の2倍', '6'], ['ja', 'サイン30度の2倍', '1'], ['ja', 'ルート(16の半分)', '2.82842712474619'], ['ja', 'ルート100の3割引', '7'], ['ja', '10割るルート16の半分', '5'], ['ja', '1/2の半分', '0.25'], ['es', '3/4 al cuadrado', '0.5625'],
  // (SL-3: of an angle it is of the sine, and of a root it is the same either way)
  ['en', 'sine of 30 degrees squared', '0.25'], ['es', 'seno de 30° al cuadrado', '0.25'], ['es', 'seno de 30 grados elevado a 2', '0.25'], ['ja', 'sin30度の2乗', '0.25'], ['ja', 'サイン(30)の2乗', '0.25'], ['es', 'seno de (30) al cuadrado', '0.25'], ['ja', 'ルート16の2乗', '16'], ['en', 'square root of 16 squared', '16'], ['es', 'raíz de 16 al cubo', '64'], ['ko', '루트16의 제곱', '16'],
  // (D-227: the list of 12-28 20:55)
  ['en', '3^2 to the 4th', '6561'], ['en', '-5 factorial', '-120'], ['en', '3 - 5 factorial', '-117'], ['en', 'one plus pi/2', '2.5707963267949'], ['en', 'two times pi/2', '3.1415926535898'], ['en', '20 percent off -5', '-4'], ['es', '2^3 % de 200', '16'], ['en', '7 times add(5)(2)', '70'], ['en', 'five point zero five', '5 + 1/20'], ['en', 'sum of 1 to 100', '5050'], ['es', 'suma de 1 a 100', '5050'],
  ['es', '3 horas y 2 mil minutos', '130800 s'], ['id', 'jumlah 3, 4, dan 5', '12'], ['zh-TW', '兩小時半換成分鐘', '150 min'],
  // (two readings, or no value: refused; ASKED: the two are said)
  ['en', '1000 meters squared', '', 'BOTH'], ['en', '5.5 kilometres cubed', '', 'BOTH'], ['en', '1000 meters squared to acres', '', 'BOTH'],
  ['en', 'minus(5) squared', '', 'BOTH'], ['en', 'log of 100 plus 1', '', 'BOTH'], ['en', 'fourth root of 16 plus 3', '', 'BOTH'], ['ja', '1+4の逆数', '', 'BOTH'], ['en', 'cube root of 30 degrees factorial', '', 'BOTH'],
  ...[['en', 'sine of 30 squared'], ['en', 'natural log of 5 squared'], ['en', 'square root of 16 factorial'], ['en', '10 plus sine of 30 to the power of 2'], ['es', 'seno de 30 al cuadrado'], ['es', 'sin 30 al cuadrado'], ['es', 'raíz de 16 factorial'], ['es', 'logaritmo natural de 5 al cubo'], ['pt-BR', 'seno de 30 ao quadrado'], ['fr', 'sinus de 30 au carré'],
    ['it', 'seno di 30 al quadrato'], ['de', 'Sinus von 30 hoch 2'], ['id', 'sinus dari 30 kuadrat'], ['ja', 'サイン30の2乗'], ['ja', 'サイン30の階乗'], ['ja', 'ルート16の階乗'], ['ja', 'sin30の2乗'], ['ko', '사인 30의 제곱'], ['zh-TW', '正弦30的平方']].map(([l, t]) => [l, t, '', 'ASKED']),
  ['es', '10 entre 4 metros/2', ''], ['es', 'raíz de 16 metros/4', ''], ['es', '10 metros/2 al cuadrado', ''], ['ja', '10メートル/2の半分', ''], ['ja', '100tan30度の2乗', ''], ['es', '(√3/4 más 1) por 2', ''], ['es', '(2 3/4 más 1) por 2', ''],
  ['es', '(3/4 pi más 1) por 2', ''], ['es', '5 km al cuadrado', ''], ['es', '2x al cuadrado', ''], ['ja', '2π の3分の1', ''],
];
const V = [['3/4', '(3/4)'], ['1/3', '(1/3)'], ['5/2', '(5/2)'], ['120', '120'], ['1 500', '1500'], ['2½', '(5/2)'], ['(3+4)', '7'], ['√16', '4'], ['3²', '9'], ['7', '7'], ['2^3', '8']];
const H = { es: ['horas', 'minutos', 'metros'], 'pt-BR': ['horas', 'minutos', 'metros'], fr: ['heures', 'minutes', 'mètres'], it: ['ore', 'minuti', 'metri'], de: ['Stunden', 'Minuten', 'Meter'], id: ['jam', 'menit', 'meter'], ja: ['時間', '分', 'メートル'], ko: ['시간', '분', '미터'], 'zh-TW': ['小時', '分鐘', '公尺'] };
/** The texts of a language, [text, the same in signs]: made of its words, the same ones each time. */
function made(lang, words) {
  let r = 7; const rnd = (n) => (r = (r * 1103515245 + 12345) & 0x7fffffff, (r >> 8) % n), pick = (a) => a[rnd(a.length)], gl = GLUED.test(lang), sp = () => (gl ? pick(['', ' ']) : ' '), out = new Map();
  const T = (s) => (s || '').split('|').flatMap((p) => { const i = p.lastIndexOf('='); return p.slice(0, i).split(',').map((x) => [x.trim(), p.slice(i + 1)]); });
  const ops = T(words.ops).filter((o) => /^[+−×÷]$/.test(o[1])), lead = T(words.lead).filter((x) => /^(?:√\(|\(1\/2\)×)$/.test(x[1])), post = T(words.post).filter((x) => /^\^[23]$/.test(x[1]) ), h = H[lang];
  if (!ops.length || !lead.length || !post.length) throw new Error(lang + ': no words to make the texts of');
  const of = (d, x) => (d[1] === '√(' ? `√(${x})` : `(1/2)×(${x})`);
  for (let i = 0; i < N; i++) {
    const a = pick(V), b = pick(V), o = pick(ops), p = pick(ops), c = pick(['3', '7', '2']), d = pick(lead), q = pick(post), t = `(${a[0]}${sp()}${o[0]}${sp()}${b[0]})`, s = `((${a[1]})${o[1]}(${b[1]}))`;
    out.set(t + sp() + p[0] + sp() + c, `${s}${p[1]}${c}`); out.set(c + sp() + p[0] + sp() + t, `${c}${p[1]}${s}`); out.set(d[0] + (gl ? '' : ' ') + t, of(d, s)); out.set(t + sp() + q[0], s + q[1]);
  }
  for (const n of ['2', '4']) for (const [x, m] of [[`2${sp()}${h[0]} 30${sp()}${h[1]}`, '150 min'], [`10${sp()}${h[2]}`, '10 m']]) { out.set(`${x}/${n}`, `(${m})/${n}`); for (const d of lead) if (d[1] !== '√(') out.set(`${d[0]} ${x}/${n}`, `(1/2)×(${m})/${n}`); for (const o of ops) if (o[1] !== '÷') /* (two readings: refused, ROWS) */ out.set(`7 ${o[0]} ${x}/${n}`, `7${o[1]}((${m})/${n})`); }
  for (const d of lead) out.set(d[0] + (gl ? '' : ' ') + '16.', of(d, '16')); for (const o of ops) out.set(`12${sp()}${o[0]}${sp()}5.`, `12${o[1]}5`);
  return out;
}
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask (' + at.EXE + ')'); process.exit(2); }
  const E = new Engine(at), bad = [], count = { rows: 0, made: 0, read: 0, refused: 0 }, answers = new Map(); if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start');
  const answer = async (x) => { if (!answers.has(x)) { const r = await E.ask({ cmd: 'calc', expr: x, opts: { ...OPTS, angle: 'deg', approx: 'approximate', fraction: 'off', precision: 14, mixed_units: false, units: 'base', complex: 'rect' }, store: false, timeout: 20000, max_len: 300 }); answers.set(x, r && r.ok && !(r.messages || []).some((m) => m.type === 'error') ? String(r.result).split(/ [≈=] /).pop().replace(/\u2212/g, '-').replace(/[\u202f\u00a0]/g, ' ') : ''); } return answers.get(x); };
  const parts = (s) => /^(-?[\d.]+(?:E[+-]?\d+)?) ?(.*)$/.exec(s), near = (a, b) => { const p = parts(a), q = parts(b); return a === b || (!!p && !!q && p[2] === q[2] && Math.abs(Number(p[1]) - Number(q[1])) <= 1e-11 * Math.max(1, Math.abs(Number(q[1])))); };
  for (const lang of Object.keys(LOC)) {
    const P = pageVm(A, LOC[lang], 'auto', lang, [], 'window.qa = { normalizeJa, normalizeExpr, engineForm, formatProblem, core: QalcCore };', {}), f = path.join(A, 'words-' + lang + '.js'), w = {};
    if (fs.existsSync(f)) { new Function('window', fs.readFileSync(f, 'utf8'))(w); P.core.localwords.useWords(w.QCALC_WORDS[lang]); }
    const read = (t) => { const u = P.normalizeJa(t); if (P.formatProblem(u)) return ''; const r = P.engineForm(P.normalizeExpr(u), 'deg'); return r.error ? '' : r.expr; };
      for (const [, t, v, ask] of ROWS.filter((r) => r[0] === lang)) { count.rows++; if (ask && !(ask === 'BOTH' ? /two ways|読み方が 2 つ/ : /(?:\^\d|!)\D+\(\d+(?:\^\d|!)\)/).test(P.formatProblem(P.normalizeJa(t)))) bad.push(`${lang}  ${t}  not asked: ${P.formatProblem(P.normalizeJa(t))}`); const got = read(t), a = got && await answer(got); if (v ? !(a && near(a, v)) : got) bad.push(`${lang}  ${t}  ${got || 'refused'} = ${a}   not ${v || 'refused'}`); }
    if (!w.QCALC_WORDS) continue;
    let some = 0, no = 0;
    for (const [t, s] of made(lang, w.QCALC_WORDS[lang])) { count.made++; const got = read(t); if (!got) { count.refused++; no++; continue; } some++; count.read++; const a = await answer(got), b = await answer(read(s)); if (!near(a, b)) bad.push(`${lang}  ${t}  ${got} = ${a}   not ${s} = ${b}`); }
    if (no * 10 > some) bad.push(`${lang}  ${no} of the ${no + some} texts are refused: one in ten at most`);
  }
  for (const b of bad.slice(0, 40)) console.log('WRONG  ' + b);
  console.log(JSON.stringify({ ...count, wrong: bad.length })); E.p.kill(); process.exit(bad.length || count.rows !== ROWS.length ? 1 : 0);
})();
