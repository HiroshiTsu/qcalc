# 2.3.1（60）の Play の「新しいこと」

release-notes.txt：17 言語（今までの 15 に、ストアの掲載情報がある en-IN と hi-IN を足した）、どれも 500 文字以内。Play Console に入れるのはオーナーと一緒に。

**65 の文（QCalc実装5、12-28、D-225）。** 2.3.0 から上げる人に向けて、2.3.1 と 2.3.2 の 2 つの文を 1 つにした。store/2.3.2/release-notes.txt は使わない。例は 10 言語とも feature/next-232 = 3add2c81b の画面で打って確かめた（148 の通貨、6:2、1500 W × 3 h、5 ft in cm、300 km / 100 kmh、5°30、言葉の例）。hi-IN と繁体字の香港は、英語・台湾の例で確かめた。母語の人の確かめはしていない。

D-226（打った通貨のまま $160）が入ったので、「入力した単位や通貨のまま」の行に `$20 × 8 = $160` を足した（12-29、オーナーが 12-28 に見た文のとおり）。17 言語とも 500 文字以内。

下は 60 の時の記録。

**下書き（QCalc実装5、12-27）。** 前の下書き（12-26）から、利用者が見て分かる直しを先にして書き直した。10 言語（en・ja・de・es・fr・it・id・ko・pt-BR・zh-TW）と、その地域の版、hi-IN。文字数は下の節。母語の人の確かめは、まだ。

| 書いた事 | 確かめ方 |
|---|---|
| 70 kg to N（前は 70 N·m/Sv）、aple + 3（前は a × pl × e）を計算せずに知らせる | 2.3.0（730dbd4f）と ce44bf7b の画面に、1 行ずつ打って比べた |
| 6:2（前は 181/30）、5 m 80（前は 400 m）は聞く | 同じ |
| 300 km / 100 kmh = 3 h（前は 833.3 μHz）、5 ft in cm = 152.4 cm（前は 387,096 mm³） | 同じ |
| sen(30°)、tg(45°)、min 3, 5、5 ⊕ 3 | 同じ（2.3.0 では、断るか、別の答え） |
| x = 3 または x = 2 | 同じ。10 言語は tests/ui/test-orwords231.js |
| 道具の単位（dB の 2 MW。中国語だけ） | tests/ui/test-itunits231.js |
| 欄を変えた後の、前の答えは残せない（英・日・中だけ） | tests/ui/test-freshanswers231.js |
| 148 の通貨（117 を追加）、国・名前・記号で探せる | handoff/integration/feature-currencies-231.md、tests/ui/test-unitpick231.js（数は記録のまま。私は数え直していない） |

外した事：hPa・mg などの単位、dB の計算が履歴に残らない、小さい金額が 0、1/ln x の零点（文字数のため）。

sign-2.3.1.sh：オーナーの PC（Fedora、~/QCalc）で AAB に署名する。2.3.0 の物と同じ（ファイル名と版の番号だけを変えた。登録した鍵の指紋も同じ）。鍵とパスワードはその PC の中だけ。

1. 先に：`bash ~/QCalc/sign-2.3.1.sh check`（道具と鍵があるかだけを見る）
2. 当日：AAB（QCalc-2.3.1-60-billing-unsigned.aab）をダウンロードし、`bash ~/QCalc/sign-2.3.1.sh <お知らせする 64 文字の番号>`
3. できた `QCalc-2.3.1-60-billing.aab`（unsigned が付かない方）を、本人が Play Console に上げる

12-27 に、その場で作った捨てる鍵で試した：合う時（ダウンロードの名前に (1) が付いた時、2 回目も）は署名でき、番号なし・違う番号・違う鍵・パスワードなしは止まる。

## D-196 と言葉の書き足し（2026-12-27、下書き。母語の人の確かめはまだ）

