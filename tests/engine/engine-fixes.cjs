// The patches of 2.2.1 to libqalculate (patches/, D-135, D-137): the engine alone, without the page or a server. The answers are from mpmath (60 digits)
// or worked out by hand; every group fails without its patch (51 of 94 are right with none of them). Written for spike/engine-fixes-221.
//   node tests/engine/engine-fixes.cjs [engine] [group …]     (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
// values.json: the patches "values", "wide-arguments" and "integrals" (NG-86 to NG-90, NG-100, NG-115, NG-429, NG-430, NG-432, NG-433, D-141, D-142), [group, expression, value]: distributions from scipy, money from the balance period by period, coupons and
// months counted on a calendar, the rest by hand; a text is the answer as written (a refusal: the expression itself).
// The exit code is 0 only when every one is right.
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const args = process.argv.slice(2), given = args.length && fs.existsSync(args[0]) ? path.resolve(args.shift()) : '', only = args;
const { EXE, QEMU } = given ? { EXE: given, QEMU: null } : require('../reading/engine.cjs').engineOf(path.resolve(__dirname, '../..'));
const ATAN2 = 63.434948822922010648, near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
// [まとまり, 式, 期待（数は答えの値、文字は答えの文字）, 角度]
const calc = [
  ['factorial-diff', 'diff(x!, x, 1, 3)', 7.5367060105908028],
  ['factorial-diff', 'diff((2x)!, x, 1, 1)', 3.6911373403938686],
  ['factorial-diff', 'diff(x!, x, 1, 0.5)', 0.03233839744888501],
  ['subtract', 'subtract(5, 2)', 3],
  ['subtract', 'subtract(10, 2, 3)', 5],
  ['subtract', 'diff(subtract(x^2, x), x, 1, 3)', 5],
  ['subtract', 'integrate(subtract(x, 1), 0, 3)', 1.5],
  ['subtract', 'subtract(5, [1 2 3])', '[4  3  2]'], ['subtract', 'subtract(x, 30)', 'x − 30'],
  ['percent-args', 'normdist(0.5, 2%)', 0.355532528505997],
  ['percent-args', 'normdist(0.5, 0.02)', 0.355532528505997],
  ['percent-args', 'rect_perimeter(2, 3%)', 4.06],
  ['percent-args', 'parallelogram_perimeter(2, 3%)', 4.06],
  ['percent-args', 'triangle_perimeter(2, 3%, 4%)', 2.07],
  ['percent-args', 'trapezoid(2, 3%, 4)', 4.06],
  ['percent-args', 'sln(100, 10%, 5)', 19.98],
  ['percent-args', 'syd(100, 10%, 5, 1)', 33.3],
  // 式に書いた % の足し引きは、今までどおり
  ['percent-args', '100 - 10%', 90], ['percent-args', '100 + 5%', 105], ['percent-args', '200 × 10%', 20],
  ['betainc-interval', 'betainc(0.6, log(4, 3), 2)', 0.789806328960127],
  ['betainc-interval', 'betainc(1/pi, sqrt(2), 1/3)', 0.0625386466270800],
  ['betainc-interval', 'betainc(0.9, 1/3 + sqrt(2)/1000, sqrt(3))', 0.995281015304950],
  ['betainc-interval', 'betainc(0.6, pi, e)', 0.610255009637827],
  ['betainc-interval', 'betainc(0.99, sqrt(2)/10, sqrt(3)/10)', 0.790524888368507],
  ['betainc-interval', 'betainc(0.4, 20 sqrt(2), 30 sqrt(3))', 0.814827153457495],
  ['betainc-interval', 'betainc(0.6, 1.2618595071429148, 2)', 0.789806328960127],
  ['compare-angle', 'max(2, atan(2))', ATAN2, 'deg'], ['compare-angle', 'min(2, atan(2))', 2, 'deg'],
  ['compare-angle', 'median(2, atan(2), 70)', ATAN2, 'deg'], ['compare-angle', 'range(2, atan(2), 70)', 68, 'deg'],
  ['compare-angle', 'max(2, asin(1))', 90, 'deg'], ['compare-angle', 'max(2, atan(2))', 70.483276469913345, 'gra'],
  ['compare-angle', 'abs(2 - atan(2))', 'arctan(2) − 2', 'deg'], ['compare-angle', 'sqrt((2 - atan(2))^2)', 'arctan(2) − 2', 'deg'],
  ['compare-angle', 'abs(70 - atan(2))', '70 − arctan(2)', 'deg'], ['compare-angle', 'abs(2 - atan(2))', '2 − arctan(2)', 'rad'],
  ['compare-angle', 'max(2, atan(2))', 2, 'rad'], ['compare-angle', 'max(1, atan(2))', 1.1071487177940905, 'rad'],
  ['compare-angle', 'max(2 rad, atan(2))', '2 rad', 'deg'], ['compare-angle', 'max(1 rad, atan(2))', ATAN2, 'deg'],
  // NG-60：度・グラードのときの積分・微分・極限（答えは mpmath）
  ['calculus-angle', 'integrate(1/(1+x^2), 0, 1)', 0.785398163397448310, 'deg'], ['calculus-angle', 'integrate(1/(1+x^2), 0, 1)', 0.785398163397448310, 'gra'], ['calculus-angle', 'integrate(1/(1+x^2), 0, 1)', 0.785398163397448310, 'rad'],
  ['calculus-angle', 'integrate(1/(4+x^2), 0, 2)', 0.392699081698724155, 'deg'], ['calculus-angle', 'integrate(1/(x^2+x+1), 0, 1)', 0.604599788078072616, 'deg'], ['calculus-angle', 'integrate(1/sqrt(1-x^2), 0, 1)', 1.57079632679489662, 'deg'],
  ['calculus-angle', 'integrate(atan(x), 0, 1)', 25.1427959862613566, 'deg'], ['calculus-angle', 'integrate(x, 0, atan(1))', 1012.5, 'deg'], ['calculus-angle', 'integrate(sin(x), 0, 90)', 57.2957795130823209, 'deg'],
  ['calculus-angle', 'diff(atan(x), x, 1, 1)', 28.6478897565411604, 'deg'], ['calculus-angle', 'diff(asin(x), x, 1, 0)', 57.2957795130823209, 'deg'], ['calculus-angle', 'diff(acos(x), x, 1, 0)', -57.2957795130823209, 'deg'], ['calculus-angle', 'diff(sin(x), x, 1, 0)', 0.0174532925199432958, 'deg'],
  ['calculus-angle', 'limit(atan(x)/x, 0)', 57.2957795130823209, 'deg'], ['calculus-angle', 'limit(sin(x)/x, 0)', 0.0174532925199432958, 'deg'], ['calculus-angle', 'limit(atan(x), infinity)', 90, 'deg'],
  ['calculus-angle', 'cauchydist(1, 2, 3, 1)', 0.397583617650433, 'deg'], ['calculus-angle', 'cauchydist(1, 2, 3, 1)', 0.397583617650433, 'rad'], ['calculus-angle', 'atan(2±0.1)', '63.4±1.2', 'deg'], ['calculus-angle', 'atan(2±0.1)', '1.107±0.020', 'rad'],
  ['calculus-angle', 'dsolve(diff(y, x) = 1/(1+x^2))', '(π × arctan(x)) / 180 + C', 'deg'],
  // (NG-131、bridge の left_undone：解けなかった積分を、厳密な形として小数の前に書かない。2i + 3 × ∫(…) ≈ 4.89… だった)
  ['left-undone', 'integrate(e^(sin(x)), 0, 1)*3+2*i', '4.8956088252541'], ['left-undone', 'integrate(e^(sin(x)), 0, 1)*sqrt(2)*i', '2.307812132249'], ['left-undone', 'integrate(x^2, 0, 1)+sqrt(2)+i', '√(2) + (1/3 + i) ≈ 1.7475'],
  ['frac-sign', 'rem(-7, 3)', -1], ['frac-sign', 'mod(-7, 3)', 2], ['frac-sign', 'frac(-3.2)', -0.2],
  ['frac-sign', 'frac(interval(-3.2, -2.8))', '−interval(0, 1)'], ['frac-sign', 'frac(interval(-0.2, 1.8))', 'interval(−1, 1)'],
  ['frac-sign', 'frac(interval(2.2, 3.1))', 'interval(0, 1)'],
  ['frac-sign', 'mod(interval(-7, -5), 3)', 'interval(0, 3)'], ['frac-sign', 'mod(interval(-7, -5), -3)', '−interval(0, 3)'],
];
calc.push(...JSON.parse(fs.readFileSync(path.join(__dirname, 'values.json'), 'utf8')));
// グラフ：g の値から、|g|・√(g²)・sgn(g)・g < 0 を確かめる（mod は、直す前から正しい）
const trunc = Math.trunc, floor = Math.floor;
const plots = [['rem(x, 1)', x => x - trunc(x)], ['rem(x, 3)', x => x % 3], ['rem(x, -2)', x => x % 2], ['frac(x)', x => x - trunc(x)],
  ['mod(x, 1)', x => x - floor(x)], ['mod(x, -1)', x => x - Math.ceil(x)]];
