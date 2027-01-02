# プライバシーポリシーの案（2.6.0、L34）

担当：QCalc実装7。**docs/privacy.html は変えていない。公開は、レビュー担当がオーナーと決めてから。**

## 調べた事

ページが保存する物の表（core/src/persist.ts の PAGE_KEYS）と、今のページの「6. 端末に保存する情報」を比べた。どれも端末の中だけにあり、開発者にも、ほかの誰にも送らない（1〜5 は変えなくてよい）。今の一覧に無い物：

| 残す物 | 保存の名前 | いつから |
|---|---|---|
| 計算メモ（自分で打った物も。今はファイルや共有から読んだ物だけが書いてある） | notes | 前から |
| 道具・式の画面・グラフ・IT の道具に最後に入れた値、式、範囲。打ちかけの文 | tool.*、forms、it.*、plot.*、shapes、profile、stats、now | 前から（打ちかけの全部は 2.6.0） |
| 名前を付けて残した物：自分の公式、集合、正規表現 | physics.own、it.setvars、it.*（正規表現は 2.6.0） | 一部は 2.6.0 |
| 最近使った道具・単位・通貨・記号、固定した記号、自分が打つ単位の書き方 | tools.recent、units.recent、conv.recent、symrecent、sympins、units.typed（2.6.0） | 一部は 2.6.0 |
| 見せた例や案内、読んだカード、もう一度解く練習問題 | first231・first232・hedittip など、learn、symlearned、practice.redo | 前から |
| メモリーの値、RPN のスタック | memory、rpn | 前から |
| ウィジェットに出す最後の答え | Quick.java の SharedPreferences | 前から |

「設定をすべて元に戻す」の取り消しのための写し（resetundo）は、同じ物の写しなので書かない。

## 直し方

- 6 の一覧の「計算の履歴と入力中の式」の次に、下の 4 行を足す。「定義した変数と関数」などは、そのまま。
- 改定日に 1 つ足す：「2027 年 1 月 x 日（端末に保存する情報の一覧を、くわしくしました。集める情報は変わっていません）」。

### 日本語
- 計算メモ、メモリーの値、RPN のスタック
- 道具・式の画面・グラフに最後に入れた値や式と、打ちかけの内容（次に開いたときに続けられるようにするため）
- 名前を付けて保存したもの（自分の公式、集合、正規表現）
- 最近使った道具・単位・通貨・記号、表示済みの例や案内、読んだカード、もう一度解く練習問題と、ウィジェットに表示する最後の答え
- 改定日：端末に保存する情報の一覧をくわしくしました（収集する情報は変わっていません）

### English
- Your calculation notes, the values in the memory, and the RPN stack
- The values and expressions last entered in the tools, forms and graphs, and anything you have not finished typing, so that you can go on where you left off
- What you saved under a name: your own formulas, sets and regular expressions
- The tools, units, currencies and symbols you used last, the examples and hints already shown, the cards you have read, the practice problems to try again, and the last result for the widget
- Updated: a fuller list of the information stored on the device; what is collected has not changed

### Deutsch
- Deine Rechennotizen, die Werte im Speicher und der RPN-Stapel
- Die zuletzt in Werkzeugen, Formularen und Graphen eingegebenen Werte und Ausdrücke sowie angefangene Eingaben, damit du dort weitermachen kannst
- Was du unter einem Namen gespeichert hast: eigene Formeln, Mengen und reguläre Ausdrücke
- Zuletzt benutzte Werkzeuge, Einheiten, Währungen und Symbole, bereits gezeigte Beispiele und Hinweise, gelesene Karten, Übungsaufgaben zum Wiederholen und das letzte Ergebnis für das Widget
- Aktualisiert: ausführlichere Liste der auf dem Gerät gespeicherten Informationen; an den erhobenen Daten hat sich nichts geändert

### Español
- Tus notas de cálculo, los valores de la memoria y la pila RPN
- Los últimos valores y expresiones que escribiste en las herramientas, los formularios y los gráficos, y lo que dejaste a medias, para que puedas continuar donde lo dejaste
- Lo que guardaste con un nombre: tus fórmulas, conjuntos y expresiones regulares
- Las herramientas, unidades, monedas y símbolos que usaste por última vez, los ejemplos y avisos ya mostrados, las tarjetas leídas, los ejercicios para repetir y el último resultado para el widget
- Actualización: lista más completa de la información guardada en el dispositivo; lo que se recopila no ha cambiado

