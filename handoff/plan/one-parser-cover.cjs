// Which pieces of tree.ts and write.ts the random expressions never reach (V8 coverage, 2.2.1): NODE_V8_COVERAGE=DIR node tests/reading/tree-oracle.cjs …; node one-parser-cover.cjs DIR… (in the tree of files)
const fs=require('fs');const src=fs.readFileSync(''+(process.env.TREE||process.cwd())+'/app/assets/qalc-core.js','utf8');
const un=new Int8Array(src.length).fill(0);let any=0;
for(const d of process.argv.slice(2))for(const f of fs.readdirSync(d)){const j=JSON.parse(fs.readFileSync(d+'/'+f));for(const r of j.result)if(r.url.endsWith('qalc-core.js')){any++;const c=new Int8Array(src.length).fill(1);
 // nested ranges: outer first
 const rs=[];for(const fn of r.functions)for(const q of fn.ranges)rs.push(q);rs.sort((a,b)=>a.startOffset-b.startOffset||b.endOffset-a.endOffset);for(const q of rs)c.fill(q.count?1:0,q.startOffset,q.endOffset);for(let i=0;i<c.length;i++)if(c[i])un[i]=1;}}
const L=src.split('\n');let off=0;const mods=[];L.forEach((l,i)=>{const m=/^\s*\/\/ (.*\.ts)$/.exec(l);if(m)mods.push({m:m[1],o:off,line:i+1});off+=l.length+1;});
console.log('runs',any,'modules',mods.length);
mods.forEach((m,k)=>{const e=k+1<mods.length?mods[k+1].o:src.length;let n=0,c=0;for(let i=m.o;i<e;i++)if(!/\s/.test(src[i])){n++;c+=un[i];}console.log(m.m.padEnd(26),n,(100*c/n).toFixed(1)+'%');
 if(/tree|write/.test(m.m)){let i=m.o,out=[];while(i<e){if(!un[i]&&!/\s/.test(src[i])){let s=i;while(i<e&&(!un[i]||/\s/.test(src[i])))i++;if(i-s>25)out.push([src.slice(0,s).split('\n').length,src.slice(s,i).replace(/\s+/g,' ').slice(0,150)]);}else i++;}fs.writeFileSync((process.env.OUT||'/tmp')+'/uncov-'+m.m.replace(/\W/g,'_')+'.txt',out.map(x=>x.join('\t')).join('\n'));console.log('   pieces',out.length);}});
