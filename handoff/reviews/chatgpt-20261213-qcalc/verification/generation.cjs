// Compare the production JS adapters across simulated restarts and partial failures.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync(path.resolve(process.argv[2]||'.','app/assets/app.js'),'utf8');
const a=js.indexOf('  const nativeState ='),b=js.indexOf('  // The language of the user interface',a);
assert(a>=0&&b>a);
const k='qalc.history';let file,local,writeFile,writeLocal,warn,queued;
function page(){
 const o=vm.runInNewContext(js.slice(a,b)+'\nstore',{window:{QalcNative:{loadState:()=>file,saveState:(name,t)=>{queued=t;if(writeFile)file=t}}},localStorage:{getItem:()=>local,setItem:(name,t)=>{if(!writeLocal)throw Error('full');local=t},removeItem:()=>{if(!writeLocal)throw Error('full');local=null}}});
 o.onUnsaved=()=>warn++;return o;
}
const versioned=js.includes('function genRead(');
file=local='"old"';writeFile=false;writeLocal=true;
page().set(k,'new');const value=page().get(k,'missing');
console.log('file write lost, old raw JSON plus new local value, restart',value);assert.equal(value,versioned?'new':'old');
if(!versioned)process.exit(0);
let passes=0;
for(const fn of ['set','del'])for(writeFile of [false,true])for(writeLocal of [false,true]){
 file=local='"old"';queued=null;warn=0;const x=page();x[fn](k,'new');
 if(!writeFile)x.fileFailed(k,Number(queued.split('\x01')[1].slice(1)));
 const expected=writeFile||writeLocal?(fn==='del'?'missing':'new'):'old';
 assert.equal(page().get(k,'missing'),expected);assert.equal(warn,+(!writeFile&&!writeLocal));passes++;
}
console.log('PASS',passes,'set/delete × file ok/lost × local ok/quota, restart and warning');
writeFile=writeLocal=true;file=local=null;
const payload='🧮計算'+('0123456789'.repeat(20000));page().set(k,payload);assert.equal(page().get(k,null),payload);
console.log('PASS 200000 digits with multilingual prefix, JS storage adapter only');
