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

## 未実施・残り

- ページの言語を変えた形（ドイツ語・日本語の画面）：試験がボタンを英語の文字で探すので、今はブラウザの言語と時間帯だけを変えている。画面の言語も変えるなら、試験の探し方を言語によらない形（ボタンの id・data 属性、または訳の表から引く）にする必要がある（約 20 か所）。
