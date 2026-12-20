# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,912、ページの関数の一番上の関数 1,529、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21738 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29236 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28362 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23111 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21482 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4836 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26221 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24528 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15338 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32611 | 202 | settings | 0520-settings.js |
| liquidPaint | 20568 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23748 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8315 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30901 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19562 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12581 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17901 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15561 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18658 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20360 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29936 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27967 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24833 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30659 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16124 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15085 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14841 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13217 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20034 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4272 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10585 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26451 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10046 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25005 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7475 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25111 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28240 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11470 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34540 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4813 | 3 | 2 | commit, commitWork |
| stopping | 4813 | 3 | 2 | commit, commitWork |
| skinTip | 34605 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4813 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10916 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11470 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11470 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33393 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2868 | 11 | 1 | startEngine |
| ansNos | 1230 | 8 | 1 | setAnsNos |
| PRO | 825 | 6 | 1 | proChanged |
| keysFolded | 1855 | 6 | 1 | foldKeys |
| dualKeys | 1811 | 5 | 1 | applyDualKeys |
| histTouching | 1338 | 4 | 1 | histTouchEnd |
| rpnKeys | 1764 | 4 | 1 | buildKeypad |
| digitsSeen | 25671 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7475 | 3 | 1 | renderHistory |
| engineName | 32912 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1297 | 2 | 1 | memOp |
| liveRes | 1323 | 2 | 1 | showPreview |
| progEl | 1983 | 2 | 1 | progBand |
| previewTimer | 2868 | 2 | 1 | exprChanged |
| busyTimer | 4813 | 2 | 1 | commitWork |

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
| deviceLocale | 655 | 4 | — | 0050-number-format.js |
| localeFormat | 662 | 11 | — | 0050-number-format.js |
| groupLike | 680 | 14 | — | 0050-number-format.js |
| applyNumFmt | 695 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 714 | 13 | — | 0050-number-format.js |
| isDigit | 727 | 1 | — | 0050-number-format.js |
| ungroupDots | 733 | 4 | — | 0050-number-format.js |
| toInternal | 737 | 10 | — | 0050-number-format.js |
| toDisplay | 748 | 8 | — | 0050-number-format.js |
| mathSource | 759 | 13 | — | 0050-number-format.js |
| commaMath | 773 | 17 | — | 0050-number-format.js |
| decSign | 791 | 1 | — | 0050-number-format.js |
| formatProblem | 793 | 20 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 826 | 8 | — | 0060-pro.js |
| proOffered | 834 | 1 | — | 0060-pro.js |
| hasPro | 835 | 1 | — | 0060-pro.js |
| proGate | 906 | 6 | — | 0060-pro.js |
| maxPrecision | 912 | 1 | — | 0060-pro.js |
| try3dLeft | 922 | 4 | — | 0060-pro.js |
| can3d | 926 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 928 | 1 | — | 0060-pro.js |
| may3d | 930 | 1 | — | 0060-pro.js |
| open3dOk | 932 | 6 | — | 0060-pro.js |
| startTry3d | 938 | 6 | — | 0060-pro.js |
| endTry3d | 945 | 7 | — | 0060-pro.js |
| showTry3d | 952 | 1 | — | 0060-pro.js |
| trycadLeft | 957 | 1 | — | 0060-pro.js |
| trycadMark | 961 | 1 | — | 0060-pro.js |
| trycadWasOn | 962 | 1 | — | 0060-pro.js |
| cadOk | 963 | 12 | — | 0060-pro.js |
| endTrycad | 975 | 6 | — | 0060-pro.js |
| left3d | 983 | 6 | — | 0060-pro.js |
| reviewApi | 1013 | 4 | — | 0060-pro.js |
| reviewRec | 1017 | 1 | — | 0060-pro.js |
| installTime | 1025 | 6 | — | 0060-pro.js |
| reviewWhy | 1032 | 17 | — | 0060-pro.js |
| reviewMoment | 1050 | 6 | — | 0060-pro.js |
| askReview | 1056 | 6 | — | 0060-pro.js |
| reviewNote | 1062 | 1 | — | 0060-pro.js |
| noteUse | 1068 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1073 | 8 | — | 0060-pro.js |
| reviewDone | 1082 | 7 | — | 0060-pro.js |
| decimalsOnly | 1096 | 1 | — | 0060-pro.js |
| optsFor | 1097 | 4 | — | 0060-pro.js |
| addNotes | 1104 | 4 | — | 0060-pro.js |
| exactBeside | 1111 | 4 | — | 0060-pro.js |
| plainerForms | 1115 | 16 | — | 0060-pro.js |
| engineOpts | 1131 | 7 | — | 0060-pro.js |
| timeLimit | 1141 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1161 | 14 | — | 0070-history.js |
| histLineCheck | 1196 | 1 | — | 0070-history.js |
| histNoOf | 1213 | 1 | — | 0070-history.js |
| numberLines | 1215 | 6 | histNo | 0070-history.js |
| ansSkip | 1229 | 1 | — | 0070-history.js |
| setAnsNos | 1238 | 4 | ansNos | 0070-history.js |
| ansOf | 1244 | 13 | — | 0070-history.js |
| ansFollowHistory | 1259 | 12 | — | 0070-history.js |
| ansNowIndex | 1272 | 6 | — | 0070-history.js |
| saveHistoryNow | 1285 | 1 | — | 0070-history.js |
| trimHistory | 1288 | 6 | — | 0070-history.js |
| clip | 1300 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1349 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1355 | 1 | — | 0080-elements-1.js |
| histUser | 1356 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1357 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1383 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1398 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1409 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1431 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1437 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1456 | 1 | — | 0080-elements-1.js |
| pinchApply | 1459 | 9 | — | 0080-elements-1.js |
| freezeLong | 1472 | 9 | — | 0080-elements-1.js |
| thawLong | 1481 | 1 | — | 0080-elements-1.js |
| bindPinch | 1482 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1592 | 1 | — | 0080-elements-1.js |
| makeKey | 1631 | 44 | — | 0080-elements-1.js |
| bindPress | 1678 | 26 | — | 0080-elements-1.js |
| openVarPop | 1707 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1721 | 1 | — | 0080-elements-1.js |
| symPage | 1725 | 22 | — | 0080-elements-1.js |
| symFields | 1748 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1765 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1813 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1836 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1837 | 12 | — | 0080-elements-1.js |
| foldKeys | 1856 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1872 | 35 | — | 0080-elements-1.js |
| setPage | 1907 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1920 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1933 | 9 | — | 0080-elements-1.js |
| progOn | 1953 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1954 | 4 | — | 0080-elements-1.js |
| progType | 1959 | 7 | — | 0080-elements-1.js |
| progInt | 1967 | 5 | — | 0080-elements-1.js |
| progParts | 1972 | 11 | — | 0080-elements-1.js |
| progBand | 1984 | 10 | progEl | 0080-elements-1.js |
| progSave | 1994 | 1 | — | 0080-elements-1.js |
| rpnClean | 2010 | 9 | — | 0080-elements-1.js |
| rpnItem | 2020 | 8 | — | 0080-elements-1.js |
| rpnLine | 2029 | 1 | — | 0080-elements-1.js |
| rpnFill | 2031 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2038 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2045 | 1 | — | 0080-elements-1.js |
| rpnSave | 2047 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2048 | 1 | — | 0080-elements-1.js |
| rpnKey | 2052 | 7 | — | 0080-elements-1.js |
| rpnArg | 2062 | 14 | — | 0080-elements-1.js |
| rpnWork | 2079 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2089 | 1 | — | 0080-elements-1.js |
| rpnTake | 2090 | 15 | — | 0080-elements-1.js |
| rpnOp | 2105 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2130 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2141 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2152 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2158 | 7 | — | 0080-elements-1.js |
| rpnShown | 2169 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2182 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2213 | 6 | — | 0080-elements-1.js |
| progRefresh | 2220 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2225 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2271 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2276 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2294 | 8 | — | 0080-elements-1.js |
| tgt | 2306 | 1 | — | 0080-elements-1.js |
| targetChanged | 2307 | 1 | — | 0080-elements-1.js |
| boxSelected | 2309 | 1 | — | 0080-elements-1.js |
| insert | 2310 | 32 | — | 0080-elements-1.js |
| naturalKey | 2347 | 17 | — | 0080-elements-1.js |
| naturalMove | 2366 | 11 | — | 0080-elements-1.js |
| mlOn | 2384 | 1 | — | 0080-elements-1.js |
| mlLoad | 2385 | 10 | — | 0080-elements-1.js |
| mlSetup | 2396 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2425 | 1 | — | 0080-elements-1.js |
| mlFromField | 2428 | 12 | — | 0080-elements-1.js |
| mlChanged | 2441 | 12 | — | 0080-elements-1.js |
| mlTidy | 2456 | 5 | — | 0080-elements-1.js |
| mlWords | 2462 | 5 | — | 0080-elements-1.js |
| mlTeX | 2472 | 15 | — | 0080-elements-1.js |
| mlInsert | 2488 | 11 | — | 0080-elements-1.js |
| mlAction | 2500 | 9 | — | 0080-elements-1.js |
| action | 2509 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2596 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2714 | 14 | — | 0080-elements-1.js |
| autosize | 2728 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2750 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2757 | 15 | — | 0080-elements-1.js |
| revealX | 2772 | 15 | — | 0080-elements-1.js |
| focusExpr | 2787 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2805 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2837 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2853 | 5 | — | 0090-elements-2.js |
| normalizeField | 2858 | 7 | — | 0090-elements-2.js |
| noteField | 2875 | 9 | — | 0090-elements-2.js |
| stepField | 2884 | 13 | — | 0090-elements-2.js |
| syncTyping | 2899 | 1 | — | 0090-elements-2.js |
| exprChanged | 2900 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2921 | 1 | — | 0090-elements-2.js |
| updateMathView | 2925 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2955 | 8 | — | 0090-elements-2.js |
| mathMarks | 2966 | 9 | — | 0090-elements-2.js |
| naturalSource | 2978 | 8 | — | 0090-elements-2.js |
| revealAt | 2986 | 10 | — | 0090-elements-2.js |
| revealIn | 2997 | 5 | — | 0090-elements-2.js |
| inputNotes | 3031 | 72 | — | 0090-elements-2.js |
| withNotes | 3104 | 10 | — | 0090-elements-2.js |
| previewFor | 3116 | 26 | — | 0090-elements-2.js |
| runPreview | 3142 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3180 | 16 | — | 0090-elements-2.js |
| shownText | 3197 | 6 | — | 0090-elements-2.js |
| displayResult | 3203 | 6 | — | 0090-elements-2.js |
| copyResultText | 3211 | 5 | — | 0090-elements-2.js |
| latexOf | 3219 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3253 | 20 | — | 0090-elements-2.js |
| ungroupText | 3275 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3281 | 4 | — | 0090-elements-2.js |
| resultText | 3285 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3296 | 40 | — | 0090-elements-2.js |
| supText | 3349 | 1 | — | 0090-elements-2.js |
| topApprox | 3351 | 13 | — | 0090-elements-2.js |
| resultLines | 3365 | 7 | — | 0090-elements-2.js |
| hasUnits | 3373 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3378 | 7 | — | 0090-elements-2.js |
| numberNodes | 3388 | 41 | — | 0090-elements-2.js |
| plainInto | 3430 | 13 | — | 0090-elements-2.js |
| groupText | 3449 | 14 | — | 0090-elements-2.js |
| mathWords | 3467 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3531 | 8 | — | 0090-elements-2.js |
| mjLoad | 3545 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3565 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3602 | 7 | — | 0090-elements-2.js |
| showResult | 3609 | 20 | — | 0090-elements-2.js |
| fitLines | 3631 | 27 | — | 0090-elements-2.js |
| mathResult | 3664 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3804 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3805 | 6 | — | 0090-elements-2.js |
| endsOpen | 3812 | 1 | — | 0090-elements-2.js |
| localMessage | 3813 | 13 | — | 0090-elements-2.js |
| sayable | 3834 | 1 | — | 0090-elements-2.js |
| POLE | 3835 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3836 | 1 | — | 0090-elements-2.js |
| typedCall | 3838 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3849 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3862 | 1 | — | 0100-giac-1.js |
| casKind | 3863 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3882 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3894 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3904 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3914 | 10 | — | 0100-giac-1.js |
| casHint | 3926 | 13 | — | 0100-giac-1.js |
| casLoad | 3942 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3946 | 9 | — | 0100-giac-1.js |
| casFailText | 3957 | 1 | — | 0100-giac-1.js |
| casPlain | 3964 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3965 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3970 | 6 | — | 0100-giac-1.js |
| casSame | 3977 | 5 | — | 0100-giac-1.js |
| casNum | 3998 | 6 | — | 0100-giac-1.js |
| casClose | 4006 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4011 | 1 | — | 0100-giac-1.js |
| listOf | 4012 | 1 | — | 0100-giac-1.js |
| casCheck | 4013 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4121 | 5 | — | 0100-giac-1.js |
| casDefinite | 4131 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4183 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4215 | 23 | — | 0100-giac-1.js |
| topSplit | 4239 | 9 | — | 0100-giac-1.js |
| casAngled | 4254 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4260 | 12 | — | 0100-giac-1.js |
| casTry | 4272 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4407 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4426 | 65 | — | 0100-giac-1.js |
| topArgs | 4492 | 10 | — | 0100-giac-1.js |
| engineForm | 4506 | 77 | — | 0100-giac-1.js |
| exactAgain | 4594 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4605 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4642 | 15 | — | 0100-giac-1.js |
| quantityName | 4657 | 1 | — | 0100-giac-1.js |
| dimText | 4659 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4671 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4676 | 25 | — | 0100-giac-1.js |
| showPreview | 4709 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4721 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4722 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4723 | 35 | — | 0100-giac-1.js |
| inchHint | 4761 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4772 | 1 | — | 0100-giac-1.js |
| symbolNote | 4773 | 20 | — | 0100-giac-1.js |
| inchNote | 4793 | 11 | — | 0100-giac-1.js |
| cutMessage | 4805 | 6 | — | 0100-giac-1.js |
| commit | 4824 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4836 | 240 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5091 | 1 | — | 0100-giac-1.js |
| keptStale | 5092 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5094 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5098 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5105 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5149 | 19 | — | 0100-giac-1.js |
| releaseKept | 5170 | 31 | kept | 0100-giac-1.js |
| keptCut | 5206 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5254 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5278 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5288 | 16 | — | 0100-giac-1.js |
| definitionMade | 5304 | 27 | — | 0100-giac-1.js |
| setInput | 5332 | 8 | — | 0100-giac-1.js |
| ansResolved | 5346 | 13 | — | 0110-giac-2.js |
| ansAgain | 5364 | 22 | ansLater | 0110-giac-2.js |
| announce | 5409 | 7 | — | 0110-giac-2.js |
| formBoxes | 5442 | 1 | — | 0110-giac-2.js |
| cfRow | 5444 | 1 | — | 0110-giac-2.js |
| cfCol | 5445 | 1 | — | 0110-giac-2.js |
| cfOp | 5446 | 1 | — | 0110-giac-2.js |
| cfBig | 5447 | 1 | — | 0110-giac-2.js |
| cfT | 5448 | 1 | — | 0110-giac-2.js |
| cfLbl | 5449 | 1 | — | 0110-giac-2.js |
| textWidth | 5549 | 1 | — | 0110-giac-2.js |
| cfTeX | 5551 | 1 | — | 0110-giac-2.js |
| renderTeX | 5552 | 4 | — | 0110-giac-2.js |
| scanBox | 5560 | 11 | — | 0110-giac-2.js |
| boxText | 5572 | 5 | — | 0110-giac-2.js |
| isName | 5577 | 1 | — | 0110-giac-2.js |
| asUnknown | 5580 | 5 | — | 0110-giac-2.js |
| formUnknown | 5588 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5590 | 9 | — | 0110-giac-2.js |
| formVar | 5600 | 5 | — | 0110-giac-2.js |
| formValue | 5605 | 10 | — | 0110-giac-2.js |
| eqNames | 5616 | 4 | — | 0110-giac-2.js |
| countEq | 5620 | 1 | — | 0110-giac-2.js |
| formProblems | 5622 | 36 | — | 0110-giac-2.js |
| formMissing | 5659 | 9 | — | 0110-giac-2.js |
| openForm | 5669 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5790 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5852 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5876 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5926 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5930 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5965 | 7 | — | 0110-giac-2.js |
| showCellPos | 5972 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5977 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6005 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6015 | 1 | — | 0110-giac-2.js |
| buildEquations | 6016 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6050 | 2 | — | 0110-giac-2.js |
| removeEquation | 6052 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6063 | 6 | — | 0110-giac-2.js |
| eqSide | 6070 | 5 | — | 0110-giac-2.js |
| solveExpr | 6075 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6089 | 4 | — | 0110-giac-2.js |
| closeForm | 6093 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6105 | 4 | — | 0110-giac-2.js |
| focusBox | 6112 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6121 | 11 | — | 0110-giac-2.js |
| formEnter | 6135 | 17 | — | 0110-giac-2.js |
| formChanged | 6152 | 63 | — | 0110-giac-2.js |
| revealResult | 6219 | 14 | — | 0110-giac-2.js |
| formInsert | 6234 | 17 | — | 0110-giac-2.js |
| formCalculate | 6251 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6276 | 8 | — | 0110-giac-2.js |
| formRestore | 6284 | 8 | — | 0110-giac-2.js |
| formRemember | 6293 | 19 | — | 0110-giac-2.js |
| keepDraft | 6315 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6320 | 5 | — | 0110-giac-2.js |
| formStep | 6326 | 14 | — | 0110-giac-2.js |
| formClear | 6340 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6351 | 23 | — | 0110-giac-2.js |
| matrixCells | 6375 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6385 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6398 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6415 | 6 | — | 0110-giac-2.js |
| pasteValue | 6423 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6431 | 10 | — | 0110-giac-2.js |
| pastedValues | 6442 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6453 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6508 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6516 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6542 | 27 | — | 0110-giac-2.js |
| parseBlock | 6569 | 17 | — | 0110-giac-2.js |
| formPaste | 6586 | 42 | — | 0110-giac-2.js |
| splitTop | 6630 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6641 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6684 | 8 | — | 0110-giac-2.js |
| hasX | 6698 | 1 | — | 0110-giac-2.js |
| hasVar | 6699 | 1 | — | 0110-giac-2.js |
| r6 | 6700 | 1 | — | 0110-giac-2.js |
| eqVars | 6701 | 4 | — | 0110-giac-2.js |
| formGraphable | 6705 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6725 | 11 | — | 0110-giac-2.js |
| around | 6736 | 1 | — | 0110-giac-2.js |
| pairText | 6737 | 1 | — | 0110-giac-2.js |
| formGraph | 6738 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6822 | 11 | — | 0120-giac-3.js |
| plotSystem | 6834 | 15 | — | 0120-giac-3.js |
| matrixRows | 6860 | 15 | — | 0120-giac-3.js |
| graphRoute | 6875 | 32 | — | 0120-giac-3.js |
| graphOf | 6907 | 23 | — | 0120-giac-3.js |
| graphLabel | 6931 | 2 | — | 0120-giac-3.js |
| plottable | 6938 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6947 | 1 | — | 0120-giac-3.js |
| beforeClose | 6949 | 4 | — | 0120-giac-3.js |
| selectBox | 6955 | 17 | — | 0120-giac-3.js |
| firstPart | 6974 | 5 | — | 0120-giac-3.js |
| lineRefs | 6986 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6987 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7009 | 18 | — | 0120-giac-3.js |
| insertText | 7030 | 7 | — | 0120-giac-3.js |
| wrapValue | 7037 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7051 | 7 | — | 0120-giac-3.js |
| roundHowText | 7059 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7065 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7090 | 4 | — | 0120-giac-3.js |
| halfUlp | 7095 | 5 | — | 0120-giac-3.js |
| applyUnc | 7102 | 9 | — | 0120-giac-3.js |
| settlePM | 7115 | 1 | — | 0120-giac-3.js |
| settleUnc | 7120 | 21 | — | 0120-giac-3.js |
| pmRight | 7159 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7160 | 1 | — | 0120-giac-3.js |
| lossKind | 7161 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7176 | 1 | — | 0120-giac-3.js |
| lossFound | 7179 | 17 | — | 0120-giac-3.js |
| settleLoss | 7198 | 31 | — | 0120-giac-3.js |
| lossPreview | 7231 | 6 | — | 0120-giac-3.js |
| decParts | 7238 | 6 | — | 0120-giac-3.js |
| sigDigits | 7245 | 1 | — | 0120-giac-3.js |
| roundSig | 7247 | 12 | — | 0120-giac-3.js |
| decAgree | 7260 | 7 | — | 0120-giac-3.js |
| curPrecision | 7268 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7272 | 1 | — | 0120-giac-3.js |
| ansBack | 7288 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7307 | 1 | — | 0120-giac-3.js |
| hpGet | 7308 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7310 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7314 | 5 | — | 0120-giac-3.js |
| refApprox | 7320 | 10 | — | 0120-giac-3.js |
| refineRefs | 7334 | 20 | — | 0120-giac-3.js |
| lineAgain | 7357 | 1 | — | 0120-giac-3.js |
| bigExact | 7358 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7385 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7397 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7403 | 4 | — | 0120-giac-3.js |
| insertResult | 7408 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7442 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7451 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7453 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7459 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7460 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7468 | 1 | — | 0120-giac-3.js |
| renderHistory | 7476 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7515 | 4 | — | 0120-giac-3.js |
| drawOlder | 7519 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7534 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7538 | 12 | — | 0120-giac-3.js |
| historyItem | 7551 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7613 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7639 | 16 | — | 0120-giac-3.js |
| oneItems | 7660 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7661 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7662 | 11 | — | 0120-giac-3.js |
| oneLines | 7673 | 14 | — | 0120-giac-3.js |
| edgeFade | 7689 | 6 | — | 0120-giac-3.js |
| fadeSel | 7699 | 1 | — | 0120-giac-3.js |
| fadesIn | 7700 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7713 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7722 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7748 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7799 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7800 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7808 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7840 | 89 | — | 0120-giac-3.js |
| functionOfX | 7932 | 8 | — | 0120-giac-3.js |
| outerParens | 7941 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7960 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8019 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8029 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8039 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8052 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8056 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8068 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8079 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8082 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8102 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8108 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8109 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8116 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8143 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8163 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8273 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8315 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8504 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8569 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8601 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8621 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9733 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9745 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9768 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9771 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9775 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9792 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9793 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9805 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9816 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9878 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9917 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10030 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10072 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10079 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10080 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10093 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10094 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10095 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10101 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10127 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10135 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10201 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10243 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10252 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10261 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10270 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10280 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10294 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10310 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10315 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10327 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10328 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10329 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10330 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10334 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10337 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10345 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10346 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10358 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10359 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10361 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10389 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10404 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10405 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10415 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10428 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10462 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10474 | 102 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10577 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10586 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10603 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10612 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10633 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10639 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10660 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10666 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10676 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10691 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10723 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10728 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10765 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10778 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10822 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10889 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10897 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10917 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10922 | 14 | — | 0160-examples.js |
| runStarter | 10936 | 6 | nextOpts | 0160-examples.js |
| useExample | 11084 | 5 | — | 0160-examples.js |
| openExamples | 11089 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11123 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11158 | 7 | — | 0170-catalogs.js |
| catName | 11202 | 1 | — | 0170-catalogs.js |
| openCatalog | 11337 | 73 | — | 0170-catalogs.js |
| catalogRow | 11410 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11443 | 11 | — | 0170-catalogs.js |
| useItem | 11454 | 5 | — | 0170-catalogs.js |
| unitText | 11496 | 5 | — | 0170-catalogs.js |
| loadSugData | 11501 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11508 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11536 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11547 | 15 | — | 0170-catalogs.js |
| unitsIn | 11564 | 14 | — | 0170-catalogs.js |
| unitNote | 11578 | 1 | — | 0170-catalogs.js |
| conversionChips | 11580 | 13 | — | 0170-catalogs.js |
| nameChips | 11595 | 40 | — | 0170-catalogs.js |
| unitCategory | 11636 | 4 | — | 0170-catalogs.js |
| showSuggest | 11640 | 11 | — | 0170-catalogs.js |
| applySuggest | 11652 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11673 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11713 | 62 | — | 0170-catalogs.js |
| argContext | 11780 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11798 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11833 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11861 | 1 | — | 0180-plot.js |
| topParts | 11863 | 12 | — | 0180-plot.js |
| topEquals | 11876 | 9 | — | 0180-plot.js |
| lineItems | 11888 | 28 | — | 0180-plot.js |
| equal2dKey | 11920 | 1 | — | 0180-plot.js |
| equal2dFor | 11921 | 9 | — | 0180-plot.js |
| plotItems | 11930 | 7 | — | 0180-plot.js |
| boxKind | 11938 | 1 | — | 0180-plot.js |
| tRange | 11940 | 1 | — | 0180-plot.js |
| sampleCurve | 11942 | 27 | — | 0180-plot.js |
| marchCells | 11971 | 48 | — | 0180-plot.js |
| gridAxis | 12019 | 1 | — | 0180-plot.js |
| computeImplicit | 12021 | 45 | — | 0180-plot.js |
| implicitWindow | 12067 | 8 | — | 0180-plot.js |
| shownExpr | 12078 | 1 | — | 0180-plot.js |
| setItems | 12079 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12116 | 1 | — | 0190-sliders.js |
| sliderLetters | 12118 | 13 | — | 0190-sliders.js |
| withSliders | 12132 | 4 | — | 0190-sliders.js |
| sliderOf | 12139 | 9 | — | 0190-sliders.js |
| sliderSet | 12148 | 5 | — | 0190-sliders.js |
| sliderNum | 12154 | 5 | — | 0190-sliders.js |
| sliderValues | 12159 | 5 | — | 0190-sliders.js |
| sliderShown | 12164 | 1 | — | 0190-sliders.js |
| sliderBox | 12167 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12293 | 22 | — | 0190-sliders.js |
| sliderGif | 12317 | 39 | — | 0190-sliders.js |
| frameWithBand | 12357 | 12 | — | 0190-sliders.js |
| closedCurve | 12371 | 6 | — | 0190-sliders.js |
| selfCrossings | 12383 | 35 | — | 0190-sliders.js |
| crossesItself | 12418 | 38 | — | 0190-sliders.js |
| overlapShare | 12459 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12495 | 1 | — | 0190-sliders.js |
| curveValue | 12496 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12510 | 23 | — | 0190-sliders.js |
| computeCurves | 12533 | 9 | — | 0190-sliders.js |
| curvesBox | 12543 | 8 | — | 0190-sliders.js |
| drawCurves | 12551 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12571 | 10 | — | 0190-sliders.js |
| openPlot | 12581 | 174 | — | 0190-sliders.js |
| openPlotWith | 12763 | 30 | — | 0190-sliders.js |
| askEngine | 12799 | 4 | — | 0190-sliders.js |
| numValue | 12807 | 4 | — | 0190-sliders.js |
| exactText | 12812 | 4 | — | 0190-sliders.js |
| applyPending | 12817 | 35 | — | 0190-sliders.js |
| compute | 12852 | 84 | — | 0190-sliders.js |
| autoView | 12936 | 50 | — | 0190-sliders.js |
| ctlRoom | 12987 | 4 | — | 0190-sliders.js |
| withoutRoom | 12992 | 5 | — | 0190-sliders.js |
| gifRoom | 12998 | 5 | — | 0190-sliders.js |
| niceStep | 13003 | 6 | — | 0190-sliders.js |
| engineNum | 13010 | 3 | — | 0190-sliders.js |
| fmt | 13014 | 7 | — | 0190-sliders.js |
| gridValues | 13023 | 8 | — | 0190-sliders.js |
| viewOk | 13032 | 4 | — | 0190-sliders.js |
| draw | 13036 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13147 | 27 | — | 0190-sliders.js |
| shortValue | 13176 | 10 | — | 0190-sliders.js |
| zoom | 13186 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13217 | 134 | — | 0190-sliders.js |
| showPoint | 13351 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13377 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13423 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13424 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13429 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13445 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13449 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13450 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13465 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13491 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13498 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13513 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13554 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13561 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13570 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13581 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13592 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13603 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13627 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13640 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13661 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13668 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13675 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13694 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13714 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13727 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13756 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13761 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13784 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13803 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13826 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13832 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13839 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13858 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13884 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13896 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13909 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13916 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13917 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13919 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13920 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13926 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13943 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13970 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14037 | 56 | — | 0230-area.js |
| syncAreaBox | 14094 | 8 | — | 0230-area.js |
| setAreaOpen | 14104 | 11 | — | 0230-area.js |
| revToggled | 14117 | 11 | — | 0230-area.js |
| revFailed | 14136 | 6 | — | 0230-area.js |
| revLit | 14142 | 1 | — | 0230-area.js |
| revTo3d | 14143 | 25 | — | 0230-area.js |
| revHint | 14170 | 5 | — | 0230-area.js |
| revReady | 14177 | 7 | — | 0230-area.js |
| buildShapes | 14188 | 27 | — | 0230-area.js |
| buildShapes2d | 14215 | 1 | — | 0230-area.js |
| drawShape2d | 14218 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14229 | 19 | — | 0230-area.js |
| areaG | 14248 | 1 | — | 0230-area.js |
| areaTyped | 14252 | 1 | — | 0230-area.js |
| areaPairChanged | 14253 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14320 | 16 | — | 0230-area.js |
| findCrossings | 14338 | 32 | — | 0230-area.js |
| niceNumber | 14372 | 14 | — | 0230-area.js |
| short | 14386 | 1 | — | 0230-area.js |
| numberPart | 14388 | 4 | — | 0230-area.js |
| splitRoots | 14393 | 8 | — | 0230-area.js |
| computeArea | 14404 | 9 | — | 0230-area.js |
| areaKey | 14414 | 4 | — | 0230-area.js |
| showAreaMode | 14418 | 7 | — | 0230-area.js |
| setAreaMode | 14425 | 11 | — | 0230-area.js |
| revealArea | 14437 | 9 | — | 0230-area.js |
| computeAreaOnly | 14447 | 72 | — | 0230-area.js |
| numberPartVec | 14519 | 1 | — | 0230-area.js |
| seriesY | 14522 | 11 | — | 0230-area.js |
| drawArea | 14533 | 88 | — | 0230-area.js |
| fmtK | 14622 | 5 | — | 0230-area.js |
| revState | 14628 | 4 | — | 0230-area.js |
| revUndoable | 14632 | 12 | — | 0230-area.js |
| revRestore | 14644 | 7 | — | 0230-area.js |
| revOpen | 14652 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14671 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14672 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14674 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14677 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14686 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14689 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14701 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14735 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14742 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14750 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14770 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14780 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14784 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14839 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14841 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14979 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15006 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15085 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15227 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15259 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15272 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15288 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15289 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15291 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15303 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15316 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15323 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15327 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15338 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15544 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15561 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15727 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15745 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15748 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15772 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15792 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15799 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15824 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15837 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15903 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16016 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16051 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16064 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16093 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16115 | 1 | — | 0260-volume.js |
| shapeTo3d | 16117 | 7 | — | 0260-volume.js |
| buildVolume3d | 16124 | 141 | — | 0260-volume.js |
| volumeAuto | 16267 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16279 | 5 | — | 0260-volume.js |
| drawSphere | 16286 | 25 | — | 0260-volume.js |
| clearVolume | 16312 | 8 | — | 0260-volume.js |
| setVolumeShade | 16322 | 14 | — | 0260-volume.js |
| solidNow | 16344 | 7 | — | 0260-volume.js |
| showSolidValues | 16351 | 17 | — | 0260-volume.js |
| solidRefresh | 16369 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16374 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16381 | 30 | — | 0260-volume.js |
| volumeSetup | 16412 | 10 | — | 0260-volume.js |
| realRegion | 16432 | 9 | — | 0260-volume.js |
| findRealRegion | 16441 | 58 | — | 0260-volume.js |
| signChanges | 16500 | 9 | — | 0260-volume.js |
| polar | 16509 | 1 | — | 0260-volume.js |
| regionExpr | 16512 | 6 | — | 0260-volume.js |
| regionNumeric | 16520 | 10 | — | 0260-volume.js |
| regionDigits | 16531 | 1 | — | 0260-volume.js |
| regionExact | 16537 | 1 | — | 0260-volume.js |
| regionIntegral | 16540 | 9 | — | 0260-volume.js |
| aboutValue | 16550 | 1 | — | 0260-volume.js |
| computeVolume | 16553 | 32 | — | 0260-volume.js |
| encOffer | 16588 | 9 | — | 0260-volume.js |
| computeSurface | 16599 | 64 | — | 0260-volume.js |
| encD | 16686 | 1 | — | 0260-volume.js |
| encGrid | 16688 | 5 | — | 0260-volume.js |
| encParts | 16694 | 22 | — | 0260-volume.js |
| encEdge | 16718 | 14 | — | 0260-volume.js |
| nearSimples | 16733 | 12 | — | 0260-volume.js |
| nearSimple | 16745 | 1 | — | 0260-volume.js |
| shiftSq | 16747 | 1 | — | 0260-volume.js |
| encValues | 16749 | 1 | — | 0260-volume.js |
| encRound | 16751 | 39 | — | 0260-volume.js |
| encRect | 16792 | 33 | — | 0260-volume.js |
| encSum | 16827 | 28 | — | 0260-volume.js |
| encNumeric | 16857 | 6 | — | 0260-volume.js |
| encText | 16864 | 12 | — | 0260-volume.js |
| encExpr | 16878 | 13 | — | 0260-volume.js |
| encIntegral | 16893 | 20 | — | 0260-volume.js |
| encRegion | 16916 | 34 | — | 0260-volume.js |
| computeEnclosed | 16951 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17040 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17041 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17055 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17072 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17074 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17173 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17245 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17262 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17262 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17264 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17271 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17286 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17294 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17300 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17334 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17344 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17355 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17439 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17445 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17463 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17536 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17538 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17547 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17572 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17603 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17669 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17689 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17702 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17713 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17714 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17720 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17770 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17771 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17777 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17801 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17810 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17841 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17848 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17851 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17858 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17876 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17880 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17895 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17900 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17901 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18076 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18089 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18139 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18147 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18163 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18197 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18215 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18216 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18223 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18229 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18241 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18246 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18261 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18280 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18301 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18351 | 10 | — | 0290-3d-plot-1.js |
| labText | 18362 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18365 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18366 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18377 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18392 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18397 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18416 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18431 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18460 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18462 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18464 | 1 | — | 0290-3d-plot-1.js |
| digits | 18466 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18476 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18480 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18487 | 29 | — | 0290-3d-plot-1.js |
| digText | 18517 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18526 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18528 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18530 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18534 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18546 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18626 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18635 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18651 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18658 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18822 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18849 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18878 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18899 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18911 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18924 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18937 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18997 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19000 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19029 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19107 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19138 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19180 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19226 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19233 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19239 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19248 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19253 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19259 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19260 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19261 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19265 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19266 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19267 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19275 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19327 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19351 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19408 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19438 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19469 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19493 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19500 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19555 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19562 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19773 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19792 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19835 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19838 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19839 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19841 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19845 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19851 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19966 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20014 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20034 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20169 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20182 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20239 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20360 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20525 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20568 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20768 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20789 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20791 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20802 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20821 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20852 | 1 | — | 0310-3d-plot-3.js |
| pp | 20854 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20857 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20864 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20874 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20881 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20919 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20959 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20967 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20974 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21004 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21006 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21013 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21030 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21044 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21119 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21234 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21304 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21333 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21386 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21411 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21470 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21482 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21734 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21738 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22521 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22534 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22555 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22586 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22806 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22807 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22809 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22818 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22819 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22821 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22824 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22825 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22831 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22842 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22843 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22856 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22889 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22901 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22944 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22968 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22989 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23004 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23024 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23049 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23059 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23082 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23111 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23633 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23639 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23641 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23660 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23718 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23722 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23728 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23736 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23748 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23948 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23951 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23954 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23955 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23956 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23982 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23989 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24001 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24010 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24030 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24053 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24059 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24063 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24082 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24120 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24164 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24198 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24200 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24201 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24207 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24209 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24221 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24234 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24246 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24257 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24276 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24289 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24311 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24318 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24330 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24335 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24380 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24408 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24423 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24460 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24528 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24737 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24762 | 14 | — | 0380-user-definitions.js |
| noteNames | 24777 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24793 | 26 | — | 0380-user-definitions.js |
| renameDef | 24823 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24832 | 1 | — | 0380-user-definitions.js |
| openDefs | 24833 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 24980 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24988 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25006 | 9 | — | 0390-exchange-rates.js |
| openRates | 25015 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25049 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25056 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25067 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25077 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25112 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25127 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25138 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25151 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25162 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25198 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25211 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25218 | 12 | — | 0400-history-search-selection.js |
| selMore | 25230 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25260 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25265 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25276 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25280 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25293 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25298 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25323 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25348 | 12 | — | 0410-memory-keys.js |
| showMemory | 25360 | 4 | — | 0410-memory-keys.js |
| memOp | 25364 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25416 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25433 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25443 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25449 | 5 | — | 0420-what-is-new.js |
| closeNews | 25456 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25457 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25502 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25525 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25526 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25529 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25540 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25542 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25571 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25581 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25586 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25595 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25645 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25647 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25663 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25672 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25680 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25697 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25719 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25737 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25744 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25760 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25763 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25769 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25778 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25788 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25799 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25822 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25843 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25844 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25858 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25864 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25870 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25885 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 25989 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 25996 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26024 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26030 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26039 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26046 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26055 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26060 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26065 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26066 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26067 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26076 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26081 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26092 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26099 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26123 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26126 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26143 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26174 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26181 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26184 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26187 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26191 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26202 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26221 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26436 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26454 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26456 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26464 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26467 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26476 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26483 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26490 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26518 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26519 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26523 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26535 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26549 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26611 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26644 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26733 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26746 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26779 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26842 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26844 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26880 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26887 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26889 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26890 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26892 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26892 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26893 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26895 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26897 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26898 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26901 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26905 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26905 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26907 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26908 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26909 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26911 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26913 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26926 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26932 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26935 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26936 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26940 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27001 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27011 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27021 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27124 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27199 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27249 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27322 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27362 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27367 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27373 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27431 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27438 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27440 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27460 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27461 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27462 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27464 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27468 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27514 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27529 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27533 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27539 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27545 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27591 | 1 | — | 0450-conversion.js |
| fuelFrom | 27592 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27595 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27614 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27616 | 5 | — | 0460-statistics-1.js |
| statNum | 27622 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27637 | 5 | — | 0460-statistics-1.js |
| statVal | 27646 | 4 | — | 0460-statistics-1.js |
| statPlain | 27657 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27678 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27690 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27701 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27714 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27721 | 4 | — | 0460-statistics-1.js |
| statMedian | 27731 | 1 | — | 0460-statistics-1.js |
| statSum | 27735 | 5 | — | 0460-statistics-1.js |
| statOne | 27741 | 17 | — | 0460-statistics-1.js |
| allSame | 27761 | 1 | — | 0460-statistics-1.js |
| statLine | 27764 | 17 | — | 0460-statistics-1.js |
| statR2 | 27783 | 10 | — | 0460-statistics-1.js |
| statModels | 27794 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27913 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27923 | 14 | — | 0460-statistics-1.js |
| slipKey | 27965 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27967 | 155 | — | 0460-statistics-1.js |
| importDecode | 28137 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28154 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28175 | 7 | — | 0460-statistics-1.js |
| importParse | 28183 | 33 | — | 0460-statistics-1.js |
| importFailText | 28216 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28227 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28242 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28317 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28342 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28348 | 2 | — | 0460-statistics-1.js |
| noteWord | 28351 | 1 | — | 0460-statistics-1.js |
| noteUses | 28353 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28362 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29013 | 9 | — | 0460-statistics-1.js |
| DISTS | 29023 | 7 | — | 0460-statistics-1.js |
| distCheck | 29032 | 7 | — | 0460-statistics-1.js |
| distPdf | 29040 | 14 | — | 0460-statistics-1.js |
| distMoments | 29055 | 7 | — | 0470-statistics-2.js |
| distRange | 29062 | 8 | — | 0470-statistics-2.js |
| distExpr | 29076 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29093 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29136 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29164 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29180 | 8 | — | 0470-statistics-2.js |
| tickNum | 29188 | 1 | — | 0470-statistics-2.js |
| binStep | 29192 | 10 | — | 0470-statistics-2.js |
| statPoly | 29203 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29224 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29226 | 1 | — | 0470-statistics-2.js |
| statsWith | 29230 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29236 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29936 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30299 | 1 | — | 0480-tools-1.js |
| toolMatches | 30300 | 6 | — | 0480-tools-1.js |
| toolTexts | 30311 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30324 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30333 | 4 | — | 0480-tools-1.js |
| toolMoment | 30342 | 1 | — | 0480-tools-1.js |
| toolCopy | 30343 | 1 | — | 0480-tools-1.js |
| toolKeep | 30344 | 1 | — | 0480-tools-1.js |
| toolMemo | 30346 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30347 | 1 | — | 0480-tools-1.js |
| itApi | 30348 | 8 | — | 0480-tools-1.js |
| loadCAD | 30357 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30363 | 4 | — | 0480-tools-1.js |
| cadApi | 30367 | 12 | — | 0480-tools-1.js |
| openCAD | 30379 | 4 | — | 0480-tools-1.js |
| pickCad | 30385 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30410 | 8 | — | 0480-tools-1.js |
| cadArrived | 30418 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30445 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30448 | 4 | — | 0480-tools-1.js |
| arApi | 30454 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30461 | 3 | — | 0480-tools-1.js |
| loadTech | 30467 | 4 | — | 0480-tools-1.js |
| jsonOf | 30471 | 1 | — | 0480-tools-1.js |
| techApi | 30472 | 23 | — | 0480-tools-1.js |
| openTech | 30495 | 3 | — | 0480-tools-1.js |
| addToolLine | 30500 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30511 | 1 | — | 0480-tools-1.js |
| itKindOf | 30516 | 15 | — | 0480-tools-1.js |
| itWork | 30531 | 4 | — | 0480-tools-1.js |
| itPreview | 30536 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30544 | 6 | — | 0480-tools-1.js |
| updateItBand | 30553 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30569 | 3 | — | 0480-tools-1.js |
| useTool | 30572 | 11 | — | 0480-tools-1.js |
| toolRow | 30583 | 5 | — | 0480-tools-1.js |
| openTools | 30588 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30631 | 2 | — | 0480-tools-1.js |
| PV | 30634 | 23 | — | 0480-tools-1.js |
| PHYS | 30659 | 144 | — | 0480-tools-1.js |
| sigDigits | 30804 | 8 | — | 0480-tools-1.js |
| sigRound | 30814 | 13 | — | 0480-tools-1.js |
| unitShow | 30828 | 1 | — | 0480-tools-1.js |
| supNum | 30829 | 1 | — | 0480-tools-1.js |
| unitDim | 30832 | 8 | — | 0480-tools-1.js |
| physValue | 30842 | 11 | — | 0480-tools-1.js |
| physParse | 30854 | 6 | — | 0480-tools-1.js |
| physSolve | 30861 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30901 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31098 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31099 | 1 | — | 0480-tools-1.js |
| prRng | 31102 | 5 | — | 0480-tools-1.js |
| prGcd | 31107 | 1 | — | 0480-tools-1.js |
| prQ | 31108 | 1 | — | 0480-tools-1.js |
| prQtext | 31109 | 1 | — | 0480-tools-1.js |
| prPoly | 31112 | 9 | — | 0480-tools-1.js |
| prMake | 31122 | 75 | — | 0480-tools-1.js |
| prSteps | 31198 | 1 | — | 0480-tools-1.js |
| prAsk | 31199 | 6 | — | 0480-tools-1.js |
| prAnswer | 31206 | 8 | — | 0480-tools-1.js |
| prParts | 31215 | 7 | — | 0480-tools-1.js |
| prJudge | 31223 | 23 | — | 0480-tools-1.js |
| prHint | 31247 | 11 | — | 0480-tools-1.js |
| prRedo | 31258 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31259 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31260 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31264 | 2 | — | 0480-tools-1.js |
| prIsIT | 31266 | 1 | — | 0480-tools-1.js |
| prSub | 31267 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31268 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31269 | 76 | — | 0480-tools-1.js |
| prAskIT | 31345 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31371 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31383 | 18 | — | 0480-tools-1.js |
| prHintIT | 31402 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31430 | 32 | — | 0480-tools-1.js |
| itGoName | 31578 | 6 | — | 0490-tools-2.js |
| itGo | 31584 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31589 | 23 | — | 0490-tools-2.js |
| openITIndex | 31612 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31626 | 13 | — | 0490-tools-2.js |
| prPrint | 31639 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31649 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31759 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31843 | 1 | — | 0490-tools-2.js |
| cardOf | 31852 | 1 | — | 0490-tools-2.js |
| levelName | 31853 | 1 | — | 0490-tools-2.js |
| openLearn | 31854 | 30 | — | 0490-tools-2.js |
| cardGraph | 31885 | 34 | — | 0490-tools-2.js |
| cardExample | 31922 | 18 | — | 0490-tools-2.js |
| cardSection | 31940 | 1 | — | 0490-tools-2.js |
| symLearned | 31957 | 1 | — | 0490-tools-2.js |
| symDictInto | 31958 | 26 | — | 0490-tools-2.js |
| symExample | 31986 | 5 | — | 0490-tools-2.js |
| symSlider | 31992 | 25 | — | 0490-tools-2.js |
| openSymCard | 32018 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32045 | 33 | — | 0490-tools-2.js |
| openCard | 32079 | 34 | — | 0490-tools-2.js |
| autoArgs | 32114 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32124 | 27 | — | 0490-tools-2.js |
| keyWhere | 32155 | 8 | — | 0490-tools-2.js |
| howShown | 32163 | 1 | — | 0490-tools-2.js |
| howGo | 32164 | 1 | — | 0490-tools-2.js |
| howRow | 32165 | 9 | — | 0490-tools-2.js |
| cardForLine | 32175 | 24 | — | 0490-tools-2.js |
| cardKeys | 32200 | 1 | — | 0490-tools-2.js |
| cardHow | 32205 | 7 | — | 0490-tools-2.js |
| lsE | 32213 | 1 | — | 0490-tools-2.js |
| lsS | 32214 | 1 | — | 0490-tools-2.js |
| lessonFill | 32225 | 10 | — | 0490-tools-2.js |
| prHow | 32236 | 1 | — | 0490-tools-2.js |
| unitSheet | 32239 | 10 | — | 0490-tools-2.js |
| newestLine | 32252 | 1 | — | 0490-tools-2.js |
| openToolId | 32253 | 1 | — | 0490-tools-2.js |
| open3dTry | 32254 | 7 | — | 0490-tools-2.js |
| needLine | 32261 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32262 | 36 | — | 0490-tools-2.js |
| openAppCard | 32298 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32317 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32322 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32330 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32342 | 8 | — | 0500-lists.js |
| openLists | 32350 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32360 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32413 | 2 | — | 0510-result-actions.js |
| copyActs | 32415 | 1 | — | 0510-result-actions.js |
| valueSheet | 32416 | 6 | — | 0510-result-actions.js |
| resultSheet | 32424 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32438 | 7 | — | 0510-result-actions.js |
| keepResult | 32450 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32611 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32813 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32846 | 10 | — | 0520-settings.js |
| fitBar | 32860 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32871 | 10 | — | 0520-settings.js |
| precisionSheet | 32882 | 14 | — | 0520-settings.js |
| cycle | 32896 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32922 | 5 | — | 0530-about.js |
| shareApp | 32928 | 6 | — | 0530-about.js |
| sendFeedback | 32936 | 9 | — | 0530-about.js |
| openAbout | 32945 | 51 | — | 0530-about.js |
| loadLicenses | 32997 | 10 | — | 0530-about.js |
| openLicenses | 33007 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33040 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33077 | 5 | — | 0540-pro.js |
| openTerms | 33085 | 1 | — | 0540-pro.js |
| cautionLine | 33091 | 4 | — | 0540-pro.js |
| joinSentences | 33096 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33101 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33113 | 1 | — | 0540-pro.js |
| PRO_LINE | 33115 | 24 | — | 0540-pro.js |
| PRO_INFO | 33140 | 32 | — | 0540-pro.js |
| proFeatures | 33176 | 7 | — | 0540-pro.js |
| proIco | 33206 | 6 | — | 0540-pro.js |
| freeFeatures | 33213 | 6 | — | 0540-pro.js |
| openPro | 33219 | 7 | — | 0540-pro.js |
| proStrip | 33230 | 18 | — | 0540-pro.js |
| fillPro | 33248 | 78 | — | 0540-pro.js |
| buyPro | 33326 | 4 | — | 0540-pro.js |
| restorePro | 33330 | 5 | — | 0540-pro.js |
| proChanged | 33336 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33352 | 30 | — | 0550-export.js |
| plainNumber | 33383 | 5 | — | 0550-export.js |
| clearHistImport | 33396 | 4 | histImport | 0550-export.js |
| importHistory | 33400 | 6 | histImport | 0550-export.js |
| fitFormOk | 33420 | 1 | — | 0550-export.js |
| histArith | 33421 | 16 | — | 0550-export.js |
| histValueOk | 33437 | 1 | — | 0550-export.js |
| histDec | 33445 | 1 | — | 0550-export.js |
| histKindCell | 33451 | 1 | — | 0550-export.js |
| histSolFits | 33457 | 7 | — | 0550-export.js |
| histValueFits | 33467 | 14 | — | 0550-export.js |
| histToolFromFile | 33485 | 15 | — | 0550-export.js |
| histKeyExpr | 33501 | 1 | — | 0550-export.js |
| histFromComma | 33503 | 7 | — | 0550-export.js |
| histFromFile | 33514 | 6 | — | 0550-export.js |
| histExprFromFile | 33523 | 4 | — | 0550-export.js |
| histMinute | 33529 | 1 | — | 0550-export.js |
| histFileSame | 33542 | 21 | — | 0550-export.js |
| histAnswerKey | 33566 | 6 | — | 0550-export.js |
| histSameLine | 33572 | 7 | — | 0550-export.js |
| renumberRead | 33583 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33596 | 6 | — | 0550-export.js |
| parseHistoryFile | 33603 | 66 | — | 0550-export.js |
| histCsvKey | 33676 | 1 | — | 0550-export.js |
| readHistoryFile | 33685 | 66 | histPinned | 0550-export.js |
| historyFileText | 33755 | 1 | — | 0550-export.js |
| exportHistory | 33758 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33789 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33794 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33802 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33812 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33818 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33827 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33845 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33875 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33898 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33905 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33940 | 7 | — | 0570-back-pause.js |
| resetKeys | 33951 | 20 | — | 0570-back-pause.js |
| resetSheet | 33971 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33996 | 12 | — | 0570-back-pause.js |
| undoReady | 34010 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34014 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34016 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34019 | 7 | — | 0570-back-pause.js |
| resetAll | 34026 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34056 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34062 | 10 | — | 0570-back-pause.js |
| resetUndo | 34072 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34132 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34141 | 9 | — | 0570-back-pause.js |
| plainObj | 34150 | 1 | — | 0570-back-pause.js |
| nameOk | 34152 | 1 | — | 0570-back-pause.js |
| textOk | 34153 | 1 | — | 0570-back-pause.js |
| defVarOk | 34154 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34155 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34158 | 2 | — | 0570-back-pause.js |
| backupValue | 34161 | 50 | — | 0570-back-pause.js |
| backupCheck | 34214 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34263 | 4 | — | 0570-back-pause.js |
| utf8Size | 34288 | 10 | — | 0570-back-pause.js |
| megabytes | 34298 | 1 | — | 0570-back-pause.js |
| groupedInt | 34299 | 1 | — | 0570-back-pause.js |
| backupOver | 34301 | 35 | — | 0570-back-pause.js |
| backupData | 34337 | 23 | — | 0570-back-pause.js |
| backupExport | 34360 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34397 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34411 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34429 | 13 | — | 0570-back-pause.js |
| backupArrived | 34443 | 7 | — | 0570-back-pause.js |
| backupSheet | 34451 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34481 | 12 | — | 0570-back-pause.js |
| backupApply | 34493 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34541 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34542 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34575 | 3 | — | 0580-boot.js |
| activeSkin | 34578 | 1 | — | 0580-boot.js |
| skinFace | 34580 | 6 | — | 0580-boot.js |
| openSettingAt | 34587 | 8 | — | 0580-boot.js |
| openThemes | 34596 | 5 | — | 0580-boot.js |
| closeSkinTip | 34606 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34607 | 21 | skinTip | 0580-boot.js |
| tellBars | 34631 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34641 | 7 | — | 0580-boot.js |
| addKeyHint | 34649 | 4 | — | 0580-boot.js |
| syncKeyHints | 34653 | 6 | — | 0580-boot.js |
| fitKeyHints | 34661 | 13 | — | 0580-boot.js |
| applyTheme | 34675 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34706 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34730 | 20 | — | 0580-boot.js |
| chooseLanguage | 34753 | 5 | — | 0580-boot.js |
| langAutoLabel | 34759 | 5 | — | 0580-boot.js |
| langAutoNote | 34764 | 1 | — | 0580-boot.js |
| setLanguage | 34765 | 25 | — | 0580-boot.js |
| boot | 34814 | 28 | — | 0580-boot.js |
| startupMark | 34847 | 8 | — | 0580-boot.js |
| startEngine | 34855 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
