const path='/tmp/rxw/tests/regex/load.cjs';
const LD=require(path)(); const C=LD.conv,R=LD.rxb;
let seed=+process.argv[2]||1; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}; const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)); const pick=(a)=>a[ri(0,a.length-1)];
const SIG=['-','.','/',':','(',')','[',']','{','}','*','+','?','^','$','|','\\','#','@',' ','_','&','=','%',"'",'"','<','>','~','`','!',',',';','\t','　','円','￥','€','–','😀','👨‍👩‍👧','é','ß','ー','々','ｱ','０','Ａ'];
const wr=(s,f)=>{let t='';for(let i=0;i<s;i++)t+=f();return t;};
const shape=()=>{const n=ri(1,6),o=[];for(let i=0;i<n;i++){const k=ri(0,5);o.push(k===0?{k:'d',a:ri(1,3)}:k===1?{k:'u',a:ri(1,3)}:k===2?{k:'l',a:ri(1,4)}:k===3?{k:'j',a:ri(1,3)}:{k:'s',t:wr(ri(1,2),()=>pick(SIG))});}return o;};
const inst=(sh,v)=>sh.map((x)=>x.k==='s'?(v&&rnd()<0.06?pick(SIG):x.t):wr(Math.max(1,x.a+(v?ri(-1,2):0)),()=>x.k==='d'?String(ri(0,9)):x.k==='u'?String.fromCharCode(65+ri(0,25)):x.k==='l'?String.fromCharCode(97+ri(0,25)):pick([...'あいうアイウ山田太郎東京都']))).join('');
let N=+process.argv[3]||4000,bad=[],nul=0,forms=0,doubts=0,rem=0,jsbad=0,slow=0;
for(let i=0;i<N;i++){const sh=shape(),g=[inst(sh,false)];let segs; try{ segs=rnd()<0.3&&R.mixed(g[0])||R.fromOne(g[0]);
 for(let j=0;j<ri(0,3);j++){const l=rnd()<0.1?inst(shape(),false):inst(sh,true);const t0=Date.now();const w=R.widen(segs,l);if(Date.now()-t0>200)slow++; if(w)segs=w.segs;else{nul++;segs=R.addForm(segs,l);forms++;} g.push(l);}
 const text=R.joinSegs(segs),f=R.tester(text); if(!f){bad.push(['no tester',g,text]);continue;}
 const miss=g.filter((x)=>!f(x)); if(miss.length)bad.push(['miss',g,text,miss]);
 let re;try{re=new RegExp('^(?:'+text+')$','u');}catch(e){try{re=new RegExp('^(?:'+text+')$');}catch(e2){bad.push(['not a JS regex',g,text,e2.message]);continue;}}
 const m2=g.filter((x)=>!re.test(x)); if(m2.length){jsbad++;if(jsbad<6)bad.push(['js miss',g,text,m2]);}
 const D=R.doubts(segs,g,g.slice()); doubts+=D.length; for(const d of D){if(!f(d.t)||!re.test(d.t))bad.push(['doubt does not match',g,text,d.t]);
  for(const r of R.remedies(segs,d.id,g,[d.t])){rem++;const h=new RegExp('^(?:'+r.text+')$','u');if(!g.every((x)=>h.test(x))||h.test(d.t))bad.push(['remedy wrong',g,d.t,r.text]);}}
 // the boxes read back from the text mean the same
 const back=R.read(text); if(back&&back.segs){const t2=R.write(back);const h=R.tester(t2);if(!h||g.some((x)=>!h(x)))bad.push(['read back',text,t2]);}
 }catch(e){bad.push(['threw',g,e.message,(e.stack||'').split('\n')[1]]);}
}
console.log(JSON.stringify({N,bad:bad.length,nul,forms,doubts,rem,jsbad,slow}));for(const b of bad.slice(0,14))console.log(JSON.stringify(b));
