// Every text of the app in its ten languages: English and Japanese from the code, tr('t.….id', 'English', '日本語'), the others from the files of the languages.
//   appTexts(ROOT) -> [[lang, id, text], …]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const OTHER = ['de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'], TEXT = "'((?:[^'\\\\\\n]|\\\\.)*)'", CALL = new RegExp("'(t\\.[a-z0-9.-]+\\.[0-9a-f]{6}(?: \\([^)']*\\))?)',\\s*" + TEXT + ',\\s*' + TEXT, 'g');
const plain = (s) => new Function("return '" + s + "'")();
exports.appTexts = (ROOT) => {
  const out = new Map(), files = ['page/app', 'app/assets'].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => /\.js$/.test(f) && !/^(?:app|i18n.*|qalc-.*)\.js$/.test(f)).map((f) => path.join(ROOT, d, f)));
  for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(CALL)) { out.set('en\t' + m[1], ['en', m[1], plain(m[2])]); out.set('ja\t' + m[1], ['ja', m[1], plain(m[3])]); }
  for (const lang of OTHER) for (const s of ['', '-tools']) for (const m of fs.readFileSync(path.join(ROOT, 'app/assets/i18n-' + lang + s + '.js'), 'utf8').matchAll(/^\s*"(t\.[^"]+)": ("(?:[^"\\]|\\.)*")/gm)) out.set(lang + '\t' + m[1], [lang, m[1], JSON.parse(m[2])]);
  return Array.from(out.values());
};
