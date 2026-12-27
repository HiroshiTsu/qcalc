// The release notes of the version that is made (store/<VERSION_NAME>/release-notes.txt), as they are pasted into Google Play: one text for all languages, each between <language> and </language> (2.3.1).
//   RN1 only these parts, each closed, none twice, every language of the listings there, no empty line and no space at an end
//   RN2 500 characters at most in each, counted as Play does (UTF-16), and as NFC; no < > and no invisible sign inside
//   RN3 the same number of points in the languages that have one text (es-ES and es-419, fr-FR and fr-CA, zh-TW and zh-HK, the four of English)
// Run: node tests/refactor/release-notes.cjs [tree] [file]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { treeOf } = require('../lib/tree.cjs'), T = treeOf();
const version = /^VERSION_NAME=(.*)$/m.exec(T.read('version.properties'))[1].trim();
const file = process.argv[3] || T.at('store', version, 'release-notes.txt'), bad = [];
const LANGS = ['en-US', 'en-GB', 'en-AU', 'en-IN', 'hi-IN', 'ja-JP', 'de-DE', 'es-ES', 'es-419', 'fr-FR', 'fr-CA', 'ko-KR', 'zh-TW', 'zh-HK', 'it-IT', 'pt-BR', 'id'];
const text = fs.readFileSync(file, 'utf8'), got = new Map();
const rest = text.replace(/<([\w-]+)>\n([\s\S]*?)\n<\/\1>\n?/g, (m, l, t) => { if (got.has(l)) bad.push('RN1 ' + l + ' twice'); got.set(l, t); return ''; });
if (rest.trim()) bad.push('RN1 text outside the parts: ' + JSON.stringify(rest.trim().slice(0, 80)));
for (const l of LANGS) if (!got.has(l)) bad.push('RN1 no ' + l);
for (const l of got.keys()) if (!LANGS.includes(l)) bad.push('RN1 ' + l + ' is no language of the listings');
for (const [l, t] of got) {
  if (t.length > 500) bad.push('RN2 ' + l + ' has ' + t.length + ' characters');
  if (t !== t.normalize('NFC')) bad.push('RN2 ' + l + ' is not NFC');
  const odd = /[<>\t\r\u00ad\u200b\u200e\u200f\u2060\ufeff]/.exec(t); if (odd) bad.push('RN2 ' + l + ' has U+' + odd[0].charCodeAt(0).toString(16));
  if (t.split('\n').some((x) => !x || x !== x.trim())) bad.push('RN1 ' + l + ' has an empty line or a space at an end');
}
for (const same of [['en-US', 'en-GB', 'en-AU', 'en-IN'], ['es-ES', 'es-419'], ['fr-FR', 'fr-CA'], ['zh-TW', 'zh-HK']]) if (new Set(same.map((l) => (got.get(l) || '').split('\n').length)).size > 1) bad.push('RN3 ' + same.join(', ') + ' have not the same number of points');
for (const b of bad) console.log('FAIL ' + b);
console.log(JSON.stringify({ file: path.relative(T.root, file), languages: got.size, longest: Math.max(...Array.from(got.values(), (t) => t.length)), wrong: bad.length }));
process.exit(bad.length ? 1 : 0);
