# refactor/k8-rows-csv（段 4 の行の表 K8 と CSV の判定 K6、2.2.1）

- 担当：QCalc実装2。レビュー担当 12-21 19:25【２】。
- 基点：refactor/k4-fresh-persist 2d95ddc0（段 3 の続き 153dec36 に integration/2.2.1 1629e9e8 をマージしたもの）。
- 目的：行の欄を 1 つの表で決め、手で並べた一覧（ENTRY_KEYS、保存の欄の種類、CSV の比べる鍵、失う情報、checkRow）をその表から作る。同じ行の判定（sameRow）と失う情報（lossOf）を core に 1 つずつ置く（handoff/plan/refactor-prevention-221.md の K6・K8、付録 A の §3）。

## 変えたこと

| コミット | 内容 | 動き |
|---|---|---|
| b32d592e | 試験を先に：core/test/rows.test.ts、tests/ui/test-k8-rows.js、ratchet-guard の RG51・RG52 | 試験だけ |
| 0a80e278 | core/src/history.ts に ROW_FIELDS（33 欄：種類、編集で消すか、CSV のどの列か・失うか、checkRow の確かめ、理由）。そこから EDIT_KEYS、ROW_KINDS（persist の qalc.history）、FILE_COLUMNS、FILE_KEY、lossOf、checkRow の欄を作る。sameRow（histSameLine・histMergeOk・角度・ans の比べを 1 つに）。ページは 0150 の ENTRY_KEYS、0550 の histFileSame・histCsvKey・histLoss を core に替えた。見張り rowLists（行の欄の手書きの一覧、0 で固定） | 変えない（移すだけ） |
| 9a6a2978 | tests/ui/test-notecsv210.js：段 3 で計算メモを数の書式つき（{ kept: 1, nf, t }）で保存するようになったので、中を読む | 試験の直し |

## 見つけたこと

- `edited` は時刻（clock.now()）なのに、段 3 の persist の登録では flag にしていた。表で count に直した（保存の欄の種類は登録だけで、確かめには使っていないので動きは変わらない）。HistoryRow の型にも `edited` がなかったので足した。
- 編集で残る欄（表の edit: 'keep'）：n、t、unc、ansAt、noans、star、note、fs、tool、icon、tin、state、mini。noans（道具から残した値）が式に直した後も残るのは、今の動きのまま（変えるならオーナーの判断）。
- CSV が持たない欄（file: 'lost'）：unc（lossOf で書き出しの前に知らせる、A5）、prec、cas、ign、units、round、state。lossOf で知らせるのは unc、基数、cut だけ（今のまま）。round（丸め方の mode・step・通貨）は持たないが、値（value 列）と down・up は持つ。

## 試験（流したもの）

- core：`node --test core/test/*.test.ts` 155/155（rows.test.ts は前は読み込めず落ちた）。
- 見張り：ratchet ok（rowLists 0）、types 220、parts ok（cross 2,463）、ratchet-guard 48/48（RG51 は前は通らなかった）。
- 画面（ページのエンジン、dev_server）：test-k8-rows 6/6（前は K8-T・K8-05 が落ちた）。履歴の CSV の既存の試験：csvappend210 10/10、csvkept210 7/7、csvresults210 6/6、histcsvrefs210 5/5、notecsv210 7/7（直した後）、histreview220 8/8。
- refactor の試験：ChatGPT の 37 件 34 合格・3 件は既知（オーナーの判断）、history-csv 18/18、r2-fixes 5/5、k4-fresh-persist 12/12。
- 未実施：全段の CI（GitHub に任せる）、20 万桁（数値と表示に触れていない）、実機。

## §3 の合格条件との対応

- もう一度取り込んでも行が増えない：K8-01。#n・ans・★・メモ・短くした状態が残る：K8-02〜K8-04（短くした行は 37 件の A6）。
- 番号の対応表は 1 回だけ作り #n と ansAt に使う：renumberRead（前から）。番号のカウンターは確かめ（room）の後に進め、取り消しでも戻さない（使い直さない）。
- 近似の幅の列は次の版（付録 A、D-077 の A5）。

## 残り

- 段 4 のほかの部分（Operand・RowValue、readField、selJudge、入力・待ち）は QCalc実装。
- 段 0 の続き（I1-E5、地域の 3 通り）は refactor/guards3-221 で続ける。
