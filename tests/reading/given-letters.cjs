// Products of letters that are given a value, spelled as units are or not (ma, mg, ½at², mV, cd), and values with units of the same letters (m = 2 kg and v = 3 m/s):
// NG-546, NG-548, NG-549. No list of the tests had them: 2.2.1 read ma where m = 2 and a = 3 as 1 mA-like unit, and mv² as (m·v)², until 2026-12-24.
//   made(seed, n)   [{ t, same }]: an expression, and the same with each value put in its place in brackets and · between the letters
//   apart(t)        of an expression with where: the letters of its words with · between them; null: nothing to part (for explore.cjs)
// node tests/reading/given-letters.cjs [--n 300] [--seed 1]   the two answers of the engine compared. Exit code 1: one differs
'use strict';
const LETTERS = Array.from('abcdfghklmnpqrstuvwABCEFHIJKLMNPQRSTVW'), OFTEN = ['ma', 'mg', 'mv', 'mgh', 'VI', 'at', 'ab', 'cd', 'mV', 'pA', 'kg', 'cm', 'nt', 'Pa', 'ft', 'da', 'mm', 'mc', 'pV', 'nRT', 'rad', 'kB', 'dB', 'hp', 'TB', 'mol', 'ha', 'cP'];
const UNITS = ['kg', 'm', 's', 'm/s', 'm/s²', 'm/s^2', 'V', 'A', 'N', 'cm', 'km/h', 'min', 'N/m', 'g', 'J', 'L', 'kg/m³', 'W', 'mA', 'N·m'];
function made(seed0, n) {
  let seed = seed0 * 7919 + 13;
  const rnd = (k) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % k; }, pick = (l) => l[rnd(l.length)], out = [], seen = new Set();
  while (out.length < n) {
    const word = rnd(3) ? pick(OFTEN.filter((w) => !w.includes('o'))) : Array.from({ length: 2 + rnd(2) }, () => pick(LETTERS)).join('');
    if (/^(?:ln|abs|bin|sin|cos|tan|min|max|det|dim|sgn|lcm|gcd|Ei|Si|Ci|mod|rem|div|and|not|nor|dot|log|exp|cot|sec|csc|sq)$/i.test(word) || /[eixyzπ]/.test(word)) continue;
    const by = rnd(3) === 0 ? pick(LETTERS.filter((c) => !word.includes(c))) : '', names = Array.from(new Set(word + by)), units = rnd(2) === 0, value = {};
    for (const c of names) value[c] = units && rnd(4) ? (2 + rnd(8)) + pick(['', '.5']) + ' ' + pick(UNITS) : String(2 + rnd(8));
    const lead = pick(['', '', '2', '½', '1/2 ', '3 × ']), p = pick(['', '', '²', '^2', '^3']), join = pick([' and ', ' and ', ', ']), l = Array.from(word), last = l.pop();
    const body = pick(['', '', '√', '(']), open = body === '√' ? '√(' : body, shut = body ? ')' : '';
    const t = open + lead + word + p + (by ? '/' + by : '') + shut + ' where ' + names.map((c) => c + pick([' = ', ' = ', '=']) + value[c]).join(join);
    if (seen.has(t)) continue;
    seen.add(t);
    const v = (c) => '(' + value[c] + ')';
    out.push({ t, same: open + '(' + (lead ? '(' + lead.replace(/ (?:× )?$/, '') + ')·' : '') + l.map((c) => v(c) + '·').join('') + v(last) + p + ')' + (by ? '/' + v(by) : '') + shut });
  }
  return out;
}
function apart(t) {
  const w = / where /.exec(t);
  if (!w || /\bto\b|→|["'\\#]/.test(t)) return null;
  const names = Array.from(t.slice(w.index).matchAll(/(?:where|and|,) *(\p{L}) *=(?!=)/gu), (m) => m[1]).filter((c) => !/[ei]/.test(c));
  const known = /^(?:ln|exp|abs|sin|cos|tan|sec|cot|csc|log|min|max|det|dim|sgn|bin|oct|hex|lcm|gcd|mod|rem|div|and|not|nor|Ei|Si|Ci|Li|li|dot)$/;
  const s = t.slice(0, w.index).replace(/(?<![\^\p{L}\p{N}_]|\^[-−+])\p{L}{2,8}(?![\p{L}\p{N}_(])/gu, (u) => (!known.test(u) && Array.from(u).every((c) => names.includes(c)) ? Array.from(u).join('·') : u));
  return s === t.slice(0, w.index) || /[/÷√∛]\s*(?:\d+\s*)?\p{L}·|\p{L} \p{L}·/u.test(s) ? null : s + t.slice(w.index); // (1/ab is 1/(ab), 1/a·b is not)
}
module.exports = { made, apart };
if (require.main === module) (async () => {
  const path = require('node:path'), ROOT = path.join(__dirname, '../..'), { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
  const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); }, P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, normalizeJa, engineForm };', {});
  const at = engineOf(ROOT);
  if (!at.there) { console.log('no engine here: not run'); process.exit(process.env.CI ? 1 : 0); }
  const E = new Engine(at);
  await E.send({ cmd: 'init' });
  const value = async (t) => { const f = P.engineForm(P.normalizeExpr(P.normalizeJa(t))); if (f.error) return 'refused: ' + f.error; const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: OPTS, store: false, timeout: 3000, max_chars: 500 }); return r ? String(r.result) : 'no answer'; };
  const l = made(opt('seed', 1), opt('n', 300));
  let bad = 0;
  for (const q of l) { const a = await value(q.t), b = await value(q.same), last = (s) => s.split(/ [=≈] /).pop(); if (last(a) !== last(b) || /^refused|^no answer/.test(a)) { bad++; console.log(q.t + '\n    ' + a + '\n    ' + q.same + '\n    ' + b); } }
  console.log(JSON.stringify({ checked: l.length, bad }));
  E.p.kill();
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
