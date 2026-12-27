# 説明文とリリースノートの読み合わせ（QCalc実装6、2026-12-27、D-205）

読んだ物：説明文と短い説明 A・B・C（store/texts-1226 = b3c1dd75、15 の掲載情報の全文）、リリースノート（fix/words-231 = aa1232ac、17 の言語の全文）。書いたのは QCalc実装2。直すのも実装2。母語の人の確かめではない。

重さ：**大** = 意味が違う・文法の誤り、中 = 不自然、小 = そろえた方がよい。全部で 75 件（大 9、中 33、小 33）。

**全部の「前」が今の文にある事と、全部を入れた後の長さを、道具で確かめた**（短い説明 80 字、説明文 4000 字、リリースノート 500 字に、全部の言語で収まる）。一部だけ入れる時は、長さを数え直す。

## 1. 全部の言語に同じ所（先に直すとよい）

- **「読み方が 2 つある時に聞く」が、「2 つあるかどうかを聞く」と読める**（リリースノートの en・fr・it・pt-BR・id）。de・es・ja・ko・zh は正しい。
- **最後の行「大事な答えは計算し直して」に、「前の版の」がない**（ほとんどの言語）。新しい版の答えも疑わしい、と読める。

## 2. 言語ごと


### 英語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート en-US・en-GB・en-AU・en-IN | • Unknown words and other kinds of quantity are named, not worked out: 70 kg to N, aple + 3 | • Unknown words and mismatched units are now pointed out: aple + 3, 70 kg to N | 「other kinds of quantity are named」は、英語では何の事か分からない（日本語の直訳） |
| **大** | リリースノート en-US・en-GB・en-AU・en-IN | • QCalc asks if there are two readings: 6:2 (6:02 or 6 ÷ 2), 5 m 80 | • It asks which one you mean: 6:2 (6:02 or 6 ÷ 2), 5 m 80 | 「読み方が 2 つ**あるかどうか**を聞く」と読める |
| **大** | リリースノート en-US・en-GB・en-AU・en-IN | • Redo important results | • Recheck important results from earlier versions | 「Redo results」は言わない。なぜ確かめるかも書く |
| 中 | リリースノート en-US・en-GB・en-AU・en-IN | • Fixed: 300 km / 100 kmh is 3 h, 5 ft in cm is 152.4 cm, some limit() | • Corrected: 300 km / 100 kmh = 3 h, 5 ft in cm = 152.4 cm, some limit() | 「is」で続けると文が切れない。直したのは答え |
| 中 | リリースノート en-US・en-GB・en-AU・en-IN | • Converter: a typed value no longer changes, nor with ⇅ | • Converter: the value you type stays, even after ⇅ | 「no longer …, nor with」は文法が合わない |
| 中 | 説明文 en-US・en-GB・en-IN | Only when you use AR measuring, Google Play Services for AR handles data under Google’s privacy policy. | Google Play Services for AR handles data under Google’s privacy policy, and only when you use AR measuring. | Only when を前に出すと、does … handle の語順が要る（文法） |
| 中 | 説明文 en-US・en-GB・en-IN | made by an individual who is not related to its developers | made by an independent developer who is not affiliated with its team | 「not related」は「親類でない」とも読める。アプリの説明では not affiliated with |
| 中 | 説明文 en-IN | from class 9 to 12 and engineering | for classes 9 to 12 and engineering | 複数の学年は classes |
| 小 | リリースノート en-US・en-GB・en-AU・en-IN | • Measured values: a paste replaces the table | • Volume from measurements: pasting replaces the old table | どの道具の事か分からない |
| 小 | リリースノート en-US・en-GB・en-AU・en-IN | • 84 currencies; find them and units by country, name or symbol (Peru, PEN) | • 84 currencies; search by country, name or symbol (Peru, PEN) | 「them and units」が読みにくい |
| 小 | 説明文 en-US・en-GB・en-IN | loans with a payment table | loan repayment schedules | 普通の言い方 |
| 小 | 説明文 en-US・en-GB・en-IN | more calculation notes and their table mode | extra calculation notes with a table mode | 「more … their」が何の事か分かりにくい |

### ヒンディー語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート hi-IN | • अनजान शब्द और अलग तरह की राशि अब गिनी नहीं जाती, बताई जाती है: 70 kg to N, aple + 3 | • अनजान शब्द या बेमेल इकाई होने पर QCalc अब बताता है: aple + 3, 70 kg to N | गिनी は「数える」。数と性も合っていない |

