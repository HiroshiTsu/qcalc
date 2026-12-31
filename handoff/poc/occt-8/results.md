# 7.6.1（今の物）と 8.0.2 の比べ：compare.cjs の出力

old＝app/assets/occt（occt-import-js 0.0.23、Open CASCADE 7.6.1、配布元のスクリプトでは emscripten 3.1.69）。new＝build.sh の物（Open CASCADE 8.0.2、emscripten 3.1.6）。STEP・IGES は occt-import-js の test/testfiles と、QCalc の試験が作る物。

| | old | new | |
|---|---|---|---|
| js | 96871 | 112205 | 15.8 % |
| wasm | 7604031 | 7794417 | 2.5 % |
| js, gzip | 26835 | 30287 | 12.9 % |
| wasm, gzip | 3110912 | 3235428 | 4.0 % |
| load, ms | 30.37 | 32.94 | 8.5 % |
| memory when loaded | 29.95 MB | 33.55 MB | |
| all files, read the first time, ms (sum of the medians) | 18152 | 19609 | 8.0 % |
| all files, read again, ms (sum of the medians) | 8342 | 9410 | 12.8 % |
| largest memory | 29.95 MB | 33.55 MB | |

64 files, 20 with a difference; the same points and triangles to the last bit: 19

| file | faces | triangles | volume | surface | holes ⌀ | ms | difference |
|---|---|---|---|---|---|---|---|
| faces.igs | 8 | 552 | 46745.24131 | 14749.16672 | 10, 10 | 101 → 115 | none |
| faces2.igs | 8 | 552 | -15582.17981 | 14749.16672 | 10, 10 | 99 → 116 | none |
| faces3.igs | 8 | 556 | -158233.1709 | 105497.165 | 8, 12.7 | 111 → 114 | none |
| inch.step | 7 | 220 | 3.902073393 | 22.39319513 | 0.5 | 158 → 188 | none |
| shaft.step | 5 | 496 | 34505.28541 | 6436.350564 | — | 134 → 118 | none |
| sphere.step | 2 | 6280 | 33432.62343 | 5020.22887 | — | 169 → 203 | none |
| plate.step | 8 | 428 | 46746.53944 | 14748.97185 | 10, 10 | 168 → 177 | none |
| cone.step | 3 | 1512 → 902 | 1829.543108 → 1829.690949 | 918.9094066 → 918.9133736 | — | 125 → 123 | tris 1512 → 902; volume of the triangles 1829.543108 → 1829.690949; surface of the triangles 918.9094066 → 918.9133736; the app: volume 1829.543108 → 1829.690949; the app: surface 918.9094066 → 918.9133736 |
| cax-if/as1-oc-214/as1-oc-214.stp | 160 | 8328 | 764487.4696 | 141071.226 | 10, 10, 10, 10, 10, 10, 10, 10 | 690 → 649 | none |
| cax-if/as1-oc-214.stp | 160 | 8328 | 764487.4696 | 141071.226 | 10, 10, 10, 10, 10, 10, 10, 10 | 693 → 744 | none |
| cax-if/as1-tu-203.stp | 160 | 8608 | 764495.487 | 141071.6253 | 10, 10, 10, 10, 10, 10, 10, 10 | 567 → 598 | none |
| cax-if/as1_pe_203.stp | 160 | 7488 | 765886.1989 | 141634.8263 | 10, 10, 10, 10, 10, 10, 10, 10 | 472 → 488 | the app: edges 471 → 465 |
| cax-if/dm1-id-214.stp | 48 | 2984 | 6.660627358 | 49.34981177 | 0.3937, 0.3937, 0.3937, 0.3937, 0.3937, 0.3937, 0.3937 | 379 → 391 | none |
| cax-if/dm1-oc-214.stp | 61 | 3244 | 108443.4278 | 31556.27064 | 10, 10, 10, 10, 10, 10, 10 | 530 → 541 | none |
| cax-if/dm1-pe-214.stp | 61 | 2776 | 109144.1923 | 31838.17362 | 10, 10, 10, 10, 10, 10, 10 | 341 → 409 | none |
| cax-if/io1-cm-214.stp | 29 | 5540 → 5604 | 78181.94537 → 78182.02059 | 21128.60791 → 21128.66605 | 7, 7, 7, 7, 7, 7, 36 | 346 → 392 | tris 5540 → 5604; volume of the triangles 78181.94537 → 78182.02059; surface of the triangles 21128.60791 → 21128.66605; the app: volume 78181.94537 → 78182.02059; the app: surface 21128.60791 → 21128.66605 |
| cax-if/io1-tu-203.stp | 29 | 2916 | 78130.16367 | 21096.87626 | 7, 7, 7, 7, 7, 7, 36 | 484 → 550 | none |
| cax-if/s1-c5-214/FOOT.stp | 0 | 0 | 0 | 0 | — | 80 → 56 | none, to the last bit |
| cax-if/s1-c5-214/FOOT_BACK_000.stp | 13 | 5122 → 5178 | 0.1464554882 → 0.1464613156 | 7.447775103 → 7.447828681 | 0.70866 | 282 → 351 | tris 5122 → 5178; volume of the triangles 0.1464554882 → 0.1464613156; surface of the triangles 7.447775103 → 7.447828681; the app: volume 0.1464554883 → 0.1464613157; the app: surface 7.447775103 → 7.447828681 |
| cax-if/s1-c5-214/FOOT_FRONT_000.stp | 13 | 5122 → 5178 | 0.1464554882 → 0.1464613156 | 7.447775103 → 7.447828681 | 0.70866 | 285 → 351 | tris 5122 → 5178; volume of the triangles 0.1464554882 → 0.1464613156; surface of the triangles 7.447775103 → 7.447828681; the app: volume 0.1464554882 → 0.1464613157; the app: surface 7.447775103 → 7.447828681 |
| cax-if/s1-c5-214/HEAD.stp | 0 | 0 | 0 | 0 | — | 68 → 57 | none, to the last bit |
| cax-if/s1-c5-214/HEAD_BACK.stp | 12 | 8274 → 8340 | 53.61389315 → 53.61417391 | 110.3391281 → 110.3401434 | — | 400 → 407 | tris 8274 → 8340; volume of the triangles 53.61389315 → 53.61417391; surface of the triangles 110.3391281 → 110.3401434; the app: volume 53.61389314 → 53.6141739; the app: surface 110.3391282 → 110.3401435 |
| cax-if/s1-c5-214/HEAD_FRONT.stp | 5 | 7814 → 7922 | 1.35595404 → 1.355748357 | 69.47140066 → 69.47282765 | — | 288 → 355 | tris 7814 → 7922; volume of the triangles 1.35595404 → 1.355748357; surface of the triangles 69.47140066 → 69.47282765; the app: volume 1.355954086 → 1.355748404; the app: surface 69.47140051 → 69.4728275 |
| cax-if/s1-c5-214/MAINBODY.stp | 0 | 0 | 0 | 0 | — | 87 → 57 | none, to the last bit |
| cax-if/s1-c5-214/MAINBODY_BACK.stp | 31 | 13232 → 10744 | 4.432912324 → 4.45687557 | 211.7606926 → 211.7480569 | 1.4960628, 5.2756, 5.66929 | 661 → 587 | tris 13232 → 10744; volume of the triangles 4.432912324 → 4.45687557; surface of the triangles 211.7606926 → 211.7480569; the app: volume 4.432912327 → 4.456875573; the app: surface 211.7606926 → 211.7480569 |
| cax-if/s1-c5-214/MAINBODY_FRONT.stp | 22 | 12114 → 9636 | 4.228983083 → 4.252755675 | 208.6874437 → 208.6750725 | 1.4960628, 5.66929 | 531 → 578 | tris 12114 → 9636; volume of the triangles 4.228983083 → 4.252755675; surface of the triangles 208.6874437 → 208.6750725; the app: volume 4.228983082 → 4.252755675; the app: surface 208.6874437 → 208.6750725 |
| cax-if/s1-c5-214/TAIL.stp | 0 | 0 | 0 | 0 | — | 75 → 53 | none, to the last bit |
| cax-if/s1-c5-214/TAIL_MIDDLE_PART.stp | 20 | 316 | 1.077545964 | 13.61353289 | — | 232 → 273 | none |
| cax-if/s1-c5-214/TAIL_TURBINE.stp | 20 | 390 | 5.026221808 | 35.70309934 | — | 265 → 302 | none |
| cax-if/s1-c5-214/s1-c5-214.stp | 0 | 0 | 0 | 0 | — | 81 → 80 | none, to the last bit |
| cax-if/s1-tu-203/footback.stp | 9 | 9284 → 9792 | 2355.980015 → 2355.928543 | 4775.969608 → 4775.907156 | 18 | 431 → 571 | tris 9284 → 9792; volume of the triangles 2355.980015 → 2355.928543; surface of the triangles 4775.969608 → 4775.907156; the app: volume 2355.980015 → 2355.928544; the app: surface 4775.969609 → 4775.907156 |
| cax-if/s1-tu-203/footfront.stp | 13 | 14974 → 15626 | 2404.012334 → 2403.544636 | 4805.921954 → 4805.903235 | 18 | 526 → 655 | tris 14974 → 15626; volume of the triangles 2404.012334 → 2403.544636; surface of the triangles 4805.921954 → 4805.903235; the app: volume 2404.012333 → 2403.544635; the app: surface 4805.921954 → 4805.903235 |
| cax-if/s1-tu-203/headback.stp | 12 | 15190 → 14254 | 23111.91634 → 23062.24432 | 46506.0872 → 46506.14716 | 34 | 552 → 619 | tris 15190 → 14254; volume of the triangles 23111.91634 → 23062.24432; surface of the triangles 46506.0872 → 46506.14716; the app: volume 23111.91635 → 23062.24433; the app: surface 46506.0872 → 46506.14716 |
| cax-if/s1-tu-203/headfront.stp | 5 | 15176 → 14382 | 22165.69349 → 22224.27047 | 44839.86424 → 44838.4188 | — | 552 → 645 | tris 15176 → 14382; volume of the triangles 22165.69349 → 22224.27047; surface of the triangles 44839.86424 → 44838.4188; the app: volume 22165.69349 → 22224.27047; the app: surface 44839.86424 → 44838.4188 |
| cax-if/s1-tu-203/mainbodyback.stp | 20 | 10906 → 12000 | 69451.74428 → 69359.02707 | 134637.9464 → 134638.6163 | 38, 144 | 567 → 680 | tris 10906 → 12000; volume of the triangles 69451.74428 → 69359.02707; surface of the triangles 134637.9464 → 134638.6163; the app: volume 69451.7452 → 69359.02804; the app: surface 134637.9464 → 134638.6163 |
| cax-if/s1-tu-203/mainbodyfront.stp | 37 | 12984 → 13264 | 70400.02006 → 70385.83475 | 136667.7366 → 136665.3691 | 38, 134, 144 | 692 → 785 | tris 12984 → 13264; volume of the triangles 70400.02006 → 70385.83475; surface of the triangles 136667.7366 → 136665.3691; the app: volume 70400.02009 → 70385.83478; the app: surface 136667.7366 → 136665.3691 |
| cax-if/s1-tu-203/s1-tu-203.stp | 0 | 0 | 0 | 0 | — | 137 → 114 | none, to the last bit |
| cax-if/s1-tu-203/tailmiddlepart.stp | 20 | 320 | 17928.46802 | 8977.298357 | — | 288 → 348 | none |
| cax-if/s1-tu-203/tailturbine.stp | 21 | 4610 → 4526 | 302319.9137 → 302330.1132 | 35832.9859 → 35832.85311 | — | 571 → 534 | tris 4610 → 4526; volume of the triangles 302319.9137 → 302330.1132; surface of the triangles 35832.9859 → 35832.85311; the app: volume 302319.9136 → 302330.1132; the app: surface 35832.98591 → 35832.85311 |
| cax-if/s1_pe_214/foot_asm.stp | 0 | 0 | 0 | 0 | — | 83 → 79 | none, to the last bit |
| cax-if/s1_pe_214/foot_back_prt.stp | 9 | 5108 | 2.356141228 | 47.75152018 | 1.8 | 277 → 314 | none |
| cax-if/s1_pe_214/foot_front_prt.stp | 13 | 5112 | 2.403641999 | 48.04990278 | 1.8 | 300 → 349 | none |
| cax-if/s1_pe_214/head_asm.stp | 0 | 0 | 0 | 0 | — | 89 → 78 | none, to the last bit |
| cax-if/s1_pe_214/head_back_prt.stp | 12 | 7984 | 22.75899917 | 458.7992432 | 3.4 | 316 → 355 | none |
| cax-if/s1_pe_214/head_front_prt.stp | 5 | 7832 | 22.20620089 | 448.1900969 | — | 254 → 336 | none |
| cax-if/s1_pe_214/main_body_back_prt.stp | 20 | 12468 → 12656 | 69.02020796 → 69.05054501 | 1346.124196 → 1346.135158 | 3.8, 14.4 | 508 → 568 | tris 12468 → 12656; volume of the triangles 69.02020796 → 69.05054501; surface of the triangles 1346.124196 → 1346.135158; the app: volume 69.02020812 → 69.0505451; the app: surface 1346.124197 → 1346.135158 |
| cax-if/s1_pe_214/main_body_front_prt.stp | 29 | 13390 → 13928 | 70.2077846 → 70.26272908 | 1365.848374 → 1365.871011 | 3.8, 13.4, 14.4 | 493 → 560 | tris 13390 → 13928; volume of the triangles 70.2077846 → 70.26272908; surface of the triangles 1365.848374 → 1365.871011; the app: volume 70.20778459 → 70.26272907; the app: surface 1365.848374 → 1365.871011 |
| cax-if/s1_pe_214/mainbody_asm.stp | 0 | 0 | 0 | 0 | — | 90 → 73 | none, to the last bit |
| cax-if/s1_pe_214/s1_pe_214.stp | 0 | 0 | 0 | 0 | — | 89 → 93 | none, to the last bit |
| cax-if/s1_pe_214/tail_asm.stp | 0 | 0 | 0 | 0 | — | 106 → 72 | none, to the last bit |
| cax-if/s1_pe_214/tail_middle_part_prt.stp | 23 | 552 | 10.6714283 | 98.58016656 | 3.3 | 240 → 272 | none |
| cax-if/s1_pe_214/tail_turbine_prt.stp | 20 | 328 | 296.2410549 | 351.800941 | — | 260 → 315 | none |
| cax-if/sg1-c5-214.stp | 16 | 2392 → 1720 | 355132.5486 → 355158.2402 | 46573.54778 → 46573.72365 | 20.9982338 | 251 → 227 | tris 2392 → 1720; volume of the triangles 355132.5486 → 355158.2402; surface of the triangles 46573.54778 → 46573.72365; the app: volume 355132.5486 → 355158.2402; the app: surface 46573.54778 → 46573.72365 |
| conical-surface/conical-surface.step | 5 | 1472 → 1118 | 0.153673948 → 0.1536622422 | 2.664636803 → 2.664641398 | 0.433070866 | 208 → 184 | tris 1472 → 1118; volume of the triangles 0.153673948 → 0.1536622422; surface of the triangles 2.664636803 → 2.664641398; the app: volume 0.1536739479 → 0.1536622421; the app: surface 2.664636803 → 2.664641398 |
| cube-10x10mm/Cube 10x10.igs | 6 | 12 | 1000 | 600 | — | 81 → 100 | none, to the last bit |
| cube-10x10mm/Cube 10x10.stp | 6 | 12 | 1000 | 600 | — | 144 → 129 | none, to the last bit |
| cube-fcstd/cube.step | 6 | 12 | 1000 | 600 | — | 138 → 126 | none, to the last bit |
| cube-fcstd/cube2.step | 6 | 12 | 1000 | 600 | — | 148 → 132 | none, to the last bit |
| cube-fcstd/cube3.step | 6 | 12 | 1000 | 600 | — | 145 → 167 | none, to the last bit |
| cube-units/cube-in.step | 6 | 12 | 61023.74409 | 9300.0186 | — | 128 → 131 | none, to the last bit |
| cube-units/cube-m.step | 6 | 12 | 1 | 6 | — | 166 → 147 | none, to the last bit |
| cube-units/cube-mm.step | 6 | 12 | 1000000000 | 6000000 | — | 156 → 119 | none, to the last bit |
| rounded-cube/rounded-cube.step | 7 | 92 | 946.1477393 | 567.7491794 | — | 143 → 164 | none |
| simple-basic-cube/cube.stp | 6 | 12 | 27000000 | 540000 | — | 122 → 148 | none |

