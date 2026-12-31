// The ledger of symbols and the reading of what is typed or pasted (D-054 ①, D-058). The engine is not run here (the page tests and
// tests/symbols do): these check the text sent to it, the reasons, the names and the time.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { SYMBOLS, LANGS, FIELDS, STAGES, stopSymbol, hasZeroPow, typedReplace, findSymbols, searchedKeys, nameIndex, textIn, symbolById, KEY_FIELDS, fieldName, keysOf, keyOf, used, pinned, pinDropped, candidates, useDefined, ownValue, ownFunction, ownBody } from '../src/symbols.ts';
import { readings } from '../src/asks.ts';


test('the ledger: ids and characters once, names in English and Japanese, fields and stages known, a reason only where it stops', () => {
  const ids = new Set<string>(), chars = new Map<string, string>();
  for (const s of SYMBOLS) {
    assert.ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id), s.id);
    assert.ok(!ids.has(s.id), 'twice: ' + s.id); ids.add(s.id);
    assert.ok(s.chars.length > 0, s.id);
    for (const c of s.chars) { assert.ok(!chars.has(c), c + ' in ' + s.id + ' and ' + chars.get(c)); chars.set(c, s.id); }
    assert.ok(s.name.en && s.name.ja && s.reading.en && s.reading.ja, s.id);
    assert.ok((FIELDS as readonly string[]).includes(s.field) && (STAGES as readonly string[]).includes(s.stage), s.id);
    if (s.kind === 'notation') assert.ok(s.why && s.via === 'none', 'a symbol for writing says why: ' + s.id);
    if (s.why) assert.ok(s.why.en && s.why.ja, s.id);
    if (s.via !== 'none') assert.ok(!s.why, 'a symbol that is computed does not stop: ' + s.id);
  }
  assert.ok(SYMBOLS.length >= 180, 'the entries: ' + SYMBOLS.length);
  assert.equal(LANGS.length, 10);
  assert.ok(Object.isFrozen(SYMBOLS) && Object.isFrozen(SYMBOLS[0]) && Object.isFrozen(SYMBOLS[0].name), 'frozen');
  assert.equal(symbolById('integral')?.chars[0], '∫');
  assert.equal(symbolById('no-such'), null);
});

// (with names that the user has defined)
function given<T>(names: string[], f: () => T): T { try { useDefined(() => names); return f(); } finally { useDefined(null); } }

// [typed, sent to the engine]

test('stopSymbol: 200,000 digits go through unchanged, in linear time', () => {
  const big = '1' + '234567890'.repeat(22222) + '1';
  assert.equal(big.length, 200000);
  // (big + '₂' and big + ' nCr 2' took 54 s before the digit runs were tried from their first digit only: 12-19)
  for (const s of [big, big + ' + log(2)', '[' + big + ', 1]', big + '₂', '₂' + big, big + ' nCr 2', big + 'α', 'α' + big]) {
    assert.equal(stopSymbol(s), null);
  }
});

