// What the page answers and what it asked Giac: BASE=<test server with Giac> node handoff/reviews/qcalc-impl-all-page.js '<expression>' …
const { chromium, counter, open } = require('../../tests/ui/lib-invariants.js');
(async () => {
  const b = await chromium.launch(); const H = await open(b, process.env.BASE, counter('P'), {});
  await H.page.evaluate(() => { window.__g=[]; const d=window.QalcDev,o=d.giacSend.bind(d); d.giacSend=(l)=>{const q=JSON.parse(l); if(q.cmd!=='init') window.__g.push(q.expr||q.cmd); return o(l);}; });
  for (const e of process.argv.slice(2)) {
    await H.page.evaluate(()=>{window.__g=[]}); const r = await H.calc(e);
    const g = await H.page.evaluate(()=>window.__g);
    console.log(e,'\n   =>',r.result,'|',(r.msg||'').slice(0,110),'\n   giac:',g.map(x=>x.length>150?x.slice(0,60)+'…':x).join('  ;  ').slice(0,300));
  }
  await b.close();
})().catch(e=>{console.log(String(e).slice(0,400));process.exit(1)});
