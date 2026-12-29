// Where a value is another one than in 2.2.0, a reason is not enough, and "looked at" is not either (2.2.1, NG-326; the reviewer 12-23 23:47: log 8, 2 went from 3 to
// [3 ln 2, 2] without a word, and stood among 709 that had been passed by eye). Such a difference passes only when the present answer is right by a value that is worked out:
//   right.py             the text read by a small reading of its own, and mpmath
//   against-right.json   { text: { calc, why } }: calc is what the text is worth, in Python (worked.py; no code of the app), and is compared with the answer at each run;
//                        why is '' where the text has one ordinary reading, "D-nnn" where a decision made it (DECIDED below), or "2.2.0: other text", which 2.2.0 read this way
//   worked.py            the same value written another way; for the next line and the memory, three times the answer
//   D-144                a sign, a point or a name at the end is left out and said: what 2.2.0 itself answers without it
//   node tests/reading/against-right.cjs --check    the table alone: every entry has its calc, every "why" is one of these (a second; in the tests of core/)
'use strict';
require('../lib/whole-output.cjs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { OPTS, valueOf } = require('./engine.cjs');
const TABLE = require('./against-right.json');
const DECIDED = { 'D-137': '% in brackets, or with a power, is a number; the letter after the expression of integrate, limit and diff is the variable', 'D-138': 'h:min is a time', 'D-140': 'a value that is missing is said', 'D-144': 'signs at the end are left out and said', 'D-147': 'Kg and Km are kg and km, said', 'D-181': '"in" between two amounts that measure the same is "to", said', 'D-183': 'kmh is km/h, said', 'D-184': 'gm is g, said; a word that is not known is said', 'D-195': 'choose between two numbers is nCr', 'D-204': '10% of 200 is one part after a division, said' };
const near = (a, b) => !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-8 * Math.max(1e-300, Math.hypot(...b));
const key = (r) => (r.comma ? ',' : '.') + r.t;
const PY = process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3';
function python(file, lines) {
  if (!lines.length) return [];
  const out = spawnSync(PY, [path.join(__dirname, file)], { input: lines.map((l) => JSON.stringify(l)).join('\n') + '\n', encoding: 'utf8', maxBuffer: 1e8 });
  if (out.status !== 0) throw new Error(file + ': ' + out.stderr);
  const l = out.stdout.split('\n').filter(Boolean).map((x) => JSON.parse(x));
  if (l.length !== lines.length) throw new Error(file + ': ' + l.length + ' answers to ' + lines.length);
  return l;
}
/** What is wrong with the table: a text without a calculation, or with a reason that is none. */
function faults(table = TABLE) {
  const out = [];
  for (const [t, e] of Object.entries(table)) {
    const more = Object.keys(e).filter((k) => !/^(?:calc|why|next|memory)$/.test(k)), all = [e.calc, e.next, e.memory].filter((c) => c !== undefined); // (next, memory: what #n × 3 and MR × 3 give, where it is not three times what is shown)
    if (!/^[.,]/.test(t)) out.push(t + ': "." or "," (the decimal point) goes first');
    if (more.length) out.push(t + ': ' + more.join(', '));
    if (!all.length || all.some((c) => typeof c !== 'string' || !c.trim())) out.push(t + ': no calculation');
    else if (all.some((c) => /^\s*shown\([^()]*\)\s*$/.test(c))) out.push(t + ': its calculation is an answer copied');
    if (e.why !== undefined && !(DECIDED[e.why] || /^2\.2\.0: \S/.test(e.why))) out.push(t + ': no decision and no text of 2.2.0: ' + e.why);
  }
  return out;
}
// a text without what is at its end, one step after the other (D-144)
function shorter(t) {
  const out = [];
  for (let s = t.trim(), i = 0; i < 6; i++) {
    const n = s.replace(/(?:\s*[+\-−×÷*/^,;.=([{<>≤≥≠∧∨∪→]|\s*[)\]}](?=\s*$)|\s+(?:to|and|or|mod)|(?:sin|cos|tan|log|ln|max|min|year))\s*$/, '');
    if (n === s || !n.trim()) break;
    out.push(s = n);
  }
  return out;
}
// Letters side by side that all have a value (½mc^2 where m = 7 L, c = 2 kg/m³), as what they are worth in Python: a reading of its own, of the texts of this form only (else null).
// 2.2.0 took them for a unit (da, ha, hp, ft); that they are the letters is NG-548.
function given(t) {
  const w = /^(.+?) where (.+)$/u.exec(t);
  if (!w) return null;
  const value = {}, rest = w[2].replace(/(?:^|and|,)\s*(\p{L})\s*=\s*(\d+(?:\.\d+)?)\s*([^\s,=()\\]*)(?=\s*(?:,|and\b|$))/gu, (all, l, n, u) => { value[l] = 'shown(' + JSON.stringify(n + (u ? ' ' + u.replace(/\^2/g, '²').replace(/\^3/g, '³') : '')) + ')'; return ''; });
  if (rest.trim()) return null;
  let s = w[1].replace(/²/g, '^2').replace(/³/g, '^3'), out = '', d = 0;
  s = s.replace(/^(\(|√\()?1\/2 (?=\p{L})/u, '$1½').replace(/^√(?=[^(])/, '');
  if (/√/.test(w[1]) && !/^√\(.*\)$/.test(w[1])) return null;
  const part = (p) => { const m = /^(½|\d+(?: ×)?(?= ?\p{L}))? ?((?:\p{L}(?:\^\d)? ?)*)$/u.exec(p.trim()); if (!m || (!m[1] && !m[2])) return null; const l = Array.from(m[2].matchAll(/(\p{L})(?:\^(\d))?/gu)); return l.some((x) => !value[x[1]]) ? null : '(' + [m[1] === '½' ? 'mpf(1)/2' : m[1] ? m[1].replace(/ ×/, '') : '1'].concat(l.map((x) => value[x[1]] + (x[2] ? '**' + x[2] : ''))).join('*') + ')'; };
  const root = s.startsWith('√'), body = s.replace(/^√/, '').replace(/^\((.*)\)$/, '$1');
  if (/[()]/.test(body)) return null;
  const l = body.split('/');
  if (l.length > 2 || (l[1] && !/^\p{L}(?:\^\d)?$/u.test(l[1].trim()))) return null;
  out = l.map(part); d = out.includes(null);
  return d ? null : (root ? 'M.sqrt(' : '(') + out.join('/') + ')';
}
/** rows: the differences; ask(P, expr, opts): the present engine; pages: { dot, comma }; old, now: a text typed in 2.2.0 and today. Sets r.right, or takes r.why away. */
module.exports = async function judge(rows, ask, pages, old, now) {
  const bad = faults();
  if (bad.length) throw new Error('against-right.json:\n' + bad.join('\n'));
  // (whatever 2.2.0 or this version says beside it: "," separates values was said beside [3 ln 2, 2])
  const all = rows.filter((r) => /^(?:value|next|memory)$/.test(r.d)), P = pages.dot, count = {};
  const rights = python('right.py', all.map((r) => (r.comma ? '' : r.t)));
  // (the constant of an integral without limits is written 'C' in the next line, and is that of the line; anywhere else a 'C' beside coulombs is an error, NG-738)
  const own1 = (s, r) => (P.core.asks.constantIn(r.now.expr || r.t) ? s.replace(/'C'|\\C/g, 'C') : s), at = (r) => own1(String(r.d === 'value' ? r.now.raw : r.d === 'next' ? r.now.next : r.now.mem), r), was = (r) => String(r.d === 'value' ? r.old.raw : r.d === 'next' ? r.old.next : r.old.mem);
  const same = python('worked.py', all.map((r) => ({ now: at(r), old: was(r) })));
  const letters = new Map(all.map((r) => [r, r.d === 'value' && !TABLE[key(r)] ? given(r.t) : null]));
  const own = (r) => { const e = TABLE[key(r)]; return letters.get(r) || (e && (r.d === 'value' ? e.calc : e[r.d])); };
  const calc = python('worked.py', all.map((r, i) => (own(r) ? { now: at(r), calc: own(r) } : r.d !== 'value' ? { now: at(r), of: String(r.now.raw) } : rights[i] && !/[xy]/.test(at(r)) && Number(rights[i][1]) === 0 ? { now: at(r), calc: rights[i][0].replace(/^-/, '-1*') } : { now: '0', old: '1' }))); // num-ok: a value of the test
  const number = async (t) => {
    let e; try { e = P.engineForm('(' + t + ') where x = 1.7 and y = 2.3'); } catch (x) { return null; }
    if (!e || e.error) return null;
    const r = await ask(P, e.expr, Object.assign({}, OPTS, { approx: 'approximate', complex: 'rect' }));
    if (!r || !r.ok || !r.result || (r.messages || []).some((m) => m.type === 'error')) return null;
    return valueOf({ ok: true, result: String(r.result).split(/ [≈=] /).pop() });
  };
  for (const [i, r] of all.entries()) {
    const right = rights[i] && rights[i].map(Number), put = letters.get(r), e = put ? { calc: put } : own(r) ? TABLE[key(r)] : undefined; // num-ok: a value of the test
    let by = '', not = '';
    if (e) {
      by = calc[i] === 'right' ? (put ? 'the letters put in, and its value (NG-548)' : e.why && DECIDED[e.why] ? e.why + ', and its value' : 'its value') : ''; not = by ? '' : calc[i];
      // (what 2.2.0 read this way must still be the same: the two are asked)
      const like = by && /^2\.2\.0: (.*)$/.exec(e.why || '');
      if (like) { const a = await old({ t: like[1], comma: r.comma }), b = await now({ t: like[1], comma: r.comma }); if (a.no || b.no || (a.raw !== b.raw && python('worked.py', [{ now: String(b.raw), old: String(a.raw) }])[0] !== 'same')) { by = ''; not = '2.2.0 does not read ' + like[1] + ' as today: ' + (a.no || a.raw) + ', ' + (b.no || b.raw); } }
    }
    if (!by && same[i] === 'same') by = 'the same value';
    if (!by && !e && calc[i] === 'right') by = 'mpmath';
    if (!by && calc[i] === 'three') by = 'three times the answer';
    if (!by && r.d === 'value' && !not) {
      const v = r.now.input ? await number(r.now.input) : null;
      if (right) by = near(v, right) ? 'mpmath' : ''; else if (near(v, r.old.input ? await number(r.old.input) : null)) by = 'the same value';
      not = right && !by ? 'right.py: ' + right : '';
    }
    if (!by && r.d === 'value' && !right && (r.now.said || []).length) for (const t of shorter(r.t)) {
      const o = await old({ t, comma: r.comma });
      if (!o.no && (o.raw === r.now.raw || python('worked.py', [{ now: at(r), old: String(o.raw) }])[0] === 'same')) { by = 'D-144, and what 2.2.0 answers without its end'; break; }
    }
    if (!by && r.d !== 'value' && at(r) === 'NONE') by = 'no answer in the time of this test';
    if (!by && r.d !== 'value' && /^\s*\{|^no: /.test(at(r))) by = 'no value, and why it has none';
    if (!by && r.d === 'value' && /montecarlo|\brand/i.test(r.t)) by = 'another at each time';
    if (by) count[by] = (count[by] || 0) + 1;
    r.right = by || undefined; r.not = not || undefined;
    if (by) r.why = r.why || 'the value is worked out'; else { r.why = ''; r.unproved = true; }
  }
  return Object.assign({ of: all.length }, count);
};
module.exports.faults = faults;
module.exports.worked = (l) => python('worked.py', l); // (l: { now, old }: 'same' where it is the same value written another way)
module.exports.calcOf = (r) => (TABLE[key(r)] || {}).calc;
if (require.main === module) {
  const bad = faults(), l = Object.values(TABLE), read = python('worked.py', l.map((e) => ({ now: '0', calc: e.calc || e.memory || e.next }))).map((s, i) => (/^unread/.test(s) ? Object.keys(TABLE)[i] + ': ' + s : '')).filter(Boolean);
  for (const b of bad.concat(read)) console.log(b);
  console.log(JSON.stringify({ texts: l.length, decided: l.filter((e) => DECIDED[e.why]).length, faults: bad.length + read.length }));
  process.exit(bad.length || read.length ? 1 : 0);
}
