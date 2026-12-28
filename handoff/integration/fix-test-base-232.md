# fix/test-base-232（QCalc実装5、12-28、2.3.1（65））

基点：feature/next-232 = 3add2c81b。変えたのは試験と check.yml。製品のコードは phrases.ts の 1 行（HV-2）だけ。

## check の時間（mutate (4/6) が 788 秒で、時間の線 85 % を越えた）

過去 13 回の時間を gh で測って、余裕の少ない段を分けた。

| 段 | 測った時間／上限 | 直した形 |
|---|---|---|
| mutate | 中央値 615〜698 秒、最大 896／900 | 6 → 10 |
| invariants | 2,865 秒／3,600（毎回 80 %） | 2 つに分けた（INV_PART） |
| walk | 1,030〜1,859 秒、最大 2,410／3,000 | 5 → 7 |
| reading | 1,308 秒、最大 1,790／2,700 | 2 つに分けた（1：エンジンの段と読みの 3 本に 1 本、2：残り） |

- 時間の線を見る段（headroom）が無かった invariants・changed・reading・walk・ui・shape にも付けた。
- invariants.sh：1/2 と 2/2 を合わせると、分ける前の 25 本と同じになる事を確かめた。testrun.cjs で BASE を読む試験を「BASE を読まない」と落とす所も直した（test-failed-kept221・test-nextvalue221）。
- mutate-core.mjs：measures.ts・functions.ts・symbols.ts を見る試験を TESTS に足した（足りないと exit 2 で止まる）。

## 試験は画面と同じ道で読む

- tests/lib/page-read.cjs：文を formatProblem・normalizeExpr・木の順に読む（画面が止める partOnly・leftOver・stopped を通る）。
- 通らない写しを見ていた in-ways・words-known・words-lang・since-230 を、この道に直した。words-lang は 6 秒 → 4 分（10 言語、217,528 の形）。
- tests/refactor/read-by-page.cjs（check に追加）：読み手を直接呼ぶ試験は、理由を書かないと落ちる。わざと 1 つの読み手を見る物は 5 本。

## HV-2（高）`viertel 8 Euro` が 0.258 ユーロになる

1. 発生原因：phrases.ts の part() が「0.25」と「8 Euro」を空白で並べた。
2. 根本原因：小数の後の空白付きの数字は、桁の区切りとして 1 つの数に読まれる（0.25 8 → 0.258）。
3. 見つからなかった理由：単位と名前の文だけを試し、数が続く文が無かった。
4. 暫定対策：無し。
5. 恒久対策：数が続く時は × でつなぐ。
6. 横展開：part() を使うドイツ語・インドネシア語・フランス語などの「4 分の 1」「4 分の 3」は全部この関数を通る。
7. 再発防止試験：phrases.test.ts HV-2（直す前は落ちる）。
8. 効果確認：npm test 788、words-signs（--n 3000）で誤り 0。
9. 残存リスク：changed.cjs は流していない（GitHub の check の changed が見る）。
