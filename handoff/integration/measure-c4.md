# 保存の世代の修正の後の測り直し（C-4、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ refactor/measure-c4（integration/2.0.1-codex b464aa5 から）。
コードは変えていない（測った結果だけ）。integration、release、main には入れていない。

## 依頼（handoff/agents/qcalc-impl.md の C-4）

fix/state-generation が integration に入ったら、tests/phase4/measure.sh を同じ条件（5 回の中央値）で流し、統合前の値
（handoff/integration/claude-integration.md）と比べる。

## 測り方

- tests/phase4/measure.sh（そのまま）：StateStore.java で最大の大きさ（"界" × 4,194,302 文字）を保存して読み戻す。a4a20f2（Codex 前）
  と、この木（b464aa5）の StateStore.java を、別々の JVM で交互に 5 回ずつ。JVM の最大メモリは -Xmx128m。
- 同じものを 3 回流した（計 15 回ずつ）。それぞれの 5 回の中央値と、15 回の中央値を出した。
- 保存の世代の修正（22e7783）だけの違いを見るため、比べる先を c68b3a9（統合版。fix/state-generation の前）にした版も
  3 回流した（measure.sh の a4a20f2 を変数にした写し。リポジトリには入れていない）。
- 環境：この作業環境（Linux、2 コア、OpenJDK 21.0.13）。claude-integration.md の値は別の環境（Codex）なので、時間をそのまま
  比べず、同じ環境の中での「前と後の比」で比べる。
- 生の値：handoff/integration/measure-c4.tsv（60 行）。

## 結果

### a4a20f2（Codex 前）と b464aa5（今の integration）：measure.sh そのまま

| 項目 | a4a20f2：5 回の中央値（1・2・3 回目） | b464aa5：同じ | 15 回の中央値の差 | 統合前の差（claude-integration.md） |
|---|---|---|---:|---:|
| 最大容量の保存 | 78.30・69.54・67.29 ms | 72.10・68.35・68.32 ms | 70.18 → 68.35 ms（−2.6%） | +0.6% |
| 最大容量の読み込み | 83.00・79.01・74.16 ms | 67.57・67.26・60.30 ms | 79.01 → 67.19 ms（−15.0%） | −12.4% |
| JVM の最大 RSS | 133,424・133,212・133,380 KiB | 111,908・111,964・112,092 KiB | 133,328 → 111,964 KiB（−16.0%） | −16.0% |

### c68b3a9（統合版、世代の修正の前）と b464aa5

| 項目 | c68b3a9（15 回の中央値） | b464aa5 | 差 |
|---|---:|---:|---:|
| 最大容量の保存 | 63.07 ms | 64.18 ms | +1.8% |
| 最大容量の読み込み | 62.09 ms | 60.15 ms | −3.1% |
| JVM の最大 RSS | 111,988 KiB | 111,972 KiB | 0.0% |

## 判断

- 保存の世代の修正（fix/state-generation）の後も、最大容量の保存と読み込みの時間、メモリは、統合前と同じ傾向
  （a4a20f2 より読み込みが速く、メモリが 16% 少ない）。
- 世代の修正の前（c68b3a9）と後の差は、保存 +1.8%、読み込み −3.1% で、同じ版どうしの回ごとの揺れ（この環境で 1 回の値が
  57〜94 ms に散らばる）より小さい。悪くなっていない。

## 未実施

- 実機（SH-M26、Android 16、デバイス保護 ON）での最大容量の保存と読み込み、メモリ。
- ページ側（app.js の store：世代の印を付けて読む処理）の時間。measure.sh は Java 側（StateStore.java）だけを測る。

## コミット

| コミット | 内容 |
|---|---|
| （この記録） | handoff/integration/measure-c4.md、measure-c4.tsv |

担当解除：この作業の担当を外す（レビュー待ち）。
