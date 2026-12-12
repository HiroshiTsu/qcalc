# R-8/R-9 検算用補足（開発用のみ、D-025）

既に登録された development-800.json と同じフォルダーに置く。データ本体は重複を避けるためこのZIPには入れない。元の開発用800問の SHA-256: `cab1a8244bf02b583851b83bff34ae15a14c185be98fe2e89d29fc975460f885`。

- verify-development.py: 元の verify.py から生成器への依存を外し、開発用800問だけを読むように変更。IDの一意性・件数・splitも確認する。
- oracle-results-development.json: 今回の再実行結果（800/800 合格）。
- rules-check.py / rules-check-results.json: R-9 の公式・反例の事前検証（43/43 合格）。

PC試験専用。Python 3.13.5 / SymPy 1.14.0 / mpmath 1.3.0 で実行した。信頼済みの問題データだけに使用する（sympify はサンドボックスではない）。

```sh
cd handoff/reviews/problems
python verify-development.py
python rules-check.py
```

これは基準解と数学的公式の検算であり、QCalc/Giac 本体の正答率や PoC-10/11 の実装結果ではない。評価専用問題、その解答、生成器、評価専用問題の個別検算結果は収録しない。製品依存の追加なし。元の評価用ファイルは変更していない。GitHubへの登録は指示役に委ねる。