- 入れた物：1 ÷ 3 = 1/3 ≈ 0.333…（全言語）、その言語の書き方の例（ja・de・es・fr・ko・zh・it・pt-BR・id。例はどれも tests/ui/test-wordslang231.js にある物）。場所を空けるため、sen(30°)・tg(45°) の行を消し、道具と通貨の行を短くした（de・es・fr・pt-BR・id は道具の行をなくした）。英語とヒンディー語は、足す言葉がないので例はない。
- **入れた（12-27、QCalc実装2）**：sin などを押すと「123」に戻る（下の表の 1 行を、通貨の行の前に）。例は 10 言語と es-419 の画面に 1 つずつ打って、書いた答え・知らせのとおりと確かめた（tests の記録は handoff/integration/fix-news-2-231.md）。
- **入れた（12-27、QCalc実装2、LM-1・D-197）**：直した答えの行の終わりに「一部の limit()」。違う値を知らせなしで出していたので、使う人に伝える。例の式は長いので、説明書にだけ書いた。hi-IN と it-IT は、入れるために別の行を少し短くした。「新しいこと」のカードには入れない（使う人が少なく、カードは 5 行のまま。説明書へのリンクがある）。
- **入れた（12-27、QCalc実装2、WA-1・WA-3）**：「換算：打った値が、後から変わらなくなりました（⇅ でも）」を、直した答えの行のすぐ下に。換算は毎日使う所で、値が黙って変わっていたため。根拠は tests/ui/test-watools231.js（1dfec525 で 10/10、2.3.0 では不合格）。
  - 場所を空けるため、`0.5 °C/W + 1.2 K/W` の例（17 地域）と「道具：打った単位（2 MW in dB）」の行（中国語のほか）を外した。どちらも使う人が少なく、°C/W の例は説明書の「答えの修正」にある。fr-FR・fr-CA・pt-BR・id は、長さのために「5 m 80」と「psi」の例も外した。
  - 燃費は、換算の行に含めた。言葉で書いたのは ja・ko・zh だけ（ほかは文字数のため）。
- **入れた（12-27、QCalc実装2、WA-2）**：「測った値から体積：貼った表に、前の値が混ざらなくなりました」を、換算の行の下に。入れたのは en（4 地域）・hi・ja・ko・zh（2 地域）。de・es・fr・it・pt-BR・id は 500 文字を超えるので入れていない。en は、場所を空けるために「no longer」「now」「Please」「psi」を外した。根拠は tests/ui/test-watools231.js の WA20（2.3.0 では不合格）。
- 入れない物：最初の画面の「かんたん・関数電卓・換算」の行（同 (9)）。前から使っている人には出ないので、更新のお知らせとカードには書かない（説明書には書いてある）。

| 言語 | 足す 1 行 |
|---|---|
| en | • After sin, the keys go back to 123 |
| hi-IN | • sin के बाद कुंजियाँ 123 पर लौटती हैं |
| ja-JP | ・sin などを押すと、キーが 123 に戻ります（設定で切れます） |
| de-DE | • Nach sin zurück zu den Tasten 123 |
| es | • Tras sin, las teclas vuelven a 123 |
| fr | • Après sin, retour aux touches 123 |
| ko-KR | • sin 등을 누르면 키가 123으로 돌아갑니다 |
| zh | • 按 sin 等之後，按鍵會回到 123 |
| it-IT | • Dopo sin i tasti tornano a 123 |
| pt-BR | • Depois de sin, as teclas voltam a 123 |
| id | • Setelah sin, tombol kembali ke 123 |

## 言葉を自然に（2026-12-27、QCalc実装2、D-205、枝 fix/words-231）

直した言語：ja-JP・es-419・es-ES（書いた事と例は同じ。言い方だけ）。ほかの言語は QCalc実装6 が読む。

| 言語 | 前 | 後 | 理由 |
|---|---|---|---|
| ja | 打った値が、後から変わらなくなりました | 入力した値が、後から変わらないようになりました | 「変わらなくなった」は、変えられないとも読める |
| ja | 1/3 ≈ 0.333… と、分数でも出します／と打てます／設定で切れます／148 の通貨（117 を追加） | 答えを、分数でも表示します／のように入力できます／設定でオフにできます／148 の通貨に対応 | 話し言葉、体言で終わる文 |
| ja | 別の種類の量への／貼った表／答え（方程式） | 種類の違う量への／貼り付けた表／解 | 普通の言い方と、教科書の言葉 |
| es | Avisa de palabras desconocidas y de magnitudes distintas en vez de calcular | Avisa si no conoce una palabra o las magnitudes no coinciden | 「違う量」だけでは何の事か分からない |
| es | Pregunta si hay dos lecturas | Si hay dos lecturas, pregunta cuál | 前の文は「読み方が 2 つあるかを聞く」と読める |
| es | son 3 h / son 152.4 cm, y algunos limit() | da 3 h / da 152.4 cm; también algunos limit() | 計算の答えは dar。並べ方で意味が割れた |
| es | Tras sin, las teclas vuelven a 123／busca por país | Después de sin, el teclado vuelve a 123／búscalas por país | 普段の言い方、目的語がなかった |

**QCalc実装6 の読み合わせ（WORDS-231-6.md、coord/2.2.0）を全部入れた（14:5x）。** 書いた事と例は同じ。違えた所：英語の 2 行目の主語は It でなく QCalc（前の行とつながらないため）、スペイン語の「limit()」の前に読点、ドイツ語とフランス語の終わりの行にも「前の」を足した（alte、anciens。その分ほかを短く）。どれも 500 字以内。母語の人の確かめはまだ。
