// The form of the texts of the page (2.3.1, fix/spelling-2-231): mistakes that a rule sees without a dictionary, in every language file (texts, messages, names of the keys, categories).
//   1 French, Italian: ’ between letters, not ' (l’intervalle)   2 French: a space before : ; ? !   3 the same word twice (de de)   4 two spaces, a space before , or .
//   5 Spanish: ¿ with ? and ¡ with !
// What is right though a rule says no is in FINE, each with its reason. Usage: node tests/refactor/i18n-forms.cjs [TREE]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { treeOf } = require('../lib/tree.cjs'), { root } = treeOf(process.argv[2]);
const L = 'A-Za-zÀ-ÖØ-öø-ÿ', FINE = [ // [languages, what the text has in it, the reason]
  ['*', /[)}\dnN]!+|^!!/, 'the factorial'],
  ['es', /^"\)\?$|^\)\?$|^»\)\?$/, 'the end of a message whose beginning has the ¿'],
  ['*', /Qalculate!/, 'its name'],
  ['fr', /«[^»]*»|\[[^\]]*\]|max\([^)]*\)|\(A: B, C\)|0,6: valeur/, 'what is typed: the notation of the page, not French'],
  ['de', /, (die die|das das|der der|die sie) /, 'a relative pronoun and an article: Flächen, die die Oberfläche …'],
  ['pt-BR', /de de Broglie/, 'the name de Broglie'],
  ['it', /passo passo/, 'step by step'],
  ['*', /^.*(?:\\[wsDWS]|大域|○type).*$/, 'regular expressions, the pseudo-language of the examination']
];
const RULES = [
  ["' for ’", ['fr', 'it'], new RegExp('[' + L + "]'[" + L + '{]')],
  ['no space before : ; ? !', ['fr'], new RegExp('[' + L + '\\d)»}][:;?!](?:\\s|$)')],
  ['the same word twice', null, new RegExp('(?<![' + L + '’-])([' + L + ']{2,}) \\1(?![' + L + '’-])')],
  ['two spaces', null, /[^\s_] {2,}\S/],
  ['a space before , or .', null, new RegExp('[' + L + '\\d)] [,.](?:\\s|$)')],
  ['? without ¿', ['es'], (s) => /[a-záéíóúñ)»]\?(?:\s|$)/.test(s) && !s.includes('¿')],
  ['! without ¡', ['es'], (s) => /[a-záéíóúñ)»]!(?:\s|$)/.test(s) && !s.includes('¡')]
];
// the texts between quotes of a file, the comments left out
function texts(src) {
  const out = []; let i = 0, line = 1;
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') line++;
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i); line += src.slice(i, e).split('\n').length - 1; i = e + 2; continue; }
    if (c === "'" || c === '"' || c === '`') { let j = i + 1, t = ''; while (src[j] !== c) { if (src[j] === '\\') { j++; t += src[j] === 'n' ? '\n' : src[j]; } else t += src[j]; j++; } i = j + 1; if (!/^\s*:/.test(src.slice(i, i + 4))) out.push([line, t]); continue; }
    i++;
  }
  return out;
}
let n = 0; const bad = [], dir = path.join(root, 'app/assets');
function look(lang, t) {
  const fine = FINE.filter((f) => f[0] === '*' || f[0] === lang), said = [];
  for (const [name, langs, rule] of RULES) if (!langs || langs.includes(lang)) {
    let s = t; for (const f of fine) s = s.replace(new RegExp(f[1].source, 'g'), '§');
    if (lang === 'fr' && /\n/.test(t) && name.startsWith('no space')) continue; // (data of several lines, read by the tool)
    if (typeof rule === 'function' ? rule(s) : rule.test(s)) said.push(name);
  }
  return said;
}
for (const f of fs.readdirSync(dir).filter((x) => /^i18n-.*\.js$/.test(x))) {
  const lang = f.replace(/^i18n-|(-tools)?\.js$/g, '');
  for (const [line, t] of texts(fs.readFileSync(path.join(dir, f), 'utf8'))) { n++; for (const w of look(lang, t)) bad.push(f + ':' + line + '  ' + w + '  ' + JSON.stringify(t).slice(0, 150)); }
}
// it sees each of the mistakes that were there in 2.3.0, and leaves the right ones
const MUST = [['fr', "Vérifiez l'intervalle", "' for ’"], ['it', "Controlla l'intervallo", "' for ’"], ['fr', 'Wi-Fi: 20 dBm', 'no space before : ; ? !'], ['de', 'Tippe auf eine Achse, um um sie zu drehen', 'the same word twice'], ['es', 'usar una una vez', 'the same word twice'], ['es', 'Quieres salir?', '? without ¿']];
for (const [l, t, w] of MUST) if (!look(l, t).includes(w)) bad.push('the check does not see «' + t + '»: ' + w);
for (const [l, t] of [['de', 'Flächen, die die Oberfläche bilden'], ['fr', 'n! = n × (n − 1)'], ['fr', 'Plage : 3 ; fin !'], ['it', 'passo passo'], ['es', '¿Salir?']]) if (look(l, t).length) bad.push('the check refuses «' + t + '»: ' + look(l, t));
for (const b of bad) console.log('NG  ' + b);
console.log((bad.length || n < 60000 ? 'FAIL' : 'PASS') + ' the form of the texts: ' + n + ' texts of the eight languages, ' + bad.length + ' wrong');
process.exitCode = bad.length || n < 60000 ? 1 : 0;
