# refactor/parts-qc（2.2.0、D-056【３】部品を本当の script に：名前空間 QC と数え方）

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0（c62a175）。状態：済み、integration/2.2.0 にマージ。担当解除。
- 理由：
  - 指示役の 12-19 21:55【３】「部品を本当の script に（共有の変数を減らし、名前空間 QC）。残りは ratchet で数えて記録」。
  - design-review-20261214 #1「ふつうの script ＋ 1 つの名前空間 QC（math3d.js と同じ形）」。
- 対象：
  - app/assets/qc-num.js（新しい script）、app/assets/index.html
  - page/app/0020（start() の初め）、0440
  - page/types/globals.d.ts
  - core/tools/parts.mjs と parts-limits.json、handoff/refactor/parts.md
  - 試験：tests/refactor/qc-num.cjs、check6-strict・apk.py・math3d.cjs の script の並び
  - CI

## 何をしたか

1. **最初の本当の script：app/assets/qc-num.js（QC.num）。** 移すだけ。
   - 道具の 10 進の計算 7 つ（decAlign、decAdd、decMul、decNeg、decCmp、decDivText、decText）を、page/app/0440 から 'use strict' の即時関数に移した。
   - window.QC.num に凍結して出す。start() の名前を 1 つも使わない（BigInt だけ）。
   - index.html は qalc-core.js の後、app.js の前で読む。
   - start() は、その一番初めで `const { … } = QC.num;` と同じ名前で受け取る。0440 で使っていた所より前でも使えるので、FP-D1 のような順番の問題は起きない。
   - 試験 tests/refactor/qc-num.cjs（math3d.cjs と同じ形）：
     - QN01：7 つのコードが前の app.js と同じ。
     - QN02：app.js はどれも定義せず、start() の初めで QC.num から受け取る。index.html の順番も確かめる。
     - QN03：乱数の 10 進 2 万組と端の値で、前と後の答えが同じ。
     - 3/3。git の履歴を使うので CI には入れず、手で流す（math3d.cjs と同じ）。
   - vm で app.js を動かす試験（check6-strict）と APK の検査（apk.py）は、script の並びに qc-num.js を足した。page-vm は index.html から読むので、変えていない。
2. **数え方：core/tools/parts.mjs。** TypeScript の checker で、名前を宣言までたどって数える。
   - **cross**：部品がほかの部品から使う start() の名前の数（部品ごとに 1 回）。QC・core・window の script から受け取る名前は数えない。今は **2,468**。
   - **lets**：start() の let（共有の状態）。今は **133**。
     - 133 は、すべて start() の後でどこかが書き換えている（宣言のときだけのものはない）。const にして減らせるものはなかった。
   - どちらも下がるだけ（parts-limits.json）。CI で、handoff/refactor/parts.md が app.js と合っているかも確かめる。
   - parts.md の中身：
     - 部品ごとに、ほかの部品から使う名前と、その部品の名前を使う部品の数。
     - start() の名前を使わない名前 972：次に QC の script に移せるもの。部品ごとの一覧つき。
3. **型**：globals.d.ts に QC.num の型を書いた。app.js の型の誤りは 224 → 221 に下がった（10 進の関数に型が付いたため）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/refactor/qc-num.cjs（前の版 c62a175 と比べる） | 3/3 |
| money-tools、codec-tools、price-split、price-split-sizes、engine-tools、check6-strict、math3d、history-csv、r2-fixes、result-fixes | すべて終了コード 0（答えは前と同じ） |
| ratchet、types（221）、parts（2,468、133）、check:app、function-map | ok |
| 影響範囲の画面の試験 15 本（avgtarget、margin、pnlfee、roundedvalues、moneytables、priceexact、splitexact、intfields、toolnum、lang122、review6-top、statprop、histexport220、datetool、loan。サーバー 8923） | 121 項目すべて合格、終了コード 0 |
| CI と同じ手順（26 段、mutate-core 以外。core は変えていない） | fails=0 |

## 残り（数えて記録したもの）

- start() の中の部品 59 のうち、本当の script になったのは、10 進の部分（qc-num.js）と、前からの math3d.js（3D の計算）。
- 次の段：
  - parts.md の「start() の名前を使わない名前」972 から、まとまりごとに QC の script に移す。候補は、0120 の区間の計算、0430 の桁、0460 の統計の計算、0550 の履歴の書き出しの形。
  - let 133 は、機能ごとの状態のオブジェクトにまとめて、その機能の script に持たせる。今回は減らしていない。
- 移すときは、起動の途中で呼ばれないか（FP-D1）を確かめる。start() の初めで受け取れば、どこでも使える。
