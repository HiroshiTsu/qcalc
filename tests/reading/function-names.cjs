// Every function of the engine has a name in the nine other languages, is found by it, and the arguments that a message names ("gcd() needs at least 2 arguments (Value 1, Value 2)")
// are in that language too; the units of the converter as well (2.3.0, D-165 ③, NG-639, D-170).
//   FN01 each language: every function of the catalogue has its own name, none twice, and the search text of the list has it
//   FN02 the message of each function called with nothing: no English name of an argument left, the signs (α, k) kept
//   FN03 the units of the converter (handoff/integration/feature-aria-230-units.tsv): a name of their own, or a word that is the same in that language
//   FN04 the words of a pasted pay slip are not taken for mathematics: "time" and "title" are no key of FUNC_JA
//   FN05 the line of each function in the lists, "date(Year, [Month=1])": as many arguments, the same ones in [ ], every name in the language, what is taken for one
//        left out kept; with a decimal comma ";" between them
//   node tests/reading/function-names.cjs      Exit code 1: a name missing
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), LOCALE = { ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const HOOK = '\nwindow.qa = { toolNorm, loadCatalog, localMessage, Bridge, UNIT_NAMES, own, syntaxText, syntaxArgs, FUNC_JA, args: () => (I18N && I18N.args) || {} };';
let bad = 0;
const check = (id, name, list) => { console.log((list.length ? 'FAIL ' : 'PASS ') + id + '  ' + name); for (const x of list.slice(0, 12)) console.log('    ' + x); if (list.length) bad++; };
(async () => {
  const at = engineOf(ROOT), E = new Engine(at);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  await E.send({ cmd: 'init' });
  const got = await E.send({ cmd: 'catalog', kind: 'functions' }), said = {};
  for (const f of got.items) { const r = await E.send({ cmd: 'calc', expr: f.name + '()', store: false, timeout: 3000, max_chars: 200 }); for (const m of (r.messages || [])) { const t = m.text || m; if (/^You need at least \d+ arguments? \(/.test(t)) said[f.name] = t; } }
  E.p.kill();
  const units = fs.readFileSync(path.join(ROOT, 'handoff/integration/feature-aria-230-units.tsv'), 'utf8').trim().split('\n').slice(1).map((x) => x.split('\t'));
  for (const lang of Object.keys(LOCALE)) {
    const Q = pageVm(path.join(ROOT, 'app/assets'), LOCALE[lang], 'dot', lang, [], HOOK);
    Q.Bridge.send = async () => ({ ok: true, items: JSON.parse(JSON.stringify(got.items)) });
    const items = await Q.loadCatalog('functions'), miss = [], names = new Map();
    for (const it of items) {
      if (!it._own) { miss.push(it.name + ': no name (' + it.title + ')'); continue; }
      if (names.has(it._own)) miss.push(it.name + ' and ' + names.get(it._own) + ' are both "' + it._own + '"');
      names.set(it._own, it.name);
      const q = Q.toolNorm(it._words); // (as a search of the list makes them alike, FN-1)
      if (!q.includes(Q.toolNorm(it._own)) || !q.includes(Q.toolNorm(it.title))) miss.push(it.name + ': not found by "' + it._own + '" or by its English name');
    }
    check('FN01', lang + ': ' + items.length + ' functions, each with its name, found by it', items.length > 400 ? miss : ['only ' + items.length + ' functions']);
    // the names of the arguments as the engine writes them, and what stays of them: a sign in brackets, a number, or a name that is a sign
    const left = [], same = /^(?:[a-zA-Z]\d?|AWG)$/;
    const wordSame = (a) => { const w = a.replace(/( \d)?( \([^ )]{1,4}\))?$/, ''); return Q.own(Q.args(), w) === w; }; // (Matrix and Index are German too: said so in args)
    for (const [f, text] of Object.entries(said)) {
      const args = /\((.+)\) in function/.exec(text)[1].split(', '), now = Q.localMessage(text), inside = /[(（](.+)[)）]/.exec(now.slice(now.indexOf('()') + 2) || now);
      if (now === text || !inside) { left.push(f + ': the message in English: ' + now); continue; }
      const mine = inside[1].split(lang === 'ja' || lang === 'zh-TW' ? '、' : ', ');
      if (mine.length !== args.length) { left.push(f + ': ' + now); continue; }
      args.forEach((a, i) => { const sign = /\(([^ )]{1,4})\)$/.exec(a); if (same.test(a) ? mine[i] !== a : (mine[i] === a && !wordSame(a)) || (sign && !mine[i].includes(sign[1]))) left.push(f + ': ' + a + ' → ' + mine[i]); });
    }
    check('FN02', lang + ': the arguments named in ' + Object.keys(said).length + ' messages', Object.keys(said).length > 300 ? left : ['only ' + Object.keys(said).length + ' messages']);
    const line = [], W = pageVm(path.join(ROOT, 'app/assets'), LOCALE[lang], 'comma', lang, [], HOOK), bare = (x) => x.replace(/^\[|\]$/g, '').replace(/=.*$/, ''); let named = 0;
    for (const it of items) {
      const was = Q.syntaxArgs(it), text = Q.syntaxText(it), now = Q.syntaxArgs({ syntax: text }), comma = W.syntaxText(it);
      if (now.length !== was.length || !text.startsWith(it.syntax.split('(')[0] + '(')) { line.push(it.syntax + ' → ' + text); continue; }
      if (was.length > 1 && comma.split('; ').length !== was.length) line.push('with ";": ' + comma);
      was.forEach((a, i) => {
        const n = bare(a), m = bare(now[i]), kept = /=(-?[\d.]+)\]$/.exec(a); if (n && n !== '…') named++;
        if ((a[0] === '[') !== (now[i][0] === '[') || (kept && !now[i].endsWith('=' + kept[1].replace('-', '−') + ']')) || /undefined/.test(now[i])) line.push(it.name + ': ' + a + ' → ' + now[i]);
        else if (n && n !== '…' && !same.test(n) && m === n && !wordSame(n)) line.push(it.name + ': ' + n + ' in English');
      });
    }
    check('FN05', lang + ': the line of each function, ' + named + ' arguments', named > 900 ? line : ['only ' + named + ' arguments']);
    if (lang !== 'ja') check('FN03', lang + ': the units of the converter', units.filter(([id, en]) => !Q.own(Q.UNIT_NAMES, id)).map((u) => u[0] + ': ' + u[1]));
    else check('FN04', 'the words of a note', ['time', 'title', 'message', 'select'].filter((w) => Object.prototype.hasOwnProperty.call(Q.FUNC_JA, w)));
  }
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
