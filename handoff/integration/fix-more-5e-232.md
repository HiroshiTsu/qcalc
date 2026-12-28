# fix/more-5e-232（QCalc実装5、12-28、2.3.2）

基点：fix/more-5d-232 = 3c8635bec。アプリの動きは変えていない（試験だけ）。

## 1. 文の中の例を打つ試験（tests/reading/text-examples.cjs）

- きっかけ：2.3.1 の読み手は、読めない形を前より多く断る。「新しいこと」・道具の説明・リリースノート・listing の例は manual-answers.cjs が見ていなくて、版ごとに手で打っていた（64 = ad392c05e では、手で作った同じ台本で、新しく断る例 0。SOUDAN 12-28 17:00）。
- 見る物：i18n の全部の文、tr() の英語と日本語、記号の辞典、説明書、その版のリリースノート、listing（初めの節）。10 言語と国の形（es-419、hi-IN など）。
  - GONE：前の版（tests/ci/last-full.txt）が読んで、今は断る切れはし。引用符の中と、等号の両側がどちらも読める物は不合格。ほかは数だけ（ほとんどが途中で切った文）。
  - VALUE：「A = B」「A ≈ B」「A は B」（ist・da・donne・是 など）の両側が読める 890 組の値。
- 理由のある物は text-examples.json（34 件：文がわざと書いているまちがい、方程式、文の切れはし）。文の番号ごとに理由を 1 つ付ける。その文の中の別の組も通るので、そこは見落とす。
- 先に落ちる事を確かめた：ドイツ語のリリースノートの `1/3 ≈ 0,333…` を 0,334 に変えると落ちる。61 を前の版にすると `46500 im Monat` が出る。
- check.yml と full-test.yml の job「changed」の後の段。1 分かからない。
- 見つかった、アプリの文のまちがい：0。
- 見ない物：図の中の文字、Giac だけの答え、為替、store/growth-*（枝が違う）。

## 流した物

npm test 732、build・map・parts・ratchet・typecheck・types、text-examples（checked 39,967、不合格 0）。流していない：GitHub の全体試験と check。
