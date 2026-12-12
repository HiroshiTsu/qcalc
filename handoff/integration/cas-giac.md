# Giac をアプリに入れる（feature/cas-giac、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/cas-giac（integration/2.0.1-codex 6eeeee8 から）。
指示役の依頼（12-13 02:47、3.）とオーナーの決定 D-018〜D-020、D-021（使っている技術）。integration、release、main には入れていない。

## 先にマージしてあるもの

Giac の道筋がその上に作られているので、このブランチに次をマージした（merge commit）。integration には、この順に入れる想定。

| ブランチ | 理由 |
|---|---|
| fix/definite-integral | 上限が ∞ の定積分の「+ C」を「求められない」と分かるようにする（Giac に頼む判断に使う） |
| fix/unknown-function | 関数でない名前の答えを出さない（Giac の関数名だけは別扱いにした） |
| fix/ans-later | ＝の答えを行にしない時の ans（Giac も答えない時に使う） |
| fix/mathview-reading | 数式の表示（Giac の答えの表示にも効く） |
| feature/tech-status | 「使っている技術」に Giac の行を足すため |

## 作ったもの

| 場所 | 中身 |
|---|---|
| third_party/giac-geogebra-0e1782df.tar.xz | Giac のソース（github.com/geogebra/giac のコミット 0e1782df の src/giac と README を git archive で固めたもの、2.4 MB）。SHA256SUMS と README（英語・日本語）に足した |
| build-giac.sh | 製品用：ソースは third_party から（SHA256SUMS で確かめる）、GMP・MPFR はエンジンと同じもの、zig 0.17.1、-Os、`--install` で app/jniLibs へ。Giac の version() は「geogebra-0e1782df」（GeoGebra の写しとそのコミット）。AGPL の k_csdk.c は入れない |
| bridge/giac-engine.cc | PoC のまま（1 行ずつの JSON、作業スレッド、時間切れで ctrl_c、2 秒止まらなければ restart）。init の答えを「Giac (geogebra/giac 0e1782df)」に |
| app/jniLibs/arm64-v8a/libgiacengine.so | build-giac.sh aarch64 で作ったもの：12,931,368 バイト、SHA-256 e3e0a16870ffff1055c60cebf3aa32b18ac3c7c915c00ad1b76e6e55c7607052 |
| GiacEngine.java（新しい） | Engine と同じ形で別のプロセスを動かす：1 度に 1 つの頼み、締め切り（頼みの時間 + 8 秒）、restart や終わった時は次の頼みで起動し直す。最初に頼まれた時に起動する（アプリの起動では起動しない） |
| MainActivity | QalcNative.giacSend（答えは QalcBridge.receiveGiac）、giacCancel、giacPresent |
| engine-bridge.js | Bridge.giac(cmd, params)（"g1" などの id）、receiveGiac、giacPresent、giacCancel。Giac がない時（ブラウザ、Giac のない版）はすぐ { ok:false, code:"absent" } |
| cas.js（新しい。初めて Giac に頼む時に読み込む） | エンジンの形の式を Giac の形に（引数の順、log → ln・logb、gamma → Gamma、√・π・∞・× など）。単位かもしれない 2 文字以上の名前、単位、#n、定義、to、°、% があれば頼まない。Giac の答えをエンジンの形に（列は [ ]、∞、名前の言い換え）。x・y・z 以外の文字は 's' のように引用して、エンジンが単位（秒、トン）と読まないようにする |
| app.js | 下の「動き」。＝ の直後に入力欄に残る答えの下と、履歴の行の下に小さく「Giac で計算」（.kept-cas、.h-cas）。#n で桁を増やして計算し直す時は、Giac の答えのエンジンの形を使う。「このアプリについて」に Giac（GPL v3）の 1 行。「使っている技術」に記号計算の行 |
| make-licenses.py、licenses.js | Giac（GPL v3 以降、ソースの場所の説明つき）と、Giac の中の TinyMT（BSD 3 条項）の全文 |
| tests/server（dev_server.py、dev.js） | DEV_GIAC で Giac を動かす（タブごとに 1 つ）：POST __dev/giac、GET __dev/giac（あるか）、POST __dev/giac-cancel。QalcDev.giacSend など |
| 10 言語 | 新しい文 11 個を 8 言語に（日本語は app.js と tech.js の中） |

