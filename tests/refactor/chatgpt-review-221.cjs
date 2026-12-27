// ChatGPT's 37 cases of its 3rd review of 2.2.0 (A1-A16, release/2.2.0 2fffed86), kept as they were written
// (review/chatgpt-220-input-stats e97faba4, handoff/reviews/chatgpt-20261221-input-stats/review-220.cjs), so that what 2.2.1 fixed
// stays fixed (step 0 of ChatGPT's plan of refactoring: "run the 37 again, keep what passes today").
// Run with tests/refactor/chatgpt-review-221.mjs, which knows the 3 cases the owner decided otherwise.
// One change, to the harness only: oneColumn gives the slice of the statistics' run() the functions statOneDec and statSqrt
// (A16, the owner's decision D-082: values one number of JavaScript are worked out in decimals). It cuts the page's source by text,
// so stage 4 of the refactoring (one entry to the statistics) replaces it with the shared function's answer (ChatGPT's plan, 7).
// Another, of 2.3.1: A1 waits for keepResult, which asks the engine about the line before it is kept (the gate of the history, D-189).
// Independent tests for HiroshiTsu/qcalc release/2.2.0@2fffed86, Node 24.
// Run from repository root. Loads the unmodified page-vm harness and hook in tests/refactor.
// No Android, engine evaluation, network access or user data required.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let suite=fs.readFileSync('tests/refactor/history-review-220.cjs','utf8');
const end=suite.indexOf("test('53 editing");
assert.ok(end>0);
suite=suite.slice(0,end).replace('  data, exprEl, store,','  editDependents,histValueFits,sugContext,applySuggest,setQuery: x => histQuery=x,plainNumber,histSolFits,filterHistory,histEl,formatProblem,digitSpaces,historyCsv,parseHistoryFile,histFileSame,editRefs,insertText,trimHistory,fitHistory,rpnTake,rpnEnter,rpnSwap,rpnOp,tableExpr,selInfo,normalizeJa,pasteValue, data, exprEl, store,');
suite=suite.replace("const core = Object.fromEntries",`const nextPage = page.replace('const ex0 = STAT_EX()[0];','if(window.statsProbe){ window.statsProbe.result=saved;return; } const ex0 = STAT_EX()[0];');
assert.notEqual(nextPage,page);
const core = Object.fromEntries`).replace('(require,page,core,{})','(require,nextPage,core,{})')
.replace('statsWith = o => data.stats = o;',`const sendStats = statsWith;statsWith = o => data.stats = o;
const probeStats = () => { window.statsProbe = data; panel=(id,title,fill)=>fill({}); statsWith = sendStats; };`)
.replace('  editDependents,','  editDependents,probeStats,pastedCells,statPlain,statVal,statOne,');
const {setup,row,tick,localized}=vm.compileFunction(suite+'\nreturn {setup,row,tick,localized:(lang,tag,h)=>pageVm(root,tag,"auto",lang,h,hook,{})}', ['require'])(require);
const {test}=require('node:test');
const eq=(x,y)=>assert.deepEqual(JSON.parse(JSON.stringify(x)),y);
function add(q,t){q.choose('add');return q.readHistoryFile(t)}
const rounded=(x)=>row(1,'x','1600',{input:x,noans:true,approx:true,shownRound:true});
test('A1 append distinguishes same displayed result and different operand; second append is idempotent',async()=>{
 const q=setup(),b=setup();
 for(const [app,x] of [[q,'1648'],[b,'1649']]){await app.keepResult({expr:'price',engine:'1600',note:null,value:{value:x,input:x}});app.saveHistoryNow()}
 await b.keepResult({expr:'#1+1',engine:'1650',value:undefined});b.saveHistoryNow();q.get()[0].t=b.get()[0].t;
 const f=b.historyFileText();
 assert.ok(f.ok);await add(q,f.text);assert.equal(q.expandHistRefs(q.get().at(-1).expr,999).expr,'(1649)+1');
 await add(q,f.text);assert.equal(q.get().length,3);assert.equal(q.get()[0].input,'1648');
});
test('A2 a pin in a file is retained even if the local answer is the same',async()=>{
 const q=setup([row(1,'2')]);const file=setup([row(1,'2','2',{star:true})]).historyCsv();
 await add(q,file);await add(q,file);assert.equal(q.get().filter(r=>r.star).length,1);
});
test('A3 duplicate numeric ID in the file is rejected before append',async()=>{
 const q=setup([row(9,'4')]);const file='"式","結果","#"\r\n"1","1","1"\r\n"7","7","01"\r\n"#1+1","2","3"\r\n';
 await add(q,file);eq(q.get().map(h=>h.expr),['4']);assert.equal(q.parseHistoryFile(file).error,'histtwice 1');
});
test('A4 a modified solution value differing by one at 2^53 must not override the result',async()=>{
 const s='9007199254740992',t='9007199254740993',q=setup();
 const csv=setup([row(1,'x='+s,'x = '+s,{cmp:true,input:s})]).historyCsv().replace(',"'+s+'","v1',',"'+t+'","v1');
 assert.ok(csv.includes(t));await add(q,csv);assert.equal(q.expandHistRefs('#1+1',3).expr,'('+s+')+1');
});
test('A4 control: equivalent decimal and vector signs still work, unequal exponents do not',()=>{
 const q=setup();assert.ok(q.histSolFits('[−2  1.50E+2]','x = -2 or x = 150'));
 assert.equal(q.histSolFits('1E400','x = 2E400'),false);
});
test('A5 stored uncertainty must survive CSV or trigger an explicit export warning',async()=>{
 const a=setup(),b=setup();
 a.Bridge.send=async(c,p)=>{if(c==='calc')a.calls.push(p.expr);return {ok:true,result:'2.414',input:'2.414',approx:true,messages:[]}};
 a.RPN.stack.push({a:true,v:'1.414',x:'1.414',p:4},{v:'1'});await a.rpnOp((x,y)=>x+'+'+y,2);
 assert.match(a.calls[0],/±/);assert.ok(a.get()[0].unc.includes('1.414'));
 const before=a.editRefs('1.414+1',a.get()[0]).expr;assert.match(before,/±/);
 const out=a.historyFileText();if(!out.ok){assert.equal(out.at,0);return}
 await add(b,out.text);assert.equal(b.editRefs('1.414+1',b.get()[0]).expr,before);
});
test('A5 a different exact expression behind a decimal must not pass as lossless',()=>{
 const q=setup([row(1,'sqrt(2)','1.414',{approx:true,input:'sqrt(2)'})]);const out=q.historyFileText();
 if(out.ok)assert.equal(q.insertText(q.parseHistoryFile(out.text).lines[0]),'sqrt(2)');else assert.equal(out.at,0);
});
test('A5 unprefixed hexadecimal result cannot be certified after loss of its base',()=>{
 const q=setup([row(1,'16','10',{base:16,input:'16'})]);const out=q.historyFileText();
 if(out.ok)assert.equal(q.insertText(q.parseHistoryFile(out.text).lines[0]),'16');else assert.equal(out.at,0);
});
test('A6 fitHistory, 6 x 200000 digits: old truncated line remains unusable, last value intact',async()=>{
 const d='7'.repeat(200000),q=setup(Array.from({length:6},(_,i)=>row(i+1,'x'+i,d,{input:undefined,big:true})));
 q.fitHistory();assert.equal(q.get()[0].cut,true);assert.ok(q.expandHistRefs('#1+1',10).error);
 const f=q.parseHistoryFile(q.historyCsv()).lines;
 assert.ok(q.insertText(f[0])===null,'ellipsis became an operand');assert.ok(f[5].result===d);assert.ok(f[5].big);
});
test('A6 older file with an ellipsis cannot supply a #n operand',async()=>{
 const q=setup();await add(q,'"式","結果","#"\n"2^100","123…","1"\n');
 assert.equal(q.get().length,1);assert.ok(q.expandHistRefs('#1+1',3).error);
});
test('A7 table copy -> paste to history keeps the sign, preserves external accounting convention',async()=>{
 const a=setup([row(1,'(2)','2'),row(2,'(3)','3')]);a.select();a.choose('both');await a.copySelectedTable();
 const b=setup();await b.pasteToHistory(await b.pastedCells(b.pastedValues(a.data.copy)));
 assert.equal(b.calls.length,2);eq(b.calls.map(x=>x.replace(/[()]/g,'')),['2','3']);assert.equal(b.pastedExpr('(300)'),'−300');
});
test('A8 decimal inference for a fullwidth column precedes conversion to expressions',async()=>{
 const a=setup();a.choose('w0');eq((await a.pastedCells(a.pastedValues('３，０\n１，５０'))).vals,[['3.0'],['1.50']]);
 a.choose('w0');eq((await a.pastedCells(a.pastedValues('１，２３４\n２，３４５'))).vals,[['1234'],['2345']]);
});
test('A9 while RPN ENTER is waiting for the engine preserve new input and selection',async()=>{
 const q=setup();q.input('1+2');let done;
 q.Bridge.send=async c=>c==='calc'?await new Promise(r=>{done=r}):{ok:true};
 const job=q.rpnEnter();await tick();q.input('789',1,2);done({ok:true,result:'3',input:'3',messages:[]});await job;
 assert.equal(q.RPN.stack.at(-1).v,'3');assert.equal(q.exprEl.value,'789');assert.equal(q.exprEl.selectionStart,1);assert.equal(q.exprEl.selectionEnd,2);
});
test('A10 a formula cannot bypass a refused unit sum in the bar',async()=>{
 for(const pair of [['30°','5'],['5 km','3 kg']]){
  const q=setup(pair.map((s,i)=>row(i+1,s,s,{prec:15,units:s.includes(' ')?{base:'mock'}:undefined})));
  q.select();q.choose('formula');q.input('');q.Bridge.send=async()=>({ok:true,result:pair.join(' + ')});
  await q.updateSelected();await q.selMore();assert.equal(q.exprEl.value,'');assert.match(q.data.toast[0],/単位/);
 }
});
test('A10 pending sum cannot be bypassed by opening the menu early',async()=>{
 const q=setup([row(1,'30°'),row(2,'5')]);q.select();q.choose('formula');q.input('');let finish;
 q.Bridge.send=()=>new Promise(r=>{finish=r});const bar=q.updateSelected();const menu=q.selMore();await tick();
 finish({ok:true,result:'30° + 5'});await Promise.all([bar,menu]);assert.equal(q.exprEl.value,'');
});
test('A10 control: convertible time and a symbolic sum are permitted',async()=>{
 for(const [a,b,units] of [['3 h','20 min',{base:'s'}],['3x','1',null]]){
 const q=setup([row(1,a,a,{prec:15,units}),row(2,b,b,{prec:15})]);q.select();q.choose('formula');q.input('');
 q.Bridge.send=async()=>({ok:true,result:a+' + '+b,units});await q.updateSelected();await q.selMore();assert.equal(q.exprEl.value,'#1 + #2');
 }
});
test('A11 statistics and plain CSV support positive exponents and raised notation',async()=>{
 const q=setup();for(const [a,b] of [['1.50E+8','1.50E+8'],['1.0 × 10⁵','1.0E+5'],['1E−20','1E-20']]){
 const h=row(1,'x',a);assert.equal((await q.answerNumber(h))?.v,b);assert.equal(q.plainNumber(h),b);
 }assert.equal(q.plainNumber(row(1,'x','1.5 × 100 m')),'');
});
test('A11 a base-prefixed value from a file is not zero with a unit',async()=>{
 const q=setup();await add(q,setup([row(1,'16','0x10',{base:16,input:'16'})]).historyCsv());
 for(const h of [q.get()[0],row(2,'x','0b101'),row(3,'x','0o77')])assert.equal(await q.answerNumber(h),null);
});
test('A12 controls: decimal diagnostic and trailing whitespace',async()=>{
 const c=setup([],{},'comma');assert.match(c.formatProblem('1,'.repeat(100)+'+1.2'),/1,2/);
 assert.equal(c.formatProblem('max(1,5;2)'), '');eq((await c.pastedCells(c.pastedValues('7\n2\t  '))).vals,[['7'],['2']]);
});
test('controls: restart using stored JSON, pin, note, ans and #n',()=>{
 const q=setup([rounded('1648'),row(2,'3','3',{star:true,note:'金額'}),row(3,'ans+1','4',{ansAt:[2]})]);
 q.saveHistoryNow();const p=setup(JSON.parse(JSON.stringify(q.store.get('qalc.history',[]))));
 assert.ok(p.get()[1].star);assert.equal(p.get()[1].note,'金額');assert.equal(p.withAns('ans+1',2),'(1*(3))+1');
 assert.equal(p.expandHistRefs('#1+1',4).expr,'(1648)+1');
});
test('controls: 200000 digit decimal preserved through CSV and #n, no native evaluation',async()=>{
 const t='1'+'0'.repeat(199998)+'7',q=setup([row(1,'x',t,{noans:true})]),o=q.historyFileText();
 assert.ok(o.ok);const b=setup();await add(b,o.text);assert.ok(b.get()[0].input===t);assert.ok(b.expandHistRefs('#1',2).expr==='('+t+')');
});
test('controls: 10 UI languages, 11 device locales, decimal auto detection and localized CSV',()=>{
 for(const [lang,tag,sign] of [['ja','ja-JP','.'],['en','en-US','.'],['de','de-DE',','],['es','es-ES',','],['es','es-MX','.'],['fr','fr-FR',','],['ko','ko-KR','.'],['zh-TW','zh-TW','.'],['pt-BR','pt-BR',','],['it','it-IT',','],['id','id-ID',',']]){
 const q=localized(lang,tag,[row(1,'3.5','3.5',{note:'a,b;c'})]);
 assert.equal(q.normalizeExpr('=3'+sign+'5'),'3.5',tag);const f=q.historyFileText();assert.ok(f.ok,tag);
 const p=q.parseHistoryFile(f.text).lines[0];assert.equal(p.expr,'3.5',tag);assert.equal(p.note,'a,b;c',tag);
 }
});
test('A13 no rounded binary arithmetic when verifying a stored expression from a CSV',async()=>{
 const t='(9007199254740992+1)-9007199254740992';
 const q=setup();assert.equal(q.histValueFits(t,'0.00'),false);
 assert.equal(q.histValueFits('(9007199254740993)/1','9007199254740992'),false);
 assert.equal(q.histValueFits(t,'1.00'),true);
});
test('A13 controls: exact fractions, percentages, rounding, invalid syntax and division by zero',()=>{
 const q=setup();
 for(const [a,b] of [['(1)/3','0.333'],['(100)/(3) %','33.333 %'],['(.25*8)+1','3'],['(-1)/3','−0.333'],['(2E400)/2','1E400']])assert.ok(q.histValueFits(a,b),a);
 assert.ok(q.histValueFits('(-19)/10','-1','down'));assert.ok(q.histValueFits('(-11)/10','-2','up'));
 for(const a of ['(1)/0','(2+3','2*','1e99999999+1','1+foo','(0-1)/(2-2)'])assert.equal(q.histValueFits(a,'1'),false,a);
});
test('A14 quoted text does not schedule unrelated dependents when a variable changes',async ()=>{
 const q=setup([row(1,'budget:=3','3'),row(2,'len("budget")','6'),row(3,'#2+1','7'),row(4,'budget+1','4')]);
 eq(await q.editDependents(0,new Set(['budget'])),[3]);
});
test('A12 controls: deletion after numerical coefficient, original empty parentheses and symbols',()=>{
 const q=setup();
 for(const [t,idx,expected] of [['2sin()',5,'2'],['1+func2()',8,'1+'],['123()',4,'123'] /* (2.3.0, NG-156) an empty pair goes as a whole */,['1+√()',4,'1+'],['a1b2+',5,'a1b2']]){
 q.input(t,idx);q.action('del');assert.equal(q.exprEl.value,expected,t)}
 for(const [s,w] of [['123sin','sin'],['α23_1','α23_1'],['abc1+',''],['１２sin','sin'],['a1b2','a1b2'],['123','']]){
 q.input(s);assert.equal(q.sugContext().word,w,s)}
});
test('controls: apply a symbol suggestion at its caret, preserve suffix and ignore obsolete word',()=>{
 const q=setup([],{},'comma');q.input('2+co+3',4);const cx=q.sugContext();q.applySuggest({kind:'s',ins:'comb(, )',back:3,text:'comb'},cx);
 assert.equal(q.exprEl.value,'2+comb(; )+3');assert.equal(q.exprEl.selectionStart,7);
 q.input('2+xx+3',4);q.applySuggest({kind:'f',text:'cos'},cx);assert.equal(q.exprEl.value,'2+xx+3');
});
test('A13 rational boundary controls for coefficient and sign, independently compared as integers',()=>{
 const q=setup();let seen=0;
 for(let n=-25n;n<=25n;n++)for(let d=1n;d<=9n;d++)for(const mode of ['near','up','down']){
 const r=n*10n/d;
 for(const k of [r-1n,r,r+1n]){
 const abs=x=>x<0n?-x:x, mag=abs(k);
 const label=(k<0n?'-':'')+String(mag/10n)+'.'+String(mag%10n);
 const rem=abs(n)*10n-mag*d;
 const ok=mode==='near'?2n*abs(10n*n-k*d)<=d:((k===0n||(n<0n)===(k<0n))&&(mode==='up'?rem<=0n&&rem> -d:rem>=0n&&rem<d));
 assert.equal(q.histValueFits('('+n+')/('+d+')',label,mode),ok,[n,d,mode,label].join(' '));seen++;
 }}assert.equal(seen,4131);
});
test('control: 300 rows selected, expression in order at caret and no omissions',async()=>{
 const q=setup(Array.from({length:300},(_,i)=>row(i+1,String(i+1))));
 q.select();q.choose('formula');q.input('2*+3',2);await q.selMore();
 assert.equal(q.exprEl.value,'2*('+q.get().map(h=>'#'+h.n).join(' + ')+')+3');assert.equal(q.exprEl.selectionStart,q.exprEl.value.length-2);
});
test('control: an unambiguous edited expression sent to preview matches commit',async()=>{
 for(const [nf,raw,want] of [['dot','=2+3','2+3'],['comma','=1,25+3','1.25+3'],['space','=1,25+3','1.25+3']]){
 const q=setup([],{},nf);q.input(raw);await q.runPreview();await q.commitWork();eq(q.calls,[want,want]);
 }
});
test('control: avoid stale selection formula if the target disappears before menu reply',async()=>{
 const q=setup([row(1,'2'),row(2,'3')]);q.select();q.input('');q.pending();const m=q.selMore();await tick();
 q.histStore.set(q.get().slice(0,1));q.data.resolve('formula');await m;assert.equal(q.exprEl.value,'');
});
for(const [nf,old,prev] of [['comma','.,','4.500'],['dot',',.','4,500']])for(const from of ['history','paste']){
 test('A15 '+from+' -> stats after a format change to '+nf+': keep new and previous table',async()=>{
 const q=setup([row(1,'1.234'),row(2,'2.345')],{'qalc.stats':{fmt:old,rows:[[prev]],cols:1}},nf);
 q.probeStats();q.select();q.choose('stats');
 if(from==='history')await q.selMore();else await q.pasteChoice(q.pastedValues(nf==='comma'?'1,234\n2,345':'1.234\n2.345'));
 const s=q.data.result;eq(s.rows.map(r=>q.statPlain(r[0])),['1.234','2.345']);assert.equal(q.statPlain(s.prev.rows[0][0]),'4.500');
 });
}
// Execute the operand-building portion of the real statistics run() in an isolated harness.
// Stop at chart drawing. Collect the expressions sent to row and row2, no native or UI rendering.
function oneColumn(q,rows){
 const src=fs.readFileSync('page/app/0470-statistics-2.js','utf8');
 const start=src.indexOf('      const list = (vs) =>'),end=src.indexOf('          drawChart(xs, s, dx);',start);
 assert.ok(start>=0 && end>start);
 const extract=src.slice(start,end);
 const fA=src.indexOf('  function statOneDec(ts)'),fB=src.indexOf('  function statSqrt(x)',fA),fC=fB<0?-1:src.indexOf('\n  }\n',fB)+4;
 const helpers=fA<0||fC<4?'':src.slice(fA,fC);
 const fake=`const D={rows,cols:1},msg={},outs={},moreOut={},more={},chartBox={},modelRow={},captured=[];
 let seen;const fmtDigits=d=>d,digitsMark=()=>0,decimalsOf=()=>0,digitsRule=()=>({chosen:true}),tr=(id,en)=>en,trf=tr;
 const row=(box,name,label,text,expr)=>{captured.push([label,expr]);return {querySelector:()=>({classList:{add(){}}})}};
 const row2=(box,name,label,a,b)=>{captured.push([a[0],a[2]],[b[0],b[2]])};`;
 return vm.compileFunction(fake+helpers+extract+'return captured;}};return run();',['rows','statVal','statPlain','statOne','QalcCore','quotNum'])(rows,q.statVal,q.statPlain,q.statOne,{numbers:require(process.cwd()+'/core/src/numbers.ts')},require(process.cwd()+'/tests/lib/qc-fn.cjs').qcFn({numbers:require(process.cwd()+'/core/src/numbers.ts')}).quotNum);
}
test('A16 stats engine list and sorted halves preserve distinct decimals with identical binary64 values',async()=>{
 const a='9007199254740993',b='9007199254740992',q=setup([row(1,a),row(2,b)]);
 q.select();q.choose('stats');await q.selMore();eq(q.data.stats.rows,[[a],[b]]);
 const r=oneColumn(q,q.data.stats.rows);assert.equal(r.find(x=>x[0]==='Σx')[1],'total(['+a+', '+b+'])');
 assert.equal(r.find(x=>x[0]==='Q1')[1],'median(['+b+'])');assert.equal(r.find(x=>x[0]==='Q3')[1],'median(['+a+'])');
});
test('A16 controls: ordinary fractional values keep order and sorted halves',()=>{
 const q=setup(),r=oneColumn(q,[['2.5'],['1.25'],['-3'],['4']]);
 assert.equal(r.find(x=>x[0]==='Σx')[1],'total([2.5, 1.25, −3, 4])');
 assert.equal(r.find(x=>x[0]==='Q1')[1],'median([−3, 1.25])');
});
