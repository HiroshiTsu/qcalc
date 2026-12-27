# feature/next-one-44：「数が 1 の時の文」の読み合わせ（列の 44 番、QCalc実装2、2026-12-27）

- 基点：feature/next-232 = ce295bb6。読んだ物：app/assets/qc-one.js（実装8 が書いた物）。19 文 × 6 言語と、単数にする言葉の表。
- 読み方：画面の全部の文に 1（フランス語は 0 も）を入れて、実際に出る文を作り、単数に変わった文（6 言語で約 2,700）を全部読んだ。変わらなかった文は、英語・スペイン語は全部、ほかの 4 言語は、次の言葉が複数の形に見える物を機械で選んで読んだ。
- **母語の人の読み合わせは、まだ。** 私も母語ではない。

## 見つけた型
1. **個数ではない値を、個数として単数にしていた**：「The numbers whose square is 1 **is** ±1」（6 言語。x² = 1 の途中式で出る）、ドイツ語「bei t = 1 **ist** die Gewichte」。→ 単数にしない一覧（KEEP）を足した。
2. **数の前の言葉、離れた動詞が合わない**：下の表。→ 1 の時の文（WHOLE）を足した。1 つの文に数が 2 つある時は、2 つ目を「番号#2」で書ける。
3. **言葉の表に抜け**：en repeat、es encontradas・elegidas・iguales・faltan・contradictorias、pt-BR encontradas・selecionadas・iguais・contraditórias、fr choisies・restantes・identiques・nécessaires・manquantes・contradictoires、it trovate・selezionate・uguali・mancanti・contraddittorie。

上限の数（「Up to {0} …」など）のように 1 が来ない文は、変えていない。

