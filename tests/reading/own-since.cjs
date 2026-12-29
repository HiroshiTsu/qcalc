// After an update: a name that the user made in the version before (a variable, a function) means the same, though the app knows that name as a word, a unit or a function by now (2.3.1, OF-1:
// sen(x) := x + 1 of 2.3.0 was the sine in 2.3.1). Every word of words-*.js and of the reader's own lists is made a variable, then a function, and what the engine is sent is compared.
//   node tests/reading/own-since.cjs OLD      OLD: a folder with app/assets of the version before (git archive release/2.3.0 app/assets | tar x -C OLD)
//   --lang en,es   --only NAME   --all (the refused ones too: a name that is asked about now is no wrong value)
// Exit code 1 when a value would be another one without a word.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const OLD = argv[0], LANGS = opt('lang', 'en,ja,de,es,fr,ko,zh-TW,pt-BR,it,id').split(','), ONLY = opt('only', ''), ALL = argv.includes('--all');
const HOOK = (words) => words + ';QalcCore.localwords && QalcCore.localwords.useWords((window.QCALC_WORDS || {})[' + 'LANG]);' +
  'window.qa = { own: (n, f) => { definedVars.clear(); definedVars.funcs.clear(); definedVars.values.clear(); if (n) { definedVars.add(n); if (f) { definedVars.delete(n); definedVars.funcs.add(n); } else definedVars.values.set(n, "7"); } },' +
  ' ask: (t) => { const stop = formatProblem(t); if (stop) return "REFUSED " + stop; const f = engineForm(normalizeExpr(t)); return f.error ? "REFUSED " + f.error : f.expr; } };';
const page = (root, lang) => { const f = path.join(root, 'app/assets/words-' + lang + '.js'); return pageVm(path.join(root, 'app/assets'), 'en-US', 'dot', lang, [], HOOK(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''), {}); };
const VAR = ['# + 1', '2#', '2 #', '# × 3', '3 + #', '#²', '5 / #', '(#)', '2 × # + x', '# − 1', '4 # + 1', '100 #', '# 2', '#(2)',
  // (AN-1, 2.3.2: between amounts and units, where a word of a language is "to", "for each", "of", "and" or an article: 3 m a s with a := 2 was 3 minutes in seconds)
  '5 m # cm', '3 m # s', '3 h # min', '5 ft # cm', '(5 m) # cm', '(2+3) # s', '(2+3) # cm', '(2+3) m # cm', '5 day # day', '5 feet # miles', '5 kg # rem', '5 kg # g', '2 kg # N', '5 kg # day', '5 # day', '5 # cm', '100 USD # EUR', '$5 # day', '20 °C # °F', '100 km/h # m/s',
  '1/2 # hour', '(1/2) # hour', '1/2 # s', '3 # 4', '10 # 2 m', '5 m # 3 m', '# 5 m', '# m', '# 3 cm', '2 # km + 1', 'x # 3', '255 # hex', '(5 m # cm) × 2', 'w := 5 m # cm', 'x + 1 m where x = 5 m # cm', '5 m # cm + 3 cm', '20 C # F', '90 m # h', '5 km # %', '5 m² # cm²', '5 € # USD', '60 mph # km/h', 'sqrt(9) # 2', '20 # 100', '3 times # day', '3 h # 30 min', '# hundred', '(3) # (4)', '5 m # cm + 1', '√(9 m²) # cm', 'ans # km'], FN = ['#(3)', '2 + #(5)', '2#(3)', '#²(3)', '(#(3))/2', 'x + #(x)', '#(#(2))'];
(async () => {
  const { SPELT } = await import('../../core/src/functions.ts'), { ALIAS } = await import('../../core/src/meaning.ts');
  const own = Array.from(SPELT.keys()).concat(Object.keys(ALIAS), fs.readFileSync(path.join(__dirname, 'own-since.txt'), 'utf8').split(/\s+/).filter(Boolean)), n = { asked: 0, same: 0, refused: 0, mended: 0, wrong: 0 };
  // (ya²(3), 만²(3) with a function of that name: 2.3.0 did not call it either; the unit and the number are written out now)
  for (const lang of LANGS) {
    const was = page(OLD, lang), now = page(ROOT, lang), f = path.join(ROOT, 'app/assets/words-' + lang + '.js');
    const words = fs.existsSync(f) ? Array.from(fs.readFileSync(f, 'utf8').replace(/^\s*\/\/.*$/gm, '').matchAll(/[\p{L}_][\p{L}\p{Nd}_]*/gu), (m) => m[0]) : [];
    for (const w of new Set(own.concat(words).filter((x) => !ONLY || x === ONLY))) for (const [kind, list, def] of [['variable', VAR, w + ' := 7'], ['function', FN, w + '(x) := x + 1000']]) {
      was.own(''); if (/^REFUSED/.test(was.ask(def))) continue; // (no name that could be made)
      was.own(w, kind === 'function'); now.own(w, kind === 'function');
      for (const p of list) {
        const t = p.replaceAll('#', w), plain = (s) => s.replaceAll(w + '__v', w).replaceAll('kW*h', 'kWh').replace(/\byoctoares\b/g, 'ya').replace(/십|백|천|만|억|조/g, (c) => ({ 십: '10', 백: '100', 천: '1000', 만: '10000', 억: '100000000', 조: '1000000000000' })[c]).replace(/[\s()\\]/g, '').replace(/−/g, '-'), a = was.ask(t), b = now.ask(t); n.asked++;
        if (/^REFUSED/.test(a) || plain(a) === plain(b)) { n.same++; continue; }
        if (kind === 'variable' && plain(b).split(w).length === plain(t).split(w).length && !plain(a).includes(w)) { n.mended++; continue; }
        if (/\bans\b/.test(t) && !/\bans\b/.test(a) && /\bans\b/.test(b) && b.includes(w)) { n.mended++; continue; } // (ans an km with an: 2.3.0 had an × s × an × km)
        if (/^REFUSED/.test(b)) { n.refused++; if (ALL) console.log('REFUSED  ' + lang + ' ' + kind + '  ' + t + '\n    then ' + a + '\n    now  ' + b); continue; }
        // (2.4.0, AN-4: a name of the user that a code of money begins with, US beside USD and EUR: the code is whole again; 2.3.0 had 100 USD as 100 × US × D)
        if (kind === 'variable' && /\b[A-Z]{3}\b/.test(t) && a.includes(w + '*') && !b.replace(/\s/g, '').includes(w + '*' + (/\b([A-Z]{3})\b/.exec(t)[1].slice(w.length))) && plain(t).includes(plain(b).replace(/\*/g, ''))) { n.mended++; continue; }
        const calls = (s) => s.replace(/ /g, '').split(new RegExp('(?<![\\p{L}_])' + w + '(?:²|\\^2)?\\(', 'u')).length; // (counted with the brackets: plain() has none)
        if (kind === 'function' && calls(b) >= calls(t) && calls(a) < calls(t)) { n.mended++; continue; } // (it is called now; the version before read something else there)
        n.wrong++; console.log('OTHER    ' + lang + ' ' + kind + '  ' + t + '\n    then ' + a + '\n    now  ' + b);
      }
    }
  }
  console.log(JSON.stringify(n)); process.exit(n.wrong ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
