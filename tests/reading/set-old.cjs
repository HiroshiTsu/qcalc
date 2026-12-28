// The same texts in an old version and in this one under settings of the page (the angle, the base, the form of complex numbers, fractions, exact, the
// digits, the units), each with its own page, settings and engine: every pair of answers that differs, to be read by eye (NG-317 and NG-318 were found here).
//   node tests/reading/set-old.cjs DIR '{"angle":"deg"}' LIST OUT           (LIST: texts, one a line; OUT: [text, old, new] a line, JSON)
'use strict';
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'../..');const {engineOf,Engine}=require('./engine.cjs');const {pages}=require('./tree-doors.cjs');
const [,,OLD,SET,LIST,OUT]=process.argv,DIR=path.resolve(OLD);process.exitCode=1;/* (until the end: with a folder as . it ended with 0 and had asked nothing) */const set=JSON.parse(SET);const L=fs.readFileSync(LIST,'utf8').split('\n').filter(Boolean);
const BASE={angle:'rad',approx:'auto',fraction:'auto',precision:15,max_decimals:-1,base:10,notation:'auto',units:'optimal',mixed_units:true,complex:'rect',grouping:false,structuring:'simplify'};
(async()=>{const mk=async(root)=>{const E=new Engine(engineOf(root,true));await E.send({cmd:'init'});await E.send({cmd:'set_ans',expr:'7/3',precision:20,keep:true});const P=pages(root).dot;P.connect(q=>E.ask(q));Object.assign(P.S,set);return {E,P}};
const O=await mk(DIR),W=await mk(R);
const ask=async(w,t)=>{let f;try{t=w.P.normalizeJa(t);const no=w.P.formatProblem(t);if(no)return {no:String(no)};f=w.P.engineForm(w.P.normalizeExpr(t))}catch(e){return {no:'throws '+String(e.message).slice(0,80)}}if(f.error)return {no:String(f.error)};
 let r;try{r=await w.P.send('calc',{expr:f.expr,opts:w.P.optsFor(f.expr),store:false,timeout:1200,max_chars:3000})}catch(e){return {no:'throws '+String(e.message).slice(0,80)}}
 if(!r)return {no:'engine'};let s;try{s=w.P.resultText?r.result:r.result}catch(e){}return {r:r.timeout?'TIMEOUT':r.ok?String(r.result):'',a:r.approx?'≈':'',no:r.ok?'':String(r.error||''),m:(r.messages||[]).map(m=>m.type[0]+':'+m.text),f:f.expr}};
const nz=t=>String(t||'').replace(/[\s\u00a0\u202f\u2009]/g,'').replace(/[·×]/g,'*');const out=[];let same=0;
for(const t of L){const o=await ask(O,t),n=await ask(W,t);if(nz(o.r)===nz(n.r)&&!!o.no===!!n.no&&(o.a===n.a)){same++;continue}out.push([t,o,n])}
fs.writeFileSync(OUT,out.map(x=>JSON.stringify(x)).join('\n'));console.log(SET,JSON.stringify({asked:L.length,same,differ:out.length}));process.exit(0)})();
