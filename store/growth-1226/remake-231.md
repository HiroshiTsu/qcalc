# 2.3.1（65）で作り直す絵と動画（12-28 20:44、QCalc実装8）

絵は、7 回目の合流に MG-1〜3 を入れた版（fix/merge7-232 の eca192bb、2.3.1）で全部を撮って final/ と比べた。動画は、英語（en-US）と日本語だけ同じ版で撮って 0.5 秒ごとに比べた。ほかの 9 本は撮っておらず、前の動画の記録（answers.json）の言葉が今も部品にあるかと、絵で見つかった言葉から判断した。**8 回目の合流の後に、もう一度比べてから作り直す。**

◎ = 値か言葉が違って見えるので作り直す。印のない物は、空白・引用符・字の形・1〜2 点のずれだけ。ボタンが無くなった所はない。計算の値が変わった絵もない。

## ストアの絵（主な掲載情報 312 枚：違い 68 枚、うち ◎ 29 枚）

| 言語 | ◎ 作り直す | 何が違うか | 印のない違い |
|---|---|---|---|
| en-US、en-GB | phone-4 | 「Paid too much」→「Extra collected」 | phone-8、t7-8、t10-8（「81.64 %」の空白） |
| en-US、en-GB | phone-5、t7-4 | 下の端に半分見える「See-through」→「Transparent」 | |
| de | phone-2、t7-2、t10-2 | 「mit der Engine」→「mit dem Rechenkern」 | |
| fr | phone-2、t7-2、t10-2 | 「tapez ceci」→「saisissez ceci」 | |
| ja | phone-2、t7-2、t10-2 | 「QCalc ならこう打つ」→「QCalc での入力例」 | phone-3、phone-5、phone-8、t7-3・4・6・8、t10-3・4・6・8（「16進」→「16 進」、％の空白、図の数字の字形） |
| es-419、es-ES | t7-3、t10-3 | **大きな字**「Desde 50 unidades」→「A partir de 50 unidades」 | es-419 の phone-8 |
| pt-BR | phone-4 | 「em passos de」→「em múltiplos de」 | phone-8、t7-8、t10-8 |
| pt-BR | t7-1、t7-5、t7-6、t10-1、t10-5、t10-6 | 右上の「15 alg.」→「15 díg.」 | |
| zh-TW | phone-8、t7-8、t10-8 | **大きな字**「子網 4 個」→「子網路 4 個」 | phone-5、t7-4、t10-4 |
| ko | なし | | phone-2・5・8、t7-2・4・8、t10-2・4・8（引用符、空白） |
| it、id | なし | | phone-8、t7-8、t10-8（空白） |

fr-CA は fr の絵を使う。en-IN と hi-IN の絵はない。通貨の値が写っている絵はないので、内蔵の為替レートの更新では変わらない。

es の大きな字は、そのまま撮ると「A partir de 50 unidades,」と最後にコンマが残る。texts.cjs の切る所を直した（撮り直すときに確かめる）。

## カスタムの掲載情報（100 枚：違い 35 枚、うち ◎ 12 枚）

| 掲載情報 | ◎ 作り直す | 何が違うか |
|---|---|---|
| CAD・en-US | phone-2、t7-2、t10-2 | 「Holes ⌀」→「Hole diameter」 |
| IT・en-US | phone-4、t7-4、t10-4 | 「to turn an input over」→「to change an input」 |
| IT・en-US | phone-6、t7-6、t10-6 | 「one a line」→「one per line」 |
| IT・en-US | phone-7、t7-7、t10-7 | 「Turn every bit over」→「Invert every bit」、「Way」→「Method」 |
| CAD・ja、IT・ja | なし | 数字の字形と空白だけ（IT の 6 枚目は字形が変わり、少し下へずれる） |

## 紹介動画（11 本）

| 動画 | 印 | 何が違うか |
|---|---|---|
| en-US | ◎（撮って確認） | 「View whole」→「View in full」、「Paid too much」→「Extra collected」、「Value kept」→「Stored value」、「one a line」→「one per line」 |
| ja | ◎（撮って確認） | 「QCalc ならこう打つ」→「QCalc での入力例」（1:10 ごろ、1:31 ごろ、1:41 ごろ）、「16進」→「16 進」 |
| zh-TW | ◎（言葉で判断） | 「子網」→「子網路」 |
| pt-BR | ◎（言葉で判断） | 右上の「15 alg.」→「15 díg.」 |
| de、fr | ◎（言葉で判断） | 途中式の画面の、絵の 2 枚目と同じ言葉 |
| es-419、es-ES、ko、it、id | なし（言葉で判断） | 記録にある言葉で、意味の変わる物は見つからない |

11 本とも 2:00 ごろに為替の値が出る。merge/d-232 の新しい内蔵レート（2026-12-28）で値が 0.1〜0.4 % ほど変わる（1 ユーロ = 1.0725 → 1.0682 ドル）。画面に更新の日付も出ていて誤りではないので、これだけでは印を付けていない。
