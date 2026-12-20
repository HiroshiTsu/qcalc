// ChatGPT's 2nd review of 2.2.0 (QRF-52–78, handoff/reviews/chatgpt-20261220-2.2.0b/review.md): the items of QCalc実装2 (the history and
// its references), as ChatGPT wrote them in its proposal, and the controls. The items of the field, the paste, RPN and the table are
// tests/refactor/input-review-220.cjs (QCalc実装). Each failed before its fix.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/history-review-220.cjs
// Page contracts only. No native arithmetic, browser layout or real user data.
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
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;')
  .replace('setSelectionRange: none', 'setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}');
const pageVm = vm.compileFunction(vmCode+';return pageVm', ['require','page','core','module'])(require,page,core,{});
const hook = `
engineReady = true; editBand.querySelector = () => document.createElement('span');
const data = {};
renderHistory = () => numberLines();
toast = (...args) => { data.toast = args; };
sheet = async () => data.choice;
exprChanged = () => noteField();
showPreview = () => {};
refreshSteps = () => {};
statsWith = o => data.stats = o;
openForm = (id,o) => data.form = o;
openNotesTool = () => ({importLines: o => data.notes = o.lines});
copyText = s => data.copy = s;
userDefs = async () => null;
itWork = async (kind,raw) => ({ok:true,r:{tool:kind,input:raw,answer:'1'}});
window.Event = class {};
exprEl.dispatchEvent = () => {};
window.qa = {
  data, exprEl, store, S, histStore, Bridge, insertResult, runPreview, recalcLine, withAns, ansGone,
  applyHistEdit, historyFileText, readHistoryFile, action, normalizeExpr, liveCell, pastedExpr,
  pastedValues, pasteChoice, pasteToHistory, putEntry, expandHistRefs, updateSelected, tableAnswer,
  keepResult, backupValue, refineRefs, historyItem, clearAllHistory, recalcWithDigits, commitWork,
  showPreviewIn,parsedEl,msgEl,lineSizeSheet,closeSheet,saveHistoryNow,applyUnc, historyMenu, stepField, noteField, fieldSteps, selMore, copySelectedTable, rpnItem, rpnDrop, rpnUndo, RPN, rpnArg,
  rpnShown, progParts, progInt, PROG, mlTidy, itKindOf, lineRefs, numbersOf, answerNumber, selectRange,
  get: () => history, edit: h => histEdit = {h,keep:''}, select: () => histSel = new Set(history),
  choose: c => data.choice = c, undoClear: () => clearUndo.undo(),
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
test('53 editing preview and commit bind the same ans',async()=>{
  const q=setup([row(1,'2'),row(2,'ans+1','3',{ansAt:[1]}),row(3,'100')]);
  q.edit(q.get()[1]);q.input('ans+2');await q.runPreview();await q.recalcLine(1,'ans+2');
  same(q.calls,['(2)+2','(2)+2']);
});
test('53 more digits after deletion cannot use current ans',async()=>{
  const q=setup([row(2,'ans+1','3',{ansAt:[1]}),row(3,'100')]);
  q.choose('30');await q.recalcWithDigits(q.get()[0]);same(q.calls,[]);
});
test('64 do not resolve quoted references',()=>{
  const q=setup([row(1,'23'),row(2,'1')]);
  assert.equal(q.withAns('"ans" + "#1" + #1',1),'"ans" + "#1" + (23)');
  assert.ok(!q.expandHistRefs('"#99"',3).error);
});
// Controls independent of the proposed changes.
test('control: repeat = with keep_eq and undo of clear',async()=>{
  const q=setup([row(1,'2'),row(2,'3')]);q.input('3');q.kept(q.get()[1]);await q.commitWork();
  same(q.calls,[]);assert.equal(q.get().length,2);
  const p=setup([row(1,'2'),row(2,'3')]);p.clearAllHistory();p.keepResult('9','9');p.keepResult('#1+1','10');p.undoClear();
  same(p.get().map(h=>[h.n,h.expr]),[[1,'2'],[2,'3'],[3,'9'],[4,'#3+1']]);
});
test('control: range excludes the pin between two unpinned numbers',()=>{
  const q=setup([row(1,'1'),row(2,'2','2',{star:true}),row(3,'3')]);
  same(q.range(q.get()[0],q.get()[2]),[1,3]);
});
test('control: K-A uses a parenthesized formula, tool rows excluded',async()=>{
  const q=setup([row(1,'2'),row(2,'3'),{n:3,tool:'sets',tin:'x',expr:'',result:'t'}]);
  q.select();q.choose('formula');q.input('2×');await q.selMore();assert.equal(q.exprEl.value,'2×(#1 + #2)');
});
test('control: units and money',async()=>{
  const q=setup([row(1,'1 USD'),row(2,'1 kg')]);q.select();await q.updateSelected();same(q.calls,[]);
  assert.ok((await q.numbersOf(q.get(),q.answerNumber)).msg);
});
test('control: 64-bit programmer, symbols and textbook conversion',()=>{
  const q=setup();q.PROG.w=64;q.PROG.signed=false;
  assert.equal(q.progParts(q.progInt('18446744073709551615',false)).copy[16],'0xFFFFFFFFFFFFFFFF');
  assert.equal(q.normalizeExpr('２≦３'),'2≤3');assert.equal(q.normalizeExpr('ε_0'),'ε_0');
  assert.equal(q.normalizeExpr('θ(x)'),'\\θ(x)');assert.equal(q.normalizeExpr('π'),'π');
  const ctx={window:{}};vm.runInNewContext(read('app/assets/mltex.js'),ctx);
  assert.equal(q.mlTidy(ctx.window.QalcLatex.toExpr('\\frac{1}{2}').expr),'(1/2)');
});
test('control: 200,000 decimal digits and fitHistory',()=>{
  const v='7'.repeat(200000);
  const q=setup(Array.from({length:6},(_,j)=>row(j+1,'7',v,{input:undefined,big:true})));
  assert.equal(q.get()[5].result.length,200000);assert.equal(q.get()[0].cut,true);
});
test('control: old CSV and the #? rule',async()=>{
  const q=setup();q.choose('add');await q.readHistoryFile('"式","結果"\r\n"#1+1","2"\r\n');
  assert.equal(q.get()[0].expr,'#?+1');
});
test('control: constant exact long powers remain reusable',async()=>{
  const q=setup([row(1,'2^100000','9.990020930E30102',{approx:true,input:undefined,big:true})]);
  q.Bridge.send=async()=>({ok:true,result:'9.990020930E30102',input:(2n**100000n).toString()});
  await q.refineRefs('#1',2,50,Date.now()+60000,0);
  assert.equal(q.expandHistRefs('#1',2).expr,'(2^100000)');
});
test('control: stop a multi-row recalculation then undo as a group',async()=>{
  const q=setup([...two(),row(3,'#2+1','4')]);q.edit(q.get()[0]);q.input('4');q.choose('all');
  let count=0;
  q.Bridge.send=async c=>{
    if(c!=='calc')return {ok:true};
    count++;q.data.toast[2][1]();return {ok:true,result:'5',input:'5'};
  };
  await q.applyHistEdit(q.get()[0],row(1,'4'));assert.equal(count,1);
  assert.ok(q.get()[2].msgs.some(m=>m.stale));
  await q.data.toast[2][1]();same(q.get().map(h=>h.result),['2','3','4']);
  assert.ok(!q.get()[2].msgs.length);
});
test('control: delete one row then undo keeps number, star and note',async()=>{
  const q=setup([row(6,'2','2',{note:'memo',star:true}),row(8,'4')]);
  q.choose('del');await q.historyMenu(q.get()[0]);same(q.get().map(h=>h.n),[8]);
  await q.data.toast[2][1]();same(q.get().map(h=>h.n),[6,8]);
  assert.equal(q.get()[0].note,'memo');assert.ok(q.get()[0].star);
});
test('control: ans2 through ans5 on a saved row',()=>{
  const q=setup([...Array.from({length:5},(_,i)=>row(i+1,String(i+1))),row(6,'ans','5',{ansAt:[5,4,3,2,1]})]);
  assert.equal(q.withAns('ans+ans2+ans3+ans4+ans5',5),'(5)+(4)+(3)+(2)+(1)');
});
test('control: CSV decimal comma and duplicate detection',async()=>{
  const q=setup([row(1,'1.2'),row(2,'ans+1','2.2',{ansAt:[1],star:true,note:'memo'})],{},'comma');
  const out=q.historyFileText();assert.ok(out.ok);
  const p=setup([],{},'comma');p.choose('add');await p.readHistoryFile(out.text);await p.readHistoryFile(out.text);
  assert.equal(p.get().length,2);assert.equal(p.get()[1].note,'memo');
  assert.equal(p.withAns('ans+1',1),'(1.2)+1');
});
test('control: currency mismatch in stats and 20-digit decimal kept as text',async()=>{
  const q=setup([row(1,'1 USD'),row(2,'3 EUR')]);assert.ok((await q.numbersOf(q.get(),q.answerNumber)).msg);
  const t='12345678901234567890';assert.equal((await q.answerNumber(row(3,t))).v,t);
});