test('readings: what the page says under the field, one entry for each rule that read the expression differently from how it looks', () => {
  const R = (s: string) => readings(s).map((r) => r.kind + ':' + r.part).join(' | ');
  const cases: readonly (readonly [string, string])[] = [
    ['1 + 2', ''], ['', ''], ['π', ''], ['Ω', ''], ['5 μs', ''], ['\\α + 1', ''],
    // a small Greek letter alone: an unknown (D-058 ②), each letter once, in the order typed
    ['α + β', 'greek:α, β'], ['2α + α', 'greek:α'], ['sin(θ)^2 + σ', 'greek:θ, σ'], ['"α" + 1', ''],
    // D-061 ① (12-20): θ δ φ σ τ μ λ alone before brackets, a letter times the bracket, said with the bracket (they look like functions);
    // ζ ψ β worked out as zeta, digamma, beta, said; ζ ψ β with other arguments are letters times the bracket. Each letter once; a long
    // bracket as (…). (θ(1) and φ(10) + δ(0) said nothing until then: the engine's functions; σ(12) was greek:σ)
    ['θ(1)', 'greek-times:θ(1)'], ['σ(12)', 'greek-times:σ(12)'], ['φ(10) + δ(0)', 'greek-times:φ(10) | greek-times:δ(0)'], ['θ(1) + θ(2)', 'greek-times:θ(1)'],
    ['ζ(2)', 'greek-fn:ζ(2)'], ['β(2, 3) + ψ(1)', 'greek-fn:β(2, 3) | greek-fn:ψ(1)'], ['β(2)', 'greek-times:β(2)'], ['2α(x + 1)', 'greek:α'],
    // H1 (12-20): a Greek letter joined to "_" is part of a name: not said
    ['ε_0 + μ_B + sin2θ_W', ''], ['sin2θ_W + θ', 'greek:θ'], ['μ_B(2)', ''],
    // L1 (12-20): the place of each part outside quotes is counted as readSymbols counts it (the β after the quote is not the β of the
    // definition at the start: until then src.indexOf found the start)
    ["β = 'q'β", 'greek:β'],
    ['σ(12) + σ', 'greek:σ | greek-times:σ(12)'], ['aθ(2)', 'greek:θ'], ['\\θ(2)', ''], ['ζ(' + '1+'.repeat(20) + '1)', 'greek-fn:ζ(…)'],
    // (the bracket as said: up to 24 characters whole, then (…); a short bracket far from the start whole)
    ['ζ(' + '1+'.repeat(11) + '12)', 'greek-fn:ζ(' + '1+'.repeat(11) + '12)'], ['ζ(' + '1+'.repeat(11) + '123)', 'greek-fn:ζ(…)'],
    ['1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + ζ(2)', 'greek-fn:ζ(2)'],
    // (a bracket not closed is closed at the end, as it is worked out: until 2.2.1, S5's end, "ζ: a letter" was said of zeta(2 + 1))
    ['θ(2', 'greek-times:θ(2)'], ['ζ(2 + 1', 'greek-fn:ζ(2 + 1)'],
    // ¬
    ['¬(1 > 2)', 'not-logic:(1 > 2)'], ['¬true', 'not-logic:true'], ['¬5', 'not-bits:5'], ['¬(5)', 'not-bits:(5)'], ['¬x', ''], ['x ∨ ¬x', ''],
    // a division before a space and brackets or π: from the left (the engine's adaptive reading; without the space it warns itself)
    // (only a division written tight: with spaces around ÷ the engine reads a ÷ (b c) and warns itself, measured 12-19)
    ['6÷2 (1+2)', 'spaced-div:6÷2 (1+2)'], ['6÷2 (1 + 2)', 'spaced-div:6÷2 (1 + 2)'], ['1/2 π', 'spaced-div:1/2 π'], ['6÷2(1+2)', ''], ['1/2π', ''],
    ['6 ÷ 2 (1 + 2)', ''], ['6 ÷2 (1+2)', ''], ['6÷ 2 (1+2)', ''], ['1 / 2 π', ''],
    ['100 km / 2 h', ''], ['1/2 x', ''], ['(6÷2) (1+2)', ''],
    // lb( is the logarithm to base 2 (lb alone after a number is the pound): said, the pound kept
    ['lb(8)', 'lb-log:lb(8)'], ['lb (8)', 'lb-log:lb (8)'], ['5 lb to kg', ''], ['5 lb', ''], ['lg(1000)', ''],
    ['α + ¬(1 > 2)', 'greek:α | not-logic:(1 > 2)'],
  ];
  for (const [s, want] of cases) assert.equal(R(s), want, s);
  const big = '1' + '234567890'.repeat(22222) + '1';
  for (const s of [big, big + '÷2 (1)', '6÷' + big + ' (1)', '¬' + big]) {
    readings(s); linear('readings of ' + s.slice(0, 2) + '…' + s.slice(-4), 12500, (n) => { readings(s.replace(big, big.slice(0, n))); });
  }
});

test('every reason that stops a calculation is in the 10 languages (the page shows it with textIn: not in the i18n files, 12-19)', () => {
  for (const s of SYMBOLS) {
    if (!s.why || !s.chars.some((c) => Array.from(c).length === 1 && /[^\x00-\x7f]/.test(c))) continue;
    for (const l of LANGS) assert.ok((s.why as { readonly [k: string]: string | undefined })[l], s.id + ' ' + l);
  }
  assert.equal(textIn((symbolById('approx') as { why: { en: string } }).why as never, 'de').startsWith('„Ungefähr gleich“'), true);
});

test('stopSymbol: the symbols for writing stop a calculation, with why; the symbols the tools compute and quoted text do not', () => {
  const stops: readonly (readonly [string, string, string])[] = [['1 ≈ 1', 'approx', '≈'], ['1/3 ≒ 0.333', 'approx', '≒'], ['∀x', 'forall', '∀'], ['a ∥ b', 'parallel', '∥'],
    ['x ∝ y', 'propto', '∝'], ['3 ∣ 12', 'divides', '∣'], ['ℕ', 'naturals', 'ℕ'], ['∇f', 'nabla', '∇'], ['2 ∓ 1', 'minus-plus', '∓'], ['△ABC', 'triangle', '△'],
    // (after a quoted part: the text after the quote is read too, 12-20)
    ['"a" + 1 ≈ 1', 'approx', '≈'], ["'b' ∀x", 'forall', '∀']];
  for (const [t, id, c] of stops) { const r = stopSymbol(t); assert.ok(r, t); assert.equal(r.sym.id, id, t); assert.equal(r.char, c, t); assert.ok(r.sym.why && r.sym.why.ja, t); }
  // (∠ and ∖ are the engine's: 5∠30° a complex number in polar form, {1, 2} ∖ {2} setdiff: 12-19)
  for (const t of ['{1, 2} ∪ {2, 3}', 'A ∩ B', '2 ∈ {1, 2}', 'p ⇒ q', 'p ∧ q', '¬p', '1 + 1', '"≈"', '2 ≤ 3', '∫(x, 0, 1)', 'π', 'α', 'Δx', '100 km → mi', '5∠30°', '{1, 2} ∖ {2}'])
    assert.equal(stopSymbol(t), null, t);
});

