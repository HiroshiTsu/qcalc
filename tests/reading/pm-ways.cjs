// The uncertainties, a ± b (2.3.2): the expressions of tests/reading/pm-ways.py, each through the page's own code and the app's engine, over the value and the width that Python worked out by the
// propagation of errors (each ± typed is an error of its own; a name used twice is one). What is refused with a reason, or told, is counted: nothing silent.
//   node tests/reading/pm-ways.cjs [--seed 1] [--n 200] [--units 0.4] [--names 0.2] [--show: all of them]
// Exit code 1: one of them has another value or width; 2: nothing was asked.
'use strict';
const path = require('node:path'), { execFileSync } = require('node:child_process'), { Version } = require('./against-old.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2);
const list = JSON.parse(execFileSync(process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3', ['-I', path.join(__dirname, 'pm-ways.py'), ...argv.filter((a) => a !== '--show')], { maxBuffer: 1 << 28 }).toString());
const TIME = argv[argv.indexOf('--time') + 1] !== '0' || !argv.includes('--time');
const sup = (t) => t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, (c) => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)));
const numOf = (t) => { const m = /^([−-]?[\d,]*\.?\d+)(?:(?:E|×10\^?)\(?([−-]?\d+)\)?)?$/.exec(sup(t).replace(/−/g, '-')); return m ? Number(m[1].replace(/,/g, '') + 'e' + (m[2] || 0)) : NaN; };
(async () => {
  const V = await new Version(ROOT).start(), P = V.P.dot, wrong = [], n = { asked: 0, right: 0, refused: 0, told: 0 }, units = new Map();
  const value = async (e) => { const r = await V.ask(P, e, P.optsFor(e)); return r && r.ok && !r.timeout ? numOf(String(r.result).replace(/\s/g, '')) : NaN; };
  for (const q of list) {
    n.asked++;
    const r = await V.type({ t: q.t, first: q.first }); if (r.no) { n.refused++; if (argv.includes('--show')) console.log('REFUSED', q.t, '|', r.no); continue; }
    const l = r.raw.split('  {')[0].replace(/^[≈=] /, '').split(/ [≈=] /), shown = l[l.length - 1].trim(), v = Number(q.v), w = Number(q.w);
    const m = /^\(?([−-]?[\d.,E−-]+(?:×10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)(?:±([\d.,E−-]+(?:×10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?))?\)?(×10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?\s*(.*)$/.exec(shown.replace(/ (?=×10)|(?<=×10) /g, ''));
    let why = '';
    if (!m) why = 'not a number'; else {
      const u = q.u, ten = m[3] ? numOf('1' + m[3]) : 1; let k = 1;
      if (m[4] || u.some(Boolean)) { const at = '(1 ' + (m[4] || '') + ')/((1 m)^' + u[0] + ' × (1 kg)^' + u[1] + (TIME ? ' × (1 s)^' : ' × (1 A)^') + u[2] + ')'; if (!units.has(at)) { const x = P.engineForm(P.normalizeExpr(at.replace('(1 )', '1'))); units.set(at, x.error ? NaN : await value(x.expr)); } k = units.get(at); }
      const a = numOf(m[1]) * ten * k, b = m[2] ? numOf(m[2]) * ten * k : 0;
      // the last digit shown, in which it may be off by one
      const last = (t) => { const s = sup(t).replace(/,/g, ''), e = /(?:E|×10\^?)([−-]?\d+)/.exec(s.replace(/−/g, '-')); return 10 ** ((e ? Number(e[1]) : 0) - ((/\.(\d+)/.exec(s) || ['', ''])[1].length)) * ten * Math.abs(k); };
      if (!(Math.abs(a - v) <= last(m[1]) * 1.01 + Math.abs(v) * 1e-9)) why = 'value ' + a + ', not ' + v; else if (!(Math.abs(b - w) <= last(m[2] || m[1]) * 1.01 + w * 1e-9)) why = 'width ' + b + ', not ' + w;
    }
    const said = r.raw.includes('  {');
    if (argv.includes('--show')) console.log(why ? (said ? 'TOLD ' : 'WRONG') : 'ok   ', q.first, q.t, '|', r.raw, '|', v, '±', w);
    if (!why) n.right++; else if (said) n.told++; else wrong.push([(q.first && q.first + ' ; ') + q.t, r.raw, why, r.expr]);
  }
  for (const w of wrong.slice(0, 60)) console.log('WRONG  ' + w.join('  |  '));
  console.log(JSON.stringify(Object.assign(n, { wrong: wrong.length })));
  process.exit(wrong.length ? 1 : n.right ? 0 : 2);
})();
