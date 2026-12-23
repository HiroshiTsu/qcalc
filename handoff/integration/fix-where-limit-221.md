# NG-841（重大）：かっこの中の where の値が、範囲にも出てくる文字に入らない

枝 `fix/where-limit-221`、基点は b17（ecfb61b8）。担当は QCalc実装7。2.3.0 の仕事（fix/names-230）の途中で見つけた。

1. 起きること：`(integrate(m x, x, 0, m) where m = 2) + 1` が `0.5 m³ + 1`（正しくは 5）。`(limit(a x, a) where a = 2) + 1` が `1 a² + 1`（正しくは 5）。`(diff(a x^2) where a = 2) + 1` が `x² + 1`（正しくは 4x + 1）。値を入れなかったことの知らせはない。
2. 影響：積分・和・積・極限・微分・テイラーで、where の文字が式の中と範囲（または点・次数）の両方にある時と、変数を書いていない時。かっこの外の where は正しい。
3. 2.2.0 との比べ：2.2.0 は、極限と、変数を書かない積分では正しい答え、変数を書いた積分では計算できないという知らせだった。2.2.1 のほうが悪い。
4. 原因：core/src/tree.ts の valued が、文字が式と範囲の両方にあれば、それを関数の変数とみなして値を入れなかった。関数の変数がどの引数かの決まり（write.ts の variableFirst）を使っていなかった。
5. 直し：変数の決まり（letter、parts、uses、variableFirst）を tree.ts に移し（移すだけのコミット）、valued もそれを使う。変数はその引数の文字だけで、ほかの所には値を入れる。
6. どこで防げたか：試験。NG-732 の試験は、範囲だけに文字がある式と、積分・和だけだった。同じ決まりを 2 か所に書いたことも原因。
7. 再発防止：tests/reading/where-inside.cjs（33 の式 × 8 文字 = 264）を CI の reading に入れた。数を直接書いた式の答えと比べる。直す前は 264 のうち 224 が違う。core/test の TR50。
8. 流した試験：下の表。
9. 残り：`1 + (integrate(x^2, 0, x) where x = 3)` のように変数を書かず、その変数と同じ文字に値がある積分は、今までどおり断る（知らせあり）。20 万桁の試験は流していない（数の計算と表示には触れていない）。

| 試験 | 結果 |
|---|---|
| where-inside | 264 正しい・違い 0（直す前は 224 違う） |
| npm test（core） | 432 合格・不合格 0 |
| accepted（12,482 式の送る文） | 変わり 0・なくなり 0 |
| still-read、read-back、bare-args、shown-again、words-said | 不合格 0 |
| tree-oracle 種 9001（3,000） | 違う値 0 |
| same-everywhere | 2,961 正しい・違い 0 |
| reading-cross 種 1（1,500） | 違い 0 |
| typecheck、check:core・app・map・types、ratchet | 合格 |
