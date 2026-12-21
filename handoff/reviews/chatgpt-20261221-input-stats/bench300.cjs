// From original project root: node /path/to/bench300.cjs /path/to/patched/project
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.cwd(),trial=path.resolve(process.argv[2]);
const header=fs.readFileSync(path.join(__dirname,'bench.cjs'),'utf8').split('const comma=setup')[0];
function make(dir){
 process.chdir(dir);
 const {setup,row}=vm.compileFunction(header+'\nreturn {setup,row}', ['require'])(require);
 const q=setup(Array.from({length:300},(_,i)=>row(i+1,'x+'+(i+1),String(i+2),{note:'memo '+i})));
 const nodes=q.get().map(_h=>({_h}));q.histEl.querySelectorAll=()=>nodes;q.setQuery('memo 29');
 const csv=q.historyCsv(),parsed=q.parseHistoryFile(csv);assert.equal(parsed.lines.length,300);
 const ops={search:()=>q.filterHistory(),encode:()=>q.historyCsv(),decode:()=>q.parseHistoryFile(csv),match:()=>q.histFileSame(parsed.lines,q.get(),true),checked:()=>q.historyFileText()};
 ops.search();assert.ok(nodes.some(x=>x.hidden)&&nodes.some(x=>!x.hidden));assert.equal(ops.match().size,300);assert.ok(ops.checked().ok);
 return ops;
}
const a=make(root),b=make(trial);process.chdir(root);
console.log('300 rows. Interleave original / trial, 4 warmups then median of 21. Node',process.version,'JS only.');
for(const key in a){
 const times=[[],[]],f=[a[key],b[key]];
 for(let i=0;i<25;i++)for(const k of i%2?[0,1]:[1,0]){
 const t=performance.now();f[k]();const d=performance.now()-t;if(i>=4)times[k].push(d);
 }
 console.log(key,...times.map(v=>v.sort((x,y)=>x-y)[10].toFixed(3)),'ms');
}
