# AR の画面を Filament で描く（feature/ar-filament、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/ar-filament（integration/2.0.1-codex f849406 から）。
指示役から 12-13 11:06（オーナーの決定 D-026、D-027）。integration、release、main には入れていない。

## 依頼

1. Filament を 2.1.0 の AR に入れる（PoC-5 を製品に）。SH-M26 の FPS と見た目は、リリース版の確認（D-017）で測る。
2. 今の描き方（OpenGL ES 2.0）に戻せる切り替えと、FPS の表示を付ける。結果が悪ければ、今の描き方を既定に戻して出す。
3. 使っている方式を「使っている技術」の一覧と画面の隅に出す（D-021）。AR は当面 OpenGL ES（D-027）。
4. 10 言語、ライセンス、デバイス保護 ON、20 万桁、既存の機能を保つ。

## 作ったもの

| 場所 | 中身 |
|---|---|
| app/src/…/Backdrop.java（新しい） | AR の画面の後ろの絵を描くものの約束（ARCore と Filament の型を使わない）。ArMeasureActivity と MainActivity から使う |
| app/src-filament/…/FilamentBackdrop.java（新しい） | PoC-5 の描き方：メインスレッドの EGL の文脈（ES 3、pbuffer）を Filament と分け合い、ARCore のカメラのテクスチャ（GL_TEXTURE_EXTERNAL_OES）を Filament に取り込んで（importTexture、SAMPLER_EXTERNAL）、全画面の四角に貼る。Choreographer で毎コマ。ARCore の型は使わない（角の uv は ArMeasureActivity が渡す） |
| app/filament/camera.mat と app/assets/filament/camera.filamat | カメラの絵の素材（unlit、samplerExternal、深度なし）。matc（Filament 1.81.2、素材の版 81）で -p mobile -a opengl にコンパイルしたもの（20,244 バイト。PoC-5 と同じ中身） |
| ArMeasureActivity | 設定の draw（"filament" か "gles"）と fps を読む。Filament で始められれば Filament、だめなら（この版に入っていない、始められない）今の GLSurfaceView（OpenGL ES 2.0）。測り方（ARCore のフレーム、当たり判定、点と線）は両方で同じ（コミット 0412a5c で step と measure に分けた）。右上の表示は「ARCore · Filament 1.81.2 · OpenGL ES」か「ARCore · OpenGL ES 2.0」、タップで説明（tech_more_fil か tech_more）。FPS の設定がオンなら、その表示を 1 秒ごとに「… · 30 fps (30) · 4.2 ms」（描いた数、かっこの中はカメラの新しい絵の数、1 コマの仕事の時間）。結果・エラー・✕・戻るの時に、何で描いたか（drawn）をページに返す |
| MainActivity.techInfo() | filament（この版に Filament が入っているか：FilamentBackdrop のクラスがあるか） |
| 設定（詳しい設定の「表示」） | 「AR 計測：カメラの絵を Filament で描く」（初めはオン。オフで 2.0.1 までと同じ OpenGL ES 2.0）と「AR 計測：1 秒あたりのコマ数（FPS）を出す」（初めはオフ）。S.ar_filament、S.ar_fps |
| ar.js | 開始の時、AR の画面に draw と fps と tech_more_fil の文を渡す。返ってきた drawn を app.js に知らせる |
| tech.js（使っている技術） | AR 計測の行の版：「ARCore · Google Play Services for AR … · Filament 1.81.2 · OpenGL ES」（Filament の入った版で設定がオンの時）か「… · OpenGL ES 2.0」。設定でオフの時は理由に「設定（「AR 計測：カメラの絵を Filament で描く」）で Filament を切ってあります」。このセッションで AR の画面を開いた後は「最後の AR の画面は Filament 1.81.2 · OpenGL ES で描きました」 |
| 10 言語 | 新しい文 7 つを i18n-de・es・fr・id・it・ko・pt-BR・zh-TW.js に足した（日本語は app.js、ar.js、tech.js、ArMeasureActivity の中） |
| ビルド | build-common.sh：FILAMENT_AAR（filament-android-1.81.2.aar、sha256 を確かめる）。あれば app/src-filament を Filament のクラスと一緒にコンパイルし、libfilament-jni.so（arm64-v8a）を入れる。なければ今と同じ（AR は OpenGL ES 2.0）。build-apk.sh、build-aab.sh も同じ。app/build.gradle：src-filament と com.google.android.filament:filament-android:1.81.2（POM が求める kotlin-stdlib は除いた。下）。proguard-rules.pro：FilamentBackdrop を残す（名前で読むため） |
| ライセンス | make-licenses.py と licenses.js に Filament（Apache-2.0）と、その .so に入っているもの（Abseil、Perfetto、robin-map、SMOL-V、Vulkan Memory Allocator、Zstandard、meshoptimizer、MikkTSpace、SPIRV-Headers）。文は third_party/filament-1.81.2-licenses/（Filament のソース v1.81.2 から写した。README.md に出どころ） |

