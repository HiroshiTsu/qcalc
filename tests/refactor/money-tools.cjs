// The net for moving the 13 other money tools and the statistics to FieldPolicy (2.2.0, refactor/field-policy, D-056 【１】, the
// reviewer's 12-19 21:55): what the tools do now, recorded as a golden file and compared, as tests/refactor/price-split.cjs does for
// the price and the split.
// - every number box of the 13 tools (percent, unitprice, loan, savings, pnl, avgcost, margin, possize, yield, carry, fxstock, date, time),
//   from each tool's first example, gets the basic set of nasty inputs (tests/phase1/README.md, D-043) and a few usual ones, in five
//   number formats (ja and en);
// - the examples of every tool in the 10 languages, each with its number format and money;
// - the boxes a tool kept, written again in another number format (toolSaved: convertBox reads a box as the tool reads it);
// - the statistics' readers (statVal, statPlain) on the same inputs in the five formats.
// It runs the page's own JavaScript in a Node vm (no engine: the unit price's amounts and the exchange rate are answered by a small stub).
// Usage: node tests/refactor/money-tools.cjs [checkout]            compare with the original golden and the approved changes
//        node tests/refactor/money-tools.cjs [checkout] --approve <reason> <ids file>   approve those changed answers
//        node tests/refactor/money-tools.cjs [checkout] --out f    write what it gives now to f
// Exit code 0 only when every case expected is there and equal, none more, no case threw, and every approval has a reason and still
// differs from the original.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');

const args = process.argv.slice(2);
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out' && args[i - 1] !== '--approve' && args[i - 2] !== '--approve') || '.', 'app/assets');
const GOLDEN = path.join(__dirname, 'money-tools.golden.json');
const percentRule = require('../lib/percent-rule.cjs');
const APPROVED = path.join(__dirname, 'money-tools.approved.json');
const TOOLS = { percent: 'openPercentTool', unitprice: 'openUnitPriceTool', loan: 'openLoanTool', savings: 'openSavingsTool', pnl: 'openPnlTool',
  avgcost: 'openAvgCostTool', margin: 'openMarginTool', possize: 'openPosSizeTool', yield: 'openYieldTool', carry: 'openCarryTool',
  fxstock: 'openFxStockTool', date: 'openDateTool', time: 'openTimeTool' };

// (the engine's part: "(500 g) to g" and the like for the unit price, a fixed rate for the foreign stocks; anything else is not answered)
// ((2.2.1, refactor/reply-kinds-221) what the engine cannot turn into g or mL is an answer with an error; { ok: false } is an engine that does not answer, which the tool now says)
const STUB = "const NONE={ok:true,result:'',messages:[{type:'error',text:'no'}]};Bridge.send=async(op,x)=>{const e=x&&x.expr||'';let m=/^\\(([0-9.]+) (g|kg|mL|L)\\) to (g|mL)$/.exec(e);" +
  "if(op==='calc'&&m){const f={g:1,kg:1000,mL:1,L:1000}[m[2]],ok=(m[2][0]==='m'||m[2]==='L')===(m[3]==='mL');return ok?{ok:true,result:String(Number(m[1])*f)+' '+m[3]}:NONE}" +
  "if(op==='calc'&&/^\\(1 \\(/.test(e))return {ok:true,result:'150.5'};return NONE};";
const HOOK = [
  "simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};sheet=async()=>'keep';" + STUB,
  // ((2.2.0, refactor/field-policy) the readings of the boxes with their policy, when the page has boxAmount: to check that a tool reads
  // ((2.2.1, R20) readBox, which boxAmount, boxDec and boxExpr read with: the checks ask the decimal now) each box with the policy its field says (read:), which is the one used when the box is written again in another number format)
  "window.qaCalls=[];if(typeof readBox==='function'){const ba=readBox;readBox=function(t,p,nf){window.qaCalls.push([t,p]);return ba(t,p,nf)}}",
  'window.qa={' + Object.entries(TOOLS).map(([k, f]) => k + ':' + f + '()').join(',') + ',store,toolSaved,statVal,statPlain,money:()=>MONEY(),calls:()=>window.qaCalls};'].join('\n');
const setup = (locale, numfmt, lang) => pageVm(root, locale, numfmt, lang, undefined, HOOK);

