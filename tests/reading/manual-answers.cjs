// The manual against what QCalc does (2.2.1, docs/manual-221): until now an example of the manual was right on the day it was written, and nothing said when a reading changed
// under it (`2+*3` "is left out" stayed there after D-140 made it stop; the dictionary of signs said that QCalc has no rank of a matrix). In ten languages, each in its own form of
// numbers:
//   1 every `…` of manual/src: worked out, and the same answer in every language; what the manual says of it (manual-says.cjs) is its value, and stands on the same line
//   2 every `= …` and `≈ …`: the answer of an expression on that line, as QCalc writes it
//   3 the equations in the running texts: the manual, the cards of Learn, the notes of the examples, the dictionary of signs (3 × 300 + 150 = 1050)
//   4 the expressions to tap (Learn, the examples) and the example of each function (sin(30) = 1/2): the answers kept in manual-examples.tsv, read by eye; the function's own "= …" holds
//   node tests/reading/manual-answers.cjs            exit code 1 when anything differs
//   --accept   writes manual-examples.tsv, only after each changed line was read
// Not here: what needs the screen or a tool with boxes (loans, the tools of IT), Giac, money at the rate of the day.
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const ROOT = path.join(__dirname, '../..'), { engineOf, Engine, valueOf } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const { appTexts } = require('./app-texts.cjs');
const { SAYS, REFUSED, FROM, WITH_COMMA, NOT_ONE, NO_EQUATION, IN_WORDS } = require('./manual-says.cjs');
const ACCEPT = process.argv.includes('--accept'), KEPT = path.join(__dirname, 'manual-examples.tsv');
const LANGS = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const COMMA = new Set(['de', 'es', 'fr', 'it', 'pt-BR', 'id']), LEFT = [];
const wrong = (what, ...more) => LEFT.push([what, ...more].join('\n      '));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// a text of a language with the decimal point and "," between the arguments; without the groups of digits
const point = (t, lang) => (COMMA.has(lang) ? t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/;/g, ',') : t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')).trim();
const tight = (t) => t.replace(/[\s\u202f\u2009\u00a0]/g, '').replace(/[−–]/g, '-');
const HOOK = 'window.qa = { normalizeExpr, engineForm, formatProblem, learn: LEARN_CARDS(), how: CARD_HOW, examples: EXAMPLES, funcs: ARG_FUNCS("deg"), decimalsOnly };';
const pages = {};
const pageOf = (lang, comma) => pages[lang + comma] || (pages[lang + comma] = pageVm(ROOT + '/app/assets', LANGS[lang], comma ? 'comma' : 'dot', lang, [], HOOK, {}));
const FULL = { approx: 'auto', fraction: 'auto', precision: 15, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false }, NUMBER = { ...FULL, approx: 'approximate', fraction: 'off', precision: 25, mixed_units: false };

