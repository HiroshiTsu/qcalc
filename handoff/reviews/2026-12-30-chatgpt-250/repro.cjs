#!/usr/bin/env node
// QCalc 2.5.0 public review. Usage: node repro.cjs BASE_DIR TARGET_DIR
// Standard Node.js only. Reads reviewed files, never writes to either tree. Run only on trusted source.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const read = (root,f)=>fs.readFileSync(path.join(root,'app/assets',f),'utf8').replace(/\r\n/g,'\n');
function span(src,a,b) {
  const start=src.indexOf(a), end=src.indexOf(b,start+a.length);
  assert(start>=0 && end>start, 'Missing delimiters: '+a+' ... '+b);
  return src.slice(start,end);
}
function fn(src,name){
  const a='  function '+name+'(',start=src.indexOf(a);
  assert(start>=0,'Missing function '+name);
  const head=src.slice(start,src.indexOf('\n',start));
  return /\}\s*(\/\/.*)?$/.test(head) && !/\{\s*(\/\/.*)?$/.test(head) ? head : span(src,a,'\n  }\n')+'\n  }';
}
function line(src,a){ const l=src.split('\n').find(x=>x.includes(a));assert(l,'Missing '+a);return l; }
function version(root) {
  const script=f=>read(root,f), a=script('app-1.js'), z=script('app-2.js');
  const env={window:{addEventListener(){}},document:{addEventListener(){}},console,performance};
  const ctx=vm.createContext(env),run=(code,file='unit.cjs')=>vm.runInContext(code,ctx,{filename:file,timeout:12000});
  for(const f of ['qalc-core','qalc-tex','qalc-voice','qalc-words','qalc-phrases'])run(script(f+'.js'),f+'.js');
  const c=env.QalcCore=env.window.QalcCore;
  run(script('qc-num.js'),'qc-num.js');
  const next=!!c.vars.functionLine;
  const noop=()=>{},id=x=>x;
  const field={value:'',selectionStart:0,selectionEnd:0,setSelectionRange(s,e){this.selectionStart=s;this.selectionEnd=e},gen:{next:noop}};
  const set=(s,pos=s.length)=>{field.value=s;field.setSelectionRange(pos,pos)};
  const data=[];
  Object.assign(env,{MAX_RESULT:450000,definedVars:Object.assign(new Set(),{funcs:new Set()}),kept:null,editTarget:null,ML:{el:null},keyTurn:{at:()=>false},tgt:()=>field,boxSelected:()=>false,mlOn:()=>false,
    targetChanged:noop,exprEl:field,lastNumEl:{hidden:false},liveCaret:noop,revealX:noop,focusExpr:noop,vibrate:noop,S:{base:10,angle:'rad',grouping:true},Bridge:{},QC:env.window.QC,tr:(_,t)=>t,trf:(_,t,j,...s)=>t.replace(/\{(\d+)\}/g,(_,i)=>s[i]),clip:(t,n)=>t.slice(0,n),localMessage:id,
    history:data,TOOLS:[],histStore:{room:()=>true,add:h=>data.push({...h,n:data.length+1}),keep:noop},store:{persist:noop},histNo:0,clock:{now:()=>Date.UTC(2026,11,30,4,5)},histEdit:null,historyChanged:noop,histEl:{},histPinned:false,toast:noop,
    insertText:env.window.QC.fn.insertText,bigGet:()=>'',isSure:()=>false,knowSure:noop,hpGet:()=>'',sureCache:new WeakMap(),noAnsYet:()=>'',putAns:id,
    nextBoxEl:{},KM:{isNew:()=>false},written:new Map(),pass:noop, lastForm:c.answer.lastForm, histEditing:()=>false,curPrecision:()=>15
  });
  const lines=(...keys)=>keys.map(k=>line(a,k)).join('\n')+'\n';
  const funcs=(...keys)=>keys.map(k=>fn(a,k)).join('\n')+'\n';
  run([span(a,'  const treeForm = Bridge.treeForm =','  // (S3)'), span(a,'  const orderNote =','  // (G3)'),
  span(a,'  const NUMFMTS =','  function applyNumFmt('),span(a,'  function mapSeps(','  // ((2.2.1, fix/persist-words-221'),
  span(a,'  asRead.left =','  // ((2.2.1, the reviewer'),
  funcs('digitSpaces','groupedRun','barsProblem','givenExpr','formatProblem'),
  span(a,'  function normalizeJa(','  function normalizeField('),funcs('withoutOpenTo','asRead','treeProblem','groupText','prettyExpr'),
  lines('  const SUP_DIGITS =','  const supText =','  const FRACTION =','insert.done = null; const stepOver'),fn(a,'insert'),
  next ? [span(a,'  asRead.defining =','  // ((2.3.2, LO-1'),fn(a,'lastNumberAt'),lines('  const seenExpr =')].join('\n'):'',
  lines('  const ansSkip =','  const LINE_REF =','  const lineRefs =','  const asValue =','  const bareOfRefs ='),
  funcs('replaceRefs','referenceParts','referenceText','expandLineRefs','hasConstant','refApprox','rowValue','refsPut'),
  span(a,'  function toolLinePassed(','  function syncLiveRow('),
  lines('  const decSign =','  const resolveRefs ='), funcs('histLineCheck','validAnsNo','action','updateNextBox','beforeClose','expandHistRefs','editRefs','memValue','memPut','ansOf','resultOf','shownText','displayText','displayResult'),fn(z,'importCsvRows'),span(a,'  function historyCsv(','  // ((R2, 2.2.0, refactor-design.md version 7 §4.3)'),
  ].join('\n'),'parts.cjs');
  if(next){
    env.lastNumEl.addEventListener=(k,handler)=>{env.lastClick=handler};
    run(span(a,"  lastNumEl.addEventListener('click'",'  // (no room for all'));
  }
  const api=run('({histLineCheck,action,updateNextBox,expandHistRefs,memValue,ansOf,normalizeExpr,asRead,treeProblem,formatProblem,digitSpaces,groupText,toInternal,toDisplay,prettyExpr,ansSkip,insert,FRACTION,historyCsv,histKindCell,histValueCell,histFileSame,parseHistoryFile,renumberRead,addToolLine,refsPut,rowValue,displayResult,'+
   (next?'lastNumberAt,seenExpr,':'seenExpr:t=>groupText(prettyExpr(toDisplay(t)),true),')+
   'fmt:k=>{NF=NUMFMTS[k];commaMode=NF.dec!=="."}})');
  env.store.saved=c.persist.registry(c.persist.PAGE_KEYS); env.store.form=run('()=>({nf:NF.dec+NF.group,toEngine:toInternal,toShown:toDisplay})');
  const readExpr=raw=>{const text=api.asRead(raw),problem=api.formatProblem(raw)||api.asRead.left(raw);
    const form=problem?null:env.engineForm(text);return {text,problem:problem||form.error,sent:form?form.expr:null}};
  return {root,script,a,z,c,env,run,field,set,data,api,readExpr,next,funcs,lines};
}