const defaults = (spec) => Object.fromEntries(spec.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def]));
const str = (x) => (x === undefined || x === null ? null : typeof x === 'number' ? (Number.isNaN(x) ? 'NaN' : String(x)) : x);
const pick = (r) => (r ? {
  msg: str(r.msg), bad: str(r.bad),
  rows: (r.rows || []).map((x) => ({ name: x.name, small: x.small || '', value: x.value, expr: x.expr || '',
    exact: x.exact ? { input: str(x.exact.input), value: str(x.exact.value) } : null })),
  table: r.table ? { head: r.table.head, rows: r.table.rows } : null
} : null);
const runTool = async (spec, v) => { try { return pick(await spec.run(Object.assign(defaults(spec), v))); } catch (e) { return { threw: String(e && e.message || e) }; } };
const numBox = (f) => !f.opts && f.kind !== 'date' && f.kind !== 'time';
const firstChip = (spec) => (spec.chips && spec.chips.length ? spec.chips[0][1] : {});

const NASTY = ['', '0', '-0', '−0', '1.2.3', '2個3個', '2 3', '1e-3', '10⁹⁰', '1234567890123', '12345678901234567', '0.1', '１２３４', '1,5', '1.5', '1,500', '1.500', '1 500', '1\u202f500', '1\u00a0500', 'abc', '-5'];
const USUAL = ['3割', '1億', '1万', '1500円', '10%', '100株', '2980'];
const FORMATS = [['ja', 'ja-JP', 'dot'], ['ja', 'ja-JP', 'comma'], ['ja', 'ja-JP', 'space'], ['en', 'en-US', 'dot'], ['en', 'en-US', 'comma']];
const LANGS = [['en', 'en-US', 'dot'], ['ja', 'ja-JP', 'dot'], ['de', 'de-DE', 'comma'], ['es', 'es-ES', 'comma'], ['fr', 'fr-FR', 'space'], ['ko', 'ko-KR', 'dot'], ['zh-TW', 'zh-TW', 'dot'], ['it', 'it-IT', 'comma'], ['pt-BR', 'pt-BR', 'comma'], ['id', 'id-ID', 'comma']];

async function collect() {
  const out = {};
  const put = (id, v) => { assert(!(id in out), 'duplicate case ' + id); out[id] = v; };
  // 1. nasty and usual inputs in every number box of the 13 tools, from the first example
  for (const [lang, locale, fmt] of FORMATS) {
    const q = setup(locale, fmt, lang), tag = lang + '-' + fmt;
    for (const id of Object.keys(TOOLS)) {
      const spec = q[id], base = firstChip(spec);
      put(tag + '/' + id + '.example', await runTool(spec, base));
      for (const f of spec.fields.filter(numBox)) {
        for (const x of NASTY.concat(USUAL)) put(tag + '/' + id + '.' + f.k + '/' + x, await runTool(spec, Object.assign({}, base, { [f.k]: x })));
      }
    }
    // the statistics' readers
    for (const x of NASTY.concat(USUAL, ['1.5e3', '2,5e-3', '1 234,5', '1.234,5'])) put(tag + '/stats.read/' + x, { val: str(q.statVal(x)), plain: str(q.statPlain(x)) });
  }
  // 2. the examples of every tool in the 10 languages
  for (const [lang, locale, fmt] of LANGS) {
    const q = setup(locale, fmt, lang);
    for (const id of Object.keys(TOOLS)) {
      let i = 0;
      for (const [, v] of q[id].chips || []) put('lang/' + lang + '/' + id + '.chip' + (i++), await runTool(q[id], v));
    }
  }
  // 3. the boxes kept by a tool written again in another number format (toolSaved)
  const KEYS = { dot: '.,', comma: ',.', space: ', ' };
  const kept = ['1500', '1,500.5', '1.500,5', '1 500,5', '1.5', '1,5', '2 3', '3割', '1億', '1.2.3', '19.99', '1e-3', '１２３４', '10%', '100株', '1500円'];
  for (const [from, to] of [['dot', 'comma'], ['comma', 'dot'], ['dot', 'space'], ['space', 'dot']]) {
    const q = setup('ja-JP', to, 'ja');
    for (const id of Object.keys(TOOLS)) {
      const boxes = q[id].fields.filter(numBox);
      for (const x of kept) {
        const o = { f: KEYS[from] };
        for (const f of boxes) o[f.k] = x;
        q.store.set('qalc.tool.' + id, o);
        const r = q.toolSaved(id, q[id].fields);
        put('saved/' + from + '>' + to + '/' + id + '/' + x, Object.fromEntries(boxes.map((f) => [f.k, [r[f.k], r.src && r.src[f.k] ? 1 : 0, r.hold && r.hold[f.k] ? r.hold[f.k].length : 0]])));
      }
    }
  }
  return out;
}