test('hasZeroPow: an answer left as 0⁰ (D-058 ③, as corrected: no value, the page says why), and nothing else', () => {
  for (const r of ['0⁰', '1 + 0⁰', '2 × 0⁰', '(0⁰)']) assert.equal(hasZeroPow(r), true, r);
  for (const r of ['10⁰', '20⁰', '0.0⁰', '1 000⁰', '0⁰²', '0', 'x⁰', '', '1']) assert.equal(hasZeroPow(r), false, r);
});

test('typedReplace: <= >= != -> as one types, not the factorial and =', () => {
  const cases: readonly (readonly [string, string | null])[] = [['2<=', '2≤'], ['x >=', 'x ≥'], ['a !=', 'a ≠'], ['!=', '≠'], ['(1 != ', null], ['5!=', null], ['x!=', null],
    [')!=', null], ['1 km ->', '1 km →'], ['2 <', null], ['2 = ', null], ['', null]];
  for (const [b, want] of cases) assert.equal(typedReplace(b), want, b);
});

test('findSymbols: by name, reading, English name, other names and LaTeX names; katakana as hiragana; at least 2 characters', () => {
  const first = (q: string, lang: string) => (findSymbols(q, lang, 8)[0] || { id: '' }).id;
  assert.equal(first('nabla', 'en'), 'nabla');
  assert.equal(first('ナブラ', 'ja'), 'nabla');
  assert.equal(first('せきぶん', 'ja'), 'integral');
  assert.equal(first('セキブン', 'ja'), 'integral');
  assert.equal(first('integral', 'ja'), 'integral');
  assert.equal(first('leq', 'en'), 'le');
  assert.equal(first('partial', 'en'), 'partial');
  assert.equal(first('ぜったいち', 'ja'), 'abs');
  assert.deepEqual(findSymbols('n', 'en', 8), []);
  assert.deepEqual(findSymbols('zzzz', 'en', 8), []);
  assert.ok(findSymbols('si', 'en', 5).length <= 5);
  for (const l of LANGS) assert.ok(nameIndex(l).length >= SYMBOLS.length * 2, l);
});

test('findSymbols: within 16 ms a keystroke (§4): 20,000 queries, the slowest one', () => {
  nameIndex('ja'); nameIndex('en');
  const words = ['si', 'sig', 'sigm', 'int', 'inte', 'せき', 'せきぶ', 'ぶん', 'lo', 'log', 'na', 'nab', 'de', 'del', 'ga', 'gam', 'pa', 'par', 'ze', 'みに'];
  const best = new Map<string, number>(); // (of the 1,000 times each is asked: one alone may stand still while another program has the processor)
  for (let k = 0; k < 20000; k++) {
    const q = words[k % words.length], lang = k % 2 ? 'ja' : 'en';
    const t0 = process.hrtime.bigint();
    findSymbols(q, lang, 8);
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    best.set(q + lang, Math.min(ms, best.get(q + lang) ?? Infinity));
  }
  const worst = Math.max(...best.values());
  assert.ok(worst < 16, 'the slowest query: ' + worst.toFixed(2) + ' ms');
});

test('textIn', () => {
  assert.equal(textIn({ en: 'a', ja: 'あ' }, 'ja'), 'あ');
  assert.equal(textIn({ en: 'a', ja: 'あ' }, 'de'), 'a');
  assert.equal(textIn({ en: 'a', ja: 'あ', de: 'ä' }, 'de'), 'ä');
});

test('readSymbols and readings at their edges (each rule once more, where a near miss would read it differently)', () => {
  const cases: readonly (readonly [string, string])[] = [['ℯx', 'e x'], ['xℯ', 'x e'], ['∜sin(x)', 'root(sin(x), 4)'], ['x₅C₂', 'x comb(5, 2)'], ['ₙCᵣ', 'comb(n, r)'], ['¬(x ⊻ y)', '!(x ⊻ y)'], ['log₂ sin(x)', 'log(sin(x), 2)'], ['log₂ (8)', 'log(8, 2)'], ['log₂', 'log₂'],
    ['‖v‖ + ‖w‖', 'norm(v) + norm(w)'], ['‖v', '‖v'], ['"α" α', '"α" \\α'], ['α "α"', '\\α "α"'], ['∜(16) + ∜2', 'root((16), 4) + root(2, 4)']];
  const R = (s: string) => readings(s).map((r) => r.kind + ':' + r.part).join(' | ');
  const rs: readonly (readonly [string, string])[] = [['"α" + β', 'greek:β'], ["'x' + β + 'γ'", 'greek:β'], ['¬(2x)', ''], ['¬(−1)', 'not-bits:(−1)'], ['¬ (π)', ''],
    ['6÷2  (1)', 'spaced-div:6÷2  (1)'], ['1/2 √2', 'spaced-div:1/2 √2'], ['1/2 √', ''], ['1/2 √(2)x', 'spaced-div:1/2 √(2)'], ['3 + 1/2 √(2)x', 'spaced-div:1/2 √(2)'], ['x6 ÷ 2 (1)', ''], ['(6 ÷ 2) (1)', ''],
    ['(1) + lb(8)', 'lb-log:lb(8)'], ['lb(8) + 1', 'lb-log:lb(8)'], ['lb(8', 'lb-log:lb(8'], ['5 lb (8)', 'lb-log:lb (8)'], ['albedo(1)', '']];
  for (const [s, want] of rs) assert.equal(R(s), want, s);
  assert.equal(stopSymbol('5 P'), null); assert.equal(stopSymbol('E(X) + B(n, p)'), null); const st = stopSymbol('x ∥ y "≈"'); assert.equal(st && st.char, '∥');
  assert.ok(Object.isFrozen(SYMBOLS[0].aliases) && Object.isFrozen((SYMBOLS.find((s) => s.why) as { why: object }).why) && Object.isFrozen(SYMBOLS[5].latex), 'frozen deep');
});

