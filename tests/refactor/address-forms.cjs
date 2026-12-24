// One way to speak to the user in each language (2.2.1, the owner's choice F of D-111, QCalc実装5): German "du", Spanish "tú", French
// "vous". Until then half the German texts said "Sie", a third of the Spanish ones "usted", and the practice of French "tu". Every text of
// the page in the three languages is read; the words that can only be the other form stop the test. "Sie", "Ihr" as she, they, its: the
// texts of SHE. Usage: node tests/refactor/address-forms.cjs [root]
'use strict';
const fs = require('fs'), path = require('path');
const { treeOf } = require('../lib/tree.cjs');
const root = treeOf().root;
const SHE = new Set(['t.each-line-was-checked-with.da1b58', 't.each-line-was-checked-with.235abc', 't.1-line-of-a-tool-its-tool.bd272a', 't.lines-of-tools-their-tools.1380d1', 't.they-give-the-angle-back.4868b2', 't.after-a-number-of-characters.040986',
  't.this-is-not-a-history-file.27e9c2', 't.this-line-was-worked-out-in.678091', 't.the-angle-unit-of-this-line.c5faa5', 't.their-average-cost.abd18f', 't.these-work-only-in-their.70327d', 't.the-line-is-found-by-least.1ff325', 't.an-equation-has-one-its-left.c8b141',
  't.a-csv-file-its-first-column.9d98e9', 't.its-length-a-b-b.9815be', 't.its-angle.9b7e5a', 't.lower-the-threshold-step-by.4c8710', 't.p-of-a-set-of-more-than.99adb8']);
const B = (s) => new RegExp('(?<![\\p{L}])(?:' + s + ')(?![\\p{L}])', 'gu');
const OTHER = {
  de: B('Sie|Ihnen|Ihre?|Ihre[nmrs]'),
  // (the orders of "usted" that are no other form of "tú" in a text of ours; with a pronoun: escríbalo, tóquela)
  es: B('[Uu]sted(?:es)?|[Ii]ntroduzca|[Ee]scriba|[Tt]oque|[Ee]lija|[Cc]ompruebe|[Pp]ulse|[Ss]eleccione|[Aa]rrastre|[Mm]antenga|[Pp]ruebe|[Rr]evise|[Aa]ñada|[Gg]uarde|[Bb]orre|[Mm]ueva|[Cc]alcule|[Aa]punte|[Ll]evante|[Hh]alle|[Rr]ellene|[Cc]ompre|[Dd]ibuje|[Cc]uente|[Dd]ivida|[Mm]ultiplique|[Rr]eescriba|[Aa]grupe|[Bb]aje|[Rr]eduzca|(?:guárde|córte|gíre|ajúste|ordéne|calcúle|actualíce|instále|compruébe|desplace|pruébe|úse)l[oa]s?|escríbal[oa]s?|asegúrese|manténgase|defínalos|mídalos'),
  fr: B("[Tt]u|[Tt]on|[Tt]es|[Tt]a|[Tt]oi|Saisis|Choisis|Tape|[Éé]cris|[Aa]ppuie|Essaie|[Rr]ésous")
};
const OK = { es: new Set(['t.under-the-newest-answer-one.e8df64', 't.fold-the-keys-away-to-read.8544fc', 't.the-discount-is-taken-first.f040dc']) }; // ("un toque", "como se elija")
let bad = 0, read = 0;
for (const lang of Object.keys(OTHER)) for (const f of ['i18n-' + lang + '.js', 'i18n-' + lang + '-tools.js']) {
  const lines = fs.readFileSync(path.join(root, 'app/assets', f), 'utf8').split('\n');
  lines.forEach((l, i) => {
    if (/^\s*\/\//.test(l)) return;
    const m = /^\s*["']?([\w.-]+)["']?\s*:\s*(.*)$/.exec(l), id = m ? m[1] : '', text = (m ? m[2] : l).replace(/\\n/g, ' ').replace(/\b\w+: (?=')/g, ''); // (without the names of a row of them, s_ton: '…')
    read++;
    if ((lang === 'de' && SHE.has(id)) || (OK[lang] && OK[lang].has(id))) return;
    const hit = text.match(OTHER[lang]);
    if (hit) { bad++; console.log('FAIL ' + f + ':' + (i + 1) + ' ' + id + ' | ' + hit.join(', ') + ' | ' + text.slice(0, 140)); }
  });
}
console.log(read + ' lines read, ' + bad + ' in the other form');
process.exitCode = bad || read < 20000 ? 1 : 0;
