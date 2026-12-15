// The net for the pilot (refactor/pilot-price-split, 12-15, D-043, refactor-design §3 段 0): what the price tool and the split tool do now,
// recorded as a golden file and compared, before and after their calculation is moved into the core.
// - every number box gets the basic set of nasty inputs (tests/phase1/README.md, D-043) in the three number formats (ja, en);
// - the 10 languages with their own number format and currency: the examples of the tools, all rows as shown;
// - saving and reading: a row kept in the history → CSV → read into a fresh page → #n used in the next calculation → CSV again (the same),
//   the digits shown do not change what #n is (R6-06), and the boxes kept by a tool written again in another number format (toolSaved).
// It runs the page's own JavaScript in a Node vm (as tests/review6/check6-strict.cjs): no engine, no Android, no browser.
// Usage: node tests/refactor/price-split.cjs [checkout]            compare with the original golden and the approved changes
//        node tests/refactor/price-split.cjs [checkout] --approve <reason> <ids file>   approve those changed answers (see below)
//        node tests/refactor/price-split.cjs [checkout] --out f    write what it gives now to f (to look at the differences)
// Exit code 0 only when every case expected is there and equal, none more, no case threw, and every approval has a reason and still
// differs from the original.
'use strict';
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { vmScripts } = require('../lib/page-scripts.cjs');

const args = process.argv.slice(2);
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out' && args[i - 1] !== '--approve' && args[i - 2] !== '--approve') || '.', 'app/assets');
const GOLDEN = path.join(__dirname, 'price-split.golden.json');
const FIXED = Date.UTC(2026, 11, 15, 3, 0, 0);
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

function setup(locale, numfmt, lang, history) {
  const values = new Map(Object.entries({ lang, news: '9.99', moved112: true, defaults115: true, settings: { natural: false, auto_rates: false, angle: 'rad', numfmt }, history: history || [] }).map(([k, v]) => ['qalc.' + k, JSON.stringify(v)]));
  const none = () => {};
  const nodes = new Map();
  const fake = () => ({ parentNode: { append: none, insertBefore: none }, style: { setProperty: none, removeProperty: none }, classList: { add: none, remove: none, toggle: none, contains: () => false }, dataset: {}, value: '', textContent: '', children: [], listeners: {}, addEventListener(k, f) { (this.listeners[k] = this.listeners[k] || []).push(f); }, removeEventListener: none, insertBefore: none, prepend: none, replaceChildren: none, after: none, before: none, append: none, remove: none, appendChild: none, setAttribute: none, removeAttribute: none, getAttribute: () => null, querySelector: () => null, querySelectorAll: () => [], getBoundingClientRect: () => ({ width: 400, height: 40 }), setSelectionRange: none, focus: none, blur: none, closest: () => null });
  const find = (k) => { if (!nodes.has(k)) nodes.set(k, fake()); return nodes.get(k); };
  const s = { MutationObserver: class { observe() {} }, console: Object.assign({}, console, { log: none, info: none, debug: none }), URL, URLSearchParams, Intl, TextEncoder, TextDecoder, Blob, performance,
    location: { search: '', reload: none }, navigator: { language: lang, languages: [lang] }, setTimeout: none, clearTimeout: none, setInterval: none, clearInterval: none, requestAnimationFrame: none, cancelAnimationFrame: none,
    matchMedia: () => ({ matches: false, addEventListener: none, addListener: none }), addEventListener: none, removeEventListener: none, getComputedStyle: () => ({ getPropertyValue: () => '' }),
    innerWidth: 412, innerHeight: 892, devicePixelRatio: 1,
    localStorage: { get length() { return values.size; }, key: (i) => [...values.keys()][i], getItem: (k) => (values.has(k) ? values.get(k) : null), removeItem: (k) => values.delete(k), setItem: (k, v) => values.set(k, v) },
    document: { body: fake(), head: fake(), documentElement: fake(), createElement: fake, createTextNode: fake, createDocumentFragment: fake, addEventListener: none, querySelector: find, querySelectorAll: () => [], getElementById: (k) => find('#' + k) } };
  s.window = s;
  s.QalcNative = { deviceLocale: () => locale, appInfo: () => JSON.stringify({ version: '2.1.0', fontScale: 1 }), startLang: () => lang, autoRatesAllowed: () => false, giacPresent: () => true,
    send(t) { throw Error('Unexpected native request: ' + String(t).slice(0, 120)); } };
  const ctx = vm.createContext(s);
  // a fixed clock: the times written in the history and its CSV are the same at every run
  vm.runInContext('(function () { var R = Date; var F = ' + FIXED + '; function D() { var a = Array.prototype.slice.call(arguments); if (!(this instanceof D)) return R(); return a.length ? new (Function.prototype.bind.apply(R, [null].concat(a)))() : new R(F); } D.prototype = R.prototype; D.now = function () { return F; }; D.UTC = R.UTC; D.parse = R.parse; globalThis.Date = D; })();', ctx);
  const run = (f, code) => vm.runInContext(code === undefined ? read(f) : code, ctx, { filename: f });
  if (!['ja', 'en'].includes(lang)) run('i18n-' + lang + '.js');
  const scripts = vmScripts(root);
  for (const f of scripts.slice(0, -1)) run(f);
  if (fs.existsSync(path.join(root, 'cas.js')) && !scripts.includes('cas.js')) run('cas.js');
  const js = read('app.js');
  const hook = [
    "simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};sheet=async()=>'keep';",
    'window.qa={price:openPriceTool(),split:openSplitTool(),store,S,toolSaved,historyCsv,expandHistRefs,digitsMark,shownBefore,',
    'hist:()=>history,money:()=>MONEY(),nfKey:()=>nfKey(NF),',
    "keep:async r=>{await resultSheet(r.name,r.expr,'= '+r.value,r.value,undefined,undefined,undefined,undefined,r.exact);return history[history.length-1]},",
    "importCSV:async(text,how)=>{const prev=sheet,prevSend=Bridge.send;try{sheet=async()=>how;Bridge.send=async(op,x)=>{if(op!=='set_ans')throw Error(op);return {ok:true}};await readHistoryFile(text)}finally{sheet=prev;Bridge.send=prevSend}},",
    '};'].join('\n');
  assert(js.includes('\n  boot();'), 'app.js: boot() not found');
  run('app.js', js.replace('\n  boot();', '\n  ' + hook));
  return s.qa;
}

