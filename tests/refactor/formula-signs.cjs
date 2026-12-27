#!/usr/bin/env node
// The signs of a formula are the same in every language. On 12-07 a clean-up of Japanese punctuation turned the "·" of a product
// into the comma "、" in 24 Chinese texts (the distance |a、x₀ + b、y₀ + c|, a = q、b + r); nothing noticed for 20 days. For each text
// of the page and its translations: a "·" between two parts of a formula in the English text is there in the translation too, and the
// numbers of × ÷ √ Σ ∫ ≡ ² ³ are not smaller. Usage: node tests/refactor/formula-signs.cjs [TREE]
'use strict';
const fs = require('fs'), path = require('path');
const { root } = require('../lib/tree.cjs').treeOf(process.argv[2]), A = path.join(root, 'app/assets'), P = path.join(root, 'page/app');
const LANGS = ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'];
// "·" as a separator between the parts of a list or a line, where another language has its own sign ("Count 5 · mean 3")
const LIST = new Set(['t.columns.c53a13', 't.count-total-mean.6985ac', 't.count-mean-of-x-mean-of-y.ad94bf', 't.integer-fraction-bits.355bd8', 't.1200-921600-baud-2.7ff1ba',
  't.within-1-within-2-more.9fa2ae', 't.a-test-value-valid-invalid.a4cbd5', 't.bars-depreciation-each-year.4b07f9']);
// said in words where Korean and Chinese do ("2.65 times", "the coefficient of determination")
const WORDS = new Set(['655696', '7a7acd', 'aad17f', 'b2cdf6', '29aa32', '1ff325', 'b1b688', '839e4d', '59109e']);
const files = fs.readdirSync(P).filter((f) => f.endsWith('.js')).map((f) => path.join(P, f))
  .concat(fs.readdirSync(A).filter((f) => /^(it[\w-]*|cad|ar)\.js$/.test(f)).map((f) => path.join(A, f)));
const EN = {};
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/'(t\.[a-z0-9.-]+\.[0-9a-f]{6})',\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) EN[m[1]] = m[2] ?? m[3];
const read = (l) => { const o = {}; for (const f of [`i18n-${l}.js`, `i18n-${l}-tools.js`]) for (const m of fs.readFileSync(path.join(A, f), 'utf8').matchAll(/^\s*"((?:[^"\\\n]|\\.)+)":\s*("(?:[^"\\\n]|\\.)*")/gm)) o[m[1]] = JSON.parse(m[2]); return o; };
const n = (s, c) => s.split(c).length - 1;
let texts = 0, bad = 0;
for (const l of LANGS) {
  const T = read(l);
  for (const k of Object.keys(T)) {
    const id = k.replace(/ \(.*\)$/, ''), e = EN[id];
    if (!e) continue;
    texts++;
    for (const c of ['·', '×', '÷', '√', 'Σ', '∫', '≡', '²', '³']) {
      if ((c === '·' && LIST.has(id)) || (/^[×²³]$/.test(c) && /^(ko|zh-TW)$/.test(l) && WORDS.has(id.slice(-6)))) continue;
      if (n(e, c) > n(T[k], c)) { bad++; console.log(`✗ ${l} ${k}: "${c}" ${n(e, c)} in English, ${n(T[k], c)} here\n    ${e.slice(0, 160)}\n    ${T[k].slice(0, 160)}`); }
    }
  }
}
console.log(`${texts} translated texts of ${Object.keys(EN).length}: ${bad ? bad + ' with a sign missing' : 'the signs of the formulas are all there'}`);
process.exit(bad || texts < 20000 ? 1 : 0);
