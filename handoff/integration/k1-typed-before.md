# fix/k1-typed-before：前の公開版と式の読み方が変わらないことを CI で見る（レビュー担当の 2 回目の見直し K-1、QCalc実装、2026-12-20）

- 依頼：レビュー担当 12-20 09:26【１】（review/coordinator-220b の handoff/reviews/coordinator-20261220-2.2.0b/review.md、オーナーの決定 D-067）。基点：integration/2.2.0 8819444。
- 中身：
  - レビュー担当の tests/typed-before.cjs を tests/refactor/typed-before.cjs に移した。前の版（release/2.1.1）のページと今のページで、前の版のキーで打てるでたらめな式を normalizeExpr と engineForm で読み、違いが ALLOWED（決めた違い）にないと落ちる。
  - 変えた所：言語ごとの地域（ja は ja-JP など。前は ja-JA になっていた）と、どちらかのページが 1 % を超える式で例外を出したら落ちること（動かないページを「同じ」としないため）。
  - CI（check.yml）：release/2.1.1 を `git fetch --depth=1` し、`git archive` で app/assets を取り出して、3 通り流す（20 万式・dot・en、10 万式・comma・de、5 万式・dot・ja）。
- 結果（手元、integration 8819444）：3 通りとも終了コード 0。違いは nCr・nPr だけ（91・48・19 件、ALLOWED の D-054）。例外は前の版も今の版も 0。1 回 1〜3 秒。
- 残り：QCalc実装2 の QRF-46 と R-2（n nCr r は両側が数だけ）が入ったら、ALLOWED をそれに合わせる（レビュー担当の【１】）。

## K-2（engine-names.cjs、12-20 11:3x）

- R-1（QCalc実装2 の fix/r1-engine-names）が integration に入った（e714fec）ので、レビュー担当の tests/engine-names.cjs を tests/refactor/engine-names.cjs に移し、CI に足した。third_party の libqalculate 5.13.2 のデータから、ギリシャ文字の入ったエンジンの名前（下線なしの ε0 なども）を読み、readSymbols が変えないことを見る。
- 変えた所：読めた名前が 50 未満なら落ちる（データが読めないのに「変わったものなし」としないため）。
- 結果（手元、integration e714fec を取り込んだ木）：名前 58、変わったもの 0、終了コード 0（R-1 の前は 18 が変わった：レビュー担当の記録）。
- K-3（names-languages.cjs）は、R-3（QCalc実装2 の 8 言語の訳）が入った後に同じように足す。

## ε0・μ0 の 3 問（development-extra-220.json）の先の確かめ（12-20 11:5x）

- run-eval.js（spike/cas-eval の 800 問と同じ道具）で、2.1.1 のページとエンジン（release/2.1.1、x86-before、開発用サーバー 8945）と、今のページと開発用エンジン（fix/qrf-41 = integration 6478241 と同じ木、8944）に打った。
- 3 問とも同じ答え：1/(4π ε0) = 8.9875518 km/μF、μ0 × 2 A/(2π × 1 m) = 400 nT、1/√(ε0 μ0) = 299.792458 km/ms。
- 最後の試験で、800 問と一緒にもう一度流す。

## K-3（names-languages.cjs、12-20 11:4x）

- R-3（QCalc実装2 の fix/r3-r4-k45）が integration に入った（8309e5c）ので、レビュー担当の tests/names-languages.cjs を tests/refactor/names-languages.cjs に移し、CI に足した（ブランチ fix/tests-qrf39-numbers）。記号の台帳の名前・読み方・why が 10 言語にあることを見る。
- 変えた所：台帳が 100 未満、または言語が 10 でなければ落ちる（空の一覧を「足りないものなし」としないため）。
- 結果：記号 183、言語 10、足りないもの 0、終了コード 0（R-3 の前は 48：レビュー担当の記録）。

## ALLOWED を R-2 に合わせた（12-20 11:5x）

- QRF-46・R-2（QCalc実装2 の fix/qrf-46-r2、b4e3408）が入った後、レビュー担当の【１】のとおり ALLOWED を R-2 の読み方に合わせた。
  - 前：数字の横の nCr・nPr ならどれでも（/\d\s*n[CP]r\s*\d/）。
  - 今：両側が数だけ（数字と小数点）で、その外が始まり・終わり・空白・＋−×÷・かっこの時だけ（core の ncrsOf と同じ）。2^5 nCr 2、x1 nCr 2、10 nCr 3! などは、2.1.1 と同じ読み方でなければ落ちる。
  - 小数点：dot の形は「.」だけ。comma の形は「,」と「.」の両方（ドイツ語の「1,000 nPr 12」は 1.000、「2.5」は送る式でも 2.5 のままで、どちらも数だけ）。最初は comma の形で「,」だけにしたので、de で 1 件、fr で 4 件が「決めていない違い」になった。
- 結果（integration 8309e5c を取り込んだ木）：en/dot 20 万、de/comma 10 万、ja/dot 5 万、fr/comma 10 万、ko/dot 10 万、es/comma 10 万で、決めていない違いは 0（違いは 11・4・2・7・5・6 件で、どれも R-2 の読み方）。CI に fr/comma の 10 万を足した。
