# 画面の文のつづりと、スペイン語の読み直し（fix/spelling-2-231、2.3.1）

- 担当：QCalc実装2。基点：feature/names-231 a08eb020。文の ID は変えていない。
- 試験：`node tests/refactor/i18n-forms.cjs`（check.yml に足した）。8 言語の全部の文 約 74,200 を見て、`'` と `’`（フランス語・イタリア語）、フランス語の `: ; ? !` の前の空白、同じ語が 2 回、空白 2 つ、`,` `.` の前の空白、`¿` `¡` の抜けを断る。直す前の誤り 6 つを見つけることと、正しい文 5 つを断らないことも、試験の中で確かめる。
- 前の一覧（APP-SPELLING.md）になかった物も、この試験で見つけて直した：フランス語の「S'entraîner」など、式の文の `:` `;` の前の空白、ポルトガル語の「da da direita」。

## スペイン語：読んだ所

最初の画面、キー、画面の切り替え、入力の知らせ、エンジンの知らせ（messages）、メニュー、履歴、設定、エラー、「新しいこと」、例とヒント、一覧、QCalc Pro、書き出し・読み込み、ウィジェット（約 1,700 文と、エンジンの知らせ・キーの名前）。
読んでいない所：道具（日常・統計・図形・株）、グラフの中、IT、CAD、AR の文。言葉をそろえた物（下の 1）だけは、そこも直した。

### 1 言葉をそろえた（全部の画面）

| 前 | 後 | 理由 |
|---|---|---|
| añadir / agregar が混ざる | agregar | 中南米の普通の言い方。スペインでも通じる |
| pulsa、mantén pulsado / presiona、mantén presionado が混ざる | presiona、mantén presionado | 同じ |
| gráfica（34 文）/ gráfico（71 文）が混ざる | gráfico | 多い方。冠詞と形容詞も合わせた |
| desviación típica / estándar が混ざる | desviación estándar | 中南米は estándar。スペインでも通じる |
| traspuesta（文）/ Transpuesta（キーの声） | transpuesta | キーの声と同じ |
| `"…"` と « » が混ざる | « » | 多い方 |
| se ha + 過去分詞（知らせの文） | 点過去（se guardó、no se cambió nada） | 中南米の言い方。ほかの知らせと同じ |
| móvil、ordenador | teléfono、computadora | 中南米で通じない |

スペインと中南米で 1 つの文を使うので、どちらでも通じる語を選んだ。suelo（床。中南米は piso）と hormigón（中南米は concreto）は、piso がスペインでは「部屋」の意味になるなどの理由で、そのまま。

### 2 変えた文の全部（スペイン語）

