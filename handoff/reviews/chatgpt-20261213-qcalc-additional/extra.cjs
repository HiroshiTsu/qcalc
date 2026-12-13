// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node extra.cjs <checkout>. This reproduces pre-fix behavior.
const vm=require('node:vm'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.','app/assets');
const cas=fs.existsSync(path.join(root,'cas.js'));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
function setup(history=[],numfmt='dot',lang='ja'){
 const values=new Map(Object.entries({lang,news:'9.99',moved112:true,defaults115:true,settings:{natural:false,auto_rates:false,angle:'rad',numfmt},history}).map(([k,v])=>['qalc.'+k,JSON.stringify(v)]));
 const calls=[],nodes=new Map(),none=()=>{};
 const fake=()=>({parentNode:{append:none,insertBefore:none},style:{setProperty:none,removeProperty:none},classList:{add:none,remove:none,toggle:none,contains:()=>false},dataset:{},value:'',textContent:'',children:[],listeners:{},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},removeEventListener:none,insertBefore:none,prepend:none,replaceChildren:none,after:none,before:none,append:none,remove:none,appendChild:none,setAttribute:none,removeAttribute:none,getAttribute:()=>null,querySelector:()=>null,querySelectorAll:()=>[],getBoundingClientRect:()=>({width:400,height:40}),setSelectionRange:none,focus:none,blur:none,closest:()=>null});
 const find=k=>{if(!nodes.has(k))nodes.set(k,fake()); return nodes.get(k)};
 const s={MutationObserver:class{observe(){}},console:{...console,log:none,info:none,debug:none},URL,URLSearchParams,Intl,TextEncoder,TextDecoder,Blob,performance,
    location:{search:'',reload:()=>events.reload++},navigator:{language:lang,languages:[lang]},setTimeout:none,clearTimeout:none,setInterval:none,clearInterval:none,requestAnimationFrame:none,cancelAnimationFrame:none,
    matchMedia:()=>({matches:false,addEventListener:none,addListener:none}),addEventListener:none,removeEventListener:none,getComputedStyle:()=>({getPropertyValue:()=>''}),
    innerWidth:412,innerHeight:892,devicePixelRatio:1,localStorage:{get length(){return values.size},key:i=>[...values.keys()][i],getItem:k=>values.get(k)??null,removeItem:k=>values.delete(k),setItem:(k,v)=>values.set(k,v)},
    document:{body:fake(),head:fake(),documentElement:fake(),createElement:fake,createTextNode:fake,createDocumentFragment:fake,addEventListener:none,querySelector:find,querySelectorAll:()=>[],getElementById:k=>find('#'+k)}};
 s.window=s;
 s.QalcNative={
  deviceLocale:()=>"ja-JP",appInfo:()=>JSON.stringify({version:'2.0.0',fontScale:1}),startLang:()=>lang,autoRatesAllowed:()=>false,
  giacPresent:()=>true,
  send(t){
   const q=JSON.parse(t); calls.push(q);
   // Only the outgoing expression is tested. This value never serves as a reference answer.
   const reply={id:q.id,ok:true,result:'14',messages:[],items:[],variables:[],functions:[]};
   if(q.cmd==='calc' && q.expr==='diff(x^2*sin(30),x)'){
     const rad=q.opts.angle==='rad';
     if(q.opts.approx==='exact'){
       reply.approx=false;reply.result=rad?'2 × sin(30) × x':'x';reply.input=reply.result;
     }else{
       reply.approx=rad;reply.result=rad?'−1.97606324818572 × x':'x';reply.input=reply.result;
     }
   }
   queueMicrotask(()=>s.QalcBridge.receiveText(JSON.stringify(reply)));
  }
 };
 const ctx=vm.createContext(s);
 const run=(f,code=read(f))=>vm.runInContext(code,ctx,{filename:f});
 if(cas){for(const n of ['math3d.js','engine-bridge.js','cas.js'])run(n)}
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 // Only the UI is stubbed: select Add when prompted and retrieve original tool specifications.
 const hook=`engineReady = true; renderHistory=()=>{}; sheet=async()=> 'add'; toast=()=>{};
 simpleTool=(id,title,spec)=>spec;
 window.review={commit,openPriceTool,openLoanTool,openDateTool,boxNum,applyNumFmt,opts:S,
   expandHistRefs, editDependents, withAns, recalcLine, insertText, historyCsv, parseHistoryFile,
   readHistoryFile, current:()=>history, engineForm,normalizeExpr, lineRefs};
 `;
 const code=read('app.js'); assert(code.includes('\n  boot();'));
 run('app.js',code.replace('\n  boot();','\n  '+hook));
 return {app:s.review,find,calls,C:s.QCAS,calc:()=>calls.filter(c=>c.cmd==='calc').map(c=>c.expr)};
}
const t=new Date(2026,11,13,9,15,0).getTime();
const row=(n,expr,result,extra={})=>({n,expr,result,base:10,t:t+1000*(n%60),...extra});
const show=(id,o)=>console.log(id,JSON.stringify(o));
async function runChecks(){
 const prefix=[row(1,'10','10'),row(2,'20','20'),row(3,'#1+1','11')];
 const source=[...prefix,row(4,'#2+1','21'),row(5,'#4*2','42')];
 const dest=setup(prefix).app;
 await dest.readHistoryFile(setup(source).app.historyCsv());
 const last=dest.current().at(-1), expanded=dest.expandHistRefs(last.expr,last.n).expr;
 show('A01',{after:dest.current().map(h=>[h.n,h.expr,h.result]),expanded});
 assert.equal(expanded,'(11)*2');assert.equal(last.result,'42');assert.equal(dest.current().length,4);
 const clean=setup().app;
 await clean.readHistoryFile(setup(source).app.historyCsv());
 assert.equal(clean.expandHistRefs(clean.current().at(-1).expr,5).expr,'(21)*2');
 const tool=row(3,'','255',{tool:'base',tin:'0xFF',icon:'◆'});
 const b=setup([row(1,'7','7'),row(2,'20','20'),tool,row(4,'ans2+1','8')]);
 const ad=b.app;await ad.recalcLine(3,'ans2+1');
 show('A02',{sent:b.calc(),dep7:ad.editDependents(0,new Set()),dep20:ad.editDependents(1,new Set())});
 assert.equal(b.calc()[0],'(20)+1');assert.equal(ad.editDependents(0,new Set()).length,0);
 const noTool=setup([row(1,'7','7'),row(2,'20','20'),row(3,'ans2+1','8')]).app;
 assert.equal(noTool.withAns('ans2+1',2,15),'(7)+1');
 const nums=setup().app;
 const price=async (p,tax)=> (await nums.openPriceTool().run({price:p,off:'',off2:'',tax,dir:'add',round:'down'})).rows[0];
 const raw='1.5',v0=await price('1000',raw);
 nums.opts.numfmt='comma';nums.applyNumFmt();
 const v1=await price('1000',raw),v2=await price('1000','1,5');
 show('A03',{original:v0.value,sameText:v1.value,localized:v2.value,parsed:nums.boxNum(raw)});
 assert.equal(nums.boxNum(raw),15);assert.equal(nums.boxNum('1,5'),1.5);
 nums.opts.numfmt='dot';nums.applyNumFmt();
 for(const fmt of ['comma','space','dot']){
  const run=async e=>{const x=setup([row(1,'7','7')],fmt);await x.app.commit(e);return {calc:x.calc(),error:x.find('#msg').textContent}};
  const sep=fmt==='dot'?',':';';
  const tight=await run('max(#1'+sep+'2)'),spaced=await run('max(#1'+sep+' 2)');
  show('A04',{fmt,tight,spaced});assert(spaced.calc.length>0);
  assert.equal(tight.calc.length===0,fmt!=='dot');
 }
 const d=setup([row(999999,'7','7'),row(1000000,'10','10')]);
 await d.app.commit('2+#999999');await d.app.commit('2+#1000000');
 const back=d.app.parseHistoryFile(d.app.historyCsv());
 show('A05',{sent:d.calc(),csvNumbers:back.lines.slice(0,2).map(l=>l.old??null)});
 assert(d.calc().includes('2+#1000000'));assert(d.calc().includes('2+(7)'));
 const item=ad.parseHistoryFile(ad.historyCsv()).lines[2];
 show('A06',{old:ad.insertText(tool),after:ad.insertText(item),expr:item.expr,tool:item.tool??null});
 assert.equal(ad.insertText(tool),null);assert.equal(ad.insertText(item),'255');
 const p0=await price('1000000000001','0'),p1=await price('1000000000000','0');
 show('A07',{plusOne:p0.value,base:p1.value,expr:p0.expr});
 assert.equal(p0.value,p1.value);
 const loan=async rate=>nums.openLoanTool().run({method:'equal',amount:'1200000',years:'1',rate});
 for(const rate of ['0','0.000000000001','0.0000000000001']){
  const o=await loan(rate),result=o.rows.map(r=>r.value);
  show('A08',{rate,result,last:o.table.rows.at(-1)});
  if(rate==='0.000000000001')assert(result[1].includes('−'));
 }
 const after=async n=>nums.openDateTool().run({mode:'after',d1:'2026-12-13',n});
 const good=await after('10'),bad=await after('100000000');
 show('A09',[good.rows[0].value,bad.rows[0].value]);assert(bad.rows[0].value.includes('NaN'));
 if(cas){
  const q=setup();
  const trans=x=>q.C.toGiac(q.app.engineForm(q.app.normalizeExpr(x)).expr);
  const root=trans('laplace(√pi*t,t,s)'),grouped=trans('laplace(√(pi)*t,t,s)');
  show('A10',{root,grouped});
  assert.equal(root,'laplace(sqrt(p)*i*t,t,s)');assert.equal(grouped,'laplace(sqrt(pi)*t,t,s)');
  show('probe',{exp:q.C.fromGiac('1.0E-12'),signed:q.C.fromGiac('x+infinity')});
 }
 if(read('app.js').includes('async function exactAgain(')){
  for(const mode of ['rad','deg']){
   const f='diff(x^2*sin(30),x)';
   const q=setup([row(1,f,'old',{angle:'rad'})]);
   q.app.opts.angle=mode;
   const r=await q.app.recalcLine(0,f);
   const requests=q.calls.filter(c=>c.cmd==='calc'&&c.expr===f).map(c=>c.opts.angle);
   show('A11',{mode,requests,storedAngle:r.angle,simulated:r.result,simulatedInput:r.input});
   assert.equal(requests[0],'rad');
   assert.equal(requests[1],process.argv.includes('--A11-fixed')?'rad':mode);
  }
 }
 const langs=cas?['ja','en','de','fr','es','it','pt-BR','zh-TW','ko','id']:['ja','en'];
 for(const lang of langs){
  const z=setup([row(1,'12345+0.25','12345.25',{note:'hey',star:true})],'dot',lang).app;
  const out=z.parseHistoryFile(z.historyCsv()).lines[0];
  assert.equal(out.note,'hey');assert.equal(out.result,'12345.25');assert.equal(out.star,true);assert.equal(out.t,t);
 }
 show('CSV baseline',langs);console.log('Reproduced pre-fix observations. No real engine or WebView.');
}
runChecks().catch(e=>{console.error(e);process.exitCode=1});
