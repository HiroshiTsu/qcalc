# feature/history-260（QCalc実装4、2027-01-02、D-272）

基点：refactor/history-260 = 062de3abe（元は feature/next-260 = 21161edad）。この枝には整理 2・整理 3 も入っている。値・#n・CSV・20 万桁の扱いは変えていない。

| 物 | した事 | 場所 | 試験 |
|---|---|---|---|
| H1 | 直している途中で別の行をタップすると、「#1 の下書き：11+229」〔戻る〕〔✕〕が入力欄の上に出る。行・式・選択の範囲・↶ の手順が一緒に戻る。別の行を ＝ で直した後でも戻れる | app/assets/qc-back.js、0150 `backToDraft` | B11・B12 |
| H2 | 打っている式の #n・ans の行が古いかもしれない時、「⚠ #2（3）は古いかもしれません」〔元の行へ〕。押すとその行が見え、〔戻る〕で元の場所へ。入力欄は変わらない | qc-back.js、0150 | B21 |
| H3 | 検索 →「選ぶ」→「終わる」の後、「前の検索「rent」に戻る」。履歴を閉じるか、別の言葉を打つと消える | 0400 `hsAgain` | B31 |
| 合計 | 合計の数（青い字、高さ 48 px）を押すと、#1 + #2 + … が式に入る。足せない時は、その場所に理由が出る（前からの文） | 0400 `updateSelected` | B41 |

タップの数：H1 は 2 回＋打ち直し → 1 回。H2 は 4 回 → 1 回（戻るのも 1 回）。H3 は 5 回 → 1 回。合計は、ボタンの場所がない時 2 回 → 1 回。

## 決めた事（D-203）

- 帯は 1 本だけ（下書き → 古い行、の順に出す）。理由：360×780 の履歴の場所を 2 本で取らない。別の案：2 本とも出す。
- 下書きは 5 つまで、アプリを閉じるまで。行が消えた時は〔新しい行に〕で式だけ戻す。その行がほかの式に置き換わった時は、下書きも消える。別の案：保存する → 古い下書きが後から出るので取らない。
- 合計の式に、数のある道具の行（2.5.0 の T-3）も入れる。理由：上の合計にはもう入っていて、式だけ違う数になるため。文字だけの道具の行は、前のまま除いて知らせる。

## チェックリスト（handoff/quality/checklist-new-feature.md）

- N・E：新しい計算はない。答えは表示の文字を見せるだけで、式には #n を使う。
- L・V：新しい数の欄はない。数の書き方や行の番号が変わると、下書きの文字も ↶ の手順と同じ関数で直る（QC.steps.each）。
- P：保存する物はない。
- R：行の番号・ans は変えない。「古いかもしれない」は core の isStale（CSV と同じ 1 か所）。
- 画面：10 言語 × 320×640 と、360×780・文字 200 %（B51）。はみ出しなし、ボタンは 48 px。ダークは色の変数だけを使ったので、写真では見ていない。
- 説明書：10 言語の edit-line・pins-notes・select-sum に足した。

## 試験

流した：npm test 916、check:core・app・map・types、ratchet、typecheck、parts --check（cross 2443、lets 119）、説明書の --check。画面の試験 back260（8）、hist250、widehist240、steps240、histlow240、histfind240、histundo231、histreview220、selunits232、histtablek220、hiddenwide231、gone232、linemenu240、histtable220、inputhist220。tests/refactor の tests-run、undo-format-221、history-review-220、input-review-220、chatgpt-review-240、csv-hist-review7、or-words-231、history-pairs-260、history-doors-231、async-lanes、checks-count、text-no-id-230、i18n-forms、i18n-meanings。
流していない：全体試験、実機、読み上げ、Giac が要る試験。
back260 は、ほかの試験と同時に流した時に 1 回、行のタップを外して落ちた（履歴が 1 行分しか見えない 200 % の画面）。タップをやり直す様に試験を直した。
