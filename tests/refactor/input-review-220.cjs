// ChatGPT's second review of 2.2.0 (12-20, 4fde20c5, handoff/reviews/chatgpt-20261220-2.2.0b/): the items of QCalc実装 (the reviewer's
// 13:23 【２】): QRF-59 (a pasted table with an empty cell), 65 (RPN Undo and a line gone), 66 (a sum pasted inside an expression), 67 (a
// paste into the box of a line), 68 (full-width digits and sets pasted into the history), 71 (⌫ before a typed argument), 72 (× 100 in
// "Copy as a table"), 74 (many short values pasted), 75 (RPN: an E+ value with its ±), 76 (the input of a tool's line in the search and
// the table), 77 (the text size sheet opened and closed), 78 (the reading left after an error). Taken from ChatGPT's test
// (tests/refactor/history-review-220.cjs of its proposal, the setup as it wrote it), each written to fail before its fix, with two of its
// controls (K-A, the 64-bit programmer and symbols). The page's parts and the core's sources in a Node vm (tests/lib/page-vm.cjs).
// Usage, from the root of the repository: node tests/refactor/input-review-220.cjs     (node:test; exit 1 when a test fails)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
const page = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort()
  .map(f => read('page/app/' + f)).join('').replace('const statsWith =', 'let statsWith =');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts'))
  .map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
// Use the stock fake DOM. Give it selectionStart/End, load source parts instead of generated bundles.
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:require('../lib/page-scripts.cjs').sourceScripts}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;')
  .replace('setSelectionRange: none', 'setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}');
