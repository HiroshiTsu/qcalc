// What the engine made of each text that the page sends ("uses" with "read": true, bridge/qalc-engine.cc), against the words of that text (2.3.1, D-189; SOUDAN-231.md, ChatGPT 3): every word is
// one name that the engine read, letter by letter (a name of the item, or one of its prefixes and a name), and as often. It needs no setting of the engine, and it sees what whole_words does not:
// 5*uAh, where the engine has the hryvnia, UAH, whatever its case.
//   node tests/reading/read-by-engine.cjs [--texts accepted,names,FILE] [--show N]     READ_ENGINE=… another engine
//   (said, no fault: a name that the engine has in other letters, small or capital: usd USD, all ALL, uAh UAH)
//   RE1 each word of what is sent is one that the engine read      RE2 the engine read no unit, value or function that no word is (but those of signs: %, °, √, !, |x|, the arguments not given)
'use strict';
const fs = require('node:fs'), path = require('node:path'), ROOT = path.join(__dirname, '../..');
const { Version } = require('./against-old.cjs'), { OPTS } = require('./engine.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
// (the words of a text, with where they stand; the letters of "…", '…' and \x are the user's names)
const WORD = /"[^"]*"|'[^']*'|\\[\p{L}_][\p{L}\p{N}_]*|0[xbod][\p{L}\p{N}.]+|\d[\d.]*(?:[eE][+-]?\d+)?|[mkµμ]?°[CFR](?![\p{L}])|[\p{L}_µ][\p{L}\p{M}\d_₀-₉]*/gu;
const INFIX = new Set(['mod', 'rem', 'div', 'xor', 'and', 'or', 'not', 'per', 'plus', 'minus', 'times', 'to', 'where', 'cross', 'dot', 'comb', 'perm', 'nor', 'nand', 'bitxor', 'expand', 'factor']);
// (a name that is made, and digits in another base: no words that the engine reads)
const MADE = /^[\p{L}_\\][\p{L}\p{M}\d_₀-₉]*(?:\([^()]*\))? ?:?= ?/u, DIGITS = /(?<![\p{L}\d_])(?:hex|bin|oct|dec)\([^()]*\)/gu;
/** The words of t that no item of what was read is, and the items that no word is. */
function compare(t, read) {
  const words = Array.from(t.replace(/^(?:expand|factor) /, '').replace(DIGITS, '').matchAll(WORD), (m) => m[0]).filter((w) => /^[\p{L}_µ°]/u.test(w) && !INFIX.has(w)), items = [read, read.where, read.to].filter(Boolean).flatMap((r) => (r.items || []).map((i) => ({ ...i, of: r }))), lost = [], other = [];
  const one = (w) => w.replace(/µ/g, 'μ').replace(/(?<=.)_/g, ''), is = (w, i) => i.names.some((n) => one(n) === one(w) || (i.prefix || []).some((p) => one(p + n) === one(w)));
  for (const w of words) {
    if (KNOWN.has(w) || (read.to && !read.to.unit && (' ' + read.to.text + ' ').includes(' ' + w + ' '))) continue; // (the form after "to": hex, fraction)
    const sq = /^(\D+)[23]$/.exec(w), i = items.find((x) => x.count > 0 && is(w, x)) || (sq && items.find((x) => x.kind === 'unit' && x.count > 0 && is(sq[1], x)));
    const any = i || items.find((x) => x.count > 0 && x.names.concat((x.prefix || []).flatMap((p) => x.names.map((n) => p + n))).some((n) => n.toLowerCase() === w.toLowerCase()));
    if (any) any.count--; if (any && !i) other.push(w + ': ' + any.names[0]); else if (!any && !/^E\d+$/.test(w)) lost.push(w); // (E3: the engine says itself that it is 10³)
  }
  return { lost, other, more: items.filter((i) => i.count > 0 && i.of !== read.where && !(i.kind === 'text' || i.names.some((n) => SIGNS.has(n)))) };
}
// (what signs, and what is not typed, are for the engine: the angle unit of sin(x), n and d of expand)
const SIGNS = new Set(['rad', 'gra', 'div', 'multiply', 'divide', 'isMember', 'intersect', 'horzcat', 'vertcat', 'hex', 'bin', 'oct', 'dec', 'base', 'factor', 'log', '%', '‰', 'deg', 'sqrt', 'cbrt', 'abs', 'factorial', 'factorial2', 'mod', 'rem', 'uncertainty', 'interval', 'undefined', 'x', 'y', 'i', 'cis', 'vector', 'matrix', 'comb', 'perm', 'π', 'e', 'arcmin', 'arcsec', 'foot', 'inch', '∞', 'save', 'multifactorial', 'xor',
  'bitand', 'bitor', 'bitnot', 'shift', 'floor', 'ceil', 'cross', 'dot', 'EUR', '$', '£', '¥', 'JPY', 'USD', 'GBP', 'trunc', 'power']);
