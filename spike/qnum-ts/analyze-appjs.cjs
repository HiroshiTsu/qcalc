const acorn=require('/opt/npm-tools/node_modules/acorn');const fs=require('fs'),crypto=require('crypto');
const src=fs.readFileSync(process.argv[2],'utf8');const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',locations:true});
const fns=[];(function w(n,par){if(!n||typeof n!=='object')return;if(n.type&&/Function/.test(n.type))fns.push(n);for(const k in n){if(k==='loc')continue;const v=n[k];if(v&&typeof v==='object'){if(Array.isArray(v))v.forEach(x=>w(x));else if(v.type)w(v);}}})(ast);
const L=f=>f.loc.end.line-f.loc.start.line+1;fns.sort((a,b)=>L(b)-L(a));
const b=[0,0,0,0];for(const f of fns){const l=L(f);if(l>=1000)b[3]++;else if(l>=300)b[2]++;else if(l>=100)b[1]++;else if(l>=50)b[0]++;}
console.log('functions',fns.length,'50-99',b[0],'100-299',b[1],'300-999',b[2],'>=1000',b[3]);
console.log('largest',fns.slice(0,8).map(f=>L(f)+'@'+f.loc.start.line).join(' '));
// closure state: let declared directly in the body of the 3 largest functions
for(const f of fns.slice(0,3)){const lets=[];for(const s of (f.body.body||[]))if(s.type==='VariableDeclaration'&&s.kind==='let')for(const d of s.declarations)if(d.id.type==='Identifier')lets.push(d.id.name);
 const set=new Set(lets);let inner=0,touch=0;const use={};
 for(const g of fns){if(g===f||g.start<f.start||g.end>f.end||L(g)>2000)continue;inner++;const seen=new Set();(function w(n){if(!n||typeof n!=='object')return;if(n.type==='Identifier'&&set.has(n.name))seen.add(n.name);for(const k in n){if(k==='loc')continue;const v=n[k];if(v&&typeof v==='object'){if(Array.isArray(v))v.forEach(w);else if(v.type)w(v);}}})(g.body);if(seen.size)touch++;for(const x of seen)use[x]=(use[x]||0)+1;}
 console.log('fn@'+f.loc.start.line,'len',L(f),'closure lets',lets.length,'inner functions',inner,'touching them',touch,'top:',Object.entries(use).sort((a,b)=>b[1]-a[1]).slice(0,8).map(e=>e[0]+'='+e[1]).join(' '));}
const norm=n=>{const t=[];for(const tok of acorn.tokenizer(src.slice(n.start,n.end),{ecmaVersion:'latest'}))t.push(tok.type.label==='name'?'N':tok.type.label==='num'?'0':tok.type.label==='string'||tok.type.label==='template'?'S':tok.value!==undefined?String(tok.value):tok.type.label);return t.join(' ');};
const h={};for(const f of fns)if(L(f)>=8&&L(f)<400){const k=crypto.createHash('md5').update(norm(f)).digest('hex');(h[k]=h[k]||[]).push(f.loc.start.line);}
const cl=Object.values(h).filter(v=>v.length>1);console.log('clone groups (>=8 lines, same shape)',cl.length,'functions',cl.reduce((a,v)=>a+v.length,0),'e.g.',cl.slice(0,6).map(v=>v.join('/')).join(' '));
