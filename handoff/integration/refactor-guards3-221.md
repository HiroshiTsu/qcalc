# refactor/guards3-221 と refactor/k10-variants-221（段 0 の続き、2.2.1）

- 担当：QCalc実装2。レビュー担当 12-21 18:26【３】【４】、20:45。
- 基点：段 3 の 153dec36 に fix/giac-store-221 を取り込んだ b84c1d51。その後、段 4（refactor/k8-rows-csv）と integration ffe593b8 を取り込んだ（885efa1b）。K10 は refactor/k10-variants-221（885efa1b の上）。

## 変えたこと

| ブランチ | 内容 |
|---|---|
| guards3 | 見張り clock：getUTC…() と toISOString().slice(0, 10) も数える（「// clock-ok: 理由」の行は数えない）。RG63〜RG66。ページの日付は QalcCore.clock.localDay（使う人の暦の日）。日付の道具の暦の計算（1970 年からの日数）は clock-ok の印 |
| guards3 | I1-13（統計の貼り付け）、I1-14（断面の欄と間隔）、I1-15（断面から立体の行と欄）：定義も保存もしない |
| guards3 | I1-E5（RF-1）：Giac に「3 => k」が残らない。名前は k（数字を含む i1x は Giac が受け取らない）。Giac を待つ（先出しが落ち着いてから =、最大 90 秒） |
| k10 | INV_VARIANT：de-lima（ブラウザがドイツ語、リマの時間）、ja-tokyo（日本語、東京の時間）、new（初めて使う人：試験のデータのほか何もない）。CI は invariants を 4 通り（行列）。そこでだけ落ちる既知は「I1@de-lima」のように書く。invariants.sh は Giac のサーバーも立てる（arm64 ではそのまま、ほかは qemu） |

## 試験（流したもの）

- I1-E5：前（621904cc、fix/giac-store-221 の前）は laplace(k*t, t, s) = 3/s² で落ち、後は k/s²。CI（arm64、Giac そのまま）でも I1 20/20。
- I1-13〜15：手元 3/3。
- clock：core の localDay の試験が TZ 3 通り（既定、Asia/Tokyo、America/Lima）で通る。ratchet-guard 63/63。
- K10：CI 50796781478 で de-lima・ja-tokyo は全部合格。new は I4-04〜I4-10 が落ちた。原因は試験の作りで、初めて使う人の形で試験自身の数の書式（numfmt）まで捨てていた。直した後、手元の I4（new）は 10/10、CI 50801135915 は 4 通りとも合格（check・mutate も）。

## 画面の言語も変える形（refactor/k10-lang-221、オーナー 12-22 の決定）

- 基点：integration/2.2.1 a777c3ff。
- 試験（先に入れた）：I1〜I4 と K8 が、押す物を言語によらない印で探す（sheet のボタンの data-key、メニューの data-menu、data-act、data-range、data-row、data-cell、data-p、キーのタブの id tab-calc）。ページの文は id で引く（lib-invariants.js の textOf：「計算中…」、取り込みのトースト）。de-lima と ja-tokyo は画面もドイツ語・日本語にした。
- ページ：押す物に印を足しただけ（0110 の式のフォームの閉じる・入れる、0150 の sheet とメニュー、0200 の解析・零点と極値・接線の行、0230 の面積の開閉と範囲、0330 の図形の大きさ、0470 の統計の欄）。文・見た目・動きは変えない。
- 手元：K8 はドイツ語・日本語で 6/6。I4 はドイツ語で I4-08 だけ落ちた（フォームの「入れる」を英語で探していた。印を足して、日本語で 1/1）。GitHub の CI 50863857144（d4cd2105）は 4 通りの invariants・check・guard・mutate が全部合格。

## 未実施・残り

- ページの言語を変えた形：上の refactor/k10-lang-221 で入れた。