const KNOWN = new Set(['latex']);
module.exports = { compare };
if (require.main === module) (async () => {
  const V = await new Version(ROOT).start(), show = Number(opt('show', 40)), kinds = opt('texts', 'accepted').split(','), T = [];
  for (const k of kinds) {
    if (k === 'accepted') T.push(...fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0].replace(/\\(.)/g, (m, c) => (c === 't' ? '\t' : c === 'n' ? '\n' : c))).filter((t) => t.trim() && !/^TEX /.test(t)));
    else if (k === 'names') { const c = V.core || require('./tree-doors.cjs').pages(ROOT).dot.core, U = c.units; for (const u of new Set([...U.LONG, ...U.SHORT, ...U.COMPOSITE])) T.push('5 ' + u, '3 m to ' + u); }
    else T.push(...fs.readFileSync(k, 'utf8').split('\n').filter((t) => t.trim()));
  }
  const E = V.E, n = { typed: 0, sent: 0, lost: 0, more: 0 }, by = { lost: {}, more: {}, other: {} };
  for (const t of T) {
    const comma = t.startsWith(',\t'), r = await V.type({ t: comma ? t.slice(2) : t, comma }); n.typed++;
    if (r.no || !r.expr) continue; // (no answer, or stopped by the page itself)
    const text = r.expr.replace(/^(?:expand|factor) /, '').replace(MADE, ''); if (!text) continue;
    const u = await V.E.ask({ cmd: 'uses', expr: text, read: true, timeout: 5000, opts: OPTS }); if (!u || !u.ok || !u.read) continue;
    n.sent++;
    const c = compare(text, u.read), line = t.slice(0, 50) + ' → ' + r.expr.slice(0, 60) + ' = ' + String(r.text || '').slice(0, 40);
    for (const w of new Set(c.other)) (by.other[w] = by.other[w] || []).push(line);
    for (const w of new Set(c.lost)) { n.lost++; (by.lost[w] = by.lost[w] || []).push(line); }
    if (!c.lost.length) for (const i of c.more) { n.more++; const w = (i.prefix ? i.prefix[0] + ' + ' : '') + i.names[0]; (by.more[w] = by.more[w] || []).push(line); }
  }
  for (const [id, k, what] of [['RE1', 'lost', 'each word that is sent is one that the engine read'], ['RE2', 'more', 'the engine read nothing that no word is']]) {
    const l = Object.entries(by[k]).sort((a, b) => b[1].length - a[1].length);
    console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + what); for (const [w, x] of l.slice(0, show)) console.log('    ' + w + '  (' + x.length + ')  ' + x[0]);
  }
  const o = Object.entries(by.other); console.log('      in other letters (' + o.length + '): ' + o.map(([w, l]) => w + ' (' + l[0].split(' = ').pop() + ')').join(', ').slice(0, 6000));
  console.log(JSON.stringify(n)); E.p.kill(); if (!n.sent) console.log('FAIL RE0  the engine said of no text what it read'); process.exit(n.lost || n.more || !n.sent ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