function monteCarlo(u){
  const it=u.script('it.js'), p=u.script('it-prob.js');
  u.env.A={groupText:u.api.groupText,toDisplay:u.api.toDisplay,commaMode:()=>false};
  const mc=u.run(['(()=>{const H={}, T=tr, TF=trf,chart=()=>null;',
    line(it,'  const NUMS ='),span(it,'  function numIn(','  // ------------------------------------------------------------ exact fractions'),
    fn(it,'showN'),line(it,'  const tidyEq ='),fn(p,'rng'),line(p,'  const S = (x, d)'),
    u.next?span(it,'  const VALUE_UNIT =','  function answerBar(')+'H.valueFor=valueFor;':'',
    'const m=('+span(p,"    { k: 'mc',","\n  ];")+');return {m,tidyEq,valueFor:H.valueFor};})()'].join('\n'));
  u.valueFor=mc.valueFor;
  return async (seed,n=1000000)=>{
    const v={what:'pi',seed:String(seed),n:String(n)};
    const r=await mc.m.compute(v);
    const o={tool:'prob',state:{m:'mc',v},input:mc.m.input(v),answer:mc.tidyEq(r.answer),num:r.val};
    u.api.addToolLine(o); u.env.histNo=u.data.length;
    return u.data.at(-1);
  };
}