test('findSymbols: the order (the key typed in full, then a name before a reading before an English name before other names, then the shorter)', () => {
  const ids = (q: string, l: string, n: number) => findSymbols(q, l, n).map((s) => s.id).join(' ');
  assert.equal(ids('in', 'en', 6), 'in inverse infinity integers integral intersection'); // "in" typed in full, though only another name
  assert.equal(ids('ta', 'en', 6), 'tan greek-tau tanh'); // tangent (a name) before tau (a reading), though longer
  // (S4, 12-20: within the same kind of name, the earlier stage of school first, then the shorter; before, the shorter only gave
  // 'delta-capital def-equal derivative decimal-mark degree det': Delta (5 letters, high school) before decimal mark (elementary))
  assert.equal(ids('de', 'en', 6), 'decimal-mark degree delta-capital derivative def-equal det');
  assert.equal(ids('かく', 'ja', 6), 'angle degree brackets probability'); // (S4: the brackets of elementary school before probability of high school)
  assert.equal(findSymbols('in', 'en', 3).length, 3); assert.equal(ids('in', 'en', 1), 'in'); assert.equal(ids('lo', 'en', 2), 'log log-base');
  // the first key found at the second place of the keys (a mutant of lo !== -1, lo !== 1, missed them: CI of 3c159d28)
  assert.equal(ids('absolute value of', 'en', 3), 'abs'); assert.equal(ids('2乗', 'ja', 1), 'squared'); assert.equal(ids('zzz', 'en', 3), '');
});

test('the merged reading at its edges: brackets of other kinds, edits not in order, ¬ by what is inside its brackets only, a rule not at the start', () => {
  const T: readonly (readonly [string, string])[] = [['∜(1]', '∜(1]'], ['log₂(8]', 'log₂(8]'], ['log₂ [8, 16]', 'log([8, 16], 2)'], ['∜[16]', 'root([16], 4)'],
    ['log₂(log₂(256))', 'log(log(256, 2), 2)'], ['log₂ 8 + log₃(9) + ∜(16) + ∜81', 'log(8, 2) + log(9, 3) + root((16), 4) + root(81, 4)'],
    ['¬(1)>2', '¬(1)>2'], ['2 > ¬(5)', '2 > ¬(5)'], [' ¬(1 > 2)', ' !(1 > 2)'], ['x¬(1 > 2)', 'x!(1 > 2)'], ['1 + log₂(8)', '1 + log(8, 2)'], ['1 + log₂ 8', '1 + log(8, 2)'],
    [' log₂(8)', ' log(8, 2)'], ['log(100) + ¬(1 > 2)', 'log(100) + !(1 > 2)'], ['log x + α', 'log x + \\α'], ['∜(16', '∜(16'], ['1 + ∜(16)', '1 + root((16), 4)'], ['2 + ∜16', '2 + root(16, 4)']];
  const R = (s: string) => readings(s).map((r) => r.kind + ':' + r.part).join(' | ');
  const RS: readonly (readonly [string, string])[] = [['¬(5x)', ''], ['¬(55x)', ''], ['¬()', ''], ['5 + ¬( )', ''], ['x + ¬(5)', 'not-bits:(5)'], [' ¬(1 > 2)', 'not-logic:(1 > 2)'],
    ['¬(1)>2', 'not-bits:(1)'], ['2 > ¬(5)', 'not-bits:(5)'], ['¬ 5', 'not-bits:5'], ['¬false', 'not-logic:false'], ['¬ true', 'not-logic:true']];
  for (const [s, want] of RS) assert.equal(R(s), want, s);
});

test('a Greek letter defined by the user (β = 5) and the letter of a definition stay a variable of the user: not made an unknown, not said', () => {
  assert.equal(readings('β = 5').length, 0); assert.equal(readings(' θ := 30°').length, 0); assert.equal(readings('  β = α').map((r) => r.part).join(), 'α'); assert.deepEqual(given(['β'], () => readings('β + α')).map((r) => r.part), ['α']);
});

