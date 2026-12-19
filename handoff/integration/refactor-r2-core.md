# refactor/r2-core と fix/r2-safestore（R2 数・答え・履歴、2.2.0、12-19、QCalc実装）

- 担当：QCalc実装。基点：integration/2.2.0 d08782b（R1 の後）。D-056 ④、refactor-design.md 第 7 版 §6.1 の R2。
- 読み方（12-19 にチャットで伝えた）：設計の R2 は 12〜18 日の見積もり。2.2.0 には**仕組みを全部**（Codec・SafeStore、Result、HistoryStore）と**危ない所の移し替え**（履歴の CSV、keepResult、履歴の書き手）を入れ、残りの移し替えは一覧にして次の版以降に回す。数はラチェットで数え続ける。
- 担当解除：この記録と push で R2 を終える。

## 入れたもの

| コミット | 中身 | 種類 |
|---|---|---|
| 39a3b88 | core/src/codec.ts（Codec、saveChecked：書いて読み戻し、項目ごとに文字で比べてから渡す。restoreSafely：全部読めた時だけ。registry）、core/src/result.ts（shownDec、isShownRounded：keepResult からそのまま移した、valueForNext）、単体の試験 r2.test.ts、変異の試験の対象に 2 つ | core（ページは変えない） |
| a6c75dd | app.js：CODECS（ページの形の登録）、HIST_CSV（履歴の CSV：historyCsv に行を渡せるように、parseHistoryFile、行ごとの鍵）、keepResult の比べを QalcCore.result.isShownRounded に。tests/compat/history-csv（1.12.0 の英語・ドイツ語、1.17.1 の日本語、2.0.0 のフランス語の見本と、読み戻した時の行）、tests/refactor/history-csv.cjs（7 件）を CI に | 移すだけ |
| e9a255e・56bf007 | histStore：履歴の行の並びを変えるのはここだけ（set、keep、add、removeAt、insertAt）。ほかの 20 か所の書き込みを通した（順も 300 行に切る所も前と同じ）。ラチェットに stores（histStore の外の書き込み、上限 0）と守りの試験 RG11 | 移すだけ |
| 94f0efd（fix/r2-safestore） | 履歴の書き出しは読み戻して同じ時だけ（SS-01）、読み込みは全部読めた時だけ、道具の円の額を残すと 17 桁を超える桁が失われた（R2-01）。記録は handoff/integration/fix-r2-safestore.md（9 項目） | 動きを変える |

## 関門（refactor-design.md 第 7 版 §7）

| # | 条件 | 結果 |
|---|---|---|
| 1 | 網（触れた範囲） | price-split 1,345 件同じ、history-csv 7/7（古い版の見本 4、300 行の行き帰り、悪い形を断る、全部読めない時は何も） |
| 2 | 独立した期待値 | isShownRounded を 2.1.1 の keepResult の写しと乱数（1〜200,000 桁）で比べて同じ。見本は古い版の historyCsv のコード（624c46f、b329913、d98bd38）を読んで書いた |
| 3 | 重大な変異 | mutate-core 420 件：393 見つけた、27 は同じ動き（理由つき）、見逃し 0 |
| 4・5 | 800 問・20 万桁 | 数の読み方と計算は変えていない（円の額は 10 進の文字のまま残すだけ）。long-answer 8/8、test-hp200k 6/6。仕上げで 800 問と precision.sh を流す |
| 6 | 10 言語・保存の互換 | 1.12.0〜2.0.0 の履歴の CSV の見本を 4 言語で読み戻した（HC01〜HC04）。5 つの言語と数の書き方で行き帰り（HC05） |
| 7 | 全体試験 | オーナーが GitHub で（D-051） |
| 8 | CI 相当 | 下 |
| 10 | P0 の未解決 | 0 |

## 影響範囲の試験（D-050、PC の模擬、engine-x86-211）

| 変えた関数 | 試験 | 結果 |
|---|---|---|
| historyCsv、parseHistoryFile、keepResult（移すだけ、サーバー 8912） | test-csvkept210 7、test-csvappend210 10、test-csvresults210 6、test-histcsvrefs210 5、test-priceshown210 9、test-toolcsv210 6、test-fitkept210 6、test-priceexact210 6、test-splitexact210 7 | 62/62 |
| 履歴の 20 か所の書き込み（histStore、8912） | test-ansafter210 8、test-anstool210 7、test-boot200 7、test-backup210 14、test-csvappend210 10、test-histcsvrefs210 5、test-unithist210 5、test-notepaste210 6、test-steps200 3、test-hp200k 6、test-retention212 ja 6・en 6 | 83/83 |
| exportHistory、readHistoryFile、keepResult の円（fix、サーバー 8913） | fix-r2-safestore.md の表 | 57/57 |

## 残課題（次の版以降、ラチェットと地図で追う）

- Codec に移していない保存：統計の CSV（statCsvRows、saveTableCsv）、計算メモの表、道具の CSV（返済表など）、道具の欄（qalc.tool.<id>）、設定、バックアップの JSON（今は backupCheck で H01・H02・H03 の決まりを守っている。encode と keys を Codec にするのは次）。
- Result を使っていない所：keepResult の厳密な値のない道具（単価など：Number と 1e-12 の比べが残る）、insertText、digitsSeen・shownBefore（ShownRecord）。
- FieldPolicy・readAmount を当てていない道具：値段と割り勘のほかのお金の道具 13、統計と分布（boxNum 75 か所、statVal 26 か所：ラチェットの numbers）。
- HistoryStore：行の中身を変える所（★、メモ、文字の大きさ、番号）はまだその場で変えている。RowIdentity（histFileSame・histSameLine の同一性）も次。
- 計算メモ（§5.2 の 3）。
