# fix/sindeg-231：sin30度 が 0.5° になる（SD-1、2.3.1）

- 担当：QCalc実装6（2026-12-28）。基点：fix/last-7n-231 = 76c189f97。製品で触った物は core/src/tree.ts だけ（と、そこから作る qalc-core.js）。core は 549,995 バイト（上限 550,000）。

| 項目 | 内容 |
|---|---|
| 現象 | `sin30度`・`cos60度`・`sin 30도`・`sin 30 degrees`・`sen 30 grados` が、DEG で 0.5°、RAD で −0.988°。正しくは 0.5 |
| 重要度・いつから | 高。英語は 2.3.0 より前から。日本語・韓国語・中国語・フランス語・インドネシア語は、2.3.0 では止まり、2.3.1 で単位の言葉を読むようにした時から |
| 原因 | かっこの無い関数は空白で終わる決まりなので、sin(30) × 度 と読んだ |
| 直し | tree.ts：sin・cos・tan・cot・sec・csc のかっこの無い値のすぐ後ろの、角度の単位（deg・rad・gra・gon・arcmin・mrad と、その長い名前）は、角度に付ける |
| 断る形 | `sin(30) deg`、`sin 1/2 deg`、`sin 30 deg²`、`sin 30 deg 15 arcmin`、`(2 sin 30) deg`。0.5° などの意味のない値の代わりに「deg の所が読めません」と言う |
| 変えない形 | `asin 0.5 deg`、`0.409 sin(2x) rad`（正弦の何倍かの角度。アプリの日の出の例で使っている） |
| 防げた所 | 単位の言葉を 10 言語に足した時（D-195）、かっこの無い関数の後ろの単位を試していなかった |
| 試験 | tests/reading/angle-words.cjs（10 言語 × 6 関数 × 書き方、10,243 件。直す前は 7,720 件が違う）、tree.test SD1 |
| 残る物 | 英語のほかの 9 言語の `2 sin 30度`・`100 tan30度` は、言葉の読み（localwords.ts）が `(2 sin 30) deg` と包むので、断る。包まなければ、木が正しく読む。`asin 0.5度` は、RAD で 0.52°（2.3.0 の英語と同じ） |

決めた事：core の大きさを変えないため、tree.ts の中だけで使う名前を短くし（usersFunction → ownFn、factorialOf → factOf、readOnce → once、functionOf → fnOf）、3 回くり返していた書き方を 1 つにした（unit、only、flip）。動きは変えていない（accepted 12,518 件で変化 0）。別の案：ほかのファイルを縮める（頼みで tree.ts だけにした）。

## 流した試験

npm test 687 合格。accepted 12,518 件で変化 0。reading-cross（1,500 式、--divided、--names 10,323 件）は誤り 0（--names は、ほかの試験と同時に流した時だけ Li・polylog の答えが 1〜2 件返らず、単独では 0。基点も 0）。angle-words 0、whole-value 0（狭める前の形で）、in-ways 0、own-angles 0、still-read 0、evidence 合格。typecheck・ratchet・parts 合格。
number-words は 252 件、word-operands は起動しない：どちらも基点 76c189f97 で同じ。

流していない：読みの長い段の残り、画面の試験の全部、全体試験、20 万桁の回帰試験、AAB、実機。