### 日本語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| 中 | 説明文 ja | 仕事・学校・毎日に使える関数電卓。 | 仕事・勉強・買い物に使える関数電卓。 | 「毎日に使える」とは言わない（短い説明 B） |
| 中 | 説明文 ja | 途中式つきの分数・方程式・微分・積分、グラフ、単位換算に、2 進数やサブネットの道具も。 | 分数や方程式の途中式、グラフ、単位換算のほか、2 進数やサブネットの計算もできます。 | 「〜に、〜の道具も」は、つながりが読みにくい（短い説明 C） |
| 中 | 説明文 ja | x³ の微分は 3x²、x² の 0 から 3 までの積分は 9 | x³ の導関数は 3x²、x² を 0 から 3 まで積分すると 9 | WORDS-231 の用語（導関数）。アプリの途中式の表示とも同じ |
| 中 | リリースノート ja-JP | ・大事な答えは、もう一度計算してお確かめください | ・前の版で出した大事な答えは、もう一度計算してください | 新しい版の答えも疑わしい、と読める |
| 小 | 説明文 ja | ・ルートと三角関数を丸めない： | ・ルートや三角関数も、丸めずに正確に： | 「分数のまま計算」と形をそろえる |
| 小 | 説明文 ja | ソートなどのアルゴリズムの動き、 | ソートなどのアルゴリズムのアニメーション、 | 「動き」は道具の名前にならない |

### スペイン語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート es-419・es-ES | • Después de sin, el teclado vuelve a 123 | • Tras «sin», el teclado vuelve a 123 | スペイン語の sin は「〜なしで」。引用符がないと「〜なしの後で」と読める |
| 中 | 説明文 es-419・es-ES | sin 30° = 1/2 | sen 30° = 1/2 | 学校の書き方は sen。2.3.1 では `sen 30°` と打っても 1/2 が出る（16719a6c で es-419・pt-BR・it を確かめた）。pt-BR はもう sen |
| 中 | 説明文 es-ES | Para ESO, bachillerato e ingeniería. | Para la ESO, el bachillerato e ingeniería. | ESO には冠詞が要る |
| 中 | リリースノート es-419・es-ES | • Repite los cálculos importantes | • Revisa los cálculos importantes de antes | なぜくり返すかが分からない |
| 小 | 説明文 es-419 | préstamos con su tabla de pagos | préstamos con tabla de amortización | 決まった言い方 |
| 小 | 説明文 es-419・es-ES | para estudio, trabajo y casa | para la escuela y el trabajo | 冠詞がなく、電報の文のよう（短い説明 B。es-ES も同じ文でよい） |
| 小 | 説明文 es-ES | Disponibilidad del 99,95% | Disponibilidad del 99,95 % | 文の中の % は、空白を入れる（RAE）。式の `21%` は打つ形なのでそのまま |
| 小 | リリースノート es-419 | da 152.4 cm; también algunos limit() | da 152.4 cm y algunos limit() | 短く（上の 2 つを入れても 500 字に収まる） |
| 小 | リリースノート es-ES | da 152,4 cm; también algunos limit() | da 152,4 cm y algunos limit() | 同上 |

### ポルトガル語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート pt-BR | • Palavras desconhecidas e grandezas diferentes são avisadas, não mais calculadas: 70 kg to N | • O QCalc avisa sobre palavras desconhecidas e grandezas diferentes: 70 kg to N | 「言葉が知らされる」になっている（avisar の相手は人） |
| **大** | リリースノート pt-BR | • QCalc pergunta se há duas leituras: 6:2 (6:02 ou 6 ÷ 2) | • Se houver duas leituras, ele pergunta qual: 6:2 (6:02 ou 6 ÷ 2) | 「2 つあるかどうかを聞く」と読める |
| 中 | リリースノート pt-BR | • Conversão: o digitado não muda mais, nem com ⇅ | • Conversão: o valor digitado não muda mais, nem com ⇅ | 名詞が抜けている |
| 小 | リリースノート pt-BR | 300 km / 100 kmh são 3 h, 5 ft in cm são 152,4 cm, e alguns limit() | 300 km / 100 kmh dá 3 h, 5 ft in cm dá 152,4 cm, e alguns limit() | 計算の答えは dar |
| 小 | リリースノート pt-BR | • Refaça os cálculos importantes | • Refaça as contas importantes antigas | なぜやり直すかが分からない |
| 小 | 説明文 pt-BR | calcule datas, idades e economias | calcule datas, idades e poupança | economias は「経済」とも読める |

### ドイツ語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| 中 | リリースノート de-DE | • Wichtiges bitte neu rechnen | • Wichtige Ergebnisse prüfen | 「大事な物を計算し直す」では何の事か分からない |
| 小 | 説明文 de | • 99,95% Verfügbarkeit erlauben | • 99,95⍽% Verfügbarkeit erlauben | ドイツ語の文の % は、前に空白（DIN 5008） |
| 小 | 説明文 de | suchen, anheften, Notizen, Zeilen summieren | suchen, anheften, notieren, Zeilen summieren | 並べる形をそろえる |