const reqs = [];
for (const [g, expr, want, angle = 'rad', precision = 15] of calc) if (!only.length || only.includes(g)) reqs.push({ g, name: `${expr} [${angle}]`, want,
  req: { cmd: 'calc', expr, opts: { angle, approx: 'auto', precision, base: 10, units: 'auto' }, timeout: 20000 } });
if (!only.length || only.includes('frac-sign')) for (const [e, f] of plots)
  for (const [shape, h] of [['abs(#)', v => Math.abs(v)], ['sqrt((#)^2)', v => Math.abs(v)], ['sgn(#)', Math.sign], ['(#) < 0', v => (v < 0 ? 1 : 0)]])
    reqs.push({ g: 'frac-sign', name: 'plot ' + shape.replace('#', e), at: x => h(f(x)),
      req: { cmd: 'plot', exprs: [shape.replace('#', e)], min: '-3.37', max: '2.71', steps: 40, var: 'x', opts: { angle: 'rad', approx: 'approx', precision: 15 }, timeout: 20000 } });
const number = s => { // 「式 ≈ 値」「分数 = 帯分数 = 小数」「√(…) × … ≈ 値」の、いちばん後ろの数
  const m = /(−?\d+(?:\.\d+)?)(?:(?:\s*×\s*10\^\(?|E)(−?\d+)\)?)?$/.exec(String(s)); if (!m) return NaN;
  const n = t => Number(String(t).replace('−', '-')); return n(m[1]) * (m[2] ? 10 ** n(m[2]) : 1); };