## 19 文の直し
| 前 | 後 | 理由 |
|---|---|---|
| Not drawn, all or in part: 1 shape | Not drawn, in whole or in part: 1 shape | 決まった言い方 |
| Não desenhada, no todo ou em parte: 1 forma | Não desenhada, total ou parcialmente: 1 forma | 自然な言い方 |
| 1 Form außerhalb der XY-Ebene wird auf sie projiziert gezeichnet | 1 Form außerhalb der XY-Ebene wird als Projektion auf diese Ebene gezeichnet | 「auf sie projiziert gezeichnet」は直訳 |
| (« … » : 1 ligne était trop longue et a été arrêtée) | (« … » : 1 ligne demandait trop de temps et a été interrompue) | **意味の誤り**：「行が長すぎた」と読める（時間の事） |
| ed è stata fermata) | ed è stata interrotta) | 止めた処理には interrotta |
| die sich nicht prüfen ließ, ist weggelassen) | die sich nicht prüfen ließ, wurde weggelassen) | 時制をほかの文とそろえる |
| 1 linha abaixo continua desta linha (o ans dela, #{1} ou a variável dela). Recalcular também? | 1 linha abaixo depende desta linha (pelo ans, por #{1} ou pela variável). Recalcular também? | 「continua desta linha」は直訳 |
| rechnet mit dieser Zeile weiter (ihr ans, #{1} oder ihre Variable). Auch neu berechnen? | rechnet mit dieser Zeile weiter (mit ihrem ans, mit #{1} oder ihrer Variable). Auch neu berechnen? | mit の後の格（文法） |
| 1 ligne en dessous continue de cette ligne (son ans, #{1} ou sa variable). La recalculer aussi ? | 1 ligne en dessous dépend de cette ligne (par son ans, #{1} ou sa variable). La recalculer aussi ? | 「continue de cette ligne」は直訳 |
| 1 riga sotto prosegue da questa riga (il suo ans, #{1} o la sua variabile). Ricalcolare anche quella? | 1 riga sotto dipende da questa riga (dal suo ans, da #{1} o dalla sua variabile). Ricalcolare anche quella? | 「prosegue da」は直訳 |
| (son résultat est peut-être périmé) | (son résultat n’est peut-être plus à jour) | 「périmé」は食べ物や書類の期限 |
| (der Wert ist näherungsweise) | (der Wert ist ein Näherungswert) | näherungsweise は副詞（文法） |
| Desde 1 unidad las ventas cubren los costos | A partir de 1 unidad, las ventas cubren los costos | 自然な言い方（複数の文も直した） |
| 1 resultado que não é número ficou de fora | 1 resultado que não é um número ficou de fora | 冠詞が抜けている |
| (★ mis sur 1 ligne déjà | (★ mise sur 1 ligne déjà | ★（étoile、女性）に合わせる |
| 1 Zeile eines Werkzeugs: Ihr Werkzeug öffnet sich leer | 1 Zeile eines Werkzeugs: Das Werkzeug öffnet sich leer | 「Ihr」は「あなたの」とも読める |
| 1 ligne d’un outil : son outil s’ouvre vide | 1 ligne d’un outil : l’outil s’ouvre vide | 重なる所有詞を減らす |
| 1 riga di uno strumento: il suo strumento si apre vuoto | 1 riga di uno strumento: lo strumento si apre vuoto | 同じ |
| 1 línea de una herramienta: su herramienta se abre vacía | 1 línea de una herramienta: la herramienta se abre vacía | 同じ |

19 文のうち 7 文（行を直した後の 3 文と、CSV の 4 文）は、アプリに 1 行の時だけの別の文があり、qc-one.js の側は画面に出ない。画面に出る側（i18n-*.js）は、スペイン語の 1 文だけそろえた。ほかの言語は 40 番の実装8 に、上の表を渡す。

## 足した文
「前」は、直す前に 1 で出ていた文（ほかの数は 5 とした）。
| 言語 | 前 | 後 |
|---|---|---|
| es | El historial guarda 5 líneas: se quitarán 1 línea antigua (las que tienen ★ se quedan). ¿Agregarlas? | El historial guarda 5 líneas: se quitará 1 línea antigua (las que tienen ★ se quedan). ¿Agregarlas? |
| es | 5 se calculó con 5 cifras, así que el resultado es correcto hasta unas 1 cifra | 5 se calculó con 5 cifras, así que el resultado es correcto hasta 1 cifra, aproximadamente |
| en | 1 answer copied as a column: paste them into a spreadsheet | 1 answer copied as a column: paste it into a spreadsheet |
| es | 1 resultado copiado en una columna: pégalos en una hoja de cálculo | 1 resultado copiado en una columna: pégalo en una hoja de cálculo |
| fr | 1 résultat copié en colonne : collez-les dans un tableur | 1 résultat copié en colonne : collez-le dans un tableur |
| it | 1 risultato copiato come colonna: incollali in un foglio di calcolo | 1 risultato copiato come colonna: incollalo in un foglio di calcolo |
| en | 1 line copied as a table: paste them into a spreadsheet | 1 line copied as a table: paste it into a spreadsheet |
| es | 1 línea copiada como tabla: pégalas en una hoja de cálculo | 1 línea copiada como tabla: pégala en una hoja de cálculo |
| fr | 1 ligne copiée en tableau : collez-les dans un tableur | 1 ligne copiée en tableau : collez-la dans un tableur |
| it | 1 riga copiata come tabella: incollale in un foglio di calcolo | 1 riga copiata come tabella: incollala in un foglio di calcolo |
| pt-BR | Colocadas em “5”: 1 linha | Colocada em “5”: 1 linha |
| it | Inserite in «5»: 1 riga | Inserita in «5»: 1 riga |
| es | Leídas en «5»: 1 línea | Leída en «5»: 1 línea |
| es | Agregadas a «5»: 1 línea | Agregada a «5»: 1 línea |
| pt-BR | Adicionadas a “5”: 1 linha | Adicionada a “5”: 1 linha |
| it | Aggiunte a «5»: 1 riga | Aggiunta a «5»: 1 riga |
| es | Leídas 1 fila de «5» | Leída 1 fila de «5» |
| pt-BR | Lidas 1 linha de “5” | Lida 1 linha de “5” |
| it | Lette 1 riga da «5» | Letta 1 riga da «5» |
| en | Add them at the end (1 line) | Add it at the end (1 line) |
| es | Agregarlas al final (1 línea) | Agregarla al final (1 línea) |
| fr | Les ajouter à la fin (1 ligne) | L’ajouter à la fin (1 ligne) |
| it | Aggiungile in fondo (1 riga) | Aggiungila in fondo (1 riga) |
| en | (1 of them are in the history already) | (1 of them is in the history already) |
| pt-BR | (1 delas já estão no histórico) | (1 delas já está no histórico) |
| de | (1 davon sind schon im Verlauf) | (1 davon ist schon im Verlauf) |
| en | The history is now the 1 line of the file | The history is now the one line of the file |
| es | El historial son ahora las 1 línea del archivo | El historial es ahora la única línea del archivo |
| pt-BR | Agora o histórico são as 1 linha do arquivo | Agora o histórico é a única linha do arquivo |
| de | Der Verlauf besteht jetzt aus den 1 Zeile der Datei | Der Verlauf besteht jetzt aus der einzigen Zeile der Datei |
| fr | L’historique est maintenant les 1 ligne du fichier | L’historique est maintenant la seule ligne du fichier |
| it | Ora la cronologia sono le 1 riga del file | Ora la cronologia è l’unica riga del file |
| en | (the oldest 1 was not kept: 300 lines at most) | (the oldest one was not kept: 300 lines at most) |
| es | (las 1 más antigua no se guardaron: 300 líneas como máximo) | (la más antigua no se guardó: 300 líneas como máximo) |
| pt-BR | (as 1 mais antiga não foi mantidas: no máximo 300 linhas) | (a mais antiga não foi mantida: no máximo 300 linhas) |
| de | (die ältesten 1 wurde nicht behalten: höchstens 300 Zeilen) | (die älteste wurde nicht behalten: höchstens 300 Zeilen) |
| fr | (les 1 plus ancienne n’ont pas été gardées : 300 lignes au plus) | (la plus ancienne n’a pas été gardée : 300 lignes au plus) |
| it | (le 1 più vecchia non è state tenuta: al massimo 300 righe) | (la più vecchia non è stata tenuta: al massimo 300 righe) |
| es | Datos importados (1 de tus variables y funciones no se pudieron crear) | Datos importados (1 de tus variables y funciones no se pudo crear) |
| pt-BR | Dados lidos (1 das suas variáveis e funções não puderam ser criadas) | Dados lidos (1 das suas variáveis e funções não pôde ser criada) |
| de | Daten eingelesen (1 deiner Variablen und Funktionen ließen sich nicht anlegen) | Daten eingelesen (1 deiner Variablen und Funktionen ließ sich nicht anlegen) |
| fr | Données importées (1 de vos variables et fonctions n’ont pas pu être créées) | Données importées (1 de vos variables et fonctions n’a pas pu être créée) |
| it | Dati letti (1 delle tue variabili e funzioni non si sono potute creare) | Dati letti (1 delle tue variabili e funzioni non si è potuta creare) |
| en | Not drawn: 1 block or references nested too deep or inside themselves | Not drawn: 1 block or reference nested too deep or inside itself |
| es | No dibujados: 1 bloque o referencias anidados demasiado o dentro de sí mismos | No dibujado: 1 bloque o referencia, anidado demasiado o dentro de sí mismo |
| pt-BR | Não desenhados: 1 bloco ou referências aninhados demais ou dentro de si mesmos | Não desenhado: 1 bloco ou referência, aninhado demais ou dentro de si mesmo |
| de | Nicht gezeichnet: 1 Block oder Verweise, zu tief verschachtelt oder in sich selbst | Nicht gezeichnet: 1 Block oder Verweis, zu tief verschachtelt oder in sich selbst |
| fr | Non dessinés : 1 bloc ou références imbriqués trop profondément ou en eux-mêmes | Non dessiné : 1 bloc ou référence, imbriqué trop profondément ou en lui-même |
| it | Non disegnati: 1 blocco o riferimenti annidati troppo o dentro se stessi | Non disegnato: 1 blocco o riferimento, annidato troppo o dentro se stesso |
| en | Not drawn: 1 reference to parts that are not in the file (5) | Not drawn: 1 reference to a part that is not in the file (5) |
| es | No dibujadas: 1 referencia a partes que no están en el archivo (5) | No dibujada: 1 referencia a una parte que no está en el archivo (5) |
| pt-BR | Não desenhadas: 1 referência a parte que não estão no arquivo (5) | Não desenhada: 1 referência a uma parte que não está no arquivo (5) |
| de | Nicht gezeichnet: 1 Verweis auf Teile, die nicht in der Datei sind (5) | Nicht gezeichnet: 1 Verweis auf ein Teil, das nicht in der Datei ist (5) |
| fr | Non dessinées : 1 référence à des éléments absents du fichier (5) | Non dessinée : 1 référence à un élément absent du fichier (5) |
| it | Non disegnati: 1 riferimento a parti che non sono nel file (5) | Non disegnato: 1 riferimento a una parte che non è nel file (5) |
| en | The first 1 is in order | The first one is in order |
| es | Los primeros 1 está ordenados | El primero ya está ordenado |
| pt-BR | Os primeiros 1 estão em ordem | O primeiro está em ordem |
| de | Die ersten 1 ist sortiert | Die erste Zahl ist sortiert |
| fr | Les 1 premier est triés | Le premier est trié |
| it | I primi 1 è in ordine | Il primo è in ordine |
| en | 55: true for all 1 value | 55: true for the only value |
| es | 55: verdadero para los 1 valor | 55: verdadero para el único valor |
| pt-BR | 55: verdadeiro para todos os 1 valor | 55: verdadeiro para o único valor |
| de | 55: wahr für alle 1 Wert | 55: wahr für den einzigen Wert |
| fr | 55 : vrai pour les 1 valeur | 55 : vrai pour la seule valeur |
| it | 55: vero per tutti i 1 valore | 55: vero per l’unico valore |
| en | 55: true for none of the 1 value | 55: false for the only value |
| es | 55: verdadero para ninguno de los 1 valor | 55: falso para el único valor |
| pt-BR | 55: verdadeiro para nenhum dos 1 valor | 55: falso para o único valor |
| de | 55: für keinen der 1 Wert wahr | 55: falsch für den einzigen Wert |
| fr | 55 : vrai pour aucune des 1 valeur | 55 : faux pour la seule valeur |
| it | 55: vero per nessuno dei 1 valore | 55: falso per l’unico valore |
| en | The remainder (the last 1 bit) is the CRC: 5 | The remainder (the last bit) is the CRC: 5 |
| es | El resto (los últimos 1 bit) es el CRC: 5 | El resto (el último bit) es el CRC: 5 |
| pt-BR | O resto (os últimos 1 bit) é o CRC: 5 | O resto (o último bit) é o CRC: 5 |
| de | Der Rest (die letzten 1 Bit) ist der CRC: 5 | Der Rest (das letzte Bit) ist der CRC: 5 |
| fr | Le reste (les 1 dernier bit) est le CRC : 5 | Le reste (le dernier bit) est le CRC : 5 |
| it | Il resto (gli ultimi 1 bit) è il CRC: 5 | Il resto (l’ultimo bit) è il CRC: 5 |
| it | … altri 1 passo | … ancora 1 passo |
| it | … altre 1 divisione | … ancora 1 divisione |
| it | … altre 1 moltiplicazione | … ancora 1 moltiplicazione |
| en | Checked at all 1 corner | Checked at the only corner |
| es | Comprobado en los 1 vértice | Comprobado en el único vértice |
| pt-BR | Verificado em todos os 1 vértice | Verificado no único vértice |
| de | An allen 1 Ecke geprüft | An der einzigen Ecke geprüft |
| fr | Vérifié en tous les 1 sommet | Vérifié au seul sommet |
| it | Controllato in tutti i 1 vertice | Controllato nell’unico vertice |
| en | Checked by counting all 1 positive–negative pairs: 5 ÷ 1 | Checked by counting the only positive–negative pair: 5 ÷ 1 |
| es | Comprobado contando los 1 par positivo–negativo: 5 ÷ 1 | Comprobado contando el único par positivo–negativo: 5 ÷ 1 |
| pt-BR | Verificado contando os 1 par positivo–negativo: 5 ÷ 1 | Verificado contando o único par positivo–negativo: 5 ÷ 1 |
| de | Geprüft durch Zählen aller 1 Positiv-negativ-Paare: 5 ÷ 1 | Geprüft durch Zählen des einzigen Positiv-negativ-Paars: 5 ÷ 1 |
| fr | Vérifié en comptant les 1 paires positif–négatif : 5 ÷ 1 | Vérifié en comptant la seule paire positif–négatif : 5 ÷ 1 |
| it | Controllato contando tutte le 1 coppia positivo–negativo: 5 ÷ 1 | Controllato contando l’unica coppia positivo–negativo: 5 ÷ 1 |
| es | Se necesitan 1 probabilidad | Se necesita 1 probabilidad |
| pt-BR | São necessárias 1 probabilidade | É necessária 1 probabilidade |
| it | Servono 1 probabilità | Serve 1 probabilità |
| es | Se necesitan 1 puntuación | Se necesita 1 puntuación |
| pt-BR | São necessárias 1 pontuação | É necessária 1 pontuação |
| it | Servono 1 punteggio | Serve 1 punteggio |
| it | L’ordine di g = 5 è 1, non p − 1 = 5: sono possibili solo 1 chiave | L’ordine di g = 5 è 1, non p − 1 = 5: è possibile solo 1 chiave |
| en | 1 of 256 bits differ | 1 of 256 bits differs |
| es | 1 de 256 bits distintos | 1 de 256 bits distinto |
| pt-BR | 1 de 256 bits diferentes | 1 de 256 bits diferente |
| fr | 1 bit sur 256 diffèrent | 1 bit sur 256 diffère |
| it | 1 bit su 256 diversi | 1 bit su 256 diverso |
| en | Out of the range of 1 bit (2’s complement): an overflow; the 1 bit kept are 5 = 5 | Out of the range of 1 bit (2’s complement): an overflow; the bit kept is 5 = 5 |
| es | Fuera del rango de 1 bit (complemento a 2): desbordamiento; los 1 bit que queda es 5 = 5 | Fuera del rango de 1 bit (complemento a 2): desbordamiento; el bit que queda es 5 = 5 |
| pt-BR | Fora do intervalo de 1 bit (complemento de 2): um estouro; os 1 bit mantido é 5 = 5 | Fora do intervalo de 1 bit (complemento de 2): um estouro; o bit mantido é 5 = 5 |
| de | Außerhalb des Bereichs von 1 Bit (Zweierkomplement): ein Überlauf; die behaltenen 1 Bit ist 5 = 5 | Außerhalb des Bereichs von 1 Bit (Zweierkomplement): ein Überlauf; das behaltene Bit ist 5 = 5 |
| fr | Hors de la plage de 1 bit (complément à 2) : un dépassement ; les 1 bit gardé est 5 = 5 | Hors de la plage de 1 bit (complément à 2) : un dépassement ; le bit gardé est 5 = 5 |
| it | Fuori dall’intervallo di 1 bit (complemento a 2): un overflow; i 1 bit rimasto è 5 = 5 | Fuori dall’intervallo di 1 bit (complemento a 2): un overflow; il bit rimasto è 5 = 5 |
| es | Usadas 1 de 5 direcciones (5) | Usada 1 de 5 direcciones (5) |
| pt-BR | Usados 1 de 5 endereços (5) | Usado 1 de 5 endereços (5) |
| it | Usati 1 indirizzo su 5 (5) | Usato 1 indirizzo su 5 (5) |
| es | (quedan 1 en /5) | (queda 1 en /5) |
| pt-BR | (restam 1 em /5) | (resta 1 em /5) |
| en | First 5, last 5: the first 1 bit is the same → 5 | First 5, last 5: the first bit is the same → 5 |
| es | Primera 5, última 5: los primeros 1 bit coincide → 5 | Primera 5, última 5: el primer bit coincide → 5 |
| pt-BR | Primeiro 5, último 5: os primeiros 1 bit é iguais → 5 | Primeiro 5, último 5: o primeiro bit é igual → 5 |
| de | Erste 5, letzte 5: die ersten 1 Bit ist gleich → 5 | Erste 5, letzte 5: das erste Bit ist gleich → 5 |
| fr | Première 5, dernière 5 : les 1 premier bit est identiques → 5 | Première 5, dernière 5 : le premier bit est identique → 5 |
| it | Primo 5, ultimo 5: i primi 1 bit è uguali → 5 | Primo 5, ultimo 5: il primo bit è uguale → 5 |
| es | 1 de 5 direcciones coinciden | 1 de 5 direcciones coincide |
| pt-BR | 1 de 5 endereços encontrados | 1 de 5 endereços encontrado |
| fr | 1 adresse sur 5 trouvées | 1 adresse sur 5 trouvée |
| it | 1 indirizzo su 5 trovati | 1 indirizzo su 5 trovato |
| en | The first 1 bit kept, the other 5 set to 0 → 5 | The first bit kept, the other 5 set to 0 → 5 |
| es | Se conservan los primeros 1 bit y los otros 5 se ponen a 0 → 5 | Se conserva el primer bit y los otros 5 se ponen a 0 → 5 |
| pt-BR | Os primeiros 1 bit mantido, os outros 5 em 0 → 5 | O primeiro bit mantido, os outros 5 em 0 → 5 |
| de | Die ersten 1 Bit bleibt, die übrigen 5 auf 0 → 5 | Das erste Bit bleibt, die übrigen 5 auf 0 → 5 |
| fr | Les 1 premier bit gardé, les 5 autres mis à 0 → 5 | Le premier bit gardé, les 5 autres mis à 0 → 5 |
| it | I primi 1 bit restano, gli altri 5 a 0 → 5 | Il primo bit resta, gli altri 5 a 0 → 5 |
| en | The first 5 bits kept, the other 1 set to 0 → 5 | The first 5 bits kept, the last one set to 0 → 5 |
| es | Se conservan los primeros 5 bits y los otros 1 se ponen a 0 → 5 | Se conservan los primeros 5 bits y el último se pone a 0 → 5 |
| pt-BR | Os primeiros 5 bits mantidos, os outros 1 em 0 → 5 | Os primeiros 5 bits mantidos, o último em 0 → 5 |
| de | Die ersten 5 Bit bleiben, die übrigen 1 auf 0 → 5 | Die ersten 5 Bit bleiben, das letzte auf 0 → 5 |
| fr | Les 5 premiers bits gardés, les 1 autres mis à 0 → 5 | Les 5 premiers bits gardés, le dernier mis à 0 → 5 |
| it | I primi 5 bit restano, gli altri 1 a 0 → 5 | I primi 5 bit restano, l’ultimo a 0 → 5 |
| en | 1 of 5 lines match | 1 of 5 lines matches |
| es | coinciden 1 de 5 líneas | coincide 1 de 5 líneas |
| pt-BR | 1 de 5 linhas correspondem | 1 de 5 linhas corresponde |
| de | 1 von 5 Zeilen passen | 1 von 5 Zeilen passt |
| fr | 1 ligne sur 5 correspondent | 1 ligne sur 5 correspond |
| it | 1 riga su 5 corrispondono | 1 riga su 5 corrisponde |
| en | 1 of 5 lines match. Tap a line to run it on the automaton. | 1 of 5 lines matches. Tap a line to run it on the automaton. |
| es | Coinciden 1 de 5 líneas. Toca una línea para ejecutarla en el autómata. | Coincide 1 de 5 líneas. Toca una línea para ejecutarla en el autómata. |
| pt-BR | 1 de 5 linhas correspondem. Toque numa linha para executá-la no autômato. | 1 de 5 linhas corresponde. Toque numa linha para executá-la no autômato. |
| de | 1 von 5 Zeilen passen. Tippe auf eine Zeile, um sie auf dem Automaten laufen zu lassen. | 1 von 5 Zeilen passt. Tippe auf eine Zeile, um sie auf dem Automaten laufen zu lassen. |
| fr | 1 ligne sur 5 correspondent. Touchez une ligne pour la faire tourner sur l’automate. | 1 ligne sur 5 correspond. Touchez une ligne pour la faire tourner sur l’automate. |
| it | 1 riga su 5 corrispondono. Tocca una riga per eseguirla sull’automa. | 1 riga su 5 corrisponde. Tocca una riga per eseguirla sull’automa. |
| es | 1 de 5 5 no caben en ninguna prueba (restricciones) | 1 de 5 5 no cabe en ninguna prueba (restricciones) |
| pt-BR | 1 de 5 5 não cabem em nenhum teste (restrições) | 1 de 5 5 não cabe em nenhum teste (restrições) |
| de | 1 von 5 5 passen wegen der Bedingungen in keinen Test | 1 von 5 5 passt wegen der Bedingungen in keinen Test |
| fr | 1 sur 5 5 ne peuvent entrer dans aucun test (contraintes) | 1 sur 5 5 ne peut entrer dans aucun test (contraintes) |
| it | 1 di 5 5 non possono stare in un test (vincoli) | 1 di 5 5 non può stare in un test (vincoli) |
| en | every two of the 1 vertex joined: 5 = 1(1−1)/2 edges | a single vertex, no two to join: 5 = 1(1−1)/2 edges |
| es | cada par de los 1 vértice unido: 5 = 1(1−1)/2 aristas | un solo vértice, no hay pares que unir: 5 = 1(1−1)/2 aristas |
| pt-BR | cada par dos 1 vértice ligado: 5 = 1(1−1)/2 arestas | um só vértice, sem pares para ligar: 5 = 1(1−1)/2 arestas |
| de | je zwei der 1 Knoten verbunden: 5 = 1(1−1)/2 Kanten | ein einziger Knoten, kein Paar zu verbinden: 5 = 1(1−1)/2 Kanten |
| fr | chaque paire des 1 sommet reliée : 5 = 1(1−1)/2 arêtes | un seul sommet, aucune paire à relier : 5 = 1(1−1)/2 arêtes |
| it | ogni coppia dei 1 vertice unita: 5 = 1(1−1)/2 archi | un solo vertice, nessuna coppia da unire: 5 = 1(1−1)/2 archi |
| en | 1 formula of this session were too wide and drawn in lines with it | 1 formula of this session was too wide and drawn in lines with it |
| es | 1 fórmula de esta sesión eran demasiado anchas y se dibujaron en varias líneas con él | 1 fórmula de esta sesión era demasiado ancha y se dibujó en varias líneas con él |
| pt-BR | 1 fórmula desta sessão eram largas demais e foram desenhadas em várias linhas com ele | 1 fórmula desta sessão era larga demais e foi desenhada em várias linhas com ele |
| de | 1 Formel dieser Sitzung waren zu breit und wurden damit in Zeilen gezeichnet | 1 Formel dieser Sitzung war zu breit und wurde damit in Zeilen gezeichnet |
| fr | 1 formule de cette session étaient trop larges et ont été dessinées sur plusieurs lignes avec lui | 1 formule de cette session était trop large et a été dessinée sur plusieurs lignes avec lui |
| it | 1 formula di questa sessione erano troppo larghe e sono state disegnate su più righe con esso | 1 formula di questa sessione era troppo larga ed è stata disegnata su più righe con esso |

## 見つけたが、ここでは直していない物（40 番の実装8 へ）
- **fr** t.rows-took-too-long-so-they.81db3b（複数）：「{0} lignes étaient trop longues et ont été arrêtées」は「行が長すぎた」と読める。案：「{0} lignes demandaient trop de temps et ont été interrompues」。
- **de** t.points-without-a-real-value.c61fa8（複数）：「(der Wert ist näherungsweise)」→「(der Wert ist ein Näherungswert)」。
- 上の「19 文の直し」のうち、複数の文にも同じ言い方が残る物（de・fr・it・pt-BR）。
- 小数（fr「1,5」）は今も複数の形。フランス語では 2 未満は単数だが、触っていない。

## 試験
one-next8.cjs 393 合格（足した 17 件を含む）、npm test 686 合格、型の点検、ratchet、画面の test-next8（10 言語）と test-dataguide210 は合格。画面（360 px）で、IPv6 の /1 の新しい文が en・es・fr・de で出る事を見た。ほかの足した文は、画面では見ていない（上の計算だけ）。全体試験と実機は未実施。
