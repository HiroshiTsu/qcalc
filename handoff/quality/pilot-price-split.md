# パイロット：値段・割り勘を .ts の core に移す（refactor/pilot-price-split）

- 担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-15 12:38（D-042、D-044〜D-046）。
- 基点：integration/2.0.1-codex の 2b7fb4f。
- 対象：app/assets/app.js の値段（openPriceTool）と割り勘（openSplitTool、splitExact）、数の読み方（boxNum とその周り）、新しい core（.ts と、tsc から作る .js）、試験（tests/refactor/）、型チェックと CI の準備（tsconfig.json、package.json、.github/workflows/check.yml）。
- 目的：設計（refactor-design 第 6 版）の手順が、1 つの道具で回るかを確かめる。網を先に作り、移すだけのコミットと動きを変えるコミットを分ける。
- 守ること：20 万桁、精度、10 言語、Pro の境目、保存の互換。core で JavaScript の Number にして精度を落とさない。文法は今の水準（`?.`・`??`・`#` なし）。GitHub の設定は触らない（ファイルを置くだけ）。
- 状態：作業中。

## 進み具合（新しい順）

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | （この記録と同じ） | 設計の見直し 5 件（[design-review-impl-20261215.md](design-review-impl-20261215.md)） | コードを読んだ・Node で 1 件確かめた |

## 未実施

- まだ何も移していない。
