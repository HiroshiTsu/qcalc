# fix/words-260：不自然な文を自然に

担当：QCalc実装7。元：feature/next-260（21161edad）。頼み：handoff/next-260/PLAN.md の「QCalc実装7」。意味・計算・保存の形は変えていない。正規表現の「組み立てる」画面の文は除いた。

## 探し方

- 日本語のアプリの文：ひらがなを含む文を全部抜き出し、短い名前と、決まった形の短い文（「〜を入れてください」など）を除いて読んだ。「学ぶ」の本文、単位・関数の一覧、説明書は、型（〜がない・〜になります・「もう」・「あなた」・「で。」「から。」で切れる文など）で探した。
- ほかの 9 言語：約 8,000 文ずつを全部は読んでいない。「QCalc・端末・WebView が〜を持っていない」の直訳を型で探し、日本語で直した文の訳を並べて見た。訳はほとんど自然で、直したのは同じ数文だけ。
- 一番多かった型は、対応していない事を「〜がない」と言う物（言語、WebGPU、WebAssembly、Vulkan）。

## 1. この枝で直した文（前と後）

### 日本語（12）

| ファイル | 前 | 後 |
|---|---|---|
| 0580-boot.js | 端末の言語に QCalc がないときは英語になります | 端末の言語に QCalc が対応していないときは、英語で表示します |
| 0160-examples.js | スマホの言語に QCalc が対応していないときは英語になります。 | スマホの言語に QCalc が対応していないときは、英語で表示します。 |
| ja.txt | 0⁰ は決まった値がありません。 | 0⁰ の値は決まっていません。 |
| ja.txt | [[この行の文字の大きさ]] で。 | [[この行の文字の大きさ]] で変えます。 |
| ja.txt | 「!!」は階乗を 2 回ではありません | 「!!」は、階乗を 2 回するという意味ではありません |
| ja.txt | その端末で本当のミリになります | その端末で実際の mm の長さになります |
| ja.txt | [[答えの単位を確かめる]] で切れます。 | [[答えの単位を確かめる]] でオフにできます。 |
| ja.txt | 補集合は書いた集合の和の中でとります。 | 補集合は、書いた集合すべての和集合の中で考えます。 |
| ja.txt | のベルマン–フォード法で。 | のベルマン–フォード法で計算します。 |
| ja.txt | (0, 0) は (−1, 2) に。 | (0, 0) は (−1, 2) に移ります。 |
| ja.txt | - 明るさ、模様のある面、0.5〜3 m くらいの距離が助けになります。 | - 明るい場所で、模様のある面に向け、0.5〜3 m くらい離れると測りやすくなります。 |
| ja.txt | あなたの答えはエンジンが判定します | 入れた答えはエンジンが判定します |

### 英語（2）

| ファイル | 前 | 後 |
|---|---|---|
| 0580-boot.js | If QCalc does not have the language of the device, it is shown in English | If QCalc does not support the language of your device, it is shown in English |
| 0160-examples.js | when QCalc does not have that language, it is in English. | if QCalc does not support that language, it is shown in English. |

### ドイツ語（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-de.js | Wenn QCalc die Sprache des Geräts nicht hat, ist es auf Englisch | Wenn QCalc die Sprache des Geräts nicht unterstützt, erscheint es auf Englisch |
| i18n-de.js | hat QCalc diese Sprache nicht, erscheint es auf Englisch | unterstützt QCalc diese Sprache nicht, erscheint es auf Englisch |
| i18n-de.js | Dieses WebView hat kein WebGPU | Dieses WebView unterstützt kein WebGPU |
| i18n-de.js | Dieses WebView hat kein WebAssembly | Dieses WebView unterstützt kein WebAssembly |
| i18n-de.js | Dieses Gerät hat kein Vulkan 1.1 oder neuer: mit OpenGL ES gezeichnet | Dieses Gerät unterstützt Vulkan 1.1 oder neuer nicht: mit OpenGL ES gezeichnet |
| i18n-de.js | Der GPU-Adapter konnte nicht abgefragt werden | Es konnte kein GPU-Adapter abgerufen werden |
| i18n-de.js | WebGPU ist vorhanden, aber es wird kein GPU-Adapter bereitgestellt | WebGPU wird unterstützt, aber es wurde kein GPU-Adapter gefunden |
| i18n-de-tools.js | Die Kamera wurde nicht erlaubt, daher kann AR nicht messen. | Der Zugriff auf die Kamera wurde nicht erlaubt, daher kann AR nicht messen. |
| i18n-de-tools.js | Die Kamera ist für QCalc nicht erlaubt. Um mit AR zu messen, die Kamera in den App-Einstellungen erlauben | QCalc darf die Kamera nicht verwenden. Um mit AR zu messen, die Kamera in den App-Einstellungen erlauben |

