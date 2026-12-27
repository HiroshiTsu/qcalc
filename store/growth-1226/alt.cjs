// The alternative texts of the pictures for Google Play (140 characters at most): the headline, the small line, and what is worked out on the picture. node alt.cjs > final/alt-texts.md
const { D } = require('./texts-design.cjs'), { V } = require('./texts.cjs');
const ON = { 1: '1/3 + 1/4 = 7/12', 2: 'x² − 5x + 6 = 0', 5: 'y = √x; z = sin x · cos y', 6: '{inch} = {cm} cm' };
const J = { ja: '。', 'zh-TW': '。' };
let bad = 0; const line = (n, l) => { if (l.length > 140) { bad++; console.error('too long', n, l.length); } return l; }, MAIN = {}, X = require('./texts-custom.cjs'), out = console.log;
out('# 代替テキスト（alt）\n\nalt.cjs が作った。Play Console の画像の「代替テキスト」に入れる。タブレットは、「タブレットの 3」のほかは電話の文を使う（t7・t10 の 1・2・4・5・6・7・8 = 電話の 1・2・5・6・3・7・8）。custom- の 4 つは、タブレットも電話と同じ番号。');
// what the cards of texts-custom.cjs answer, in English and Japanese; those of the main listings (digits, subnet) in each language
const NET = { en: '4 subnets', es: '4 subredes', 'pt-BR': '4 sub-redes', de: '4 Subnetze', fr: '4 sous-réseaux', it: '4 sottoreti', id: '4 subnet', ko: '서브넷 4개' };
const digits = (id) => id === 'ja' ? 'π を ' + X.N(id, 2e5) + 'で表示' : 'π' + (id === 'zh-TW' ? '：' : id === 'fr' ? '\u00a0: ' : ': ') + X.N(id, 2e5), subnet = (id) => id === 'ja' ? '10.20.0.0/22：サブネット 4 個' : id === 'zh-TW' ? '10.20.0.0/22：4 個子網路' : '10.20.0.0/22: ' + NET[X.D[id].lang];
// (the line of the history that takes the tax on #4 = 15,000)
const total = (id) => `#4 + ${V[id].vat} = ${(15000 + 150 * parseFloat(V[id].vat)).toLocaleString(V[id].locale)}`;
// two lines of a headline as one: in Japanese and Chinese without a space, but beside a Latin letter or a digit with one
const one = (a, id, n) => J[id] ? (n === 6 ? a.join('・') : a.join(/[A-Za-z0-9]$/.test(a[0]) || /^[A-Za-z0-9]/.test(a[1] || '') ? ' ' : '')) : a.join(id === 'ko' && n === 6 ? ' · ' : ' ');
const say = (id, n, [a, s], x) => { const v = V[id], h = one(a, id, n), stop = J[id] || '.'; return line(id + ' ' + n, ['QCalc: ' + h + (/[?？]$/.test(h) ? '' : stop), s.replace('{vat}', v.vat) + stop, x ? x.replace('{inch}', v.inch).replace('{cm}', (12.7).toLocaleString(v.locale)) : ''].filter(Boolean).join(J[id] ? '' : ' ')); };
for (const id in D) { const t = D[id], p = X.D[id].p; out(`\n## ${id}\n`); out(`- 大きな絵：${say(id, 0, t.big, ON[1])}`);
  for (const n of [1, 2, 3, 4, 5, 6]) out(`- ${n}：${MAIN[id + n] = n === 3 ? say(id, 3, t.p[7], total(id)) : say(id, n, t.p[n], ON[n])}`); // (3: the history as a spreadsheet, D-209)
  out(`- 7：${say(id, 7, p.digits, digits(id) + (J[id] ? '（QCalc Pro）' : ' (QCalc Pro)'))}`); out(`- 8：${say(id, 8, p.tools, subnet(id))}`); out(`- タブレットの 3：${say(id, 't3', t.p[3])}`); }
const VAL = { bases: ['255 = 11111111 (2)', '255 = 11111111 (2)'], circuit: ['Y = (A ∧ B) ∨ ¬C', 'Y = A・B + C̄'], karnaugh: ['(¬B ∧ ¬D) ∨ (B ∧ D)', 'B̄・D̄ + B・D'], regex: ['\\d{4}-\\d{2}-\\d{2}: 2026-12-27', '\\d{4}-\\d{2}-\\d{2} は 2026-12-27 に一致'], compl: ['−5 = 1111 1011', '−5 = 1111 1011'],
  dxf: ['Diameter = 32 mm. QCalc Pro', '直径 = 32 mm。QCalc Pro'], step: ['80 × 50 × 10 mm. QCalc Pro', '80 × 50 × 10 mm。QCalc Pro'], profile: ['Weight ≈ 109.497 g. QCalc Pro', '重さ ≈ 109.497 g。QCalc Pro'], solid: ['Volume ≈ 1696.46 L', '体積 ≈ 1696.46 L'], protractor: ['60.0°', '60.0°'] };
for (const kind of ['it', 'cad']) for (const id of ['en-US', 'ja']) { const d = X.D[id], ja = id === 'ja', text = (e) => { const k = e.k; return k === 'digits' ? digits(id) + (ja ? '（QCalc Pro）' : ' (QCalc Pro)') : k === 'subnet' ? subnet(id) : VAL[k][ja ? 1 : 0]; };
  out(`\n## custom-${kind}-${id}\n`); out(`- 大きな絵：${say(id, kind, d.big[kind])}`);
  X.K[kind].p.forEach((e, i) => { const n = e.n || i + 1; out(`- ${n}：` + (e.main ? MAIN[id + e.main] : say(id, kind + n, d.p[e.t || e.k], text(e)))); }); }
process.exit(bad ? 1 : 0);
