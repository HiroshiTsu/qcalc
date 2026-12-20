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
| b561cc0 | （12-16）ランチャーのアイコンを E（本物風の立体の関数電卓）に。下の「6. アイコンを E に替えた AAB」 |
| 8e4e3cd | fix/pilot-price-split-reading（da1fe48：QRF-28・29、engineForm の時間）を入れた。**AAB・APK・mapping はこのコミットから作った** |

release/2.1.0 にだけあり、このブランチにないもの：2.1.0 の版の番号、2.1.0 の公開の記録（store/release-notes-2.1.0.txt を含む）、試験の道具の直し 8561f1b、WORK-IN-PROGRESS.md と ui-review/ を外したコミット 54627ab。2.1.1 では、ファイルを消さない決まりのため WORK-IN-PROGRESS.md と ui-review/ を外していない（AAB には入らない。main に入れるときに外す）。2.1.1 の更新情報（10 言語）は作っていない（指示になかった）。

## 2. 2.1.0 から変わること（利用者に見える所。値段・割り勘の道具と、履歴のファイル）

- 値段・割り勘の欄：「2 3」は数でない（前は 23）。値段・合計に 10%・3割、人数に 1500円 は数でない（欄ごとの決まり）。タブや改行は桁区切りでない。
- 13 桁を超える数も全部の桁で計算し、式にも全部の桁を書く（前は 16 桁で丸まり、表示と #n が食い違った）。20 万桁の値段・割り勘も全部の桁。
- 割り勘の 1 人分の切り上げ・切り捨ては正確な分数で（前は 1e-9 の余裕で、ちょうど境目の値を逆に丸めることがあった）。
- 履歴に残すときの「=」「≈」は、表示の数と正確な値を桁ごとに比べて決める。割り勘の行も正確な値で #n に入る。
- 履歴のファイル（CSV）は、正確な値を全部の桁で書いて読み戻す（前は 400 桁ほどで値を落とした）。長い式の行も読み戻す。
- 20 万桁の #n を式に使ったとき、式の準備（engineForm）が 45 秒かかっていたのを直した（このパイロットで初めて起きるようになった所）。

## 3. AAB と試験用 APK（12-15、8e4e3cd、前のアイコン。12-16 にアイコンを替えた版は「6.」）

| ファイル | 大きさ | SHA-256 | 確かめたこと |
|---|---|---|---|
| QCalc-2.1.1-billing-unsigned.aab | 27,576,729 バイト | 2c8b4ae15810aecda3235c7f0ec5923b497c6c7e16ac5ff3aa2dc4aca4e23e3a | bundletool 1.17.2 validate 合格（終了 0）。manifest：versionCode 55、versionName 2.1.1。app.js・qalc-core.js・index.html は 8e4e3cd の木と同じ（SHA-256）。ネイティブのライブラリは 6 つ（2.1.0 と同じ） |
| QCalc-2.1.1-play-debug.apk（試験用） | 32,838,413 バイト | 9c7a927a6726969e69bebfa6a18f89557e997305bc7834707342dfd4f6b7c9d5 | Gradle のデバッグ鍵で署名（…qcalc.debug：Play の版とは別のアプリなので、上書きの確かめには使えない）。tests/phase2/apk.py 合格 |
| mapping.txt（R8） | 5,228,765 バイト | a4eacff59b1d22d7e268ec7e93f6879581858ce2934a38c54b69dec8e6af28ed | Java のコードは 2.1.0 から変わっていないので、2.1.0 の mapping.txt と同じ（同じ SHA-256） |

作り方：8e4e3cd を git archive で写し、Gradle 9.9.3 で bundleRelease と assembleDebug（-Pqcalc.billing=true）。2.1.0 と同じ手順（作業環境の build-211.sh）。

## 4. 試験（8e4e3cd）

- 流した：型チェック、単体 42/42、check:core 同じ、網 1,345 件 全部同じ、engineForm 20,000 件 違い 0（どれも 8e4e3cd の木で）。fix/pilot-price-split-reading の da1fe48 で：大きさの試験 109 件 760 項目（TZ=UTC）、突然変異 321 件 残り 0、ビルドの見張り 12/12、check6-strict。
- 800 問（12-15 17:0x〜、8e4e3cd、dev_server：x86 のエンジンと Giac、2.1.0 と同じ run-eval.js・grade.py・式の候補 cand800.json）：**800/800 correct**、ページの誤り 0、697 秒、エンジンの最大 19.9 MB・Giac 16.4 MB。2.1.0 の結果と 800 問すべてで、判定・表示の文字・打った式が同じ（違い 0）。
- 20 万桁（8e4e3cd、arm64 のエンジンを qemu-aarch64-static で）：tests/phase4/precision.sh **PASS 200000 digits**（基準 a4a20f2 のエンジンと 3 回とも同じ出力、14 秒）。tests/phase2/precision.py **6 群すべて PASS**（11 秒）。エンジンは 2.1.0 から変わっていない。
- 影響範囲のブラウザの試験 14 本（8e4e3cd、dev_server：x86 のエンジンと Giac、Chromium。17:31〜17:37 に、前に出したまま 10 分以内の 3 つの塊で流した）：**97 項目 合格、0 失敗**、14 本とも終了コード 0。
  - CSV とバックアップ（QRF-22・28）：test-backup210 14、test-backupdigits210 4、test-csvappend210 10、test-csvkept210 7、test-csvresults210 6、test-histcsvrefs210 5、test-fitkept210 6、test-toolcsv210 6
  - 値段・割り勘：test-anstool210 7、test-priceexact210 6、test-priceshown210 9、test-splitexact210 7、test-splitunits210 5、test-toolnum210 5
  - 前に裏で流した回は、返事の後に止められるおそれがあったので止めて、ここに書いた回で流し直した。落ちた試験はなかったので、直したものはない（AAB・APK は 8e4e3cd のまま）。

