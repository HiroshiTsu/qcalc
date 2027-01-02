#!/usr/bin/env node
// Every text of the page has its translation in the eight languages (2.6.0). On 2027-01-02 a clean-up of texts that nothing seemed to use took away "{0} or more" (t.or-more.0ee405) in five
// languages: the calls name it with a place after the ID (count, one, none) and fall back to the ID alone, so "1 or more Kleinbuchstaben" was on the screen, and no check of the texts
// said a word (i18n-ids.mjs looks at the calls and the keys, each on its own). This one puts the two together: for each ID that a script of the page names, with its place or without,
// the language has the text of that place, or the text of the ID alone.
//   WH01–WH08 a language each   WH09 the check itself: a text taken away is found
// Right without a translation: an English with no word in it (x:, {0}, ": "), and SAME. The texts that nothing names are counted, not refused.
// Usage: node tests/refactor/i18n-whole.cjs [TREE]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { root } = require('../lib/tree.cjs').treeOf(process.argv[2]), { catalog } = require('../lib/i18n-catalog.cjs');
const A = path.join(root, 'app/assets'), P = path.join(root, 'page/app'), LANGS = ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'];
const SAME = new Map([ // what is the same in every language, or in those that have no text of their own
  ['t.100-usd-to-eur.ebd3b9', 'an example as it is typed'], ['t.50-eur-to-gbp.4cbd49', 'an example as it is typed'], ['t.1-btc-to-usd.aaa14c', 'an example as it is typed'],
  ['t.2d-y-f-x.229535', '2D and the formula'], ['t.3d-z-f-x-y.2f785b', '3D and the formula'], ['t.android.dc0c7a', 'a name']
]);
const files = fs.readdirSync(P).filter((f) => f.endsWith('.js')).map((f) => path.join(P, f))
  .concat(fs.readdirSync(A).filter((f) => f.endsWith('.js') && !/^(?:i18n-|catalog-|qalc|app(?:-\d+)?\.js)/.test(f)).map((f) => path.join(A, f)));
const base = (k) => k.replace(/ \([^)]*\)$/, ''), EN = catalog(root), used = new Map();
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').replace(/^\s*\/\/.*$/gm, '').matchAll(/(['"])(t\.[a-z0-9-]+\.[0-9a-f]{6}(?: \([^'")]*\))?)\1(?:,\s*'((?:[^'\\]|\\.)*)')?/g)) { if (!used.has(m[2])) used.set(m[2], path.relative(root, f)); if (m[3] !== undefined && !EN.has(base(m[2]))) EN.set(base(m[2]), m[3]); }
const read = (l) => { const o = new Set(); for (const f of fs.readdirSync(A).filter((x) => x === `i18n-${l}.js` || x.startsWith(`i18n-${l}-`))) for (const m of fs.readFileSync(path.join(A, f), 'utf8').matchAll(/^\s*"(t\.(?:[^"\\\n]|\\.)+)":/gm)) o.add(m[1]); return o; };
const without = (keys) => {
  const placed = new Set([...keys].map(base));
  // (an ID alone whose texts all have a place: TC puts the place to it when it runs)
  return [...used].filter(([k]) => !keys.has(k) && !keys.has(base(k)) && !(k === base(k) && placed.has(k)) && !SAME.has(base(k)) && !(EN.has(base(k)) && !/[A-Za-z]{2}/.test(EN.get(base(k)).replace(/<[^>]*>/g, ''))));
};
let bad = 0; const check = (id, what, ok, more) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${id}  ${what}${ok ? '' : '  | ' + JSON.stringify(more).slice(0, 900)}`); if (!ok) bad++; };
LANGS.forEach((l, i) => {
  const keys = read(l), left = without(keys), idle = [...keys].filter((k) => !used.has(k) && !used.has(base(k)) && ![...used.keys()].some((u) => base(u) === k));
  check('WH0' + (i + 1), `${l}: ${used.size} texts of the page, ${keys.size} of the language, each with its translation (${idle.length} that nothing names)`, used.size > 8000 && !left.length, left.map(([k, f]) => `${k} (${f}): ${EN.get(base(k))}`));
});
const de = read('de'); for (const k of [...de]) if (base(k) === 't.or-more.0ee405') de.delete(k);
check('WH09', 'the text "{0} or more" taken away from German: found', without(de).some(([k]) => base(k) === 't.or-more.0ee405'), without(de));
console.log(`i18n-whole: ${LANGS.length + 1 - bad} passed, ${bad} failed`);
process.exit(bad ? 1 : 0);
