// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node check4.cjs <checkout>. This reproduces pre-fix behavior.
const vm=require('node:vm'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.','app/assets');
const cas=fs.existsSync(path.join(root,'cas.js'));
const trial=process.argv.includes('--trial');
// Limited experiments in memory. No repository writes. Do not apply the replacements to production.
function ideas(file,js){
 if(!trial)return js;
 function one(a,b){assert.equal(js.split(a).length,2,a);js=js.replace(a,()=>b)}
 function section(left,right,fn){
   const i=js.indexOf(left),j=js.indexOf(right,i+left.length);
   assert(i>=0&&j>i,left);js=js.slice(0,i)+fn(js.slice(i,j))+js.slice(j);
 }
 if(file==='app.js'){
  // 01 temporary safeguard only: retain copy as text. Replace with a typed value picker in the app.
  section('      const row = (box, name, small, shown, expr, main) => {','      const inputAt =',s=>s.replace('if (expr) resultSheet','if (expr && !shown.includes(" / ")) resultSheet'));
  // 02 binomial only: scale each term by the modal mass; compare left and right sums.
  one('function distDiscreteQuantile(k, P, q) {',[
    'function distDiscreteQuantile(k, P, q) {',
    "    if(k==='binom'){",
    '      const {p,n}=P; if(p===1)return n;if(p===0)return 0;',
    '      const m=Math.min(n,Math.floor((n+1)*p)), w=new Float64Array(n+1), upper=new Float64Array(n+2);w[m]=1;',
    '      for(let i=m;i>0;i--)w[i-1]=w[i]*(i/(n-i+1))*((1-p)/p);',
    '      for(let i=m;i<n;i++)w[i+1]=w[i]*((n-i)/(i+1))*(p/(1-p));',
    '      for(let i=n;i>=0;i--)upper[i]=upper[i+1]+w[i];',
    '      let lo=0; for(let i=0;i<=n;i++){lo+=w[i]; if((1-q)*lo>=q*upper[i+1])return i}return n;',
    '    }'
  ].join('\n'));
  // 03 include the signed exponent. Keep this experiment bounded.
  section('  const decimalsOf = (t) =>','\n',()=>"  const decimalsOf=t=>{const [s,e='0']=String(t).split(/[eE]/);const i=s.lastIndexOf(commaMode?',':'.');return Math.min(30,Math.max(0,(i<0?0:s.length-i-1)-Number(e)))};");
  // 04 heuristic for label + number. A header selector is still required in ambiguous cases.
  one('rows[0].some((c) => c && !isNum(c)) ? rows[0] : null','rows[0].every((c) => !c || !isNum(c)) ? rows[0] : null');
  // 05 use exact equality on finite parsed values before centering.
  one('function statLine(us, vs) {','function statLine(us, vs) { if(us.every(x=>x===us[0]))return null;');
  one('return { a, b: mv - a * mu, r: svv > 0 ?', 'return { a, b: mv - a * mu, r: !vs.every(x=>x===vs[0]) && svv > 0 ?');
  one('function statR2(xs, ys, f) {','function statR2(xs, ys, f) { if(ys.every(y=>y===ys[0]))return NaN;');
  // 06 no suppression of small, meaningful slopes in the fitted model.
  one('const L0 = statLine(xs, ys), L = L0 && Object.assign({}, L0, { a: snap(L0.a, 1), b: snap(L0.b, 0) });','const L = statLine(xs,ys);');
  // 07 keep the centered form in both prediction and expression (quadratic only).
  section('      const p2 = snap(c2, 2)',"    } else out.push(['quad'",()=>[
    '      const f=x=>(c2*(x-m)+c1)*(x-m)+c0;',
    "      const aff='(x-('+m+'))',ex='(('+c2+'*'+aff+'+('+c1+'))*'+aff+'+('+c0+'))';",
    "      if([m,c0,c1,c2].every(isFinite))out.push(['quad',tr('Quadratic','2 次式'),'y = '+ex,ex,f,statR2(xs,ys,f)]);"
  ].join('\n')+'\n');
  // 08 Neumaier summation for the one-column sum.
  one('for (const x of xs) { const y = x - c, t = sum + y; c = (t - sum) - y; sum = t; }',
      'for(const x of xs){const t=sum+x;c+=Math.abs(sum)>=Math.abs(x)?(sum-t)+x:(x-t)+sum;sum=t} sum+=c;');
  // 09 stop before replacing existing rows, even on the top-left cell.
  one('if (r === 0 && c === 0) { D.rows = []; D.cols = wide >= 2 ? 2 : 1; }',
      "if(cells.length+r>STAT_MAX){toast('試案　行数超過のため変更なし');return;} if (r === 0 && c === 0) { D.rows = []; D.cols = wide >= 2 ? 2 : 1; }");
  // 10 accept the string from the active language, in addition to existing aliases.
  one('if (/^(today|heute|hoy|',"if (t.toLowerCase()===tr('today','今日').toLowerCase() || /^(today|heute|hoy|");
  // 14 chart checks. Only these small test ranges have been evaluated.
  section('          const start = Math.floor(lo / w +','          const top = Math.max(...counts)',s=>s.replaceAll(' + 1e-9',' + 4*Number.EPSILON'));
  section('          const inside = xs.filter','          const w0 = Math.min(...inside)',s=>s.replaceAll(' - 1e-12','').replaceAll(' + 1e-12',''));
 }
 if(file==='it-num.js'){
  // 11 a single correctly rounded conversion of the decimal literal.
  one('const dNum = (x) => Number(x.m) * Math.pow(10, x.e);',"const dNum = (x) => Number(String(x.m)+'e'+x.e);");
  // 12 restrict the explanation to the complete sample in the UI.
  const guard='/^\\s*1\\s*\\+\\s*1\\s*\\+\\s*1\\/2/.test(v.x)';
  assert.equal(js.split(guard).length,3);
  js=js.replaceAll(guard,"(v.x.replace(/\\s/g,'')==='1+1+1/2+1/6+1/24')");
  // 13 separate zero division and non-real results from actual overflow.
  one("if (!Number.isFinite(x) && Number.isFinite(a) && Number.isFinite(b)) ev.push({ k: 'over', what: t.op });",
      "if(t.op==='/'&&b===0)ev.push({k:'divzero'});else if(Number.isNaN(x))ev.push({k:'domain'});else if(!Number.isFinite(x)&&Number.isFinite(a)&&Number.isFinite(b))ev.push({k:'over',what:t.op});");
  one("const first = (ev, kk) => ev.find((e) => e.k === kk);",
      "const first=(ev,kk)=>ev.find(e=>e.k===kk);if(first(evD,'divzero'))said.push('試案　ゼロ除算');if(first(evD,'domain'))said.push('試案　実数の範囲外');");
 }
 return js;
}
const read=file=>ideas(file,fs.readFileSync(path.join(root,file),'utf8'));
function setup(history=[],numfmt='dot',lang='ja'){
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
  deviceLocale:()=>"ja-JP",appInfo:()=>JSON.stringify({version:'2.0.0',fontScale:1}),startLang:()=>lang,autoRatesAllowed:()=>false,
  giacPresent:()=>true,
  send(t){throw Error('Unexpected native request: '+t.slice(0,120))}
 };
 const ctx=vm.createContext(s);
 const run=(f,code=read(f))=>vm.runInContext(code,ctx,{filename:f});
 if(cas){for(const n of ['math3d.js','engine-bridge.js','cas.js'])run(n)}
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 const js=read('app.js');
 function cut(start,end,from='function openStatsTool()'){
   const k=js.indexOf(from),i=js.indexOf(start,k),j=js.indexOf(end,i+start.length);
   assert(k>=0&&i>=0&&j>i,start+' to '+end);
   return js.slice(i,j);
 }
 const stats=cut('      const inputAt =','      // the points and the line');
 const csv=cut('      const takeCsv =','\n      };')+'\n      };';
 const paste=cut('          const t = (e.clipboardData','\n        });', "function openStatsTool()");
 const hist=cut('          const auto = binStep','          const top = Math.max(...counts)');
 const eq=cut('          const iqr = s.q3','          const w0 = Math.min(...inside)');
 const dist=cut('      const runDist = async () => {','        // the picture: the density');
 const hook=[
  "simpleTool=(id,title,spec)=>spec;",
  "window.qa={LANG,openDateTool,openTimeTool,parseDate,parseHM,decSign,statOne,statLine,statVal,statModels,distDiscreteQuantile,distCheck,exprNum,",
  "example:()=>{const D={cols:1,rows:[['77'],['88']]},setCols=()=>{},el=(tag,o,...values)=>values,tapButton=(o,handler)=>handler;",
 cut("      const save = () => store.set('qalc.stats'",'      const b1 = tapButton'),
 "const before=D.rows.map(r=>r[0]);chips[1]();const saved=store.get('qalc.stats',{});return {before,stored:saved.rows.map(r=>r[0])}},",
 "keep:async([name,shown,expr])=>{const el=()=>({}),tapButton=(o,h)=>({append(){},click:h}),b={append(){}}; sheet=async()=> 'keep';toast=()=>{};renderHistory=()=>numberLines();",
 cut('      const row = (box, name, small, shown, expr, main) => {','      const inputAt ='),
 "const before=history.length;row(b,name,'',shown,expr).click();await Promise.resolve(); await Promise.resolve();if(history.length===before)return null;const h=history.at(-1);return {name,expr:h.expr,result:h.result,n:h.n,reuse:expandHistRefs('#'+h.n+'+1').expr}},",
 "stats:(data,cols=1,model='linear',px='')=>{const D={rows:data.map(x=>Array.isArray(x)?x.map(String):[String(x),'']),cols,model,px},msg={},outs={},moreOut={append(){}},more={},chartBox={},modelRow={append(){}},table={querySelectorAll:()=>[]},hint={},pxIn={setAttribute(){}},drawChart=()=>{},fitLocked=()=>false,tapButton=()=>({classList:{add(){}},append(){}}),out=[],row=(box,name,small,shown,expr)=>{out.push([name,shown,expr]);return {querySelector:()=>({classList:{add(){}}})}};",stats,"run();return {error:msg.textContent,out}},",
  "csv:async (text,cols=1)=>{const D={cols,rows:[]},notes=[],save=()=>{},setCols=save,sheet=async(title,opts)=>opts[0][0],toast=m=>notes.push(m),messageSheet=toast;",csv,"await takeCsv(text,'test.csv');return {rows:D.rows,notes}},",
  "paste:(text,r=0,c=0,cols=1)=>{const D={rows:[['77','']],cols},e={clipboardData:{getData:()=>text},preventDefault(){}},notes=[],save=()=>{},setCols=save,toast=m=>notes.push(m);const perform=()=>{",paste,"};perform();return {rows:D.rows.length,cols:D.cols,last:D.rows.at(-1),notes}},",
  "hist:(xs,bw)=>{const D={bw},lo=Math.min(...xs),hi=Math.max(...xs),bwIn={removeAttribute(){}};let binNow;",hist,"return {w,start,counts}},",
  "box:xs=>{const s=statOne(xs);",eq,"return {out,inside}},",
  "dist:async(k,prm,at)=>{let distSeq=0;const D={dist:{k,P:{[k]:prm}}},dAt=()=>at,distMsg={},distOut={},distChart={},aIn={setAttribute(){}},bIn=aIn,qIn=aIn,resultNumbers=async()=>null,out=[],row=(el,n,t,v,e)=>out.push([n,v,e]);",dist,"};await runDist();return {out,error:distMsg.textContent}},",
  "};"].join('\n');
 assert(js.includes('\n  boot();'));
 run('app.js',js.replace('\n  boot();','\n  '+hook));
 return s.qa;
}
function numberTools(eng=async()=>null){
 const H={A:()=>({toInternal:s=>s,toDisplay:s=>s,commaMode:()=>false,groupText:s=>s}),T:(a,b)=>b,TF:(en,ja,...v)=>ja.replace(/\{(\d+)\}/g,(_,i)=>v[i]),el:()=>({}),table:()=>null,SetErr:en=>Error(en),show:t=>String(t),showN:n=>String(n),eng,numIn:x=>Number(x),clipT:t=>t,modeTool:(key,name,modes)=>modes};
 let modes;
 const Q={h:H,_:{},add:(key,open)=>{modes=open()}};
 vm.runInNewContext(read('it-num.js'),{window:{QIT:Q}});
 return {m:Q._.num,err:(x,k=8)=>modes.find(o=>o.k==='err').compute({x,k:String(k)},{stale:()=>false})};
}
const log=(id,o)=>console.log(id,JSON.stringify(o));
// Exact reference for p=1/2 from binomial coefficients using integer arithmetic.
function quantileHalf(n,u,v){
 const threshold=(1n<<BigInt(n))*u;
 let choose=1n,c=0n;
 for(let i=0;i<=n;i++){c+=choose;if(c*v>=threshold)return i;choose=choose*BigInt(n-i)/BigInt(i+1)}
 throw Error('bad quantile');
}
function test(id,ok,detail){
 log(id,{pass:ok,...detail});
 if(trial)assert(ok,id);
}
async function main(){
 const a=setup();
 const tools=numberTools();
 log('I-01',a.example());
 // Save through the real row handler, resultSheet, keepResult and history reference expansion.
 const data=a.stats([2,4,6,8]).out;
 const paired=data.filter(r=>r[1].includes(' / '));
 paired.push(a.stats([[1,10],[2,20]],2).out.at(-1));
 const kept=[];for(const r of paired)kept.push(await a.keep(r));
 const control=await a.keep(data.find(r=>r[0]==='合計'));
 test('R4-01',kept.length===5&&kept.every(h=>h===null)&&control.reuse==='(20)+1',{kept,control});
 let misses=[];
 for(let n=1;n<=10001;n+=100){
  const actual=a.distDiscreteQuantile('binom',{n,p:0.5},0.5);
  if(actual!==(n-1)/2)misses.push([n,actual]);
 }
 const rq=[];
 for(const [n,p,q,u,v] of [[1,1,'1e-13'],[100,0.5,'1e-13',1n,10n**13n],[10001,0.5,'0.5',1n,2n],[10000,0.5,'0.999999999999',999999999999n,10n**12n]]){
  const r=await a.dist('binom',{n:String(n),p:String(p)},{q});
  rq.push({n,p,q,actual:+r.out[0][1],expected:p===1?n:quantileHalf(n,u,v)});
 }
 test('R4-02',!misses.length&&rq.every(x=>x.actual===x.expected),{oddN:101,wrong:misses.length,first:misses.slice(0,4),examples:rq});
 const vals=xs=>{const out=a.stats(xs).out;return {sum:out[2][1],mean:out[0][1]}};
 const sci=vals(['1e-3','2e-3']),plain=vals(['0.001','0.002']);
 test('R4-03',sci.sum===plain.sum&&sci.mean===plain.mean&&plain.sum==='0.003',{sci,plain});
 const csv='東京,10\n大阪,20\n京都,30', imported=await a.csv(csv),withHeader=await a.csv('場所,金額\n'+csv);
 const pairs=await a.csv('東京,1,10\n大阪,2,20\n京都,3,5',2);
 test('R4-04',JSON.stringify(imported.rows)===JSON.stringify(withHeader.rows)&&pairs.rows.length===3&&pairs.rows[0][0]==='1',{without:imported.rows,withHeader:withHeader.rows,pairs:pairs.rows});
 const equal=Array(3).fill(.1), series=[1,2,3], sameX=a.stats(series.map(y=>[.1,y]),2),sameY=a.stats(series.map(x=>[x,.1]),2);
 let accepted=0;for(let i=1;i<100;i++)if(a.statLine(Array(3).fill(i/100),series))accepted++;
 const short=r=>r.error||r.out.slice(0,3).map(t=>t[1]);
 test('R4-05',accepted===0&&!!sameX.error&&sameY.out[1][1]==='—'&&sameY.out[2][1]==='—',{sameX:short(sameX),sameY:short(sameY),constantAcceptedOf99:accepted});
 const line=n=>a.stats(series.map(x=>[x,n+x]),2,'linear','4').out.slice(0,4).map(r=>r[1]);
 const l=line(100000000000);
 test('R4-06',l[2]==='1.0000'&&l[3]==='100,000,000,004.00',{offset:l,control:line(0)});
 const quad=n=>a.stats([[-1,1],[0,0],[1,1]].map(([x,y])=>[x+n,y]),2,'quad',String(n+2)).out.slice(0,3).map(r=>r[1]);
 const q=quad(1700000000);
 test('R4-07',q[1]==='1.0000'&&q[2]==='4.00',{offset:q,control:quad(0)});
 const sums=[['1e16','1','-1e16'],['1e16','-1e16','1'],['1e14','0.01','-1e14']].map(vals);
 test('R4-08',sums[0].sum==='1'&&sums[1].sum==='1'&&sums[2].sum==='0.01',{sums});
 const paste=n=>a.paste(Array.from({length:n},(_,i)=>String(i+1)).join('\n')),at=paste(2000),over=paste(2001);
 test('R4-09',at.rows===2000&&over.rows===1&&over.last[0]==='77'&&over.notes.length>0,{at,over});
 const failed=[];
 for(const lang of ['ja','en','fr','it','de','id','pt-BR','es','ko','zh-TW']){
   const b=lang==='ja'?a:setup([],'dot',lang),d=b.openDateTool(),today=b.decSign(d.fields.find(f=>f.k==='d1').chips()[0]);
   assert.equal(b.LANG,lang);
   if(!(await d.run({mode:'after',d1:today,n:'0'})).rows)failed.push([lang,today]);
 }
 test('R4-10',failed.length===0,{languages:10,failed});
 const errors={'(-2)^3':[],'ln(1)':[]};
 for(let k=1;k<=30;k++)for(const x of Object.keys(errors)){
   const r=await tools.err(x,k);
   if(!r.table.rows.slice(-2).every(row=>row[1]===(x==='ln(1)'?'0':'−8')))errors[x].push(k);
 }
 test('R4-11',Object.values(errors).every(x=>!x.length),{wrongDigits:errors});
 const trunc=[];
 for(const x of ['1+1+1/2','1+1+1/20','1 + 1 + 1/2 + 1/6 + 1/24'])trunc.push((await tools.err(x)).note);
 test('R4-12',!trunc[0]&&!trunc[1]&&trunc[2].includes('5 項'),{trunc});
 const notes=[];
 for(const x of ['0/0','1/0','(-1)^0.5','1e308 * 10'])notes.push([x,(await tools.err(x)).note]);
 test('R4-13',notes.slice(0,3).every(r=>!r[1].includes('オーバーフロー'))&&notes[3][1].includes('オーバーフロー'),{notes});
 const h=a.hist([0,0.9999999999,1,2],'1'),box=x=>a.box([0,0,0,0,0,0,x]).out;
 const tiny=box(1e-13),controlBox=box(1);
 test('R4-14',h.counts.join()==='2,1,1'&&tiny.length===1&&controlBox.length===1,{hist:h.counts,box:tiny,controlBox});
}
main().catch(e=>{console.error(e);process.exitCode=1});
