# feature/next-40：アプリの中の文を自然な言い方に（残り 8 言語、列の 40 番、QCalc実装8、2026-12-27）

- 基点：feature/next-232 = ce295bb6。**次の版。** 文と説明書だけで、文の番号・動き・計算は変えていない。
- 直した文：約 1,690（うち 2 回目に 421。言語ごとの数は下の見出し）。説明書の中の同じ言葉も直した。

## 読んだ所と、読んでいない所
| | 英語 | ほかの 7 言語 |
|---|---|---|
| 計算画面・設定・Pro・データ・毎日の道具・通貨と単位・キー | 34 字以上を全部 | 34 字以上（中国語・韓国語は短い文も）を全部 |
| グラフ・図形・統計・メモ・公式・学ぶ・AR | 45 字以上を全部 | 60 字以上（中国語・韓国語は 22 字以上）を全部。インドネシア語の後半は 95 字以上だけ |
| IT の道具・CAD・AR | 45 字以上を全部 | 長さに関係なく全部（2 回目、12-27 夜） |
| 短い用語、同じ番号で場所によって文が違う物 | まだ（45 字未満） | 全部（2 回目） |
| 説明書 | 直した言葉の所だけ | 直した言葉の所だけ |

書いた人と読んだ人が同じ。別の人の読み合わせは実装2 の担当で、結果はまだ届いていない。

## 見つけた不具合（9 項目）
### W40-1（中、原因の種類：主 T）中国語の式で、掛け算の「·」が「、」になっていた

1. 発生原因：IT の道具（ベクトル、直線との距離、lerp、ベジェ、四元数、2D・3D の変換、互除法、素数、アーラン、信頼性、キャッシュ、勾配降下）の説明と途中の式 23 文。例：a·b が「a、b」、shx·y が「shx、y」と出て、並べた 2 つの物に読める。計算の値は正しい。main にもある。
2. 根本原因：区切りの「・／·」を中国語の「、」に変えたときに、式の中の「·」も変わったと見られる（変えたコミットは未確認）。
3. 既存の試験で見つからなかった理由：文の形の試験は、式の記号を英語と比べていなかった。
4. 暫定対策：23 文を直した（このブランチ）。
5. 恒久対策：(a) 言葉の一括の直しのあとに (c) を流す。(b) tests/refactor/i18n-forms.cjs の 8 が、「=」か「÷」のある英文より「·」が少ない文を止める。(c) 同じ試験。
6. 横展開：残りの 8 言語も同じ試験で見た。0 件。日本語（画面のコードの中の文）は見ていない。
7. 再発防止試験：i18n-forms.cjs の 8（直す前の中国語のファイルでは落ち、直した後は通る。正常な対照例は残りの 8 言語）。
8. 効果確認：実画面（Chromium、模擬サーバー）の「圖形、遊戲」のベクトルと 2D 変換で確かめた。実機は未実施。
9. 残存リスク：「=」も「÷」もない式と、ほかの記号（×、−）の抜けは、この試験では見えない。

### W40-2（中、原因の種類：主 T）フランス語・ポルトガル語の行列の区切りの説明が壊れていた
「;」の説明が「曲線の終わり」になっていた。前の回（2eda8da1）の一括の直し（線 → 曲線）が原因。行列の行の終わりに戻した。公開した版にはない。


## 直さずに残した物（決めたこと）
- 計算の答えの「答案／結果」（中国語）、「답／결과」（韓国語）：どちらも普通の言葉で、1 つの画面の中では混ざっていない。
- 問題集の答えは Antwort・réponse・risposta・resposta・jawaban のまま（計算の結果とは別の物）。
- 英語の「memo」（計算メモの 1 枚の名前）：画面のボタンの名前なので残した。
- 英語の「a month」「a year」：普通の言い方なので残した。1 行に 1 つは「one per line」にした。

## 期待値を変えた試験（どれも文だけ）
2 回目：money-tools 1 件（フランス語）・price-split 4 件（ポルトガル語、理由 W40。文のほかは同じ）、auto200（ドイツ語）。1 回目：money-tools 526 件・price-split 30 件（理由 W40。数・式・値が同じことを機械で確かめた）、previeweq210・caswrong210・intervalanswer210・link200（ドイツ語）、backup210・sys200・arfil210・ar200・names230・against-why（英語）。

## 試験（流したものだけ）
2 回目の後：短い検査 95 段のうち 93 段は合格、money-tools と price-split は上の 5 件を承認してから流し直して合格。文の形（74,336 文、「·」の検査を足した）・型・説明書の作り直し・against-why：合格。画面：auto200 12・sys200 11・names230 5・ar200 8・qrf220 6・review5-top210 5・trace200 4・arfil210 6・last8231 49、すべて合格。韓国語・ポルトガル語・中国語の道具 4 画面を目で見た。
1 回目の後（2eda8da1）：短い検査 95 段（説明書・型・ratchet・i18n-ids・money-tools 10,613 件・price-split 1,345 件・one-next8 136 件・文の形 74,336 文）：合格。画面：link200 9・previeweq210 7・caswrong210 5・backup210 14・intervalanswer210 10・avgtarget210 6・pnlfee210 5・targetnote231 130・statguard210 11・resetreplace221 3・wordslang231 9・statrange210 5・datetool210 6・vtable200 3・trace200 4・prac200 16・sys200 11・toolnum210 5・arfil210 6・ar200 8・names230 5・next8 65・last8231 49・qrf220 6・review5-top210 5、すべて合格。langinput210（10 言語 × 全道具）は 15 分で終わらず、最初の 1 項目（合格）だけ。残りは **まだ**
流していない物：全体試験、20 万桁、実機。

