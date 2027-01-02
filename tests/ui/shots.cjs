// Pictures of the screens with long examples, the whole of each screen in one picture (2.6.0, fix/screens-it-260): for the eyes, before every
// AAB. A test that counts cannot see that two numbers lie on one line, that a table has no sign of its hidden columns, or that a picture is
// too small to read: the review of 2027-01-02 found 39 such things on pictures, with every test passed.
// Not a test: it judges nothing. Each screen is made as high as what is in it, photographed, and cut into parts of 2,400 px at most.
//   node tests/ui/shots.cjs <address of the page> <folder> [name …]     the names begin with these (default: all of LONG)
//   ALL=1    the screens of tests/ui/lib-ui-screens.js too (every panel and sheet, with the contents of the tests)
//   LANG1=de W=360 H=800 BIG=1 (200 %) DARK=1
// The folder gets <name>.png (<name>-2.png …) and index.tsv (the file, the screen, its height, the boxes that go sideways and how far).
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.argv[2], OUT = process.argv[3], ONLY = process.argv.slice(4);
const W = Number(process.env.W || 360), HT = Number(process.env.H || 800), LANG = process.env.LANG1 || 'ja';
const RUN = require.main === module; // (LONG is taken by test-screensit260.js too)
if (RUN && (!/^https?:/.test(BASE || '') || !OUT)) { console.error('node tests/ui/shots.cjs <address> <folder> [name …]'); process.exit(2); }
// name, tool, mode (null: a tool without modes, its state), what is put in
const LONG = [
  ['logic', 'logic', null, { ex: '(p → q) ∧ (q → r) ∧ (r → s) → (¬s → ¬p)' }],
  ['logic-valid', 'logic', null, { ex: '(p ∧ q) → (r ∨ s)', arg: 'p → q, q → r, r → s, ¬s ⊢ ¬p' }],
  ['simplify', 'simplify', null, { ex: 'A·B·C·D + A·B·¬C·E + ¬A·C·D·E + B·¬D·E + A·¬B·¬C·¬D', vars: '' }],
  ['sets', 'sets', null, { defs: 'U = {1..20}\nA = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20}\nB = {3, 6, 9, 12, 15, 18}\nC = {1, 2, 3, 5, 7, 11, 13, 17, 19}', ex: '(A ∪ B) ∩ C' }],
  ['automata', 'automata', null, { text: 'start idle\naccept home\nidle login try1\ntry1 ok home\ntry1 fail again\nagain login try2\ntry2 ok home\ntry2 fail locked\nhome logout idle\nhome timeout idle\nagain timeout idle', word: 'login fail login ok timeout login ok' }],
  ['regex', 'regex', null, { a: '(https?|ftp)://[\\w.-]+(:\\d{2,5})?(/\\S*)?', t: 'https://example.com:8080/docs\nftp://files.example.org/a.zip\nhttp:/example.com', r: '', b: '', mode: 'nfa' }],
  ['machines', 'machines', null, { text: 'A 0/0 B\nA 1/0 C\nB 0/0 D\nB 1/1 C\nC 0/1 D\nC 1/0 A\nD 0/0 A\nD 1/1 B', word: '0110100111010' }],
  ['graph', 'graph', null, { text: 'Tokyo - Shinagawa 7\nShinagawa - Kawasaki 11\nKawasaki - Yokohama 10\nYokohama - Ofuna 18\nOfuna - Fujisawa 5\nFujisawa - Odawara 33\nTokyo - Ueno 4\nUeno - Omiya 27\nShinagawa - Shibuya 8\nShibuya - Shinjuku 4\nShinjuku - Ueno 11\nShinjuku - Omiya 29\nShibuya - Yokohama 24', s: 'Tokyo', t: 'Odawara' }],
  ['graph-directed', 'graph', null, { text: 'A → B 4\nA → C 2\nB → C 5\nB → D 10\nC → E 3\nE → D 4\nD → F 11\nE → F 12\nC → F 20\nF → G 1\nG → A 9\nB → G 14', s: 'A', t: 'G' }],
  ['pert', 'pert', null, { text: '要件定義 10\n基本設計 15 要件定義\n詳細設計 20 基本設計\n画面の試作 12 要件定義\n製造A 25 詳細設計\n製造B 30 詳細設計, 画面の試作\n単体テスト 10 製造A\n結合テスト 15 製造B, 単体テスト\n手順書 8 基本設計\n移行リハーサル 6 手順書, 結合テスト\n本番移行 2 移行リハーサル', start: '2027-01-12' }],
  ['pda', 'pda', null, { text: 'start: q0\naccept: q3\nstack: Z\nq0, a, Z → q0, AZ\nq0, a, A → q0, AA\nq0, b, A → q1, ε\nq1, b, A → q1, ε\nq1, ε, Z → q3, Z', w: 'aaaabbbb' }],
  ['turing', 'turing', null, null],
  ['mgmt-lp', 'mgmt', 'lp', { obj: 'max 80x + 150y + 5z', cons: 'x <= 600\ny <= 420\n2x + 3y + z <= 2520\nx + y + z <= 1080\nz <= 400' }],
  ['mgmt-decide', 'mgmt', 'decide', { m: '1200000 300000 -450000 80000 -20000\n800000 450000 120000 60000 0\n500000 500000 500000 500000 500000\n-250000 90000 2400000 700000 310000', names: '新工場を建てる 今の工場を広げる 外注する 何もしない', p: '0.1 0.25 0.3 0.2 0.15' }],
  ['mgmt-tree', 'mgmt', 'tree', { t: '新しい工場を建てる: -50000\n  好況 0.6: 120000\n  不況 0.4: 30000\n今の工場を広げる: -20000\n  好況 0.6: 70000\n  不況 0.4: 25000\n何もしない: 0' }],
  ['mgmt-game', 'mgmt', 'game2', { m: '120,80 -35,140 60,60\n90,-20 75,75 -10,110\n30,30 45,20 100,100', rn: '値下げする 据え置く 値上げする', cn: '値下げ 据え置き 値上げ' }],
  ['mgmt-dep', 'mgmt', 'dep', { c: '12345678', n: '10' }],
  ['mgmt-npv', 'mgmt', 'npv', { cf: '-12000000 2500000 3200000 3800000 4100000 2900000 1800000', r: '8%' }],
  ['mgmt-abc', 'mgmt', 'abc', { x: '六角ボルト M8×30 1284000\n電源ケーブル 5 m 935000\n制御基板 B-2 871000\n樹脂カバー 420000\nファン 80 mm 310000\n端子台 6P 184000\n結束バンド 96000\nワッシャー M8 41000\nラベル 12000', cut: '70 90' }],
  ['algo-sort', 'algo', 'sort', { a: '42 17 8 99 23 56 4 71 38 65 12 87 30 51 77 9' }],
  ['algo-sort-long', 'algo', 'sort', { a: '100234 20571 999999 315 48210 70003 8 650021 12345 777000 2500 31416' }],
  ['algo-search', 'algo', 'search', { a: '3 8 12 19 23 31 42 56 67 78 81 94 102 115 128 140', x: '128' }],
  ['algo-hash', 'algo', 'hash', { k: '34 19 52 23 41 15 27 63 88 104 71 36', m: '17' }],
  ['algo-ds', 'algo', 'ds', { ops: 'push 3\npush 5\npush 7\npop\npush 2\npush 11\npush 13\npop\npop\npush 17\npush 19\npop' }],
  ['algo-bst', 'algo', 'bst', { k: '450 250 700 150 350 600 850 100 200 300 400 550 650 800 900', f: '300', d: '250' }],
  ['algo-heap', 'algo', 'heap', { k: '42 17 33 58 21 64 70 11 95 37 52 80 29 66 3' }],
  ['algo-btree', 'algo', 'btree', { k: '10 20 30 40 50 60 70 80 90 100 110 120 130 140 150 160' }],
  ['algo-knap', 'algo', 'knap', { it: '3 40\n4 50\n2 15\n5 65\n7 90\n1 8', c: '15' }],
  ['algo-lcs', 'algo', 'lcs', { a: 'INFORMATION', b: 'CONFIRMATION' }],
  ['algo-mst', 'algo', 'mst', { g: 'Tokyo - Ueno 4\nTokyo - Shinagawa 7\nShinagawa - Yokohama 22\nUeno - Omiya 27\nShinagawa - Shibuya 8\nShibuya - Shinjuku 4\nShinjuku - Ueno 11\nShibuya - Yokohama 24' }],
  ['algo-bf', 'algo', 'bf', { g: 'S → A 4\nS → B 5\nA → C -3\nB → A -2\nC → D 4\nB → D 6\nD → E 2\nC → E 9\nE → F -1', s: 'S' }],
  ['algo-trace', 'algo', 'trace', null],
  ['numrep-base', 'numrep', 'base', { x: '123456789.123', from: '10', to: '2' }],
  ['numrep-ieee', 'numrep', 'ieee', { x: '-123456.789' }],
  ['numrep-zoned', 'numrep', 'zoned', { x: '-123456789' }],
  ['numrep-err', 'numrep', 'err', { x: 'sqrt(1000001) - sqrt(1000000)', k: '4' }],
  ['coding-huff', 'coding', 'huff', { p: 'A 0.18\nB 0.15\nC 0.13\nD 0.12\nE 0.1\nF 0.09\nG 0.08\nH 0.06\nI 0.05\nJ 0.04', msg: '' }],
  ['coding-text', 'coding', 'huff', { p: '情報理論と符号の文章を数える' }],
  ['coding-crc', 'coding', 'crc', { x: '11010011101100110101110001', g: 'x^8 + x^2 + x + 1' }],
  ['coding-ham', 'coding', 'ham', { x: '10110101101' }],
  ['prac-v4s', 'prac', 'v4s', { net: '10.20.0.0/21', need: 'Tokyo office 400\nOsaka office 200\nLaboratory 50\nWAN link 2\nGuest Wi-Fi 120\nCameras 30' }],
  ['prac-v4c', 'prac', 'v4c', null],
  ['prac-text', 'prac', 'text', null],
  ['prac-time', 'prac', 'time', null],
  ['prac-mask', 'prac', 'mask', { a: '0b1011_0110_1111_0000', b: '0x0FF0' }],
  ['circuit', 'circuit', 'circuit', { x: '(A ∧ B) ∨ (¬C ∧ D) ∨ (A ⊕ E)' }],
  ['circuit-adder', 'circuit', 'adder', { a: '10110111', b: '01101110' }],
  ['syntax-rpn', 'syntax', 'rpn', { x: '((A + B) * (C - D)) / (E + F * G) - H' }],
  ['syntax-tree', 'syntax', 'tree', { x: 'A * (B + C * (D - E)) - F / (G + H)' }],
  ['syntax-bnf', 'syntax', 'bnf', { s: '2*(3+4)+5*(6+7)' }],
  ['sysperf-rel', 'sysperf', 'rel', { s: '0.9 (0.8 | 0.8 | 0.95) 0.95 (0.7 | 0.85) 0.99' }],
  ['sysperf-ipv4', 'sysperf', 'ipv4', null],
  ['emb-timer', 'emb', 'timer', null],
  ['linalg-gauss', 'linalg', 'gauss', { m: '2 1 -1 3 | 8\n-3 -1 2 1 | -11\n-2 1 2 -2 | -3\n1 4 -1 5 | 17' }],
  ['linalg-mat', 'linalg', 'mat', { m: '2 1 3 4\n0 -1 4 2\n1 2 0 -3\n5 1 2 7' }],
  ['linalg-root', 'linalg', 'root', null],
  ['prob-markov', 'prob', 'markov', { P: '0.7 0.2 0.1 0\n0.3 0.4 0.2 0.1\n0.2 0.3 0.4 0.1\n0.1 0.2 0.3 0.4', v: '1 0 0 0', n: '12', names: '快晴 晴れ くもり 大雨' }],
  ['prob-chi', 'prob', 'chi', { o: '48 35 17 22 19 41', e: '50 30 20 20 20 42' }],
  ['prob-xr', 'prob', 'xr', null],
  ['ml-conf', 'ml', 'conf', { m: '420 18 7 3\n25 380 31 9\n4 22 510 17\n8 6 13 290', names: '迷惑メール お知らせ 仕事 家族' }],
  ['ml-roc', 'ml', 'roc', null],
  ['ml-act', 'ml', 'act', null],
  ['gfx-xf2', 'gfx', 'xf2', null],
  ['gfx-bez', 'gfx', 'bez', null],
  ['ntheory-cong', 'ntheory', 'cong', { x: 'x ≡ 1 (mod 4)\nx ≡ 2 (mod 5)\nx ≡ 3 (mod 9)\nx ≡ 5 (mod 11)\nx ≡ 7 (mod 13)' }],
  ['ntheory-sieve', 'ntheory', 'sieve', { n: '200' }],
  ['testd', 'testd', '*', null]
];
const rows = [['file', 'screen', 'height', 'goes sideways (shown/whole)']];
// the screen as high as what is in it
async function shoot(page, name, title) {
  const need = await page.evaluate(() => {
    const top = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop(), body = top ? top.querySelector('.panel-body') || top : document.scrollingElement;
    let more = 0; for (const e of [body, ...body.querySelectorAll('*')]) { const s = getComputedStyle(e).overflowY; if ((s === 'auto' || s === 'scroll') && e.scrollHeight > e.clientHeight + 4 && e === body) more = Math.max(more, e.scrollHeight - e.clientHeight); }
    return Math.ceil(window.innerHeight + more);
  });
  const h = Math.min(Math.max(need, HT), 14400);
  await page.setViewportSize({ width: W, height: h }); await sleep(450);
  const side = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open *')).filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX) && e.getClientRects().length).map((e) => (e.className || e.tagName).toString().split(' ').slice(0, 2).join('.') + ' ' + e.clientWidth + '/' + e.scrollWidth).slice(0, 12).join('; '));
  for (let y = 0, k = 1; y < h; y += 2400, k++) { const f = name + (k > 1 ? '-' + k : '') + '.png'; await page.screenshot({ path: path.join(OUT, f), clip: { x: 0, y, width: W, height: Math.min(2400, h - y) } }); rows.push([f, title, String(h), k > 1 ? '' : side]); }
  await page.setViewportSize({ width: W, height: HT }); await sleep(150);
}
module.exports = { LONG };
if (RUN) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(), C = counter(), wanted = (n) => !ONLY.length || ONLY.some((x) => n.startsWith(x));
  const H = await open(browser, BASE, C, { w: W, h: HT, pro: true, lang: LANG, big: !!process.env.BIG, dark: !!process.env.DARK }), page = H.page, bad = [];
  for (const [name, tool, mode, v] of LONG) {
    if (!wanted(name)) continue;
    try {
      await page.evaluate(([id, st]) => window.QalcLearn.it(id, st ? { state: st } : undefined), [tool, mode === null ? v : null]);
      await page.waitForSelector('.panel.open .it-tool', { timeout: 9000 }); await sleep(700);
      const modes = mode === '*' ? await page.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), s = q.querySelector('.it-mode-pick'); return s ? Array.from(s.options).map((o) => o.value) : Array.from(q.querySelectorAll('.it-modes [data-k]')).map((x) => x.dataset.k); }) : [mode];
      for (const m of modes) {
        if (m !== null) { await H.mode(m); if (v) { await H.set(v); await sleep(500); } }
        await shoot(page, name + (mode === '*' ? '-' + m : ''), tool + (m ? '/' + m : ''));
      }
    } catch (e) { bad.push(name + ': ' + String(e.message).split('\n')[0]); }
    for (let i = 0; i < 6 && await page.evaluate(() => window.qalcBack()); i++) await sleep(60);
    await sleep(200);
  }
  await H.ctx.close();
  if (process.env.ALL) { // every panel and sheet of the page
    const L = require('./lib-ui-screens.js');
    const H2 = await open(browser, BASE, C, { w: W, h: HT, pro: true, lang: LANG, big: !!process.env.BIG, dark: !!process.env.DARK }), p = H2.page;
    const tools = await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); return Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool); });
    for (const s of L.screens(tools)) { const name = 'app-' + s.id; if (!wanted(name)) continue; try { await L.home(p); await s.run(H2); await L.still(p); await shoot(p, name, s.id); } catch (e) { bad.push(name + ': ' + String(e.message).split('\n')[0]); } }
    await H2.ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'index.tsv'), rows.map((r) => r.join('\t')).join('\n') + '\n');
  await browser.close();
  console.log((rows.length - 1) + ' pictures in ' + OUT + (bad.length ? '\nnot opened:\n  ' + bad.join('\n  ') : '') + (C.errors.length ? '\nerrors of the page: ' + C.errors.slice(0, 5).join(' | ') : ''));
})();
