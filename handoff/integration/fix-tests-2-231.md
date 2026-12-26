# fix/tests-2-231：生き残った変異の試験、スペイン語の残り（QCalc実装2、2026-12-27）

- 担当：QCalc実装2（枝の作業は終わり、担当を解除）
- 基点：feature/names-231 = a88e5440
- 頼み：SOUDAN-231.md（12-27 04:53）の「実装2」の (1) と (2)

## 1. 見つけた不具合（NG-382、高。2.3.1 だけ、公開前）

**arctgh(0.5) が arcoth(0.5) と読まれ、答えがまちがっていた**（正しくは artanh(0.5) ≈ 0.5493。arcoth(0.5) は複素数）。
D-186 の書き方の表（SPELT）で、tg の「arc + tg + h」と ctg の「ar + ctg + h」が同じ名前になり、後の ctg が勝っていた。
直し：表の順を入れ替え、tg を ctg の後に置いた（1 行）。ctg の側は arcctgh・argctgh で書ける。
変異の試験で「表を見る試験がない」と分かり、表の全部の組を書いた試験（FU9）を足した時に見つけた。

## 2. 生き残った変異

| ファイル | 足した試験 | 見る物 |
|---|---|---|
| functions.ts | FU9 | 三角関数のほかの書き方の表の全部（名前と、読み替えた先） |
| functions.ts | FU10 | かっこなしで読む関数のうち、2 つ以上の値を取るのは log と round だけ |
| vars.ts | OU11 | `to` の後の単位にユーザーの名前がある時（notMine、standsApart） |
| vars.ts | OU12 | 単位・定数・線の単位・大文字の綴り・通貨の符号と同じ名前の変数に、別の名前が付くこと（engineName） |
| asks.ts | AK-L | x・y・z と続けて書いた文字と、その場所（lettersAt） |
| asks.ts | AK-N | × の後のかっこは関数の呼び出しでない。並びの中では「,」の注意を二度言わない（notices） |

- vars.ts の `taken`：`SHORT`・`LONG`・`COMPOSITE` の条件は `isEngineUnit` に全部入っていて、効いていなかった（3 つの一覧の 1,202 の綴りで確かめた）。重なりを外した。動作は同じ。
- asks.ts の `lettersAt`：かっこの前の文字は、木の中でいつも 1 文字なので、場所の計算（`n.a + at + 1 === n.b`）を「後ろがかっこなら数えない」に替えた。4 文字までの約 168,000 の式で、前と違う物は 0。`notices` の `k.most > 1` は、当てはまる関数が log と round だけなので `!takingOf(…)` に（FU10 で見張る）。
- 期待値を下げた所はない。基準（変異の数、ラチェット）は緩めていない。

結果（手元、`mutate-core.mjs`）：functions.ts は全部（69 のうち 69 を見つけた）。vars.ts の 205〜216 行（12/12）と 272〜280 行（11/11）、asks.ts の 126〜142 行（19 のうち 18、残り 1 は前からの equivalent）と 168〜186 行（65/65）。新しい equivalent は 0。
vars.ts と asks.ts のほかの行と、ほかのファイルの変異は、手元では未実施（CI の mutate 5 組で見る）。

## 3. スペイン語の残り

読んだ物：グラフ・図形・計算メモ・統計・お金・道具・公式・学ぶ・IT（27 の道具）・CAD・AR・技術の一覧の 4,336 文と、説明書の本文（es.txt、1,607 行）の全部。
直した物：画面 314 文、説明書 155 行。文の ID と、訳した文の数は変えていない。

### gráfico と gráfica

**gráfica にそろえた**（画面 103 文。説明書はもともと gráfica が多く、残りの 11 行だけを直した。ストアの文は変えない）。
理由：関数のグラフは、メキシコ・コロンビア・ペルー・スペインの教科書と、ストアの競合の文で「gráfica」。アルゼンチン・チリでは「gráfico」も使うが、「gráfica」で通じる。
「Gráficos y juegos」（コンピューターの絵）だけは gráficos のまま。

### 語をそろえた所

