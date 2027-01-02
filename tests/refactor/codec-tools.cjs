// The net for the forms the page saves besides the history (2.2.0, refactor/codec-tools, D-056 【１】 Codec): the CSV of the tables of
// the tools (saveTableCsv), and the data file (backupExport), recorded as a golden file and compared, as tests/refactor/price-split.cjs
// does; and, once the page has them (window.qa.codecs), the forms themselves checked: every text written reads back to the same keys,
// a text that would not is not saved, a damaged one is not taken whole.
// It runs the page's own JavaScript in a Node vm (no engine: the user's variables and functions are given by the hook).
// Usage: node tests/refactor/codec-tools.cjs [checkout]            compare with the original golden and the approved changes
//        node tests/refactor/codec-tools.cjs [checkout] --approve <reason> <ids file>
//        node tests/refactor/codec-tools.cjs [checkout] --out f
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');

const args = process.argv.slice(2);
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out' && args[i - 1] !== '--approve' && args[i - 2] !== '--approve') || '.', 'app/assets');
const GOLDEN = path.join(__dirname, 'codec-tools.golden.json');
const APPROVED = path.join(__dirname, 'codec-tools.approved.json');

const HOOK = [
  "window.qaSaved=[];window.qaSaid=[];QalcNative.saveFile=(n,m,t)=>{window.qaSaved.push({name:n,mime:m,text:t})};",
  "proGate=()=>true;engineReady=true;toast=Object.assign(()=>{},toast);renderHistory=()=>numberLines();",
  "messageSheet=(t)=>{window.qaSaid.push(String(t))};sheet=async(t,a)=>{window.qaSaid.push(String(t));return a&&a[0]?a[0][0]:null};",
  "userDefs=async()=>window.qaDefs||{ok:true,variables:[],functions:[]};",
  "window.qa={saveTableCsv,backupExport,store,S,histStore:typeof histStore==='undefined'?null:histStore,",
  "saved:()=>window.qaSaved.splice(0),said:()=>window.qaSaid.splice(0),defs:(d)=>{window.qaDefs=d},",
  "codecs:typeof CODECS==='undefined'?null:CODECS,csvRead:typeof csvRead==='function'?csvRead:null,codec:QalcCore.codec,backupCheck};"].join('\n');
const setup = (locale, numfmt, lang, history) => pageVm(root, locale, numfmt, lang, history, HOOK);
const strip = (o) => o.map((x) => ({ mime: x.mime, text: x.text })); // (the file's name has the date: the clock is fixed, kept anyway)

const TABLES = [
  ['plain', { title: 'T', name: 't', head: ['Month', 'Payment', 'Interest'], rows: [['1', '84,686', '24,583'], ['2', '84,686', '24,554']] }],
  ['quotes', { title: 'T', name: 't', head: ['a "b"', 'c,d', 'e;f'], rows: [['"1"', 'x,y', 'z;w'], ['', ' ', '−5']] }],
  ['raw', { title: 'T', name: 't', head: ['n', 'v'], rows: [['1', '1,234.57']], raw: [[1, 1234.5678912345]] }],
  ['asIs', { title: 'T', name: 't', head: ['x', 'y'], rows: [['1,5', '2'], ['1e3', 'abc']], asIs: true }],
  ['newline', { title: 'T', name: 't', head: ['x'], rows: [['a\nb'], ['c\r\nd'], ['e\rf']], asIs: true }],
  ['bom', { title: 'T', name: 't', head: ['\ufeffx'], rows: [['\ufeff1']], asIs: true }],
  ['empty', { title: 'T', name: 't', head: ['x', 'y'], rows: [] }]
];
const LINE = (n, expr, result, extra) => Object.assign({ expr, result, t: Date.UTC(2026, 11, 19, 3, 0) + n * 1000, n, base: 10, angle: 'rad', msgs: [] }, extra || {});