const defaults = (spec) => Object.fromEntries(spec.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def]));
const str = (x) => (x === undefined || x === null ? null : typeof x === 'number' ? (Number.isNaN(x) ? 'NaN' : String(x)) : x);
const pick = (r) => (r ? {
  msg: str(r.msg), bad: str(r.bad),
  rows: (r.rows || []).map((x) => ({ name: x.name, small: x.small || '', value: x.value, expr: x.expr || '',
    exact: x.exact ? { input: str(x.exact.input), value: str(x.exact.value), round: x.exact.round || null } : null, copy: x.copy || null }))
} : null);
const runTool = async (spec, v) => { try { return pick(await spec.run(Object.assign(defaults(spec), v))); } catch (e) { return { threw: String(e && e.message || e) }; } };

// the basic set of nasty inputs (tests/phase1/README.md, D-043), and a few usual ones that must keep working
const NASTY = ['', '0', '-0', '−0', '1.2.3', '2個3個', '2 3', '1e-3', '10⁹⁰', '10⁻⁹⁰', '1234567890123', '12345678901234567', '0.1', '１２３４', '1,5', '1.5', '1,500', '1.500', '1 500', '1 500', '1 500'];
const USUAL = ['1500', '19.99', '3割', '1億', '1500円', '10%', '2980'];
const FORMATS = [['ja', 'ja-JP', 'dot'], ['ja', 'ja-JP', 'comma'], ['ja', 'ja-JP', 'space'], ['en', 'en-US', 'dot'], ['en', 'en-US', 'comma']];
const LANGS = [['en', 'en-US', 'dot'], ['ja', 'ja-JP', 'dot'], ['de', 'de-DE', 'comma'], ['es', 'es-ES', 'comma'], ['fr', 'fr-FR', 'space'], ['ko', 'ko-KR', 'dot'], ['zh-TW', 'zh-TW', 'dot'], ['it', 'it-IT', 'comma'], ['pt-BR', 'pt-BR', 'comma'], ['id', 'id-ID', 'comma']];

