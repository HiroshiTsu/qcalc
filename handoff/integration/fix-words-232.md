# fix/words-232：2.3.1 の後に足した・変えた文を 10 言語で読んだ（2.3.2 向け）

担当：QCalc実装2、2026-12-28。基点：feature/next-232 = b4d46b332 に、fix/more-6k-232（4725fa9e）と fix/more-2c-231（c6b6c15d）を合わせた 7aca4bba1。

読んだ物：fd2531b7 と違う文。画面は、英語 412・日本語 278・ドイツ語 224・スペイン語 133・フランス語 237・イタリア語 167・ポルトガル語 248・インドネシア語 200・韓国語 295・中国語 338（「%」の前の空白だけの違いは数えない）。説明書は、10 言語の変わった文を全部。

## 前・後・理由

ID の「説明書」は manual/src の文。

| 言語 | ID | 前 | 後 | 理由 |
|---|---|---|---|---|
| 英語 | 66b2b5 | turned, it makes no solid | turning it makes no solid | 「it」が軸を指すように読める |
| 英語 | 82681c | its x is made round for the view | its x is rounded to suit the view | made round は「丸い形にする」 |
| 英語 | 9629ec | Averaging annual growth rates plainly: | Taking the plain average of annual growth rates: | 副詞の plainly は「はっきりと」 |
| 英語 | b7489e | gives the complex one | gives the complex value | one が何を指すか分からない |
| 英語 | 0d49fc | It is free for you, because | It is free for you because | 理由の because の前に読点は要らない |
| 日本語 | 6330b3 | 調べる時は | 調べるときは | ほかの文は「とき」 |
| 日本語 | 5c0e6b | 2 分探索は数が整列している必要があります | 2 分探索では、数が整列している必要があります | 主語のねじれ |
| 日本語 | c54603 | 35 や 2.5 のように、ちょうど何か月かになる値にしてください | 35 や 2.5 のように、月数が整数になる値にしてください | 「何か月か」が分かりにくい |
| 日本語 | 09bff3 | 20 や 2.5 のように、ちょうど何か月かになる値にしてください | 20 や 2.5 のように、月数が整数になる値にしてください | 同じ |
| 日本語 | 説明書 | （単精度ではもう 2% ずれる） | （単精度ではすでに 2% ずれます） | 文体をそろえた |
| ドイツ語 | d0682c | Mehr als einen Bildschirm über dem neuesten Ergebnis mit dem Finger: Die Tasten klappen weg (wie mit ⌄). Zurück am Ende, ein Tippen auf das Feld, ⌃ oder ein Ergebnis im Feld holt sie zurück. Nicht im Querformat oder mit zwei Spalten | Wenn du mit dem Finger mehr als einen Bildschirm über das neueste Ergebnis hinaus nach oben scrollst, klappen die Tasten weg (wie mit ⌄). Zurück kommen sie, wenn du das Ende des Verlaufs erreichst, auf das Feld oder auf ⌃ tippst oder ein Ergebnis ins Feld setzt. Nicht im Querformat oder mit zwei Spalten | 動詞のない、つながらない文 |
| ドイツ語 | c2ab1b | Ein Buchstabe, ein Leerzeichen oder ein Zeilenende geändert: ein ganz anderer Wert. | Schon ein geänderter Buchstabe, ein Leerzeichen oder ein Zeilenende ergibt einen ganz anderen Wert. | 動詞のない文 |
| ドイツ語 | 5793c2 | ; = rechnet es neu | ; mit = wird es neu berechnet | 記号が主語の文 |
| ドイツ語 | 095244 | unterstützt… | unterstützt … | 文の後の … の前は空ける |
| ドイツ語 | 説明書 | sagt das Werkzeug es; | weist das Werkzeug darauf hin; | 不自然な言い方 |
| ドイツ語 | 説明書 | wenn die Kardioide um die y-Achse dreht | wenn sich die Kardioide um die y-Achse dreht | 再帰動詞の sich が抜けていた |
| スペイン語 | 説明書 | Una curva abierta gira la región entre ella y el eje; una curva cerrada, su interior. | Con una curva abierta se gira la región entre ella y el eje; con una cerrada, su interior. | 曲線が領域を回すという文になっていた |
| スペイン語 | c2ab1b | Una letra, un espacio o un fin de línea distinto: un valor totalmente distinto. | Basta con cambiar una letra, un espacio o un fin de línea para que el valor sea totalmente distinto. | 動詞のない文、distinto のくり返し |
| フランス語 | d0682c | Plus d’un écran au-dessus du résultat le plus récent avec le doigt : les touches se replient (comme avec ⌄). | Quand vous remontez du doigt de plus d’un écran au-dessus du résultat le plus récent, les touches se replient (comme avec ⌄). | 動詞のない文 |
| フランス語 | c2ab1b | Une lettre, un espace ou une fin de ligne changé : une valeur complètement différente. | Il suffit de changer une lettre, un espace ou une fin de ligne pour obtenir une valeur complètement différente. | 性の一致の誤り、動詞のない文 |
| フランス語 | 5793c2 | avec les paramètres d’avant le changement ; = le recalcule | avec les anciens paramètres ; appuyez sur = pour le recalculer | 記号が主語の文 |
| フランス語 | 説明書 | Le taux d’imposition est 20,315 % | Le taux d’imposition est de 20,315 % | 割合は est de |
| フランス語 | 説明書 | La ligne d’appel de marge est 20 % | La ligne d’appel de marge est à 20 % | 同じ |
| イタリア語 | 説明書 | appena tocca [[!=]] | appena tocchi [[!=]] | 「tocca」は命令の形。ここは「触れると」 |
| イタリア語 | 説明書 | solo quando tocca [[!=]] | solo quando tocchi [[!=]] | 同じ |
| イタリア語 | 説明書 | ogni volta che lo tocca | ogni volta che lo tocchi | 同じ |
| イタリア語 | 7b7856 | indicare un sistema | indica un sistema | ほかの文は tu の形 |
| イタリア語 | 709ec6 | “… ÷ … の商” | «… ÷ … の商» | イタリア語の引用符 |
| イタリア語 | 830b64 | le due insieme | i due lati insieme | 性の一致の誤り（lato は男性） |
| イタリア語 | c2ab1b | Una lettera, uno spazio o un fine riga cambiati: un valore completamente diverso. | Basta cambiare una lettera, uno spazio o un fine riga per avere un valore completamente diverso. | 動詞のない文 |
| ポルトガル語 | 0f2309 | Toque o ponto A no gráfico | Toque no ponto A do gráfico | tocar em |
| ポルトガル語 | 3842ee | não no resultado | não está no resultado | 動詞がなかった |
| ポルトガル語 | 06c810 | (o menor número de termos, depois de letras) | (o menor número de termos e, em seguida, de letras) | 「文字の後」と読める |
| ポルトガル語 | c2ab1b | Uma letra, um espaço ou um fim de linha mudado: um valor totalmente diferente. | Basta mudar uma letra, um espaço ou um fim de linha para o valor ficar totalmente diferente. | 動詞のない文 |
| ポルトガル語 | 説明書 | o desvio padrão σ | o desvio-padrão σ | つづりをそろえた |
| インドネシア語 | fe6a73 | contoh dicoba tanpa | contoh bisa dicoba tanpa | 「例は試された」と読める |
| インドネシア語 | e37e77 | gambar yang digambar per detik, gambar kamera per detik (dalam kurung) dan waktu satu frame | frame yang digambar per detik, frame kamera per detik (dalam kurung), dan waktu satu frame | frame と gambar が混じっていた |
| インドネシア語 | 3bb46b | Semua daun tetap sama dalam | Semua daun tetap sama dalamnya | 「同じ中」と読める |
| インドネシア語 | b76661 | untuk memutar di sekitarnya | untuk memutar daerah itu mengelilinginya | 何を回すかが抜けていた |
| インドネシア語 | 92bc43 | terlalu besar di tengah jalan | terlalu besar saat dihitung | 「道の途中で」と読める |
| インドネシア語 | c2ab1b | Satu huruf, spasi, atau akhir baris berubah: nilainya sama sekali berbeda. | Satu huruf, spasi, atau akhir baris saja berubah, nilainya sama sekali berbeda. | 文がつながっていなかった |
| インドネシア語 | 5793c2 | ; = menghitungnya lagi | ; tekan = untuk menghitungnya lagi | 記号が主語の文 |
| インドネシア語 | d0682c | Lebih dari satu layar di atas hasil terbaru dengan jari: tombol terlipat (seperti dengan ⌄). | Saat Anda menggulir dengan jari lebih dari satu layar di atas hasil terbaru, tombol terlipat (seperti dengan ⌄). | 動詞のない文 |
| インドネシア語 | 説明書 | "Simbol saya" | “Simbol saya” | 引用符をそろえた |
| 韓国語 | 5f57bd | ‘{0}’는 | ‘{0}’은(는) | {0} の終わりで助詞が変わる |
| 韓国語 | a1b6c0 | 새로운 읽는 방법으로 | 새로운 방식으로 읽어 | 「새로운 읽는 방법」は不自然 |
| 韓国語 | b20b6b | 맞습니까? | 맞나요? | 文体をそろえた |
| 韓国語 | 94c690 | 매개변수·극형식 곡선이 범위 안에 점이 없습니다 | 매개변수·극좌표 곡선의 점이 범위 안에 없습니다 | 主語が 2 つ。극형식 は複素数の極形式 |
| 韓国語 | 06b55d | 극형식 | 극좌표 | 극형식 は複素数の極形式で、曲線は 극좌표 |
| 韓国語 | 23bb69 | 극형식 | 극좌표 | 극형식 は複素数の極形式で、曲線は 극좌표 |
| 韓国語 | 5f4360 | 극형식 | 극좌표 | 극형식 は複素数の極形式で、曲線は 극좌표 |
| 韓国語 | 6e55be | 극형식 | 극좌표 | 극형식 は複素数の極形式で、曲線は 극좌표 |
| 韓国語 | 709ec6 | “… ÷ … の商” | ‘… ÷ … の商’ | 引用符をそろえた |
| 韓国語 | 079247 | 내지 않습니다 | 구하지 않습니다 | 「出しません」は不自然 |
| 韓国語 | a62dc0 | 휴대폰에서 실행하지 | 이 휴대폰에서 실행하지 | どの電話かが抜けていた |
| 韓国語 | 説明書 | 「도」 | ‘도’ | 引用符をそろえた |
| 韓国語 | 説明書 | '[[Not available on this device]]' | ‘[[Not available on this device]]’ | 引用符をそろえた |
| 韓国語 | 説明書 | 이유를 내고 돌리지 | 이유를 알리고 돌리지 | 「理由を出して」は不自然 |
| 韓国語 | 説明書 | 면적을 내지 않습니다 | 넓이를 구하지 않습니다 | 画面の言葉（넓이）と同じにした |
| 韓国語 | 説明書 | 극좌표의 면적은 | 극좌표의 넓이는 | 同じ |
| 韓国語 | 説明書 | 닫힌 매개변수의 선 | 닫힌 매개변수 곡선 | 不自然な言い方 |
| 中国語（台湾） | 94c690 | 極式 | 極座標 | 極式 は複素数の極形式で、曲線は 極座標 |
| 中国語（台湾） | 06b55d | 極式 | 極座標 | 極式 は複素数の極形式で、曲線は 極座標 |
| 中国語（台湾） | 23bb69 | 極式 | 極座標 | 極式 は複素数の極形式で、曲線は 極座標 |
| 中国語（台湾） | 6e55be | 極式 | 極座標 | 極式 は複素数の極形式で、曲線は 極座標 |
| 中国語（台湾） | 5f4360 | 極式 | 極座標 | 同じ |
| 中国語（台湾） | 394bf7 | 不繪製： | 無法繪製： | 「描きません」では理由が分からない |
| 中国語（台湾） | 85b67c | 代替自然顯示使用 | 用來代替自然顯示 | 語順 |
| 中国語（台湾） | b76661 | 對摺 | 對折 | 説明書とそろえた |
| 中国語（台湾） | 830b64 | 對摺 | 對折 | 説明書とそろえた |
| 中国語（台湾） | 7e8076 | 對摺 | 對折 | 説明書とそろえた |
| 中国語（台湾） | 説明書 | 時的設定歷史紀錄，並會提示 | 時的設定記錄下來，並會提示 | まとめての置きかえの誤り（動詞の「記錄」まで「歷史紀錄」になっていた） |
| 中国語（台湾） | 説明書 | 並告訴你已捨去 | 並告訴您已捨去 | ほかは 您 |
| 中国語（台湾） | 説明書 | ～（U+301C， | 〜（U+301C， | 字を説明する文で、別の字になっていた |
| 中国語（台湾） | 説明書 | 寫出（～ 為 | 寫出（〜 為 | 同じ |
| 中国語（台湾） | 説明書 | [[Copy as a table]]把 | [[Copy as a table]] 把 | 空白の抜け |

