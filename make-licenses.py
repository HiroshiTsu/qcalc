#!/usr/bin/env python3
"""Write app/assets/licenses.js: the licenses of all software built into QCalc, shown in the app
(menu > About this app > Open source licenses; in Japanese このアプリについて > オープンソースライセンス).
The names of the licenses are in English and in Japanese (license / license_ja, titles / titles_ja).

Run it after fetch-sources.sh when a library version changes (and when the libraries of the build with billing change: PLAY). It reads the license files from
src/ (the upstream sources) and from the zig package that build-engine.sh compiles with
(musl, libc++, libc++abi, libunwind and compiler_rt are compiled into the engine from zig's copies).
"""
import json
import os
import sys
import tarfile

P = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(P, 'src')
try:
    import ziglang
    ZIG = os.path.dirname(ziglang.__file__)
except ImportError:
    sys.exit('ziglang is not installed (pip install ziglang==0.17.1)')


def read(*parts):
    with open(os.path.join(*parts), encoding='utf-8') as f:
        return f.read().replace('\r\n', '\n').strip('\n') + '\n'


# (2.0.0) occt-import-js: its license from its npm package as kept in third_party/
OCCT_TGZ = os.path.join(P, 'third_party', 'occt-import-js-0.0.23.tgz')


def from_tgz(name):
    with tarfile.open(OCCT_TGZ) as t:
        return t.extractfile('package/dist/' + name).read().decode('utf-8').replace('\r\n', '\n').strip('\n') + '\n'


# (2.1.0) Giac: its source as kept in third_party/ (git archive of github.com/geogebra/giac e6a23b06)
GIAC_TXZ = os.path.join(P, 'third_party', 'giac-geogebra-e6a23b06.tar.xz')
def from_giac(name):
    with tarfile.open(GIAC_TXZ) as t:
        return t.extractfile('giac-geogebra-e6a23b06/' + name).read().decode('utf-8').replace('\r\n', '\n').strip('\n') + '\n'