async function collect() {
  const out = {};
  const put = (id, v) => { assert(!(id in out), 'duplicate case ' + id); out[id] = v; };
  // 1. nasty and usual inputs in every number box
  for (const [lang, locale, fmt] of FORMATS) {
    const q = setup(locale, fmt, lang);
    const tag = lang + '-' + fmt;
    put(tag + '/money', q.money());
    for (const x of NASTY.concat(USUAL)) {
      put(tag + '/price.price/' + x, await runTool(q.price, { price: x, tax: '10' }));
      put(tag + '/price.price.remove/' + x, await runTool(q.price, { price: x, tax: '10', dir: 'remove' }));
      put(tag + '/price.off/' + x, await runTool(q.price, { price: '1500', off: x, tax: '10' }));
      put(tag + '/price.tax/' + x, await runTool(q.price, { price: '1500', off: '10', tax: x }));
      put(tag + '/price.tax.remove/' + x, await runTool(q.price, { price: '1100', tax: x, dir: 'remove' }));
      put(tag + '/price.off2/' + x, await runTool(q.price, { price: '1500', off: '10', off2: x, tax: '10' }));
      put(tag + '/split.total/' + x, await runTool(q.split, { total: x, n: '3' }));
      put(tag + '/split.n/' + x, await runTool(q.split, { total: '10000', n: x }));
    }
    // three 0.1 together (the sum 0.3: not 0.30000000000000004)
    put(tag + '/price.three-0.1', await runTool(q.price, { price: '0.1', off: '0.1', tax: '0.1', off2: '0.1' }));
    put(tag + '/split.0.3-for-3', await runTool(q.split, { total: '0.3', n: '3', unit: q.split.fields.find((f) => f.k === 'unit').opts[0][0] }));
    for (const round of ['down', 'near', 'up']) {
      put(tag + '/price.round.' + round, await runTool(q.price, { price: '2980', off: '20', tax: '10', round }));
      put(tag + '/price.round.remove.' + round, await runTool(q.price, { price: '1234', tax: '10', dir: 'remove', round }));
    }
    for (const [unit] of q.split.fields.find((f) => f.k === 'unit').opts) put(tag + '/split.unit.' + unit, await runTool(q.split, { total: '12800', n: '6', unit }));
  }
  // 2. the 10 languages, each with its number format and the currency of its region: the examples, all rows as shown
  for (const [lang, locale, fmt] of LANGS) {
    const q = setup(locale, fmt, lang);
    const tag = 'lang/' + lang;
    const dec = fmt === 'dot' ? '.' : ',';
    put(tag + '/money', q.money());
    put(tag + '/price.fields', q.price.fields.map((f) => [f.k, f.label, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def, f.ph || '']));
    put(tag + '/split.fields', q.split.fields.map((f) => [f.k, f.label, f.def === undefined ? '' : f.def, f.opts || null]));
    let i = 0;
    for (const [, v] of q.price.chips) put(tag + '/price.chip' + (i++), await runTool(q.price, v));
    i = 0;
    for (const [, v] of q.split.chips) put(tag + '/split.chip' + (i++), await runTool(q.split, v));
    put(tag + '/price.cents', await runTool(q.price, { price: '19' + dec + '99', off: '15', off2: '5' }));
    put(tag + '/split.cents', await runTool(q.split, { total: '100' + dec + '01', n: '3' }));
  }
  // 3. saving and reading
  const roundTrip = async (locale, fmt, lang, tool, v, rowAt, digits) => {
    const a = setup(locale, fmt, lang);
    if (digits) a.store.set('qalc.digits.' + tool, digits);
    const r = await a[tool].run(Object.assign(defaults(a[tool]), v));
    const kept = await a.keep(r.rows[rowAt]);
    const csv1 = a.historyCsv();
    const ref1 = a.expandHistRefs('#' + kept.n + '+1').expr;
    const b = setup(locale, fmt, lang);
    await b.importCSV(csv1, 'replace');
    const last = b.hist()[b.hist().length - 1];
    const ref2 = b.expandHistRefs('#' + last.n + '+1').expr;
    const csv2 = b.historyCsv();
    return { shown: r.rows[rowAt].value, input: str(kept.input), result: kept.result, approx: !!kept.approx, ref1, ref2, csvSame: csv1 === csv2, csv: csv1, csv2 };
  };
  put('save/price.ja', await roundTrip('ja-JP', 'dot', 'ja', 'price', { price: '1499', tax: '10', round: 'down' }, 0));
  put('save/price.ja.digits2', await roundTrip('ja-JP', 'dot', 'ja', 'price', { price: '1499', tax: '10', round: 'down' }, 0, { m: 'sig', n: 2, zeros: true }));
  put('save/price.ja.remove', await roundTrip('ja-JP', 'dot', 'ja', 'price', { price: '1100', tax: '8', dir: 'remove' }, 0));
  put('save/price.en', await roundTrip('en-US', 'dot', 'en', 'price', { price: '19.99', off: '15', tax: '8.25', round: 'near' }, 0));
  put('save/price.de', await roundTrip('de-DE', 'comma', 'de', 'price', { price: '1.234,50', tax: '19', round: 'near' }, 0));
  put('save/split.ja', await roundTrip('ja-JP', 'dot', 'ja', 'split', { total: '10000', n: '3', unit: '100' }, 0));
  put('save/split.en', await roundTrip('en-US', 'dot', 'en', 'split', { total: '100.01', n: '3' }, 0));
  // (QRF-01, QRF-02, 12-15) a value of more than 16 digits shown rounded for the screen: kept with ≈ and its exact value, and the value
  // before rounding said in full when the row is tapped (shownBefore); controls with a few digits
  const shownCase = async (locale, fmt, lang, tool, v, rowAt, digits) => {
    const a = setup(locale, fmt, lang);
    if (digits) a.store.set('qalc.digits.' + tool, digits);
    const mark = a.digitsMark();
    const r = await a[tool].run(Object.assign(defaults(a[tool]), v));
    const row = r.rows[rowAt];
    const before = a.shownBefore(row.value, mark);
    const kept = await a.keep(row);
    return { shown: row.value, before, input: str(kept.input), result: kept.result, approx: !!kept.approx, shownRound: !!kept.shownRound };
  };
  const DEC0 = { m: 'dec', n: 0, zeros: false };
  put('shown/price.en.17digits.dec0', await shownCase('en-US', 'dot', 'en', 'price', { price: '12345678901234567', tax: '10', round: 'near' }, 0, DEC0));
  put('shown/price.en.17digits.remove.dec0', await shownCase('en-US', 'dot', 'en', 'price', { price: '12345678901234567', tax: '10', dir: 'remove', round: 'near' }, 0, DEC0));
  put('shown/price.en.dec0', await shownCase('en-US', 'dot', 'en', 'price', { price: '19.99', off: '15', tax: '8.25', round: 'near' }, 0, DEC0));
  put('shown/price.en.plain', await shownCase('en-US', 'dot', 'en', 'price', { price: '19.99', off: '15', tax: '8.25', round: 'near' }, 0));
  put('shown/price.ja.sig2', await shownCase('ja-JP', 'dot', 'ja', 'price', { price: '1499', tax: '10', round: 'down' }, 0, { m: 'sig', n: 2, zeros: true }));
  put('shown/split.en.17digits.dec0', await shownCase('en-US', 'dot', 'en', 'split', { total: '12345678901234567.01', n: '3' }, 0, DEC0));
  put('shown/split.en.dec0', await shownCase('en-US', 'dot', 'en', 'split', { total: '100.01', n: '3' }, 0, DEC0));
  put('shown/split.ja.plain', await shownCase('ja-JP', 'dot', 'ja', 'split', { total: '10000', n: '3', unit: '100' }, 0));
  // (I7, 12-15) a share just above or just below a whole number of steps: the split had a margin of 1e-9 steps (Math.ceil(t / n / u − 1e-9))
  // and rounded such a share the wrong way; and a share of a tiny part of a step among very many people
  put('margin/split.en.just-above', await runTool(setup('en-US', 'dot', 'en').split, { total: '300.000000000015', n: '3', unit: '0.01' }));
  put('margin/split.en.just-below', await runTool(setup('en-US', 'dot', 'en').split, { total: '299.999999999985', n: '3', unit: '0.01' }));
  put('margin/split.ja.just-above', await runTool(setup('ja-JP', 'dot', 'ja').split, { total: '30000.000003', n: '3', unit: '100' }));
  put('margin/split.ja.tiny-share', await runTool(setup('ja-JP', 'dot', 'ja').split, { total: '1', n: '1000000000000', unit: '1' }));
  // the boxes a tool kept, written again in another number format (toolSaved, A03-a)
  const KEYS = { dot: '.,', comma: ',.', space: ', ' };
  const kept = ['1500', '1,500.5', '1.500,5', '1 500,5', '1.5', '1,5', '2 3', '3割', '1億', '1.2.3', '19.99', '1e-3', '１２３４'];
  for (const [from, to] of [['dot', 'comma'], ['comma', 'dot'], ['dot', 'space'], ['space', 'dot']]) {
    const q = setup('ja-JP', to, 'ja');
    for (const x of kept) {
      q.store.set('qalc.tool.price', { price: x, off: x, tax: '10', f: KEYS[from] });
      const o = q.toolSaved('price', q.price.fields);
      q.store.set('qalc.tool.split', { total: x, n: '3', f: KEYS[from] });
      const o2 = q.toolSaved('split', q.split.fields);
      put('boxes/' + from + '-' + to + '/' + x, { price: o.price, off: o.off, src: o.src, hold: o.hold, f: o.f, total: o2.total, hold2: o2.hold });
    }
  }
  return out;
}

