# test/mutants-b18（2.2.1、QCalc実装4）

基点：束 b18（127982eb）。b17 の CI 51434609816 で生き残った変異を 0 にした。**製品のコードは変えていない。**

- 試験：core/test/converted.test.ts（CV01〜CV05）。asks.ts の converted（percent を数にする所）、symbols.ts の twinOf・withTwins（NG-628）、engine.ts の 16 進の幅（NG-727）、tree.ts の newName。
- EQUIVALENT に足した物は 7 つ（asks.ts 4、vars.ts の runOn 3）。runOn の 2 つの形は、語と文字の組 438,666 で元と比べ、違い 0。残る 1 つ（+→−）は、1 文字の関数の名前が無いことから。
- 結果：asks.ts 286・engine.ts 158・vars.ts 216 は、生き残り 0（同じ動きの物を除く）。symbols.ts は b18 で増えた twinOf・withTwins の 4 つだけを流し、全部落ちる。tree.ts は対象の外なので、newName の行だけを手元の写しで調べた。