## 5. 公開の前に残っていること（未実施。流していない試験を合格としない）

- GitHub の全体試験（ARM64・Giac あり）：オーナーが release/2.1.1 で流している（full-test #6・#7）。
- GitHub の check（release/2.1.1 の 8d12a5b の後のコミット）：結果を確かめていない。
- 実機（AQUOS sense8、Android 16、デバイス保護 ON）：APK の起動・保存・再起動・復元、Free と Pro の境目。オーナー。
- 上書きの確かめ：Play の 2.0.0 → 2.1.1（2.1.0 は Play に出していない。試験用 APK は別のアプリ）。Play の内部テストで、オーナーのスマホで設定と履歴が残ることを確かめてから製品版へ（指示役の注記）。
- AAB の署名（オーナー）、2.1.1 の更新情報（10 言語。作っていない）。

## 6. アイコンを E に替えた AAB（12-16、b561cc0）

- 指示：レビュー担当 12-16 07:19（オーナーの判断：2.1.1 のアプリのアイコンを、今朝ストアに出したアイコンと同じ E にする。アイコンだけの変更なので、計算の試験は流さない）。
- 変えたもの：app/res/mipmap-{m,h,xh,xxh,xxxh}dpi の ic_launcher.webp（古い型）、ic_launcher_background.webp・ic_launcher_foreground.webp（アダプティブアイコン）、ic_launcher_monochrome.webp（テーマ用の単色）の 20 ファイル。名前・大きさ・形式（WebP）は前と同じ。丸いアイコン（roundIcon）は前から使っていない（アダプティブアイコンが丸・角丸などに切られる）ので、足していない。
- 作り方：icon/draw-icon-e.py（store/growth-2612 の E と同じ絵。√2 は字の形を線にして入れた）で icon/qcalc-icon.svg と icon/qcalc-icon-mono.svg を書き、icon/make-icons.sh で WebP を作った。make-icons.sh が一緒に書く store/icon-512.png と docs/icon-512.png は、指示（ほかのファイルは変えない）に合わせて元に戻した（Play のアイコンはオーナーがストアで E にした。リポジトリの写しを E にするかは次に）。icon/draw-icon.py は前の Q のアイコンを描く道具のまま（流すと前のアイコンに戻る）。
- 前景は安全な範囲（半径 33/108）の内側：ストアの絵の 0.94 倍で描き、影の端も切った。5 つの解像度とも、円の外の不透明度は 0（前景・単色）。
- 版：2.1.1 / 55 のまま。コードは変えていない。

| ファイル | 大きさ | SHA-256 | 確かめたこと |
|---|---|---|---|
| QCalc-2.1.1-billing-unsigned.aab | 27,543,366 バイト | c1e98a43e3131d3f3de9f756b9795df2ef0a456a1fb9d351f3e2c9f690618db4 | bundletool 1.17.2 validate 合格（終了 0）。manifest：versionCode 55、versionName 2.1.1、android:icon="@mipmap/ic_launcher" |
| QCalc-2.1.1-play-debug.apk（試験用） | 32,805,057 バイト | 5ff1973282d75b9526d566f224b3a85295e2c025b1aa801332d0439bfe4ed157 | Gradle のデバッグ鍵で署名（…qcalc.debug）。前の試験用 APK と比べて、違うのはアイコンの絵 20 だけ |
| mapping.txt（R8） | 5,228,765 バイト | a4eacff59b1d22d7e268ec7e93f6879581858ce2934a38c54b69dec8e6af28ed | 前と同じ（バイトごと同じ） |

前の AAB（2c8b4ae1…）との比べ（中のファイル 512 個を 1 つずつ SHA-256 で比べた）：

| 種類 | ファイル | 同じ | 違う |
|---|---|---|---|
| dex | 1 | 1 | 0 |
| assets | 319 | 319 | 0 |
| ネイティブのライブラリ（lib） | 6 | 6 | 0 |
| manifest | 1 | 1 | 0 |
| リソースの表（resources.pb） | 1 | 1 | 0 |
| BUNDLE-METADATA（mapping など） | 6 | 6 | 0 |
| ほかのリソース（res） | 103 | 103 | 0 |
| ランチャーのアイコン（res/mipmap） | 21 | 1（ic_launcher.xml） | 20 |
| そのほか | 54 | 54 | 0 |

- 増えたファイル・なくなったファイルはない。リソースの表（持ち主の表）も同じだった（名前と形式を変えていないので、表は中の絵を指したまま）。違うのはアイコンの絵 20 ファイルだけ。
- 作り方：b561cc0 を git archive で写し、Gradle 9.9.3 で bundleRelease と assembleDebug（-Pqcalc.billing=true）。前と同じ手順（作業環境の build-211.sh）。
- アイコンの見え方：[release-2.1.1-icon-e.png](release-2.1.1-icon-e.png)（app/res の xxxhdpi から作った。丸・スクワークル・角丸・しずくの型、古い型、テーマのアイコン。192・96・48 px、明るい画面と暗い画面）。
- 流していない（オーナーの指示）：800 問、20 万桁、ブラウザの試験、全体試験。理由：変わったのはアイコンの絵だけで、dex・assets・ネイティブのライブラリ・manifest・リソースの表は前の AAB とバイトごと同じ（上の比べ）。実機でアイコンを見るのはオーナー。
- 18:49 までに上げられなければ、前の AAB（2c8b4ae1…、前のアイコン）で出す（オーナー）。
