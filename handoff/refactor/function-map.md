# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,953、ページの関数の一番上の関数 1,529、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21759 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29277 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28403 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23132 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21503 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4836 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26262 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24549 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15359 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32652 | 202 | settings | 0520-settings.js |
| liquidPaint | 20589 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23769 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8315 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30942 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19583 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12602 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17922 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15582 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18679 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20381 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29977 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28008 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24854 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30700 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16145 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15106 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14862 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13238 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20055 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4272 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10606 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26492 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10046 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25026 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7475 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25132 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28281 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11491 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34581 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4813 | 3 | 2 | commit, commitWork |
| stopping | 4813 | 3 | 2 | commit, commitWork |
| skinTip | 34646 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4813 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10937 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11491 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11491 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33434 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25712 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7475 | 3 | 1 | renderHistory |
| engineName | 32953 | 3 | 1 | startEngine |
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
| applyHistEdit | 10474 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10598 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10607 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10624 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10633 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10654 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10660 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10681 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10687 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10697 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10712 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10744 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10749 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10786 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10799 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10843 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10910 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10918 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10938 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10943 | 14 | — | 0160-examples.js |
| runStarter | 10957 | 6 | nextOpts | 0160-examples.js |
| useExample | 11105 | 5 | — | 0160-examples.js |
| openExamples | 11110 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11144 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11179 | 7 | — | 0170-catalogs.js |
| catName | 11223 | 1 | — | 0170-catalogs.js |
| openCatalog | 11358 | 73 | — | 0170-catalogs.js |
| catalogRow | 11431 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11464 | 11 | — | 0170-catalogs.js |
| useItem | 11475 | 5 | — | 0170-catalogs.js |
| unitText | 11517 | 5 | — | 0170-catalogs.js |
| loadSugData | 11522 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11529 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11557 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11568 | 15 | — | 0170-catalogs.js |
| unitsIn | 11585 | 14 | — | 0170-catalogs.js |
| unitNote | 11599 | 1 | — | 0170-catalogs.js |
| conversionChips | 11601 | 13 | — | 0170-catalogs.js |
| nameChips | 11616 | 40 | — | 0170-catalogs.js |
| unitCategory | 11657 | 4 | — | 0170-catalogs.js |
| showSuggest | 11661 | 11 | — | 0170-catalogs.js |
| applySuggest | 11673 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11694 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11734 | 62 | — | 0170-catalogs.js |
| argContext | 11801 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11819 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11854 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11882 | 1 | — | 0180-plot.js |
| topParts | 11884 | 12 | — | 0180-plot.js |
| topEquals | 11897 | 9 | — | 0180-plot.js |
| lineItems | 11909 | 28 | — | 0180-plot.js |
| equal2dKey | 11941 | 1 | — | 0180-plot.js |
| equal2dFor | 11942 | 9 | — | 0180-plot.js |
| plotItems | 11951 | 7 | — | 0180-plot.js |
| boxKind | 11959 | 1 | — | 0180-plot.js |
| tRange | 11961 | 1 | — | 0180-plot.js |
| sampleCurve | 11963 | 27 | — | 0180-plot.js |
| marchCells | 11992 | 48 | — | 0180-plot.js |
| gridAxis | 12040 | 1 | — | 0180-plot.js |
| computeImplicit | 12042 | 45 | — | 0180-plot.js |
| implicitWindow | 12088 | 8 | — | 0180-plot.js |
| shownExpr | 12099 | 1 | — | 0180-plot.js |
| setItems | 12100 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12137 | 1 | — | 0190-sliders.js |
| sliderLetters | 12139 | 13 | — | 0190-sliders.js |
| withSliders | 12153 | 4 | — | 0190-sliders.js |
| sliderOf | 12160 | 9 | — | 0190-sliders.js |
| sliderSet | 12169 | 5 | — | 0190-sliders.js |
| sliderNum | 12175 | 5 | — | 0190-sliders.js |
| sliderValues | 12180 | 5 | — | 0190-sliders.js |
| sliderShown | 12185 | 1 | — | 0190-sliders.js |
| sliderBox | 12188 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12314 | 22 | — | 0190-sliders.js |
| sliderGif | 12338 | 39 | — | 0190-sliders.js |
| frameWithBand | 12378 | 12 | — | 0190-sliders.js |
| closedCurve | 12392 | 6 | — | 0190-sliders.js |
| selfCrossings | 12404 | 35 | — | 0190-sliders.js |
| crossesItself | 12439 | 38 | — | 0190-sliders.js |
| overlapShare | 12480 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12516 | 1 | — | 0190-sliders.js |
| curveValue | 12517 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12531 | 23 | — | 0190-sliders.js |
| computeCurves | 12554 | 9 | — | 0190-sliders.js |
| curvesBox | 12564 | 8 | — | 0190-sliders.js |
| drawCurves | 12572 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12592 | 10 | — | 0190-sliders.js |
| openPlot | 12602 | 174 | — | 0190-sliders.js |
| openPlotWith | 12784 | 30 | — | 0190-sliders.js |
| askEngine | 12820 | 4 | — | 0190-sliders.js |
| numValue | 12828 | 4 | — | 0190-sliders.js |
| exactText | 12833 | 4 | — | 0190-sliders.js |
| applyPending | 12838 | 35 | — | 0190-sliders.js |
| compute | 12873 | 84 | — | 0190-sliders.js |
| autoView | 12957 | 50 | — | 0190-sliders.js |
| ctlRoom | 13008 | 4 | — | 0190-sliders.js |
| withoutRoom | 13013 | 5 | — | 0190-sliders.js |
| gifRoom | 13019 | 5 | — | 0190-sliders.js |
| niceStep | 13024 | 6 | — | 0190-sliders.js |
| engineNum | 13031 | 3 | — | 0190-sliders.js |
| fmt | 13035 | 7 | — | 0190-sliders.js |
| gridValues | 13044 | 8 | — | 0190-sliders.js |
| viewOk | 13053 | 4 | — | 0190-sliders.js |
| draw | 13057 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13168 | 27 | — | 0190-sliders.js |
| shortValue | 13197 | 10 | — | 0190-sliders.js |
| zoom | 13207 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13238 | 134 | — | 0190-sliders.js |
| showPoint | 13372 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13398 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13444 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13445 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13450 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13466 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13470 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13471 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13486 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13512 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13519 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13534 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13582 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13591 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13613 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13624 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13648 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13661 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13682 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13696 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13715 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13733 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13735 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13748 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13775 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13777 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13782 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13795 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13803 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13805 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13824 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13847 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13853 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13860 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13879 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13905 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13917 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13930 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13937 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13938 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13940 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13941 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13947 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13964 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13991 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14058 | 56 | — | 0230-area.js |
| syncAreaBox | 14115 | 8 | — | 0230-area.js |
| setAreaOpen | 14125 | 11 | — | 0230-area.js |
| revToggled | 14138 | 11 | — | 0230-area.js |
| revFailed | 14157 | 6 | — | 0230-area.js |
| revLit | 14163 | 1 | — | 0230-area.js |
| revTo3d | 14164 | 25 | — | 0230-area.js |
| revHint | 14191 | 5 | — | 0230-area.js |
| revReady | 14198 | 7 | — | 0230-area.js |
| buildShapes | 14209 | 27 | — | 0230-area.js |
| buildShapes2d | 14236 | 1 | — | 0230-area.js |
| drawShape2d | 14239 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14250 | 19 | — | 0230-area.js |
| areaG | 14269 | 1 | — | 0230-area.js |
| areaTyped | 14273 | 1 | — | 0230-area.js |
| areaPairChanged | 14274 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14341 | 16 | — | 0230-area.js |
| findCrossings | 14359 | 32 | — | 0230-area.js |
| niceNumber | 14393 | 14 | — | 0230-area.js |
| short | 14407 | 1 | — | 0230-area.js |
| numberPart | 14409 | 4 | — | 0230-area.js |
| splitRoots | 14414 | 8 | — | 0230-area.js |
| computeArea | 14425 | 9 | — | 0230-area.js |
| areaKey | 14435 | 4 | — | 0230-area.js |
| showAreaMode | 14439 | 7 | — | 0230-area.js |
| setAreaMode | 14446 | 11 | — | 0230-area.js |
| revealArea | 14458 | 9 | — | 0230-area.js |
| computeAreaOnly | 14468 | 72 | — | 0230-area.js |
| numberPartVec | 14540 | 1 | — | 0230-area.js |
| seriesY | 14543 | 11 | — | 0230-area.js |
| drawArea | 14554 | 88 | — | 0230-area.js |
| fmtK | 14643 | 5 | — | 0230-area.js |
| revState | 14649 | 4 | — | 0230-area.js |
| revUndoable | 14653 | 12 | — | 0230-area.js |
| revRestore | 14665 | 7 | — | 0230-area.js |
| revOpen | 14673 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14692 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14693 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14695 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14698 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14707 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14710 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14722 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14756 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14763 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14771 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14791 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14801 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14805 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14860 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14862 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15000 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15027 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15106 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15248 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15280 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15293 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15309 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15310 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15312 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15324 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15337 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15344 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15348 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15359 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15565 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15582 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15748 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15766 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15769 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15793 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15813 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15820 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15845 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15858 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15924 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16037 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16072 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16085 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16114 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16136 | 1 | — | 0260-volume.js |
| shapeTo3d | 16138 | 7 | — | 0260-volume.js |
| buildVolume3d | 16145 | 141 | — | 0260-volume.js |
| volumeAuto | 16288 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16300 | 5 | — | 0260-volume.js |
| drawSphere | 16307 | 25 | — | 0260-volume.js |
| clearVolume | 16333 | 8 | — | 0260-volume.js |
| setVolumeShade | 16343 | 14 | — | 0260-volume.js |
| solidNow | 16365 | 7 | — | 0260-volume.js |
| showSolidValues | 16372 | 17 | — | 0260-volume.js |
| solidRefresh | 16390 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16395 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16402 | 30 | — | 0260-volume.js |
| volumeSetup | 16433 | 10 | — | 0260-volume.js |
| realRegion | 16453 | 9 | — | 0260-volume.js |
| findRealRegion | 16462 | 58 | — | 0260-volume.js |
| signChanges | 16521 | 9 | — | 0260-volume.js |
| polar | 16530 | 1 | — | 0260-volume.js |
| regionExpr | 16533 | 6 | — | 0260-volume.js |
| regionNumeric | 16541 | 10 | — | 0260-volume.js |
| regionDigits | 16552 | 1 | — | 0260-volume.js |
| regionExact | 16558 | 1 | — | 0260-volume.js |
| regionIntegral | 16561 | 9 | — | 0260-volume.js |
| aboutValue | 16571 | 1 | — | 0260-volume.js |
| computeVolume | 16574 | 32 | — | 0260-volume.js |
| encOffer | 16609 | 9 | — | 0260-volume.js |
| computeSurface | 16620 | 64 | — | 0260-volume.js |
| encD | 16707 | 1 | — | 0260-volume.js |
| encGrid | 16709 | 5 | — | 0260-volume.js |
| encParts | 16715 | 22 | — | 0260-volume.js |
| encEdge | 16739 | 14 | — | 0260-volume.js |
| nearSimples | 16754 | 12 | — | 0260-volume.js |
| nearSimple | 16766 | 1 | — | 0260-volume.js |
| shiftSq | 16768 | 1 | — | 0260-volume.js |
| encValues | 16770 | 1 | — | 0260-volume.js |
| encRound | 16772 | 39 | — | 0260-volume.js |
| encRect | 16813 | 33 | — | 0260-volume.js |
| encSum | 16848 | 28 | — | 0260-volume.js |
| encNumeric | 16878 | 6 | — | 0260-volume.js |
| encText | 16885 | 12 | — | 0260-volume.js |
| encExpr | 16899 | 13 | — | 0260-volume.js |
| encIntegral | 16914 | 20 | — | 0260-volume.js |
| encRegion | 16937 | 34 | — | 0260-volume.js |
| computeEnclosed | 16972 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17061 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17062 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17076 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17093 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17095 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17194 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17266 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17283 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17283 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17285 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17292 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17307 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17315 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17321 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17355 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17365 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17376 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17460 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17466 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17484 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17557 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17559 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17568 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17593 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17624 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17690 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17710 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17723 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17734 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17735 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17741 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17791 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17792 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17798 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17822 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17831 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17862 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17869 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17872 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17879 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17897 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17901 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17916 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17921 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17922 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18097 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18110 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18160 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18168 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18184 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18218 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18236 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18237 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18244 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18250 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18262 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18267 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18282 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18301 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18322 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18372 | 10 | — | 0290-3d-plot-1.js |
| labText | 18383 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18386 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18387 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18398 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18413 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18418 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18437 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18452 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18481 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18483 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18485 | 1 | — | 0290-3d-plot-1.js |
| digits | 18487 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18497 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18501 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18508 | 29 | — | 0290-3d-plot-1.js |
| digText | 18538 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18547 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18549 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18551 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18555 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18567 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18647 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18656 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18672 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18679 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18843 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18870 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18899 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18920 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18932 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18945 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18958 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19018 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19021 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19050 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19128 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19159 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19201 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19247 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19254 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19260 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19269 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19274 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19280 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19281 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19282 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19286 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19287 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19288 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19296 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19348 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19372 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19429 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19459 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19490 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19514 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19521 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19576 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19583 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19794 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19813 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19856 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19859 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19860 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19862 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19866 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19872 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19987 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20035 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20055 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20190 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20203 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20260 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20381 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20546 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20589 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20789 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20810 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20812 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20823 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20842 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20873 | 1 | — | 0310-3d-plot-3.js |
| pp | 20875 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20878 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20885 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20895 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20902 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20940 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20980 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20988 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20995 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21025 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21027 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21034 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21051 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21065 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21140 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21255 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21325 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21354 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21407 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21432 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21491 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21503 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21755 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21759 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22542 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22555 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22576 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22607 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22827 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22828 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22830 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22839 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22840 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22842 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22845 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22846 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22852 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22863 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22864 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22877 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22910 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22922 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22942 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22965 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22989 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23010 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23025 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23045 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23070 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23080 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23103 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23132 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23654 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23660 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23662 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23681 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23739 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23743 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23749 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23757 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23769 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23969 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23972 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23975 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23976 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23977 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24003 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24010 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24022 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24031 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24051 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24074 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24080 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24084 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24103 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24141 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24185 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24219 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24221 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24222 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24228 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24230 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24242 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24255 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24267 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24278 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24297 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24310 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24332 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24339 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24351 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24356 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24401 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24429 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24444 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24481 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24549 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24758 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24783 | 14 | — | 0380-user-definitions.js |
| noteNames | 24798 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24814 | 26 | — | 0380-user-definitions.js |
| renameDef | 24844 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24853 | 1 | — | 0380-user-definitions.js |
| openDefs | 24854 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25001 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25009 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25027 | 9 | — | 0390-exchange-rates.js |
| openRates | 25036 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25070 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25077 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25088 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25098 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25133 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25148 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25159 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25172 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25183 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25219 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25232 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25239 | 12 | — | 0400-history-search-selection.js |
| selMore | 25251 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25301 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25306 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25317 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25321 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25334 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25339 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25364 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25389 | 12 | — | 0410-memory-keys.js |
| showMemory | 25401 | 4 | — | 0410-memory-keys.js |
| memOp | 25405 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25457 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25474 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25484 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25490 | 5 | — | 0420-what-is-new.js |
| closeNews | 25497 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25498 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25543 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25566 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25567 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25570 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25581 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25583 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25612 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25622 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25627 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25636 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25686 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25688 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25704 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25713 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25721 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25738 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25760 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25778 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25785 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25801 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25804 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25810 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25819 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25829 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25840 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25863 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25884 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25885 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25899 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25905 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25911 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25926 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26030 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26037 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26065 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26071 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26080 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26087 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26096 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26101 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26106 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26107 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26108 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26117 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26122 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26133 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26140 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26164 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26167 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26184 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26215 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26222 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26225 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26228 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26232 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26243 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26262 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26477 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26495 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26497 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26505 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26508 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26517 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26524 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26531 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26559 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26560 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26564 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26576 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26590 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26652 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26685 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26774 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26787 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26820 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26883 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26885 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26921 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26928 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26930 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26931 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26933 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26933 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26934 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26936 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26938 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26939 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26942 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26946 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26946 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26948 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26949 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26950 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26952 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26954 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26967 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26973 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26976 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26977 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26981 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27042 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27052 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27062 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27165 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27240 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27290 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27363 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27403 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27408 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27414 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27472 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27479 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27481 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27501 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27502 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27503 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27505 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27508 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27509 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27555 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27570 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27574 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27580 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27586 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27632 | 1 | — | 0450-conversion.js |
| fuelFrom | 27633 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27636 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27655 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27657 | 5 | — | 0460-statistics-1.js |
| statNum | 27663 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27678 | 5 | — | 0460-statistics-1.js |
| statVal | 27687 | 4 | — | 0460-statistics-1.js |
| statPlain | 27698 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27719 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27731 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27742 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27755 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27762 | 4 | — | 0460-statistics-1.js |
| statMedian | 27772 | 1 | — | 0460-statistics-1.js |
| statSum | 27776 | 5 | — | 0460-statistics-1.js |
| statOne | 27782 | 17 | — | 0460-statistics-1.js |
| allSame | 27802 | 1 | — | 0460-statistics-1.js |
| statLine | 27805 | 17 | — | 0460-statistics-1.js |
| statR2 | 27824 | 10 | — | 0460-statistics-1.js |
| statModels | 27835 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27954 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27964 | 14 | — | 0460-statistics-1.js |
| slipKey | 28006 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28008 | 155 | — | 0460-statistics-1.js |
| importDecode | 28178 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28195 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28216 | 7 | — | 0460-statistics-1.js |
| importParse | 28224 | 33 | — | 0460-statistics-1.js |
| importFailText | 28257 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28268 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28283 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28358 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28383 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28389 | 2 | — | 0460-statistics-1.js |
| noteWord | 28392 | 1 | — | 0460-statistics-1.js |
| noteUses | 28394 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28403 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29054 | 9 | — | 0460-statistics-1.js |
| DISTS | 29064 | 7 | — | 0460-statistics-1.js |
| distCheck | 29073 | 7 | — | 0460-statistics-1.js |
| distPdf | 29081 | 14 | — | 0460-statistics-1.js |
| distMoments | 29096 | 7 | — | 0470-statistics-2.js |
| distRange | 29103 | 8 | — | 0470-statistics-2.js |
| distExpr | 29117 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29134 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29177 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29205 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29221 | 8 | — | 0470-statistics-2.js |
| tickNum | 29229 | 1 | — | 0470-statistics-2.js |
| binStep | 29233 | 10 | — | 0470-statistics-2.js |
| statPoly | 29244 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29265 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29267 | 1 | — | 0470-statistics-2.js |
| statsWith | 29271 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29277 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29977 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30340 | 1 | — | 0480-tools-1.js |
| toolMatches | 30341 | 6 | — | 0480-tools-1.js |
| toolTexts | 30352 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30365 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30374 | 4 | — | 0480-tools-1.js |
| toolMoment | 30383 | 1 | — | 0480-tools-1.js |
| toolCopy | 30384 | 1 | — | 0480-tools-1.js |
| toolKeep | 30385 | 1 | — | 0480-tools-1.js |
| toolMemo | 30387 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30388 | 1 | — | 0480-tools-1.js |
| itApi | 30389 | 8 | — | 0480-tools-1.js |
| loadCAD | 30398 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30404 | 4 | — | 0480-tools-1.js |
| cadApi | 30408 | 12 | — | 0480-tools-1.js |
| openCAD | 30420 | 4 | — | 0480-tools-1.js |
| pickCad | 30426 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30451 | 8 | — | 0480-tools-1.js |
| cadArrived | 30459 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30486 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30489 | 4 | — | 0480-tools-1.js |
| arApi | 30495 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30502 | 3 | — | 0480-tools-1.js |
| loadTech | 30508 | 4 | — | 0480-tools-1.js |
| jsonOf | 30512 | 1 | — | 0480-tools-1.js |
| techApi | 30513 | 23 | — | 0480-tools-1.js |
| openTech | 30536 | 3 | — | 0480-tools-1.js |
| addToolLine | 30541 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30552 | 1 | — | 0480-tools-1.js |
| itKindOf | 30557 | 15 | — | 0480-tools-1.js |
| itWork | 30572 | 4 | — | 0480-tools-1.js |
| itPreview | 30577 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30585 | 6 | — | 0480-tools-1.js |
| updateItBand | 30594 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30610 | 3 | — | 0480-tools-1.js |
| useTool | 30613 | 11 | — | 0480-tools-1.js |
| toolRow | 30624 | 5 | — | 0480-tools-1.js |
| openTools | 30629 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30672 | 2 | — | 0480-tools-1.js |
| PV | 30675 | 23 | — | 0480-tools-1.js |
| PHYS | 30700 | 144 | — | 0480-tools-1.js |
| sigDigits | 30845 | 8 | — | 0480-tools-1.js |
| sigRound | 30855 | 13 | — | 0480-tools-1.js |
| unitShow | 30869 | 1 | — | 0480-tools-1.js |
| supNum | 30870 | 1 | — | 0480-tools-1.js |
| unitDim | 30873 | 8 | — | 0480-tools-1.js |
| physValue | 30883 | 11 | — | 0480-tools-1.js |
| physParse | 30895 | 6 | — | 0480-tools-1.js |
| physSolve | 30902 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30942 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31139 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31140 | 1 | — | 0480-tools-1.js |
| prRng | 31143 | 5 | — | 0480-tools-1.js |
| prGcd | 31148 | 1 | — | 0480-tools-1.js |
| prQ | 31149 | 1 | — | 0480-tools-1.js |
| prQtext | 31150 | 1 | — | 0480-tools-1.js |
| prPoly | 31153 | 9 | — | 0480-tools-1.js |
| prMake | 31163 | 75 | — | 0480-tools-1.js |
| prSteps | 31239 | 1 | — | 0480-tools-1.js |
| prAsk | 31240 | 6 | — | 0480-tools-1.js |
| prAnswer | 31247 | 8 | — | 0480-tools-1.js |
| prParts | 31256 | 7 | — | 0480-tools-1.js |
| prJudge | 31264 | 23 | — | 0480-tools-1.js |
| prHint | 31288 | 11 | — | 0480-tools-1.js |
| prRedo | 31299 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31300 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31301 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31305 | 2 | — | 0480-tools-1.js |
| prIsIT | 31307 | 1 | — | 0480-tools-1.js |
| prSub | 31308 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31309 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31310 | 76 | — | 0480-tools-1.js |
| prAskIT | 31386 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31412 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31424 | 18 | — | 0480-tools-1.js |
| prHintIT | 31443 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31471 | 32 | — | 0480-tools-1.js |
| itGoName | 31619 | 6 | — | 0490-tools-2.js |
| itGo | 31625 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31630 | 23 | — | 0490-tools-2.js |
| openITIndex | 31653 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31667 | 13 | — | 0490-tools-2.js |
| prPrint | 31680 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31690 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31800 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31884 | 1 | — | 0490-tools-2.js |
| cardOf | 31893 | 1 | — | 0490-tools-2.js |
| levelName | 31894 | 1 | — | 0490-tools-2.js |
| openLearn | 31895 | 30 | — | 0490-tools-2.js |
| cardGraph | 31926 | 34 | — | 0490-tools-2.js |
| cardExample | 31963 | 18 | — | 0490-tools-2.js |
| cardSection | 31981 | 1 | — | 0490-tools-2.js |
| symLearned | 31998 | 1 | — | 0490-tools-2.js |
| symDictInto | 31999 | 26 | — | 0490-tools-2.js |
| symExample | 32027 | 5 | — | 0490-tools-2.js |
| symSlider | 32033 | 25 | — | 0490-tools-2.js |
| openSymCard | 32059 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32086 | 33 | — | 0490-tools-2.js |
| openCard | 32120 | 34 | — | 0490-tools-2.js |
| autoArgs | 32155 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32165 | 27 | — | 0490-tools-2.js |
| keyWhere | 32196 | 8 | — | 0490-tools-2.js |
| howShown | 32204 | 1 | — | 0490-tools-2.js |
| howGo | 32205 | 1 | — | 0490-tools-2.js |
| howRow | 32206 | 9 | — | 0490-tools-2.js |
| cardForLine | 32216 | 24 | — | 0490-tools-2.js |
| cardKeys | 32241 | 1 | — | 0490-tools-2.js |
| cardHow | 32246 | 7 | — | 0490-tools-2.js |
| lsE | 32254 | 1 | — | 0490-tools-2.js |
| lsS | 32255 | 1 | — | 0490-tools-2.js |
| lessonFill | 32266 | 10 | — | 0490-tools-2.js |
| prHow | 32277 | 1 | — | 0490-tools-2.js |
| unitSheet | 32280 | 10 | — | 0490-tools-2.js |
| newestLine | 32293 | 1 | — | 0490-tools-2.js |
| openToolId | 32294 | 1 | — | 0490-tools-2.js |
| open3dTry | 32295 | 7 | — | 0490-tools-2.js |
| needLine | 32302 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32303 | 36 | — | 0490-tools-2.js |
| openAppCard | 32339 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32358 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32363 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32371 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32383 | 8 | — | 0500-lists.js |
| openLists | 32391 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32401 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32454 | 2 | — | 0510-result-actions.js |
| copyActs | 32456 | 1 | — | 0510-result-actions.js |
| valueSheet | 32457 | 6 | — | 0510-result-actions.js |
| resultSheet | 32465 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32479 | 7 | — | 0510-result-actions.js |
| keepResult | 32491 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32652 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32854 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32887 | 10 | — | 0520-settings.js |
| fitBar | 32901 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32912 | 10 | — | 0520-settings.js |
| precisionSheet | 32923 | 14 | — | 0520-settings.js |
| cycle | 32937 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32963 | 5 | — | 0530-about.js |
| shareApp | 32969 | 6 | — | 0530-about.js |
| sendFeedback | 32977 | 9 | — | 0530-about.js |
| openAbout | 32986 | 51 | — | 0530-about.js |
| loadLicenses | 33038 | 10 | — | 0530-about.js |
| openLicenses | 33048 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33081 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33118 | 5 | — | 0540-pro.js |
| openTerms | 33126 | 1 | — | 0540-pro.js |
| cautionLine | 33132 | 4 | — | 0540-pro.js |
| joinSentences | 33137 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33142 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33154 | 1 | — | 0540-pro.js |
| PRO_LINE | 33156 | 24 | — | 0540-pro.js |
| PRO_INFO | 33181 | 32 | — | 0540-pro.js |
| proFeatures | 33217 | 7 | — | 0540-pro.js |
| proIco | 33247 | 6 | — | 0540-pro.js |
| freeFeatures | 33254 | 6 | — | 0540-pro.js |
| openPro | 33260 | 7 | — | 0540-pro.js |
| proStrip | 33271 | 18 | — | 0540-pro.js |
| fillPro | 33289 | 78 | — | 0540-pro.js |
| buyPro | 33367 | 4 | — | 0540-pro.js |
| restorePro | 33371 | 5 | — | 0540-pro.js |
| proChanged | 33377 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33393 | 30 | — | 0550-export.js |
| plainNumber | 33424 | 5 | — | 0550-export.js |
| clearHistImport | 33437 | 4 | histImport | 0550-export.js |
| importHistory | 33441 | 6 | histImport | 0550-export.js |
| fitFormOk | 33461 | 1 | — | 0550-export.js |
| histArith | 33462 | 16 | — | 0550-export.js |
| histValueOk | 33478 | 1 | — | 0550-export.js |
| histDec | 33486 | 1 | — | 0550-export.js |
| histKindCell | 33492 | 1 | — | 0550-export.js |
| histSolFits | 33498 | 7 | — | 0550-export.js |
| histValueFits | 33508 | 14 | — | 0550-export.js |
| histToolFromFile | 33526 | 15 | — | 0550-export.js |
| histKeyExpr | 33542 | 1 | — | 0550-export.js |
| histFromComma | 33544 | 7 | — | 0550-export.js |
| histFromFile | 33555 | 6 | — | 0550-export.js |
| histExprFromFile | 33564 | 4 | — | 0550-export.js |
| histMinute | 33570 | 1 | — | 0550-export.js |
| histFileSame | 33583 | 21 | — | 0550-export.js |
| histAnswerKey | 33607 | 6 | — | 0550-export.js |
| histSameLine | 33613 | 7 | — | 0550-export.js |
| renumberRead | 33624 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33637 | 6 | — | 0550-export.js |
| parseHistoryFile | 33644 | 66 | — | 0550-export.js |
| histCsvKey | 33717 | 1 | — | 0550-export.js |
| readHistoryFile | 33726 | 66 | histPinned | 0550-export.js |
| historyFileText | 33796 | 1 | — | 0550-export.js |
| exportHistory | 33799 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33830 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33835 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33843 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33853 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33859 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33868 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33886 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33916 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33939 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33946 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33981 | 7 | — | 0570-back-pause.js |
| resetKeys | 33992 | 20 | — | 0570-back-pause.js |
| resetSheet | 34012 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34037 | 12 | — | 0570-back-pause.js |
| undoReady | 34051 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34055 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34057 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34060 | 7 | — | 0570-back-pause.js |
| resetAll | 34067 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34097 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34103 | 10 | — | 0570-back-pause.js |
| resetUndo | 34113 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34173 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34182 | 9 | — | 0570-back-pause.js |
| plainObj | 34191 | 1 | — | 0570-back-pause.js |
| nameOk | 34193 | 1 | — | 0570-back-pause.js |
| textOk | 34194 | 1 | — | 0570-back-pause.js |
| defVarOk | 34195 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34196 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34199 | 2 | — | 0570-back-pause.js |
| backupValue | 34202 | 50 | — | 0570-back-pause.js |
| backupCheck | 34255 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34304 | 4 | — | 0570-back-pause.js |
| utf8Size | 34329 | 10 | — | 0570-back-pause.js |
| megabytes | 34339 | 1 | — | 0570-back-pause.js |
| groupedInt | 34340 | 1 | — | 0570-back-pause.js |
| backupOver | 34342 | 35 | — | 0570-back-pause.js |
| backupData | 34378 | 23 | — | 0570-back-pause.js |
| backupExport | 34401 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34438 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34452 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34470 | 13 | — | 0570-back-pause.js |
| backupArrived | 34484 | 7 | — | 0570-back-pause.js |
| backupSheet | 34492 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34522 | 12 | — | 0570-back-pause.js |
| backupApply | 34534 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34582 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34583 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34616 | 3 | — | 0580-boot.js |
| activeSkin | 34619 | 1 | — | 0580-boot.js |
| skinFace | 34621 | 6 | — | 0580-boot.js |
| openSettingAt | 34628 | 8 | — | 0580-boot.js |
| openThemes | 34637 | 5 | — | 0580-boot.js |
| closeSkinTip | 34647 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34648 | 21 | skinTip | 0580-boot.js |
| tellBars | 34672 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34682 | 7 | — | 0580-boot.js |
| addKeyHint | 34690 | 4 | — | 0580-boot.js |
| syncKeyHints | 34694 | 6 | — | 0580-boot.js |
| fitKeyHints | 34702 | 13 | — | 0580-boot.js |
| applyTheme | 34716 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34747 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34771 | 20 | — | 0580-boot.js |
| chooseLanguage | 34794 | 5 | — | 0580-boot.js |
| langAutoLabel | 34800 | 5 | — | 0580-boot.js |
| langAutoNote | 34805 | 1 | — | 0580-boot.js |
| setLanguage | 34806 | 25 | — | 0580-boot.js |
| boot | 34855 | 28 | — | 0580-boot.js |
| startupMark | 34888 | 8 | — | 0580-boot.js |
| startEngine | 34896 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
