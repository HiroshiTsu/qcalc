// (2.3.0, NG-434; NG-435, NG-438 and NG-439 below) An answer that has ans in it, kept as ans: with exact answers, ans of an approximate value stays "ans" in the next answer, and where it is inside the value of another variable
// (the one of an interval, or a := ans + 1) it was not taken out: ans had itself in its value, and the engine ended by a segmentation fault. Each line in a new engine; it must answer all of it.
//   node tests/engine/ans-in-itself.cjs [engine]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
const { spawn } = require('child_process'), path = require('path');
const { EXE, QEMU } = process.argv[2] ? { EXE: path.resolve(process.argv[2]), QEMU: null } : require('../reading/engine.cjs').engineOf(path.resolve(__dirname, '../..'));
const exact = { angle: 'rad', approx: 'exact', fraction: 'fraction', precision: 15, base: 10, units: 'auto' }, auto = { angle: 'rad', approx: 'auto', precision: 15, base: 10, units: 'auto' };
// [expressions, one after another, each kept ("ans = …": given back as ans), the last answer in numbers (options "auto"; '': any)]
const all = [
  [['1.5±0.1=2', 'limit(ans*interval(1, 2), infinity)', 'ans', 'ans+ans2'], ''], [['1.5±0.1>0', 'limit((5-ans)*interval(1, 2), infinity)', 'ans', '2+3'], '5'],
  [['-(int(1.5±0.1))=digamma(-(2/3))', 'limit((5-ans)*interval(1, 2), -infinity)', 'ans+1'], ''], [['2.0±0.0', 'av := ans+1', 'av*2', 'ans*av', 'ans'], ''],
  [['3.5±0', 'ans = (5-ans)*interval(1, 1)', 'ans*ans2', 'ans'], ''], [['4', 'ans*2', 'ans+ans2', 'ans+ans2+ans3+1'], '25'], [['x=2 or x=5', 'ans', 'ans*2'], ''],
  // (NG-439) a definition keeps the value that ans has
  [['1/3', 'kq := ans*2', '5', 'kq'], '2/3 ≈ 0.666666666666667'], [['3', '4', 'kq := ans*10+ans2', '9', '9', 'kq'], '43'], [['9', 'gq(x) := x*ans', '5', 'gq(2)'], '18'],
  // (NG-438) an answer with a variable of the user in it, which is then defined by ans (it is refused, or works: the engine goes on)
  [['kq := 1.5±0.1', 'kq*x', 'kq := sin(ans)', 'ans', '2+3'], ''], [['(e+infinity)^(ln(2))=x-c-e', 'pi=ans', 'sin(8y gra)<8*golden', '3/x^2'], ''],
  // (NG-440) pi, of which the degrees are made: refused with a function in it
  [['pi=(cot(y))^2', '-(sin(sqrt(3)))<=-(z)', '2+3'], ''],
  // (NG-435) a graph whose value has no sure digit
  [['graph 0=(n+2±0.5)^x', '2+3'], '5'],
];
let ok = 0; const bad = [];
const run = ([list, want]) => new Promise((done) => {
  const p = spawn(QEMU || EXE, QEMU ? [EXE] : [], { stdio: ['pipe', 'pipe', 'inherit'] }); let buf = '';
  p.stdout.setEncoding('utf8'); p.stdout.on('data', (d) => { buf += d; });
  p.on('close', (code, signal) => {
    const got = buf.split('\n').filter((l) => l && !l.startsWith('{"event"')).map((l) => JSON.parse(l)).filter((l) => l.id > 0), last = got[got.length - 1];
    const why = code || signal ? 'the engine ended with ' + (signal || code) : got.length !== list.length ? got.length + ' answers' : last.ok !== true ? last.error : want && last.result !== want ? last.result + ', not ' + want : '';
    if (why) bad.push(list.join('; ') + ': ' + why); else ok++;
    done();
  });
  p.stdin.on('error', () => {});
  p.stdin.end('{"cmd":"init","id":0}\n' + list.map((x, i) => JSON.stringify(x.startsWith('graph ') ? { cmd: 'plot', id: i + 1, exprs: [x.slice(6)], min: '-3', max: '3', steps: 20, var: 'x', opts: auto, timeout: 20000 } : x.startsWith('ans = ') ? { cmd: 'set_ans', id: i + 1, expr: x.slice(6), keep: true } : { cmd: 'calc', id: i + 1, expr: x, store: true, input: true, timeout: 20000, opts: want ? auto : list[0].startsWith('pi=(') ? { ...exact, angle: 'deg' } : exact })).join('\n') + '\n');
});
(async () => { for (const l of all) await run(l); bad.forEach((b) => console.log('NG  ' + b)); console.log(ok + '/' + all.length + ' ok'); process.exit(ok === all.length ? 0 : 1); })();
