# QCalc 2.1.1（55）の公開の準備（release/2.1.1）

- 担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-15 16:04（D-052：間に合えば 2.1.0 の代わりに 2.1.1 を出す。欠けたら 2.1.0）、16:51（ChatGPT の 2.1.1 最終レビュー：QRF-28・29 を直して作り直す）。
- 基点：integration/2.0.1-codex の 256574f（指示の時の先端）。その後の ab8dbe8（D-052 の記録だけ）は入れていない。
- 入れたもの：fix/pilot-price-split-reading（値段・割り勘の試行と、ChatGPT の 3 回のレビューへの直し）。記録は [handoff/quality/pilot-price-split.md](../quality/pilot-price-split.md)。
- 署名：していない（オーナーがする）。Play へのアップロードもオーナー。

## 1. コミット

| コミット | 内容 |
|---|---|
| 9127090 | fix/pilot-price-split-reading（606ac35：QRF-01〜06、QRF-21〜24）を入れた |
| 26b14a9 | version.properties：2.1.1 / 55 |
| 8e4e3cd | fix/pilot-price-split-reading（da1fe48：QRF-28・29、engineForm の時間）を入れた。**AAB・APK・mapping はこのコミットから作った** |

release/2.1.0 にだけあり、このブランチにないもの：2.1.0 の版の番号、2.1.0 の公開の記録（store/release-notes-2.1.0.txt を含む）、試験の道具の直し 8561f1b、WORK-IN-PROGRESS.md と ui-review/ を外したコミット 54627ab。2.1.1 では、ファイルを消さない決まりのため WORK-IN-PROGRESS.md と ui-review/ を外していない（AAB には入らない。main に入れるときに外す）。2.1.1 の更新情報（10 言語）は作っていない（指示になかった）。

## 2. 2.1.0 から変わること（利用者に見える所。値段・割り勘の道具と、履歴のファイル）

- 値段・割り勘の欄：「2 3」は数でない（前は 23）。値段・合計に 10%・3割、人数に 1500円 は数でない（欄ごとの決まり）。タブや改行は桁区切りでない。
- 13 桁を超える数も全部の桁で計算し、式にも全部の桁を書く（前は 16 桁で丸まり、表示と #n が食い違った）。20 万桁の値段・割り勘も全部の桁。
- 割り勘の 1 人分の切り上げ・切り捨ては正確な分数で（前は 1e-9 の余裕で、ちょうど境目の値を逆に丸めることがあった）。
- 履歴に残すときの「=」「≈」は、表示の数と正確な値を桁ごとに比べて決める。割り勘の行も正確な値で #n に入る。
- 履歴のファイル（CSV）は、正確な値を全部の桁で書いて読み戻す（前は 400 桁ほどで値を落とした）。長い式の行も読み戻す。
- 20 万桁の #n を式に使ったとき、式の準備（engineForm）が 45 秒かかっていたのを直した（このパイロットで初めて起きるようになった所）。

## 3. AAB と試験用 APK

| ファイル | 大きさ | SHA-256 | 確かめたこと |
|---|---|---|---|
| QCalc-2.1.1-billing-unsigned.aab | 27,576,729 バイト | 2c8b4ae15810aecda3235c7f0ec5923b497c6c7e16ac5ff3aa2dc4aca4e23e3a | bundletool 1.17.2 validate 合格（終了 0）。manifest：versionCode 55、versionName 2.1.1。app.js・qalc-core.js・index.html は 8e4e3cd の木と同じ（SHA-256）。ネイティブのライブラリは 6 つ（2.1.0 と同じ） |
| QCalc-2.1.1-play-debug.apk（試験用） | 32,838,413 バイト | 9c7a927a6726969e69bebfa6a18f89557e997305bc7834707342dfd4f6b7c9d5 | Gradle のデバッグ鍵で署名（…qcalc.debug：Play の版とは別のアプリなので、上書きの確かめには使えない）。tests/phase2/apk.py 合格 |
| mapping.txt（R8） | 5,228,765 バイト | a4eacff59b1d22d7e268ec7e93f6879581858ce2934a38c54b69dec8e6af28ed | Java のコードは 2.1.0 から変わっていないので、2.1.0 の mapping.txt と同じ（同じ SHA-256） |

作り方：8e4e3cd を git archive で写し、Gradle 9.9.3 で bundleRelease と assembleDebug（-Pqcalc.billing=true）。2.1.0 と同じ手順（作業環境の build-211.sh）。

## 4. 試験（8e4e3cd）

- 流した：型チェック、単体 42/42、check:core 同じ、網 1,345 件 全部同じ、engineForm 20,000 件 違い 0（どれも 8e4e3cd の木で）。fix/pilot-price-split-reading の da1fe48 で：大きさの試験 109 件 760 項目（TZ=UTC）、突然変異 321 件 残り 0、ビルドの見張り 12/12、check6-strict。
- 流している途中（終わったら結果を書く。それまでは未実施）：800 問、20 万桁（precision.sh、precision.py）、影響範囲のブラウザの試験 14 本（CSV・バックアップ・値段・割り勘）。