### スペイン語（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-es.js | Si QCalc no tiene el idioma del dispositivo, se muestra en inglés | Si QCalc no está disponible en el idioma del dispositivo, se muestra en inglés |
| i18n-es.js | si QCalc no tiene ese idioma, se muestra en inglés | si QCalc no está disponible en ese idioma, se muestra en inglés |
| i18n-es.js | Este WebView no tiene WebGPU | Este WebView no es compatible con WebGPU |
| i18n-es.js | Este WebView no tiene WebAssembly | Este WebView no es compatible con WebAssembly |
| i18n-es.js | Este dispositivo no tiene Vulkan 1.1 o posterior: se dibuja | Este dispositivo no es compatible con Vulkan 1.1 o posterior: se dibuja |
| i18n-es.js | No se pudo pedir el adaptador de GPU | No se pudo obtener un adaptador de GPU |
| i18n-es.js | WebGPU está, pero no se obtiene ningún adaptador de GPU | WebGPU está disponible, pero no se encontró ningún adaptador de GPU |
| i18n-es-tools.js | No se permitió la cámara, así que | No se concedió el permiso de la cámara, así que |
| i18n-es-tools.js | QCalc no tiene permiso para la cámara. | QCalc no tiene permiso para usar la cámara. |

### フランス語（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-fr.js | Si QCalc n’a pas la langue de l’appareil, il s’affiche en anglais | Si QCalc n’est pas disponible dans la langue de l’appareil, il s’affiche en anglais |
| i18n-fr.js | si QCalc n’a pas cette langue, il s’affiche en anglais | si QCalc n’est pas disponible dans cette langue, il s’affiche en anglais |
| i18n-fr.js | Ce WebView n’a pas WebGPU | Ce WebView ne prend pas en charge WebGPU |
| i18n-fr.js | Ce WebView n’a pas WebAssembly | Ce WebView ne prend pas en charge WebAssembly |
| i18n-fr.js | Cet appareil n’a pas Vulkan 1.1 ou plus : dessinée | Cet appareil ne prend pas en charge Vulkan 1.1 ou plus : dessinée |
| i18n-fr.js | L’adaptateur GPU n’a pas pu être demandé | Impossible d’obtenir un adaptateur GPU |
| i18n-fr.js | WebGPU est présent, mais aucun adaptateur GPU n’est fourni | WebGPU est disponible, mais aucun adaptateur GPU n’a été trouvé |
| i18n-fr-tools.js | La caméra n’a pas été autorisée : l’AR ne peut pas mesurer. | L’accès à la caméra n’a pas été autorisé : l’AR ne peut pas mesurer. |
| i18n-fr-tools.js | La caméra n’est pas autorisée pour QCalc. Pour mesurer en AR, autorisez-la dans | QCalc n’est pas autorisé à utiliser la caméra. Pour mesurer en AR, autorisez-la dans |

### イタリア語（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-it.js | Quando QCalc non ha la lingua del dispositivo, è in inglese | Se QCalc non è disponibile nella lingua del dispositivo, viene mostrato in inglese |
| i18n-it.js | quando QCalc non ha quella lingua, appare in inglese | se QCalc non è disponibile in quella lingua, viene mostrato in inglese |
| i18n-it.js | Questo WebView non ha WebGPU | Questo WebView non supporta WebGPU |
| i18n-it.js | Questo WebView non ha WebAssembly | Questo WebView non supporta WebAssembly |
| i18n-it.js | Questo dispositivo non ha Vulkan 1.1 o successivo: disegnata | Questo dispositivo non supporta Vulkan 1.1 o successivo: disegnata |
| i18n-it.js | Non è stato possibile richiedere l’adattatore GPU | Non è stato possibile ottenere un adattatore GPU |
| i18n-it.js | WebGPU c’è, ma non viene fornito alcun adattatore GPU | WebGPU è disponibile, ma non è stato trovato alcun adattatore GPU |
| i18n-it-tools.js | La fotocamera non è stata consentita, quindi | L’accesso alla fotocamera non è stato consentito, quindi |
| i18n-it-tools.js | La fotocamera non è consentita per QCalc. Per misurare in AR, consentila | QCalc non ha il permesso di usare la fotocamera. Per misurare in AR, consentila |