### フランス語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート fr-FR・fr-CA | • QCalc demande s’il y a deux lectures : 6:2 (6:02 ou 6 ÷ 2) | • S’il y a deux lectures, QCalc demande laquelle : 6:2 (6:02 ou 6 ÷ 2) | 「2 つあるかどうかを聞く」と読める |
| 中 | リリースノート fr-FR・fr-CA | • 84 monnaies ; cherchez par pays, nom ou symbole (Pérou, PEN) | • 84 devises ; cherchez par pays, nom ou symbole (Pérou, PEN) | 両替は devises。アプリの単位の札も Devise |
| 中 | 説明文 fr・fr-CA | convertit unités et monnaies | convertit unités et devises | 同上（説明文も devises にそろえる） |
| 中 | 説明文 fr・fr-CA | • Convertisseur de monnaies : | • Convertisseur de devises : | 同上。検索でも「convertisseur de devises」が普通 |
| 中 | 説明文 fr・fr-CA | Elle calcule aussi jusqu’à 200 000 chiffres (QCalc Pro). | Elle calcule aussi avec jusqu’à 200 000 chiffres (QCalc Pro). | 「200 000 の数字まで計算する」と読める |
| 中 | 説明文 fr・fr-CA | Disponibilité de 99,95% : | Disponibilité de 99,95⍽% : | フランス語の文の % は、前に空白が要る |
| 中 | 説明文 fr・fr-CA | • Corrigez une ligne : celles qui l’utilisent sont recalculées | • Corrigez l’historique : les lignes liées sont recalculées | 何の行か分からない |
| 中 | 説明文 fr・fr-CA | Les courbes en 3D et l’outil CAO s’essaient une fois. | Courbes en 3D et outil CAO : un essai offert. | s’essaient は「自分を試す」に近い |
| 中 | 説明文 fr・fr-CA | Vérifiez l’important avec une méthode officielle. | Vérifiez les résultats importants avec une méthode officielle. | l’important だけでは何か分からない |
| 小 | リリースノート fr-FR・fr-CA | signalés au lieu d’être calculés : | signalés, non calculés : | 短く（上の直しを入れても 500 字に収まる） |
| 小 | 説明文 fr・fr-CA | • Mode Simple, à vingt grandes touches | • Mode Simple à 20 grandes touches | 普通の言い方 |
| 小 | 説明文 fr・fr-CA | Google Play gère l’achat de Pro | Google Play gère l’achat de QCalc Pro | 名前をそろえる |

### イタリア語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| **大** | リリースノート it-IT | • QCalc chiede se ci sono 2 letture: 6:2 (6:02 o 6 ÷ 2), 5 m 80 | • Se ci sono due letture, chiede quale: 6:2 (6:02 o 6 ÷ 2), 5 m 80 | 「2 つあるかどうかを聞く」と読める |
| 中 | リリースノート it-IT | • Parole sconosciute e grandezze diverse segnalate, non calcolate: 70 kg to N | • QCalc segnala parole sconosciute e grandezze diverse: 70 kg to N | 動詞がなく、電報の文のよう |
| 中 | 説明文 it | Arriva fino a 200.000 cifre (QCalc Pro). | Calcola fino a 200.000 cifre (QCalc Pro). | 「届く」だけでは、何の数か分からない |
| 小 | リリースノート it-IT | 300 km / 100 kmh è 3 h, 5 ft in cm è 152,4 cm, alcuni limit() | 300 km / 100 kmh dà 3 h, 5 ft in cm dà 152,4 cm, e alcuni limit() | 計算の答えは dare |
| 小 | リリースノート it-IT | • Rifai i calcoli importanti | • Rifai i calcoli importanti fatti prima | なぜやり直すかが分からない |
| 小 | 説明文 it | Per le medie, le superiori e ingegneria. | Per le medie, le superiori e l’università. | 冠詞と、並べる物の種類をそろえる |
| 小 | 説明文 it | misura AR di pavimenti e scatole | misurazione AR di pavimenti e scatole | する事は misurazione |

### インドネシア語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| 中 | リリースノート id | • Kata tak dikenal dan besaran berbeda diberitahukan, tidak dihitung: 70 kg to N | • QCalc memberi tahu kata tak dikenal dan besaran berbeda: 70 kg to N | 受け身で、だれが何をするか分からない |
| 中 | リリースノート id | • QCalc bertanya jika ada 2 cara membaca: 6:2 (6:02 atau 6 ÷ 2) | • Jika ada dua arti, QCalc bertanya: 6:2 (6:02 atau 6 ÷ 2) | 「2 つあるかどうかを聞く」と読める |
| 中 | リリースノート id | • Hitung ulang yang penting | • Hitung ulang hasil lama yang penting | 何をやり直すか分からない |
| 中 | 説明文 id | Aplikasi ini menghitung pecahan, persamaan, turunan, dan integral langkah demi langkah | Aplikasi ini menyelesaikan pecahan, persamaan, turunan, dan integral langkah demi langkah | 方程式は menghitung（計算）でなく menyelesaikan（解く） |
| 小 | リリースノート id | cari dengan negara, nama, atau simbol | cari menurut negara, nama, atau simbol | 前置詞 |
| 小 | 説明文 id | semua yang lain gratis | fitur lainnya gratis | 「ほかの物は全部」が何か分からない |

