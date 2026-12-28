# fix/last-7n-231：言葉が受け取る値は「丸ごと、でなければ断る」（2.3.1、64）

担当：QCalc実装7。基点：fix/dw5-231 = e3eb03c5a。合わせた枝：fix/dw9-231（d55dad1ad）、test/whole-value-231（35ee7ccf1）、review/test-cm2-231（7b8eaefb0）。
触った製品のコード：core/src/localwords.ts、core/src/spoken.ts、core/src/lex.ts、page/app/0090-elements-2.js。エンジンとパッチは変えていない。

## 決まり
言葉（根・関数・半分・2乗・割る・倍・乗・% の of など）が受け取る値は、くっついている物を全部含めた 1 つの値。数字だけの数 1 つか名前 1 つはそのまま、それ以外は中身が全部分かればかっこで包む。分からない物が隣にあるか、2 つに読めれば、言葉を読まずに断る。値の終わりは localwords.ts の valueEnd 1 か所で決め、前から掛かる言葉も後ろから掛かる言葉も wholes が使う。英語は、画面の partOnly（値の一部だけに掛かる形）と leftOver（どの読み手も読まず、エンジンが言葉を捨てる形）で止める。

## DW-10（高、原因の種類：主 P、副 V）言葉が隣の値の一部だけに掛かり、黙ってまちがう
1. 発生原因：言葉の読み手（localwords.ts の operand・base、spoken.ts）が、隣の 1 つの印だけを値にしていた。`1分30秒の2乗` = 1800 s³、`2π al cuadrado` = 2π²、`Wurzel aus 9 Prozent` = 0.03、英語 `2 to the power of 10^-3` = (2^10)^-3。
2. 根本原因：「値はどこまでか」の決まりが無く、前からと後ろからで別の処理が、見つかった形だけを足していた。DW-3〜DW-8 も同じ型。
3. 既存の試験で見つからなかった理由：言葉の試験の値は 5・x・(3+4) など単純な形で、言葉 × 値の形の組を見る試験が無かった。
4. 暫定対策：なし（決まりを 1 つにする直しを、そのまま入れた）。
5. 恒久対策：(a) valueEnd と wholes で値を 1 つにまとめてから読む。(b) partOnly・leftOver・DW-9 の関門で、言葉が残った文をエンジンへ渡さない。(c) tests/reading/whole-value.cjs、core/test の WV-1・WV-2。
6. 横展開：10 言語の言葉の全部 × 値の形を whole-value.cjs で見た。2.3.2（feature/next-232）には、まだ入っていない。
7. 再発防止試験：whole-value.cjs（直す前の df83ad679 は 28,264 不合格）。ふつうの値を断る数にも上限がある。
8. 効果確認：下の「流した試験」。模擬の画面と本物のエンジン。実機は流していない。
9. 残存リスク：`サイン30度の2乗` は日本語で sin((30°)²)、韓国語で sin(30°)² と読む（64 と同じ）。2 つに読めるので 2.3.2 で決めたい。`5% km`・`√9km` は記号の決まりどおり（余り、√(9 km)）。

## LV-1（高、原因の種類：主 V）`factorial of 5` で画面のプログラムが例外で止まる
1. leftOver が、名前の一覧を渡されない時（欄からの呼び出し）に `names.includes` で例外。 2. givenExpr の names は無い事があるのに、確かめていなかった。 3. whole-value.cjs は例外を「断った」と数えていた。 4・5. `(names || [])`。例外は page-vm.cjs（実装2）が必ず不合格にする。 6. 同じ関数の中の names のほかの使い方は、core の側で空の一覧が初期値。 7. word-operands・words-lang（直す前は例外）。 8. `factorial of 5`・`20% da ora`・`5 km au cube` は「知らない言葉」で止まる。 9. なし。

## 決めた事
- `2x al cuadrado`・`2x の 2 乗`・`2x squared`、階乗も：2x² と (2x)² に読めるので断る。`2xの半分` は同じ値なので読む。`2pi squared` は `2π squared` と同じに断る。
- `5 km al cuadrado` は断る。`5kmの2乗` は 25 km²。
- `3 millón 200 mil billones`（大きさの言葉が 3 つ）は断る。
- `15% kilo 200` は 0.15 kg × 200 = 30 kg（実装2 が試験に理由を書いた）。
- core/tools/ratchet-limits.json の exprRegex（app.js）を 70 → 74 に上げた。理由：partOnly・leftOver の正規表現 4 つ。core に置くのが決まりだが、550,000 バイトの上限に入らない。2.3.2 では qalc-words.js の側へ移せる。
- whole-value.cjs：ふつうの値を断る数の上限を en 148 → 157、es 64 → 66。増えた分は `2½ factorial`・`ans per cent` など、今まで黙ってまちがっていた物。エンジンのエラーは「値なし」にし、x の入る答えは差が 0 なら同じとし、`5 km cuadrados` は 5 km² で合格、`坪` は記号でもあるので飛ばし、遅い答えは時間を延ばしてもう一度聞く。
- core/test/spoken.test.ts：`2^1/2足す1`・`3/4²足す1`・`1/2/3足す1` は断る（/ に付いた値が 1 つに決まらない）。

## FP-1（低、原因の種類：主 P）`(factorial³ (π))⁻¹` を断る
1. partOnly が、累乗の印の付いた関数の名前 `factorial³ (π)` を、値の後ろの言葉と取りちがえた。 2. 「すぐ後ろがかっこなら関数」と見る時に、間の累乗の印を考えていなかった。 3. whole-value.cjs は関数の書き方を見ない。tree-oracle（実装2 が流した）で見つかった。 4・5. 累乗の印をはさんでも関数と見る。 6. factorial^2(5)・factorial³(5) も読めるのを確かめた。leftOver は後ろがかっこの時は働かない。 7. tree-oracle.cjs --n 20000 --seed 1。 8. 直した後 誤り 0。実機は流していない。 9. なし。
