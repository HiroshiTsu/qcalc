# refactor/tools-decimal：道具の表示の値も 10 進に（D-060【３】の続き、12-20、途中で止めた）

- 理由：D-060 の決定文の③「道具の計算を 10 進に移す」のうち、式（refactor-expr-exact.md）の後に残った表示の値（JavaScript の数で計算：expr-values.py の pageDigits 82 行）。
- 状態：**途中で止めた。integration には入れていない。** 12-20 05:23 のレビュー担当の指示（D-061 の削除と、D-060【１】文の ID を先に）で止めた。
- 元：integration/2.2.0 1958cbd。

## このブランチにあるもの

| 中身 | 試験 |
|---|---|
| core/src/numbers.ts の decQuotText(a, b, n)：a ÷ b を n 桁で 0 の方へ切り、余りがあれば最後に 1 を足した文字（丸めると正確な丸めになる。QC.num.decDivText の、割る数が整数でない形） | core/test/numbers.test.ts の 2 つの試験（例 17 と、BigInt と比べる 2,000 件の性質の試験）28/28。mutate-core 824 件で残り 0（同じ値になる変異 5 つを理由つきで EQUIVALENT に足した） |

## 残り（続けるときに）

- ページの fmtDigitsDec に auto・kind・small を足し、割合、単価、株の損益、平均取得単価、維持率、建てる株数、利回り（CAGR を除く）、金利、外国株、時給の値を 10 進で計算して表示する。
- ローン・積立・CAGR（累乗）は JavaScript のまま残す。
- money-tools.cjs の差を EX6 として承認し、expr-values.py の pageDigits が 0 になることを確かめる。