process.exitCode = 1; // fail closed on an early exit
// (12-15, ChatGPT's review: "keep the original golden, manage only the approved differences") price-split.golden.json is the answers of
// 2b7fb4f and is never written again; price-split.approved.json holds each case whose answer was changed (or added) on purpose, with the
// answer now expected and the reasons (the ids of the list of intended changes in handoff/quality/pilot-price-split.md).
// --approve <reason> <file of case ids>: the cases listed take the answers they give now, with that reason (only cases that differ from
// the original, or are approved already).
const APPROVED = path.join(__dirname, 'price-split.approved.json');
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const threw = (v) => !!v && typeof v === 'object' && (Object.prototype.hasOwnProperty.call(v, 'threw') || Object.values(v).some(threw));
(async () => {
  const got = JSON.parse(JSON.stringify(await collect()));
  const ids = Object.keys(got);
  const outAt = args.indexOf('--out');
  if (outAt >= 0) { fs.writeFileSync(args[outAt + 1], JSON.stringify(got, null, 1) + '\n'); console.log(JSON.stringify({ out: args[outAt + 1], cases: ids.length })); process.exitCode = 0; return; }
  const golden = readJson(GOLDEN, null), approved = readJson(APPROVED, {});
  assert(golden && typeof golden === 'object', 'no golden file');
  const apAt = args.indexOf('--approve');
  if (apAt >= 0) {
    const reason = args[apAt + 1], list = fs.readFileSync(args[apAt + 2], 'utf8').split('\n').map((x) => x.replace(/\r$/, '')).filter(Boolean);
    assert(/^[A-Z][A-Za-z0-9-]*$/.test(reason || ''), 'a reason id such as I4');
    for (const id of list) {
      assert(id in got, 'not a case now: ' + id);
      assert(!(id in golden) || !same(got[id], golden[id]) || id in approved, 'the same as the original, nothing to approve: ' + id);
      const r = approved[id] ? approved[id].reasons : [];
      approved[id] = { reasons: r.indexOf(reason) < 0 ? r.concat(reason) : r, value: got[id] };
    }
    const sorted = {};
    for (const k of Object.keys(approved).sort()) sorted[k] = approved[k];
    fs.writeFileSync(APPROVED, JSON.stringify(sorted, null, 1) + '\n');
    console.log(JSON.stringify({ approved: list.length, reason, total: Object.keys(sorted).length }));
    process.exitCode = 0;
    return;
  }
  const want = Object.assign({}, golden);
  for (const k of Object.keys(approved)) want[k] = approved[k].value;
  const wantIds = Object.keys(want);
  const missing = wantIds.filter((k) => !(k in got)), extra = ids.filter((k) => !(k in want));
  const differ = wantIds.filter((k) => k in got && !same(got[k], want[k]));
  const stale = Object.keys(approved).filter((k) => k in golden && same(approved[k].value, golden[k]));
  const noReason = Object.keys(approved).filter((k) => !Array.isArray(approved[k].reasons) || !approved[k].reasons.length);
  const thrown = ids.filter((k) => threw(got[k]));
  for (const k of differ.slice(0, 20)) console.log('DIFF ' + k + '\n  want ' + JSON.stringify(want[k]) + '\n  got  ' + JSON.stringify(got[k]));
  for (const k of thrown.slice(0, 5)) console.log('THREW ' + k + ' ' + JSON.stringify(got[k]));
  const ok = !missing.length && !extra.length && !differ.length && !stale.length && !noReason.length && !thrown.length && ids.length === wantIds.length;
  const changed = Object.keys(approved).filter((k) => k in golden).length;
  console.log(JSON.stringify({ cases: wantIds.length, original: Object.keys(golden).length, approvedChanged: changed, approvedAdded: Object.keys(approved).length - changed,
    same: wantIds.length - missing.length - differ.length, differ: differ.length, missing: missing.length, extra: extra.length, threw: thrown.length, staleApprovals: stale.length, approvalsWithoutReason: noReason.length, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