test('D-061 ①: the function each Greek letter before brackets is said with, and a letter of the user before brackets stays theirs', () => {
  const N = (s: string, d: string[] = []) => given(d, () => readings(s)).map((r) => r.kind + ':' + (r.name || '')).join(' | ');
  // θ δ φ: a letter times the bracket, and the function of the engine by its name (heaviside, dirac, totient: D-061 ①)
  assert.equal(N('θ(x)'), 'greek-times:heaviside'); assert.equal(N('δ(0)'), 'greek-times:dirac'); assert.equal(N('φ(10)'), 'greek-times:totient');
  // σ τ μ λ: no function of the engine to give; ζ ψ β with other arguments: a letter times the bracket, no name
  assert.equal(N('σ(12) + τ(6) + μ(6) + λ(2)'), 'greek-times: | greek-times: | greek-times: | greek-times:'); assert.equal(N('β(2)'), 'greek-times:');
  assert.equal(N('ζ(2) + ψ(1) + β(2, 3)'), 'greek-fn:zeta | greek-fn:digamma | greek-fn:beta');
  assert.equal(N('ζ(2) + θ(1)', ['ζ', 'θ']), ''); assert.equal(N('ζ(2)', ['β']), 'greek-fn:zeta');
  assert.equal(given(['αβ'], () => readings('αβ')).length, 0);
});

// ---- D-054 S2 (12-20): the page of symbol keys, recent and pinned symbols, the user's variables given once ---------------------------

test('S2: the fields of the page of symbols, each with a name in the 10 languages; "mine" (pinned, then recent) first', () => {
  assert.equal(KEY_FIELDS[0], 'mine');
  for (const f of KEY_FIELDS) for (const l of LANGS) { const n = fieldName(f, l); assert.ok(n && n.length <= 14, f + ' ' + l + ' ' + n); }
  assert.equal(fieldName('calculus', 'ja'), '解析'); assert.equal(fieldName('greek', 'xx'), fieldName('greek', 'en'));
  // every field of the ledger has a name too (the dictionary lists them all, S3); an unknown one none
  for (const f of FIELDS) for (const l of LANGS) assert.ok(fieldName(f, l), f + ' ' + l);
  assert.equal(fieldName('no-such', 'en'), '');
  // every field of the page has keys; each key of a field is a symbol QCalc computes with (not a sign only for writing)
  for (const f of KEY_FIELDS.slice(1)) {
    const ks = keysOf(f, { pins: [], recent: [] }, 'en');
    assert.ok(ks.length >= 1 && ks.length <= 20, f + ' ' + ks.length); // (one screen: 4 rows of 5 under the row of the fields)
    for (const k of ks) { const s = symbolById(k.id); assert.ok(s && s.kind !== 'notation' && s.via !== 'none', k.id); assert.ok(k.label && k.title, k.id); }
  }
});

test('S2: what a key types (the ins of the ledger or its first character; the forms of ∫ Σ ∏ lim d/dx; the caret inside brackets)', () => {
  const K = (id: string) => { const s = symbolById(id); assert.ok(s, id); return keyOf(s, 'en'); };
  assert.deepEqual([K('le').ins, K('le').back], ['≤', 0]);
  assert.deepEqual([K('sgn').ins, K('sgn').back], ['sgn()', 1]);
  assert.equal(K('integral').form, 'int'); assert.equal(K('sum').form, 'sum'); assert.equal(K('product').form, 'prod'); assert.equal(K('lim').form, 'lim');
  assert.equal(K('derivative').form, 'diff');
  assert.deepEqual([K('combination').ins, K('combination').back, K('combination').label], ['comb(, )', 3, 'ₙCᵣ']);
  assert.deepEqual([K('permutation').ins, K('permutation').back], ['perm(, )', 3]);
  assert.deepEqual([K('log-base').ins, K('log-base').back], ['log(, 2)', 4]);
  assert.deepEqual([K('norm').ins, K('norm').back], ['‖‖', 1]);
  // a small Greek letter types the letter itself (readSymbols makes it a letter for the engine, a variable of the user stays theirs); π
  assert.equal(K('greek-alpha').ins, 'α'); assert.equal(K('pi').ins, 'π');
  // the title: the name and the reading in the language (full-width brackets around a name in Japanese or Chinese characters), the name
  // alone when they are the same, English where the language is not written yet (until S4)
  const T = (id: string, l: string) => keyOf(symbolById(id) as never, l).title;
  assert.equal(T('sum', 'en'), 'summation (sum)'); assert.equal(T('sum', 'ja'), '総和（シグマ）（しぐま）'); assert.equal(T('pi', 'en'), (symbolById('pi') as never as { name: { en: string } }).name.en);
  // (S4, 12-20: the 8 other languages written: German Summe, its reading the same word; Chinese with full-width brackets; a language not
  // written falls back to English)
  assert.equal(T('sum', 'de'), 'Summe'); assert.equal(T('le', 'zh-TW'), '小於或等於（小於等於）'); assert.equal(T('sum', 'xx'), 'summation (sum)');
});