### ポルトガル語（ブラジル）（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-pt-BR.js | Quando o QCalc não tem o idioma do aparelho, fica em inglês | Se o QCalc não estiver disponível no idioma do aparelho, ele aparece em inglês |
| i18n-pt-BR.js | quando o QCalc não tem esse idioma, fica em inglês | se o QCalc não estiver disponível nesse idioma, ele aparece em inglês |
| i18n-pt-BR.js | Este WebView não tem WebGPU | Este WebView não é compatível com WebGPU |
| i18n-pt-BR.js | Este WebView não tem WebAssembly | Este WebView não é compatível com WebAssembly |
| i18n-pt-BR.js | Este aparelho não tem Vulkan 1.1 ou posterior: desenhada | Este aparelho não é compatível com Vulkan 1.1 ou posterior: desenhada |
| i18n-pt-BR.js | Não foi possível pedir o adaptador de GPU | Não foi possível obter um adaptador de GPU |
| i18n-pt-BR.js | O WebGPU existe, mas nenhum adaptador de GPU é fornecido | O WebGPU está disponível, mas nenhum adaptador de GPU foi encontrado |
| i18n-pt-BR-tools.js | A câmera não foi permitida, então | O acesso à câmera não foi permitido, então |
| i18n-pt-BR-tools.js | A câmera não está permitida para o QCalc. Para medir com AR, permita a câmera | O QCalc não tem permissão para usar a câmera. Para medir com AR, permita a câmera |

### インドネシア語（9）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-id.js | Bila QCalc tidak punya bahasa perangkat, QCalc tampil dalam bahasa Inggris | Bila QCalc belum mendukung bahasa perangkat, QCalc tampil dalam bahasa Inggris |
| i18n-id.js | bila QCalc tidak punya bahasa itu, QCalc tampil dalam bahasa Inggris | bila QCalc belum mendukung bahasa itu, QCalc tampil dalam bahasa Inggris |
| i18n-id.js | WebView ini tidak memiliki WebGPU | WebView ini tidak mendukung WebGPU |
| i18n-id.js | WebView ini tidak memiliki WebAssembly | WebView ini tidak mendukung WebAssembly |
| i18n-id.js | Perangkat ini tidak punya Vulkan 1.1 atau lebih baru: digambar | Perangkat ini tidak mendukung Vulkan 1.1 atau lebih baru: digambar |
| i18n-id.js | Adaptor GPU tidak dapat diminta | Adaptor GPU tidak dapat diperoleh |
| i18n-id.js | WebGPU ada, tetapi tidak ada adaptor GPU yang diberikan | WebGPU tersedia, tetapi adaptor GPU tidak ditemukan |
| i18n-id-tools.js | Kamera tidak diizinkan, jadi | Akses kamera tidak diizinkan, jadi |
| i18n-id-tools.js | Kamera tidak diizinkan untuk QCalc. Untuk | QCalc tidak memiliki izin kamera. Untuk |

### 韓国語（10）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-ko.js | 기기의 언어가 QCalc에 없으면 영어로 표시됩니다 | QCalc가 기기의 언어를 지원하지 않으면 영어로 표시됩니다 |
| i18n-ko.js | 그 언어가 QCalc에 없으면 영어로 표시됩니다 | QCalc가 그 언어를 지원하지 않으면 영어로 표시됩니다 |
| i18n-ko.js | 이 WebView에는 WebGPU가 없습니다 | 이 WebView는 WebGPU를 지원하지 않습니다 |
| i18n-ko.js | 이 WebView에는 WebAssembly가 없습니다 | 이 WebView는 WebAssembly를 지원하지 않습니다 |
| i18n-ko.js | 이 기기에는 Vulkan 1.1 이상이 없어 OpenGL ES로 그립니다 | 이 기기는 Vulkan 1.1 이상을 지원하지 않아 OpenGL ES로 그립니다 |
| i18n-ko.js | Vulkan이 없는 기기는 항상 | Vulkan을 지원하지 않는 기기는 항상 |
| i18n-ko.js | GPU 어댑터를 요청하지 못했습니다 | GPU 어댑터를 가져오지 못했습니다 |
| i18n-ko.js | WebGPU는 있지만 GPU 어댑터를 얻을 수 없습니다 | WebGPU는 지원하지만 GPU 어댑터를 찾지 못했습니다 |
| i18n-ko-tools.js | 카메라가 허용되지 않아 AR로 | 카메라 사용이 허용되지 않아 AR로 |
| i18n-ko-tools.js | QCalc에 카메라가 허용되어 있지 않습니다. | QCalc에 카메라 권한이 없습니다. |

