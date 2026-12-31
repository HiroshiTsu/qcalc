#!/usr/bin/env node
// (12-30, D-239: the test that came with ChatGPT's review of 2.4.0, as it was given; A01 to A17 were mended in 2.4.0. Run: node tests/refactor/chatgpt-review-240.cjs .)
// QCalc 2.4.0 (242cb153) と 2.3.1 (08108d76) 用。Node 24.24.0。日付・ネットワーク・実機に依存しない。
// node repro.cjs [リポジトリのルート] [--controls] [--full-size]
// 終了値 0 全て合格、1 不一致あり、2 実行不能。対象のソースを読み、書き込みはしない。
// 信頼できるチェックアウトに対してのみ実行。組み込みの page-vm をメモリ上で元ソースに接続。
'use strict';
const fs = require('node:fs'), path = require('node:path');
const assert = require('node:assert/strict');
const args = process.argv.slice(2), controls = args.includes('--controls');
const root = require('../lib/tree.cjs').treeOf(args.filter(x => !x.startsWith('--'))[0]).root;
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const list = folder => fs.readdirSync(path.join(root, folder)).sort();
const bad = new Set(), ran = new Set();
let count = 0;
function check(id, label, ok, got, want) {
  if (controls && id !== 'C') return;
  count++;
  ran.add(id);
  if (!ok) bad.add(id);
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + label + '\n    実測 ' + JSON.stringify(got) + '  期待 ' + JSON.stringify(want));
}
function prepare() {
  const dir = path.join(root, 'core/src');
  const core = Object.fromEntries(list('core/src').filter(f => f.endsWith('.ts')).map(f =>
    [f.slice(0, -3), require(path.join(dir, f))]));
  const source = list('page/app').filter(f => /^\d{4}-.*\.js$/.test(f)).map(f => read('page/app/' + f)).join('');
  const req = require('node:module').createRequire(path.join(root, 'tests/lib/page-vm.cjs'));
  let code = read('tests/lib/page-vm.cjs');
  function substitute(before, after) {
    assert.equal(code.split(before).length, 2, 'page-vm の構造が異なる ' + before);
    code = code.replace(before, () => after);
  }
  substitute('for (const f of scripts.slice(0, -1)) run(f);',
    "s.QalcCore=core; for (const f of scripts.slice(0, -1)) if(!f.startsWith('qalc-')) run(f);");
  substitute("const js = read('app.js');", 'const js = source;');
  substitute("values.set(k, JSON.stringify(v));","values.set(k,v);");
  const pageVm = Function('require','module','core','source', code + '\nreturn pageVm;')(req, {}, core, source);
  return (lang, fmt, more = '', seed={}) => {
    const hook = 'window.qa={S,core:QalcCore,Bridge,native:window.QalcNative,asRead,normalizeExpr,formatProblem,engineForm,history,resolveRefs,' +
      'setNo(n){histNo=n;},' + more + '};';
    const q = pageVm(path.join(root, 'app/assets'), 'en-US', fmt, lang, [], hook,seed);
    assert.equal(q.S.precision, 15);
    assert.equal(q.S.angle, 'rad');
    assert.equal(q.S.numfmt, fmt);
    return q;
  };
}
function parse(q, raw) {
  const normalized = q.asRead(raw), f = q.engineForm(normalized);
  const error = q.formatProblem(raw) || q.asRead.left?.(raw) || (q.normalizeExpr(raw)!==normalized && 'incomplete') || f.error || '';
  // ネイティブ側への JSON を採取。応答 0 は Promise の解放用で、判定には使わない。
  let sent;
  if(!error) {
    q.native.send = t => {
      sent = JSON.parse(t);
      q.Bridge.receive({id:sent.id, ok:true, result:'0', messages:[]});
    };
    q.Bridge.send('calc',{expr:normalized,opts:{precision:15,angle:'rad'},input:true});
    assert.equal(sent?.cmd,'calc','calc が送信されていない '+raw);
    assert.equal(sent.expr,f.expr,'変換式と送信式が異なる '+raw);
  }
  return { normalized, expr:sent?.expr, error,
    notes:f.notes || [], readings:q.core.asks.readings(q.normalizeExpr(raw,true)) };
}
function row(n,expr,result,msgs=[]) {return {n,expr,result,base:10,angle:'rad',t:1797999900000+n,msgs,approx:false};}
const ctrl = (label,got,want) => check('C',label,JSON.stringify(got)===JSON.stringify(want),got,want);
function ui(vm,init) {
  const q=vm('en','dot',`QC,exprEl,action,insert,startHistEdit,endHistEdit,editBand,exprChanged,pasteText,window,
    getEdit:()=>histEdit,varPopEl,openDrawer,document,
    gap(){if(typeof fieldSteps!=='undefined') fieldSteps.t-=1000;},
    undo:()=>QC.steps?QC.steps.step(true):stepField(true),draftNow,store,applyHistEdit,choose:k=>{sheet=async()=>k},histEl,selectFound,sel:()=>histSel,filter:q=>{histQuery=q;filterHistory()},`,init);
  const f=q.exprEl;
  // DOMの代役。textarea に異なる値を代入した場合はキャレットが末尾へ移動。
  f.setSelectionRange=(s,e)=>{f.selectionStart=s;f.selectionEnd=e};
  Object.defineProperty(f,'value',{get(){return this.v||''},set(v){if(this.v!==v){this.v=v;this.setSelectionRange(v.length,v.length)}}});
  f.value='';q.editBand.querySelector=s=>q.document.querySelector(s);
  q.window.MutationObserver.prototype.disconnect=()=>{};q.window.dispatchEvent=()=>true;
  q.varPopEl.hidden=true;
  const d=q.document.querySelector('#drawer'),a=new Set();
  d.classList={add:x=>a.add(x),remove:x=>a.delete(x),contains:x=>a.has(x)};
  q.drawerOpen=()=>a.has('open');
  return q;
}
function seed(q) {
  q.history.push(row(1,'11+22','33'),row(2,'12+34','46'));q.setNo(2);
}
async function keys(vm,newer){
  const q=ui(vm),f=q.exprEl;
  const put=async text=>{f.value=text;q.exprChanged();await 0;q.QC.steps?.begin()};
  await put('(1+2)');q.insert('E',0);const exp=f.value;await 0;q.action('del');
  check('A04','×10ⁿ → ⌫',f.value==='(1+2)',[exp,f.value],'(1+2)');
  await 0;
  if(newer){
    await put('(1+2)');q.insert('E',0);await 0;q.QC.steps.step(true);const a=f.value;
    q.QC.steps.step(false);ctrl('×10ⁿ → ↶ → ↷',[a,f.value],['(1+2)','(1+2)×10^']);
    await put('13');f.setSelectionRange(1,1);q.QC.steps.caret();q.insert('2');await 0;
    const b=f.value;q.undo();const c=[f.value,f.selectionStart];q.QC.steps.step(false);
    ctrl('途中に1キー → ↶ → ↷',[b,c,f.value,f.selectionStart],['123',['13',1],'123',2]);
  }
  await put('12+56');f.setSelectionRange(2,2);
  let stopped=false; const clip='34\n';
  for(const fn of f.listeners.paste)fn({target:f,clipboardData:{getData:()=>clip},preventDefault(){stopped=true}});
  if(!stopped){
    f.value='1234\n+56';f.setSelectionRange(5,5);
    for(const fn of f.listeners.input)fn({target:f,inputType:'insertFromPaste'});
  }
  const mid=[f.value,f.selectionStart];await 0;q.insert('7');
  check('A05','12│+56 に末尾改行付き34 → 7',f.value.replace(/\s/g,'')==='12347+56',[mid,f.value],'12347+56');
  await put('12+56');f.setSelectionRange(2,2);q.pasteText(clip);await 0;q.insert('7');
  ctrl('pasteText経由で同じ貼り付け',f.value,'12347+56');
}
async function editing(vm,newer){
  const q=ui(vm),f=q.exprEl;seed(q);q.pasteText('12345');await 0;
  f.setSelectionRange(2,2);q.QC.steps?.caret();q.startHistEdit(q.history[0]);await 0;
  q.insert('9');await 0;const edit=f.value;assert.equal(edit,'11+229');
  q.gap();q.startHistEdit(q.history[1]);await 0;const sw=f.value;
  const undo=q.undo(), u=f.value;await 0;q.startHistEdit(q.history[0]);await 0;
  check('A06','別行タップ後に入力文字を回収できるか',[sw,u,f.value].includes(edit),
    {edit,sw,undo,u,reopen:f.value},'11+229 が回収可能（旧版で取り戻せても行番号には注意）');
  const b=ui(vm);seed(b);b.pasteText('12345');await 0;b.exprEl.setSelectionRange(2,2);b.QC.steps?.caret();
  b.startHistEdit(b.history[0]);await 0;b.endHistEdit(false);await 0;
  const pos=b.exprEl.selectionStart;b.insert('8');
  check('A08','やめる → 元の下書きに8',b.exprEl.value==='128345',[pos,b.exprEl.value],[2,'128345']);
  for(const wide of (newer?[false,true]:[false])) {
    const w=ui(vm);seed(w);w.pasteText('55');await 0;w.startHistEdit(w.history[0]);await 0;w.insert('9');await 0;
    if(wide)w.QC.wide.open();
    w.openDrawer();
    const state=()=>[w.drawerOpen(),w.exprEl.value,w.getEdit()?.h.n||0,!!w.QC.wide?.on];
    assert.deepEqual(state(),[true,'11+229',1,wide]);w.window.qalcBack();
    const want=[false,'11+229',1,wide];
    check('A07',(wide?'広い':'通常の')+'履歴の編集中 → ☰ → Back',JSON.stringify(state())===JSON.stringify(want),state(),want);
  }
  if(newer)await resume(vm);
}
async function resume(vm){
 const q=ui(vm);seed(q);q.QC.now.begin();q.pasteText('55');await 0;q.startHistEdit(q.history[0]);await 0;q.insert('9');await 0;q.exprEl.setSelectionRange(2,2);q.window.qalcPause();
 const data=Object.fromEntries(['qalc.draft','qalc.draftat','qalc.now','qalc.history'].map(k=>[k,q.window.localStorage.getItem(k)]));
 const r=ui(vm,data);assert.equal(r.history.length,2);r.QC.now.begin();
 let s=read('page/app/0580-boot.js');
 const start=s.indexOf("step('draft', () => {"),end=s.indexOf("step('field',",start);assert.ok(start>=0&&end>start);
 const run=Function('step','store','exprEl','QC',s.slice(start,end));
 run((k,f)=>f(),r.store,r.exprEl,r.QC);
 ctrl('再起動時の下書き読込直後',[r.exprEl.value,r.exprEl.selectionStart],['11+229',2]);
 r.QC.now.edit();await 0;ctrl('編集中の行と下書きの復元',[r.getEdit()?.h.n,r.exprEl.value,r.getEdit()?.keep],[1,'11+229','55']);
 const pos=r.exprEl.selectionStart;r.insert('8');check('A08','編集中に終了→新しいVMで再開して8',r.exprEl.value==='118+229',[pos,r.exprEl.value],[2,'118+229']);
}
// #1 を 2 から 3 に編集。ダイアログの選択と四則演算の返答だけを固定する。
async function replacement(vm) {
  for(const choice of ['all','one',null]){
    const q=ui(vm);q.choose(choice);
    const u=()=>({uses:{names:[],own:[],ans:[]}});
    const h={...row(1,'2','2'),star:true,note:'test',...u()};
    q.history.push(h,{...row(2,'#1+1','3'),...u()});q.setNo(2);
    const calls=[];
    q.Bridge.send=async(k,p)=>{
      if(k==='user_defs')return {ok:true,variables:[],functions:[]};
      if(k==='set_ans')return {ok:true};
      assert.equal(k,'calc');assert.ok(['(3)+1','(2)+1'].includes(p.expr));
      return {ok:true,messages:[],result:p.expr==='(2)+1'?'3':'4',base:10}
    };
    q.Bridge.commit=async(k,p)=>{
      assert.equal(k,'calc');calls.push(p.expr);assert.equal(p.expr,'(3)+1');
      return {ok:true,result:'4',messages:[],approx:false,base:10}
    };
    q.startHistEdit(h);await 0;q.exprEl.value='3';q.exprChanged();await 0;
    const s={expr:'3',result:'3',msgs:[],base:10,angle:'rad',...u()};
    await q.applyHistEdit(h,s,'3','3',q.exprEl.gen.now());
    const next=q.history[1],want=choice?'3':'2';
    ctrl('置き換える 下の行への選択 '+(choice||'cancel'),
      [h.n,h.expr,h.result,h.star,h.note,next.result,next.msgs.some(m=>m.stale),!!q.getEdit(),calls],
      [1,want,want,true,'test',choice==='all'?'4':'3',choice==='one',!choice,choice==='all'?['(3)+1']:[]]);
  }
  // 検索に一致する数式行とIT道具行。表示用行をモックし、合計の数値はここでは検査しない。
  const q=ui(vm);seed(q);q.history.push({...row(3,'','0'),tool:'prac',tin:'test'});q.history[0].note='test';
  const items=q.history.map(h=>Object.assign(q.document.createElement('div'),{_h:h,hidden:false}));
  q.histEl.querySelectorAll=s=>s==='.h-item'?items:[];
  q.Bridge.send=async()=>({ok:true,result:'33',messages:[],base:10});
  q.filter('test');const hidden=items.map(i=>i.hidden);q.selectFound();
  ctrl('検索一致と選択の違い',[hidden,[...q.sel()].map(h=>h.n)],[[false,true,false],[1]]);
}
async function names(vm){
  const value='f(x) := x * #1';
  const q=vm('en','dot','editDependents,recalcLine,refreshDefined,');
  // #1 の 2→3 は反映済み。#2 は #1 を使う関数定義。#3 まで進めた定義一覧を与える。
  q.history.push(row(1,'3','3'),{...row(2,value,'2*x'),uses:{names:[],ans:[],own:[]}},row(3,'x := 10','10'));q.setNo(3);
  q.Bridge.send=async(k,p)=>{assert.equal(k,'user_defs');return {ok:true,variables:[{name:'x',value:'10'}],functions:[]}};
  const called=[],sentinel=new Error('commit intercepted');
  q.Bridge.commit=async(k,p)=>{called.push(p.expr);throw sentinel};
  await q.refreshDefined();
  const deps=await q.editDependents(0,new Set());
  ctrl('#1 の再計算対象（0始まり）',deps,[1]);
  const ans=await q.recalcLine(1,value,undefined,new Map()).catch(e=>{if(e!==sentinel)throw e;return {}});
  check('A09','関数の仮引数 x と下の x := 10',!ans.error&&called.some(s=>s.includes('3')&&!s.includes('10')),
    {error:ans.error,called},'仮引数を残して #1=3 で再計算に進む');
}
function reads(vm,newer){
  const q=vm('en','dot'),j=vm('ja','dot'),es=vm('es','comma');
  const send=(w,t)=>{const a=parse(w,t);return a.expr||a.error};
  ctrl('小数点コンマ',send(es,'1,2+3,4'),'1.2+3.4');
  ctrl('引用中の y',send(q,'(4 x 5) + len("y")'),'(4*5)+len("y")');
  if(newer){
    const tex=q.core.texread.readTeX;
    ctrl('教科書入力の読取り、空の分母と小数点コンマ',
      [tex('\\frac{1}{}').x[1].v.k,tex('\\frac{1}{2}').x[1].v.text,tex('1{,}5+2',undefined,true).x[0].v.text],['hole','2','1.5']);
    ctrl('日本語の読み',q.core.spoken.jaNumber('八百八十四点八'),'884.8');
    ctrl('R03 基本形',send(q,'1/2 USD and 50 cents'),'((1/2)+0.50)*USD');
    ctrl('R03 スペイン語',send(es,'1/2 dólar y 50 centavos'),'((1/2)+0.50)*USD');
    ctrl('R02 微分',send(q,'diff(2 x 3,x)'),'diff(2*x*3, x)');
    ctrl('R04 引用',send(q,'len("2+/-1")'),'len("2+/-1")');
    const test=(w,n,expr)=>q.core.find.found([w],{n,expr},[expr],s=>s);
    ctrl('検索 #2 と #20、式の表記揺れ',[test('#2',20,'#20+1'),test('#2',8,'#2+1'),test('√2',8,'sqrt(2)')],[false,true,true]);
  }
  for(const x of ['1÷2 USD and 50 cents','1 / 2 USD and 50 cents']){
    const a=parse(q,x);
    check('A01',x,!!a.error||!!a.readings?.length||['((1/2)+0.50)*USD','1*USD'].includes(a.expr),a,'1 USD 相当の加算、または確認して停止');
  }
  const s='(4 x 5) + len("x")',a=parse(q,s);
  check('A02',s,a.expr==='(4*5)+len("x")'||!!a.readings?.length||!!a.error,a,'(4*5)+len("x") または確認');
  for(const t of ['code("円")','code("Ａ")']){const g=send(j,t);check('A03',t,g===t,g,t)}
  const why=t=>q.core.answer.undone(t,{exact:true,angle:'deg'}).why;
  ctrl('tan 90° は極',why('tan(90)'),'pole');
  const t='tan(89.99999999)',g=why(t);
  check('A14',t+' DEG 未評価の式',g!=='pole',g,'極でない');
}
async function tools(vm,newer){
  // simpleToolの登録先だけを収集器に置き換え、製品のrunを呼ぶ。書き換えはメモリ内の登録関数のみ。
  const j=vm('ja','dot',`itApi,document,headRow,noteExpand,
    getSpec(){let d={};const simpleTool=(k,t,v)=>{d[k]=v};
    for(const m of [openPercentTool,openTimeTool,openPnlTool,openAvgCostTool,openLoanTool])eval("("+m.toString()+")()");
    return d},`);
  const d=j.getSpec();
  for(const [k,o,want] of [
    ['avgcost',{mode:'avg',buys:'1,250円 100株',fees:''},'1,250.00'],
    ['percent',{mode:'of',a:'30',b:'120'},'25%'],
    ['loan',{amount:'120000',rate:'0',years:'1',method:'equal'},'10,000.00'],
    ['time',{t1:'22:00',t2:'6:00',brk:'0:00',mode:'work',wage:'1000'},'8:00'],
    ['pnl',{account:'nisa',buy:'1000',sell:'1200',n:'100',feeBuy:'0',feeSell:'0',tax:'20.315'},'+20,000.00']]){
    const a=await d[k].run(o);ctrl(k+' '+JSON.stringify(o),a.rows?.[0].value||a.msg,want);
  }
  ctrl('計算メモで引用内を保護',j.noteExpand('price + len("price")',{price:'18'},'10').expr,'(18)+len("price")');
  if(newer)ctrl('休憩0', (await d.time.run({t1:'22:00',t2:'6:00',brk:'0',mode:'work',wage:'1000'})).rows?.[0].value,'8:00');
  const a=await d.avgcost.run({mode:'avg',buys:'1,250円',fees:''});
  check('A10','株価だけの行',!!a.msg&&!a.rows,a.rows?.map(x=>[x.value,x.expr])||a.msg,'株数を要求');
  // ITの画面生成先でモードを受け取り、VLSMの計算と表の出力を実行。
  j.document.createElementNS=()=>j.document.createElement("div");
  const w={QalcCore:j.core};
  const it=Function('window','document','Node',read('app/assets/it.js')+';\n'+read('app/assets/it-prac.js')+';return window.QIT;')(w,j.document,class Node{});
  it.h.modeTool=(id,t,modes)=>modes;const mode=it.open('prac',null,j.itApi()).find(m=>m.k==='v4s');
  const host=async need=>{
    try{return (await mode.compute({net:'10.20.0.0/22',need})).table.rows[0].slice(1,4)}
    catch(e){if(e.name!=='Error'||!e.message.includes('host'))throw e;return '拒否'}
  };
  ctrl('VLSM 正常な桁区切り',await host('Tokyo: 1,000'),['Tokyo','1000','10.20.0.0/22']);
  if(newer)ctrl('VLSM 単独の負数',await host('-5'),'拒否');
  for(const s of ['Tokyo:-5','Tokyo 1e3']){
    const x=await host(s);check('A15',s,x==='拒否'||(s.includes('1e3')&&x[1]==='1000'&&x[2]==='10.20.0.0/22'),x,'拒否（指数を認める仕様なら1000）');
  }
  // 図形は単位なし。入力した十進定数の評価だけを代用する。
  j.Bridge.send=async(k,p)=>{assert.equal(k,'calc');assert.match(p.expr,/^\d+(?:\.\d+)?$/);return {ok:true,result:p.expr,messages:[]}};
  const r=await j.headRow('htank_fd','liq',{r:'10000',L:'100000',h:'0.00001'},{base:'',unit:''},3);
  check('A16','横置き皿形、液面が低いとき',!r||Math.abs(r.num-0.5962858821901184)<1e-7,r,'約0.5962858822 または精度不足で停止');
}
async function statsAndPlot(vm){
  const q=vm('en','dot','statModels,statVal,zerosTouched,');
  const M=2**52;
  const ys=[M,M+1,M+1].map(x=>q.statVal(String(x)));
  ctrl('異なる y が statVal でも異なる',ys,[M,M+1,M+1]);
  const model=xs=>q.statModels(xs,ys.slice(0,xs.length)).find(m=>m[0]==='linear');
  const l=model([1,2]), m=model([1,2,3]);
  // x=1で定数項しか残らないこの例の二つの表記。修正後に形式を変えた場合は再点検する。
  const agrees=t=>{const s=t.replace(/^y = /,'').replace(/[,\s]/g,'').replaceAll('−','-');
    return s==='(x-1)+'+M||s==='x+'+(M-1)||s===M+'+(x-1)'};
  check('A11','回帰式の表示と再利用',agrees(l[2])&&agrees(l[3]),[l[2],l[3],l[4](1),l[4](2)],'y=(x−1)+4503599627370496');
  check('A12','切片のある直線の決定係数',Math.abs(m[5]-.75)<1e-12,{r:m[6].r,R2:m[5],pred:[1,2,3].map(m[4])},.75);
  for(const c of [0,1e-6]){
    const f=x=>x*x*1e12+c,expr='10^12*x^2'+(c?'+0.000001':'');
    const x=Array.from({length:601},(_,i)=>(i-300)/30),a=[],asked=[];
    q.Bridge.send=async(k,p)=>{
      assert.equal(k,'calc');const t=Number(p.expr.split(' = ').at(-1).replace('−','-'));assert.ok(Number.isFinite(t));
      asked.push(t);return {ok:true,result:String(f(t)),approx:false,messages:[]}
    };
    await q.zerosTouched({expr,x,y:x.map(f)},[{x:0,max:false}],[c],a,()=>true);
    if(!c)ctrl('真に接する二次式',a.map(t=>t.x),[0]);
    else check('A13',expr,a.length===0,{a,asked},'零点なし');
  }
}
function csv(vm,newer){
  const q=vm('en','dot','parseHistoryFile,historyFileText,renumberRead,');
  const warning={type:'warning',text:'A line above was edited: this answer may be out of date',stale:true};
  q.history.push(row(1,'4','4'),row(2,'#1+1','3',[warning]));q.setNo(2);
  if(newer){q.history.push({...row(3,'price × 2','6'),uses:{names:['price'],own:['price'],ans:[]}});q.setNo(3)}
  const out=q.historyFileText();assert.ok(out.ok);
  const g=q.parseHistoryFile(out.text);q.history.splice(0);q.setNo(0);
  q.renumberRead(g.lines,new Map(),true);q.history.push(...g.lines);q.setNo(2);
  if(newer)ctrl('CSV 往復でユーザー定義名を保持',g.lines[2].own,['price']);
  const h=g.lines[1];ctrl('CSV往復で参照式を維持',h.expr,'#1+1');
  if(newer)ctrl('CSV往復で古い答えの警告を維持',!!h.msgs?.some(m=>m.stale),true);
  console.log('INFO CSV再読込後の別行への展開',JSON.stringify(q.resolveRefs('#2+1',{own:4})));
}
function speed(vm) {
  if(controls)return;
  const a=vm('en','dot').core.answer;
  const once=(n,tail)=>{
    const input='zeta(1.'+'0'.repeat(n-2)+tail+')',t=performance.now();
    const why=a.undone(input,{exact:true,angle:'rad'}).why;
    return {ms:+(performance.now()-t).toFixed(3),why};
  };
  once(100,'1');once(100,'0');
  // 正誤は旧R12で検証。ここは応答時間だけ。ほぼ同じ入力2本を各1回、遅い側と対照の差を検出。
  const n=args.includes('--full-size')?200000:30000;
  const baseline=once(n,'0'),measured=once(n,'1');
  check('A17','未評価の zeta の分類時間（ミリ秒）',measured.ms<=Math.max(150,50*baseline.ms),
    {n,baseline,measured},'同桁の対照の50倍または150ms以内。性能のめやすで、端末仕様ではない');
}
async function main(){
  const v=read('version.properties'),newer=/^VERSION_NAME=2\.(?:[4-9]|\d\d)\.\d+$/m.test(v);
  console.log(root,v.match(/^VERSION_.+$/gm).join(' '));
  const vm=prepare();
  if(newer){
    // 10言語で同じ数式が同じ式になるか。主試験の前に画面のVMを言語ごとに作る。
    const xs=['ja','en','es','de','fr','it','id','ko','zh-TW','pt-BR'];
    ctrl('10言語の2×3',xs.map(l=>parse(vm(l,'dot'),'2×3').expr),xs.map(()=>'2*3'));
  }
  reads(vm,newer);await keys(vm,newer);await editing(vm,newer);if(newer)await replacement(vm);await names(vm);csv(vm,newer);
  await tools(vm,newer);await statsAndPlot(vm);speed(vm);
  const ids=Array.from({length:17},(_,i)=>'A'+String(i+1).padStart(2,'0'));
  if(!controls)for(const id of ids)assert.ok(ran.has(id),'未実行 '+id);
  assert.ok(ran.has('C'));
  console.log('検査 '+count+' 件 / 不一致の区分 '+bad.size+' 件  '+[...bad].sort().join(' '));
  process.exitCode=bad.size?1:0;
}
process.exitCode=2;
main().catch(e=>{console.error(e);process.exitCode=2});
