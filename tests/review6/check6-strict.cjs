// QCalc independent review 6. ab2deaa0. Node 24, no files modified and no native evaluation.
// These optional small experiments apply to source in memory, only for the listed fixtures.
// Do not ship them. Each hunk presumes the source layout of this specific revision.
const trial=process.argv.includes('--trial');
function experiment(js){
 if(!trial)return js;
 const sub=(start,old,next)=>{
  const j=js.indexOf(start),i=js.indexOf(old,j);
  assert(j>=0 && i>=j,'Missing anchor '+old);
  js=js.slice(0,i)+next+js.slice(i+old.length);
 };
 const stats='function openStatsTool()',model='function statModels(';
 // 01: sample full numerical fields; no migration of the original store.
 sub(stats,"const saved = store.get('qalc.stats', null) || {};",
  "const saved = store.get('qalc.stats',null)||{}; if(saved.f&&saved.f!==nfKey(NF)&&saved.rows){saved.rows=saved.rows.map(r=>r.map(t=>convertBox(t,saved.f,nfKey(NF),false,[]).t))}");
 sub(stats,"store.set('qalc.stats', { cols:","store.set('qalc.stats', { f:nfKey(NF), cols:");
 // 02: numeric fields only, format both columns the same way.
 sub('function saveTableCsv(', 'full ? cell(csvNum', "t.name==='statistics' && Number.isFinite(statVal(c)) ? cell(String(statVal(c)).replace('.',NF.dec)) : full ? cell(csvNum");
 // 03: local format experiment only. Explicit noans flag and unsigned integer fraction.
 // No expression from an external file is executed. Non-matching values are never treated as expressions.
 // ((2.2.0, D-060【１】) the calls of tr carry the ID of their sentence first)
 sub('function historyCsv()', "tr('t.tool.9a830c', 'Tool', '道具')].map", "tr('t.tool.9a830c', 'Tool', '道具'),'q6_skip','q6_fraction'].map");
 sub('function historyCsv()', "h.n || '', h.tool || ''].map",String.raw`h.n || '', h.tool || '',h.noans?'1':'',h.noans&&/^\d{1,15}\/[1-9]\d{0,14}$/.test(h.input||'')?'r:'+h.input:''].map`);
 sub('function parseHistoryFile(', 'const h = { expr, result: res, approx, base: 10, angle: S.angle, msgs: [], t: t || now - (rows.length - i) };',
  String.raw`const h = { expr, result: res, approx, base: 10, angle: S.angle, msgs: [], t: t || now - (rows.length - i) };
      if(r[head.indexOf('q6_skip')]==='1'){
       h.noans=true;
       const raw=r[head.indexOf('q6_fraction')]||'';
       if(/^r:\d{1,15}\/[1-9]\d{0,14}$/.test(raw)) h.input=raw.slice(2);
      }`);
 // 04: don't discard a conflicting result at the same minute.
 sub('function histFileSame(','.find((x) => !taken.has(x))', '.find((x) => !taken.has(x) && x.result===h.result && !!x.approx===!!h.approx)');
 // 05: expression of a computed regression row only; production should identify the row by type.
 sub(stats,'undefined, { full }); else if (shown)',"shown.startsWith('y = ')?{input:expr}:undefined, { full }); else if (shown)");
 // 06: the number after currency rounding, prior to display rounding.
 sub('function openPriceTool()', 'expr: totalE }', 'expr: totalE, exact: {input:exprIn(total.v),value:total.v,displayOnly:true} }');
 sub('function keepResult(expr, shown','const sv = num(t),','const sv = num(unitWord() && t.endsWith(unitWord())?t.slice(0,-unitWord().length):t),');
 sub('function keepResult(expr, shown','input ? { input } : {}','input ? {input,displayOnly:!!exact?.displayOnly} : {}');
 sub('function refApprox(h, v, prec)', "let d = v ? approxDecimal", "if(h.displayOnly && h.input)return null; let d = v ? approxDecimal");
 // 07: serialize JS numeric literals with all digits available.
 sub(stats,'vs.map(exprNum)','vs.map(exprIn)');
 sub('function distExpr(', 'const E = exprNum;', 'const E = exprIn;');
 // 08: evaluate and show in log space about an observed x instead of multiplying zero by infinity.
 for(const [id,L,label,ja,term] of [['exp','Le','Exponential','指数','x'],['power','Lp','Power','累乗','ln(x)']]){
  const j=js.indexOf('if ('+L+') { const a = Math.exp(',js.indexOf(model)),z=js.indexOf('\n',j);
  assert(j>0&&z>j);
  const row="if ("+L+") {const l="+L+", mid=l.u0+l.dm, u=x=>"+(id==='exp'?'x':'Math.log(x)')+", f=x=>Math.exp(l.mv+l.a*(u(x)-mid)), e='e^('+exprIn(l.mv)+' + '+exprIn(l.a)+' × ("+term+" − '+exprIn(mid)+'))'; out.push(['"+id+"',tr('"+label+"','"+ja+"'),'y = '+e,e,f,statR2(xs,ys,f)])}";
  js=js.slice(0,j)+row+js.slice(z);
 }
 // 09,10: equal observations and the correlation denominator.
 sub('function statOne(', 'const mean = sum / n;', 'const mean = allSame(xs)?xs[0]:sum/n;');
 sub('function statLine(', 'suv / Math.sqrt(suu * svv)', 'Math.max(-1,Math.min(1,(suv/Math.sqrt(suu))/Math.sqrt(svv)))');
 // 11,12: discrete endpoints and invalid text.
 sub('const runDist = async () =>','Math.ceil(a - 1e-9)','Math.ceil(a)');
 sub('const runDist = async () =>','Math.floor(b + 1e-9)','Math.floor(b)');
 sub('const runDist = async () =>','const q = num(at.q, qIn);',
  "const q = num(at.q, qIn); if ((String(at.a||'').trim() && a===null)||(String(at.b||'').trim() && b===null)){distMsg.textContent='Check bounds'; return {rows:[],msg:distMsg.textContent}}");
 // 13: reuse the application validator on the nested digits field.
 sub('function digits() {','function digits() {\n    const d = S.digits, D = DIG_DEF();','function digits(d=S.digits) {\n    const D = DIG_DEF();');
 sub("function backupValue(","const t = typeof x;","if(n==='digits' && plainObj(x)){o[n]=digits(x);continue} const t = typeof x;");
 // 14: admit whole currency units only on inputs represented without loss in this example.
 sub('function splitExact(', 'Math.abs(x - T) > 1e-6 * Math.max(1, Math.abs(x))', 'T/f!==t');
 // 15: guard malformed piece literals in the fixture; actual unit parsing must also cover other locales.
 sub('function openUnitPriceTool(', 'const amount = async (q) => {',String.raw`const amount = async (q) => {
          const bare=String(q).trim().replace(/個$/,'').trim();
          if(/個/.test(bare)||(/^([0-9 ]+)$/.test(bare)&&/ /.test(bare)&&!/^\d{1,3}(?: \d{3})+$/.test(bare)))return null;`);
 return js;
}
// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node check6.cjs <checkout>. This reproduces pre-fix behavior.
const vm=require('node:vm'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.','app/assets');
const cas=fs.existsSync(path.join(root,'cas.js'));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
function setup(locale='ja-JP',numfmt='dot',lang='ja',history=[]){
 const values=new Map(Object.entries({lang,news:'9.99',moved112:true,defaults115:true,settings:{natural:false,auto_rates:false,angle:'rad',numfmt},history}).map(([k,v])=>['qalc.'+k,JSON.stringify(v)]));
 const calls=[],nodes=new Map(),none=()=>{};
 const fake=()=>({parentNode:{append:none,insertBefore:none},style:{setProperty:none,removeProperty:none},classList:{add:none,remove:none,toggle:none,contains:()=>false},dataset:{},value:'',textContent:'',children:[],listeners:{},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},removeEventListener:none,insertBefore:none,prepend:none,replaceChildren:none,after:none,before:none,append:none,remove:none,appendChild:none,setAttribute:none,removeAttribute:none,getAttribute:()=>null,querySelector:()=>null,querySelectorAll:()=>[],getBoundingClientRect:()=>({width:400,height:40}),setSelectionRange:none,focus:none,blur:none,closest:()=>null});
 const find=k=>{if(!nodes.has(k))nodes.set(k,fake()); return nodes.get(k)};
 const s={MutationObserver:class{observe(){}},console:{...console,log:none,info:none,debug:none},URL,URLSearchParams,Intl,TextEncoder,TextDecoder,Blob,performance,
    location:{search:'',reload:()=>undefined},navigator:{language:lang,languages:[lang]},setTimeout:none,clearTimeout:none,setInterval:none,clearInterval:none,requestAnimationFrame:none,cancelAnimationFrame:none,
    matchMedia:()=>({matches:false,addEventListener:none,addListener:none}),addEventListener:none,removeEventListener:none,getComputedStyle:()=>({getPropertyValue:()=>''}),
    innerWidth:412,innerHeight:892,devicePixelRatio:1,localStorage:{get length(){return values.size},key:i=>[...values.keys()][i],getItem:k=>values.get(k)??null,removeItem:k=>values.delete(k),setItem:(k,v)=>values.set(k,v)},
    document:{body:fake(),head:fake(),documentElement:fake(),createElement:fake,createTextNode:fake,createDocumentFragment:fake,addEventListener:none,querySelector:find,querySelectorAll:()=>[],getElementById:k=>find('#'+k)}};
 s.window=s;
 s.QalcNative={
  deviceLocale:()=>locale,appInfo:()=>JSON.stringify({version:'2.0.0',fontScale:1}),startLang:()=>lang,autoRatesAllowed:()=>false,
  giacPresent:()=>true,
  send(t){throw Error('Unexpected native request: '+t.slice(0,120))}
 };
 const ctx=vm.createContext(s);
 const run=(f,code=read(f))=>vm.runInContext(code,ctx,{filename:f});
 if(cas){for(const n of ['math3d.js','engine-bridge.js','cas.js'])run(n)}
 // (refactor/pilot-price-split, 12-15) the core the page loads before app.js (index.html), when the tree has it
 if(fs.existsSync(path.join(root,'qalc-core.js')))run('qalc-core.js');
 // ((2.2.0, refactor/parts-qc) the page's own scripts under QC, after the core. (2.6.0) All that index.html names, no list by hand: a new one was forgotten here
 for(const f of require('../lib/page-scripts.cjs').sourceScripts(root))if(/^qc-/.test(f))run(f);
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 if(fs.existsSync(path.join(root,'words-'+lang+'.js')))run('words-'+lang+'.js'); // (2.3.1, D-195: the page waits for it otherwise)
 const js=experiment(read('app.js'));
 function cut(start,end,from='function simpleTool('){
   const k=js.indexOf(from),i=js.indexOf(start,k),j=js.indexOf(end,i+start.length);
   assert(k>=0&&i>=0&&j>i,start+' to '+end);
   return js.slice(i,j);
 }
 const hook=[
 "simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};toast.undo=()=>{};sheet=async()=>'keep';",
 "window.qa={price:openPriceTool(),unit:openUnitPriceTool(),split:openSplitTool(),loan:openLoanTool(),pct:openPercentTool(),avg:openAvgCostTool(),pos:openPosSizeTool(),time:openTimeTool(),day:openDateTool(),",
 "statVal,statNumAll,statSum,boxAmount,store,statOne,applyNumFmt,insertText,shownBefore,digitsMark,S,saveSettings,ansSkip,ansOf,renumberRead,historyCsv,parseHistoryFile,histFileSame,displayResult,ansBack,backupValue,backupCheck,digits,toolSaved,expandHistRefs,",
 "setFmt:k=>{const old=NF;S.numfmt=k;applyNumFmt();numFmtTools(old);saveSettings()},",
 "importCSV:async(text,how)=>{const prev=sheet, prevSend=Bridge.send;let last=null;try{sheet=async()=>how; Bridge.send=async(op,x)=>{if(op!=='set_ans')throw Error(op);last=x;return {ok:true}};await readHistoryFile(text);return {ans:ansNowIndex(),last}}finally{sheet=prev;Bridge.send=prevSend}},",
 "hist:()=>history,reset:r=>{history=r;numberLines()},",
 "statModels,statLine,statR2,distExpr,fmtDigits,",
 "rows1:(xs,dx)=>{let out=[];const outs={},moreOut={},D={cols:1},row=(_,name,small,shown,expr)=>{out.push({name,shown,expr});return {querySelector:()=>({classList:{add(){}}})}},row2=(_,n,small,l,r)=>out.push([n,l,r]);",
 cut("      const list = (vs) =>", "      const run = () =>", "function openStatsTool()"),
 cut("        const chosenD = !!digitsRule('stats',", "          drawChart(xs, s, dx);","function openStatsTool()"),
 " }return out},",
 "keepFit:async(xs,ys)=>{const sel=statModels(xs,ys)[0],lin=sel,outs={append(){}},el=()=>({}),tapButton=(opt,f)=>({click:f,append(){}}),logFit=false;let seen=null;",
 cut("      const row = (box, name, small, shown, expr, main) => {","      // ((2.1.0, feature/stats-two-values", "function openStatsTool("),
 "const btn="+cut("row(outs, sel === lin ?", ";\n", "function openStatsTool(")+";btn.click();for(let i=0;i<50;i++)await Promise.resolve();return history.at(-1)},",
 "dist:(k,P,fields)=>{const disc=k==='binom'||k==='pois',aIn={setAttribute(){}},bIn=aIn,qIn=aIn,distMsg={},dAt=()=>fields,PT=Object.fromEntries(Object.keys(P).map((n)=>[n,String(P[n])]));", // ((2.2.0, D-060【３】) PT: the parameters as typed (runDist writes them as typed); the fixtures' numbers as their text
 cut("        const at = dAt(), num =","        const [mean, vr] = distMoments", "const runDist = async () =>"),
 "return {rows,msg:distMsg.textContent}},",
 "keep:async r=>{await(resultSheet.length>1?resultSheet(r.name,r.expr,'= '+r.value,r.value,undefined,undefined,undefined,undefined,r.exact):resultSheet({title:r.name,expr:r.expr,shown:'= '+r.value,copy:r.value,value:r.exact}));return history.at(-1)},",
 "backup:async()=>{engineReady=true;userDefs=async()=>({ok:true,variables:[],functions:[]});saveSettings();const b=await backupData(),d=backupCheck(JSON.stringify(b));return [b.keys['qalc.settings'],d.keys.settings['qalc.settings'],d.keys.history['qalc.history']]},",
 "stats:(input)=>{",
 cut("      const saved = store.get('qalc.stats'", "      const snap = ", "function openStatsTool("),
 "if(input){Object.assign(D,input);save()}return D},",
 "statcsv:async(D,mode)=>{let text; const proGate=()=>true; S.digits={csv:mode}; QalcNative.saveFile=(n,m,v)=>{text=v};",
 cut("  function saveTableCsv(t)","\n  }","const csvCell =")+"\n  }",
 cut("        const rows = D.rows.filter((r) =>","\n      });","const csvSave = tapButton({ class: 'btn', text: tr('t.save-as-csv.1d5307', 'Save as CSV'"),
 "let parsed=null;const replaceTable=(cols,r)=>parsed=r,messageSheet=msg=>{throw Error(msg)},readSheet=async o=>{",
 "const isNum=c=>isFinite(statVal(c)),rows=o.rows,cs=o.numeric.slice(0,o.cols),headTouched=false,headRow={},headBox={},headText={};let use=[];",
 cut("          const first = rows.length > 1 ? cs.map(", "          const lines = [trf(", "const readSheet = (o) =>"),
 "return use;};",
 cut("      const takeCsv = async (text, name) =>", "      // ---- the distributions (free)", "const readSheet = (o) =>"),
 "await takeCsv(text,'example.csv');return {text,parsed,values:parsed.map(row=>row.map(t=>statVal(t)))}},",
 "};"].join('\n');
 assert(js.includes('\n  boot();'));run('app.js', js.replace('\n  boot();','\n  '+hook));return s.qa;
}
const log=(id,o)=>console.log(id,JSON.stringify(o));
const defaults=spec=>Object.fromEntries(spec.fields.map(f=>[f.k,typeof f.def==='function'?f.def():f.def??'']));
const run=(spec,v)=>spec.run({...defaults(spec),...v});
process.exitCode=1; // Fail closed on early exit.
(async()=>{
 const a=setup(), c=setup('ja-JP','comma'), b=setup('en-US','dot','en');
 const row=(n,expr,result,extra={})=>({expr,result,t:Date.UTC(2026,11,14,0,12)+n*1000,n,base:10,angle:'rad',msgs:[],...extra});
 const pending=new Set(Array.from({length:15},(_,i)=>String(i+1).padStart(2,'0')));
 const failures=[];
 const check=(id,pass,values)=>{
   assert(pending.delete(id),'Unknown or duplicate R6-'+id);
   log('R6-'+id,{pass,...values});
   if(pass!==true) failures.push('R6-'+id);
 };
 const stats=[[a,['1,234','2,345'],'comma'],[c,['1,234','2,345'],'dot']];
 const moved=stats.map(([api,v,fmt])=>{
   const sums=()=>api.statSum(api.stats().rows.map(r=>api.statVal(r[0])));
   api.stats({cols:1,rows:v.map(x=>[x,''])}); const before=sums();api.setFmt(fmt);
   const after=sums();api.setFmt(fmt==='dot'?'comma':'dot');
   return {before,after,back:sums()};
 });
 check('01',moved.every(r=>r.before===r.after&&r.before===r.back),{moved});
 const data=Array.from({length:100},(_,i)=>[String(i+0.5),String(i+0.5)]);
 const f=await c.statcsv({rows:data,cols:2},'full'),s=await c.statcsv({rows:data,cols:2},'shown');
 const errors=v=>Math.abs(data.length-v.values.length)+v.values.filter(([x,y],i)=>y!==i+0.5||x!==y).length;
 const ctl=await c.statcsv({cols:2,rows:[['1,5','1,5']]},'full');
 check('02',errors(f)===0&&errors(s)===0&&ctl.values[0][1]===1.5,{N:data.length,fullErrors:errors(f),shownErrors:errors(s),input:data[1],before:data[1].map(c.statVal),line:f.text.split('\r\n')[2],after:f.values[1],commaControl:ctl.values[0]});
 const h=setup('ja-JP','dot','ja',[row(1,'7','7')]);
 const u=(await run(h.unit,{p1:'100',q1:'3',p2:'120',q2:'2'})).rows[1];
 const unit=await h.keep(u);
 const get=(api,line)=>({exact:line.input||null,skip:api.ansSkip(line),reference:api.expandHistRefs('#'+line.n+'*3').expr,ansIndex:api.ansOf(null,api.hist().length,1)?.k});
 const before=get(h,unit),json=(await h.backup())[2];
 const q=setup();const sent=await q.importCSV(h.historyCsv(),'replace');const after=get(q,q.hist().at(-1));
 const back=setup('ja-JP','dot','ja',json),restored=get(back,back.hist().at(-1));
 check('03',before.reference==='(100/3)*3'&&before.ansIndex===0&&sent.last?.expr==='7'&&after.reference===before.reference&&after.ansIndex===before.ansIndex&&sent.ans===before.ansIndex,{before,after,sent,viaBackupCheck:restored});
 const source=setup('ja-JP','dot','ja',[row(1,'8','8'),row(2,'ans+1','9'),row(3,'#2*2','18')]);
 const target=setup('ja-JP','dot','ja',[row(1,'1','1'),row(2,'ans+1','2')]);
 const imported=target.parseHistoryFile(source.historyCsv()),same=target.histFileSame(imported.lines,target.hist(),imported.numbered);
 await target.importCSV(source.historyCsv(),'add');
 const sizeFirst=target.hist().length;
 await target.importCSV(source.historyCsv(),'add');
 assert.equal(target.hist().length,sizeFirst);
 const refs=target.expandHistRefs(target.hist().at(-1).expr).expr;
 assert.equal(new Set(target.hist().map(x=>x.n)).size,target.hist().length);
 check('04',refs==='(9)*2',{duplicates:same.size,secondAdded:target.hist().length-sizeFirst,sequence:target.hist().map(x=>[x.n,x.expr,x.result]),refs});
 const fit=await a.keepFit([1,2,3],[2,4,6]),reuse=a.expandHistRefs('#'+fit.n+'+1').expr;
 check('05',reuse==='(2*x)+1',{formula:fit.expr,shown:fit.result,reuse});
 a.store.set('qalc.digits.price',{m:'sig',n:2,zeros:true});
 const mark=a.digitsMark(),r=(await run(a.price,{price:'1499',tax:'10',round:'down'})).rows[0];
 const kept=await a.keep(r);
 check('06',kept.input==='1648'&&kept.approx&&a.expandHistRefs('#'+kept.n+'+1').expr==='(1648)+1',{formula:r.expr,shown:r.value,beforeDisplay:a.shownBefore(r.value,mark),reference:a.expandHistRefs('#'+kept.n+'+1').expr,approx:kept.approx});
 const literal=1000000000001, sum=a.rows1([literal,-1000000000000],0).find(r=>r.name==='合計');
 const norm=a.dist('norm',{mu:0,sd:1},{q:'0.9999999999999'}).rows[0];
 check('07',sum.expr.includes(String(literal))&&norm[2].includes('0.9999999999999'),{sum,normal:[norm[0],norm[2]]});
 const getFit=(start,key)=>a.statModels([start,start+1,start+2],[1,2,4]).find(t=>t[0]===key);
 let failed=0,tried=0;
 for(let k=0;k<=2100;k+=10){tried++;if(!Number.isFinite(getFit(k,'exp')[4](k+1)))failed++}
 const ex=getFit(2024,'exp'),po=getFit(2024,'power');
 check('08',failed===0&&Math.abs(ex[4](2025)-2)<1e-10&&Math.abs(ex[5]-1)<1e-10&&Number.isFinite(po[4](2025)),{tried,failed,center:String(ex[4](2025)),formula:ex[2],R2:String(ex[5]),power:String(po[4](2025))});
 let nz=0;
 for(let i=1;i<=99;i++){const x=i/100,t=a.statOne([x,x,x]); if(t.vp!==0||t.vs!==0)nz++}
 const dev=a.rows1([0.1,0.1,0.1],1).find(r=>r.name==='標準偏差（母集団）');
 check('09',nz===0&&a.statOne([0.1,0.1,0.100001]).vp>0,{N:99,nz,shown:dev.shown});
 const rr=[1,1e90,1e-90].map(m=>{let v=[m,2*m,3*m],r=a.statModels(v,v)[0];return {m,r:String(r[6].r),R2:r[5]}});
 check('10',rr.every(v=>Math.abs(+v.r-1)<1e-12&&+v.r<=1),{rr});
 const bin=(a0,b0)=>a.dist('binom',{n:2,p:0.5},{a:a0,b:b0});
 const lower=bin('1.0000000001','2').rows[0],upper=bin('0','0.9999999999').rows[0];
 check('11',lower[2].includes('− binomdist(1,')&&upper[2].startsWith('binomdist(0,'),{lower,upper});
 const bad=bin('1.2.3','1'),empty=bin('','1');
 check('12',!bad.rows.length&&!!empty.rows.length,{invalid:bad.rows[0]||bad.msg,blank:empty.rows[0]});
 const testDigits={...a.digits(),mode:'sig',n:5,zeros:false,round:'down',csv:'shown'};
 a.S.digits=testDigits;
 const [raw,clean]=await a.backup(); const u2=setup();u2.S.digits=clean.digits;const out=u2.digits();
 const subset=d=>[d.mode,d.n,d.zeros,d.round,d.csv];
 check('13',String(subset(raw.digits))===String(subset(out)),{saved:subset(raw.digits),restored:subset(out),keyKept:!!clean.digits});
 const usd=[];
 for(const total of ['1000.005','5000.005','10000.005','5000.01']){
   const rows=(await run(b.split,{total,n:'3'})).rows;
   usd.push([total,rows.find(row=>row.copy)?.copy||null]);
 }
 check('14',usd.every((r,i)=>i===3?!!r[1]:!r[1]),{usd});
 const amounts=[];
 for(const qty of ['2個3個','2 3','2個','1 000']){
  const m=await run(a.unit,{p1:'100',p2:'100',q1:qty,q2:'4'});
  amounts.push([qty,m.rows?.[1].expr||m.bad||null]);
 }
 check('15',amounts[0][1]==='q1'&&amounts[1][1]==='q1'&&amounts[2][1].includes('/ 2 ')&&amounts[3][1].includes('/ 1000 '),{amounts});
 const synthetic=[];
 for(const line of [row(1,'[1 2 3]','[1 2 3]',{input:'[1 2 3]'}),row(1,'[1 2;3 4]','[1 2;3 4]'),row(1,'x+1=3','x = 2',{cmp:true,input:'2'}),row(1,'1234','1\u202f234')]){
   a.reset([line]);const back=a.parseHistoryFile(a.historyCsv()).lines[0];synthetic.push([line.result,a.insertText(line),a.insertText(back)]);
 }
 const c1=synthetic.length===4 && synthetic.every(([,before,after],i)=>
   before===['[1 2 3]','[1 2;3 4]','2','1234'][i] && after===before);
 log('C1',{pass:c1,synthetic});
 if(!c1)failures.push('C1');
 const clock=[];
 const time=t1=>run(a.time,{t1,t2:'1:00',brk:'0:00'});
 for(const t1 of ['午前12時','午後12時','0:00','12:00']){
   const r=await time(t1);
   const choices=Array.from(r.choices||[],c=>[c[1],c[2]]);
   const actual=r.rows?.[0]?.value;
   const ok=t1.startsWith('午')?
     (r.bad==='t1' && !r.rows?.length && !!r.msg &&
      JSON.stringify(choices)===JSON.stringify([['t1','0:00'],['t1','12:00']])) :
     (!choices.length && actual===(t1==='0:00'?'1:00':'13:00'));
   clock.push({t1,choices,actual,ok});
 }
 const c2=clock.length===4 && clock.every(x=>x.ok===true);
 log('C2',{pass:c2,clock});
 if(!c2)failures.push('C2');
 const complete=pending.size===0 && failures.length===0;
 log('SUMMARY',{complete,missing:[...pending],failed:failures});
 process.exitCode=complete?0:1;
})().catch(e=>{console.error(e);process.exitCode=1});