まとめて直した物：
- ドイツ語：コロンの後が完全な文なら大文字で始める（Duden の決まり）。画面 174 か所、説明書 12 か所。前は小文字と大文字が混じっていた（例：`Nicht berechenbar: der Grenzwert existiert nicht` → `Nicht berechenbar: Der Grenzwert existiert nicht`）。語句だけの所は小文字のまま。コロンの後が「Sie」になる 7 か所は、敬称の Sie と見分けがつかないので、別の主語に書き直した。今回変わった文だけでなく、同じ形の文を全部そろえた。
- スペイン語：`periodo` と `período` が混じっていたのを `período` に（画面 15 か所）。
- フランス語：`une espace` を、ふつうの人の言い方の `un espace` に（画面 5、説明書 5）。
- 中国語：`計算歷史紀錄` を `歷史紀錄` に（画面 3、説明書 9）。

## 検査
- `npm test` 合格。`node --test` の組 530 件：合格。
- check.yml の node・python の段：お金の道具（156 件。どれも「月数が整数になる」の言い換えだけ。承認 WORDS-232）と、ドイツ語の「Sie」の 2 段が 1 回目に落ち、直した後は合格。
- `reading-cross.cjs --names` は 10,315 式のうち 2 式で落ちる：`3 Li(0.4, 3) Li(0.4, 3)` と polylog の同じ形。値は正しいが、この機械では約 6 秒かかり、試験の上限 4 秒を超える。試験の上限は変えていない。
- 画面：twomeanings232 6、echo231 15、aspercent231 21、previeweq210 7、caswrong210 5、emb200 12、memwidth232 5、fitkept210 6、retention212-langs 63。
- 未実施：mutate-core、ratchet-guard の全部、ほかの画面の試験、全体試験、20 万桁、実機。

## 防ぐ試験
tests/refactor/i18n-forms.cjs に 6 つの決まりを足し、説明書も見るようにした：イタリア語の `quando tocca`、中国語の動詞の「歷史紀錄」と「你」、曲線の `極式`・`극형식`、`une espace`、ドイツ語のコロンの後の文。直す前の版では落ちることを確かめた。

## 読み方（頼み【2】）

| 打った式 | 前 | 後 |
|---|---|---|
| `90 m in h` | 2.286 h·m² | 1.5 h（分） |
| `90 m to h` | 断っていた | 1.5 h |
| `5 min 30'` | 150 ft·min | 「5 min 30 s か 5 min × 30 ft」と聞く |

決めた理由：長さを時間に変換することはないので、`m` は分しかない。`30'` は秒の書き間違いとフィートの 2 つがあるので聞く。
試験：core/test/two-meanings.test.ts TM05。

## 合わせ方で決めた事
言葉は、フランス語の `devises` だけ more-2c の方。PID の道具の数は next-232、「%」の書き方は 40b の決まり。