| 前 | 後 | 理由 |
|---|---|---|
| el gráfico | la gráfica | 上のとおり |
| depósito | tanque | depósito は銀行の預け入れとも読める。ストアと説明書の見出しは tanque |
| coste | costo | 中南米は costo |
| introduce | ingresa | ほかの欄と同じ語に |
| añadir、pulsar | agregar、presionar | 前の枝で画面をそろえた語。説明書に残っていた |
| condensador、rozamiento、tensión、hilo（導線） | capacitor、fricción、voltaje、alambre | 中南米の物理・電気の語 |
| fiabilidad、ordenación、puerta、biestable | confiabilidad、ordenamiento、compuerta、flip-flop | 中南米の情報の授業の語 |
| tipo（税・利率）、beneficio（会計） | tasa、ganancia | tipo は「種類」と読める。為替の tipo de cambio と、BPA・riesgo:beneficio はそのまま |
| vídeo、previsión | video、pronóstico | 中南米の綴りと語 |
| desviación típica、traspuesta、mintérmino | desviación estándar、transpuesta、minitérmino | 画面と同じ語に（説明書） |

道具の検索の語に、使わなくなった側（condensador、rozamiento、tensión、gráfico）も足した。どちらで探しても見つかる。

### 一文ずつ直した所（画面）

tú と usted の混じり、性の一致、分かりにくい割り算の「entre」、`asen` → `arcsen`（`asen` は QCalc が読めない書き方だった）など。

