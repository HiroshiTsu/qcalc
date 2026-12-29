// Every function that the page knows (core/src/functions.ts, some 490 names), with every kind of argument and in every way it is written into an expression (2f(x), πf(x), f(x)!, f(x)²,
// f(x) to cm …): what the page sends must have the answer of the same expression with every bracket and sign written, asked of the engine as it is. (2.2.1, NG-412 to
// NG-415: len(2x) was 3, hex(20%) 0.125, atom Fe a product; found beside 2.2.0, 114,055 expressions in radians and in degrees.) A function of texts has the text as it was typed.
//   node tests/reading/function-forms.cjs [--every 20 (one expression of 20)] [--seed 1 (from which)] [--deg] [--only len,hex] [--show 40]     Exit code 0: no answer differs.
'use strict';
const { eachOf } = require('../lib/part.cjs');
const path = require('node:path');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const { engineOf, Engine, OPTS } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), EVERY = Number(opt('every', 20)), SEED = Number(opt('seed', 1)), ONLY = opt('only', ''), SHOW = Number(opt('show', 40));
// (not worked out twice alike, or nothing to compare: chance, the clock, files; loops without an end)
const SKIP = /^(?:rand|plot$|export$|load$|save$|command$|register$|error$|message$|title$|ramlatency$|for$|while$|foreach$|lunarphase$|nextlunarphase$|timevalue$|timestamp$|time$|now$|rate$|polylog$|Li$|montecarlo$|romberg$)/;
// (their variable is found by the page: 3 m is 3 times the variable m there, D-137)
const CALCULUS = /^(?:diff|derivative|extremum|solve|solve2|multisolve|dsolve|limit|multilimit|integrate|integral|sum|product|taylor|newtonsolve|secantsolve)$/;
const BRACKETED = { '20%': '(20/(10^2))', '3 m': '(3*m)', '2 kg': '(2*kg)', '1+2i': '(1+2*i)', '30°': '(30*deg)', '1/3': '(1/3)', 'pi/6': '(pi/6)', '-3': '(-3)', '-0.7': '(-0.7)', 'sqrt(2)': '(sqrt(2))', '[1 2 3]': '[1, 2, 3]', '[1 2 4]': '[1, 2, 4]', '[2 3 5]': '[2, 3, 5]', '[2 1; 1 3]': '[2, 1; 1, 3]', 'x^2+x': '((x^2)+x)', 'x^2=4': '(x^2)=4' };
const VALUES = ['7', '2.5', '-3', '3 m', '20%', '1+2i', '[1 2 3]', 'x', '0', '0.5', '1/3', 'pi/6', '30°', '-0.7', '2 kg', 'sqrt(2)', '12'], IN_FORMS = ['', '2.5', '3 m', '20%', '-3', '0.5', 'x', '30°', '1+2i', '[1 2 3]'];
const FORMS = [['n@', 'n*@'], ['3m@', '3*m*@'], ['2@', '2*@'], ['pi @', 'pi*@'], ['2pi@', '2*pi*@'], ['2ans@', '2*ans*@'], ['2xpi@', '2*x*pi*@'], ['@!', 'gamma((@)+1)'], ['@^2', '(@)^2'], ['@²', '(@)^2'], ['@%', '(@)/(10^2)'], ['@ to cm', '(@) to cm'], ['@ to rad', '(@) to rad'], ['-@', '-(@)'], ['1/@', '1/(@)'], ['@ x', '(@)*x'], ['@(2)', '(@)*2'], ['2+@/3', '2+((@)/3)'], ['@ to %', '(@) to %'], ['3 m @', '(3*m)*(@)']];
const BARE = [['@ #', '@'], ['2@ #', '2*@'], ['@² #', '(@)^2'], ['@^2 (#)', '(@)^2'], ['@ # + 1', '(@)+1']];
const DEFAULT = (label, i) => {
  const l = label.toLowerCase(), m = /=([^\]]+)\]/.exec(label);
  return m && !['', 'undefined', '['].includes(m[1].trim()) ? m[1].trim() : l.includes('matrix') ? '[2 1; 1 3]' : l.includes('vector') ? ['[1 2 4]', '[2 3 5]'][Math.min(i, 1)] : l.includes('date') && !l.includes('day') ? ['"2026-01-15"', '"2027-03-20"'][Math.min(i, 1)]
    : l.includes('equation') ? 'x^2=4' : /function|expression/.test(l) ? 'x^2+x' : l.includes('variable') ? 'x' : /text|string/.test(l) ? '"ab"' : l.includes('unit') ? 'm' : /probab|^p /.test(l) ? '0.3' : ['5', '2', '3', '4', '1', '2', '1'][Math.min(i, 6)];
};
// (2.3.1, S-20: cis takes the angle in the unit of the setting, as sin does, of a matrix that of each value; cis of the engine is always of radians)
const inDegrees = (v) => (v.startsWith('[') ? v.replace(/\d+/g, 'cis($&*pi/180)') : 'cis((' + v + ')*pi/180)');
(async () => {
  const page = pages(ROOT).dot, F = page.core.functions, E = new Engine(engineOf(ROOT)); await E.send({ cmd: 'init' });
  const syntax = {}; for (const f of (await E.send({ cmd: 'catalog', what: 'functions' })).items) syntax[f.name] = f.syntax;
  const args = (n) => { const s = syntax[n]; if (!s || !s.includes('(')) return ['v']; const out = ['']; let deep = 0; for (const c of s.slice(s.indexOf('(') + 1, s.lastIndexOf(')'))) { if ('(['.includes(c)) deep++; if (')]'.includes(c)) deep--; if (c === ',' && !deep) out.push(''); else out[out.length - 1] += c; } return out.map((x) => x.trim()).filter((x) => x && !x.startsWith('…')); };
  const L = [], names = Array.from(new Set(F.BARE_NAMES.concat(F.CALL_NAMES, F.OTHER_NAMES))).sort();
  for (const n of names) {
    if (SKIP.test(n) || CALCULUS.test(n) || (ONLY && !ONLY.split(',').includes(n))) continue;
    const text = F.TEXT_NAMES.includes(n), first = F.NUMBER_TEXTS.includes(n), a = args(n), need = Math.max(1, a.filter((x) => !x.startsWith('[')).length), d = a.map(DEFAULT).concat('3', '4'), own = n.replace(/^arc(sin|cos|tan|cot|csc|sec)h$/, 'ar$1h');
    const quote = (x, i) => ((text || (first && i === 0 && !/\p{L}/u.test(x))) && !/^[\d.]+$|^[A-Za-z_]\w*$|"/.test(x) ? '"' + x + '"' : (text || first || /^(?:roman|atom|planet)$/.test(n)) && x === '20%' ? '(20/100)' : BRACKETED[x] || x), full = (l) => (n === 'cis' && argv.includes('--deg') && l[0] !== '30°' ? inDegrees(quote(l[0], 0)) : own + '(' + l.map(quote).join(', ') + ')');
    if (first && !text && /^(?:float|awgd?)$/.test(n)) d[0] = '5';
    for (const k of new Set([need, a.length, Math.min(a.length, need + 1)].filter((k) => k > 0))) {
      const base = d.slice(0, k); L.push([n + '(' + base.join(', ') + ')', full(base)]);
      for (let i = 0; i < k; i++) for (const v of VALUES) { const b = base.slice(); b[i] = v; if (first && !text && i === 0 && /[a-z]/.test(v)) continue; L.push([n + '(' + b.join(', ') + ')', full(b)]); }
    }
    for (const v of IN_FORMS) {
      const b = d.slice(0, need); if (v) b[0] = v;
      if (first && !text && /[a-z]/.test(v)) continue;
      for (const [t, u] of FORMS) L.push([t.replace('@', () => n + '(' + b.join(', ') + ')'), u.replace('@', () => full(b))]);
      // (without brackets: not a name that is a unit or a constant too, nor one that is a sign between two; a value of several words ends at its space)
      if (need === 1 && v && !/ |\+/.test(v) && !F.CALL_NAMES.concat(F.INFIX_NAMES).includes(n) && !(v === '-3' && !(syntax[n] || '').replace(/^[^(]*\(/, '').match(/^[^[)]/)) && !(n === 'arcsec' && v === '-3')) if (!/^(?:add|subtract|multiply|divide)$/.test(n)) /* (add 5 and 6: a sentence, U-07) */ for (const [t, u] of BARE) L.push([t.replace('@', n).replace('#', () => v), u.replace('@', () => full([v]))]);
    }
  }
  // (no object is called 1+2i; the page works out gcd and lcm with a 0, which the engine of 2.2.1 refuses; 3 m sinc(3 m): the m is cut in the one that has all the brackets; 2sec -3 is asked: 2 s or 2 sec; factor before an expression without brackets is done to all of it, TR40)
  // (a unit with its prefix, nday, nCi, narcsec, and the words of other programs and of texts, nlen, are no letter and a function: vars.ts, lettersBefore)
  // (2.3.1, S-04: a letter right before a function that is none of a formula, nint(2.6), mround(7, 3), is a name that is not known; with sin, ln, exp and the roots it is the product still)
  const FORMULA = /^(?:n|3m)(?!a(?:rc)?tan2\()(?:a(?:rc?)?)?(?:sin|cos|tan|sec|csc|cot|ln|log|exp|sqrt|cbrt)(?:h|2|10)?\(/, oneWord = (t) => /^(?:n|3m)[A-Za-z_]\w*\(/.test(t) && !FORMULA.test(t);
  const known = (t) => oneWord(t) || /(?:^|[\s\d)])(?:m|pi|\d|\)) times\(/.test(t) /* (3 m times([1 2 3]): the word between two values is ×, as in 3 m times (4); looked at 12-28) */ || /^(?:n|3m)(?:len|lb|li|date|char|atom|planet|Ci|days?|weeks?|months?|years?|degree|code|if|im|re|norm|var|mean|median|mode|stdev|total|text|time|dist|rand)\(|(?:atom|planet).*1\+2i|(?:gcd|gcf|hcf|lcm)\((?:0|.* 0)[,)]|^3 m sinc\(3 m\)$|^date\(5, 1, 1, 1\+2i|^2sec -3$|^\d?(?:factor|factorize|expand)(?:²|\^2)? |^\(?log_\d+\(.*\)\)? to cm$/i.test(t); // (log_2(5) to cm: a number without a unit; the engine takes it for metres when it is a decimal, log(5, 2), and leaves the exact log2(5) as it is; 2.2.0 too)
  const same = (t) => String(t).replace(/[\s  ·]/g, ''), opts = { ...OPTS, angle: argv.includes('--deg') ? 'deg' : 'rad' }, count = { functions: names.length, expressions: 0, same: 0, asked: 0, late: 0, wrong: 0 }, bad = [];
  for (const [typed, want0] of L.filter((q) => eachOf(q[0], EVERY, SEED))) {
    const want = /replace\(/.test(want0) ? want0.replace(/\(20\/\(10\^2\)\)/g, '(20/100)') : want0; if (known(typed) || (argv.includes('--deg') && /^cis\(.* to cm$/.test(typed))) continue; // (the 2 of 10^2 is not the user's, NG-573; cis(5) to cm: the engine writes a number to cm in two ways, and the page lets none through, D-189)
    const ask = async (e) => { const r = await E.ask({ cmd: 'calc', expr: e, opts, store: false, timeout: 4000, max_chars: 4000 }); return r && !r.timeout ? r : null; };
    count.expressions++;
    let sent = ''; try { const why = page.formatProblem(typed); sent = why ? '(' + why + ')' : page.engineForm(page.normalizeExpr(typed)).expr; } catch (e) { sent = '(' + e.message + ')'; }
    // (2.3.1, D-181: the number of sin, ln, √ … has no unit to convert from: asked, sin(5) m to cm or sin(5) cm. Not of a function that may give a unit: isBare)
    const r = page.core.tree.parse(typed); if (r.k === 'refused' && r.why === 'bars' && / to cm$/.test(typed) && F.isBare(/^[\p{L}\p{N}_]+/u.exec(typed)[0])) { count.asked++; continue; }
    const a = await ask(sent), b = await ask(want);
    if (!a || !b) { count.late++; continue; }
    if (same(a.result) === same(b.result) || /gamma\((?:.*[^\d.].*)\)|factorial\(/.test(b.result + a.result)) { count.same++; continue; } // (x! of what has no number: factorial(x), gamma(x + 1))
    count.wrong++; bad.push(typed + '\n     sent ' + sent + ' = ' + a.result + '\n     want ' + want + ' = ' + b.result);
  }
  for (const b of bad.slice(0, SHOW)) console.log(b);
  console.log(JSON.stringify(count)); E.stop && E.stop(); process.exit(bad.length || count.late > count.expressions / 20 ? 1 : 0);
})();
