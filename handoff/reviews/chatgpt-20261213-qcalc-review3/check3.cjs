// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node check3.cjs <checkout>. Pin the source revision before running.
const vm=require('node:vm'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.','app/assets');
const cas=fs.existsSync(path.join(root,'cas.js'));
// --trial is a throwaway experiment on source strings. It does not edit the checkout.
// The ten hypotheses below are limited to these samples. Do not patch a release with this script.
const trial=process.argv.includes('--trial');
function idea(file,js){
 if(!trial)return js;
 function once(a,b){assert.equal(js.split(a).length,2,a);js=js.replace(a,()=>b)}
 if(file==='app.js'){
  // R3-11: skip comment lines when moving references.
  once('lines.map((l) => String(l).replace(NOTE_REF,','lines.map((l) => NOTE_COMMENT.test(l) ? l : String(l).replace(NOTE_REF,');
  // R3-01: only references in imported QCalc notes; leave plain text to its own policy.
  once('else L.splice(end, L.length - end, ...got.lines);',
       "else L.splice(end,L.length-end,...(got.csv==='qcalc'?noteRenumber(got.lines,k=>k>=1&&k<=n?end+k:0):got.lines));");
  // R3-02: simulate refusal by returning a copy of the original. Product UI must report refusal.
  once('const put = add.slice(0, NOTE_MAX - L0.length + 1);',
       'if(add.length+L0.length-1>NOTE_MAX)return L0.slice(); const put=add;');
  // R3-03 and R3-09: identify a whole native table, remove its envelope before counting rows.
  // Limited to same-language round trips with a nonempty first data column and at least two columns.
  // Keep the production table and line-import choices distinct in the final implementation.
  once('      rows = importCsvRows(text);\n      const h = rows[0] || [];',[
   '      rows = importCsvRows(text);',
   '      const h = rows[0] || [];',
   "      const own=h[0]==='#'&&h.length>=3&&rows.length>=4&&rows.every(r=>r.length===h.length)",
   "        &&rows[rows.length-2][0]===tr('Total','合計')&&rows[rows.length-1][0]===tr('Average','平均')",
   "        &&rows.slice(1,-2).every((r,i)=>r[0]===String(i+1));",
   "      if(own)rows=rows.slice(0,-2).map(r=>r.slice(1));"
  ].join('\n'));
  once("        lines = rows.map((r) => String(r[0] === undefined ? '' : r[0]));",
       "        lines = (own ? rows.slice(1) : rows).map(r=>String(r[0]??''));");
  const z=js.indexOf("          if (rows[0][0] === '#') { rows = rows.filter(");
  assert(z>=0);js=js.slice(0,z)+js.slice(js.indexOf('\n',z));
  // R3-04: perform a single scan of the original text only.
  const i=js.indexOf('  function noteExpand(text, names, prev) {'),j=js.indexOf('\n  }',i);
  assert(i>=0&&j>i);
  js=js.slice(0,i)+[
    '  function noteExpand(text,names,prev){',
    "    const token = new RegExp('['+NOTE_NAME_CH+'0-9]+','g');",
    "    return {expr:text.replace(token,k=>Object.prototype.hasOwnProperty.call(names,k)?'('+names[k]+')':k==='ans'&&prev!==null?'('+prev+')':k)};"
  ].join('\n')+js.slice(j);
  // R3-07: group the input before attaching the unit. JS request tests only.
  const k=js.indexOf('        const q = temp ?',js.indexOf('function openConverter()')),l=js.indexOf('\n',js.indexOf('        const expr = ',k));
  assert(k>=0&&l>k);
  const value='$'+'{v}';
  assert.equal(js.slice(k,l).split(value).length,4);
  js=js.slice(0,k)+js.slice(k,l).split(value).join('('+value+')')+js.slice(l);
 }
 if(file==='it.js'){
  // R3-05: exponent handling only. Still need precision and range guards in production.
  const i=js.indexOf('    const dec = Math.max(0, ...G.E.map'),j=js.indexOf('\n',i);
  assert(i>=0&&j>i);
  js=js.slice(0,i)+"    const dec=Math.max(0,...G.E.map(x=>{const [m,e='0']=String(x.w).split('e');return (m.split('.')[1]||'').length-Number(e)}));"+js.slice(j);
  // R3-06: also check the set of vertices affected by relaxations in round n.
  once('let rounds = 0, last = -1;','let rounds = 0, last = -1; const affected=new Set();');
  once('prev[b] = e; ch = true; last = b;', 'prev[b] = e; ch = true; last = b; if(r===n-1)affected.add(b);');
  once('return { dist, prev, neg: es.reverse(), rounds };',
       'for(let i=0;i<n;i++)for(const [a,b] of arcs)if(affected.has(a))affected.add(b); for(const a of affected)dist[a]=-Infinity;return {dist,prev,neg:es.reverse(),rounds,affected};');
  once('if (bf.neg) {','if (bf.neg && bf.affected.has(t)) {');
  once("const grW = (G, x) => (x === Infinity ?", "const grW = (G, x) => (x === -Infinity ? '−∞' : x === Infinity ?");
  // R3-08: a signed third CSV field in dot mode. Production needs the full locale-aware tokenizer.
  once('if (!hasOp(l)) {',"if (!hasOp(l) || (!A.commaMode() && /^[^,;\\t ]+\\s*[,;\\t]\\s*[^,;\\t ]+\\s*[,;\\t]\\s*[-−]\\d+(?:\\.\\d+)?$/.test(l))) {");
 }
 return js;
}
const read=file=>idea(file,fs.readFileSync(path.join(root,file),'utf8'));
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
  send(t){
   const q=JSON.parse(t); calls.push(q);
   // Only the outgoing expression is tested. This value never serves as a reference answer.
   const reply={id:q.id,ok:true,result:'14',messages:[],items:[],variables:[],functions:[]};
   queueMicrotask(()=>s.QalcBridge.receiveText(JSON.stringify(reply)));
  }
 };
 const ctx=vm.createContext(s);
 const run=(f,code=read(f))=>vm.runInContext(code,ctx,{filename:f});
 if(cas){for(const n of ['math3d.js','engine-bridge.js','cas.js'])run(n)}
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 const js=read('app.js');
 function cut(start,end,from='function openNotesTool()'){
   const k=js.indexOf(from), i=js.indexOf(start,k), j=js.indexOf(end,i+start.length);
   assert(k>=0&&i>=0&&j>i,start+' to '+end);
   return js.slice(i,j);
 }
 const paste=cut('          const with_ =','          const plain =');
 const calc=cut('      const run = async (from) => {','\n      };')+'\n      };';
 const tab=cut('      const tableRows =','      // copy, share,');
 const csv=cut('        const sep = commaMode','        const name =','      const exp = (kind) => {');
 const imp=cut('      p.importLines = async','\n      };')+'\n      };';
 const conv=cut('      const convert = debounce','      const showRow =','function openConverter()');
 const hook="engineReady=true;toast=()=>{};sheet=async()=> 'add'; window.review={notePasteRead,importParse,noteRenumber,"+
 "paste:(L0,i,before,after,rows)=>{"+paste+"return with_(rows,false)},"+
 "notes:async(lines)=>{const memo=()=>({lines}),N={seq:0,cache:[]},isTable=()=>false,list={querySelectorAll:()=>[]},msg={};"+calc+"await run(0);return N.cache.map(c=>c.expr??c.err??null)},"+
 "exp:(lines,n=0)=>{const kind='csv',t={cols:[{n:'品名',f:''},{n:'数量',f:''}],rows:Array.from({length:n},(_,i)=>['品'+i,'1'])},memo=()=>({table:t,lines}),N={cache:[]},TB={foot:[]},colName=j=>t.cols[j].n,isTable=()=>!!n;"+tab+csv+"return text},"+
 "append:async(lines,got,choice='add')=>{const p={},m={id:1,lines,title:'test'},memo=()=>m,N={memos:[m]},isTable=()=>false,tlock=()=>'',proGate=()=>true,hasPro=()=>true,save=()=>{},fillPick=save,titleIn={},build=save,run=save,messageSheet=save; sheet=async()=>choice;"+imp+"await p.importLines(got);return m},"+
 "convert:async(raw,kind='Length')=>{const C={seq:0,from:'a',kind,units:[]},vA={value:raw},vB={},uA={value:kind==='fuel'?'km/L':'m'},uB={value:kind==='fuel'?'L/100km':'cm'},outs={},msg={},debounce=f=>f,fmtOut=t=>t;let stored;const showRow=(a,b,c)=>{stored=c};"+conv+"await convert();return {stored,error:msg.textContent,local:kind==='fuel'?vB.value:undefined}}};";
 assert(js.includes('\n  boot();'));
 run('app.js',js.replace('\n  boot();','\n  '+hook));
 return {app:s.review,calc:()=>calls.filter(c=>c.cmd==='calc').map(c=>c.expr)};
}
function graphs(){
 const el=(tag,opts,...kids)=>({tag,...opts,kids,querySelectorAll(){return []},setAttribute(){},addEventListener(){},classList:{toggle(){},add(){},remove(){}},style:{},append(...x){kids.push(...x)}});
 const win={},api={el,tr:(en,ja)=>ja,trf:(en,ja,...a)=>ja.replace(/\{(\d+)\}/g,(_,i)=>a[i]),tapButton:el,commaMode:()=>false,toInternal:x=>x,decSign:x=>x};
 const js=read('it.js');
 vm.runInNewContext(js.replace('  window.QIT.errText =','  A=api;window.q={graphParse,grShortest,grBellman,grDijkstra};window.QIT.errText ='),{window:win,api,console,Node:class{}});
 function inspect(txt,to){
   let g;
   try{g=win.q.graphParse(txt)}catch(e){if(!e.user)throw e;return {error:api.trf(e.en,e.ja,...e.p)}}
   const s=g.V.indexOf('A'),t=g.V.indexOf(to);
   assert(s>=0&&t>=0);
   const out=win.q.grShortest(g,s,t,{vName:i=>g.V[i]});
   const r=g.E.some(e=>e.w<0)?win.q.grBellman(g,s):win.q.grDijkstra(g,s);
   function find(node){if(node?.class==='it-ans-v')return node.text;for(const k of node?.kids||[]){const res=find(k);if(res)return res}}
   return {scale:g.scale,dist:Number.isFinite(r.dist[t])?r.dist[t]/g.scale:String(r.dist[t]),negativeCycle:!!r.neg,answer:find(out)};
 }
 return inspect;
}
const log=(id,o)=>console.log(id,JSON.stringify(o));
// Independent oracle. Three thousand A-to-T queries; repeated topologies across the three groups.
// Always a direct A -> T edge. Other edges are directed and self-loops are excluded.
function matrix(g){
 for(const group of ['positive','tiny','signed']){
   let state=20261213;
   const rnd=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(n*state/4294967296)};
   const names='ABCDT',count=1000,n=names.length;
   let mismatch=0,bounded=0,none=0,falseAlarm=0,miss=0;
   for(let id=0;id<count;id++){
     const d=Array.from(names,(_,i)=>Array.from(names,(_,j)=>i===j?0:Infinity));
     const input=[];
     for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v){
       const present=rnd(100)<30, value=1+rnd(9);
       if(!(u===0&&v===n-1)&&!present)continue;
       const w=group==='signed'?value-4:value;
       d[u][v]=w;
       input.push(names[u]+' -> '+names[v]+' '+(group==='tiny'?'0.000000'+w:String(w)));
     }
     for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
     const unbounded=d.some((row,i)=>d[0][i]<Infinity&&row[i]<0&&row[n-1]<Infinity);
     const got=g(input.join('\n'),'T');
     assert(got.answer,JSON.stringify(got));
     const saysNone=got.answer.includes('最短経路はありません');
     if(unbounded)none++;else bounded++;
     if(saysNone&&!unbounded)falseAlarm++;if(unbounded&&!saysNone)miss++;
     if(saysNone!==unbounded||(!unbounded&&got.dist!==d[0][n-1]/(group==='tiny'?10000000:1)))mismatch++;
   }
   log('matrix',{group,count,bounded,none,mismatch,falseAlarm,miss});
   if(trial)assert.equal(mismatch,0);
 }
}
async function main(){
 const {app:a,calc}=setup();
 const read=txt=>a.importParse(txt,'notes.csv','text/csv');
 const src=read(a.exp(['7','#1*2']));
 const dest=await a.append(['100',''],src);
 log('R3-01',{csv:src.csv,alone:await a.notes(src.lines),after:dest.lines,expanded:await a.notes(dest.lines)});
 const edit=n=>a.paste([...Array(n-1).fill('1'),'1234'],n-1,'12','34',['5','6']).slice(n-1);
 log('R3-02',{at299:edit(299),at300:edit(300),auto:a.notePasteRead(['5','6'])});
 for(const n of [297,298,299,300,301]){
   const r=read(a.exp([],n));
   const table=r.error?null:(await a.append([''],r,'table')).table;
   const intact=!!table && table.rows.length===n && table.rows.every((r,i)=>r.length===2&&r[0]==='品'+i&&r[1]==='1');
   log('R3-03',{rows:n,error:r.error,count:r.n||r.lines.length,restored:table?.rows.length??null,intact});
 }
 log('R3-04',{expanded:await a.notes(['距離 = 5 m','m = 2','距離 * 4','#1 * 4']),control:await a.notes(['距離 = 5 m','n = 2','距離 * 4','#1 * 4'])});
 const g=graphs();
 for(const x of ['0.000001','0.0000001']){
   const out=g('A -> C '+x.replace(/1$/,'9')+'\nA -> B '+x+'\nB -> C '+x,'C');
   const neg=g('A -> B -'+x.replace(/1$/,'2')+'\nB -> A '+x,'B');
   log('R3-05',{x,out,neg});
 }
 const path='A -> T 5\nA -> B 1\nB -> C -2\nC -> B 1';
 log('R3-06',{deadEnd:g(path,'T'),connected:g(path+'\nC -> T 1','T'),noCycle:g(path.replace('-2','-1'),'T')});
 for(const v of ['5','2 + 3','(2 + 3)','1/3']){
   const i=calc().length;
   const c=await a.convert(v);
   log('R3-07',{v,request:calc().slice(i),stored:c.stored,error:c.error});
   log('R3-13',{v,...await a.convert(v,'fuel')});
 }
 for(const text of ['from,to,weight\nA,B,-2\nB,C,3','from,to,weight\nA,B,2\nB,C,3','A -> B -2\nB -> C 3'])log('R3-08',{text,out:g(text,'C')});
 for(const hdr of ['#','ID']){
   const got=read(hdr+',数量\nAA,3\nBB,4\n12,5\n');
   log('R3-09',{hdr,table:(await a.append([''],got,'table')).table});
 }
 const rows=['x-1','y-2'],auto=a.notePasteRead(rows);
 log('R3-10',{rows,auto:auto?.lines,control:a.notePasteRead(['x+1','y+2']),receipt:a.notePasteRead(['りんご 100','みかん 200'])?.lines});
 log('R3-11',{insertBeforeFirst:a.noteRenumber(['7','# レシート #123','// 注文 #12','#1 + 1'],k=>k+1)});
 log('R3-12',{ans:await a.notes(['5','#9','ans+1']),total:await a.notes(['100','#?','合計']),named:await a.notes(['価格=123','価格=#?','価格 * 2'])});
 matrix(g);
}
main().catch(e=>{console.error(e);process.exitCode=1});