const pageVm = vm.compileFunction(vmCode+';return pageVm', ['require','page','core','module'])(require,page,core,{});
const hook = `
engineReady = true; editBand.querySelector = () => document.createElement('span');
const data = {};
renderHistory = () => numberLines();
toast = Object.assign((...args) => { data.toast = args; }, { undo: toast.undo }); // (its undo calls toast: the button is args[2])
sheet = async () => data.choice;
exprChanged = () => QC.steps.note();
showPreview = () => {};
refreshSteps = () => {};
statsWith = o => data.stats = o;
openForm = (id,o) => data.form = o;
QC.wide.days = () => {}; // (the headings of the days: there is no page here)
openNotesTool = () => ({importLines: o => data.notes = o.lines});
copyText = s => data.copy = s;
userDefs = async () => null;
itWork = async (kind,raw) => ({ok:true,r:{tool:kind,input:raw,answer:'1'}});
window.QIT = { again: () => '1' }; // ((2.3.1, D-189) the gate of a line of a tool works its answer out once more: the stand-in's own)
window.Event = class {};
exprEl.dispatchEvent = () => {};
window.qa = {
  data, exprEl, store, S, histStore, Bridge, insertResult, runPreview, recalcLine, withAns: (e, i) => history[i] ? resolveRefs(e, { h: history[i] }).expr : ansPutIn(expandHistRefs(e).expr), ansGone,
  applyHistEdit, historyFileText, readHistoryFile, action, normalizeExpr, engineForm, liveCell, pastedExpr,
  pastedValues, pastedCells, pasteChoice, pasteToHistory, putEntry, expandHistRefs, updateSelected, tableAnswer,
  keepResult, backupValue, refineRefs, historyItem, clearAllHistory, recalcWithDigits, commitWork,
  showPreviewIn,parsedEl,msgEl,lineSizeSheet,closeSheet,saveHistoryNow,applyUnc, historyMenu, stepField: (b) => QC.steps.step(b), noteField: () => QC.steps.note(), steps: QC.steps, selMore, copySelectedTable, rpnItem, rpnDrop, rpnUndo, RPN, rpnArg,
  rpnShown, progParts, progInt, PROG, itKindOf, lineRefs, numbersOf, answerNumber, selectRange,
  get: () => history, edit: h => histEdit = {h,keep:''}, select: () => histSel = new Set(history),
  choose: c => data.choice = c, undoClear: () => clearUndo.button[1](),
  pending: () => { sheet = () => new Promise(r => data.resolve = r); },
  input: (t,a=t.length,b=a) => { exprEl.value=t; exprEl.setSelectionRange(a,b); },
  search: (h,t) => { const it = {_h:h}; histEl.querySelectorAll = () => [it]; histQuery=t; filterHistory(); return !it.hidden; },
  range: (a,b) => { histSel=new Set([a]); selLast=a; selectRange({_h:b}); return [...histSel].map(h=>h.n); },
  kept: h => { kept={h, raw:exprEl.value,opts:keptOpts()}; S.keep_eq=true; }
};`;
function setup(history=[], extra={}, format='dot') {
  const q=pageVm(root,'ja-JP',format,'ja',history,hook,extra);
  q.calls=[];
  q.Bridge.send=async(c,p)=>{
    if (c==='calc') { q.calls.push(p.expr); return {ok:false,error:'probe'}; }
    return {ok:true};
  };
  return q;
}
const row=(n,expr,result=expr,props={})=>({n,expr,result,input:result,base:10,angle:'rad',msgs:[],t:1797303600000+n*60000,...props});
const tick=()=>new Promise(r=>setImmediate(r));
const same=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
const two=()=>[row(1,'2'),row(2,'#1+1','3')];
const approx=()=>[row(1,'sqrt(2)','1.414',{approx:true}),row(2,'-1.4141')];
test('59 keep matrix coordinates and pair the same two columns',async()=>{
  const q=setup(), p=q.pastedValues('1\t\t3\n4\t5\t6');
  q.choose('mat');await q.pasteChoice(p);q.choose('stats');await q.pasteChoice(p);
  same([q.data.form.matrix,q.data.stats.rows],['[1, 0, 3; 4, 5, 6]',[['4','5']]]);
});
test('65 RPN Undo retains the displayed value when the row goes away',()=>{
  const q=setup([row(1,'2')]), h=q.get()[0];
  q.RPN.stack.push(q.rpnItem(h));q.rpnDrop();q.putEntry(h,{expr:'7',result:'7',input:'7'});q.rpnUndo();
  const it=q.RPN.stack[0];assert.equal(q.rpnShown(it),'7');q.histStore.removeAt(0);assert.equal(q.rpnArg(it,[]),'7');
});
test('66 sum pasted inside an expression',async()=>{
  const q=setup();q.choose('sum');q.input('2×');await q.pasteChoice(q.pastedValues('3\n4'));
  assert.equal(q.exprEl.value,'2×(3 + 4)');
});
test('67 paste into the live cell',async()=>{
  const q=setup(two());q.edit(q.get()[0]);q.input('');q.choose('sum');
  const c=q.liveCell();c.setSelectionRange(0,0);
  c.listeners.paste[0]({preventDefault(){},clipboardData:{getData:()=> '12\n345'}});await tick();
  assert.equal(q.exprEl.value,'12 + 345');
});
test('68 fullwidth pasted values',async()=>{
  const q=setup();assert.equal((await q.pastedCells(q.pastedValues('１２\n３４'))).n,2);assert.equal(q.pastedExpr('１２'),'12');
});
test('68 pasted sets must use the same route as =',async()=>{
  const q=setup();assert.equal(q.itKindOf('1 ∈ {1,2}'),'sets');
  await q.pasteToHistory(await q.pastedCells(q.pastedValues('1 ∈ {1,2}\n2 ∈ {1,2}')));
  same(q.calls,[]);same(q.get().map(h=>h.tool),['sets','sets']);
});
test('71 DEL respects nonempty arguments',()=>{
  const q=setup();q.input('1+comb(, 123)',7);q.action('del');assert.ok(q.exprEl.value.includes('123'));
  q.input('1+comb(, )',7);q.action('del');assert.equal(q.exprEl.value,'1+');
});
test('72 separate multiplication and scientific notation',async()=>{
  const q=setup();for(const [s,t] of [['1.5 × 100 m','1.5 × 100 m'],['1.5 × 10^3','1.5E+3'],['1.5 × 10³','1.5E+3']])
    assert.equal(await q.tableAnswer(row(1,s)),t);
});
test('74 many short rows are not positional arguments',async()=>{
  const q=setup();assert.equal((await q.pastedCells(q.pastedValues('1\n'.repeat(130000)))).n,130000);
});
test('76 search and copy the visible tool input',async()=>{
  const h={n:1,tool:'sets',tin:'1 ∈ {1,2}',expr:'',result:'true'},q=setup([h]);
  q.select();q.choose('both');await q.copySelectedTable();
  same([q.search(q.get()[0],'1'),q.data.copy],[true,'1 ∈ {1,2}\ttrue']);
});
test('control: K-A uses a parenthesized formula, tool rows excluded',async()=>{
  const q=setup([row(1,'2'),row(2,'3'),{n:3,tool:'sets',tin:'x',expr:'',result:'t'}]);
  q.select();q.choose('formula');q.input('2×');await q.selMore();assert.equal(q.exprEl.value,'2×(#1 + #2)');
});
test('control: 64-bit programmer, symbols and textbook conversion',()=>{
  const q=setup();q.PROG.w=64;q.PROG.signed=false;
  assert.equal(q.progParts(q.progInt('18446744073709551615',false)).copy[16],'0xFFFFFFFFFFFFFFFF');
  assert.equal(q.engineForm(q.normalizeExpr('２≦３')).expr,'2 <= 3');/* ((2.2.1, S5) the field keeps ≦ as typed; the engine is sent <=) */assert.equal(q.normalizeExpr('ε_0'),'ε_0');
  assert.equal(q.engineForm(q.normalizeExpr('θ(x)')).expr,'\\θ*(x)');assert.equal(q.normalizeExpr('π'),'π');
  const ctx={console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(read('app/assets/qalc-core.js'),ctx);vm.runInContext(read('app/assets/qalc-tex.js'),ctx);const C=ctx.window.QalcCore;
  assert.equal(C.typed.typedText(C.texread.readTeX('\\frac{1}{2}')),'1/2');
});
test('75 RPN detached approximate exponent',()=>{
  const q=setup();const unc=[];
  const t=q.rpnArg({a:true,v:'1.23E+4',x:'1.23E+4'},unc);
  assert.equal(q.applyUnc(t,unc.map(o=>o.d)),'(1.23E+4±5E1)');
});
test('77 opening and closing text size must not edit different sizes',()=>{
  const q=setup([row(1,'2','2',{fs:0.9}),row(2,'4','4',{fs:1.1})]);
  q.lineSizeSheet(q.get());q.closeSheet(null);q.saveHistoryNow();
  same(q.store.get('qalc.history').map(h=>h.fs),[0.9,1.1]);
});
test('78 stale reading after an error',()=>{
  const q=setup();q.input('2(3)');q.showPreviewIn({ok:true,parsed:'2 × 3',deferred:true});
  assert.equal(q.parsedEl.textContent,'2 × 3');q.input('x+');q.showPreviewIn({ok:false,error:'probe'});
  assert.equal(q.msgEl.textContent,'probe');assert.equal(q.parsedEl.textContent,'');
});
// (QCalc実装's own cases beside ChatGPT's, from its 試験案)
test('59 a label column and a heading row left out; an empty y leaves its row out of the statistics only', async () => {
  const q = setup(), p = q.pastedValues('name\tx\ty\na\t1\t\nb\t4\t5');
  q.choose('mat'); await q.pasteChoice(p); q.choose('stats'); await q.pasteChoice(p);
  same([q.data.form.matrix, q.data.stats.rows], ['[1, 0; 4, 5]', [['4', '5']]]);
  assert.ok(q.data.toast && /1/.test(String(q.data.toast[0])), 'the row left out is said: ' + JSON.stringify(q.data.toast));
});
test('66 an empty field, and the whole field chosen: the sum without brackets', async () => {
  const q = setup(); q.choose('sum'); q.input(''); await q.pasteChoice(q.pastedValues('3\n4')); assert.equal(q.exprEl.value, '3 + 4');
  q.input('2×', 0, 2); await q.pasteChoice(q.pastedValues('3\n4')); assert.equal(q.exprEl.value, '3 + 4');
  q.input('10÷', 3); await q.pasteChoice(q.pastedValues('2\n−3')); assert.equal(q.exprEl.value, '10÷(2 + (−3))');
});
test('76 a line that is not a tool: searched and copied by its expression as before', async () => {
  const q = setup([row(1, '12+30', '42')]);
  same([q.search(q.get()[0], '30'), q.search(q.get()[0], '99')], [true, false]);
});