### 繁体字中国語（8）

| ファイル | 前 | 後 |
|---|---|---|
| i18n-zh-TW.js | 若 QCalc 沒有裝置的語言，會以英文顯示 | 若 QCalc 不支援裝置的語言，會以英文顯示 |
| i18n-zh-TW.js | 若 QCalc 沒有該語言，會以英文顯示 | 若 QCalc 不支援該語言，會以英文顯示 |
| i18n-zh-TW.js | 這個 WebView 沒有 WebGPU | 這個 WebView 不支援 WebGPU |
| i18n-zh-TW.js | 這個 WebView 沒有 WebAssembly | 這個 WebView 不支援 WebAssembly |
| i18n-zh-TW.js | 這部裝置沒有 Vulkan 1.1 以上，以 OpenGL ES 繪製 | 這部裝置不支援 Vulkan 1.1 以上，以 OpenGL ES 繪製 |
| i18n-zh-TW.js | 沒有 Vulkan 的裝置一律以 | 不支援 Vulkan 的裝置一律以 |
| i18n-zh-TW.js | 有 WebGPU，但取得不到 GPU 介面卡 | 支援 WebGPU，但找不到 GPU 介面卡 |
| zh-TW.txt | 在沒有 WebGL 2 的裝置上 | 在不支援 WebGL 2 的裝置上 |

（① の文は、設定の「言語」、メニューの「言語」、「使い方と例」の 3 か所に出る。）

## 2. 持ち場の外の文（まだ当てていない）

PLAN の「触ってよい所」の外のファイルの日本語と英語は、ほかの人の変更とぶつからない様に、直さずに表にした。まとめた後に、次で一度に当てられる。1 行でも合わない時は、何も書かずに、合わない行を出す。

```
python3 -I handoff/integration/fix-words-260/apply.py --check
python3 -I handoff/integration/fix-words-260/apply.py
npm run build:app && python3 manual/build.py && npm test
```

その後、tests/refactor/money-tools.cjs で 11 件が変わる（「損益ゼロ」の 2 文だけで、値は同じ）。`--approve` に理由を付けて通す。

