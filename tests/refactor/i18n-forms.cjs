// The form of the texts of the page (2.3.1, fix/spelling-2-231): mistakes that a rule sees without a dictionary, in every language file (texts, messages, names of the keys, categories).
//   1 French, Italian: ’ between letters, not ' (l’intervalle)   2 French: a space before : ; ? !   3 the same word twice (de de)   4 two spaces, a space before , or .
//   5 Spanish: ¿ with ? and ¡ with !
//   7 (feature/next-8) one word for one thing: 子網路 (not 子網) in zh-TW, dígito in pt-BR (algarismo only in the terms algarismo romano and algarismos significativos)
//   8 (2.3.2, fix/words-232) quando tocca (it), 歷史紀錄 for the verb 記錄, 你, 極式 / 극형식 of a curve, une espace, a sentence after a colon (de); the manuals too
//   (the signs of a formula, · × ÷, against the English: formula-signs.cjs)
//   6 (D-195) the English of the page and of its manual is American: center, meter, color, aluminum (what is typed, metre and litre, is read as before: core/src/spellings.ts, not looked at)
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
  ['! without ¡', ['es'], (s) => /[a-záéíóúñ)»]!(?:\s|$)/.test(s) && !s.includes('¡')],
  ['子網 for 子網路', ['zh-TW'], /子網(?!路)/],
  ['algarismo for dígito', ['pt-BR'], /algarismos?(?! ?(?:romano|significativo))(?!s)|\balg\./i],
  // (2.3.2, fix/words-232) looked at in the manuals too
  ['tocca after quando, appena, se … (the command; here tocchi)', ['it'], /\b(?:quando|appena|se|finché|che lo) tocca\b/, 1],
  ['歷史紀錄 for the verb 記錄', ['zh-TW'], /(?:設定|自動|會|被|並|計算)歷史紀錄/, 1],
  ['你 for 您', ['zh-TW'], /你/, 1],
  ['極式, 극형식 (the form of a complex number) for a curve', ['zh-TW', 'ko'], /極式[^"]*曲線|曲線[^"]*極式|극형식[^"]*곡선|곡선[^"]*극형식/, 1],
  ['une espace', ['fr'], /\bune espace\b/i, 1],
  ['a whole sentence after a colon begins with a capital', ['de'], /[a-zäöüß)}]: (?:es gibt|(?:es|sie|er|das) ist|gib|tippe|wähle|prüfe|zeichne|schreibe|drücke) /, 1]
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
for (const lang of ['de', 'fr', 'it', 'ko', 'zh-TW']) for (const [i, t] of fs.readFileSync(path.join(root, 'manual/src', lang + '.txt'), 'utf8').split('\n').entries()) {
  for (const [name, langs, rule, both] of RULES) if (both && langs.includes(lang) && rule.test(t)) bad.push(lang + '.txt:' + (i + 1) + '  ' + name + '  ' + JSON.stringify(t).slice(0, 150));
}
// 6: the English is after its ID in the parts of the page and the tools (all the pieces joined with +), and in manual/src/en.txt
const BRITISH = /\w*(?:colour|centre|metre|litre|fibre|aluminium|\bgrey|behaviour|neighbour|favour|honour|labour|flavour|travell(?:ed|ing)|labell|modell(?:ed|ing)|catalogue|analogue|cheque|tyre|licence|defence|practis|artefact|whilst|learnt|spelt|towards|backwards|forwards|afterwards|judgement|storey)\w*|\b(?:maths|petrol|programme)\b|\b(?!(?:\w*(?:wise|promis\w*|premis\w*|precise|exercis\w*|surpris\w*|enterprises?|advertis\w*|supervis\w*|revis\w*|advis\w*|devis\w*|ris(?:e|es|ing)|rais\w*|nois\w*|prais\w*|disguis\w*))\b)\w{4,}(?:is|ys)(?:e|ed|es|ing|ation)\b/i;
const english = [], ID = /(['"])t\.[a-z0-9.-]+\.[0-9a-f]{6}\1\s*[,:]\s*/g, PIECE = /\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")\s*(\+?)/y;
for (const d of ['page/app', 'app/assets']) for (const f of fs.readdirSync(path.join(root, d)).filter((x) => /\.js$/.test(x) && !/^(?:app|qalc-core|i18n-.*)\.js$/.test(x))) {
  const src = fs.readFileSync(path.join(root, d, f), 'utf8');
  for (const m of src.matchAll(ID)) { let t = '', k; PIECE.lastIndex = m.index + m[0].length; while ((k = PIECE.exec(src))) { t += k[1] !== undefined ? k[1] : k[2]; if (!k[3]) break; } if (t) english.push([f, t]); }
}
fs.readFileSync(path.join(root, 'manual/src/en.txt'), 'utf8').split('\n').forEach((l, i) => { if (!l.startsWith('//')) english.push(['en.txt:' + (i + 1), l.replace(/`[^`]*`|\]\(#[^)]*\)/g, '')]); });
for (const [f, t] of english) { const w = BRITISH.exec(t); if (w) bad.push(f + '  British: ' + w[0] + '  ' + JSON.stringify(t.slice(Math.max(0, w.index - 40), w.index + 50))); }
if (english.length < 9000) bad.push('only ' + english.length + ' English texts found');
for (const t of ['Disk with a centre', 'in square metres', 'Text colour', 'Normalised']) if (!BRITISH.test(t)) bad.push('the check does not see «' + t + '»');
for (const t of ['clockwise', 'otherwise it rises', 'exercises', 'programmer keys', 'Cancellation', 'a precise value']) if (BRITISH.test(t)) bad.push('the check refuses «' + t + '»');
// it sees each of the mistakes that were there in 2.3.0, and leaves the right ones
const MUST = [['zh-TW', '每個子網', '子網 for 子網路'], ['pt-BR', '3 algarismos', 'algarismo for dígito'], ['pt-BR', '15 alg.', 'algarismo for dígito'], ['fr', "Vérifiez l'intervalle", "' for ’"], ['it', "Controlla l'intervallo", "' for ’"], ['fr', 'Wi-Fi: 20 dBm', 'no space before : ; ? !'], ['de', 'Tippe auf eine Achse, um um sie zu drehen', 'the same word twice'], ['es', 'usar una una vez', 'the same word twice'], ['es', 'Quieres salir?', '? without ¿']];
for (const [l, t, w] of MUST) if (!look(l, t).includes(w)) bad.push('the check does not see «' + t + '»: ' + w);
for (const [l, t] of [['de', 'Flächen, die die Oberfläche bilden'], ['fr', 'n! = n × (n − 1)'], ['fr', 'Plage : 3 ; fin !'], ['it', 'passo passo'], ['es', '¿Salir?'], ['zh-TW', '子網路遮罩'], ['pt-BR', 'algarismos significativos, um algarismo romano']]) if (look(l, t).length) bad.push('the check refuses «' + t + '»: ' + look(l, t));
for (const b of bad) console.log('NG  ' + b);
console.log((bad.length || n < 60000 ? 'FAIL' : 'PASS') + ' the form of the texts: ' + n + ' texts of the eight languages, ' + english.length + ' in English, ' + bad.length + ' wrong');
process.exitCode = bad.length || n < 60000 ? 1 : 0;