test('S2: recent and pinned symbols — kept only as ids of the ledger, the newest first, without repeats, at most 12 recent and 20 pinned', () => {
  assert.deepEqual(used([], 'sum'), ['sum']); assert.deepEqual(used(['le', 'sum'], 'sum'), ['sum', 'le']);
  assert.deepEqual(used(['no-such', 3, null, 'le'] as never, 'sum'), ['sum', 'le']); assert.deepEqual(used('junk' as never, 'le'), ['le']);
  assert.deepEqual(used(['le'], 'no-such'), ['le']);
  const many = SYMBOLS.slice(0, 20).map((s) => s.id);
  assert.equal(used(many, 'sum').length, 12);
  assert.deepEqual(pinned([], 'sum'), ['sum']); assert.deepEqual(pinned(['sum', 'le'], 'sum'), ['le']); assert.deepEqual(pinned({} as never, 'le'), ['le']);
  assert.equal(pinned(SYMBOLS.slice(0, 40).map((s) => s.id), 'sum').length, 20);
  // the page "mine": the pinned first, then the recent ones not pinned, at most 20
  const mine = keysOf('mine', { pins: ['sum', 'le'], recent: ['ge', 'sum', 'no-such'] }, 'en').map((k) => k.id);
  assert.deepEqual(mine, ['sum', 'le', 'ge']);
  assert.deepEqual(keysOf('mine', { pins: 'x' as never, recent: null as never }, 'en'), []);
  // 20 pinned and more recent: 20 keys, one screen
  const twenty = SYMBOLS.filter((s) => keysOf(s.field, { pins: [], recent: [] }, 'en').some((k) => k.id === s.id)).slice(0, 21).map((s) => s.id);
  assert.equal(keysOf('mine', { pins: twenty.slice(0, 20), recent: [twenty[20]] }, 'en').length, 20);
});

test('S2: the candidates under the field: symbols by their names that QCalc computes with, as their keys type them', () => {
  const C = (w: string, l: string, n = 3) => candidates(w, l, n).map((k) => k.label + '=' + k.ins).join(' ');
  assert.equal(C('integral', 'en'), '∫=integrate()'); assert.equal(C('せきぶん', 'ja'), '∫=integrate()');
  assert.equal(C('le', 'en', 1), '≤=≤'); assert.equal(C('union', 'en'), '∪=∪'); assert.equal(C('zzzz', 'en'), '');
  // a sign only for writing is not offered (nabla: the calculation field would stop at it), nor more than asked
  assert.equal(candidates('nabla', 'en', 3).length, 0); assert.ok(candidates('s', 'en', 2).length <= 2);
  // (looked for among more than asked: the signs only for writing found first leave room for the others)
  assert.deepEqual(candidates('in', 'en', 2).map((k) => k.id), ['in', 'inverse']);
});

// S4 (12-20): a word that begins several names (raíz cuadrada, raíz cúbica, raíz cuarta) gave the shortest name first: ∜ before √ in
// Spanish, ∛ in Italian and Portuguese, and √ was not among the 2 chips. Among the same kind of match, the symbol of the earlier stage of
// school comes first (√ junior high, ∛ ∜ high school); then the shorter name.
test('S4: among names that begin with the word typed, the symbol learned first comes first (raíz → √)', () => {
  // (∛ and ∜: the same stage and names of the same length, raiz cubica and raiz cuarta: their order is the ledger's)
  assert.deepEqual(findSymbols('raíz', 'es', 3).map((s) => s.id).sort(), ['cbrt', 'fourth-root', 'sqrt']); assert.equal(findSymbols('raíz', 'es', 1)[0].id, 'sqrt');
  assert.equal(findSymbols('radice', 'it', 1)[0].id, 'sqrt'); assert.equal(findSymbols('raiz', 'pt-BR', 1)[0].id, 'sqrt');
  assert.equal(candidates('raíz', 'es', 2)[0].label, '√');
  // the kind of match still comes before the stage: an exact name before a longer one, a name before a reading
  assert.equal(findSymbols('sum', 'en', 1)[0].id, 'sum'); assert.equal(findSymbols('le', 'en', 1)[0].id, 'le');
});

// R-1 (the reviewer's second review, HIGH; the owner 12-20 09:4x): the names of the engine with a Greek letter typed without their
// underscore (ε0 the electric constant, μ0, mμ, λC, σt, sin2θW, σ0 … σ3) went as \ε0 (ε × 0 = 0: μ0 × 2 A/(2π × 1 m) was 0 A/m, 400 nT in
// 2.1.1). They are kept as typed wherever they are in a run of letters (2ε0, ε0μ0, ε0x: the engine reads 2 × ε0, ε0 × μ0, ε0 × x), as
// 2.1.1 sent them; ε alone, 2ε, ε x and a name that is not the engine's (ε1, σ4) stay letters. tests/engine-names.cjs checks the list
// against the data of libqalculate.
test('R-1: the names of the engine typed without underscore stay (ε0, μ0, mμ, λC, λCμ, σt, sin2θW, σ0 … σ3); ε, 2ε, ε x, ε1, σ4 are letters', () => {
  // the readings: no "ε is a letter" for ε0
  assert.deepEqual(readings('ε0 + 1').filter((r) => r.kind === 'greek'), []);
  assert.ok(readings('ε + 1').some((r) => r.kind === 'greek'));
});

