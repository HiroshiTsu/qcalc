# fix/capital-k-222：5 Kg・5 Km を kg・km と読む（D-147）【2.2.2】

- 担当：QCalc実装3。基点：fix/engine-complex-forms-222（束 tt a9df03a9 の上）。画面だけの変更で、エンジンは触っていない。

1. 発生原因：K はケルビンなので、`5 Kg` は 5 K·g、`3 Khz` は 3 K·h·z になった（知らせなし）。**`5 KB` も K·B（ケルビン・バイト）だった。**
2. 根本原因：接頭語 k を大文字で打つことを考えた決まりがなかった。
3. 既存の試験で見つからなかった理由：小文字の k だけを試していた。
4. 暫定対策：なし。
5. 恒久対策（1 か所）：core/src/vars.ts の **kiloOf**。K の後が units.ts の略号（か 1 文字の単位、Wh・Ah・VA・bit・bar・ohm）なら k と読む。大文字・小文字まで同じ物が先で、なければ、違いを無視して 1 つに決まる時だけ（`KHZ`・`KPA`・`Kw`）。＝ の後に「「Kg」を kg と読みました」と 1 回（前からある 10 言語の文）。`to Kg` も。
   - 変えない物：`5 K g`・`5 K·g`、名前がある `KHR`・`KYD`・`Kph`・`Kmph`（表は unit-table.mjs がデータから作る）、`Kelvin`、`KK`、`Kc`、K や m を変数に決めた式。
6. 横展開：units.ts の略号の全部に効く。M（メガ）は m（ミリ）と意味が違うので触らない。
7. 再発防止試験：decided.cjs 12 行、core の TR28 と WS1、test-wordssaid221 の WD01・02・04（10 言語）。
8. 効果確認：下の表。
9. 残存リスク：実機は未確認。`Ka`・`Kb`・`Kd`・`Kw`（酸解離定数などの記号）を、値を決めずに打つと、ka・kb・kd・kW と読んで知らせる（前は K × …）。`Kb` は kb（キロバーン。b はエンジンでバーン）。核は 409,700 バイト（上限 409,000 → 411,000）。

| 試験 | 結果（PC 用のエンジン） |
|---|---|
| npm test、check.yml の読み取りと tests/refactor の段 | 293、107 |
| reading-cross（decided 634 行）、tree-oracle 4 種、unit-names、unit-prefixes（4 つに 1 つ）、words-said、tree-broken、answer-text、read-twice、still-read | 誤り 0 |
| 画面の試験 test-wordssaid221 | 5、合格 |

流していないもの：実機、全体試験、APK・AAB。
