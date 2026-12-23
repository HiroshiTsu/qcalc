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

## 残り（Android SDK と JDK 27 のある環境で。QCalc実装 か QCalc実装8）

1. `gradle bundleRelease assembleDebug -Pqcalc.billing=true` と、課金なしの assembleDebug。JavaVersion.VERSION_27 が AGP 9.5.3 で通るか（通らなければ、通る一番新しい版にして、ここに理由を書く）。
2. 新しい警告、R8 の後の大きさ（2.2.0 の AAB と並べる）、`dependencies.pb` の版、マニフェストの合わせ（権限・targetSdk・queries）。
3. build-apk.sh（ARCORE_AAR・FILAMENT_AAR・GLTFIO_AAR・R8_JAR つき）。
4. 実機：device-221.md の No. 18〜21 を足した（購入、AR、リアル表示、ファイルを選ぶ）。

流していない：上の全部、実機。
