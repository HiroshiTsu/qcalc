# fix/integral-names-221：変数を取る関数の別名（NG-16 の残り 高、NG-20 中、2.2.1）

- 担当：QCalc実装3。基点：review/integ-221-ff 49f00c5e。新しい文はない。

| 番号 | 入力 | 前 | 今 |
|---|---|---|---|
| NG-16 高 | ∫(2x, x)・integral(2x, x)、∫(2, x) | −∞、+∞（知らせなし） | x² + C、2x + C |
| NG-20 中 | ∫(t^2, 1, 3, t)、integral(3k, 1, 5, k) | エラー、12000 | 26/3、36 |
| 横展開 | derivative(t², t)、Σ・Π、Integrate(2x, x)（スマホの入力は頭が大文字になる） | エラーか、違う答え | integrate などと同じ |
| 横展開 | montecarlo・for・foreach・while・process・processm・csum・select・find・multilimit・bernoulli・entrywise の変数 | t・s・m などを単位と読んでエラー | 計算できる |

1. 原因：表が手書きで、integrate の別名（∫・integral）と 12 の関数がなかった。
2. 見つからなかった理由：総当たり（calculus-sweep）の関数の一覧も、同じ手書きの一覧だった。 3. 暫定対策：integrate と書く。
4. 直し：vars.ts の VARIABLE_AT（36 の関数と変数の場所）と OTHER_NAME（7 つの別名）。別名は、エンジンに渡す前に 1 つ目の名前にそろえる（Giac と画面の判定も integrate だけを見ればよい）。使う人が同じ名前の関数を決めていれば、それを使う。
5. 再発防止：tests/refactor/vars-names-221.cjs（CI）。third_party のエンジンのデータ（functions.xml）から、変数を取る関数・場所・名前を全部取り出し、表と両方向に比べる。エンジンに 1 つ増えても落ちる。
6. 確かめ：画面の総当たり（短い版）13 組とも誤り 0（∫・integral・derivative・Σ・Π の形も足した）、vars.ts の変異 182 個で漏れ 0、2.1.1 との比較（typed-before）30 万式で許しのない違い 0、tests/refactor 全部、npm test。
   - 式の木（tree-oracle）5 万式を 2 回（種 311・77）：tree-known.json の NG-16 の行は消した。1 回目に `∫ (2, x)`（記号の後の空白）を見つけて直した。残ったのは SUBTRACT の 1 つ：`diff(subtract(7, x), x)` = 0（正しくは −1、エンジンの subtract が文字を扱えない。関係のない知らせが出る）。直す人が決まるまで tree-known.json に書いた。
   - 種 311 では、式の値を出す Python が 1 つの木で 30 分以上止まった。tree-oracle.py に、1 式 10 秒の上限を付けた。
7. 残存リスク：`diff(x²) where x = 3` は 0 になる（正しくは 6、前から、エンジンが先に x を 3 に置き換えるため）。別の枝で直す（VA-1）。
8. 20 万桁・デバイス保護：変えていない（正規表現の時間の試験 regex-scan は合格）。 9. 担当解除：push で解除。
