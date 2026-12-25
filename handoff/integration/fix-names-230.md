# 2.3.0：名前の読み方の直し（NG-820〜844）

枝 `fix/own-units-230`、土台は `fix/slider-letters-230`（review/integ-221-b20 の上、NG-147 の直しを含む）。担当は QCalc実装7。

| 番号 | 起きること | 直し |
|---|---|---|
| NG-820 | `1.5×10^3 ± 5 m` の単位が 5 だけに付く | 10 のべきも ± の前の 1 つの数とみなす |
| NG-821 | 0.5 のように終わる小数を「桁が足りない」として捨てる | 桁を上げて 2 回同じなら採る |
| NG-823 | `mean(2, nCr^2(2,1))`、`(lg = 0) xor 1` を断る | 式の途中でも、1 つだけの時と同じに読む |
| NG-824 | Giac の Si・Ci（画面には出ない） | 別の枝 fix/giac-sici-230 にパッチだけ。**オーナーの判断** |
| NG-825 | 道具の f(x) で、大きすぎる数の三角関数や余りが 0 になる | 値なしにする |
| NG-835・844 | m・s・c などを変数にすると、単位と定数が止まる | fix-own-units-221.md |
| NG-836 | 計算メモで `xy`・`ax`・`2sinθ` の名前が置き換わらず、`sin 2θ` は sin(2) × θ になる | 名前の場所を式の木で決める |
| NG-839・147 | スライダーで `xa` の a が見つからない | 同じ（fix-slider-letters-230.md） |
| NG-840 | `3-erf^x(2)60%` を書き戻すと、60% の意味が変わる | 前のべきをかっこに入れて、すぐ後に書く |
| NG-841 | かっこの中の where の値が範囲に入らない | fix-where-limit-221.md |
| NG-842 | `(kx where k = 3) + 1` の k に値が入らない | 語の中の字にも入れる |
| NG-843 | 道具の自分の公式で `sin 2a` が sin(2) × a になる | 計算メモと同じ関数で読む |

## 同じ型を防ぐリファクタリング

- 原因は共通：**変数の場所を探す所が、式の木と別の決まりを持っていた**（文の中を模様で探す、書いた文の中を探す、変数の引数を別に決める）。
- 計算メモ・自分の公式・スライダーは、core/src/write.ts の readWith 1 つで読む。かっこの中の where は、関数の変数の決まり（variableFirst）を書き手と共有する。
- エンジンの中の変数の名前は、vars.ts の engineName 1 つで決める。
- 試験を CI に足した：where-inside、names-put、own-units、sliders-drawn。直す前はどれも不合格になる。

## b20 の上に置き直して変わったこと（fix-own-units-221.md との違い）

- NG-554 の決まりに合わせ、数のすぐ後の単位は、全部の字が自分の変数でも単位と読む（m と g がある時の `5 mg` は 5 ミリグラム、m がある時の `5 mm` は 5 ミリメートル。2.2.0 では積）。前に数がない `mg` は積。
- 接頭語と単位を合わせた名前（`ub`、`ab`、`km`）は、エンジンの中でも名前を変えない（何も止めないため）。変えていた間は、`ansub + bq` が違う値になり、変数の画面で `ab` を保存できなかった。どちらもこの枝に置く前に試験で見つけて直した。fix/own-units-221 には残っているので、**あの枝は使わない**。
- 名前を直接エンジンに聞く画面の試験の道具（tests/ui/lib-invariants.js の defs）は、`b__v` を b と読む。

## 残り

- `m = 5 kg` のあと `v = 2 m/s` は、2 × m / s と読む（2.2.0 と同じ、知らせなし）。オーナーの判断。
- read-twice の 1 件（`rem ⁻¹×y3`）は b10 からある物。

## 流した試験（この枝）

| 試験 | 結果 |
|---|---|
| npm test（core）、typecheck、check:core・app・map・types、ratchet | 450 合格・不合格 0、ほかも合格 |
| own-units・sliders-drawn・names-put・where-inside | 1,773・2,634・74・264、違い 0 |
| against-old --texts defs の全部（7,631） | 理由のない違い 0 |
| against-old --texts table 2/3（2,313）、same-everywhere（2,980） | 理由のない違い 0（名前の決まりの最後の直しの前に流した） |
| accepted（12,482）、same-doors、shown-again、still-read、given-letters、joined-names、unit-names | 違い 0 |
| tree-oracle 種 9102、reading-cross 種 9102 | 違い 0 |
| tests/refactor の全部 | 不合格は b20 にもある 6 つだけ |
| 画面：owndefs221、defineletters221、undodefs221、letternotice221、slidertyped221、engineuses221、backup210、memkeys221、ansafter210、deflimit220、varorder210 | 全部合格 |
| 画面：namewalk221 種 1〜6（240 手、430 個） | 誤り 0 |
| 画面：undo221（45）、undowords221、failed-kept221、defint210、names220 | 合格（最後の直しの前に流した） |
| 画面：variableexact210 | VE03 が不合格。b20 でも同じ（手元のサーバーに Giac がないためとみられるが、未確認） |

流していない：ほかの画面の試験、Giac を使う画面の試験（giacown221 など）、実機、20 万桁の回帰試験の全部、変異。