async function collect() {
  const out = {};
  const put = (id, v) => { assert(!(id in out), 'duplicate case ' + id); out[id] = v; };
  // 1. the tables of the tools, in two number formats
  for (const [fmt, locale, lang] of [['dot', 'en-US', 'en'], ['comma', 'de-DE', 'de']]) {
    const q = setup(locale, fmt, lang);
    for (const [id, t] of TABLES) {
      q.saveTableCsv(JSON.parse(JSON.stringify(t)));
      put('table/' + fmt + '/' + id, { saved: strip(q.saved()), said: q.said() });
    }
  }
  // 2. the data file
  const hist = [LINE(1, '1 + 1', '2'), LINE(2, '1/3', '1/3 ≈ 0.3333333333', { approx: true }), LINE(3, 'sqrt(2)', '√2 ≈ 1.414213562', { approx: true, star: true, memo: 'a "memo", here' })];
  const cases = [
    ['history', hist, null, null],
    ['empty', [], null, null],
    ['notes', hist, { 'qalc.notes': { memos: [{ title: 'Memo', lines: ['a = 5', 'a × 2'] }, { title: 'T', table: { cols: [{ name: 'x' }], rows: [['1']] } }] } }, null],
    ['settings', hist, { 'qalc.settings': { angle: 'deg', numfmt: 'comma', digits: { m: 'sig', n: 7 }, weird: { a: 1 }, BadName: 1 } }, null],
    ['defs', hist, null, { ok: true, variables: [{ name: 'a', value: '5' }, { name: 't', value: '1/3', temporary: true }], functions: [{ name: 'f', sig: 'f(x)', expr: 'x^2' }] }],
    ['brokenline', hist.concat([{ expr: 'x', t: 1 }]), null, null]
  ];
  for (const [id, h, keys, defs] of cases) {
    const q = setup('ja-JP', 'dot', 'ja', h);
    if (keys) for (const [k, v] of Object.entries(keys)) q.store.set(k, v);
    q.defs(defs);
    await q.backupExport();
    const saved = q.saved().map((x) => { const o = JSON.parse(x.text); o.created = '(fixed)'; return { mime: x.mime, data: o }; });
    put('backup/' + id, { saved, said: q.said() });
  }
  // 3. ((2.2.0, fix/codec-tools-rules) the forms themselves, once the page has them: random tables written and read back (cells of
  // quotes, separators, spaces, line feeds, letters, numbers in the number format; no CR), a cell with a CR refused, the statistics'
  // values compared as decimals, a damaged data file not taken
  const q = setup('en-US', 'dot', 'en'), c = q.codecs;
  if (c && c.get('table-csv')) {
    const T = c.get('table-csv'), ST = c.get('stats-csv'), B = c.get('backup'), C = q.codec;
    let seed = 20261220;
    const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
    const PAL = ['"', ',', ';', ' ', '\n', '\t', 'a', 'é', '漢', '1', '.', '−', '-', '\ufeff', '""', ''];
    const cellOf = () => Array.from({ length: rnd(6) }, () => PAL[rnd(PAL.length)]).join('');
    let ok = 0;
    const bad = [];
    for (let k = 0; k < 300; k++) {
      const w = 1 + rnd(4), rows = Array.from({ length: 1 + rnd(5) }, () => Array.from({ length: w }, cellOf)), sep = rnd(2) ? ';' : ',';
      const r = C.saveChecked(T, { rows, sep });
      if (r.ok && JSON.stringify(q.csvRead(r.text)) === JSON.stringify(rows)) ok++; else bad.push(JSON.stringify(rows));
    }
    put('codec/table/random', { ok, bad: bad.slice(0, 3) });
    put('codec/table/cr', C.saveChecked(T, { rows: [['x'], ['a\r\nb']], sep: ',' }));
    put('codec/stats/values', C.saveChecked(ST, { head: ['x', 'y'], rows: [['1,234', '2'], ['1.500', '-0'], ['3万', '1500円'], ['1.5e3', 'abc'], ['', '0.1']], sep: ',' }));
    const text = JSON.stringify({ format: 'qcalc-backup', version: 1, keys: { 'qalc.history': [{ expr: '1 + 1', result: '2', t: 1, n: 1 }] } });
    put('codec/backup/whole', C.restoreSafely(B, text).ok);
    put('codec/backup/cut', C.restoreSafely(B, text.slice(0, -5)));
    put('codec/backup/brokenline', C.restoreSafely(B, JSON.stringify({ format: 'qcalc-backup', version: 1, keys: { 'qalc.history': [{ expr: 'x', t: 1 }] } })));
    put('codec/kinds', c.kinds());
  }
  return out;
}

process.exitCode = 1; // fail closed on an early exit
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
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
    assert(/^[A-Z][A-Za-z0-9-]*$/.test(reason || ''), 'a reason id such as CD1');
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
  for (const k of differ.slice(0, 10)) console.log('DIFF ' + k + '\n  want ' + JSON.stringify(want[k]).slice(0, 600) + '\n  got  ' + JSON.stringify(got[k]).slice(0, 600));
  const ok = !missing.length && !extra.length && !differ.length && !stale.length && !noReason.length && ids.length === wantIds.length;
  console.log(JSON.stringify({ cases: wantIds.length, original: Object.keys(golden).length, approved: Object.keys(approved).length, same: wantIds.length - missing.length - differ.length,
    differ: differ.length, missing: missing.length, extra: extra.length, staleApprovals: stale.length, approvalsWithoutReason: noReason.length, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
