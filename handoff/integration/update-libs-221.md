# ライブラリーを全部、最新の安定版に（2.2.1、D-151〜D-155）

担当：Claude（指示役・レビュー担当）、2026-12-23 20:15〜。基点：束 b1（632de0a4）。枝 refactor/update-libs-221、1 つの物につき 1 コミット。
初めは QCalc実装、次に QCalc実装8 に渡したが、どちらも画面でオーナーの許可を待って止まったので、**Android SDK のいらない所**をここまで進めた。**Gradle のビルドはまだ流していない**（下の「残り」）。

| 物 | 前 | 後 | 調べたこと（AAR を開いて、前と比べた） |
|---|---|---|---|
| Gradle | 9.9.3 | 9.9.4 | wrapper の jar は置いていない（前と同じ）。README も直した |
| AndroidX core、activity、fragment | 1.19.1、1.13.0、1.9.1 | 1.20.0、1.13.1、1.9.2 | 求める版は、下の constraints の版以下 |
| navigationevent、Compose runtime-annotation | 1.0.0、1.9.0 | 1.2.0、1.13.1 | activity が連れてくる物。constraints に足した（足さないと activity を作った時の古い版のまま） |
| Kotlin の標準ライブラリー | 2.4.21 | 2.5.0 | |
| DataTransport（runtime、backend-cct） | 5.0.0 | 5.0.1 | transport-api は 5.0.0 が最新 |
| Play Billing | 9.1.0 | 9.2.1（2026-12-08） | 公式の変更の記録：足した API だけ（アプリをまたぐ紹介、定期購入の管理など）。動きの変更・なくなった API はない。QCalc が使う 15 のクラスで、なくなった物は 0。`Purchase.getProducts()` は非推奨（`getProductsList()` に）。新しい警告が出たら替える。マニフェストは版の番号だけ |
| Filament、gltfio | 1.81.2 | 1.82.0 | Java の API は足しただけ（`skipFrame` にヒント）。**素材を作り直した**（素材の版 82。前の版の素材は動かない）。床の素材 133,121 → 96,242 バイト、カメラの絵 20,244 バイトで同じ。.so（arm64）：filament-jni 2,916,344 → 2,873,160、gltfio-jni 2,998,928 → 3,254,592。中のライブラリーとライセンスの文は同じ |
| ARCore | 1.57.0 | 1.58.0 | Java の API の違い 0。マニフェストの違いは、要る「AR 用の Google Play 開発者サービス」の版（262070000 → 262630000）だけ。権限・queries は同じ |
| Java の書き方の版 | 21 | **27**（D-155） | Gradle（JavaVersion.VERSION_27）と build-apk.sh・build-aab.sh の両方。R8 9.6.3 と 9.5.39 の D8 が、27 の形のクラスを minSdk 24 用にできることを小さいクラスで確かめた |
| build-apk.sh の D8 | Build-Tools 35.0.0 の 8.6.2 | r8-9.6.3.jar（Google の Maven、BSD。`R8_JAR`） | 8.6.2 は Java 27 のクラスを読めない |

- .so は全部 16 KB ページ（readelf で LOAD が 0x4000、12 個とも）。
- 素材は、公式の 1.82.0 の matc（配布物の SHA-256 3812b82e…）を GitHub の ubuntu:26.04 の入れ物で動かして作った（この版の matc は glibc 2.43 が要る）。枝 spike/matc-182、実行 51319244532。SHA-256：camera c092c9e8…、floor 75b582f2…。
- licenses.js は make-licenses.py で作った（変える前の版で作ると、今のファイルと同じになることを先に確かめた）。
- Giac は QCalc実装3（refactor/update-giac-221）。道具（TypeScript・Playwright・Node の型・mpmath）は refactor/update-tools-221。
- もう最新：libqalculate 5.13.2、GMP 6.3.0、MPFR 4.2.2、FLINT 3.6.0、libxml2 2.15.4、KaTeX、MathLive、MathJax、occt-import-js、Zig、Android Gradle Plugin 9.5.3、lifecycle・collection・annotation など（12-23 20:30 に libs-newest.sh で確かめた）。

## ビルドの結果（QCalc実装2、12-23 21:20、枝 fix/update-libs-build-221、基点は束 b2 = d019c144）

