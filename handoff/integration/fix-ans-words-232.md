# fix/ans-words-232：前の答え（#1・ans）を、英語と日本語の言葉の横でも読む（AN-1、2.3.2）

- 担当：QCalc実装2（12-28）。基点：fix/more-7n-232 = 01665219c（読み手の一番新しい枝）。触ったのは core/src/spoken.ts と evidence.ts（関門）。
- 見つけた所：言語を変えた後の履歴の計算し直しを見ていて、`half of #1` の行が記録されなかった。

| 打った物（前の答えが 9、ans が 7） | 2.3.0 | 64 | この枝 |
|---|---|---|---|
| `half of #1` | 意味のない答え | 「half は知らない」 | 4.5 |
| `square root of ans` | 意味のない答え | 「of は知らない」 | 2.6458 |
| `#1 squared`・`ans squared` | 意味のない答え | 「squared は知らない」 | 81・49 |
| `ans divided by 4` | 意味のない答え | × か ÷ かと聞く | 1.75 |
| `2 to the power of ans` | 止まる | 止まる | 128 |
| `ansの2割` | 7 | 「ansの2割は知らない」 | 1.4 |

- ほかの 8 言語（`mitad de #1` など）は前から読む。`2 ans squared`・`#1#2 squared`・`answer squared` は断る（決まりどおり）。
- 新しい試験 tests/reading/ans-words.cjs（check に足した）：英語と日本語の言葉の表の全部 × 置き方、10,694 とおりで、9 を #1・ans に変えても同じ式か、断るか。違い 0。読めた数は 64 の 1,017 から 1,761 に増えた。断りすぎの上限も決めた。
- まだ断る形：`#1 and a half`、`#1 pi`、`#1分の4`。

## 試験

- whole-value（英・日。断りすぎの上限を en 157 → 59、ja 96 → 60 に下げた）、accepted 変わり 0、words-said、words-signs（英・日）、evidence、refused-words、words-read、leftover-231：合格。
- npm test：694 合格、1 不合格（85 番、core が 550,000 バイトを超える。基点が 550,613 で前から落ちている。2.3.2 で読み手が別のファイルに分かれる時に収まる見込み。この枝で約 200 バイト増えた）。
- 流していない：check の段の通し、画面、全体試験、20 万桁の回帰、実機。
