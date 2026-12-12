// Read only trusted local exports. Count outstanding callbacks inside the VM only.
// (2.0.1, fix/state-generation) Versions as arguments (default: a4a20f2 442dc9a, the two of 12-12 that show the inversion); any other
// directory is a tree with the generations, where the newer localStorage copy must be read (stale = 2). The copies of the fixed tree
// carry a mark ("\u0001g<n>\u0001" before the JSON): payload() takes it off before comparing.
const BUGGY = ['a4a20f2', '442dc9a'];
const payload = (t) => (typeof t === 'string' && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
async function run(version) {
  const root = version + '/app/assets/';
  const js = fs.readFileSync(root+'app.js','utf8');
  let native, local, diskFull = false, quota = false;
  const state = vm.runInNewContext(js.slice(js.indexOf('  const nativeState ='),
    js.indexOf('  // The language of the user interface'))+'\nstore', {
    window: {QalcNative:{loadState:()=>native,saveState:(_,v)=>{
      if (!diskFull) native = v && v.length > 4194304 ? null : v;
    }}},
    localStorage:{getItem:()=>local,setItem:(_,v)=>{if(quota)throw Error('quota');local=v;}}
  });
  const k='qalc.history';
  state.set(k,1);
  diskFull=true;
  state.set(k,2);
  assert.equal(payload(local),'2');
  const stale = state.get(k,0);
  native='[incorrect';
  const recovered = state.get(k,0);
  native='1'; quota=true; diskFull=false;
  state.set(k,'x'.repeat(4194304));
  const protectedCopy = native;
  const active = new Map();
  let n=0;
  const ctx=vm.createContext({
    window:{QalcNative:{send(){},updateRates(){}}},tr:x=>x,
    setTimeout(fn,ms){active.set(++n,fn);return n;},clearTimeout(i){active.delete(i);}
  });
  const instrument = src => src.replace('const pending = new Map();','const pending = window.requests = new Map();');
  const body = js.slice(js.indexOf('const Bridge = '),js.indexOf('window.QalcBridge ='));
  if (body.includes('window.QalcEngineBridge'))
    vm.runInContext(instrument(fs.readFileSync(root+'engine-bridge.js','utf8')),ctx);
  const b=vm.runInContext(instrument(body)+'\nBridge',ctx);
  for (let i=1;i<=10000;i++) {
    const p=i%100===0?b.updateRates():b.send('calc',{expr:'1+1'});
    b.receive({id:i,ok:true});
    assert((await p).ok);
  }
  const afterNormal = [active.size,ctx.window.requests.size];
  ctx.window.QalcNative.send = () => {throw Error('failed');};
  for(let i=0;i<100;i++) await assert.rejects(b.send('calc'),/failed/);
  const afterError = [active.size,ctx.window.requests.size];
  console.log({version,stale,recovered,protectedCopy,afterNormal,afterError});
  if(!BUGGY.includes(version)){
    // the fix: the newer copy (localStorage, generation 2) is read although the file still has generation 1
    assert.equal(stale,2); assert.equal(recovered,2); assert.equal(payload(protectedCopy),'1');
    assert.deepEqual(afterNormal,[0,0]);assert.deepEqual(afterError,[0,0]);
    return;
  }
  assert.equal(stale,1);
  if(version==='442dc9a'){
    assert.equal(recovered,2); assert.equal(protectedCopy,'1');
    assert.deepEqual(afterNormal,[0,0]);assert.deepEqual(afterError,[0,0]);
  }
}
(async()=>{for(const v of (process.argv.length>2?process.argv.slice(2):BUGGY))await run(v);})().catch(e=>{console.error(e);process.exitCode=1;});
