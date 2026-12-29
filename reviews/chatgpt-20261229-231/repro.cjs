#!/usr/bin/env node
// QCalc v2.3.1 と 2.3.0 用。Node 24.24.0。日付・ネットワーク・実機に依存しない。
// node repro.cjs [リポジトリのルート] [--controls]
// 終了値 0 全て合格、1 不一致あり、2 実行不能。対象のソースを読み、書き込みはしない。
// 信頼できるチェックアウトに対してのみ実行。組み込みの page-vm をメモリ上で元ソースに接続。
'use strict';
const fs = require('node:fs'), path = require('node:path');
const assert = require('node:assert/strict');
const args = process.argv.slice(2), controls = args.includes('--controls');
const root = path.resolve(args.filter(x => x !== '--controls')[0] || '.');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const list = folder => fs.readdirSync(path.join(root, folder)).sort();
const bad = new Set(), ran = new Set();
let count = 0;
function check(id, label, ok, got, want) {
  if (controls && id !== 'C') return;
  count++;
  ran.add(id);
  if (!ok) bad.add(id);
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + label + '\n    実測 ' + JSON.stringify(got) + '  期待 ' + JSON.stringify(want));
}
function prepare() {
  const dir = path.join(root, 'core/src');
  const core = Object.fromEntries(list('core/src').filter(f => f.endsWith('.ts')).map(f =>
    [f.slice(0, -3), require(path.join(dir, f))]));
  const source = list('page/app').filter(f => /^\d{4}-.*\.js$/.test(f)).map(f => read('page/app/' + f)).join('');
  const req = require('node:module').createRequire(path.join(root, 'tests/lib/page-vm.cjs'));
  let code = read('tests/lib/page-vm.cjs');
  function substitute(before, after) {
    assert.equal(code.split(before).length, 2, 'page-vm の構造が異なる ' + before);
    code = code.replace(before, () => after);
  }
  substitute('for (const f of scripts.slice(0, -1)) run(f);',
    "s.QalcCore=core; for (const f of scripts.slice(0, -1)) if(!f.startsWith('qalc-')) run(f);");
  substitute("const js = read('app.js');", 'const js = source;');
  const pageVm = Function('require','module','core','source', code + '\nreturn pageVm;')(req, {}, core, source);
  return (lang, fmt, more = '') => {
    const hook = 'window.qa={S,core:QalcCore,Bridge,native:window.QalcNative,asRead,normalizeExpr,formatProblem,engineForm,history,resolveRefs,' +
      'setNo(n){histNo=n;},' + more + '};';
    const q = pageVm(path.join(root, 'app/assets'), 'en-US', fmt, lang, [], hook);
    assert.equal(q.S.precision, 15);
    assert.equal(q.S.angle, 'rad');
    assert.equal(q.S.numfmt, fmt);
    return q;
  };
}
function parse(q, raw) {
  const normalized = q.asRead(raw), f = q.engineForm(normalized);
  const error = q.formatProblem(raw) || q.asRead.left?.(raw) || (q.normalizeExpr(raw)!==normalized && 'incomplete') || f.error || '';
  // ネイティブ側への JSON を採取。応答 0 は Promise の解放用で、判定には使わない。
  let sent;
  if(!error) {
    q.native.send = t => {
      sent = JSON.parse(t);
      q.Bridge.receive({id:sent.id, ok:true, result:'0', messages:[]});
    };
    q.Bridge.send('calc',{expr:normalized,opts:{precision:15,angle:'rad'},input:true});
    assert.equal(sent?.cmd,'calc','calc が送信されていない '+raw);
    assert.equal(sent.expr,f.expr,'変換式と送信式が異なる '+raw);
  }
  return { normalized, expr:sent?.expr, error,
    notes:f.notes || [], readings:q.core.asks.readings(q.normalizeExpr(raw,true)) };
}
function simple(q,id,raw,expected) {
  const p = parse(q,raw);
  check(id, raw, !p.error && p.expr === expected, p, expected);
}
function money(q,raw,unit) {
  const p = parse(q,raw);
  // 1/2 + 50/100 = 1。拒否・明示的な確認も安全な代替。
  const e = (p.expr || '').replace(/\s/g,'');
  const ok = p.error || p.readings.length || ['1','1.0','1.00','(1/2+50/100)','((1/2)+(50/100))','((1/2)+0.50)','(0.50+0.50)'].some(x => e === x+'*'+unit);
  check('R03',raw,!!ok,p,'1 '+unit+' または明示的な確認・拒否');
}
function row(n,expr,result,msgs=[]) {
  return {n,expr,result,base:10,angle:'rad',t:1797999900000+n,msgs,approx:false};
}
function exactControl(q) {
  const digits = '9'.repeat(199999)+'7', N = q.core.numbers;
  const dec = N.decText(N.parseDec(digits));
  q.history.push(row(1,digits,digits));
  q.setNo(1);
  const ref = q.resolveRefs('#1',{own:2});
  const got = [dec===digits,ref.expr==='('+digits+')',ref.error];
  check('C','200000 桁の整数の十進往復と #1',got[0] && got[1] && !got[2],got,[true,true,'']);
}
async function historyCheck(vm) {
  // #1 削除後に #3 の 2 を 3 に直した時点。price は現在 #5 の値。
  const q = vm('en','dot','editDependents,recalcLine,refreshDefined,definedVars,');
  q.history.push(row(2,'price := #1','100'),row(3,'3','3'),row(4,'price * #3','200'),row(5,'price := 200','200'));
  q.setNo(5);
  const calls = [];
  q.Bridge.send = async (k) => {
    assert.equal(k,'user_defs');
    return {ok:true,variables:[{name:'price',value:'200'}],functions:[]};
  };
  // 限定した模擬エンジン。price と整数の積だけ。結果の固定値は返さない。
  q.Bridge.commit = async (k,p) => {
    assert.equal(k,'calc');
    const current = Number(q.definedVars.values.get('price'));
    const e = p.expr.replace(/[()\s]/g,'');
    assert.match(e,/^price(?:\*\d+)+$/);
    const product = e.split('*').slice(1).reduce((a,x)=>a*Number(x),current);
    calls.push({expr:p.expr,price:current});
    return {ok:true,result:String(product),base:10,approx:false,messages:[]};
  };
  await q.refreshDefined();
  const missing = q.resolveRefs(q.history[0].expr,{h:q.history[0]});
  assert.ok(missing.error);
  const deps = await q.editDependents(1,new Set());
  assert.ok(deps.includes(2));
  const reply = await q.recalcLine(2,q.history[2].expr,undefined,new Map());
  check('R05','削除した #1 に依存する price を #4 で再使用',
    !!reply.error || reply.result==='300' || !!reply.msgs?.some(m=>m.stale),
    {missing:missing.error,calls,result:reply.result,error:reply.error,msgs:reply.msgs},
    '参照エラーまたは旧値の警告、保存済みの定義を使う仕様なら 300');
}
function csvCheck(vm) {
  const q = vm('en','dot','parseHistoryFile,historyFileText,renumberRead,');
  const warning = {type:'warning',text:'A line above was edited: this answer may be out of date',stale:true};
  q.history.push(row(1,'4','4'),row(2,'#1+1','3',[warning]));
  q.setNo(2);
  const out = q.historyFileText();
  if(!out.ok) {check('R06','古い答えの CSV',true,out.why,'書き出し前に通知');return;}
  const g = q.parseHistoryFile(out.text);
  assert.equal(g.lines.length,2);
  q.history.splice(0); q.setNo(0);
  q.renumberRead(g.lines,new Map(),true);
  q.history.push(...g.lines);
  const h = g.lines[1];
  q.setNo(h.n);
  const ref = q.resolveRefs('#'+h.n+'+1',{own:h.n+1});
  check('R06','古い答えの CSV 往復後の #2+1',
    h.result==='5' || !!h.msgs?.some(m=>m.stale) || !!ref.error || !!ref.notes?.length,
    {ok:out.ok,expr:h.expr,result:h.result,msgs:h.msgs,ref},'古い旨の警告を保持、または再計算で #2 = 5');
}
async function fuelCheck(vm) {
  // buildConverter のローカル分岐を、そのまま同じ名前が使えるスコープに置く。
  // DOM の代わりに showRow の引数を観測。元ソースの目印が変われば中断。
  const s = read('page/app/0470-statistics-2.js');
  const pos = s.indexOf('function buildConverter(');
  const start = s.indexOf('if (QalcCore.box.unread(normalizeExpr(raw)))',pos);
  const end = s.indexOf('\n        }\n        // ((2.1.0, fix/convert-whole',start);
  const fmt = s.slice(pos,start).match(/const fmtOut = [^\n]+;/);
  assert.ok(pos>=0 && start>pos && end>start && fmt,'燃費換算の構造が異なる');
  const branch = s.slice(start,end+10);
  const hook = "async fuel(raw){const su='km/L',du='L/100km',C={kind:'fuel'},dst={},msg={};" + fmt[0] +
    "let r;const showRow=(from,to,expr,rounded)=>{r={from,to,expr,rounded}};await (async()=>{" +
    branch + "})();return r;},";
  const q = vm('es','comma',hook);
  for (const raw of ['1.250,0','1.250']) {
    const r = await q.fuel(raw);
    assert.ok(r,'燃費換算が結果を返さない');
    const f = q.engineForm(r.expr);
    assert.ok(f.expr && !f.error);
    const good = r.from==='1250 km/L' && r.to==='0,08 L/100 km' && !r.rounded && /\b1250(?:\.0+)?\*km\b/.test(f.expr);
    check(raw.includes(',')?'C':'R07',raw+' km/L → L/100 km',good,{...r,engine:f.expr},'1250 km/L、0,08 L/100 km、履歴も 1250');
  }
  if (!controls) {
    money(q,'1/2 dólar y 50 centavos','USD');
    money(q,'1/2 euro y 50 céntimos','EUR');
  }
}
function statsCheck(vm) {
  const q = vm('en','dot','statVal,statModels,');
  const xs = ['4503599627370496','4503599627370497'].map(x=>q.statVal(x));
  assert.equal(xs[1]-xs[0],1);
  const m = q.statModels(xs,[0,1]).find(m=>m[0]==='linear');
  const got = {equation:m[2],a:m[6].a,r:m[6].r,R2:m[5],prediction:xs.map(x=>m[4](x))};
  const near = (a,b)=>Math.abs(a-b) < 1e-12;
  check('R08','2点の直線回帰',near(got.a,1)&&near(got.r,1)&&near(got.R2,1)&&near(got.prediction[0],0)&&near(got.prediction[1],1),got,
    {a:1,r:1,R2:1,prediction:[0,1]});
}
async function graphCheck(vm) {
  const q = vm('ja','dot','zerosTouched,findCrossings,splitRoots,crossingsOver,');
  const series = (expr,lo,hi,n,f) => {
    const x=Array.from({length:n+1},(_,i)=>lo+(hi-lo)*i/n);
    return {expr,x,y:x.map(f)};
  };
  const curve = series('10000*x^2+0.000001',-10,10,600,x=>10000*x*x+1e-6);
  const zs = [];
  await q.zerosTouched(curve,[{x:0,max:false}],[curve.y[300]],zs,()=>true);
  check('R09',curve.expr,zs.length===0,zs,[]);
  async function solve(f,result) {
    // solve の正解を与える。返答の順に依存しないこと。
    q.Bridge.send = async(k,p)=>{
      if(k==='plot') return {ok:true,series:[{x:f.x,y:f.y}]};
      assert.equal(k,'calc'); assert.match(p.expr,/^solve\(/);
      return {ok:true,result,base:10,approx:false,messages:[]};
    };
    const roots=await q.findCrossings(f,null);
    if(result!=='1') {
      const lo=f.x[0],hi=f.x.at(-1);
      const cuts=await q.crossingsOver(f,null,String(lo),String(hi),lo,hi);
      assert.equal(JSON.stringify(cuts.map(p=>p.x)),JSON.stringify(roots.map(p=>p.x)));
    }
    return roots.map(p=>p.x);
  }
  const pair = series('(x-1000000)*(x-1000000.5)',999999.5,1000001,600,x=>(x-1000000)*(x-1000000.5));
  for(const result of ['[1000000  1000000.5]','[1000000.5  1000000]']) {
    assert.equal(q.splitRoots(result).length,2);
    const roots = await solve(pair,result);
    check('R10',pair.expr+'   solve → '+result,roots.length===2 && roots[0]===1000000 && roots[1]===1000000.5,roots,[1000000,1000000.5]);
  }
  const right = await solve(series('1-x',0,1,600,x=>1-x),'1');
  check('R11','1-x, [0,1]',right.length===1 && right[0]===1,right,[1]);
}
function symbolic(q) {
  const why = t=>q.core.answer.undone(t,{exact:true,angle:'rad'}).why;
  check('C','本物の極と正則点',[why('zeta(1)'),why('zeta(2)')].join('/')==='pole/',[why('zeta(1)'),why('zeta(2)')],['pole','']);
  if(controls) return;
  const decimal = '1.'+'0'.repeat(199998)+'1';
  assert.equal(decimal.replace('.','').length,200000);
  for (const t of ['root(−8, 9007199254740993)','zeta(1.0000000000000001)','zeta('+decimal+')']) {
    const w=why(t), k=q.core.answer.kindOf({ok:true,result:t,asked:{exact:true,angle:'rad'},messages:[]});
    check('R12',t.length>64?'zeta(1 + 10^(-199999)) に相当する20万桁の十進数':t,w==='' && k.kind==='value',{why:w,kind:k.kind},{why:'',kind:'value'});
  }
}
async function run() {
  console.log(root,read('version.properties').split('\n').filter(x=>x.startsWith('VERSION_')).join(' '));
  const vm = prepare(), q = vm('en','dot');
  simple(q,'C','mean([1E9, 2])','mean([1E9, 2])');
  simple(q,'C','mean([1E8 2])','mean([1E8, 2])');
  if (!controls) {
    simple(q,'R01','mean([1E9 2])','mean([1E9, 2])');
    simple(q,'R01','mean([1e12 5])','mean([1e12, 5])');
    simple(q,'R02','diff(2 x 3,x)','diff(2*x*3, x)');
    simple(q,'R02','integrate(2 x 3,0,1,x)','integrate(2*x*3, 0, 1, x)');
    simple(q,'R02','2 x 3 where x = 4','(2*x*3) where x = 4');
    money(q,'1/2 USD and 50 cents','USD');
    for(const x of ['len("2+/-1")','len("2 million 500")']) simple(q,'R04',x,x);
    await historyCheck(vm); csvCheck(vm); statsCheck(vm); await graphCheck(vm);
  }
  exactControl(q);
  symbolic(q);
  await fuelCheck(vm);
  assert.equal(ran.size, controls ? 1 : 13);
  console.log('検査 '+count+' 件 / 不一致の区分 '+bad.size+' 件  '+[...bad].sort().join(' '));
  process.exitCode = bad.size ? 1 : 0;
}
run().catch(e=>{console.error('試験の実行に失敗',String(e.stack || e).slice(0,1800));process.exitCode=2;});
