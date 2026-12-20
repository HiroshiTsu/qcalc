# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,992、ページの関数の一番上の関数 1,534、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21770 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29305 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28414 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23143 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21514 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4831 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26274 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24560 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15370 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32688 | 202 | settings | 0520-settings.js |
| liquidPaint | 20600 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23780 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8326 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30970 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19594 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12613 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17933 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15593 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18690 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20392 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30005 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28020 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24865 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30728 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16156 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15117 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14873 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13249 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20066 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4265 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10633 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1310 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2300 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26504 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1209 | 11 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10057 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1317 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1806 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2041 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25037 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7486 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2265 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25143 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28293 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1314 | 45 | 2 | keepLine, releaseKept |
| histSel | 1290 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1319 | 7 | 2 | liveCell, liveCellOff |
| page | 1601 | 7 | 2 | setPage, settingsChanged |
| sugData | 11502 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34620 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1290 | 4 | 2 | closeNews, showNews |
| fromBand | 1320 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4808 | 3 | 2 | commit, commitWork |
| stopping | 4808 | 3 | 2 | commit, commitWork |
| skinTip | 34685 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1290 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1319 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1390 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1290 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1318 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4808 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10964 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11502 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11502 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33473 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2863 | 11 | 1 | startEngine |
| ansNos | 1225 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1850 | 6 | 1 | foldKeys |
| dualKeys | 1806 | 5 | 1 | applyDualKeys |
| histTouching | 1333 | 4 | 1 | histTouchEnd |
| rpnKeys | 1759 | 4 | 1 | buildKeypad |
| digitsSeen | 25724 | 4 | 1 | digitsMark |
| histReveal | 1323 | 3 | 1 | revealHistLine |
| pinch | 1450 | 3 | 1 | bindPinch |
| olderJob | 7486 | 3 | 1 | renderHistory |
| engineName | 32989 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1292 | 2 | 1 | memOp |
| liveRes | 1318 | 2 | 1 | showPreview |
| progEl | 1978 | 2 | 1 | progBand |
| previewTimer | 2863 | 2 | 1 | exprChanged |
| busyTimer | 4808 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| formatProblem | 792 | 20 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 825 | 8 | — | 0060-pro.js |
| proOffered | 833 | 1 | — | 0060-pro.js |
| hasPro | 834 | 1 | — | 0060-pro.js |
| proGate | 905 | 6 | — | 0060-pro.js |
| maxPrecision | 911 | 1 | — | 0060-pro.js |
| try3dLeft | 921 | 4 | — | 0060-pro.js |
| can3d | 925 | 1 | — | 0060-pro.js |
| may3d | 927 | 1 | — | 0060-pro.js |
| open3dOk | 929 | 6 | — | 0060-pro.js |
| startTry3d | 935 | 6 | — | 0060-pro.js |
| endTry3d | 942 | 7 | — | 0060-pro.js |
| showTry3d | 949 | 1 | — | 0060-pro.js |
| trycadLeft | 954 | 1 | — | 0060-pro.js |
| trycadMark | 958 | 1 | — | 0060-pro.js |
| trycadWasOn | 959 | 1 | — | 0060-pro.js |
| cadOk | 960 | 12 | — | 0060-pro.js |
| endTrycad | 972 | 6 | — | 0060-pro.js |
| left3d | 980 | 6 | — | 0060-pro.js |
| reviewApi | 1010 | 4 | — | 0060-pro.js |
| reviewRec | 1014 | 1 | — | 0060-pro.js |
| installTime | 1022 | 6 | — | 0060-pro.js |
| reviewWhy | 1029 | 17 | — | 0060-pro.js |
| reviewMoment | 1047 | 6 | — | 0060-pro.js |
| askReview | 1053 | 6 | — | 0060-pro.js |
| reviewNote | 1059 | 1 | — | 0060-pro.js |
| noteUse | 1065 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1070 | 8 | — | 0060-pro.js |
| reviewDone | 1079 | 7 | — | 0060-pro.js |
| decimalsOnly | 1093 | 1 | — | 0060-pro.js |
| optsFor | 1094 | 4 | — | 0060-pro.js |
| addNotes | 1101 | 4 | — | 0060-pro.js |
| exactBeside | 1108 | 4 | — | 0060-pro.js |
| plainerForms | 1112 | 16 | — | 0060-pro.js |
| engineOpts | 1128 | 7 | — | 0060-pro.js |
| timeLimit | 1138 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1156 | 14 | — | 0070-history.js |
| histLineCheck | 1191 | 1 | — | 0070-history.js |
| histNoOf | 1208 | 1 | — | 0070-history.js |
| numberLines | 1210 | 6 | histNo | 0070-history.js |
| ansSkip | 1224 | 1 | — | 0070-history.js |
| setAnsNos | 1233 | 4 | ansNos | 0070-history.js |
| ansOf | 1239 | 13 | — | 0070-history.js |
| ansFollowHistory | 1254 | 12 | — | 0070-history.js |
| ansNowIndex | 1267 | 6 | — | 0070-history.js |
| saveHistoryNow | 1280 | 1 | — | 0070-history.js |
| trimHistory | 1283 | 6 | — | 0070-history.js |
| clip | 1295 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1344 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1350 | 1 | — | 0080-elements-1.js |
| histUser | 1351 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1352 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1378 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1393 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1404 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1426 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1432 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1451 | 1 | — | 0080-elements-1.js |
| pinchApply | 1454 | 9 | — | 0080-elements-1.js |
| freezeLong | 1467 | 9 | — | 0080-elements-1.js |
| thawLong | 1476 | 1 | — | 0080-elements-1.js |
| bindPinch | 1477 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1587 | 1 | — | 0080-elements-1.js |
| makeKey | 1626 | 44 | — | 0080-elements-1.js |
| bindPress | 1673 | 26 | — | 0080-elements-1.js |
| openVarPop | 1702 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1716 | 1 | — | 0080-elements-1.js |
| symPage | 1720 | 22 | — | 0080-elements-1.js |
| symFields | 1743 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1760 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1808 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1831 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1832 | 12 | — | 0080-elements-1.js |
| foldKeys | 1851 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1867 | 35 | — | 0080-elements-1.js |
| setPage | 1902 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1915 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1928 | 9 | — | 0080-elements-1.js |
| progOn | 1948 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1949 | 4 | — | 0080-elements-1.js |
| progType | 1954 | 7 | — | 0080-elements-1.js |
| progInt | 1962 | 5 | — | 0080-elements-1.js |
| progParts | 1967 | 11 | — | 0080-elements-1.js |
| progBand | 1979 | 10 | progEl | 0080-elements-1.js |
| progSave | 1989 | 1 | — | 0080-elements-1.js |
| rpnClean | 2005 | 9 | — | 0080-elements-1.js |
| rpnItem | 2015 | 8 | — | 0080-elements-1.js |
| rpnLine | 2024 | 1 | — | 0080-elements-1.js |
| rpnFill | 2026 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2033 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2040 | 1 | — | 0080-elements-1.js |
| rpnSave | 2042 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2043 | 1 | — | 0080-elements-1.js |
| rpnKey | 2047 | 7 | — | 0080-elements-1.js |
| rpnArg | 2057 | 14 | — | 0080-elements-1.js |
| rpnWork | 2074 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2084 | 1 | — | 0080-elements-1.js |
| rpnTake | 2085 | 15 | — | 0080-elements-1.js |
| rpnOp | 2100 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2125 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2136 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2147 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2153 | 7 | — | 0080-elements-1.js |
| rpnShown | 2164 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2177 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2208 | 6 | — | 0080-elements-1.js |
| progRefresh | 2215 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2220 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2266 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2271 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2289 | 8 | — | 0080-elements-1.js |
| tgt | 2301 | 1 | — | 0080-elements-1.js |
| targetChanged | 2302 | 1 | — | 0080-elements-1.js |
| boxSelected | 2304 | 1 | — | 0080-elements-1.js |
| insert | 2305 | 32 | — | 0080-elements-1.js |
| naturalKey | 2342 | 17 | — | 0080-elements-1.js |
| naturalMove | 2361 | 11 | — | 0080-elements-1.js |
| mlOn | 2379 | 1 | — | 0080-elements-1.js |
| mlLoad | 2380 | 10 | — | 0080-elements-1.js |
| mlSetup | 2391 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2420 | 1 | — | 0080-elements-1.js |
| mlFromField | 2423 | 12 | — | 0080-elements-1.js |
| mlChanged | 2436 | 12 | — | 0080-elements-1.js |
| mlTidy | 2451 | 5 | — | 0080-elements-1.js |
| mlWords | 2457 | 5 | — | 0080-elements-1.js |
| mlTeX | 2467 | 15 | — | 0080-elements-1.js |
| mlInsert | 2483 | 11 | — | 0080-elements-1.js |
| mlAction | 2495 | 9 | — | 0080-elements-1.js |
| action | 2504 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2591 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2709 | 14 | — | 0080-elements-1.js |
| autosize | 2723 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2745 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2752 | 15 | — | 0080-elements-1.js |
| revealX | 2767 | 15 | — | 0080-elements-1.js |
| focusExpr | 2782 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2800 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2832 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2848 | 5 | — | 0090-elements-2.js |
| normalizeField | 2853 | 7 | — | 0090-elements-2.js |
| noteField | 2870 | 9 | — | 0090-elements-2.js |
| stepField | 2879 | 13 | — | 0090-elements-2.js |
| syncTyping | 2894 | 1 | — | 0090-elements-2.js |
| exprChanged | 2895 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2916 | 1 | — | 0090-elements-2.js |
| updateMathView | 2920 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2950 | 8 | — | 0090-elements-2.js |
| mathMarks | 2961 | 9 | — | 0090-elements-2.js |
| naturalSource | 2973 | 8 | — | 0090-elements-2.js |
| revealAt | 2981 | 10 | — | 0090-elements-2.js |
| revealIn | 2992 | 5 | — | 0090-elements-2.js |
| inputNotes | 3026 | 72 | — | 0090-elements-2.js |
| withNotes | 3099 | 10 | — | 0090-elements-2.js |
| previewFor | 3111 | 25 | — | 0090-elements-2.js |
| runPreview | 3136 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3173 | 16 | — | 0090-elements-2.js |
| shownText | 3190 | 6 | — | 0090-elements-2.js |
| displayResult | 3196 | 6 | — | 0090-elements-2.js |
| copyResultText | 3204 | 5 | — | 0090-elements-2.js |
| latexOf | 3212 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3246 | 20 | — | 0090-elements-2.js |
| ungroupText | 3268 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3274 | 4 | — | 0090-elements-2.js |
| resultText | 3278 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3289 | 40 | — | 0090-elements-2.js |
| supText | 3342 | 1 | — | 0090-elements-2.js |
| topApprox | 3344 | 13 | — | 0090-elements-2.js |
| resultLines | 3358 | 7 | — | 0090-elements-2.js |
| hasUnits | 3366 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3371 | 7 | — | 0090-elements-2.js |
| numberNodes | 3381 | 41 | — | 0090-elements-2.js |
| plainInto | 3423 | 13 | — | 0090-elements-2.js |
| groupText | 3442 | 14 | — | 0090-elements-2.js |
| mathWords | 3460 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3524 | 8 | — | 0090-elements-2.js |
| mjLoad | 3538 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3558 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3595 | 7 | — | 0090-elements-2.js |
| showResult | 3602 | 20 | — | 0090-elements-2.js |
| fitLines | 3624 | 27 | — | 0090-elements-2.js |
| mathResult | 3657 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3797 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3798 | 6 | — | 0090-elements-2.js |
| endsOpen | 3805 | 1 | — | 0090-elements-2.js |
| localMessage | 3806 | 13 | — | 0090-elements-2.js |
| sayable | 3827 | 1 | — | 0090-elements-2.js |
| POLE | 3828 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3829 | 1 | — | 0090-elements-2.js |
| typedCall | 3831 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3842 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3855 | 1 | — | 0100-giac-1.js |
| casKind | 3856 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3875 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3887 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3897 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3907 | 10 | — | 0100-giac-1.js |
| casHint | 3919 | 13 | — | 0100-giac-1.js |
| casLoad | 3935 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3939 | 9 | — | 0100-giac-1.js |
| casFailText | 3950 | 1 | — | 0100-giac-1.js |
| casPlain | 3957 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3958 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3963 | 6 | — | 0100-giac-1.js |
| casSame | 3970 | 5 | — | 0100-giac-1.js |
| casNum | 3991 | 6 | — | 0100-giac-1.js |
| casClose | 3999 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4004 | 1 | — | 0100-giac-1.js |
| listOf | 4005 | 1 | — | 0100-giac-1.js |
| casCheck | 4006 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4114 | 5 | — | 0100-giac-1.js |
| casDefinite | 4124 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4176 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4208 | 23 | — | 0100-giac-1.js |
| topSplit | 4232 | 9 | — | 0100-giac-1.js |
| casAngled | 4247 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4253 | 12 | — | 0100-giac-1.js |
| casTry | 4265 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4400 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4419 | 65 | — | 0100-giac-1.js |
| topArgs | 4485 | 10 | — | 0100-giac-1.js |
| engineForm | 4499 | 77 | — | 0100-giac-1.js |
| exactAgain | 4587 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4598 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4635 | 15 | — | 0100-giac-1.js |
| quantityName | 4650 | 1 | — | 0100-giac-1.js |
| dimText | 4652 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4664 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4669 | 25 | — | 0100-giac-1.js |
| showPreview | 4702 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4714 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4715 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4716 | 35 | — | 0100-giac-1.js |
| inchHint | 4754 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4765 | 1 | — | 0100-giac-1.js |
| symbolNote | 4768 | 20 | — | 0100-giac-1.js |
| inchNote | 4788 | 11 | — | 0100-giac-1.js |
| cutMessage | 4800 | 6 | — | 0100-giac-1.js |
| commit | 4819 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4831 | 240 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5086 | 1 | — | 0100-giac-1.js |
| keptStale | 5087 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5089 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5093 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5100 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5144 | 19 | — | 0100-giac-1.js |
| releaseKept | 5165 | 31 | kept | 0100-giac-1.js |
| keptCut | 5201 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5249 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5273 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5283 | 16 | — | 0100-giac-1.js |
| definitionMade | 5299 | 27 | — | 0100-giac-1.js |
| setInput | 5327 | 8 | — | 0100-giac-1.js |
| ansResolved | 5341 | 13 | — | 0110-giac-2.js |
| ansAgain | 5359 | 22 | ansLater | 0110-giac-2.js |
| announce | 5404 | 7 | — | 0110-giac-2.js |
| formBoxes | 5437 | 1 | — | 0110-giac-2.js |
| cfRow | 5439 | 1 | — | 0110-giac-2.js |
| cfCol | 5440 | 1 | — | 0110-giac-2.js |
| cfOp | 5441 | 1 | — | 0110-giac-2.js |
| cfBig | 5442 | 1 | — | 0110-giac-2.js |
| cfT | 5443 | 1 | — | 0110-giac-2.js |
| cfLbl | 5444 | 1 | — | 0110-giac-2.js |
| textWidth | 5544 | 1 | — | 0110-giac-2.js |
| cfTeX | 5546 | 1 | — | 0110-giac-2.js |
| renderTeX | 5547 | 4 | — | 0110-giac-2.js |
| scanBox | 5555 | 11 | — | 0110-giac-2.js |
| boxText | 5567 | 5 | — | 0110-giac-2.js |
| isName | 5572 | 1 | — | 0110-giac-2.js |
| asUnknown | 5575 | 5 | — | 0110-giac-2.js |
| formUnknown | 5583 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5585 | 9 | — | 0110-giac-2.js |
| formVar | 5595 | 5 | — | 0110-giac-2.js |
| formValue | 5600 | 10 | — | 0110-giac-2.js |
| eqNames | 5611 | 4 | — | 0110-giac-2.js |
| countEq | 5615 | 1 | — | 0110-giac-2.js |
| formProblems | 5617 | 36 | — | 0110-giac-2.js |
| formMissing | 5654 | 9 | — | 0110-giac-2.js |
| openForm | 5664 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5785 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5847 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5871 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5921 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5925 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5960 | 7 | — | 0110-giac-2.js |
| showCellPos | 5967 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5972 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6000 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6010 | 1 | — | 0110-giac-2.js |
| buildEquations | 6011 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6045 | 2 | — | 0110-giac-2.js |
| removeEquation | 6047 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6058 | 6 | — | 0110-giac-2.js |
| eqSide | 6065 | 5 | — | 0110-giac-2.js |
| solveExpr | 6070 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6084 | 4 | — | 0110-giac-2.js |
| closeForm | 6088 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6100 | 4 | — | 0110-giac-2.js |
| focusBox | 6107 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6116 | 11 | — | 0110-giac-2.js |
| formEnter | 6130 | 17 | — | 0110-giac-2.js |
| formChanged | 6147 | 63 | — | 0110-giac-2.js |
| revealResult | 6214 | 14 | — | 0110-giac-2.js |
| formInsert | 6229 | 17 | — | 0110-giac-2.js |
| formCalculate | 6246 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6271 | 8 | — | 0110-giac-2.js |
| formRestore | 6279 | 8 | — | 0110-giac-2.js |
| formRemember | 6288 | 19 | — | 0110-giac-2.js |
| keepDraft | 6310 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6315 | 5 | — | 0110-giac-2.js |
| formStep | 6321 | 14 | — | 0110-giac-2.js |
| formClear | 6335 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6346 | 23 | — | 0110-giac-2.js |
| matrixCells | 6370 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6380 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6393 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6410 | 6 | — | 0110-giac-2.js |
| pasteValue | 6418 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6426 | 10 | — | 0110-giac-2.js |
| pastedValues | 6437 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6448 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6503 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6511 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6537 | 27 | — | 0110-giac-2.js |
| parseBlock | 6564 | 17 | — | 0110-giac-2.js |
| formPaste | 6581 | 42 | — | 0110-giac-2.js |
| splitTop | 6625 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6636 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6679 | 8 | — | 0110-giac-2.js |
| hasX | 6693 | 1 | — | 0110-giac-2.js |
| hasVar | 6694 | 1 | — | 0110-giac-2.js |
| r6 | 6695 | 1 | — | 0110-giac-2.js |
| eqVars | 6696 | 4 | — | 0110-giac-2.js |
| formGraphable | 6700 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6720 | 11 | — | 0110-giac-2.js |
| around | 6731 | 1 | — | 0110-giac-2.js |
| pairText | 6732 | 1 | — | 0110-giac-2.js |
| formGraph | 6733 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6817 | 11 | — | 0120-giac-3.js |
| plotSystem | 6829 | 15 | — | 0120-giac-3.js |
| matrixRows | 6855 | 15 | — | 0120-giac-3.js |
| graphRoute | 6870 | 32 | — | 0120-giac-3.js |
| graphOf | 6902 | 23 | — | 0120-giac-3.js |
| graphLabel | 6926 | 2 | — | 0120-giac-3.js |
| plottable | 6933 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6942 | 1 | — | 0120-giac-3.js |
| beforeClose | 6944 | 4 | — | 0120-giac-3.js |
| selectBox | 6950 | 17 | — | 0120-giac-3.js |
| firstPart | 6969 | 5 | — | 0120-giac-3.js |
| referenceParts | 6985 | 5 | — | 0120-giac-3.js |
| referenceText | 6990 | 1 | — | 0120-giac-3.js |
| replaceRefs | 6991 | 1 | — | 0120-giac-3.js |
| lineRefs | 6992 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6993 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7015 | 18 | — | 0120-giac-3.js |
| insertText | 7036 | 7 | — | 0120-giac-3.js |
| wrapValue | 7043 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7057 | 7 | — | 0120-giac-3.js |
| roundHowText | 7065 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7071 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7096 | 4 | — | 0120-giac-3.js |
| halfUlp | 7101 | 5 | — | 0120-giac-3.js |
| applyUnc | 7108 | 9 | — | 0120-giac-3.js |
| settlePM | 7121 | 1 | — | 0120-giac-3.js |
| settleUnc | 7126 | 21 | — | 0120-giac-3.js |
| pmRight | 7165 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7166 | 1 | — | 0120-giac-3.js |
| lossKind | 7167 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7182 | 1 | — | 0120-giac-3.js |
| lossFound | 7185 | 17 | — | 0120-giac-3.js |
| settleLoss | 7204 | 31 | — | 0120-giac-3.js |
| lossPreview | 7237 | 6 | — | 0120-giac-3.js |
| decParts | 7244 | 6 | — | 0120-giac-3.js |
| sigDigits | 7251 | 1 | — | 0120-giac-3.js |
| roundSig | 7253 | 12 | — | 0120-giac-3.js |
| decAgree | 7266 | 7 | — | 0120-giac-3.js |
| curPrecision | 7274 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7278 | 1 | — | 0120-giac-3.js |
| ansBack | 7294 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7313 | 1 | — | 0120-giac-3.js |
| hpGet | 7314 | 1 | — | 0120-giac-3.js |
| lineUsable | 7316 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7318 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7322 | 5 | — | 0120-giac-3.js |
| refApprox | 7328 | 10 | — | 0120-giac-3.js |
| refineRefs | 7342 | 23 | — | 0120-giac-3.js |
| lineAgain | 7368 | 1 | — | 0120-giac-3.js |
| bigExact | 7369 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7396 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7408 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7414 | 4 | — | 0120-giac-3.js |
| insertResult | 7419 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7453 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7462 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7464 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7470 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7471 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7479 | 1 | — | 0120-giac-3.js |
| renderHistory | 7487 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7526 | 4 | — | 0120-giac-3.js |
| drawOlder | 7530 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7545 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7549 | 12 | — | 0120-giac-3.js |
| historyItem | 7562 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7624 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7650 | 16 | — | 0120-giac-3.js |
| oneItems | 7671 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7672 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7673 | 11 | — | 0120-giac-3.js |
| oneLines | 7684 | 14 | — | 0120-giac-3.js |
| edgeFade | 7700 | 6 | — | 0120-giac-3.js |
| fadeSel | 7710 | 1 | — | 0120-giac-3.js |
| fadesIn | 7711 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7724 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7733 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7759 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7810 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7811 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7819 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7851 | 89 | — | 0120-giac-3.js |
| functionOfX | 7943 | 8 | — | 0120-giac-3.js |
| outerParens | 7952 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7971 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8030 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8040 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8050 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8063 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8067 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8079 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8090 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8093 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8113 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8119 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8120 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8127 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8154 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8174 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8284 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8326 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8515 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8580 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8612 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8632 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9744 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9756 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9779 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9782 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9786 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9803 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9804 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9816 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9827 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9889 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9928 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10041 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10083 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10090 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10091 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10104 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10105 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10106 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10112 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10138 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10146 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10212 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10254 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10263 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10272 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10281 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10291 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10305 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10321 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10326 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10338 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10339 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10340 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10341 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10345 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10348 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10359 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10360 | 9 | — | 0150-a-line-of-the.js |
| editRefs | 10373 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10384 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10385 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10387 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10415 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10430 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10431 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10442 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10455 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10489 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10501 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10625 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10634 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10651 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10660 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10681 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10687 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10708 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10714 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10724 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10739 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10771 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10776 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10813 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10826 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10870 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10937 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10945 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10965 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10970 | 14 | — | 0160-examples.js |
| runStarter | 10984 | 6 | nextOpts | 0160-examples.js |
| useExample | 11132 | 5 | — | 0160-examples.js |
| openExamples | 11137 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11171 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11206 | 7 | — | 0170-catalogs.js |
| catName | 11250 | 1 | — | 0170-catalogs.js |
| openCatalog | 11369 | 73 | — | 0170-catalogs.js |
| catalogRow | 11442 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11475 | 11 | — | 0170-catalogs.js |
| useItem | 11486 | 5 | — | 0170-catalogs.js |
| unitText | 11528 | 5 | — | 0170-catalogs.js |
| loadSugData | 11533 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11540 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11568 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11579 | 15 | — | 0170-catalogs.js |
| unitsIn | 11596 | 14 | — | 0170-catalogs.js |
| unitNote | 11610 | 1 | — | 0170-catalogs.js |
| conversionChips | 11612 | 13 | — | 0170-catalogs.js |
| nameChips | 11627 | 40 | — | 0170-catalogs.js |
| unitCategory | 11668 | 4 | — | 0170-catalogs.js |
| showSuggest | 11672 | 11 | — | 0170-catalogs.js |
| applySuggest | 11684 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11705 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11745 | 62 | — | 0170-catalogs.js |
| argContext | 11812 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11830 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11865 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11893 | 1 | — | 0180-plot.js |
| topParts | 11895 | 12 | — | 0180-plot.js |
| topEquals | 11908 | 9 | — | 0180-plot.js |
| lineItems | 11920 | 28 | — | 0180-plot.js |
| equal2dKey | 11952 | 1 | — | 0180-plot.js |
| equal2dFor | 11953 | 9 | — | 0180-plot.js |
| plotItems | 11962 | 7 | — | 0180-plot.js |
| boxKind | 11970 | 1 | — | 0180-plot.js |
| tRange | 11972 | 1 | — | 0180-plot.js |
| sampleCurve | 11974 | 27 | — | 0180-plot.js |
| marchCells | 12003 | 48 | — | 0180-plot.js |
| gridAxis | 12051 | 1 | — | 0180-plot.js |
| computeImplicit | 12053 | 45 | — | 0180-plot.js |
| implicitWindow | 12099 | 8 | — | 0180-plot.js |
| shownExpr | 12110 | 1 | — | 0180-plot.js |
| setItems | 12111 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12148 | 1 | — | 0190-sliders.js |
| sliderLetters | 12150 | 13 | — | 0190-sliders.js |
| withSliders | 12164 | 4 | — | 0190-sliders.js |
| sliderOf | 12171 | 9 | — | 0190-sliders.js |
| sliderSet | 12180 | 5 | — | 0190-sliders.js |
| sliderNum | 12186 | 5 | — | 0190-sliders.js |
| sliderValues | 12191 | 5 | — | 0190-sliders.js |
| sliderShown | 12196 | 1 | — | 0190-sliders.js |
| sliderBox | 12199 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12325 | 22 | — | 0190-sliders.js |
| sliderGif | 12349 | 39 | — | 0190-sliders.js |
| frameWithBand | 12389 | 12 | — | 0190-sliders.js |
| closedCurve | 12403 | 6 | — | 0190-sliders.js |
| selfCrossings | 12415 | 35 | — | 0190-sliders.js |
| crossesItself | 12450 | 38 | — | 0190-sliders.js |
| overlapShare | 12491 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12527 | 1 | — | 0190-sliders.js |
| curveValue | 12528 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12542 | 23 | — | 0190-sliders.js |
| computeCurves | 12565 | 9 | — | 0190-sliders.js |
| curvesBox | 12575 | 8 | — | 0190-sliders.js |
| drawCurves | 12583 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12603 | 10 | — | 0190-sliders.js |
| openPlot | 12613 | 174 | — | 0190-sliders.js |
| openPlotWith | 12795 | 30 | — | 0190-sliders.js |
| askEngine | 12831 | 4 | — | 0190-sliders.js |
| numValue | 12839 | 4 | — | 0190-sliders.js |
| exactText | 12844 | 4 | — | 0190-sliders.js |
| applyPending | 12849 | 35 | — | 0190-sliders.js |
| compute | 12884 | 84 | — | 0190-sliders.js |
| autoView | 12968 | 50 | — | 0190-sliders.js |
| ctlRoom | 13019 | 4 | — | 0190-sliders.js |
| withoutRoom | 13024 | 5 | — | 0190-sliders.js |
| gifRoom | 13030 | 5 | — | 0190-sliders.js |
| niceStep | 13035 | 6 | — | 0190-sliders.js |
| engineNum | 13042 | 3 | — | 0190-sliders.js |
| fmt | 13046 | 7 | — | 0190-sliders.js |
| gridValues | 13055 | 8 | — | 0190-sliders.js |
| viewOk | 13064 | 4 | — | 0190-sliders.js |
| draw | 13068 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13179 | 27 | — | 0190-sliders.js |
| shortValue | 13208 | 10 | — | 0190-sliders.js |
| zoom | 13218 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13249 | 134 | — | 0190-sliders.js |
| showPoint | 13383 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13409 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13455 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13456 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13461 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13477 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13481 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13482 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13497 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13523 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13530 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13545 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13593 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13613 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13624 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13635 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13659 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13672 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13693 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13707 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13726 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13744 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13746 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13759 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13788 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13793 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13806 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13814 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13816 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13835 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13858 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13864 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13871 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13890 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13916 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13928 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13941 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13948 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13949 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13951 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13952 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13958 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13975 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14002 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14069 | 56 | — | 0230-area.js |
| syncAreaBox | 14126 | 8 | — | 0230-area.js |
| setAreaOpen | 14136 | 11 | — | 0230-area.js |
| revToggled | 14149 | 11 | — | 0230-area.js |
| revFailed | 14168 | 6 | — | 0230-area.js |
| revLit | 14174 | 1 | — | 0230-area.js |
| revTo3d | 14175 | 25 | — | 0230-area.js |
| revHint | 14202 | 5 | — | 0230-area.js |
| revReady | 14209 | 7 | — | 0230-area.js |
| buildShapes | 14220 | 27 | — | 0230-area.js |
| buildShapes2d | 14247 | 1 | — | 0230-area.js |
| drawShape2d | 14250 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14261 | 19 | — | 0230-area.js |
| areaG | 14280 | 1 | — | 0230-area.js |
| areaTyped | 14284 | 1 | — | 0230-area.js |
| areaPairChanged | 14285 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14352 | 16 | — | 0230-area.js |
| findCrossings | 14370 | 32 | — | 0230-area.js |
| niceNumber | 14404 | 14 | — | 0230-area.js |
| short | 14418 | 1 | — | 0230-area.js |
| numberPart | 14420 | 4 | — | 0230-area.js |
| splitRoots | 14425 | 8 | — | 0230-area.js |
| computeArea | 14436 | 9 | — | 0230-area.js |
| areaKey | 14446 | 4 | — | 0230-area.js |
| showAreaMode | 14450 | 7 | — | 0230-area.js |
| setAreaMode | 14457 | 11 | — | 0230-area.js |
| revealArea | 14469 | 9 | — | 0230-area.js |
| computeAreaOnly | 14479 | 72 | — | 0230-area.js |
| numberPartVec | 14551 | 1 | — | 0230-area.js |
| seriesY | 14554 | 11 | — | 0230-area.js |
| drawArea | 14565 | 88 | — | 0230-area.js |
| fmtK | 14654 | 5 | — | 0230-area.js |
| revState | 14660 | 4 | — | 0230-area.js |
| revUndoable | 14664 | 12 | — | 0230-area.js |
| revRestore | 14676 | 7 | — | 0230-area.js |
| revOpen | 14684 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14703 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14704 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14706 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14709 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14718 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14721 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14733 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14767 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14774 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14782 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14802 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14812 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14816 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14871 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14873 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15011 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15038 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15117 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15259 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15291 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15304 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15320 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15321 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15323 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15335 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15348 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15355 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15359 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15370 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15576 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15593 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15759 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15777 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15780 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15804 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15824 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15831 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15856 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15869 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15935 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16048 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16083 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16096 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16125 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16147 | 1 | — | 0260-volume.js |
| shapeTo3d | 16149 | 7 | — | 0260-volume.js |
| buildVolume3d | 16156 | 141 | — | 0260-volume.js |
| volumeAuto | 16299 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16311 | 5 | — | 0260-volume.js |
| drawSphere | 16318 | 25 | — | 0260-volume.js |
| clearVolume | 16344 | 8 | — | 0260-volume.js |
| setVolumeShade | 16354 | 14 | — | 0260-volume.js |
| solidNow | 16376 | 7 | — | 0260-volume.js |
| showSolidValues | 16383 | 17 | — | 0260-volume.js |
| solidRefresh | 16401 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16406 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16413 | 30 | — | 0260-volume.js |
| volumeSetup | 16444 | 10 | — | 0260-volume.js |
| realRegion | 16464 | 9 | — | 0260-volume.js |
| findRealRegion | 16473 | 58 | — | 0260-volume.js |
| signChanges | 16532 | 9 | — | 0260-volume.js |
| polar | 16541 | 1 | — | 0260-volume.js |
| regionExpr | 16544 | 6 | — | 0260-volume.js |
| regionNumeric | 16552 | 10 | — | 0260-volume.js |
| regionDigits | 16563 | 1 | — | 0260-volume.js |
| regionExact | 16569 | 1 | — | 0260-volume.js |
| regionIntegral | 16572 | 9 | — | 0260-volume.js |
| aboutValue | 16582 | 1 | — | 0260-volume.js |
| computeVolume | 16585 | 32 | — | 0260-volume.js |
| encOffer | 16620 | 9 | — | 0260-volume.js |
| computeSurface | 16631 | 64 | — | 0260-volume.js |
| encD | 16718 | 1 | — | 0260-volume.js |
| encGrid | 16720 | 5 | — | 0260-volume.js |
| encParts | 16726 | 22 | — | 0260-volume.js |
| encEdge | 16750 | 14 | — | 0260-volume.js |
| nearSimples | 16765 | 12 | — | 0260-volume.js |
| nearSimple | 16777 | 1 | — | 0260-volume.js |
| shiftSq | 16779 | 1 | — | 0260-volume.js |
| encValues | 16781 | 1 | — | 0260-volume.js |
| encRound | 16783 | 39 | — | 0260-volume.js |
| encRect | 16824 | 33 | — | 0260-volume.js |
| encSum | 16859 | 28 | — | 0260-volume.js |
| encNumeric | 16889 | 6 | — | 0260-volume.js |
| encText | 16896 | 12 | — | 0260-volume.js |
| encExpr | 16910 | 13 | — | 0260-volume.js |
| encIntegral | 16925 | 20 | — | 0260-volume.js |
| encRegion | 16948 | 34 | — | 0260-volume.js |
| computeEnclosed | 16983 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17072 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17073 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17087 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17104 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17106 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17205 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17277 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17294 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17294 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17296 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17303 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17318 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17326 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17332 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17366 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17376 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17387 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17471 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17477 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17495 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17568 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17570 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17579 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17604 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17635 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17701 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17721 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17734 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17745 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17746 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17752 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17802 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17803 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17809 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17833 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17842 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17873 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17880 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17883 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17890 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17908 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17912 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17927 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17932 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17933 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18108 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18121 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18171 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18179 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18195 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18229 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18247 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18248 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18255 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18261 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18273 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18278 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18293 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18312 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18333 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18383 | 10 | — | 0290-3d-plot-1.js |
| labText | 18394 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18397 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18398 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18409 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18424 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18429 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18448 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18463 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18492 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18494 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18496 | 1 | — | 0290-3d-plot-1.js |
| digits | 18498 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18508 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18512 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18519 | 29 | — | 0290-3d-plot-1.js |
| digText | 18549 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18558 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18560 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18562 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18566 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18578 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18658 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18667 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18683 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18690 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18854 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18881 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18910 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18931 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18943 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18956 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18969 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19029 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19032 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19061 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19139 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19170 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19212 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19258 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19265 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19271 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19280 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19285 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19291 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19292 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19293 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19297 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19298 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19299 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19307 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19359 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19383 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19440 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19470 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19501 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19525 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19532 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19587 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19594 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19805 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19824 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19867 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19870 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19871 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19873 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19877 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19883 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19998 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20046 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20066 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20201 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20214 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20271 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20392 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20557 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20600 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20800 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20821 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20823 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20834 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20853 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20884 | 1 | — | 0310-3d-plot-3.js |
| pp | 20886 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20889 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20896 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20906 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20913 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20951 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20991 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20999 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21006 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21036 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21038 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21045 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21062 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21076 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21151 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21266 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21336 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21365 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21418 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21443 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21502 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21514 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21766 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21770 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22553 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22566 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22587 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22618 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22838 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22839 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22841 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22850 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22851 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22853 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22856 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22857 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22863 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22874 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22875 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22888 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22921 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22933 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22953 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22976 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23000 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23021 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23036 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23056 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23081 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23091 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23114 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23143 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23665 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23671 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23673 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23692 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23750 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23754 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23760 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23768 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23780 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23980 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23983 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23986 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23987 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23988 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24014 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24021 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24033 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24042 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24062 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24085 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24091 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24095 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24114 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24152 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24196 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24230 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24232 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24233 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24239 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24241 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24253 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24266 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24278 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24289 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24308 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24321 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24343 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24350 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24362 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24367 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24412 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24440 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24455 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24492 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24560 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24769 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24794 | 14 | — | 0380-user-definitions.js |
| noteNames | 24809 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24825 | 26 | — | 0380-user-definitions.js |
| renameDef | 24855 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24864 | 1 | — | 0380-user-definitions.js |
| openDefs | 24865 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25012 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25020 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25038 | 9 | — | 0390-exchange-rates.js |
| openRates | 25047 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25081 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25088 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25099 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25109 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25144 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25159 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25170 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25183 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25194 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25230 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25243 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25250 | 12 | — | 0400-history-search-selection.js |
| selMore | 25262 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25312 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25317 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25328 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25332 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25345 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25350 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25375 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25400 | 12 | — | 0410-memory-keys.js |
| showMemory | 25412 | 4 | — | 0410-memory-keys.js |
| memOp | 25416 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25469 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25486 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25496 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25502 | 5 | — | 0420-what-is-new.js |
| closeNews | 25509 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25510 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25555 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25578 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25579 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25582 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25593 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25595 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25624 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25634 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25639 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25648 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25698 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25700 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25716 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25725 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25733 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25750 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25772 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25790 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25797 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25813 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25816 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25831 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25841 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25852 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25875 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25896 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25897 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25911 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25917 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25923 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25938 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26042 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26049 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26077 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26083 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26092 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26099 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26108 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26113 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26118 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26119 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26120 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26129 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26134 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26145 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26152 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26176 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26179 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26196 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26227 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26234 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26237 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26240 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26244 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26255 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26274 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26489 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26507 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26509 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26517 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26520 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26529 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26536 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26543 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26571 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26572 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26576 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26588 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26602 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26664 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26697 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26786 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26799 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26832 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26895 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26897 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26933 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26940 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26942 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26943 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26945 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26945 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26946 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26948 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26950 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26951 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26954 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26958 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26958 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26960 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26961 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26962 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26964 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26966 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26979 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26985 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26988 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26989 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26993 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27054 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27064 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27074 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27177 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27252 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27302 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27375 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27415 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27420 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27426 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27484 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27491 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27493 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27513 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27514 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27515 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27517 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27520 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27521 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27567 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27582 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27586 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27592 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27598 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27644 | 1 | — | 0450-conversion.js |
| fuelFrom | 27645 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27648 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27667 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27669 | 5 | — | 0460-statistics-1.js |
| statNum | 27675 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27690 | 5 | — | 0460-statistics-1.js |
| statVal | 27699 | 4 | — | 0460-statistics-1.js |
| statPlain | 27710 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27731 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27743 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27754 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27767 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27774 | 4 | — | 0460-statistics-1.js |
| statMedian | 27784 | 1 | — | 0460-statistics-1.js |
| statSum | 27788 | 5 | — | 0460-statistics-1.js |
| statOne | 27794 | 17 | — | 0460-statistics-1.js |
| allSame | 27814 | 1 | — | 0460-statistics-1.js |
| statLine | 27817 | 17 | — | 0460-statistics-1.js |
| statR2 | 27836 | 10 | — | 0460-statistics-1.js |
| statModels | 27847 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27966 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27976 | 14 | — | 0460-statistics-1.js |
| slipKey | 28018 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28020 | 155 | — | 0460-statistics-1.js |
| importDecode | 28190 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28207 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28228 | 7 | — | 0460-statistics-1.js |
| importParse | 28236 | 33 | — | 0460-statistics-1.js |
| importFailText | 28269 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28280 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28295 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28370 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28394 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28400 | 2 | — | 0460-statistics-1.js |
| noteWord | 28403 | 1 | — | 0460-statistics-1.js |
| noteUses | 28405 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28414 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29065 | 9 | — | 0460-statistics-1.js |
| DISTS | 29075 | 7 | — | 0460-statistics-1.js |
| distCheck | 29084 | 7 | — | 0460-statistics-1.js |
| distPdf | 29092 | 14 | — | 0460-statistics-1.js |
| distMoments | 29124 | 7 | — | 0470-statistics-2.js |
| distRange | 29131 | 8 | — | 0470-statistics-2.js |
| distExpr | 29145 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29162 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29205 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29233 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29249 | 8 | — | 0470-statistics-2.js |
| tickNum | 29257 | 1 | — | 0470-statistics-2.js |
| binStep | 29261 | 10 | — | 0470-statistics-2.js |
| statPoly | 29272 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29293 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29295 | 1 | — | 0470-statistics-2.js |
| statsWith | 29299 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29305 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30005 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30368 | 1 | — | 0480-tools-1.js |
| toolMatches | 30369 | 6 | — | 0480-tools-1.js |
| toolTexts | 30380 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30393 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30402 | 4 | — | 0480-tools-1.js |
| toolMoment | 30411 | 1 | — | 0480-tools-1.js |
| toolCopy | 30412 | 1 | — | 0480-tools-1.js |
| toolKeep | 30413 | 1 | — | 0480-tools-1.js |
| toolMemo | 30415 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30416 | 1 | — | 0480-tools-1.js |
| itApi | 30417 | 8 | — | 0480-tools-1.js |
| loadCAD | 30426 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30432 | 4 | — | 0480-tools-1.js |
| cadApi | 30436 | 12 | — | 0480-tools-1.js |
| openCAD | 30448 | 4 | — | 0480-tools-1.js |
| pickCad | 30454 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30479 | 8 | — | 0480-tools-1.js |
| cadArrived | 30487 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30514 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30517 | 4 | — | 0480-tools-1.js |
| arApi | 30523 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30530 | 3 | — | 0480-tools-1.js |
| loadTech | 30536 | 4 | — | 0480-tools-1.js |
| jsonOf | 30540 | 1 | — | 0480-tools-1.js |
| techApi | 30541 | 23 | — | 0480-tools-1.js |
| openTech | 30564 | 3 | — | 0480-tools-1.js |
| addToolLine | 30569 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30580 | 1 | — | 0480-tools-1.js |
| itKindOf | 30585 | 15 | — | 0480-tools-1.js |
| itWork | 30600 | 4 | — | 0480-tools-1.js |
| itPreview | 30605 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30613 | 6 | — | 0480-tools-1.js |
| updateItBand | 30622 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30638 | 3 | — | 0480-tools-1.js |
| useTool | 30641 | 11 | — | 0480-tools-1.js |
| toolRow | 30652 | 5 | — | 0480-tools-1.js |
| openTools | 30657 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30700 | 2 | — | 0480-tools-1.js |
| PV | 30703 | 23 | — | 0480-tools-1.js |
| PHYS | 30728 | 144 | — | 0480-tools-1.js |
| sigDigits | 30873 | 8 | — | 0480-tools-1.js |
| sigRound | 30883 | 13 | — | 0480-tools-1.js |
| unitShow | 30897 | 1 | — | 0480-tools-1.js |
| supNum | 30898 | 1 | — | 0480-tools-1.js |
| unitDim | 30901 | 8 | — | 0480-tools-1.js |
| physValue | 30911 | 11 | — | 0480-tools-1.js |
| physParse | 30923 | 6 | — | 0480-tools-1.js |
| physSolve | 30930 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30970 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31167 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31168 | 1 | — | 0480-tools-1.js |
| prRng | 31171 | 5 | — | 0480-tools-1.js |
| prGcd | 31176 | 1 | — | 0480-tools-1.js |
| prQ | 31177 | 1 | — | 0480-tools-1.js |
| prQtext | 31178 | 1 | — | 0480-tools-1.js |
| prPoly | 31181 | 9 | — | 0480-tools-1.js |
| prMake | 31191 | 75 | — | 0480-tools-1.js |
| prSteps | 31267 | 1 | — | 0480-tools-1.js |
| prAsk | 31268 | 6 | — | 0480-tools-1.js |
| prAnswer | 31275 | 8 | — | 0480-tools-1.js |
| prParts | 31284 | 7 | — | 0480-tools-1.js |
| prJudge | 31292 | 23 | — | 0480-tools-1.js |
| prHint | 31316 | 11 | — | 0480-tools-1.js |
| prRedo | 31327 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31328 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31329 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31333 | 2 | — | 0480-tools-1.js |
| prIsIT | 31335 | 1 | — | 0480-tools-1.js |
| prSub | 31336 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31337 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31338 | 76 | — | 0480-tools-1.js |
| prAskIT | 31414 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31440 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31452 | 18 | — | 0480-tools-1.js |
| prHintIT | 31471 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31499 | 32 | — | 0480-tools-1.js |
| itGoName | 31647 | 6 | — | 0490-tools-2.js |
| itGo | 31653 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31658 | 23 | — | 0490-tools-2.js |
| openITIndex | 31681 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31695 | 13 | — | 0490-tools-2.js |
| prPrint | 31708 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31718 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31828 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31912 | 1 | — | 0490-tools-2.js |
| cardOf | 31921 | 1 | — | 0490-tools-2.js |
| levelName | 31922 | 1 | — | 0490-tools-2.js |
| openLearn | 31923 | 30 | — | 0490-tools-2.js |
| cardGraph | 31954 | 34 | — | 0490-tools-2.js |
| cardExample | 31991 | 18 | — | 0490-tools-2.js |
| cardSection | 32009 | 1 | — | 0490-tools-2.js |
| symLearned | 32026 | 1 | — | 0490-tools-2.js |
| symDictInto | 32027 | 26 | — | 0490-tools-2.js |
| symExample | 32055 | 5 | — | 0490-tools-2.js |
| symSlider | 32061 | 25 | — | 0490-tools-2.js |
| openSymCard | 32087 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32114 | 33 | — | 0490-tools-2.js |
| openCard | 32148 | 34 | — | 0490-tools-2.js |
| autoArgs | 32183 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32193 | 27 | — | 0490-tools-2.js |
| keyWhere | 32224 | 8 | — | 0490-tools-2.js |
| howShown | 32232 | 1 | — | 0490-tools-2.js |
| howGo | 32233 | 1 | — | 0490-tools-2.js |
| howRow | 32234 | 9 | — | 0490-tools-2.js |
| cardForLine | 32244 | 24 | — | 0490-tools-2.js |
| cardKeys | 32269 | 1 | — | 0490-tools-2.js |
| cardHow | 32274 | 7 | — | 0490-tools-2.js |
| lsE | 32282 | 1 | — | 0490-tools-2.js |
| lsS | 32283 | 1 | — | 0490-tools-2.js |
| lessonFill | 32294 | 10 | — | 0490-tools-2.js |
| prHow | 32305 | 1 | — | 0490-tools-2.js |
| unitSheet | 32308 | 10 | — | 0490-tools-2.js |
| newestLine | 32321 | 1 | — | 0490-tools-2.js |
| openToolId | 32322 | 1 | — | 0490-tools-2.js |
| open3dTry | 32323 | 7 | — | 0490-tools-2.js |
| needLine | 32330 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32331 | 36 | — | 0490-tools-2.js |
| openAppCard | 32367 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32386 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32391 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32399 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32411 | 8 | — | 0500-lists.js |
| openLists | 32419 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32429 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32486 | 2 | — | 0510-result-actions.js |
| copyActs | 32488 | 1 | — | 0510-result-actions.js |
| valueSheet | 32489 | 6 | — | 0510-result-actions.js |
| resultSheet | 32497 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32511 | 7 | — | 0510-result-actions.js |
| keepResult | 32523 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32688 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32890 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32923 | 10 | — | 0520-settings.js |
| fitBar | 32937 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32948 | 10 | — | 0520-settings.js |
| precisionSheet | 32959 | 14 | — | 0520-settings.js |
| cycle | 32973 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32999 | 5 | — | 0530-about.js |
| shareApp | 33005 | 6 | — | 0530-about.js |
| sendFeedback | 33013 | 9 | — | 0530-about.js |
| openAbout | 33022 | 51 | — | 0530-about.js |
| loadLicenses | 33074 | 10 | — | 0530-about.js |
| openLicenses | 33084 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33114 | 1 | — | 0540-pro.js |
| proPrompt | 33120 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33157 | 5 | — | 0540-pro.js |
| openTerms | 33165 | 1 | — | 0540-pro.js |
| cautionLine | 33171 | 4 | — | 0540-pro.js |
| joinSentences | 33176 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33181 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33193 | 1 | — | 0540-pro.js |
| PRO_LINE | 33195 | 24 | — | 0540-pro.js |
| PRO_INFO | 33220 | 32 | — | 0540-pro.js |
| proFeatures | 33256 | 7 | — | 0540-pro.js |
| proIco | 33286 | 6 | — | 0540-pro.js |
| freeFeatures | 33293 | 6 | — | 0540-pro.js |
| openPro | 33299 | 7 | — | 0540-pro.js |
| proStrip | 33310 | 18 | — | 0540-pro.js |
| fillPro | 33328 | 78 | — | 0540-pro.js |
| buyPro | 33406 | 4 | — | 0540-pro.js |
| restorePro | 33410 | 5 | — | 0540-pro.js |
| proChanged | 33416 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33432 | 30 | — | 0550-export.js |
| plainNumber | 33463 | 5 | — | 0550-export.js |
| clearHistImport | 33476 | 4 | histImport | 0550-export.js |
| importHistory | 33480 | 6 | histImport | 0550-export.js |
| fitFormOk | 33500 | 1 | — | 0550-export.js |
| histArith | 33501 | 16 | — | 0550-export.js |
| histValueOk | 33517 | 1 | — | 0550-export.js |
| histDec | 33525 | 1 | — | 0550-export.js |
| histKindCell | 33531 | 1 | — | 0550-export.js |
| histSolFits | 33537 | 7 | — | 0550-export.js |
| histValueFits | 33547 | 14 | — | 0550-export.js |
| histToolFromFile | 33565 | 15 | — | 0550-export.js |
| histKeyExpr | 33581 | 1 | — | 0550-export.js |
| histFromComma | 33583 | 7 | — | 0550-export.js |
| histFromFile | 33594 | 6 | — | 0550-export.js |
| histExprFromFile | 33603 | 4 | — | 0550-export.js |
| histMinute | 33609 | 1 | — | 0550-export.js |
| histFileSame | 33622 | 21 | — | 0550-export.js |
| histAnswerKey | 33646 | 6 | — | 0550-export.js |
| histSameLine | 33652 | 7 | — | 0550-export.js |
| renumberRead | 33663 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33676 | 6 | — | 0550-export.js |
| parseHistoryFile | 33683 | 66 | — | 0550-export.js |
| histCsvKey | 33756 | 1 | — | 0550-export.js |
| readHistoryFile | 33765 | 66 | histPinned | 0550-export.js |
| historyFileText | 33835 | 1 | — | 0550-export.js |
| exportHistory | 33838 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33869 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33874 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33882 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33892 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33898 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33907 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33925 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33955 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33978 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33985 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34020 | 7 | — | 0570-back-pause.js |
| resetKeys | 34031 | 20 | — | 0570-back-pause.js |
| resetSheet | 34051 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34076 | 12 | — | 0570-back-pause.js |
| undoReady | 34090 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34094 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34096 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34099 | 7 | — | 0570-back-pause.js |
| resetAll | 34106 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34136 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34142 | 10 | — | 0570-back-pause.js |
| resetUndo | 34152 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34212 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34221 | 9 | — | 0570-back-pause.js |
| plainObj | 34230 | 1 | — | 0570-back-pause.js |
| nameOk | 34232 | 1 | — | 0570-back-pause.js |
| textOk | 34233 | 1 | — | 0570-back-pause.js |
| defVarOk | 34234 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34235 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34238 | 2 | — | 0570-back-pause.js |
| backupValue | 34241 | 50 | — | 0570-back-pause.js |
| backupCheck | 34294 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34343 | 4 | — | 0570-back-pause.js |
| utf8Size | 34368 | 10 | — | 0570-back-pause.js |
| megabytes | 34378 | 1 | — | 0570-back-pause.js |
| groupedInt | 34379 | 1 | — | 0570-back-pause.js |
| backupOver | 34381 | 35 | — | 0570-back-pause.js |
| backupData | 34417 | 23 | — | 0570-back-pause.js |
| backupExport | 34440 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34477 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34491 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34509 | 13 | — | 0570-back-pause.js |
| backupArrived | 34523 | 7 | — | 0570-back-pause.js |
| backupSheet | 34531 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34561 | 12 | — | 0570-back-pause.js |
| backupApply | 34573 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34621 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34622 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34655 | 3 | — | 0580-boot.js |
| activeSkin | 34658 | 1 | — | 0580-boot.js |
| skinFace | 34660 | 6 | — | 0580-boot.js |
| openSettingAt | 34667 | 8 | — | 0580-boot.js |
| openThemes | 34676 | 5 | — | 0580-boot.js |
| closeSkinTip | 34686 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34687 | 21 | skinTip | 0580-boot.js |
| tellBars | 34711 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34721 | 7 | — | 0580-boot.js |
| addKeyHint | 34729 | 4 | — | 0580-boot.js |
| syncKeyHints | 34733 | 6 | — | 0580-boot.js |
| fitKeyHints | 34741 | 13 | — | 0580-boot.js |
| applyTheme | 34755 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34786 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34810 | 20 | — | 0580-boot.js |
| chooseLanguage | 34833 | 5 | — | 0580-boot.js |
| langAutoLabel | 34839 | 5 | — | 0580-boot.js |
| langAutoNote | 34844 | 1 | — | 0580-boot.js |
| setLanguage | 34845 | 25 | — | 0580-boot.js |
| boot | 34894 | 28 | — | 0580-boot.js |
| startupMark | 34927 | 8 | — | 0580-boot.js |
| startEngine | 34935 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
