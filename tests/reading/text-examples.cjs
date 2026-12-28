// The examples in the texts of the app, the release notes and the store, typed in the language they are written in (2.3.2, fix/more-5e-232). manual-answers.cjs does the manual, Learn and
// the lists of examples; what "What is new", the help of the tools, the release notes and the listing say was typed by hand before each version, and a reader that refuses more (2.3.1)
// can make any of them stop without a test that says so.
//   node tests/reading/text-examples.cjs [REF] [--list]     REF: a directory with the app/assets of an earlier version, or a commit; left out, that of tests/ci/last-full.txt
// 1  GONE   a piece of a text that the page of REF reads and this one refuses. An example (between quotes, or one side of a "=" whose other side is read too) is a failure; the rest is
//           mostly prose cut in the middle ("30 days of"), and is counted (--list writes it)
// 2  VALUE  (not the manual) "A = B", "A ≈ B" and "A is B" in the words of the language (は, ist, da, donne, 是 …) with both sides read: B is the answer of A
// Exit code 1: a failure of 1 or 2 that is not in text-examples.json with its reason; 2: nothing could be asked.
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { execFileSync, spawnSync } = require('node:child_process');
const ROOT = path.join(__dirname, '../..'), { engineOf, Engine } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const argv = process.argv.slice(2), REF = argv.find((a) => !a.startsWith('--')) || fs.readFileSync(path.join(ROOT, 'tests/ci/last-full.txt'), 'utf8').split('\n').find((l) => /^[\da-f]{7,40}\b/.test(l)).split(/\s/)[0], LIST = argv.includes('--list');
const LANGS = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
// (the words between an expression and its answer)
const IS = { en: 'is|are|gives|equals|makes', ja: 'は|が|で', de: 'ist|sind|ergibt|gleich', es: 'es|son|da|igual a', fr: 'est|sont|donne|fait|vaut|égale', it: 'è|sono|dà|fa|vale|uguale', 'pt-BR': 'é|são|dá|igual a', id: 'adalah|menjadi|sama dengan', ko: '는|은|이|가', 'zh-TW': '是|等於|為' };
const KEPT = JSON.parse(fs.readFileSync(path.join(__dirname, 'text-examples.json'), 'utf8'));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), commaOf = (locale) => !/^(?:en|ja|ko|zh|hi)/.test(locale) && !/^es-(?:419|MX|US)/.test(locale);