## 動き（D-018〜D-020）

| 種類 | どの式 | どうするか |
|---|---|---|
| only | eigenvalues、eigenvectors、laplace、ilaplace（invlaplace）、partfrac | エンジンに頼まず Giac に（エンジンは名前を単位と読むため） |
| first | 上限か下限が ±∞ の定積分、上限が文字か ∞ の和 | エンジンの後に Giac。両方に答えがあれば、エンジンで数値を比べる（10⁻¹⁰ の相対誤差）。同じで、エンジンの答えが厳密なら、エンジンの答えをそのまま出す（前と同じ表示、「Giac で計算」なし。エンジンの答えが数値の近似だけなら Giac の答え）。違えば、元の式のエンジンの数値で確かめ、合う方だけ出す。どちらも合わなければ「2 つの計算エンジンの答えが違いました」 |
| fallback | integrate、limit、sum、product、solve、dsolve | エンジンが求められない時（undoneMessage、または関数が答えに残る）だけ Giac。定積分は、エンジンの数値（approx）があれば Giac の答えと比べる。dsolve はエンジンが解けない 2 階以上の微分方程式（D-018）：dsolve(diff(y, x, 2) = −y) を Giac の desolve(diff(y(x),x,2)=-y(x),x,y) に。y(0) の値（dsolve(…, 1)）も渡す。Giac の定数 c_0、c_1 … は C₁、C₂ …（順に番号を付け直す）。1 階はエンジンのまま |

- Giac の答えはエンジンで計算する（＝の計算として保存：行の答えも ans もエンジンのもの、今の設定と桁で、数は文字列のまま。20 万桁まで）。
- エンジンが小数だけで出す時（π/2 は「自動」で ≈ 1.57…）は、エンジンの厳密な形を前に付ける（π / 2 ≈ 1.5707963…）。
- 文字の入った答え（1/(s² + 1)、e^(−t)）は厳密な形のまま（「自動」でも e を 0.3678… にしない）。
- 不定積分の答えには、エンジンと同じく「+ C」を付ける。
- Giac も答えない時：「極限はありません」（bounded_function）、「解は見つかりませんでした」、「Giac でも制限時間を過ぎました」、または前からのエンジンの文。行は作らず、ans は一番新しい行のものに戻す（ansAgain）。
- 1 ÷ 0 はエンジンのまま「0 では割れません」（D-020）。極限の答えの ∞ は Giac の +infinity を ∞ にする。
- プレビュー：Giac に頼む式では、エンジンの答えの代わりに「＝ で Giac（記号計算）を使って計算します」。
- 無限の和（sum(…, ∞)）：Giac がある時は、今までの「無限の和は計算できません」で止めず、Giac に頼む。

## 試験（PC、試験用サーバー tests/server。エンジンは engine-x86-ar（arm64 の a0dcbfc6 と同じソースの PC 用のビルド）、Giac は build-giac.sh x86_64 で作った PC 用のビルド（SHA-256 024fcbf606ae49a0…）を DEV_GIAC で）

