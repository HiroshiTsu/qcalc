// Headless DOM double, not an Android or browser test.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'QCalc-UI-Review5-20261213.html','utf8');
const fake=()=>({dataset:{},attrs:{},parentNode:{firstChild:{textContent:'field'}},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},replaceChildren(){this.nodes=[]},append(...v){(this.nodes??=[]).push(...v)},select(){}});
const ui={},inputs=[];
for(const m of html.matchAll(/<(\w+)[^<>]*? id="(\w+)"([^>]*)>/g)){
 assert(!ui[m[2]]);const obj=ui[m[2]]=fake();obj.hidden=m[3].includes('hidden');
 if(m[1]==='input'){obj.value=m[3].match(/value="([^"]+)"/)[1];inputs.push(obj)}
}
const doc={getElementById:k=>ui[k],createElement:fake,createTextNode:t=>({textContent:t}),querySelectorAll:()=>inputs};
const ctx=vm.createContext({document:doc,navigator:{}});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
function fill(id,val){ui[id].value=val;ui[id].oninput()}
const result=()=>ui.items.nodes.flatMap(n=>n.nodes.map(s=>s.textContent)).join(',');
(async()=>{
 assert.match(result(),/3,334.*3,333/);ui.sample1.onclick();assert.match(result(),/1,945/);
 ui.sample1.onclick();assert.equal(ui.total.value,'10000');
 fill('total','１，２３４');assert.match(result(),/1,234/);
 fill('people','3割');assert(ui.error.textContent&&ui.copy.disabled&&!result());
 fill('people','0');assert(ui.copy.disabled);fill('people','4');assert.match(result(),/309/);
 ui.compare.onclick();assert.match(result(),/0\.05 %/);assert.match(ui.key.textContent,/A/);
 ui.sample2.onclick();assert.match(ui.key.textContent,/同じ/);
 ui.sample2.onclick();assert.equal(ui.ap.value,'2000');
 fill('ap','999999998');fill('bp','999999999');assert.match(result(),/0\.01 % 未満/);
 fill('ap','0');fill('bp','0');assert.match(ui.key.textContent,/同じ/);
 fill('ap','1');assert.match(ui.key.textContent,/B/);assert.match(result(),/100 %/);
 fill('bp','100');fill('ap','99');await ui.copy.onclick();assert(!ui.manual.hidden&&ui.manual.value.includes('99'));
 fill('ap','2');assert(ui.manual.hidden);
 const run=ctx.splitAmount;
 let nCase=0;
 for(let n=1n;n<=100n;n++)for(let t=0n;t<=1000n;t++){
  let p=run(t,n);
  assert(p.reduce((s,[x,y])=>s+x*y,0n)===t&&p.reduce((s,[x,y])=>s+y,0n)===n&&p[0][0]-p.at(-1)[0]<=1n);
  nCase++;
 }
 console.log(nCase+' splits OK. Input, restore, comparison, early invalidation and fallback copy OK (Node DOM double).');
})().catch(err=>{console.error(err);process.exitCode=1});
