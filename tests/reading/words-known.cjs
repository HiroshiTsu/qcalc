// A word that is not known is not worked out (2.3.1, D-184): no word reaches the engine that the engine would take apart into units of one letter each and multiply (5 choose 2 was
// 27.18 s·ch·B², light_year 0 a·li·g², 5 btu barns times tonnes times atomic mass units, most of them without a word). Each word is given to the tree as "3 word"; what the tree lets through is
// asked of the engine, whose own reading (parsed) must have one name in it: "3 kilometers".
//   KW1 the words: every one of 2 letters, a sample of those of 3 (all of them on 2026-12-26: 150,062 words, 4,004 let through, none taken apart), the names of six other open programs (names-elsewhere.txt), the words of the English manual, spellings.tsv
//   KW2 the other way round: every name of a unit and of a value that the engine has (its own data, third_party) is let through, but the names that it takes apart itself (km_p_h)
//       and what is stopped of the words of KW1 is no name of the running engine either, with what the bridge adds to it (tsubo)
//   KW3 spellings.tsv: what is written for a unit is that unit, and said so where it is another word (5 gm is 5 g); what may be two is asked; what is none stops; what stands between two numbers (choose) is said to miss its second one
//   KW4 (D-185) the words that are not known are stopped after "to" as well (now to JST was × J·S·T), and the forms that the engine takes there, read from its source, are not
//   node tests/reading/words-known.cjs [--every n]     the words of 3 letters: each nth (default 23; 1: all 140,608, a minute)
'use strict';
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { engineOf, Engine, OPTS } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs'), { treeOf } = require('../lib/page-read.cjs');
const ROOT = path.join(__dirname, '../..'), at = (f) => path.join(__dirname, f), P = pages(ROOT).dot, { write, words, functions } = P.core, tree = { parse: treeOf(P) }; // (as the page reads it, with its words and what it stops)
const every = Number((process.argv.join(' ').match(/--every (\d+)/) || [])[1] || 23);
// (units that are written out, and two units side by side that are written so: Nm, kgm)
const MADE = { has: (w) => P.core.spellings.MADE.has(w) || P.core.meaning.isPairWord(w) || /bps$|^(?:[kmMGT]?(?:VA|[AW][Hh]r?)|kva|mva)$/i.test(w) };
// (what is left out on purpose, by the word, or by the engine's reading of it: a prefix before a letter or a unit that nobody writes so, attodebyes, pico-inches (pin), centiares (care); a prefix before a
// currency, rISK, mARS; e and i before a unit; a prefix alone; and Second_radiation, sec for the page)
// (and a prefix before a unit that has none, core/src/meaning.ts, NO_PREFIX: mli, Pin, dgal; U-10)
const BARE_UNIT = /^(?:da|[a-zA-Zµ])(?:in|inch|yd|mi|li|ch|rd|fur|au|bu|min|d|wk|tr|rev|turn|u|pt|qt|gi|dr|ft|gal|lb|oz|bbl|t|a)$/;
const ODD = (w, p) => BARE_UNIT.test(w) || /^(?:[a-zA-Zµ]|da)[a-zA-Z]$|^[ei]|^second_|^c[12]l?$/i.test(w) || /^(?:quecto|ronto|yocto|zepto|atto|femto|exa|zetta|yotta|ronna|quetta|robi|quebi|kibi|mebi|gibi|tebi|pebi|exbi|zebi|yobi)|^(?:nano|micro|milli|pico|centi|deci|hecto|deca|kilo|mega|giga|tera|peta)(?:inches|Short|Astro|ares$)|^[a-zA-Z]{1,2}[A-Z]{3}$|^10|^\[|^ans$/.test(p);
let bad = 0;
const check = (id, name, list, n) => { console.log((list.length ? 'FAIL ' : 'PASS ') + id + '  ' + name + ' (' + n + ')'); for (const x of list.slice(0, 90)) console.log('    ' + x); if (list.length) bad++; };
// what is sent of "3 word"; '' when the tree stops, asks, or reads a function in it (3 cost, 3 max)
const sentOf = (w) => { const n = tree.parse('3 ' + w); if (n.k === 'refused' || n.k === 'other' || JSON.stringify(n).includes('"call"')) return ''; const e = write.forEngine(n); return typeof e === 'string' && !/^\(3\/\d+\)$/.test(e) ? e : ''; }; // (3 quarter, 3 fifth: a fraction in words, no word is left)
// (x, y, z in it: a formula, whose letters are told by the page; e, i and pi are values, k a thousand)
const formula = (w) => /[xyz]/.test(w) || /^k?(?:e|i|pi)+$/.test(w);
(async () => {
  const E0 = engineOf(ROOT); if (!E0.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(E0); await E.send({ cmd: 'init' });
  const ask = (e) => E.ask({ cmd: 'calc', expr: e, opts: Object.assign({}, OPTS, { precision: 12 }), store: false, timeout: 3000, max_chars: 300 });
  // KW1
  const L = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', two = [], three = [];
  for (const a of L) for (const b of L) { two.push(a + b); for (const c of L) three.push(a + b + c); }
  const elsewhere = fs.readFileSync(at('names-elsewhere.txt'), 'utf8').split('\n').filter((l) => l[0] !== '#').join(' ').split(/\s+/).filter(Boolean);
  const spelled = fs.readFileSync(at('spellings.tsv'), 'utf8').trim().split('\n').filter((l) => l[0] !== '#').map((l) => l.split('\t'));
  const manual = fs.readFileSync(path.join(ROOT, 'manual/src/en.txt'), 'utf8').match(/(?<![\p{L}_])[A-Za-z]{2,}(?![\p{L}_])/gu) || [];
  // the names of the engine, as they are and in capitals, in small letters
  const data = (f) => execFileSync('tar', ['-xJOf', path.join(ROOT, 'third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/' + f + '.xml.in'], { maxBuffer: 1 << 26 }).toString().replace(/<!--[\s\S]*?-->/g, '');
  const names = new Set(['units', 'currencies', 'variables'].flatMap((f) => Array.from(data(f).matchAll(/<_?names[^>]*>([^<]*)</g)).flatMap((m) => m[1].split(',')).map((n) => n.trim().replace(/^[^:]*:/, ''))).filter((n) => /^[A-Za-z_]\w+$/.test(n)));
  const all = new Set(two.concat(three.filter((w) => eachOf(w, every)), elsewhere, manual, spelled.map((s) => s[0]), Array.from(names))), apart = [], stopped = []; let through = 0;
  for (const w of all) {
    if (formula(w)) continue;
    const e = sentOf(w); if (!e) { if (tree.parse('3 ' + w).why === 'word') stopped.push(w); continue; }
    through++;
    const r = await ask(e), p = String((r && r.parsed) || '').replace(/^3 (?:× )?/, '3 ');
    if (/[·× ]/.test(p.replace(/^3 /, '')) && !MADE.has(w)) apart.push(w + '  sent ' + e + '  read ' + p);
  }
  check('KW1', 'no word reaches the engine that it takes apart', apart, all.size + ' words, ' + through + ' let through');
  // KW2
  const lost = []; let whole = 0;
  for (const n of Array.from(names)) for (const v of [n.toUpperCase(), n.toLowerCase(), n[0].toUpperCase() + n.slice(1)]) names.add(v); // (the case does not matter to many: 100 usd, 5 PSI)
  for (const w of names) {
    const n = tree.parse('3 ' + w); if (n.k !== 'refused' || n.why !== 'word') continue;
    const r = await ask('3 ' + w), p = String((r && r.parsed) || '').replace(/^3 (?:× )?/, '');
    if (!/[·×( ]/.test(p) && !(r.messages || []).some((m) => m.type === 'error') && !ODD(w, p)) lost.push(w + '  is ' + p + ' for the engine'); else whole++;
  }
  for (const w of stopped) { const r = await ask('3 ' + w), p = String((r && r.parsed) || '').replace(/^3 (?:× )?/, ''); if (p && !/[·×( ]/.test(p) && !(r.messages || []).some((m) => m.type === 'error') && !ODD(w, p)) lost.push(w + '  is ' + p + ' for the engine'); }
  // (sin2_theta_W is sin(2…) for the page, as before; the angle has the name weak_mixing_angle)
  lost.splice(0, lost.length, ...lost.filter((x) => !x.startsWith('sin2_theta_W')));
  check('KW2', 'every name of the engine is let through', lost, names.size + ' names, ' + whole + ' that it takes apart itself');
  // KW3
  const wrong = [];
  for (const [w, means, note] of spelled) {
    const n = tree.parse('5 ' + w);
    // (D-195: choose stands between two numbers as nCr does, 5 choose 2 is 10; with nothing after it, it is said that a number is missing there, as in 5 nCr; until 2.3.2 it was left out and said, HO-1)
    if (means === 'cut') { if (n.k !== 'refused' || n.why !== 'hole') wrong.push(w + '  worked out as ' + write.forEngine(n) + ', not said to miss its value'); continue; }
    if (means === 'stop' || means === 'ask') { if (n.k !== 'refused' || (n.why === 'bars') !== (means === 'ask')) wrong.push(w + '  ' + (n.k === 'refused' ? n.why : 'worked out as ' + write.forEngine(n)) + ', not ' + means); continue; }
    if (n.k === 'refused' || n.k === 'other') { wrong.push(w + '  not worked out, is ' + means); continue; }
    const r = await ask('(' + write.forEngine(n) + ')/(5*(' + means + ')) to base');
    if (Math.abs(Number(r && r.result) - 1) > 1e-9) wrong.push(w + '  ' + write.forEngine(n) + ' is not 5 ' + means + ': ' + (r && r.result));
    const said = words.wordsOf(n, '5 ' + w).length > 0;
    if (said !== (note === 'said')) wrong.push(w + (said ? '  is said' : '  is not said'));
  }
  check('KW3', 'spellings are the unit that is meant', wrong, spelled.length + ' spellings');
  // KW4
  const src = execFileSync('tar', ['-xJOf', path.join(ROOT, 'third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/libqalculate/Calculator-calculate.cc'], { maxBuffer: 1 << 26 }).toString();
  const forms = new Set(Array.from(src.matchAll(/(?:equalsIgnoreCase\(to_str\d?, *(?:_\()?|to_str\d? == (?:_\()?)"([A-Za-z][\w ]*)"/g), (m) => m[1].toLowerCase())), after = [];
  const asked = (w) => P.core.localwords.percentAsked('5 to ' + w) || P.core.asform.formAsked('5 to ' + w); // (5 to percentage, 5 to fraction: the page reads the form, AF-1)
  const says = (w) => { const n = tree.parse('5 to ' + w); return n.k === 'refused' && n.why === 'word'; };
  const quoted = new Set(Array.from(src.matchAll(/"([A-Za-z][\w ]*)"/g)).flatMap((m) => m[1].toLowerCase().split(' '))); // (what is let through is a word of that source)
  for (const w of stopped) if (tree.parse('5 to ' + w).k === 'to' && !tree.parse('5 to ' + w).to.startsWith('utc') && !names.has(w) && !/^(?:(?:bin|oct|dec|hex|fp|utc|gmt)\d*|dms)$/i.test(w) && !quoted.has(w.toLowerCase()) && !asked(w)) after.push(w + '  is not known, and is let through after "to"');
  for (const w of forms) if (says(w)) after.push(w + '  is a form of the engine, and is stopped after "to"');
  // (Li, or, and ARCSEC, Rem in capitals: a function or a sign for the engine, 5 to REM was (5 / rem()) × rem(); arcsec and rem are the units; sh is sinh; z_0 in small letters: a letter with an index, the impedance is Z_0)
  for (const w of names) if (sentOf(w) && says(w) && !/^(?:li|or|arcsec|rem|sh)$/i.test(w) && w !== 'z_0') after.push(w + '  is a name of the engine, and is stopped after "to"');
  check('KW4', 'after "to" too: only units, names and the forms of the engine', after, stopped.length + ' words, ' + forms.size + ' forms');
  E.p.kill(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