| 言語 | ファイル | 前 | 後 |
|---|---|---|---|
| ja | 0100-giac-1.js | 決まった値がありません。教科書の | の値は決まっていません。教科書の |
| ja | 0090-elements-2.js | の定義が、めぐって自分自身を使っています。ユーザー定義で直してください | の定義が循環しています（自分自身を使っています）。ユーザー定義で直してください |
| ja | 0090-elements-2.js | 知らない指定です： | 指定が正しくありません： |
| ja | 0120-giac-3.js ×2、test-intervalanswer210.js | 正しいと言える桁が残りませんでした | 正しいと確かめられる桁が残りませんでした |
| ja | 0150-a-line-of-the.js | この行の角度の単位は残っていないので | この行には角度の単位が記録されていないので |
| ja | 0160-examples.js | 使わずに閉じたフォームは、次に開くと欄がそのまま残っています | フォームを使わずに閉じても、入れた内容は次に開いたときに残っています |
| ja | 0190-sliders.js、0270-regions-given-by-formulas.js | は値を計算できません。式と | の値を計算できません。式と |
| ja | 0445-everyday-calculations-2.js | 損益ゼロにはこの分さらに下がる必要 | 損益ゼロまでに必要な値下がり |
| ja | 0445-everyday-calculations-2.js | 損益ゼロにはこの分さらに上がる必要 | 損益ゼロまでに必要な値上がり |
| ja | 0470-statistics-2.js | この計算が使う 15〜17 桁より後でしか違わないため、区別できません | この計算で使う 15〜17 桁では同じになるため、区別できません |
| ja | 0490-tools-2.js | tan 90° は値がない（ | tan 90° の値は定義されない（ |
| ja | 0490-tools-2.js | 0 や負の数の ln は実数の値がない。 | 0 や負の数の ln は、実数では定義されない。 |
| ja | 0330-shapes-area-length-volume.js | すぐ下で材料を選ぶと出ます | すぐ下で材料を選ぶと表示されます |
| ja | 0330-shapes-area-length-volume.js | 単位を付けると出ます | 単位を付けると表示されます |
| ja | it-code.js、it-emb.js ×7、it-gfx.js ×3、it-la.js、it-mgmt.js ×8、it-ml.js ×2、it-nt.js、it-prac.js ×8、it-prob.js、it-sys.js ×5、it-test.js ×2 | なくてもよい | 省略可 |
| ja | tech.js ×3 | 設定（「{0}」）で切ってあります | 設定（「{0}」）でオフになっています |
| ja | tech.js | 切り替え「{0}」で切ってあります | 切り替え「{0}」でオフになっています |
| ja | tech.js | で Vulkan を切ってあります | で Vulkan がオフになっています |
| ja | tech.js、test-arfil210.js | で Filament を切ってあります | で Filament がオフになっています |
| ja | tech.js | この WebView には WebGPU がありません | この WebView は WebGPU に対応していません |
| ja | tech.js | この WebView には WebAssembly がありません | この WebView は WebAssembly に対応していません |
| ja | tech.js | WebGPU はありますが、GPU のアダプタが得られません | WebGPU には対応していますが、GPU のアダプタを取得できません |
| ja | tech.js | GPU のアダプタを得られませんでした | GPU のアダプタを取得できませんでした |
| ja | tech.js | GPU から 3 秒以内に返事がありません | GPU から 3 秒以内に応答がありません |
| ja | tech.js | この端末には Vulkan 1.1 以上がないので、OpenGL ES で描きます | この端末は Vulkan 1.1 以上に対応していないので、OpenGL ES で描きます |
| ja | 0520-settings.js | Vulkan のない端末は、いつも | Vulkan に対応していない端末では、いつも |
| ja | ar.js | この版の QCalc は、入っている Google Play Services for AR に対して古すぎます。QCalc を | QCalc の版が古いため、この端末の Google Play Services for AR を使えません。QCalc を |
| ja | ar.js | Google Play Services for AR が古すぎます。Google | Google Play Services for AR の版が古いため、AR で測れません。Google |
| ja | ar.js | QCalc にカメラが許可されていません | QCalc にカメラの使用が許可されていません |
| ja | ar.js | カメラが許可されなかったため | カメラの使用が許可されなかったため |
| ja | ar.js | 床を見つけさせます。明るさと、模様のある面が助けになります。 | 床を認識させます。明るい場所で、模様のある面に向けると見つかりやすくなります。 |
| ja | 0520-settings.js、ja-settings.yml | 右端より長くできます。 | 画面の幅より長くすることもできます。 |
| ja | 0520-settings.js | 画像で共有・保存するときです。URL | 画像で共有・保存するときに入ります。URL |
| ja | 0530-about.js | で、版・端末・言語だけが入ります。送るかどうかはあなたが決めます。 | です。下書きに入るのは、版・端末・言語だけです。送るかどうかは自分で決められます。 |
| ja | 0560-quick-ways-into-the.js | クイック設定にタイルを足しました | クイック設定にタイルを追加しました |
| ja | 0560-quick-ways-into-the.js | タイルはもうクイック設定にあります | タイルは、すでにクイック設定にあります |
| ja | 0380-user-definitions.js | 」はもうあります。置き換えますか | 」はすでにあります。置き換えますか |
| ja | 0570-back-pause.js | このファイルには、戻せるものがありません | このファイルには、戻せるデータがありません |
| ja | 0570-back-pause.js | これはデータのファイルに入れられません（ | 次のものは、データのファイルに入れられません（ |
| ja | 0570-back-pause.js | 控えを取る場所がありません（ | 控えを保存できません（ |
| ja | 0420-what-is-new.js | 設定 › 操作 で切れます | 設定 › 操作でオフにできます |
| ja | it-circ.js | 知らない述語： | 使えない述語です： |
| ja | it-sys.js | 容量はすべて、1 台も壊れてはいけない。 | 容量は全台分、1 台でも故障するとデータを失う。 |
| ja | it-sys.js | 1 台まで壊れてよい。 | 1 台の故障まで耐えられる。 |
| ja | it-nt.js | べき乗は 2 乗を繰り返して。 | べき乗は 2 乗を繰り返して求めます。 |
| ja | it-num.js | 実数の 3 乗根は cbrt で。 | 実数の 3 乗根は cbrt で求められます。 |
| ja | it-prac.js | URL エンコードは UTF-8 のバイトから。 | URL エンコードは UTF-8 のバイトから作ります。 |
| ja | it-prac.js | 古いシステムとの照合だけに。 | 古いシステムとの照合だけに使います。 |
| ja | it-prac.js | 夏時間はそのゾーンの決まりから。 | 夏時間は、そのゾーンの規則に従います。 |
| ja | it-prac.js | 切り上げない：4.49 は不合格。 | 値は切り上げません（4.49 は不合格）。 |
| ja | it-prac.js | ネットワーク」の稼働率へ。 | ネットワーク」の稼働率で計算できます。 |
| ja | it-mgmt.js | クリティカルパスは PERT の道具へ。 | クリティカルパスは PERT の道具で求められます。 |
| ja | it-mgmt.js | 確率があれば期待値。 | 確率が分かっていれば期待値。 |
| ja | it-sys.js | 音：PCM の道具へ。 | 音は PCM の道具で計算できます。 |
| ja | it-la.js | 逆行列：[A \| I] を掃き出し法で。 | 逆行列：[A \| I] を掃き出し法で変形します。 |
| ja | it.js | 和積形は 0 の行から。 | 和積形は 0 の行から作ります。 |
| ja | it-mgmt.js | 割引回収期間は現在価値で。 | 割引回収期間は現在価値で計算します。 |
| ja | it-emb.js | dBW は 1 W に対して。 | dBW は 1 W に対する電力。 |
| ja | it-emb.js | ならたいてい大丈夫、±1% 以内ならよい。 | なら、たいてい通信できます。±1% 以内なら十分です。 |
| ja | it.js | 標準偏差は答えの行に。 | 標準偏差は答えの行に出します。 |
| en | tech.js | This WebView has no WebGPU | This WebView does not support WebGPU |
| en | tech.js | This WebView has no WebAssembly | This WebView does not support WebAssembly |
| en | tech.js | This phone has no Vulkan 1.1 or later: drawn | This phone does not support Vulkan 1.1 or later: drawn |
| en | tech.js | WebGPU is there, but no GPU adapter was found | WebGPU is supported, but no GPU adapter was found |
| en | ar.js | The camera was not allowed, so AR cannot measure. | Access to the camera was not allowed, so AR cannot measure. |
| en | ar.js | The camera is not allowed for QCalc. To | QCalc is not allowed to use the camera. To |
| ja | ja.txt | 「単位を付けると出ます」と出るので | 「単位を付けると表示されます」と出るので |
| ja | it.js | 音の最高周波数（なくてもよい） | 音の最高周波数（省略可） |
| ja | it.js | 休日（日付、なくてもよい） | 休日（日付、省略可） |

## 流した試験

- この枝：npm test 912 合格・0 不合格、i18n-ids --check、manual/build.py。
- 表を当てた別の木：表の 83 行が全部合う。npm test 912 合格・0 不合格、ratchet、i18n-ids --check、manual/build.py。money-tools は上の 11 件だけ違う。
- 表を当てた別の木の画面：uiaudit221 の設定・「このアプリについて」などの 8 画面を、320×640 スペイン語 200 %、320×640 日本語ダーク、411×891 フランス語 200 % ダークで 0 件。aria230：473 合格・0 不合格。
- 「言語」の画面を 360×780 の日本語・ドイツ語・フランス語・英語で見た（ドイツ語と日本語はダークも）。切れる所は無い。

## 流していない・残り

- 表の試験 2 つ（arfil210・intervalanswer210）は、期待の文を表に入れただけで流していない。全体試験と実機も流していない。
- ほかの 9 言語の全文を読む事はしていない。

担当解除：この記録の後、QCalc実装7 はこの枝を触らない。