const p = spawn(QEMU || EXE, QEMU ? [EXE] : [], { stdio: ['pipe', 'pipe', 'inherit'] }); let buf = '', got = {}, ended = false;
p.stdout.setEncoding('utf8'); p.stdout.on('data', d => { buf += d; });
p.on('close', (code, signal) => { ended = true;
  for (const l of buf.split('\n')) { try { const j = JSON.parse(l); if (j.id) got[j.id] = j; } catch (e) { /* 行の途中 */ } }
  let ok = 0; const bad = [];
  reqs.forEach((r, i) => { const j = got[i + 1]; let why = '';
    if (!j || j.error) why = 'no answer ' + ((j && j.error) || '');
    else if (r.at) { const s = j.series && j.series[0], n = s ? s.y.filter(v => typeof v === 'number').length : 0; if (n < 30) why = `only ${n} points`;
      else for (let k = 0; k < s.x.length; k++) if (typeof s.y[k] === 'number' && !near(s.y[k], r.at(s.x[k]))) { why = `x = ${s.x[k]}: ${s.y[k]}, not ${r.at(s.x[k])}`; break; } }
    else if (typeof r.want === 'string') { if (!String(j.result).startsWith(r.want) || /^\s*[+×^]/.test(String(j.result).slice(r.want.length))) why = `${j.result}, not ${r.want}`; }
    else if (!near(number(j.result), r.want)) why = `${j.result}, not ${r.want}`;
    if (why) bad.push(`${r.g}: ${r.name}: ${why}`); else ok++; });
  if (code || signal) bad.push(`the engine ended with ${code || signal}`);
  bad.forEach(b => console.log('NG  ' + b)); console.log(`${ok}/${reqs.length} ok`);
  process.exit(!bad.length && ok === reqs.length && ok > 0 ? 0 : 1); });
process.on('exit', () => { if (!ended) p.kill(); });
p.stdin.end(reqs.map((r, i) => JSON.stringify({ id: i + 1, ...r.req })).join('\n') + '\n');
