# refactor/history-260（QCalc実装4、2027-01-02）

基点：origin/feature/next-260 = 21161edad。対象：core/src/history.ts、page/app/0550-export.js、0150 の 2 行（TOOL_NUM の置き場所）。統合は指示役。

## 整理 2：書き出し・読み込み・重なりの判定で、持つ物をそろえる

- 1 つ目のコミット（動きは同じ）：行の種類の言葉（noans、formula、ans、cmp、down、up、cut、stale、own:、near、about）を書く所（kindText）と読む所（readKind）を core/src/history.ts に 1 つずつ置いた。前は 0550 の中で、書く所が 1 つ、読む所が 2 つ（計算の行と道具の行）、比べる所が別にあった。道具の値の形（toolValue、isToolNum）も同じ所。
- 2 つ目のコミット（動きが変わる）：重なりの判定（sameRow）と、書く前の照合（FILE_KEY）も、同じ kindText・readKind から作る。★・メモ・番号の読み取りも、道具と計算で 1 つにした。

### H260-1（中、原因の種類：主 S、副 T）同じ分・同じ表示の 2 行が、値や種類が違っても 1 行にまとめられた

1. 発生原因：履歴に「値のない道具の行」、ファイルに「同じ表示で値のある行」（またはその逆、約の値と見積もり、数と = で残した値、方程式の答えと計算の答え）があるとき、sameRow が true を返し、ファイルの行が足されなかった。その行を #n で使う式は、履歴の別の行の値を使った。
2. 根本原因：書く物・読む物・比べる物を別々に並べていた。比べる所は、値は両方にあるときだけ、種類は noans だけ（道具の行では読んだ印がなく、それも比べない）。書く物を増やしても、比べる所は落ちなかった。
3. 既存の試験で見つからなかった理由：rows.test.ts は決めた組だけで、「片方だけに値」は true を期待値にしていた（古い版のファイルのため）。組を総当たりする試験がなかった。
4. 暫定対策：なし（2.5.0 の R02 の直しは、両方に値がある道具の行だけ）。
5. 恒久対策：(a) 比べる物を、書く言葉から作る（heldOf(readKind(kindText))）。(b) 書く前の照合に「種類」を加えた：読み戻すと種類が変わる行は、書く前に知らせる。(c) tests/refactor/history-pairs-260.cjs（総当たり 144 組＋古い形 20）、rows.test.ts。
6. 横展開：0550 の中は全部確かめた。JSON の控え（store.saved）は行をそのまま持つので対象外。
7. 再発防止試験：history-pairs-260.cjs。直す前（21161edad）は 38 組が FAIL、後は 0。同じ行の組（自分のファイルを自分の履歴に足す）は増えないことも同じ試験で見る。
8. 効果確認：ページの VM（Node）と core の単体。実画面・実エンジン・実機は流していない。
9. 残存リスク：2.1 より前の形（種類と値の列がない）のファイルは、前と同じで種類と値を比べない。

決めた事・理由・別の案
- 決めた事：道具の行は、片方だけに値があれば別の行。計算の行は、ファイルだけに値があるとき、そこの行が #n で使う物と同じなら 1 行、違えば別の行。ファイルに値がないときは、前と同じ 1 行。
- 理由：道具の値は、列ができた版と値ができた版が同じ（NG-735）なので、古い控えで行が増えることはない。計算の行は、古い版が書かなかった値があり、別の行にすると古い控えを足すたびに行が 2 倍になる。
- 別の案：下に丸めた・上に丸めた・切った・古いかも・自分の名前も比べる → 後の版でできた言葉なので、古い控えが 2 倍になる。取らない。

rows.test.ts の期待値を 1 つ変えた：ファイルに 1648、そこの行に値なし（表示は同じ 1600）は true → false。理由は上の 1。

流した試験：npm test 913、check:core・check:app・check:map・check:types・ratchet・typecheck、parts --check（cross 2443、lets 119）、history-pairs-260、history-csv、csv-hist-review7、history-review-220、input-review-220、chatgpt-review-221（.mjs、知っている 2 件のほかは合格）、chatgpt-review-240、convert-ans-230、keep-exact、or-words-231、result-fixes、r2-fixes、refine-221、price-split、price-split-sizes、tool-values-221、tool-values-230、tests-run、checks-count、history-doors-231、check6-strict。流していない：全体試験、実画面、実機、20 万桁の回帰（数値の扱いは変えていない）。
