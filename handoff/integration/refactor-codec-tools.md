# refactor/codec-tools と fix/codec-tools-rules（2.2.0、D-056【１】Codec）

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0（9ce4dbb）。状態：済み、integration/2.2.0 にマージ。担当解除。
- ブランチ：
  - refactor/codec-tools：移すだけの 2 コミット（試験の網と、1 つの CSV の書き手 csvText）。
  - fix/codec-tools-rules：動きを変えるコミット（形 Codec で確かめてから保存）。refactor/codec-tools の上に作った。
- 理由：指示役の 12-19 21:55【１】。保存する形に Codec（QalcCore.codec の saveChecked・restoreSafely）を使う。対象は統計・計算メモ・道具の CSV・バックアップ。architecture.md §5 で「次の版以降」にしていた。
- 対象：
  - page/app/0440（csvText、csvRead、TABLE_CSV、tableCsvChecked、saveTableCsv）
  - page/app/0460（計算メモの CSV、statCsvRows、STATS_CSV）
  - page/app/0470（統計の CSV で保存）
  - page/app/0570（BACKUP_FILE、データの書き出し）
  - 訳 8 言語（1 文）、試験

## 何をしたか

1. 試験だけのコミット：金の網 tests/refactor/codec-tools.cjs を作った。動きを変える前の答えを codec-tools.golden.json に記録した（20 件）。
   - 道具の表の CSV（saveTableCsv）：7 種類の表 × 2 つの数の書き方。表の中身は、引用符、区切り、全部の桁（raw）、asIs、改行、BOM、空。
   - データのファイル（backupExport）：6 通り。履歴、空、計算メモ、設定（読み込みで捨てる名前を含む）、変数と関数、壊れた行。
2. 移すだけのコミット：道具の表と計算メモの CSV を、1 つの書き手 csvText(rows, sep) で書くようにした。金の網 20/20 が同じ。
3. 動きを変えるコミット：形（Codec）を 3 つ、ページの CODECS に登録した。
   - **TABLE_CSV**（道具の表と計算メモ）
     - csvText で書き、csvRead で読む。csvRead は統計の「CSV を読み込む」と同じ読み方：BOM を除き、CR LF と CR を LF にして、importCsvRows で読む。
     - 鍵は各セルの文字（行と列の位置つき）。
     - 保存の前に saveChecked で読み戻して比べる。合わなければ「表の n 行目・m 列目が、CSV ファイルからそのまま読み戻せません」と言い、保存しない（新しい文、10 言語）。
   - **STATS_CSV**（統計）
     - 見出しと行を statCsvRows（値から書く）と csvText で書き、csvRead で読む。
     - 鍵は各値の 10 進（statPlain、全部の桁）。数でないセルは文字。
     - 前は 1 セルずつ JavaScript の数（statVal）で比べていた。今は 10 進を文字で比べる（J6-03 の確かめを Codec の決まりに）。
     - 合わないときの文は前と同じ（行と列）。
   - **BACKUP_FILE**（データのファイル）
     - JSON で書き、backupCheck で読む（「データを読み込む…」と同じ）。
     - 鍵は各キーの値で、「データを読み込む…」が受け取る形（backupValue）。変数と関数も受け取る形で比べる。
     - 前は読み戻して「誤りがない」ことだけを見ていた。今は部分ごとに同じかを比べる。
     - 書き出すのは確かめた文字そのもの。

## 意図した変更（codec-tools.approved.json）

| ID | 変わったこと | 件数 |
|---|---|---|
| CD1 | CR（\r）を含むセルのある表は保存しない（読み戻すと \n になる）。前は黙ってそのまま書き、読み戻すと別の文字になった。道具の表・計算メモのセルは 1 行の文字なので、ふつうは起きない | 2 |
| CD2 | 形そのものの試験を足した。①乱数の表 300 個（引用符、区切り、空白、改行、タブ、BOM、漢字など）がすべて同じセルで読み戻る。② CR のセルは保存しない。③統計の値（1,234、1.500、−0、3万、1500円、1.5e3、abc、空）が 10 進で同じに読み戻る。④切れたデータのファイルと、壊れた行のあるデータのファイルは受け取らない。⑤登録された形の一覧 | 7 |

- 道具の表（CR のないもの）とデータのファイル 6 通りは、1 件も変わっていない。

## 試験

| 試験 | 結果 |
|---|---|
| tests/refactor/codec-tools.cjs | 27 件が同じ（原本 20、承認 9） |
| check6-strict（統計の CSV の取り出し）、money-tools、history-csv、r2-fixes、price-split、check:app、build-app-guard | 終了コード 0 |
| 影響範囲の画面の試験 17 本（test-backup210、backupdigits210、csvappend210、csvkept210、csvresults210、histcsvrefs210、moneytables210、notecsv210、notememos210、notesd035210、statcsv210、statcsvpoint210、tablemonths210、toolcsv210、histexport220、residuals220、statsreview6。サーバー 8921） | 112 項目すべて合格、終了コード 0 |
| CI と同じ手順（21 段、mutate-core 以外。core は変えていない） | fails=0（ratchet の上限を 1182 → 1181 に下げた後。下げる前は ratchet-guard の RG02・RG09 が、1 つ増やしても上限の中で止まらなかった） |

## 新しい機能のチェックリスト（保存の形を変えたので P の行だけ）

| 項目 | 答え |
|---|---|
| P 保存する値は内部の形 | はい：統計は値から書く（前と同じ）、鍵は 10 進 |
| P 書く → 読む → 次の計算 | 該当なし：表の CSV は QCalc の履歴に戻らない。統計は「CSV を読み込む」で読み戻す形で比べる |
| P CSV は書く前に読み戻して比べ、差があれば保存しない | はい：3 つとも saveChecked |
| P 新しい設定や項目を JSON の保存と復元の一覧にも足した | 該当なし |
| P 失敗した保存・不完全なファイルで今の履歴が消えない | はい：保存しないだけ。データのファイルの読み込みは前と同じ backupCheck（全部か、なし） |

## 残り

- データのファイルの読み込みは、backupCheck（BACKUP_FILE の decode と同じ）をそのまま使う。画面が部分の数（counts）を見せるため。
- EngineGate を道具の問い合わせへ：別のブランチで行う。
