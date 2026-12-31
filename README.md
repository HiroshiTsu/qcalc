# QCalc

**English** | [日本語](README.ja.md)

QCalc is a multi-function calculator for Android. You type an expression the way you would write it, and QCalc evaluates it with **libqalculate 5.13.2**, the calculation engine of the open-source calculator [Qalculate!](https://qalculate.github.io/). QCalc builds it with its own patches ([patches/](patches/README.md)): special functions at a high precision with FLINT's Arb, and corrections of wrong answers. Part of the symbolic mathematics uses Giac.

The app is in English, Japanese, Spanish, German, French, Italian, Portuguese (Brazil), Indonesian, Korean and Traditional Chinese (Italian, Portuguese and Indonesian from 1.22.0), and so is the user manual: ten languages. It starts in the first language in the phone's list of languages that it has (Simplified Chinese is passed over), and in English when there is none, so a phone set to Japanese starts in Japanese. "Language" in the menu or in the settings switches the language, and "Same as device" at the top of its list goes back to the phone's language (1.12.0); on Android 13 and later the language can also be set for QCalc in the system settings (Settings → Apps → QCalc → Language), and the two stay the same. QCalc is not an official Qalculate! app; it is made by an individual developer who is not affiliated with the Qalculate! project.

<p>
<img src="docs/manual/en/img/main.jpg" width="200" alt="Calculator screen">
<img src="docs/manual/en/img/area.jpg" width="200" alt="Area in the graph">
<img src="docs/manual/en/img/itindex.jpg" width="200" alt="Tools for IT and computing">
</p>

## Features

- Type expressions such as `60 mph to km/h`, `100 USD to JPY`, `solve(x^2 − 5x + 6 = 0)` or `integrate(x^2 sin(x), 0, pi)`; the result is shown while you type.
- **Tools** (☰ → Tools, with a search in any of the ten languages): price with a discount and tax, percentages, which is cheaper by the unit price, splitting a bill, loans with a repayment table, savings with compound interest, dates (days between, n days after, age; the Japanese era and the zodiac in Japanese), times (h:mm, hours worked and pay), units and currencies, statistics (mean, median, standard deviation, quartiles; a regression for two columns, drawn in the graph), calculation notes (a calculation on each line with its result, names such as `rent = 85000 JPY`, totals, units and currencies), and the shapes, tanks and solids. Each tool has examples that fill it with one tap, shows its result at once, and a tap on a result offers to put the expression into the input field, keep the result in the history or copy it.
- **For IT engineers** (☰ → Tools → IT and computing, free): 27 tools with steps or drawings. Subnets by the number of hosts (10.20.0.0/22 for 400, 200, 50 and 2 hosts), downtime of an SLA (99.95% allows 4 h 22 min 48 s a year), number bases and bit masks, IEEE 754 and rounding errors (0.1 is 0x3DCCCCCD in single precision), CRC and SHA, truth tables and Karnaugh maps, regular expressions and automata, algorithms one step at a time, queues, and embedded work (baud rate errors, timer prescalers, Q formats). Up to 10 lines at a time are free; 11 or more at once are QCalc Pro.
- **Number format** (since 1.12.0): 1,234.5, 1.234,5 or 1 234,5, as the phone's region writes numbers or as chosen in the settings; with a decimal comma, 2,5 + 3,75 is typed as it is written.
- **History**: on the whole screen with 🕘, its lines under their days; search, a line edited in place, a result pinned at the top, a short note on a line, the sum of the lines chosen, export as CSV (QCalc Pro); optional memory keys (M+, M−, MR, MC).
- **From 2D to 3D**: "⟳ 3D" on the 2D graph turns the region between two functions into a solid of revolution at once (y = x and y = x²: 2π/15); tapping an axis or dragging the line y = k changes the axis, and ↶ goes back. Solids with known cross sections (squares, triangles, semicircles), the lines of the washer or shell method, and the theorem of Pappus. In the 3D graph (QCalc Pro) the region turns from 0° to 360° into the solid.
- **Sharing**: a picture of the 2D graph (with a small "QCalc" under it), and of the 3D graph as a picture or a moving GIF (QCalc Pro).
- **On the home screen**: a widget with the last result and buttons for the calculator, the tools and the converter; a quick settings tile; shortcuts on the icon.
- With large text on a phone, the top row of keys is hidden and shown from ⌨ at the end of the tabs, so that the history keeps room.
- The keys can be put away on every screen with ⌄ and brought back with “Show the keys” (2.5.0). While you use the phone's keyboard, a row above it has ^ ( ) = √ π ÷ × (2.5.1).
- Suggestions below the input field: after `to`, the units the value can be converted to (`5 km to` offers m, mi, ft, …; a number without a unit offers `hex`, `fraction`, `factors`, …), and with the phone keyboard the names of functions, units and constants that begin with the letters typed
- Unit conversion, conversion of 148 currencies, equations, derivatives and integrals, matrices, complex numbers, binary, octal and hexadecimal numbers, dates, uncertainty propagation, and high-precision arithmetic with up to 200,000 digits (QCalc Pro). Special functions (zeta, gamma, erf, Bessel functions and more) stay fast with many digits, and the time limit of a calculation can be set from 1 second to 1 hour.
- Forms laid out like the mathematics, with the result shown at once: derivatives, integrals (the limits above and below ∫), limits, sums, products, differential equations, substituting a value, equations and systems of equations (left side = right side), and matrices in a grid of cells, from 1 × 1 to 30 × 30 (determinant, inverse, transpose, rank, eigenvalues, Ax = b). An empty box becomes □ in the input field, and "Next box ▶" goes to the next one; fractions are typed as □/□. Since 1.8.0 the forms work more like a spreadsheet: every box is checked on its own and marked with a message when it cannot be used, there are Undo and Redo, a form that is closed keeps what it holds, and a table copied from a spreadsheet can be pasted into a matrix.
- The expression is shown in math notation (fractions, powers, roots, integrals) above the input field while you type, and results such as 1/6 are shown as fractions (KaTeX).
- Three modes: Simple (large keys for everyday calculations), Scientific and Conversion. Scientific has five pages of keys: 123, Functions, Calculus (`diff`, `integrate`, `limit`, `sum`, `dsolve`), Matrix (▦ opens the grid of cells; `[1, 2; 3, 4]` can also be typed) and the symbols (≦∈α). Matrix results are shown as tables. Touching and holding the x key offers y, z, t and other letters, f(x) =, and 🔍, a list of every symbol to search by name (2.5.1).
- Traditional Japanese units (坪 tsubo, 反 tan, 寸 sun, 尺 shaku, 間 ken, 里 ri, 合 gō, 升 shō, 匁 monme, 貫 kan), for example `30 坪 to m²`. libqalculate does not have these units; QCalc adds them when the engine starts, together with the matrix trace `trace()`.
- Shapes (in the menu): the area, the lengths, the volume and the surface area of 15 common shapes as soon as you type their sizes: circle, ellipse, sector, rectangle, triangles, trapezoid and regular polygon; sphere, cylinder, cone, box, square pyramid and torus. Each shape has a picture and its formulas, the results are exact (for example 4π) and decimal, and a unit (mm, cm, m, km, in, ft) can be chosen. Also a frustum of a cone, a hemisphere, a spherical cap, an ellipsoid (its surface area numerically), prisms and a pipe, and "Tanks": the amount of liquid from its height in a horizontal or vertical tank, a sphere or a cone with its point down (with how full it is, and the height for an amount such as 1000 L). Round sizes can be typed as radii or diameters, volumes shown in L, mL, m³, cm³, US gal or ft³, and a density (water, seawater, kerosene, gasoline, concrete, iron, or your own) gives the weight. From "Shapes", "Volume from measured values" gives the volume from a table of cross sections (the average end area method and Simpson's rule, which says why when it cannot be used) or from the heights at the corners of a grid (the method of point heights); a table can be pasted from a spreadsheet, and the result is given in m³ and L.
- 2D graphs (y = f(x)) and 3D graphs (QCalc Pro; smooth, glossy surfaces z = f(x, y) that you rotate and zoom with your fingers; surfaces that close up into a solid, such as the two halves of a sphere or a doughnut, are drawn as one object). Under the 2D graph: f′ and ∫f, the tangent at a point, zeros and extrema, the area between curves, the length of a curve and the perimeter of a region (examples: a circle and an ellipse), measured only where the functions have real values. The area is shown as soon as "Area and length" is opened, its edges can be dragged with a finger, and it stays when the graph is moved or zoomed. "Solid of revolution" turns that region around the x axis, the y axis, y = k or x = k and gives the volume, the curved surfaces and the surface with the end faces, exact when possible, with the formula used (washers or shells) and a 3D view: y = x and y = x² from 0 to 1 give 2π/15 around the x axis and π/6 around the y axis; a region on both sides of the axis counts the overlap once (y = 1 − x² around the y axis: π/2). Under the 3D graph: ∂f/∂x and ∂f/∂y, and the volume and the surface area of the surface you have drawn, over a rectangle, a disk, or the part enclosed by two surfaces (or by a surface and z = 0), which is found by itself from where they meet: z = x² + y² and z = 4 give the disk x² + y² ≤ 4 and 8π, outlined on the floor, and several parts are given one by one (only where the surfaces have real values: a doughnut is measured on its ring), or over a region you type ("Custom": a rectangle, a disk with a centre, a ring, a sector, the region between two curves, or inequalities joined by "and", such as x²/4 + y² ≤ 1 and y ≥ 0, with the iterated integral shown; "Integral" instead of "Volume" counts the parts below as negative), shown as soon as "Volume and surface" is opened, while the solid that is measured looks like a pale gelatin in a clear skin of a deeper color (example: a sphere, 32π/3 and 16π for r = 2). Both graphs have a row of samples that are drawn with one tap. "1:1" gives every axis the same scale, so a circle or a sphere looks round; in 3D it is on by itself when the three ranges are alike, as for a sphere.
- The forms, the history and the graphs work together: 📈 in a form draws the graph of that calculation (a derivative with its tangent, the area of an integral, the lines or planes of a linear system with its solution, the rows of a matrix as points), and holding a result offers to differentiate, integrate, draw or solve it.
- Built-in examples and instructions (tap an example to try it). The lists of functions, units and constants can be searched (in Japanese too).
- User-defined variables and functions (`f(x) = x^2 + 1` defines f, and f(3) is 10), calculation history, undo for a cleared expression or a deleted history item, three text sizes, color themes (QCalc Pro), light or dark display (the phone's setting or your own choice), and a search in the settings (2.5.1). Every control is at least 48 dp to touch and has a name for TalkBack; on a large screen or in landscape the keys are beside the history.
- Export of the history as a CSV file (QCalc Pro; UTF-8 with a byte order mark, so that Excel reads it correctly)
- QCalc itself collects no personal data, and there are no ads. Only when AR measuring (2.0.0 and later) is used, Google Play Services for AR handles data under Google’s privacy policy ([privacy policy](https://hiroshitsu.github.io/qcalc/privacy.html)).
- Requirements: Android 7.0 or later on a 64-bit ARM (arm64) device

## QCalc Pro

QCalc Pro is a one-time purchase in Google Play (the one-time product `qcalc_pro`) that unlocks a precision of up to 200,000 digits, 3D graphs, the color themes, exporting the history, and the Pro features of later versions. Everything else stays free. Since 1.12.0, as the author decided, what is for learning and everyday use stays free and what is mainly for work is Pro: saving tables as CSV files, the heads of tanks (hemispherical, semi-elliptical, dished) with quick-reference tables, solids from a measured profile (volume, capacity, weight, surface), STL files for 3D printers, moving GIF pictures of the 3D graph and pictures of graphs at full resolution, and more than one calculation note with saving them as files. Later versions added to Pro: notes as a table, curves of regression other than the line, margin accounts and position sizes for stocks, your own physics formulas, practice sheets to print, RPN, CAD drawings and models, AR measuring of floors and boxes, and more than 10 lines at once in the practical IT calculations. Which feature is Pro is set in one place (`PRO_GATES` in `app/assets/app.js`), and a feature once free is never made Pro.

- The purchase is made with the Google Play Billing Library (`app/src-billing/PlayBilling.java`), and Google Play's in-app review sheet is asked for with the Play In-App Review Library (`app/src-billing/PlayReview.java`; when and how often: "In-App Review" in `app/assets/app.js`). They are built only with Gradle and `qcalc.billing=true` (see `app/build.gradle`); `build-apk.sh` and `build-aab.sh` leave them out, and such a build never asks for the review sheet.
- **A build without the library cannot sell Pro, so it locks nothing**: every feature is free, as in the versions before Pro. The test build (`.debug`) has Pro unlocked, and the Pro panel can lock it to show the app as without Pro.
- People who used QCalc before Pro began keep the Pro features for free (`Pro.java`).

## How it works

- **User interface**: an HTML/CSS/JavaScript page (`app/assets/`) shown in a WebView. It calls the Java side through a JavaScript interface named `QalcNative`.
- **Java** (`app/src/`): `MainActivity` hosts the WebView. `Engine` runs the calculation engine as a child process and gives every request a deadline; an engine that does not answer in time is killed and started again. `RatesUpdater` downloads exchange rates from the same sources the official Qalculate! uses. `StateStore` saves the history, the settings and the expression being typed in the app's private storage. `Pro` keeps the state of QCalc Pro.
- **Calculation engine** (`bridge/qalc-engine.cc` and libqalculate): a static arm64 executable built with zig. It is packaged as a native library (`libqalcengine.so`) so that Android extracts it at install time and the app can start it. The app and the engine exchange one JSON object per line over standard input and output (commands such as `calc`, `plot`, `plot3d`, `catalog` and `define_var`).

## User manual

The manual of this version, in ten languages: [on the web](https://hiroshitsu.github.io/qcalc/manual/) (also as a PDF file in each folder of [docs/manual/](docs/manual/)). It is in the app too.

## Design documents

The design document set (19th edition, for 2.0.0) is in [design/](design/), in English and in Japanese with the same content (PDF, A4). Start with the overview.

| Document | English | Japanese |
| --- | --- | --- |
| Overview | [00-overview-en.pdf](design/00-overview-en.pdf) | [00-overview.pdf](design/00-overview.pdf) (概要) |
| 1. Requirements definition | [01-requirements-en.pdf](design/01-requirements-en.pdf) | [01-requirements.pdf](design/01-requirements.pdf) (要件定義書) |
| 2. Basic design | [02-basic-design-en.pdf](design/02-basic-design-en.pdf) | [02-basic-design.pdf](design/02-basic-design.pdf) (基本設計書) |
| 3. Detailed design | [03-detailed-design-en.pdf](design/03-detailed-design-en.pdf) | [03-detailed-design.pdf](design/03-detailed-design.pdf) (詳細設計書) |
| 4. User manual (2.5.1) | [04-user-manual-en.pdf](design/04-user-manual-en.pdf) | [04-user-manual.pdf](design/04-user-manual.pdf) (操作マニュアル) |
| 5. Build and maintenance manual | [05-build-and-maintenance-en.pdf](design/05-build-and-maintenance-en.pdf) | [05-build-and-maintenance.pdf](design/05-build-and-maintenance.pdf) (ビルド・保守マニュアル) |
| 6. Test specification and results | [06-test-specification-en.pdf](design/06-test-specification-en.pdf) | [06-test-specification.pdf](design/06-test-specification.pdf) (テスト仕様書・結果) |

## Repository contents

| Path | Contents |
| --- | --- |
| `bridge/qalc-engine.cc` | A small program that calls libqalculate (it talks to the app with one JSON object per line) |
| `app/AndroidManifest.xml`, `app/src/` | The Java code of the app (WebView, starting and supervising the engine, downloading exchange rates, saving the history and settings, QCalc Pro, the language, the widget, the quick settings tile and the shortcuts (`Widget`, `QuickTile`, `Quick`, `QuickText`), and the pictures shared from the graphs (`ShareFiles`, `ShareProvider`)) |
| `app/src-billing/` | The purchase of QCalc Pro with the Google Play Billing Library, and Google Play's in-app review sheet with the Play In-App Review Library (only in Gradle builds with `qcalc.billing=true`) |
| `app/res/`, `app/res-debug/` | App name, theme and launcher icons (`res-debug` holds the name of the test build, "QCalc (debug)") |
| `app/assets/` | The user interface (HTML / CSS / JavaScript). `mathview.js` turns expressions into math notation, shown with KaTeX (`katex/`). `app.js` is put together from the parts in `page/app/` (`npm run build:app`), and `qalc-core.js` from `core/`. `licenses.js` holds the license texts of the bundled software |
| `app/jniLibs/arm64-v8a/libqalcengine.so` | The prebuilt calculation engine (an arm64 executable; `build-engine.sh` rebuilds it) |
| `third_party/` | Source archives of libqalculate, GMP, MPFR, FLINT and libxml2, which are built into the engine, and of Giac and occt-import-js ([details](third_party/README.md)) |
| `patches/` | QCalc's changes to libqalculate: special functions at a high precision with FLINT's Arb, (1.19.0) two values of units as libqalculate's main branch has them, and (2.2.1) corrections of wrong answers (integrals, derivatives and comparisons in degrees, x! differentiated, percentages as arguments, some antiderivatives, distributions, loans and dates at the ends of their range, …), (2.2.2) powers and roots of −x ([details](patches/README.md)) |
| `fetch-sources.sh` | Extracts the sources in `third_party/` into `src/` |
| `build-engine.sh` | Builds the engine statically for arm64 (with zig; the Android NDK is not needed) |
| `engine-symbols.sh` | Makes `native-debug-symbols.zip` for Google Play: the same engine with its symbols, checked to have the same code as `app/jniLibs` |
| `check-engine-libs.py` | The engine's libraries (libqalculate, GMP, MPFR, FLINT, libxml2): the versions in `third_party/` and the newest ones, as a table (a step of the check before a release) |
| `build-common.sh` | The parts shared by `build-apk.sh` and `build-aab.sh` (location of the Android SDK, Java compilation and so on) |
| `build-apk.sh` | Builds the test APK (package name `io.github.hiroshitsu.qcalc.debug`) |
| `build-aab.sh` | Builds the App Bundle (`.aab`) for Google Play and signs it with the upload key |
| `make-licenses.py` | Generates `app/assets/licenses.js` (run it after changing the version of a library) |
| `tests/refcheck/` | QCalc's answers compared with mpmath: about 700 expressions, every digit shown checked ([details](tests/refcheck/README.md)) |
| `version.properties` | The app version (read by the scripts and by Android Studio) |
| `settings.gradle`, `build.gradle`, `app/build.gradle`, `gradle.properties`, `gradle/wrapper/` | Settings for Android Studio (Gradle) |
| `keystore.properties.example` | A template for signing release builds in Android Studio |
| `icon/` | The icon: its sources (`qcalc-icon.svg` in color and `qcalc-icon-mono.svg` in one color), the script that draws them (`draw-icon-e.py`) and the script that makes the icons of every size in `app/res` (`make-icons.sh`) |
| `store/` | Texts (`listing-en.md` in English, `listing-ja.md` in Japanese) and images (`screenshots-en/`, `screenshots/`) for the Google Play store listing |
| `docs/` | The pages published with GitHub Pages (the app's home page and the privacy policy) |
| `design/` | The design document set in English and Japanese (PDF), and `design/terms-draft/`: a draft of the terms of use in seven languages, not yet checked by a lawyer and not shown in the app |

## Build environment (tested on Ubuntu 24.04)

```
sudo apt install build-essential autoconf automake libtool intltool autopoint gettext pkg-config \
  aapt zipalign apksigner git curl xz-utils qemu-user-static
pip install ziglang==0.17.1
```

The JDK is 27 (the newest; the package `openjdk-27-jdk-headless` of Ubuntu 26.10, or a JDK 27 from another vendor on older systems), and the Java code is Java 27 (2.2.1; the app still runs on Android 7.0, API 24: D8 and R8 turn it into code for that). The Android SDK platform files are also needed (they are not in this repository). Install them with the SDK Manager of Android Studio or with `sdkmanager "platforms;android-36" "platforms;android-34"`. D8, which turns the Java classes into `classes.dex`, is `r8-9.6.3.jar` from Google's Maven repository (set `R8_JAR` to it; the address and the sha256 are in `build-common.sh`; the d8 of the SDK Build-Tools may be older than Java 27). The scripts look under `$ANDROID_HOME` (or `~/Android/Sdk` when it is not set). If the files are somewhere else, set `ANDROID_JAR` (the android.jar of API 36, used to compile the Java code), `CORE_JAR` (the core-for-system-modules.jar of API 36, the Java classes of Android that javac compiles against), `AAPT2_JAR` (the android.jar of API 34, because the aapt2 of Ubuntu cannot read API 35 or later) and `D8` (the d8 of the Build-Tools).

`librsvg2-bin` and `imagemagick` are needed only to rebuild the icons (`icon/make-icons.sh`). Changing the drawing itself (`icon/draw-icon-e.py`) also needs the Python package `fonttools` and the font Inter.

## Build

The prebuilt engine is already in `app/jniLibs`, so you do not need to build the engine when you change only the user interface or the Java code.

```
./fetch-sources.sh     # extract the sources in third_party/ into src/
./build-engine.sh      # build libqalculate and the rest for arm64 and copy the engine to app/jniLibs
./build-apk.sh         # test APK: out/QCalc-<version>-debug.apk
./build-aab.sh         # for Google Play: out/QCalc-<version>.aab
```

- The test APK installs as a separate app, `io.github.hiroshitsu.qcalc.debug` ("QCalc (debug)"), so it can be used next to the Google Play version. It is signed with a test key, `signing/qcalc-debug.keystore`, which is created on the first build.
- Before publishing a new version on Google Play, always make `VERSION_CODE` in `version.properties` larger than before.

To try the engine on a PC (optional; it runs the arm64 program under emulation):

```
echo '{"id":1,"cmd":"calc","expr":"integrate(x^2 sin(x), 0, pi)"}' | QALCULATE_USER_DIR=/tmp/q qemu-aarch64-static bridge/qalc-engine
echo '{"id":2,"cmd":"plot3d","exprs":["sin(x) cos(y)"],"nx":5,"ny":5}' | QALCULATE_USER_DIR=/tmp/q qemu-aarch64-static bridge/qalc-engine
```

## Differences from libqalculate

Since QCalc 1.5.0, `fetch-sources.sh` applies one patch to libqalculate, `patches/libqalculate-5.13.2-arb.patch` ([details](patches/README.md)): at a high precision, special functions (zeta, gamma, digamma, erf, erfc, erfinv, Ei, li, Si, Ci, Shi, Chi, polylog, airy and the Bessel functions) are calculated with FLINT's Arb, which gives rigorous error bounds, instead of libqalculate's own series. The results agree with those of the official `qalc`; they come much sooner with many digits. Since 1.19.0 a second patch, `patches/libqalculate-5.13.2-units.patch`, gives two units the values libqalculate's main branch has had since 5.13.2 (the horsepower and the millimetre of mercury; to be dropped with the next release of libqalculate). Since 2.2.1 more patches correct answers that are wrong in libqalculate 5.13.2 (the list is in [patches/](patches/README.md)), so here QCalc and the official `qalc` differ: integrals, limits, derivatives, comparisons and uncertainties when the angle unit is the degree or the gradian, the derivative of x!, a percentage as an argument of a function, `rem` and `frac` below 0 in a graph, `subtract()` with an x, the digits of `betainc()`, distributions at the ends of their range, loans without interest or paid at the beginning of a period, `coupnum()`, `bmi()` without units, a month after January 31 (February 28), `ymd()`, and `rem()` and `mod()` of a multiple (`rem(pi, pi)` is 0). Special functions of large arguments (`fresnels(7)`, `zeta(2, 0.3)`, `igamma(2.5, 5000)`) have a value. `bridge/qalc-engine.cc` adds only these three things to the running engine:

- Traditional Japanese units (坪, 反, 寸, 尺, 間, 里, 合, 升, 匁, 貫)
- The matrix trace `trace()` (libqalculate has `det()` and `rk()`, but no trace)
- In libqalculate 5.13.2, after a definite integral with an infinite bound (for example `integrate(e^(−x^2), −∞, ∞)`) has been calculated, later warnings and errors (such as division by zero) are no longer shown (`qalc` behaves the same way). QCalc resets this state for every calculation, so the warnings are shown.

## Signing and Google Play

QCalc uses Play App Signing: Google manages the key that signs the app, and the developer uploads `.aab` files signed with an **upload key** to the Play Console.

- `build-aab.sh` signs with `signing/qcalc-upload.jks` (alias `upload`). The password is read from the environment variable `QCALC_UPLOAD_PASS` or from the file `signing/qcalc-upload.pass`.
- **Never publish the upload key or its password** (`signing/` is excluded in `.gitignore`). If the key is lost or leaked, you can request an upload key reset in the Play Console.
- `build-aab.sh` turns off the "uncompressed native libraries" optimization in the bundle configuration (BundleConfig). The engine is started as a program, not loaded as a library, so it must be extracted as a file at install time (`android:extractNativeLibs="true"`).

## Opening the project in Android Studio

1. In Android Studio, choose "Open" and open this folder (the one that contains `settings.gradle`). The project uses Android Gradle Plugin 9.5.3, Gradle 9.9.4, JDK 27 and compileSdk 37.
2. Connect a phone with USB debugging and run the app (▶) to install the debug build (`io.github.hiroshitsu.qcalc.debug`).
3. For Google Play, choose "Generate Signed App Bundle or APK…" in the Build menu, select Android App Bundle, and give the upload key to build the release. If you copy `keystore.properties.example` to `keystore.properties` and fill it in, release builds are signed automatically (do not publish this file either).

Notes:

- Android Studio does not build the engine; it packages `app/jniLibs/arm64-v8a/libqalcengine.so` as it is. After changing `bridge/qalc-engine.cc` or libqalculate, run `./build-engine.sh` on Linux (WSL on Windows).
- The Gradle build has been checked with the `gradle` command (9.9.4, with JDK 27): `gradle bundleRelease -Pqcalc.billing=true` makes the signed App Bundle with billing that is uploaded to Google Play. R8 shrinks it (`app/proguard-rules.pro`); to try the purchase on a phone with what R8 leaves, build the debug build with billing through R8 too: `gradle assembleDebug -Pqcalc.billing=true -Pqcalc.minifyDebug=true`. Android Studio itself has not been tried. If you use an `.aab` built with Gradle, check with `bundletool dump config --bundle=app-release.aab` that `uncompressNativeLibraries` is not enabled (there is no `"enabled": true`).
- `gradlew` is not included (Android Studio does not need it).

## License

QCalc is free software under the GNU General Public License, version 2 or later ([LICENSE](LICENSE)). libqalculate is also licensed under GPL v2 or later.

As a special exception, the copyright holder of QCalc's own code (everything in this repository that is not in `third_party/`) gives permission to link it with the Google Play Billing Library, the Play In-App Review Library (`com.google.android.play:review`), and the libraries they need, and to distribute the result, without the GPL applying to those libraries. Any other software that is GPL-licensed, such as libqalculate, is not covered by this exception; QCalc's app code does not link libqalculate, which runs as a separate program (the engine).

The engine also contains GMP (LGPL v3 or later, or GPL v2 or later), MPFR (LGPL v3 or later), FLINT (LGPL v3 or later), libxml2 (MIT), the musl libc bundled with zig (MIT), LLVM libc++ / libc++abi / libunwind (Apache License 2.0 with LLVM Exceptions) and compiler_rt (MIT). Because MPFR and FLINT are LGPL v3 or later, the engine as a whole is distributed under the terms of the GNU GPL v3 or later. The user interface shows math notation with KaTeX 0.19.5 (MIT, `app/assets/katex/`). MathLive (MIT) is used for textbook entry, MathJax 4 (Apache License 2.0) for long formulas, Giac (GNU GPL v3 or later, a program of its own) for part of the symbolic mathematics, occt-import-js with Open CASCADE Technology (LGPL v2.1) for STEP and IGES files, and Filament (Apache License 2.0) for realistic 3D and AR. The sources are in `third_party/`, and the full license texts can be read in the app under "About this app" → "Open source licenses".

The icon was made for QCalc and is different from the Qalculate! icon. The digits in it are drawn with the font Inter (SIL Open Font License).
