# fix/r2-safestore（R2 の動きを変える所、2.2.0、12-19、QCalc実装）

- 基点：refactor/r2-core a6c75dd（R2 の移すだけのコミットの上）。対象：app/assets/app.js（exportHistory、readHistoryFile、keepResult）、tests/refactor/r2-fixes.cjs、CI。
- refactor-design.md 第 7 版 §4.3 の SafeStore の 2 つの決まりを履歴の CSV に当てた（書く前の検算と、全部読めた時だけ入れ替える）。§4.2 の Result で見つかった桁の欠け（R2-01）を直した。

## 変えたこと

| 所 | 前 | 後 |
|---|---|---|
| 履歴の書き出し（exportHistory） | historyCsv の文字をそのまま書いた | QalcCore.codec.saveChecked(HIST_CSV)：書いて読み戻し、行ごとに比べてから書く。違えば書かず、「書き出しませんでした：書き出すファイルを QCalc が読み戻せませんでした」（バックアップと同じ文。10 言語の訳はある） |
| 履歴のファイルの読み込み（readHistoryFile） | parseHistoryFile が例外を投げると、何も言わずに止まった | QalcCore.codec.restoreSafely：全部読めた時だけ。投げた時は「ファイルを読み込めませんでした」 |
| 円の額を履歴に残す（keepResult、道具の値が厳密な値を持たない時） | 表示の数を JavaScript の Number にした | 表示の 10 進の文字のまま（QalcCore.result.shownDec） |

### SS-01（P2、原因の種類：主 P、副 R）書き戻せない行のある履歴を書き出していた（SafeStore の検算）

1. 発生原因：exportHistory が historyCsv の文字をそのまま書いた。読み込み（parseHistoryFile）は行の番号を 9 桁までしか読まない（B-10 A05）。10 桁の番号の行は番号なしで戻り、その行を指す #n が何も指さなくなる。
2. 根本原因：書く関数と読む関数が別々に作られ、書いた物を読み戻して確かめる決まり（J6-03）が CSV の書き出しになかった。バックアップは H03 で確かめていた。
3. 既存の試験で見つからなかった理由：CSV の試験（test-csv*）は、ふつうの行の書く → 読むを確かめていた。読めない行を書いてしまう場合（書く側と読む側の上限の食い違い）は見ていなかった（M2：境目の値）。
4. 暫定対策：このブランチのコミット（下）。
5. 恒久対策：(a) なし（番号の上限そのものは変えていない） (b) saveChecked：書いた物が同じに戻らなければ書かない。CSV の全部の行の鍵（式、表示した答え、★、メモ、番号、#n の値）を比べる (c) r2-fixes RF01、history-csv HC05（300 行の行き帰り）・HC06（行を落とす形・答えを変える形を断る）。
6. 横展開：バックアップの JSON は H03 で同じ確かめをしている（backupCheck）。統計の CSV（statCsvRows、J6-03 の確かめあり）、計算メモの表、道具の CSV はまだ Codec に移していない（R3 以降。ratchet ではまだ数えていない：残課題）。
7. 再発防止試験：RF01（番号 1234567890 の行 → 書かない。直す前は書いた）。正常な対照：同じに戻る履歴は historyCsv と同じ文字。
8. 効果確認：直す前 RF01 は失敗（書いた）、直した後は合格。PC の Node（page-vm）と模擬サーバー 8913 の画面の試験。実機は未確認。
9. 残存リスク：鍵に入れていない物（日時の秒、道具の中身、メッセージ）は比べていない（CSV がもともと持たない）。

### R2-01（P1、原因の種類：主 N、副 D）道具の円の額を履歴に残すと、17 桁を超える桁が失われた

1. 発生原因：keepResult が、厳密な値のない道具の答え「12 345 678 901 234 567 890円」の数を Number にして input にした：12345678901234567000。#n はこの値を使う。
2. 根本原因：2.1.0 の fix/unit-history で、円を外すために Number を使った（パイロットの前のコード）。表示の数を 10 進の文字のまま読む共通の関数がなかった。
3. 既存の試験で見つからなかった理由：test-unithist210 は 4 桁の額（1 458円）だけを使っていた（M2）。
4. 暫定対策：このブランチのコミット（下）。
5. 恒久対策：(a) QalcCore.result.shownDec：表示の数を全部の桁の 10 進の文字で読む（core、単体の試験と変異の試験つき） (b) なし (c) RF02。
6. 横展開：keepResult の厳密な値のない道具の比べ（Number と 1e-12、単価など）はまだ残る（R3 で道具を core に移す時に。ratchet の numbers で数えている）。
7. 再発防止試験：RF02（20 桁の円の額 → input に全部の桁、#n の文字にも。直す前は 12345678901234567000）。正常な対照：1 458円 → 1458。
8. 効果確認：直す前 RF02 は失敗、直した後は合格。test-unithist210 5/5。実機は未確認。
9. 残存リスク：どの道具が厳密な値なしに 17 桁を超える円の額を出すかは未確認（今の道具は Number で計算するので、表示の時点で桁が足りないことが多い。この直しは、表示された桁を失わないことだけを保証する）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/refactor/r2-fixes.cjs | 直す前 0/2、後 2/2 |
| tests/refactor/history-csv.cjs | 7/7 |
| 影響範囲の画面の試験（サーバー 8913）：test-csvkept210 7、test-csvappend210 10、test-csvresults210 6、test-histcsvrefs210 5、test-dataguide210 7、test-review6-top210 4、test-toolcsv210 6、test-unithist210 5、test-splitexact210 7 | 57/57 |
| 未実施 | 全体試験（GitHub）、800 問・20 万桁（仕上げで）、実機 |
