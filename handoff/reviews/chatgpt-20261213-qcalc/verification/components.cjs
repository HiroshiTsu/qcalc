// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node components.cjs <checkout> [--fixed]
const vm=require('node:vm'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.','app/assets');
const cas=fs.existsSync(path.join(root,'cas.js')), fixed=process.argv.includes('--fixed');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
function open(mode='ok',angle='rad',lang='ja',data={},given){
 const values=given||new Map(Object.entries({lang,news:'9.99',moved112:true,defaults115:true,settings:{natural:false,auto_rates:false,angle},...data}).map(([k,v])=>['qalc.'+k,JSON.stringify(v)]));
 const files=new Map(), calls=[],nodes=new Map(), events={cancel:0,giacCancel:0,reload:0}, none=()=>{};
 const fake=()=>({parentNode:{append:none,insertBefore:none},style:{setProperty:none,removeProperty:none},classList:{add:none,remove:none,toggle:none,contains:()=>false},dataset:{},value:'',textContent:'',children:[],listeners:{},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},removeEventListener:none,insertBefore:none,prepend:none,replaceChildren:none,after:none,before:none,append:none,remove:none,appendChild:none,setAttribute:none,removeAttribute:none,getAttribute:()=>null,querySelector:()=>null,querySelectorAll:()=>[],getBoundingClientRect:()=>({width:400,height:40}),setSelectionRange:none,focus:none,blur:none,closest:()=>null});
 const find=k=>{if(!nodes.has(k))nodes.set(k,fake()); return nodes.get(k)};
 const s={MutationObserver:class{observe(){}},console:{...console,log:none},URL,URLSearchParams,Intl,TextEncoder,TextDecoder,Blob,performance,
    location:{search:'',reload:()=>events.reload++},navigator:{language:lang,languages:[lang]},setTimeout:none,clearTimeout:none,setInterval:none,clearInterval:none,requestAnimationFrame:none,cancelAnimationFrame:none,
    matchMedia:()=>({matches:false,addEventListener:none,addListener:none}),addEventListener:none,removeEventListener:none,getComputedStyle:()=>({getPropertyValue:()=>''}),
    innerWidth:412,innerHeight:892,devicePixelRatio:1,localStorage:{get length(){return values.size},key:i=>[...values.keys()][i],getItem:k=>values.get(k)??null,removeItem:k=>values.delete(k),setItem(k,v){if(mode==='undo'&&k==='qalc.resetundo')throw Error('quota');values.set(k,v)}},
    document:{body:fake(),head:fake(),documentElement:fake(),createElement:fake,createTextNode:fake,createDocumentFragment:fake,addEventListener:none,querySelector:find,querySelectorAll:()=>[],getElementById:k=>find('#'+k)}};
 s.window=s;
 s.QalcNative={
  appInfo:()=>JSON.stringify({version:'2.0.0',fontScale:1}),startLang:()=>lang,autoRatesAllowed:()=>false,
  saveFile(n,t,v){events.exportBytes=Buffer.byteLength(v)},cancel(){events.cancel++},giacCancel(){events.giacCancel++},giacPresent:()=>true,
  send(t){
   const q=JSON.parse(t); calls.push(q);
   const r={id:q.id,ok:true,engine:'fixture 5.13.2',ans_defined:mode==='import',variables:[],functions:[],messages:[],items:[]};
   if(q.cmd==='calc'){
    if(mode==='throw'&&q.store&&q.expr==='1+1')throw Error('dispatch');
    r.result='14';
    if(mode==='cancel')r.result='1 / (1 + s²)';
    if(mode==='tail'||mode==='angle')r.result=q.expr.includes('integrate')?'':mode==='tail'?'π² / 12':'−(π × ln(2)) / 2';
    if(mode==='eig')r.result=q.expr.includes('trace(')?'0':q.expr.includes('det(')?'1':'[1  1]';
    if(mode==='reverse')r.result=q.expr.includes(' and ')?(q.expr.includes('> (0)')?'1':'0'):'1';
    if(mode==='twice'){
      if(q.expr.includes('integrate(')){r.result='0.000793650793650794';r.approx=true}
      else if(q.expr.startsWith('abs('))r.result='1';
      else r.result='1/1260 ≈ 0.000793650793650794';
    }
    if(mode==='eig-good')r.result=q.expr.includes('trace(')||q.expr.includes('det(')?'1':'[1  3]';
    if(mode==='range')r.result=q.expr.startsWith('abs(')?'1':'0';
   }
   if(q.cmd==='set_ans')r.set=true;
   queueMicrotask(()=>{s.QalcBridge.receiveText(JSON.stringify(r)); if(q.cmd==='set_ans'&&q.keep)s.QalcBridge.receiveEvent(JSON.stringify({id:q.id,event:'ans',value:q.expr,input:q.expr}))});
  },
  giacSend(t){
   const q=JSON.parse(t);calls.push(q);
   let result='1/(1+s^2)';
   if(mode==='tail'||mode==='angle'){
     if(q.expr.startsWith('integrate('))result=q.expr;
     else if(q.expr.startsWith('qcalc_defint('))result=mode==='tail'?'pi^2/12':'-pi*ln(2)/2';
     else if(q.expr.startsWith('evalf('))result=mode==='tail'?'0.822467033424+sin(y)':'-1.08879304515';
     else result='1';
   }
   if(mode==='eig')result='1,1';
   if(mode==='eig-good')result='3,1';
   if(mode==='twice')result='1/1260';
   if(mode==='reverse'){
    if(q.expr.startsWith('integrate('))result='ln(abs(x-1/2))';
    if(q.expr.startsWith('singular('))result='[1/2]';
    if(q.expr.startsWith('limit('))result=q.expr.includes(',1/2,')?'-infinity':'-ln(2)';
   }
   const reply=()=>s.QalcBridge.receiveGiac(JSON.stringify({id:q.id,ok:true,result}));
   if(mode==='cancel')events.reply=reply;else queueMicrotask(reply);
  }
 };
 const ctx=vm.createContext(s);
 const run=(f,code=read(f))=>vm.runInContext(code,ctx,{filename:f});
 if(cas){for(const n of ['math3d.js','engine-bridge.js','cas.js'])run(n)}
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 // Skip browser startup and painting, exposing the unchanged production handlers.
 const hook=`engineReady = true;
 renderHistory = () => {};
 window.review={commit, backupData,backupApply,backupCheck,backupExport,resetAll,resetUndo,resetKeys,store,fitHistory,history,startEngine,engineOpts,
 busy:()=>committing, lang:LANG, opts: S, ${cas?'casCheck,casKind,casTry,casDefinite,':''} };`;
 const code=read('app.js');assert(code.includes('\n  boot();'));
 run('app.js',code.replace('\n  boot();','\n  '+hook));
 return {app:s.review,events,values,calls,find,s};
}
const turns=()=>new Promise(res=>setImmediate(res));
const prev=[{n:1,expr:'2+3',result:'5',input:'5',t:1}], row=[{n:1,expr:'4+5',result:'9',input:'9',t:2}];
const snap={history:prev,rpn:{stack:[{v:'5',n:1,t:1}]},prog:{ib:16,w:64,signed:false}};
async function test(){

 const doc='計'.repeat(2800000);
 const zData={notes:{memos:[{lines:[doc]}]},'tool.example':{v:doc}};
 const z2=open('multibyte','rad','ja',zData);
 const multibyte=JSON.stringify(await z2.app.backupData());
 await z2.app.backupExport();console.log('UTF8 generated size',multibyte.length,Buffer.byteLength(multibyte),'offered',!!z2.events.exportBytes);
 assert(multibyte.length<16777216&&Buffer.byteLength(multibyte)>16777216);
 assert.equal(!!z2.events.exportBytes,!fixed);
 for(const lang of (cas?['ja','en','de','es','fr','it','ko','zh-TW','id','pt-BR']:['ja','en'])){
   const {app}=open('ok','rad',lang);assert.equal(app.lang,lang);await app.commit('2+3*4');assert.equal(app.history.at(-1).result,'14');
 }
 console.log('PASS mock commit and language initialization (no DOM rendering)',cas?10:2);
 const {app:x,events:ex}=open('backup','rad','ja',snap);
 const d=await x.backupData(),keys=Object.keys(d.keys),restore=(o)=>x.backupCheck(JSON.stringify({format:d.format,version:d.version,...o}));
 const defs=restore({defs:{variables:[{name:'v'}]}}),hist=restore({keys:{'qalc.history':[{expr:'2+2'}]}});
 await x.backupExport();assert(ex.exportBytes>0);delete ex.exportBytes;
 x.history.length=0;
 for(let i=0;i<202;i++)x.history.push({n:i+1,expr:'1'.repeat(19900),result:'1',t:i+1});
 x.fitHistory();const big=JSON.stringify(await x.backupData());
 await x.backupExport();
 if(fixed){assert(!ex.exportBytes);assert.equal(defs.error,'format');assert.equal(hist.error,'format')}
 console.log('BACKUP',JSON.stringify({largeFileOffered:!!ex.exportBytes,exported:keys.filter(k=>['qalc.rpn','qalc.prog'].includes(k)),reset:['settings','history','study','defs','notes'].flatMap(x.resetKeys).filter(k=>['qalc.rpn','qalc.prog'].includes(k)),partialDefs:defs.defs||defs.error,partialHistory:hist.keys?.history||hist.error,exportLen:big.length,readBack:x.backupCheck(big).error||'ok'}));
 for(const mode of ['undo','import','badrow','reset']){
  const {app,values,events}=open(mode==='reset'?'undo':mode,'rad','ja',snap);
  const valid=app.backupCheck(JSON.stringify({format:d.format,version:d.version,keys:{'qalc.history':mode==='badrow'?[{expr:'2+2'}]:row}}));
  if(mode==='reset')await app.resetAll(['history']);else if(!valid.error)await app.backupApply(valid,['history']);
  const next=open(mode,'rad','ja',{},values);await next.app.startEngine();await turns();
  const out={after:next.app.history[0]?.result??null,undo:!!values.get('qalc.resetundo'),reload:events.reload,setAns:next.calls.filter(q=>q.cmd==='set_ans').map(q=>q.expr)};
  console.log(mode,JSON.stringify(out));
  if(mode==='import'){assert.equal(out.after,'9');assert(out.undo);assert.deepEqual(out.setAns,fixed?['9']:[])}
  else assert.equal(out.after,fixed?'5':mode==='undo'?'9':null);
  if(mode==='import'){
    await next.app.resetUndo(next.app.store.get('qalc.resetundo',null));
    const undo=open('import','rad','ja',{},values);await undo.app.startEngine();await turns();
    const sent=undo.calls.filter(q=>q.cmd==='set_ans').map(q=>q.expr);
    console.log('import then Undo',undo.app.history[0].result,'setAns',sent);assert.equal(undo.app.history[0].result,'5');assert.deepEqual(sent,fixed?['5']:[]);
  }
 }
 for(const mode of ['throw',...(cas?['dot','cancel','tail','angle','eig']:[])]){
  const {app,events,calls,find}=open(mode,mode==='angle'?'deg':'rad');
  const input={dot:'partfrac(.,x)',throw:'1+1',cancel:'laplace(sin(t),t,s)',tail:'integrate(ln(1+x)/x,0,1)+sin(y)',angle:'integrate(ln(sin(x)),0,pi/2)',eig:'eigenvalues([[2,1],[1,2]])'}[mode];
  let error;
  const promise=app.commit(input).catch(err=>{error=err.message});
  if(mode==='cancel'){
   await turns();assert(events.reply);
   for(const f of find('#preview').listeners.click)f({});
   events.reply();
  }
  await promise;
  if(mode==='dot'||mode==='throw')await app.commit('2+3*4');
  const reqs=calls.filter(q=>['eval','calc'].includes(q.cmd));
  const out={history:app.history.map(h=>[h.expr,h.result,h.cas?.check]),msg:find('#msg').textContent,stop:[events.cancel,events.giacCancel],requests:reqs.map(q=>[q.cmd,q.expr.slice(0,78),q.opts?.angle,q.store]),busy:app.busy(),error};
  console.log(mode,JSON.stringify(out));
  if(!fixed){
    if(['dot','throw'].includes(mode))assert(app.busy()&&error);
    if(mode==='tail')assert(out.requests.some(q=>q[1]?.startsWith('qcalc_defint(')));
    if(mode==='angle')assert(out.requests.some(q=>q[0]==='eval'));
    if(mode==='cancel')assert(out.stop[1]===0&&out.history.length===1);
    if(mode==='eig')assert.equal(out.history[0][2],'verified');
  }
  if(fixed){
    assert(!error&&!app.busy());
    if(mode==='dot'||mode==='throw')assert.equal(out.history.at(-1)?.[1],'14');
    if(mode==='tail')assert(!out.requests.some(q=>q[1]?.startsWith('qcalc_defint(')));
    if(mode==='angle')assert(!out.requests.some(q=>q[0]==='eval'));
    if(mode==='cancel'){assert(out.stop[1]>0);assert.equal(out.history.length,0);assert(!out.requests.some(q=>q[3]))}
    if(mode==='eig')assert(!out.history.some(h=>h[2]==='verified'));
  }
 }
 if(cas){
   const {app,calls}=open('twice');
   await app.commit('integrate(x^4*(1-x)^5,0,1)');
   const storeCalls=calls.filter(q=>q.cmd==='calc'&&q.store).map(q=>q.expr);
   console.log('double store',JSON.stringify(storeCalls),'history',app.history.length);assert.equal(storeCalls.length,fixed?1:2);
   assert.equal(app.history[0].result,'1/1260 ≈ 0.000793650793650794');
   if (fixed)assert(app.history[0].cas && app.history[0].cas.expr==='1/1260');
   const r=open('reverse');
   const verdict=await r.app.casCheck('integrate(1/(x-1/2),1,0)','0','0',r.app.engineOpts());
   console.log('reversed singular integral',verdict,r.calls.filter(q=>q.cmd==='eval').map(q=>q.expr).join(' '));
   assert.equal(verdict,fixed?'contradicted':'verified');
   const e=open('eig-good');await e.app.commit('eigenvalues([[2,1],[1,2]])');
   assert.equal(e.app.history[0]?.cas?.check,'verified');
   const t=open('range');t.app.opts.max_decimals=0;
   await t.app.casCheck('sum(x,9007199254740992,n,x)','0','0',t.app.engineOpts());
   const points=t.calls.filter(q=>q.expr?.startsWith('(0) where')).map(q=>q.expr.split(' = ').pop());
   const opts=t.calls.find(q=>q.expr?.startsWith('(0) where')).opts;
   console.log('sum points',points.join(','),'approx',opts.approx,'max_decimals',opts.max_decimals);
   assert.equal(new Set(points).size,fixed?5:3);
   if(fixed){assert.equal(opts.max_decimals,-1);assert.equal(opts.approx,'approx')}
   const C=t.s.QCAS;
   for(const expr of ['integrate(ln(1+x)/x,0,1)','integrate(ln(sin(2*x)),0,pi/4)'])assert(C.rulesCall(expr));
   for(const expr of ['laplace(1 2*t,t,s)','sum(x,1,n,x,22)','laplace(t,5,s)','limit(x,0,x,7)','partfrac(1.2.3,x)']){
     console.log('translate',expr,'=>',C.toGiac(expr));
     if(fixed)assert.equal(C.toGiac(expr),null);
   }
   const k=open('ok','rad','ja',{history:[{n:1,expr:'ln(2)',result:'0.'+'6'.repeat(200000),t:1,big:true,prec:200000,approx:true,base:10}]});
   await k.app.startEngine(); await turns();
   const req=k.calls.find(q=>q.cmd==='set_ans');
   assert(req&&req.expr==='0.'+'6'.repeat(200000)&&req.precision===200000&&req.approx);
   console.log('PASS 200000 digits JS set_ans payload only, no native evaluation');
 }
}
test().catch(e=>{console.error(e);process.exitCode=1});
