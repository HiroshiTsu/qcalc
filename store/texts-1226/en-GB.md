# en-GB：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc - Scientific Calculator | 29 / 30 |
| 短い説明 A | Scientific calculator with steps: fractions, equations, graphs, units. Offline | 78 / 80 |
| 短い説明 B | Scientific calculator for work, school & home: exact fractions, graphs, units | 77 / 80 |
| 説明 | 下 | 3962 / 4000 |

## 説明

```
QCalc is a scientific calculator for work, school and everyday use. It solves fractions, equations, derivatives and integrals with their steps, draws graphs, and converts units and currencies. Calculations work offline, and there are no ads.

■ For school and university
• Exact fractions: 1/3 + 1/4 = 7/12, with the steps of the working
• Roots and trigonometry that are not rounded: √8 + √18 = 5√2, sin 30° = 1/2
• Equation solver: x² − 5x + 6 = 0 gives x = 2 and x = 3
• Derivatives and integrals: the derivative of x³ is 3x²; the integral of x² from 0 to 3 is 9
• 46 physics formulas, and practice problems at three levels with hints
Check your maths or physics homework, from GCSE and A-level to university, and see how each step is done.

■ For work
• Add VAT: 850 + 20% = 1020. Every answer gets a number, so type #1 × 12 to go on from the first one
• Volume of a round tank 1.2 m wide and 1.5 m high: ≈ 1696.46 L
• Hours worked, loans with a payment table, break-even point, and statistics with regression
• The expression stays with its answer. Correct one line, and the lines that use it are worked out again

■ For everyday use
• Discounts: 80 − 25% = 60
• Split a bill, compare unit prices, and work out dates, ages and savings
• Unit converter: 5 ft 10 in is 177.8 cm; 60 mph is 96.56064 km/h
• Currency converter: pounds, euros, dollars, yen and many more
• Simple mode, with just twenty large keys

■ What it can do
• Scientific functions: powers, roots, logarithms, trigonometry in degrees or radians, factorials and complex numbers
• Algebra and calculus: systems of equations, limits, sums, differential equations, matrices up to 30 × 30, determinants and vectors
• Graphing calculator in 2D: zeros, tangents, maxima and minima, and the area under a curve
• Geometry: area, volume and weight of shapes, with drawings and formulas
• A history that works like a spreadsheet: search, pin, add notes, and sum lines
• Computer science, with steps and diagrams: binary and hexadecimal, truth tables, Karnaugh maps, IPv4 and IPv6 subnets, regular expressions and more, in 27 tools
• Measure distances and heights with the camera (AR, on phones that support ARCore)
• Up to 1000 digits of precision, light or dark theme, and a widget
• App and user manual in 10 languages

■ QCalc Pro
A one-time purchase adds 3D graphs, CAD drawings and models (DXF, SVG, STL, OBJ, PLY, STEP and IGES), more than 1000 digits, RPN, colour themes, history export, CSV tables, more calculation notes and their table mode, regression curves, margin and position sizing for stocks, your own physics formulas, practice sheets to print, tank heads, solids from a measured profile, STL files, moving GIFs, AR measuring of floors and boxes, more than 10 lines at once in the practical IT calculations, and the Pro features of later versions. You can try the 3D graphs and the CAD tool once. There is no subscription, and everything else is free.

■ Privacy
QCalc collects no data and sends nothing to the developer. The internet is used only to update exchange rates; Google Play handles the purchase of QCalc Pro. Only when you use AR measuring, Google Play Services for AR handles data under Google’s privacy policy.

■ Open source
QCalc is free software under the GNU GPL version 2 or later. Source code: https://github.com/HiroshiTsu/qcalc
It calculates with libqalculate, the engine of Qalculate! by Hanna Knutsson and others (https://qalculate.github.io/); part of the symbolic maths uses Giac (GNU GPL 3 or later). QCalc is not an official Qalculate! app and is made by an individual who is not related to its developers. STEP and IGES files are read with occt-import-js and Open CASCADE Technology (GNU LGPL 2.1). See “Open source licenses” in the app.

■ Requirements
Android 7.0 or later on a 64-bit ARM (arm64) device.

Results are for reference: do not use them for trade, certification, design, construction or taxes. Check important results by an official method.
```

## 短い説明

案 A（D-195 で決定）：「途中の式つきの関数電卓：分数、方程式、グラフ、単位。ネットなし（en-US と同じ）」。

## 検索の言葉

maths / homework / GCSE / A-level（学校）、VAT（仕事）、currency converter、graphing calculator。

## 日本語訳（元の文と違う所）

en-US と同じ文。違う所：付加価値税 20 %（850 + 20% = 1020）、水槽は 1.2 m × 1.5 m、身長 5 ft 10 in = 177.8 cm、通貨はポンドから。つづりは英国式（maths、colour）。
Pro・プライバシー・オープンソース・必要な端末・注意の文は、どの言語も同じ意味。

## 例の答え（2.3.0、730dbd4f に打った）

| 打った式 | 画面の答え |
|---|---|
| `1/3 + 1/4` | ✓ #1 recorded = 12 7  equals 7 over 12 ≈ 0.583 333 333 333 333 |
| `sqrt(8) + sqrt(18)` | #2 =5× 2  equals 5 times the square root of 2 ≈ 7.071 067 811 865 48 |
| `sin(30°)` | #3 = 2 1  =0.5 equals 1 over 2 equals 0.5 |
| `solve(x^2 - 5x + 6 = 0)` | #4 = [3 2] |
| `diff(x^3)` | #5 =3x 2 equals 3 x squared |
| `integrate(x^2, 0, 3)` | #6 = 9 |
| `850 + 20%` | #7 = 1020 |
| `80 - 25%` | #8 = 60 |
| `5 ft 10 in to cm` | #9 = 177.8 cm length · SI: 1.778 m |
| `pi × (0.6 m)^2 × 1.5 m to L` | #10 ≈ 1696.460 032 938 49 L volume · SI: ≈ 1.696 460 033 m³ |
| `60 mph to km/h` | #11 = 96.560 64 km/h speed · SI: 26.8224 m/s |
| `#1 × 12` | #12 = 7 |