// Assertions record the observed builds, including the failures described in review.md.
// UI fixtures have only the properties exercised by these functions. All amounts in ordinary
// rows are fixtures, not answers returned by an Android engine.
let count=0;
const eq=(a,b,name)=>{assert.deepEqual(JSON.parse(JSON.stringify(a)),b,name);count++};
const log=(...x)=>console.log(...x);
const row=(u,expr,result,n)=>({expr,result,n,angle:'rad',msgs:[],base:10,t:u.env.clock.now()});
const classes=()=>({toggle(){},add(){},remove(){},contains(){return false}});
function steps(u){
  const {env,field}=u;
  env.window.addEventListener=()=>{};
  u.run(u.script('qc-steps.js'),'qc-steps.js');
  const st=env.window.QC.steps;
  st.io={field,cell:()=>null,kept:()=>false,tex:()=>null,wait:()=>false,caret(){},
    undo:{classList:classes()},redo:{classList:classes()},put:x=>{field.value=x.v;field.setSelectionRange(x.s,x.e)}};
  env.targetChanged=()=>st.note();
  return st;
}
function defineValues(u,values){
  const {definedVars:v}=u.env;
  v.clear();v.values=new Map(Object.entries(values));v.made=new Map();
  for(const n of v.values.keys())v.add(n);
  // No forced engine aliases. Let vars.engineName choose the default for each name.
  u.c.symbols.useDefined(()=>v,n=>v.funcs.has(n),()=>null,n=>v.values.get(n)??null,()=>undefined);
}
async function input(u){
  const {next,api,field,set,readExpr,c,env}=u,st=steps(u);
  const place=()=>[field.value,field.selectionStart,field.selectionEnd];
  const frac=()=>api.insert(api.FRACTION,0,false);
  const send=t=>{let v=readExpr(t);eq(v.problem,'',t);return v.sent};
  // R01. No selection, caret at end. An ordinary fraction can be deleted or undone.
  for(const [fmt,s,orig,bad] of [
    ['dot','0.123 4','0.1234','(0.123*(4))/(2)'],
    ['dot','0.123 45','0.12345','(0.123*(45))/(2)'],
    ['dot','0.123 456','0.123456','(0*(123456))/(2)'],
    ['dot','1.234\u202f567','1.234567','(1*(234567))/(2)'],
    ['comma','0,123 456','0.123456','[0, (123456)/(2)]'],
    ['space','0,123\u202f456','0.123456','[0, (123456)/(2)]']]){
    api.fmt(fmt);set(s);eq(send(s),orig);eq(send(s+'÷2'),orig+'/2'); st.begin();st.apart();frac();
    let result=field.value;
    if(next){
      eq(field.value.slice(field.selectionStart,field.selectionEnd),'□');
      st.apart();api.insert('2',0,false);
      eq(send(field.value),bad);log('R01',fmt,s,'=>',field.value,'=>',bad);
      st.step(true);eq(field.value,result);st.step(true);eq(place(),[s,s.length,s.length]);
    }else eq(result,s+'(□)/(□)');
  }
  api.fmt('dot');eq(api.groupText('0.123456'),'0.123\u202f456');
  for(const t of ['2^3','#12','12.5','sin(30)']){
    set(t);st.begin();st.apart();frac();
    eq(field.value,next?'('+t+')/(□)':t+'(□)/(□)');
    api.action('del');eq(place(),[t,t.length,t.length]);
  }
  // R04. Process the same function-line branch as commitWork, before the input checks.
  const submit=async s=>next&&c.vars.functionLine(s)?await api.asRead.define(s,true):s;
  for(const [name,canonical] of [['Cos','cos'],['SIN','sin'],['Γ','gamma'],['cos','cos']]){
    const t=name+'(x) = x';set(t);const out=send(await submit(t));
    eq(out,next&&name!==canonical?name+'(x) := x':canonical+'(x) = x');log('R04',t,'=>',out);
  }
  if(next){
    set('f(x) = x^2 + 1');eq(await submit(field.value),'f(x) := x^2 + 1');
    eq(c.vars.functionLine('f(x) = 5'),null);
    defineValues(u,{});env.definedVars.funcs.add('f');
    for(const [choice,t] of [['solve','f(x) = x'],['define','f(x) := x'],[null,'']]){
      env.sheet=async()=>choice;set('f(x) = x');eq(await submit(field.value),t);
    }
    env.definedVars.funcs.clear();
  }
  // R08. The error branch of commitWork returns without exprChanged, hence no steps.note.
  set('f(x)=x');st.begin();st.apart();api.insert('^',0,false);st.apart();
  field.setSelectionRange(2,2);st.caret();const before=place();const after=await submit(field.value);
  eq(!!readExpr(after).problem,true);eq(field.value,next?'f(x):=x^':'f(x)=x^');
  const failed=place();eq(failed[1],next?8:2);st.step(true);const undo=place();st.step(false);
  eq(undo[0],'f(x)=x');eq(field.value,'f(x)=x^');log('R08 before/error/undo/redo',before,failed,undo,place());
  // R06. Exercise the actual click listener and insert routine.
  set('max(900,500');eq(send(field.value),'max(900, 500)');api.updateNextBox();
  if(next){
    eq(env.lastNumEl.hidden,false);env.lastClick();
    eq(field.value.slice(field.selectionStart,field.selectionEnd),'900,500');
    api.insert('9',0,false);eq(field.value,'max(9');log('R06 after 9',field.value);
    set('max(900,500');frac();eq(field.value,'max((900,500)/(□)');
    set('12+345678');env.lastClick();api.insert('9',0,false);eq(field.value,'12+9');
    api.fmt('comma');set('max(900;500');env.lastClick();api.insert('9',0,false);eq(field.value,'max(900;9');api.fmt('dot');
  }
  // R07. Compare the presentation, not a click that actually recalls the original.
  for(const [t,orig,shown,re] of [
    ['√(4) 123','sqrt(4)*123','√4 123','sqrt(4123)'],
    ['√(4 123)','sqrt(4123)','√4 123','sqrt(4123)'],
    ['√(4)±1','sqrt(4)±1','√4±1','sqrt(4±1)']]){
    eq(send(t),orig);const display=api.seenExpr(t);eq(display,next?shown:t);
    eq(send(display),next?re:orig);log('R07',t,orig,'=>',display,'=>',send(display));
  }
  eq(send('x = 5 ft to cm'),next?'x := (5*ft) to cm':'(x = (5*ft)) to cm');
  eq(send("5' 3\" x 2"),next?'((5*ft)+(3*in))*2':'((5*ft)+(3*in))*x*2');
  if(next){
    eq(c.asks.decimalOnly('1980 + 8%','= 2138 + 2/5 = 2138.4'),'= 2138.4');
    eq(c.asks.decimalOnly('1.5+0.25','= 1 + 3/4 = 1.75'),'= 1.75');
    eq(c.asks.decimalOnly('8%/3','= 2/75 ≈ 0.02666'),'= 2/75 ≈ 0.02666');
    eq(c.asks.decimalOnly('1/3+1/6','= 1/2 = 0.5'),'= 1/2 = 0.5');
  }
  eq(['2kx+','k sin(','k x^','k x'].map(t=>c.write.slidersPut(t,{k:'5'})),
    next?['2kx+','k sin(','k x^','(5)*x']:['2*(5)*x','(5)','(5)*x','(5)*x']);
  defineValues(u,{y:'5 ft',a:'5 ft'});
  log('scope: x = y to cm / x = a to cm',send('x = y to cm'),send('x = a to cm'));
  if(next){eq(api.asRead.defining('x = y to cm'),'y to cm');eq(send('x = y to cm'),'(x = y) to cm');eq(send('x = a to cm'),'x := a__v to cm')}
  defineValues(u,{});set('');
}
async function itTests(u){
  const {api,c,env,data,next,set}=u;
  const mc=monteCarlo(u), mem=()=>api.memValue(), ref=t=>api.expandHistRefs(t,env.histNo+1,15);
  const reset=(...rows)=>{data.splice(0,data.length,...rows);env.histNo=Math.max(0,...rows.map(r=>r.n));set('')};
  // R02. Two independent calculations in the same simulated minute. The result of the
  // dependent row is arithmetic supplied by this test. Its expression and CSV are real.
  const a=await mc(51),b=await mc(55);
  eq(a.tin,b.tin);eq(a.result,b.result);eq(a.t,b.t);
  eq([a.input??null,b.input??null],next?['3.139148','3.139152']:[null,null]);
  const fromState=env.store.saved.decode('qalc.it.prob',JSON.parse(JSON.stringify(a.state)),env.store.form());
  eq(fromState.v.seed,'51');
  let rows=[a];if(next)rows.push(row(u,'#1 × 2','6.278296',2));
  const got=api.parseHistoryFile(api.historyCsv(rows));eq(got.bad,0);
  const file=got.lines[0];eq(file.input??null,a.input??null);
  reset(b);
  const there=api.histFileSame(got.lines,data,got.numbered);
  eq(there.size,1);eq(there.differ.size,0);eq(there.get(file).n,2);
  log('R02',a.result,'matched',file.input,'to',b.input);
  if(next){
    const sameMinDiffAnswer={...b,result:b.result+' (other)'};
    eq(api.histFileSame(got.lines,[sameMinDiffAnswer],true).size,0);
    eq(api.histFileSame(got.lines,[{...b,t:b.t+60000}],true).size,0);
    const fresh=got.lines.filter(h=>!there.has(h));
    const kept=got.lines.filter(h=>h.old&&there.has(h)).map(h=>[h.old,there.get(h).n]);
    api.renumberRead(fresh,kept,got.numbered);
    eq(fresh[0].expr,'#2 × 2');eq(fresh[0].result,'6.278296');
    eq(ref(fresh[0].expr).expr,'(3.139152)*2');
    log('R02 appended',fresh[0].expr,fresh[0].result,'vs',ref(fresh[0].expr).expr);
    // An empty history, no deduplication.
    reset();const all=api.parseHistoryFile(api.historyCsv(rows)).lines;
    api.renumberRead(all,[],true);reset(...all);eq(ref(all[1].expr).expr,'(3.139148)*2');
  }else eq(c.value.ofRow(a),null);
  // R05. 'ans' lookup skips the tool, M+ uses the most recent row with the field empty.
  reset(row(u,'3+4','7',1));const approx=await mc(1,10000);
  eq(api.ansSkip(approx),true);eq(api.ansOf(null,2,1).k,0);
  if(next){
    eq(approx.approx,true);eq(approx.input,'3.1364');
    const again=api.parseHistoryFile(api.historyCsv([approx])).lines[0];
    for(const h of [approx,JSON.parse(JSON.stringify(approx)),{...again,n:2}]){
      reset(row(u,'3+4','7',1),h);eq(api.histLineCheck(h)>0,true);eq(h.approx,true);eq(c.value.ofRow(h).exact,true);
      eq(ref('#2 × 2').expr,'(3.1364)*2');eq(ref('#2 × 2').approx.length,0);
      eq(mem().ex,'(3.1364)');eq(mem().refs.length,0);
    }
    log('R05',approx.result,'approx flag',approx.approx,'value',c.value.ofRow(approx),'refs',ref('#2 × 2').approx);
    const tiny=await mc(1,1);eq(!!tiny.approx,false);log('R05 one trial',tiny.result,tiny.input);
  }
  // R03. Feed the numeric fixture that the PCM CD formula would produce after native calculation.
  reset();
  const bytes=44100n*16n*2n*60n/8n;
  api.addToolLine({tool:'pcm',input:'44.1 kHz, 16 bit, 2 ch, 1 min',answer:bytes+' B',
    num:next?u.valueFor({v:String(bytes),approx:false},'B'):undefined});
  env.histNo=1;const pcm=data[0];
  eq(api.histLineCheck(JSON.parse(JSON.stringify(pcm)))>0,true);
  if(!next){eq(c.value.ofRow(pcm),null);eq(mem().ex,'');return}
  eq(pcm.input,'10584000 byte');eq(ref('#1 × 2').expr,'(10584000*byte)*2');
  eq(u.readExpr('byte := 5').sent,'byte__v := 5');
  const csv=api.historyCsv([pcm]);
  defineValues(u,{byte:'5'});
  for(const h of [pcm,{...api.parseHistoryFile(csv).lines[0],n:1}]){
    reset(h);const wrong=ref('#1 × 2');eq(wrong.error,'');eq(wrong.expr,'(10584000*byte__v)*2');
    eq(mem().ex,'(10584000*byte__v)');log('R03',h.input,'=>',wrong.expr,mem().ex);
  }
  defineValues(u,{});eq(ref('#1 × 2').expr,'(10584000*byte)*2');
  for(const [v,unit,expected] of [[{v:'1.75',approx:false},'bit','(1.75*bit__v)*2'],[4n,'s','(4*second)*2'],[9n,'min','(9*minute)*2'],[{n:513n,d:625n},'','(513/625)*2']]){
    reset();api.addToolLine({tool:'prob',input:'fixture',answer:'test',num:u.valueFor(v,unit)});env.histNo=1;
    defineValues(u,unit?{[unit]:'5'}:{});eq(ref('#1 × 2').expr,expected);log('unit check',data[0].input,expected);
  }
  defineValues(u,{});reset();
}
function folds(u){
  const {env,run,script}=u;
  // R10. Feed the state transitions used by kmSync and by the history scroll handler.
  const doc=env.document,attrs={},pad={classList:classes(),parentElement:{classList:classes()}};
  const make=()=>({focus(){doc.activeElement=this},setAttribute(k,v){attrs[k]=v}});
  const f=make(),bar=make(),no=()=>{};
  doc.getElementById=k=>k==='kb-fold'?f:k==='kb-bar'?bar:null;
  doc.activeElement=f;env.requestAnimationFrame=cb=>cb();
  run(script('qc-fold.js'),'qc-fold.js');
  const fold=env.window.QC.fold;
  let page='func';
  fold.io={screen:()=>page,mayScroll:()=>true,pad:()=>pad,hist:{scrollHeight:1600,scrollTop:900},
    pin:no,hiding:no,stick:no,line:()=>no,atEnd:()=>false};
  fold.set(true);eq(fold.by,'hand');eq(attrs['aria-expanded'],'false');eq(doc.activeElement===bar,true);
  fold.scrolled(true,0,350);eq(fold.by,'hand');
  page='easy';fold.screen();eq(fold.on,false);eq(attrs['aria-expanded'],'true');eq(doc.activeElement===f,true);
  page='func';fold.screen();eq(fold.by,'hand');
  page='easy';fold.screen();fold.scrolled(false,480,350);eq(fold.by,'scroll');
  page='func';fold.screen();eq(fold.by,'scroll');fold.scrolled(true,0,350);eq(fold.on,false);
  page='conv';fold.screen();page='func';fold.screen();eq(fold.on,false);
  log('R10 func hand -> easy auto -> func scroll -> end, on =',fold.on);
}
function languages(u){
  const ids=['hide-the-keys.a78927','show-the-keys.3cfd5a','hide.34d8b6','small-letters-above-the-keys.422d10','select-the-last-number.9d8c44','last-number.62c271','rates-from-days-ago.7fb1d8','use-the-sum.5cb1ae'].map(k=>'t.'+k);
  for(const id of ids){
    const at=u.a.indexOf("'"+id+"'");assert(at>0,id);
    const m=/^'[^']+', '([^']+)', '([^']+)'/.exec(u.a.slice(at));
    eq(!!(m&&m[1]&&m[2]),true,id);
  }
  for(const lang of ['de','es','fr','id','it','ko','pt-BR','zh-TW']){
    const f='i18n-'+lang+'.js';u.run(u.script(f),f);const strings=u.env.window.QCALC_I18N[lang]().texts;
    for(const id of ids){eq(!!strings[id]?.trim(),true,lang+'/'+id);if(id.includes('rates-from-days'))eq(strings[id].includes('{0}'),true)}
  }
  log('10 languages: 8 nonempty labels and rate placeholders in translation files');
}
async function uiChecks(u){
  const {next,a,z,run,env,c,api,field,data,set}=u;
  drafts(u);if(!next)return;
  languages(u);folds(u);panelChecks(u);
  // Back priority. Simulate a visible popup, an overlay, a formula keyboard, sheet and panel.
  const order=[];let top=true,keys=true,sheet=true;
  env.QC.ui={back:()=>{if(top){top=false;order.push('overlay');return true}return false}};
  env.QC.wide={on:false};
  Object.assign(env,{varPopEl:{hidden:false},closeVarPop(){env.varPopEl.hidden=true;order.push('var')},
    EK:{box:{},hide:()=>{if(!keys)return false;keys=false;order.push('keys');return true}},wvCancel:null,
    $:x=>({classList:{contains:k=>x==='#sheet'&&sheet}}),closeSheet:()=>{sheet=false;order.push('sheet')},
    panelStack:[1],closePanel:()=>{env.panelStack.pop();order.push('panel')},endHistEdit:()=>false,closeHistSelect:()=>false,CF:{}});
  run(span(a,'  window.qalcBack = function ()','  // ---- (1.18.0'));
  for(let k=0;k<5;k++)eq(env.window.qalcBack(),true);eq(order,['var','overlay','keys','sheet','panel']);
  eq(env.window.qalcBack(),false);log('back',order);
  // Screen dimensions are inputs to applyKeyHints only. No layout is rendered.
  let large=false,flag;env.activeSkin=()=>true;env.fitKeyHints=env.syncKeyHints=()=>{};
  env.document.documentElement={classList:{contains:()=>large,toggle:(_,on)=>{flag=on}}};
  const hints=run(fn(a,'applyKeyHints')+'\napplyKeyHints');
  for(const [height,big,on,want] of [[780,false,true,true],[780,false,false,false],[640,false,true,false],[360,false,true,false],[780,true,true,false]]){
    env.window.innerHeight=height;env.S.key_hints=on;large=big;hints();eq(flag,want);
  }
  defineValues(u,{price:'1250'});env.definedVars.funcs.add('profit');env.definedVars.made.set('function:profit',{expr:'x-1'});
  env.tempFuncs={entries:()=>[],get:()=>null};const chips=run(fn(a,'ownChips')+'\nownChips');
  const own=chips('p');eq(own.map(x=>x.text),['price','profit']);eq(own.every(x=>x.note.length>0),true);
  env.definedVars.funcs.clear();defineValues(u,{});
  // Active row and button eligibility, with fixed box geometry.
  env.LANG='ja';env.MONEY=()=>({cur:'JPY'});
  const unit=run([fn(z,'unitButtons'),fn(z,'addUnit'),span(z,'    function showUnits(body','    const p = panel(id, title'), '({unitButtons,showUnits,addUnit})'].join('\n'));
  eq(unit.unitButtons({currency:true,bigWords:true}),['円','万','億']);
  eq(unit.unitButtons({shares:true,bigWords:true}),['万']);eq(unit.unitButtons({bigWords:true}),[]);
  const rows=[0,1].map(()=>{const s=new Set();return {classList:{add:k=>s.add(k),remove:(...ks)=>ks.forEach(k=>s.delete(k)),contains:k=>s.has(k)}}});
  const body={scrollTop:0,querySelectorAll:()=>rows.filter(r=>r.classList.contains('units-on'))};
  const box={value:'1500円',getBoundingClientRect:()=>({top:42}),focus(){},removeAttribute(){},setSelectionRange(){}};
  for(const r of rows)unit.showUnits(body,r,box);eq(rows.map(r=>r.classList.contains('units-on')),[false,true]);
  unit.addUnit(box,'万');eq(box.value,'1500万円');
  const forms=run(span(z,'  const TYPED_FORMS =','  Bridge.typedForms =')+'\nTYPED_FORMS()');
  eq(forms.length,10);eq(forms.some(x=>x[0]==='bmi'),true);
  for(const f of forms)eq(u.readExpr(f[3].replace(/□$/,'')).problem,'',f[0]);
  // The numeric judgement (a native calculation) is supplied, not exercised.
  data.push(row(u,'10','10',1),row(u,'20','20',2));set('7×+5',2);
  Object.assign(env,{histSel:new Set(data),engineOpts:{shown:()=>({})},closeHistSelect(){},Event:class {},reviewMoment(){},
    selJudge:async l=>({key:env.selKeyFn(l),state:'ok'})});
  env.document.getElementById=()=>field;field.dispatchEvent=()=>{};
  const put=run([line(a,'  const selKindOf ='),line(a,'  const selKey ='),span(a,'  async function putSum(list)','\n  }')+'\n  }','({selKey,putSum})'].join('\n'));
  env.selKeyFn=put.selKey;await put.putSum(data.slice());eq(field.value,'7×(#1 + #2)+5');eq(field.selectionStart,11);eq(field.selectionEnd,11);
  log('tools: 10 examples parsed, chips',own.map(x=>x.text),'sum',field.value,'caret',field.selectionStart);
}
function perf(u){
  const {api,c,env,set,next}=u, digits='7'.repeat(200000), t0=performance.now();
  for(const fmt of ['dot','comma']){
    api.fmt(fmt);
    const h=row(u,digits,digits,1),got=api.parseHistoryFile(api.historyCsv([h]));
    eq(got.bad,0);eq(api.histLineCheck({...got.lines[0],n:1})>0,true);eq(got.lines[0].expr===digits,true);eq(got.lines[0].result===digits,true);
    eq(JSON.parse(JSON.stringify(h)).result===digits,true);
    if(next){
      const t='2+'+digits;eq(c.typed.lastNumber(t),[2,200002]);eq(c.typed.fractionTop(t).text==='('+digits+')',true);
    }
  }
  api.fmt('dot');log('200000 digits, two CSV round trips and controls (ms)',(performance.now()-t0).toFixed(2));
  // R09. A bounded timing sample. Time is diagnostic. No pass/fail based on host speed.
  const ms=n=>{set('1+'+' '.repeat(n)+'1 kg');const t=performance.now();api.updateNextBox();return performance.now()-t};
  ms(60);for(const n of [300,600,1200]){
    const m=[ms(n),ms(n),ms(n)].sort((x,y)=>x-y)[1];log('R09 spaces',n,'median updateNextBox (ms)',m.toFixed(3));
    if(next)eq(env.lastNumEl.hidden,true);
  }
}
function drafts(u){
  const {api,field,env,set,a,run,next}=u, saved=new Map();
  const store=env.store;
  const was=store.persist;store.persist=(k,v)=>saved.set(k,JSON.stringify(store.saved.encode(k,v,store.form())));
  store.kept=(k,d)=>saved.has(k)?store.saved.decode(k,JSON.parse(saved.get(k)),store.form()):d;
  env.debounce=f=>f;env.trimHistory=h=>h;env.QC.now={leave(){}};
  env.step=(k,f)=>f();
  run(line(a,'  const draftNow =')+'\n'+span(a,'  window.qalcPause = function ()','\n  };')+'\n  };');
  const boot=()=>{env.window.qalcPause();set('');run(span(a,"    step('draft',","    step('field',"))};
  set('3+4×5',2);boot();eq([field.value,field.selectionStart,field.selectionEnd],['3+4×5',2,2]);
  api.fmt('comma');set('3,14+2',4);boot();eq([field.value,field.selectionStart],['3,14+2',4]);api.fmt('dot');
  set('12+34567');env.QC.steps.begin();env.QC.steps.apart();api.insert('8',0,false);
  if(next)env.lastClick();else field.setSelectionRange(3,9);
  eq([field.selectionStart,field.selectionEnd],[3,9]);eq(env.QC.steps.state.past.length>0,true);
  boot();eq([field.value,field.selectionStart,field.selectionEnd],['12+345678',3,3]);eq(env.QC.steps.step(true),false);
  api.insert('9',0,false);eq(field.value,'12+9345678');log('R11 after draft boot, typing 9',field.value);
  store.persist=was;set('');
}
function panelChecks(u){
  // Actual box event logic and hide/show timers. Replace geometry, painting and DOM focus by narrow stubs.
  const {env,run,script}=u,s=script('qc-keys.js'),listeners={},timers=[];
  const doc=env.document,host={classList:classes(),append(x){x.parentNode=this}};
  doc.getElementById=()=>null;doc.querySelectorAll=()=>[];
  doc.addEventListener=(name,cb)=>{listeners[name]=cb};
  env.setTimeout=(cb,ms)=>{timers.push([ms,cb])};
  env.MutationObserver=class{observe(){} disconnect(){}};
  env.store.get=(k,d)=>d;
  const ek=run(['(()=>{',span(s,'    let cur = null, was =','    // the line of the caret:'),
    'const grown={disconnect(){}};function showExprKeys(){EK.node.hidden=false} EK.node={hidden:true};EK.bar={hidden:true,classList:{toggle(){}}};',
    span(s,'    function hideExprKeys()','    // (the phone\'s keyboard closed by the phone'),
    'return {EK,show};})()'].join('\n'));
  const b={isConnected:true,tagName:'TEXTAREA',dataset:{fk:'x'},type:'textarea',inputMode:'text',value:'x^2+1',selectionStart:1,selectionEnd:3,
    closest:()=>host,setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b},
    blur(){listeners.focusout({target:this});this.setSelectionRange(0,0)},focus(){listeners.focusin({target:this})}};
  const flush=()=>{for(const [,cb] of timers.splice(0).sort((a,b)=>a[0]-b[0]))cb()};
  listeners.pointerdown({target:b});b.focus();eq(ek.EK.box===b,true);
  eq(ek.EK.hide(),true);flush();eq(ek.EK.box===null,true);eq(ek.EK.bar.hidden,false);eq([b.selectionStart,b.selectionEnd],[1,3]);
  ek.show();flush();eq(ek.EK.box===b,true);eq([b.value,b.selectionStart,b.selectionEnd],['x^2+1',1,3]);
  env.isNote=u.c.answer.isNote;env.lineMessage=m=>m.text;env.QC.give={};
  env.el=(tag,opts,...kids)=>({tag,...opts,kids});doc.body={classList:classes()};
  run(span(u.a,'  QC.give.oldRates =','  // the rates have come:'));
  const msg={type:'warning',text:'It has been 87 days since the exchange rates last were updated.'};
  const mark=env.QC.give.oldRates(msg,false),[small,long]=mark.kids;
  eq(small['aria-hidden'],'true');eq(small.text.includes('87'),true);eq(long.class,'sr-only');
  eq(long.text.endsWith(msg.text),true);mark.onclick();eq([long.className,small.hidden],['',true]);
  log('panel: selection 1..3 retained; rate mark and complete text checked');
}

