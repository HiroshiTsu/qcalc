// What the texts of the app say of an expression, in the running text of a hint, a message or the card of what is new ("5 ft in cm is 152.4 cm", "6:2 and 9 to cm ask"): in each of
// the ten languages the expression stands in the text in the form of that language, is typed into the page of that language, and gives what the text says. (2.3.2, fix/manual-232;
// until now only the manual, Learn, the examples and the dictionary of signs were typed: manual-answers.cjs, which reads the equations of all the texts.)
//   node tests/reading/app-says.cjs      exit code 1 when anything differs
// The answers are those of the engine as it is asked here (metric, decimal), before the page writes the fraction or the unit that was typed beside them.
// Not here: what needs a tool with boxes (tests/ui/test-toolexamples221.js), a graph, Giac, or money at the rate of the day.
'use strict';
const path = require('node:path'), ROOT = path.join(__dirname, '../..'), { engineOf, Engine } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs'), { appTexts } = require('./app-texts.cjs');
const LANGS = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' }, COMMA = new Set(['de', 'es', 'fr', 'it', 'pt-BR', 'id']);
const OPTS = { approx: 'auto', fraction: 'auto', precision: 15, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false };
// [the end of the ID, typed (with the decimal point), the answer or null for one that asks, { said: what of the answer the text writes ('' : nothing), whole: the text itself is typed, comma: written with a decimal comma in every language }]
const SAYS = [
  // the card of 2.3.2, and the reading of an expression with two of them
  ['abc075', '', /^¥[\d,.]+$|^425$/, { whole: true }], ['327110', '6 L/100 km × 1.2', '72000 μm²', { said: '7.2 L / (100 km)' }], ['e475aa', '5°30', '5.5°', { said: '5.5°' }],
  ['1353f0', '5 ft in cm', '152.4 cm', { said: '152.4 cm' }], ['1353f0', '6:2', null], ['1353f0', '9 to cm', null], ['1353f0', '0.5 °C/W + 1.2 K/W', '1.7 K/W', { said: '1.7 K/W' }],
  ['edba3c', '1 ÷ 3', /^0\.3333/, { said: '1/3' }], ['5aea24', '∫x² dx where x = 2', /^8\/3 \+ C|^2 \+ 2\/3 \+ C/, { said: '8/3 + C' }],
  ['a1b6c0', 'sin^2 x', '1', { said: '(sin x)²', at: 90 }], ['a1b6c0', '50%²', /^(?:1\/4 = )?0\.25$/, { said: '0.25' }], ['a1b6c0', '3²!', '362880', { said: '9!' }],
  ['7aef04', '₅C₂', '10'], ['7aef04', 'log₂ 8', '3'], ['7aef04', '∜16', '2'], ['2cedf8', '', '12.7 cm', { whole: true }],
  ['a35d8e', '(−8)^(1/3)', /i/], ['04c643', '¬5', '−6', { said: '−6' }], ['04c643', '¬(1 > 2)', '1'], ['0cc13b', '5 lb', /^2\.26796185 kg$/], ['a4829b', 'solve(x^2 = 16)', /^\[4\s+−4\]$/],
  ['7ae6fe', 'max(1,5; 2)', '2', { comma: true }], ['7ae6fe', '[1,5 2; 3 4]', /^\[1\.5\s+2; 3\s+4\]$/, { comma: true }], ['6c8668', 'max(1,5; 2)', '2', { comma: true }], ['240d66', '[1, 2; 3, 4]', /^\[1\s+2; 3\s+4\]$/],
  ['5dac2a', 'diff(x^3 − 3x)', '3x² − 3'], ['672ad8', '5 km to mi', /^3 mi \+ 188 yd/], ['233323', '5 km to mi', /^3 mi \+ 188 yd/], ['c10ebc', 'diff(sin(x))', /π|cos\(x\)/], ['36b94f', '1 m + 1 s', /m.*s|s.*m/],
  ['e94754', '3 ft + 2 in', /^3 ft \+ 2 in/], ['ca8b9e', '3x^2 − 2x', /x/], ['cca422', 'pi*x^2', /^3\.14159.*x²$/], ['dc1c14', 'x^2 + 1', /x/], ['cb5d4a', 's^2/2', /s/], ['ee8055', '√2', /^1\.41421356/], ['ee8055', '5 in', '127 mm']
];
const PAGES = new Map(), kept = (k, make) => PAGES.get(k) || (PAGES.set(k, make()), PAGES.get(k));
const point = (t) => t.replace(/(\d),(?=\d)/g, '$1.').replace(/;/g, ','), tight = (t) => t.replace(/[\s\u202f\u2009\u00a0]/g, '').replace(/[−–]/g, '-');
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask (' + at.EXE + ', qemu-aarch64)'); process.exit(2); }
  const E = new Engine(at), texts = new Map(), left = []; let n = 0; if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start');
  for (const [lang, id, t] of appTexts(ROOT)) texts.set(lang + '\t' + id.slice(-6), t);
  for (const [lang, locale] of Object.entries(LANGS)) for (const [id, typed, is, o = {}] of SAYS) {
    const comma = o.comma || COMMA.has(lang), page = kept(lang + comma, () => pageVm(ROOT + '/app/assets', locale, comma ? 'comma' : 'dot', lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem };', {}));
    const text = texts.get(lang + '\t' + id), own = o.whole ? text : comma && !o.comma ? typed.replace(/(\d)\.(?=\d)/g, '$1,') : typed, where = lang + ' ' + id + '  ' + own; n++;
    if (!text) { left.push(where + '  no such text'); continue; }
    const inText = tight(comma ? point(text) : text), has = (x) => inText.includes(tight(comma ? point(x) : x));
    if (!has(own)) { left.push(where + '  is not in: ' + text); continue; }
    if (o.said && !has(o.said)) left.push(where + '  "' + o.said + '" is not in: ' + text);
    const u = own, said = page.formatProblem(u), f = said ? { error: said } : page.engineForm(page.normalizeExpr(u), 'deg');
    if (f.error) { if (is !== null) left.push(where + '  is refused: ' + f.error); continue; }
    if (is === null) { left.push(where + '  is worked out, and the text says that it asks'); continue; }
    const r = await E.ask({ cmd: 'calc', expr: f.expr + (o.at ? ' where x = ' + o.at : ''), opts: { ...OPTS, angle: 'deg' }, timeout: 20000, store: false }), a = r && r.ok ? String(r.result) : 'FAILED', note = ((r && r.messages) || []).map((m) => m.text).join(' / ');
    if (is instanceof RegExp ? !is.test(a) : a !== is && !a.split(/ [=≈] /).includes(is)) left.push(where + '  gives ' + a + '  (' + f.expr + ')');
    if (/Did you mean|is not a valid/.test(note)) left.push(where + '  the engine says: ' + note);
  }
  for (const l of left) console.log('DIFFERS  ' + l);
  console.log(JSON.stringify({ asked: n, differ: left.length }));
  E.p.kill(); process.exit(left.length || n < 300 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