### 韓国語

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| 中 | リリースノート ko-KR | • 1 ÷ 3은 1/3 ≈ 0.333…으로 분수도 표시합니다 | • 1 ÷ 3의 답을 분수로도 표시합니다: 1/3 ≈ 0.333… | 助詞がねじれている |
| 中 | リリースノート ko-KR | • 중요한 답은 다시 계산해 확인해 주세요 | • 이전 버전의 중요한 답은 다시 계산해 주세요 | 新しい版の答えも疑わしい、と読める |
| 小 | リリースノート ko-KR | • 방정식의 답을 고른 언어로 표시합니다 | • 방정식의 해를 고른 언어로 표시합니다 | 説明文と同じ用語（해） |
| 小 | リリースノート ko-KR | (이전에는 70 N·m/Sv) | (이전: 70 N·m/Sv) | 短く（500 字に収める） |
| 小 | 説明文 ko | 힌트가 있는 3단계 연습 문제 | 힌트가 있는 난이도별(3단계) 연습 문제 | 「3 つの手順の問題」とも読める |
| 小 | 説明文 ko | x³의 미분은 3x² | x³의 도함수는 3x² | 教科書の用語 |

### 中国語（繁体字）

| 重さ | 所 | 前 | 後 | 理由 |
|---|---|---|---|---|
| 中 | リリースノート zh-TW・zh-HK | • 工具：單位照輸入的讀（dB 的 2 MW）；改了輸入後，舊的答案不能再留到歷史紀錄 | • 工具：單位依您的輸入判讀（如 dB 工具的 2 MW）；修改輸入後，舊答案不會再存入歷史紀錄 | 「照輸入的讀」「不能再留到」は中国語として不自然 |
| 中 | リリースノート zh-TW・zh-HK | • 不認識的字、不同種類的量不再硬算，會指出是哪個字或哪種量：70 kg to N（前為 70 N·m/Sv） | • 遇到不認識的字或不同種類的量，會直接告訴您，不再勉強計算：70 kg to N（以前顯示 70 N·m/Sv） | 主語がなく、「前為」は文語 |
| 中 | リリースノート zh-TW・zh-HK | • 重要的答案請重新計算確認 | • 以前版本算出的重要答案，請重新計算確認 | 新しい版の答えも疑わしい、と読める |
| 小 | 説明文 zh-TW | 附提示的三級練習題 | 附提示的練習題（三種難度） | 「三級」は等級の意味に読めない |
| 小 | 説明文 zh-TW | 附還款表的貸款、損益兩平點、附迴歸的統計 | 貸款還款表、損益兩平點、含迴歸分析的統計 | 「附…的」の直訳 |
| 小 | 説明文 zh-TW | 選取各行加總 | 選取多行加總 | 選んだ行は多行 |
| 小 | 説明文 zh-TW | x³ 的微分是 3x² | x³ 的導函數是 3x² | 教科書の用語 |

（⍽ は、改行しない空白 U+00A0）

## 3. 絵と説明文で言葉が違った所（絵の方を、QCalc実装6 が直した）

- pt-BR：絵は「200 mil algarismos」、説明文は「200 mil dígitos」→ 絵も **dígitos**。
- zh-TW：絵は「最高 20 萬位」、説明文は「最多 20 萬位」→ 絵も **最多**。

## 4. 直さなくてよいと見た物

- 計算の例（1/3 + 1/4 = 7/12、サブネット、稼働率、0x3DCCCCCD、税と割引）は、どの言語も答えが同じ。通貨と税率も、その国の物。
- fr の「pas à pas」と絵の「étape par étape」、it の「passo passo」と絵の「passo dopo passo」：どちらも普通の言い方で、説明文の方は検索の言葉でもある。
- hi-IN の説明文は、Play の文をそのまま残すと決まっている（D-195 の後の決まり）ので、リリースノートだけを見た。英語の部分は en-IN と同じ。
- 式の中の `%`（850 + 21%）に空白がないのは、打つ形。

## 5. アプリの言葉で気づいた所（次の版。2.3.1 には入れない）

- zh-TW：同じ画面で「子網」と「子網路」がまざっている（子網路が教科書と業界の言葉）。
- pt-BR：桁は「algarismos」が 65 か所、「dígitos」が 19 か所。
