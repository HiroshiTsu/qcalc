// Independent tests for HiroshiTsu/qcalc release/2.2.0@2fffed86, Node 24.
// Run from repository root. Loads the unmodified page-vm harness and hook in tests/refactor.
// No Android, engine evaluation, network access or user data required.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let suite=fs.readFileSync('tests/refactor/history-review-220.cjs','utf8');
const end=suite.indexOf("test('53 editing");
assert.ok(end>0);
suite=suite.slice(0,end).replace('  data, exprEl, store,','  editDependents,histValueFits,sugContext,applySuggest,setQuery: x => histQuery=x,plainNumber,histSolFits,filterHistory,histEl,formatProblem,digitSpaces,historyCsv,parseHistoryFile,histFileSame,editRefs,insertText,trimHistory,fitHistory,rpnTake,rpnEnter,rpnSwap,rpnOp,tableExpr,selInfo,normalizeJa,pasteValue, data, exprEl, store,');
const {setup,row,tick,localized}=vm.compileFunction(suite+'\nreturn {setup,row,tick,localized:(lang,tag,h)=>pageVm(root,tag,"auto",lang,h,hook,{})}', ['require'])(require);
const comma=setup([],{},'comma'),dot=setup();
function med(f,n=3){
  f();const timing=[];
  for(let i=0;i<n;i++){const a=performance.now();f();timing.push(performance.now()-a)}
  return timing.sort((a,b)=>a-b)[Math.floor(n/2)].toFixed(3)
}
console.log(process.version,process.platform,process.arch,'milliseconds, warmed median of 3, no engine or rendering');
for(const n of [2000,4000,8000,16000]){
 const bad='1,'.repeat(n)+'+1.2',paste='7'+' '.repeat(n)+'2\n3';
 console.log(JSON.stringify({n,formatLength:bad.length,pasteLength:paste.length,format:med(()=>comma.formatProblem(bad)),paste:med(()=>dot.pastedValues(paste))}));
}
const rows=Array.from({length:300},(_,i)=>row(i+1,'x+'+(i+1),String(i+2),{note:'memo '+i}));
const q=setup(rows),nodes=q.get().map(_h=>({_h}));q.histEl.querySelectorAll=()=>nodes;
q.setQuery('memo 29');const csv=q.historyCsv();
console.log('300 rows',JSON.stringify({search:med(()=>q.filterHistory()),csvEncode:med(()=>q.historyCsv()),csvParse:med(()=>q.parseHistoryFile(csv)),compare:med(()=>q.histFileSame(q.parseHistoryFile(csv).lines,q.get(),true)),checked:med(()=>q.historyFileText())}));
for(const n of [2000,4000,8000,16000]){
 const x='x'.repeat(n),p='a1'.repeat(n/2)+'+';
 console.log(JSON.stringify({n,del:med(()=>{dot.input(x);dot.action('del')}),suggest:med(()=>{dot.input(p);dot.sugContext()})}));
}
