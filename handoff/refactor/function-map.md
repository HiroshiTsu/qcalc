# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,987、ページの関数の一番上の関数 1,533、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21789 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29307 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28433 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23162 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21533 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4836 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26293 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24579 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15389 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32686 | 202 | settings | 0520-settings.js |
| liquidPaint | 20619 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23799 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8329 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30972 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19613 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12632 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17952 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15612 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18709 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20411 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30007 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28039 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24884 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30730 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16175 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15136 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14892 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13268 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20085 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4270 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10636 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26523 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 11 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10060 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25056 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7489 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25162 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28312 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11521 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34615 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4813 | 3 | 2 | commit, commitWork |
| stopping | 4813 | 3 | 2 | commit, commitWork |
| skinTip | 34680 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4813 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10967 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11521 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11521 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33468 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25743 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7489 | 3 | 1 | renderHistory |
| engineName | 32987 | 3 | 1 | startEngine |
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
| previewFor | 3116 | 25 | — | 0090-elements-2.js |
| runPreview | 3141 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3178 | 16 | — | 0090-elements-2.js |
| shownText | 3195 | 6 | — | 0090-elements-2.js |
| displayResult | 3201 | 6 | — | 0090-elements-2.js |
| copyResultText | 3209 | 5 | — | 0090-elements-2.js |
| latexOf | 3217 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3251 | 20 | — | 0090-elements-2.js |
| ungroupText | 3273 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3279 | 4 | — | 0090-elements-2.js |
| resultText | 3283 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3294 | 40 | — | 0090-elements-2.js |
| supText | 3347 | 1 | — | 0090-elements-2.js |
| topApprox | 3349 | 13 | — | 0090-elements-2.js |
| resultLines | 3363 | 7 | — | 0090-elements-2.js |
| hasUnits | 3371 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3376 | 7 | — | 0090-elements-2.js |
| numberNodes | 3386 | 41 | — | 0090-elements-2.js |
| plainInto | 3428 | 13 | — | 0090-elements-2.js |
| groupText | 3447 | 14 | — | 0090-elements-2.js |
| mathWords | 3465 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3529 | 8 | — | 0090-elements-2.js |
| mjLoad | 3543 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3563 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3600 | 7 | — | 0090-elements-2.js |
| showResult | 3607 | 20 | — | 0090-elements-2.js |
| fitLines | 3629 | 27 | — | 0090-elements-2.js |
| mathResult | 3662 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3802 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3803 | 6 | — | 0090-elements-2.js |
| endsOpen | 3810 | 1 | — | 0090-elements-2.js |
| localMessage | 3811 | 13 | — | 0090-elements-2.js |
| sayable | 3832 | 1 | — | 0090-elements-2.js |
| POLE | 3833 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3834 | 1 | — | 0090-elements-2.js |
| typedCall | 3836 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3847 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3860 | 1 | — | 0100-giac-1.js |
| casKind | 3861 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3880 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3892 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3902 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3912 | 10 | — | 0100-giac-1.js |
| casHint | 3924 | 13 | — | 0100-giac-1.js |
| casLoad | 3940 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3944 | 9 | — | 0100-giac-1.js |
| casFailText | 3955 | 1 | — | 0100-giac-1.js |
| casPlain | 3962 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3963 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3968 | 6 | — | 0100-giac-1.js |
| casSame | 3975 | 5 | — | 0100-giac-1.js |
| casNum | 3996 | 6 | — | 0100-giac-1.js |
| casClose | 4004 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4009 | 1 | — | 0100-giac-1.js |
| listOf | 4010 | 1 | — | 0100-giac-1.js |
| casCheck | 4011 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4119 | 5 | — | 0100-giac-1.js |
| casDefinite | 4129 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4181 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4213 | 23 | — | 0100-giac-1.js |
| topSplit | 4237 | 9 | — | 0100-giac-1.js |
| casAngled | 4252 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4258 | 12 | — | 0100-giac-1.js |
| casTry | 4270 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4405 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4424 | 65 | — | 0100-giac-1.js |
| topArgs | 4490 | 10 | — | 0100-giac-1.js |
| engineForm | 4504 | 77 | — | 0100-giac-1.js |
| exactAgain | 4592 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4603 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4640 | 15 | — | 0100-giac-1.js |
| quantityName | 4655 | 1 | — | 0100-giac-1.js |
| dimText | 4657 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4669 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4674 | 25 | — | 0100-giac-1.js |
| showPreview | 4707 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4719 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4720 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4721 | 35 | — | 0100-giac-1.js |
| inchHint | 4759 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4770 | 1 | — | 0100-giac-1.js |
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
| referenceParts | 6990 | 5 | — | 0120-giac-3.js |
| referenceText | 6995 | 1 | — | 0120-giac-3.js |
| replaceRefs | 6996 | 1 | — | 0120-giac-3.js |
| lineRefs | 6997 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6998 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7020 | 18 | — | 0120-giac-3.js |
| insertText | 7041 | 7 | — | 0120-giac-3.js |
| wrapValue | 7048 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7062 | 7 | — | 0120-giac-3.js |
| roundHowText | 7070 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7076 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7101 | 4 | — | 0120-giac-3.js |
| halfUlp | 7106 | 5 | — | 0120-giac-3.js |
| applyUnc | 7113 | 9 | — | 0120-giac-3.js |
| settlePM | 7126 | 1 | — | 0120-giac-3.js |
| settleUnc | 7131 | 21 | — | 0120-giac-3.js |
| pmRight | 7170 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7171 | 1 | — | 0120-giac-3.js |
| lossKind | 7172 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7187 | 1 | — | 0120-giac-3.js |
| lossFound | 7190 | 17 | — | 0120-giac-3.js |
| settleLoss | 7209 | 31 | — | 0120-giac-3.js |
| lossPreview | 7242 | 6 | — | 0120-giac-3.js |
| decParts | 7249 | 6 | — | 0120-giac-3.js |
| sigDigits | 7256 | 1 | — | 0120-giac-3.js |
| roundSig | 7258 | 12 | — | 0120-giac-3.js |
| decAgree | 7271 | 7 | — | 0120-giac-3.js |
| curPrecision | 7279 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7283 | 1 | — | 0120-giac-3.js |
| ansBack | 7299 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7318 | 1 | — | 0120-giac-3.js |
| hpGet | 7319 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7321 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7325 | 5 | — | 0120-giac-3.js |
| refApprox | 7331 | 10 | — | 0120-giac-3.js |
| refineRefs | 7345 | 23 | — | 0120-giac-3.js |
| lineAgain | 7371 | 1 | — | 0120-giac-3.js |
| bigExact | 7372 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7399 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7411 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7417 | 4 | — | 0120-giac-3.js |
| insertResult | 7422 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7456 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7465 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7467 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7473 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7474 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7482 | 1 | — | 0120-giac-3.js |
| renderHistory | 7490 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7529 | 4 | — | 0120-giac-3.js |
| drawOlder | 7533 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7548 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7552 | 12 | — | 0120-giac-3.js |
| historyItem | 7565 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7627 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7653 | 16 | — | 0120-giac-3.js |
| oneItems | 7674 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7675 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7676 | 11 | — | 0120-giac-3.js |
| oneLines | 7687 | 14 | — | 0120-giac-3.js |
| edgeFade | 7703 | 6 | — | 0120-giac-3.js |
| fadeSel | 7713 | 1 | — | 0120-giac-3.js |
| fadesIn | 7714 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7727 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7736 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7762 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7813 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7814 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7822 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7854 | 89 | — | 0120-giac-3.js |
| functionOfX | 7946 | 8 | — | 0120-giac-3.js |
| outerParens | 7955 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7974 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8033 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8043 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8053 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8066 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8070 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8082 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8093 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8096 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8116 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8122 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8123 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8130 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8157 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8177 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8287 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8329 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8518 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8583 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8615 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8635 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9747 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9759 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9782 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9785 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9789 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9806 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9807 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9819 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9830 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9892 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9931 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10044 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10086 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10093 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10094 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10107 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10108 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10109 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10115 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10141 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10149 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10215 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10257 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10266 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10275 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10284 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10294 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10308 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10324 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10329 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10341 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10342 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10343 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10344 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10348 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10351 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10362 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10363 | 9 | — | 0150-a-line-of-the.js |
| editRefs | 10376 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10387 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10388 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10390 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10418 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10433 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10434 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10445 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10458 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10492 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10504 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10628 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10637 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10654 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10663 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10684 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10690 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10711 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10717 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10727 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10742 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10774 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10779 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10816 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10829 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10873 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10940 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10948 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10968 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10973 | 14 | — | 0160-examples.js |
| runStarter | 10987 | 6 | nextOpts | 0160-examples.js |
| useExample | 11135 | 5 | — | 0160-examples.js |
| openExamples | 11140 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11174 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11209 | 7 | — | 0170-catalogs.js |
| catName | 11253 | 1 | — | 0170-catalogs.js |
| openCatalog | 11388 | 73 | — | 0170-catalogs.js |
| catalogRow | 11461 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11494 | 11 | — | 0170-catalogs.js |
| useItem | 11505 | 5 | — | 0170-catalogs.js |
| unitText | 11547 | 5 | — | 0170-catalogs.js |
| loadSugData | 11552 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11559 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11587 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11598 | 15 | — | 0170-catalogs.js |
| unitsIn | 11615 | 14 | — | 0170-catalogs.js |
| unitNote | 11629 | 1 | — | 0170-catalogs.js |
| conversionChips | 11631 | 13 | — | 0170-catalogs.js |
| nameChips | 11646 | 40 | — | 0170-catalogs.js |
| unitCategory | 11687 | 4 | — | 0170-catalogs.js |
| showSuggest | 11691 | 11 | — | 0170-catalogs.js |
| applySuggest | 11703 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11724 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11764 | 62 | — | 0170-catalogs.js |
| argContext | 11831 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11849 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11884 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11912 | 1 | — | 0180-plot.js |
| topParts | 11914 | 12 | — | 0180-plot.js |
| topEquals | 11927 | 9 | — | 0180-plot.js |
| lineItems | 11939 | 28 | — | 0180-plot.js |
| equal2dKey | 11971 | 1 | — | 0180-plot.js |
| equal2dFor | 11972 | 9 | — | 0180-plot.js |
| plotItems | 11981 | 7 | — | 0180-plot.js |
| boxKind | 11989 | 1 | — | 0180-plot.js |
| tRange | 11991 | 1 | — | 0180-plot.js |
| sampleCurve | 11993 | 27 | — | 0180-plot.js |
| marchCells | 12022 | 48 | — | 0180-plot.js |
| gridAxis | 12070 | 1 | — | 0180-plot.js |
| computeImplicit | 12072 | 45 | — | 0180-plot.js |
| implicitWindow | 12118 | 8 | — | 0180-plot.js |
| shownExpr | 12129 | 1 | — | 0180-plot.js |
| setItems | 12130 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12167 | 1 | — | 0190-sliders.js |
| sliderLetters | 12169 | 13 | — | 0190-sliders.js |
| withSliders | 12183 | 4 | — | 0190-sliders.js |
| sliderOf | 12190 | 9 | — | 0190-sliders.js |
| sliderSet | 12199 | 5 | — | 0190-sliders.js |
| sliderNum | 12205 | 5 | — | 0190-sliders.js |
| sliderValues | 12210 | 5 | — | 0190-sliders.js |
| sliderShown | 12215 | 1 | — | 0190-sliders.js |
| sliderBox | 12218 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12344 | 22 | — | 0190-sliders.js |
| sliderGif | 12368 | 39 | — | 0190-sliders.js |
| frameWithBand | 12408 | 12 | — | 0190-sliders.js |
| closedCurve | 12422 | 6 | — | 0190-sliders.js |
| selfCrossings | 12434 | 35 | — | 0190-sliders.js |
| crossesItself | 12469 | 38 | — | 0190-sliders.js |
| overlapShare | 12510 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12546 | 1 | — | 0190-sliders.js |
| curveValue | 12547 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12561 | 23 | — | 0190-sliders.js |
| computeCurves | 12584 | 9 | — | 0190-sliders.js |
| curvesBox | 12594 | 8 | — | 0190-sliders.js |
| drawCurves | 12602 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12622 | 10 | — | 0190-sliders.js |
| openPlot | 12632 | 174 | — | 0190-sliders.js |
| openPlotWith | 12814 | 30 | — | 0190-sliders.js |
| askEngine | 12850 | 4 | — | 0190-sliders.js |
| numValue | 12858 | 4 | — | 0190-sliders.js |
| exactText | 12863 | 4 | — | 0190-sliders.js |
| applyPending | 12868 | 35 | — | 0190-sliders.js |
| compute | 12903 | 84 | — | 0190-sliders.js |
| autoView | 12987 | 50 | — | 0190-sliders.js |
| ctlRoom | 13038 | 4 | — | 0190-sliders.js |
| withoutRoom | 13043 | 5 | — | 0190-sliders.js |
| gifRoom | 13049 | 5 | — | 0190-sliders.js |
| niceStep | 13054 | 6 | — | 0190-sliders.js |
| engineNum | 13061 | 3 | — | 0190-sliders.js |
| fmt | 13065 | 7 | — | 0190-sliders.js |
| gridValues | 13074 | 8 | — | 0190-sliders.js |
| viewOk | 13083 | 4 | — | 0190-sliders.js |
| draw | 13087 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13198 | 27 | — | 0190-sliders.js |
| shortValue | 13227 | 10 | — | 0190-sliders.js |
| zoom | 13237 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13268 | 134 | — | 0190-sliders.js |
| showPoint | 13402 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13428 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13474 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13475 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13480 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13496 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13500 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13501 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13516 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13542 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13549 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13564 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13609 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13612 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13621 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13632 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13643 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13654 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13678 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13691 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13712 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13726 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13745 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13765 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13778 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13805 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13807 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13812 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13825 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13833 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13835 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13854 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13877 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13883 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13890 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13909 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13935 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13947 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13960 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13967 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13968 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13970 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13971 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13977 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13994 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14021 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14088 | 56 | — | 0230-area.js |
| syncAreaBox | 14145 | 8 | — | 0230-area.js |
| setAreaOpen | 14155 | 11 | — | 0230-area.js |
| revToggled | 14168 | 11 | — | 0230-area.js |
| revFailed | 14187 | 6 | — | 0230-area.js |
| revLit | 14193 | 1 | — | 0230-area.js |
| revTo3d | 14194 | 25 | — | 0230-area.js |
| revHint | 14221 | 5 | — | 0230-area.js |
| revReady | 14228 | 7 | — | 0230-area.js |
| buildShapes | 14239 | 27 | — | 0230-area.js |
| buildShapes2d | 14266 | 1 | — | 0230-area.js |
| drawShape2d | 14269 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14280 | 19 | — | 0230-area.js |
| areaG | 14299 | 1 | — | 0230-area.js |
| areaTyped | 14303 | 1 | — | 0230-area.js |
| areaPairChanged | 14304 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14371 | 16 | — | 0230-area.js |
| findCrossings | 14389 | 32 | — | 0230-area.js |
| niceNumber | 14423 | 14 | — | 0230-area.js |
| short | 14437 | 1 | — | 0230-area.js |
| numberPart | 14439 | 4 | — | 0230-area.js |
| splitRoots | 14444 | 8 | — | 0230-area.js |
| computeArea | 14455 | 9 | — | 0230-area.js |
| areaKey | 14465 | 4 | — | 0230-area.js |
| showAreaMode | 14469 | 7 | — | 0230-area.js |
| setAreaMode | 14476 | 11 | — | 0230-area.js |
| revealArea | 14488 | 9 | — | 0230-area.js |
| computeAreaOnly | 14498 | 72 | — | 0230-area.js |
| numberPartVec | 14570 | 1 | — | 0230-area.js |
| seriesY | 14573 | 11 | — | 0230-area.js |
| drawArea | 14584 | 88 | — | 0230-area.js |
| fmtK | 14673 | 5 | — | 0230-area.js |
| revState | 14679 | 4 | — | 0230-area.js |
| revUndoable | 14683 | 12 | — | 0230-area.js |
| revRestore | 14695 | 7 | — | 0230-area.js |
| revOpen | 14703 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14722 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14723 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14725 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14728 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14737 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14740 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14752 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14786 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14793 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14801 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14821 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14831 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14835 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14890 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14892 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15030 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15057 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15136 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15278 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15310 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15323 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15339 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15340 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15342 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15354 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15367 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15374 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15378 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15389 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15595 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15612 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15778 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15796 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15799 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15823 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15843 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15850 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15875 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15888 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15954 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16067 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16102 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16115 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16144 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16166 | 1 | — | 0260-volume.js |
| shapeTo3d | 16168 | 7 | — | 0260-volume.js |
| buildVolume3d | 16175 | 141 | — | 0260-volume.js |
| volumeAuto | 16318 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16330 | 5 | — | 0260-volume.js |
| drawSphere | 16337 | 25 | — | 0260-volume.js |
| clearVolume | 16363 | 8 | — | 0260-volume.js |
| setVolumeShade | 16373 | 14 | — | 0260-volume.js |
| solidNow | 16395 | 7 | — | 0260-volume.js |
| showSolidValues | 16402 | 17 | — | 0260-volume.js |
| solidRefresh | 16420 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16425 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16432 | 30 | — | 0260-volume.js |
| volumeSetup | 16463 | 10 | — | 0260-volume.js |
| realRegion | 16483 | 9 | — | 0260-volume.js |
| findRealRegion | 16492 | 58 | — | 0260-volume.js |
| signChanges | 16551 | 9 | — | 0260-volume.js |
| polar | 16560 | 1 | — | 0260-volume.js |
| regionExpr | 16563 | 6 | — | 0260-volume.js |
| regionNumeric | 16571 | 10 | — | 0260-volume.js |
| regionDigits | 16582 | 1 | — | 0260-volume.js |
| regionExact | 16588 | 1 | — | 0260-volume.js |
| regionIntegral | 16591 | 9 | — | 0260-volume.js |
| aboutValue | 16601 | 1 | — | 0260-volume.js |
| computeVolume | 16604 | 32 | — | 0260-volume.js |
| encOffer | 16639 | 9 | — | 0260-volume.js |
| computeSurface | 16650 | 64 | — | 0260-volume.js |
| encD | 16737 | 1 | — | 0260-volume.js |
| encGrid | 16739 | 5 | — | 0260-volume.js |
| encParts | 16745 | 22 | — | 0260-volume.js |
| encEdge | 16769 | 14 | — | 0260-volume.js |
| nearSimples | 16784 | 12 | — | 0260-volume.js |
| nearSimple | 16796 | 1 | — | 0260-volume.js |
| shiftSq | 16798 | 1 | — | 0260-volume.js |
| encValues | 16800 | 1 | — | 0260-volume.js |
| encRound | 16802 | 39 | — | 0260-volume.js |
| encRect | 16843 | 33 | — | 0260-volume.js |
| encSum | 16878 | 28 | — | 0260-volume.js |
| encNumeric | 16908 | 6 | — | 0260-volume.js |
| encText | 16915 | 12 | — | 0260-volume.js |
| encExpr | 16929 | 13 | — | 0260-volume.js |
| encIntegral | 16944 | 20 | — | 0260-volume.js |
| encRegion | 16967 | 34 | — | 0260-volume.js |
| computeEnclosed | 17002 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17091 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17092 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17106 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17123 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17125 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17224 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17296 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17313 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17313 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17315 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17322 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17337 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17345 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17351 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17385 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17395 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17406 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17490 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17496 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17514 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17587 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17589 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17598 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17623 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17654 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17720 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17740 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17753 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17764 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17765 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17771 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17821 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17822 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17828 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17852 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17861 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17892 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17899 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17902 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17909 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17927 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17931 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17946 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17951 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17952 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18127 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18140 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18190 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18198 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18214 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18248 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18266 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18267 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18274 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18280 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18292 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18297 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18312 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18331 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18352 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18402 | 10 | — | 0290-3d-plot-1.js |
| labText | 18413 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18416 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18417 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18428 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18443 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18448 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18467 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18482 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18511 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18513 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18515 | 1 | — | 0290-3d-plot-1.js |
| digits | 18517 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18527 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18531 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18538 | 29 | — | 0290-3d-plot-1.js |
| digText | 18568 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18577 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18579 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18581 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18585 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18597 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18677 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18686 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18702 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18709 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18873 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18900 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18929 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18950 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18962 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18975 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18988 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19048 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19051 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19080 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19158 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19189 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19231 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19277 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19284 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19290 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19299 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19304 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19310 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19311 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19312 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19316 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19317 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19318 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19326 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19378 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19402 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19459 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19489 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19520 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19544 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19551 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19606 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19613 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19824 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19843 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19886 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19889 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19890 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19892 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19896 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19902 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20017 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20065 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20085 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20220 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20233 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20290 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20411 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20576 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20619 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20819 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20840 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20842 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20853 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20872 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20903 | 1 | — | 0310-3d-plot-3.js |
| pp | 20905 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20908 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20915 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20925 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20932 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20970 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21010 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21018 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21025 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21055 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21057 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21064 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21081 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21095 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21170 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21285 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21355 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21384 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21437 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21462 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21521 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21533 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21785 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21789 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22572 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22585 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22606 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22637 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22857 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22858 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22860 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22869 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22870 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22872 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22875 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22876 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22882 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22893 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22894 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22907 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22940 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22952 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22972 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22995 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23019 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23040 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23055 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23075 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23100 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23110 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23133 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23162 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23684 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23690 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23692 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23711 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23769 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23773 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23779 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23787 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23799 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23999 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24002 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24005 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24006 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24007 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24033 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24040 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24052 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24061 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24081 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24104 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24110 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24114 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24133 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24171 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24215 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24251 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24252 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24258 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24260 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24272 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24285 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24297 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24308 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24327 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24340 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24362 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24369 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24381 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24386 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24431 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24459 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24474 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24511 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24579 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24788 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24813 | 14 | — | 0380-user-definitions.js |
| noteNames | 24828 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24844 | 26 | — | 0380-user-definitions.js |
| renameDef | 24874 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24883 | 1 | — | 0380-user-definitions.js |
| openDefs | 24884 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25031 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25039 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25057 | 9 | — | 0390-exchange-rates.js |
| openRates | 25066 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25100 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25107 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25118 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25128 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25163 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25178 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25189 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25202 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25213 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25249 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25262 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25269 | 12 | — | 0400-history-search-selection.js |
| selMore | 25281 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25331 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25336 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25347 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25351 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25364 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25369 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25394 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25419 | 12 | — | 0410-memory-keys.js |
| showMemory | 25431 | 4 | — | 0410-memory-keys.js |
| memOp | 25435 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25488 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25505 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25515 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25521 | 5 | — | 0420-what-is-new.js |
| closeNews | 25528 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25529 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25574 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25597 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25598 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25601 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25612 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25614 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25643 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25653 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25658 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25667 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25717 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25719 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25735 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25744 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25752 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25769 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25791 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25809 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25816 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25832 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25835 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25841 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25850 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25860 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25871 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25894 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25915 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25916 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25930 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25936 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25942 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25957 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26061 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26068 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26096 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26102 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26111 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26118 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26127 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26132 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26137 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26138 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26139 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26148 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26153 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26164 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26171 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26195 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26198 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26215 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26246 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26253 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26256 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26259 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26263 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26274 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26293 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26508 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26526 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26528 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26536 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26539 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26548 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26555 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26562 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26590 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26591 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26595 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26607 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26621 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26683 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26716 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26805 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26818 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26851 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26914 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26916 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26952 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26959 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26961 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26962 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26964 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26964 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26965 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26967 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26969 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26970 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26973 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26977 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26977 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26979 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26980 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26981 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26983 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26985 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26998 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27004 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27007 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27008 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27012 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27073 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27083 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27093 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27196 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27271 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27321 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27394 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27434 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27439 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27445 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27503 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27510 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27512 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27532 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27533 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27534 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27539 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27540 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27586 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27601 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27605 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27611 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27617 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27663 | 1 | — | 0450-conversion.js |
| fuelFrom | 27664 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27667 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27686 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27688 | 5 | — | 0460-statistics-1.js |
| statNum | 27694 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27709 | 5 | — | 0460-statistics-1.js |
| statVal | 27718 | 4 | — | 0460-statistics-1.js |
| statPlain | 27729 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27750 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27762 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27773 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27786 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27793 | 4 | — | 0460-statistics-1.js |
| statMedian | 27803 | 1 | — | 0460-statistics-1.js |
| statSum | 27807 | 5 | — | 0460-statistics-1.js |
| statOne | 27813 | 17 | — | 0460-statistics-1.js |
| allSame | 27833 | 1 | — | 0460-statistics-1.js |
| statLine | 27836 | 17 | — | 0460-statistics-1.js |
| statR2 | 27855 | 10 | — | 0460-statistics-1.js |
| statModels | 27866 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27985 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27995 | 14 | — | 0460-statistics-1.js |
| slipKey | 28037 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28039 | 155 | — | 0460-statistics-1.js |
| importDecode | 28209 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28226 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28247 | 7 | — | 0460-statistics-1.js |
| importParse | 28255 | 33 | — | 0460-statistics-1.js |
| importFailText | 28288 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28299 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28314 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28389 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28413 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28419 | 2 | — | 0460-statistics-1.js |
| noteWord | 28422 | 1 | — | 0460-statistics-1.js |
| noteUses | 28424 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28433 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29084 | 9 | — | 0460-statistics-1.js |
| DISTS | 29094 | 7 | — | 0460-statistics-1.js |
| distCheck | 29103 | 7 | — | 0460-statistics-1.js |
| distPdf | 29111 | 14 | — | 0460-statistics-1.js |
| distMoments | 29126 | 7 | — | 0470-statistics-2.js |
| distRange | 29133 | 8 | — | 0470-statistics-2.js |
| distExpr | 29147 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29164 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29207 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29235 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29251 | 8 | — | 0470-statistics-2.js |
| tickNum | 29259 | 1 | — | 0470-statistics-2.js |
| binStep | 29263 | 10 | — | 0470-statistics-2.js |
| statPoly | 29274 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29295 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29297 | 1 | — | 0470-statistics-2.js |
| statsWith | 29301 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29307 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30007 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30370 | 1 | — | 0480-tools-1.js |
| toolMatches | 30371 | 6 | — | 0480-tools-1.js |
| toolTexts | 30382 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30395 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30404 | 4 | — | 0480-tools-1.js |
| toolMoment | 30413 | 1 | — | 0480-tools-1.js |
| toolCopy | 30414 | 1 | — | 0480-tools-1.js |
| toolKeep | 30415 | 1 | — | 0480-tools-1.js |
| toolMemo | 30417 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30418 | 1 | — | 0480-tools-1.js |
| itApi | 30419 | 8 | — | 0480-tools-1.js |
| loadCAD | 30428 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30434 | 4 | — | 0480-tools-1.js |
| cadApi | 30438 | 12 | — | 0480-tools-1.js |
| openCAD | 30450 | 4 | — | 0480-tools-1.js |
| pickCad | 30456 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30481 | 8 | — | 0480-tools-1.js |
| cadArrived | 30489 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30516 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30519 | 4 | — | 0480-tools-1.js |
| arApi | 30525 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30532 | 3 | — | 0480-tools-1.js |
| loadTech | 30538 | 4 | — | 0480-tools-1.js |
| jsonOf | 30542 | 1 | — | 0480-tools-1.js |
| techApi | 30543 | 23 | — | 0480-tools-1.js |
| openTech | 30566 | 3 | — | 0480-tools-1.js |
| addToolLine | 30571 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30582 | 1 | — | 0480-tools-1.js |
| itKindOf | 30587 | 15 | — | 0480-tools-1.js |
| itWork | 30602 | 4 | — | 0480-tools-1.js |
| itPreview | 30607 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30615 | 6 | — | 0480-tools-1.js |
| updateItBand | 30624 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30640 | 3 | — | 0480-tools-1.js |
| useTool | 30643 | 11 | — | 0480-tools-1.js |
| toolRow | 30654 | 5 | — | 0480-tools-1.js |
| openTools | 30659 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30702 | 2 | — | 0480-tools-1.js |
| PV | 30705 | 23 | — | 0480-tools-1.js |
| PHYS | 30730 | 144 | — | 0480-tools-1.js |
| sigDigits | 30875 | 8 | — | 0480-tools-1.js |
| sigRound | 30885 | 13 | — | 0480-tools-1.js |
| unitShow | 30899 | 1 | — | 0480-tools-1.js |
| supNum | 30900 | 1 | — | 0480-tools-1.js |
| unitDim | 30903 | 8 | — | 0480-tools-1.js |
| physValue | 30913 | 11 | — | 0480-tools-1.js |
| physParse | 30925 | 6 | — | 0480-tools-1.js |
| physSolve | 30932 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30972 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31169 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31170 | 1 | — | 0480-tools-1.js |
| prRng | 31173 | 5 | — | 0480-tools-1.js |
| prGcd | 31178 | 1 | — | 0480-tools-1.js |
| prQ | 31179 | 1 | — | 0480-tools-1.js |
| prQtext | 31180 | 1 | — | 0480-tools-1.js |
| prPoly | 31183 | 9 | — | 0480-tools-1.js |
| prMake | 31193 | 75 | — | 0480-tools-1.js |
| prSteps | 31269 | 1 | — | 0480-tools-1.js |
| prAsk | 31270 | 6 | — | 0480-tools-1.js |
| prAnswer | 31277 | 8 | — | 0480-tools-1.js |
| prParts | 31286 | 7 | — | 0480-tools-1.js |
| prJudge | 31294 | 23 | — | 0480-tools-1.js |
| prHint | 31318 | 11 | — | 0480-tools-1.js |
| prRedo | 31329 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31330 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31331 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31335 | 2 | — | 0480-tools-1.js |
| prIsIT | 31337 | 1 | — | 0480-tools-1.js |
| prSub | 31338 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31339 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31340 | 76 | — | 0480-tools-1.js |
| prAskIT | 31416 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31442 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31454 | 18 | — | 0480-tools-1.js |
| prHintIT | 31473 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31501 | 32 | — | 0480-tools-1.js |
| itGoName | 31649 | 6 | — | 0490-tools-2.js |
| itGo | 31655 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31660 | 23 | — | 0490-tools-2.js |
| openITIndex | 31683 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31697 | 13 | — | 0490-tools-2.js |
| prPrint | 31710 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31720 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31830 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31914 | 1 | — | 0490-tools-2.js |
| cardOf | 31923 | 1 | — | 0490-tools-2.js |
| levelName | 31924 | 1 | — | 0490-tools-2.js |
| openLearn | 31925 | 30 | — | 0490-tools-2.js |
| cardGraph | 31956 | 34 | — | 0490-tools-2.js |
| cardExample | 31993 | 18 | — | 0490-tools-2.js |
| cardSection | 32011 | 1 | — | 0490-tools-2.js |
| symLearned | 32028 | 1 | — | 0490-tools-2.js |
| symDictInto | 32029 | 26 | — | 0490-tools-2.js |
| symExample | 32057 | 5 | — | 0490-tools-2.js |
| symSlider | 32063 | 25 | — | 0490-tools-2.js |
| openSymCard | 32089 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32116 | 33 | — | 0490-tools-2.js |
| openCard | 32150 | 34 | — | 0490-tools-2.js |
| autoArgs | 32185 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32195 | 27 | — | 0490-tools-2.js |
| keyWhere | 32226 | 8 | — | 0490-tools-2.js |
| howShown | 32234 | 1 | — | 0490-tools-2.js |
| howGo | 32235 | 1 | — | 0490-tools-2.js |
| howRow | 32236 | 9 | — | 0490-tools-2.js |
| cardForLine | 32246 | 24 | — | 0490-tools-2.js |
| cardKeys | 32271 | 1 | — | 0490-tools-2.js |
| cardHow | 32276 | 7 | — | 0490-tools-2.js |
| lsE | 32284 | 1 | — | 0490-tools-2.js |
| lsS | 32285 | 1 | — | 0490-tools-2.js |
| lessonFill | 32296 | 10 | — | 0490-tools-2.js |
| prHow | 32307 | 1 | — | 0490-tools-2.js |
| unitSheet | 32310 | 10 | — | 0490-tools-2.js |
| newestLine | 32323 | 1 | — | 0490-tools-2.js |
| openToolId | 32324 | 1 | — | 0490-tools-2.js |
| open3dTry | 32325 | 7 | — | 0490-tools-2.js |
| needLine | 32332 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32333 | 36 | — | 0490-tools-2.js |
| openAppCard | 32369 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32388 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32393 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32401 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32413 | 8 | — | 0500-lists.js |
| openLists | 32421 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32431 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32488 | 2 | — | 0510-result-actions.js |
| copyActs | 32490 | 1 | — | 0510-result-actions.js |
| valueSheet | 32491 | 6 | — | 0510-result-actions.js |
| resultSheet | 32499 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32513 | 7 | — | 0510-result-actions.js |
| keepResult | 32525 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32686 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32888 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32921 | 10 | — | 0520-settings.js |
| fitBar | 32935 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32946 | 10 | — | 0520-settings.js |
| precisionSheet | 32957 | 14 | — | 0520-settings.js |
| cycle | 32971 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32997 | 5 | — | 0530-about.js |
| shareApp | 33003 | 6 | — | 0530-about.js |
| sendFeedback | 33011 | 9 | — | 0530-about.js |
| openAbout | 33020 | 51 | — | 0530-about.js |
| loadLicenses | 33072 | 10 | — | 0530-about.js |
| openLicenses | 33082 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33115 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33152 | 5 | — | 0540-pro.js |
| openTerms | 33160 | 1 | — | 0540-pro.js |
| cautionLine | 33166 | 4 | — | 0540-pro.js |
| joinSentences | 33171 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33176 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33188 | 1 | — | 0540-pro.js |
| PRO_LINE | 33190 | 24 | — | 0540-pro.js |
| PRO_INFO | 33215 | 32 | — | 0540-pro.js |
| proFeatures | 33251 | 7 | — | 0540-pro.js |
| proIco | 33281 | 6 | — | 0540-pro.js |
| freeFeatures | 33288 | 6 | — | 0540-pro.js |
| openPro | 33294 | 7 | — | 0540-pro.js |
| proStrip | 33305 | 18 | — | 0540-pro.js |
| fillPro | 33323 | 78 | — | 0540-pro.js |
| buyPro | 33401 | 4 | — | 0540-pro.js |
| restorePro | 33405 | 5 | — | 0540-pro.js |
| proChanged | 33411 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33427 | 30 | — | 0550-export.js |
| plainNumber | 33458 | 5 | — | 0550-export.js |
| clearHistImport | 33471 | 4 | histImport | 0550-export.js |
| importHistory | 33475 | 6 | histImport | 0550-export.js |
| fitFormOk | 33495 | 1 | — | 0550-export.js |
| histArith | 33496 | 16 | — | 0550-export.js |
| histValueOk | 33512 | 1 | — | 0550-export.js |
| histDec | 33520 | 1 | — | 0550-export.js |
| histKindCell | 33526 | 1 | — | 0550-export.js |
| histSolFits | 33532 | 7 | — | 0550-export.js |
| histValueFits | 33542 | 14 | — | 0550-export.js |
| histToolFromFile | 33560 | 15 | — | 0550-export.js |
| histKeyExpr | 33576 | 1 | — | 0550-export.js |
| histFromComma | 33578 | 7 | — | 0550-export.js |
| histFromFile | 33589 | 6 | — | 0550-export.js |
| histExprFromFile | 33598 | 4 | — | 0550-export.js |
| histMinute | 33604 | 1 | — | 0550-export.js |
| histFileSame | 33617 | 21 | — | 0550-export.js |
| histAnswerKey | 33641 | 6 | — | 0550-export.js |
| histSameLine | 33647 | 7 | — | 0550-export.js |
| renumberRead | 33658 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33671 | 6 | — | 0550-export.js |
| parseHistoryFile | 33678 | 66 | — | 0550-export.js |
| histCsvKey | 33751 | 1 | — | 0550-export.js |
| readHistoryFile | 33760 | 66 | histPinned | 0550-export.js |
| historyFileText | 33830 | 1 | — | 0550-export.js |
| exportHistory | 33833 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33864 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33869 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33877 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33887 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33893 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33902 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33920 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33950 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33973 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33980 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34015 | 7 | — | 0570-back-pause.js |
| resetKeys | 34026 | 20 | — | 0570-back-pause.js |
| resetSheet | 34046 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34071 | 12 | — | 0570-back-pause.js |
| undoReady | 34085 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34089 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34091 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34094 | 7 | — | 0570-back-pause.js |
| resetAll | 34101 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34131 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34137 | 10 | — | 0570-back-pause.js |
| resetUndo | 34147 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34207 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34216 | 9 | — | 0570-back-pause.js |
| plainObj | 34225 | 1 | — | 0570-back-pause.js |
| nameOk | 34227 | 1 | — | 0570-back-pause.js |
| textOk | 34228 | 1 | — | 0570-back-pause.js |
| defVarOk | 34229 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34230 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34233 | 2 | — | 0570-back-pause.js |
| backupValue | 34236 | 50 | — | 0570-back-pause.js |
| backupCheck | 34289 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34338 | 4 | — | 0570-back-pause.js |
| utf8Size | 34363 | 10 | — | 0570-back-pause.js |
| megabytes | 34373 | 1 | — | 0570-back-pause.js |
| groupedInt | 34374 | 1 | — | 0570-back-pause.js |
| backupOver | 34376 | 35 | — | 0570-back-pause.js |
| backupData | 34412 | 23 | — | 0570-back-pause.js |
| backupExport | 34435 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34472 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34486 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34504 | 13 | — | 0570-back-pause.js |
| backupArrived | 34518 | 7 | — | 0570-back-pause.js |
| backupSheet | 34526 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34556 | 12 | — | 0570-back-pause.js |
| backupApply | 34568 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34616 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34617 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34650 | 3 | — | 0580-boot.js |
| activeSkin | 34653 | 1 | — | 0580-boot.js |
| skinFace | 34655 | 6 | — | 0580-boot.js |
| openSettingAt | 34662 | 8 | — | 0580-boot.js |
| openThemes | 34671 | 5 | — | 0580-boot.js |
| closeSkinTip | 34681 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34682 | 21 | skinTip | 0580-boot.js |
| tellBars | 34706 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34716 | 7 | — | 0580-boot.js |
| addKeyHint | 34724 | 4 | — | 0580-boot.js |
| syncKeyHints | 34728 | 6 | — | 0580-boot.js |
| fitKeyHints | 34736 | 13 | — | 0580-boot.js |
| applyTheme | 34750 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34781 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34805 | 20 | — | 0580-boot.js |
| chooseLanguage | 34828 | 5 | — | 0580-boot.js |
| langAutoLabel | 34834 | 5 | — | 0580-boot.js |
| langAutoNote | 34839 | 1 | — | 0580-boot.js |
| setLanguage | 34840 | 25 | — | 0580-boot.js |
| boot | 34889 | 28 | — | 0580-boot.js |
| startupMark | 34922 | 8 | — | 0580-boot.js |
| startEngine | 34930 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
