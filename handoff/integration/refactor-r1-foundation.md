# refactor/r1-foundation（R1 土台、2.2.0、12-19、QCalc実装）

- 担当：QCalc実装。基点：integration/2.2.0 5395691（①〜③と fix/it-syntax-level を入れた後）。D-056 ④、refactor-design.md 第 7 版 §6.1 の R1。
- 目的：R2〜R4 の土台（ラチェット、関数の地図、乱数の生成器と性質の試験、HistoryRow の型と版、SettingsSnapshot、CI）。
- 担当解除：この記録と push で R1 を終える。

## 入れたもの

| 物 | 中身 | 種類 |
|---|---|---|
| core/tools/ratchet.mjs と ratchet-limits.json | 構文の木で数えるラチェット 4 種：① numbers（Number(、parseFloat、parseInt、単項の +、.toFixed、古い読み手 exprNum・boxNum・statVal・numOf・statPlain。`// num-ok: draw｜count｜index｜approx` の行は数えない）自分のスクリプト 28 本で 1,189 ② syntax（`?.`・`??`・`??=`・`#`）全部 0 ③ shared（app.js の S・NF・commaMode の使い手）637 ④ texts（app.js の tr()・trf() の英語の文で、言語ごとに訳のないもの）8 言語で 100。増えたら CI を落とし、減ったら `--update` で上限を下げる | 道具 |
| tests/refactor/ratchet-guard.mjs | ラチェットが落とすべきものを落とすか（10 件：Number・単項の +・parseFloat・exprNum・?? ・?. ・#・訳のない文・NF を 1 つずつ足す、印を付けた Number は通す） | 試験 |
| core/tools/function-map.mjs → handoff/refactor/function-map.md | app.js の関数の地図：start() の一番上の関数 1,487（行、長さ、部分、書く共有の変数）、共有の変数 140（読む関数・書く関数の数）、長い関数の上位 30。変更の前に読む。CI では確かめない（行番号が毎回変わるため。段の終わりに作り直す） | 道具・資料 |
| core/test/gen.ts | 種を固定できる乱数（sfc32）、桁の階級 1〜16・17〜19・20〜40・41〜1,000・1,001〜20,000・199,990〜200,000、数の書き方 3 つ、区切り・全角、独立の参照（BigInt の比べ、最短の文字） | 試験の道具 |
| core/test/props.test.ts | 性質の試験 7：書く → 読むで同じ、欄の言葉（円・万・%・割、ほかの欄では bad）、数でないものは bad（empty にならない）、decCmp・decEq が BigInt の参照と同じ、a + b − b = a、exactDec の分数が元の数・E の書き方、groupThree。全部で 1 秒 | 試験 |
| core/src/settings.ts | SettingsSnapshot（数の書き方、お金、言語、角度、表示の設定と計算の設定を分けて、底まで凍らせる）と snapshot() | core |
| core/src/history.ts | HistoryRow（1.10.0〜2.2.0 の行の全部の部分と入った版）、FORMAT.history = 1、checkRow（app.js の histLineCheck をそのまま移した） | core |
| app.js | histLineCheck → QalcCore.history.checkRow、settingsNow()、値段と割り勘が欄とお金を snapshot から読む（S・NF・commaMode の使い手 638 → 637） | 移すだけ |
| tests/refactor/mutate-core.mjs | history.ts と settings.ts も変異させる（r1.test.ts で） | 試験 |
| .github/workflows/check.yml | ラチェットとその守りの試験を足した（性質の試験は npm test に入る） | CI |

コミット：d59276c（道具と core、ページは変えない）、65cc71a（ラチェットの shared を 3 つ合わせて数える）、7d56be0（移すだけ）、この記録の前のコミット（試験の強化と変異の対象）。動きを変えるコミットはない。R1 で見つけた不具合 SYN-01（it.js の `??`）は別のブランチ fix/it-syntax-level で直し、先に integration/2.2.0 に入れた（記録は handoff/integration/fix-it-syntax-level.md）。

## 関門（refactor-design.md 第 7 版 §7）

| # | 条件 | 結果 |
|---|---|---|
| 1 | 網（触れた範囲：値段・割り勘） | price-split 1,345 件すべて同じ（differ 0・missing 0・extra 0・threw 0）、price-split-sizes 109 件 760 検査 0 失敗 |
| 2 | 独立した期待値 | props.test.ts（gen.ts の BigInt の参照）、checkRow と 2.1.1 の histLineCheck の写しを 20,000 行で比べて同じ |
| 3 | 重大な変異を全部見つける | mutate-core 368 件：343 見つけた、25 は同じ動き（理由つきの一覧）、見逃し 0 |
| 4 | 800 問 | 対象外：数の読み方と計算は変えていない（同じ NF を snapshot から渡すだけ）。2.2.0 の仕上げで流す |
| 5 | 20 万桁 | 対象外（同上）。long-answer 8/8、engineform-long 0 違い。仕上げで precision.sh を流す |
| 6 | 10 言語・保存の互換 | 対象外（文と保存の形を変えていない）。1.12.0〜2.1.0 の保存の見本は R2（Codec）で作る |
| 7 | 全体試験 | オーナーが GitHub で（D-051：段を integration に入れるたびに） |
| 8 | CI 相当 | check.yml の全部の手順を手元で：終了コード全部 0（typecheck、check:core、npm test 56、price-split、price-split-sizes、engineform-long、long-answer、regex-scan、regex-same、review-rules、ratchet、ratchet-guard 10/10、build-core-guard、mutate-core、check6-strict） |
| 9 | 実機 | 公開の前（release/ の後） |
| 10 | P0 の未解決 | 0 |

## 影響範囲の試験（D-050）

変えた関数：histLineCheck（起動で履歴を読む所）、値段と割り勘の run（欄の読み取り）、settingsNow（新しい）。呼び出し元の試験：

| 試験 | 結果（PC の模擬、新しいエンジン engine-x86-211、サーバー 8911） |
|---|---|
| test-boot200（0-A-1：壊れた行を飛ばす起動） | 7/7 |
| test-priceshown210、test-priceexact210 | 9/9、6/6 |
| test-splitexact210、test-splitunits210 | 7/7、5/5 |
| test-toolnum210、test-unitbuttons220 | 5/5、6/6 |
| tests/perf/long-answer.cjs（20 万桁の行で起動、保存と読み戻し） | 8/8 |
| 未実施 | 全体試験（GitHub）、800 問・20 万桁（仕上げで）、実機 |

## 残課題（R2 へ）

- 1.12.0〜2.1.0 で書いた保存のファイル（履歴の CSV、バックアップの JSON）の見本と、新しい decode で読む試験（§7 の 6）。
- `@critical` の印と、重大な変異だけの割合（§8.4）。今は全部の変異を見つけるか理由を書く形。
- ラチェットは文法の 3 つ（?. ?? #）だけを見る。新しい関数（.at()、Object.hasOwn など）は見ていない。
