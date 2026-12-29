// (the reviewer, 12-20) The names of the engine that have a Greek letter stay as typed: the core (tree.ts, write.ts) must not turn a letter of
// such a name into an unknown (\ε0 is ε × 0 = 0). The names are read from the data of libqalculate in third_party (variables, units,
// functions, prefixes), each as written and, for a name with the flag "s" (a suffix, ε_0), without its underscore as well (ε0), which the
// engine reads as the same name (not one with the flag o too, m_µ: mµ is m times µ for it). Left out: the single letters the owner decided are letters (D-058 ③: α σ τ ρ γ φ θ δ, and μ alone).
// ((2.2.0, the reviewer's K-2 of 12-20, moved by QCalc実装 from handoff/reviews/coordinator-20261220-2.2.0b/tests/ into tests/refactor/
// and the CI after R-1 (fix/r1-engine-names, e714fec): 58 names, none changed; it failed on 18 before R-1. Also: it fails when no name was
// read, so that a data file not found is not "none changed")
// Usage: node tests/refactor/engine-names.cjs <root of the repository>      exit 1 when a name is changed
'use strict';
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.');
global.window = global;
require(path.join(root, 'app/assets/qalc-core.js'));
const { tree, write } = global.QalcCore, asSent = (t) => { const e = write.forEngine(tree.parse(t)); return typeof e === 'string' ? e : (e && e.other) || 'not worked out'; };
const tar = path.join(root, 'third_party/libqalculate-5.13.2.tar.xz');
const read = (f) => execFileSync('tar', ['-xJOf', tar, 'libqalculate-5.13.2/data/' + f], { encoding: 'utf8', maxBuffer: 1 << 26 });
const GREEK = /[\u0370-\u03ff\u1f00-\u1fff\u00b5]/u, LETTERS = new Set(['α', 'σ', 'τ', 'ρ', 'γ', 'φ', 'θ', 'δ', 'μ']);
const forms = new Map(); // what may be typed → the name of the data
for (const f of ['variables.xml.in', 'units.xml.in', 'functions.xml.in', 'prefixes.xml.in']) {
  for (const m of read(f).matchAll(/<_?names[^>]*>([^<]*)<\/_?names>/g)) for (let part of m[1].split(',')) {
    part = part.trim().replace(/&#x([0-9a-f]+);/gi, (all, h) => String.fromCodePoint(parseInt(h, 16)));
    const at = part.indexOf(':'), flags = at >= 0 ? part.slice(0, at) : '', name = at >= 0 ? part.slice(at + 1) : part;
    if (!name || !GREEK.test(name) || LETTERS.has(name)) continue;
    forms.set(name, name);
    if (flags.includes('s') && !flags.includes('o') && name.includes('_')) forms.set(name.replace('_', ''), name);
  }
}
const bad = [];
for (const [typed, name] of forms) { const sent = asSent(typed); if (sent !== typed && !(typed === 'π' && sent === 'pi')) bad.push({ typed, name, sent }); }
console.log(JSON.stringify({ names: forms.size, changed: bad.length }));
for (const b of bad) console.log(JSON.stringify(b));
process.exit(bad.length || forms.size < 50 ? 1 : 0);
