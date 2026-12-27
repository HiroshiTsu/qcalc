#!/usr/bin/env node
// The sign of per cent after a number, as each language writes it (feature/next-40b): "5 %" in German, Spanish (RAE, the DPD "porcentajes") and French, "5%" in
// English, Japanese, Italian, Portuguese (Brazil), Indonesian, Korean and Chinese (Taiwan), as CLDR has them. Before, both were mixed in one language (English: 65
// texts "100 %", 32 "100%"), and every answer had the space. What is looked at: 1 QC.percentSign against Intl of Node 2 the texts of the page in the ten languages
// 3 the manuals 4 the code: a sign put after a number by hand. What is typed (15% von 200) has no space in any language.
// Usage: node tests/refactor/percent-sign.cjs [TREE]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { root } = require('../lib/tree.cjs').treeOf(process.argv[2]);
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'], bad = [];
const A = path.join(root, 'app/assets'), P = path.join(root, 'page/app'), read = (f) => fs.readFileSync(f, 'utf8');
const w = {}; new Function('window', read(path.join(A, 'qc-one.js')))(w);
if (!w.QC.percentSign) { bad.push('no QC.percentSign in this tree'); w.QC.percentSign = (l) => (/^(de|es|fr)$/.test(l) ? ' %' : '%'); } // (a tree from before)
const spaced = (l) => w.QC.percentSign(l) !== '%';
// 1
for (const l of LANGS) {
  const want = new Intl.NumberFormat(l, { style: 'percent' }).format(0.05).replace(/[\u00a0\u202f]/, ' '), got = '5' + w.QC.percentSign(l);
  if (want !== got) bad.push(`${l}: QC.percentSign gives "${got}", CLDR "${want}"`);
}
// what is typed, in a text of German, Spanish or French: [the end of its ID, what is typed there]
const TYPED = [['53c657', /0,1%/], ['0d5ca3', /40% 4/], ['*', /50%²/], ['*', /hsl\([^)]*\)/], ['*', /^0, 500 \p{L}+ 0,1%$/u]];
let texts = 0, manual = 0;
const look = (l, where, t, id) => {
  if (!t.includes('%')) return;
  let s = t; if (spaced(l)) for (const [i, re] of TYPED) if (i === '*' || (id && id.endsWith(i))) s = s.replace(re, '');
  const m = (spaced(l) ? /[\d}]%/ : /[\d}][ \u00a0\u202f]%/).exec(s);
  if (m) bad.push(`${l} ${where}: "…${s.slice(Math.max(0, m.index - 30), m.index + 14)}…"`);
};
// 2
const files = fs.readdirSync(P).filter((f) => f.endsWith('.js')).map((f) => path.join(P, f))
  .concat(fs.readdirSync(A).filter((f) => /^(it[\w-]*|cad|ar|tech)\.js$/.test(f)).map((f) => path.join(A, f)));
const S = "'((?:[^'\\\\]|\\\\.)*)'", CALL = new RegExp("'(t\\.[a-z0-9.-]+\\.[0-9a-f]{6})(?: \\([^)']*\\))?',\\s*" + S + ',\\s*' + S, 'g');
for (const f of files) {
  const src = read(f), name = path.basename(f);
  for (const m of src.matchAll(CALL)) { texts++; look('en', m[1], m[2], m[1]); look('ja', m[1], m[3], m[1]); }
  // 4 (where a width or a place of the page is written, "%" is of CSS; the input of the engine is typed: ex-ok)
  src.split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|\*)/.test(line)) return;
    const code = line.replace(CALL, "''");
    for (const m of code.matchAll(/\+ '( ?%)|\$\{[^}]*\} %/g)) {
      const before = code.slice(Math.max(0, m.index - 60), m.index);
      if (/^\)(?:\^3)?'/.test(code.slice(m.index + m[0].length)) && /\(1 − ' \+ [^']*$/.test(before + ' ')) continue; // (× (1 − 10%)^3: an expression for the engine)
      if (/'hsl\(/.test(code.slice(Math.max(0, m.index - 100), m.index))) continue; // (a color of CSS)
      if (/style: '[^']*'|offset: |\(\/%\\s\*\$\/|toFixed\(2\)$/.test(before) || /\? $/.test(before)) continue;
      bad.push(`${name}:${i + 1}: "${m[1] || '%'}" put after a number by hand: QC.PCT (A.PCT in a tool)`);
    }
  });
}
for (const l of LANGS.slice(2)) for (const x of ['', '-tools']) for (const m of read(path.join(A, `i18n-${l}${x}.js`)).matchAll(/^\s*"((?:[^"\\\n]|\\.)+)":\s*("(?:[^"\\\n]|\\.)*")/gm)) { texts++; look(l, m[1], JSON.parse(m[2]), m[1].replace(/ \(.*\)$/, '')); }
// 3 (`…` is what is typed)
for (const l of LANGS) read(path.join(root, `manual/src/${l}.txt`)).split('\n').forEach((t, i) => { manual++; look(l, 'manual line ' + (i + 1), spaced(l) ? t.replace(/`[^`]*`/g, '') : t); });
for (const b of bad.slice(0, 200)) console.log('✗ ' + b);
console.log(`percent-sign: ${texts} translated texts, ${manual} lines of the manuals, ${files.length} scripts: ${bad.length ? bad.length + ' wrong' : 'one way in each language'}`);
process.exit(bad.length || texts < 60000 ? 1 : 0);
