// Extract the real display function. Feed synthetic engine replies, no engine invocation.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync(path.join(process.argv[2],'app/assets/app.js'),'utf8');
const i=js.indexOf('  const exactBeside ='),j=js.indexOf('  function engineOpts()',i);
assert(i>0&&j>i);
const show=vm.runInNewContext(js.slice(i,j)+'\nplainerForms',{S:{fraction:'auto'}});
const tests=[[8,1879,22680,'0.0711843822761078'],[10,20417,304920,'0.0590682135978072'],[12,263111,4684680,'0.0504738927681643'],[14,52279,1081080,'0.044061500716536'],[16,1768477,41657616,'0.0390940577256633'],[18,33464927,884611728,'0.0351327872602349']];
for(const [m,p,q,dec] of tests){
 const exact='(2/'+(m+1)+') × ln(2) − '+p+'/'+q+' ≈ '+dec;
 const expr='integrate(x^'+m+'*ln(1+x), 0, 1)';
 assert.equal(show({result:exact},expr).result,exact);
 assert.equal(show({result:exact},expr.replace('1+x','1+0.5*x')).result,dec);
 assert.equal(show({result:exact},'1/12345').result,dec);
 console.log('PASS supplied forms for m='+m,exact);
}
assert.equal(show({result:'1/1234567890123 ≈ 0.00000000000081'},'sum(x,x,1,9)').result,'0.00000000000081');
console.log('PASS formatting only, synthetic inputs');
