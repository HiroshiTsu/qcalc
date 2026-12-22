# refactor/function-names-221：関数名の一覧を 1 つにする（D-126 の R-1、2.2.1）

- 担当：QCalc実装4。基点：fix/reading-last-221（18397326、review/integ-221-q から）。
- 防ぐ型：同じ一覧の写しが何か所もあり、1 つだけ古い（K6）。例：exp2・exp10 が 1 か所になく、`exp10(2e-2)` が exp(10(2e-2)) になった。
- 元の一覧：core/src/functions.ts（BARE_NAMES 46 個、POWERED_NAMES、CIRCULAR、isBare、isPowered）。

| 段 | 中身 | 動き |
|---|---|---|
| 1（移すだけ） | symbols.ts の BARE、forms.ts の POWERED、0100 の CAS_TRIG、0150 の ANGLE_FN | 同じ。46 個の名前と、2 つの正規表現の文字が前と同じことを確かめた |
| 2（動きが変わる） | mathview.js（かっこのない関数、⁻¹、x に続けた関数名）、0090（答えを数式で描く語、角度の知らせ）、0480（物理の自分の公式で、量と見ない語） | 写しになかった名前が入る。表示：`exp2²(x)`・`exp10 x`・`xcsch(2)` などを関数と見る（エンジンと同じ）。答えの csch・floor なども数式で描く。index.html は qalc-core.js を mathview.js より先に読む |

残した写し（function-names-221.cjs の HAND に理由つき）：0140（微積分の手順）、0460（データの式の語）、0490（三角関数のカード）、cas.js（Giac の名前）、mltex.js（QCalc実装2 が作業中）。it.js の FX_FN は計算の中身を持つので残し、一覧にない名前があれば試験が落ちる。

試験（流したものだけ）：tests/refactor/function-names-221.cjs 3/3（一覧から exp10 を外すと 2 つ落ちる）、core、tests/mathview 50/50、tests/refactor（mutate-core の分割と ratchet-guard は流していない）、reading-cross 種 1・131 の 4,000 式で違い 0、画面 readcalc221 5/5・mathlive210 17/17・mathdisplay210 13/13・latex122 10/10・fxread221 5/5。実機と全体試験は流していない。
