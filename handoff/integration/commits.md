# 第1〜4段階の全コミット

## 第1段階 codex/phase1-baseline

- [3743bd7](https://github.com/HiroshiTsu/qcalc/commit/3743bd716b5214113da5f8266080925cc69285b2) 同梱エンジンで20万桁の全桁、基本演算とグラフ座標を検証
- [fcff9d7](https://github.com/HiroshiTsu/qcalc/commit/fcff9d765a80409e633074ff9ddfc18f1757b835) 通信契約と10言語の入力・履歴、CAD・AR画面を基準版と分離版で比較
- [4004170](https://github.com/HiroshiTsu/qcalc/commit/40041702cbef84ede51f7b99967a697872fd70d0) 状態保存の通常試験とUTF-8容量境界の不一致を再現する追加試験を用意
- [15d102b](https://github.com/HiroshiTsu/qcalc/commit/15d102b7a02662866fecbe5087f7bbbf9799f517) 共同開発の担当調整、回帰試験結果、通信分離レビューと段階的な分割計画を記録

## 第2段階 codex/phase2-quality

- [2d780ee](https://github.com/HiroshiTsu/qcalc/commit/2d780ee08d16301238b8b15c1920c624916957f9) 状態保存の多言語・UTF-16上限・実計算データの回帰試験を追加
- [1fb3451](https://github.com/HiroshiTsu/qcalc/commit/1fb3451bb7f7e5f4a9347d4966fa3cce65e93b77) UTF-16の保存上限に対応するUTF-8を読み戻し、余分なバッファ複製を除去
- [228f8f1](https://github.com/HiroshiTsu/qcalc/commit/228f8f137d77ce9315cb9f3a56950791be1c0dd7) 特殊関数・丸め・巨大整数と20万桁のans再利用および再起動復元を検証
- [c7611fc](https://github.com/HiroshiTsu/qcalc/commit/c7611fcbd2915a152b371fd502c4510b6b4af755) 分離版APKの検査と応答後のタイマー解放案を独立試験付きで記録
- [374cbb8](https://github.com/HiroshiTsu/qcalc/commit/374cbb8ac732e2de71eaa06132474c342e956b05) 3D回転演算の分離案と361角度の比較試験を追加
- [c28c6be](https://github.com/HiroshiTsu/qcalc/commit/c28c6be23fbb5f2c99022733bd8d41fc1ff9bf91) 保存修正、精度試験、分離版のレビュー結果と引き渡し範囲を記録

## 第3段階 codex/phase3-refactoring

- [232de0c](https://github.com/HiroshiTsu/qcalc/commit/232de0c600f4eab2d7d2bf79261bace649436f8a) 旧版保存、書込中断、容量不足、並行更新、最大RSSと不正UTF-8を試験
- [b9eabb5](https://github.com/HiroshiTsu/qcalc/commit/b9eabb5fa26c38ca4e4bd9600839ca15dec0f62a) 破損UTF-8を黙って置換せず代替保存先を利用可能にする
- [a2f793d](https://github.com/HiroshiTsu/qcalc/commit/a2f793ddd6057faa2b41fe213bb2c1e5107f9570) 通信例外を含め保険タイマーを解放する分離版の変更案を検証
- [4a83cac](https://github.com/HiroshiTsu/qcalc/commit/4a83cac7c1105ae73b6f3d43ce16221e758d3ead) 途中で切れたJSONの復元試験と代替保存先への切替案を追加
- [a4a20f2](https://github.com/HiroshiTsu/qcalc/commit/a4a20f25dde9c0f20197fc38fd292c1e58690c08) 候補版の再現手順、性能記録、SH-M26非破壊試験手順を整備

## 第4段階 codex/phase4-performance

- [b25030c](https://github.com/HiroshiTsu/qcalc/commit/b25030ce9bfa0b5451d50385628e3385a7b2ab6f) レビュー済みの通信モジュール分離 7418cb8 を同一内容で採用
- [bb409b4](https://github.com/HiroshiTsu/qcalc/commit/bb409b4cfdc977e8e71b8b62ac09183da08100ed) 計算・為替応答と同期例外で待機タイマーとコールバックを解放
- [476db94](https://github.com/HiroshiTsu/qcalc/commit/476db9466dd7ad102e9a57f53b661cf3ef941968) ネイティブ保存JSONが破損した場合にブラウザ側のコピーから復元
- [6844126](https://github.com/HiroshiTsu/qcalc/commit/6844126c43a28b8e3ed38963c49be57360222892) 上限超過時に代替保存が失敗したら直前のネイティブデータを保持
- [4325481](https://github.com/HiroshiTsu/qcalc/commit/4325481a335ee9bf5b3ae8f2b2dbc5f404b814ac) 大容量UTF-8読込の一時領域を抑え旧形式の長い文字列も復元
- [23b460c](https://github.com/HiroshiTsu/qcalc/commit/23b460c25efb790529374b2593ed6a7b15277565) 起動・応答と20万桁計算の計測を追加し過去の候補再現を固定
- [442dc9a](https://github.com/HiroshiTsu/qcalc/commit/442dc9ab2f6b7b1ae7fa1977d603a11ffc3676ea) 第4段階の測定とSH-M26専用IDの非破壊試験手順を記録