// QRF-46 (ChatGPT's review, MEDIUM) and R-2 (the reviewer's second review; the owner 12-20 09:4x): n nCr r and n nPr r are read only when
// both sides are numbers alone (digits, a decimal point) between the start or the end, a space, + − × ÷ (+ - * /) or a bracket. Else the
// calculation stops with "write comb(n, r)" (calculators read 2^5 nCr 2 in different ways: QCalc sent 2^comb(5, 2) without a word), and
// no part of a number or a name is taken (∜1E4 and 1E3 nCr 2 cut 1E3; x1 nCr 2 was xcomb(1, 2), #1 nCr 2 lost its #1). K-3: the reading said.
test('QRF-46, R-2: n nCr r only between numbers alone; else stopped with "write comb(n, r)"; the reading said (K-3)', () => {
  const ok: [string, string][] = [['5 nCr 2', 'comb(5, 2)'], ['5nCr2', 'comb(5, 2)'], ['−5 nCr 2', '−comb(5, 2)'], ['2 × 5 nCr 2', '2 × comb(5, 2)'],
    ['(5 nCr 2) + 1', '(comb(5, 2)) + 1'], ['5 nCr 2.5', 'comb(5, 2.5)'], ['10 nPr 3/2', 'perm(10, 3)/2'], ['1+5 nCr 2', '1+comb(5, 2)'], ['5 nCr 2 ÷ 2', 'comb(5, 2) ÷ 2']];
  for (const [x, y] of ok) { assert.equal(stopSymbol(x), null, x); }
  const stop = ['2^5 nCr 2', '6 nCr 2²', '10 nCr 3!', 'x1 nCr 2', 'a_1 nCr 2', '3 + #1 nCr 2', '0x10 nCr 2', '1,000 nCr 2', '1E3 nCr 2', '5 nCr 1E3', '5 nCr x', 'nCr 2', '5 nPr 2²', 'xnCr 2'];
  for (const x of stop) {
    const st = stopSymbol(x);
    assert.ok(st, x);
    const why = textIn(st!.sym.why!, 'en');
    assert.ok(new RegExp(/nPr/.test(x) ? 'perm\\(n, r\\)' : 'comb\\(n, r\\)').test(why), x + ': ' + why);
    assert.ok(textIn(st!.sym.why!, 'ja').includes('と書いてください'), x);
    // (its symbol, and the way to write it in every language)
    assert.equal(st!.sym.id, /nPr/.test(x) ? 'permutation' : 'combination', x);
    for (const l of LANGS) assert.ok(textIn(st!.sym.why!, l).includes(/nPr/.test(x) ? 'perm(n, r)' : 'comb(n, r)') && (l === 'en' || textIn(st!.sym.why!, l) !== textIn(st!.sym.why!, 'en')), x + ' ' + l);
  }
  assert.equal(stopSymbol('2^5 nCr 2')?.char, '2^5 nCr 2'); assert.equal(stopSymbol('3 + #1 nCr 2')?.char, '#1 nCr 2');
  // (quoted text is a note)
  assert.equal(stopSymbol('5 "2^5 nCr 2"'), null);
  // K-3: the reading
  assert.deepEqual(readings('5 nCr 2 + 1').filter((r) => r.kind === 'ncr'), [{ kind: 'ncr', part: '5 nCr 2', name: 'comb(5, 2)' }]);
  assert.deepEqual(readings('10nPr3').filter((r) => r.kind === 'ncr'), [{ kind: 'ncr', part: '10nPr3', name: 'perm(10, 3)' }]);
  assert.deepEqual(readings('5nCr2').filter((r) => r.kind === 'ncr'), [{ kind: 'ncr', part: '5nCr2', name: 'comb(5, 2)' }]);
  assert.equal(textIn(stopSymbol('5 nCr x')!.sym.why!, 'ko').endsWith('(으)로 쓰십시오'), true);
  assert.deepEqual(readings('2^5 nCr 2').filter((r) => r.kind === 'ncr'), []); // (SY-3, the owner's decision of 12-22: as √2e)
});

// R-4 (the reviewer's second review, LOW): with 20 symbols pinned, a 21st pushed the oldest off without a word. pinDropped says which one
// comes off (the page names it in its message), null when none does (fewer than 20, or the symbol unpinned).
test('R-4: pinDropped — the oldest of 20 pinned comes off when a 21st is pinned; none with fewer, or when it is unpinned', () => {
  const ids: string[] = [];
  for (const f of KEY_FIELDS) if (f !== 'mine') for (const k of keysOf(f, { pins: [], recent: [] }, 'en')) if (!ids.includes(k.id)) ids.push(k.id);
  const twenty = ids.slice(0, 20);
  assert.equal(pinDropped(twenty, ids[20]), twenty[19]);
  assert.deepEqual(pinned(twenty, ids[20]).length, 20); assert.ok(!pinned(twenty, ids[20]).includes(twenty[19]));
  assert.equal(pinDropped(twenty.slice(0, 19), ids[20]), null); assert.equal(pinDropped(twenty, twenty[3]), null); assert.equal(pinDropped([], 'sum'), null);
});