- 新しいライブラリは Filament だけ（オーナーが承認した D-014）。filament-utils（Kotlin）、gltfio、SceneView は入れていない。
- Filament の POM は kotlin-stdlib 2.4.0 を求めるが、classes.jar の 264 個のクラスのどれも kotlin/ を参照していない（確かめた）。
  課金なしの Gradle の版に Kotlin が入らないよう除いた。課金ありの版は、今までどおり Play のライブラリから Kotlin 2.4.21 が入る。
- 設定は「詳しい設定」に置いた（ふだん触らない。オーナーが SH-M26 で比べる時に使う）。リリースで悪ければ、DEFAULTS の ar_filament を
  false にすれば今の描き方が既定に戻る（1 行）。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac prod）

| 試験 | 前（f849406） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-arfil210.js（新しい。AF01〜AF05 と、ページのエラーがないこと） | 1/6（ページのエラーがないことだけ。設定の行がなく、AR の画面に draw・fps を渡さず、一覧は OpenGL ES 2.0 だけ） | 6/6（2 回流して 2 回とも） |
| tests/ui/test-ar200.js（AR の道具。AR02 は ArMeasureActivity の DEFAULTS の文がすべて渡ること：tech_more_fil を含む） | — | 8/8 |
| tests/ui/test-tech210.js（使っている技術） | — | 10/10 |
| tests/ui/test-i18nsplit200.js（10 言語の文が 2 つのファイルに漏れなく、重ならずにある） | — | 4/4 |
| tests/ar/ArGeomTest.java（測り方の計算。ArGeom.java は変えていない） | — | 7/7 |
| tests/ui：test-sharemark122、test-prog122、test-lang122、test-boot200（詳しい設定の行、10 言語、起動） | — | 12/12、12/12、30/30、7/7 |
| build-apk.sh（デバッグ）：ARCore と Filament | — | 通る。25,142,686 バイト。javac の警告 14（Filament の androidx.annotation の RestrictTo。PoC-5 と同じ） |
| build-apk.sh：ARCore だけ／どちらもなし | — | 通る。23,749,968／23,553,054 バイト（assets/filament/camera.filamat 20 KB は、どちらの時も入る） |
| build-aab.sh（ARCore と Filament、この作業の場で作った使い捨ての鍵で署名。アップロード用の鍵は使っていない） | — | 通る。base/lib/arm64-v8a/libfilament-jni.so と base/assets/filament/camera.filamat が入る。作った AAB は out/ から作業の場の一時フォルダに移した（アップロードしないこと） |
| Gradle（AGP 9.5.3）の assembleRelease（R8） | 23,749,548 バイト | 25,055,355 バイト（+1,305,807、+5.5 %）。Filament は Maven Central から取れた |
| 同じ、課金あり（-Pqcalc.billing=true、Play で配る版） | 24,325,320 バイト | 25,626,086 バイト（+1,300,766、+5.3 %）。FilamentBackdrop は R8 の後も残る。警告は前と同じ（AndroidManifest の 1 件） |