texts = {
    'gpl2': read(SRC, 'libqalculate-5.13.2', 'COPYING'),
    'gpl3': read(SRC, 'mpfr-4.2.2', 'COPYING'),
    'lgpl3': read(SRC, 'mpfr-4.2.2', 'COPYING.LESSER'),
    'libxml2': read(SRC, 'libxml2-2.15.4', 'Copyright'),
    'musl': read(ZIG, 'lib', 'libc', 'musl', 'COPYRIGHT'),
    'llvm': read(ZIG, 'lib', 'libcxx', 'LICENSE.TXT'),
    'zig': read(ZIG, 'LICENSE'),
    'katex': read(P, 'app', 'assets', 'katex', 'LICENSE'),
    # (2.1.0, feature/mathlive) MathLive, the textbook input (MIT)
    'mathlive': read(P, 'app', 'assets', 'mathlive', 'LICENSE.txt'),
    # (1.18.2) the Apache License 2.0 of the open source libraries in the version from Google Play (below), as Debian and Ubuntu
    # keep it (/usr/share/common-licenses/Apache-2.0; the text of apache.org)
    'apache2': read('/usr/share/common-licenses', 'Apache-2.0'),
    # (2.1.0, feature/ar-filament, D-026) Filament and the libraries built into its Android library, from its source (tag v1.81.2),
    # as kept in third_party/filament-1.81.2-licenses/ (README.md there)
    **{'fil_' + k: read(P, 'third_party', 'filament-1.81.2-licenses', k + '.txt')
       for k in ('robin-map', 'smol-v', 'vkmemalloc', 'zstd', 'meshoptimizer', 'mikktspace', 'spirv-headers', 'cgltf', 'jsmn', 'stb')},
    # (2.0.0) occt-import-js and Open CASCADE Technology (STEP and IGES files): the LGPL 2.1 and the Open CASCADE exception
    'lgpl21': from_tgz('license.occt-import-js.txt'),
    'occt_exception': read(P, 'third_party', 'OCCT_LGPL_EXCEPTION-7.6.1.txt'),
    # (2.1.0, feature/cas-giac) the license of tinymt32 in Giac (BSD 3-clause), from Giac's source as kept in third_party/
    'tinymt': from_giac('src/giac/headers/tinymt32_license.h'),
}
titles = {
    'gpl2': 'GNU General Public License v2',
    'gpl3': 'GNU General Public License v3',
    'lgpl3': 'GNU Lesser General Public License v3',
    'libxml2': 'libxml2 license (MIT)',
    'musl': 'musl license (MIT)',
    'llvm': 'Apache License v2.0 with LLVM Exceptions',
    'zig': 'Zig license (MIT)',
    'katex': 'KaTeX license (MIT)',
    'mathlive': 'MathLive license (MIT)',
    'apache2': 'Apache License 2.0',
    'lgpl21': 'GNU Lesser General Public License v2.1',
    'occt_exception': 'Open CASCADE exception (version 1.0) to the GNU LGPL v2.1',
    'tinymt': 'TinyMT license (BSD 3-clause)',
    'fil_robin-map': 'robin-map license (MIT)',
    'fil_smol-v': 'SMOL-V license (MIT or public domain)',
    'fil_vkmemalloc': 'Vulkan Memory Allocator license (MIT)',
    'fil_zstd': 'Zstandard license (BSD 3-clause)',
    'fil_meshoptimizer': 'meshoptimizer license (MIT)',
    'fil_mikktspace': 'MikkTSpace license (zlib)',
    'fil_spirv-headers': 'SPIRV-Headers license (MIT)',
    'fil_cgltf': 'cgltf license (MIT)',
    'fil_jsmn': 'jsmn license (MIT)',
    'fil_stb': 'stb_image license (MIT or public domain)',
}
titles_ja = {
    'libxml2': 'libxml2 のライセンス（MIT）',
    'musl': 'musl のライセンス（MIT）',
    'zig': 'Zig のライセンス（MIT）',
    'katex': 'KaTeX のライセンス（MIT）',
    'mathlive': 'MathLive のライセンス（MIT）',
    'occt_exception': 'GNU LGPL v2.1 に対する Open CASCADE の例外（第 1.0 版）',
    'tinymt': 'TinyMT のライセンス（BSD 3 条項）',
    'fil_robin-map': 'robin-map のライセンス（MIT）',
    'fil_smol-v': 'SMOL-V のライセンス（MIT またはパブリックドメイン）',
    'fil_vkmemalloc': 'Vulkan Memory Allocator のライセンス（MIT）',
    'fil_zstd': 'Zstandard のライセンス（BSD 3 条項）',
    'fil_meshoptimizer': 'meshoptimizer のライセンス（MIT）',
    'fil_mikktspace': 'MikkTSpace のライセンス（zlib）',
    'fil_spirv-headers': 'SPIRV-Headers のライセンス（MIT）',
    'fil_cgltf': 'cgltf のライセンス（MIT）',
    'fil_jsmn': 'jsmn のライセンス（MIT）',
    'fil_stb': 'stb_image のライセンス（MIT またはパブリックドメイン）',
}
components = [
    {'name': 'QCalc', 'version': '',
     'license': 'GNU GPL v2 or later', 'license_ja': 'GNU GPL v2 以降',
     'copyright': 'Copyright (C) 2026 HiroshiTsu',
     'url': 'https://github.com/HiroshiTsu/qcalc', 'texts': ['gpl2']},
    {'name': 'libqalculate', 'version': '5.13.2',
     'license': 'GNU GPL v2 or later', 'license_ja': 'GNU GPL v2 以降',
     'copyright': 'Copyright (C) 2003-2007, 2008, 2016-2024 Hanna Knutsson. Modified for QCalc (special functions with Arb)',
     'url': 'https://github.com/Qalculate/libqalculate', 'texts': ['gpl2']},
    {'name': 'GNU MP (GMP)', 'version': '6.3.0',
     'license': 'GNU LGPL v3 or later, or GNU GPL v2 or later', 'license_ja': 'GNU LGPL v3 以降、または GNU GPL v2 以降',
     'copyright': 'Copyright 1991, 1993-1997, 1999-2016, 2020, 2021 Free Software Foundation, Inc.',
     'url': 'https://gmplib.org/', 'texts': ['lgpl3', 'gpl3', 'gpl2']},
    {'name': 'GNU MPFR', 'version': '4.2.2',
     'license': 'GNU LGPL v3 or later', 'license_ja': 'GNU LGPL v3 以降',
     'copyright': 'Copyright 1999-2025 Free Software Foundation, Inc.',
     'url': 'https://www.mpfr.org/', 'texts': ['lgpl3', 'gpl3']},
    {'name': 'FLINT (with Arb)', 'version': '3.6.0',
     'license': 'GNU LGPL v3 or later', 'license_ja': 'GNU LGPL v3 以降',
     'copyright': 'Copyright (C) 2007-2026 William Hart, Fredrik Johansson and the FLINT authors',
     'url': 'https://flintlib.org/', 'texts': ['lgpl3', 'gpl3']},
    {'name': 'libxml2', 'version': '2.15.4',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス',
     'copyright': 'Copyright (C) 1998-2012 Daniel Veillard. Copyright (C) The Libxml2 Contributors.',
     'url': 'https://gitlab.gnome.org/GNOME/libxml2', 'texts': ['libxml2']},
    {'name': 'KaTeX', 'version': '0.19.1',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス',
     'copyright': 'Copyright (c) 2013-2020 Khan Academy and other contributors',
     'url': 'https://katex.org/', 'texts': ['katex']},
    # (2.1.0, feature/mathlive, PoC-1) the textbook input (a setting)
    {'name': 'MathLive', 'version': '0.111.4',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス',
     'copyright': 'Copyright (c) 2017 - present Arno Gourdol',
     'url': 'https://mathlive.io/', 'texts': ['mathlive'],
     'source': 'Used only for the textbook input (a setting). Its files in the app (mathlive/mathlive.min.js, LICENSE.txt) are those of the npm package mathlive 0.111.4, unchanged.',
     'source_ja': '教科書入力（設定）のためだけに使います。アプリの中のファイル（mathlive/mathlive.min.js、LICENSE.txt）は npm のパッケージ mathlive 0.111.4 のものそのままです。'},
    # (2.1.0, feature/math-display, PoC-2) the formulas too wide for their line drawn again in lines; only the parts for TeX and the HTML output
    {'name': 'MathJax', 'version': '4.1.3',
     'license': 'Apache License 2.0',
     'copyright': 'Copyright (c) The MathJax Consortium',
     'url': 'https://www.mathjax.org/', 'texts': ['apache2'],
     'source': 'Used only to draw a formula of an answer that is too wide for its line. Its files in the app (mathjax/: startup.js, core.js, input/tex.js and input/tex/, output/chtml.js, LICENSE) are those of the npm package mathjax 4.1.3, unchanged.',
     'source_ja': '答えの数式が幅に入らない時に描き直すためだけに使います。アプリの中のファイル（mathjax/：startup.js、core.js、input/tex.js と input/tex/、output/chtml.js、LICENSE）は npm のパッケージ mathjax 4.1.3 のものそのままです。'},
    {'name': 'MathJax New Computer Modern font', 'version': '4.1.3 (@mathjax/mathjax-newcm-font)',
     'license': 'Apache License 2.0; the New Computer Modern fonts it is made from: GUST Font License, or GNU GPL v3 with the font exception',
     'license_ja': 'Apache License 2.0。もとの New Computer Modern フォントは GUST Font License、または GNU GPL v3（フォントの例外つき）',
     'copyright': 'The MathJax Consortium; New Computer Modern: Antonis Tsolomitis',
     'url': 'https://ctan.org/pkg/newcomputermodern', 'texts': ['apache2', 'gpl3'],
     'source': 'The letters MathJax draws with (mathjax/newcm/), the files of the npm package @mathjax/mathjax-newcm-font 4.1.3, unchanged.',
     'source_ja': 'MathJax が描く文字（mathjax/newcm/）。npm のパッケージ @mathjax/mathjax-newcm-font 4.1.3 のファイルそのままです。'},
    {'name': 'musl libc', 'version': '(from Zig 0.17.1)', 'version_ja': '（Zig 0.17.1 に同梱）',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス',
     'copyright': 'Copyright © 2005-2020 Rich Felker, et al.',
     'url': 'https://musl.libc.org/', 'texts': ['musl']},
    {'name': 'LLVM libc++ / libc++abi / libunwind', 'version': '(from Zig 0.17.1)', 'version_ja': '（Zig 0.17.1 に同梱）',
     'license': 'Apache License v2.0 with LLVM Exceptions',
     'copyright': 'LLVM Project contributors',
     'url': 'https://llvm.org/', 'texts': ['llvm']},
    {'name': 'Zig compiler_rt', 'version': '0.17.1',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス',
     'copyright': 'Copyright (c) Zig contributors',
     'url': 'https://ziglang.org/', 'texts': ['zig']},
    # (2.0.0, item 32) STEP and IGES files of the CAD tool: loaded only when such a file is opened, its two files as published
    {'name': 'occt-import-js', 'version': '0.0.23',
     'license': 'GNU LGPL v2.1', 'license_ja': 'GNU LGPL v2.1',
     'copyright': 'The occt-import-js contributors (github.com/kovacsv)',
     'url': 'https://github.com/kovacsv/occt-import-js', 'texts': ['lgpl21'],
     'source': 'Used only to read STEP and IGES files. Its two files (occt/occt-import-js.js and occt-import-js.wasm in the app) are those of the npm package occt-import-js 0.0.23, unchanged, and can be replaced by another build. Its source and build files: the package, also in the repository of QCalc (third_party/occt-import-js-0.0.23.tgz), and the tag 0.0.23 at the address above. If you cannot get them, write to hiroshitsu.apps@gmail.com.',
     'source_ja': 'STEP・IGES ファイルを読むときだけ使います。アプリの 2 つのファイル（occt/occt-import-js.js と occt-import-js.wasm）は npm のパッケージ occt-import-js 0.0.23 のものそのままで、別のビルドに置き換えられます。ソースとビルドの設定：そのパッケージ（QCalc のリポジトリの third_party/occt-import-js-0.0.23.tgz にもあります）と、上のアドレスのタグ 0.0.23。入手できないときは hiroshitsu.apps@gmail.com までご連絡ください。'},
    # (2.1.0, feature/cas-giac, D-018 to D-020) the symbolic calculations: a program of its own beside the engine
    {'name': 'Giac', 'version': '(GeoGebra mirror, commit e6a23b06)', 'version_ja': '（GeoGebra の写し、コミット e6a23b06）',
     'license': 'GNU GPL v3 or later', 'license_ja': 'GNU GPL v3 以降',
     'copyright': 'Copyright (C) B. Parisse and R. De Graeve, Institut Fourier, Université Grenoble Alpes; optimization, signal processing, graph theory (C) Luka Marohnić. TinyMT (in Giac): Copyright (c) 2011 Mutsuo Saito, Makoto Matsumoto, Hiroshima University and The University of Tokyo',
     'url': 'https://www-fourier.ujf-grenoble.fr/~parisse/giac.html', 'texts': ['gpl3', 'tinymt'],
     'source': 'Giac works out what the calculation engine cannot (integrals, limits, sums and equations, eigenvalues, Laplace transforms, partial fractions); it runs as a program of its own (lib/arm64-v8a/libgiacengine.so in the app). Its source: third_party/giac-geogebra-e6a23b06.tar.xz in the repository of QCalc (git archive of commit e6a23b066e3469e3b67e7288758dad65c84531f6 of https://github.com/geogebra/giac), built with build-giac.sh and bridge/giac-engine.cc, linked with the GMP and MPFR above. If you cannot get it, write to hiroshitsu.apps@gmail.com.',
     'source_ja': 'Giac は、計算エンジンが求められないもの（積分・極限・和・方程式、固有値、ラプラス変換、部分分数）を計算します。別のプログラムとして動きます（アプリの lib/arm64-v8a/libgiacengine.so）。ソース：QCalc のリポジトリの third_party/giac-geogebra-e6a23b06.tar.xz（https://github.com/geogebra/giac のコミット e6a23b066e3469e3b67e7288758dad65c84531f6 を git archive で固めたもの）。build-giac.sh と bridge/giac-engine.cc でビルドし、上の GMP と MPFR をリンクしています。入手できないときは hiroshitsu.apps@gmail.com までご連絡ください。'},
    # (2.1.0, feature/ar-filament, D-026) Filament: the AR screen's camera picture (lib/arm64-v8a/libfilament-jni.so and its Java classes)
    {'name': 'Filament', 'version': '1.81.2',
     'license': 'Apache License 2.0',
     'copyright': 'Copyright (C) 2018 The Android Open Source Project',
     'url': 'https://github.com/google/filament', 'texts': ['apache2'],
     'source': 'Draws the picture of the camera on the AR screen, and the realistic view of a model of the 3D view with its glTF loader gltfio. From Maven Central (com.google.android.filament:filament-android:1.81.2 and gltfio-android:1.81.2), unchanged. Their libraries have these inside them (below): Abseil, Perfetto, robin-map, SMOL-V, Vulkan Memory Allocator, Zstandard, meshoptimizer, MikkTSpace and SPIRV-Headers; with gltfio also cgltf (with jsmn), stb_image, Draco and Basis Universal.',
     'source_ja': 'AR の画面でカメラの絵を描き、glTF を読む gltfio で 3D の表示のモデルのリアル表示を描きます。Maven Central のもの（com.google.android.filament:filament-android:1.81.2 と gltfio-android:1.81.2）をそのまま使っています。そのライブラリーの中には、下の Abseil、Perfetto、robin-map、SMOL-V、Vulkan Memory Allocator、Zstandard、meshoptimizer、MikkTSpace、SPIRV-Headers が入っています。gltfio にはさらに cgltf（jsmn を含む）、stb_image、Draco、Basis Universal が入っています。'},
    {'name': 'Abseil (in Filament)', 'version': '',
     'license': 'Apache License 2.0', 'copyright': 'Copyright The Abseil Authors', 'url': 'https://abseil.io/', 'texts': ['apache2']},
    {'name': 'Perfetto (in Filament)', 'version': '',
     'license': 'Apache License 2.0', 'copyright': 'Copyright (C) 2019 The Android Open Source Project', 'url': 'https://perfetto.dev/', 'texts': ['apache2']},
    {'name': 'robin-map (in Filament)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2017 Thibaut Goetghebuer-Planchon', 'url': 'https://github.com/Tessil/robin-map', 'texts': ['fil_robin-map']},
    {'name': 'SMOL-V (in Filament)', 'version': '',
     'license': 'MIT License or public domain', 'license_ja': 'MIT ライセンスまたはパブリックドメイン', 'copyright': 'Copyright (c) 2016-2018 Aras Pranckevicius', 'url': 'https://github.com/aras-p/smol-v', 'texts': ['fil_smol-v']},
    {'name': 'Vulkan Memory Allocator (in Filament)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2017-2026 Advanced Micro Devices, Inc.', 'url': 'https://github.com/GPUOpen-LibrariesAndSDKs/VulkanMemoryAllocator', 'texts': ['fil_vkmemalloc']},
    {'name': 'Zstandard (in Filament)', 'version': '',
     'license': 'BSD 3-Clause License', 'license_ja': 'BSD 3 条項ライセンス', 'copyright': 'Copyright (c) Meta Platforms, Inc. and affiliates', 'url': 'https://facebook.github.io/zstd/', 'texts': ['fil_zstd']},
    {'name': 'meshoptimizer (in Filament)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2016-2022 Arseny Kapoulkine', 'url': 'https://github.com/zeux/meshoptimizer', 'texts': ['fil_meshoptimizer']},
    {'name': 'MikkTSpace (in Filament)', 'version': '',
     'license': 'zlib License', 'license_ja': 'zlib ライセンス', 'copyright': 'Copyright (C) 2011 by Morten S. Mikkelsen', 'url': 'https://github.com/mmikk/MikkTSpace', 'texts': ['fil_mikktspace']},
    # (2.1.0, feature/filament-viewer) in gltfio's library (libgltfio-jni.so)
    {'name': 'cgltf (in Filament gltfio)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2018-2021 Johannes Kuhlmann', 'url': 'https://github.com/jkuhlmann/cgltf', 'texts': ['fil_cgltf']},
    {'name': 'jsmn (in cgltf)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2010 Serge A. Zaitsev', 'url': 'https://github.com/zserge/jsmn', 'texts': ['fil_jsmn']},
    {'name': 'stb_image (in Filament gltfio)', 'version': '',
     'license': 'MIT License or public domain', 'license_ja': 'MIT ライセンスまたはパブリックドメイン', 'copyright': 'Copyright (c) 2017 Sean Barrett', 'url': 'https://github.com/nothings/stb', 'texts': ['fil_stb']},
    {'name': 'Draco (in Filament gltfio)', 'version': '',
     'license': 'Apache License 2.0', 'copyright': 'Copyright The Draco Authors', 'url': 'https://google.github.io/draco/', 'texts': ['apache2']},
    {'name': 'Basis Universal transcoder (in Filament gltfio)', 'version': '',
     'license': 'Apache License 2.0', 'copyright': 'Copyright (C) 2019-2026 Binomial LLC', 'url': 'https://github.com/BinomialLLC/basis_universal', 'texts': ['apache2']},
    {'name': 'SPIRV-Headers (in Filament)', 'version': '',
     'license': 'MIT License', 'license_ja': 'MIT ライセンス', 'copyright': 'Copyright (c) 2015-2024 The Khronos Group Inc.', 'url': 'https://github.com/KhronosGroup/SPIRV-Headers', 'texts': ['fil_spirv-headers']},
    {'name': 'Open CASCADE Technology', 'version': '7.6.1 (in occt-import-js)', 'version_ja': '7.6.1（occt-import-js に含まれる）',
     'license': 'GNU LGPL v2.1 with the Open CASCADE exception', 'license_ja': 'GNU LGPL v2.1 と Open CASCADE の例外',
     'copyright': 'Copyright (c) Matra Datavision and OPEN CASCADE SAS',
     'url': 'https://dev.opencascade.org/', 'texts': ['lgpl21', 'occt_exception'],
     'source': 'QCalc reads STEP and IGES files with the facilities of Open CASCADE Technology. Its source: the tag V7_6_1 (commit d2abb6d844231cb8f29be6894440874a4700e4a5) of https://github.com/Open-Cascade-SAS/OCCT (also https://git.dev.opencascade.org/repos/occt.git). If you cannot get it, write to hiroshitsu.apps@gmail.com.',
     'source_ja': 'QCalc は Open CASCADE Technology の機能を使って STEP・IGES ファイルを読みます。ソース：https://github.com/Open-Cascade-SAS/OCCT のタグ V7_6_1（コミット d2abb6d844231cb8f29be6894440874a4700e4a5、https://git.dev.opencascade.org/repos/occt.git にもあります）。入手できないときは hiroshitsu.apps@gmail.com までご連絡ください。'},
]
# (1.18.2, the owner's request of 2026-12-01 10:55) the open source libraries of the version from Google Play (the build with
# billing: QCalc Pro can be bought), all under the Apache License 2.0: the AndroidX libraries that the Google Play Billing
# Library, Google Play services and androidx.fragment 1.9.1 (app/build.gradle) bring, the Kotlin standard library and the
# others they bring. They were in that version before 1.18.2 too (AndroidX 1.x, DataTransport, Firebase encoders, javax.inject)
# and were not listed. The Google Play Billing Library, the Play In-App Review Library and Google Play services themselves are not
# open source (Android Software Development Kit License, Play Core Software Development Kit Terms of Service) and are not listed.
# The versions are those of the build with billing (gradle -Pqcalc.billing=true :app:dependencies, releaseRuntimeClasspath).
# (1.18.3, the owner's requests of 2026-12-01 12:12 and 15:43) all raised to the newest stable versions (app/build.gradle,
# constraints); activity 1.13.0 brings two more AndroidX parts, navigationevent 1.0.0 and the annotations of the Compose runtime
# (runtime-annotation 1.9.0); play-services-location 21 no longer brings play-services-places-placereport (not open source either).
# (2.0.0, item 33) ARCore (com.google.ar:core 1.57.0, AR measuring: Gradle always, build-apk.sh and build-aab.sh with ARCORE_AAR) is not
# open source either (ARCore Additional Terms of Service, https://developers.google.com/ar/develop/terms) and is not listed; what it
# brings, androidx.annotation, is in the AndroidX libraries below. Google's notice about it is in the AR tool and in About this app.
PLAY = {'license': 'Apache License 2.0 (only in the version from Google Play)', 'license_ja': 'Apache License 2.0（Google Play で配る版だけに含まれます）', 'texts': ['apache2']}
components += [dict(PLAY, **c) for c in [
    {'name': 'AndroidX libraries',
     'version': 'fragment 1.9.1, activity 1.13.0, core 1.19.1, lifecycle 2.11.1, savedstate 1.5.0, collection 1.7.0, annotation 1.11.0, '
                'annotation-experimental 1.6.0, arch core 2.2.0, tracing 2.0.5, profileinstaller 1.4.1, startup 1.2.0, '
                'concurrent-futures 1.3.0, core-viewtree 1.0.0, customview 1.2.0, interpolator 1.0.0, loader 1.2.0, viewpager 1.1.0, '
                'versionedparcelable 1.2.1, navigationevent 1.0.0, Compose runtime-annotation 1.9.0',
     'copyright': 'Copyright The Android Open Source Project', 'url': 'https://developer.android.com/jetpack/androidx'},
    {'name': 'Kotlin standard library', 'version': '2.4.21',
     'copyright': 'Copyright JetBrains s.r.o. and Kotlin Programming Language contributors', 'url': 'https://kotlinlang.org/'},
    {'name': 'kotlinx.coroutines', 'version': '1.11.0',
     'copyright': 'Copyright JetBrains s.r.o. and contributors', 'url': 'https://github.com/Kotlin/kotlinx.coroutines'},
    {'name': 'kotlinx.serialization', 'version': '1.13.0',
     'copyright': 'Copyright JetBrains s.r.o. and contributors', 'url': 'https://github.com/Kotlin/kotlinx.serialization'},
    {'name': 'JetBrains Java Annotations', 'version': '23.0.0',
     'copyright': 'Copyright JetBrains s.r.o.', 'url': 'https://github.com/JetBrains/java-annotations'},
    {'name': 'JSpecify', 'version': '1.0.0',
     'copyright': 'Copyright The JSpecify Authors', 'url': 'https://jspecify.dev/'},
    {'name': 'Guava ListenableFuture', 'version': '1.0',
     'copyright': 'Copyright The Guava Authors', 'url': 'https://github.com/google/guava'},
    {'name': 'javax.inject', 'version': '1',
     'copyright': 'Copyright The JSR-330 Expert Group', 'url': 'https://github.com/javax-inject/javax-inject'},
    {'name': 'Google Android DataTransport and Firebase encoders',
     'version': 'transport-api 5.0.0, transport-runtime 5.0.0, transport-backend-cct 5.0.0, firebase-encoders 18.0.0, '
                'firebase-encoders-json 19.0.0, firebase-encoders-proto 17.0.0',
     'copyright': 'Copyright Google LLC', 'url': 'https://github.com/firebase/firebase-android-sdk'},
]]
data = {'components': components, 'titles': titles, 'titles_ja': titles_ja, 'texts': texts}
js = json.dumps(data, ensure_ascii=False, indent=1)
js = js.replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
out = os.path.join(P, 'app', 'assets', 'licenses.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// Generated by make-licenses.py: licenses of the software built into QCalc.\n')
    f.write('window.QCALC_LICENSES = ' + js + ';\n')
print(out, os.path.getsize(out), 'bytes')
