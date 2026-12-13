// --trial is limited to the integration snapshot. Change the code in RAM only.
// This is a comparison experiment, not a patch to install.
const trial=process.argv.includes('--trial');
function experiment(js){
 if(!trial)return js;
 const replace=(within,prior,next)=>{
  const p=js.indexOf(within),i=js.indexOf(prior,p);
  assert(p>=0&&i>=p,prior);
  js=js.slice(0,i)+next+js.slice(i+prior.length);
 };
 const mar='function openMarginTool(', loan='function openLoanTool(', price='function openPriceTool(', simp='function simpleTool(';
 // Limited A03-a proof for dot -> comma on valid whitespace-separated pairs.
 // Other forms require raw text retention and origin-aware parsing before deployment.
 replace("function toolSaved(", "function toolSaved(", String.raw`function mapPairs(s,old){
  if(old!==NUMFMTS.dot || !commaMode || typeof s!=='string')return s;
  const pair=t=>t.split(/\s+/).filter(Boolean);
  const rows=s.split(/\r?\n/).map(pair);
  const valid=t=>/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(t);
  if(!rows.every(row=>row.length===2 && row.every(valid)))return s;
  return rows.map(row=>row.map(t=>t.replace(/,/g,'').replace('.',',')).join(' ')).join('\n')
 }
 function toolSaved(`);
 replace('function toolSaved(', 'if (k !==', "if(k==='buys' && fd?.area)o[k]=mapPairs(o[k],was); if (k !==");
 replace('function numFmtTools(', 't.save();', "if(t.inputs.buys)t.inputs.buys.value=mapPairs(t.inputs.buys.value,was); t.save();");
 // A03-b: a date does not use the numeric separators.
 replace('function toolSaved(', 'fd.opts || fd.area', "fd.opts || fd.area || fd.kind==='date' || fd.kind==='time'");
 replace('function numFmtTools(', '!f.opts && !f.area', "!f.opts && !f.area && f.kind!=='date' && f.kind!=='time'");
 // 01-02: integer test inputs, default two decimals only. Use general decimal arithmetic in production.
 replace(mar,'ratio < th ?','M*100 < th*C ?');
 replace(mar,'base - th / 100 * C','(base*100-th*C)/100');
 replace(mar,'room <= 0 && !gains','room < 0 && !gains');
 replace('function openAvgCostTool(','const P = Tg - N * (A - Tg) / X;', 'const P=(down?Math.floor:Math.ceil)(((X+N)*Tg-N*A)*100/X)/100;');
 // 03-04: exercise the two examples, active fields and error keys.
 replace(price,"price: '1500', off: '10'","price: '1500', off2:'', off: '10'");
 replace(mar,"cash: '1000000', coll: ''","cash: '1000000', oAmt:'', oPl:'', gains:'no', coll: ''");
 replace(price,'if (!(off >= 0 && off <= 100) || !(off2 >= 0 && off2 <= 100))',"if(v.dir==='add' && !(off2>=0 && off2<=100))return {bad:'off2',msg:'割引2を確認'}; if(v.dir==='add' && !(off>=0 && off<=100))");
 // 05-06: use closed forms for remaining balance and principal, and retain raw rows.
 replace(loan,'const rowsT = [];','const rowsT = [], raw=[];');
 replace(loan,'const i = bal * r, pr = monthly - i; bal -= pr; rowsT.push', 'const i=bal*r, pr=monthly*Math.exp(-(n-k+1)*Math.log1p(r)); bal=r?P0*(-Math.expm1(-(n-k)*Math.log1p(r)))/(-Math.expm1(-n*Math.log1p(r))):P0*(n-k)/n; raw.push([k,monthly,pr,i,bal]); rowsT.push');
 replace(loan,'total += pay; bal -= pr; rowsT.push','total += pay; bal=P0*(n-k)/n; raw.push([k,pay,pr,i,bal]); rowsT.push');
 replace(loan,"name: 'loan', head:", "name: 'loan', raw, head:");
 for(const [f,n] of [['function openSavingsTool(','savings'],['function openYieldTool(','growth']]){
  replace(f,'const rowsT = [];','const rowsT = [], raw=[];');
  replace(f,'if (k % 12 === 0 || k === n) rowsT.push','if(k%12===0 || k===n)raw.push([Math.ceil(k/12),paid,bal-paid,bal]); if (k % 12 === 0 || k === n) rowsT.push');
  replace(f,"name: '"+n+"', head:", "name: '"+n+"', raw, head:");
 }
 replace('const shareCount =','v > 0 && Math.abs(v - Math.round(v)) < 1e-9','Number.isSafeInteger(v) && v>=1');
 replace('function openPnlTool(','if (!fs) return','if (!fs || fs.rate>=1) return');
 replace(price,"'e.g. 19,99'","'e.g. 19.99'");
 replace('function openFxStockTool(',"tr('10 shares at 150 USD', '150 ドルの株を 10 株')","tr('10 shares at 150 '+def,'150 '+def+' の株を 10 株')");
 // 11: invalidate the old result synchronously at the time of editing.
 replace(simp,'const run = debounce(async () => {\n        const my = ++seq;', 'const deferred = debounce(async (my) => {');
 replace(simp,'}, 120);\n      p.body.append(chips, main,', "}, 120); const run=()=>{outs.textContent='';tableBox.textContent=''; deferred(++seq)};\n      p.body.append(chips, main,");
 return js;
}
// QCalc component tests on Node. Uses original JS via VM. No Android or native math engine.
// Usage: node check5.cjs <checkout>. This reproduces pre-fix behavior.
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
 if(!['ja','en'].includes(lang))run('i18n-'+lang+'.js');
 const js=experiment(read('app.js'));
 function cut(start,end,from='function simpleTool('){
   const k=js.indexOf(from),i=js.indexOf(start,k),j=js.indexOf(end,i+start.length);
   assert(k>=0&&i>=0&&j>i,start+' to '+end);
   return js.slice(i,j);
 }
 const chips=cut("      const chips = el('div', { class: 'rev-ex tool-chips' },","      const rows = spec.fields.map(box);");
 const hook=[
 "simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};sheet=async()=>'keep';",
 "window.qa={ price:openPriceTool(),unit:openUnitPriceTool(),split:openSplitTool(),loan:openLoanTool(),save:openSavingsTool(),pct:openPercentTool(),avg:openAvgCostTool(),mar:openMarginTool(),pos:openPosSizeTool(),pnl:openPnlTool(),carry:openCarryTool(),yieldTool:openYieldTool(),fx:openFxStockTool(),time:openTimeTool(),boxNum,decSign,MONEY,",
 "date:openDateTool(),",
 "load:(id,spec,previous)=>{if(typeof toolSaved!=='function')return null;store.set('qalc.tool.'+id,previous);return toolSaved(id,spec.fields)},",
 "flip:(id,spec,v,fmt)=>{if(typeof numFmtTools!=='function')return null; const inputs=Object.fromEntries(Object.entries(v).map(([k,value])=>[k,{value}]));const fields=spec.fields.filter(f=>f.k in v);const old=NF;toolBoxes.set(id,{p:{},inputs,fields,save(){}});S.numfmt=fmt;applyNumFmt();numFmtTools(old);toolBoxes.delete(id);return Object.fromEntries(Object.entries(inputs).map(([k,x])=>[k,x.value]))},",
 "race:async spec0=>{let pending,resolveA,saved,current='100',actions=[],shown=[];const debounce=f=>(...args)=>{pending=()=>f(...args)},values=()=>({price:current,tax:'0',dir:'add',off:'',off2:'',round:'down'}),inputs={},msg={},tableBox={},outs={append(){},set textContent(t){actions=[];shown=[]}},el=(t,o,...kids)=>{if(o.class==='geo-val')shown.push(o.text);return {}},tapButton=(o,fn)=>{if(o.text==='履歴に残す')actions.push(fn);return {append(){}}},keepResult=(expr,val)=>{saved=[expr,val]},reviewMoment=()=>{};",
 "const spec={run:async v=>{if(v.price==='100')await new Promise(resolve=>{resolveA=resolve});return spec0.run(v)}};",
 cut("      let seq = 0;", "      p.body.append(chips, main,"),
 "run();const p=pending();current='200';run();resolveA();await p;const interim=[...shown];if(actions[0])actions[0]();await pending();return {current,interim,saved,after:shown}},",
 "keep:async r=>{await resultSheet(r.name,r.expr,'= '+r.value,r.value);const h=history.at(-1);return {expr:h.expr,result:h.result,approx:h.approx,expand:expandHistRefs('#'+h.n+'*3').expr}},",
 "csv:(table,mode)=>{let text; const proGate=()=>true;S.digits={csv:mode}; QalcNative.saveFile=(n,m,v)=>{text=v};",
 cut("  function saveTableCsv(t)","\n  }")+"\n  }",
 "saveTableCsv(table);return text;},",
 "example:async(spec,initial,idx=0)=>{const el=(tag,o,...kids)=>kids,tapButton=(o,h)=>h,rows=[],save=()=>{},showFields=save,run=save,inputs={},chosen={};for(const f of spec.fields){if(f.opts)chosen[f.k]=initial[f.k]??f.def;else inputs[f.k]={value:initial[f.k]??f.def??''}}",
 chips,"chips[idx+1]();const fields={...chosen,...Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value]))};return spec.run(fields)},",
 "};"].join('\n');
 assert(js.includes('\n  boot();'));run('app.js', js.replace('\n  boot();','\n  '+hook));return s.qa;
}
const log=(id,o)=>console.log(id,JSON.stringify(o));
const defaults=spec=>Object.fromEntries(spec.fields.map(f=>[f.k,f.def??'']));
const run=(spec,v)=>spec.run({...defaults(spec),...v});
(async()=>{
 const a=setup(), en=setup('en-US','dot','en'), c=setup('ja-JP','comma'), z=setup();
 const item=(id,pass,data)=>log(id,{pass,...data});
 const first=r=>r.rows?.[0].value??r.msg;
 const numeric=x=>Number(x.replace(/[,円]/g,'').replace('−','-'));
 const buys='1,200 100',d1='R8.11.19';
 const old=await run(a.avg,{buys}), via=c.load('avgcost',c.avg,{f:'.,',buys}), opened=z.flip('avgcost',z.avg,{buys},'comma');
 const after=await run(c.avg,{buys:via?.buys??buys});
 const lines='1,200 100\n900 200', via2=c.load('avgcost',c.avg,{f:'.,',buys:lines});
 const expr2=(await run(c.avg,{buys:via2?.buys??lines})).rows?.at(-1).expr;
 const expr1=after.rows?.at(-1).expr;
 const liveExpr=opened?(await run(z.avg,opened)).rows?.at(-1).expr:null;
 log('A03-a',{pass:via?expr1===old.rows.at(-1).expr&&expr1===liveExpr&&expr2===(await run(a.avg,{buys:lines})).rows.at(-1).expr:null,expr2,liveExpr,before:old.rows.at(-1).value,via,opened,after:after.rows?.at(-1).value,expr:after.rows?.at(-1).expr,route:via?'saved+live':'two formats, same literal'});
 if(via){
  const saved=c.load('date',c.date,{f:'.,',d1}), now=setup().flip('date',a.date,{d1},'comma');
  const r=await run(c.date,{mode:'era',d1:saved.d1});
  item('A03-b',now.d1===d1&&saved.d1===d1&&!!r.rows,{d1,loaded:saved.d1,live:now.d1,result:first(r)});
 }
 const equal=[],wrong=[],allBelow=[];
 for(let t=1;t<=99;t++){
  const v={cash:String(t),entry:'100',now:'100',n:'1',th:String(t),gains:'no'};
  const r=await run(a.mar,v);
  if(r.rows[0].small.includes('下回'))wrong.push(t);
  if(r.rows[2].small.includes('株価によらず'))allBelow.push(t);
  if(t===20||t===29)equal.push([t,r.rows[0].value,r.rows[0].small,r.rows[2].small]);
 }
 const control=[];
 for(const cash of ['19.99','20','20.01'])control.push((await run(a.mar,{cash,entry:'100',now:'100',n:'1',th:'20'})).rows[0].small.includes('下回'));
 item('R5-01',!wrong.length&&!allBelow.length&&String(control)==='true,false,false',{N:99,wrong,allBelow:allBelow.length,equal,control});
 let count=0,violations=0,examples=[];
 for(let t=80;t<=120;t++)if(t!==100)for(let x=1;x<=50;x++){
  const row=(await run(a.avg,{mode:'target',find:'p',n0:'1',a0:'100',x:String(x),goal:String(t)})).rows[0];
  const cents=Math.round(numeric(row.value)*100),total=10000+cents*x;
  if((t<100?1:-1)*(total-t*100*(x+1))>0)violations++;
  if((t===90||t===101)&&x===3)examples.push({t,x,shown:row.value,substitute:total/100/(1+x)});
  count++;
 }
 item('R5-02',violations===0,{count,violations,examples});
 const demo=async(tool,v)=>[first(await a.example(tool,{})),first(await a.example(tool,v))];
 const price=await demo(a.price,{off2:'50'}),margin=await demo(a.mar,{oAmt:'1000000'});
 item('R5-03',price[0]===price[1]&&margin[0]===margin[1],{price,margin});
 const hidden={price:'1100',off2:'120',tax:'10'},bad=await run(a.price,hidden),remove=await run(a.price,{...hidden,dir:'remove'});
 item('R5-04',bad.bad==='off2'&&numericIf(remove)===1000,{bad:bad.bad,remove:first(remove),removeBad:remove.bad});
 function numericIf(r){return r.rows?numeric(r.rows[0].value):null}
 const loan=async(rate,years,amount='1000000',method='equal')=>run(a.loan,{amount,method,rate:String(rate),years:String(years)});
 let residual=0,cases=0,negative=0,extreme;
 for(let rate=10;rate<=90;rate+=10)for(let y=10;y<=100;y+=10){
  const r=await loan(rate,y),last=r.table.rows.at(-1);
  if(numeric(last.at(-1))!==0)residual++;
  if(r.table.rows.some(row=>numeric(row[2])<0))negative++;
  if(rate===50&&y===100)extreme=r.table.rows.slice(-2);
  cases++;
 }
 const normal=(await loan(1,35,'30000000')).table.rows.at(-1);
 item('R5-05',!residual&&!negative&&numeric(normal.at(-1))===0&&numeric(extreme[0][4])>0&&numeric(extreme[1][2])>0,{cases,residual,negative,extreme,normal});
 const zero=await loan(0,1,'1000'),m={monthly:'100',rate:'3',years:'1.5'};
 const tabs=[zero.table,(await run(a.save,m)).table,(await run(a.yieldTool,{...m,mode:'grow'})).table];
 const saved=t=>a.csv(t,'full'), same=tabs.map(t=>saved(t)===a.csv(t,'shown'));
 const csv=saved(tabs[0]).trim().split('\r\n').slice(1),sum=csv.reduce((x,row)=>x+Number(row.split('"')[3]),0);
 item('R5-06',!same.some(Boolean)&&Math.abs(sum-1000)<1e-8,{same,first:csv[0],sum,total:zero.rows.at(-1).value});
 const micro='0.0000000001', avg=await run(a.avg,{buys:'100 '+micro}),carry=await run(a.carry,{amount:'36500',rate:'1',days:'1',n:micro});
 item('R5-07',!!avg.msg&&!!carry.msg,{avg:avg.rows?.[1].value||avg.msg,carry:carry.rows?.at(-1).value||carry.msg});
 const fees=[];
 for(const feeSell of ['100%','110%','100','0.1%']){
  const r=await run(a.pnl,{buy:'100',sell:'120',n:'1',tax:'0',feeSell}); fees.push([feeSell,r.bad||r.rows.at(-1).value]);
 }
 item('R5-08',fees[0][1]==='feeSell'&&fees[1][1]==='feeSell'&&fees[2][1]==='200'&&fees[3][1]!=='feeSell',{fees});
 const ph=en.decSign(en.price.fields.find(f=>f.k==='price').ph),typed=ph.split(' ').at(-1),pr=await run(en.price,{price:typed,tax:'0'});
 item('R5-09',en.boxNum(typed)===19.99,{ph,parsed:en.boxNum(typed),output:first(pr)});
 const [label,values]=en.fx.chips[0];
 item('R5-10',label.includes(values.cur),{home:en.MONEY().cur,label,applied:values.cur});
 const race=await a.race(a.price);
 item('R5-11',!race.saved&&!race.interim.length&&race.after[0]==='200円',race);
 const q=(await run(a.unit,{p1:'100',q1:'3',p2:'2001',q2:'1'})).rows[1];
 log('R5-12',await a.keep(q));
 log('UX',{diff:(await run(a.unit,{p1:'2000',q1:'1',p2:'2001',q2:'1'})).rows[0],years:tabs.slice(1).map(t=>t.rows.map(row=>row[0])),people:(await run(a.split,{total:'3000',n:'3割'})).rows[0]});
})().catch(err=>{console.error(err);process.exitCode=1});