| 前 | 後 |
|---|---|
| (en una línea o en cualquier sitio) | (en una línea o en cualquier lugar) |
| con las teclas en su sitio | con las teclas en su lugar |
| Editar una línea en su sitio | Editar una línea en su lugar |
| como mucho 100 000 pasos | como mucho 100.000 pasos |
| MB son 1 000 000 bytes | MB son 1.000.000 bytes |
| MiB 1 048 576 bytes | MiB 1.048.576 bytes |
| MB: 1 000 000 bytes | MB: 1.000.000 bytes |
| MiB: 1 048 576 bytes | MiB: 1.048.576 bytes |
| es un entero de 1 a 100000 | es un entero de 1 a 100.000 |
| Hay un ejemplo de este tipo en el cuadro | Hay un ejemplo de este tipo en el campo |
| Línea recta: lo que has puesto | Línea recta: lo que pusiste |
| necesita {0} x distintos | necesita {0} x distintas |
| No se ha cambiado nada: no se pudo | No se cambió nada: no se pudo |
| “{0}” se lee como | «{0}» se lee como |
| El motor no se ha iniciado | El motor no se inició |
| se ha compilado sin ARCore | se compiló sin ARCore |
| Aun así, puede intentar empezar | Aun así, puedes intentar empezar |
| Al empezar otra vez se le volverá a preguntar | Al empezar otra vez se te volverá a preguntar |
| actualice QCalc | actualiza QCalc |
| vea Licencias de código abierto | consulta Licencias de código abierto |
| (use paréntesis) | (usa paréntesis) |
| Redes (con un nombre detrás si quiere) | Redes (con un nombre detrás si quieres) |
| desplace n a la derecha | desplaza n a la derecha |
| Así que muestree a más | Así que muestrea a más |
| y filtre lo que esté | y filtra lo que esté |
| (muestree a más de {0}) | (muestrea a más de {0}) |
| No definido: todos los y son iguales | No definido: todas las y son iguales |
| y observado y predicho | y observada y predicha |
| ŷ: el y del ajuste en x. y − ŷ: cuánto se aleja el y observado | ŷ: la y del ajuste en x. y − ŷ: cuánto se aleja la y observada |
| Tipo de impuesto (%) | Tasa de impuesto (%) |
| Supuesto: los tipos son los habituales a noviembre de 2026; comprueba el tipo que corresponda. | Supuesto: las tasas son las habituales a noviembre de 2026; comprueba la tasa que corresponda. |
| El tipo debe ser un número de 0 a 100 | La tasa debe ser un número de 0 a 100 |
| el tipo de interés no cambia | la tasa de interés no cambia |
| (20,315 %: el tipo japonés | (20,315 %: la tasa japonesa |
| El tipo impositivo debe estar | La tasa de impuesto debe estar |
| Tipo anual (%) | Tasa anual (%) |
| valor × tipo anual × | valor × tasa anual × |
| Los tipos y la forma de contar los días varían según el bróker y cambian. | Las tasas y la forma de contar los días varían según el bróker y cambian. |
| Ingresa el valor, el tipo y los días | Ingresa el valor, la tasa y los días |
| El tipo debe estar entre 0 y 100 % | La tasa debe estar entre 0 y 100 % |
| Como nómina: se agregaron líneas con las sumas de los devengos y de las deducciones | Como recibo de nómina: se agregaron líneas con las sumas de las percepciones y de las deducciones |
| El líquido a percibir no cuadra | El neto a pagar no cuadra |
| Alquiler y facturas | Alquiler y cuentas |
| Tensión inducida en una varilla | Voltaje inducido en una varilla |
| tensión inducida | voltaje inducido |
| tensión eléctrica (voltaje) | voltaje (tensión eléctrica) |
| Resistencia de un hilo | Resistencia de un alambre |
| Un hilo uniforme; cobre | Un alambre uniforme; cobre |
| Un hilo recto perpendicular | Un alambre recto perpendicular |
| Tensión de entrada | Voltaje de entrada |
| tensión (20 log) | voltaje (20 log) |
| Una razón de tensión de 10 | Una razón de voltaje de 10 |
| una razón de tensiones o corrientes | una razón de voltajes o corrientes |
| Razón de tensión | Razón de voltaje |
| Hormigón unos | Concreto (hormigón) unos |
| Un taxi: 500 de bajada y 100 por km | Un taxi: 500 de tarifa inicial y 100 por km |
| Una tarifa móvil: 1000 al mes | Un plan de celular: 1000 al mes |
| Una tele de 88 cm | Un televisor de 88 cm |
| Una rueda de bici de 70 cm | Una rueda de bicicleta de 70 cm |
| Un vaso de 8 cm de ancho y 10 cm de alto cabe π | En un vaso de 8 cm de ancho y 10 cm de alto caben π |
| La longitud de la circunferencia entre el diámetro: siempre | La longitud de la circunferencia dividida entre el diámetro: siempre |
| el cateto opuesto entre la hipotenusa; en el círculo | el cateto opuesto dividido entre la hipotenusa; en el círculo |
| El cateto contiguo entre la hipotenusa | El cateto adyacente dividido entre la hipotenusa |
| El cateto opuesto entre el contiguo: la pendiente | El cateto opuesto dividido entre el adyacente: la pendiente |
| asen(0,5) es 30° | arcsen(0,5) es 30° |
| su ángulo es atan(0,1) | su ángulo es arctan(0,1) |
| asen solo admite valores de −1 a 1; sen⁻¹ es asen, no 1/sen | arcsen solo admite valores de −1 a 1; sen⁻¹ es arcsen, no 1/sen |
| la ganancia paga impuesto | sobre la ganancia se paga impuesto |
| El área de un arriate curvo | El área de un jardín curvo |
| Rentabilidad, PER, PBR y crecimiento | Rentabilidad, PER, P/VC y crecimiento |
| Total entre personas; redondear | Total dividido entre personas; redondear |
| Precio entre cantidad: compara | Precio dividido entre cantidad: compara |
| la condición no tiene valor (por ejemplo, una división por 0) | la condición no tiene valor (por ejemplo, una división entre 0) |
| División por cero: la doble | División entre cero: la doble |
| La máquina para en un estado | La máquina se detiene en un estado |
| se escribe con los menos bloques CIDR posibles | se escribe con la menor cantidad posible de bloques CIDR |
| Un hash lleva cualquier dato a un número fijo de bits. Uno bueno | Un hash convierte cualquier dato en un número fijo de bits. Uno bueno |
| Voraz falla: 1 4 6, 8 | El voraz falla: 1 4 6, 8 |
| Beneficio {0}, margen de seguridad {1} | Ganancia {0}, margen de seguridad {1} |
| Bajo el equilibrio | Por debajo del equilibrio |
| adelantado, bajo presupuesto | adelantado, por debajo del presupuesto |
| atrasado, sobre presupuesto | atrasado, por encima del presupuesto |
| como mucho c defectos | como máximo c defectos |

### 一文ずつ直した所（説明書）

| 前 | 後 |
|---|---|
| **Gire en cualquier dirección** | **Girar en cualquier dirección** |
| Gire en cualquier dirección con un dedo | Gira en cualquier dirección con un dedo |
| pellizque para ampliar o reducir, deslícelos juntos para mover la imagen y gírelos | pellizca para ampliar o reducir, deslízalos juntos para mover la imagen y gíralos |
| Arrastre hacia arriba o abajo | Arrastra hacia arriba o abajo |
| ni un nombre suyo (`5 apples` | ni un nombre tuyo (`5 apples` |
| queda más sitio para el historial | queda más espacio para el historial |
| más ancha cuando hay sitio | más ancha cuando hay espacio |
| quedan en su sitio | quedan en su lugar |
| más ancho que su sitio | más ancho que su espacio |
| Arrastrar en otro sitio | Arrastrar en otro lugar |
| como Google Drive o un ordenador | como Google Drive o una computadora |
| la raya ondulada de móviles y Mac | la raya ondulada de teléfonos y Mac |
| la versión, el móvil y el idioma | la versión, el teléfono y el idioma |
| con “to” | con «to» |
| Con respuestas de 200 000 dígitos | Con respuestas de 200.000 dígitos |
| El cristal de la pantalla | El vidrio de la pantalla |
| presiona [[Check]] (o Intro) | presiona [[Check]] (o Enter) |
| El tipo impositivo es 20,315 % (el de Japón) | La tasa de impuesto es 20,315 % (la de Japón) |
| el tipo anual y los días | la tasa anual y los días |
| valor × tipo anual × | valor × tasa anual × |
| Los impuestos son los tipos habituales de noviembre de 2026 | Los impuestos usan las tasas habituales de noviembre de 2026 |
| Una nómina con devengos, deducciones y líquido a percibir recibe líneas con las sumas de los devengos y de las deducciones | Un recibo de nómina con percepciones (devengos), deducciones y neto a pagar recibe líneas con las sumas de las percepciones y de las deducciones |
| cuando el líquido no coincide | cuando el neto no coincide |
| 3 manzanas a 120 JPY, 2 pan a 250 JPY, 1 leche a 180 JPY | 3 manzanas a 120 JPY, 2 panes a 250 JPY, 1 leche a 180 JPY |
| similitud del coseno | similitud coseno |
| escalado, k-means | escalado, k-medias |
| Comprueba radio o diámetro | Comprueba si es radio o diámetro |
| algunas sumas quedaban un centavo cortas | a algunas sumas les faltaba un centavo |
| Escribe el número de por ciento | Escribe el número del porcentaje |
| en 4 miradas por búsqueda binaria | en 4 consultas por búsqueda binaria |
| Novedades de 2.1⏎ | Novedades de la 2.1⏎ |
| Novedades de 2.0⏎ | Novedades de la 2.0⏎ |

## 4. 試験

| 試験 | 結果 |
|---|---|
| core の試験 | 607 全部合格 |
| i18n-forms（文の形）、i18n-meanings（1 つの ID に 1 つの意味） | 合格 |
| 説明書の `build.py --check` | 前からある ja の注意だけ |
| ratchet | 合格 |
| money-tools | 合格（下の 5 件の期待値を変えた） |
| uiaudit 360x740/es（画面 228） | 不合格 0（core の最後の整理の前に流した。文はその後変えていない） |
| 株の道具の例（es・de の実際の画面） | 答えが出る |

期待値を変えた試験：`tests/refactor/money-tools.approved.json` の es の 5 件（理由 SP3：coste → costo、tipo → tasa、introducido → ingresado の語だけ。計算は同じ）。

未実施：320 px と文字 200 % のスペイン語、全体試験、20 万桁の回帰、実機。

## 5. 残り

- `asen(0,5)`・`acos`・`atan` のうち `asen` は、中南米の教科書と表計算（ASENO）でも見る書き方だが、QCalc は「知らない関数」で止まる。読むかどうかはレビュー担当の判断に任せる（黙って違う値は出ない）。