// ---- the texts: { lang, locale, where, t }
const texts = [], put = (lang, where, t, locale) => { if (typeof t === 'string' && t.trim()) texts.push({ lang, where, t, locale: locale || LANGS[lang] }); };
const walk = (o, f, k = '') => { if (typeof o === 'string') f(k, o); else if (o && typeof o === 'object') for (const q of Object.keys(o)) walk(o[q], f, k ? k + '.' + q : q); };
const loaded = (f) => { const w = {}; new Function('window', read(f))(w); return w; };
for (const lang of Object.keys(LANGS)) {
  for (const f of ['app/assets/i18n-' + lang + '.js', 'app/assets/i18n-' + lang + '-tools.js']) {
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    for (const all of Object.values(loaded(f))) for (const [l, x] of Object.entries(all)) if (l === lang) { const o = typeof x === 'function' ? x() : x; for (const part of ['texts', 'messages']) walk(o[part] || {}, (k, t) => put(lang, k, t)); }
  }
  walk(loaded('app/assets/symdict/' + lang + '.js'), (k, t) => put(lang, 'sign ' + k.split('.').slice(-2).join('.'), t));
  const l = 'store/listing-' + lang + '.md'; if (fs.existsSync(path.join(ROOT, l))) read(l).split(/\n(?=## )/)[1].split('\n').forEach((t, i) => put(lang, 'listing ' + (i + 1), t));
  read('manual/src/' + lang + '.txt').split('\n').forEach((t, i) => { if (!/^\/\//.test(t)) put(lang, 'manual ' + (i + 1), t); });
}
// (English and Japanese are in the sources: tr(id, English, Japanese))
const STR = "'((?:[^'\\\\\\n]|\\\\.)*)'";
for (const f of [...fs.readdirSync(path.join(ROOT, 'page/app')).map((x) => 'page/app/' + x), ...fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /\.js$/.test(x) && !/^(?:app|i18n|core|words)/.test(x)).map((x) => 'app/assets/' + x)].filter((x) => /\.js$/.test(x))) {
  const un = (t) => t.replace(/\\u\{?([\da-f]{4,5})\}?/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\n/g, '\n').replace(/\\(.)/g, '$1');
  for (const m of read(f).matchAll(new RegExp('\\btr\\(' + STR + '\\s*,\\s*' + STR + '\\s*,\\s*' + STR, 'g'))) { put('en', m[1], un(m[2])); put('ja', m[1], un(m[3])); }
}
const V = (/VERSION_NAME=(\S+)/.exec(read('version.properties')) || [])[1], NOTES = 'store/' + V + '/release-notes.txt';
if (fs.existsSync(path.join(ROOT, NOTES))) for (const m of read(NOTES).matchAll(/^<([\w-]+)>\n([\s\S]*?)\n<\/\1>/gm)) { const lang = Object.keys(LANGS).find((l) => l === m[1] || l.split('-')[0] === m[1].split('-')[0]) || 'en'; for (const t of m[2].split('\n')) put(lang, 'release notes ' + m[1], t, m[1] === 'zh-HK' ? 'zh-TW' : m[1]); }

// ---- the pages
const HOOK = 'window.qa = { normalizeExpr, engineForm, formatProblem, normalizeJa };', pages = new Map();
const pageOf = (root, q) => { const k = root + q.lang + q.locale; if (!pages.has(k)) { const nf = commaOf(q.locale) ? 'comma' : 'dot'; pages.set(k, pageVm(root + '/app/assets', q.locale, nf, q.lang, [], HOOK, { 'qalc.settings': { angle: 'deg', numfmt: nf, natural: false, auto_rates: false } })); } return pages.get(k); };
const forms = new Map();
/** What a page sends for a text: { expr } or { no }. */
const sent = (root, q, t) => {
  const k = [root, q.lang, q.locale, t].join('\n'); if (forms.has(k)) return forms.get(k);
  const P = pageOf(root, q); let r;
  try { const j = P.normalizeJa(t.replace(/#\d+/g, '(7)')).trim(), no = P.formatProblem(j), f = no ? null : P.engineForm(P.normalizeExpr(j), 'deg'); r = no || f.error ? { no: String(no || f.error) } : { expr: f.expr }; } catch (e) { r = { no: 'THROWS ' + e.message }; }
  forms.set(k, r); return r;
};

// ---- the pieces
const HAS = /[\d²³½⅓¼⁰¹⁴-⁹]/, CJK = '\\u3040-\\u30ff\\u3400-\\u9fff\\uac00-\\ud7af', tidy = (p) => p.replace(/^[\s,.:;…•・]+|[\s,.:;…]+$/g, '');
const QUOTED = /`([^`\n]+)`|[“„]([^“”„\n]+)[”“]|「([^」\n]+)」|«\s?([^»\n]+?)\s?»|"([^"\n]+)"/g, CUT = /[。、，；•・\n`“”„「」«»"]|[.;:?!]\s|：|\s[–—→]\s|,\s/;
const isOf = (lang) => new RegExp('\\s*(?:=|≈|' + (new RegExp('[' + CJK + ']').test(IS[lang]) ? '(?<=[\\p{L}\\d)²³!%°])\\s*(?:' + IS[lang] + ')(?=\\s*[−\\d(√])' : '(?<=\\s)(?:' + IS[lang] + ')(?=\\s)') + ')\\s*', 'u');
const starts = (t) => { const l = [0]; for (const m of t.matchAll(new RegExp('\\s(?=\\S)|[(（]|[' + CJK + '](?=[^' + CJK + '])', 'gu'))) l.push(m.index + m[0].length, m.index); return Array.from(new Set(l)).sort((a, b) => a - b); };
const ends = (t) => { const l = [t.length]; for (const m of t.matchAll(new RegExp('\\s|[)）]|(?<=[^' + CJK + '])[' + CJK + ']', 'gu'))) l.push(m.index, m.index + m[0].length); return Array.from(new Set(l)).sort((a, b) => b - a); };
const reads = (root, q, p) => p && p.length < 90 && HAS.test(p) && sent(root, q, p).expr !== undefined;
const tail = (root, q, t) => { for (const i of starts(t)) { const p = tidy(t.slice(i)); if (reads(root, q, p)) return p; } return ''; }, head = (root, q, t) => { for (const i of ends(t)) { const p = tidy(t.slice(0, i)); if (reads(root, q, p)) return p; } return ''; };
const closed = (t) => { let d = 0; for (const c of t) { if (c === '(') d++; if (c === ')' && --d < 0) return false; } return !d; };
const WORK = /[+−×÷/^√∛²³⁰¹⁴-⁹!%‰·|]|\d\s?-\s?\d|\p{L}{2}/u, LETTER = /(?<![\p{L}\d°/²³·])(?:[xyzabcfgknpqrtuvωρθ]|\d[xyabk])(?![\p{L}])/u;
const pieces = new Map(), pairs = new Map();
const piece = (q, p, whole) => { p = tidy(p); if (!p || p.length > 80 || !HAS.test(p) || /^[\d.,\s%#]*$/.test(p)) return; const k = [q.lang, q.locale, p].join('\n'), e = pieces.get(k) || pieces.set(k, { q, p, whole: false, where: q.where }).get(k); if (whole && !e.whole) { e.whole = true; e.where = q.where; } };
// (a pair of REF counts too: the side that is refused now is what has to be found)
const pair = (root, q, s) => {
  const l = s.split(isOf(q.lang));
  for (let i = 1; i < l.length; i++) {
    const a = tail(root, q, l[i - 1]), b = head(root, q, l[i]); if (!a || !b) continue;
    // (what can be compared: brackets closed, something to work out in A, no letter that stands for a number, no {0})
    if (/[{}]/.test(a + b) || !closed(a) || !closed(b) || !WORK.test(a) || LETTER.test(a + ' ' + b)) continue;
    if (root !== ROOT) { piece(q, a, true); piece(q, b, true); } else if (!/^manual /.test(q.where)) pairs.set([q.lang, commaOf(q.locale), a, b].join('\n'), { q, a, b });
  }
};
let BASE = path.resolve(REF);
if (!fs.existsSync(path.join(BASE, 'app/assets'))) {
  BASE = fs.mkdtempSync(path.join(os.tmpdir(), 'text-examples-')); const git = (...a) => execFileSync('git', a, { cwd: ROOT, maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] });
  try { git('cat-file', '-e', REF + '^{commit}'); } catch (e) { git('fetch', '-q', '--no-tags', '--depth=1', 'origin', REF); }
  const t = spawnSync('tar', ['-x', '-C', BASE], { input: git('archive', REF, 'app/assets') }); if (t.status) throw new Error('tar: ' + t.stderr);
}
for (const q of texts) {
  for (const m of q.t.matchAll(QUOTED)) piece(q, m.slice(1).find(Boolean), true);
  for (const s of q.t.split(CUT)) { if (!s || !HAS.test(s)) continue; piece(q, s, false); s.split(/[（）]|\s\(|\)(?=\s|$)|\s*[=≈]\s*/).forEach((x) => piece(q, x, false)); pair(BASE, q, s); pair(ROOT, q, s); }
}

(async () => {
  const failed = [], used = new Set(), say = (kind, k, line) => { const why = (KEPT[kind] || {})[k]; if (why) { used.add(kind + k); return; } failed.push(line); };
  let gone = 0;
  for (const e of pieces.values()) {
    const now = sent(ROOT, e.q, e.p); if (now.expr !== undefined || sent(BASE, e.q, e.p).expr === undefined) continue;
    gone++; if (LIST) console.log('gone  ' + e.q.lang + '  ' + e.p + '   ' + e.where + '   ' + now.no.slice(0, 90) + (e.whole ? '   (an example)' : ''));
    if (e.whole) say('gone', e.p, 'GONE   ' + e.q.lang + '  ' + e.p + '   (' + e.where + ')  was ' + sent(BASE, e.q, e.p).expr + ', now: ' + now.no);
  }
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const pool = await Promise.all([0, 1].map(async () => { const E = new Engine(at); if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start'); return E; })), memo = new Map(); let turn = 0;
  const NUMBER = { angle: 'deg', approx: 'approximate', fraction: 'off', precision: 25, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: false, complex: 'rect', grouping: false };
  const ask = (x) => { if (!memo.has(x)) memo.set(x, pool[turn++ % 2].ask({ cmd: 'calc', expr: x, opts: NUMBER, timeout: 15000, store: false })); return memo.get(x); };
  // The value of B as it is written: its digits say how near A has to be (35,340 cm³, 503 mL, 2.65 million); a unit that only the answer has is left (20 × tan 35° is 14 m)
  let checked = 0;
  const text = (r) => (r && r.ok ? String(r.result) : 'FAILED ' + (r && r.error)), last = (r) => { // the value: [number, unit]; 1/4, 2 + 2/3 and 5/6 km too; null: none (x² + y²)
    if (!r || !r.ok) return null; const t = String(r.result).split(/ [=≈] /).pop().replace(/−/g, '-').trim(), m = /^(-?[\d.]+(?:E[-+]?\d+)?)(?: ([^\d+-].*))?$/.exec(t), f = /^(-?)(?:(\d+) \+ )?(\d+)\/(\d+)(?: ([^\d+-].*))?$/.exec(t);
    return m ? [Number(m[1]), m[2] || ''] : f ? [(f[1] ? -1 : 1) * (Number(f[2] || 0) + f[3] / f[4]), f[5] || ''] : null;
  };
  const digits = (b, comma) => { const m = /\d[\d.,\s\u202f\u00a0]*/.exec(b); if (!m) return 15; const t = m[0].replace(/[\s\u202f\u00a0]/g, '').replace(comma ? /\./g : /,/g, '').replace(/[.,]$/, ''); return t.replace(/^[0.,]+/, '').replace(/[.,]/g, '').replace(/[.,]/.test(t) ? /$^/ : /0+$/, '').length || 1; };
  await Promise.all(Array.from(pairs.values(), async ({ q, a, b }) => {
    const x = sent(ROOT, q, a).expr, y = sent(ROOT, q, b).expr, A = await ask(x), B = await ask(y); if (A && B && A.ok && B.ok && text(A) === text(B)) { checked++; return; }
    const u = last(A), v = last(B); if (!v || !A) return; // (B is no value: x² + y²)
    checked++;
    const near = (m, n) => Math.abs(m - n) <= Math.max(1e-12 * Math.abs(m), /^[^+*/×÷^√(]*$/.test(b.replace(/×\s?10.*$/, '')) && n ? 0.5001 * 10 ** (Math.floor(Math.log10(Math.abs(n))) + 1 - digits(b, commaOf(q.locale))) : 0);
    if (u && near(u[0], v[0]) && (u[1] === v[1] || !u[1])) return;
    const num = /[\d.,\s\u202f\u00a0]*\d/.exec(b); if (u && !u[1] && num) { const n = Number(num[0].replace(/[\s\u202f\u00a0]/g, '').replace(commaOf(q.locale) ? /\./g : /,/g, '').replace(',', '.')) * (/^[−-]/.test(b) ? -1 : 1); if (near(u[0], n)) return; }
    if (u && u[1] && v[1]) { const R = await ask('((' + [text(A), text(B)].map((t) => t.split(/ [=≈] /).pop().replace(/−/g, '-').replace(/ /g, '*')).join(')/(') + '))'), r = last(R); if (r && !r[1] && near(v[0] * r[0], v[0])) return; }
    say('value', q.where, 'VALUE  ' + q.lang + '  ' + a + '  is said to be  ' + b + '   (' + q.where + ')  it is ' + text(A) + (text(B) === b ? '' : ', and that is ' + text(B)));
  }));
  const idle = Object.keys(KEPT.value).filter((k) => !used.has('value' + k)); if (idle.length) console.log('(text-examples.json: not needed in this version: ' + idle.join(', ') + ')');
  for (const l of Array.from(new Set(failed)).sort()) console.log(l);
  console.log(JSON.stringify({ checked: pieces.size + checked, texts: texts.length, pieces: pieces.size, gone, equations: checked, failed: failed.length }));
  for (const E of pool) E.p.kill(); process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
