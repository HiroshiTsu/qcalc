// (2.3.1, D-226) A word takes the whole value beside it, or the text is refused. DW-1 to DW-8 were one fault each time: a word took a part of what was typed on to the number beside it, without a word
// (raíz cuadrada de 2 ¼ √(2) × ¼, ln de 10⁻³ ln(10)⁻³, raíz de 2 mil 500 √(2000) × 500). Every word of the tables of the ten languages (app/assets/words-*.js) and of core/src/spoken.ts, read from
// there so that a new word is asked too, before and after every form of a value, and two forms put together:
//   the value of the engine is that of the same thing in signs with the value in brackets, √(2 ¼), (2 ¼)², or the text is refused. A value that is refused alone (2 1/4) is refused with a word
//   node tests/reading/whole-value.cjs [ROOT] [--lang es,ja] [--all: every fault, not 40] [--by: the number of faults of each form and each word]
// Not here, by the decision of 12-28 14:05: ans/2, #1/3, 2×10³ after a word are read as they are in signs (√ans/2); 5 km al cuadrado may be 5 km² or 25 km² (either is no fault only in brackets: it is refused).
'use strict';
const fs = require('node:fs'), path = require('node:path'), argv = process.argv.slice(2), opt = (n) => { const i = argv.indexOf(n); return i < 0 ? '' : argv[i + 1] || ''; };
const ROOT = path.resolve(argv.filter((x, i) => x[0] !== '-' && argv[i - 1] !== '--lang')[0] || path.join(__dirname, '../..')), A = path.join(ROOT, 'app/assets');
const { engineOf, Engine, OPTS } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const LOC = { es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' }, GLUED = /^(?:ja|ko|zh-TW)$/, LANGS = opt('--lang') ? opt('--lang').split(',') : Object.keys(LOC);
const HISTORY = [{ expr: '9', result: '9', n: 1, approx: false, base: 10, angle: 'deg', msgs: [] }];

// ---- the values: as typed (D: the decimal sign), and the same in signs where the typed one has a word
const MIL = { es: 'mil', 'pt-BR': 'mil', fr: 'mille', it: 'mila', de: 'Tausend', id: 'ribu', en: 'thousand' }, MIO = { es: 'millones', 'pt-BR': 'milhões', fr: 'millions', it: 'milioni', de: 'Millionen', id: 'juta', en: 'million' }, AND = { es: 'y', 'pt-BR': 'e', fr: 'et', it: 'e', de: 'und', id: 'dan', en: 'and' };
const HOUR = { es: ['horas', 'minutos'], 'pt-BR': ['horas', 'minutos'], fr: ['heures', 'minutes'], it: ['ore', 'minuti'], de: ['Stunden', 'Minuten'], id: ['jam', 'menit'], en: ['hours', 'minutes'], ja: ['時間', '分'], ko: ['시간', '분'], 'zh-TW': ['小時', '分鐘'] };
const PLAIN = ['7', '1D5', 'D5', '3/4', '1D5/2', '10/4', '½', '2½', '2 ½', '2\u00a0¼', '1 500', '1\u00a0500', '1\u202f500', '1\u2009500', '1 500D5', '1\u202f234\u202f567', '1 500/3', '1500 ½', '2 1/4', '1/2/4',
  '10⁻³', '10⁴', '2⁻¹', '3²', '2¹⁰', '10^-3', '2^3', '2^3^2', '2^(1+1)', '2^½', '1E3', '1D5E-3', '2e3', '5!', '3!!', '9%', '9 %', '1D5 %', '9‰', '5±1', '100±5', '5±10%', '2π', 'π', '2 π', 'π²', 'x', '2x', 'x²', 'x⁻¹', '√9', '√1 600', '2√9', '∛8', '√(9)', '√9²', '|-4|', '(1+3)', '(-5)', '2(3+1)', '(1+1)(2+1)', '(1+3)²', 'sin(30)', '2sin(30)', '5C2', '30°', '1:30', '0x1F', '0b101',
  '#1', 'ans', '2ans', '2#1', '#1²', 'ans²', 'ans!', '#1!', '5 km', '5km', '2 m²', '5 m^2', '5 km/h', '5\'6"', '5\'6\'\'', '1h30min', '1 h 30 min', '3 ft 2 in', '1D5 kg', '2 ½ kg', '1 500 m', '€5', '5 €', '5€', '$1 500', '3 €/kg', '20 °C', '5 EUR'];
const BASE = ['7', '1\u202f500', '2½', '2 ½', '3/4', '10⁻³', '2^3', '√9', '5±1', '2π', '(1+3)', '5!', '#1', 'ans', '1D5', '1:30', 'MIL'], TAIL = ['%', ' %', '!', '²', '⁻¹', '^2', '^-1', 'π', ' km', ' €', '°', '½', '(2)', '/4', '±1'], HEAD = ['√', '2', '€', '-', '|', '10^'];
// (to refuse is right for a form that is not clear, not for these: each word is still read with them, but for what e3eb03c5a refused too, 2½ in English, #1 in Japanese; 2½, #1 and ans before factorial and per cent were 2.5, 9 and 7: refused now, en + 9, es + 2; REFUSED: how many, a number that only goes down)
const PLAINEST = new Set(['7', '1,5', '1.5', '1 500', '3/4', '2½', '(1+3)', '#1', 'ans']), REFUSED = { de: 32, en: 59, es: 66, fr: 40, id: 24, it: 40, ja: 60, ko: 17, 'pt-BR': 48, 'zh-TW': 17 };
const values = (lang) => {
  const D = COMMA[lang] ? ',' : '.', out = PLAIN.map((t) => [t.replace(/D/g, D), t.replace(/D/g, D)]), mil = MIL[lang], [h, m] = HOUR[lang], glued = GLUED.test(lang), sp = glued ? '' : ' ';
  const words = mil ? [['2 ' + mil + ' 500', '2500'], ['3 ' + mil, '3000'], ['1' + D + '5 ' + MIO[lang], '1500000'], ['3 ' + MIO[lang] + ' 200 ' + mil, '3200000'], ['2 ½ ' + mil, '2500'], ['3/4 ' + mil, '750'], ['1 500 ' + mil, '1500000']]
    : lang === 'ko' ? [['2천500', '2500'], ['3만', '30000'], ['3만 5천', '35000'], ['1.5만', '15000']] : [['2千500', '2500'], [lang === 'ja' ? '3万' : '3萬', '30000'], [lang === 'ja' ? '1.5万' : '1.5萬', '15000'], [lang === 'ja' ? '二十五' : '二十五', '25']];
  words.push(['1' + sp + h + (glued ? '' : ' ') + '30' + sp + m, '1 h + 30 min'], ['90' + sp + m, '90 min'], ['2½' + sp + h, '2½ h']); if (AND[lang] && lang !== 'en') words.push(['1 ' + h + ' ' + AND[lang] + ' 30 ' + m, '1 h + 30 min']);
  out.push(...words);
  for (const b0 of BASE) { const [b, s] = b0 === 'MIL' ? words[0] : [b0.replace(/D/g, D), b0.replace(/D/g, D)];
    for (const x of TAIL) if (!(b0 === 'MIL' && x[0] !== ' ' && x !== '%' && x !== '/4')) out.push([b + x, s + x, true]);
    for (const x of HEAD) if (!(b0 === 'MIL' && /\d$/.test(x))) out.push(x === '|' ? ['|' + b + '|', '|' + s + '|', true] : [x + b, x + (b0 === 'MIL' ? '(' + s + ')' : s), true]); }
  return Array.from(new Map(out.reverse().map((p) => [p[0], p])).values()).reverse();
};
const COMMA = { es: 1, 'pt-BR': 1, fr: 1, it: 1, de: 1, id: 1 };

// ---- the words: [text with V, the same in signs with V in brackets, the word]
const spokenTable = (name) => { const s = ['spoken', 'voice'].map((f) => fs.readFileSync(path.join(ROOT, 'core/src/' + f + '.ts'), 'utf8')).join('\n'), i = s.indexOf(name + ' = table('), m = i < 0 ? null : /table\(((?:\s*'(?:[^'\\]|\\.)*'\s*\+?)+)\)/.exec(s.slice(i)); if (!m) throw new Error(name + ' is not in spoken.ts'); return new Function('return ' + m[1])().split('|').map((p) => { const k = p.indexOf('=', 1); return [p.slice(0, k), p.slice(k + 1)]; }); };
const frames = (lang) => {
  const out = [], sp = GLUED.test(lang) ? '' : ' ', put = (text, signs, word) => out.push([text, signs, word]);
  const bin = (w, o) => { put(`V${sp}${w}${sp}7`, `(V)${o}7`, w); put(`7${sp}${w}${sp}V`, `7${o}(V)`, w); };
  const by = (kind, w, is) => {
    if (kind === 'lead') { if (/\($/.test(is)) put(w + sp + 'V', is + 'V)', w); else if (/×$/.test(is)) put(w + sp + 'V', is + '(V)', w); else if (is === '−') put(w + sp + 'V', '−(V)', w); else if (is === '%') put(w + sp + 'V', '(V)%', w); }
    else if (kind === 'post') { if (/\($/.test(is)) put('V' + sp + w, is + 'V)', w); else { put('V' + sp + w, '(V)' + is, w); if (is === '%') { const of = OF[lang]; if (of) put(`V${sp}${w}${of}200`, '(V)%×200', w); } } }
    else if (kind === 'op') { if (/^[+−×÷]$/.test(is)) bin(w, is); else if (is === '^') { put(`V${sp}${w}${sp}2`, '(V)^2', w); put(`2${sp}${w}${sp}V`, '2^(V)', w); } else if (is === 'of') put(`20%${sp}${w}${sp}V`, '20%×(V)', w); else if (is === 'ofr') put(`V${w}15%`, '(V)×15%', w); else if (is === 'fold') { put(`V${w}`, '(V)', w); put(`7の`.replace('の', OFR[lang] || '') + `V${w}`, '7×(V)', w); } else if (is === 'what' && sp) put(`${w} V`, '(V)', w); }
    else if (kind === 'unit' && !/^(?:thousand|million|billion|trillion|dozen|ans)$/.test(is) && !/°/.test(is)) put(`V${sp}${w}`, `(V) ${is}`, w);
  };
  const OF = { es: ' de ', 'pt-BR': ' de ', fr: ' de ', it: ' di ', de: ' von ', id: ' dari ', en: ' of ' }, OFR = { ja: 'の', ko: '의', 'zh-TW': '的' };
  const f = path.join(A, 'words-' + lang + '.js');
  if (fs.existsSync(f)) { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); const L = w.QCALC_WORDS[lang]; let units = 0;
    for (const [kind, t] of [['lead', L.lead], ['post', L.post], ['op', L.ops], ['unit', L.units]]) for (const p of t.split('|')) { const i = p.lastIndexOf('='); for (const w0 of p.slice(0, i).split(',')) if (kind !== 'unit' || (!/^(?:um|uma|o|a) /.test(w0) && units++ % 9 === 0)) by(kind, w0, p.slice(i + 1)); } }
  if (lang === 'en') for (const [w, is] of spokenTable('EN_WORDS')) {
    if (/\($/.test(is)) put(`${w} V`, is + 'V)', w); else if (is === '½of') put(`${w} V`, '(V)÷2', w); else if (/^[+−×÷]$/.test(is) && w !== 'negative') bin(w, is); else if (is === '^') { put(`V ${w} 2`, '(V)^2', w); put(`2 ${w} V`, '2^(V)', w); }
    else if (/^(?:²|³|!|%|°)$/.test(is)) { put(`V ${w}`, '(V)' + is, w); if (is === '%') put(`V ${w} of 200`, '(V)%×200', w); } else if (is === 'of') put('20% of V', '20%×(V)', w); else if (is === 'add' || is === 'sum') { put(`${w} V and 7`, '(V)+7', w); put(`${w} 7 and V`, '7+(V)', w); } else if (is === 'multiply') put(`${w} 7 by V`, '7×(V)', w); else if (is === 'divide') put(`${w} 7 by V`, '7÷(V)', w); else if (is === 'take' || is === 'subtract') put(`${w} V ${is === 'take' ? 'and' : 'from'} 7`, is === 'take' ? '(V)−7' : '7−(V)', w); else if (is === 'what') put(`${w} V`, '(V)', w); }
  if (lang === 'ja') { for (const [w, is] of spokenTable('JA_WORDS')) { if (/.\($/.test(is)) put(w + 'V', is + 'V)', w); else if (/^[+−×÷]$/.test(is)) bin(w, is); else if (is === 'root') put('Vの' + w, '√(V)', w); else if (is === 'half') put('Vの' + w, '(V)÷2', w); else if (is === '!') put('Vの' + w, '(V)!', w); else if (is === 'power') { put(`Vの2${w}`, '(V)^2', w); put(`2のV${w}`, '2^(V)', w); } else if (is === 'fold') { put(`Vの3${w}`, '(V)×3', w); put(`3のV${w}`, '3×(V)', w); } else if (is === '%') put('200のV' + w, '200×(V)%', w); }
    for (const [w, is] of spokenTable('JA_UNITS')) put('V' + w, `(V) ${is}`, w); put('Vの15%', '(V)×15%', 'の'); put('Vの3割引', '(V)×(1−0.3)', '割引'); }
  return Array.from(new Map(out.map((x) => [x[0], x])).values());
};

(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask (' + at.EXE + ', qemu-aarch64)'); process.exit(2); }
  const E = new Engine(at), bad = [], stopped = [], count = { languages: 0, words: 0, values: 0, asked: 0, refused: 0, same: 0, engine: 0, noValue: 0, plain: 0 }, answers = new Map(), forms = new Map(), of = new Map(); if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start');
  const answer = async (x, ms = 4000) => { if (!answers.has(x) || (ms > 4000 && !answers.get(x))) { count.engine++; const r = await E.ask({ cmd: 'calc', expr: x.replace(/#1/g, '(9)').replace(/\bans\b/g, '(7)'), opts: { ...OPTS, angle: 'deg', approx: 'approximate', fraction: 'off', precision: 14, mixed_units: false, units: 'base', complex: 'rect' }, store: false, timeout: ms, max_len: 300 }); answers.set(x, r && r.ok && !(r.messages || []).some((m) => m.type === 'error') /* (7掛けて(1+1): “掛けて” is no function, said in red) */ ? String(r.result).split(/ [≈=] /).pop() : ''); } return answers.get(x); };
  const near = (a, b) => { if (a === b) return true; const n = (s) => /^([−-]?)([€$¥]?)([−-]?[\d.]+(?:×10\^[−-]?\d+|E[−+-]?\d+)?)(.*)$/.exec(s.replace(/\u2212/g, '-').replace(/ ×/g, '×')), p = n(a), q = n(b); return !!p && !!q && p[4].trim() === q[4].trim() && p[2] === q[2] && p[1] === q[1] && Math.abs(Number(p[3].replace('×10^', 'e')) / Number(q[3].replace('×10^', 'e')) - 1) < 1e-9; };
  for (const lang of LANGS) {
    const P = pageVm(A, LOC[lang], 'auto', lang, HISTORY, 'window.qa = { normalizeJa, normalizeExpr, engineForm, formatProblem, core: QalcCore };', {}), f = path.join(A, 'words-' + lang + '.js'); count.languages++;
    if (fs.existsSync(f)) { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); P.core.localwords.useWords(w.QCALC_WORDS[lang]); }
    const known = new Map(), read = (t) => { if (!known.has(t)) { let x = ''; try { const u = P.normalizeJa(t); if (!P.formatProblem(u)) { const r = P.engineForm(P.normalizeExpr(u), 'deg'); x = r.error ? '' : r.expr; } } catch (e) { x = ''; } known.set(t, x); } return known.get(t); };
    const bare = (x) => x.replace(/\s+/g, '').replace(/\(((?:\d[\d.]*|[a-z#\d]+))\)/g, '$1'), W = frames(lang), V = values(lang); count.words += W.length; count.values += V.length;
    const first = new Set();
    for (const [text, signs, word] of W) { const shape = signs + (text[0] === 'V'), all = !first.has(shape); first.add(shape); for (const [v, s, two] of V) { if (two && !all) continue; // (two forms together: with the first word of each kind)
      if (word === '坪') continue; // (its own sign too: 1/2/4坪 has no word in it, and is read as in signs)
      if (/^-/.test(v) && !/V$/.test(text)) continue; // (-5 al cuadrado is -25, as in signs)
      const t = text.replace('V', () => v), got = read(t); count.asked++;
      const plain = PLAINEST.has(s); if (plain) count.plain++;
      if (!got) { count.refused++; if (plain) stopped.push(lang + '  ' + t); continue; }
      // (5 km al cuadrado: 5 km² or 25 km², refused; 5 kmの2乗 is 25 km², and 5 km squared, as in 2.3.0)
      const either = lang !== 'en' && !GLUED.test(lang) && /^\(V\)(?:\^[23]|[²³])$/.test(signs) && /(?:[€$]|(?:\d|[½¼⁻³]| )(?:k?m|km\/h|€\/kg|h|min|in|kg|EUR|°C|m²|m\^2))$/.test(s) && !/h.*min|ft.*in/.test(s), adj = either && !/^(?:.* )?(?:al|au|ao|zum|im) |^(?:al|au|ao|zum|im) /i.test(word) && /(?:^|[^/])[ \d](?:k?m|in)$/.test(s) /* (5 km cuadrados is 5 km²: the name of the unit) */, want = adj ? read(s + signs.slice(3)) : either ? '' : read(signs.replace('V', () => s));
      if (want && bare(want) === bare(got)) { count.same++; continue; }
      // (サイン(1+3)², ルート(1+3)!, 사인(1+3)/4: a name with its bracket on it is the function, as sin(1+3)² in signs, CL-1; sine of (1+3)² is of the whole of it)
      if (/^\([^()]*\)./.test(s) && /\p{L}V$/u.test(text) && /\p{L}\(V\)$|[√∛]\(V\)$/u.test(signs)) { const g = read(signs.replace('(V)', () => s)); if (g && (bare(g) === bare(got) || near(await answer(got), await answer(g)))) { count.same++; continue; } }
      // (as in signs, by decision: ans/2 after a word, √ans/2; 7 más 9% is 7 + 9% of it; a unit in words is that unit, 9% metro and 2^3±1 metro as 9% m and 2^3±1 m)
      if ((/^(?:ans|#1)[²!]?\//.test(s) || (/[%‰]$/.test(s) && /[+−]\(V\)$/.test(signs)) || /^\(V\) /.test(signs)) && bare(read(signs.replace(/\(V\)|V/, () => s))) === bare(got)) { count.same++; continue; }
      if (/^\d+ EUR$/.test(s) && /^\(\d+\*EUR\) to [A-Z]{3}$/.test(got)) { count.same++; continue; } // (5 EURドル, 5 EUR USD: two moneys side by side are asked for one in the other, EN-1)
      const a = await answer(got); if (!a) { count.noValue++; continue; }
      if (/[€$]|EUR/.test(s) && /^\(V\) ?[€$]$/.test(signs) && (near(a, await answer(read(s))) || (/^[€$][\d.]+±[\d.]+$/.test(s) && /^\([€$]\*[\d.]+\)±\([\d.]+\*(?:EUR|USD|[€$])\)$/.test(got)))) { count.same++; continue; } // (5 € euros is one money, MD-1; €5±1 euro: the money after ± is of the error, ER-11)
      const b = want ? await answer(want) || await answer(want, 40000) : ''; // (1500000! takes some seconds)
      if (want && (near(a, b) || (/x/.test(b) && /^0$/.test(await answer(`(${got})-(${want})`))))) { count.same++; continue; }
      bad.push(`${lang}  ${t}  ${got} = ${a}   not ${want ? want + ' = ' + (b || 'no value') : (either ? 'refused: it may be ' + s + ' of the square, or the square of it' : 'refused, as ' + v + ' is alone')}`); forms.set(v, (forms.get(v) || 0) + 1); of.set(lang + ' ' + word, (of.get(lang + ' ' + word) || 0) + 1);
    } }
  }
  for (const b of argv.includes('--all') ? bad : bad.slice(0, 40)) console.log('WRONG  ' + b.slice(0, 300));
  if (argv.includes('--all')) for (const t of stopped) console.log('STOPPED  ' + t);
  if (argv.includes('--by')) for (const m of [forms, of]) console.log(Array.from(m).sort((a, b) => b[1] - a[1]).slice(0, 150).map(([k, n]) => k + ' ' + n).join(' | '));
  const more = LANGS.filter((l) => stopped.filter((t) => t.startsWith(l + '  ')).length > REFUSED[l]); for (const l of more) console.log('STOPS MORE  ' + l + ': ' + stopped.filter((t) => t.startsWith(l + '  ')).length + ' plain values refused with a word, ' + REFUSED[l] + ' at most (--all: which)');
  console.log(JSON.stringify(Object.assign(count, { plainRefused: stopped.length, wrong: bad.length }))); E.p.kill(); process.exit(bad.length || more.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
