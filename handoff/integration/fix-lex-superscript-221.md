# fix/lex-superscript-221：R2（上付きの数字の付いた名前と ans）と T2（文字の種類ごとの比べ）（2.2.1）

- 担当：QCalc実装2（lex の持ち場は QCalc実装。全体試験中のため、レビュー担当が了承して板に書いた。12-22 05:41）。
- 依頼：オーナーの決定（R2 は 2.2.1 で直す、12-22 05:41。T2 も 2.2.1 で、05:49）。
- 基点：integration/2.2.1 の d545fd6f。
- 対象：
  - core/src/lex.ts（名前の終わり、replaceAns）
  - ページ：0030（Bridge の ans の待ち）、0110（ansResolved）、0120（insertText の ans、行の計算し直しの確かめ）、0150（withAns）、0400（メモに送る行の usesLine）
  - 試験：core/test/lex.test.ts、tests/ui/test-lexsup221.js、tests/ui/test-lexkinds221.js、tests/ci/invariants.sh、tests/ui/invariants-known.json、tests/refactor/mutate-core.mjs

## 不具合 R2：budget² や ans² を、エンジンと違う読み方をしていた（中。2.2.0 からある。原因の種類：主 D）〔直した〕

1. 発生原因：
   - lex の名前の文字（NAME_PART = \p{L}\p{N}_）に、上付きの数字（²³ など。\p{No}）が入っていた。そのため「budget²」を 1 つの名前と読んだ。
   - ans の読み手（0150 の withAns、0110 の ansResolved、0030・0120・0400 の正規表現）は、ans の後に \p{N} が続くと ans と見なかった。
   - 結果：
     - bq := 3 を bq := 5 に直しても、bq² + 1 は計算し直されず 10 のまま（正しくは 26）。
     - ans² + 0 は 16 のまま（正しくは 36）。
     - lex だけを直した段階では、ans² + 0 は計算し直されたが 256 になった。withAns が ans² を置き換えず、エンジンの今の ans（16）を使ったため。
2. 根本原因：
   - エンジン（libqalculate 5.13.2）は、名前を読む前に上付きの文字を累乗に変える：Calculator::parseSigns（libqalculate/Calculator-parse.cc の #define PS_UPOW の後の表）が、⁰…⁹ ⁺ ⁻ ⁽ ⁾ を ^(n) にする。
   - lex にも ans の読み手にも、この決まりがなかった（T2：読み手が 2 つあり、同じ文字を違って読む）。
3. 既存の試験で見つからなかった理由：
   - I5 は、引用符の 20 式だけを比べていた。
   - k7-readers は、2budget・引用符・5'3" を試していたが、上付きの数字はなかった。
4. 暫定対策：なし。
5. 恒久対策：
   - lex の名前は ⁰…⁹ の前で終わる（SUPERSCRIPT）。
   - ans を置き換える所は lex で読む（replaceAns：withAns と ansResolved）。
   - ans があるかの確かめも lex で読む（ansIn：0030・0110・0120・0400）。
6. 横展開：
   - ans の読み手 5 か所を lex にそろえた。見張り exprRegex は減った（ratchet-limits を下げた）。
   - そのため、引用符の中の 'ans' も ans と見なくなった（エンジンと同じ。前は 0030・0110・0120 の正規表現が ans と見ていた）。
7. 再発防止試験：
   - core/test/lex.test.ts の I5（上付き）：budget²・budget² + 1・2budget²・budget³・x³ + 1・ans²・ans2² + ans⁰・x2²・budget²yy を、エンジンの読み（dev_server の /engine に聞いた parsed と答え）と比べる。replaceAns の試験もある。
   - tests/ui/test-lexsup221.js の LS01：bq := 3 を 5 に直して「下の行も」で、bq² + 1 = 26、ans² + 0 = 36。
   - LS02（対照）：bq + 1 = 6。
   - どちらも invariants（4 通り）で流す。
   - d545fd6f では I5（上付き）と LS01 が落ち、LS02 は通る。
8. 効果確認：
   - core 174/174、型の確かめ。
   - LS 2/2。
   - history-review-220 40/40、refine-221 5/5、k7-readers 4/4、memory-keys-221 8/8、input-review-220 18/18、k4-waits 6/6。
   - 変異の試験（lex.ts だけ）：生き残りは名前の行の <→<= だけ。"" は文字でないので同じ動きになり、mutate-core の一覧の行を直した。
9. 残り：下の T2b。

## T2：文字の種類ごとの比べ（付録 C）

- 作り方：tests/ui/test-lexkinds221.js が、文字の種類の表から式を作る。
  - 種類：上付き（²・³・⁻¹）、下付き（₂）、′・″、組み合わせの記号（U+0301）、全角の数字（２）と文字（Ａ）、ギリシャ文字（α）、°、ℯ、π、ふつうの文字（x）。
  - それぞれを、名前（zq）・ans・#n のすぐ後とすぐ前に 1 つずつ置く（84 行）。
- 確かめ方：
  - ページの欄に打ち、プレビューを 2 回読む（zq・ans・行 #n が 7 のときと 11 のとき）。
  - 2 回の答えが違えば、エンジンはそれを使っている。
  - ページの読み（ページが持つ形の式に QalcCore.lex の namesIn・ansIn・refsIn）が同じことを言うかを比べる。
  - 2 回ともエンジンが答えない行は、履歴に残らないので比べない（SKIP：下付き・組み合わせの記号など 13 行）。
- 結果：
  - d545fd6f：46 合格。不合格 25 のうち 4 行が R2（zq²・zq³・ans²・ans³）、21 行が T2b。
  - 直した木：50 合格。不合格は T2b の 21 行だけ（invariants-known.json の LK に、理由と「要判断」を付けて載せた）。

### T2b（要判断）：エンジンは、知らない語を、その中の知っている名前に分けて読む

- 例：zqπ は zq × π、zqx は zq × x、ansα は ans × α、Azq（全角の Ａ）は A × zq。
- 出どころ：libqalculate 5.13.2 の Calculator-parse.cc。「search for variable, function, unit, prefix names」の所で、知っている名前を探す。語の端で切るのではない。
- lex は語を 1 つの名前と読む。エンジンの名前の一覧を持たないので、同じ読み方はできない。
- 起きること：
  - zq を直しても、zqπ・zqx の行は計算し直されない。
  - ansπ の行を計算し直すと、その行の ans ではなく、エンジンの今の ans を使う。
- 案：
  - (a) エンジンに「この式が使う名前・ans・#n」を答えさせる（K9 の表に命令を 1 つ足す。QCalc実装 の持ち場、エンジンの作り直し）。ページは計算し直しと ans の置き換えにそれを使う。**正確なので、おすすめ。**
  - (b) ページだけで、直した名前を含み、それ自体が知っている名前でない語を「使う」と数える。計算し直しは多めになるが、値は変わらない。ans の置き換え（ansπ）は直らない。

## 流していない試験

- 全体試験、実機、20 万桁（数の表示とエンジンには触れていない）。
- core の大きさ：286,302 バイト（上限 290,000 の 98.7 %）。