JDK 27.0.1.1（Ubuntu 26.10 の openjdk-27。署名の付いた一覧の SHA-512 で確かめた）、Gradle 9.9.4、AGP 9.5.3、SDK の platforms 34・36・37.0、Build-Tools 36.0.0。署名はしていない（アップロード鍵には触っていない）。

| ビルド | 結果 |
|---|---|
| bundleRelease（課金あり、R8） | 通った。28,584,542 バイト |
| assembleDebug（課金あり） | 通った。33,906,873 バイト。R8 を通した物（-Pqcalc.minifyDebug=true）は 30,550,281 |
| assembleDebug（課金なし） | 通った。33,867,750 バイト |
| build-apk.sh（ARCORE_AAR・FILAMENT_AAR・GLTFIO_AAR・R8_JAR） | 通った。27,810,190 バイト。Build-Tools は PATH の 36.0.0 |

**JavaVersion.VERSION_27 は、そのままでは通らなかった**（AGP 9.5.3 に入っている Kotlin のコンパイラーが Java 24 までしか知らず、「Unknown Kotlin JVM target: 27」で止まる）。QCalc に Kotlin のコードはないので、`enableKotlin = false` でそのコンパイラーを外した。27 のまま通る。製品に入る物は変わらない。

足した物（最新でなかった 2 つと、Gradle の確かめ）：JSpecify 1.0.0 → 1.0.1、JetBrains annotations 23.0.0 → 26.1.0（どちらも注釈だけ）、gradle-wrapper.properties の distributionSha256Sum。guava の listenablefuture は 1.0 のまま（9999.0 は中身のない物）。

### 大きさ（AAB、2.2.0 は 2fffed86 の物。元の大きさ／縮めた大きさ、バイト）

| 中身 | 2.2.0 | 2.2.1（b2） |
|---|---|---|
| AAB 全体 | 27,886,257 | 28,584,542（+698,285、+2.5%） |
| classes.dex（R8 の後） | 947,284／432,810 | 978,672／450,990 |
| assets | 27,452,545／11,081,588 | 27,975,678／11,250,129 |
| libgiacengine.so | 12,931,368／6,555,917 | 13,395,872／6,801,252 |
| libgltfio-jni.so | 2,998,928／1,456,070 | 3,254,592／1,712,622 |
| libqalcengine.so | 13,322,488／6,303,717 | 13,368,280／6,326,053 |
| libfilament-jni.so | 2,916,344／1,269,700 | 2,873,160／1,254,101 |
| libarcore_sdk_c.so、_jni.so | 68,072、100,800 | 同じ |

- 16 KB ページ：AAB の .so 6 つとも LOAD が 0x4000。APK は `zipalign -c -P 16` が合格（課金あり・なし・build-apk.sh の 3 つ）。
- dependencies.pb：70 の物を読み、上の表と「足した物」の版になっている。ほかの版は 2.2.0 と同じ。

### マニフェストの合わせ（前の版の部品で作った物と比べた）

| 項目 | 結果 |
|---|---|
| minSdk／targetSdk | 24／36（変わらない） |
| 権限 | INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA、BILLING（課金ありだけ）、DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION（同）。増減なし |
| queries | com.google.ar.core、com.android.vending、BIND_INSTALL_SERVICE、課金の 2 つ（課金ありだけ）。増減なし（並ぶ順だけ変わった） |
| 値 | 課金の版 9.1.0 → 9.2.1、ARCore の min_apk_version 262070000 → 262630000 |

### 警告

- 新しい警告：`Purchase.getProducts()` が非推奨（PlayBilling.java、1 か所）→ `getProductsList()` に替えて、なくなった。部品の中を読み、古い形の答え（products がない）でも同じ番号を返すことを確かめた。
- 前からある物：MainActivity の非推奨の API、`android:extractNativeLibs` をマニフェストに書いていること、debug で R8 を使う時の注意。

### 画面の試験（ブラウザー、部品の答えは作り物）

test-ar200 8/8、test-cadpro200 6/6、test-arfil210 6/6、test-realview210 9/9。後の 2 つは、試験の中に古い版 1.81.2 が 4 か所残っていて初めは落ちた（試験だけ直した）。

Java の試験（tests/java/run.sh）：Google Play の代わりの物を新しい呼び方に合わせ、購入の見つけ方の試験 JB-02 を足した。全部合格。

## 残り

実機：device-221.md の No. 18〜21（購入、AR、リアル表示、ファイルを選ぶ）。新しい部品での購入・AR・リアル表示は、実機ではまだ一度も動かしていない。
