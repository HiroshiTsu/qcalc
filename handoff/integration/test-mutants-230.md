# test/mutants-230（QCalc実装2、2026-12-24）

基点：stage/2.3.0-d 1eb4bc59 に fix/names-notes-230 67f5beab を取り込んだ物。**製品のコードは変えていない（試験だけ）**。

- 2.3.0-d の CI 51501965009 の mutate（1/5〜5/5 とも不合格）で生き残っていたのは vars.ts 42、asks.ts 6、symbols.ts 2、names.ts 1（組の重なりを除いた数）。
- 直した後の結果（この枝、4 ファイルの全部の変異）：names.ts 22/22、asks.ts 312 中 生き残り 5、symbols.ts 350 中 2、vars.ts 281 中 9。残りは全部、理由を書いて EQUIVALENT に入れた物（今回足したのは vars.ts namesIn の > → >= と、asks.ts lettersAt の || → && の 2 つ）。
- 足した試験：own-names.test.ts の ON5〜ON13、names.ts の変異に scope.test.ts も流す。
- write.ts（CI の変異の対象外）：組み立てた core を 33,054 の式で確かめる方法で 790 の変異のうち 159 が生き残り。変数を持つ関数（diff・sum・integral）に値を入れる所と、大きすぎる階乗・∞ の知らせの所に core/test/write-more.test.ts を足した。足した後の変異の数は **未実施**。
- tree.ts（同じく対象外）：半分（1,368）で 218 が生き残り。残り半分は途中。見直しは 2.3.1 へ。
- fix/convert-own-230 は vars.ts に手を入れているので、その分の変異は **未実施**（e の CI で見る）。
