# feature/katex-260：KaTeX 0.19.6 → 0.19.8（LEFT.md の L64、2027-01-02）

- 担当：QCalc実装6。元：feature/next-260 = 31dd5ad05。1 コミット。
- npm の katex-0.19.8.tgz（sha512 は npm の integrity と同じ：LxT5l41W…cUuh8A==）。自分たちのパッチは無い。字体（woff2）、CSS の中身、LICENSE は 0.19.6 と同じ（違うのは頭の版の行だけ）。
- 違い（0.19.7 と 0.19.8、src の全部）：
  - functions/def.ts：`\global` などの後の命令を、しまってあるマクロの字句を書き換えずに、新しい字句で入れ替える（同じマクロを 2 回使うと、2 回目が違う動きになるのを防ぐ）。
  - parseTree.ts：`\tag{…}` の中を読んだ後に、かっこの組を必ず閉じる（誤りの時も）。
  - どちらも、QCalc が作る式では使っていない書き方。
- 新旧で 2,977 の式（画面の式、î ï í ì の入る語 384、スクリプトの中の LaTeX らしい文字列 415、`\tag` 3）を、別の行と文中の 2 通りで描き、5,954 通りで違い 0。
- SHA-256：katex.min.js bbdb81a7b97a6a34a29c753ad855cc17510564218128193e7f4aaec79500bba7、katex.min.css b42b4f6e2dcb4cdf6d2c8d37c91296d8d7a21a80b9459fc8f9691a78354165d3（作り方は 0.19.6 と同じ手順。0.19.6 のファイルが同じ手順で 1 バイトも違わずにできる事を、先に確かめた）。
- 直したファイル：katex.min.js、katex.min.css、licenses.js、make-licenses.py、next-gen-plan.md の版。
- 試験（合格）：mathview-221 11、review-impl4-221 16、bars-221 4、tree-draw-221 9、drawing-221 7、画面の tech210 10、mathdisplay210 13、latex200 4、textbook222 6。
- tests/release/newest.mjs（20:33 の後）：最新 79、OLD 1（Open CASCADE。ほかの担当）、NOT ASKED 3（GMP・MPFR・Node.js の公式サイトは、この場からつながらない）。
- 流していない：全体試験、AAB、実機。
