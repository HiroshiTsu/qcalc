# オーナー（本人）の作業と承認

- 最終更新：2026-12-12（指示役）

## 今の作業

1. 開発チャットの報告を待つ（保存の世代の修正、全体試験、APK・AAB）。報告が来たら、指示役に「確認して」と伝える。
2. SH-M26 の実機試験（Android 16、デバイス保護 ON のまま）。手順は handoff/integration/device.md。試験用の版の入れ方（Play の内部テストなど）は、開発チャットと最初に決める。
3. ChatGPT に依頼を渡す（下の文をそのまま貼れます）。「QCalc実装」（開発チャット）への依頼は、指示役が送ります。

## ChatGPT に渡す文

> GitHub の HiroshiTsu/qcalc の integration/2.0.1-codex ブランチにある handoff/agents/chatgpt.md を読み、R-1 から順に作業してください。結果は指示書に書いた形の Markdown でください。

## Claude「QCalc実装」に渡す文

> GitHub の HiroshiTsu/qcalc の integration/2.0.1-codex ブランチにある AGENTS.md と handoff/agents/qcalc-impl.md を読み、C-1 から順に作業してください。保存と Bridge には、指示書に書いた条件がそろうまで触らないでください。

## Codex に渡す文（今は使わない。指示役が新しく作業を書いた時だけ）

> GitHub の HiroshiTsu/qcalc の integration/2.0.1-codex ブランチにある handoff/agents/codex.md を読み、C-1 から順に作業してください。保存と Bridge には、指示書に書いた条件がそろうまで触らないでください。

## オーナーの承認が要るもの

| 項目 | いつ | 記録 |
|---|---|---|
| release/2.0.1 を作る | 全体試験、AAB、実機試験、レビューの後 | handoff/integration/ |
| main に入れる | Play で 2.0.1 を公開した後 | handoff/integration/ |
| 新しいライブラリを製品に入れる | PoC の結果の後 | handoff/plan/decisions.md |
| 決定の提案 D-005〜D-008 | 今、または PoC の結果を見てから | handoff/plan/decisions.md |
| 新しい機能の無料と Pro の区分 | 設計の時 | handoff/plan/decisions.md |
| AAB のアップロードと審査への提出 | 公開の時 | Play Console（指示役と一緒に） |