| 試験 | 結果 |
|---|---|
| tests/ui/test-giac210.js（新しい。GC01〜GC15 と、ページのエラーがないこと） | 16 項目すべて通る（GC15 を足した後に、defint210 7、unknownfn210 7、input200 10 も流し直して、すべて通る） |
| 関係する UI 試験（Giac のある試験用サーバーで） | tech210 10、input200 10、entry200 5、latex200 4、latex122 10、steps122 13、news200 14、prec200 7、natdef122 14、rpn200 8、sharemark122 12：すべて通る。defint210 7、unknownfn210 7：Giac をページから隠すようにした後、すべて通る（下の説明） |
| ans まわりの試験と 10 言語の試験（Giac のある試験用サーバーで） | ansprec201 15、state201 6、ansinput201 8、boot200 7、reload200 6、i18nsplit200 4、lang122 30：すべて通る |
| 91 問（spike/cas-giac の tests/cas-giac/compare.py と problems.py、製品と同じ作り方の Giac x86_64 で） | Giac 89 正しい、0 誤り、2 解けない（PoC と同じ）。libqalculate 72、3 誤り、10 解けない、6 頼めない。結果：handoff/integration/cas-giac/problems-prod.json |
| tests/refcheck（アプリの画面で 700 例、app-shown.js と refcheck.py shown、Giac のある試験用サーバーで） | 判定は前と同じ 695 正しい、1 誤り（F23）、4 値なし（F07、F08、H18、H19）。判定はエンジンが最初に返した答えで見るため、変わらない。画面に出る答えは、700 例のうち 698 例が fix/mathview-reading の時（scratchpad の shown-before）と同じ（文字と KaTeX の TeX）。違う 2 例はどちらも直った：F08 ∫₀¹⁰ sin x / x は「積分は求められませんでした」→ Si(10) ≈ 1.658 347 594 218 87、F23 ∫₀^∞ 1/(x⁴ + 1) はエンジンの誤った式（x の入った式）→ π / (2 × √2) ≈ 1.110 720 734 539 59。どちらも「Giac で計算」付きで、refcheck の画面の層は mpmath と合う（ok）。190 秒 |
| APK（build-apk.sh、デバッグの鍵） | 21,401,074 バイト（feature/tech-status の 14,826,859 から +6,574,215）。lib/arm64-v8a/libgiacengine.so 12,931,368 バイト（圧縮 6,555,917）。apksigner で署名を確認。権限は INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA の 4 つで、新しいものなし（AndroidManifest.xml は 6eeeee8 から変えていない）。D-019 の見込み（約 6.3 MB 増）に対して、実際は約 6.6 MB 増。1 回目のビルドでは Giac が入っていなかった（下の説明） |
| AAB（build-aab.sh、この試験だけのために作った捨てる鍵で。製品の鍵は使っていない） | 21,413,559 バイト。base/lib/arm64-v8a/libgiacengine.so あり。bundletool validate を通る。dump config：uncompressNativeLibraries は有効でない。build-apks（arm64-v8a、ja、Android 16）の base-master.apk に libgiacengine.so があり、extractNativeLibs=true。AAB は scratchpad に移した（out/ には残していない） |

- 700 例の 1 回目では、エンジンも正しく答えていた ∞ の定積分 3 例（F03 √π、F12 6、F24 1/2 = 0.5）が Giac の答えになり、F24 は「0.5」だけになった（分数の形が消えた）。エンジンの厳密な答えが Giac の答えと同じ時は、エンジンの答えのまま出すように直した（bd7624e、GC14）。2 回目で 3 例は前と同じになった。
- APK と AAB の作り方を直した（65837df）：build-apk.sh と build-aab.sh は lib/ にエンジン（libqalcengine.so）を名前で入れていて、app/jniLibs に置いた libgiacengine.so が入らなかった（1 回目の APK は 14,847,398 バイトで Giac なし。アプリでは「記号計算：使えない」になるところだった）。build-common.sh に GIAC を足し、ないとビルドを止める（NO_GIAC=1 で Giac なしのビルド）。app/build.gradle も libgiacengine.so を strip しない。
- 「使っている技術」の Giac の版は、日本語では「Giac（GeoGebra の写し、コミット 0e1782df）」（licenses.js の version_ja。GC11）。
- 試験の期待値は変えていない。test-defint210（DI01〜DI03）と test-unknownfn210（UF01）は、Giac のある試験用サーバーでは Giac が正しい答え（π/2、π/(2√2)、[1 3]）を出すので落ちた（4 通る／3 落ちる、6／1）。この 2 本は Giac がない時のエンジンの道を確かめるものなので、GC10 と同じやり方でページから Giac を隠すようにした。Giac がある時の同じ式は GC01〜GC03 と、新しい GC13（変数を 2 番目に書いた ∫₀^∞ sin x / x）。
- GC09：QCalc Pro の 20 万桁で、∫₀^∞ sin x / x（Giac → π/2 → エンジン）の 20 万桁が、エンジンで計算した π/2 と全部同じ。
- tests/phase4/precision.sh は流していない：エンジン（libqalcengine.so）は変えていない。Giac の答えの数値はエンジンが計算する（GC09）。

