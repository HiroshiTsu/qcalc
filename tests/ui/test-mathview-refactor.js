// Differential regression test for the QMath refactoring. No browser or npm packages required.
// Run from the repository root with Node.js and a Git checkout containing the baseline:
//   node tests/ui/test-mathview-refactor.js [baseline-ref]
// This checks display and editing behavior, not the precision of the calculation engine.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '../..');
const baseline = process.argv[2] || 'd98bd38638b4964997bd01baa69f040934991673';
const sourcePath = 'app/assets/mathview.js';
const original = execFileSync('git', ['show', baseline + ':' + sourcePath], { cwd: root, encoding: 'utf8' });
const current = fs.readFileSync(path.join(root, sourcePath), 'utf8');
function load(source) {
  const context = { window: {} };
  vm.runInNewContext(source, context, { filename: sourcePath, timeout: 5000 });
  return context.window.QMath;
}
function compareMathView(before, after) {
  const cases = [
    '', ' ', '1', '1/6', '(1)/(2)', '(□)/(□)', 'x^', 'x^(□)', 'x²', 'x^2^3',
    '√(□)', '√(2)/3', '∛x', '∜(2)', 'root(□,□)', 'root(8,3)', 'abs(□)', 'exp(□)',
    'sqrt((1)/(2))', 'sqrt((□)/(□))', '((x)^(2))/(sqrt(3))', '((□)/(□))^(□)',
    'sqrt(', 'sqrt(sqrt(', 'integrate(x^2, 0, 1)', 'diff(x^3)', 'limit(sin(x)/x,x,0)',
    'sum(x^2,x,1,10)', 'product(x,x,1,10)', 'solve(x^2=4,x)', 'dsolve(y\'=y)',
    '[1,2;3,4]', '[1 2 3;4 5 6]', '[5 m 3 m]', '[1 +2; 3 - 2]', '[1,2 3]', '[□,□;□,□]',
    '1.234', '1\u202f234.567\u2009890', '0.00000000000000000000000000000001', '1E-20', '1E−20',
    '1234567890123456789012345678901234567890', 'pi', 'π', 'iπ', '2π', 'α+β', '2x',
    '60 mph to km/h', '100 USD to JPY', 'x where x=2', 'x<2 and x>=0', 'x!=2', 'x**2',
    '= 1/6', '≈ 0.123', '  = sqrt(2)', '= ', '≈ ', '2+(', '1 + @', '"("', '1/)', '[]', 'sin()',
    '('.repeat(25)+'x', '1'.repeat(2000), '1'.repeat(2001), '1'.repeat(200000)
  ];
  for (const a of ['x','□','(1/2)','sqrt(□)','[1,2]']) {
    for (const b of ['2','□','(x+1)','sqrt(2)','(□)']) {
      cases.push(a+'/'+b,a+'^'+b,'root('+a+','+b+')');
    }
  }
  const formats = [undefined,{dec:'.',group:'\u202f'},{dec:',',group:'.'},{dec:',',group:' '},{dec:'.',group:''}];
  let count=0;
  function result(api, method, args) {
    try {return {value:api[method](...args)};} catch(e) {return {error:String(e)};}
  }
  function same(method,args) {
    const a=result(before,method,args), b=result(after,method,args);
    if(JSON.stringify(a)!==JSON.stringify(b))throw Error(method+' mismatch: '+JSON.stringify(args).slice(0,180)+' old='+JSON.stringify(a).slice(0,200)+' new='+JSON.stringify(b).slice(0,200));
    count++;
  }
  for(const expr of cases) {
    for(const nf of formats) same('toTeX',[expr,{nf}]);
    if(expr.length>100) continue; // Long numeric results use plain display; do not enumerate 200k selections.
    same('stops',[expr]);
    for(let i=0;i<=expr.length;i++) {
      same('backspace',[expr,i]);
      same('toTeX',[expr,{sel:[i,i]}]);
      if(i<expr.length) same('toTeX',[expr,{sel:[i,i+1],nf:formats[2]}]);
    }
  }
  return {cases:cases.length,checks:count};
}
const result = compareMathView(load(original), load(current));
console.log(result.cases + ' expressions; ' + result.checks + ' identical comparisons');