| other triangles: off from a mesh 30 times as fine | volume, old | volume, new | surface, old | surface, new | the two fine ones apart (volume, surface) |
|---|---|---|---|---|---|
| cone.step | 0.16 % | 0.15 % | 0.068 % | 0.068 % | 0.00014 %, 0.0000079 % |
| cax-if/io1-cm-214.stp | 0.065 % | 0.065 % | 0.040 % | 0.040 % | 2.6e-8 %, 4.7e-8 % |
| cax-if/s1-c5-214/FOOT_BACK_000.stp | 0.15 % | 0.15 % | 0.063 % | 0.062 % | 0.0000018 %, 0.0000081 % |
| cax-if/s1-c5-214/FOOT_FRONT_000.stp | 0.15 % | 0.15 % | 0.063 % | 0.062 % | 0.0000018 %, 0.0000081 % |
| cax-if/s1-c5-214/HEAD_BACK.stp | 0.27 % | 0.27 % | 0.14 % | 0.14 % | 0.0000064 %, 0.0000051 % |
| cax-if/s1-c5-214/HEAD_FRONT.stp | 0.11 % | 0.12 % | 0.097 % | 0.095 % | 0.000038 %, 0.000010 % |
| cax-if/s1-c5-214/MAINBODY_BACK.stp | 0.24 % | 0.30 % | 0.049 % | 0.055 % | 0.0080 %, 0.00033 % |
| cax-if/s1-c5-214/MAINBODY_FRONT.stp | 0.29 % | 0.27 % | 0.048 % | 0.054 % | 0.0083 %, 0.00034 % |
| cax-if/s1-tu-203/footback.stp | 0.096 % | 0.098 % | 0.049 % | 0.050 % | 0.00035 %, 0.000039 % |
| cax-if/s1-tu-203/footfront.stp | 0.016 % | 0.0034 % | 0.045 % | 0.045 % | 0.00023 %, 0.000085 % |
| cax-if/s1-tu-203/headback.stp | 0.091 % | 0.12 % | 0.059 % | 0.059 % | 0.061 %, 0.00056 % |
| cax-if/s1-tu-203/headfront.stp | 0.31 % | 0.045 % | 0.054 % | 0.057 % | 0.053 %, 0.00080 % |
| cax-if/s1-tu-203/mainbodyback.stp | 0.087 % | 0.22 % | 0.049 % | 0.049 % | 0.012 %, 0.00017 % |
| cax-if/s1-tu-203/mainbodyfront.stp | 0.12 % | 0.10 % | 0.049 % | 0.051 % | 0.0088 %, 0.00020 % |
| cax-if/s1-tu-203/tailturbine.stp | 0.091 % | 0.087 % | 0.054 % | 0.055 % | 0.000068 %, 0.0000054 % |
| cax-if/s1_pe_214/main_body_back_prt.stp | 0.038 % | 0.082 % | 0.050 % | 0.049 % | 0.00025 %, 0.000012 % |
| cax-if/s1_pe_214/main_body_front_prt.stp | 0.021 % | 0.057 % | 0.049 % | 0.047 % | 0.00024 %, 0.000013 % |
| cax-if/sg1-c5-214.stp | 0.20 % | 0.19 % | 0.071 % | 0.071 % | 0.00013 %, 0.0000072 % |
| conical-surface/conical-surface.step | 0.024 % | 0.032 % | 0.040 % | 0.040 % | 0.00013 %, 0.0000030 % |

