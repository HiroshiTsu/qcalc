# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,851、ページの関数の一番上の関数 1,526、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21684 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29179 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28305 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23057 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21428 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4836 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26164 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24474 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15284 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32550 | 202 | settings | 0520-settings.js |
| liquidPaint | 20514 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23694 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8272 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30844 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19508 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12527 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17847 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15507 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18604 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20306 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29879 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27910 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24779 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30602 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16070 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15031 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14787 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13163 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19980 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4272 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10531 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26394 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10003 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24951 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7440 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25057 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28183 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11416 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34479 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4813 | 3 | 2 | commit, commitWork |
| skinTip | 34544 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| stopping | 4813 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4813 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10862 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11416 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11416 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33332 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25614 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7440 | 3 | 1 | renderHistory |
| engineName | 32851 | 3 | 1 | startEngine |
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
| expandHistRefs | 7009 | 16 | — | 0120-giac-3.js |
| insertText | 7028 | 7 | — | 0120-giac-3.js |
| wrapValue | 7035 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7049 | 7 | — | 0120-giac-3.js |
| roundHowText | 7057 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7063 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7088 | 4 | — | 0120-giac-3.js |
| halfUlp | 7093 | 5 | — | 0120-giac-3.js |
| applyUnc | 7100 | 9 | — | 0120-giac-3.js |
| settlePM | 7113 | 1 | — | 0120-giac-3.js |
| settleUnc | 7118 | 14 | — | 0120-giac-3.js |
| pmRight | 7150 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7151 | 1 | — | 0120-giac-3.js |
| lossKind | 7152 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7167 | 1 | — | 0120-giac-3.js |
| lossFound | 7170 | 17 | — | 0120-giac-3.js |
| settleLoss | 7189 | 31 | — | 0120-giac-3.js |
| lossPreview | 7222 | 6 | — | 0120-giac-3.js |
| decParts | 7229 | 6 | — | 0120-giac-3.js |
| sigDigits | 7236 | 1 | — | 0120-giac-3.js |
| roundSig | 7238 | 12 | — | 0120-giac-3.js |
| decAgree | 7251 | 7 | — | 0120-giac-3.js |
| curPrecision | 7259 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7263 | 1 | — | 0120-giac-3.js |
| ansBack | 7279 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7293 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7295 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7299 | 5 | — | 0120-giac-3.js |
| refApprox | 7305 | 10 | — | 0120-giac-3.js |
| refineRefs | 7319 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7350 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7362 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7368 | 4 | — | 0120-giac-3.js |
| insertResult | 7373 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7407 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7416 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7418 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7424 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7425 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7433 | 1 | — | 0120-giac-3.js |
| renderHistory | 7441 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7480 | 4 | — | 0120-giac-3.js |
| drawOlder | 7484 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7499 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7503 | 12 | — | 0120-giac-3.js |
| historyItem | 7516 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7570 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7596 | 16 | — | 0120-giac-3.js |
| oneItems | 7617 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7618 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7619 | 11 | — | 0120-giac-3.js |
| oneLines | 7630 | 14 | — | 0120-giac-3.js |
| edgeFade | 7646 | 6 | — | 0120-giac-3.js |
| fadeSel | 7656 | 1 | — | 0120-giac-3.js |
| fadesIn | 7657 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7670 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7679 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7705 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7756 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7757 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7765 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7797 | 89 | — | 0120-giac-3.js |
| functionOfX | 7889 | 8 | — | 0120-giac-3.js |
| outerParens | 7898 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7917 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7976 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7986 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7996 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8009 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8013 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8025 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8036 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8039 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8059 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8065 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8066 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8073 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8100 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8120 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8230 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8272 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8461 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8526 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8558 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8578 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9690 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9702 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9725 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9728 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9732 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9749 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9750 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9762 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9773 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9835 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9874 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9987 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10029 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10036 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10037 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10050 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10051 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10052 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10058 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10084 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10092 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10158 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10200 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10209 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10218 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10227 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10237 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10251 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10267 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10272 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10284 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10285 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10286 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10287 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10291 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10294 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10302 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10303 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10315 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10316 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10318 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10346 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10361 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10362 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10372 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10385 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10419 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10431 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10523 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10532 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10549 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10558 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10579 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10585 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10606 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10612 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10622 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10637 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10669 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10674 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10711 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10724 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10768 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10835 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10843 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10863 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10868 | 14 | — | 0160-examples.js |
| runStarter | 10882 | 6 | nextOpts | 0160-examples.js |
| useExample | 11030 | 5 | — | 0160-examples.js |
| openExamples | 11035 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11069 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11104 | 7 | — | 0170-catalogs.js |
| catName | 11148 | 1 | — | 0170-catalogs.js |
| openCatalog | 11283 | 73 | — | 0170-catalogs.js |
| catalogRow | 11356 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11389 | 11 | — | 0170-catalogs.js |
| useItem | 11400 | 5 | — | 0170-catalogs.js |
| unitText | 11442 | 5 | — | 0170-catalogs.js |
| loadSugData | 11447 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11454 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11482 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11493 | 15 | — | 0170-catalogs.js |
| unitsIn | 11510 | 14 | — | 0170-catalogs.js |
| unitNote | 11524 | 1 | — | 0170-catalogs.js |
| conversionChips | 11526 | 13 | — | 0170-catalogs.js |
| nameChips | 11541 | 40 | — | 0170-catalogs.js |
| unitCategory | 11582 | 4 | — | 0170-catalogs.js |
| showSuggest | 11586 | 11 | — | 0170-catalogs.js |
| applySuggest | 11598 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11619 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11659 | 62 | — | 0170-catalogs.js |
| argContext | 11726 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11744 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11779 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11807 | 1 | — | 0180-plot.js |
| topParts | 11809 | 12 | — | 0180-plot.js |
| topEquals | 11822 | 9 | — | 0180-plot.js |
| lineItems | 11834 | 28 | — | 0180-plot.js |
| equal2dKey | 11866 | 1 | — | 0180-plot.js |
| equal2dFor | 11867 | 9 | — | 0180-plot.js |
| plotItems | 11876 | 7 | — | 0180-plot.js |
| boxKind | 11884 | 1 | — | 0180-plot.js |
| tRange | 11886 | 1 | — | 0180-plot.js |
| sampleCurve | 11888 | 27 | — | 0180-plot.js |
| marchCells | 11917 | 48 | — | 0180-plot.js |
| gridAxis | 11965 | 1 | — | 0180-plot.js |
| computeImplicit | 11967 | 45 | — | 0180-plot.js |
| implicitWindow | 12013 | 8 | — | 0180-plot.js |
| shownExpr | 12024 | 1 | — | 0180-plot.js |
| setItems | 12025 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12062 | 1 | — | 0190-sliders.js |
| sliderLetters | 12064 | 13 | — | 0190-sliders.js |
| withSliders | 12078 | 4 | — | 0190-sliders.js |
| sliderOf | 12085 | 9 | — | 0190-sliders.js |
| sliderSet | 12094 | 5 | — | 0190-sliders.js |
| sliderNum | 12100 | 5 | — | 0190-sliders.js |
| sliderValues | 12105 | 5 | — | 0190-sliders.js |
| sliderShown | 12110 | 1 | — | 0190-sliders.js |
| sliderBox | 12113 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12239 | 22 | — | 0190-sliders.js |
| sliderGif | 12263 | 39 | — | 0190-sliders.js |
| frameWithBand | 12303 | 12 | — | 0190-sliders.js |
| closedCurve | 12317 | 6 | — | 0190-sliders.js |
| selfCrossings | 12329 | 35 | — | 0190-sliders.js |
| crossesItself | 12364 | 38 | — | 0190-sliders.js |
| overlapShare | 12405 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12441 | 1 | — | 0190-sliders.js |
| curveValue | 12442 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12456 | 23 | — | 0190-sliders.js |
| computeCurves | 12479 | 9 | — | 0190-sliders.js |
| curvesBox | 12489 | 8 | — | 0190-sliders.js |
| drawCurves | 12497 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12517 | 10 | — | 0190-sliders.js |
| openPlot | 12527 | 174 | — | 0190-sliders.js |
| openPlotWith | 12709 | 30 | — | 0190-sliders.js |
| askEngine | 12745 | 4 | — | 0190-sliders.js |
| numValue | 12753 | 4 | — | 0190-sliders.js |
| exactText | 12758 | 4 | — | 0190-sliders.js |
| applyPending | 12763 | 35 | — | 0190-sliders.js |
| compute | 12798 | 84 | — | 0190-sliders.js |
| autoView | 12882 | 50 | — | 0190-sliders.js |
| ctlRoom | 12933 | 4 | — | 0190-sliders.js |
| withoutRoom | 12938 | 5 | — | 0190-sliders.js |
| gifRoom | 12944 | 5 | — | 0190-sliders.js |
| niceStep | 12949 | 6 | — | 0190-sliders.js |
| engineNum | 12956 | 3 | — | 0190-sliders.js |
| fmt | 12960 | 7 | — | 0190-sliders.js |
| gridValues | 12969 | 8 | — | 0190-sliders.js |
| viewOk | 12978 | 4 | — | 0190-sliders.js |
| draw | 12982 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13093 | 27 | — | 0190-sliders.js |
| shortValue | 13122 | 10 | — | 0190-sliders.js |
| zoom | 13132 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13163 | 134 | — | 0190-sliders.js |
| showPoint | 13297 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13323 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13369 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13370 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13375 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13391 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13395 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13396 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13411 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13437 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13444 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13459 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13507 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13516 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13527 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13538 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13549 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13573 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13586 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13607 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13621 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13640 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13660 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13673 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13702 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13707 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13720 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13730 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13749 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13772 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13778 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13785 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13804 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13830 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13842 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13855 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13862 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13863 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13865 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13866 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13872 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13889 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13916 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13983 | 56 | — | 0230-area.js |
| syncAreaBox | 14040 | 8 | — | 0230-area.js |
| setAreaOpen | 14050 | 11 | — | 0230-area.js |
| revToggled | 14063 | 11 | — | 0230-area.js |
| revFailed | 14082 | 6 | — | 0230-area.js |
| revLit | 14088 | 1 | — | 0230-area.js |
| revTo3d | 14089 | 25 | — | 0230-area.js |
| revHint | 14116 | 5 | — | 0230-area.js |
| revReady | 14123 | 7 | — | 0230-area.js |
| buildShapes | 14134 | 27 | — | 0230-area.js |
| buildShapes2d | 14161 | 1 | — | 0230-area.js |
| drawShape2d | 14164 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14175 | 19 | — | 0230-area.js |
| areaG | 14194 | 1 | — | 0230-area.js |
| areaTyped | 14198 | 1 | — | 0230-area.js |
| areaPairChanged | 14199 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14266 | 16 | — | 0230-area.js |
| findCrossings | 14284 | 32 | — | 0230-area.js |
| niceNumber | 14318 | 14 | — | 0230-area.js |
| short | 14332 | 1 | — | 0230-area.js |
| numberPart | 14334 | 4 | — | 0230-area.js |
| splitRoots | 14339 | 8 | — | 0230-area.js |
| computeArea | 14350 | 9 | — | 0230-area.js |
| areaKey | 14360 | 4 | — | 0230-area.js |
| showAreaMode | 14364 | 7 | — | 0230-area.js |
| setAreaMode | 14371 | 11 | — | 0230-area.js |
| revealArea | 14383 | 9 | — | 0230-area.js |
| computeAreaOnly | 14393 | 72 | — | 0230-area.js |
| numberPartVec | 14465 | 1 | — | 0230-area.js |
| seriesY | 14468 | 11 | — | 0230-area.js |
| drawArea | 14479 | 88 | — | 0230-area.js |
| fmtK | 14568 | 5 | — | 0230-area.js |
| revState | 14574 | 4 | — | 0230-area.js |
| revUndoable | 14578 | 12 | — | 0230-area.js |
| revRestore | 14590 | 7 | — | 0230-area.js |
| revOpen | 14598 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14617 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14618 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14620 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14623 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14632 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14635 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14647 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14681 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14688 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14696 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14716 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14726 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14730 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14785 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14787 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14925 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14952 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15031 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15173 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15205 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15218 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15234 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15235 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15237 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15249 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15262 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15269 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15273 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15284 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15490 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15507 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15673 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15691 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15694 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15718 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15738 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15745 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15770 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15783 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15849 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15962 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15997 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16010 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16039 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16061 | 1 | — | 0260-volume.js |
| shapeTo3d | 16063 | 7 | — | 0260-volume.js |
| buildVolume3d | 16070 | 141 | — | 0260-volume.js |
| volumeAuto | 16213 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16225 | 5 | — | 0260-volume.js |
| drawSphere | 16232 | 25 | — | 0260-volume.js |
| clearVolume | 16258 | 8 | — | 0260-volume.js |
| setVolumeShade | 16268 | 14 | — | 0260-volume.js |
| solidNow | 16290 | 7 | — | 0260-volume.js |
| showSolidValues | 16297 | 17 | — | 0260-volume.js |
| solidRefresh | 16315 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16320 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16327 | 30 | — | 0260-volume.js |
| volumeSetup | 16358 | 10 | — | 0260-volume.js |
| realRegion | 16378 | 9 | — | 0260-volume.js |
| findRealRegion | 16387 | 58 | — | 0260-volume.js |
| signChanges | 16446 | 9 | — | 0260-volume.js |
| polar | 16455 | 1 | — | 0260-volume.js |
| regionExpr | 16458 | 6 | — | 0260-volume.js |
| regionNumeric | 16466 | 10 | — | 0260-volume.js |
| regionDigits | 16477 | 1 | — | 0260-volume.js |
| regionExact | 16483 | 1 | — | 0260-volume.js |
| regionIntegral | 16486 | 9 | — | 0260-volume.js |
| aboutValue | 16496 | 1 | — | 0260-volume.js |
| computeVolume | 16499 | 32 | — | 0260-volume.js |
| encOffer | 16534 | 9 | — | 0260-volume.js |
| computeSurface | 16545 | 64 | — | 0260-volume.js |
| encD | 16632 | 1 | — | 0260-volume.js |
| encGrid | 16634 | 5 | — | 0260-volume.js |
| encParts | 16640 | 22 | — | 0260-volume.js |
| encEdge | 16664 | 14 | — | 0260-volume.js |
| nearSimples | 16679 | 12 | — | 0260-volume.js |
| nearSimple | 16691 | 1 | — | 0260-volume.js |
| shiftSq | 16693 | 1 | — | 0260-volume.js |
| encValues | 16695 | 1 | — | 0260-volume.js |
| encRound | 16697 | 39 | — | 0260-volume.js |
| encRect | 16738 | 33 | — | 0260-volume.js |
| encSum | 16773 | 28 | — | 0260-volume.js |
| encNumeric | 16803 | 6 | — | 0260-volume.js |
| encText | 16810 | 12 | — | 0260-volume.js |
| encExpr | 16824 | 13 | — | 0260-volume.js |
| encIntegral | 16839 | 20 | — | 0260-volume.js |
| encRegion | 16862 | 34 | — | 0260-volume.js |
| computeEnclosed | 16897 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16986 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16987 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17001 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17018 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17020 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17119 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17191 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17208 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17208 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17210 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17217 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17232 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17240 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17246 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17280 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17290 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17301 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17385 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17391 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17409 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17482 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17484 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17493 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17518 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17549 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17615 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17635 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17648 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17659 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17660 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17666 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17716 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17717 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17723 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17747 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17756 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17787 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17794 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17797 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17804 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17822 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17826 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17841 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17846 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17847 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18022 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18035 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18085 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18093 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18109 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18143 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18161 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18162 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18169 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18175 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18187 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18192 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18207 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18226 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18247 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18297 | 10 | — | 0290-3d-plot-1.js |
| labText | 18308 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18311 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18312 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18323 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18338 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18343 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18362 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18377 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18406 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18408 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18410 | 1 | — | 0290-3d-plot-1.js |
| digits | 18412 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18422 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18426 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18433 | 29 | — | 0290-3d-plot-1.js |
| digText | 18463 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18472 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18474 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18476 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18480 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18492 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18572 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18581 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18597 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18604 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18768 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18795 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18824 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18845 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18857 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18870 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18883 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18943 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18946 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18975 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19053 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19084 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19126 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19172 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19179 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19185 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19194 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19199 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19205 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19206 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19207 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19211 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19212 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19213 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19221 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19273 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19297 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19354 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19384 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19415 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19439 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19446 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19501 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19508 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19719 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19738 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19781 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19784 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19785 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19787 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19791 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19797 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19912 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19960 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19980 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20115 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20128 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20185 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20306 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20471 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20514 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20714 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20735 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20737 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20748 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20767 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20798 | 1 | — | 0310-3d-plot-3.js |
| pp | 20800 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20803 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20810 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20820 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20827 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20865 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20905 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20913 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20920 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20950 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20952 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20959 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20976 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20990 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21065 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21180 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21250 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21279 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21332 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21357 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21416 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21428 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21680 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21684 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22467 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22480 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22501 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22532 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22752 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22753 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22755 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22764 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22765 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22767 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22770 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22771 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22777 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22788 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22789 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22802 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22835 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22847 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22890 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22914 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22935 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22950 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22970 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22995 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23005 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23028 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23057 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23579 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23585 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23587 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23606 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23664 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23668 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23674 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23682 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23694 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23894 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23897 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23900 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23901 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23902 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23928 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23935 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23947 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23956 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23976 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23999 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24005 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24009 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24028 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24066 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24110 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24144 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24146 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24147 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24153 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24155 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24167 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24180 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24192 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24203 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24222 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24235 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24257 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24264 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24276 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24281 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24326 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24354 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24369 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24406 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24474 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24683 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24708 | 14 | — | 0380-user-definitions.js |
| noteNames | 24723 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24739 | 26 | — | 0380-user-definitions.js |
| renameDef | 24769 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24778 | 1 | — | 0380-user-definitions.js |
| openDefs | 24779 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 24926 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24934 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24952 | 9 | — | 0390-exchange-rates.js |
| openRates | 24961 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24995 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25002 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25013 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25023 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25058 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25073 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25084 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25095 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25105 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25141 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25154 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25161 | 12 | — | 0400-history-search-selection.js |
| selMore | 25173 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25203 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25208 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25219 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25223 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25236 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25241 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25266 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25291 | 12 | — | 0410-memory-keys.js |
| showMemory | 25303 | 4 | — | 0410-memory-keys.js |
| memOp | 25307 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25359 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25376 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25386 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25392 | 5 | — | 0420-what-is-new.js |
| closeNews | 25399 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25400 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25445 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25468 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25469 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25472 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25483 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25485 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25514 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25524 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25529 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25538 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25588 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25590 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25606 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25615 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25623 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25640 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25662 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25680 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25687 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25703 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25706 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25712 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25721 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25731 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25742 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25765 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25786 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25787 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25801 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25807 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25813 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25828 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 25932 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 25939 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25967 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25973 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25982 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25989 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25998 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26003 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26008 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26009 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26010 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26019 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26024 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26035 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26042 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26066 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26069 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26086 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26117 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26124 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26127 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26130 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26134 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26145 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26164 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26379 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26397 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26399 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26407 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26410 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26419 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26426 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26433 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26461 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26462 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26466 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26478 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26492 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26554 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26587 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26676 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26689 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26722 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26785 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26787 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26823 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26830 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26832 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26833 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26836 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26838 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26840 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26841 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26844 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26848 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26848 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26850 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26851 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26852 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26854 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26856 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26869 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26875 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26878 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26879 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26883 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 26944 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26954 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26964 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27067 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27142 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27192 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27265 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27305 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27310 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27316 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27374 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27381 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27383 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27403 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27404 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27405 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27407 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27410 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27411 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27457 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27472 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27476 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27482 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27488 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27534 | 1 | — | 0450-conversion.js |
| fuelFrom | 27535 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27538 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27557 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27559 | 5 | — | 0460-statistics-1.js |
| statNum | 27565 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27580 | 5 | — | 0460-statistics-1.js |
| statVal | 27589 | 4 | — | 0460-statistics-1.js |
| statPlain | 27600 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27621 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27633 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27644 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27657 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27664 | 4 | — | 0460-statistics-1.js |
| statMedian | 27674 | 1 | — | 0460-statistics-1.js |
| statSum | 27678 | 5 | — | 0460-statistics-1.js |
| statOne | 27684 | 17 | — | 0460-statistics-1.js |
| allSame | 27704 | 1 | — | 0460-statistics-1.js |
| statLine | 27707 | 17 | — | 0460-statistics-1.js |
| statR2 | 27726 | 10 | — | 0460-statistics-1.js |
| statModels | 27737 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27856 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27866 | 14 | — | 0460-statistics-1.js |
| slipKey | 27908 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27910 | 155 | — | 0460-statistics-1.js |
| importDecode | 28080 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28097 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28118 | 7 | — | 0460-statistics-1.js |
| importParse | 28126 | 33 | — | 0460-statistics-1.js |
| importFailText | 28159 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28170 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28185 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28260 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28285 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28291 | 2 | — | 0460-statistics-1.js |
| noteWord | 28294 | 1 | — | 0460-statistics-1.js |
| noteUses | 28296 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28305 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28956 | 9 | — | 0460-statistics-1.js |
| DISTS | 28966 | 7 | — | 0460-statistics-1.js |
| distCheck | 28975 | 7 | — | 0460-statistics-1.js |
| distPdf | 28983 | 14 | — | 0460-statistics-1.js |
| distMoments | 28998 | 7 | — | 0470-statistics-2.js |
| distRange | 29005 | 8 | — | 0470-statistics-2.js |
| distExpr | 29019 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29036 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29079 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29107 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29123 | 8 | — | 0470-statistics-2.js |
| tickNum | 29131 | 1 | — | 0470-statistics-2.js |
| binStep | 29135 | 10 | — | 0470-statistics-2.js |
| statPoly | 29146 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29167 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29169 | 1 | — | 0470-statistics-2.js |
| statsWith | 29173 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29179 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29879 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30242 | 1 | — | 0480-tools-1.js |
| toolMatches | 30243 | 6 | — | 0480-tools-1.js |
| toolTexts | 30254 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30267 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30276 | 4 | — | 0480-tools-1.js |
| toolMoment | 30285 | 1 | — | 0480-tools-1.js |
| toolCopy | 30286 | 1 | — | 0480-tools-1.js |
| toolKeep | 30287 | 1 | — | 0480-tools-1.js |
| toolMemo | 30289 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30290 | 1 | — | 0480-tools-1.js |
| itApi | 30291 | 8 | — | 0480-tools-1.js |
| loadCAD | 30300 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30306 | 4 | — | 0480-tools-1.js |
| cadApi | 30310 | 12 | — | 0480-tools-1.js |
| openCAD | 30322 | 4 | — | 0480-tools-1.js |
| pickCad | 30328 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30353 | 8 | — | 0480-tools-1.js |
| cadArrived | 30361 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30388 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30391 | 4 | — | 0480-tools-1.js |
| arApi | 30397 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30404 | 3 | — | 0480-tools-1.js |
| loadTech | 30410 | 4 | — | 0480-tools-1.js |
| jsonOf | 30414 | 1 | — | 0480-tools-1.js |
| techApi | 30415 | 23 | — | 0480-tools-1.js |
| openTech | 30438 | 3 | — | 0480-tools-1.js |
| addToolLine | 30443 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30454 | 1 | — | 0480-tools-1.js |
| itKindOf | 30459 | 15 | — | 0480-tools-1.js |
| itWork | 30474 | 4 | — | 0480-tools-1.js |
| itPreview | 30479 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30487 | 6 | — | 0480-tools-1.js |
| updateItBand | 30496 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30512 | 3 | — | 0480-tools-1.js |
| useTool | 30515 | 11 | — | 0480-tools-1.js |
| toolRow | 30526 | 5 | — | 0480-tools-1.js |
| openTools | 30531 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30574 | 2 | — | 0480-tools-1.js |
| PV | 30577 | 23 | — | 0480-tools-1.js |
| PHYS | 30602 | 144 | — | 0480-tools-1.js |
| sigDigits | 30747 | 8 | — | 0480-tools-1.js |
| sigRound | 30757 | 13 | — | 0480-tools-1.js |
| unitShow | 30771 | 1 | — | 0480-tools-1.js |
| supNum | 30772 | 1 | — | 0480-tools-1.js |
| unitDim | 30775 | 8 | — | 0480-tools-1.js |
| physValue | 30785 | 11 | — | 0480-tools-1.js |
| physParse | 30797 | 6 | — | 0480-tools-1.js |
| physSolve | 30804 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30844 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31041 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31042 | 1 | — | 0480-tools-1.js |
| prRng | 31045 | 5 | — | 0480-tools-1.js |
| prGcd | 31050 | 1 | — | 0480-tools-1.js |
| prQ | 31051 | 1 | — | 0480-tools-1.js |
| prQtext | 31052 | 1 | — | 0480-tools-1.js |
| prPoly | 31055 | 9 | — | 0480-tools-1.js |
| prMake | 31065 | 75 | — | 0480-tools-1.js |
| prSteps | 31141 | 1 | — | 0480-tools-1.js |
| prAsk | 31142 | 6 | — | 0480-tools-1.js |
| prAnswer | 31149 | 8 | — | 0480-tools-1.js |
| prParts | 31158 | 7 | — | 0480-tools-1.js |
| prJudge | 31166 | 23 | — | 0480-tools-1.js |
| prHint | 31190 | 11 | — | 0480-tools-1.js |
| prRedo | 31201 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31202 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31203 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31207 | 2 | — | 0480-tools-1.js |
| prIsIT | 31209 | 1 | — | 0480-tools-1.js |
| prSub | 31210 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31211 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31212 | 76 | — | 0480-tools-1.js |
| prAskIT | 31288 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31314 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31326 | 18 | — | 0480-tools-1.js |
| prHintIT | 31345 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31373 | 32 | — | 0480-tools-1.js |
| itGoName | 31521 | 6 | — | 0490-tools-2.js |
| itGo | 31527 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31532 | 23 | — | 0490-tools-2.js |
| openITIndex | 31555 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31569 | 13 | — | 0490-tools-2.js |
| prPrint | 31582 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31592 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31702 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31786 | 1 | — | 0490-tools-2.js |
| cardOf | 31795 | 1 | — | 0490-tools-2.js |
| levelName | 31796 | 1 | — | 0490-tools-2.js |
| openLearn | 31797 | 30 | — | 0490-tools-2.js |
| cardGraph | 31828 | 34 | — | 0490-tools-2.js |
| cardExample | 31863 | 18 | — | 0490-tools-2.js |
| cardSection | 31881 | 1 | — | 0490-tools-2.js |
| symLearned | 31898 | 1 | — | 0490-tools-2.js |
| symDictInto | 31899 | 26 | — | 0490-tools-2.js |
| symExample | 31927 | 5 | — | 0490-tools-2.js |
| symSlider | 31933 | 23 | — | 0490-tools-2.js |
| openSymCard | 31957 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31984 | 33 | — | 0490-tools-2.js |
| openCard | 32018 | 34 | — | 0490-tools-2.js |
| autoArgs | 32053 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32063 | 27 | — | 0490-tools-2.js |
| keyWhere | 32094 | 8 | — | 0490-tools-2.js |
| howShown | 32102 | 1 | — | 0490-tools-2.js |
| howGo | 32103 | 1 | — | 0490-tools-2.js |
| howRow | 32104 | 9 | — | 0490-tools-2.js |
| cardForLine | 32114 | 24 | — | 0490-tools-2.js |
| cardKeys | 32139 | 1 | — | 0490-tools-2.js |
| cardHow | 32144 | 7 | — | 0490-tools-2.js |
| lsE | 32152 | 1 | — | 0490-tools-2.js |
| lsS | 32153 | 1 | — | 0490-tools-2.js |
| lessonFill | 32164 | 10 | — | 0490-tools-2.js |
| prHow | 32175 | 1 | — | 0490-tools-2.js |
| unitSheet | 32178 | 10 | — | 0490-tools-2.js |
| newestLine | 32191 | 1 | — | 0490-tools-2.js |
| openToolId | 32192 | 1 | — | 0490-tools-2.js |
| open3dTry | 32193 | 7 | — | 0490-tools-2.js |
| needLine | 32200 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32201 | 36 | — | 0490-tools-2.js |
| openAppCard | 32237 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32256 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32261 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32269 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32281 | 8 | — | 0500-lists.js |
| openLists | 32289 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32299 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32352 | 2 | — | 0510-result-actions.js |
| copyActs | 32354 | 1 | — | 0510-result-actions.js |
| valueSheet | 32355 | 6 | — | 0510-result-actions.js |
| resultSheet | 32363 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32377 | 7 | — | 0510-result-actions.js |
| keepResult | 32389 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32550 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32752 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32785 | 10 | — | 0520-settings.js |
| fitBar | 32799 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32810 | 10 | — | 0520-settings.js |
| precisionSheet | 32821 | 14 | — | 0520-settings.js |
| cycle | 32835 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32861 | 5 | — | 0530-about.js |
| shareApp | 32867 | 6 | — | 0530-about.js |
| sendFeedback | 32875 | 9 | — | 0530-about.js |
| openAbout | 32884 | 51 | — | 0530-about.js |
| loadLicenses | 32936 | 10 | — | 0530-about.js |
| openLicenses | 32946 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32979 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33016 | 5 | — | 0540-pro.js |
| openTerms | 33024 | 1 | — | 0540-pro.js |
| cautionLine | 33030 | 4 | — | 0540-pro.js |
| joinSentences | 33035 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33040 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33052 | 1 | — | 0540-pro.js |
| PRO_LINE | 33054 | 24 | — | 0540-pro.js |
| PRO_INFO | 33079 | 32 | — | 0540-pro.js |
| proFeatures | 33115 | 7 | — | 0540-pro.js |
| proIco | 33145 | 6 | — | 0540-pro.js |
| freeFeatures | 33152 | 6 | — | 0540-pro.js |
| openPro | 33158 | 7 | — | 0540-pro.js |
| proStrip | 33169 | 18 | — | 0540-pro.js |
| fillPro | 33187 | 78 | — | 0540-pro.js |
| buyPro | 33265 | 4 | — | 0540-pro.js |
| restorePro | 33269 | 5 | — | 0540-pro.js |
| proChanged | 33275 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33291 | 30 | — | 0550-export.js |
| plainNumber | 33322 | 5 | — | 0550-export.js |
| clearHistImport | 33335 | 4 | histImport | 0550-export.js |
| importHistory | 33339 | 6 | histImport | 0550-export.js |
| fitFormOk | 33359 | 1 | — | 0550-export.js |
| histArith | 33360 | 16 | — | 0550-export.js |
| histValueOk | 33376 | 1 | — | 0550-export.js |
| histDec | 33384 | 1 | — | 0550-export.js |
| histKindCell | 33390 | 1 | — | 0550-export.js |
| histSolFits | 33396 | 7 | — | 0550-export.js |
| histValueFits | 33406 | 14 | — | 0550-export.js |
| histToolFromFile | 33424 | 15 | — | 0550-export.js |
| histKeyExpr | 33440 | 1 | — | 0550-export.js |
| histFromComma | 33442 | 7 | — | 0550-export.js |
| histFromFile | 33453 | 6 | — | 0550-export.js |
| histExprFromFile | 33462 | 4 | — | 0550-export.js |
| histMinute | 33468 | 1 | — | 0550-export.js |
| histFileSame | 33481 | 21 | — | 0550-export.js |
| histAnswerKey | 33505 | 6 | — | 0550-export.js |
| histSameLine | 33511 | 7 | — | 0550-export.js |
| renumberRead | 33522 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33535 | 6 | — | 0550-export.js |
| parseHistoryFile | 33542 | 66 | — | 0550-export.js |
| histCsvKey | 33615 | 1 | — | 0550-export.js |
| readHistoryFile | 33624 | 66 | histPinned | 0550-export.js |
| historyFileText | 33694 | 1 | — | 0550-export.js |
| exportHistory | 33697 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33728 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33733 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33741 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33751 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33757 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33766 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33784 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33814 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33837 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33844 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33879 | 7 | — | 0570-back-pause.js |
| resetKeys | 33890 | 20 | — | 0570-back-pause.js |
| resetSheet | 33910 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33935 | 12 | — | 0570-back-pause.js |
| undoReady | 33949 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33953 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33955 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33958 | 7 | — | 0570-back-pause.js |
| resetAll | 33965 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33995 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34001 | 10 | — | 0570-back-pause.js |
| resetUndo | 34011 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34071 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34080 | 9 | — | 0570-back-pause.js |
| plainObj | 34089 | 1 | — | 0570-back-pause.js |
| nameOk | 34091 | 1 | — | 0570-back-pause.js |
| textOk | 34092 | 1 | — | 0570-back-pause.js |
| defVarOk | 34093 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34094 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34097 | 2 | — | 0570-back-pause.js |
| backupValue | 34100 | 50 | — | 0570-back-pause.js |
| backupCheck | 34153 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34202 | 4 | — | 0570-back-pause.js |
| utf8Size | 34227 | 10 | — | 0570-back-pause.js |
| megabytes | 34237 | 1 | — | 0570-back-pause.js |
| groupedInt | 34238 | 1 | — | 0570-back-pause.js |
| backupOver | 34240 | 35 | — | 0570-back-pause.js |
| backupData | 34276 | 23 | — | 0570-back-pause.js |
| backupExport | 34299 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34336 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34350 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34368 | 13 | — | 0570-back-pause.js |
| backupArrived | 34382 | 7 | — | 0570-back-pause.js |
| backupSheet | 34390 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34420 | 12 | — | 0570-back-pause.js |
| backupApply | 34432 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34480 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34481 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34514 | 3 | — | 0580-boot.js |
| activeSkin | 34517 | 1 | — | 0580-boot.js |
| skinFace | 34519 | 6 | — | 0580-boot.js |
| openSettingAt | 34526 | 8 | — | 0580-boot.js |
| openThemes | 34535 | 5 | — | 0580-boot.js |
| closeSkinTip | 34545 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34546 | 21 | skinTip | 0580-boot.js |
| tellBars | 34570 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34580 | 7 | — | 0580-boot.js |
| addKeyHint | 34588 | 4 | — | 0580-boot.js |
| syncKeyHints | 34592 | 6 | — | 0580-boot.js |
| fitKeyHints | 34600 | 13 | — | 0580-boot.js |
| applyTheme | 34614 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34645 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34669 | 20 | — | 0580-boot.js |
| chooseLanguage | 34692 | 5 | — | 0580-boot.js |
| langAutoLabel | 34698 | 5 | — | 0580-boot.js |
| langAutoNote | 34703 | 1 | — | 0580-boot.js |
| setLanguage | 34704 | 25 | — | 0580-boot.js |
| boot | 34753 | 28 | — | 0580-boot.js |
| startupMark | 34786 | 8 | — | 0580-boot.js |
| startEngine | 34794 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
