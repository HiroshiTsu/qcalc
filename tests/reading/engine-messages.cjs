// Every message the engine can give has its translation (2.2.2, fix/messages-222, NG-149: with only E in the field a phone in Japanese said "Character 'E' was ignored in the number …").
// The texts are taken from the source itself: libqalculate as it is built (third_party/ and patches/), and bridge/qalc-engine.cc. Each error(…) of it is read with what is put into it (a
// number, a text), and each kind of argument an "Argument 1, x, in f() must be …" can name. Such a message is then given to localMessage of the page in every language: it may not come back in
// English. A new version of the library, or a new patch, whose message has no translation fails here.
//   node tests/reading/engine-messages.cjs [--src DIR] [--list]     --src: the library unpacked and patched already; --list: all the messages, with where they are
// Exit code 0: all have one; 1: some have none; 2: the source could not be read as expected.
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), vm = require('node:vm'), { execFileSync } = require('node:child_process');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k) => { const i = argv.indexOf('--' + k); return i < 0 ? '' : argv[i + 1]; };

function unpacked() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'engine-messages-')), T = path.join(ROOT, 'third_party'), tar = fs.readdirSync(T).filter((f) => /^libqalculate-.*\.tar\.xz$/.test(f));
  if (tar.length !== 1) throw new Error('not one libqalculate in third_party: ' + tar);
  execFileSync('tar', ['xf', path.join(T, tar[0]), '-C', d]);
  const src = path.join(d, tar[0].replace('.tar.xz', ''));
  for (const p of fs.readdirSync(path.join(ROOT, 'patches')).filter((f) => /^libqalculate-.*\.patch$/.test(f)).sort()) execFileSync('patch', ['-s', '-d', src, '-p1', '-i', path.join(ROOT, 'patches', p)]);
  return src;
}
// the source without its comments, the lines kept
function bare(s) { return s.replace(/"(?:\\[^]|[^"\\\n])*"|'(?:\\[^]|[^'\\\n])*'|\/\/[^\n]*|\/\*[^]*?\*\//g, (m) => (m[0] === '/' ? m.replace(/[^\n]/g, ' ') : m)); }
// the arguments of the call whose "(" is at i
function argsAt(s, i) {
  const out = []; let d = 0, from = i + 1;
  for (let k = i; k < s.length; k++) {
    const c = s[k];
    if (c === '"' || c === "'") { for (k++; s[k] !== c; k++) if (s[k] === '\\') k++; continue; }
    if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c)) { if (--d === 0) { out.push(s.slice(from, k).trim()); return out; } } else if (c === ',' && d === 1) { out.push(s.slice(from, k).trim()); from = k + 1; }
  }
  return out;
}
const STRINGS = /"((?:\\[^]|[^"\\\n])*)"/g, plain = (l) => JSON.parse('"' + l.replace(/\\'/g, "'") + '"');
// the texts an expression of the source can be: _("a"), _n("a", "b", n), c ? _("a") : _("b"), "a" "b"
function texts(e) {
  const n = /^\s*_n\(/.exec(e);
  if (n) return argsAt(e, n[0].length - 1).slice(0, 2).flatMap(texts);
  const q = (() => { let d = 0; for (let k = 0; k < e.length; k++) { const c = e[k]; if (c === '"') { for (k++; e[k] !== '"'; k++) if (e[k] === '\\') k++; continue; } if (c === '(') d++; else if (c === ')') d--; else if (c === '?' && !d) return k; } return -1; })();
  if (q >= 0) { let d = 0; for (let k = q + 1; k < e.length; k++) { const c = e[k]; if (c === '"') { for (k++; e[k] !== '"'; k++) if (e[k] === '\\') k++; continue; } if (c === '(' || c === '?') d++; else if (c === ')') d--; else if (c === ':' && e[k + 1] !== ':' && e[k - 1] !== ':') { if (!d) return texts(e.slice(q + 1, k)).concat(texts(e.slice(k + 1))); d--; } } }
  if (!/^\s*(?:_\(\s*)?(?:"(?:\\[^]|[^"\\\n])*"\s*)+\)?\s*$/.test(e)) return null;
  return [Array.from(e.matchAll(STRINGS), (m) => plain(m[1])).join('')];
}
function messages(src) {
  const out = new Map(), odd = [], dir = path.join(src, 'libqalculate');
  const put = (t, args, at) => { const k = t + '\u0000' + args.join(','); if (!out.has(k)) out.set(k, { t, args, at }); };
  for (const f of fs.readdirSync(dir).filter((n) => /\.(?:cc|h)$/.test(n)).sort()) {
    const s = bare(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const m of s.matchAll(/(?<![\w:])(?:(?:CALCULATOR|calculator|this)\s*->\s*)?(error|message)\s*\(/g)) {
      const a = argsAt(s, m.index + m[0].length - 1), at = f + ':' + s.slice(0, m.index).split('\n').length;
      if (a.length < 2 || (m[1] === 'error' && !/^(?:true|false|critical|\w+)$/.test(a[0]) && !/^\(?.*\?/.test(a[0]))) continue;
      if (/^(?:bool|int|MessageType)\b/.test(a[0])) continue; // (its declaration)
      const k = m[1] === 'message' || /^(?:MESSAGE_CATEGORY_\w+|message_category)$/.test(a[1]) ? 2 : 1, l = a[k] === undefined ? null : texts(a[k]);
      if (!l || l.includes(null)) { odd.push(at + '  ' + m[0] + a.join(', ').slice(0, 160)); continue; }
      const what = a.slice(k + 1).filter((x) => x !== 'NULL').map((x) => (/\bi2s\(|\bu2s\(|\.(?:size|countChildren|rows|columns)\(\)/.test(x) ? 'number' : 'text'));
      for (const t of l) put(t, what, at);
    }
  }
  return { list: Array.from(out.values()), odd, dir };
}
// The words of "Argument 1 in f() must be …" are put together from pieces: every _("…") of the functions that write them
function kinds(dir) {
  const out = new Set();
  for (const f of ['Function.cc', 'DataSet.cc']) {
    const s = bare(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const m of s.matchAll(/^string \w*(?:Argument|ArgumentSet)::(?:sub)?printlong\(\) const \{/gm)) {
      let d = 0, k = m.index + m[0].length - 1;
      for (; k < s.length; k++) { if (s[k] === '"') { for (k++; s[k] !== '"'; k++) if (s[k] === '\\') k++; continue; } if (s[k] === '{') d++; else if (s[k] === '}' && --d === 0) break; }
      for (const t of s.slice(m.index, k).matchAll(/\b_\("((?:\\.|[^"\\])*)"\)/g)) out.add(plain(t[1]).trim());
    }
  }
  return Array.from(out);
}
// The functions of the library's own data that say something with error("…") or warning("…")
function ofData(src) {
  const s = fs.readFileSync(path.join(src, 'data/functions.xml.in'), 'utf8').replace(/&quot;/g, '"');
  return Array.from(s.matchAll(/\b(?:error|warning|message)\("([^"]*)"\)/g), (m) => ({ t: m[1], args: [], at: 'functions.xml.in:' + s.slice(0, m.index).split('\n').length }));
}
// The sentences of the bridge and of the app's Java code: return "…", error(id, "…"), "error": "…"; what is put into them stands between the pieces
function ofApp() {
  const out = new Map(), put = (t, at) => { if (!out.has(t)) out.set(t, { t, args: Array.from(t.matchAll(/%s/g), () => 'text'), at }); };
  const files = { 'bridge/qalc-engine.cc': [/\breturn\s+((?:"(?:\\.|[^"\\])*"|[\w.()\s]+|\+)+);/g, /\\"error\\":\\"((?:[^"\\])+)\\"/g, /\*const \w+\s*=\s*("(?:\\.|[^"\\])*")/g, /\bLIST_STOPPED\s*=\s*("(?:\\.|[^"\\])*")/g], 'bridge/giac-engine.cc': [/\bj\.error\s*=\s*([^;]+);/g, /\*const \w+_KEEPS = ("[^"]*")/g] };
  for (const f of ['Engine', 'GiacEngine', 'RatesUpdater']) files['app/src/io/github/hiroshitsu/qcalc/' + f + '.java'] = [/\berror\(\w+,\s*("(?:\\.|[^"\\])*"(?:\s*\+\s*(?:\w+|"(?:\\.|[^"\\])*"))*)\s*,/g, /\.put\("error",\s*("(?:\\.|[^"\\])*"[^;]*)\);/g];
  for (const [f, res] of Object.entries(files)) {
    const s = bare(fs.readFileSync(path.join(ROOT, f), 'utf8'));
    for (const re of res) for (const m of s.matchAll(re)) {
      if (!m[1].includes('"')) { if (/\\"error/.test(m[0])) put(m[1], f); continue; }
      let t = '', last = 0; const e = m[1];
      for (const q of e.matchAll(STRINGS)) { if (/[\w)]/.test(e.slice(last, q.index))) t += '%s'; t += plain(q[1]); last = q.index + q[0].length; }
      if (/[\w)]/.test(e.slice(last).replace(/^\s*\)+$/, ''))) t += '%s';
      if (/^["%]?[sA-Z"].* /.test(t)) put(t, f + ':' + s.slice(0, m.index).split('\n').length);
    }
  }
  return Array.from(out.values());
}

// localMessage of the page, alone: its table and itself, in a language
function pageOf(lang) {
  const s = fs.readdirSync(path.join(ROOT, 'page/app')).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(ROOT, 'page/app', f), 'utf8')).find((t) => t.includes('  const MESSAGES = ['));
  const cut = (from) => { const i = s.indexOf(from); if (i < 0) throw new Error('not found in the page: ' + from); return s.slice(i, s.indexOf('\n  }', i) + 4); };
  const table = s.slice(s.indexOf('  const MESSAGES = ['), s.indexOf('\n  ];', s.indexOf('  const MESSAGES = [')) + 5), window = {};
  if (lang !== 'en' && lang !== 'ja') vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'app/assets/i18n-' + lang + '.js'), 'utf8'), { window });
  const bounds = (/^ {2}const NO_BOUNDS = .*$/m.exec(s) || [''])[0];
  const kinds = s.includes('  const KIND_WORDS = ') ? s.slice(s.indexOf('  const KIND_WORDS = '), s.indexOf('\n  };', s.indexOf('  const KIND_WORDS = ')) + 5) + '\n' + cut('  function kindText(') : '';
  // (2.3.0) the names of the arguments of a function called with too few
  const at = s.indexOf('  const ARG_JA = '), args = at < 0 ? '' : 'const own = (o, k) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);\n' + s.slice(at, s.indexOf('\n  };', at) + 5) + '\n' + cut('  function argName(') + '\n' + /  const argNames = .*/.exec(s)[0];
  return vm.runInNewContext('(function (LANG, JA, I18N) {' + table + '\n' + bounds + '\n' + kinds + '\n' + args + '\n' + cut('  function localMessage(') + '\nreturn { localMessage, MESSAGES }; })', { QC: { said: { keep: (t) => t } } })(lang, lang === 'ja', lang === 'en' || lang === 'ja' ? {} : window.QCALC_I18N[lang]());
}
const LANGS = ['ja'].concat(fs.readdirSync(path.join(ROOT, 'app/assets')).map((f) => /^i18n-([A-Za-z-]+)\.js$/.exec(f)).filter((m) => m && !/-tools$/.test(m[1])).map((m) => m[1]).sort());

// What no person can see on the page: why, and what in the bridge makes it so (it is looked at too)
const START = (b) => /loadGlobalDefinitions\(\)[^]*?clearMessages\(\)/.test(b) && !/\bloadDefinitions\(/.test(b);
const NEVER = [
  [/^(?:RPN syntax error\.|Unused stack values\.|Stack is empty\. Filling)/, 'the RPN of the library is not used: the page has its own', (b) => !/rpn|PARSING_MODE_RPN/i.test(b)],
  [/^Failed to download exchange rates/, 'the app fetches the rates itself (RatesUpdater.java)', (b) => !/fetchExchangeRates/.test(b)],
  [/^(?:File not identified as Qalculate! definitions file|Unable to load data objects in|(?:Gradians|Radians|Degrees) unit is missing\.)/, 'said while the library reads its own data, at the start, and cleared then', START],
  [/ is not allowed in names anymore\. /, 'for a definition file written before version 0.8.1 of the library: the app has none', START],
];
// calls whose text is not a sentence of the source, with why (any other one: the source is read wrongly, or says something new)
const ODD = [
  [/^BuiltinFunctions-util\.cc:\d+ .*vargs\[0\]\.symbol\(\)/, 'error("…"), warning("…"), message("…") in an expression: the words of the person; those of the data of the library are read by ofData'],
  [/^Calculator-definitions\.cc:\d+ .*\bbuffer\b/, 'the rates fetched by the library (NEVER)'],
  [/^Calculator\.cc:\d+ .*\bTEMPLATE\b/, 'error() and message() themselves'],
  [/^DataSet\.cc:\d+ .*MESSAGE_INFORMATION, str\.c_str\(\)/, 'atom(H, info): data and no message; the page shows no "info"'],
];
// messages with real values, each looked at whole (ja): what is put into them must read well too
const EXACT = [
  [`Character 'E' was ignored in the number "E" with base 10.`, '「E」の「E」は無視しました。E は、2E3（2 × 10³）のように前と後ろに数を書きます'], // (NG-149)
  [`Character '2' was ignored in the number "12" with base 2.`, '「12」の「2」は 2 進数の数字ではないので無視しました'],
  ['Argument 2, Number of bits, in float() must be an integer >= 8 and <= 10000.', 'float() の 2 番目の引数が合っていません（必要なもの：整数 ≥ 8 かつ ≤ 10000）'],
  ['Argument 1, Order, in besselj() must be an integer >= -9223372036854775808 and <= 9223372036854775807.', 'besselj() の 1 番目の引数は整数でなければなりません（∞ は使えません）'],
  ['Argument 1, Index (n), in f() must be an integer >= 0 and <= 18446744073709551615.', 'f() の 1 番目の引数は、0 以上の整数でなければなりません'],
  ['Argument 2, Degree (n), in root() must be a rational number that is nonzero.', 'root() の 2 番目の引数が合っていません（必要なもの：有理数（0 でない））'],
  ['Argument 2, Property, in atom() must be name of a data property (symbol, number, or density).', 'atom() の 2 番目の引数が合っていません（必要なもの：データの項目の名前 (symbol, number または density)）'],
  ['You need at least 2 arguments (A, B) in function f().', 'f() には引数が 2 個以上必要です（A、B）'],
  ['A global function was deactivated. It will be restored after the new function has been removed.', '同じ名前の組み込みの関数を一時的に置き換えました（新しい関数を削除すると元に戻ります）'],
];
const filled = (m) => { let k = 0; return m.t.replace(/%[sc]/g, () => { const a = m.args[k++]; return a === 'number' ? String(2 + k) : 'Qz' + k; }); };

function main() {
  const src = opt('src') || unpacked(), M = messages(src), all = M.list.concat(ofData(src), ofApp()), K = kinds(M.dir), bad = [], pages = LANGS.map((l) => [l, pageOf(l)]);
  let n = 0;
  if (M.list.length < 150 || K.length < 20 || all.length - M.list.length < 25) bad.push('READ\tonly ' + [M.list.length, K.length, all.length - M.list.length] + ' messages, kinds and sentences of the app were found: the source is not read as expected');
  for (const o of M.odd) if (!ODD.some(([re]) => re.test(o))) bad.push('READ\tnot a text of the source: ' + o);
  const used = new Set();
  for (const m of all) {
    const w = NEVER.findIndex(([re]) => re.test(m.t));
    if (w >= 0) { used.add(w); if (argv.includes('--list')) console.log('never\t' + m.at + '\t' + JSON.stringify(m.t)); continue; }
    const t = filled(m), none = [];
    for (const [l, P] of pages) {
      n++;
      const got = P.localMessage(t);
      if (got === t || typeof got !== 'string' || !got || /undefined/.test(got)) none.push(l);
      else if (argv.includes('--list') && (!opt('lang') || opt('lang') === l)) console.log(l + '\t' + m.at + '\t' + JSON.stringify(t) + '\t' + got);
    }
    if (none.length) bad.push('NONE\t' + m.at + '\t' + none.join(',') + '\t' + JSON.stringify(m.t));
  }
  // each kind of argument, in the sentence that names it: none of its English words may be left
  for (const k of K) for (const [l, P] of pages) {
    n++;
    const got = P.localMessage('Argument 1, Qz1, in f() must be ' + (/^(?:and|or)$/.test(k) ? 'a matrix ' + k + ' a vector' : /^that/.test(k) ? 'a number ' + k : k) + '.');
    if (new RegExp('(?<![\\w])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w])').test(got) && !(l !== 'ja' && SAME.has(l + ' ' + k))) bad.push('KIND\t' + l + '\t' + k + '\t' + got);
    else if (argv.includes('--list') && (!opt('lang') || opt('lang') === l)) console.log(l + '\tkind\t' + k + '\t' + got);
  }
  for (const [t, want] of EXACT) { n++; const got = pages[0][1].localMessage(t); if (got !== want) bad.push('TEXT\t' + JSON.stringify(t) + '\t' + got + '\t(not ' + want + ')'); }
  const bridge = bare(fs.readFileSync(path.join(ROOT, 'bridge/qalc-engine.cc'), 'utf8'));
  NEVER.forEach(([re, why, still], i) => { if (!still(bridge)) bad.push('NEVER\tthe bridge has changed, this can be seen now? ' + re + ' (' + why + ')'); if (!used.has(i)) bad.push('NEVER\tno message is like this any more: ' + re); });
  for (const b of bad) console.log(b);
  console.log(all.length + ' messages and ' + K.length + ' kinds of argument in ' + LANGS.length + ' languages: ' + n + ' looked at, ' + bad.length + ' without a translation');
  return bad.some((b) => /^READ/.test(b)) ? 2 : bad.length ? 1 : 0;
}
const SAME = new Set(['fr argument']); // (a word that is the same in the language)
module.exports = { unpacked, bare, argsAt, texts, messages, kinds, pageOf, LANGS };
if (require.main === module) { let code = 2; try { code = main(); } catch (e) { console.error(e); } process.exit(code); }
