# third_party — source archives

**English** | [日本語](#日本語)

These are the exact sources used to build the libraries inside the QCalc calculation engine (`app/jniLibs/arm64-v8a/libqalcengine.so`). They are kept in this repository as the "corresponding source" that the GNU GPL and LGPL require. `fetch-sources.sh` extracts them into `src/` (it downloads a file from its original location only when the file is missing here).

| File | Contents | Origin | License |
| --- | --- | --- | --- |
| `libqalculate-5.13.2.tar.xz` | libqalculate 5.13.2 (the calculation engine of Qalculate!) | Made with `git archive` from the tag `v5.13.2` (commit `d3672af9cf6e05a39bd4206b7b7d6b1e0d194caa`) of https://github.com/Qalculate/libqalculate | GNU GPL v2 or later |
| `gmp_6.3.0+dfsg.orig.tar.xz` | GNU MP 6.3.0 | Ubuntu archive (https://archive.ubuntu.com/ubuntu/pool/main/g/gmp/): the official release without part of the documentation | GNU LGPL v3 or later, or GNU GPL v2 or later |
| `mpfr4_4.2.2.orig.tar.xz` | GNU MPFR 4.2.2 | Ubuntu archive (https://archive.ubuntu.com/ubuntu/pool/main/m/mpfr4/): the same as the official release | GNU LGPL v3 or later |
| `libxml2_2.15.4+dfsg.orig.tar.xz` | libxml2 2.15.4 | Ubuntu archive (https://archive.ubuntu.com/ubuntu/pool/main/libx/libxml2/) | MIT |
| `flint-3.6.0.tar.gz` | FLINT 3.6.0 (with Arb, used for special functions at a high precision) | The release tarball of https://github.com/flintlib/flint (https://github.com/flintlib/flint/releases/tag/v3.6.0) | GNU LGPL v3 or later |

`SHA256SUMS` holds the checksum of every archive here. `check.sh` checks them and that none is missing from the list; `fetch-sources.sh` runs it before it unpacks anything (2.3.1: until then the archive of libqalculate was not on the list).

### Giac (2.1.0: the symbolic calculations)

Not part of the engine either: a program of its own beside it, `app/jniLibs/arm64-v8a/libgiacengine.so` (Giac with `bridge/giac-engine.cc`, made by `build-giac.sh`; the app runs it as a separate process, as the engine). It is linked statically with the same GMP and MPFR as the engine.

| File | Contents | Origin | License |
| --- | --- | --- | --- |
| `giac-geogebra-e6a23b06.tar.xz` | Giac: `src/giac` (its C++ source, headers, the bison and flex sources) and the README of the repository | Made with `git archive` from the commit `e6a23b066e3469e3b67e7288758dad65c84531f6` of https://github.com/geogebra/giac (GeoGebra's mirror of Giac, https://www-fourier.ujf-grenoble.fr/~parisse/giac.html) | GNU GPL v3 or later (the headers of the source files); `tinymt32` BSD 3-clause (`headers/tinymt32_license.h`) |

(`giac-geogebra-0e1782df.tar.xz` is the source of the Giac in QCalc 2.1.0 to 2.2.0; 2.2.1 uses `e6a23b06`.)

`build-giac.sh` compiles the files of `src/giac/cpp` it lists (not `k_csdk.c`, under the AGPL) with zig 0.17.1 for aarch64-linux-musl.

### occt-import-js (2.0.0: STEP and IGES files of the CAD tool)

Not part of the engine: the CAD tool loads it only when a STEP or IGES file is opened. `app/assets/occt/occt-import-js.js` and `app/assets/occt/occt-import-js.wasm` are the two files of `dist/` of the npm package, unchanged (a user may replace them with another build of the same interface).

| File | Contents | Origin | License |
| --- | --- | --- | --- |
| `occt-import-js-0.0.23.tgz` | occt-import-js 0.0.23: its JavaScript and C++ source, its build files (`CMakeLists.txt`) and the built files of `dist/` | The npm registry (https://registry.npmjs.org/occt-import-js/-/occt-import-js-0.0.23.tgz, integrity `sha512-RFfYQXYFX5C1mB1Aywm0ShcUKzXOr/VzTnlzhBSDJOR6YCAPt1HYCzeXWg1vwwjn/cUxwqRNhhtf1dlewoZYCQ==`); the tag `0.0.23` (commit `c2148e54b456b571238d35cac037d304053d64b2`) of https://github.com/kovacsv/occt-import-js | GNU LGPL v2.1 |
| `OCCT_LGPL_EXCEPTION-7.6.1.txt` | The Open CASCADE exception to the LGPL, from Open CASCADE Technology 7.6.1 | https://github.com/Open-Cascade-SAS/OCCT, tag `V7_6_1` | — |

occt-import-js 0.0.23 is built from Open CASCADE Technology 7.6.1: its submodule `occt` is the commit `d2abb6d844231cb8f29be6894440874a4700e4a5` (the tag `V7_6_1`) of https://git.dev.opencascade.org/repos/occt.git, also at https://github.com/Open-Cascade-SAS/OCCT (GNU LGPL v2.1 with the Open CASCADE exception). Its source is not kept here (it is large); it is published there.

### The exchange rates that come with the app

Data, not a library: `app/assets/rates/`, written by `make-rates.py` from the npm package `@fawazahmed0/currency-api` (https://github.com/fawazahmed0/exchange-api, CC0 1.0; the version and its checksum are in `app/assets/rates/source.txt`). They are made new for each release; the app puts them beside the engine when it has older ones.

QCalc changes two files of libqalculate (`Number.cc` and `Number.h`: special functions at a high precision are calculated with FLINT's Arb). The change is `patches/libqalculate-5.13.2-arb.patch`, which `fetch-sources.sh` applies after unpacking. The other patches there (two values of units, and the corrections of 2.2.1 in twenty source files, `data/functions.xml.in` and `data/units.xml.in`) are applied the same way; see `patches/README.md`.

`build-engine.sh` links the engine statically with zig 0.17.1 (`pip install ziglang==0.17.1`). The musl libc (MIT), LLVM libc++ / libc++abi / libunwind (Apache License 2.0 with LLVM Exceptions) and compiler_rt (MIT) bundled with zig are linked in as well; their sources are part of the zig distribution.

The full text of every license can also be read in the app under "このアプリについて" (About this app) → "オープンソースライセンス" (Open source licenses). `make-licenses.py` generates `app/assets/licenses.js` for that screen.

## 日本語

QCalc の計算エンジン（`app/jniLibs/arm64-v8a/libqalcengine.so`）に組み込んでいるライブラリの、ビルドに使ったソースそのものです。GNU GPL・LGPL が求める「対応するソースコード」として、このリポジトリに入れています。`fetch-sources.sh` はここから `src/` に展開します（ないファイルだけ元の場所からダウンロードします）。

| ファイル | 内容 | 入手元 | ライセンス |
| --- | --- | --- | --- |
| `libqalculate-5.13.2.tar.xz` | libqalculate 5.13.2（Qalculate! の計算エンジン） | https://github.com/Qalculate/libqalculate のタグ `v5.13.2`（コミット `d3672af9cf6e05a39bd4206b7b7d6b1e0d194caa`）を `git archive` で固めたもの | GNU GPL v2 以降 |
| `gmp_6.3.0+dfsg.orig.tar.xz` | GNU MP 6.3.0 | Ubuntu の配布物（https://archive.ubuntu.com/ubuntu/pool/main/g/gmp/）。文書の一部を除いた公式版 | GNU LGPL v3 以降 または GNU GPL v2 以降 |
| `mpfr4_4.2.2.orig.tar.xz` | GNU MPFR 4.2.2 | Ubuntu の配布物（https://archive.ubuntu.com/ubuntu/pool/main/m/mpfr4/）。公式版と同じ | GNU LGPL v3 以降 |
| `libxml2_2.15.4+dfsg.orig.tar.xz` | libxml2 2.15.4 | Ubuntu の配布物（https://archive.ubuntu.com/ubuntu/pool/main/libx/libxml2/） | MIT |
| `flint-3.6.0.tar.gz` | FLINT 3.6.0（Arb を含む。高い精度の特殊関数に使用） | https://github.com/flintlib/flint のリリース版（https://github.com/flintlib/flint/releases/tag/v3.6.0） | GNU LGPL v3 以降 |

`SHA256SUMS` は、ここにある固めたファイル全部のチェックサムです。`check.sh` が、中身と、一覧に抜けがないことを確かめます。`fetch-sources.sh` は、展開する前に必ずこれを流します（2.3.1 から。それまで libqalculate のファイルが一覧にありませんでした）。

### Giac（2.1.0：記号計算）

これもエンジンの一部ではなく、別のプログラム `app/jniLibs/arm64-v8a/libgiacengine.so`（Giac と `bridge/giac-engine.cc`、`build-giac.sh` で作る。エンジンと同じく別のプロセスで動かす）です。エンジンと同じ GMP と MPFR を静的にリンクしています。

| ファイル | 内容 | 入手元 | ライセンス |
| --- | --- | --- | --- |
| `giac-geogebra-e6a23b06.tar.xz` | Giac：`src/giac`（C++ のソース、ヘッダー、bison と flex のソース）と、リポジトリの README | https://github.com/geogebra/giac（GeoGebra による Giac の写し。元は https://www-fourier.ujf-grenoble.fr/~parisse/giac.html）のコミット `e6a23b066e3469e3b67e7288758dad65c84531f6` を `git archive` で固めたもの | GNU GPL v3 以降（ソースの見出し）。`tinymt32` は BSD 3 条項（`headers/tinymt32_license.h`） |

（`giac-geogebra-0e1782df.tar.xz` は、QCalc 2.1.0〜2.2.0 の Giac のソースです。2.2.1 は `e6a23b06` を使います。）

`build-giac.sh` は、`src/giac/cpp` のうち一覧にあるファイル（AGPL の `k_csdk.c` は入れない）を zig 0.17.1 で aarch64-linux-musl 向けにコンパイルします。

### occt-import-js（2.0.0：CAD の道具の STEP・IGES ファイル）

計算エンジンには含まれません。CAD の道具が、STEP・IGES のファイルを開いたときだけ読み込みます。`app/assets/occt/occt-import-js.js` と `app/assets/occt/occt-import-js.wasm` は、npm のパッケージの `dist/` の 2 つのファイルそのままです（同じ使い方の別のビルドに置き換えられます）。

| ファイル | 内容 | 入手元 | ライセンス |
| --- | --- | --- | --- |
| `occt-import-js-0.0.23.tgz` | occt-import-js 0.0.23：JavaScript と C++ のソース、ビルドの設定（`CMakeLists.txt`）、`dist/` のビルド済みファイル | npm のレジストリ（https://registry.npmjs.org/occt-import-js/-/occt-import-js-0.0.23.tgz、integrity `sha512-RFfYQXYFX5C1mB1Aywm0ShcUKzXOr/VzTnlzhBSDJOR6YCAPt1HYCzeXWg1vwwjn/cUxwqRNhhtf1dlewoZYCQ==`）。https://github.com/kovacsv/occt-import-js のタグ `0.0.23`（コミット `c2148e54b456b571238d35cac037d304053d64b2`） | GNU LGPL v2.1 |
| `OCCT_LGPL_EXCEPTION-7.6.1.txt` | LGPL に対する Open CASCADE の例外（Open CASCADE Technology 7.6.1 から） | https://github.com/Open-Cascade-SAS/OCCT のタグ `V7_6_1` | — |

occt-import-js 0.0.23 は Open CASCADE Technology 7.6.1 から作られています。サブモジュール `occt` は https://git.dev.opencascade.org/repos/occt.git のコミット `d2abb6d844231cb8f29be6894440874a4700e4a5`（タグ `V7_6_1`）で、https://github.com/Open-Cascade-SAS/OCCT にもあります（GNU LGPL v2.1 と Open CASCADE の例外）。そのソースは大きいのでここには置かず、そちらで公開されています。

QCalc は libqalculate の 2 つのファイル（`Number.cc` と `Number.h`）を変更しています（高い精度の特殊関数を FLINT の Arb で計算する）。変更内容は `patches/libqalculate-5.13.2-arb.patch` で、`fetch-sources.sh` が展開のあとに当てます。ほかのパッチ（単位の値 2 つと、2.2.1 の直し：ソース 20 と `data/functions.xml.in`、`data/units.xml.in`）も同じように当てます。詳しくは `patches/README.md` を見てください。

エンジンは `build-engine.sh` で、zig 0.17.1（`pip install ziglang==0.17.1`）を使って静的リンクしています。zig に同梱の musl libc（MIT）、LLVM libc++ / libc++abi / libunwind（Apache License 2.0 with LLVM Exceptions）、compiler_rt（MIT）も一緒に組み込まれます。これらのソースは zig の配布物に含まれています。

各ライセンスの全文は、アプリの「このアプリについて」→「オープンソースライセンス」でも読めます（`make-licenses.py` が `app/assets/licenses.js` を作ります）。
