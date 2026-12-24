// One ID, one meaning (fix/walk-222, NG-620): an English word of two meanings (Share: to send, or a part of the whole; Degrees: of an angle, or of a vertex) has one ID, so
// one translation, and in eight languages one of its two places said the wrong word (Korean "늘어난 금액", the amount grown, for the gain of an amplifier). The Japanese of the
// calls tells them apart: an ID with a set of Japanese texts not looked at (tests/refactor/i18n-meanings.json) fails; the place with the other meaning is written TC('ctx', ID, …) in the tools, tr('ID (ctx)', …) in the page.
// Usage: node tests/refactor/i18n-meanings.cjs [--accept]   (--accept: after each new one was looked at in the eight languages)
'use strict';
const fs = require('node:fs'), path = require('node:path'), { treeOf } = require('../lib/tree.cjs'), { root } = treeOf(process.argv[2] === '--accept' ? '.' : process.argv[2]), LIST = path.join(__dirname, 'i18n-meanings.json');
const S = "'((?:[^'\\\\]|\\\\.)*)'", RE = new RegExp("(\\bTC\\('([^']+)', )?'(t\\.[a-z0-9-]+\\.[0-9a-f]{6}(?: \\([\\w-]+\\))?)',\\s*" + S + ',\\s*' + S, 'g');
const files = fs.readdirSync(path.join(root, 'page/app')).filter((f) => f.endsWith('.js')).map((f) => 'page/app/' + f).concat(fs.readdirSync(path.join(root, 'app/assets')).filter((f) => /^(it(-[a-z]+)?|cad|ar|tech)\.js$/.test(f)).map((f) => 'app/assets/' + f));
const seen = new Map(), at = new Map();
for (const f of files) { const s = fs.readFileSync(path.join(root, f), 'utf8'); for (const m of s.matchAll(RE)) { const k = m[3] + (m[2] ? ' (' + m[2] + ')' : ''); if (!seen.has(k)) seen.set(k, new Set()); seen.get(k).add(m[5]); at.set(k + '|' + m[5], f + ':' + s.slice(0, m.index).split('\n').length); } }
const now = {}; for (const k of Array.from(seen.keys()).sort()) if (seen.get(k).size > 1) now[k] = Array.from(seen.get(k)).sort();
if (process.argv.includes('--accept')) { fs.writeFileSync(LIST, JSON.stringify(now, null, 1) + '\n'); console.log(Object.keys(now).length + ' IDs with more than one Japanese text written'); process.exit(0); }
const was = JSON.parse(fs.readFileSync(LIST, 'utf8')), bad = [];
for (const [k, l] of Object.entries(now)) for (const j of l) if (!(was[k] || []).includes(j)) bad.push(k + ': 「' + j + '」 at ' + at.get(k + '|' + j) + ' beside 「' + l.filter((x) => x !== j).join('」「') + '」');
for (const b of bad) console.log('NEW  ' + b);
console.log((bad.length || seen.size < 5000 ? 'FAIL' : 'PASS') + ' one ID, one meaning: ' + seen.size + ' IDs, ' + Object.keys(now).length + ' with more than one Japanese text, ' + bad.length + ' not looked at');
process.exitCode = bad.length || seen.size < 5000 ? 1 : 0;