// QRF-50 (ChatGPT's review, MEDIUM): <= -> typed inside a note in quotes became ≤ → (5 "a<=b" → 5 "a≤b"), though = and the paste keep
// notes as typed. Not replaced while the caret is inside quotes, closed or not yet; after a closed note, as anywhere.
test('QRF-50: typedReplace leaves the text inside quotes (" and \', open or closed before the caret)', () => {
  for (const b of ['5 "a<=', "5 'a->", '"<=', '1 "x" + "a!=', '2 "a\'s->']) assert.equal(typedReplace(b), null, b);
  assert.equal(typedReplace('5 "a<=b" + 2<='), '5 "a<=b" + 2≤'); assert.equal(typedReplace("'a' ->"), "'a' →"); assert.equal(typedReplace('2<='), '2≤');
  assert.equal(typedReplace('5!='), null); assert.equal(typedReplace('a "x" != '.trimEnd()), 'a "x" ≠');
});

// QRF-47 (ChatGPT's review, MEDIUM): the note under the answer said another reading than the one worked out. ¬(1≦2) was sent as !(1≤2)
// (≦ read as ≤ first) but said as the inversion of the bits: readings reads ≦ ≧ as ≤ ≥ too.
test('QRF-47: readings says ¬(1≦2) and ¬(1≧2) as not, as readSymbols sends them', () => {
  assert.deepEqual(readings('¬(1≦2)').map((r) => r.kind), ['not-logic']); assert.deepEqual(readings('¬(2≧1)').map((r) => r.kind), ['not-logic']);
  assert.deepEqual(readings('¬(12)').map((r) => r.kind), ['not-bits']);
});
test('NG-62 the value of a variable of the user is the one the page gives, null without it', () => {
  assert.equal(ownValue('q'), null);
  try { useDefined(() => ['q'], undefined, undefined, (n) => (n === 'q' ? '√(2)' : null)); assert.equal(ownValue('q'), '√(2)'); assert.equal(ownValue('r'), null); useDefined(() => ['q']); assert.equal(ownValue('q'), null); } finally { useDefined(null); }
});
test('the same expression is asked again after a name or a function of the user is defined', () => {
  const said = (t: string): string => readings(t).map((r) => r.kind).join();
  assert.equal(said('ζ(2)'), 'greek-fn');
  try {
    useDefined(() => ['ζ']); assert.equal(said('ζ(2)'), '');
    useDefined(() => [], (n) => n === 'aθ'); assert.equal(said('aθ(2)'), ''); useDefined(() => []); assert.equal(said('aθ(2)'), 'greek');
  } finally { useDefined(null); }
  assert.equal(said('ζ(2)'), 'greek-fn');
});
test('what the page gives of the names of the user: each is asked, and is nothing when it is not given', () => {
  assert.equal(ownFunction('f'), false); assert.equal(ownBody('f'), null);
  try {
    const body = { sig: 'f(a)', expr: 'a' };
    useDefined(() => ['n'], (n) => n === 'f', (n) => (n === 'f' ? body : null), (n) => (n === 'n' ? '3' : null));
    assert.equal(ownFunction('f'), true); assert.equal(ownFunction('g'), false); assert.equal(ownBody('f'), body); assert.equal(ownBody('g'), null); assert.equal(ownValue('n'), '3');
  } finally { useDefined(null); }
  assert.equal(ownFunction('f'), false); assert.equal(ownBody('f'), null); assert.equal(ownValue('n'), null);
});
test('2.5.1 (D-250): the list of all symbols is searched by a part of a name and by everyday words', () => {
  const F = (w: string, l: string, n = 60) => searchedKeys(w, l, n).map((k) => k.label).join(' ');
  assert.equal(F('', 'ja'), ''); assert.equal(F('qqq', 'en'), '');
  assert.equal(F('ルート', 'ja'), '√'); assert.equal(F('方根', 'ja'), '∛ √'); assert.equal(F('以上', 'ja'), '≥'); assert.equal(F('以下', 'ja'), '≤'); assert.equal(F('未満', 'ja'), '<');
  assert.ok(F('角度', 'ja').startsWith('° ∠')); assert.ok(F('角', 'ja').startsWith('∠ ')); assert.equal(F('余り', 'ja'), 'mod'); assert.equal(F('組み合わせ', 'ja'), 'ₙCᵣ'); assert.equal(F('割る', 'ja'), '÷');
  assert.equal(F('at least', 'en'), '≥'); assert.equal(F('remainder', 'en'), 'mod'); assert.equal(F('Winkel', 'de').slice(0, 3), '∠ °'); assert.equal(F('나머지', 'ko'), 'mod');
  assert.equal(searchedKeys('a', 'en', 5).length, 5); // one character: the names with it, at most max
  const ids = searchedKeys('ar', 'en', 60).map((k) => k.id); assert.equal(new Set(ids).size, ids.length); // none twice
  for (const [l, words] of Object.entries({ en: ['root', 'angle', 'less than'], ja: ['ルート', '角度', '以上'], de: ['Wurzel', 'Winkel', 'kleiner als'], es: ['raíz', 'ángulo', 'menor que'], fr: ['racine', 'angle', 'inférieur à'], id: ['akar', 'sudut', 'kurang dari'], it: ['radice', 'angolo', 'minore di'], ko: ['루트', '각도', '보다 작다'], 'pt-BR': ['raiz', 'ângulo', 'menor que'], 'zh-TW': ['根號', '角度', '小於'] })) for (const w of words) assert.ok(F(w, l), l + ' ' + w); // the examples in the box are found
});
