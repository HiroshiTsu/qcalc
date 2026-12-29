// What this version answers and 2.2.0 did not, and what 2.2.0 answered and this version refuses: by value (the reviewer 12-24 08:45). Until then a reason was enough for both
// ("an answer where 2.2.0 had none", "it cannot be read here"): an answer that is wrong, or a right one that was lost, had passed.
//   gained    right.py (mpmath); the table against-right.json; or 2.2.0 itself, asked the same in the letters and signs that it reads (plainer: diff(alpha², alpha) as diff(x², x),
//             ∑ as sum, 5‼ as 5!!). The rewriting is of this file, not of the app
//   refused   the value of 2.2.0 must not be the one of right.py: a right answer that is lost is a failure
'use strict';
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { valueOf } = require('./engine.cjs');
const PY = process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3';
function python(file, lines) {
  const run = spawnSync(PY, [path.join(__dirname, file)], { input: lines.map((l) => JSON.stringify(l)).join('\n') + '\n', encoding: 'utf8', maxBuffer: 1e8 });
  if (run.status !== 0) throw new Error(file + ': ' + run.stderr);
  return run.stdout.split('\n').filter(Boolean).map((l) => JSON.parse(l));
}
const near = (a, b) => !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-8 * Math.max(1e-300, Math.hypot(...b));
const value = (t) => { try { return valueOf({ ok: true, result: String(t).replace(/ {2}\{.*$/, '').split(/ [≈=] /).pop() }); } catch (e) { return null; } };
const WORDS = 'arcsin arccos arctan arcsec arccsc arccot arsinh arcosh artanh sinh cosh tanh sin cos tan sec csc cot log ln lg exp sqrt cbrt abs floor ceil round max min mean total median stdev gcd lcm comb perm sum product integrate integral diff derivative limit solve where and or xor not mod rem to det transpose norm dot cross pi e i x y z ans'.split(' ');
const SIGNS = [[/[∑Σ]/g, 'sum'], [/[∏Π]/g, 'product'], [/\blim\b/g, 'limit'], [/\bintegral\b|∫(?=\s*\()/g, 'integrate'], [/^∫ (.+) d(\p{L})$/u, 'integrate($1, $2)'], [/∂(?=\()/g, 'diff'], [/ᴇ/g, 'E'], [/‼/g, '!!'], [/\bn([CP])r\(/g, (m, k) => (k === 'C' ? 'comb(' : 'perm(')], [/\bd\/d([a-z])\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, 'diff($2, $1)'],
  [/⊤/g, '^T'], [/∗|⋅/g, '*'], [/(\d)_(?=\d)/g, '$1'], [/log₂\s*\(/g, 'log2('], [/log₁₀\s*\(/g, 'log10('], [/log₂\s*(\d+(?:\.\d+)?)(?![\d.!²³^%])/g, 'log2($1)'], [/log₁₀\s*(\d+(?:\.\d+)?)(?![\d.!²³^%])/g, 'log10($1)'],
  [/\b(sin|cos|tan|ln)\s*\^\s*2\s+(\d+(?:\.\d+)?°?)(?![\d.!²³^%])/g, '($1($2))^2'], [/\b(sin|cos|tan)\s*\^\s*-1\s+(\d+(?:\.\d+)?)(?![\d.!²³^%])/g, 'arc$1($2)']];
// ½mc² where m = 5 kg and c = 3 as ½*(5 kg)*(3)²: letters that all are given are their product, and a power is of the last
function putIn(s) {
  const m = /^(.*?)\s+where\s+(.*)$/.exec(s); if (!m) return '';
  const given = new Map(m[2].split(/\s*(?:\band\b|,(?=\s*[\p{L}_][\p{L}\p{Nd}₀-₉_]*\s*=))\s*/u).map((q) => /^\s*(\\?[\p{L}_][\p{L}\p{Nd}₀-₉_]*)\s*=\s*(.+?)\s*$/u.exec(q)).filter(Boolean).map((q) => [q[1], q[2]]));
  if (!given.size) return '';
  let ok = true;
  const out = m[1].replace(/\\?[\p{L}_][\p{L}\p{Nd}₀-₉_]*/gu, (w, at) => {
    if (given.has(w)) return (/[\d½)]\s*$/.test(m[1].slice(0, at)) ? '*' : '') + '(' + given.get(w) + ')';
    if (WORDS.includes(w)) return w;
    const l = Array.from(w); if (!l.every((c) => given.has(c))) { ok = false; return w; }
    return (/[\d½)]\s*$/.test(m[1].slice(0, at)) ? '*' : '') + l.map((c) => '(' + given.get(c) + ')').join('*');
  });
  return ok ? out : '';
}
// LaTeX in the signs that 2.2.0 reads (typed in the field; it read \sin(x) as s × in × x). A small one of its own: what it does not know stays, and is then not proved
const TEX = [[/\\(?:left|right)\s*\./g, ''], [/\\(?:left|right|displaystyle|limits)(?![A-Za-z])/g, ''], [/\\[,;:! ]|\\q?quad(?![A-Za-z])/g, ' '], [/\\text\{([^{}]*)\}/g, (m, x) => x.replace(/[“”]/g, '"').replace(/\\/g, '')], [/\\mathbin\{\\%\}/g, ' rem '], [/\\%/g, '%'], [/\\([|{}])/g, '$1'],
  [/\\(?:mathrm|operatorname|mathit)\{([^{}]*)\}/g, '$1'], [/\\(?:cdot|times|ast)(?![A-Za-z])\s*/g, '*'], [/\\div(?![A-Za-z])/g, '/'], [/\\pm(?![A-Za-z])/g, '±'], [/\\(?:land|wedge)(?![A-Za-z])/g, ' and '], [/\\(?:lor|vee)(?![A-Za-z])/g, ' or '], [/\\(?:lnot|neg)(?![A-Za-z])\s*(?=\d)/g, '~'], [/\\(?:lnot|neg)(?![A-Za-z])\s*/g, '!'], [/\\(ln|log)(?=\\)/g, '$1 '], [/\\b?mod(?![A-Za-z])/g, ' mod '],
  [/\\le(?:q|qq|qslant)?(?![A-Za-z])/g, '<='], [/\\ge(?:q|qq|qslant)?(?![A-Za-z])/g, '>='], [/\\(?:neq?|not\s*=)(?![A-Za-z])/g, '!='], [/\^\{?\\circ\}?/g, '°'], [/\\lfloor(.*?)\\rfloor/g, 'floor($1)'], [/\\lceil(.*?)\\rceil/g, 'ceil($1)'], [/\\[lr]vert(?![A-Za-z])/g, '|'], [/\\Gamma(?![A-Za-z])/g, 'gamma'], [/\\pi(?![A-Za-z])/g, ' pi '], [/\\to\s*$/, ''],
  [/\\frac\s*(\d)\s*(\d)/g, '(($1)/($2))'], [/\\binom\s*(\d)\s*(\d)/g, 'comb($1, $2)'], [/\\sqrt\s*(\d)/g, 'sqrt($1)'], [/\\(sin|cos|tan)\s*\^\s*\{?-1\}?/g, 'arc$1 '], [/\\(sin|cos|tan|ln)\s*\^\s*(\d)\s*(\([^()]*\)|[a-z\d])/g, (m, f, n, x) => '((' + f + '(' + x + '))^' + n + ')'],
  [/\\(sin|cos|tan|ln)\s*(-?[a-z\d]+)(?![a-z\d(.,])/g, '$1($2)'], [/\\int\s*(.*?)\s*d([a-z])$/, 'integrate($1, $2)'], [/\^\{([^{}]*)\}/g, '^($1)']];
function texPlain(t) {
  let s = t.replace(/\$([^$]*)\$/g, (m, x) => (m === t ? x : '(' + x + ')'))
    .replace(/\\frac\{(?:\\mathrm\{d\}|d)(?:\^\{?(\d)\}?)?\}\{(?:\\mathrm\{d\}|d)([a-z])(?:\^\{?\d\}?)?\}\s*(\([^()]*\)|[^\s+]+)$/, (m, n, v, f) => 'diff(' + f + ', ' + v + (n ? ', ' + n : '') + ')');
  for (let n = 0, was = ''; was !== s && n < 12; n++) {
    was = s;
    for (const [re, by] of TEX) s = s.replace(re, by);
    s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\binom\{([^{}]*)\}\{([^{}]*)\}/g, 'comb($1, $2)').replace(/\\sqrt\[([^[\]{}]*)\]\{([^{}]*)\}/g, 'root($2, $1)').replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)');
  }
  return s.replace(/\\([A-Za-z]{2,})/g, '$1').trim();
}
/** The text in the letters and signs that 2.2.0 reads: [[text, name, letter], …], the first without another letter. */
function plainer(t) {
  let s = t.normalize('NFKC') === t || !/[\uff01-\uff5e]/.test(t) ? t : t.normalize('NFKC');
  for (const [re, by] of SIGNS) s = s.replace(re, by);
  const out = s === t ? [] : [[s, '', '']], given = putIn(s); if (given) out.unshift([given, '', '']);
  if (/\\[A-Za-z]{2}|\\[,;]/.test(t)) out.unshift([texPlain(t), '', '']);
  const names = new Set((s.match(/(?<![\p{L}_\\])\\?[\p{L}_][\p{L}\p{Nd}₀-₉_]*(?![\p{L}\p{Nd}₀-₉_]|\s*\()/gu) || []).filter((w) => !['pi', 'e', 'i', 'x', 'y', 'z', 'where', 'and', 'to', 'ans'].includes(w))), free = ['x', 'y', 'z'].filter((v) => !new RegExp('(?<!\\p{L})' + v + '(?!\\p{L})', 'u').test(s));
  for (const n of names) if (free.length) out.push([s.replace(new RegExp('(?<![\\p{L}_\\\\])' + n.replace(/\\/g, '\\\\') + '(?![\\p{L}\\p{Nd}₀-₉_])', 'gu'), free[0]), n.replace(/^\\/, ''), free[0]]);
  return out.slice(0, 8);
}
/** rows: the differences; old: a text typed in 2.2.0; table: against-right.json's answer for a row or undefined. Sets r.right, or r.unproved with r.not. */
module.exports = async function gained(rows, old, sameValue, at17, calcOf = () => undefined) {
  const count = {}, add = (k) => { count[k] = (count[k] || 0) + 1; };
  // (the same value, shown another way: each part of what is shown is it, = √(33)/2 ≈ 2.87)
  const F = rows.filter((r) => r.d === 'sign' || r.d === 'form'), parts = F.map((r) => String(r.now.text).replace(/^[=≈]\s*/, '').split(/ [=≈] /)), pairs = parts.flatMap((l) => l.slice(1).map((q) => ({ now: q, old: l[0] })));
  const same = pairs.length ? python('worked.py', pairs) : []; let at = 0;
  // (x ≈ 1.79176 or x ≈ 1.791759: one root, rounded in two ways, and now once: each is a root of the other list to the digits that it has)
  const roots = (t) => { const l = String(t || '').split(' or ').map((p) => /^([a-z]) [≈=] (−?\d+(?:\.\d+)?)$/.exec(p.trim())); return l.every(Boolean) ? l.map((m) => m[2].replace('−', '-')) : null; };
  const rounds = (p, q) => { const d = Math.min(...[p, q].map((x) => (x.split('.')[1] || '').length)); return Number(p).toFixed(d) === Number(q).toFixed(d); }; // num-ok: a value of the test
  const once = (r) => { const o = roots(r.old.text), n = roots(r.now.text); return !!o && !!n && n.length < o.length && o.every((p) => n.some((q) => rounds(p, q))) && n.every((q) => o.some((p) => rounds(p, q))); };
  F.forEach((r, i) => { const own = parts[i].slice(1).map(() => same[at++]), ok = once(r) || own.every((g) => g === 'same' || /^unread/.test(g)); r.right = ok ? 'the same value, shown another way' : undefined; r.why = ok ? r.right : ''; if (!ok) r.not = 'the parts of the answer differ'; add(ok ? r.right : r.not); });
  const plain = async (r) => {
    for (const [t, n, v] of plainer(r.t)) {
      const o = await old({ t, comma: r.comma }); if (o.no) continue;
      const back = n ? String(r.now.raw).replace(new RegExp('["\'\\\\]?(?<!\\p{L})' + n.replace(/^\\/, '') + '(?![\\p{L}\\p{N}_])["\']?', 'gu'), v) : String(r.now.raw);
      if (sameValue(o.raw, back) || near(value(o.raw), value(back)) || python('worked.py', [{ now: back, old: String(o.raw) }])[0] === 'same') { r.plain = t; return true; }
    }
    return false;
  };
  // (an expression that was made from a tree: the value of the tree, by tree-oracle.py, which sees no text)
  const T = at17 ? rows.filter((r) => r.tree && (r.d === 'gained' || (r.d === 'value' && r.unproved))) : [];
  const V = new Array(T.length); if (T.length) for (const l of python('tree-oracle.py', T.map((r, i) => ({ id: i, t: r.tree, x: '1.7' })))) V[l.id] = l; // (not in their order)
  for (const [i, r] of T.entries()) {
    if (!V[i] || V[i].v === null || V[i].v === undefined) continue;
    const want = [Number(V[i].v), 0]; let got = value(await at17(r)); if (!near(got, want)) got = value(await at17(r, true)) || got; // num-ok: a value of the test
    if (!got) continue;
    if (near(got, want)) { r.right = r.why = 'the value of its tree'; r.unproved = false; r.not = undefined; add(r.why); }
    else if (got) { r.why = ''; r.not = 'the value of its tree is ' + V[i].v; r.wrong = true; add('another than its tree'); }
  }
  // (a value that against-right.cjs could not work out: ma where m = 4 and a = 2 m/s² as (4)*(2 m/s²) in 2.2.0)
  for (const r of rows) if (r.d === 'value' && r.unproved && /^\s*[\p{L}_][\p{L}\p{N}_]*\([^()]*\)\s*:=/u.test(r.t)) { r.right = r.why = 'a definition: its values are asked by --texts defs'; r.unproved = false; r.not = undefined; add(r.why); }
  for (const r of rows) if (r.d === 'value' && r.unproved && await plain(r)) { r.right = r.why = '2.2.0, in plainer signs'; r.unproved = false; r.not = undefined; add(r.why); }
  const G = rows.filter((r) => r.d === 'gained' || r.d === 'refused');
  if (!G.length) return count;
  // (what right.py does not read as the app does, by decision: 1.2.3, .333 333, 0x1F, 3%%, a date; x0 and 2x1, names that nobody gave a value: named, D-184)
  const R = python('right.py', G.map((r) => (r.comma || /\d\.\d*\.|\d \d|0x|exp\d|[%‰‱]\s*[%‰‱]|\d-\d\d-\d|(?<![A-Za-z_])[xyz]\d/.test(r.t) ? '' : r.t)));
  for (const [i, r] of G.entries()) {
    if (r.wrong || (r.d === 'gained' && r.right)) continue;
    const right = R[i] && R[i].map(Number); // num-ok: a value of the test
    if (r.d === 'refused') { if (right && !/^TIME/.test(r.now.no) && near(value(r.old.raw), right)) { r.why = ''; r.not = 'the answer of 2.2.0 was right'; add('a right answer lost'); } continue; }
    if (/:=/.test(r.t)) { r.why = 'a definition: its values are asked by --texts defs'; add(r.why); continue; }
    let by = '';
    const calc = calcOf(r); if (calc) { const got = python('worked.py', [{ now: String(r.now.raw), calc }])[0]; if (got === 'right') by = 'its value'; else { r.why = ''; r.not = got; add('another than its value'); continue; } }
    if (!by && r.want !== undefined && near(value(r.now.raw), [].concat(r.want).concat(0).slice(0, 2).map(Number))) by = 'its value'; // num-ok: a value of the test
    if (!by && right && !/[xyzC]/.test(r.now.raw)) { if (near(value(r.now.raw), right)) by = 'mpmath'; else { r.why = ''; r.not = 'right.py: ' + R[i][0]; add('another than mpmath'); continue; } }
    if (!by && await plain(r)) by = '2.2.0, in plainer signs';
    if (by) { r.right = r.why = by; add(by); } else { r.unproved = true; r.why = ''; r.not = 'an answer that is not worked out'; add('not worked out'); }
  }
  return count;
};
module.exports.plainer = plainer;
module.exports.texPlain = texPlain;