## ドイツ語（200 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 22 | Dieses Telefon | Dieses Handy | 「Telefon」は固定電話に聞こえる。スマホは「Handy」（画面に両方あった） |
| 20 | Konnte nicht berechnen: nicht definiert | Nicht berechenbar: nicht definiert | 「Konnte nicht berechnen:」は主語が無い。同じ意味の「Nicht berechenbar:」もあった |
| 49 | die Engine | der Rechenkern | 「Engine」「Rechen-Engine」「Rechenkern」の 3 つがあった。ドイツ語の「Rechenkern」に |
| 22 | Zu drehende Linie | Zu drehende Kurve | 同じ文の中で「Linie」と「Kurve」。関数のグラフの線は「Kurve」 |
| 4 | „{0}“ wurde als Dezimalzeichen gelesen | „{0}“ wurde als Dezimaltrennzeichen gelesen | 「Dezimalzeichen」と「Dezimaltrennzeichen」。Android と同じ方に |
| 3 | Die Flüssigkeit kann nicht höher als der Tank stehen (h ≤ H) | Die Flüssigkeit kann nicht höher als der Behälter stehen (h ≤ H) | 道具の名前は「Behälter」 |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 82681c | Auf einer Linie liegt der Punkt auf der Linie: x wird für die Ansicht gerundet, y exakt berechnet. Die Antworten berechnet die Engine: = exakt, ≈ gerundet. Kurvenl… | Auf einer Kurve bleibt der Punkt auf der Kurve: x wird für die Ansicht gerundet, y exakt berechnet. Die Ergebnisse berechnet der Rechenkern: = exakt, ≈ gerundet. Kurvenl… | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」）／「Engine」「Rechen-Engine」「Rechenkern」の 3 つがあった。ドイツ語の「Rechenkern」に／不自然な言い方／同じ文の中で「Linie」と「Kurve」。関数のグラフの線は「Kurve」 |
| 842820 | in der Antwort | im Ergebnis | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 930460 | Nach = den Ausdruck mit seiner Antwort im Feld behalten | Nach = den Ausdruck mit seinem Ergebnis im Feld behalten | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| d0682c | …r als einen Bildschirm über der neuesten Antwort mit dem Finger: Die Tasten klappen weg (wie mit ⌄). Zurück am Ende, ein Tippen auf das Feld, ⌃ oder eine Antwort im Feld holt sie zurück. Nich… | …r als einen Bildschirm über dem neuesten Ergebnis mit dem Finger: Die Tasten klappen weg (wie mit ⌄). Zurück am Ende, ein Tippen auf das Feld, ⌃ oder ein Ergebnis im Feld holt sie zurück. Nich… | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 815308 | …g, ein Operator rechnet mit der Antwort (ans) weiter; ⌫ oder ein Tipp… | …g, ein Operator rechnet mit dem Ergebnis (ans) weiter; ⌫ oder ein Tipp… | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 2facc8 | Konnte nicht genau berechnen: die Ziffern der Antwort gingen verloren, auch mit {0} Stellen | Nicht genau berechenbar: die Stellen des Ergebnisses gingen verloren, auch mit {0} Stellen | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」）／「Konnte nicht berechnen:」は主語が無い。同じ意味の「Nicht berechenbar:」もあった |
| 84072e | Konnte nicht genau berechnen: die Ziffern der Antwort gingen verloren, und die Rechnung mit mehr Stellen dauerte länger als das Zeitlimit | Nicht genau berechenbar: die Stellen des Ergebnisses gingen verloren, und die Rechnung mit mehr Stellen dauerte länger als das Zeitlimit | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」）／「Konnte nicht berechnen:」は主語が無い。同じ意味の「Nicht berechenbar:」もあった |
| 146155 | Schaltflächen unter der neuesten Antwort für das, was oft als Nächstes kommt: Details, Graph, Faktorisieren, Ableitung usw. | Schaltflächen unter dem neuesten Ergebnis für das, was oft als Nächstes kommt: Details, Graph, Faktorisieren, Ableitung usw. | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 906370 | Nächste Schritte unter der neuesten Antwort vorschlagen | Nächste Schritte unter dem neuesten Ergebnis vorschlagen | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 1adb9a | … Gerät“ folgt der Sprache des Telefons, auch wenn sie geändert wird; hat QCalc diese Sprache nicht, ist es auf Englisch. Eine in der Liste gewählte Sprache bleibt, wenn sich die Sprache des Telefons ändert. | … Gerät“ folgt der Sprache des Handys, auch wenn sie geändert wird; hat QCalc diese Sprache nicht, erscheint es auf Englisch. Eine in der Liste gewählte Sprache bleibt, wenn sich die Sprache des Handys ändert. | 「Telefon」は固定電話に聞こえる。スマホは「Handy」（画面に両方あった）／不自然な言い方 |
| 06c810 | …en Nullen. Jeder Schritt und die Antwort werden an jeder Zeile der Wah… | …en Nullen. Jeder Schritt und das Ergebnis werden an jeder Zeile der Wah… | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 83295a | …jedes kritischen Pfads steht in der Antwort; mit der größten, σ = {0} Tag… | …jedes kritischen Pfads steht im Ergebnis; mit der größten, σ = {0} Tag… | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 92bc43 | Diese Werte ergeben keine Zahl als Antwort (sie wäre unendlich oder keine Zahl: eine Division durch 0 oder unterwegs zu groß). Prüfe die Werte. | Diese Werte ergeben keine Zahl als Ergebnis (es wäre unendlich oder keine Zahl: eine Division durch 0 oder unterwegs zu groß). Prüfe die Werte. | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 46a185 | Keine Zahl als Antwort: {0} | Keine Zahl als Ergebnis: {0} | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 7a5ca2 | …sgrade). Mehrere Zeilen: eine Unabhängigkeitstafel, E = Zeilensumme × Spaltensumme ÷ Gesamt, (r − 1)(c − 1) Freiheitsgrade. Der obere p-Wert mit der Engine. Eine erwartete Anzahl unter … | …sgrade). Mehrere Zeilen: eine Kontingenztafel, E = Zeilensumme × Spaltensumme ÷ Gesamt, (r − 1)(c − 1) Freiheitsgrade. Der obere p-Wert mit dem Rechenkern. Eine erwartete Anzahl unter … | 「Engine」「Rechen-Engine」「Rechenkern」の 3 つがあった。ドイツ語の「Rechenkern」に／統計の決まった言葉は「Kontingenztafel」 |
| ea802d | Die ersten {0} Schritte lassen sich einzeln ansehen; die Antwort gilt nach allen {1}. | Die ersten {0} Schritte lassen sich einzeln ansehen; das Ergebnis gilt nach allen {1}. | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| af220e | Tippe auf ein Element, einen Bereich oder einen Teil der Antwort: Was zusammengehört, leuchtet gemeinsam auf. | Tippe auf ein Element, einen Bereich oder einen Teil des Ergebnisses: Was zusammengehört, leuchtet gemeinsam auf. | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 3842ee | nicht in der Antwort | nicht im Ergebnis | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 062072 | Teil der Antwort | Teil des Ergebnisses | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 141bd2 | nicht Teil der Antwort | nicht Teil des Ergebnisses | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 351c25 | Tippe auf einen Term der Antwort oder eine Zelle: Rahmen, Term und Minterme leuchten gemeinsam auf. | Tippe auf einen Term des Ergebnisses oder eine Zelle: Rahmen, Term und Minterme leuchten gemeinsam auf. | 計算の答えは「Ergebnis」（問題集の答えだけ「Antwort」） |
| 462740 | An „Meine Zeichen“ angeheftet: {0}. {1} wurde gelöst (höchstens 20) | An „Meine Zeichen“ angeheftet: {0}. {1} wurde entfernt (höchstens 20) | 「gelöst」は「解いた」と読める |
| 5143a4 | …Lösche einige lange Zeilen im Rechenverlauf oder in den Notizen und… | …Lösche einige lange Zeilen im Verlauf oder in den Notizen und… | 言葉（ほかは「3D-Test」「Verlauf」「Figuren」。文法も） |
| c61967 | Ein Rechner, der aussieht, wie du magst – die Tasten bleiben, wo sie sind | Ein Rechner, der so aussieht, wie du es magst – die Tasten bleiben, wo sie sind | 言葉（ほかは「3D-Test」「Verlauf」「Figuren」。文法も） |
| e52f8b | Dein Kauf von QCalc Pro wird nicht entfernt (auch nicht die kostenlose 3D-Probe und die Zeichen, was du gesehen hast). Danach erscheint kurz „Rückgängig“. | Dein Kauf von QCalc Pro wird nicht entfernt (auch nicht der kostenlose 3D-Test und was du schon gesehen hast). Danach erscheint kurz „Rückgängig“. | 言葉（ほかは「3D-Test」「Verlauf」「Figuren」。文法も） |
| 548cb7 | 3D-Graphen können einmal kostenlos ausprobiert werden: ⟳ 3D in einem Graphen oder „In 3D ansehen“ bei den Formen | 3D-Graphen können einmal kostenlos ausprobiert werden: ⟳ 3D in einem Graphen oder „In 3D ansehen“ bei den Figuren | 言葉（ほかは「3D-Test」「Verlauf」「Figuren」。文法も） |
| dce3ee | Gib die Kurse und die Aktien ein | Gib die Kurse und die Anzahl der Aktien ein | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| c886d8 | Die Aktien müssen eine ganze Zahl über 0 sein | Die Anzahl der Aktien muss eine ganze Zahl über 0 sein | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 9ac86a | Gib die zu kaufenden Aktien ein | Gib die Anzahl der zu kaufenden Aktien ein | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 4a1eab | Die Aktien als Sicherheit müssen eine Zahl sein | Der Wert der Aktien als Sicherheit muss eine Zahl sein | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 5266d6 | Die Jahre müssen über 0 liegen | Die Anzahl der Jahre muss über 0 liegen | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 902509 | Die Tage müssen eine ganze Zahl über 0 sein | Die Anzahl der Tage muss eine ganze Zahl über 0 sein | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| ec8cd0 | der Kurs muss um so viel mehr fallen, um die Gewinnschwelle zu erreichen | so weit muss der Kurs noch fallen, um die Gewinnschwelle zu erreichen | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 0cfc8d | der Kurs muss um so viel mehr steigen, um die Gewinnschwelle zu erreichen | so weit muss der Kurs noch steigen, um die Gewinnschwelle zu erreichen | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 10964f | Die Aktien müssen eine Zahl über 0 sein | Die Anzahl der Aktien muss über 0 liegen | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| ae1b7e | Deine Körper auf einem 3D-Drucker ausdrucken | Deine Körper mit einem 3D-Drucker drucken | 言葉（ほかは「3D-Test」「Verlauf」「Figuren」。文法も） |
| c54603 | Die Jahre müssen ganze Monate ergeben: 35 oder 2,5 | Die Laufzeit muss volle Monate ergeben: 35 oder 2,5 | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 09bff3 | Die Jahre müssen ganze Monate ergeben: 20 oder 2,5 | Die Laufzeit muss volle Monate ergeben: 20 oder 2,5 | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| 177436 | Die Tage müssen eine ganze Zahl sein, z. B. 100 oder −30 | Die Anzahl der Tage muss eine ganze Zahl sein, z. B. 100 oder −30 | 「Die Aktien / Tage / Jahre müssen eine Zahl sein」は数え方が不自然。「Die Anzahl …」に |
| f789e8 | …em Test (als Bruch oder mit 3 Dezimalen) | …em Test (als Bruch oder mit 3 Nachkommastellen) | 言葉（ほかの画面と同じ名前に） |
| ab7afb | Der Hostteil hat 32 − Präfix Bits; alles 0 (Netz) und alles 1 (Broadcast) bekommen keine Hosts | Der Hostteil hat 32 − Präfix Bits; alles 0 (Netz) und alles 1 (Broadcast) werden nicht an Hosts vergeben | 不自然な言い方 |
| 674ad9 | Einmal mit einer Münze einstellen; eine Länge oder einen Winkel messen und in Formen, Tanks, Notizen oder im Verlauf verwenden | Einmal mit einer Münze einstellen; eine Länge oder einen Winkel messen und in Figuren, Behältern, Notizen oder im Verlauf verwenden | 言葉（ほかの画面と同じ名前に） |
| e533a2 | Brüche und Wurzeln bleiben exakt (1/3, √2), ≈ gibt die Dezimalzahl; die Chips oben stellen Genauigkeit und Form ein. | Brüche und Wurzeln bleiben exakt (1/3, √2), ≈ gibt die Dezimalzahl; die Schaltflächen oben stellen Genauigkeit und Form ein. | 言葉（ほかの画面と同じ名前に） |
| 44073a | Die Chips oben auf dem Bildschirm: Winkel, exakt oder näherungsweise, Zahlensystem, Stellen | Die Schaltflächen oben auf dem Bildschirm: Winkel, exakt oder näherungsweise, Zahlensystem, Stellen | 言葉（ほかの画面と同じ名前に） |
| 126596 | Ein Fahrradrad von 70 cm fährt pro Umdrehung π × 70 ≈ 220 cm. | Ein Rad mit 70 cm Durchmesser legt pro Umdrehung π × 70 ≈ 220 cm zurück. | 不自然な言い方 |
| 6bc64a | Den Durchmesser als r nehmen: Ein Kreis mit 10 Durchmesser hat π × 5², nicht π × 10². | Den Durchmesser als r nehmen: Ein Kreis mit dem Durchmesser 10 hat die Fläche π × 5², nicht π × 10². | 不自然な言い方 |
| 6b1f06 | Ein Pfeil mit Länge und Richtung; das Skalarprodukt sagt, wie sehr zwei Pfeile gleich zeigen. | Ein Pfeil mit Länge und Richtung; das Skalarprodukt sagt, wie sehr zwei Pfeile in dieselbe Richtung zeigen. | 不自然な言い方 |
| 84cc2e | Jede Rate ist gleich; anfangs ist sie meist Zins, später meist Tilgung. | Jede Rate ist gleich; anfangs besteht sie vor allem aus Zinsen, später vor allem aus Tilgung. | 不自然な言い方 |
| ee303c | …inheit, gerundet auf so viele geltende Ziffern wie die eingegebenen Werte (die wenigsten). | …inheit, gerundet auf so viele signifikante Stellen, wie der eingegebene Wert mit den wenigsten Stellen hat. | 言葉（ほかの画面と同じ名前に） |
| e65849 | ✓ tippen, wenn alle Ecken drin sind (3 oder mehr). Die Fläche ist der Boden von oben gesehen. | ✓ tippen, wenn alle Ecken gesetzt sind (3 oder mehr). Die Fläche ist der Boden von oben gesehen. | 不自然な言い方 |
| 7085ff | sin x und sein Taylorpolynom x − x³/3! + x⁵/5! − …: mehr Glieder folgen sin x weiter (x im Bogenmaß) | sin x und sein Taylorpolynom x − x³/3! + x⁵/5! − …: mit mehr Gliedern folgt es sin x weiter (x im Bogenmaß) | 意味が通らない |
| b89554 | In der Regel nicht verstanden: {0} | Dieser Teil der Regel wurde nicht verstanden: {0} | 「In der Regel」は「普通は」と読める |
| c41647 | ein Leerraum in der Zeile (kein Zeilenumbruch) | ein Leerraumzeichen in der Zeile (kein Zeilenumbruch) | 文字の説明なので「Leerraumzeichen」 |
| 1282c4 | ein Zeichen, das kein Leerraum in der Zeile ist | ein Zeichen, das kein Leerraumzeichen in der Zeile ist | 同じ |
| bba668 | Zeile {0}: „{1}“ ohne seinen Anfang | Zeile {0}: „{1}“ ohne den zugehörigen Anfang | 自然な言い方に |
| ed745e | Nach {0} Schritten angehalten (eine Schleife ohne Ende?) | Nach {0} Schritten angehalten (eine Endlosschleife?) | 決まった言葉「Endlosschleife」 |
| e41996 | Nicht gezeichnet: {0} Blöcke oder Verweise, zu tief verschachtelt oder in sich selbst | Nicht gezeichnet: {0} Blöcke oder Verweise, die zu tief verschachtelt sind oder sich selbst enthalten | 「oder in sich selbst」は文として切れていた |
| d4679a | Funktionspunkte | Function Points | 図の名前「Function Points nach Typ」と同じ言葉に（ドイツ語でも英語のまま使う） |
| 93df95 | Erst eine Formel mit einem "=" schreiben | Erst eine Formel mit einem „=“ schreiben | ほかの文と同じ引用符 |
| 77d10b | Schreibe ein "=" in die Formel: F = m a | Schreibe ein „=“ in die Formel: F = m a | 同じ |
| 632cad | Bis zu 200000 signifikante Stellen (kostenlos: bis 1000) | Bis zu 200.000 signifikante Stellen (kostenlos: bis 1000) | ほかの文と同じ桁の区切り |
| 33255b | … Stichprobe von n höchstens c Fehler hat: Pa = Σₖ₌₀..c C(n, k)·pᵏ·(1 … | … Stichprobe von n höchstens c fehlerhafte Teile enthält: Pa = Σₖ₌₀..c C(n, k)·pᵏ·(1 … | 数えるのは不良品の数 |
| 4ff3d1 | Jede Kante wird immer wieder entspannt (höchstens n − 1 Runden): d(… | Jede Kante wird immer wieder relaxiert (höchstens n − 1 Runden): d(… | 同じ道具の中で「relaxiert」と 2 つ。「entspannt」は「くつろぐ」 |
| 949ef6 | …itätsbit macht die Anzahl der 1en gerade (ungerade Parität: u… | …itätsbit macht die Anzahl der Einsen gerade (ungerade Parität: u… | 同じ |
| 686b03 | Ein Knoten lässt sich mit dem Finger verschieben. Ein Tippen auf einen Knoten oder eine Kante hebt ihn hier und in den Tabellen hervor. | Ein Knoten lässt sich mit dem Finger verschieben. Tippe auf einen Knoten oder eine Kante, um sie hier und in den Tabellen hervorzuheben. | 「ihn」が「Kante」に合っていなかった |
| 0aa6ed | die Anzahl der 1 ist ein Vielfaches von 3 | die Anzahl der Einsen ist ein Vielfaches von 3 | 同じ |
| 529563 | die Ausgabe ist 1, wenn die letzten zwei Eingaben 1 sind | die Ausgabe ist 1, wenn die letzten zwei Eingaben Einsen sind | 同じ |
| 1b389c | die Ausgabe ist 1, solange die Anzahl der 1 ungerade ist | die Ausgabe ist 1, solange die Anzahl der Einsen ungerade ist | 同じ |
| 00aa77 | Mealy: zwei 1 hintereinander | Mealy: zwei Einsen hintereinander | 数の 1 の複数は「Einsen」 |
| a15d89 | Moore: ungerade Anzahl von 1 | Moore: ungerade Anzahl von Einsen | 同じ |
| b7f68a | Anzahl der 1 durch 3 teilbar | Anzahl der Einsen durch 3 teilbar | 同じ |
| c2ab1b | … ein ganz anderer Wert. SHA-1 ist für Kollisionen gebrochen: nur zum Abgleich m… | … ein ganz anderer Wert. SHA-1 gilt bei Kollisionen als gebrochen: nur zum Abgleich m… | 「für Kollisionen gebrochen」は不自然 |
| e0c833 | Erweiterte Matrix [A \| b] (eine Zeile je Zeile) | Erweiterte Matrix [A \| b] (eine Matrixzeile je Zeile) | 「1 行に 1 行」で意味が分からなかった |
| e70e76 | Matrix (eine Zeile je Zeile) | Matrix (eine Matrixzeile je Zeile) | 同じ |
| 4dcb58 | Beobachtet (eine Zeile je Zeile) | Beobachtet (eine Tabellenzeile je Zeile) | 同じ |
| bd6b0e | Zeilen von Bits (eine Zeile je Zeile) | Zeilen von Bits (eine je Zeile) | 同じ |
| bf0a6a | Der Bereich zwischen der Linie und der Achse | Der Bereich zwischen der Kurve und der Achse | 関数のグラフの線は「Kurve」 |
| 5a9bee | Art der Linie | Art der Kurve | 同じ |
| c23665 | Schritt prüfen (größer als 0, höchstens 100 000 Schritte) | Schritt prüfen (größer als 0, höchstens 100.000 Schritte) | 同じ |
| ba14a6 | Zeile {0}: jede Zelle sind zwei Auszahlungen „3,3“ (Zeilenspieler, Spaltenspieler) | Zeile {0}: jede Zelle enthält zwei Auszahlungen „3,3“ (Zeilenspieler, Spaltenspieler) | 同じ |

## フランス語（225 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 19 | Tapez d’abord votre réponse | Saisissez d’abord votre réponse | 「tapez」と「saisissez」がまざっていた。多い方に |
| 5 | Saisie manuel | Saisie mathématique | 「saisie manuel」は「手で入力」の書き誤りに見える |
| 15 | Utiliser les fonctions Pro | Utiliser les fonctionnalités Pro | Pro の機能の「fonction」と「fonctionnalité」。数学の関数（fonction）とまぎれない方に |
| 3 | RPN | NPI | 同じ物が「RPN」と「NPI」。フランス語は NPI |
| 24 | Ligne à faire tourner | Courbe à faire tourner | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 8 | écart-type | écart type | 「écart-type」と「écart type」 |
| 2 | Aucun point de la zone tracée ne vérifie les conditions | Aucun point de la plage tracée ne vérifie les conditions | 「zone」と「plage」 |
| 3 | Écart-type (population) | Écart type (population) | 「écart-type」と「écart type」の 2 つがあった |
| 4 | Partie enclose | Partie délimitée | ほかの文は「délimitée」 |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 3a1545 | … valeurs et vecteurs propres, fractions partielles et formes exactes des intégrales, sommes et limites ; une réponse qui ne passe pas sa vérification n’est pas affichée | … valeurs et vecteurs propres, éléments simples et formes exactes des intégrales, sommes et limites ; un résultat qui ne passe pas sa vérification n’est pas affiché | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった／教科書の言葉は「éléments simples」（英語の直訳だった） |
| d81d0a | Calcul impossible : les deux moteurs de calcul ont donné des réponses différentes | Calcul impossible : les deux moteurs de calcul ont donné des résultats différents | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 475df4 | Calcul impossible : la réponse trouvée n’a pas passé sa vérification | Calcul impossible : le résultat trouvé n’a pas passé sa vérification | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 07f132 | Des réponses de cette session ont été calculées avec | Des résultats de cette session ont été calculés ainsi | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった／文が「avec」で切れていた |
| 82681c | Sur une courbe, le point est sur la courbe : son x est arrondi pour la vue et son y calculé exactement. Les réponses sont calculées par le moteur : = exact, ≈ a… | Sur une courbe, le point reste sur la courbe : son x est arrondi pour la vue et son y calculé exactement. Les résultats sont calculés par le moteur : = exact, ≈ a… | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった／意味・言葉 |
| 842820 | dans la réponse | dans le résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| d84d33 | Utiliser la réponse | Utiliser le résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 346e2c | Copier la réponse | Copier le résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| b06e28 | Arrondir en cours de calcul : garder tous les chiffres et arrondir la réponse. | Arrondir en cours de calcul : garder tous les chiffres et arrondir le résultat. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 150a8a | Fait avec QCalc ; chaque réponse a été calculée par son moteur de calcul | Fait avec QCalc ; chaque résultat a été calculé par son moteur de calcul | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| b21aef | Pas de réponse : {0}. Vérifiez les valeurs et leurs signes | Pas de résultat : {0}. Vérifiez les valeurs et leurs signes | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 3e0b6b | Pas de réponse : remise dans la formule, la valeur trouvée ne redonne pas les valeurs saisies | Pas de résultat : remise dans la formule, la valeur trouvée ne redonne pas les valeurs saisies | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| bf465a | Angles depuis la normale (la perpendiculaire à la surface) ; pas de réponse en cas de réflexion totale | Angles depuis la normale (la perpendiculaire à la surface) ; pas de résultat en cas de réflexion totale | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 89cdbe | Pas de réponse réelle pour ces valeurs | Pas de résultat réel pour ces valeurs | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| ee303c | … affichée à côté de sa case. La réponse est dans cette unité, arrondie à autant de chiffres significatifs que les valeurs saisies (le moins). | … affichée à côté de sa case. Le résultat est dans cette unité, arrondi à autant de chiffres significatifs que la valeur saisie qui en a le moins. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった／意味・言葉 |
| 930460 | Après =, garder l’expression dans le champ avec sa réponse | Après =, garder l’expression dans le champ avec son résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| d0682c | Plus d’un écran au-dessus de la réponse la plus récente avec le doigt : les touches se replient (comme avec ⌄). Elles reviennent en bas de l’historique, en touchant le champ, avec ⌃ ou en mettant une réponse dans le champ. Pas en paysage… | Plus d’un écran au-dessus du résultat le plus récent avec le doigt : les touches se replient (comme avec ⌄). Elles reviennent en bas de l’historique, en touchant le champ, avec ⌃ ou en mettant un résultat dans le champ. Pas en paysage… | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 815308 | … opérateur continue à partir de la réponse (ans) ; ⌫ ou un toucher sur l… | … opérateur continue à partir du résultat (ans) ; ⌫ ou un toucher sur l… | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 2facc8 | Calcul exact impossible : la réponse a perdu ses chiffres, même avec {0} chiffres | Calcul exact impossible : le résultat a perdu ses chiffres, même avec {0} chiffres | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 84072e | Calcul exact impossible : la réponse a perdu ses chiffres, et le calcul avec plus de chiffres a dépassé la limite de temps | Calcul exact impossible : le résultat a perdu ses chiffres, et le calcul avec plus de chiffres a dépassé la durée maximale | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった／意味・言葉 |
| 146155 | Des boutons sous la dernière réponse pour ce qu’on fait souvent ensuite : détails, graphique, factoriser, dérivée, etc. | Des boutons sous le dernier résultat pour ce qu’on fait souvent ensuite : détails, graphique, factoriser, dérivée, etc. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 906370 | Proposer les étapes suivantes sous la dernière réponse | Proposer les étapes suivantes sous le dernier résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 2d97f2 | C’est long : appuyez sur « Calculer » (avec la limite de temps des réglages) ou essayez un degré plus petit | C’est long : appuyez sur « Calculer » (avec la durée maximale des paramètres) ou essayez un degré plus petit | 設定は「Paramètres」（画面の名前）。「Réglages rapides」は Android の名前なので残す／意味・言葉 |
| 06c810 | …artir des 0. Chaque étape et la réponse sont vérifiées sur chaque ligne de la table… | …artir des 0. Chaque étape et le résultat sont vérifiés sur chaque ligne de la table… | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 83295a | …que chemin critique est dans la réponse ; avec le plus grand, σ = {0}… | …que chemin critique est dans le résultat ; avec le plus grand, σ = {0}… | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 92bc43 | Ces valeurs ne donnent pas de nombre comme réponse (elle serait infinie ou non numérique : une division par 0, ou trop grande en cours de route). Vérifiez les valeurs. | Ces valeurs ne donnent pas de nombre comme résultat (il serait infini ou non numérique : une division par 0, ou trop grande en cours de route). Vérifiez les valeurs. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 46a185 | La réponse n’est pas un nombre : {0} | Le résultat n’est pas un nombre : {0} | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| ea802d | Les {0} premières étapes se parcourent une à une ; la réponse est après les {1}. | Les {0} premières étapes se parcourent une à une ; le résultat vient après les {1}. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| af220e | Touchez un élément, une région ou une partie de la réponse : ils s’allument ensemble. | Touchez un élément, une région ou une partie du résultat : ils s’allument ensemble. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 3842ee | pas dans la réponse | pas dans le résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 062072 | partie de la réponse | partie du résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 141bd2 | hors de la réponse | hors du résultat | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 351c25 | Touchez un terme de la réponse ou une case : le cadre, le terme et les mintermes s’allument ensemble. | Touchez un terme du résultat ou une case : le cadre, le terme et les mintermes s’allument ensemble. | 計算の答えは「résultat」（問題集の答えだけ「réponse」）。画面に両方あった |
| 34bf1a | 84 monnaies : Amérique du Sud, Asie, Moyen-Orient et Europe ont été ajoutés. Cherchez monnaies et unités par pays, nom ou symbole | 84 devises : Amérique du Sud, Asie, Moyen-Orient et Europe ont été ajoutés. Cherchez devises et unités par pays, nom ou symbole | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| 4ccaf8 | Utilisé quand le moteur ne trouve pas une intégrale, une limite, une somme ou une équation, et pour les valeurs propres, les transformées de Laplace et les fractions partielles | Utilisé quand le moteur ne peut pas calculer une intégrale, une limite ou une somme, ni résoudre une équation, et pour les valeurs propres, les transformées de Laplace et les éléments simples | 教科書の言葉は「éléments simples」（英語の直訳だった）／方程式は「見つける」ではなく「解く」 |
| f03782 | Une valeur de la pile est trop longue pour être utilisée sans sa ligne de l’historique (Retirer l’enlève) | Une valeur de la pile est trop longue pour être utilisée sans sa ligne de l’historique (« Retirer » l’enlève) | 文法・言葉 |
| 5544d2 | Le graphe 3D et un curseur qui bouge en image animée (GIF), et des images des graphes en pleine résolution | Le graphique 3D et un curseur qui bouge en image animée (GIF), et des images des graphiques en pleine résolution | 関数のグラフは「graphique」（「graphe」はグラフ理論） |
| a389bf | Pour les graphes, tableaux et résultats partagés ou enregistrés en image. Aucune adresse ni aucun lien n’y est mis | Pour les graphiques, tableaux et résultats partagés ou enregistrés en image. Aucune adresse ni aucun lien n’y est mis | 関数のグラフは「graphique」（「graphe」はグラフ理論） |
| 59da10 | Rien n’a été modifié : les données n’ont pas pu être enregistrées (le stockage de QCalc est plein). Ce qui était là avant a été remis. | Rien n’a été modifié : les données n’ont pas pu être enregistrées (le stockage de QCalc est plein). Ce qui était là avant a été rétabli. | 「前にあった物を remis」は不自然。「rétabli」に |
| 0329b7 | Une partie de ce qui était là avant n’a pas pu être remise. | Une partie de ce qui était là avant n’a pas pu être rétablie. | 「前にあった物を remis」は不自然。「rétabli」に |
| d64e92 | Variables et fonctions non remises : {0}. Recréez-les dans Listes › Vos définitions. | Variables et fonctions non rétablies : {0}. Recréez-les dans Listes › Vos définitions. | 「前にあった物を remis」は不自然。「rétabli」に |
| f2768d | …it là avant n’est pas encore remise. Le reste le sera à la proch… | …it là avant n’est pas encore rétablie. Le reste le sera à la proch… | 「前にあった物を remis」は不自然。「rétabli」に |
| 303573 | La dernière modification de vos données (Tout réinitialiser ou Importer des données…) ne s’est pas terminée : ce qui était là avant a été remis. | La dernière modification de vos données (Tout réinitialiser ou Importer des données…) ne s’est pas terminée : ce qui était là avant a été rétabli. | 「前にあった物を remis」は不自然。「rétabli」に |
| 5793c2 | #{0} a été calculé avec les réglages d’avant le changement ; = le recalcule | #{0} a été calculé avec les paramètres d’avant le changement ; = le recalcule | 設定の画面の名前は「Paramètres」 |
| 3857d9 | Historique, notes, variables, réglages, suivi d’étude : vous choisissez ; QCalc Pro reste | Historique, notes, variables, paramètres, suivi d’étude : vous choisissez ; QCalc Pro reste | 設定の画面の名前は「Paramètres」 |
| 061fcc | Réglages : comme au premier lancement (la langue de l’appareil), avec ce que gardent les outils et le graphique | Paramètres : comme au premier lancement (la langue de l’appareil), avec ce que gardent les outils et le graphique | 設定の画面の名前は「Paramètres」 |
| 769711 | …e peut avoir une unité ou une monnaie (3 kg, 120 JPY). Touchez le … | …e peut avoir une unité ou une devise (3 kg, 120 JPY). Touchez le … | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| 633222 | Actions étrangères dans votre monnaie | Actions étrangères dans votre devise | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| dce3ee | Saisissez les prix et les actions | Saisissez les prix et le nombre d’actions | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 4ca804 | Ligne {0} : écrivez un prix et les actions, comme 1000 100 | Ligne {0} : écrivez un prix et un nombre d’actions, comme 1000 100 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 223282 | arrondi à {0} actions supérieur | arrondi au supérieur, à {0} actions | 文法・言葉 |
| 9ac86a | Saisissez les actions à acheter | Saisissez le nombre d’actions à acheter | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 36ba1f | arrondi vers le bas depuis {0} pour atteindre l’objectif | arrondi vers le bas depuis {0} pour atteindre la cible | 文法・言葉 |
| df6079 | arrondi vers le haut depuis {0} pour atteindre l’objectif | arrondi vers le haut depuis {0} pour atteindre la cible | 文法・言葉 |
| c2e77d | Les espèces doivent être un nombre | Le montant en espèces doit être un nombre | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 4a1eab | Les titres en garantie doivent être un nombre | La valeur des titres en garantie doit être un nombre | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 5266d6 | Les années doivent être supérieures à 0 | Le nombre d’années doit être supérieur à 0 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 902509 | Les jours doivent être un entier supérieur à 0 | Le nombre de jours doit être un entier supérieur à 0 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| ec8cd0 | le cours doit baisser d’autant plus pour atteindre le point mort | baisse encore nécessaire pour atteindre le point mort | 「d’autant plus」は「それだけいっそう」で意味が違う |
| 0cfc8d | le cours doit monter d’autant plus pour atteindre le point mort | hausse encore nécessaire pour atteindre le point mort | 「d’autant plus」は「それだけいっそう」で意味が違う |
| 85c4d6 | Monnaie de l’action | Devise de l’action | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| 89cc57 | Écrivez la monnaie par son code, comme USD | Écrivez la devise par son code, comme USD | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| cd2a8c | Choisissez une autre monnaie que la vôtre | Choisissez une autre devise que la vôtre | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| 4d4876 | Saisissez le cours et les actions | Saisissez le cours et le nombre d’actions | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 57eff2 | Faire varier une lettre comme a dans a sin(x) cos(y) avec un curseur dans le graphe 3D (gratuit en 2D) | Faire varier une lettre comme a dans a sin(x) cos(y) avec un curseur dans le graphique 3D (gratuit en 2D) | 関数のグラフは「graphique」（「graphe」はグラフ理論） |
| e574ec | …endiculaires à l’axe) ou les coquilles (parallèles à l’axe) dont l… | …endiculaires à l’axe) ou les cylindres (parallèles à l’axe) dont l… | 文法・言葉 |
| 32a89f | Disques ou coquilles dans le graphique ; V = 2π d A | Disques ou cylindres dans le graphique ; V = 2π d A | 文法・言葉 |
| f040dc | La remise est déduite d’abord, puis la taxe ajoutée ; le résultat est arrondi à l’unité de la monnaie comme choisi. | La remise est déduite d’abord, puis la taxe ajoutée ; le résultat est arrondi à l’unité de la devise, comme choisi. | 通貨の「monnaie」と「devise」。両替と単位の画面の「devise」に |
| 85d925 | Saisissez le montant, l’intérêt et les années | Saisissez le montant, l’intérêt et la durée en années | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| c54603 | Les années doivent faire des mois entiers : 35 ou 2,5 | La durée doit faire un nombre entier de mois : 35 ou 2,5 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 09bff3 | Les années doivent faire des mois entiers : 20 ou 2,5 | La durée doit faire un nombre entier de mois : 20 ou 2,5 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| 177436 | Les jours doivent être un entier, comme 100 ou −30 | Le nombre de jours doit être un entier, comme 100 ou −30 | 「Les jours / les actions doivent être un nombre」は不自然。「Le nombre de …」に |
| d4ffda | Avec les touches NPI (Réglages) : {0} | Avec les touches NPI (Paramètres) : {0} | 設定の画面の名前は「Paramètres」 |
| 393822 | Calcul impossible : la limite de temps a été dépassée, aussi avec Giac | Calcul impossible : la durée maximale a été dépassée, même avec Giac | 意味・言葉 |
| 674ad9 | Réglé une fois avec une pièce ; mesurez une longueur ou un angle et utilisez-le dans Formes, réservoirs, notes ou l’historique | Réglé une fois avec une pièce ; mesurez une longueur ou un angle et utilisez-le dans Formes, cuves, notes ou l’historique | 意味・言葉 |
| 81db3b | (« … » : {0} lignes étaient trop longues et ont été arrêtées) | (« … » : le calcul de {0} lignes a pris trop de temps et a été arrêté) | 意味・言葉 |
| 4181be | Avec ce pas, la fin n’est jamais atteinte : change le signe du pas | Avec ce pas, la fin n’est jamais atteinte : changez le signe du pas | 文法の誤り（vous の形に） |
| 5df412 | Le calcul précédent est en cours : = à nouveau quand il est fini | Le calcul précédent est en cours : appuyez de nouveau sur = quand il est fini | 意味・言葉 |
| e533a2 | Fractions et racines restent exactes (1/3, √2), ≈ donne le décimal ; les puces en haut règlent la précision et la forme. | Fractions et racines restent exactes (1/3, √2), ≈ donne le décimal ; les boutons en haut règlent la précision et la forme. | 意味・言葉 |
| 44073a | Les puces en haut de l’écran : angle, exact ou approché, base, chiffres | Les boutons en haut de l’écran : angle, exact ou approché, base, chiffres | 意味・言葉 |
| 78941a | Une carte s’ouvre aussi en maintenant une touche (sin, √, ∫…), avec 📖 dans les listes et avec « ? » dans un outil. | Une carte s’ouvre aussi par un appui long sur une touche (sin, √, ∫…), avec 📖 dans les listes et avec « ? » dans un outil. | 意味・言葉 |
| 84cc2e | Chaque mensualité est la même ; au début c’est surtout des intérêts, ensuite surtout du capital. | Chaque mensualité est la même ; au début, elle se compose surtout d’intérêts, ensuite surtout de capital. | 意味・言葉 |
| 7085ff | sin x et son polynôme de Taylor x − x³/3! + x⁵/5! − … : plus de termes suivent sin x plus loin (x en radians) | sin x et son polynôme de Taylor x − x³/3! + x⁵/5! − … : avec plus de termes, il suit sin x plus loin (x en radians) | 意味・言葉 |
| 0ce556 | « {0} » est une colonne de formule : les valeurs collées dedans n’ont pas été mises | « {0} » est une colonne de formule : les valeurs collées dedans ont été laissées de côté | 意味・言葉 |
| 4dd1e6 | Un tableau a au plus {0} colonnes et {1} lignes : ce qui ne tenait pas a été laissé | Un tableau a au plus {0} colonnes et {1} lignes : ce qui ne tenait pas a été laissé de côté | 意味・言葉 |
| 408eab | …les lignes du dessous (dans ce mémo), « ans » est la ligne du des… | …les lignes du dessous (dans cette note), « ans » est la ligne du des… | 意味・言葉 |
| 3950d5 | …iez vérifier ce que vous avez tapé. Cela peut être désactivé dan… | …iez vérifier ce que vous avez saisi. Cela peut être désactivé dan… | 意味・言葉 |
| b132bc | {0} a une valeur propre (une variable de l’utilisateur). Ici, c’est quand même l’inconnue | {0} a sa propre valeur (une variable de l’utilisateur). Ici, c’est quand même l’inconnue | 「valeur propre」は数学では「固有値」 |
| f4589d | La région est coupée au bord de la zone tracée : élargissez la zone du graphique. Les valeurs ci-dessous sont celles de l’intérieur. | La région est coupée au bord de la plage tracée : élargissez la plage du graphique. Les valeurs ci-dessous sont celles de l’intérieur. | 意味・言葉／「zone」と「plage」 |
| 205e00 | C’est long : touchez à nouveau « Aire » pour la calculer avec tout le temps limite | C’est long : touchez à nouveau « Aire » pour la calculer avec toute la durée maximale | 意味・言葉 |
| 0ffa73 | Méthode des rondelles (anneaux fins empilés le long de l’axe) : V = π∫(R² − r²) dx (R, r : distances de la courbe extérieure et intérieure à l’axe) | Méthode des anneaux (anneaux fins empilés le long de l’axe) : V = π∫(R² − r²) dx (R, r : distances de la courbe extérieure et intérieure à l’axe) | 意味・言葉 |
| 5a3303 | Méthode des tubes (cylindres fins autour de l’axe) : V = 2π∫ρ h dρ (ρ : distance à l’axe, h : hauteur de la région à cet endroit) | Méthode des cylindres (cylindres fins autour de l’axe) : V = 2π∫ρ h dρ (ρ : distance à l’axe, h : hauteur de la région à cet endroit) | 意味・言葉 |
| b6c9a0 | {0} a une valeur propre (une variable de l’utilisateu… | {0} a sa propre valeur (une variable de l’utilisateu… | 「valeur propre」は数学では「固有値」 |
| 9a33b4 | …aux Réglages rapides. Appuyez de manière prolongée sur l’icône de QCalc pour Nou… | …aux Réglages rapides. Appuyez longuement sur l’icône de QCalc pour Nou… | 意味・言葉 |
| 01e961 | Ligne {0} : saisissez la position et la taille (ou videz la ligne) | Ligne {0} : saisissez la position et la dimension (ou videz la ligne) | 意味・言葉 |
| 38334e | Le profil intérieur dépasse l’extérieur par endroits : vérifiez les tailles | Le profil intérieur dépasse l’extérieur par endroits : vérifiez les dimensions | 意味・言葉 |
| f1e6c5 | La version détaillée s’ouvre quand vous êtes connecté à internet. | La version détaillée s’ouvre quand vous êtes connecté à Internet. | 意味・言葉 |
| 93a005 | {0} formules de cette session étaient trop larges et ont été dessinées sur plusieurs lignes avec lui | {0} formules de cette session étaient trop larges et ont été dessinées sur plusieurs lignes ainsi | 「lui」が何か分からなかった |
| 7b3086 | La dernière vue 3D a été dessinée avec | La dernière vue 3D a été dessinée ainsi | 同じ |
| 321757 | Utilisé pendant la mesure avec l’appareil photo | Utilisé pendant la mesure avec la caméra | ほかの文と同じ言葉 |
| 90db13 | Plans et modèles CAO | Dessins et modèles CAO | 道具の中の言葉「dessin」と同じに |
| 463713 | Pas de telle classe Unicode : {0} | Classe Unicode inconnue : {0} | 英語の直訳だった |
| bba668 | Ligne {0} : « {1} » sans son début | Ligne {0} : « {1} » sans le début correspondant | 自然な言い方に |
| e41996 | Non dessinés : {0} blocs ou références imbriqués trop profondément ou en eux-mêmes | Non dessinés : {0} blocs ou références imbriqués trop profondément ou qui se contiennent eux-mêmes | 「ou en eux-mêmes」は文として切れていた |
| a4f9df | Le plan | Le dessin | 同じ画面の「Le plan ne coupe pas…」（平面）と同じ言葉だった |
| 553dec | Les fichiers DWG ne peuvent pas être lus : enregistrez le plan en DXF dans votre logiciel de CAO (« Enregistrer sous » → DXF) et ouvrez-le | Les fichiers DWG ne peuvent pas être lus : enregistrez le dessin en DXF dans votre logiciel de CAO (« Enregistrer sous » → DXF) et ouvrez-le | 同じ |
| db8b52 | Plans DXF (lignes, cercles, arcs,… | Dessins DXF (lignes, cercles, arcs,… | 同じ |
| 984302 | Continu et un sinus | Une composante continue et un sinus | 「Continu」だけでは名詞にならない |
| b4b607 | Continu : X[0] = Σ x = {0} (moyenne {1}) | Composante continue : X[0] = Σ x = {0} (moyenne {1}) | 同じ |
| 5f4148 | Les {0} {1} sont toutes dans un test ✓ | Les {0} {1} figurent dans un test ✓ | 「triplets」は男性名詞。性に左右されない言い方に |
| 67b7b2 | …urs encodages côte à côte : le mojibake montre dans lequel ils ont été écrit… | …urs encodages côte à côte : les caractères illisibles montrent dans lequel ils ont été écrit… | 「mojibake」はフランス語の言葉ではない |
| c2ab1b | …omplètement différente. SHA-1 est cassé pour les collisions : ne l’utiliser que pour comparer avec d’anci… | …omplètement différente. SHA-1 ne résiste plus aux collisions : ne l’utilisez que pour comparer avec d’anci… | 「cassé pour」は不自然 |
| 14f547 | Chaque point est le plus proche de son centre | Chaque point est plus proche de son centre que des autres | 意味が逆に読めた |
| f2558e | …erger (pour (x − 3)², η > 1). Elle trouve un minimum proche, pa… | …erger (pour (x − 3)², η > 1). La méthode trouve un minimum proche, pa… | 「Elle」が何か分からなかった |
| 85b558 | … Σ CFₜ ÷ (1 + r)ᵗ : investir s’il est positif. TRI : le taux qui rend VAN =… | … Σ CFₜ ÷ (1 + r)ᵗ : investir si elle est positive. TRI : le taux qui rend VAN =… | 「la VAN」は女性名詞 |
| 850160 | × {0} images par seconde × {1} s = {2} B | × {0} images par seconde × {1} s = {2} o | 同じ道具のほかの行は「o」（octets） |
| 65646a | ÷ {0} (compression) = {1} B | ÷ {0} (compression) = {1} o | 同じ |
| e0c833 | Matrice augmentée [A \| b] (une ligne par ligne) | Matrice augmentée [A \| b] (une ligne de la matrice par ligne) | 「1 行に 1 行」で意味が分からなかった |
| e70e76 | Matrice (une ligne par ligne) | Matrice (une ligne de la matrice par ligne) | 同じ |
| 3b2b7a | Le total {0} vaut 1 (chacun divisé par lui) | Le total {0} est ramené à 1 (chaque valeur est divisée par ce total) | 「合計 {0} は 1」と読めた |
| 4dcb58 | Observés (une ligne par ligne) | Observés (une ligne du tableau par ligne) | 同じ |
| 7a5ca2 | …. Plusieurs lignes : tableau d’indépendance, E = total ligne × total colonne ÷ total, (r − 1)(c − 1) degrés de liberté. La valeur p supérieure par le moteur. Un effectif attendu sous 5 rend le test grossier. | …. Plusieurs lignes : tableau de contingence, E = total ligne × total colonne ÷ total, (r − 1)(c − 1) degrés de liberté. La valeur p supérieure par le moteur. Un effectif attendu sous 5 rend le test imprécis. | 統計の決まった言葉／「grossier」は「粗野な」にも読める |
| 2829a2 | Un effectif attendu est sous 5 : le résultat est grossier | Un effectif attendu est sous 5 : le résultat est imprécis | 同じ |
| 210ac5 | un circuit passant une fois par chaque arête (Lire) | un circuit passant une fois par chaque arête (Lecture) | ボタンの名前「Lecture」と同じに |
| e64f77 | une chaîne passant une fois par chaque arête depuis {0} (Lire) | une chaîne passant une fois par chaque arête depuis {0} (Lecture) | ボタンの名前「Lecture」と同じに |
| 0a8223 | un cycle passant une fois par chaque sommet (Lire) | un cycle passant une fois par chaque sommet (Lecture) | ボタンの名前「Lecture」と同じに |
| 49d7d3 | aucun ; une chaîne hamiltonienne (Lire) | aucun ; une chaîne hamiltonienne (Lecture) | ボタンの名前「Lecture」と同じに |
| 2ce5d1 | Jusqu’à {0} caractères par ligne : le reste est laissé | Jusqu’à {0} caractères par ligne : le reste est ignoré | 「laissé」だけでは切れている |
| f8fd94 | Non valide : la conclusion ne découle pas | Non valide : la conclusion ne découle pas des prémisses | 何から導けないかが無かった |
| eb3043 | Au plus {0} lignes : augmente le pas ou réduis l’intervalle | Au plus {0} lignes : augmentez le pas ou réduisez l’intervalle | アプリの中は「vous」 |
| bf0a6a | La région entre la ligne et l’axe | La région entre la courbe et l’axe | 関数のグラフの線は「courbe」 |
| 3cb0ed | Pas tout à fait : réessaie | Pas tout à fait : réessayez | 同じ |
| e98025 | L’historique est maintenant les {0} lignes du fichier | L’historique contient maintenant les {0} lignes du fichier | 自然な言い方に |
| 2c2739 | Actions pour la perte admise, et risque:rendement | Actions pour la perte admise, et rapport risque/rendement | 自然な言い方に |
| ffefbd | valeur approchée | point où prendre la limite | 「valeur approchée」は「近似値」の意味 |
| 5a9bee | Type de ligne | Type de courbe | 同じ |
| fb686e | A est quel % de B | Quel % de B représente A | 「A est quel %」は不自然 |
| fe792c | A est … % de B | A représente … % de B | 同じ |
| 7b0e14 | Début / premier | Début / première | 「heure」は女性名詞 |
| 7f40c5 | Fin / second | Fin / seconde | 同じ |
| 8d3b8c | A est quel % de B, variation de A à B | Quel % de B représente A, variation de A à B | 同じ |
| 7a2d8d | vérifiez la densité (par exemple 0,9 g/cm³) | vérifiez la masse volumique (par exemple 0,9 g/cm³) | 単位は g/cm³。「densité」は水との比 |

## イタリア語（188 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 5 | Premi «Disegna» per disegnare il grafico | Tocca «Disegna» per disegnare il grafico | 画面の操作は「tocca」（ほかの 95 の文と同じ） |
| 2 | Scrivi un’espressione e premi <b>=</b>: i risultati restano qui | Scrivi un’espressione e tocca <b>=</b>: i risultati restano qui | 同じ |
| 31 | Pa a {0} %: {1} | Pa a {0}%: {1} | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に |
| 4 | “{0}” è stato letto come separatore decimale | «{0}» è stato letto come separatore decimale | 引用の記号が 2 種類 |
| 27 | Linea da ruotare | Curva da ruotare | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 2 | Insieme di stati dell’AFN (con ε; quelli di ^ $ \b \B con il carattere seguente) | Insieme di stati dell’NFA (con ε; quelli di ^ $ \b \B con il carattere seguente) | 「AFN」と「NFA」の 2 つがあった |
| 1 | La tavola di verità e il circuito | La tabella di verità e il circuito | 「tavola」と「tabella」の 2 つがあった。道具の名前は「tabelle」 |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 1353f0 | “in” tra due quantità converte: 5 ft in cm è 152,4 cm. Con 6:2 e 9 to cm, QCalc chiede che cosa intendi. Corretto anche: 0,5 °C/W + 1,2 K/W è 1,7 K/W. Le risposte nella cronologia restano come… | «in» tra due quantità converte: 5 ft in cm è 152,4 cm. Con 6:2 e 9 to cm, QCalc chiede che cosa intendi. Corretto anche: 0,5 °C/W + 1,2 K/W è 1,7 K/W. I risultati nella cronologia restano come… | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった／引用の記号が 2 種類 |
| 5aea24 | Alcune risposte sono state corrette: ∫x² dx where x = 2 è 8/3 + C, non 4x + C. Le risposte nella cronologia restano come sono: rifai i calcoli importanti | Alcuni risultati sono stati corretti: ∫x² dx where x = 2 è 8/3 + C, non 4x + C. I risultati nella cronologia restano come sono: rifai i calcoli importanti | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 3a1545 | … integrali, somme e limiti; una risposta che non supera la verifica non viene mostrata | … integrali, somme e limiti; un risultato che non supera la verifica non viene mostrato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 82681c | Su una linea il punto è sulla linea: la sua x è arrotondata per la vista e la y calcolata esattamente. Le risposte le calcola il motore: = esatto, … | Su una curva il punto resta sulla curva: la sua x è arrotondata per la vista e la y calcolata esattamente. I risultati li calcola il motore: = esatto, … | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった／言葉・言い方／同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 842820 | nella risposta | nel risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| d84d33 | Usa la risposta | Usa il risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 346e2c | Copia la risposta | Copia il risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 5df412 | Sto ancora calcolando il calcolo precedente: premi di nuovo = quando ha finito | Il calcolo precedente è ancora in corso: tocca di nuovo = quando è finito | 同じ／言葉・言い方 |
| 150a8a | Creato con QCalc; ogni risposta è stata calcolata con il suo motore di calcolo | Creato con QCalc; ogni risultato è stato calcolato con il suo motore di calcolo | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 1317e6 | La risposta (una radice doppia) | La soluzione (una radice doppia) | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 71d05d | La risposta (una radice doppia): x = −b / (2a) | La soluzione (una radice doppia): x = −b / (2a) | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| bf465a | Angoli dalla normale (la retta perpendicolare alla superficie); nessuna risposta quando la luce è riflessa totalmente | Angoli dalla normale (la retta perpendicolare alla superficie); nessun risultato quando la luce è riflessa totalmente | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 89cdbe | Nessuna risposta reale per questi valori | Nessun risultato reale per questi valori | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| ee303c | …ata accanto alla sua casella. La risposta è in quell’unità, arrotondata a tante cifre significative q… | …ata accanto alla sua casella. Il risultato è in quell’unità, arrotondato a tante cifre significative q… | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 2facc8 | Impossibile calcolare con esattezza: la risposta ha perso le sue cifre, anche con {0} cifre | Impossibile calcolare con esattezza: il risultato ha perso le sue cifre, anche con {0} cifre | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 84072e | Impossibile calcolare con esattezza: la risposta ha perso le sue cifre, e il calcolo con più cifre ha superato il limite di tempo | Impossibile calcolare con esattezza: il risultato ha perso le sue cifre, e il calcolo con più cifre ha superato il limite di tempo | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 61c6f6 | Impossibile calcolare: non è stata trovata nessuna risposta | Impossibile calcolare: non è stato trovato nessun risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 06c810 | …i somme dagli 0. Ogni passo e la risposta sono verificati su ogni riga … | …i somme dagli 0. Ogni passo e il risultato sono verificati su ogni riga … | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 83295a | …di ogni percorso critico è nella risposta; con la maggiore, σ = {0} gio… | …di ogni percorso critico è nel risultato; con la maggiore, σ = {0} gio… | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 92bc43 | Questi valori non danno un numero come risposta (sarebbe infinita o non un numero: una divisione per 0, o troppo grande lungo il calcolo). Controllare i valori. | Questi valori non danno un numero come risultato (sarebbe infinito o non un numero: una divisione per 0, o troppo grande lungo il calcolo). Controllare i valori. | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 46a185 | La risposta non è un numero: {0} | Il risultato non è un numero: {0} | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| ea802d | I primi {0} passi si possono scorrere; la risposta è dopo tutti i {1}. | I primi {0} passi si possono scorrere; il risultato è dopo tutti i {1}. | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| af220e | Tocca un elemento, una regione o una parte della risposta: si illuminano insieme. | Tocca un elemento, una regione o una parte del risultato: si illuminano insieme. | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 3842ee | non nella risposta | non nel risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 062072 | parte della risposta | parte del risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 141bd2 | fuori dalla risposta | fuori dal risultato | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 351c25 | Tocca un termine della risposta o una cella: la cornice, il termine e i mintermini si illuminano insieme. | Tocca un termine del risultato o una cella: la cornice, il termine e i mintermini si illuminano insieme. | 計算の答えは「risultato」（問題集の答えだけ「risposta」）。画面に両方あった |
| 8aa966 | Gira con il dito la rotella sul bordo destro per scorrere in fretta una cronologia lunga. I numeri di riga (#5) ora sono pulsanti facili da premere | Gira con il dito la rotella sul bordo destro per scorrere in fretta una cronologia lunga. I numeri di riga (#5) ora sono pulsanti facili da toccare | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| 75afa6 | …c, come in un libro di testo. Spento all’inizio: «Prova» lo accende (si spegne in Impostazioni › Inserimento… | …c, come in un libro di testo. Disattivato all’inizio: «Prova» lo attiva (si disattiva in Impostazioni › Inserimento… | 設定の入り切りは Android と同じ「Attivato / Disattivato」（「Spento」とまざっていた） |
| 56b3f0 | Scegliere un ambito di simboli | Scegli un ambito di simboli | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| 73a4fa | Sostituire <= >= != -> con ≤ ≥ ≠ → durante la digitazione | Sostituisci <= >= != -> con ≤ ≥ ≠ → mentre scrivi | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| bee664 | L’inserimento da libro di testo è attivo (si spegne in Impostazioni › Inserimento) | L’inserimento da libro di testo è attivo (si disattiva in Impostazioni › Inserimento) | 設定の入り切りは Android と同じ「Attivato / Disattivato」（「Spento」とまざっていた） |
| 1c52cc | Aprire file DXF, SVG, STL, OBJ e PLY; sezionarli e misurare distanze, diametri, aree, volume e peso | Apri file DXF, SVG, STL, OBJ e PLY; sezionali e misura distanze, diametri, aree, volume e peso | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| f03782 | Un valore della pila è troppo lungo per usarlo senza la sua riga della cronologia (Togli lo rimuove) | Un valore della pila è troppo lungo per usarlo senza la sua riga della cronologia («Togli» lo rimuove) | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| 36b94f | …anche quando questa opzione è spenta | …anche quando questa opzione è disattivata | 設定の入り切りは Android と同じ「Attivato / Disattivato」（「Spento」とまざっていた） |
| 815308 | …sull’espressione la cambiano. Spento: il campo si svuota dopo =,… | …sull’espressione la cambiano. Disattivato: il campo si svuota dopo =,… | 設定の入り切りは Android と同じ「Attivato / Disattivato」（「Spento」とまざっていた） |
| dce3ee | Inserisci i prezzi e le azioni | Inserisci i prezzi e il numero di azioni | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| c886d8 | Le azioni devono essere un numero intero maggiore di 0 | Il numero di azioni deve essere un intero maggiore di 0 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 51fd5f | Inserisci gli acquisti: un prezzo e le azioni in ogni riga | Inserisci gli acquisti: un prezzo e il numero di azioni in ogni riga | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 4ca804 | Riga {0}: scrivi un prezzo e le azioni, come 1000 100 | Riga {0}: scrivi un prezzo e il numero di azioni, come 1000 100 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 9ac86a | Inserisci le azioni da comprare | Inserisci il numero di azioni da comprare | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| c2e77d | I contanti devono essere un numero | L’importo in contanti deve essere un numero | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 4a1eab | Le azioni come margine devono essere un numero | Il valore delle azioni come margine deve essere un numero | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 5266d6 | Gli anni devono essere maggiori di 0 | Il numero di anni deve essere maggiore di 0 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 902509 | I giorni devono essere un numero intero maggiore di 0 | Il numero di giorni deve essere un intero maggiore di 0 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| ec8cd0 | il prezzo deve scendere ancora di tanto per andare in pari | quanto deve ancora scendere il prezzo per andare in pari | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 0cfc8d | il prezzo deve salire ancora di tanto per andare in pari | quanto deve ancora salire il prezzo per andare in pari | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 4d4876 | Inserisci il prezzo e le azioni | Inserisci il prezzo e il numero di azioni | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 10964f | Le azioni devono essere un numero maggiore di 0 | Il numero di azioni deve essere maggiore di 0 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 386a5c | Vibra quando si preme un tasto | Vibra quando tocchi un tasto | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| 2b7c49 | Le aliquote sono quelle abituali della lingua a novembre 2026; verifica l’aliquota che si applica. | Le aliquote sono quelle abituali a novembre 2026; verifica l’aliquota che si applica. | 言葉・動詞の形（ほかは「Tocca」「Scegli」の形） |
| 85d925 | Inserisci l’importo, l’interesse e gli anni | Inserisci l’importo, l’interesse e la durata in anni | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| c54603 | Gli anni devono essere un numero di mesi: 35, o 2,5 | La durata deve dare un numero intero di mesi: 35 o 2,5 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 09bff3 | Gli anni devono essere un numero di mesi: 20, o 2,5 | La durata deve dare un numero intero di mesi: 20 o 2,5 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 177436 | I giorni devono essere un numero intero, come 100 o −30 | Il numero di giorni deve essere un intero, come 100 o −30 | 「Le azioni / i giorni devono essere un numero」は不自然。「Il numero di …」に |
| 9f6c1c | Segni: liquidità ◎ da 200 %, ○ da 100 %; copertura ○ fino a 100 % (regole pratiche comuni) | Segni: liquidità ◎ da 200%, ○ da 100%; copertura ○ fino a 100% (regole pratiche comuni) | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に／同じ |
| 882729 | Impossibile calcolare: il calcolo simbolico (Giac) lavora in radianti; impostare l’angolo in radianti | Impossibile calcolare: il calcolo simbolico (Giac) lavora in radianti; imposta l’angolo in radianti | 言葉・言い方 |
| 804c8e | Aprire file DXF, SVG, STL, OBJ, PLY, STEP e IGES: livelli, 3D, sezioni, misure | Apri file DXF, SVG, STL, OBJ, PLY, STEP e IGES: livelli, 3D, sezioni, misure | 言葉・言い方 |
| 47ecaf | Tocca l’espressione di una riga (Annulla, Indietro o AC smettono) | Tocca l’espressione di una riga (Annulla, Indietro o AC interrompono la modifica) | 言葉・言い方 |
| e533a2 | Frazioni e radici restano esatte (1/3, √2), ≈ dà il decimale; i chip in alto impostano la precisione e la forma. | Frazioni e radici restano esatte (1/3, √2), ≈ dà il decimale; i pulsanti in alto impostano la precisione e la forma. | 言葉・言い方 |
| 44073a | I chip in cima allo schermo: l’angolo, esatto o approssimato, la base, le cifre | I pulsanti in cima allo schermo: l’angolo, esatto o approssimato, la base, le cifre | 言葉・言い方 |
| 3a1ea8 | La lunghezza intorno a un cerchio divisa per la sua larghezza: sempre 3,14159… | La circonferenza divisa per il diametro: sempre 3,14159… | 言葉・言い方 |
| 126596 | Una ruota di bicicletta larga 70 cm avanza di π × 70 ≈ 220 cm a ogni giro. | Una ruota di bicicletta di 70 cm di diametro avanza di π × 70 ≈ 220 cm a ogni giro. | 言葉・言い方 |
| 6bc64a | Usare il diametro come r: l’area di un cerchio largo 10 è π × 5², non π × 10². | Usare il diametro come r: l’area di un cerchio di diametro 10 è π × 5², non π × 10². | 言葉・言い方 |
| 4fc04e | Per una funzione di più lettere: la derivata rispetto a una, tenendo ferme le altre. | Per una funzione di più variabili: la derivata rispetto a una, tenendo ferme le altre. | 言葉・言い方 |
| 7085ff | sin x e il suo polinomio di Taylor x − x³/3! + x⁵/5! − …: più termini seguono sin x più lontano (x in radianti) | sin x e il suo polinomio di Taylor x − x³/3! + x⁵/5! − …: con più termini segue sin x più lontano (x in radianti) | 言葉・言い方 |
| 493e14 | Toccare un’espressione modifica la sua riga; = la sostituisce. Annulla, Indietro, AC o Esc smettono (la cronologia resta com’è). | Toccare un’espressione modifica la sua riga; = la sostituisce. Annulla, Indietro, AC o Esc interrompono la modifica (la cronologia resta com’è). | 言葉・言い方 |
| b132bc | {0} ha un valore suo (una variabile dell’utente). Qui è comunque l’incognita | {0} ha un suo valore (una variabile dell’utente). Qui è comunque l’incognita | 言葉・言い方 |
| 5632f9 | Volume e superficie di sfera, cilindro, cono, scatola, piramide… | Volume e superficie di sfera, cilindro, cono, parallelepipedo, piramide… | 言葉・言い方 |
| b6c9a0 | {0} ha un valore suo (una variabile dell’utente): … | {0} ha un suo valore (una variabile dell’utente): … | 言葉・言い方 |
| 1adb9a | …o QCalc non ha quella lingua, è in inglese. Una lingua scelta… | …o QCalc non ha quella lingua, appare in inglese. Una lingua scelta… | 言葉・言い方 |
| c19d1a | Punta una zona con più motivi (le superfici lisce, lucide o scure sono difficili da trovare) | Punta una zona con più motivi (le superfici a tinta unita, lucide o scure sono difficili da trovare) | 言葉・言い方 |
| c33f50 | …muni, e maggiori su superfici lisce, lucide o scure, con poca luc… | …muni, e maggiori su superfici a tinta unita, lucide o scure, con poca luc… | 言葉・言い方 |
| f896b6 | Trattare le altre lettere come 0 invece che come costanti. | Trattare le altre variabili come 0 invece che come costanti. | 数学の言葉は「変数」（「文字」だった） |
| 7b7856 | {0}: i blocchi Unicode (In…) non sono supportati; scrivere una scrittura, come \p{Script=Greek} | {0}: i blocchi Unicode (In…) non sono supportati; indicare un sistema di scrittura, come \p{Script=Greek} | 「書き方を書く」になっていた |
| 463713 | Nessuna classe Unicode simile: {0} | Classe Unicode sconosciuta: {0} | 「似た組がない」と読めた |
| bba668 | Riga {0}: «{1}» senza il suo inizio | Riga {0}: «{1}» senza l’inizio corrispondente | 自然な言い方に |
| ed745e | Fermato dopo {0} passi (un ciclo che non finisce?) | Fermato dopo {0} passi (un ciclo infinito?) | 決まった言葉 |
| e41996 | Non disegnati: {0} blocchi o riferimenti annidati troppo o dentro se stessi | Non disegnati: {0} blocchi o riferimenti annidati troppo in profondità o che contengono se stessi | 文として切れていた |
| 5e91d9 | Riquadro di delimitazione (3D) | Parallelepipedo di ingombro (3D) | 2D の「Rettangolo di ingombro」とそろえた |
| ec700e | Compressione: 2:1 o 50 % (la dimensione dopo) | Compressione: 2:1 o 50% (la dimensione dopo) | イタリア語の % は数につける（ほかの文と同じ） |
| 67b7b2 | …in più codifiche affiancate: il mojibake mostra in quale sono stati scritti. … | …in più codifiche affiancate: i caratteri illeggibili mostrano in quale sono stati scritti. … | 「mojibake」はイタリア語の言葉ではない |
| c2ab1b | … completamente diverso. SHA-1 è violato per le collisioni: usarlo solo pe… | … completamente diverso. SHA-1 non è più sicuro contro le collisioni: usarlo solo pe… | 「violato per」は不自然 |
| 793e95 | Limite del compleanno: {0} elementi in 2^{1}: P ≈ {2}; 50 % a circa {3} elementi | Limite del compleanno: {0} elementi in 2^{1}: P ≈ {2}; 50% a circa {3} elementi | 同じ |
| 53c29c | …i giapponesi del metodo al 200 % (tasso garantito, aliquota r… | …i giapponesi del metodo al 200% (tasso garantito, aliquota r… | 同じ |
| 984302 | Continua e un seno | Una componente continua e un seno | 「Continua」だけでは名詞にならない |
| b4b607 | Continua: X[0] = Σ x = {0} (media {1}) | Componente continua: X[0] = Σ x = {0} (media {1}) | 同じ |
| e0c833 | Matrice completa [A \| b] (una riga per riga) | Matrice completa [A \| b] (una riga della matrice per riga) | 「1 行に 1 行」で意味が分からなかった |
| e70e76 | Matrice (una riga per riga) | Matrice (una riga della matrice per riga) | 同じ |
| 3b2b7a | Il totale {0} vale 1 (ciascuno diviso per esso) | Il totale {0} è riportato a 1 (ogni valore è diviso per questo totale) | 「合計 {0} は 1」と読めた |
| 4dcb58 | Osservati (una riga per riga) | Osservati (una riga della tabella per riga) | 同じ |
| 7a5ca2 | …bertà). Più righe: tabella di indipendenza, E = totale riga × totale… | …bertà). Più righe: tabella di contingenza, E = totale riga × totale… | 統計の決まった言葉 |
| 29f69e | Perno {0} al suo posto; i minori a sinistra | Pivot {0} al suo posto; i minori a sinistra | 行列の道具と同じ「pivot」 |
| 12db11 | Greedy fallisce | Il greedy fallisce | 冠詞が無かった（ほかの文は「il greedy」） |
| a0b3f5 | Greedy fallisce: 1 4 6, 8 | Il greedy fallisce: 1 4 6, 8 | 同じ |
| f13376 | …cire gli operatori della pila forti uguale o di più (^ da destra), poi aspetta su… | …cire gli operatori della pila di forza uguale o maggiore (^ da destra), poi aspetta su… | 文法の誤り |
| d60bff | la stringa intera: ^ e $; u: un carattere è un code point | la stringa intera: ^ e $; u: un carattere è un punto di codice | 文字の道具は「punto di codice」 |
| 4e4d52 | ogni corrispondenza: g; u: un carattere è un code point | ogni corrispondenza: g; u: un carattere è un punto di codice | 同じ |
| 83e54e | Da qui non si raggiunge nessuno stato accettante: {0} | Da qui non si raggiunge nessuno stato di accettazione: {0} | ほかの文は「stato di accettazione」 |
| d4679a | Punti funzione | Function point | 図の名前「Function point per tipo」と同じ言葉に |
| bf0a6a | La regione tra la linea e l’asse | La regione tra la curva e l’asse | 関数のグラフの線は「curva」 |
| 6eec3a | Vasi, bottiglie e pezzi torniti al tornio. | Vasi, bottiglie e pezzi torniti. | 同じ言葉のくり返し |
| 31d109 | Torna a da −5 a 5, passo 0,1 | Torna all’intervallo da −5 a 5, passo 0,1 | 「a da」は文法の誤り |
| c23665 | Controlla il passo (più di 0, al massimo 100 000 passi) | Controlla il passo (più di 0, al massimo 100.000 passi) | ほかの数と同じ区切り |
| 9272b5 | Polare (grafico) | Polare | 場所の印「(grafico)」が画面に出ていた |
| 5a9bee | Tipo di linea | Tipo di curva | 同じ |
| cce7f2 | Fondo | Base inferiore | 台形の下の辺。「Fondo」は「底」 |
| cae043 | Alto | Base superiore | 台形の上の辺 |
| 632cad | Fino a 200000 cifre significative (gratis: fino a 1000) | Fino a 200.000 cifre significative (gratis: fino a 1000) | 同じ |
| fb686e | A è che % di B | Che % di B è A | 同じ |
| 8d3b8c | A è che % di B, la variazione da A a B | Che % di B è A, la variazione da A a B | 「A è che %」は不自然 |
| 0c2906 | Non definito: tutti gli y sono uguali | Non definito: tutte le y sono uguali | ほかの文は「le y」 |
| f8fd94 | Non valido: la conclusione non segue | Non valido: la conclusione non segue dalle premesse | 何から導けないかが無かった |
| 994c04 | Impossibile calcolare: divide per zero | Impossibile calcolare: divisione per zero | ほかの文と同じ名詞の形に |
| e98025 | Ora la cronologia sono le {0} righe del file | Ora la cronologia contiene le {0} righe del file | 文法が合っていなかった |
| d4bce9 | «{0}» non si può leggere qui: controllare come è scritto | «{0}» non si può leggere qui: controlla come è scritto | 同じ画面のほかの文は「controlla」 |
| ba14a6 | Riga {0}: ogni cella sono due vincite «3,3» (giocatore di riga, giocatore di colonna) | Riga {0}: ogni cella contiene due vincite «3,3» (giocatore di riga, giocatore di colonna) | 同じ |
| c4af12 | L’equilibrio {0} non è ottimo paretiano: un’altra cella è migliore per qualcuno e peggiore per nessuno | L’equilibrio {0} non è ottimo paretiano: un’altra cella è migliore per qualcuno e non è peggiore per nessuno | 同じ |

## ポルトガル語（209 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 1 | O navegador deste telefone não consegue comparar uma referência para trás dentro de (?i) | O navegador deste celular não consegue comparar uma referência para trás dentro de (?i) | 電話は「celular」（ほかの 29 の文と同じ） |
| 30 | Pa a {0} %: {1} | Pa a {0}%: {1} | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に |
| 3 | Usado ao abrir uma vista 3D | Usado ao abrir uma visão 3D | 「vista」と「visão」 |
| 24 | Linha a girar | Curva a girar | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 3 | Os valores do arquivo. Corte com «Corte» abaixo da vista. | Os valores do arquivo. Corte com “Corte” abaixo da vista. | ほかの文と同じ引用符 |
| 5 | Lógica e tabelas verdade | Lógica e tabelas-verdade | 同じ |
| 6 | Desvio padrão | Desvio-padrão | 統計の道具と同じつづり |
| 1 | Tabela verdade | Tabela-verdade | ほかの文と同じつづり |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 1353f0 | …0,5 °C/W + 1,2 K/W é 1,7 K/W. As respostas do histórico ficam como estã… | …0,5 °C/W + 1,2 K/W é 1,7 K/W. Os resultados do histórico ficam como estã… | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 5aea24 | Algumas respostas foram corrigidas: ∫x² dx where x = 2 é 8/3 + C, não 4x + C. As respostas do histórico ficam como estão: refaça os cálculos importantes | Alguns resultados foram corrigidos: ∫x² dx where x = 2 é 8/3 + C, não 4x + C. Os resultados do histórico ficam como estão: refaça os cálculos importantes | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 3a1545 | …integrais, somas e limites; uma resposta que não passa na verificação não é mostrada | …integrais, somas e limites; um resultado que não passa na verificação não é mostrado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| d81d0a | Não foi possível calcular: os dois motores de cálculo deram respostas diferentes | Não foi possível calcular: os dois motores de cálculo deram resultados diferentes | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 475df4 | Não foi possível calcular: a resposta encontrada não passou na verificação | Não foi possível calcular: o resultado encontrado não passou na verificação | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 07f132 | Respostas desta sessão foram calculadas com isto | Alguns resultados desta sessão foram calculados assim | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった／同じ |
| 82681c | Numa linha, o ponto fica na linha: seu x é arredondado para a vista e seu y calculado exatamente. As respostas são calculadas pelo motor: = exato, ≈ arred… | Numa curva, o ponto fica na curva: seu x é arredondado para a vista e seu y calculado exatamente. Os resultados são calculados pelo motor: = exato, ≈ arred… | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった／同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 842820 | na resposta | no resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| d84d33 | Usar a resposta | Usar o resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 346e2c | Copiar a resposta | Copiar o resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 99253a | Conferir só uma equação: coloque a resposta nas duas. | Conferir só uma equação: coloque a solução nas duas. | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 150a8a | Feito com o QCalc; cada resposta foi calculada com o motor de cálculo dele | Feito com o QCalc; cada resultado foi calculado com o motor de cálculo dele | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 1317e6 | A resposta (uma raiz dupla) | A solução (uma raiz dupla) | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 71d05d | A resposta (uma raiz dupla): x = −b / (2a) | A solução (uma raiz dupla): x = −b / (2a) | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| b21aef | Sem resposta: {0}. Confira os valores e os sinais | Sem resultado: {0}. Confira os valores e os sinais | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 3e0b6b | Sem resposta: colocado de volta na fórmula, o valor encontrado não dá os valores digitados | Sem resultado: colocado de volta na fórmula, o valor encontrado não dá os valores digitados | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| bf465a | Ângulos a partir da normal (a reta perpendicular à superfície); sem resposta quando a luz é totalmente refletida | Ângulos a partir da normal (a reta perpendicular à superfície); sem resultado quando a luz é totalmente refletida | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 89cdbe | Sem resposta real para estes valores | Sem resultado real para estes valores | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| ee303c | …de mostrada ao lado da caixa. A resposta sai nessa unidade, arredondada a tantos algarismos significa… | …de mostrada ao lado da caixa. O resultado sai nessa unidade, arredondado a tantos algarismos significa… | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 2facc8 | Não foi possível calcular com exatidão: a resposta perdeu seus dígitos, também com {0} dígitos | Não foi possível calcular com exatidão: o resultado perdeu seus dígitos, também com {0} dígitos | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 84072e | Não foi possível calcular com exatidão: a resposta perdeu seus dígitos, e o cálculo com mais dígitos passou do limite de tempo | Não foi possível calcular com exatidão: o resultado perdeu seus dígitos, e o cálculo com mais dígitos passou do limite de tempo | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 61c6f6 | Não foi possível calcular: nenhuma resposta foi encontrada | Não foi possível calcular: nenhum resultado foi encontrado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 06c810 | … a partir dos 0. Cada passo e a resposta são verificados em cada linha… | … a partir dos 0. Cada passo e o resultado são verificados em cada linha… | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 5e02b6 | Esta expressão é comparada num worker do navegador, que este telefone não consegue criar | Esta expressão é comparada em um worker do navegador, que este celular não consegue criar | 同じ／言葉・文法・引用の記号 |
| 83295a | …dos (a + 4m + b) / 6. O desvio padrão de cada caminho crítico está na resposta; com o maior, σ = {0} dias, c… | …dos (a + 4m + b) / 6. O desvio-padrão de cada caminho crítico está no resultado; com o maior, σ = {0} dias, c… | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった／統計の道具と同じつづり |
| 92bc43 | Estes valores não dão um número como resposta (seria infinita ou não um número: uma divisão por 0, ou grande demais no caminho). Verifique os valores. | Estes valores não dão um número como resultado (seria infinito ou não um número: uma divisão por 0, ou grande demais no caminho). Verifique os valores. | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 46a185 | A resposta não é um número: {0} | O resultado não é um número: {0} | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| ec42e6 | Duas etapas | Dois passos | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| ea802d | Os primeiros {0} passos podem ser percorridos; a resposta é após todos os {1}. | Os primeiros {0} passos podem ser percorridos; o resultado vem após todos os {1}. | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| af220e | Toque em um elemento, uma região ou uma parte da resposta: eles se acendem juntos. | Toque em um elemento, uma região ou uma parte do resultado: eles se acendem juntos. | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 3842ee | não na resposta | não no resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 062072 | parte da resposta | parte do resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 141bd2 | fora da resposta | fora do resultado | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 351c25 | Toque em um termo da resposta ou em uma célula: o contorno, o termo e os mintermos se acendem juntos. | Toque em um termo do resultado ou em uma célula: o contorno, o termo e os mintermos se acendem juntos. | 計算の答えは「resultado」（問題集の答えだけ「resposta」）。画面に両方あった |
| 7c5887 | …e parada. Ajuste os controles para os seus números | …e parada. Ajuste os controles deslizantes para os seus números | 言葉・文法・引用の記号 |
| 75afa6 | …, como num livro didático. Desligada no início: “Experimentar” a liga (desligue em Configurações › Entrada) | …, como num livro didático. Desativada no início: “Experimentar” a ativa (desative em Configurações › Entrada) | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| 462740 | Fixado em "Meus símbolos": {0}. {1} foi removido (no máximo 20) | Fixado em “Meus símbolos”: {0}. {1} foi removido (no máximo 20) | 言葉・文法・引用の記号 |
| 095b49 | Desligado: desenhada com OpenGL ES. Um aparelho sem Vulkan sempre desenha com OpenGL ES | Desativado: desenhada com OpenGL ES. Um aparelho sem Vulkan sempre desenha com OpenGL ES | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| 80955a | Vulkan desligado nas Configurações ("{0}") | Vulkan desativado nas Configurações (“{0}”) | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた）／ほかの文と同じ引用符 |
| aef599 | Desligado: desenhada com OpenGL ES 2.0 como até a versão 2.0.1. A medição é a mesma nos dois casos | Desativado: desenhada com OpenGL ES 2.0 como até a versão 2.0.1. A medição é a mesma nos dois casos | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| c20237 | Filament desligado nas Configurações ("{0}") | Filament desativado nas Configurações (“{0}”) | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた）／同じ |
| bee664 | A entrada de livro didático está ligada (desligue em Configurações › Entrada) | A entrada de livro didático está ativada (desative em Configurações › Entrada) | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| f43bba | … obter o código-fonte está em «Licenças de código aberto». | … obter o código-fonte está em “Licenças de código aberto”. | 言葉・文法・引用の記号 |
| f03782 | Um valor da pilha é longo demais para usar sem a linha dele no histórico (Descartar o remove) | Um valor da pilha é longo demais para usar sem a linha dele no histórico (“Descartar” o remove) | 言葉・文法・引用の記号 |
| 36b94f | …) é avisada mesmo com isto desligado | …) é avisada mesmo com isto desativado | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| f6828e | Depois de uma tecla como sin na página Funções, os dígitos (123) voltam sozinhos: sin 30 precisa de menos toques. Para desligar: Configurações › Entrada | Depois de uma tecla como sin na página Funções, os dígitos (123) voltam sozinhos: sin 30 precisa de menos toques. Para desativar: Configurações › Entrada | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| 815308 | …toque na expressão a muda. Desligado: o campo é esvaziado depoi… | …toque na expressão a muda. Desativado: o campo é esvaziado depoi… | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| c886d8 | As ações devem ser um número inteiro maior que 0 | O número de ações deve ser um inteiro maior que 0 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 51fd5f | Digite as compras: um preço e as ações em cada linha | Digite as compras: um preço e o número de ações em cada linha | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 4ca804 | Linha {0}: escreva um preço e as ações, como 1000 100 | Linha {0}: escreva um preço e o número de ações, como 1000 100 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 4a1eab | As ações como margem devem ser um número | O valor das ações como margem deve ser um número | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 5266d6 | Os anos devem ser maiores que 0 | O número de anos deve ser maior que 0 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 902509 | Os dias devem ser um número inteiro maior que 0 | O número de dias deve ser um inteiro maior que 0 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| ec8cd0 | o preço precisa cair mais isto para empatar | quanto o preço ainda precisa cair para empatar | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 0cfc8d | o preço precisa subir mais isto para empatar | quanto o preço ainda precisa subir para empatar | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 10964f | As ações devem ser um número maior que 0 | O número de ações deve ser maior que 0 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 3950d5 | …rir o que digitou. Dá para desligar nas configurações. | …rir o que digitou. Dá para desativar nas configurações. | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| 0d49fc | É grátis para você, porque você usava o QCalc antes do QCalc Pro existir. Obrigado! | É grátis para você, porque você usava o QCalc antes de o QCalc Pro existir. Obrigado! | 言葉・文法・引用の記号 |
| a4829b | …do a exibição natural está desligada (a tecla = grande calcula)… | …do a exibição natural está desativada (a tecla = grande calcula)… | 設定の入り切りは Android と同じ「Ativado / Desativado」（「ligado」とまざっていた） |
| 2b7c49 | As alíquotas são as habituais do idioma em novembro de 2026; confira a alíquota que se aplica. | As alíquotas são as habituais em novembro de 2026; confira a alíquota que se aplica. | 言葉・文法・引用の記号 |
| 85d925 | Digite o valor, os juros e os anos | Digite o valor, os juros e a duração em anos | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| c54603 | Os anos devem dar um número de meses: 35, ou 2,5 | A duração deve dar um número inteiro de meses: 35 ou 2,5 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 09bff3 | Os anos devem dar um número de meses: 20, ou 2,5 | A duração deve dar um número inteiro de meses: 20 ou 2,5 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| 177436 | Os dias devem ser um número inteiro, como 100 ou −30 | O número de dias deve ser um inteiro, como 100 ou −30 | 「As ações / os dias devem ser um número」は不自然。「O número de …」に |
| dd7254 | …desviar no máximo cerca de 2–4 % (o receptor amostra o meio de cada um dos 10 bits); menos de ±2 % de cada lado costuma ser seguro, menos de ±1 % é bom. Cristais como 18,432 … | …desviar no máximo cerca de 2–4% (o receptor amostra o meio de cada um dos 10 bits); menos de ±2% de cada lado costuma ser seguro, menos de ±1% é bom. Cristais como 18,432 … | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に／ポルトガル語の % は数につける（ほかの文と同じ） |
| 9f6c1c | Marcas: liquidez ◎ a partir de 200 %, ○ a partir de 100 %; imobilização ○ até 100 % (regras práticas comuns) | Marcas: liquidez ◎ a partir de 200%, ○ a partir de 100%; imobilização ○ até 100% (regras práticas comuns) | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に／同じ |
| c652a0 | Usada ao tocar em "Vista realista" sob um modelo da vista 3D | Usada ao tocar em “Vista realista” sob um modelo da visão 3D | 言葉・言い方／「vista」と「visão」 |
| 7b3086 | A última vista 3D foi desenhada com isto | A última visão 3D foi desenhada assim | 「vista」と「visão」／同じ |
| dcae80 | Matrizes de confusão e ROC, erros de regressão, k-médias, descida do gradiente, ativações, entropia | Matrizes de confusão e ROC, erros de regressão, k-médias, gradiente descendente, ativações, entropia | 言葉・言い方 |
| 06b55d | Para uma linha paramétrica ou polar, o comp… | Para uma curva paramétrica ou polar, o comp… | 言葉・言い方 |
| 5df412 | Ainda calculando a conta anterior: = de novo quando terminar | O cálculo anterior ainda está em andamento: toque em = de novo quando terminar | 言葉・言い方 |
| 47ecaf | Toque na expressão de uma linha (Cancelar, Voltar ou AC param) | Toque na expressão de uma linha (Cancelar, Voltar ou AC encerram a edição) | 言葉・言い方 |
| e533a2 | Frações e raízes continuam exatas (1/3, √2), ≈ dá o decimal; os chips no topo definem a precisão e a forma. | Frações e raízes continuam exatas (1/3, √2), ≈ dá o decimal; os botões no topo definem a precisão e a forma. | 言葉・言い方 |
| 44073a | Os chips no topo da tela: o ângulo, exato ou aproximado, a base, os dígitos | Os botões no topo da tela: o ângulo, exato ou aproximado, a base, os dígitos | 言葉・言い方 |
| 3a1ea8 | O comprimento em volta de um círculo dividido pela sua largura: sempre 3,14159… | A circunferência dividida pelo diâmetro: sempre 3,14159… | 言葉・言い方 |
| 126596 | Uma roda de bicicleta de 70 cm de largura avança π × 70 ≈ 220 cm a cada volta. | Uma roda de bicicleta de 70 cm de diâmetro avança π × 70 ≈ 220 cm a cada volta. | 言葉・言い方 |
| 6bc64a | Usar o diâmetro como r: a área de um círculo de 10 de largura é π × 5², não π × 10². | Usar o diâmetro como r: a área de um círculo de diâmetro 10 é π × 5², não π × 10². | 言葉・言い方 |
| 4fc04e | Para uma função de várias letras: a derivada em relação a uma, com as outras paradas. | Para uma função de várias variáveis: a derivada em relação a uma, com as outras fixas. | 言葉・言い方 |
| 7085ff | sin x e seu polinômio de Taylor x − x³/3! + x⁵/5! − …: mais termos acompanham sin x mais longe (x em radianos) | sin x e seu polinômio de Taylor x − x³/3! + x⁵/5! − …: com mais termos, ele acompanha sin x até mais longe (x em radianos) | 言葉・言い方 |
| 493e14 | Tocar numa expressão edita a linha dela; = a substitui. Cancelar, Voltar, AC ou Esc param (o histórico fica como está). | Tocar numa expressão edita a linha dela; = a substitui. Cancelar, Voltar, AC ou Esc encerram a edição (o histórico fica como está). | 言葉・言い方 |
| b132bc | {0} tem um valor próprio (uma variável do usuário). Aqui ela é a incógnita mesmo assim | {0} tem seu próprio valor (uma variável do usuário). Aqui ela é a incógnita mesmo assim | 「valor próprio」は「固有値」と読める |
| b6c9a0 | {0} tem um valor próprio (uma variável do usuário): a derivada, a área e as outras ferramentas abaixo podem dar errado até ela ser excluída (menu: Listas → Minhas) | {0} tem seu próprio valor (uma variável do usuário): a derivada, a área e as outras ferramentas abaixo podem dar errado até ela ser excluída (menu: Listas → Minhas) | 「valor próprio」は「固有値」と読める |
| c19d1a | Aponte para uma parte com mais textura (superfícies lisas, brilhantes ou escuras são difíceis de encontrar) | Aponte para uma parte com mais textura (superfícies de cor uniforme, brilhantes ou escuras são difíceis de encontrar) | 言葉・言い方 |
| c33f50 | …uns, e maiores em superfícies lisas, brilhantes ou escuras, com p… | …uns, e maiores em superfícies de cor uniforme, brilhantes ou escuras, com p… | 言葉・言い方 |
| f896b6 | Tratar as outras letras como 0 em vez de constantes. | Tratar as outras variáveis como 0 em vez de constantes. | 数学の言葉は「変数」（「文字」だった） |
| cce7f2 | Fundo | Base inferior | 台形の下の辺。「Fundo」は「底」 |
| cae043 | Topo | Base superior | 台形の上の辺 |
| 7b7856 | {0}: os blocos do Unicode (In…) não são suportados; escreva uma escrita, como \p{Script=Greek} | {0}: os blocos do Unicode (In…) não são suportados; indique um sistema de escrita, como \p{Script=Greek} | 「書き方を書く」になっていた |
| bba668 | Linha {0}: “{1}” sem o seu início | Linha {0}: “{1}” sem o início correspondente | 自然な言い方に |
| ed745e | Parado após {0} passos (um laço que não termina?) | Parado após {0} passos (um laço infinito?) | 決まった言葉 |
| e41996 | Não desenhados: {0} blocos ou referências aninhados demais ou dentro de si mesmos | Não desenhados: {0} blocos ou referências aninhados demais ou que contêm a si mesmos | 文として切れていた |
| ba14a6 | Linha {0}: cada célula são dois ganhos “3,3” (jogador das linhas, jogador das colunas) | Linha {0}: cada célula tem dois ganhos “3,3” (jogador das linhas, jogador das colunas) | 文法の誤り |
| c4af12 | O equilíbrio {0} não é ótimo de Pareto: outra célula é melhor para alguém e pior para ninguém | O equilíbrio {0} não é ótimo de Pareto: outra célula é melhor para alguém e não é pior para ninguém | 文法の誤り |
| 282c70 | Toque uma face: sua área; num furo ou face redonda, o diâmetro | Toque em uma face: sua área; num furo ou face redonda, o diâmetro | 「tocar」は「em」と使う（ほかの文と同じ） |
| 587429 | Toque dois pontos (eles se prendem às pontas, pontos médios e centros das formas) | Toque em dois pontos (eles se prendem às pontas, pontos médios e centros das formas) | 「tocar」は「em」と使う（ほかの文と同じ） |
| ecce3e | Toque três pontos: uma ponta, o canto, a outra ponta | Toque em três pontos: uma ponta, o canto, a outra ponta | 「tocar」は「em」と使う（ほかの文と同じ） |
| 31e774 | Toque um círculo ou arco: diâmetro, raio e comprimento | Toque em um círculo ou arco: diâmetro, raio e comprimento | 「tocar」は「em」と使う（ほかの文と同じ） |
| 8ee9a1 | Toque dentro de uma forma fechada, ou toque os cantos de um contorno e de novo o primeiro para fechá-lo | Toque dentro de uma forma fechada, ou toque nos cantos de um contorno e de novo no primeiro para fechá-lo | 「tocar」は「em」と使う（ほかの文と同じ） |
| e940b1 | Toque um ponto: suas coordenadas | Toque em um ponto: suas coordenadas | 「tocar」は「em」と使う（ほかの文と同じ） |
| 797261 | {0} cantos: toque de novo o primeiro para fechar o contorno | {0} cantos: toque de novo no primeiro para fechar o contorno | 「tocar」は「em」と使う（ほかの文と同じ） |
| 932de4 | Não está dentro de uma forma fechada: um contorno é iniciado; toque os próximos cantos | Não está dentro de uma forma fechada: um contorno é iniciado; toque nos próximos cantos | 「tocar」は「em」と使う（ほかの文と同じ） |
| 27b594 | Uma malha são faces planas que representam … | Uma malha é formada por faces planas que representam … | 文法の誤り |
| 2d6431 | Toque dois vértices do modelo | Toque em dois vértices do modelo | 「tocar」は「em」と使う（ほかの文と同じ） |
| 690094 | Toque uma aresta: seu comprimento (aresta reta) ou seu diâmetro (redonda, como um furo) | Toque em uma aresta: seu comprimento (aresta reta) ou seu diâmetro (redonda, como um furo) | 「tocar」は「em」と使う（ほかの文と同じ） |
| b8612f | Toque três vértices: uma ponta, o canto, a outra ponta | Toque em três vértices: uma ponta, o canto, a outra ponta | 「tocar」は「em」と使う（ほかの文と同じ） |
| 026b73 | Toque um vértice: suas coordenadas | Toque em um vértice: suas coordenadas | 「tocar」は「em」と使う（ほかの文と同じ） |
| 39bf5f | Não há aresta aí: toque uma aresta do modelo | Não há aresta aí: toque em uma aresta do modelo | 「tocar」は「em」と使う（ほかの文と同じ） |
| 984302 | Contínua e um seno | Componente contínua e um seno | 「Contínua」だけでは名詞にならない |
| b4b607 | Contínua: X[0] = Σ x = {0} (média {1}) | Componente contínua: X[0] = Σ x = {0} (média {1}) | 同じ |
| 254ef3 | 1000^{0} = {1}, 1024^{0} = {2}: {3} % a mais | 1000^{0} = {1}, 1024^{0} = {2}: {3}% a mais | 同じ |
| ec700e | Compressão: 2:1 ou 50 % (o tamanho depois) | Compressão: 2:1 ou 50% (o tamanho depois) | 同じ |
| 67b7b2 | …as codificações lado a lado: o mojibake mostra em qual foram escritos. Uma s… | …as codificações lado a lado: os caracteres ilegíveis mostram em qual foram escritos. Uma s… | 「mojibake」はポルトガル語の言葉ではない |
| c2ab1b | …totalmente diferente. O SHA-1 está quebrado para colisões: use-o só para comp… | …totalmente diferente. O SHA-1 já não resiste a colisões: use-o só para comp… | 「quebrado para」は不自然 |
| 389f08 | … ŷ)x, b ← b + η(y − ŷ). Repete-se os dados até uma rodada se… | … ŷ)x, b ← b + η(y − ŷ). Repetem-se os dados até uma rodada se… | 主語は複数 |
| 53c29c | …ais japonesas do método de 200 % (taxa garantida, taxa revisa… | …ais japonesas do método de 200% (taxa garantida, taxa revisa… | % は数につける |
| 0d5ca3 | Mix: proporção e ciclos por linha (40 % 4), ou só o CPI | Mix: proporção e ciclos por linha (40% 4), ou só o CPI | 同じ |
| e0c833 | Matriz aumentada [A \| b] (uma linha por linha) | Matriz aumentada [A \| b] (cada linha da matriz em uma linha de texto) | 「1 行に 1 行」では分からない |
| e70e76 | Matriz (uma linha por linha) | Matriz (cada linha da matriz em uma linha de texto) | 同じ |
| 3b2b7a | O total {0} é tomado como 1 (cada um dividido por ele) | O total {0} é tomado como 1 (cada valor é dividido por ele) | 何を割るかが分かるように |
| 4dcb58 | Observados (uma linha por linha) | Observados (cada linha da tabela em uma linha de texto) | 同じ |
| 7a5ca2 | …de). Várias linhas: tabela de independência, E = total da linha × to… | …de). Várias linhas: tabela de contingência, E = total da linha × to… | 統計の決まった言葉 |
| 2829a2 | Um valor esperado está abaixo de 5: o resultado é aproximado | Há um valor esperado abaixo de 5: o resultado é aproximado | 自然な言い方に |
| e7e73d | Sequências de bits são calculadas em “Lógica e tabelas verdade” | Sequências de bits são calculadas em “Lógica e tabelas-verdade” | ほかの文と同じつづり |
| 93a005 | {0} fórmulas desta sessão eram largas demais e foram desenhadas em várias linhas com ele | {0} fórmulas desta sessão eram largas demais e foram desenhadas em várias linhas assim | 「com ele」が何を指すか分からない |
| 4ccaf8 | Usado quando o motor não consegue resolver uma integral, um limite, uma soma ou uma equação, e para autovalores, transformadas de Laplace e frações parciais | Usado quando o motor não consegue calcular uma integral, um limite ou uma soma, nem resolver uma equação, e para autovalores, transformadas de Laplace e frações parciais | 積分は「calcular」、方程式は「resolver」 |
| 338053 | Tocar dois pontos | Tocar em dois pontos | 同じ |
| f42643 | Agora toque o ponto B | Agora toque no ponto B | 「tocar」は「em」と使う |
| 91e12b | Toque o ponto A numa superfície | Toque no ponto A numa superfície | 同じ |
| bf0a6a | A região entre a linha e o eixo | A região entre a curva e o eixo | 関数のグラフの線は「curva」 |
| 994c04 | Não foi possível calcular: divide por zero | Não foi possível calcular: divisão por zero | ほかの文と同じ名詞の形に |
| e98025 | Agora o histórico são as {0} linhas do arquivo | Agora o histórico contém as {0} linhas do arquivo | 文法が合っていなかった |
| c23665 | Confira o passo (mais que 0, no máximo 100 000 passos) | Confira o passo (mais que 0, no máximo 100.000 passos) | 同じ |
| 9272b5 | Polar (gráfico) | Polar | 場所の印「(gráfico)」が画面に出ていた |
| 5a9bee | Tipo de linha | Tipo de curva | 同じ |
| 632cad | Até 200000 algarismos significativos (grátis: até 1000) | Até 200.000 algarismos significativos (grátis: até 1000) | ほかの数と同じ区切り |
| fb686e | A é que % de B | A é quantos % de B | 「é que %」は文法の誤り |
| 4f1654 | Cada um paga em passos de | Cada um paga em múltiplos de | お金の単位。「passos」は不自然 |
| 081478 | Exato, em passos de {0} | Exato, em múltiplos de {0} | 同じ |
| 8d3b8c | A é que % de B, a variação de A para B | A é quantos % de B, a variação de A para B | 同じ |
| f012ea | Tantos previstos quanto reais ({0} e {1}) | É preciso ter tantos valores previstos quanto reais ({0} e {1}) | 求める文なのに、そう読めなかった |

## インドネシア語（202 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 16 | Berkas | File | 同じ |
| 31 | Buka berkas… | Buka file… | 「berkas」と「file」がまざっていた。多い方の「file」に |
| 3 | Nilai hampiran | Nilai perkiraan | 近似値の言葉が 3 つあった。普通の「perkiraan」に |
| 1 | Baris {0}: untainya terlalu panjang | Baris {0}: string-nya terlalu panjang | 文字列は「string」（ほかの 25 の文と同じ） |
| 4 | × {0} bingkai per detik × {1} s = {2} B | × {0} frame per detik × {1} s = {2} B | 動画の言葉は「frame」 |
| 32 | Tes (1 % sakit) | Tes (1% sakit) | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に |
| 5 | Tidak dapat dihitung: jawaban yang ditemukan tidak lolos pemeriksaan | Tidak dapat dihitung: hasil yang ditemukan tidak lolos pemeriksaan | 計算の答えは「hasil」（問題集の答えだけ「jawaban」） |
| 28 | Garis yang diputar | Kurva yang diputar | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 2 | Ganti tombol dengan tab 123, Fungsi, Kalkulus, dan Matriks. Tombol ⌨ membuka papan ketik ponsel. | Ganti tombol dengan tab 123, Fungsi, Kalkulus, dan Matriks. Tombol ⌨ membuka keyboard ponsel. | 「papan ketik」と「keyboard」がまざっていた |
| 3 | Lepas dari Simbolku | Lepas dari Simbol saya | 「Rumus saya」「Milik saya」と同じ言い方に |
| 3 | Frekuensi sampling fs | Frekuensi pencuplikan fs | 2 つの道具で言葉をそろえた |
| 1 | Slerp: dengan q₂, rotasi antara q dan q₂ untuk setiap t (putaran merata yang dipakai game di antara dua orientasi). | Slerp: dengan q₂, rotasi antara q dan q₂ untuk setiap t (putaran merata yang dipakai gim di antara dua orientasi). | ほかの文と同じ言葉に |
| 2 | Siklus negatif: tidak ada jalur terpendek | Siklus negatif: tidak ada lintasan terpendek | グラフ理論の道具と同じ言葉に |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 553dec | Berkas DWG tidak dapat dibaca: simpan gambar sebagai DXF di program CAD Anda („Simpan sebagai“ → DXF) lalu buka itu | File DWG tidak dapat dibaca: simpan gambar sebagai DXF di program CAD Anda (“Simpan sebagai” → DXF) lalu buka itu | 同じ／ドイツ語の引用符になっていた |
| 1353f0 | …C/W + 1,2 K/W adalah 1,7 K/W. Jawaban di riwayat tetap seperti semu… | …C/W + 1,2 K/W adalah 1,7 K/W. Hasil di riwayat tetap seperti semu… | 計算の答えは「hasil」（問題集の答えだけ「jawaban」） |
| 5aea24 | Beberapa jawaban diperbaiki: ∫x² dx where x = 2 adalah 8/3 + C, bukan 4x + C. Jawaban di riwayat tetap seperti semula, jadi hitung ulang yang penting | Beberapa hasil diperbaiki: ∫x² dx where x = 2 adalah 8/3 + C, bukan 4x + C. Hasil di riwayat tetap seperti semula, jadi hitung ulang yang penting | 計算の答えは「hasil」（問題集の答えだけ「jawaban」） |
| 3a1545 | … integral, jumlah, dan limit; jawaban yang tidak lolos pemeriksaann… | … integral, jumlah, dan limit; hasil yang tidak lolos pemeriksaann… | 計算の答えは「hasil」（問題集の答えだけ「jawaban」） |
| 462740 | Disematkan ke "Simbolku": {0}. {1} dilepas (paling banyak 20) | Disematkan ke “Simbol saya”: {0}. {1} dilepas (paling banyak 20) | 言葉・引用の記号・数え方／「Rumus saya」「Milik saya」と同じ言い方に |
| 636160 | Masukkan tunai, harga masuk, lembar, dan harga sekarang | Masukkan uang tunai, harga masuk, jumlah lembar, dan harga sekarang | 言葉・引用の記号・数え方 |
| 4a1eab | Saham sebagai margin harus angka | Nilai saham sebagai margin harus angka | 言葉・引用の記号・数え方 |
| 2b7c49 | Tarif pajak adalah tarif umum menurut bahasa per November 2026; periksa tarif yang berlaku. | Tarif pajak adalah tarif umum per November 2026; periksa tarif yang berlaku. | 言葉・引用の記号・数え方 |
| 85d925 | Masukkan jumlah, bunga, dan tahun | Masukkan jumlah pinjaman, bunga, dan jumlah tahun | 言葉・引用の記号・数え方 |
| c54603 | Tahun harus menghasilkan jumlah bulan: 35, atau 2,5 | Jumlah tahun harus berupa bulan yang utuh: 35 atau 2,5 | 言葉・引用の記号・数え方 |
| c57804 | Masukkan setoran, bunga, dan tahun | Masukkan setoran, bunga, dan jumlah tahun | 言葉・引用の記号・数え方 |
| 09bff3 | Tahun harus menghasilkan jumlah bulan: 20, atau 2,5 | Jumlah tahun harus berupa bulan yang utuh: 20 atau 2,5 | 言葉・引用の記号・数え方 |
| 177436 | Hari harus bilangan bulat, seperti 100 atau −30 | Jumlah hari harus bilangan bulat, seperti 100 atau −30 | 言葉・引用の記号・数え方 |
| dd7254 | …eset paling banyak sekitar 2–4 % (penerima mencuplik bagian tengah tiap 10 bit); di bawah ±2 % di tiap sisi biasanya aman, di bawah ±1 % baik. Kristal seperti 18,432… | …eset paling banyak sekitar 2–4% (penerima mencuplik bagian tengah tiap 10 bit); di bawah ±2% di tiap sisi biasanya aman, di bawah ±1% baik. Kristal seperti 18,432… | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に／% は数につける（ほかの文と同じ） |
| 82681c | Di garis, titik berada pada garis: x dibulatkan untuk tampilan dan y dihitung tepat. Jawaban dihitung mesin: = tepat, ≈ di… | Di kurva, titik tetap pada kurva: x dibulatkan untuk tampilan dan y dihitung tepat. Hasil dihitung mesin: = tepat, ≈ di… | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に／計算の答えは「hasil」（問題集の答えだけ「jawaban」）／言葉・言い方 |
| bfd03d | Informasi dan entropi, Huffman, deteksi dan koreksi galat, digit periksa, teks sebagai byte | Informasi dan entropi, Huffman, deteksi dan koreksi galat, digit pemeriksa, teks sebagai byte | 言葉（ほかの画面と同じ名前に） |
| 732dd0 | Pemrograman linear, permainan dan keputusan, persediaan, estimasi, EVM, titik impas, depresiasi, NPV | Pemrograman linear, permainan dan keputusan, persediaan, estimasi, EVM, titik impas, penyusutan, NPV | 言葉（ほかの画面と同じ名前に） |
| 674ad9 | Atur sekali dengan koin; ukur panjang atau sudut lalu pakai di Bentuk, tangki, catatan, atau riwayat | Atur sekali dengan koin; ukur panjang atau sudut lalu pakai di Bangun, tangki, catatan, atau riwayat | 言葉（ほかの画面と同じ名前に） |
| 30e344 | Kolom bernama, kolom yang dihitung dengan rumus (Jumlah = Qty × Harga), serta total dan rata-rata tiap kolom. | Kolom bernama, kolom yang dihitung dengan rumus (Jumlah = Jml × Harga), serta total dan rata-rata tiap kolom. | 言葉（ほかの画面と同じ名前に） |
| e533a2 | Pecahan dan akar tetap eksak (1/3, √2), ≈ memberi desimalnya; chip di atas mengatur presisi dan bentuknya. | Pecahan dan akar tetap eksak (1/3, √2), ≈ memberi desimalnya; tombol di atas mengatur presisi dan bentuknya. | 言葉（ほかの画面と同じ名前に） |
| 6bc64a | Memakai diameter sebagai r: luas lingkaran selebar 10 adalah π × 5², bukan π × 10². | Memakai diameter sebagai r: luas lingkaran berdiameter 10 adalah π × 5², bukan π × 10². | 言葉（ほかの画面と同じ名前に） |
| 3e0b6b | Tidak ada jawaban: jika dimasukkan kembali ke rumus, nilai yang ditemukan tidak menghasilkan nilai yang diketik | Tidak ada hasil: jika dimasukkan kembali ke rumus, nilai yang ditemukan tidak menghasilkan nilai yang diketik | 言葉（ほかの画面と同じ名前に） |
| bf465a | Sudut diukur dari garis normal (garis tegak lurus permukaan); tidak ada jawaban saat cahaya dipantulkan sempurna | Sudut diukur dari garis normal (garis tegak lurus permukaan); tidak ada hasil saat cahaya dipantulkan sempurna | 言葉（ほかの画面と同じ名前に） |
| ee303c | …ampilkan di samping kotaknya. Jawabannya dalam satuan itu, dibulatk… | …ampilkan di samping kotaknya. Hasilnya dalam satuan itu, dibulatk… | 言葉（ほかの画面と同じ名前に） |
| 44073a | Chip di bagian atas layar: sudut, eksak atau perkiraan, basis, digit | Tombol di bagian atas layar: sudut, eksak atau perkiraan, basis, digit | 言葉・言い方 |
| 3a1ea8 | Keliling lingkaran dibagi lebarnya: selalu 3,14159… | Keliling lingkaran dibagi diameternya: selalu 3,14159… | 言葉・言い方 |
| 126596 | Roda sepeda selebar 70 cm bergerak π × 70 ≈ 220 cm dalam satu putaran. | Roda sepeda berdiameter 70 cm bergerak π × 70 ≈ 220 cm dalam satu putaran. | 言葉・言い方 |
| 4fc04e | Untuk fungsi beberapa huruf: turunan terhadap satu huruf, huruf lain dianggap tetap. | Untuk fungsi beberapa variabel: turunan terhadap satu variabel, variabel lain dianggap tetap. | 数学の言葉は「変数」（「文字」だった） |
| f896b6 | Menganggap huruf lain sebagai 0, bukan konstanta. | Menganggap variabel lain sebagai 0, bukan konstanta. | 数学の言葉は「変数」（「文字」だった） |
| cce7f2 | Bawah | Sisi bawah | 台形の下の辺だと分かるように |
| cae043 | Atas | Sisi atas | 台形の上の辺 |
| bba668 | Baris {0}: “{1}” tanpa awalnya | Baris {0}: “{1}” tanpa awal yang sesuai | 自然な言い方に |
| e41996 | Tidak digambar: {0} blok atau referensi yang bersarang terlalu dalam atau berada di dalam dirinya sendiri | Tidak digambar: {0} blok atau referensi yang bersarang terlalu dalam atau yang memuat dirinya sendiri | 「自分の中にある」になっていた |
| ca6422 | Panjang sepanjang porosnya | Panjang searah porosnya | 同じ音のくり返し |
| c0fe8f | (normalnya) | (vektor normalnya) | 「normalnya」だけでは「普通は」と読める |
| ed46f8 | Geser {0} | Gusuran {0} | せん断。「Geser」は同じ画面で平行移動の意味に使っている |
| cc1e36 | Geser | Gusuran | 同じ |
| eea69c | … [cx cy] (skala), H shx shy (geser: x + shx·y, y + shy·x), F x /… | … [cx cy] (skala), H shx shy (gusuran: x + shx·y, y + shy·x), F x /… | 同じ |
| ec700e | Kompresi: 2:1 atau 50 % (ukuran sesudahnya) | Kompresi: 2:1 atau 50% (ukuran sesudahnya) | 同じ |
| 67b7b2 | …erapa pengodean berdampingan: mojibake menunjukkan dalam pengodean m… | …erapa pengodean berdampingan: teks yang kacau menunjukkan dalam pengodean m… | 「mojibake」はインドネシア語の言葉ではない |
| c2ab1b | …ya sama sekali berbeda. SHA-1 sudah jebol terhadap tabrakan: gunakan ha… | …ya sama sekali berbeda. SHA-1 tidak lagi aman terhadap tabrakan: gunakan ha… | くだけた言葉だった |
| f012ea | Jumlah prediksi sama dengan aktual ({0} dan {1}) | Jumlah prediksi harus sama dengan jumlah aktual ({0} dan {1}) | 同じ |
| f14940 | Imbalan pemain baris (baris: langkahmu) | Imbalan pemain baris (baris: langkahnya) | くだけた「あなた」だった。列の側の話でもある |
| 53c29c | …Aturan pajak Jepang metode 200 % (tarif jaminan, tarif revisi… | …Aturan pajak Jepang metode 200% (tarif jaminan, tarif revisi… | 同じ |
| 93a005 | {0} rumus pada sesi ini terlalu lebar dan digambar dalam beberapa baris dengannya | {0} rumus pada sesi ini terlalu lebar dan digambar dalam beberapa baris dengan cara ini | 何を指すか分からなかった |
| 4447b0 | Hanya dengan setelan "{0}": {1} | Hanya dengan setelan “{0}”: {1} | ほかの文と同じ引用符 |
| 07f132 | Beberapa jawaban sesi ini dihitung dengan ini | Beberapa jawaban sesi ini dihitung dengan cara ini | 同じ |
| 4ccaf8 | …t menghitung integral, limit, jumlah, atau persamaan, serta untuk nilai … | …t menghitung integral, limit, atau jumlah, atau menyelesaikan persamaan, serta untuk nilai … | 方程式は「menyelesaikan」 |
| c652a0 | Digunakan saat "Tampilan realistis" diketuk di bawah model tampilan 3D | Digunakan saat “Tampilan realistis” diketuk di bawah model tampilan 3D | 同じ |
| 80955a | Vulkan dimatikan di Setelan ("{0}") | Vulkan dimatikan di Setelan (“{0}”) | 同じ |
| c20237 | Filament dimatikan di Setelan ("{0}") | Filament dimatikan di Setelan (“{0}”) | 同じ |
| 7b3086 | Tampilan 3D terakhir digambar dengan ini | Tampilan 3D terakhir digambar dengan cara ini | 同じ |
| c94658 | Peluang dan statistika | Peluang dan statistik | ほかの画面は「statistik」 |
| bf0a6a | Daerah antara garis dan sumbu | Daerah antara kurva dan sumbu | 関数のグラフの線は「kurva」 |
| c23665 | Periksa langkahnya (lebih dari 0, paling banyak 100 000 langkah) | Periksa langkahnya (lebih dari 0, paling banyak 100.000 langkah) | 同じ |
| 9272b5 | Polar (grafik) | Polar | 場所の印「(grafik)」が画面に出ていた |
| 5a9bee | Jenis garis | Jenis kurva | 同じ |
| 632cad | Hingga 200000 angka penting (gratis: hingga 1000) | Hingga 200.000 angka penting (gratis: hingga 1000) | ほかの数と同じ区切り |
| 8acd12 | Jumlah MTTR sama dengan MTBF (atau satu untuk semua) | Jumlah MTTR harus sama dengan jumlah MTBF (atau satu untuk semua) | 求める文なのに、そう読めなかった |
| 0d5ca3 | Campuran: rasio dan siklus per baris (40 % 4), atau CPI saja | Campuran: rasio dan siklus per baris (40% 4), atau CPI saja | % は数につける |
| 2f5449 | Bingkai per detik (kosong: gambar diam) | Frame per detik (kosong: gambar diam) | 同じ画面のほかの文は「frame per detik」 |
| e0c833 | Matriks diperbesar [A \| b] (satu baris per baris) | Matriks diperbesar [A \| b] (setiap baris matriks di satu baris teks) | 「1 行に 1 行」では分からない |
| 7b9a1f | …lon baris tereduksi). Pecahan tepat sepanjang jalan. Baris 0 … 0 \| c (c ≠ 0): tid… | …lon baris tereduksi). Pecahan dihitung tepat dari awal sampai akhir. Baris 0 … 0 \| c (c ≠ 0): tid… | 英語の直訳だった |
| e70e76 | Matriks (satu baris per baris) | Matriks (setiap baris matriks di satu baris teks) | 同じ |
| 4dcb58 | Teramati (satu baris per baris) | Teramati (setiap baris tabel di satu baris teks) | 同じ |
| 7a5ca2 | … − 1). Beberapa baris: tabel kebebasan, E = total baris × total kolo… | … − 1). Beberapa baris: tabel kontingensi, E = total baris × total kolo… | 統計の決まった言葉 |
| d4ffda | Dengan tombol RPN (Pengaturan): {0} | Dengan tombol RPN (Setelan): {0} | 画面の名前は「Setelan」 |
| bd6b0e | Baris bit (satu baris per baris) | Baris bit (tiap baris bit di satu baris teks) | 同じ |
| 4139d7 | Terlalu banyak kasus (lebih dari {0} atau {1} d): perkecil rentangnya | Terlalu banyak kasus (lebih dari {0} atau {1} s): perkecil rentangnya | 秒の記号はほかの文と同じ「s」に |
| af220e | Ketuk elemen, wilayah, atau bagian jawaban: semuanya menyala bersama. | Ketuk anggota, wilayah, atau bagian jawaban: semuanya menyala bersama. | 集合の要素は、ほかの文では「anggota」 |
| 91bfd8 | tidak ada elemen | tidak ada anggota | 同じ |
| 2b514c | Di dalam { }, “,” memisahkan elemen | Di dalam { }, “,” memisahkan anggota | 同じ |
| d60bff | seluruh string: ^ dan $; u: satu karakter satu code point | seluruh string: ^ dan $; u: satu karakter satu titik kode | ほかの画面は「titik kode」 |
| 4e4d52 | setiap kecocokan: g; u: satu karakter satu code point | setiap kecocokan: g; u: satu karakter satu titik kode | 同じ |
| 2fd0cf | Teorema sampling: sampel pada lebih dari dua kali frekuensi tertinggi suara (fs > 2 fmax). | Teorema pencuplikan: cuplik pada lebih dari dua kali frekuensi tertinggi suara (fs > 2 fmax). | 動詞は「cuplik」／同じ |
| f8fd94 | Tidak sah: kesimpulan tidak mengikuti | Tidak sah: kesimpulan tidak mengikuti dari premis | 何から導けないかが無かった |

## 韓国語（296 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 7 | 휴대전화에서 실행하지 못했습니다 | 휴대폰에서 실행하지 못했습니다 | 「휴대폰」と「휴대전화」がまざっていた |
| 8 | 가동률 | 가용성 | 稼働率（availability）が 2 つの言葉だった。「가동률」は使用率とも読める |
| 5 | CPI·MIPS·클럭 | CPI·MIPS·클록 | 外来語の正しい書き方は「클록」。両方あった |
| 5 | 이미지·동영상의 데이터량 | 이미지·동영상의 데이터양 | つづり（漢字語の後の「양」） |
| 5 | 줄을 맨 위에 고정하고, 짧은 메모를 달고, 낱말이나 수로 줄을 찾습니다. | 줄을 맨 위에 고정하고, 짧은 메모를 달고, 단어이나 수로 줄을 찾습니다. | 「낱말」と「단어」がまざっていた |
| 42 | “{0}” 복사 | ‘{0}’ 복사 | 引用の記号が 2 種類あった。多い方（‘ ’）に |
| 6 | 자국 통화와 다른 통화를 골라 주세요 | 자국 통화와 다른 통화를 고르세요 | 同じ |
| 25 | 돌릴 선 | 돌릴 곡선 | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 58 | 매수가를 넣어 주세요 | 매수가를 입력하세요 | 同じ道具の中で「입력하세요」と「넣어 주세요」がまざっていた |
| 3 | 공부 기록: 연습 문제 기록·내 물리 공식 등 | 학습 기록: 연습 문제 기록·내 물리 공식 등 | 学習の記録は「학습 기록」 |
| 21 | 기계의 규칙을 써 주세요 | 기계의 규칙을 쓰세요 | 同じ（文の終わりをそろえた） |
| 5 | 구입 복원 | 구매 복원 | 「구입」と「구매」がまざっていた。Google Play の言葉に |
| 12 | 먼저 "="가 하나인 식을 쓰세요 | 먼저 ‘=’가 하나인 식을 쓰세요 | 引用の記号が 2 種類あった |
| 30 | {0} % 수축 후 | {0}% 수축 후 | % の前の空白がある文とない文がまざっていた |
| 1 | 행렬, 고유값, 벡터, 방정식의 수치 해법, 보간과 수치 적분 | 행렬, 고윳값, 벡터, 방정식의 수치 해법, 보간과 수치 적분 | 正しい書き方は「고윳값」 |
| 5 | 선형계획법 | 선형 계획법 | 書き方が 2 つあった |
| 5 | 표준 편차 | 표준편차 | そろえ：同じ物を 1 つの言葉にした |
| 30 | 군(1행에 1개) | 군(한 줄에 하나) | 入力欄の 1 行は「한 줄」 |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 462740 | '내 기호'에 고정했습니다: {0}. 최대 20개라서 {1}을(를) 뺐습니다 | ‘내 기호’에 고정했습니다: {0}. 최대 20개라서 {1}을(를) 뺐습니다 | 引用の記号・数え方・言葉 |
| 53f93f | 계산 기록이 100행을 넘었습니다. QCalc를 다시 설치하거나 휴대폰을 바꾸기 전에 기록·메모·변수·설정을 파일 하나에 저장할 수 있습니다(무료). | 계산 기록이 100줄을 넘었습니다. QCalc를 다시 설치하거나 휴대폰을 바꾸기 전에 기록·메모·변수·설정을 파일 하나에 저장할 수 있습니다(무료). | 引用の記号・数え方・言葉 |
| 1be37a | 구독도 광고도 없습니다. 구입은 Google 계정에 기록되므로 다른 기기에서도 쓸 수 있습니다. | 구독도 광고도 없습니다. 구매는 Google 계정에 기록되므로 다른 기기에서도 쓸 수 있습니다. | 「구입」と「구매」がまざっていた。Google Play の言葉に／助詞 |
| 04cbae | 한 번 구입으로 모든 기능을 쓸 수 있습니다 | 한 번 구매로 모든 기능을 쓸 수 있습니다 | 「구입」と「구매」がまざっていた。Google Play の言葉に／助詞 |
| 5580c5 | 단가 비교: 어느 쪽이 쌀까 | 단가 비교: 어느 쪽이 저렴할까 | 引用の記号・数え方・言葉 |
| f31775 | {1}당 {0} 쌈(약 {2}%) | {1}당 {0} 저렴(약 {2}%) | 引用の記号・数え方・言葉 |
| 7641ec | {1}당 {0} 쌈({2}%) | {1}당 {0} 저렴({2}%) | 引用の記号・数え方・言葉 |
| 7d15b7 | {1}당 {0} 쌈(0.01% 미만) | {1}당 {0} 저렴(0.01% 미만) | 引用の記号・数え方・言葉 |
| 079247 | 면적: 선이 자기 자신과 교차하므로 내지 않습니다 | 넓이: 곡선이 자기 자신과 교차하므로 내지 않습니다 | 言葉（面積は「넓이」）／同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 601a30 | 전체를 몇 등분한 것 중 몇 개인지. 위가 개수, 아래가 나눈 수입니다. | 전체를 몇 등분한 것 중 몇 개인지. 분자가 개수, 분모가 나눈 수입니다. | 分数の説明は「分子・分母」で |
| 4fc04e | 문자가 여러 개인 함수를 한 문자로 미분(나머지는 멈춰 둠). | 변수가 여러 개인 함수를 한 변수로 미분(나머지 변수는 고정). | 数学の言葉は「変数」（「文字」だった） |
| f896b6 | 다른 문자를 상수가 아니라 0으로 다루기. | 다른 변수를 상수가 아니라 0으로 다루기. | 数学の言葉は「変数」（「文字」だった） |
| bf0a6a | 선과 축 사이의 영역 | 곡선과 축 사이의 영역 | 「선」は直線に見える |
| 5a9bee | 선의 종류 | 곡선의 종류 | 「선」は直線に見える |
| aa1705 | ^ $ \b \B는 통과할 수 있는 곳이 정해진 ε입니다. ^는 첫 문자 앞에서만, $는 수리를 확인할 때(문자열의 끝)만, \b는 앞뒤 문자의 종류(단어 문자 \w인지. 처음과 끝은 \w가 아닌 쪽)가 다른 곳에서만, \B는 같은 곳에서만 통과합니다. | ^ $ \b \B는 통과할 수 있는 곳이 정해진 ε입니다. ^는 첫 문자 앞에서만, $는 수락을 확인할 때(문자열의 끝)만, \b는 앞뒤 문자의 종류(단어 문자 \w인지. 처음과 끝은 \w가 아닌 쪽)가 다른 곳에서만, \B는 같은 곳에서만 통과합니다. | オートマトンの受理。ほかは「수락」 |
| 00f77a | … q3’, 또는 표시 →q0(초기)와 *q2·q2*(수리). 초기 상태가 없으면 첫 상태. 표라면 첫 줄에 기… | … q3’, 또는 표시 →q0(초기)와 *q2·q2*(수락). 초기 상태가 없으면 첫 상태. 표라면 첫 줄에 기… | オートマトンの受理。ほかは「수락」 |
| 5f4148 | {0}개의 {1}이 모두 어느 테스트에 들어 있습니다 ✓ | {0}개의 {1}이(가) 모두 어느 테스트에 들어 있습니다 ✓ | 入る言葉で助詞が変わる |
| ec700e | 압축: 2:1 또는 50 %(압축 후 크기) | 압축: 2:1 또는 50%(압축 후 크기) | % の前の空き |
| f14940 | 행 플레이어의 이득(행: 내 수) | 행 플레이어의 이득(행: 행 플레이어의 수) | 「내 수」は「自分の数」とも読める |
| 0d5ca3 | 명령 비율과 사이클 수(1행에 40 % 4 등) 또는 CPI만 | 명령 비율과 사이클 수(한 줄에 40% 4 등) 또는 CPI만 | % の前の空き／入力欄の 1 行は「한 줄」 |
| 37b0f0 | 고윳값 λ는 det(A − λI) = 0(고유 다항식)의 근. 각 λ에 대해 (A − λI)v = 0을 푼 v가 고유 벡터. 2 × 2: λ² − (a + d)λ + (ad − bc) = 0. 근은 엔진으로 구합니다. | 고윳값 λ는 det(A − λI) = 0(특성다항식)의 근. 각 λ에 대해 (A − λI)v = 0을 푼 v가 고유 벡터. 2 × 2: λ² − (a + d)λ + (ad − bc) = 0. 근은 엔진으로 구합니다. | そろえ：同じ物を 1 つの言葉にした |
| 15bf7c | 고유 다항식: {0} = 0 | 특성다항식: {0} = 0 | そろえ：同じ物を 1 つの言葉にした |
| 7037d5 | 크루스컬: 가벼운 변부터 차례로, 사이클이 되지 않으면 채택. 프림: 한 정점에서 새 정점으로 가는 가장 가벼운 변을 반복해 채택. 둘 다 가중치 합이 최소인 트리가 됩니다(합은 같음). 그래프는 ‘그래프 이론’에서도 볼 수 있습니다. | 크루스컬: 가벼운 변부터 차례로, 사이클이 되지 않으면 채택. 프림: 한 꼭짓점에서 새 꼭짓점으로 가는 가장 가벼운 변을 반복해 채택. 둘 다 가중치 합이 최소인 트리가 됩니다(합은 같음). 그래프는 ‘그래프 이론’에서도 볼 수 있습니다. | そろえ：同じ物を 1 つの言葉にした（グラフの頂点） |
| e3b924 | {0}은(는) 정점이 아닙니다 | {0}은(는) 꼭짓점이 아닙니다 | そろえ：同じ物を 1 つの言葉にした（グラフの頂点） |
| daad05 | 각 행을 식 전체와 비교합니다(✓ 일치, ✗ 불일치). 도구 ‘정규 표현식’에서는 부분 색 구분, 구문도, 오토마톤, 문장 안의 일치도 볼 수 있습니다. | 각 행을 식 전체와 비교합니다(✓ 일치, ✗ 불일치). 도구 ‘정규 표현식’에서는 부분 색 구분, 구문도, 오토마타, 문장 안의 일치도 볼 수 있습니다. | そろえ：同じ物を 1 つの言葉にした |
| 144c4f | {0}에서 합계 가중치가 음수인 사이클에 갈 수 있지만, 그 사이클에서 {1}(으)로는 갈 수 없으므로 {1}까지의 최단 경로는 정해집니다. −∞: 그 사이클에서 갈 수 있는 정점(최단 경로가 없음). | {0}에서 합계 가중치가 음수인 사이클에 갈 수 있지만, 그 사이클에서 {1}(으)로는 갈 수 없으므로 {1}까지의 최단 경로는 정해집니다. −∞: 그 사이클에서 갈 수 있는 꼭짓점(최단 경로가 없음). | そろえ：同じ物を 1 つの言葉にした（グラフの頂点） |
| a4da73 | →는 시작 상태, ◎는 수락 상태. 상태의 원은 손가락으로 옮길 수 있습니다. | →는 초기 상태, ◎는 수락 상태. 상태의 원은 손가락으로 옮길 수 있습니다. | そろえ：同じ物を 1 つの言葉にした |
| f8fd94 | 타당하지 않음: 결론을 이끌 수 없습니다 | 타당하지 않음: 전제에서 결론을 이끌 수 없습니다 | 「正しい」の文と同じ形に |

## 中国語（繁体字）（367 文）

同じ直しを何か所もした物（例は 1 つ）

| 文の数 | 前（例） | 後 | 理由 |
|---|---|---|---|
| 12 | 你的答案 | 您的答案 | 「您」と「你」がまざっていた。購入の画面に合わせて「您」に |
| 4 | 歷程記錄與輸入欄上方的數學式 | 歷史紀錄與輸入欄上方的數學式 | 「歷史紀錄」と 3 通りの書き方があった |
| 3 | 這一欄沒有可以計算的數（空白儲存格和文字不計入） | 這一欄沒有可以計算的數（空白格子和文字不計入） | 表のます目の名前を 1 つに |
| 18 | 斷面積表 | 截面積表 | 断面が「斷面・截面・剖面」の 3 通り。積分と実測は「截面」に（3D を切る機能は「剖面」のまま） |
| 1 | 未保留到歷程：重新計算後，算式的結果與顯示的答案不符 | 未保留到歷史紀錄：重新計算後，運算式的結果與顯示的答案不符 | 同じ |
| 48 | 算式 | 運算式 | 「算式」と「運算式」がまざっていた。CSV の見出しにもある「運算式」に |
| 9 | 分佈 | 分布 | 「分布」と「分佈」がまざっていた（教育部の用字は「分布」） |
| 1 | 符號計算（免費，使用 Giac）：拉普拉斯轉換、特徵值與特徵向量、部分分式，以及積分、和與極限的精確形式；沒通過檢算的答案不會顯示 | 符號計算（免費，使用 Giac）：拉普拉斯轉換、特徵值與特徵向量、部分分式，以及積分、和與極限的精確形式；沒通過驗算的答案不會顯示 | 「檢算」と「驗算」 |
| 47 | 樂觀值〜悲觀值 | 樂觀值～悲觀值 | 日本語の波ダッシュが入っていた |
| 17 | 搜尋記錄 | 搜尋歷史紀錄 | 履歴の名前がボタンでは「記錄」、文では「歷史紀錄」だった |
| 37 | 收縮 {0} % 後 | 收縮 {0}% 後 | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に |
| 3 | 按住主畫面上的空白處。 | 長按主畫面上的空白處。 | 「按住」と「長按」がまざっていた |
| 12 | 可用率 | 可用性 | 同じ物（availability）が 2 つの名前だった。台湾の言葉「可用性」に |
| 34 | 無符號 | 無號 | そろえ：同じ物を 1 つの言葉にした |
| 9 | 前置長度為 0〜32 | 前綴長度為 0～32 | そろえ：同じ物を 1 つの言葉にした（IPv4 と IPv6） |
| 15 | 量測 | 測量 | 「量測」と「測量」がまざっていた |
| 1 | 混淆矩陣與 ROC、迴歸誤差、k-means、梯度下降、激活函數、熵 | 混淆矩陣與 ROC、迴歸誤差、k-means、梯度下降、活化函數、熵 | 「激活函數」は大陸の言葉。もう 1 か所は「活化函數」 |
| 26 | 要旋轉的線 | 要旋轉的曲線 | 同じ画面で「線」と「曲線」がまざっていた。数学の言葉（曲線）に |
| 6 | 除以零：倍精度會得到 ±∞，但除以 0 的值不存在 | 除以零：雙精度會得到 ±∞，但除以 0 的值不存在 | 「倍精度」は日本語。「雙精度」に |
| 1 | 應用程式設定 | App 設定 | 「App」と「應用程式」がまざっていた |
| 8 | 覆蓋準則 | 涵蓋準則 | そろえ：同じ物を 1 つの言葉にした（テストの網羅） |

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| 548cb7 | 3D 圖形可免費試用一次（從圖形的「⟳ 3D」或圖形工具的「以 3D 檢視」） | 3D 圖形可免費試用一次（從圖形的「⟳ 3D」或幾何圖形的「以 3D 檢視」） | タップは「點一下」、留めるのは「釘選」、図形は「幾何圖形」（「圖形」はグラフ） |
| 493e14 | 點按算式會修改那一行，按 = 取代。按取消、返回、AC 或 Esc 可停止（歷史紀錄不變）。 | 點一下運算式會修改那一行，按 = 取代。按取消、返回、AC 或 Esc 可停止（歷史紀錄不變）。 | タップは「點一下」、留めるのは「釘選」、図形は「幾何圖形」（「圖形」はグラフ）／「算式」と「運算式」がまざっていた。CSV の見出しにもある「運算式」に |
| 815308 | 接著輸入數字或函數會開始新的計算，輸入運算子會從答案（ans）接著算；按 ⌫ 或點按算式可以修改。關閉時，會像 1.17.0 以前一樣在按 = 後清空輸入欄 | 接著輸入數字或函數會開始新的計算，輸入運算子會從答案（ans）接著算；按 ⌫ 或點一下運算式可以修改。關閉時，會像 1.17.0 以前一樣在按 = 後清空輸入欄 | タップは「點一下」、留めるのは「釘選」、図形は「幾何圖形」（「圖形」はグラフ）／「算式」と「運算式」がまざっていた。CSV の見出しにもある「運算式」に |
| ebe6cd | 正在修改歷史紀錄的一列：按 = 會以新的算式與結果取代該列 | 正在修改歷史紀錄的一行：按 = 會以新的運算式與結果取代該行 | 「算式」と「運算式」がまざっていた。CSV の見出しにもある「運算式」に／履歴の行は「行」 |
| 5b0f4f | 圖形的面積、長度和體積：選單中的「工具」。依想做的事搜尋（例如「水槽」或「體積」），或從分類中選擇工具，輸入尺寸，結果立即出現。點選結果可將運算式放入輸入欄、保留在記錄中或複製。在函數圖形中，「面積與長度」會為面積上色，並可拖曳兩端。 | 幾何圖形的面積、長度和體積：選單中的「工具」。依想做的事搜尋（例如「容器」或「體積」），或從分類中選擇工具，輸入尺寸，結果立即出現。點選結果可將運算式放入輸入欄、保留在歷史紀錄中或複製。在函數圖形中，「面積與長度」會為面積上色，並可拖曳兩端。 | タップは「點一下」、留めるのは「釘選」、図形は「幾何圖形」（「圖形」はグラフ）／履歴の名前がボタンでは「記錄」、文では「歷史紀錄」だった／言葉・不自然な言い方 |
| e459bc | 輕觸 ✎（編輯）。 | 點一下 ✎（編輯）。 | タップは「點一下」、留めるのは「釘選」、図形は「幾何圖形」（「圖形」はグラフ） |
| 5fb88d | …_A − x_B）；點 P (x₀, y₀) 的距離為 \|a、x₀ + b、y₀ + c\| ÷ √(a² + b²)。令 t = AP、AB ÷ \|AB\|²，垂足為 H = A + t、AB；若是線段 AB，t 限制在 0〜1（遊戲的碰撞判定）。3D：d = \|AP × AB\| ÷ … | …_A − x_B）；點 P (x₀, y₀) 的距離為 \|a·x₀ + b·y₀ + c\| ÷ √(a² + b²)。令 t = AP·AB ÷ \|AB\|²，垂足為 H = A + t·AB；若是線段 AB，t 限制在 0～1（遊戲的碰撞判定）。3D：d = \|AP × AB\| ÷ … | 日本語の波ダッシュが入っていた／掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 7ff1ba | 1200 … 921600 baud、±2 % | 1200 … 921600 baud · ±2% | % の前の空白がある文とない文がまざっていた。この言語の普通の書き方（空白なし）に／掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 394bf7 | 不繪製：{0}。圖表不能定義名稱或變更任何內容：請在輸入欄定義，這裡只寫函數 | 不繪製：{0}。圖形不能定義名稱或變更任何內容：請在輸入欄定義，這裡只寫函數 | 言葉・不自然な言い方 |
| 674ad9 | 用硬幣校正一次；測量長度或角度，用在圖形、容器、筆記或歷史中 | 用硬幣校正一次；測量長度或角度，用在幾何圖形、容器、筆記或歷史紀錄中 | 言葉・不自然な言い方 |
| e533a2 | 分數與根號保持精確（1/3、√2），≈ 為小數；上方的按鈕可設定精度與表示方式。 | 分數與根號保持精確（1/3、√2），≈ 為小數；上方的按鈕可設定精確度與表示方式。 | 言葉・不自然な言い方 |
| 601a30 | 整體分成幾份中的幾份。上面是份數，下面是分法。 | 整體的一部分：分子是取了幾份，分母是把整體分成幾份。 | 言葉・不自然な言い方 |
| 082522 | 歷史紀錄最多 {0} 列，較舊的 {1} 列會被移除（有 ★ 的列會保留）。要放入嗎？ | 歷史紀錄最多 {0} 行，較舊的 {1} 行會被移除（有 ★ 的行會保留）。要放入嗎？ | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| 73a9de | 在表單中，↶ 和 ↷ 可復原與重做，⋯ 可清除所有欄。沒有使用就關閉的表單會保留各欄內容。矩陣表單會保留矩陣供下次計算使用，可以貼上從試算表複製的表格，其 ⋯ 選單可插入或刪除列或行。 | 在表單中，↶ 和 ↷ 可復原與重做，⋯ 可清除所有欄。沒有使用就關閉的表單會保留各欄內容。矩陣表單會保留矩陣供下次計算使用，可以貼上從試算表複製的表格，其 ⋯ 選單可插入或刪除列或欄。 | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| 62eda0 | 已停止（下方 {0} 列沒有重新計算，結果可能是舊的） | 已停止（下方 {0} 行沒有重新計算，結果可能是舊的） | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| 195c84 | 已停止（下方 1 列沒有重新計算，結果可能是舊的） | 已停止（下方 1 行沒有重新計算，結果可能是舊的） | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| 4235be | 「矩陣」頁的 ▦ 鍵會開啟一個格狀表：用 + 和 − 設定列數與行數，輸入元素，再選擇要計算的項目（行列式、反矩陣、轉置、秩、特徵值、線性方程組）。輸入欄是空的時候，det、Aᵀ、A⁻¹ 鍵也會開啟它。長按矩陣結果即可在那裡編輯。 | 「矩陣」頁的 ▦ 鍵會開啟一個格狀表：用 + 和 − 設定列數與欄數，輸入元素，再選擇要計算的項目（行列式、反矩陣、轉置、秩、特徵值、線性方程組）。輸入欄是空的時候，det、Aᵀ、A⁻¹ 鍵也會開啟它。長按矩陣結果即可在那裡編輯。 | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| c50eab | 輸入欄上方的 📈 會畫出所輸入內容的圖形：x 的運算式（2D）或 x 與 y 的運算式（3D）、y = 2x + 1、x² + y² = 4 或 z = x y 這類方程式，或 2 行或 3 行數字的矩陣（點）。長按歷史紀錄中的一列也能做到。 | 輸入欄上方的 📈 會畫出所輸入內容的圖形：x 的運算式（2D）或 x 與 y 的運算式（3D）、y = 2x + 1、x² + y² = 4 或 z = x y 這類方程式，或 2 欄或 3 欄數字的矩陣（點）。長按歷史紀錄中的一行也能做到。 | 履歴の行は「行」、表の行は「列」、表の列は「欄」 |
| 36fc9b | 此版本沒有應用程式內評論（Google Play 版有） | 此版本沒有App 內評論（Google Play 版有） | 「App」と「應用程式」がまざっていた |
| 0328e1 | 開始時，會從 Google Play 安裝 Google Play Services for AR（Google 的免費應用程式）。 | 開始時，會從 Google Play 安裝 Google Play Services for AR（Google 的免費 App）。 | 「App」と「應用程式」がまざっていた |
| 3c5bbb | AR 測量可在支援 ARCore 的 Android 手機上的 QCalc 應用程式中使用。 | AR 測量可在支援 ARCore 的 Android 手機上的 QCalc App 中使用。 | 「App」と「應用程式」がまざっていた |
| bac5b7 | QCalc 未獲得相機權限。若要用 AR 測量，請在應用程式設定（權限 → 相機）中允許。 | QCalc 未獲得相機權限。若要用 AR 測量，請在 App 設定（權限 → 相機）中允許。 | 「App」と「應用程式」がまざっていた／空き |
| 341c38 | 相機正被其他應用程式使用。請關閉該應用程式後再開始。 | 相機正被其他 App 使用。請關閉該 App 後再開始。 | 「App」と「應用程式」がまざっていた |
| caef01 | 確認方法：倍精度最小的正數約為 4.9 × 10^−324（正規化數為 2.2 × 10^−308）。用對數計算，或改用較小的單位讓數變大。 | 確認方法：雙精度最小的正數約為 4.9 × 10^−324（正規數為 2.2 × 10^−308）。用對數計算，或改用較小的單位讓數變大。 | 「倍精度」は日本語。「雙精度」に／そろえ：同じ物を 1 つの言葉にした |
| bf0a6a | 線與軸之間的區域 | 曲線與軸之間的區域 | 「線」は直線に見える |
| 5a9bee | 線的種類 | 曲線的種類 | 「線」は直線に見える |
| 00f77a | 遷移可寫「q0 0 q1」「q0 -0-> q1」「(q0, … | 轉移可寫「q0 0 q1」「q0 -0-> q1」「(q0, … | そろえ：同じ物を 1 つの言葉にした |
| 9944ce | = T{0}、M、T{1} | = T{0} · M · T{1} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた |
| 8964cc | {0}′ = M、{1} = {2} = {3} | {0}′ = M · {1} = {2} = {3} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 0c0956 | a 在 b 上的正射影：(a、b ÷ \|b\|²) b = {0} × b = {1} | a 在 b 上的正射影：(a·b ÷ \|b\|²) b = {0} × b = {1} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 9815be | 其長度（a、b ÷ \|b\|） | 其長度（a·b ÷ \|b\|） | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 4b51e3 | 垂直：a、b = 0 | 垂直：a · b = 0 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| bf9668 | t = AP、AB ÷ \|AB\|² = {0} ÷ {1} = {2}，垂足 H = A + t、AB = {3} | t = AP · AB ÷ \|AB\|² = {0} ÷ {1} = {2}，垂足 H = A + t·AB = {3} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 826289 | de Casteljau 第 {0} 層：(1 − t)、Pᵢ + t、Pᵢ₊₁ → {1} | de Casteljau 第 {0} 層：(1 − t)·Pᵢ + t·Pᵢ₊₁ → {1} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 90da0c | q = (cos(θ/2), sin(θ/2)、u) = (cos {0}°, sin {0}°、u) = {1} | q = (cos(θ/2), sin(θ/2)·u) = (cos {0}°, sin {0}° · u) = {1} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 17526a | q、(0, v) = {0} | q · (0, v) = {0} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 31c18f | (q、(0, v))、q* = (0, v′) → v′ = {0} | (q · (0, v)) · q* = (0, v′) → v′ = {0} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 943c54 | 用矩陣也相同：R(q)、v = {0} | 用矩陣也相同：R(q) · v = {0} | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 30aa00 | 接著 q₂ = {0}：q₂、q = {1}（q 先，在右邊） | 接著 q₂ = {0}：q₂ · q = {1}（q 先，在右邊） | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| eea69c | …x cy]（縮放）、H shx shy（剪切：x + shx、y、y + shy、x）、F x / y / o / y=x / y=−x（對 x 軸、y 軸、原點、對角線對稱）。依書寫順序套用，所以乘積為 M = Mk、…、M2、M1（先做的在右邊）；順序會影響結果（先旋轉再平移 ≠ 先平… | …x cy]（縮放）、H shx shy（剪切：x + shx·y、y + shy·x）、F x / y / o / y=x / y=−x（對 x 軸、y 軸、原點、對角線對稱）。依書寫順序套用，所以乘積為 M = Mk · … · M2 · M1（先做的在右邊）；順序會影響結果（先旋轉再平移 ≠ 先平… | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた |
| e3d7f4 | …/ yz / zx / o（對平面或原點對稱）。M = Mk、…、M1（先做的在右邊）。圖為教科書的斜投影（y 向右、z 向上… | …/ yz / zx / o（對平面或原點對稱）。M = Mk · … · M1（先做的在右邊）。圖為教科書的斜投影（y 向右、z 向上… | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた |
| b4978b | a、b = Σ aᵢbᵢ = \|a\| \|b\| cos θ：垂直時為 0，符號表示 b 在 a 的前方（+）或後方（−）。a × b（3D）與兩者垂直，長度 \|a\| \|b\| sin θ = 平行四邊形面積；2D 時 z 分量 ax、by − ay、bx 的符號表示左（+，逆時針）或右（−），遊戲用它轉向目標。a 在 b 上的正射影為 (a、b ÷ \|b\|²) b。分量 2 或 3 個，寫成 1 2 … | a · b = Σ aᵢbᵢ = \|a\| \|b\| cos θ：垂直時為 0，符號表示 b 在 a 的前方（+）或後方（−）。a × b（3D）與兩者垂直，長度 \|a\| \|b\| sin θ = 平行四邊形面積；2D 時 z 分量 ax·by − ay·bx 的符號表示左（+，逆時針）或右（−），遊戲用它轉向目標。a 在 b 上的正射影為 (a·b ÷ \|b\|²) b。分量 2 或 3 個，寫成 1 2 … | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／空き |
| 3766a6 | lerp(a, b, t) = a + (b − a)、t = (1 − t)、a + t、b：t = 0 得 a，t = 1 得 b，t = 0.5 為中點；數、點（每個分量）與顏色（#RRGGBB 的每個 R G B）都一樣。緩動先改變 t：smoothstep s = 3t² − 2t³ 平順地開始與停止，緩入 s = t²，緩出 s = 1 − (1 − t)²。反 lerp t = (v − a) ÷ (b − a) 求出 v 的位置。顏色以書寫的 sRGB 數值混合（以線性亮度混合時中間看起來較亮）。t | lerp(a, b, t) = a + (b − a)·t = (1 − t)·a + t·b：t = 0 得 a，t = 1 得 b，t = 0.5 為中點；數、點（每個分量）與顏色（#RRGGBB 的每個 R G B）都一樣。緩動先改變 t：smoothstep s = 3t² − 2t³ 平順地開始與停止，緩入 s = t²，緩出 s = 1 − (1 − t)²。反 lerp t = (v − a) ÷ (b − a) 求出 v 的位置。顏色以書寫的 sRGB 數值混合（以線性光混合時中間看起來較亮）。t  | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた／そろえ：同じ物を 1 つの言葉にした |
| 177b3e | 單位四元數 q = (cos(θ/2), sin(θ/2)、u) 是繞單位軸 u 旋轉 θ（右手定則）。向量 v 以 v′ = q (0, v) q* 旋轉，q* = (w, −x, −y, −z)，乘積為 (w₁w₂ − v₁、v₂, w₁v₂ + w₂v₁ + v₁ × v₂)。先 q… | 單位四元數 q = (cos(θ/2), sin(θ/2)·u) 是繞單位軸 u 旋轉 θ（右手定則）。向量 v 以 v′ = q (0, v) q* 旋轉，q* = (w, −x, −y, −z)，乘積為 (w₁w₂ − v₁·v₂, w₁v₂ + w₂v₁ + v₁ × v₂)。先 q… | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| b37028 | 收銀台，等待 ≤ 1 min | 收銀台，等候 ≤ 1 min | そろえ：同じ物を 1 つの言葉にした |
| 4b07f9 | 長條：每年的折舊額、線：期末帳面價值 | 長條：每年的折舊額；線：期末帳面價值 | 2 つの説明の区切り |
| f2558e | xₙ₊₁ = xₙ − η、f′(xₙ)：沿斜率反方向往下走一步。η 小則慢，大則超過甚至發散（(x − 3)² 時 η > 1）。它找的是附近的極小值，不一定是最小值。導函數由引擎求出。 | xₙ₊₁ = xₙ − η·f′(xₙ)：沿斜率反方向往下走一步。η 小則慢，大則超過甚至發散（(x − 3)² 時 η > 1）。它找的是附近的極小值，不一定是最小值。導函數由引擎求出。 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 389f08 | 輸出 ŷ：w₁x₁ + w₂x₂ + b > 0 時為 1，否則為 0。每次答錯：w ← w + η(y − ŷ)x，b ← b + η(y − ŷ)。重複資料直到某一回沒有錯誤。兩類可用直線分開時（AND、OR）一定會結束，XOR 則不會。 | 輸出 ŷ：w₁x₁ + w₂x₂ + b > 0 時為 1，否則為 0。每次答錯：w ← w + η(y − ŷ)x，b ← b + η(y − ŷ)。重複資料直到某一輪沒有錯誤。兩類可用直線分開時（AND、OR）一定會結束，XOR 則不會。 | くり返しの回は「輪」 |
| eb82a3 | {0} 回學會：w₁ = {1}，w₂ = {2}，b = {3} | {0} 輪後學會：w₁ = {1}，w₂ = {2}，b = {3} | くり返しの回は「輪」 |
| b8e8d4 | {0} 回內未學會 | {0} 輪內未學會 | くり返しの回は「輪」 |
| e0e5b2 | 第 {0} 回 | 第 {0} 輪 | くり返しの回は「輪」 |
| 3ecb37 | 每回 測試 {0}，訓練 {1} | 每輪 測試 {0}，訓練 {1} | くり返しの回は「輪」 |
| 0c2306 | 設 a = q、b + r，重複 (a, b) → (b, r) 直到 r = 0，最後的 b 即 gcd(a, b)。擴展歐幾里得演算法同時求出使 s、a + t、b = 餘數 的 s 與 t（貝祖等式）；gcd = 1 時 s 為 a 在 mod b 下的反元素。lcm = a、b ÷ gcd。 | 設 a = q·b + r，重複 (a, b) → (b, r) 直到 r = 0，最後的 b 即 gcd(a, b)。擴展歐幾里得演算法同時求出使 s·a + t·b = 餘數 的 s 與 t（貝祖等式）；gcd = 1 時 s 為 a 在 mod b 下的反元素。lcm = a·b ÷ gcd。 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| c52e69 | …質數去除。大的數：米勒–拉賓檢驗（寫成 n − 1 = 2ˢ、d，對底數 a，若 aᵈ ≡ 1 或持續平方的值 ≡ −1 皆不成立，則 n 為合數）；以前 13 個質數為底，3.3 × 10²⁴ 以下可確定。質因數：試除後用波拉德 rho 演算法。因數個數 τ(n) = Π(k + 1)，因數和 σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1)，歐拉函數 φ(n) = n、Π(1 − 1/p)。 | …質數去除。大的數：米勒–拉賓檢驗（寫成 n − 1 = 2ˢ·d，對底數 a，若 aᵈ ≡ 1 或持續平方的值 ≡ −1 皆不成立，則 n 為合數）；以前 13 個質數為底，3.3 × 10²⁴ 以下可確定。質因數：試除後用波拉德 rho 演算法。因數個數 τ(n) = Π(k + 1)，因數和 σ(n) = Π(pᵏ⁺¹ − 1)/(p − 1)，歐拉函數 φ(n) = n·Π(1 − 1/p)。 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた |
| 74c902 | …ᶜ/c!) ÷ Σₖ₌₀ᶜ Aᵏ/k!（以 B(k) = A、B(k−1) ÷ (k + A、B(k−1)) 計算）。爾朗 C 公式：會等候時（M/M/c，A < c）需要等候的機率 C = c、B ÷ (c − A(1 − B))，平均等候時間 Wq =… | …ᶜ/c!) ÷ Σₖ₌₀ᶜ Aᵏ/k!（以 B(k) = A·B(k−1) ÷ (k + A·B(k−1)) 計算）。爾朗 C 公式：會等候時（M/M/c，A < c）需要等候的機率 C = c·B ÷ (c − A(1 − B))，平均等候時間 Wq =… | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| fbbf4b | 串聯需要全部裝置運作：A = A₁ × A₂。並聯只要一台運作即可：A = 1 − (1 − A₁)(1 − A₂)。n 台中 k 台：k 台以上運作的機率 Σ C(n, i)、pⁱ、(1 − p)ⁿ⁻ⁱ（i ≥ k）。由內而外依序計算，答案以裝置的所有狀態（運作或停止）確認。相同名稱是同一裝置，此時只有以所有狀態算出的值才正確。 | 串聯需要全部裝置運作：A = A₁ × A₂。並聯只要一台運作即可：A = 1 − (1 − A₁)(1 − A₂)。n 台中 k 台：k 台以上運作的機率 Σ C(n, i)·pⁱ·(1 − p)ⁿ⁻ⁱ（i ≥ k）。由內而外依序計算，答案以裝置的所有狀態（運作或停止）確認。相同名稱是同一裝置，此時只有以所有狀態算出的值才正確。 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる） |
| 015a2a | 1 年停止 {0} | 1 年停機 {0} | そろえ：同じ物を 1 つの言葉にした |
| 0d5ca3 | 指令比例與週期數（每行如 40 % 4），或只寫 CPI | 指令比例與週期數（每行如 40% 4），或只寫 CPI | % の前の空き |
| c0b010 | 有效存取時間 = h × 快取的存取時間 + (1 − h) × 主記憶體的存取時間（h 為命中率）。有二級快取時：h₁、t₁ + (1 − h₁)、(h₂、t₂ + (1 − h₂)、t主記憶體)（h₂ 為一級未命中時二級的命中率）。目標時間 T 所需命中率：h = (t主記憶體 − T) ÷ (t主記憶體 − t快取)。 | 有效存取時間 = h × 快取的存取時間 + (1 − h) × 主記憶體的存取時間（h 為命中率）。有二級快取時：h₁·t₁ + (1 − h₁)·(h₂·t₂ + (1 − h₂)·t主記憶體)（h₂ 為一級未命中時二級的命中率）。目標時間 T 所需命中率：h = (t主記憶體 − T) ÷ (t主記憶體 − t快取)。 | 掛け算・内積の「·」が読点「、」になっていた（式の意味が変わる）／「·」が「、」になっていた |
| 7037d5 | 克魯斯克爾：從最輕的邊開始，不形成迴路就採用。普林：從一個頂點出發，一再採用通往新頂點的最輕邊。兩者都得到總權重最小的樹（總和相同）。圖也可在「圖論」中查看。 | 克魯斯克爾：從最輕的邊開始，不形成環就採用。普林：從一個頂點出發，一再採用通往新頂點的最輕邊。兩者都得到總權重最小的樹（總和相同）。圖也可在「圖論」中查看。 | 閉路は「環」 |
| 2d83c6 | 形成迴路 | 形成環 | 閉路は「環」 |
| 1a9b4d | 負迴路 | 負環 | 閉路は「環」 |
| 4ff3d1 | 把每條邊反覆鬆弛（最多 n − 1 回）：d(v) = min(d(v), d(u) + w)。負權重也能用（戴克斯特拉不行）。n − 1 回之後若還會變短，就有負迴路，沒有最短路徑。 | 把每條邊反覆鬆弛（最多 n − 1 輪）：d(v) = min(d(v), d(u) + w)。負權重也能用（戴克斯特拉不行）。n − 1 輪之後若還會變短，就有負環，沒有最短路徑。 | 閉路は「環」／くり返しの回は「輪」 |
| f94a2f | 有負迴路：沒有最短路徑 | 有負環：沒有最短路徑 | 閉路は「環」 |
| 494fe1 | （從 {0}，{1} 回） | （從 {0}，{1} 輪） | くり返しの回は「輪」 |
| fd1ba4 | 拜訪順序 | 走訪順序 | そろえ：同じ物を 1 つの言葉にした |
| 4ac047 | 以字串執行（磁帶） | 以字串執行（紙帶） | そろえ：同じ物を 1 つの言葉にした |
| f8fd94 | 不正確：無法推出結論 | 不正確：無法由前提推出結論 | 「正しい」の文と同じ形に |

