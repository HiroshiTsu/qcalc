# The licenses of Filament 1.81.2 and of the libraries built into its Android library

Copied from the source of Filament, tag v1.81.2 (commit 8ec3b42c7e7b0a7fc95918c9298052811b0cfdeb of https://github.com/google/filament),
for make-licenses.py (licenses.js). libfilament-jni.so (filament-android-1.81.2.aar, Maven Central) is built by
android/filament-android/CMakeLists.txt from Filament's own libraries (filament, backend, utils, filaflat, filabridge, ibl-lite,
geometry, bluevk) and these: abseil, perfetto, robin-map, smol-v, VulkanMemoryAllocator, zstd, meshoptimizer and mikktspace (in
geometry), SPIRV-Headers (headers).

| File | From |
|---|---|
| filament.txt | LICENSE (Apache License 2.0) |
| abseil.txt | third_party/abseil/LICENSE (Apache License 2.0) |
| robin-map.txt | third_party/robin-map/LICENSE (MIT) |
| smol-v.txt | third_party/smol-v/LICENSE (MIT or public domain) |
| vkmemalloc.txt | third_party/vkmemalloc/LICENSE.txt (MIT) |
| zstd.txt | third_party/zstd/LICENSE (BSD 3-Clause) |
| meshoptimizer.txt | third_party/meshoptimizer/LICENSE (MIT) |
| mikktspace.txt | the notice at the top of third_party/mikktspace/include/mikktspace/mikktspace.h (zlib) |
| spirv-headers.txt | third_party/spirv-headers/LICENSE (MIT) |

perfetto (third_party/perfetto/perfetto/perfetto.h, The Android Open Source Project) is under the Apache License 2.0, as its files say.
