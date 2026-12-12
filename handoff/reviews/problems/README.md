# 数学の問題集（ChatGPT の R-8、開発用パッケージ）

- 作成：ChatGPT（独立レビュー）、2026-12-13。基点 integration/2.0.1-codex 9ea238a。報告は [../chatgpt-20261213-r8-r10.md](../chatgpt-20261213-r8-r10.md)、解き方は [../chatgpt-20261213-cas-rules.md](../chatgpt-20261213-cas-rules.md)。
- 登録：指示役、2026-12-13（オーナーが渡した qcalc-r8-r9-development.zip から）。決定 D-024、D-025。

## ファイル

| ファイル | 中身 |
|---|---|
| development-800.json | 開発用 800 問（元の 91 問 + 新しい 709 問）。split はすべて development。13 分野、40 系列（このファイルには 16 系列 + original_91）。各問題に id、category、family、difficulty、operation、args、domain、expected（kind：exact、approximate、status など）、rationale_ja、qcalc_candidate（QCalc に打つ式の案）、conditions |
| baseline91.tsv | 元の 91 問（PoC-3）の基準。id、種類、式、答え、定義域、根拠 |

SHA-256：

```
cab1a8244bf02b583851b83bff34ae15a14c185be98fe2e89d29fc975460f885  development-800.json
aa8c97948c55c9900161d0131b2ad4ebdc44b34d61d1f62cf61eb87be66899c0  baseline91.tsv
```

## このパッケージに入っていないもの（D-025）

- 評価だけに使う 200 問、その解答、生成器：実装が固まるまで GitHub に置かない。評価担当（指示役）とオーナーが持ち、PoC-12 の最後の評価に使う。その後で公開する。
- ChatGPT の確認用のプログラムと結果（verify.py、rules-check.py、oracle-results.json、rules-check-results.json）：報告書に書かれているが、このパッケージには入っていない。

## 指示役の確認（2026-12-13）

| 確認 | 結果 |
|---|---|
| 問題の数、id の重複、split | 800 問、重複 0、すべて development。評価用の問題や生成器への言及なし |
| 分野 | 定積分 207、不定積分 88、極限 84、方程式 82、線形代数 76、和 59、微分 55、代数 43、微分方程式 42、級数 23、不等式 20、変換 15、複素解析 6 |
| 定積分の基準解（exact 153 問）を mpmath の数値積分（30 桁）で独立に確かめる | 153 問とも一致（151 問はそのまま。D04 ∫₀^∞ sin x/x は quadosc、D10 ∫₀^2π abs(sin x) は区間を分けて一致。初めの 2 つの不一致は数値積分の方法の問題） |
| R-9 の式 10 本（D09、D12、反例）を mpmath（40〜60 桁）で確かめる | 10 本とも一致 |

- 基準解の合格は、QCalc の正答率を意味しない。製品の正答率・誤答率・未解答率は PoC-12 で実測する。
- SymPy・mpmath は PC の試験だけに使い、製品には入れない（D-014）。

## 使い方（開発チャット）

- B-9（PoC-12）：qcalc_candidate を QCalc（ページと両方のエンジン）に打ち、expected と比べる。正答率（800 問を分母）、誤答率、未解答率、時間、メモリを分けて書く。
- B-7・B-8：検算と解き方の試験に、似た問題と反例（endpoint_divergence、interior_pole など）を使う。
