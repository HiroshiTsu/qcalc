# fix/k1-typed-before：前の公開版と式の読み方が変わらないことを CI で見る（レビュー担当の 2 回目の見直し K-1、QCalc実装、2026-12-20）

- 依頼：レビュー担当 12-20 09:26【１】（review/coordinator-220b の handoff/reviews/coordinator-20261220-2.2.0b/review.md、オーナーの決定 D-067）。基点：integration/2.2.0 8819444。
- 中身：
  - レビュー担当の tests/typed-before.cjs を tests/refactor/typed-before.cjs に移した。前の版（release/2.1.1）のページと今のページで、前の版のキーで打てるでたらめな式を normalizeExpr と engineForm で読み、違いが ALLOWED（決めた違い）にないと落ちる。
  - 変えた所：言語ごとの地域（ja は ja-JP など。前は ja-JA になっていた）と、どちらかのページが 1 % を超える式で例外を出したら落ちること（動かないページを「同じ」としないため）。
  - CI（check.yml）：release/2.1.1 を `git fetch --depth=1` し、`git archive` で app/assets を取り出して、3 通り流す（20 万式・dot・en、10 万式・comma・de、5 万式・dot・ja）。
- 結果（手元、integration 8819444）：3 通りとも終了コード 0。違いは nCr・nPr だけ（91・48・19 件、ALLOWED の D-054）。例外は前の版も今の版も 0。1 回 1〜3 秒。
- 残り：QCalc実装2 の QRF-46 と R-2（n nCr r は両側が数だけ）が入ったら、ALLOWED をそれに合わせる（レビュー担当の【１】）。
