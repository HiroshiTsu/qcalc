# ChatGPT のレビュー（2.2.0、入力欄・履歴・表計算・統計）を指示役が確かめた結果

2026-12-21、指示役（Claude）。基点は release/2.2.0 の 2fffed86。Node 22.23.5（ChatGPT は Node 24.24.0）。

## ファイル

- review.md：ChatGPT の報告書（A1〜A16）。
- request-to-claude.md：ChatGPT が担当者あてに書いた依頼文。元の名前は CLAUDE.md。作業の指示と間違えないように名前を変えた。SHA256SUMS.txt の CLAUDE.md の行は、このファイルを指す。
- proposal.patch：page/app/ の 10 部品の試案。**このままは入れない**（下の「試案の問題」）。
- review-220.cjs：37 件の試験。既存の tests/refactor/history-review-220.cjs の準備を読み込む。
- bench.cjs、bench300.cjs、layout.cjs、logs/：計測と、ChatGPT の実行記録。

## 確かめたこと（実行した）

| 試験 | 2fffed86 | 試案を当てた後 |
|---|---:|---:|
| tests/refactor の input-review-220・history-review-220 | 58/58 | 58/58 |
| review-220.cjs | 10/37（27 件失敗、終了コード 1） | 37/37（終了コード 0） |

- 27 件の失敗は、どれも期待値の食い違い（assert）で、関数が見つからないなどの準備の失敗ではない。ChatGPT の報告と同じ数。
- 試案は git apply --check と git diff --check を通る。部品は 1,500 行以内。
- A15（統計の書式）と A16（大きな整数の統計）は、コードでも確かめた。
  - A15：statsWith（0470）は保存済みの fmt を残したまま、今の書式の行を入れる。開いたとき openStatsTool が、新しい行まで古い書式から書き直す。
  - A16：plainOf（0470）は倍精度の数をキーにして文字列を覚える。9007199254740993 と 9007199254740992 は同じキーになる。
- 実際の画面、実エンジン、実機では、まだ試していない。

## 試案の問題（試案を当てた後、プロジェクトの CI の手順を流した）

| 検査 | 結果 | 内容 |
|---|---|---|
| tests/refactor/r2-fixes.cjs | 4/5（RF03 が失敗） | 円の価格の行（表示 1 600円、値 1648）と、桁を空白で区切った答えを書き出すと、読み戻しが違うと判定される。試案の A5 の比較が、今までの往復を壊している |
| tests/review6/check6-strict.cjs | 例外（rawX is not defined） | この試験は統計の計算の一部を切り出して試す。試案が 1 列の式で使う名前を変えたため、切り出した部分で名前が足りない。アプリの不具合ではないが、試験も合わせて直す必要がある |
| core/tools/ratchet.mjs、ratchet-guard | 失敗 | 共有の app.js が 636 → 639 |
| core/tools/types.mjs、types-guard | 失敗 | 型の誤りが 221 → 225 |
| core/tools/parts.mjs --check | 失敗 | 部品をまたぐ名前 2467 → 2469、let 133 → 134 |
| typed-before（release/2.1.1 と比べる、dot ja 3 万字） | 通った | notDecided 0 |

ほかの CI の手順は終了コード 0 だった。

## 進め方

- 試案は参考にとどめる。直すときは、review-220.cjs の試験を tests/refactor/ に移し、失敗から成功への変化を示す。
- 不具合ごとに 9 項目の記録（handoff/quality/defect-record-template.md）を書く。
- 数値や表示に触れる変更は、20 万桁の回帰試験で前後を比べる。

## 追加：リファクタリングの設計案（refactoring-plan.md、12-21 11:25 着）

- ChatGPT が、A1〜A16 を繰り返さないための共通化の案を出した。
  - 中心の決まり：表示を変えても、次の計算に渡る値は変わらない。
  - 中身：履歴の値の型（Operand、RowValue）、統計の入口を 1 つにする、CSV を読む前に完成形を検査する、式と会計の金額を分ける、操作ごとの世代番号、入力の性能の計測。
- 案が名前を挙げた関数と npm のスクリプトは、2fffed86 に全部ある（readAmount、parseDec、decEq、decCmp、fitsShown、valueForNext、roundingOf、HistoryRow、checkRow、saveChecked、restoreSafely、latest、uniqueNumbers、ansAt、LIMITS、typecheck、build:core、check:core、check:app、ratchet、test）。
- 扱い（オーナーの判断待ち）：2.2.1 は小さな直し（fix/）だけにする。共通化は次の版で refactor/ に分ける。案の §7 も、小さな直しを先に出し、その合格を保ったまま共通化する順にしている。
