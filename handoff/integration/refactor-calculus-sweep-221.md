# refactor/calculus-sweep-221：「変数が式の中にあるか」を 1 か所で決める（2.2.1）

- 担当：QCalc実装3。基点：review/integ-221-aa 054c59a5。新しい文はない。
- 防ぐ型：画面の正規表現が、前後の文字だけで変数を探す。形によって見落とし、変数を「下端」や「単位」としてエンジンに送る（integrate(2x, x) = −∞）。同じことを決める所が 12 か所あり、見落とす形がそれぞれ違った。
- 直し：**core/src/vars.ts（新）だけが決める**。`uses`（あるか）、`put`・`putAll`（置き換える）、`readCalls`（integrate・sum・limit ほか 23 の関数の、どの引数が変数か）、`apart`（yln(y)）。計算の行だけでなく、グラフ・表・道具の依頼もすべて（0030 の Bridge）で同じに読む。

## 見つけて直したもの（どれも束 aa と、公開中の 2.2.0 のコードで起きることを、エンジンで確かめた。知らせなしの違う答えは「高」）

| 番号 | 重さ | 入力 | 前 | 今 |
|---|---|---|---|---|
| CV-10 | 高 | integrate(x², x)・integrate(2x³, x)・integrate(πx, x) | +∞・−∞・−∞ | x³/3 + C ほか |
| CV-11 | 高 | integrate(5, x)、integrate(y², x)（式に x がない） | +∞（注意は出る）、y³ − xy² | 5x + C、xy² + C |
| CV-12 | 高 | yln(y)・zsin(z)（微分・積分・和） | 500ny² rL + C のような単位 | y² ln(y)/2 − y²/4 + C |
| CV-13 | 高 | sum(3t²+2t, t, 1, 4)、tln t・kln k・ksin(k) | 12 t² + 20（2.2.0 はエラー）、10000n L | 110、10.227… |
| CV-14 | 中 | diff(t², t)・solve(t² = 4, t)・extremum(t²−2t, t)・multisolve([t+s=3, …],[t, s]) | エラー、または式のまま | 計算できる |
| CV-15 | 高 | 長い名前：integrate(foo², foo)・replace(foo², foo, 2) | (x / 1E15) B³ + C、1E−15 B³ | foo³/3 + C、4 |
| CV-16 | 中 | kln(k) where k = 2 | 2000n L | 2 ln 2 |
| CV-17 | 中 | limit(2y, 1.2)（x がない） | 2y のまま | 2.4 |
| CV-18 | 中 | グラフの sum(x k, k, 1, 3) の k にスライダーが付き、計算できない | エラー | 6x |
| CV-19 | 中 | 媒介変数 (πt, …) の長さ・面積、πx・xsin(x) への値の代入（subXY） | t・x が残る | 置き換わる |

## 見張りと試験

1. ratchet の varRegex（上限 0、全部のスクリプト）：変数を探す正規表現をほかに書くと CI で落ちる。RG140〜142。
2. core/test/vars.test.ts（VA01〜10）と変異の試験（174 個、漏れ 0）。
3. tests/ui/test-calculus-sweep221.js：関数 × 式の形 × 名前の約 10,900 とおり（「;」で区切った形も。誤り 0）を、別に計算した値（Simpson、差分、和）と比べる。グラフ・値の表・∫ のフォームも。CI は短い版（QUICK=1、約 3 分）。
4. core の大きさの上限 275,000 → 285,000（269,031 → 277,775）。起動の時間は前と同じ（記録は budget.test.ts）。

4b. 期待値を変えた試験：test-readcalc221 の RC05。`yln²(5)` は「関数ではない」と断っていたが（エンジンが yln を単位と読むため）、今は y·ln²(5) と読めるので、答えを比べる方に移した。

## 残したもの

- **判断待ち**：変数を書かない diff(2t)・integrate(2t)・sum(k², 1, 4) は、t をトンと読むので 0 や kg になる（前から）。文字が 1 つだけなら、それを変数と読むか。
- at・ft・kt・nt のような 2 文字は、変数が t でも単位と読む（エンジンの読み方と同じ）。
- グラフの integrate(2x) の面積に C が残る（|3C + 7| / 3、前から、低）。`|rate| where …` は |…| の読み方（symbols.ts）の側。
- 「;」の区切りは readCalls が読む（integrate(2x; x) = x² + C）。gcd (12; 8) などは QCalc実装 の NG-15。
- 担当解除：push で解除。