// Integrity check for the reviewed snapshots. LF / CRLF checkouts are equivalent.
const hashes=[
  {
    "app-1.js": "6d2345dd0c2efa1f2723137f7ace7d6d8ef8d428b0f2fe056e7be155eeb3886c",
    "app-2.js": "ae8f20ac7422ef85ff3df0ceaab1de219d3d102242ce855ac1d08aabdffa93fa",
    "qalc-core.js": "ae6e0925d0abdec1675b6b1a5f70b959e6c641093a713dc4c2aa3388f93b8773",
    "qalc-tex.js": "02c5b15f48374dbc678b66ce3e5e5e23371862745e49fc5259e4e0e2bd140ec8",
    "qalc-voice.js": "0f6cdf5aa6eca5ff015ea86879e23b31c64a466dbd0acef5e24cf60298072b68",
    "qalc-words.js": "8e82dca58d49f7ac4f7cb77732c5e7d49baaab9dc60f96f56f55eeb72adcdc2e",
    "qalc-phrases.js": "b0160482e2351fc5bf82564580d7b194f3ab0ec9c5bff7a6ea23ecc8f0316f87",
    "it.js": "bf61413572c6a9fb81cd8524553267283599d8405e68713991a63ca9e1aa6a36",
    "it-prob.js": "3db967de98c64a6e22abbaf3fc99fb57b9c4ba3c507ac6bc43a6b780a079dcd5",
    "qc-num.js": "72cfcc6ebba10bf5c2be61c89179312ce42f3bb5d37761e87ba38f630d1e0005",
    "qc-steps.js": "f7249d70dee66e1879a7077621ae5c0ddf1f411a997ed6749f8c90aff5fe1695"
  },
  {
    "app-1.js": "2bcad1d85ab3736423a861585a2882e6a25c14f23243a59965ad47ab57884388",
    "app-2.js": "ad3fde60524cdf11c57c4ed2a74a769a215985e465aae6cfce6646a1b996dd9b",
    "qalc-core.js": "0dbd029ea9025d1e7fa8a0d68d85caa1c55d4d3a12b61a37ecc2160ffc60ff17",
    "qalc-tex.js": "02c5b15f48374dbc678b66ce3e5e5e23371862745e49fc5259e4e0e2bd140ec8",
    "qalc-voice.js": "0f6cdf5aa6eca5ff015ea86879e23b31c64a466dbd0acef5e24cf60298072b68",
    "qalc-words.js": "c80a3fe90c8911fdfd660f6d0fe89e4171ea26b3d56c4413d522ccf1200ebd0e",
    "qalc-phrases.js": "6bcbb58f50a6e8e6c56bbfeb2d18a48e95a570493b6501cc1c92427458d77973",
    "it.js": "345f06961d80fe9f680dfcfeb2557b722ee73617448fa7972ae741b644103e16",
    "it-prob.js": "c25750addb84fcad5801de9d1369c11466b593899cc68772f9861538d7dd9735",
    "qc-num.js": "c98f43b7d485a75a09dd7239376dfb733647ab59b5f1709c78e64a5086fc6eb4",
    "qc-steps.js": "f7249d70dee66e1879a7077621ae5c0ddf1f411a997ed6749f8c90aff5fe1695",
    "qc-keys.js": "458984f2f3f473cbb37799314404ed5eeb0e231ec894273e57959f40003f8060",
    "qc-fold.js": "82bcd4172c1b672636805785e77398bc0b92876111ea2cc9041d1a7dbb75236b",
    "i18n-de.js": "d2806e0a9364299cac57b7fae0be1b513f4753eed2708ac2e0e9fff5cf021f7b",
    "i18n-es.js": "97e32e79454f070ede8548669bfe465c6da840b244f6ef35599a7437c7df2a8c",
    "i18n-fr.js": "958fb0bd9628c59bf624a6cbc838362125e843ff2c53b944a79ff1eccb5d85e1",
    "i18n-id.js": "0cbc1e855d5f1abc063888306f79778351146c446e674455f729865d959305dc",
    "i18n-it.js": "1f0637ac195b0be6e3709438951c2aa556777b41e1829412a5d2660e0649bbc7",
    "i18n-ko.js": "7b3bf5be656e8c41868a0ffe85e8b71643d2e7724b51460a989bb438e3e2738a",
    "i18n-pt-BR.js": "68d7f9b549baadb18f6c02eb2831e7828ce1219caa9b7a1a7b01cf37233cc2af",
    "i18n-zh-TW.js": "8ad31480d8073d285e8617451b0ccb11858909c43ea1d4f7633f135689c42a3b"
  }
];
const rev=['2098f9bbcd4e4fbee9eb5edf00a0d51a297764e9','0c8dcaece3040a485b4cddfced6ab3e5f80ea24e'];
async function main(){
  const dirs=process.argv.slice(2);
  if (dirs.length!==2)throw Error('Usage: node repro.cjs <release-2.4.0 root> <feature-next-250 root>');
  log('Node',process.version,'/ these are characterization tests. A match includes the defects.');
  for(let i=0;i<2;++i){
    for(const [name,expected] of Object.entries(hashes[i])){
      const hash=require('node:crypto').createHash('sha256').update(read(dirs[i],name)).digest('hex');
      assert.equal(hash,expected,name+' is not the reviewed file for '+rev[i]);
    }
  }
  for(let i=0;i<2;++i){
    log('\nSnapshot',rev[i]);const u=version(dirs[i]);eq(u.next,i===1);
    await input(u);await itTests(u);await uiChecks(u);perf(u);
    log('cumulative comparisons',count);
  }
  assert.equal(count,456,'incomplete test run');
  log('MATCH',count,'comparisons. R01-R11 recorded. Timings are diagnostic only.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
