// (AN-1, 2.3.2) An answer before, #1 or ans, with the words of English and Japanese, is what a number is there: half of #1, square root of ans, ans squared, #1の2割 stopped, while half of 9 was read
// (the other languages read them, localwords.ts). Each word of the tables of spoken.ts in the places where it stands, once with 9 and once with #1 and ans:
//   the expression is the same one with #1 for the 9, or the text is stopped; and no more are stopped than STOPS says, of those that are read with 9 (a number that only goes down)
//   node tests/reading/ans-words.cjs [ROOT]     (no engine; --all: which are stopped)
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), argv = process.argv.slice(2), ROOT = path.resolve(argv.filter((x) => x[0] !== '-')[0] || path.join(__dirname, '../..'));
const src = fs.readFileSync(path.join(ROOT, 'core/src/spoken.ts'), 'utf8'), tableOf = (name) => { const a = src.indexOf('const ' + name + ' = table('), b = src.indexOf('\nconst ', a + 1); return a < 0 ? [] : [...src.slice(a, b).replace(/^\s*\/\/.*$/gm, '').matchAll(/'([^'\n]*=[^'\n]*)'/g)].map((x) => x[1]).join('').split('|').map((p) => p.split('=')[0]).filter(Boolean); };
const HISTORY = [{ expr: '9', result: '9', n: 1, approx: false, base: 10, angle: 'deg', msgs: [] }], STOPS = { en: 16, ja: 169 }; // (en: #1 and a half; 16 since what is ans pi is read; it was 26 when 2.3.2 reads 9 degrees and a half, which a #1 of any unit is not)
const L = { en: [tableOf('EN_WORDS'), ' ', ['4', 'half of 4', '10 percent of 200', '3 km'], ['what is ', '']], ja: [tableOf('JA_WORDS').concat(['の2乗', 'の3乗', 'の2割', 'の3割引', 'の10%', 'の5分の3', 'の3倍', 'の平方根', 'の半分', 'の階乗']), '', ['4', '4の半分', '200の10%'], ['', '']] };
const bad = [], stopped = [], count = { words: 0, asked: 0, same: 0, refused: 0, bothRefused: 0, only: 0 };
for (const [lang, [W, G, R, Q]] of Object.entries(L)) {
  const P = pageVm(path.join(ROOT, 'app/assets'), lang === 'ja' ? 'ja-JP' : 'en-US', 'auto', lang, HISTORY, 'window.qa = { normalizeJa, normalizeExpr, engineForm, formatProblem };', {});
  const read = (t) => { const u = P.normalizeJa(t); if (P.formatProblem(u)) return ''; const r = P.engineForm(P.normalizeExpr(u), 'deg'); return r.error ? '' : r.expr; };
  if (W.length < 20) bad.push(lang + ': the table of words was not found in core/src/spoken.ts');
  const words = W.filter((w) => !/^(?:point|and|a|the)$/.test(w)); count.words += words.length;
  const T = new Set(); for (const w of words) for (const f of [`${w}${G}V`, `V${G}${w}`, ...R.flatMap((r) => [`V${G}${w}${G}${r}`, `${r}${G}${w}${G}V`, `${w}${G}V${G}${lang === 'ja' ? '足す' : 'plus'}${G}${r}`, `${r}${G}${lang === 'ja' ? '引く' : 'minus'}${G}V${G}${w}`]), ...words.slice(0, 200).filter((x, i) => i % 5 === 0).map((x) => `${w}${G}V${G}${x}`), ...words.filter((x, i) => i % 5 === 1).map((x) => `V${G}${w}${G}${x}`)]) T.add(Q[T.size % 2] + f);
  // (the brackets around the one value are not looked at: (9*(1/2)), #1*(1/2), (ans)/2)
  const flat = (e, v) => e.replace(/\s/g, '').replace(/\$/g, 'USD').replace(/€/g, 'EUR').replace(/\*\(1\/2\)/g, '/2').split(v).join('V').replace(/\(V\)/g, 'V').replace(/^\((.*)\)$/, (x, y) => (/^[^()]*(?:\([^()]*\)[^()]*)*$/.test(y) ? y : x));
  // (or the same value, where it is written another way: (1/2)*(9*deg) and (#1*degree)/2, 10*percent and 10/(10^2); 2.3.2: half of and percent of are read by the phrases when there is a number. Only of numbers, deg, percent and pi)
  const valueOf = (e, v) => { const x = e.split(v).join('9').replace(/\bdeg(?:rees?)?\b/g, '0.017').replace(/\bpercent\b/g, '0.01').replace(/\bpi\b/g, '3.14').replace(/\^/g, '**'); return /^[\d.()*\/+\s-]+$/.test(x) ? Number(new Function('return ' + x)()) : NaN; };
  const near = (a, b) => Math.abs(a - b) <= 1e-12 * Math.abs(b);
  for (const t of T) {
    const nine = read(t.replace('V', '9')); if (/9/.test(t.replace('V', ''))) continue;
    for (const v of ['#1', 'ans']) { count.asked++; const got = read(t.replace('V', v)); if (!got) { if (nine) { count.refused++; stopped.push(lang + '  ' + t.replace('V', v)); } else count.bothRefused++; continue; } if (nine && (flat(got, v) === flat(nine, '9') || near(valueOf(got, v), valueOf(nine, '9')))) count.same++; else if (!nine) count.only++; /* (4の2乗#1: 4²·#1, as in signs; two numbers side by side are stopped) */ else bad.push(`${lang}  ${t.replace('V', v)}  ${got}   with 9: ${nine}`); }
  }
  const n = stopped.filter((t) => t.startsWith(lang)).length; if (n > STOPS[lang]) bad.push(`${lang}: ${n} stopped that are read with 9, ${STOPS[lang]} at most (--all: which)`);
}
for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b); if (argv.includes('--all')) for (const s of stopped) console.log('STOPPED  ' + s);
console.log(JSON.stringify(Object.assign(count, { wrong: bad.length }))); process.exit(bad.length ? 1 : 0);
