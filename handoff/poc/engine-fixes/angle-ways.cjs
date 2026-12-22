// 答えの分かっている式で、ⓐ（エンジン）と ⓑ（木でラジアンに書く）を比べる。
//   node angle-ways.cjs corpus.json <木のある枝の qalc-core.js> <今のエンジン> <ⓐ のエンジン> <compare-angle だけのエンジン> [式…]
const [CORPUS,CORE,NOW,ANG,CMP,...ONLY]=process.argv.slice(2).map((x,i)=>i<5?require('path').resolve(x):x);
const {spawnSync}=require('child_process');global.window={};const Q0=require(CORE),Q=Q0.tree?Q0:(global.QalcCore||window.QalcCore);
const C=require(CORPUS);
const S=new Set('sin cos tan cot sec csc'.split(' ')),I=new Set('asin acos atan acot asec acsc arcsin arccos arctan arccot arcsec arccsc arg atan2 arctan2'.split(' '));
const UNIT=/^(?:rad|deg|gra|arcmin|arcsec|turn|°)$/;
const has=(n)=>JSON.stringify(n).match(/"(?:name|op)":"([^"]*)"/g)?.some(s=>UNIT.test(s.split('"')[3]));
const num=t=>({k:'num',text:t,a:0,b:0}),pi={k:'name',name:'pi',as:'const',a:0,b:0};
const wrap=(n,x,y)=>({k:'group',a:0,b:0,x:{k:'prod',side:false,a:0,b:0,x:[{op:'',v:{k:'group',x:n,a:0,b:0}},{op:'×',v:x},{op:'/',v:y}]}});
const T=(n,h)=>{if(Array.isArray(n))return n.map(q=>T(q,h));if(!n||typeof n!=='object')return n;const o={};for(const k of Object.keys(n))o[k]=T(n[k],h);
 if(o.k==='call'){const inv=I.has(o.name)||(S.has(o.name)&&o.inverse);if(inv)return wrap(o,num(h),pi);if(S.has(o.name)&&!has(n.args))o.args=[wrap(o.args[0],pi,num(h))].concat(o.args.slice(1));}return o;};
const ask=(eng,list)=>{const out={};for(let s=0;s<list.length;s+=100){const L=list.slice(s,s+100);const r=spawnSync(eng,[],{input:L.map((q,i)=>JSON.stringify({id:i+1,cmd:'calc',expr:q[0],opts:{angle:q[1],approx:'auto',precision:15,base:10},timeout:6000})).join('\n')+'\n',encoding:'utf8',maxBuffer:1e9});for(const l of r.stdout.split('\n'))try{const j=JSON.parse(l);if(j.id)out[s+j.id-1]=j;}catch(e){}}return out;};
const val=j=>{const t=String(j&&j.result||'');const m=/(?:^|[=≈] )([−-]?\d[\d.]*)(?:E([−-]?\d+))?(?:±.*)?$/.exec(t);if(m)return Number(m[1].replace('−','-'))*10**Number((m[2]||'0').replace('−','-'));const f=/^([−-]?\d+)\s?\/\s?(\d+)$/.exec(t);return f?Number(f[1].replace('−','-'))/f[2]:NaN;};
const ways={'今':[NOW,(e,a)=>[e,a]],'ⓐ エンジン':[ANG,(e,a)=>[e,a]],'ⓑ 木（今のエンジン）':[NOW,(e,a)=>{const t=Q.tree.parse(e);const w=Q.write.forEngine(T(t,a==='deg'?'180':'200'));return [typeof w==='string'?w:'undefined','rad'];}]};ways['ⓑ＋compare-angle']=[CMP,ways['ⓑ 木（今のエンジン）'][1]];if(ONLY.length){const L=ONLY;for(const w of Object.keys(ways)){if(w[0]==='ⓑ'&&w.length<8)continue;const o=ask(ways[w][0],L.map(e=>ways[w][1](e,'deg')));L.forEach((e,i)=>((ways.o=ways.o||{})[e]=ways.o[e]||[]).push(w.slice(0,1)+' '+(o[i]||{}).result+((o[i]||{}).messages||[]).map(m=>' !'+m.text).join('').slice(0,80)));}for(const e of L)console.log(e+'\n    '+ways.o[e].join('\n    '));process.exit(0);}
const res={};for(const a of ['deg','gra'])for(const w of Object.keys(ways)){const list=C[a].map(q=>ways[w][1](q.e,a)),o=ask(ways[w][0],list);C[a].forEach((q,i)=>{const v=val(o[i]),x=Number(q.v);const is=!Number.isFinite(v)?'答えなし':Math.abs(v-x)<=1e-6*Math.max(1,Math.abs(x))?'合う':'違う';const k=a+' '+q.k;((res[k]=res[k]||{})[w]=res[k][w]||{合う:0,違う:0,答えなし:0})[is]++;(q.r=q.r||{})[w]=[is,(o[i]||{}).result,list[i][0]];});}
for(const k of Object.keys(res))console.log(k.padEnd(14),Object.entries(res[k]).map(([w,r])=>w+' '+r.合う+'/'+r.違う+'/'+r.答えなし).join(' | '));