// ((2.2.0, refactor/field-policy) each box of the 13 tools that says its policy is read by its tool with that policy, from each example
// and each example with one choice changed (a box read in none of them is counted apart); a tool that reads a box with another policy is a failure
async function policies() {
  const q = setup('ja-JP', 'dot', 'ja'), res = { checked: 0, notRead: [], wrong: [] };
  for (const id of Object.keys(TOOLS)) {
    const spec = q[id];
    for (const f of spec.fields.filter((x) => numBox(x) && x.read)) {
      const seen = [];
      const bases = (spec.chips || []).map((c) => c[1]).concat([{}]), all = bases.slice();
      for (const b of bases) for (const o of spec.fields.filter((x) => Array.isArray(x.opts))) for (const [val] of o.opts) all.push(Object.assign({}, b, { [o.k]: val }));
      for (const base of all) {
        const before = q.calls().length;
        await runTool(spec, Object.assign({}, base, { [f.k]: '4321' }));
        for (const [t, p] of q.calls().slice(before)) if (t === '4321') seen.push(p);
      }
      if (!seen.length) res.notRead.push(id + '.' + f.k);
      else if (seen.some((p) => p !== f.read)) res.wrong.push(id + '.' + f.k);
      else res.checked++;
    }
  }
  return res;
}

process.exitCode = 1; // fail closed on an early exit
// money-tools.golden.json is the answers of the code before the move (integration/2.2.0 8c2d8d1) and is never written again;
// money-tools.approved.json holds each case whose answer was changed on purpose, with the answer now expected and the reasons (the ids
// of the list of intended changes in handoff/integration/refactor-field-policy.md).
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const threw = (v) => !!v && typeof v === 'object' && (Object.prototype.hasOwnProperty.call(v, 'threw') || Object.values(v).some(threw));
(async () => {
  // (2.6.0, L30: the space before : ; ? ! » of a French text does not break; the golden answers have the ordinary one)
  const got = JSON.parse(JSON.stringify(await collect()).replace(/\u00a0(?=[:;?!»](?:[\s).,…"]))/g, ' ').replace(/«\u00a0/g, '« '));
  const ids = Object.keys(got);
  const outAt = args.indexOf('--out');
  if (outAt >= 0) { fs.writeFileSync(args[outAt + 1], JSON.stringify(got, null, 1) + '\n'); console.log(JSON.stringify({ out: args[outAt + 1], cases: ids.length, threw: ids.filter((k) => threw(got[k])).length })); process.exitCode = 0; return; }
  const golden = readJson(GOLDEN, null), approved = readJson(APPROVED, {});
  assert(golden && typeof golden === 'object', 'no golden file');
  const apAt = args.indexOf('--approve');
  if (apAt >= 0) {
    const reason = args[apAt + 1], list = fs.readFileSync(args[apAt + 2], 'utf8').split('\n').map((x) => x.replace(/\r$/, '')).filter(Boolean);
    assert(/^[A-Z][A-Za-z0-9-]*$/.test(reason || ''), 'a reason id such as FP1');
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
  for (const k of Object.keys(want)) want[k] = percentRule.percentRule(k, want[k]); // (W41: "25 %" is 25% now, but in de, es, fr)
  const wantIds = Object.keys(want);
  const missing = wantIds.filter((k) => !(k in got)), extra = ids.filter((k) => !(k in want));
  const differ = wantIds.filter((k) => k in got && !same(got[k], want[k]));
  const stale = Object.keys(approved).filter((k) => k in golden && same(approved[k].value, golden[k]));
  const noReason = Object.keys(approved).filter((k) => !Array.isArray(approved[k].reasons) || !approved[k].reasons.length);
  const thrown = ids.filter((k) => threw(got[k]));
  for (const k of differ.slice(0, 20)) console.log('DIFF ' + k + '\n  want ' + JSON.stringify(want[k]) + '\n  got  ' + JSON.stringify(got[k]));
  for (const k of thrown.slice(0, 5)) console.log('THREW ' + k + ' ' + JSON.stringify(got[k]));
  const pol = await policies();
  if (pol.wrong.length) console.log('POLICY not the field\'s: ' + pol.wrong.join(', '));
  const ok = !missing.length && !extra.length && !differ.length && !stale.length && !noReason.length && !thrown.length && ids.length === wantIds.length && !pol.wrong.length;
  const changed = Object.keys(approved).filter((k) => k in golden).length;
  console.log(JSON.stringify({ cases: wantIds.length, percentRule: percentRule.count(), original: Object.keys(golden).length, approvedChanged: changed, approvedAdded: Object.keys(approved).length - changed,
    same: wantIds.length - missing.length - differ.length, differ: differ.length, missing: missing.length, extra: extra.length, threw: thrown.length, staleApprovals: stale.length, approvalsWithoutReason: noReason.length,
    policyChecked: pol.checked, policyNotRead: pol.notRead, policyWrong: pol.wrong.length, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