- 増えた分の中身（課金なしのリリース版、かっこは APK の中で圧縮した大きさ）：lib/arm64-v8a/libfilament-jni.so 2,916,344（1,269,700）、
  classes.dex +28,096（+12,969）、licenses.js +37,103（+8,297）、camera.filamat 20,244（6,437）、10 言語の文と app.js・ar.js・tech.js 少し、
  androidx.annotation 1.10.0 の LICENSE.txt（ARCore の 1.3.0 が 1.10.0 になったため。中身は注釈だけで、R8 が消す）。
- リリース版の dex に Kotlin のクラスはない（前も後も 0）。
- 精度の回帰試験（tests/phase4/precision.sh）は流していない：エンジン、数値、計算の表示に触れていないため（設定の 2 行、AR の画面、使っている技術の行だけ）。
- 写真（作業記録 WORK-IN-PROGRESS.md の UI 改良の記録 29）：ui-review/af-before-settings-360-ja.png → af-after-settings-360-ja.png、
  af-before-settings-320-de-dark.png → af-after-settings-320-de-dark.png、af-before-settings-640-en.png → af-after-settings-640-en.png、
  af-before-list-*.png → af-after-list-*.png（360-ja、320-de-dark、640-en）。端末の値は試験が SH-M26 のつもりで渡したもの（実機の値ではない）。

## 未実施

- 実機（SH-M26）：Filament で描いた AR の画面の FPS と見た目、FPS の表示、切り替えで OpenGL ES 2.0 に戻ること、測った値が同じこと（D-017：2.1.0 のリリース版で 1 回）。この作業の場には端末も GPU もない。
- 全体試験（D-011、D-013：最後に 1 回）。

## リリースの確認（D-017）でオーナーと見ること

1. AR の画面の右上が「ARCore · Filament 1.81.2 · OpenGL ES」になっていること（ならなければ、Filament を始められていない）。
2. 設定 › 詳しい設定 ›「AR 計測：1 秒あたりのコマ数（FPS）を出す」をオンにして、距離・床・箱を測る：右上の「… fps (…) · … ms」。
   かっこの中（カメラの絵の数）と同じくらい描けていれば足りている。
3. 「AR 計測：カメラの絵を Filament で描く」をオフにして同じことをする（OpenGL ES 2.0、2.0.1 まで）。FPS と見た目を比べる。
4. 測った値が両方で同じくらいであること（測り方の計算は同じ）。
5. 悪ければ、app.js の DEFAULTS の ar_filament を false にして出す（D-026）。設定はそのまま残り、オンにすれば Filament で描ける。

## コミット

| コミット | 内容 |
|---|---|
| 0412a5c | AR の画面の 1 コマの仕事を step と measure に分けた（コードの移動だけ。spike/ar-filament 07b4128 と同じ） |
| f42d23d | Filament で描く：Backdrop、FilamentBackdrop、素材、ArMeasureActivity、ビルド（build-common・build-apk・build-aab、build.gradle、proguard） |
| 109b167 | ライセンス：make-licenses.py、licenses.js、third_party/filament-1.81.2-licenses/ |
| 0e41ec3 | 設定の 2 行、ar.js、tech.js、MainActivity.techInfo の filament |
| 41b72d9 | 10 言語の文 |
| f1ce959 | tests/ui/test-arfil210.js |
| ccffc18（と、この表を埋めたコミット） | この記録と、作業記録の UI 改良の記録 29、ui-review の写真 |

## 次

- feature/filament-viewer（リアルな 3D 表示、D-027：Vulkan、だめなら OpenGL ES）をこのブランチの上に作る。
- その後 feature/cas-rules（12-13 12:05 の指示）。

担当解除：この作業の担当を外す（レビュー待ち）。