### Français
- Vos notes de calcul, les valeurs de la mémoire et la pile RPN
- Les dernières valeurs et expressions saisies dans les outils, les formulaires et les graphiques, ainsi que les saisies inachevées, pour que vous puissiez reprendre où vous en étiez
- Ce que vous avez enregistré sous un nom : vos formules, ensembles et expressions régulières
- Les outils, unités, devises et symboles utilisés en dernier, les exemples et conseils déjà affichés, les fiches lues, les exercices à refaire et le dernier résultat pour le widget
- Mise à jour : liste plus complète des informations enregistrées sur l’appareil ; les données collectées n’ont pas changé

### 한국어
- 계산 메모, 메모리 값, RPN 스택
- 도구·식 화면·그래프에 마지막으로 넣은 값과 식, 입력하다 만 내용(다음에 열었을 때 이어서 할 수 있도록)
- 이름을 붙여 저장한 것(내 공식, 집합, 정규식)
- 최근에 사용한 도구·단위·통화·기호, 이미 보여 준 예와 안내, 읽은 카드, 다시 풀 연습 문제, 위젯에 표시하는 마지막 답
- 개정: 기기에 저장하는 정보의 목록을 자세히 적었습니다(수집하는 정보는 바뀌지 않았습니다)

### 繁體中文
- 計算筆記、記憶體中的數值與 RPN 堆疊
- 在工具、算式畫面與圖形中最後輸入的數值和算式，以及尚未輸入完的內容（讓您下次可以接著做）
- 您命名儲存的項目：自己的公式、集合與正規表示式
- 最近使用的工具、單位、貨幣與符號，已顯示過的範例與提示，讀過的卡片，要再練習的題目，以及小工具顯示的最後答案
- 修訂：更詳細地列出儲存在裝置上的資訊；收集的資訊沒有改變

### Italiano
- Le tue note di calcolo, i valori in memoria e la pila RPN
- Gli ultimi valori e le ultime espressioni inseriti negli strumenti, nei moduli e nei grafici, e ciò che non hai finito di scrivere, così puoi riprendere da dove eri
- Ciò che hai salvato con un nome: le tue formule, gli insiemi e le espressioni regolari
- Gli strumenti, le unità, le valute e i simboli usati per ultimi, gli esempi e i suggerimenti già mostrati, le schede lette, gli esercizi da rifare e l'ultimo risultato per il widget
- Aggiornamento: elenco più completo delle informazioni salvate sul dispositivo; i dati raccolti non sono cambiati

### Português (Brasil)
- Suas notas de cálculo, os valores da memória e a pilha RPN
- Os últimos valores e expressões digitados nas ferramentas, nos formulários e nos gráficos, e o que você não terminou de digitar, para continuar de onde parou
- O que você salvou com um nome: suas fórmulas, conjuntos e expressões regulares
- As ferramentas, unidades, moedas e símbolos usados por último, os exemplos e avisos já mostrados, os cartões lidos, os exercícios para refazer e o último resultado para o widget
- Atualização: lista mais completa das informações guardadas no aparelho; o que é coletado não mudou

### Bahasa Indonesia
- Catatan hitungan Anda, nilai di memori, dan tumpukan RPN
- Nilai dan ekspresi yang terakhir Anda masukkan di alat, formulir, dan grafik, serta yang belum selesai diketik, agar Anda bisa melanjutkannya
- Yang Anda simpan dengan nama: rumus, himpunan, dan ekspresi reguler Anda
- Alat, satuan, mata uang, dan simbol yang terakhir dipakai, contoh dan petunjuk yang sudah ditampilkan, kartu yang sudah dibaca, soal latihan untuk diulang, dan hasil terakhir untuk widget
- Diperbarui: daftar informasi yang disimpan di perangkat dibuat lebih lengkap; data yang dikumpulkan tidak berubah