## 英語（203 文）

1 つずつ直した物

| 番号 | 前 | 後 | 理由 |
|---|---|---|---|
| c886d8 | The shares must be a whole number above 0 | The number of shares must be a whole number above 0 | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 10964f | The shares must be a number above 0 | The number of shares must be above 0 | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 902509 | The days must be a whole number above 0 | The number of days must be a whole number above 0 | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 177436 | The days must be a whole number, such as 100 or −30 | The number of days must be a whole number, such as 100 or −30 | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 4a1eab | The stocks as margin must be a number | The value of the stocks used as margin must be a number | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| c54603 | The years must be a number of months: 35, or 2.5 | The term must come to a whole number of months: 35 or 2.5 years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 09bff3 | The years must be a number of months: 20, or 2.5 | The term must come to a whole number of months: 20 or 2.5 years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 85d925 | Enter the amount, the interest and the years | Enter the amount, the interest rate and the term in years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| c57804 | Enter the saving, the interest and the years | Enter the monthly saving, the interest rate and the term in years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| dce3ee | Enter the prices and the shares | Enter the prices and the number of shares | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 51fd5f | Enter the buys: a price and the shares on each line | Enter the buys: a price and a number of shares on each line | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 4ca804 | Line {0}: write a price and the shares, such as 1000 100 | Line {0}: write a price and a number of shares, such as 1000 100 | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 857199 | Enter the shares held, their average and the target | Enter the number of shares held, their average price and the target | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 636160 | Enter the cash, the entry price, the shares and the price now | Enter the cash, the entry price, the number of shares and the current price | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 740766 | Enter the value, the rate and the days | Enter the value, the rate and the number of days | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| a6eb8d | Enter the two values and the years | Enter the two values and the number of years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| 1fce5a | Enter the amount at the start or each month, the return and the years | Enter the starting or monthly amount, the return and the number of years | 「The shares / days / years must be a number」は不自然。「The number of …」に |
| ec8cd0 | the price must fall this much more to break even | how much further the price must fall to break even | 英語として不自然な語順・言い方 |
| 0cfc8d | the price must rise this much more to break even | how much further the price must rise to break even | 英語として不自然な語順・言い方 |
| 223282 | rounded up to {0} shares | rounded up to a multiple of {0} shares | {0} は売買単位（ほかの言語と同じ意味に） |
| 2b7c49 | The tax rates are the usual rates of the language as of November 2026; check the rate that applies. | The tax rates are the usual rates as of November 2026; check the rate that applies. | 「rates of the language」は意味が通らない |
| fa8571 | The price bought at must be a number above 0 | The buying price must be a number above 0 | 英語として不自然な語順・言い方 |
| a5fc96 | The price sold at must be a number | The selling price must be a number | 英語として不自然な語順・言い方 |
| 953c30 | The price bought at must be a number | The buying price must be a number | 英語として不自然な語順・言い方 |
| c9dc9e | The amount at the start must be a number | The starting amount must be a number | 英語として不自然な語順・言い方 |
| eedaae | The amount each month must be a number | The monthly amount must be a number | 英語として不自然な語順・言い方 |
| f20dbe | The value at the start must be above 0 | The starting value must be above 0 | 英語として不自然な語順・言い方 |
| f5f1a3 | The value at the end must be a number | The final value must be a number | 英語として不自然な語順・言い方 |
| f03782 | A value of the stack is too long to use now that its line is gone from the history (Drop takes it away) | A value on the stack is too long to use now that its line is gone from the history (Drop removes it) | 英語として不自然な語順・言い方 |
| 462740 | Pinned to My symbols: {0}. {1} came off (20 at most) | Pinned to My symbols: {0}. {1} was removed (20 at most) | 「came off」は話し言葉 |
| 7ebfb5 | Take back the last change of the stack | Undo the last change to the stack | 英語として不自然な語順・言い方 |
| adc169 | Not within {0} bits: the lowest {0} bits are shown | Does not fit in {0} bits: the lowest {0} bits are shown | 英語として不自然な語順・言い方 |
| e20602 | An empty box is still to be filled in | There is still an empty box to fill in | 英語として不自然な語順・言い方 |
| 7210c6 | {0} alone is not a value. Write what is to be differentiated: d/dx (x^2) | {0} alone is not a value. Write the expression to differentiate: d/dx (x^2) | 英語として不自然な語順・言い方 |
| 28999d | “{0}” is nothing to convert to: after “to”, type a unit, or a form such as hex, fraction or factors | “{0}” is not something to convert to: after “to”, type a unit, or a form such as hex, fraction or factors | 英語として不自然な語順・言い方 |
| 805356 | "," separates values: {0} is of {1} values here (the decimal point is ".") | "," separates values: here {0} is worked out from {1} values (the decimal point is ".") | 英語として不自然な語順・言い方 |
| 1b7c8d | The "," in {0} separates values, it does not group digits: type {1} | The "," in {0} separates values; it does not group digits: type {1} | 文を「,」だけでつないでいた |
| 439665 | Angle in degrees: {0} is of {1} degrees. For radians, type ({1}) rad | Angle in degrees: {0} is for {1} degrees. For radians, type ({1}) rad | 英語として不自然な語順・言い方 |
| c00a7c | “{0}” was left out: worked out as {1} | “{0}” was ignored: worked out as {1} | 英語として不自然な語順・言い方 |
| f6828e | After a key such as sin on the page Functions, the digits (123) come back by themselves: sin 30 takes fewer taps. Settings › Input turns it off | After a key such as sin on the Functions page, the digits (123) come back by themselves: sin 30 takes fewer taps. Settings › Input turns it off | 英語として不自然な語順・言い方 |
| 3b7aeb | On the page Functions, after a key that opens a bracket: the digits come next. Not in landscape, nor with two pages of keys side by side | On the Functions page, after a key that opens a bracket: the digits come next. Not in landscape, nor with two pages of keys side by side | 英語として不自然な語順・言い方 |
| 070001 | The button at the top left changes the screen: Simple (large keys), Scientific or Conversion. More of the history is in sight | The button at the top left changes the screen: Simple (large keys), Scientific or Conversion. More of the history is visible | 英語として不自然な語順・言い方 |
| 8aa966 | Turn the wheel at the right edge of the history with a finger to move quickly through a long history. The line numbers (#5) are now buttons that are easy to press | Turn the wheel at the right edge of the history with a finger to move quickly through a long history. The line numbers (#5) are now buttons that are easy to tap | 画面では「tap」 |
| 7aef04 | Signs as textbooks write them are worked out: ≦ ≧, ₅C₂, log₂ 8, ∜16 | Signs written as in textbooks work: ≦ ≧, ₅C₂, log₂ 8, ∜16 | 英語として不自然な語順・言い方 |
| e32b3c | Where calculators differ, how it was read is shown under the answer: log, 6 ÷ 2(1 + 2), 0⁰, ≈ | Where calculators differ, the way the expression was read is shown under the answer: log, 6 ÷ 2(1 + 2), 0⁰, ≈ | 英語として不自然な語順・言い方 |
| fe6a73 | Statistics: an example is tried without replacing your table, a CSV file or pasted values are checked before they are read, and the smallest or the largest value can be used alone | Statistics: you can try an example without replacing your table, a CSV file or pasted values are checked before they are read, and the smallest or the largest value can be used on its own | 英語として不自然な語順・言い方 |
| f9e7ec | At most {0} digits: this tool calculates with the about 16 digits of a JavaScript number, and keeps 4 in reserve | At most {0} digits: this tool calculates with JavaScript numbers (about 16 digits) and keeps 4 in reserve | 「the about 16 digits」は文法の誤り |
| a194f8 | Worked out with the about 16 digits of a JavaScript number ({0} at most) | Worked out with JavaScript numbers of about 16 digits ({0} at most) | 「the about 16 digits」は文法の誤り |
| 34379f | …1}. The engine works with {2} digits more than are shown. | …1}. The engine works with {2} more digits than are shown. | 英語として不自然な語順・言い方 |
| cb7e09 | The engine works with {0} digits more than are shown (numeric integration: {1} more, {2} at most); the numbers worked out with double precision show {3} digits at most. | The engine works with {0} more digits than are shown (numeric integration: {1} more, {2} at most); the numbers worked out with double precision show {3} digits at most. | 英語として不自然な語順・言い方 |
| 64789f | The engine works with {0} digits more than are shown (at least {1} near its limit) | The engine works with {0} more digits than are shown (at least {1} near its limit) | 英語として不自然な語順・言い方 |
| 9714ae | Numeric integration is certain to about {0} digits: {0} are shown (the engine works with {1}) | Numeric integration is reliable to about {0} digits: {0} are shown (the engine works with {1}) | 英語として不自然な語順・言い方 |
| 90f3fa | Line {0} was written in the number format used before ({1}): check it and write it again | Line {0} was written in the earlier number format ({1}): check it and write it again | 英語として不自然な語順・言い方 |
| 7f7677 | {0}: written in the number format used before ({1}); check it and write it again | {0}: written in the earlier number format ({1}); check it and write it again | 英語として不自然な語順・言い方 |
| fd1210 | Each pays the share rounded up to the step; what is paid too much is shown (or, rounded down, what one person pays more). | Each person pays their share rounded up to the step; the amount overpaid is shown (or, when rounding down, how much more one person pays). | 英語として不自然な語順・言い方 |
| 157ec1 | The number of people must be a whole number of 1 or more | The number of people must be a whole number, 1 or more | 英語として不自然な語順・言い方 |
| 62131b | Monthly payments with the interest of a year divided by 12. Equal principal: the first payment is the largest. | Monthly payments, with the yearly interest rate divided by 12. Equal principal: the first payment is the largest. | 英語として不自然な語順・言い方 |
| 088a9b | Interest added every month (the interest of a year divided by 12); a saving at the end of each month. | Interest is added every month (the yearly rate divided by 12), and the saving is paid in at the end of each month. | 英語として不自然な語順・言い方 |
| 73263c | The payments shown add up to {0}; worked out, {1}: {2} apart, as each month is shown rounded | The payments shown add up to {0}; the total worked out is {1}: a difference of {2}, because each month is shown rounded | 英語として不自然な語順・言い方 |
| a06004 | The payments shown add up to {0}, the total worked out | The payments shown add up to {0}, the same as the total worked out | 英語として不自然な語順・言い方 |
| e72592 | The average here is what was paid a share (with the fees typed); a broker's average for tax may be worked out another way. | The average here is what was paid per share (with the fees typed); a broker's average for tax may be worked out another way. | 英語として不自然な語順・言い方 |
| b7ae2c | The way a broker counts gains, the haircut and the costs, and the time of the check (the close), differ; check with your broker. | How gains, the haircut and the costs are counted, and when the check is made (the close), differ from broker to broker; ask your broker. | 英語として不自然な語順・言い方 |
| 189dd4 | Rates and the way days are counted differ by broker and change. | Rates and the way days are counted differ from broker to broker and can change. | 英語として不自然な語順・言い方 |
| 4c7af7 | …bought × rate then), of which the price gives shares × (price − bought) × rate then, and the rate the rest. | …bought × rate then), of which shares × (price − bought) × rate then comes from the price and the rest from the exchange rate. | 英語として不自然な語順・言い方 |
| b5ec4c | No exchange rate for {0}: type the rate | There is no exchange rate for {0}: type the rate | 英語として不自然な語順・言い方 |
| 36b94f | …e SI base units (49 kg·m/s²). A sum whose units do not match (1 m + 1 s) is said even when this is off | …e SI base units (49 kg·m/s²). You are told about a sum whose units do not match (1 m + 1 s) even when this is off | 英語として不自然な語順・言い方 |
| e37e77 | In the label in the corner of the AR screen: the pictures drawn in a second, the camera pictures in a second (in brackets) and the time of a frame | In the label in the corner of the AR screen: the frames drawn per second, the camera frames per second (in brackets) and the time of one frame | 英語として不自然な語順・言い方 |
| 63ebeb | In the label in the corner of the realistic view, and under the 3D view after it is closed: the pictures drawn in a second and the time it took to open | In the label in the corner of the realistic view, and under the 3D view after it is closed: the frames drawn per second and the time it took to open | 英語として不自然な語順・言い方 |
| aef599 | Off: drawn with OpenGL ES 2.0 as up to version 2.0.1. The measuring is the same either way | Off: drawn with OpenGL ES 2.0 as in versions up to 2.0.1. The measuring is the same either way | 英語として不自然な語順・言い方 |
| 815308 | … new calculation, an operator goes on from the answer (ans); ⌫ or a tap on the expression changes it. Off: the field is emptied after =, as up to 1.17.0 | … new calculation, an operator continues from the answer (ans); ⌫ or a tap on the expression changes it. Off: the field is emptied after =, as in versions up to 1.17.0 | 英語として不自然な語順・言い方 |
| 652dc5 | How the tools of IT write AND, OR, NOT and the complement. Both are understood when typed | How the IT tools write AND, OR, NOT and the complement. Both ways are understood when typed | 英語として不自然な語順・言い方 |
| 9877e8 | A sixth tab: AND, OR, XOR, NOT, shifts and A–F; the answer in 16, 10, 8 and 2 with its bits, in 8 to 64 bits, signed or not | A sixth tab: AND, OR, XOR, NOT, shifts and A–F; the answer in base 16, 10, 8 and 2 with its bits, in 8 to 64 bits, signed or not | 英語として不自然な語順・言い方 |
| d0682c | More than a screen above the newest answer with a finger: the keys fold away (as with ⌄). Back at the end, a tap on the field, ⌃ or an answer put into the field brings them back. Not in landscape or with two… | When you scroll more than a screen above the newest answer with a finger, the keys fold away (as with ⌄). They come back at the end of the history, or with a tap on the field, ⌃ or an answer put into the field. Not in landscape or with two… | 英語として不自然な語順・言い方 |
| 582e3f | From a file made with "Export data…": what you choose replaces what is here | From a file made with "Export data…": what you choose replaces what is here now | 英語として不自然な語順・言い方 |
| f1f566 | Put the digits of every tool, the precision and the maximum decimal places back to their defaults? | Reset the digits of every tool, the precision and the maximum decimal places to their defaults? | 英語として不自然な語順・言い方 |
| c61967 | A calculator that looks the way you like, the keys where they were | A calculator that looks the way you like, with the keys where they were | 英語として不自然な語順・言い方 |
| ae1b7e | Print the solids you made on a 3D printer | Print the solids you made with a 3D printer | 英語として不自然な語順・言い方 |
| fb010c | Keep several memos and save them as files | Keep several notes and save them as files | 「memo」と「note」がまざっていた |
| e533fc | Several memos of calculations, and saving them as text or CSV (the first memo is free) | Several calculation notes, and saving them as text or CSV (the first one is free) | 「memo」と「note」がまざっていた |
| 322374 | Work out a whole list of addresses, networks or times at once | Work out a whole list of addresses, networks or times in one go | 英語として不自然な語順・言い方 |
| 6d1c9d | More than 10 addresses, networks or times worked out at once in the practical calculations of IT (up to 10 lines are free) | More than 10 addresses, networks or times worked out in one go in the IT calculations for work (up to 10 lines are free) | 英語として不自然な語順・言い方 |
| b1b688 | …R², prediction and graph (the line stays free) | …R², prediction and graph (the straight line stays free) | 英語として不自然な語順・言い方 |
| 5544d2 | The 3D graph and a slider moving as a moving picture (GIF), and pictures of the graphs at full resolution | The 3D graph and a moving slider as an animated picture (GIF), and pictures of the graphs at full resolution | 英語として不自然な語順・言い方 |
| 0d49fc | It is free for you, because you used QCalc before QCalc Pro began. Thank you! | It is free for you, because you were using QCalc before QCalc Pro existed. Thank you! | 英語として不自然な語順・言い方 |
| da3dcd | …(rounded), and #n and ans use it so. A backup (JSON file) keeps s… | …(rounded), and #n and ans use that value. A backup (JSON file) keeps s… | 英語として不自然な語順・言い方 |
| 061fcc | Settings: as at the first start (the language as the device), with what the tools and the graph keep | Settings: as when first opened (in the language of the device), with what the tools and the graph keep | 英語として不自然な語順・言い方 |
| e52f8b | Your QCalc Pro purchase is not removed (nor the free trial of 3D, nor the marks of what you have seen). Undo shows for a few seconds after. | Your QCalc Pro purchase is not removed (nor is the free trial of 3D, nor what you have already seen). Undo is shown for a few seconds afterwards. | 英語として不自然な語順・言い方 |
| a440e0 | What you choose replaces what is here now (your QCalc Pro purchase stays). Undo shows for a few seconds after. | What you choose replaces what is here now (your QCalc Pro purchase stays). Undo is shown for a few seconds afterwards. | 英語として不自然な語順・言い方 |
| 5143a4 | Nothing was changed: there is no room to keep a copy for Undo (the storage of QCalc is full). Delete some long lines of the history or of the notes, then try again. | Nothing was changed: there is no room to keep a copy for Undo (QCalc’s storage is full). Delete some long lines from the history or the notes, then try again. | 英語として不自然な語順・言い方 |
| f2768d | The data could not be saved (the storage of QCalc is full). Part of what was here before is not back yet. The rest is put back the next time you open the app. | The data could not be saved (QCalc’s storage is full). Part of your earlier data is not back yet. The rest will be restored the next time you open the app. | 英語として不自然な語順・言い方 |
| 59da10 | Nothing was changed: the data could not be saved (the storage of QCalc is full). What was here before was put back. | Nothing was changed: the data could not be saved (QCalc’s storage is full). Your earlier data was restored. | 英語として不自然な語順・言い方 |
| 0329b7 | Part of what was here before could not be put back. | Part of your earlier data could not be restored. | 英語として不自然な語順・言い方 |
| d64e92 | Variables and functions not put back: {0}. Make them again in Lists › Your definitions. | Variables and functions not restored: {0}. Make them again in Lists › Your definitions. | 英語として不自然な語順・言い方 |
| 303573 | The last change of your data (Reset everything or Read data…) did not finish: what was here before was put back. | The last change to your data (Reset everything or Read data…) did not finish: your earlier data was restored. | 英語として不自然な語順・言い方 |
| 33d17d | These cannot go in a data file ("Read data…" would not take them back): | These cannot go in a data file ("Read data…" would not bring them back): | 英語として不自然な語順・言い方 |
| 2ea775 | Not read: "{0}" in this file cannot be brought back as it is (something is missing or damaged, or it is more than QCalc keeps). Nothing was changed. | Not read: "{0}" in this file cannot be restored as it is (something is missing or damaged, or it is more than QCalc keeps). Nothing was changed. | 英語として不自然な語順・言い方 |
| 53f93f | Your history has passed 100 lines. Before you reinsta… | Your history has more than 100 lines. Before you reinsta… | 英語として不自然な語順・言い方 |
| 99a33d | When QCalc does not have the language of the device, it is in English | If QCalc does not have the language of the device, it is shown in English | 英語として不自然な語順・言い方 |
| 1a6b96 | The saved user definitions could not be read, so their file was moved aside | The saved definitions could not be read, so their file was set aside | 英語として不自然な語順・言い方 |
| d16a59 | Not written: QCalc could not read back the file it would write | Not written: QCalc could not read back the file it was about to write | 英語として不自然な語順・言い方 |
| b76661 | The region of the line is turned once around the axis: an open line with the axis, a closed line inside it (on both sides of … | The region of the curve is turned once around the axis: an open curve with the axis, a closed curve inside it (on both sides of … | 「parametric / implicit line」。数学の言葉は「curve」 |
| 94c690 | The parametric or polar line has no points in its range: check the range | The parametric or polar curve has no points in its range: check the range | 「parametric / implicit line」。数学の言葉は「curve」 |
| 06b55d | For a parametric or polar line, its length and the area inside it are in its row under the graph (Length, Area). "Make a solid" turns it around an axis. | For a parametric or polar curve, its length and the area inside it are in its row under the graph (Length, Area). "Make a solid" turns it around an axis. | 「parametric / implicit line」。数学の言葉は「curve」 |
| 23bb69 | An implicit line cannot be turned into a solid: draw y = f(x), or a parametric or polar line | An implicit curve cannot be turned into a solid: draw y = f(x), or a parametric or polar curve | 「parametric / implicit line」。数学の言葉は「curve」 |
| 8fb39f | The area tools are for lines y = f(x): an implicit line has none | The area tools are for curves y = f(x): an implicit curve has none | 「parametric / implicit line」。数学の言葉は「curve」 |
| 5f4360 | Draw a line first: y = f(x), or a parametric or polar line | Draw a curve first: y = f(x), or a parametric or polar curve | 「parametric / implicit line」。数学の言葉は「curve」 |
| c13436 | The line has gaps (no real values in a part of its range): it cannot be turned into a solid | The curve has gaps (no real values in a part of its range): it cannot be turned into a solid | 「parametric / implicit line」。数学の言葉は「curve」 |
| 66b2b5 | The line lies on the axis: turned, it makes no solid | The curve lies on the axis: turned, it makes no solid | 「parametric / implicit line」。数学の言葉は「curve」 |
| 91dc25 | The line goes back along the axis, so the region between it and the axis is not clear. Turn a closed line, or a line that goes one way along the axis. | The curve goes back along the axis, so the region between it and the axis is not clear. Turn a closed curve, or a curve that goes one way along the axis. | 「parametric / implicit line」。数学の言葉は「curve」 |
| 79323f | The line crosses itself, so the region inside it is not clear | The curve crosses itself, so the region inside it is not clear | 「parametric / implicit line」。数学の言葉は「curve」 |
| af4782 | The line goes over itself, so the region inside it is not clear | The curve goes over itself, so the region inside it is not clear | 「parametric / implicit line」。数学の言葉は「curve」 |
| 6e55be | Cross sections stand on a region between lines y = f(x). For a parametric or polar line, choose Revolution. | Cross sections stand on a region between curves y = f(x). For a parametric or polar curve, choose Revolution. | 「parametric / implicit line」。数学の言葉は「curve」 |
| 2a6699 | Along the line: V = π\|∫u² dw\| (u: the distance of the line from the axis, w: the place along the axis; Green\'s theorem, the same as π∫R² dx for y = f(x)) | Along the curve: V = π\|∫u² dw\| (u: the distance of the curve from the axis, w: the place along the axis; Green\'s theorem, the same as π∫R² dx for y = f(x)) | 「parametric / implicit line」。数学の言葉は「curve」 |
| dc5d40 | The region inside the line (on one side of the axis) | The region inside the curve (on one side of the axis) | 「parametric / implicit line」。数学の言葉は「curve」 |
| 830b64 | The line is on both sides of the axis, and the two sides cross when folded: the two together, from the drawn line | The curve is on both sides of the axis, and the two sides cross when folded: the two together, from the drawn curve | 「parametric / implicit line」。数学の言葉は「curve」 |
| 3b72bd | The line crosses itself on the axis: cut there into loops, each turned; the loops make the same solid, which is counted once | The curve crosses itself on the axis: cut there into loops, each turned; the loops make the same solid, which is counted once | 「parametric / implicit line」。数学の言葉は「curve」 |
| 9d61a4 | The line crosses itself on the axis: cut there into loops, each turned, the solids added | The curve crosses itself on the axis: cut there into loops, each turned, the solids added | 「parametric / implicit line」。数学の言葉は「curve」 |
| 7e8076 | The line is on both sides of the axis: the half on one side, which holds the other side when folded | The curve is on both sides of the axis: the half on one side, which holds the other side when folded | 「parametric / implicit line」。数学の言葉は「curve」 |
| c3bdfd | Surface area: S = 2π∫\|u\| ds along the parts of the line on the outside of the solid (a part of the line inside the solid is not counted) | Surface area: S = 2π∫\|u\| ds along the parts of the curve on the outside of the solid (a part of the curve inside the solid is not counted) | 「parametric / implicit line」。数学の言葉は「curve」 |
| c868fc | Turn every bit over and add 1 (that is 2ⁿ − x) | Invert every bit and add 1 (that is 2ⁿ − x) | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 8e3efb | These tools are for lines y = f(x): draw one first (not for parametric, polar or implicit lines) | These tools are for curves y = f(x): draw one first (not for parametric, polar or implicit curves) | 「parametric / implicit line」。数学の言葉は「curve」 |
| 0f2309 | Tap point A on the graph (a line or anywhere) | Tap point A on the graph (a curve or anywhere) | 「parametric / implicit line」。数学の言葉は「curve」 |
| 82681c | On a line, the point is on the line: its x is made round for the… | On a curve, the point is on the curve: its x is made round for the… | 「parametric / implicit line」。数学の言葉は「curve」 |
| 2d97f2 | It takes long: press "Calculate" (with the time limit of the settings), or try a lower degree | It takes a long time: press "Calculate" (with the time limit of the settings), or try a lower degree | 「It takes long」は肯定文では言わない |
| 079247 | Area: the line crosses itself, so no area is given | Area: the curve crosses itself, so no area is given | 「parametric / implicit line」。数学の言葉は「curve」 |
| 35b156 | The tools below are for lines y = f(x): parametric and polar lines have their length and area above | The tools below are for curves y = f(x): parametric and polar curves have their length and area above | 「parametric / implicit line」。数学の言葉は「curve」 |
| 831f50 | The tools below are for lines y = f(x), not for parametric, polar or implicit lines | The tools below are for curves y = f(x), not for parametric, polar or implicit curves | 「parametric / implicit line」。数学の言葉は「curve」 |
| 205e00 | It takes long: tap "Area" again to calculate it with the full time limit | It takes a long time: tap "Area" again to calculate it with the full time limit | 「It takes long」は肯定文では言わない |
| a9607a | Bitwise NOT: every bit turned over (~) | Bitwise NOT: every bit inverted (~) | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| c7ea6d | Points x y (one a line) | Points x y (one per line) | 「one a line」「bits a second」は普通「per」 |
| 56ba43 | Sets (one a line) | Sets (one per line) | 「one a line」「bits a second」は普通「per」 |
| 1ca2b0 | Write the transitions, one a line | Write the transitions, one per line | 「one a line」「bits a second」は普通「per」 |
| 00dfdf | Transitions (one a line) | Transitions (one per line) | 「one a line」「bits a second」は普通「per」 |
| 04516b | Strings to try (one a line) | Strings to try (one per line) | 「one a line」「bits a second」は普通「per」 |
| 2ce5d1 | Up to {0} characters a line: the rest is left out | Up to {0} characters per line: the rest is left out | 「one a line」「bits a second」は普通「per」 |
| 043e18 | the bits up to the first 1 as they are, then each bit turned over | the bits up to the first 1 as they are, then each bit inverted | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| e670ae | The machine (one a line, or a table) | The machine (one per line, or a table) | 「one a line」「bits a second」は普通「per」 |
| f3fa8d | Edges (one a line: A - B, A → B, A - B 5), a matrix, a list (A: B, C) or a CSV | Edges (one per line: A - B, A → B, A - B 5), a matrix, a list (A: B, C) or a CSV | 「one a line」「bits a second」は普通「per」 |
| 4d1d17 | Tasks (one a line: task, days, what it waits for) | Tasks (one per line: task, days, what it waits for) | 「one a line」「bits a second」は普通「per」 |
| 183939 | Valid classes: a name and a range, one a line | Valid classes: a name and a range, one per line | 「one a line」「bits a second」は普通「per」 |
| 057899 | Conditions, one a line | Conditions, one per line | 「one a line」「bits a second」は普通「per」 |
| 83ee68 | Parameters: a name, then its values, one a line | Parameters: a name, then its values, one per line | 「one a line」「bits a second」は普通「per」 |
| 47d82f | Constraints (optional), one a line | Constraints (optional), one per line | 「one a line」「bits a second」は普通「per」 |
| f0b687 | …e; MIPS (million instructions a second) = frequency ÷ (CPI × … | …e; MIPS (million instructions per second) = frequency ÷ (CPI × … | 「one a line」「bits a second」は普通「per」 |
| 30d0ee | …Transfer time = data ÷ (bytes a track) × the time of a rotati… | …Transfer time = data ÷ (bytes per track) × the time of a rotati… | 「one a line」「bits a second」は普通「per」 |
| 360323 | …ithout a unit: bytes and bits a second. | …ithout a unit: bytes and bits per second. | 「one a line」「bits a second」は普通「per」 |
| cf2c03 | Line utilization = bits sent a second ÷ line speed = size × 8 × messages a second ÷ speed. Near 100 % th… | Line utilization = bits sent per second ÷ line speed = size × 8 × messages per second ÷ speed. Near 100 % th… | 「one a line」「bits a second」は普通「per」 |
| 44f8f2 | Bits a second = {0} B × 8 × {1}/s = {2} bit/s | Bits per second = {0} B × 8 × {1}/s = {2} bit/s | 「one a line」「bits a second」は普通「per」 |
| d1edad | … image: width × height × bits a pixel ÷ 8 bytes (n colors need ⌈log₂ n⌉ bits). Video: × frames a second × seconds, then divide… | … image: width × height × bits per pixel ÷ 8 bytes (n colors need ⌈log₂ n⌉ bits). Video: × frames per second × seconds, then divide… | 「one a line」「bits a second」は普通「per」 |
| fcef49 | {0} colors: 2^{1} ≥ {0}, so {1} bits a pixel | {0} colors: 2^{1} ≥ {0}, so {1} bits per pixel | 「one a line」「bits a second」は普通「per」 |
| 850160 | × {0} frames a second × {1} s = {2} B | × {0} frames per second × {1} s = {2} B | 「one a line」「bits a second」は普通「per」 |
| 88d277 | Strings (one a line) | Strings (one per line) | 「one a line」「bits a second」は普通「per」 |
| 1b266b | Operations (one a line) | Operations (one per line) | 「one a line」「bits a second」は普通「per」 |
| 4dbf79 | Items: weight value (one a line) | Items: weight value (one per line) | 「one a line」「bits a second」は普通「per」 |
| 0264f1 | Edges with weights (one a line) | Edges with weights (one per line) | 「one a line」「bits a second」は普通「per」 |
| 530a71 | Networks or addresses, one a line (up to 5000) | Networks or addresses, one per line (up to 5000) | 「one a line」「bits a second」は普通「per」 |
| c0c51b | Networks (a name after it if you like), one a line | Networks (a name after it if you like), one per line | 「one a line」「bits a second」は普通「per」 |
| 8e3e53 | Addresses, one a line (up to 5000) | Addresses, one per line (up to 5000) | 「one a line」「bits a second」は普通「per」 |
| d94091 | …the 7th bit of the first byte turned over. | …the 7th bit of the first byte flipped. | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 6b148a | Times, one a line: UNIX seconds or milliseconds, or ISO 8601 | Times, one per line: UNIX seconds or milliseconds, or ISO 8601 | 「one a line」「bits a second」は普通「per」 |
| 371009 | … take out), OR sets them, XOR turns them over, AND NOT clears them, NOT turns every bit over. << and >> move the bits; >> … | … take out), OR sets them, XOR flips them, AND NOT clears them, NOT inverts every bit. << and >> move the bits; >> … | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| d39745 | The symbols of MIL (ANSI), as in the exams. A small circle at the output turns the value over (NOT). NAND alone can make every gate. | The symbols of MIL (ANSI), as in the exams. A small circle at the output inverts the value (NOT). NAND alone can make every gate. | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| e8074d | …n the table). Tap a switch to turn an input over: the wires that are 1 light u… | …n the table). Tap a switch to change an input: the wires that are 1 light u… | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| ca01b8 | …es D. JK: like SR, J = K = 1 turns Q over. T: T = 1 turns Q over (a counter halves the frequen… | …es D. JK: like SR, J = K = 1 toggles Q. T: T = 1 toggles Q (a counter halves the frequen… | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 575968 | Bytes in hexadecimal (2 digits a byte), up to 32 bytes | Bytes in hexadecimal (2 digits per byte), up to 32 bytes | 「one a line」「bits a second」は普通「per」 |
| be9795 | …The 1’s complement: every bit turned over; the 2’s complement: the 1’s … | …The 1’s complement: every bit inverted; the 2’s complement: the 1’s … | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 700bd8 | 2’s complement: turn over and add 1: {0} → {1}, the value −{2} | 2’s complement: invert and add 1: {0} → {1}, the value −{2} | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 47412e | …, F none). Packed: two digits a byte, the last half byte the … | …, F none). Packed: two digits per byte, the last half byte the … | 「one a line」「bits a second」は普通「per」 |
| c56e98 | Two digits a byte; the last half byte is the sign | Two digits per byte; the last half byte is the sign | 「one a line」「bits a second」は普通「per」 |
| d3d88f | Constraints, one a line (x, y ≥ 0 taken) | Constraints, one per line (x, y ≥ 0 taken) | 「one a line」「bits a second」は普通「per」 |
| 0cac3c | …s least. Order point = demand a day × lead time + safety stoc… | …s least. Order point = demand per day × lead time + safety stoc… | 「one a line」「bits a second」は普通「per」 |
| f25736 | Counts a line: type, low, average, high (EI EO EQ ILF EIF) | Counts per line: type, low, average, high (EI EO EQ ILF EIF) | 「one a line」「bits a second」は普通「per」 |
| 637ab7 | …ts F ÷ (price − variable cost a unit). Margin of safety = (sa… | …ts F ÷ (price − variable cost per unit). Margin of safety = (sa… | 「one a line」「bits a second」は普通「per」 |
| b75391 | Score and actual (1 positive, 0 negative) a line | Score and actual (1 positive, 0 negative), one per line | 「one a line」「bits a second」は普通「per」 |
| af2809 | Points x y, one a line | Points x y, one per line | 「one a line」「bits a second」は普通「per」 |
| 92cc45 | After a split: the counts of each child, one a line | After a split: the counts of each child, one per line | 「one a line」「bits a second」は普通「per」 |
| e0d5a7 | Congruences, one a line (7x ≡ 3 (mod 12), x ≡ 2 (mod 5)) | Congruences, one per line (7x ≡ 3 (mod 12), x ≡ 2 (mod 5)) | 「one a line」「bits a second」は普通「per」 |
| f45012 | …rapped around, then every bit turned over. | …rapped around, then every bit inverted. | ビットの反転は教科書では「invert / flip」（「turn over」は言わない） |
| 7739da | The matrix must be square ({0} rows: {0} numbers a row) | The matrix must be square ({0} rows: {0} numbers per row) | 「one a line」「bits a second」は普通「per」 |
| 0be080 | Values and probabilities (one a line) | Values and probabilities (one per line) | 「one a line」「bits a second」は普通「per」 |
| be439e | Subgroups (one a line) | Subgroups (one per line) | 「one a line」「bits a second」は普通「per」 |
| 0cd29f | Operations in the order applied, one a line (T, R, S, H, F) | Operations in the order applied, one per line (T, R, S, H, F) | 「one a line」「bits a second」は普通「per」 |
| 48eb70 | Operations in the order applied, one a line (T, Rx Ry Rz, R, S, F) | Operations in the order applied, one per line (T, Rx Ry Rz, R, S, F) | 「one a line」「bits a second」は普通「per」 |
| 8850f5 | Points x y z, one a line | Points x y z, one per line | 「one a line」「bits a second」は普通「per」 |
| 2effb5 | Control points x y (or x y z), one a line (2 to 10) | Control points x y (or x y z), one per line (2 to 10) | 「one a line」「bits a second」は普通「per」 |
| b09dbb | Units that do not match are added ({0} and {1}): the answer is not one quantity | Units that do not match were added together ({0} and {1}): the answer is not one quantity | 英語として不自然な言い方 |
| d0397d | {0} was taken as work (energy): a torque has the same unit, and is another quantity | {0} was taken as work (energy): a torque has the same unit but is a different quantity | 英語として不自然な言い方 |
| 5df412 | Still working out the calculation before: = again when it is done | Still working out the previous calculation: press = again when it is done | 「the calculation before」は文にならない |
| 5793c2 | #{0} was worked out with the settings before the change; = works it out again | #{0} was worked out with the settings before the change; press = to work it out again | 英語として不自然な言い方 |
| 106414 | Could not calculate: something went wrong inside; the next calculation can be done | Could not calculate: an internal error occurred; you can go on with the next calculation | 英語として不自然な言い方 |
| 493e14 | Touching an expression edits its line; = replaces it. Cancel, Back, AC or Esc stops (the history stays as it is). | Tapping an expression edits its line; = replaces it. Cancel, Back, AC or Esc stops (the history stays as it is). | 英語として不自然な言い方 |
| 9d35fc | The GIF shows the solid turning into being (3 seconds). | The GIF shows the solid taking shape (3 seconds). | 「turning into being」は意味が通らない |
| 341c38 | The camera is used by another app. Close it and start again. | Another app is using the camera. Close it and start again. | 英語として不自然な言い方 |
| 803f5d | …en speed (10⁹ steps a second: about a computer of today). 2ⁿ and … | …en speed (10⁹ steps a second: roughly a computer of today). 2ⁿ and … | 英語として不自然な言い方 |
| 4ad0d4 | mirrored (the order of the corners turns over) | mirrored (the order of the corners is reversed) | 英語として不自然な言い方 |
| a3eb7d | Two wrong bits are not found right by (7,4): it corrects one bit | (7,4) does not find two wrong bits correctly: it corrects one bit | 英語として不自然な言い方 |
| 745940 | {0}: per a time (120/h) or the mean interval (30 s) | {0}: a rate (120/h) or the mean interval (30 s) | 「per a time」は文法の誤り |
| 4fc04e | For a function of several letters: the derivative by one, the others held still. | For a function of several variables: the derivative with respect to one, the others held constant. | 数学の言葉は「variable」（「letter」だった） |
| f896b6 | Treating the other letters as 0 instead of as constants. | Treating the other variables as 0 instead of as constants. | 数学の言葉は「variable」（「letter」だった） |
| 7085ff | sin x and its Taylor polynomial x − x³/3! + x⁵/5! − …: more terms follow sin x farther (x in radians) | sin x and its Taylor polynomial x − x³/3! + x⁵/5! − …: with more terms it follows sin x farther (x in radians) | 英語として不自然な言い方 |
| 3a1ea8 | The length around a circle divided by its width: always 3.14159… | The circumference of a circle divided by its diameter: always 3.14159… | 数学の言葉に |
| 126596 | A bicycle wheel 70 cm wide moves π × 70 ≈ 220 cm in one turn. | A bicycle wheel 70 cm in diameter moves π × 70 ≈ 220 cm in one turn. | 数学の言葉に |
| 6bc64a | Using the diameter for r: the area of a circle 10 wide is π × 5², not π × 10². | Using the diameter for r: the area of a circle of diameter 10 is π × 5², not π × 10². | 数学の言葉に |
