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
  ['prac-mask', 'prac', 'mask', { a: '0b1011_0110_1111_0000', b: '0x0FF0', w: '16' }],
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
  // (the modes that had no long example: 2.6.0, D-275)
  ['prob-bayes', 'prob', 'bayes', { pa: '0.000125', pba: '0.99875', pbn: '0.0235', na: 'インフルエンザ A 型にかかっている', nb: '検査キットで陽性' }],
  ['prob-exp', 'prob', 'exp', { x: '0 0.789452\n300 0.1\n500 0.05\n1000 0.03\n3000 0.02\n10000 0.008\n50000 0.0015\n100000 0.0009\n1000000 0.000147\n700000000 0.000001' }],
  ['prob-z', 'prob', 'z', { m: '1002.3475', mu: '1000', s: '12.583', n: '1250', a: '0.01', mu1: '1001.5' }],
  ['prob-t', 'prob', 't', { x: '12.134 11.872 12.455 12.618 11.903 12.347 12.701 12.226 12.019 12.544 11.958 12.377', y: '11.902 11.655 12.231 12.408 11.777 12.019 12.455 12.003 11.846 12.298', mu: '0', a: '0.05' }],
  ['prob-corr', 'prob', 'corr', { x: '152.3 155.1 158.4 160.2 163.7 165.9 168.8 171.4 174.6 178.2 181.5 185.3', y: '48.2 50.7 52.9 55.1 57.8 60.3 63.9 66.2 70.4 74.8 79.1 84.6' }],
  ['prob-smooth', 'prob', 'smooth', { x: '1204500 1328000 1286700 1415300 1502200 1467800 1583900 1651200 1604400 1722600 1798100 1843700 1790200 1901500 1988800 2014600 1976300 2103900 2187200 2231400', k: '5', a: '0.35' }],
  ['prob-oc', 'prob', 'oc', { n: '315', c: '7', p: '0.1 0.25 0.5 1 1.5 2 2.5 3 4 5 6.5 8 10' }],
  ['prob-mc', 'prob', 'mc', { n: '1000000', seed: '20270102' }],
  ['ml-reg', 'ml', 'reg', { y: '1284000 935000 871000 420000 310000 184000 96000 41000 12000 7800', p: '1310500 902300 888100 435700 298400 190200 91500 44800 13900 6900' }],
  ['ml-scale', 'ml', 'scale', { x: '62.5 75.25 48 90.75 81.5 55 67.25 73 88.5 94.25 39.75 58.5 70 66.25 84.75 77.5' }],
  ['ml-km', 'ml', 'km', { p: '1 2\n1.5 1.8\n5 8\n8 8\n1 0.6\n9 11\n8 2\n10 2\n9 3\n4.5 7.2\n6.1 8.4\n2.2 1.1\n9.5 1.4\n7.8 9.6\n5.5 7.7\n8.8 2.6', k: '4', c: '' }],
  ['ml-gd', 'ml', 'gd', { f: '(x − 3)^4 − 2(x − 3)^2 + 0.5x', x0: '4.8', eta: '0.02', n: '40' }],
  ['ml-perc', 'ml', 'perc', { d: '2.5 1.25 0\n3.1 2.4 0\n1.2 0.8 0\n2.2 3.1 0\n6.5 5.25 1\n7.1 6.4 1\n5.8 7.2 1\n8.3 4.9 1', eta: '0.5', w: '0 0 0' }],
  ['ml-cv', 'ml', 'cv', { n: '12480', k: '10', s: '0.8213 0.7945 0.8531 0.8067 0.8402 0.8118 0.8295 0.8374 0.7989 0.8256' }],
  ['ml-imp', 'ml', 'imp', { p: '420 380 290 150', c: '310 42 18 6\n72 290 31 12\n38 48 241 132' }],
  ['linalg-eig', 'linalg', 'eig', { m: '4.5 1.25 0\n2 3.75 1\n0 1 5.5' }],
  ['linalg-cos', 'linalg', 'cos', { a: '0.125 0.872 -0.334 0.508 0.291 -0.117 0.644 0.039', b: '0.201 0.794 -0.287 0.466 0.315 -0.204 0.702 0.088' }],
  ['linalg-interp', 'linalg', 'interp', { p: '1 1\n2 8\n4 64\n5 125\n7 343\n9 729', x: '6.25' }],
  ['linalg-euler', 'linalg', 'euler', { f: 'x^2*sin(y) + cos(x*y)', x0: '0', y0: '1', h: '0.05', xe: '1', ex: '' }],
  ['linalg-integ', 'linalg', 'integ', { f: 'exp(-x^2)*cos(3x) + sqrt(x + 1)', a: '0', b: '2.5', n: '16' }],
  ['coding-info', 'coding', 'info', { p: 'sunny 0.34\ncloudy 0.27\nrain 0.18\nsnow 0.09\nthunderstorm 0.05\nfog 0.04\ntyphoon 0.02\nhail 0.01' }],
  ['coding-rle', 'coding', 'rle', { x: 'WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWBWWWWWWWWWWWWWW' }],
  ['coding-parity', 'coding', 'parity', { x: '1011010110010110\n0110111001011010\n1100101011101101\n0011110100101011\n1010010110111001\n0101101001100110' }],
  ['coding-sum', 'coding', 'sum', { x: '45 00 00 73 00 00 40 00 40 11 00 00 C0 A8 00 01 C0 A8 00 C7 1A 2B 3C 4D 5E 6F 70 81' }],
  ['coding-cd', 'coding', 'cd', { x: '978-4-297-12345', ww: '1 3 1 3 1 3 1 3 1 3 1 3 / 10' }],
  ['numrep-compl', 'numrep', 'compl', { x: '-1234567890', n: '32' }],
  ['numrep-abs', 'numrep', 'abs', { t: '299792458', a: '299800000' }],
  ['circuit-pred', 'circuit', 'pred', { f: '∀x ∃y (x + y = 10 ∧ x^2 + y^2 ≥ 50)', d: '{1, 2, 3, 4, 5, 6, 7, 8, 9}' }],
  ['circuit-gates', 'circuit', 'gates', null],
  ['circuit-ff', 'circuit', 'ff', { s: '10 00 11 11 01 00 10 10 01 11 11 00 01 10 11 11' }],
  ['syntax-rx', 'syntax', 'rx', { a: '(https?|ftp)://[a-z0-9.-]+(:[0-9]{2,5})?(/[a-z0-9_/.-]*)?', t: 'https://example.com:8080/docs/index.html\nftp://files.example.org/archive_2027.zip\nhttp:/example.com\nhttps://localhost' }],
  ['algo-rec', 'algo', 'rec', { n: '6' }],
  ['algo-big', 'algo', 'big', { n: '1000000000', s: '2.5e9' }],
  ['algo-greedy', 'algo', 'greedy', { c: '1 5 10 50 100 500 1000 2000 5000 10000', x: '98763' }],
  ['sysperf-mm1', 'sysperf', 'mm1', { lam: '1350/h', ts: '2.4 s' }],
  ['sysperf-erl', 'sysperf', 'erl', { a: '125.5', c: '140', tgt: '0.5%', ts: '180 s' }],
  ['sysperf-mtbf', 'sysperf', 'mtbf', { mtbf: '', mttr: '', t: '8760', log: '1200 4\n830 2.5\n1560 8\n2100 1.25\n975 3\n1410 6.75\n640 2' }],
  ['sysperf-cpu', 'sysperf', 'cpu', { f: '3.25 GHz', mix: '35% 1\n25% 4\n15% 3.5\n10% 12\n8% 20\n5% 2\n2% 85', n: '2.5e11' }],
  ['sysperf-cache', 'sysperf', 'cache', { h: '0.945', tc: '1.25', tm: '92.5', h2: '0.87', t2: '12.4', tgt: '2.5' }],
  ['sysperf-disk', 'sysperf', 'disk', { rpm: '7200', seek: '8.5', tr: '215000', size: '1048576' }],
  ['sysperf-raid', 'sysperf', 'raid', { n: '12', size: '18 TB', r: '0.9865' }],
  ['sysperf-xfer', 'sysperf', 'xfer', { size: '1.85 TB', speed: '2.5 Gbps', eff: '72.5%' }],
  ['sysperf-util', 'sysperf', 'util', { size: '1250000', cnt: '85/s', speed: '1 Gbps' }],
  ['sysperf-media', 'sysperf', 'media', { w: '7680', h: '4320', bits: '30', colors: '', fps: '119.88', sec: '5400', ratio: '1/250' }],
  ['mgmt-mix', 'mgmt', 'game', { m: '12500 -8000 3200 -1500\n-4200 9800 -6100 7400\n5300 -2700 8800 -9100' }],
  ['mgmt-eoq', 'mgmt', 'eoq', { D: '1284000', S: '18500', H: '325', days: '245', L: '12', sd: '1250', svc: '98.5%' }],
  ['mgmt-three', 'mgmt', 'three', { x: '要件定義 10 15 28\n基本設計 15 22 40\n詳細設計 20 30 52\n製造 45 60 110\n結合テスト 12 20 38\n受け入れテスト 8 10 21', due: '170' }],
  ['mgmt-evm', 'mgmt', 'evm', { bac: '128450000', pv: '64200000', ev: '57815000', ac: '69340500' }],
  ['mgmt-fp', 'mgmt', 'fp', { x: 'EI 18 12 7\nEO 14 21 9\nEQ 26 8 3\nILF 11 6 2\nEIF 7 3 1', tdi: '48', prod: '12.5' }],
  ['mgmt-cocomo', 'mgmt', 'cocomo', { kloc: '485.5', eaf: '1.17' }],
  ['mgmt-bep', 'mgmt', 'bep', { by: 'unit', s: '12800', v: '7350', f: '48500000', q: '11500', tp: '15000000' }],
  ['mgmt-fin', 'mgmt', 'fin', { sales: '128450000000', op: '9835000000', net: '6120500000', assets: '154300000000', eq: '62150000000', ca: '71200000000', cl: '48900000000', fa: '83100000000' }],
  ['ntheory-mod', 'ntheory', 'mod', { x: '123456789 × 987654321 + 2^200', n: '1000000007', b: '' }],
  ['ntheory-gcd', 'ntheory', 'gcd', { a: '1234567890123', b: '987654321098' }],
  ['ntheory-prime', 'ntheory', 'prime', { n: '73513440' }],
  ['ntheory-pow', 'ntheory', 'pow', { a: '7', e: '123456789', n: '1000000007' }],
  ['ntheory-rsa', 'ntheory', 'rsa', { p: '104729', q: '1299709', e: '65537', m: '123456789' }],
  ['ntheory-dh', 'ntheory', 'dh', { p: '2147483647', g: '7', a: '123456', b: '654321' }],
  ['ntheory-hash', 'ntheory', 'hash', { a: 'The quick brown fox jumps over the lazy dog', b: 'The quick brown fox jumps over the lazy cog', bits: '64', k: '5000000000' }],
  ['prac-v4a', 'prac', 'v4a', { x: '10.20.0.0/24\n10.20.1.0/24\n10.20.2.0/23\n10.20.4.0/22\n10.20.9.0/24\n10.20.10.0/23\n192.168.100.0/25\n192.168.100.128/25\n172.16.0.0/16\n172.17.0.0/16' }],
  ['prac-v6', 'prac', 'v6', { a: '2001:0db8:04a0:12ff:0000:00ab:cdef:002b/56', sub: '/64', mac: '3c:52:a1:07:9e:f4', chk: '2001:db8:4a0:1300::1' }],
  ['prac-size', 'prac', 'size', { x: '18446744073709551615 B' }],
  ['prac-backup', 'prac', 'backup', { size: '128.5 TB', chg: '4.25%', rate: '1.2 GB/s', win: '8 h', keep: '13', comp: '0.55' }],
  ['prac-sla', 'prac', 'sla', { a: '99.995%', parts: '99.9% 99.95% 99.99% 99.5% 99.999%' }],
  ['prac-mmc', 'prac', 'mmc', { lam: '1250/h', ts: '5.5 min', t: '20 s', p: '85%' }],
  ['prac-dec', 'prac', 'dec', { x: 'E3 81 93 E3 82 8C E3 81 AF E6 96 87 E5 AD 97 E5 8C 96 E3 81 91 E3 81 AE E8 A9 A6 E9 A8 93 E3 81 A7 E3 81 99' }],
  ['prac-hash', 'prac', 'hash', { x: 'The quick brown fox jumps over the lazy dog. 素早い茶色の狐' }],
  ['prac-perm', 'prac', 'perm', { x: '4755', um: '0027' }],
  ['prac-color', 'prac', 'color', { fg: 'rgb(95, 103, 120)', bg: '#eef1f5' }],
  ['emb-q', 'emb', 'q', { x: '-1234.56789', f: 'Q15.16', y: '0.0078125' }],
  ['emb-ovf', 'emb', 'ovf', { t: 'int32', a: '2147483000', b: '1500000' }],
  ['emb-adc', 'emb', 'adc', { n: '24', r: '4.096', v: '1.234567', c: '8388607' }],
  ['emb-db', 'emb', 'db', { x: '-87.5 dBm', g: '+15 −3 −2.5 +24.8 −0.35 −1.2 +30' }],
  ['emb-baud', 'emb', 'baud', { f: '14.7456 MHz', b: '921600' }],
  ['emb-dft', 'emb', 'dft', { x: '1 2.5 1 -0.5 1 2.5 1 -0.5 0.25 1.75 -1.25 0.5 1.125 -2 0.75 3', fs: '44.1 kHz' }],
  ['emb-filt', 'emb', 'filt', { x: '0 0 0 10 9 11 10 12 9 10 11 10 3 10 12 11 9.5 10.25 8.75 10 11.5 12.25 0 10', n: '5', a: '0.25', fs: '250 Hz' }],
  ['emb-samp', 'emb', 'samp', { f: '19.75 kHz', fs: '44.1 kHz' }],
  ['emb-pid', 'emb', 'pid', { K: '2.45', tau: '12.5 s', L: '1.75 s', kp: '1.85', ki: '0.135', kd: '2.25', sp: '75', lim: '0..100' }],
  ['gfx-xf3', 'gfx', 'xf3', { ops: 'S 2 2 2\nRx 30\nRy 45\nRz 90\nT 10.5 -3.25 7.125', p: '1 0 0\n0 1 0\n0 0 1\n1.5 2.25 -3.75\n-10 20 -30' }],
  ['gfx-vec', 'gfx', 'vec', { a: '12.345 -6.789 3.21', b: '-0.125 45.5 78.0625' }],
  ['gfx-pl', 'gfx', 'pl', { p: '124.5 385.25', a: '-20.75 31.5', b: '640 480', eq: '3.5x + 4.25y − 1200 = 0' }],
  ['gfx-lerp', 'gfx', 'lerp', { a: '-123.456', b: '789.012', t: '0 0.1 0.2 0.3 0.4 0.5 0.6 0.7 0.8 0.9 1', v: '345.678' }],
  ['gfx-quat', 'gfx', 'quat', { ax: '1 2 3', th: '77.5', v: '4.5 -1.25 0.75', ax2: '0 1 1', th2: '120', st: '0.35' }],
  ['pcm', 'pcm', null, null],
  ['testd', 'testd', '*', null]
];
const rows = [['file', 'screen', 'height', 'goes sideways (shown/whole)']];
// the screen as high as what is in it
async function shoot(page, name, title) {
  const needed = () => page.evaluate(() => {
    const top = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop(), body = top ? top.querySelector('.panel-body') || top : document.scrollingElement;
    return Math.ceil(window.innerHeight + (body.scrollHeight > body.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(body).overflowY) ? body.scrollHeight - body.clientHeight : 0));
  });
  // (asked again when it is there: a picture drawn for the room it has came after the first look, and its end was cut off)
  let h = HT;
  for (let i = 0; i < 4; i++) { const n = Math.min(Math.max(await needed(), HT), 14400); if (i && n <= h) break; h = n; await page.setViewportSize({ width: W, height: h }); await sleep(450); }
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
