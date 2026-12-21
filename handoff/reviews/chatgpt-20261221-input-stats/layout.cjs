// Draft only. Syntax checked. Browser execution is required before relying on any metric.
// Offline. Run from the repository root. Playwright and Chromium are test-only.
// Every network request is handled locally. The engine is a fixture for layout.
const { chromium }=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const assets=path.resolve('app/assets'),origin='http://qcalc.invalid',out=path.resolve(process.argv[2]||'shots');
fs.mkdirSync(out,{recursive:true});
const join=()=>fs.readdirSync('page/app').filter(x=>x.endsWith('.js')).sort().map(f=>fs.readFileSync('page/app/'+f,'utf8')).join('');
const js=join();
async function run(browser,lang,width,count){
 const p=await browser.newPage({viewport:{width,height:width===320?640:740},hasTouch:true,deviceScaleFactor:1,locale:lang==='ja'?'ja-JP':lang});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 await p.route('**/*',r=>{const url=new URL(r.request().url()),file=path.resolve(assets,'.'+url.pathname);
   if(url.origin!==origin||!file.startsWith(assets+path.sep))return r.abort();
   if(url.pathname==='/app.js')return r.fulfill({contentType:'text/javascript',body:js});
   if(!fs.existsSync(file))return r.abort();
   return r.fulfill({path:file})});
 await p.addInitScript(({lang,count})=>{
 const history=Array.from({length:count},(_,i)=>({expr:'1 + '+(i+1),n:i+1,t:1797303600000+i*60000,result:String(i+2),input:String(i+2),angle:'rad',base:10,prec:20,msgs:[],star:i===0,note:i%3===0?'sample':''}));
 if(!sessionStorage.did){sessionStorage.did='1';for(const [k,v] of Object.entries({lang,news:'9.99',moved112:true,defaults115:true,history,settings:{angle:'rad',natural:false,auto_rates:false,numfmt:'dot'}}))localStorage.setItem('qalc.'+k,JSON.stringify(v))}
 window.calls=[];window.QalcNative={appInfo:()=>JSON.stringify({version:'2.2.0',fontScale:1}),deviceLocale:()=>lang,startLang:()=>lang,autoRatesAllowed:()=>false,giacPresent:()=>false,copy:t=>window.copied=t,send(s){const q=JSON.parse(s);window.calls.push(q);const r={id:q.id,ok:true,ans_defined:true,engine:'mock',items:[],functions:[],variables:[],messages:[]};if(q.cmd==='calc'){r.result='14';r.input='14'} setTimeout(()=>QalcBridge.receiveText(JSON.stringify(r)),1)}};
 },{lang,count});
 const snap=async name=>{if(count<300)await p.screenshot({path:path.join(out,lang+'-'+width+'-'+name+'.png')})};
 const metrics=sel=>p.locator(sel).evaluateAll(nodes=>nodes.map(e=>{const r=e.getBoundingClientRect(),css=getComputedStyle(e,'::before');return [e.className,e.getAttribute('aria-label')||e.innerText,Math.round(r.width),Math.round(r.height),Math.round(r.x),Math.round(r.y),e.scrollWidth>e.clientWidth+1,css.content!=='none']})); 
 await p.goto(origin+'/index.html');await p.locator('.h-item').first().waitFor();await p.waitForTimeout(250);
 const initial=await p.locator('.h-item').count();assert.ok(initial>0);
 const row=await metrics('.h-item:last-child .h-no,.h-item:last-child .h-more');
 await snap('list');
 await p.locator('#btn-hist').tap();await p.locator('#sheet button').first().tap();
 await p.locator('.hs-input').fill('1');await p.waitForTimeout(140);
 const search=await metrics('.hsearch input,.hsearch button');await snap('search');
 const n=await p.locator('.h-item').count();assert.equal(n,count);
 const found=await p.locator('.h-item:not([hidden])').count();
 const searchAX=await p.locator('.hs-input').ariaSnapshot();
 await p.locator('.hs-sel').tap();await p.waitForTimeout(250);
 const selected=await p.locator('.h-item.sel').count(),selectedAX=await p.locator('.h-item.sel').first().ariaSnapshot();
 const bar=await metrics('.hs-btns button');await snap('selected');
 await p.locator('.hs-more').tap();await p.locator('#sheet button').nth(3).tap();await p.waitForTimeout(80);
 await p.waitForFunction(()=>document.querySelector('#expr').value.includes('#'));
 const expr=await p.locator('#expr').inputValue();
 assert.equal(selected,found);assert.equal(expr.split(' + ').length,selected);
 const info={lang,width,initial,n,found,selected,formulaChars:expr.length,row:row.slice(-2),search,searchAX,selectedAX:selectedAX.slice(0,240),bar,errors};
 console.log(JSON.stringify(info));assert.equal(errors.length,0);await p.close()
}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',headless:true,args:[]});try{
 for(const lang of ['de','ja','en','es','fr','it','ko','zh-TW','id','pt-BR'])for(const width of [320,360])await run(b,lang,width,6);
 await run(b,'de',320,300);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