## 未実施

- 実機（SH-M26、デバイス保護 ON）：Giac の起動、時間、メモリ、落ちないこと（D-017：2.1.0 の版で）。
- 全体試験（D-011：最後に 1 回）。
- 製品の鍵での AAB（リリースの時。ここでは捨てる鍵で作り方だけを確かめた）。
- tests/phase4/precision.sh（エンジンを変えていないため。上の GC09 を参照）。
- 行を編集した時（その場での編集）と、計算メモ・道具からの計算は、今までどおりエンジンだけ（Giac には頼まない）。

## 残課題

- Giac の答えに x・y・z 以外の文字があると、エンジンの表示は 's' のように引用符つきになる（単位と区別するため）。微分方程式の定数も「cos(x) × "C₁" + sin(x) × "C₂"」と引用符つき（エンジンが自分で解く 1 階の答えの C は引用符なし）。
- 2 階の微分方程式の初期条件は y(0) だけ（dsolve の 2 つ目の引数）。y′(0) を渡す書き方はない（エンジンの dsolve の形に合わせた）。
- 固有値の並びは、ただの数の時だけ小さい順にしている（√ などを含む時は Giac の順）。
- Giac が数値の近似だけを返す時（integrate(x^x, 0, 1) の「∫ ~= …」）は、答えにしていない。
- 「使っている技術」の Giac の版の言葉（GeoGebra mirror, commit）は、日本語のほかは英語のまま（ライセンスの一覧と同じ。ドイツ語などの訳は licenses.js にない）。

## コミット

| コミット | 内容 |
|---|---|
| 7bc4e99 | third_party の Giac のソース |
| 9aeb507 | build-giac.sh と bridge/giac-engine.cc（製品用） |
| 9cc163a | libgiacengine.so（arm64） |
| 2fb9e1d | GiacEngine.java、MainActivity |
| d7199e9 | ページと試験用サーバーの Giac への橋 |
| d4d6102 | ページが Giac に頼む（cas.js、app.js） |
| f44b2e8〜1ceb274 | fix の 4 本と feature/tech-status のマージ |
| f639414 | Giac の答えの表示（厳密な形、文字の入った答え、固有値の順）と、答えを出さない時の ans |
| d344bc1 | 使っている技術に記号計算（Giac）の行 |
| de66073 | Giac のライセンス（make-licenses.py、licenses.js）と「このアプリについて」のソースの案内 |
| c13ed36 | Giac の文を 10 言語に |
| 008ab27、6344e47 | 試験（test-giac210、fix の 2 本の Giac を隠す、GC13） |
| 4e52cc8 | ＝ の直後に入力欄の答えの下にも「Giac で計算」 |
| bd7624e | エンジンの厳密な答えが Giac と同じ時はエンジンの答えのまま（GC14） |
| 65837df | APK と AAB に libgiacengine.so を入れる |
| 0a858ba | 使っている技術の Giac の版を日本語に（GC11。試験：giac210 15/15、tech210 10/10） |
| 6b24eab、bfebadb | 2 階の微分方程式を Giac に（D-018、GC15） |
| a5b4ffa、（この後） | UI の写真（ui-review/cg-*）、91 問の結果、この記録 |

担当解除：この作業の担当を外す（レビュー待ち）。