volume: the new one nearer in 11 of 19; the largest error 0.31 % → 0.30 %, the mean 0.13 % → 0.13 %

surface: the new one nearer in 12 of 19; the largest error 0.14 % → 0.14 %, the mean 0.060 % → 0.060 %

| broken file | old | new | ms |
|---|---|---|---|
| empty.step | refused | the same | 17 → 15 |
| empty.igs | refused | the same | 13 → 15 |
| nothing.step | refused | the same | 17 → 19 |
| text.step | refused | the same | 14 → 17 |
| text.igs | refused | the same | 14 → 19 |
| cut.step | refused | the same | 24 → 24 |
| cut.igs | refused | the same | 26 → 25 |
| no-shell.step | read, the app says no-triangles | the same | 83 → 92 |
| no-face.step | read: 6 faces, 118 triangles | the same | 130 → 118 |
| no-points.step | read, the app says no-triangles | the same | 85 → 67 |
| nan.step | threw RangeError | the same | 120 → 82 |
| itself.step | read: 7 faces, 220 triangles | the same | 138 → 160 |
| spoilt-1.step | read: 7 faces, 9 triangles | the same | 133 → 136 |
| spoilt-1.igs | read: 7 faces, 44767 triangles | read: 7 faces, 44863 triangles | 839 → 1463 |
| spoilt-2.step | threw RuntimeError | read, the app says no-triangles | 96 → 75 |
| spoilt-2.igs | read: 8 faces, 499 triangles | the same | 88 → 103 |
| spoilt-3.step | threw RuntimeError | read: 6 faces, 10 triangles | 63 → 121 |
| spoilt-3.igs | read: 3 faces, 112 triangles | the same | 61 → 71 |
| spoilt-4.step | refused | the same | 61 → 65 |
| spoilt-4.igs | read: 6 faces, 749 triangles | the same | 79 → 115 |
| spoilt-5.step | refused | the same | 69 → 52 |
| spoilt-5.igs | read: 1 faces, 2 triangles | refused | 42 → 28 |
| spoilt-6.step | threw RuntimeError | read, the app says no-triangles | 72 → 75 |
| spoilt-6.igs | read: 1 faces, 2 triangles | the same | 44 → 49 |
| spoilt-7.step | refused | the same | 51 → 50 |
| spoilt-7.igs | read: 3 faces, 566 triangles | read: 3 faces, 564 triangles | 53 → 79 |
| spoilt-8.step | refused | the same | 16 → 21 |
| spoilt-8.igs | refused | the same | 25 → 26 |
| spoilt-9.step | refused | the same | 30 → 37 |
| spoilt-9.igs | read: 1 faces, 2 triangles | the same | 51 → 42 |
| spoilt-10.step | refused | the same | 72 → 71 |
| spoilt-10.igs | read: 1 faces, 554 triangles | the same | 62 → 75 |
| spoilt-11.step | read, the app says no-triangles | the same | 75 → 68 |
| spoilt-11.igs | read: 1 faces, 2 triangles | the same | 39 → 55 |
| spoilt-12.step | refused | the same | 31 → 27 |
| spoilt-12.igs | read: 1 faces, 2 triangles | the same | 50 → 54 |
