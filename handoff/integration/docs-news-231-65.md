# docs/news-231-65（QCalc実装5、12-28、D-225）

基点：fix/test-base-232 = 38b65ac14（feature/next-232 = 3add2c81b の上）。計算のコードは変えていない。

- アプリの「新しいこと」：NEWS_232 と NEWS_231 を 1 枚（7 行、日本語は 8 行）に。NEWS_VERSION は 2.3.1。使わなくなった文は 8 言語の表からも外した。
- リリースノート：store/2.3.1/release-notes.txt（17 言語、どれも 464 字まで）。store/2.3.2 は使わない（消していない）。
- 説明書：new-2-3-2 と new-2-3-1 を new-2-3-1 の 1 つに（10 言語）。
- 変えた期待値：test-news221・test-screens232（SC08）・test-manual232（MN04）・test-early232 はカードの行と版の番号、app-says・manual-says・manual-equations は無くなった文と新しい文。

流した物：npm test、manual-answers・app-says（違い 0）、test-news221 8、test-screens232 9、test-manual232 6。流していない物：全体試験、実機、test-early232。
