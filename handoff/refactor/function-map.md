# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,915、ページの関数の一番上の関数 1,529、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21740 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29239 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28365 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23113 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21484 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4838 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26224 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24530 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15340 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32614 | 202 | settings | 0520-settings.js |
| liquidPaint | 20570 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23750 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8317 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30904 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19564 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12583 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17903 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15563 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18660 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20362 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29939 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27970 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24835 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30662 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16126 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15087 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14843 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13219 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20036 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4272 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10587 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26454 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10048 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25007 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7477 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25113 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28243 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11472 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34543 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4815 | 3 | 2 | commit, commitWork |
| stopping | 4815 | 3 | 2 | commit, commitWork |
| skinTip | 34608 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4815 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10918 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11472 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11472 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33396 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25674 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7477 | 3 | 1 | renderHistory |
| engineName | 32915 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1297 | 2 | 1 | memOp |
| liveRes | 1323 | 2 | 1 | showPreview |
| progEl | 1983 | 2 | 1 | progBand |
| previewTimer | 2868 | 2 | 1 | exprChanged |
| busyTimer | 4815 | 2 | 1 | commitWork |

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
| symbolNote | 4775 | 20 | — | 0100-giac-1.js |
| inchNote | 4795 | 11 | — | 0100-giac-1.js |
| cutMessage | 4807 | 6 | — | 0100-giac-1.js |
| commit | 4826 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4838 | 240 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5093 | 1 | — | 0100-giac-1.js |
| keptStale | 5094 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5096 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5100 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5107 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5151 | 19 | — | 0100-giac-1.js |
| releaseKept | 5172 | 31 | kept | 0100-giac-1.js |
| keptCut | 5208 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5256 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5280 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5290 | 16 | — | 0100-giac-1.js |
| definitionMade | 5306 | 27 | — | 0100-giac-1.js |
| setInput | 5334 | 8 | — | 0100-giac-1.js |
| ansResolved | 5348 | 13 | — | 0110-giac-2.js |
| ansAgain | 5366 | 22 | ansLater | 0110-giac-2.js |
| announce | 5411 | 7 | — | 0110-giac-2.js |
| formBoxes | 5444 | 1 | — | 0110-giac-2.js |
| cfRow | 5446 | 1 | — | 0110-giac-2.js |
| cfCol | 5447 | 1 | — | 0110-giac-2.js |
| cfOp | 5448 | 1 | — | 0110-giac-2.js |
| cfBig | 5449 | 1 | — | 0110-giac-2.js |
| cfT | 5450 | 1 | — | 0110-giac-2.js |
| cfLbl | 5451 | 1 | — | 0110-giac-2.js |
| textWidth | 5551 | 1 | — | 0110-giac-2.js |
| cfTeX | 5553 | 1 | — | 0110-giac-2.js |
| renderTeX | 5554 | 4 | — | 0110-giac-2.js |
| scanBox | 5562 | 11 | — | 0110-giac-2.js |
| boxText | 5574 | 5 | — | 0110-giac-2.js |
| isName | 5579 | 1 | — | 0110-giac-2.js |
| asUnknown | 5582 | 5 | — | 0110-giac-2.js |
| formUnknown | 5590 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5592 | 9 | — | 0110-giac-2.js |
| formVar | 5602 | 5 | — | 0110-giac-2.js |
| formValue | 5607 | 10 | — | 0110-giac-2.js |
| eqNames | 5618 | 4 | — | 0110-giac-2.js |
| countEq | 5622 | 1 | — | 0110-giac-2.js |
| formProblems | 5624 | 36 | — | 0110-giac-2.js |
| formMissing | 5661 | 9 | — | 0110-giac-2.js |
| openForm | 5671 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5792 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5854 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5878 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5928 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5932 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5967 | 7 | — | 0110-giac-2.js |
| showCellPos | 5974 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5979 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6007 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6017 | 1 | — | 0110-giac-2.js |
| buildEquations | 6018 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6052 | 2 | — | 0110-giac-2.js |
| removeEquation | 6054 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6065 | 6 | — | 0110-giac-2.js |
| eqSide | 6072 | 5 | — | 0110-giac-2.js |
| solveExpr | 6077 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6091 | 4 | — | 0110-giac-2.js |
| closeForm | 6095 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6107 | 4 | — | 0110-giac-2.js |
| focusBox | 6114 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6123 | 11 | — | 0110-giac-2.js |
| formEnter | 6137 | 17 | — | 0110-giac-2.js |
| formChanged | 6154 | 63 | — | 0110-giac-2.js |
| revealResult | 6221 | 14 | — | 0110-giac-2.js |
| formInsert | 6236 | 17 | — | 0110-giac-2.js |
| formCalculate | 6253 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6278 | 8 | — | 0110-giac-2.js |
| formRestore | 6286 | 8 | — | 0110-giac-2.js |
| formRemember | 6295 | 19 | — | 0110-giac-2.js |
| keepDraft | 6317 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6322 | 5 | — | 0110-giac-2.js |
| formStep | 6328 | 14 | — | 0110-giac-2.js |
| formClear | 6342 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6353 | 23 | — | 0110-giac-2.js |
| matrixCells | 6377 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6387 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6400 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6417 | 6 | — | 0110-giac-2.js |
| pasteValue | 6425 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6433 | 10 | — | 0110-giac-2.js |
| pastedValues | 6444 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6455 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6510 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6518 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6544 | 27 | — | 0110-giac-2.js |
| parseBlock | 6571 | 17 | — | 0110-giac-2.js |
| formPaste | 6588 | 42 | — | 0110-giac-2.js |
| splitTop | 6632 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6643 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6686 | 8 | — | 0110-giac-2.js |
| hasX | 6700 | 1 | — | 0110-giac-2.js |
| hasVar | 6701 | 1 | — | 0110-giac-2.js |
| r6 | 6702 | 1 | — | 0110-giac-2.js |
| eqVars | 6703 | 4 | — | 0110-giac-2.js |
| formGraphable | 6707 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6727 | 11 | — | 0110-giac-2.js |
| around | 6738 | 1 | — | 0110-giac-2.js |
| pairText | 6739 | 1 | — | 0110-giac-2.js |
| formGraph | 6740 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6824 | 11 | — | 0120-giac-3.js |
| plotSystem | 6836 | 15 | — | 0120-giac-3.js |
| matrixRows | 6862 | 15 | — | 0120-giac-3.js |
| graphRoute | 6877 | 32 | — | 0120-giac-3.js |
| graphOf | 6909 | 23 | — | 0120-giac-3.js |
| graphLabel | 6933 | 2 | — | 0120-giac-3.js |
| plottable | 6940 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6949 | 1 | — | 0120-giac-3.js |
| beforeClose | 6951 | 4 | — | 0120-giac-3.js |
| selectBox | 6957 | 17 | — | 0120-giac-3.js |
| firstPart | 6976 | 5 | — | 0120-giac-3.js |
| lineRefs | 6988 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6989 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7011 | 18 | — | 0120-giac-3.js |
| insertText | 7032 | 7 | — | 0120-giac-3.js |
| wrapValue | 7039 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7053 | 7 | — | 0120-giac-3.js |
| roundHowText | 7061 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7067 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7092 | 4 | — | 0120-giac-3.js |
| halfUlp | 7097 | 5 | — | 0120-giac-3.js |
| applyUnc | 7104 | 9 | — | 0120-giac-3.js |
| settlePM | 7117 | 1 | — | 0120-giac-3.js |
| settleUnc | 7122 | 21 | — | 0120-giac-3.js |
| pmRight | 7161 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7162 | 1 | — | 0120-giac-3.js |
| lossKind | 7163 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7178 | 1 | — | 0120-giac-3.js |
| lossFound | 7181 | 17 | — | 0120-giac-3.js |
| settleLoss | 7200 | 31 | — | 0120-giac-3.js |
| lossPreview | 7233 | 6 | — | 0120-giac-3.js |
| decParts | 7240 | 6 | — | 0120-giac-3.js |
| sigDigits | 7247 | 1 | — | 0120-giac-3.js |
| roundSig | 7249 | 12 | — | 0120-giac-3.js |
| decAgree | 7262 | 7 | — | 0120-giac-3.js |
| curPrecision | 7270 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7274 | 1 | — | 0120-giac-3.js |
| ansBack | 7290 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7309 | 1 | — | 0120-giac-3.js |
| hpGet | 7310 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7312 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7316 | 5 | — | 0120-giac-3.js |
| refApprox | 7322 | 10 | — | 0120-giac-3.js |
| refineRefs | 7336 | 20 | — | 0120-giac-3.js |
| lineAgain | 7359 | 1 | — | 0120-giac-3.js |
| bigExact | 7360 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7387 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7399 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7405 | 4 | — | 0120-giac-3.js |
| insertResult | 7410 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7444 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7453 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7455 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7461 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7462 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7470 | 1 | — | 0120-giac-3.js |
| renderHistory | 7478 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7517 | 4 | — | 0120-giac-3.js |
| drawOlder | 7521 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7536 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7540 | 12 | — | 0120-giac-3.js |
| historyItem | 7553 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7615 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7641 | 16 | — | 0120-giac-3.js |
| oneItems | 7662 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7663 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7664 | 11 | — | 0120-giac-3.js |
| oneLines | 7675 | 14 | — | 0120-giac-3.js |
| edgeFade | 7691 | 6 | — | 0120-giac-3.js |
| fadeSel | 7701 | 1 | — | 0120-giac-3.js |
| fadesIn | 7702 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7715 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7724 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7750 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7801 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7802 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7810 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7842 | 89 | — | 0120-giac-3.js |
| functionOfX | 7934 | 8 | — | 0120-giac-3.js |
| outerParens | 7943 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7962 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8021 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8031 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8041 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8054 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8058 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8070 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8081 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8084 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8104 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8110 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8111 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8118 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8145 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8165 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8275 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8317 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8506 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8571 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8603 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8623 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9735 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9747 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9770 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9773 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9777 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9794 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9795 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9807 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9818 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9880 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9919 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10032 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10074 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10081 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10082 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10095 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10096 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10097 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10103 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10129 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10137 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10203 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10245 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10254 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10263 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10272 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10282 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10296 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10312 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10317 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10329 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10330 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10331 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10332 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10336 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10339 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10347 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10348 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10360 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10361 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10363 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10391 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10406 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10407 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10417 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10430 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10464 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10476 | 102 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10579 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10588 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10605 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10614 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10635 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10641 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10662 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10668 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10678 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10693 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10725 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10730 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10767 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10780 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10824 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10891 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10899 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10919 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10924 | 14 | — | 0160-examples.js |
| runStarter | 10938 | 6 | nextOpts | 0160-examples.js |
| useExample | 11086 | 5 | — | 0160-examples.js |
| openExamples | 11091 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11125 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11160 | 7 | — | 0170-catalogs.js |
| catName | 11204 | 1 | — | 0170-catalogs.js |
| openCatalog | 11339 | 73 | — | 0170-catalogs.js |
| catalogRow | 11412 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11445 | 11 | — | 0170-catalogs.js |
| useItem | 11456 | 5 | — | 0170-catalogs.js |
| unitText | 11498 | 5 | — | 0170-catalogs.js |
| loadSugData | 11503 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11510 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11538 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11549 | 15 | — | 0170-catalogs.js |
| unitsIn | 11566 | 14 | — | 0170-catalogs.js |
| unitNote | 11580 | 1 | — | 0170-catalogs.js |
| conversionChips | 11582 | 13 | — | 0170-catalogs.js |
| nameChips | 11597 | 40 | — | 0170-catalogs.js |
| unitCategory | 11638 | 4 | — | 0170-catalogs.js |
| showSuggest | 11642 | 11 | — | 0170-catalogs.js |
| applySuggest | 11654 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11675 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11715 | 62 | — | 0170-catalogs.js |
| argContext | 11782 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11800 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11835 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11863 | 1 | — | 0180-plot.js |
| topParts | 11865 | 12 | — | 0180-plot.js |
| topEquals | 11878 | 9 | — | 0180-plot.js |
| lineItems | 11890 | 28 | — | 0180-plot.js |
| equal2dKey | 11922 | 1 | — | 0180-plot.js |
| equal2dFor | 11923 | 9 | — | 0180-plot.js |
| plotItems | 11932 | 7 | — | 0180-plot.js |
| boxKind | 11940 | 1 | — | 0180-plot.js |
| tRange | 11942 | 1 | — | 0180-plot.js |
| sampleCurve | 11944 | 27 | — | 0180-plot.js |
| marchCells | 11973 | 48 | — | 0180-plot.js |
| gridAxis | 12021 | 1 | — | 0180-plot.js |
| computeImplicit | 12023 | 45 | — | 0180-plot.js |
| implicitWindow | 12069 | 8 | — | 0180-plot.js |
| shownExpr | 12080 | 1 | — | 0180-plot.js |
| setItems | 12081 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12118 | 1 | — | 0190-sliders.js |
| sliderLetters | 12120 | 13 | — | 0190-sliders.js |
| withSliders | 12134 | 4 | — | 0190-sliders.js |
| sliderOf | 12141 | 9 | — | 0190-sliders.js |
| sliderSet | 12150 | 5 | — | 0190-sliders.js |
| sliderNum | 12156 | 5 | — | 0190-sliders.js |
| sliderValues | 12161 | 5 | — | 0190-sliders.js |
| sliderShown | 12166 | 1 | — | 0190-sliders.js |
| sliderBox | 12169 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12295 | 22 | — | 0190-sliders.js |
| sliderGif | 12319 | 39 | — | 0190-sliders.js |
| frameWithBand | 12359 | 12 | — | 0190-sliders.js |
| closedCurve | 12373 | 6 | — | 0190-sliders.js |
| selfCrossings | 12385 | 35 | — | 0190-sliders.js |
| crossesItself | 12420 | 38 | — | 0190-sliders.js |
| overlapShare | 12461 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12497 | 1 | — | 0190-sliders.js |
| curveValue | 12498 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12512 | 23 | — | 0190-sliders.js |
| computeCurves | 12535 | 9 | — | 0190-sliders.js |
| curvesBox | 12545 | 8 | — | 0190-sliders.js |
| drawCurves | 12553 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12573 | 10 | — | 0190-sliders.js |
| openPlot | 12583 | 174 | — | 0190-sliders.js |
| openPlotWith | 12765 | 30 | — | 0190-sliders.js |
| askEngine | 12801 | 4 | — | 0190-sliders.js |
| numValue | 12809 | 4 | — | 0190-sliders.js |
| exactText | 12814 | 4 | — | 0190-sliders.js |
| applyPending | 12819 | 35 | — | 0190-sliders.js |
| compute | 12854 | 84 | — | 0190-sliders.js |
| autoView | 12938 | 50 | — | 0190-sliders.js |
| ctlRoom | 12989 | 4 | — | 0190-sliders.js |
| withoutRoom | 12994 | 5 | — | 0190-sliders.js |
| gifRoom | 13000 | 5 | — | 0190-sliders.js |
| niceStep | 13005 | 6 | — | 0190-sliders.js |
| engineNum | 13012 | 3 | — | 0190-sliders.js |
| fmt | 13016 | 7 | — | 0190-sliders.js |
| gridValues | 13025 | 8 | — | 0190-sliders.js |
| viewOk | 13034 | 4 | — | 0190-sliders.js |
| draw | 13038 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13149 | 27 | — | 0190-sliders.js |
| shortValue | 13178 | 10 | — | 0190-sliders.js |
| zoom | 13188 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13219 | 134 | — | 0190-sliders.js |
| showPoint | 13353 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13379 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13425 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13426 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13431 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13447 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13451 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13452 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13467 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13493 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13500 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13515 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13563 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13572 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13583 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13594 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13605 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13629 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13642 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13663 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13670 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13677 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13696 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13716 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13729 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13758 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13763 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13786 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13805 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13828 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13834 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13841 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13860 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13886 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13898 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13911 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13918 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13919 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13921 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13922 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13928 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13945 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13972 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14039 | 56 | — | 0230-area.js |
| syncAreaBox | 14096 | 8 | — | 0230-area.js |
| setAreaOpen | 14106 | 11 | — | 0230-area.js |
| revToggled | 14119 | 11 | — | 0230-area.js |
| revFailed | 14138 | 6 | — | 0230-area.js |
| revLit | 14144 | 1 | — | 0230-area.js |
| revTo3d | 14145 | 25 | — | 0230-area.js |
| revHint | 14172 | 5 | — | 0230-area.js |
| revReady | 14179 | 7 | — | 0230-area.js |
| buildShapes | 14190 | 27 | — | 0230-area.js |
| buildShapes2d | 14217 | 1 | — | 0230-area.js |
| drawShape2d | 14220 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14231 | 19 | — | 0230-area.js |
| areaG | 14250 | 1 | — | 0230-area.js |
| areaTyped | 14254 | 1 | — | 0230-area.js |
| areaPairChanged | 14255 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14322 | 16 | — | 0230-area.js |
| findCrossings | 14340 | 32 | — | 0230-area.js |
| niceNumber | 14374 | 14 | — | 0230-area.js |
| short | 14388 | 1 | — | 0230-area.js |
| numberPart | 14390 | 4 | — | 0230-area.js |
| splitRoots | 14395 | 8 | — | 0230-area.js |
| computeArea | 14406 | 9 | — | 0230-area.js |
| areaKey | 14416 | 4 | — | 0230-area.js |
| showAreaMode | 14420 | 7 | — | 0230-area.js |
| setAreaMode | 14427 | 11 | — | 0230-area.js |
| revealArea | 14439 | 9 | — | 0230-area.js |
| computeAreaOnly | 14449 | 72 | — | 0230-area.js |
| numberPartVec | 14521 | 1 | — | 0230-area.js |
| seriesY | 14524 | 11 | — | 0230-area.js |
| drawArea | 14535 | 88 | — | 0230-area.js |
| fmtK | 14624 | 5 | — | 0230-area.js |
| revState | 14630 | 4 | — | 0230-area.js |
| revUndoable | 14634 | 12 | — | 0230-area.js |
| revRestore | 14646 | 7 | — | 0230-area.js |
| revOpen | 14654 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14673 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14674 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14676 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14679 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14688 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14691 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14703 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14737 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14744 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14752 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14772 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14782 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14786 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14841 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14843 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14981 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15008 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15087 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15229 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15261 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15274 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15290 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15291 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15293 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15305 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15318 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15325 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15329 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15340 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15546 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15563 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15729 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15747 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15750 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15774 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15794 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15801 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15826 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15839 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15905 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16018 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16053 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16066 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16095 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16117 | 1 | — | 0260-volume.js |
| shapeTo3d | 16119 | 7 | — | 0260-volume.js |
| buildVolume3d | 16126 | 141 | — | 0260-volume.js |
| volumeAuto | 16269 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16281 | 5 | — | 0260-volume.js |
| drawSphere | 16288 | 25 | — | 0260-volume.js |
| clearVolume | 16314 | 8 | — | 0260-volume.js |
| setVolumeShade | 16324 | 14 | — | 0260-volume.js |
| solidNow | 16346 | 7 | — | 0260-volume.js |
| showSolidValues | 16353 | 17 | — | 0260-volume.js |
| solidRefresh | 16371 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16376 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16383 | 30 | — | 0260-volume.js |
| volumeSetup | 16414 | 10 | — | 0260-volume.js |
| realRegion | 16434 | 9 | — | 0260-volume.js |
| findRealRegion | 16443 | 58 | — | 0260-volume.js |
| signChanges | 16502 | 9 | — | 0260-volume.js |
| polar | 16511 | 1 | — | 0260-volume.js |
| regionExpr | 16514 | 6 | — | 0260-volume.js |
| regionNumeric | 16522 | 10 | — | 0260-volume.js |
| regionDigits | 16533 | 1 | — | 0260-volume.js |
| regionExact | 16539 | 1 | — | 0260-volume.js |
| regionIntegral | 16542 | 9 | — | 0260-volume.js |
| aboutValue | 16552 | 1 | — | 0260-volume.js |
| computeVolume | 16555 | 32 | — | 0260-volume.js |
| encOffer | 16590 | 9 | — | 0260-volume.js |
| computeSurface | 16601 | 64 | — | 0260-volume.js |
| encD | 16688 | 1 | — | 0260-volume.js |
| encGrid | 16690 | 5 | — | 0260-volume.js |
| encParts | 16696 | 22 | — | 0260-volume.js |
| encEdge | 16720 | 14 | — | 0260-volume.js |
| nearSimples | 16735 | 12 | — | 0260-volume.js |
| nearSimple | 16747 | 1 | — | 0260-volume.js |
| shiftSq | 16749 | 1 | — | 0260-volume.js |
| encValues | 16751 | 1 | — | 0260-volume.js |
| encRound | 16753 | 39 | — | 0260-volume.js |
| encRect | 16794 | 33 | — | 0260-volume.js |
| encSum | 16829 | 28 | — | 0260-volume.js |
| encNumeric | 16859 | 6 | — | 0260-volume.js |
| encText | 16866 | 12 | — | 0260-volume.js |
| encExpr | 16880 | 13 | — | 0260-volume.js |
| encIntegral | 16895 | 20 | — | 0260-volume.js |
| encRegion | 16918 | 34 | — | 0260-volume.js |
| computeEnclosed | 16953 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17042 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17043 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17057 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17074 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17076 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17175 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17247 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17264 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17264 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17266 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17273 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17288 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17296 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17302 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17336 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17346 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17357 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17441 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17447 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17465 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17538 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17540 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17549 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17574 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17605 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17671 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17691 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17704 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17715 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17716 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17772 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17773 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17779 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17803 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17812 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17843 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17850 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17853 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17860 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17878 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17882 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17897 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17902 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17903 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18078 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18091 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18141 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18149 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18165 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18199 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18217 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18218 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18225 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18231 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18243 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18248 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18263 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18282 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18303 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18353 | 10 | — | 0290-3d-plot-1.js |
| labText | 18364 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18367 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18368 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18379 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18394 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18399 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18418 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18433 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18462 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18464 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18466 | 1 | — | 0290-3d-plot-1.js |
| digits | 18468 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18478 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18482 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18489 | 29 | — | 0290-3d-plot-1.js |
| digText | 18519 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18528 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18530 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18532 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18536 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18548 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18628 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18637 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18653 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18660 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18824 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18851 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18880 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18901 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18913 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18926 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18939 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18999 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19002 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19031 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19109 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19140 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19182 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19228 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19235 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19241 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19250 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19255 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19261 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19262 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19263 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19267 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19268 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19269 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19277 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19329 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19353 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19410 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19440 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19471 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19495 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19502 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19557 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19564 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19775 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19794 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19837 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19840 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19841 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19843 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19847 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19853 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19968 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20016 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20036 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20171 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20184 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20241 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20362 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20527 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20570 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20770 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20791 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20793 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20804 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20823 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20854 | 1 | — | 0310-3d-plot-3.js |
| pp | 20856 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20859 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20866 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20876 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20883 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20921 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20961 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20969 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20976 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21006 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21008 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21015 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21032 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21046 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21121 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21236 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21306 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21335 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21388 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21413 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21472 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21484 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21736 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21740 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22523 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22536 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22557 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22588 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22808 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22809 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22811 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22820 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22821 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22823 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22826 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22827 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22833 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22844 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22845 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22858 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22891 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22903 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22923 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22946 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22970 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22991 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23006 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23026 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23051 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23061 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23084 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23113 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23635 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23641 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23643 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23662 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23720 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23724 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23730 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23738 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23750 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23950 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23953 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23956 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23957 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23958 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23984 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23991 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24003 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24012 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24032 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24055 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24061 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24065 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24084 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24122 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24166 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24200 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24202 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24203 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24209 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24211 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24223 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24236 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24248 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24259 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24278 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24291 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24313 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24320 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24332 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24337 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24382 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24410 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24425 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24462 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24530 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24739 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24764 | 14 | — | 0380-user-definitions.js |
| noteNames | 24779 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24795 | 26 | — | 0380-user-definitions.js |
| renameDef | 24825 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24834 | 1 | — | 0380-user-definitions.js |
| openDefs | 24835 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 24982 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24990 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25008 | 9 | — | 0390-exchange-rates.js |
| openRates | 25017 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25051 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25058 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25069 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25079 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25114 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25129 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25140 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25153 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25164 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25200 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25213 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25220 | 12 | — | 0400-history-search-selection.js |
| selMore | 25232 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25262 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25267 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25278 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25282 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25295 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25300 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25325 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25350 | 12 | — | 0410-memory-keys.js |
| showMemory | 25362 | 4 | — | 0410-memory-keys.js |
| memOp | 25366 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25419 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25436 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25446 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25452 | 5 | — | 0420-what-is-new.js |
| closeNews | 25459 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25460 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25505 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25528 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25529 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25532 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25543 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25545 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25574 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25584 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25589 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25598 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25648 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25650 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25666 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25675 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25683 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25700 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25722 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25740 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25747 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25763 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25766 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25772 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25781 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25802 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25825 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25846 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25847 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25861 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25867 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25873 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25888 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 25992 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 25999 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26027 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26033 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26042 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26049 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26058 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26063 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26068 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26069 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26070 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26079 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26084 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26095 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26102 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26126 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26129 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26146 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26177 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26184 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26187 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26190 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26194 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26205 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26224 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26439 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26457 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26459 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26467 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26470 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26479 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26486 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26493 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26521 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26522 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26526 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26538 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26552 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26614 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26647 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26736 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26749 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26782 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26845 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26847 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26883 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26890 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26892 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26893 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26895 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26895 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26896 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26898 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26900 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26901 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26904 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26908 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26908 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26910 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26911 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26912 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26914 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26916 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26929 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26935 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26938 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26939 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26943 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27004 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27014 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27024 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27127 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27202 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27252 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27325 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27365 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27370 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27376 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27434 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27441 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27443 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27464 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27470 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27471 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27517 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27532 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27536 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27542 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27548 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27594 | 1 | — | 0450-conversion.js |
| fuelFrom | 27595 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27598 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27617 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27619 | 5 | — | 0460-statistics-1.js |
| statNum | 27625 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27640 | 5 | — | 0460-statistics-1.js |
| statVal | 27649 | 4 | — | 0460-statistics-1.js |
| statPlain | 27660 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27681 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27693 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27704 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27717 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27724 | 4 | — | 0460-statistics-1.js |
| statMedian | 27734 | 1 | — | 0460-statistics-1.js |
| statSum | 27738 | 5 | — | 0460-statistics-1.js |
| statOne | 27744 | 17 | — | 0460-statistics-1.js |
| allSame | 27764 | 1 | — | 0460-statistics-1.js |
| statLine | 27767 | 17 | — | 0460-statistics-1.js |
| statR2 | 27786 | 10 | — | 0460-statistics-1.js |
| statModels | 27797 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27916 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27926 | 14 | — | 0460-statistics-1.js |
| slipKey | 27968 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27970 | 155 | — | 0460-statistics-1.js |
| importDecode | 28140 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28157 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28178 | 7 | — | 0460-statistics-1.js |
| importParse | 28186 | 33 | — | 0460-statistics-1.js |
| importFailText | 28219 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28230 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28245 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28320 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28345 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28351 | 2 | — | 0460-statistics-1.js |
| noteWord | 28354 | 1 | — | 0460-statistics-1.js |
| noteUses | 28356 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28365 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29016 | 9 | — | 0460-statistics-1.js |
| DISTS | 29026 | 7 | — | 0460-statistics-1.js |
| distCheck | 29035 | 7 | — | 0460-statistics-1.js |
| distPdf | 29043 | 14 | — | 0460-statistics-1.js |
| distMoments | 29058 | 7 | — | 0470-statistics-2.js |
| distRange | 29065 | 8 | — | 0470-statistics-2.js |
| distExpr | 29079 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29096 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29139 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29167 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29183 | 8 | — | 0470-statistics-2.js |
| tickNum | 29191 | 1 | — | 0470-statistics-2.js |
| binStep | 29195 | 10 | — | 0470-statistics-2.js |
| statPoly | 29206 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29227 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29229 | 1 | — | 0470-statistics-2.js |
| statsWith | 29233 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29239 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29939 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30302 | 1 | — | 0480-tools-1.js |
| toolMatches | 30303 | 6 | — | 0480-tools-1.js |
| toolTexts | 30314 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30327 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30336 | 4 | — | 0480-tools-1.js |
| toolMoment | 30345 | 1 | — | 0480-tools-1.js |
| toolCopy | 30346 | 1 | — | 0480-tools-1.js |
| toolKeep | 30347 | 1 | — | 0480-tools-1.js |
| toolMemo | 30349 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30350 | 1 | — | 0480-tools-1.js |
| itApi | 30351 | 8 | — | 0480-tools-1.js |
| loadCAD | 30360 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30366 | 4 | — | 0480-tools-1.js |
| cadApi | 30370 | 12 | — | 0480-tools-1.js |
| openCAD | 30382 | 4 | — | 0480-tools-1.js |
| pickCad | 30388 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30413 | 8 | — | 0480-tools-1.js |
| cadArrived | 30421 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30448 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30451 | 4 | — | 0480-tools-1.js |
| arApi | 30457 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30464 | 3 | — | 0480-tools-1.js |
| loadTech | 30470 | 4 | — | 0480-tools-1.js |
| jsonOf | 30474 | 1 | — | 0480-tools-1.js |
| techApi | 30475 | 23 | — | 0480-tools-1.js |
| openTech | 30498 | 3 | — | 0480-tools-1.js |
| addToolLine | 30503 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30514 | 1 | — | 0480-tools-1.js |
| itKindOf | 30519 | 15 | — | 0480-tools-1.js |
| itWork | 30534 | 4 | — | 0480-tools-1.js |
| itPreview | 30539 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30547 | 6 | — | 0480-tools-1.js |
| updateItBand | 30556 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30572 | 3 | — | 0480-tools-1.js |
| useTool | 30575 | 11 | — | 0480-tools-1.js |
| toolRow | 30586 | 5 | — | 0480-tools-1.js |
| openTools | 30591 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30634 | 2 | — | 0480-tools-1.js |
| PV | 30637 | 23 | — | 0480-tools-1.js |
| PHYS | 30662 | 144 | — | 0480-tools-1.js |
| sigDigits | 30807 | 8 | — | 0480-tools-1.js |
| sigRound | 30817 | 13 | — | 0480-tools-1.js |
| unitShow | 30831 | 1 | — | 0480-tools-1.js |
| supNum | 30832 | 1 | — | 0480-tools-1.js |
| unitDim | 30835 | 8 | — | 0480-tools-1.js |
| physValue | 30845 | 11 | — | 0480-tools-1.js |
| physParse | 30857 | 6 | — | 0480-tools-1.js |
| physSolve | 30864 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30904 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31101 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31102 | 1 | — | 0480-tools-1.js |
| prRng | 31105 | 5 | — | 0480-tools-1.js |
| prGcd | 31110 | 1 | — | 0480-tools-1.js |
| prQ | 31111 | 1 | — | 0480-tools-1.js |
| prQtext | 31112 | 1 | — | 0480-tools-1.js |
| prPoly | 31115 | 9 | — | 0480-tools-1.js |
| prMake | 31125 | 75 | — | 0480-tools-1.js |
| prSteps | 31201 | 1 | — | 0480-tools-1.js |
| prAsk | 31202 | 6 | — | 0480-tools-1.js |
| prAnswer | 31209 | 8 | — | 0480-tools-1.js |
| prParts | 31218 | 7 | — | 0480-tools-1.js |
| prJudge | 31226 | 23 | — | 0480-tools-1.js |
| prHint | 31250 | 11 | — | 0480-tools-1.js |
| prRedo | 31261 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31262 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31263 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31267 | 2 | — | 0480-tools-1.js |
| prIsIT | 31269 | 1 | — | 0480-tools-1.js |
| prSub | 31270 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31271 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31272 | 76 | — | 0480-tools-1.js |
| prAskIT | 31348 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31374 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31386 | 18 | — | 0480-tools-1.js |
| prHintIT | 31405 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31433 | 32 | — | 0480-tools-1.js |
| itGoName | 31581 | 6 | — | 0490-tools-2.js |
| itGo | 31587 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31592 | 23 | — | 0490-tools-2.js |
| openITIndex | 31615 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31629 | 13 | — | 0490-tools-2.js |
| prPrint | 31642 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31652 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31762 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31846 | 1 | — | 0490-tools-2.js |
| cardOf | 31855 | 1 | — | 0490-tools-2.js |
| levelName | 31856 | 1 | — | 0490-tools-2.js |
| openLearn | 31857 | 30 | — | 0490-tools-2.js |
| cardGraph | 31888 | 34 | — | 0490-tools-2.js |
| cardExample | 31925 | 18 | — | 0490-tools-2.js |
| cardSection | 31943 | 1 | — | 0490-tools-2.js |
| symLearned | 31960 | 1 | — | 0490-tools-2.js |
| symDictInto | 31961 | 26 | — | 0490-tools-2.js |
| symExample | 31989 | 5 | — | 0490-tools-2.js |
| symSlider | 31995 | 25 | — | 0490-tools-2.js |
| openSymCard | 32021 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32048 | 33 | — | 0490-tools-2.js |
| openCard | 32082 | 34 | — | 0490-tools-2.js |
| autoArgs | 32117 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32127 | 27 | — | 0490-tools-2.js |
| keyWhere | 32158 | 8 | — | 0490-tools-2.js |
| howShown | 32166 | 1 | — | 0490-tools-2.js |
| howGo | 32167 | 1 | — | 0490-tools-2.js |
| howRow | 32168 | 9 | — | 0490-tools-2.js |
| cardForLine | 32178 | 24 | — | 0490-tools-2.js |
| cardKeys | 32203 | 1 | — | 0490-tools-2.js |
| cardHow | 32208 | 7 | — | 0490-tools-2.js |
| lsE | 32216 | 1 | — | 0490-tools-2.js |
| lsS | 32217 | 1 | — | 0490-tools-2.js |
| lessonFill | 32228 | 10 | — | 0490-tools-2.js |
| prHow | 32239 | 1 | — | 0490-tools-2.js |
| unitSheet | 32242 | 10 | — | 0490-tools-2.js |
| newestLine | 32255 | 1 | — | 0490-tools-2.js |
| openToolId | 32256 | 1 | — | 0490-tools-2.js |
| open3dTry | 32257 | 7 | — | 0490-tools-2.js |
| needLine | 32264 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32265 | 36 | — | 0490-tools-2.js |
| openAppCard | 32301 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32320 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32325 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32333 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32345 | 8 | — | 0500-lists.js |
| openLists | 32353 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32363 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32416 | 2 | — | 0510-result-actions.js |
| copyActs | 32418 | 1 | — | 0510-result-actions.js |
| valueSheet | 32419 | 6 | — | 0510-result-actions.js |
| resultSheet | 32427 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32441 | 7 | — | 0510-result-actions.js |
| keepResult | 32453 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32614 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32816 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32849 | 10 | — | 0520-settings.js |
| fitBar | 32863 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32874 | 10 | — | 0520-settings.js |
| precisionSheet | 32885 | 14 | — | 0520-settings.js |
| cycle | 32899 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32925 | 5 | — | 0530-about.js |
| shareApp | 32931 | 6 | — | 0530-about.js |
| sendFeedback | 32939 | 9 | — | 0530-about.js |
| openAbout | 32948 | 51 | — | 0530-about.js |
| loadLicenses | 33000 | 10 | — | 0530-about.js |
| openLicenses | 33010 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33043 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33080 | 5 | — | 0540-pro.js |
| openTerms | 33088 | 1 | — | 0540-pro.js |
| cautionLine | 33094 | 4 | — | 0540-pro.js |
| joinSentences | 33099 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33104 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33116 | 1 | — | 0540-pro.js |
| PRO_LINE | 33118 | 24 | — | 0540-pro.js |
| PRO_INFO | 33143 | 32 | — | 0540-pro.js |
| proFeatures | 33179 | 7 | — | 0540-pro.js |
| proIco | 33209 | 6 | — | 0540-pro.js |
| freeFeatures | 33216 | 6 | — | 0540-pro.js |
| openPro | 33222 | 7 | — | 0540-pro.js |
| proStrip | 33233 | 18 | — | 0540-pro.js |
| fillPro | 33251 | 78 | — | 0540-pro.js |
| buyPro | 33329 | 4 | — | 0540-pro.js |
| restorePro | 33333 | 5 | — | 0540-pro.js |
| proChanged | 33339 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33355 | 30 | — | 0550-export.js |
| plainNumber | 33386 | 5 | — | 0550-export.js |
| clearHistImport | 33399 | 4 | histImport | 0550-export.js |
| importHistory | 33403 | 6 | histImport | 0550-export.js |
| fitFormOk | 33423 | 1 | — | 0550-export.js |
| histArith | 33424 | 16 | — | 0550-export.js |
| histValueOk | 33440 | 1 | — | 0550-export.js |
| histDec | 33448 | 1 | — | 0550-export.js |
| histKindCell | 33454 | 1 | — | 0550-export.js |
| histSolFits | 33460 | 7 | — | 0550-export.js |
| histValueFits | 33470 | 14 | — | 0550-export.js |
| histToolFromFile | 33488 | 15 | — | 0550-export.js |
| histKeyExpr | 33504 | 1 | — | 0550-export.js |
| histFromComma | 33506 | 7 | — | 0550-export.js |
| histFromFile | 33517 | 6 | — | 0550-export.js |
| histExprFromFile | 33526 | 4 | — | 0550-export.js |
| histMinute | 33532 | 1 | — | 0550-export.js |
| histFileSame | 33545 | 21 | — | 0550-export.js |
| histAnswerKey | 33569 | 6 | — | 0550-export.js |
| histSameLine | 33575 | 7 | — | 0550-export.js |
| renumberRead | 33586 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33599 | 6 | — | 0550-export.js |
| parseHistoryFile | 33606 | 66 | — | 0550-export.js |
| histCsvKey | 33679 | 1 | — | 0550-export.js |
| readHistoryFile | 33688 | 66 | histPinned | 0550-export.js |
| historyFileText | 33758 | 1 | — | 0550-export.js |
| exportHistory | 33761 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33792 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33797 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33805 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33815 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33821 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33830 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33848 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33878 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33901 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33908 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33943 | 7 | — | 0570-back-pause.js |
| resetKeys | 33954 | 20 | — | 0570-back-pause.js |
| resetSheet | 33974 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33999 | 12 | — | 0570-back-pause.js |
| undoReady | 34013 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34017 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34019 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34022 | 7 | — | 0570-back-pause.js |
| resetAll | 34029 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34059 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34065 | 10 | — | 0570-back-pause.js |
| resetUndo | 34075 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34135 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34144 | 9 | — | 0570-back-pause.js |
| plainObj | 34153 | 1 | — | 0570-back-pause.js |
| nameOk | 34155 | 1 | — | 0570-back-pause.js |
| textOk | 34156 | 1 | — | 0570-back-pause.js |
| defVarOk | 34157 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34158 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34161 | 2 | — | 0570-back-pause.js |
| backupValue | 34164 | 50 | — | 0570-back-pause.js |
| backupCheck | 34217 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34266 | 4 | — | 0570-back-pause.js |
| utf8Size | 34291 | 10 | — | 0570-back-pause.js |
| megabytes | 34301 | 1 | — | 0570-back-pause.js |
| groupedInt | 34302 | 1 | — | 0570-back-pause.js |
| backupOver | 34304 | 35 | — | 0570-back-pause.js |
| backupData | 34340 | 23 | — | 0570-back-pause.js |
| backupExport | 34363 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34400 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34414 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34432 | 13 | — | 0570-back-pause.js |
| backupArrived | 34446 | 7 | — | 0570-back-pause.js |
| backupSheet | 34454 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34484 | 12 | — | 0570-back-pause.js |
| backupApply | 34496 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34544 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34545 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34578 | 3 | — | 0580-boot.js |
| activeSkin | 34581 | 1 | — | 0580-boot.js |
| skinFace | 34583 | 6 | — | 0580-boot.js |
| openSettingAt | 34590 | 8 | — | 0580-boot.js |
| openThemes | 34599 | 5 | — | 0580-boot.js |
| closeSkinTip | 34609 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34610 | 21 | skinTip | 0580-boot.js |
| tellBars | 34634 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34644 | 7 | — | 0580-boot.js |
| addKeyHint | 34652 | 4 | — | 0580-boot.js |
| syncKeyHints | 34656 | 6 | — | 0580-boot.js |
| fitKeyHints | 34664 | 13 | — | 0580-boot.js |
| applyTheme | 34678 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34709 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34733 | 20 | — | 0580-boot.js |
| chooseLanguage | 34756 | 5 | — | 0580-boot.js |
| langAutoLabel | 34762 | 5 | — | 0580-boot.js |
| langAutoNote | 34767 | 1 | — | 0580-boot.js |
| setLanguage | 34768 | 25 | — | 0580-boot.js |
| boot | 34817 | 28 | — | 0580-boot.js |
| startupMark | 34850 | 8 | — | 0580-boot.js |
| startEngine | 34858 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
