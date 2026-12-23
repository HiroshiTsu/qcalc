// Every sign between every two kinds of value (9 m ± 2 cm, 9% ^ 2, 2e3 mod π …), 6,840 of them, asked in the version that is out and in this one, each with its
// own page and engine. What is printed is every pair whose answers differ where the old version said nothing: read by eye, no reason is given by the form of
// the expression (against-why.cjs had hidden 592 of ± under "the answer lost its digits" and others: NG-509 to NG-511; the reviewer, 12-23 17:55).
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a tests/lib | tar -x -C DIR; chmod +x DIR/app/jniLibs/arm64-v8a/*.so
//   node tests/reading/grid-old.cjs DIR [--deg] [--list FILE (one expression a line, instead of the grid)] [--all (also where the old one said something)]
'use strict';
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const argv=process.argv.slice(2),opt=(k)=>{const i=argv.indexOf('--'+k);return i<0?'':argv[i+1]};
const OPTS={ angle: argv.includes('--deg') ? 'deg' : 'rad', approx: 'approximate', fraction: 'off', precision: 20, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false };
const A=['9','9.5','(9)','9 m','9 kg','9%','9°','9 €','x','-9','9!','√9','π','9²','2e3','5 ft','20 °C','9 h','3+4i'],B=['2','2.5','(2)','2 cm','2 g','2%','2‰','2°','2 $','x','-2','2!','√2','π','2²','2e-3','3 in','10 °C','2 min','2i'],SIGNS=[' ± ','±','+',' - ','×','*','÷','/','^',' mod ',' rem ','//',' to ',' ','=','<',' and ',' xor '];
function mk(ROOT){const {pageVm}=require(ROOT+'/tests/lib/page-vm.cjs');const page=pageVm(ROOT+'/app/assets','en-US','dot','en',[],'window.qa = { normalizeExpr, engineForm, formatProblem };',{});
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'grid-'));const p=spawn('qemu-aarch64-static',[ROOT+'/app/jniLibs/arm64-v8a/libqalcengine.so'],{env:Object.assign({},process.env,{HOME:home,QALCULATE_USER_DIR:home+'/q',LANG:'C.UTF-8',TZ:'JST-9',QALC_CURRENCY:'JPY'}),cwd:home,stdio:['pipe','pipe','ignore']});
 let buf='',w=new Map(),n=0;p.stdout.setEncoding('utf8');p.stdout.on('data',d=>{buf+=d;for(let k;(k=buf.indexOf('\n'))>=0;){const l=buf.slice(0,k);buf=buf.slice(k+1);let o;try{o=JSON.parse(l)}catch(e){continue}const f=!o.event&&w.get(o.id);if(f){w.delete(o.id);f(o)}}});
 const send=q=>new Promise(ok=>{const id=++n;w.set(id,ok);p.stdin.write(JSON.stringify(Object.assign({id},q))+'\n')});
 return {init:()=>send({cmd:'init'}),stop:()=>p.kill(),ask:async e=>{let f,pr;try{pr=page.formatProblem(e)||'';f=page.engineForm(page.normalizeExpr(e));}catch(x){return {no:'throws '+String(x).slice(0,60)}}if(f&&f.error)return {no:f.error,pr};const r=await send({cmd:'calc',expr:f.expr!==undefined?f.expr:f,options:OPTS,opts:OPTS,timeout:3000});return {f:f.expr,r:String(r&&r.result||''),m:(r&&r.messages||[]).map(x=>x.text).filter(x=>!/exchange rates|incomplete/.test(x)),pr}}}}
(async()=>{const O=mk(path.resolve(argv[0])),W=mk(path.join(__dirname,'../..'));await O.init();await W.init();
 const L=opt('list')?fs.readFileSync(opt('list'),'utf8').split('\n').filter(Boolean):A.flatMap((a)=>SIGNS.flatMap((o)=>B.map((b)=>a+o+b)));let same=0,oldbad=0,refused=0;const norm=t=>t.replace(/[\s\u00a0\u202f]/g,'').replace(/·/g,'');
 for(const e of L){const o=await O.ask(e),w=await W.ask(e);if(norm(o.r||'')===norm(w.r||'')){same++;continue}
  if((o.no||o.pr||o.m&&o.m.length)){oldbad++;if(!argv.includes('--all'))continue}
  console.log((w.no||w.pr?'REF ':'VAL ')+e+'  | 2.2.0: '+o.r+' | now: '+(w.no||w.pr||w.r)+(w.m&&w.m.length?' {'+w.m[0].slice(0,60)+'}':'')+'  ['+w.f+']');}
 console.log(JSON.stringify({asked:L.length,same,oldbad}));O.stop();W.stop();process.exit(0)})();
