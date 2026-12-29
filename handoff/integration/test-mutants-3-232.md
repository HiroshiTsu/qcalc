# test/mutants-3（QCalc実装3、2026-12-29）

基点：feature/next-232 = 04aee11f8。**製品（app/・core/src・エンジン）は変えていない。試験だけ。**

頼まれた物：check 52403458064 の mutate で生き残った変異のうち、measures.ts 22、asks.ts 18、mixed.ts 10（一覧は coord/2.2.0 の MUTANTS-65.txt）。

| ファイル | 一覧の数 | 試験で見つかる様になった物 | equivalent にした物 |
|---|---|---|---|
| mixed.ts | 10 | 10 | 0 |
| measures.ts | 22 | 17 | 5 |
| asks.ts | 18 | 18 | 0 |

一覧に無いのに、手元で生き残った物も measures.ts に 2 つあった（`define`・`where` の中の値、`5 USD/mph` のお金の探し方と、もう同じ時間の単位で出たお金の行）。これも試験で見つかる様にした。

## 足した試験

- mixed.test.ts MX-2・MX-3：お金とセント（`3 m 1 CAD 25 cents`、`1 USD 25 cents`、`5 € 50 cent`）、続けて書いた単位（`1h30m20s`、`6in2ft` は読まない）。
- rateunit.test.ts RU3・RU4・MO1：打った単位で出す答え（`10 USD/m^2 × 2` は ¥/m²）、決めない場合（種類の違う和、階乗、表に無い mol、2 けたのべき、そのままでよい答え）、`5°`・`5′`・`5″`・`5!`・`5%` が何を測るか。
- asks.test.ts US-3・EQ1・EQ2・AK-N：端が 1 つの積分（`∫(x, x²)`）、単位のある等式、2 つの連立方程式の順、関数を引く名前（`mcd(12, 8)` は gcd、`SIN(3)` は打ったまま）。

US-3（`oneLimit`）は、core/test のどこにも試験が無かった。見ていたのは画面の試験（tests/ui/test-unitshown232.js の `∫(x^2, 1)`）だけで、変異の試験からは見えなかった。

## equivalent にした物（measures.ts の `rateUnit`、理由は mutate-core.mjs に書いた）

- 読めない物をすぐ返す行の `||→&&`：型のための行。読めない物は単位が無く、下の行でも '' になる。
- `p > 0`・`p < 0` の端（2 つ）：べきが 0 の単位は、その前に外している。
- `['', -1]` の −1：下の単位が無い時の値で、使う前に戻る。

## 製品の誤り

見つからなかった。

## 流した試験

- `tests/refactor/mutate-core.mjs`（元の道具、手元）：mixed.ts 77 個、asks.ts 562 個の全部で合格（生き残りは equivalent だけ、2 と 3）。
- measures.ts 189 個：全部を 1 回流すと、equivalent の 6 のほかに上の 2 つが残った。試験を足した後は、その 2 行の変異 12 個だけを流し直して、生き残り 0。全部は流し直していない（試験を足しただけなので、見つかる物は減らない）。
- `npm test` 849 本、`typecheck`、`ratchet` 合格。
- 流していない：check の全段、全体試験、画面、実機（製品は変えていない）。

担当解除：2026-12-29。