(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask (' + at.EXE + ', qemu-aarch64)'); process.exit(2); }
  const pool = await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async () => { const E = new Engine(at); if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start'); return E; }));
  const answers = new Map(); let turn = 0;
  // the answer of a text as the page of a language sends it: { refused } or { r, text }
  const answer = (t, { lang = 'en', comma = false, angle = 'deg', opts = FULL } = {}) => {
    const page = pageOf(lang, comma), said = page.formatProblem(t), f = said ? null : page.engineForm(page.normalizeExpr(t), angle);
    if (said || f.error) return Promise.resolve({ refused: said || f.error });
    if (opts === FULL && page.decimalsOnly(page.normalizeExpr(t))) opts = { ...FULL, fraction: 'decimal' };
    const k = JSON.stringify([f.expr, angle, opts.precision, opts.fraction]);
    if (!answers.has(k)) answers.set(k, pool[turn++ % pool.length].ask({ cmd: 'calc', expr: f.expr, opts: { ...opts, angle }, timeout: 20000, store: false }).then((r) => ({ r, text: r && r.ok ? String(r.result) : 'FAILED ' + (r && r.error), note: r && (r.messages || []).map((m) => m.text).join(' ') })));
    return answers.get(k);
  };
  // (a decimal typed alone comes back as a mixed number, 2 + 1/2)
  const num = (a) => { const m = /^(−?)(?:(\d+)|(?:(\d+) \+ )?(\d+)\/(\d+))$/.exec(a.text); return m && m[5] ? [(m[1] ? -1 : 1) * (Number(m[3] || 0) + Number(m[4]) / Number(m[5])), 0] : valueOf(a.r); };
  const count = { ticks: 0, says: 0, answers: 0, equations: 0, examples: 0, app: 0 };

  // ---- 1 and 2: the texts between `…`
  const says = new Map(), used = new Set(), told = new Map();
  for (const s of SAYS) says.set(s[0], (says.get(s[0]) || []).concat([s]));
  const letters = (t, at) => { for (const x of ['x', 'θ', 'σ']) if (new RegExp('(?<![\\p{L}])' + x + '(?![\\p{L}])', 'u').test(t) || (x !== 'x' && t.includes(x))) t += (/ where /.test(t) ? ' and ' : ' where ') + x + ' = ' + at; return t; };
  for (const [t, is] of Object.entries(FROM)) FROM[tight(t)] = is;
  for (const lang of Object.keys(LANGS)) {
    const lines = read('manual/src/' + lang + '.txt').split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (/^\/\//.test(lines[i])) continue;
      const typed = Array.from(lines[i].matchAll(/`([^`\n]+)`/g), (m) => m[1].trim()), where = lang + '.txt:' + (i + 1), given = [];
      for (const t of typed) {
        count.ticks++;
        const comma = WITH_COMMA.includes(t) || COMMA.has(lang), k = WITH_COMMA.includes(t) ? t : point(t, lang);
        if (/^[=≈] /.test(t)) { given.push([t, k, comma]); continue; }
        const own = says.get(k) || [];
        used.add(lang + '\t' + k);
        for (const [, is, o = {}] of own) {
          count.says++;
          const angle = o.angle || 'deg', plain = tight(point(lines[i], lang));
          if (!o.quiet) { const id = lang + '\t' + t + '\t' + is; if (plain.includes(tight(is))) told.set(id, true); else if (!told.has(id)) told.set(id, false); }
          const at = o.at || 1.7, a = o.text ? await answer(o.alone || k, { angle }) : await answer(letters(o.alone || k, at), { angle, opts: NUMBER }), b = await answer(o.text ? is : letters(is, at), { angle, opts: o.text ? FULL : NUMBER });
          const va = !o.text && a.r && num(a), vb = !o.text && b.r && num(b), cut = (x) => (o.cut ? x.replace(o.cut, '') : x);
          if (o.text ? !a.r || !b.r || cut(a.text) !== cut(o.gives || b.text) : !va || !vb || Math.hypot(va[0] - vb[0], va[1] - vb[1]) > 1e-12 * Math.max(1, Math.hypot(...va))) wrong(where + '  ' + t + '  is said to be ' + is, 'gives ' + (a.refused || a.text), 'and ' + is + ' gives ' + (b.refused || b.text));
        }
        if (REFUSED.includes(k)) { if (!(await answer(t, { lang, comma })).refused) wrong(where + '  ' + t + '  is said to be refused, and is worked out'); continue; }
        if (NOT_ONE.some(([re]) => re.test(k))) continue;
        const words = (IN_WORDS[lang] || []).find(([w]) => w === t); if (words) used.add(lang + '\t' + t);
        const a = await answer(t, { lang, comma }), e = await answer(words ? words[1] : WITH_COMMA.includes(t) ? t : k, { comma: WITH_COMMA.includes(t) });
        if (a.refused || /^FAILED/.test(a.text) || /is not a valid|Did you mean/.test(a.note)) wrong(where + '  ' + t + '  cannot be worked out', a.refused || a.text + '  ' + a.note);
        else if (a.text !== e.text) wrong(where + '  ' + t + '  gives another answer than ' + k + ' in English', a.text, String(e.text));
      }
      const from = [];
      for (const [t, k, comma] of given) {
        count.answers++;
        if (!from.length) for (const x of typed) if (!/^[=≈] /.test(x) && !NOT_ONE.some(([re]) => re.test(point(x, lang)))) from.push((await answer(x, { lang, comma: WITH_COMMA.includes(x) || COMMA.has(lang) })).text || '');
        const all = FROM[tight(k)] ? [(await answer(FROM[tight(k)], { opts: { ...FULL, precision: / ≈ /.test(k) ? 15 : FULL.precision } })).text || ''] : from;
        // (an answer of the engine: "7/12 ≈ 0.583", "5/2 = 2 + 1/2 = 2.5"; each part of what the manual writes is one of its parts, in the signs of the manual)
        const written = (x) => tight(x).replace(/√\((\d+)\)/g, '√$1').replace(/(\d)×√/g, '$1√').replace(/×10\^?([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (m, d) => 'E' + [...d].map((c) => ('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c) < 0 ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join(''));
        const parts = (x) => (/^[=≈]/.test(x) ? x : (/^-?\d+\.\d{13,}$|E\d+$/.test(tight(x)) ? '≈' : '=') + x).split(/(?=[=≈])/).map(written);
        const want = parts(WITH_COMMA.includes(t) ? point(t.replace(/;/g, ','), 'de') : k);
        if (all.some((x) => want.every((w) => parts(x).includes(w)))) continue;
        // (a form that only Giac gives, = 1/1260: the value)
        const v = FROM[tight(k)] ? num(await answer(FROM[tight(k)], { opts: NUMBER })) : null, w = v && await Promise.all(want.map(async (x) => num(await answer(x.slice(1), { opts: NUMBER }))));
        if (!w || !w.every((x) => x && Math.abs(x[0] - v[0]) <= 1e-13 * Math.abs(v[0]))) wrong(where + '  `' + t + '`  is the answer of no expression on this line', ...all);
      }
    }
  }
  // (each in every language; 1 000 2 000 is 1000 2000 where the "," is the decimal sign)
  for (const k of [...says.keys(), ...REFUSED]) for (const lang of Object.keys(LANGS)) if (!used.has(lang + '\t' + k) && !(k === '1 000 2 000' && !COMMA.has(lang)) && !(k === '1000 2000' && used.has(lang + '\t1 000 2 000'))) wrong(lang + '.txt  ' + k + '  is not in this manual (manual-says.cjs)');
  for (const [lang, l] of Object.entries(IN_WORDS)) for (const [w] of l) if (!used.has(lang + '\t' + w)) wrong(lang + '.txt  ' + w + '  is not in this manual (IN_WORDS)');
  for (const [id, yes] of told) if (!yes) wrong(id.replace(/\t/g, '  ') + ': no line of this language with the first says the second');

  // ---- 3: the equations in the texts
  const texts = [];
  for (const [lang, locale] of Object.entries(LANGS)) {
    let sec = '';
    for (const l of read('manual/src/' + lang + '.txt').split('\n')) { if (/^\/\//.test(l)) continue; const h = /^#+ (\S+) \|/.exec(l); if (h) sec = h[1]; texts.push([lang, 'manual ' + sec, l.replace(/`/g, '')]); }
    const page = pageOf(lang, COMMA.has(lang));
    for (const c of page.learn) for (const k of lang === 'en' ? ['one', 'life', 'err', 'f'] : ['one', 'life', 'err']) texts.push([lang, 'Learn ' + c.id, String(c[k] || '')]);
    for (const [, list] of page.examples) for (const [e, note] of list) texts.push([lang, 'example ' + e, note]);
    const w = {}; new Function('window', read('app/assets/symdict/' + lang + '.js'))(w);
    for (const [id, s] of Object.entries(w.QCSymDict[lang].s)) texts.push([lang, 'sign ' + id, s[0]], [lang, 'sign ' + id, s[1]]);
  }
  // (2.3.2, fix/manual-232) every other text of the app too: the help of the tools, the messages, the card of what is new
  for (const [lang, id, t] of appTexts(ROOT)) { count.app++; texts.push([lang, 'app ' + id, t]); }
  const RUN = /(?:[0-9 .,+−×÷/^()√∛∜π²³¹⁰⁴⁵⁶⁷⁸⁹⁻%‰°!·|\u202f\u00a0]|(?:arcsin|arccos|arctan|arcsen|sin|cos|tan|ln|log₁₀|log10|log₂|gcd|lcm|mod|sqrt|round|trunc|asin|atan|acos)|(?<=[0-9 )])[=≈](?=[ −(√0-9]))+/g;
  const balanced = (t) => { let d = 0; for (const c of t) { if (c === '(') d++; if (c === ')' && --d < 0) return false; } return d === 0; }, found = new Map();
  for (const [lang, where, text] of texts) for (const m of text.matchAll(RUN)) {
    let t = m[0].replace(/(\d)[\u202f\u00a0 ](?=\d{3}(?!\d))/g, '$1').replace(/([.,]\d{6}) (?=\d)/g, '$1');
    if (!/[=≈]/.test(t)) continue;
    // (a decimal comma or a decimal point: a version, 1.22, has its point in every language)
    t = (COMMA.has(lang)) && !/\d\.\d/.test(t) ? point(t, 'de') : point(t, 'en');
    const parts = t.split(/([=≈])/);
    for (let i = 1; i < parts.length; i += 2) {
      let a = parts[i - 1].trim().replace(/^[.,)\s]+(?=[^.,)\s])/, '').replace(/[.,\s]+$/, '').split(/[,.] +(?![^(]*\))/).pop().trim(), b = parts[i + 1].trim().replace(/[.,(\s]+$/, '').split(/[,.] +(?![^(]*\))/)[0].trim();
      if (!/\d|π/.test(a) || !/\d|π/.test(b) || !/[+−×÷/^√²³¹⁰⁴⁵!%‰°|·]|[a-z]/.test(a + b)) continue;
      if (!balanced(a) && balanced(a.replace(/^\(/, ''))) a = a.replace(/^\(/, '');
      if (!balanced(b) && balanced(b.replace(/\)+$/, ''))) b = b.replace(/\)+$/, '');
      b = b.replace(/ °$/, '').replace(/(\.\d+)\s(?=\d+$)/, '$1'); // (−5 °C)
      const k = a + ' ' + parts[i] + ' ' + b;
      found.set(k, (found.get(k) || new Set()).add(lang + ' ' + where));
    }
  }
  const value = async (t) => { t = t.replace(/(\d) (?=\d)/g, '$1'); if (/^[−-]?\d+(?:\.\d+)?$/.test(t)) return [Number(t.replace('−', '-')), 0]; const a = await answer(t, { opts: NUMBER }); return a.r ? num(a) : null; };
  await Promise.all(Array.from(found, async ([k, where]) => {
    count.equations++;
    if (NO_EQUATION.includes(k)) return;
    const [, a, sign, b] = /^(.*) ([=≈]) (.*)$/.exec(k), [x, y] = await Promise.all([value(a), value(/^a(?:rc)?(?:sin|cos|tan|sen)/.test(a) ? b.replace(/°$/, '') : b)]), places = (/\.(\d+)$/.exec(b) || ['', ''])[1].length;
    // (= : the same value; ≈ : within half a unit of the last digit written)
    if (!x || !y || Math.hypot(x[0] - y[0], x[1] - y[1]) > (sign === '=' ? 1e-9 * Math.max(1, Math.hypot(...x)) : 0.5001 * 10 ** -places)) wrong(Array.from(where).slice(0, 3).join(', ') + '  ' + k, 'left ' + (x && x[0]) + ', right ' + (y && y[0]));
  }));
  for (const k of NO_EQUATION) if (!found.has(k)) wrong('manual-equations.json  ' + k + '  is in no text any more');

  // ---- 4: the expressions to tap, and the examples of the functions
  const en = pageOf('en', false), list = new Map(), kept = new Map(fs.existsSync(KEPT) ? read('tests/reading/manual-examples.tsv').split('\n').filter(Boolean).map((l) => { const [e, angle, ...a] = l.split('\t'); return [e + '\t' + angle, a.join('\t')]; }) : []);
  const put = (e) => { if (/today|USD|EUR|BTC/.test(e)) return; for (const angle of /sin|cos|tan/.test(e) ? ['deg', 'rad'] : ['deg']) list.set(e + '\t' + angle, ''); };
  for (const c of en.learn) c.ex.forEach(put);
  for (const h of Object.values(en.how)) put(h[0]);
  for (const [, l] of en.examples) for (const [e] of l) put(e);
  for (const f of Object.values(en.funcs)) {
    const near = / ≈ /.test(f[2]), at = f[2].lastIndexOf(near ? ') ≈ ' : ') = ') + 1, e = f[2].slice(0, at), is = f[2].slice(at + 3), off = near ? 0.5001 * 10 ** -(is.split('.')[1] || '').length : 1e-12;
    count.examples++;
    if (!at) { wrong('the example of a function has no answer: ' + f[2]); continue; }
    const a = await answer(e), b = await answer(is), va = a.r && num(await answer(e, { opts: NUMBER })), vb = b.r && num(await answer(is, { opts: NUMBER }));
    if (va && vb ? Math.hypot(va[0] - vb[0], va[1] - vb[1]) > off : kept.get('= ' + f[2] + '\tdeg') !== a.text) { if (ACCEPT && !(va && vb)) kept.set('= ' + f[2] + '\tdeg', a.text); else wrong('the example of a function  ' + f[2], 'gives ' + (a.refused || a.text)); }
    if (!(va && vb)) list.set('= ' + f[2] + '\tdeg', a.text);
  }
  await Promise.all(Array.from(list, async ([k, had]) => { count.examples++; const [e, angle] = k.split('\t'), a = had ? { text: had } : await answer(e, { angle }); list.set(k, a.refused ? 'REFUSED ' + a.refused : a.text + (a.note && !/^limit\(\)/.test(a.note) ? ' { ' + a.note + ' }' : '')); }));
  if (ACCEPT) fs.writeFileSync(KEPT, Array.from(list, ([k, a]) => k + '\t' + a).join('\n') + '\n');
  else {
    for (const [k, a] of list) if (kept.get(k) !== a) wrong('an expression to tap  ' + k.replace('\t', ' in '), 'then ' + kept.get(k), 'now  ' + a);
    for (const k of kept.keys()) if (!list.has(k)) wrong('manual-examples.tsv  ' + k.replace('\t', ' in ') + '  is no example any more');
  }
  for (const E of pool) E.p.kill();
  for (const l of LEFT) console.log('DIFFERS  ' + l);
  console.log(JSON.stringify({ ...count, differ: LEFT.length }));
  // (all of them were there to be compared: a reader that finds nothing is not a pass)
  process.exit(LEFT.length || count.ticks < 3000 || count.says < 700 || count.answers < 200 || count.equations < 100 || count.examples < 200 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
