// Every word that has a meaning (core/src/meaning.ts, meaningOf), as it is written for the engine, asked of it with whole_words: the engine has it as one name, or as names with their signs between
// them. A word in the table that the engine would have to cut is found here, not by the user (2.3.1, D-189; SOUDAN-231.md, what was agreed, 9).
//   WR1 "written" is read whole: a unit and a value after 3, a function with its bracket
//   WR2 a word that the engine has as one name too, and that is written another way (Tm, T*m; uAh, uA*h), is the same: the one through the other is 1. What differs is either in KNOWN, with why
//       the user is not told and the table is right (the engine has a currency of these letters, whatever their case: uAh, UAH), or it is a word whose meaning the table changes and does not say, which is somebody's decision
//   node tests/reading/written-names.cjs [--every n]     (the words of 3 letters: each nth; 1: all of them)      READ_ENGINE=… another engine
'use strict';
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { Engine, engineOf, OPTS } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), { meaning } = pages(ROOT).dot.core, every = Number((process.argv.join(' ').match(/--every (\d+)/) || [])[1] || 1);
// (what the engine makes of the word alone is another thing, and the table is right: its currencies and the MCM have no case; quart and pint are the liquid ones of the US)
const CURRENCY = /^(?:[cmnM]Ad|[km]Wd|uAh|TJs|T[NTW]d|daTs)$/, KNOWN = /^(?:[mM]Cm|btu|BTUs?|qts?)$/;
// (5 choose 2 is 5 nCr 2, a sign between two numbers: the page writes comb(5, 2) for both, and neither goes to the engine)
const BETWEEN = /^choose$/;
function words() {
  const data = (f) => execFileSync('tar', ['-xJOf', path.join(ROOT, 'third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/' + f + '.xml.in'], { maxBuffer: 1 << 26 }).toString().replace(/<!--[\s\S]*?-->/g, '');
  const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l && l[0] !== '#');
  const W = new Set(['units', 'currencies', 'variables', 'functions'].flatMap((f) => Array.from(data(f).matchAll(/<_?names[^>]*>([^<]*)</g)).flatMap((m) => m[1].split(',')).map((n) => n.trim().replace(/^[^:]*:/, ''))).filter((n) => /^[\p{L}\p{M}_°%‰℃℉]/u.test(n) && !/["'\\;\s]/.test(n)));
  for (const w of read('names-elsewhere.txt').join(' ').split(/\s+/)) if (w) W.add(w);
  for (const l of read('spellings.tsv')) W.add(l.split('\t')[0]);
  const L = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZµ';
  for (const a of L) for (const b of L) { W.add(a); W.add(a + b); for (const c of L) if (eachOf(a + b + c, every)) W.add(a + b + c); }
  for (const p of ['', 'da', ...'kMGTmcnuµμ']) for (const u of ['N', 'J', 'V', 'A', 'W', 'C', 'T', 'Pa', 'VA', 'VAr', 'kgf', 'gf', 'dyn', 'g', 'kg', 't']) for (const v of ['m', 'cm', 'mm', 'km', 'nm', 'um', 'µm', 'μm', 'dm', 's', 'h', 'd', 'r', 'hr']) W.add(p + u + v);
  return Array.from(W);
}
(async () => {
  if (!meaning) { console.error('no core/src/meaning.ts here'); process.exit(2); }
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at), count = {}, cut = [], other = []; await E.send({ cmd: 'init' });
  const ask = (expr, whole) => E.ask({ cmd: 'calc', expr, opts: { ...OPTS, precision: 12, whole_words: whole }, store: false, preview: true, timeout: 3000, max_chars: 300 });
  for (const w of words()) if (!BETWEEN.test(w)) {
    const calls = meaning.meaningOf(w, '('), alone = meaning.meaningOf(w), M = (calls.is === 'function' ? [calls] : []).concat(alone.is === 'function' && calls.is === 'function' ? [] : [alone]);
    for (const m of M) {
      count[m.is] = (count[m.is] || 0) + 1; if (!m.written) continue;
      const r = await ask(m.is === 'function' ? m.written + '(2)' : '3*' + m.written, true);
      if (r && r.unread) { cut.push(w + (m.written === w ? '' : ' (written ' + m.written + ')') + ': "' + r.unread + '" is no name of the engine'); continue; }
      if (m.is === 'function' || m.written === w || m.said || CURRENCY.test(w) || KNOWN.test(w)) continue;
      const q = await ask('(1*' + w + ')/(1*(' + m.written + '))', true), t = String((q && q.result) || ''); if (!q || q.unread || /^1(?:\.0*)?$/.test(t)) continue; // (unread: the engine has no such name)
      other.push(w + ' is written ' + m.written + '; the name of the engine is ' + String(q.parsed || '').split(' / ')[0].replace(/^\(1 |\)$/g, '').slice(0, 60) + ', ' + t.slice(0, 40) + ' of it');
    }
  }
  E.p.kill();
  for (const [id, name, l] of [['WR1', 'every word with a meaning is written with names that the engine has', cut], ['WR2', 'and it is what the word is', other]]) { console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + name + ' (' + JSON.stringify(count) + ')'); for (const x of l.slice(0, 4000)) console.log('    ' + x); }
  process.exit(cut.length || other.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
