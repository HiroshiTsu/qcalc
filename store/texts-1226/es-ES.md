# es-ES：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc - Calculadora científica | 30 / 30 |
| 短い説明 A | Calculadora científica: fracciones y ecuaciones paso a paso, gráficas y unidades | 80 / 80 |
| 短い説明 B | Calculadora científica paso a paso para estudio, trabajo y casa. Sin conexión | 77 / 80 |
| 説明 | 下 | 3966 / 4000 |

## 説明

```
QCalc es una calculadora científica para estudiar, trabajar y resolver las cuentas de todos los días. Resuelve fracciones, ecuaciones, derivadas e integrales paso a paso, dibuja gráficas y convierte unidades y monedas. Los cálculos funcionan sin conexión a internet y la app no tiene anuncios.

■ Para el instituto y la universidad
• Fracciones exactas: 1/3 + 1/4 = 7/12, con su procedimiento
• Raíces y trigonometría sin redondear: √8 + √18 = 5√2, sin 30° = 1/2
• Ecuaciones: x² − 5x + 6 = 0 da x = 2 y x = 3
• Derivadas e integrales: la derivada de x³ es 3x²; la integral de x² entre 0 y 3 es 9
• 46 fórmulas de física y problemas de práctica en tres niveles, con pistas
Para estudiantes de ESO, bachillerato e ingeniería que quieren repasar los deberes y entender cada paso.

■ Para el trabajo
• Añade el IVA: 850 + 21% = 1028,5. Cada resultado recibe un número: escribe #1 × 12 para seguir con el primero
• Volumen de un depósito de 1,2 m de diámetro y 1,5 m de alto: ≈ 1696,46 L
• Horas trabajadas, préstamos con su tabla de pagos, punto de equilibrio y estadística con regresión
• Si corriges una línea del historial, se recalculan las que dependen de ella

■ Para el día a día
• Descuentos: 1200 − 25% = 900
• Divide la cuenta, compara precios por unidad y calcula fechas, edades y ahorros
• Conversor de unidades: 5 pulgadas son 12,7 cm; 60 millas por hora son 96,56064 km/h
• Conversor de monedas: euros, dólares, libras, yenes y muchas más
• Modo Simple, con solo veinte teclas grandes

■ Todo lo que puedes hacer
• Potencias, raíces, logaritmos, trigonometría en grados o radianes y números complejos
• Álgebra y cálculo: sistemas de ecuaciones, límites, sumas, ecuaciones diferenciales, matrices de hasta 30 × 30, determinantes y vectores
• Gráficas de funciones en 2D: ceros, tangentes, máximos y mínimos, y el área bajo la curva
• Geometría: área, volumen y peso de figuras, con sus fórmulas
• Historial como hoja de cálculo: busca, fija, añade notas y suma líneas
• Informática, con pasos: binario y hexadecimal, tablas de verdad, subredes IPv4 e IPv6, expresiones regulares y más, en 27 herramientas
• Mide distancias y alturas con la cámara (AR, móviles con ARCore)
• Hasta 1000 cifras de precisión, tema claro u oscuro y widget
• App y manual en 10 idiomas

■ QCalc Pro
Una compra única añade: gráficas 3D, planos y modelos CAD (DXF, SVG, STL, OBJ, PLY, STEP e IGES), más de 1000 cifras, RPN, temas de color, exportar el historial, tablas CSV, más notas de cálculo y su modo de tabla, curvas de regresión, cálculo de margen para acciones, tus fórmulas de física, ejercicios para imprimir, fondos de depósitos, sólidos a partir de un perfil, archivos STL, GIF animados, medición AR de suelos y cajas, más de 10 líneas a la vez en los cálculos de informática y las funciones Pro de versiones futuras. Puedes probar una vez las gráficas 3D y la herramienta CAD. No hay suscripción; todo lo demás es gratis.

■ Privacidad
QCalc no recopila datos ni envía nada al desarrollador. Usa internet solo para actualizar los tipos de cambio; Google Play gestiona la compra de QCalc Pro. Solo si usas la medición AR, los Servicios de Google Play para RA tratan datos según la Política de Privacidad de Google.

■ Código abierto
QCalc es software libre bajo la GNU GPL versión 2 o posterior. Código fuente: https://github.com/HiroshiTsu/qcalc
Calcula con libqalculate, el motor de Qalculate!, de Hanna Knutsson y otros (https://qalculate.github.io/); parte del cálculo simbólico usa Giac (GNU GPL 3 o posterior). QCalc no es una app oficial de Qalculate! y su autor no tiene relación con sus desarrolladores. Los archivos STEP e IGES se leen con occt-import-js y Open CASCADE Technology (GNU LGPL 2.1). Más en «Licencias de código abierto», en la app.

■ Requisitos
Android 7.0 o posterior, ARM de 64 bits (arm64).

Los resultados son orientativos: no los uses para comercio, certificación, diseño, obra ni impuestos. Verifica lo importante con un método oficial.
```

## 短い説明

案 A（D-195 で決定）：「es-419 と同じ」。

## 検索の言葉

calculadora científica、paso a paso、gráficas、ESO / bachillerato（学校）、deberes（宿題）、IVA。

## 日本語訳（元の文と違う所）

es-419 と同じ文。スペインの語（añade、móviles、depósito、suelos、instituto）、小数点は「,」、IVA 21 %（850 + 21% = 1028,5）、通貨はユーロから。
Pro・プライバシー・オープンソース・必要な端末・注意の文は、どの言語も同じ意味。

## 例の答え（2.3.0、730dbd4f に打った）

| 打った式 | 画面の答え |
|---|---|
| `1/3 + 1/4` | ✓ #1 guardado = 12 7  igual a 7 entre 12 ≈ 0,583 333 333 333 333 |
| `sqrt(8) + sqrt(18)` | #2 =5× 2  igual a 5 por raíz cuadrada de 2 ≈ 7,071 067 811 865 48 |
| `sin(30°)` | #3 = 2 1  =0,5 igual a 1 entre 2 igual a 0,5 |
| `solve(x^2 - 5x + 6 = 0)` | #4 = [3 2] |
| `diff(x^3)` | #5 =3x 2 igual a 3 x al cuadrado |
| `integrate(x^2; 0; 3)` | #6 = 9 |
| `850 + 21%` | #7 =1028+ 2 1  =1028,5 igual a 1028 más 1 entre 2 igual a 1028,5 |
| `1200 - 25%` | #8 = 900 |
| `5 in to cm` | #9 = 12,7 cm longitud · SI: 0,127 m |
| `pi × (0,6 m)^2 × 1,5 m to L` | #10 ≈ 1696,460 032 938 49 L volumen · SI: ≈ 1,696 460 033 m³ |
| `60 mph to km/h` | #11 = 96,560 64 km/h velocidad · SI: 26,8224 m/s |
| `#1 × 12` | #12 = 7 |