| ID | 前 | 後 |
|---|---|---|
| t.84-currencies-south-america.34bf1a | 84 monedas: se añadieron las de América del Sur, Asia, Oriente Medio y Europa. Busca monedas y unidades por país, nombre o símbolo | 84 monedas: se agregaron las de América del Sur, Asia, Oriente Medio y Europa. Busca monedas y unidades por país, nombre o símbolo |
| t.graphs-for-work-and-daily.7c5887 | Gráficas para el trabajo y la vida diaria: ahorro mensual, un préstamo, el punto de equilibrio, la distancia de detención. Pon los deslizadores en tus propios números | Gráficos para el trabajo y la vida diaria: ahorro mensual, un préstamo, el punto de equilibrio, la distancia de detención. Pon los deslizadores en tus propios números |
| t.formulas-are-typed-with-the.aeff96 | Las fórmulas se escriben en todas partes con las teclas de la calculadora, también en gráficas, herramientas y notas: ^, =, √, ∫ y más | Las fórmulas se escriben en todas partes con las teclas de la calculadora, también en gráficos, herramientas y notas: ^, =, √, ∫ y más |
| t.turn-the-wheel-at-the-right.8aa966 | Gira con el dedo la rueda del borde derecho para recorrer rápido un historial largo. Los números de línea (#5) ahora son botones fáciles de pulsar | Gira con el dedo la rueda del borde derecho para recorrer rápido un historial largo. Los números de línea (#5) ahora son botones fáciles de tocar |
| t.touch-and-hold-to-pin.f2c379 |  (mantén pulsado para fijar) |  (mantén presionado para fijar) |
| t.above-the-field-the.85b67c | …o de texto (fracción: mantén pulsado ÷; ◀ ▶ se mueven por ella)… | …o de texto (fracción: mantén presionado ÷; ◀ ▶ se mueven por ella)… |
| t.press-to-calculate-it-with.3bac77 | Pulsa = para calcularlo con Giac (cálculo simbólico) | Presiona = para calcularlo con Giac (cálculo simbólico) |
| t.standard-deviation.fd746f | Desviación típica | Desviación estándar |
| t.copy-what-was-put-in.b4a757 | Copiar lo introducido | Copiar lo ingresado |
| t.the-3d-graph-and-a-slider.5544d2 | La gráfica 3D y un deslizador en movimiento como imagen animada (GIF), e imágenes de las gráficas a resolución completa | El gráfico 3D y un deslizador en movimiento como imagen animada (GIF), e imágenes de los gráficos a resolución completa |
| t.graphs-tables-and-answers.a389bf | Para gráficas, tablas y resultados compartidos o guardados como imagen. No se pone ninguna dirección ni enlace | Para gráficos, tablas y resultados compartidos o guardados como imagen. No se pone ninguna dirección ni enlace |
| t.export-data-writes-one-file.eb06cf | … con los dígitos mostrados. Úselo al reinstalar QCalc o al ca… | … con los dígitos mostrados. Úsalo al reinstalar QCalc o al ca… |
| t.1-line-of-a-tool-its-tool.bd272a | 1 línea de una herramienta: su herramienta se abre vacía (lo que se introdujo no está en un archivo CSV). | 1 línea de una herramienta: su herramienta se abre vacía (lo que se ingresó no está en un archivo CSV). |
| t.lines-of-tools-their-tools.1380d1 | {0} líneas de herramientas: sus herramientas se abren vacías (lo que se introdujo no está en un archivo CSV). | {0} líneas de herramientas: sus herramientas se abren vacías (lo que se ingresó no está en un archivo CSV). |
| t.settings-with-what-the-tools.57f3c2 | Ajustes, con lo que guardan las herramientas y la gráfica | Ajustes, con lo que guardan las herramientas y el gráfico |
| t.nothing-was-changed-there-is.5143a4 | …No se ha cambiado nada: no hay espacio para gua… | …No se cambió nada: no hay espacio para gua… |
| t.nothing-was-changed-the.19a6de | No se ha cambiado nada: el motor de cálculo aún no está listo. Inténtalo de nuevo en un momento | No se cambió nada: el motor de cálculo aún no está listo. Inténtalo de nuevo en un momento |
| t.nothing-was-changed-the-data.59da10 | No se ha cambiado nada: no se pudieron guardar los datos (el almacenamiento de QCalc está lleno). Se ha restaurado lo que había antes. | No se cambió nada: no se pudieron guardar los datos (el almacenamiento de QCalc está lleno). Se restauró lo que había antes. |
| t.the-data-could-not-be-saved.f2768d | … lo que había antes aún no se ha restaurado. El resto se restaurará la pr… | … lo que había antes aún no se restauró. El resto se restaurará la pr… |
| t.the-last-change-of-your-data.303573 | El último cambio de tus datos (Restablecer todo o Importar datos…) no terminó: se ha restaurado lo que había antes. | El último cambio de tus datos (Restablecer todo o Importar datos…) no terminó: se restauró lo que había antes. |
| t.not-read-in-this-file-cannot.2ea775 | No importado: «{0}» de este archivo no se puede recuperar tal como está (falta algo o está dañado, o es más de lo que QCalc guarda). No se ha cambiado nada. | No importado: «{0}» de este archivo no se puede recuperar tal como está (falta algo o está dañado, o es más de lo que QCalc guarda). No se cambió nada. |
| t.x-e-and-x-make-a-box-to-fill.e8d93a | …llenar (una fracción: mantén pulsado ÷). Sobre el campo se ve l… | …llenar (una fracción: mantén presionado ÷). Sobre el campo se ve l… |
| t.as-a-payslip-lines-with-the.ed532a | Como nómina: se añadieron líneas con las sumas de los devengos y de las deducciones | Como nómina: se agregaron líneas con las sumas de los devengos y de las deducciones |
| t.for-a-parametric-or-polar.06b55d | Para una línea paramétrica o polar, su longitud y el área que encierra están en su fila bajo la gráfica (Longitud, Área). «Hacer un sólido» la gira alrededor de un eje. | Para una línea paramétrica o polar, su longitud y el área que encierra están en su fila bajo el gráfico (Longitud, Área). «Hacer un sólido» la gira alrededor de un eje. |
| t.still-working-out-the.5df412 | Aún se calcula lo anterior: pulsa = otra vez cuando termine | Aún se calcula lo anterior: presiona = otra vez cuando termine |
| t.settings-as-at-the-first.061fcc | Ajustes: como al primer inicio (el idioma del dispositivo), con lo que guardan las herramientas y la gráfica | Ajustes: como al primer inicio (el idioma del dispositivo), con lo que guardan las herramientas y el gráfico |
| t.keep-these-formulas-as-my.aae5b9 | Guardar estas fórmulas como mi gráfica (con los valores) | Guardar estas fórmulas como mi gráfico (con los valores) |
| t.kept-as-your-graph-change-it.47224d | Guardada como tu gráfica: cámbiala como quieras | Guardado como tu gráfico: cámbialo como quieras |
| t.see-it-in-the-graph.07df93 | Verla en la gráfica | Verla en el gráfico |
| t.select-lines-for-their-sum.d128f9 | Elige líneas para su suma y media, y envíalas a la estadística, una gráfica o las notas de cálculo. | Elige líneas para su suma y media, y envíalas a la estadística, un gráfico o las notas de cálculo. |
| t.of-a-line-pin-at-the-top-add.bdb08c | ⋯ de una línea (☆ Fijar arriba, Añadir una nota breve); Buscar en el historial en 🕘 | ⋯ de una línea (☆ Fijar arriba, Agregar una nota breve); Buscar en el historial en 🕘 |
| t.graphs-of-y-f-x-several-at.02d614 | Gráficas de y = f(x), varias a la vez; arrastra para mover, pellizca para ampliar y toca para las coordenadas de un punto. | Gráficos de y = f(x), varios a la vez; arrastra para mover, pellizca para ampliar y toca para las coordenadas de un punto. |
| t.mean-median-standard.9a5626 | Media, mediana, desviación típica y cuartiles con histograma; regresión para dos columnas. | Media, mediana, desviación estándar y cuartiles con histograma; regresión para dos columnas. |
| t.functions-and-graphs.30eb4b | Funciones y gráficas | Funciones y gráficos |
| t.y-f-x-gives-one-y-for-each-x.6a8ac5 | y = f(x) da una y para cada x; los puntos (x, y) forman la gráfica. | y = f(x) da una y para cada x; los puntos (x, y) forman el gráfico. |
| t.statistics-mean-and-standard.36dac0 | Estadística: media y desviación típica | Estadística: media y desviación estándar |
| t.the-mean-is-the-balance.13b03c | La media es el punto de equilibrio; la desviación típica dice cuánto se dispersan. | La media es el punto de equilibrio; la desviación estándar dice cuánto se dispersan. |
| t.two-classes-both-average-60.6db663 | Dos clases con media 60, pero una va de 30 a 90: mayor desviación típica. | Dos clases con media 60, pero una va de 30 a 90: mayor desviación estándar. |
| t.dividing-by-n-or-by-n-1-the.9e437e | Dividir entre n o n − 1: la desviación típica muestral divide entre n − 1. | Dividir entre n o n − 1: la desviación estándar muestral divide entre n − 1. |
| t.move-the-x-terms-to-the-left.0063e4 | Trasponer: los términos con x a la izquierda y los números a la derecha (un término que cambia de lado cambia de signo) | Transponer: los términos con x a la izquierda y los números a la derecha (un término que cambia de lado cambia de signo) |
| t.not-kept-worked-out-again.a44b3a | No se ha guardado: al calcularla de nuevo, la expresión no da el resultado mostrado | No se guardó: al calcularla de nuevo, la expresión no da el resultado mostrado |
| t.save-the-formulas-you-write.447df0 | Guarda las fórmulas que escribes (F = m a) en la lista de física; usar una una vez es gratis | Guarda las fórmulas que escribes (F = m a) en la lista de física; usar una fórmula propia una vez es gratis |
| t.voltage.cb8dbf | tensión eléctrica | tensión eléctrica (voltaje) |
| t.capacitance.7e1acc | capacidad eléctrica | capacidad eléctrica (capacitancia) |
| t.not-put-in-the-decimal-sign.290f98 | No se ha introducido: el separador decimal es «,» en {0} y «.» en {1}. Escribe antes los números de una sola forma | No se ingresó: el separador decimal es «,» en {0} y «.» en {1}. Escribe antes los números de una sola forma |
| t.was-read-as-the-decimal-sign.9fc0ee | «{0}» se ha leído como separador decimal | «{0}» se leyó como separador decimal |
| t.was-taken-as-work-energy-a.d0397d | {0} se ha tomado como trabajo (energía): un par tiene la misma unidad, pero es otra magnitud | {0} se tomó como trabajo (energía): un par tiene la misma unidad, pero es otra magnitud |
| t.was-turned-into-a-unit-of.8fe573 | {0} se ha convertido en {1}, una unidad de otra magnitud ({2}) | {0} se convirtió en {1}, una unidad de otra magnitud ({2}) |
| t.back-the-size-of-the-history.4225d0 | Volver (el tamaño del historial) | Restablecer (el tamaño del historial) |
| t.touching-an-expression-edits.493e14 | Tocar una expresión edita su línea; = la sustituye. Cancelar, Atrás, AC o Esc lo deja (el historial no cambia). | Toca una expresión para editar su línea; = la sustituye. Con Cancelar, Atrás, AC o Esc dejas de editar (el historial no cambia). |
| t.more-than-a-screen-above-the.d0682c | …Más de una pantalla por encima de la respuesta más reciente con el dedo: las teclas se pliegan (como con ⌄). Vuelven al ll… | …Al subir con el dedo más de una pantalla desde la respuesta más reciente, las teclas se ocultan (como con ⌄). Vuelven al ll… |
| t.the-history-keeps-lines.082522 | El historial guarda {0} líneas: se quitarán {1} líneas antiguas (las que tienen ★ se quedan). ¿Añadirlas? | El historial guarda {0} líneas: se quitarán {1} líneas antiguas (las que tienen ★ se quedan). ¿Agregarlas? |
| t.put-them-in.b8bc8d | Añadir | Agregar |
| t.lines-put-into-the-history.a50d67 | {0} líneas añadidas al historial | {0} líneas agregadas al historial |
| t.rows-could-not-be-worked-out.6c6c0c | {0} filas no se pudieron calcular y no se añadieron (fila {1}{2}) | {0} filas no se pudieron calcular y no se agregaron (fila {1}{2}) |
| t.could-not-calculate-the-sum.a93517 | No se pudo calcular: no se pudo calcular la suma | No se pudo calcular: no se encontró la suma |
| t.could-not-calculate-it.994c04 | No se pudo calcular: divide entre cero | No se pudo calcular: hay una división entre cero |
| t.1-line-with-a-different.ebea30 | (1 línea con otro resultado se añadirá como línea nueva) | (1 línea con otro resultado se agregará como línea nueva) |
| t.lines-with-a-different.4b99f9 | ({0} líneas con otro resultado se añadirán como líneas nuevas) | ({0} líneas con otro resultado se agregarán como líneas nuevas) |
| t.1-line-with-a-different.f31f7a | (1 línea con otro resultado se añadió con un número nuevo) | (1 línea con otro resultado se agregó con un número nuevo) |
| t.lines-with-a-different.0c0d56 | ({0} líneas con otro resultado se añadieron con números nuevos) | ({0} líneas con otro resultado se agregaron con números nuevos) |
| t.add-them-at-the-end-lines.9cbb23 | Añadirlas al final ({0} líneas) | Agregarlas al final ({0} líneas) |
| t.nothing-new-to-add-all-the.174a9e | Nada nuevo que añadir: todas las líneas ya están en el historial | Nada nuevo que agregar: todas las líneas ya están en el historial |
| t.lines-added.26468d | {0} líneas añadidas | {0} líneas agregadas |
| t.lines-below-go-on-from-this.05ae9e | {0} líneas de abajo siguen de esta (su ans, #{1} o su variable). ¿Calcularlas también de nuevo? | {0} líneas de abajo dependen de esta (por su ans, #{1} o su variable). ¿Calcularlas también de nuevo? |
| t.add.61cc55 | Añadir | Agregar |
| t.average-cost.8b719d | Precio medio de compra | Precio promedio de compra |
| t.with-the-exchange-rates-of.919000 | Con los tipos de cambio de la app (no los de un bróker, que añade un diferencial), sin comisiones ni impuestos. | Con los tipos de cambio de la app (no los de un bróker, que agrega un diferencial), sin comisiones ni impuestos. |
| t.was-deleted.9145e0 | {0} se ha borrado | {0} se borró |
| t.is-back.cc3dd7 | {0} ha vuelto | {0} se recuperó |
| t.standard-deviation.552e37 | desviación típica | desviación estándar |
| t.the-standard-deviation-must.eab736 | La desviación típica σ debe ser mayor que 0 | La desviación estándar σ debe ser mayor que 0 |
| t.the-line-is-found-by-least.29aa32 | … con su predicción y su gráfica, es una función de QCalc Pro.… | … con su predicción y su gráfico, es una función de QCalc Pro.… |
| t.mean-standard-deviation.ed61aa | Media / desviación típica | Media / desviación estándar |
| t.mean-standard-deviation.462824 | Media, desviación típica, histograma; regresión; distribuciones de probabilidad | Media, desviación estándar, histograma; regresión; distribuciones de probabilidad |
| t.for-two-columns-choose-a.b1b688 | Para dos columnas, elige un polinomio de grado 2 a 4, una curva exponencial, potencial o logarítmica: su fórmula, R², predicción y gráfica (la recta sigue siendo gratis) | Para dos columnas, elige un polinomio de grado 2 a 4, una curva exponencial, potencial o logarítmica: su fórmula, R², predicción y gráfico (la recta sigue siendo gratis) |
| t.standard-deviation.ded2b4 | desviación típica σ | desviación estándar σ |
| t.permutations-ways-to-line-up.d4a12f | Variaciones: ordenar k de n | Permutaciones: ordenar k de n |
| t.standard-deviation-of-a.35d6e0 | Desviación típica de una muestra (entre n − 1) | Desviación estándar de una muestra (entre n − 1) |
| t.buttons-under-the-newest.146155 | Botones bajo la última respuesta para lo que suele hacerse después: detalles, gráfica, factorizar, derivada, etc. | Botones bajo la última respuesta para lo que suele hacerse después: detalles, gráfico, factorizar, derivada, etc. |
| t.graph-opens-the-2d-graph.c2abef | Gráfica (abre la gráfica 2D) | Gráfico (abre el gráfico 2D) |
| t.change-a-letter-such-as-a-in.57eff2 | Cambia una letra como a en a sin(x) cos(y) con un deslizador en la gráfica 3D (en 2D es gratis) | Cambia una letra como a en a sin(x) cos(y) con un deslizador en el gráfico 3D (en 2D es gratis) |
| t.graph-from.d47db1 | Gráfica: {0} desde | Gráfico: {0} desde |
| t.graph-to.93a84c | Gráfica: {0} hasta | Gráfico: {0} hasta |
| t.compare-in-a-graph.a8ca2a | Comparar en una gráfica | Comparar en un gráfico |
| t.compare-f-and-the-polynomial.e2f677 | Comparar f y el polinomio en una gráfica | Comparar f y el polinomio en un gráfico |
| t.it-takes-long-press.2d97f2 | Tarda: pulsa «Calcular» (con el límite de tiempo de los ajustes) o prueba un grado menor | Tarda: presiona «Calcular» (con el límite de tiempo de los ajustes) o prueba un grado menor |
| t.all-calculations-are-done-by.3ff0c4 | …al para Android (arm64) y le añade una interfaz para teléfonos. … | …al para Android (arm64) y le agrega una interfaz para teléfonos. … |
| t.add-to-the-value.286b61 | Añadir al valor | Agregar al valor |
| t.add.cf8736 | Añadir {0} | Agregar {0} |
| t.fit-a-curve-of-degree-2-to-4.4a09cd | Ajusta a tus datos una curva de grado 2 a 4, exponencial, potencial o logarítmica, con su gráfica | Ajusta a tus datos una curva de grado 2 a 4, exponencial, potencial o logarítmica, con su gráfico |
| t.adds-a-new-line.1b7cc0 | = añade una línea nueva | = agrega una línea nueva |
| t.the-line-below-goes-on-from.686cf6 | La línea de abajo sigue de esta (su ans, #{0} o su variable). ¿Calcularla también de nuevo? | La línea de abajo depende de esta (por su ans, #{0} o su variable). ¿Calcularla también de nuevo? |
| t.the-key-of-the-matrix-page.4235be | …ar (determinante, inversa, traspuesta, rango, valores propios… | …ar (determinante, inversa, transpuesta, rango, valores propios… |
| t.transpose.fa2574 | Traspuesta | Transpuesta |
| t.transpose-a-key.b4b4e1 | Traspuesta (tecla Aᵀ) | Transpuesta (tecla Aᵀ) |
| t.update-exchange-rates.bd38d9 | Actualizar los tipos de cambio automáticamente (al abrir la app; no en itinerancia ni con Ahorro de datos) | Actualizar los tipos de cambio automáticamente (al abrir la app; no en itinerancia (roaming) ni con Ahorro de datos) |
| t.at-most-digits-this-tool.f9e7ec | Como máximo {0} cifras: esta herramienta calcula con las unas 16 cifras de un número de JavaScript y guarda 4 de reserva | Como máximo {0} cifras: esta herramienta calcula con unas 16 cifras (las de un número de JavaScript) y guarda 4 de reserva |
| t.has-a-value-of-its-own-a.b132bc | {0} tiene un valor propio (una variable del usuario). Aquí es la incógnita de todos modos | {0} ya tiene un valor (una variable del usuario). Aquí es la incógnita de todos modos |
| t.the-part-is-cut-at-the-edge.910b60 | La parte queda cortada en el borde del rango dibujado: amplía el rango de la gráfica. Los valores de abajo son los de dentro del rango. | La parte queda cortada en el borde del rango dibujado: amplía el rango del gráfico. Los valores de abajo son los de dentro del rango. |
| t.the-values-are-those-of-the.0d3aba | …Los valores son los de la gráfica dibujada: el sólido entre las dos supe… | …Los valores son los del gráfico dibujado: el sólido entre las dos supe… |
| t.add-a-row.e00e3f | Añadir una fila | Agregar una fila |
| t.add-a-column.46dd84 | Añadir una columna | Agregar una columna |
| t.simpson-s-rule-needs-an-even.098e27 | La regla de Simpson necesita un número par de intervalos. En su lugar, los tres últimos se calculan con la regla 3/8 de Simpson; o añade o quita una sección. | La regla de Simpson necesita un número par de intervalos. En su lugar, los tres últimos se calculan con la regla 3/8 de Simpson; o agrega o quita una sección. |
| t.add-a-short-note.9cd96b | Añadir una nota breve | Agregar una nota breve |
| t.a-result-that-cannot-be-used.2e2db5 | Hay elegido un resultado que no se puede usar en un cálculo (demasiado largo o texto) | Elegiste un resultado que no se puede usar en un cálculo (demasiado largo o texto) |
| t.the-area-between-two-or-more.b74f5d | El área entre dos o más curvas en la gráfica 2D | El área entre dos o más curvas en el gráfico 2D |
| t.turn-a-region-of-the-2d.52f9d0 | Girar una región de la gráfica 2D alrededor de un eje: volumen y superficie | Girar una región del gráfico 2D alrededor de un eje: volumen y superficie |
| t.2d-graphs-areas-and-lengths.8aacb4 | Gráficas 2D, áreas y longitudes | Gráficos 2D, áreas y longitudes |
| t.disks-or-shells-drawn-in-the.32a89f | Discos o capas en la gráfica; V = 2π d A | Discos o capas en el gráfico; V = 2π d A |
| t.in-the-app-tools-open-qcalc.9a33b4 | …et con el último resultado o añade un icono a los Ajustes rápidos. Mantén pulsado el icono de QCalc para Nue… | …et con el último resultado o agrega un icono a los Ajustes rápidos. Mantén presionado el icono de QCalc para Nue… |
| t.add-a-tile-to-the-quick.12de1d | Añadir un icono a los Ajustes rápidos | Agregar un icono a los Ajustes rápidos |
| t.touch-and-hold-the-qcalc.b058ae | Mantén pulsado el icono de QCalc para elegir Nuevo cálculo, Herramientas o Convertir. | Mantén presionado el icono de QCalc para elegir Nuevo cálculo, Herramientas o Convertir. |
| t.pull-down-from-the-top-of.22bf30 | Desliza dos veces hacia abajo desde la parte superior de la pantalla para ver todos los Ajustes rápidos. | Desliza dos veces hacia abajo desde la parte superior de la pantalla para ver todos los Ajustes rápidos (en algunos teléfonos, «Configuración rápida»). |
| t.touch-and-hold-an-empty.c186a8 | Mantén pulsado un espacio vacío de la pantalla de inicio. | Mantén presionado un espacio vacío de la pantalla de inicio. |
| t.find-qcalc-then-touch-and.5b3260 | Busca QCalc, mantén pulsado el widget y arrástralo hasta donde quieras. | Busca QCalc, mantén presionado el widget y arrástralo hasta donde quieras. |
| t.how-to-add-the-tile.3a9698 | Cómo añadir el icono | Cómo agregar el icono |
| t.the-tile-was-added-to-the.643118 | Se añadió el icono a los Ajustes rápidos | Se agregó el icono a los Ajustes rápidos |
| t.standard-deviation-sample.bcd0c3 | Desviación típica (muestra) | Desviación estándar (muestra) |
| t.standard-deviation.0f6b78 | Desviación típica (población) | Desviación estándar (población) |
| t.the-sample-standard.a02537 | …La desviación típica de la muestra divide entre n … | …La desviación estándar de la muestra divide entre n … |
| t.mean-median-standard.16b406 | Media, mediana, desviación típica; regresión con dos columnas | Media, mediana, desviación estándar; regresión con dos columnas |
| t.tools-statistics-values-one.839e4d | … la mediana, las desviaciones típicas y los cuartiles; con dos colu… | … la mediana, las desviaciones estándar y los cuartiles; con dos colu… |
| t.share-the-graph.13c8af | Compartir la gráfica | Compartir el gráfico |
| t.share-a-picture-of-the-graph.b4dacc | Compartir una imagen de la gráfica | Compartir una imagen del gráfico |
| t.the-gif-shows-the-graph.7728e7 | El GIF muestra la gráfica dando una vuelta (3 segundos). | El GIF muestra el gráfico dando una vuelta (3 segundos). |
| t.google-play-went-through-the.3ffe96 | Google Play ha procesado la solicitud (Google Play decide si muestra la ventana) | Google Play procesó la solicitud (Google Play decide si muestra la ventana) |
| t.google-play-did-not-take-the.369b52 | Google Play no ha aceptado la solicitud (por ejemplo, si la app no se instaló desde Google Play) | Google Play no aceptó la solicitud (por ejemplo, si la app no se instaló desde Google Play) |
| t.what-qcalc-pro-adds.bc3b45 | Lo que añade QCalc Pro | Lo que agrega QCalc Pro |
| t.the-mail-goes-to-with-only.15c0b6 | El correo va a {0} y solo lleva la versión, el móvil y el idioma. Tú decides si lo envías. | El correo va a {0} y solo lleva la versión, el teléfono y el idioma. Tú decides si lo envías. |
| t.phone.42ce41 | Móvil:  | Teléfono:  |
| t.3d-among-the-round-buttons.74f1db | …tre los botones redondos de una gráfica 2D, gira la región coloreada alrededor del eje x y muestra al instante el sólido en 3D, con su volumen (QCalc Pro; sin él, el sólido y su volumen en la gráfica 2D). De vuelta en 2D (← Volve… | …tre los botones redondos de un gráfico 2D, gira la región coloreada alrededor del eje x y muestra al instante el sólido en 3D, con su volumen (QCalc Pro; sin él, el sólido y su volumen en el gráfico 2D). De vuelta en 2D (← Volve… |
| t.worked-out-with-the-about-16.a194f8 | Se calcula con las unas 16 cifras de un número de JavaScript (como mucho {0}) | Se calcula con unas 16 cifras, las de un número de JavaScript (como mucho {0}) |
| t.do-while-append.6323c2 | do … while, añadir | do … while, agregar |
| t.too-dark-add-more-light.4baff0 | Demasiado oscuro: añade más luz | Demasiado oscuro: agrega más luz |
| t.add-a-point.830e42 | Añadir un punto | Agregar un punto |
| t.standardization-z-x-mean.edcc50 | …dia) ÷ σ: media 0, desviación típica 1 (compara unidades distintas… | …dia) ÷ σ: media 0, desviación estándar 1 (compara unidades distintas… |
| t.the-sample-standard.ba6af6 | ± la desviación típica muestral de las k puntuaciones | ± la desviación estándar muestral de las k puntuaciones |
| t.standard-deviation-of-a-day.9a9b1d | Desviación típica de la demanda diaria (opcional) | Desviación estándar de la demanda diaria (opcional) |
| t.the-expected-time-pert-te-o.ffdd77 | …(O + 4M + P) ÷ 6 y desviación típica σ = (P − O) ÷ 6. A lo largo d… | …(O + 4M + P) ÷ 6 y desviación estándar σ = (P − O) ÷ 6. A lo largo d… |
| t.no-value-for-add-0-9-to-the.3e20e4 | No hay valor para «{0}» (añade {0}=0,9 a la lista) | No hay valor para «{0}» (agrega {0}=0,9 a la lista) |
| t.add-the-prefix-26-or-the.831892 | Añade el prefijo (/26) o la máscara (255.255.255.192) | Agrega el prefijo (/26) o la máscara (255.255.255.192) |
| t.added-to-the-list.37930f | , añadido a la lista | , agregado a la lista |
| t.the-steps-of-each-order-for.803f5d | …ada (10⁹ pasos por segundo: un ordenador actual). 2ⁿ y n! crecen tan r… | …ada (10⁹ pasos por segundo: una computadora actual). 2ⁿ y n! crecen tan r… |
| t.add.a7cc5a | añadir {0} | agregar {0} |
| t.data-add-the-parity.029f61 | Datos (añadir la paridad) | Datos (agregar la paridad) |
| t.add-the-parity.21635a | Añadir la paridad | Agregar la paridad |
| t.generator-degree-add-zeros.36d17b | Generador {0} = {1} (grado {2}): añadir {2} ceros | Generador {0} = {1} (grado {2}): agregar {2} ceros |

ほかに、`"…"` を « » にしただけの文が 67。

エンジンの知らせ（messages）：`"…"` を « » に（8 つ）、「página de gráficas」を「página de gráficos」に。

## ドイツ語

| ID | 前 | 後 |
|---|---|---|
| t.the-region-of-the-line-is.b76661 | …lt). Tippe auf eine Achse, um um sie zu drehen.… | …lt). Tippe auf eine Achse, um den Bereich um sie zu drehen.… |
| t.tap-an-axis-to-turn-around.be72e7 | Tippe auf eine Achse, um um sie zu drehen. Ziehe einen Rand ↔, um den Bereich zu ändern. | Tippe auf eine Achse, um den Bereich um sie zu drehen. Ziehe einen Rand ↔, um den Bereich zu ändern. |
| t.3d-among-the-round-buttons.74f1db | …-Achse (oder der x-Achse), um um sie zu drehen; bei y = k ode… | …-Achse (oder der x-Achse), um den Bereich um sie zu drehen; bei y = k ode… |
| t.regret-table-best-of-each.2f0859 | Bedauerntabelle (Bestes je Zustand minus Auszahlung): {0} | Bedauernstabelle (Bestes je Zustand minus Auszahlung): {0} |

## フランス語

| ID | 前 | 後 |
|---|---|---|
| t.practice-them-again.2bbd2f | S'entraîner encore | S’entraîner encore |
| t.save-the-formulas-you-write.447df0 | Enregistrez vos formules (F = m a) dans la liste des formules de physique ; en utiliser une une fois est gratuit | Enregistrez vos formules (F = m a) dans la liste des formules de physique ; utiliser une fois votre propre formule est gratuit |
| t.check-the-range-a-is-not-a.52aeb2 | Vérifiez l'intervalle : a n'est pas un nombre | Vérifiez l’intervalle : a n’est pas un nombre |
| t.check-the-range-b-is-not-a.1f9bcb | Vérifiez l'intervalle : b n'est pas un nombre | Vérifiez l’intervalle : b n’est pas un nombre |
| t.whole-numbers-up-to.fd30dd | Entiers jusqu'à {0} : {1} | Entiers jusqu’à {0} : {1} |
| t.update-exchange-rates.bd38d9 | Mettre à jour les taux de change automatiquement (à l'ouverture de l'app ; pas en itinérance ni avec l'Économiseur de données) | Mettre à jour les taux de change automatiquement (à l’ouverture de l’app ; pas en itinérance ni avec l’Économiseur de données) |
| t.wood-about-0-5-g-cm-typical.b3f7f0 | Bois environ 0,5 g/cm³ (valeur indicative ; de 0,3 à 0,9 selon l'essence et le séchage) | Bois environ 0,5 g/cm³ (valeur indicative ; de 0,3 à 0,9 selon l’essence et le séchage) |
| t.the-free-trial-of-3d-is-over.da8079 | L'essai gratuit de la 3D est terminé. Les graphiques 3D sont une fonction de QCalc Pro | L’essai gratuit de la 3D est terminé. Les graphiques 3D sont une fonction de QCalc Pro |
| t.google-play-went-through-the.3ffe96 | Google Play a traité la demande (c'est Google Play qui décide d'afficher la fenêtre) | Google Play a traité la demande (c’est Google Play qui décide d’afficher la fenêtre) |
| t.this-build-has-no-in-app.36fc9b | Cette version n'a pas d'avis intégré (la version Google Play l'a) | Cette version n’a pas d’avis intégré (la version Google Play l’a) |
| t.google-play-did-not-take-the.369b52 | Google Play n'a pas accepté la demande (par exemple si l'app n'a pas été installée depuis Google Play) | Google Play n’a pas accepté la demande (par exemple si l’app n’a pas été installée depuis Google Play) |
| t.give-the-free-trial-of-3d.0207fc | Redonner l'essai gratuit de la 3D | Redonner l’essai gratuit de la 3D |
| t.the-free-trial-of-3d-can-be.1255e7 | L'essai gratuit de la 3D peut être utilisé à nouveau | L’essai gratuit de la 3D peut être utilisé à nouveau |
| t.ask-for-the-review-sheet-now.957fe4 | Demander la fenêtre d'avis maintenant (sans conditions) | Demander la fenêtre d’avis maintenant (sans conditions) |
| t.int8-100-50.941d32 | int8: 100 + 50 | int8 : 100 + 50 |
| t.uint8-3-5.225b6f | uint8: 3 − 5 | uint8 : 3 − 5 |
| t.d-a-v.63347c | D/A: {0} + {1} × {2} = {3} V | D/A : {0} + {1} × {2} = {3} V |
| t.wi-fi-20-dbm.a64625 | Wi-Fi: 20 dBm | Wi-Fi : 20 dBm |
| t.n.a07160 | ÷ {0}: N = {1} → {2} | ÷ {0} : N = {1} → {2} |
| t.parseval-x-x-n.c46362 | Parseval: Σ x² = {0}, Σ \|X\|² ÷ N = {1} | Parseval : Σ x² = {0}, Σ \|X\|² ÷ N = {1} |
| t.nyquist-2.09e99e | Nyquist: {0} ÷ 2 = {1} | Nyquist : {0} ÷ 2 = {1} |
| t.k-round.4a9ba4 | k = round({0} ÷ {1}) = {2}; \|{0} − {2} × {1}\| = {3} | k = round({0} ÷ {1}) = {2} ; \|{0} − {2} × {1}\| = {3} |
| t.c-c-wq.5d08f5 | c = {0}: C = {1}, Wq = {2}{3} | c = {0} : C = {1}, Wq = {2}{3} |
| t.x.afa55c | {0}: {1} → {2} | {0} : {1} → {2} |
| t.sv-cv.06002c | SV = {0} − {1} = {2}; CV = {0} − {3} = {4} | SV = {0} − {1} = {2} ; CV = {0} − {3} = {4} |
| t.spi-cpi.c829aa | SPI = {0} ÷ {1} = {2}; CPI = {0} ÷ {3} = {4} | SPI = {0} ÷ {1} = {2} ; CPI = {0} ÷ {3} = {4} |
| t.b-0-1-b-k-a-b-k-1-k-a-b-k-1.f8614e | B(0) = 1; B(k) = A·B(k−1) ÷ (k + A·B(k−1)), A = {0} | B(0) = 1 ; B(k) = A·B(k−1) ÷ (k + A·B(k−1)), A = {0} |
| t.and.6a57cb | {0} AND {1} = {2}: {3} | {0} AND {1} = {2} : {3} |

## イタリア語

| ID | 前 | 後 |
|---|---|---|
| t.retro.0bd923 | Rétro | Retrò |
| t.the-look-of-the-whole.428f1c | L’aspetto di tutta la calcolatrice: nero e oro, argento, blu navy, oro rosa, rétro o carbonio | L’aspetto di tutta la calcolatrice: nero e oro, argento, blu navy, oro rosa, retrò o carbonio |
| t.save-the-formulas-you-write.447df0 | Salva le formule che scrivi (F = m a) nell’elenco delle formule di fisica; usarne una una volta è gratis | Salva le formule che scrivi (F = m a) nell’elenco delle formule di fisica; usare una propria formula per una volta è gratis |
| t.check-the-range-a-is-not-a.52aeb2 | Controlla l'intervallo: a non è un numero | Controlla l’intervallo: a non è un numero |
| t.check-the-range-b-is-not-a.1f9bcb | Controlla l'intervallo: b non è un numero | Controlla l’intervallo: b non è un numero |

## ポルトガル語

| ID | 前 | 後 |
|---|---|---|
| messages の matrix-product-sizes | número de linhas da da direita | número de linhas da matriz da direita |

## 流した試験

- `tests/refactor/i18n-forms.cjs`（新）、i18n-ids（--check）、i18n-meanings、ratchet、説明書の `manual/build.py --check`（説明書は、アプリの文を読む es・it を作り直した）：合格。
- 幅：`test-uiaudit221.js 360x740/es`、228 画面で、はみ出し・切れ・重なり・語の途中の改行は 0。`…` で縮む文も増えていない。
- 未実施：320 px と文字 200 % のスペイン語、ほかの言語の幅、全体試験、実機。

## 決めていない物

- 説明書の本文（manual/src/es.txt）は読み直していない。アプリの文を写す所だけ新しくなった。

期待値を変えた試験：`tests/refactor/money-tools.approved.json` の `lang/es/avgcost.chip0`（理由 SP2：スペイン語の「Precio medio de compra」を「Precio promedio de compra」に。計算は同じ）。
手元で未実施：mutate-core（時間がかかるため。CI に任せる。core には触れていない）。typed-before は引数が要るので、手元では失敗する。

CI（a1159a4f、run 51991620955）：guard と ui 3 つは合格。check は `tests/perf/regex-scan.cjs`（3 つの正規表現）で止まる。この枝は app.js・core のコードに触れておらず、基点 a08eb020 の CI（51987915126）でも check は落ちている（ほかに mutate 5 つ、reading、shape 1/3、walk 3/5 も）。手元の types-guard の TG02 も同じ基点の問題と見ている（CI の guard は合格）。
