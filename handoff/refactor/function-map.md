# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,022、ページの関数の一番上の関数 1,535、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21821 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29341 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28467 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23194 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21565 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4839 | 242 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26327 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24611 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15421 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32721 | 202 | settings | 0520-settings.js |
| liquidPaint | 20651 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23831 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8361 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31007 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19645 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12664 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17984 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15644 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18741 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20443 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30041 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28073 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24916 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30765 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16207 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15168 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14924 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13300 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20117 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4272 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10668 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26557 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 11 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10092 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25088 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7519 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25195 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28346 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11553 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34650 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4816 | 3 | 2 | commit, commitWork |
| stopping | 4816 | 3 | 2 | commit, commitWork |
| skinTip | 34715 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4816 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10999 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11553 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11553 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33503 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2870 | 11 | 1 | startEngine |
| ansNos | 1230 | 8 | 1 | setAnsNos |
| PRO | 825 | 6 | 1 | proChanged |
| keysFolded | 1855 | 6 | 1 | foldKeys |
| dualKeys | 1811 | 5 | 1 | applyDualKeys |
| histTouching | 1338 | 4 | 1 | histTouchEnd |
| rpnKeys | 1764 | 4 | 1 | buildKeypad |
| digitsSeen | 25777 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7519 | 3 | 1 | renderHistory |
| engineName | 33022 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1297 | 2 | 1 | memOp |
| liveRes | 1323 | 2 | 1 | showPreview |
| progEl | 1983 | 2 | 1 | progBand |
| previewTimer | 2870 | 2 | 1 | exprChanged |
| busyTimer | 4816 | 2 | 1 | commitWork |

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
| action | 2509 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2598 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2716 | 14 | — | 0080-elements-1.js |
| autosize | 2730 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2752 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2759 | 15 | — | 0080-elements-1.js |
| revealX | 2774 | 15 | — | 0080-elements-1.js |
| focusExpr | 2789 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2807 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2839 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2855 | 5 | — | 0090-elements-2.js |
| normalizeField | 2860 | 7 | — | 0090-elements-2.js |
| noteField | 2877 | 9 | — | 0090-elements-2.js |
| stepField | 2886 | 13 | — | 0090-elements-2.js |
| syncTyping | 2901 | 1 | — | 0090-elements-2.js |
| exprChanged | 2902 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2923 | 1 | — | 0090-elements-2.js |
| updateMathView | 2927 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2957 | 8 | — | 0090-elements-2.js |
| mathMarks | 2968 | 9 | — | 0090-elements-2.js |
| naturalSource | 2980 | 8 | — | 0090-elements-2.js |
| revealAt | 2988 | 10 | — | 0090-elements-2.js |
| revealIn | 2999 | 5 | — | 0090-elements-2.js |
| inputNotes | 3033 | 72 | — | 0090-elements-2.js |
| withNotes | 3106 | 10 | — | 0090-elements-2.js |
| previewFor | 3118 | 25 | — | 0090-elements-2.js |
| runPreview | 3143 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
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
| showPreviewIn | 4723 | 36 | — | 0100-giac-1.js |
| inchHint | 4762 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4773 | 1 | — | 0100-giac-1.js |
| symbolNote | 4776 | 20 | — | 0100-giac-1.js |
| inchNote | 4796 | 11 | — | 0100-giac-1.js |
| cutMessage | 4808 | 6 | — | 0100-giac-1.js |
| commit | 4827 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4839 | 242 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5096 | 1 | — | 0100-giac-1.js |
| keptStale | 5097 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5099 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5103 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5110 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5154 | 19 | — | 0100-giac-1.js |
| releaseKept | 5175 | 31 | kept | 0100-giac-1.js |
| keptCut | 5211 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5259 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5283 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5293 | 16 | — | 0100-giac-1.js |
| definitionMade | 5309 | 27 | — | 0100-giac-1.js |
| setInput | 5337 | 8 | — | 0100-giac-1.js |
| ansResolved | 5351 | 13 | — | 0110-giac-2.js |
| ansAgain | 5369 | 22 | ansLater | 0110-giac-2.js |
| announce | 5414 | 7 | — | 0110-giac-2.js |
| formBoxes | 5447 | 1 | — | 0110-giac-2.js |
| cfRow | 5449 | 1 | — | 0110-giac-2.js |
| cfCol | 5450 | 1 | — | 0110-giac-2.js |
| cfOp | 5451 | 1 | — | 0110-giac-2.js |
| cfBig | 5452 | 1 | — | 0110-giac-2.js |
| cfT | 5453 | 1 | — | 0110-giac-2.js |
| cfLbl | 5454 | 1 | — | 0110-giac-2.js |
| textWidth | 5554 | 1 | — | 0110-giac-2.js |
| cfTeX | 5556 | 1 | — | 0110-giac-2.js |
| renderTeX | 5557 | 4 | — | 0110-giac-2.js |
| scanBox | 5565 | 11 | — | 0110-giac-2.js |
| boxText | 5577 | 5 | — | 0110-giac-2.js |
| isName | 5582 | 1 | — | 0110-giac-2.js |
| asUnknown | 5585 | 5 | — | 0110-giac-2.js |
| formUnknown | 5593 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5595 | 9 | — | 0110-giac-2.js |
| formVar | 5605 | 5 | — | 0110-giac-2.js |
| formValue | 5610 | 10 | — | 0110-giac-2.js |
| eqNames | 5621 | 4 | — | 0110-giac-2.js |
| countEq | 5625 | 1 | — | 0110-giac-2.js |
| formProblems | 5627 | 36 | — | 0110-giac-2.js |
| formMissing | 5664 | 9 | — | 0110-giac-2.js |
| openForm | 5674 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5795 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5857 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5881 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5931 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5935 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5970 | 7 | — | 0110-giac-2.js |
| showCellPos | 5977 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5982 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6010 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6020 | 1 | — | 0110-giac-2.js |
| buildEquations | 6021 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6055 | 2 | — | 0110-giac-2.js |
| removeEquation | 6057 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6068 | 6 | — | 0110-giac-2.js |
| eqSide | 6075 | 5 | — | 0110-giac-2.js |
| solveExpr | 6080 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6094 | 4 | — | 0110-giac-2.js |
| closeForm | 6098 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6110 | 4 | — | 0110-giac-2.js |
| focusBox | 6117 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6126 | 11 | — | 0110-giac-2.js |
| formEnter | 6140 | 17 | — | 0110-giac-2.js |
| formChanged | 6157 | 63 | — | 0110-giac-2.js |
| revealResult | 6224 | 14 | — | 0110-giac-2.js |
| formInsert | 6239 | 17 | — | 0110-giac-2.js |
| formCalculate | 6256 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6281 | 8 | — | 0110-giac-2.js |
| formRestore | 6289 | 8 | — | 0110-giac-2.js |
| formRemember | 6298 | 19 | — | 0110-giac-2.js |
| keepDraft | 6320 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6325 | 5 | — | 0110-giac-2.js |
| formStep | 6331 | 14 | — | 0110-giac-2.js |
| formClear | 6345 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6356 | 23 | — | 0110-giac-2.js |
| matrixCells | 6380 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6390 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6403 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6420 | 7 | — | 0110-giac-2.js |
| pasteValue | 6429 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6437 | 10 | — | 0110-giac-2.js |
| pastedValues | 6448 | 11 | — | 0110-giac-2.js |
| pasteText | 6461 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6467 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6534 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6543 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6569 | 27 | — | 0110-giac-2.js |
| parseBlock | 6596 | 17 | — | 0110-giac-2.js |
| formPaste | 6613 | 42 | — | 0110-giac-2.js |
| splitTop | 6657 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6668 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6711 | 8 | — | 0110-giac-2.js |
| hasX | 6725 | 1 | — | 0110-giac-2.js |
| hasVar | 6726 | 1 | — | 0110-giac-2.js |
| r6 | 6727 | 1 | — | 0110-giac-2.js |
| eqVars | 6728 | 4 | — | 0110-giac-2.js |
| formGraphable | 6732 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6752 | 11 | — | 0110-giac-2.js |
| around | 6763 | 1 | — | 0110-giac-2.js |
| pairText | 6764 | 1 | — | 0110-giac-2.js |
| formGraph | 6765 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6849 | 11 | — | 0120-giac-3.js |
| plotSystem | 6861 | 15 | — | 0120-giac-3.js |
| matrixRows | 6887 | 15 | — | 0120-giac-3.js |
| graphRoute | 6902 | 32 | — | 0120-giac-3.js |
| graphOf | 6934 | 23 | — | 0120-giac-3.js |
| graphLabel | 6958 | 2 | — | 0120-giac-3.js |
| plottable | 6965 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6974 | 1 | — | 0120-giac-3.js |
| beforeClose | 6976 | 4 | — | 0120-giac-3.js |
| selectBox | 6982 | 17 | — | 0120-giac-3.js |
| firstPart | 7001 | 5 | — | 0120-giac-3.js |
| referenceParts | 7017 | 5 | — | 0120-giac-3.js |
| referenceText | 7022 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7023 | 1 | — | 0120-giac-3.js |
| lineRefs | 7024 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7025 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7047 | 18 | — | 0120-giac-3.js |
| insertText | 7068 | 7 | — | 0120-giac-3.js |
| wrapValue | 7075 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7089 | 7 | — | 0120-giac-3.js |
| roundHowText | 7097 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7103 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7128 | 4 | — | 0120-giac-3.js |
| halfUlp | 7133 | 5 | — | 0120-giac-3.js |
| applyUnc | 7140 | 10 | — | 0120-giac-3.js |
| settlePM | 7154 | 1 | — | 0120-giac-3.js |
| settleUnc | 7159 | 21 | — | 0120-giac-3.js |
| pmRight | 7198 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7199 | 1 | — | 0120-giac-3.js |
| lossKind | 7200 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7215 | 1 | — | 0120-giac-3.js |
| lossFound | 7218 | 17 | — | 0120-giac-3.js |
| settleLoss | 7237 | 31 | — | 0120-giac-3.js |
| lossPreview | 7270 | 6 | — | 0120-giac-3.js |
| decParts | 7277 | 6 | — | 0120-giac-3.js |
| sigDigits | 7284 | 1 | — | 0120-giac-3.js |
| roundSig | 7286 | 12 | — | 0120-giac-3.js |
| decAgree | 7299 | 7 | — | 0120-giac-3.js |
| curPrecision | 7307 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7311 | 1 | — | 0120-giac-3.js |
| ansBack | 7327 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7346 | 1 | — | 0120-giac-3.js |
| hpGet | 7347 | 1 | — | 0120-giac-3.js |
| lineUsable | 7349 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7351 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7355 | 5 | — | 0120-giac-3.js |
| refApprox | 7361 | 10 | — | 0120-giac-3.js |
| refineRefs | 7375 | 23 | — | 0120-giac-3.js |
| lineAgain | 7401 | 1 | — | 0120-giac-3.js |
| bigExact | 7402 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7429 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7441 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7447 | 4 | — | 0120-giac-3.js |
| insertResult | 7452 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7486 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7495 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7497 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7503 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7504 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7512 | 1 | — | 0120-giac-3.js |
| renderHistory | 7520 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7559 | 4 | — | 0120-giac-3.js |
| drawOlder | 7563 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7578 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7582 | 12 | — | 0120-giac-3.js |
| historyItem | 7595 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7657 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7683 | 16 | — | 0120-giac-3.js |
| oneItems | 7704 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7705 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7706 | 11 | — | 0120-giac-3.js |
| oneLines | 7717 | 14 | — | 0120-giac-3.js |
| edgeFade | 7733 | 6 | — | 0120-giac-3.js |
| fadeSel | 7743 | 1 | — | 0120-giac-3.js |
| fadesIn | 7744 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7757 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7766 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7792 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7843 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7844 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7852 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7886 | 89 | — | 0120-giac-3.js |
| functionOfX | 7978 | 8 | — | 0120-giac-3.js |
| outerParens | 7987 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8006 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8065 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8075 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8085 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8098 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8102 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8114 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8125 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8128 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8148 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8154 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8155 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8162 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8189 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8209 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8319 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8361 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8550 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8615 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8647 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8667 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9779 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9791 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9814 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9817 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9821 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9838 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9839 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9851 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9862 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9924 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9963 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10076 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10118 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10125 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10126 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10139 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10140 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10141 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10147 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10173 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10181 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10247 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10289 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10298 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10307 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10316 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10326 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10340 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10356 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10361 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10373 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10374 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10375 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10376 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10380 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10383 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10394 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10395 | 9 | — | 0150-a-line-of-the.js |
| editRefs | 10408 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10419 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10420 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10422 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10450 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10465 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10466 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10477 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10490 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10524 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10536 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10660 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10669 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10686 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10695 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10716 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10722 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10743 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10749 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10759 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10774 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10806 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10811 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10848 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10861 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10905 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10972 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10980 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11000 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11005 | 14 | — | 0160-examples.js |
| runStarter | 11019 | 6 | nextOpts | 0160-examples.js |
| useExample | 11167 | 5 | — | 0160-examples.js |
| openExamples | 11172 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11206 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11241 | 7 | — | 0170-catalogs.js |
| catName | 11285 | 1 | — | 0170-catalogs.js |
| openCatalog | 11420 | 73 | — | 0170-catalogs.js |
| catalogRow | 11493 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11526 | 11 | — | 0170-catalogs.js |
| useItem | 11537 | 5 | — | 0170-catalogs.js |
| unitText | 11579 | 5 | — | 0170-catalogs.js |
| loadSugData | 11584 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11591 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11619 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11630 | 15 | — | 0170-catalogs.js |
| unitsIn | 11647 | 14 | — | 0170-catalogs.js |
| unitNote | 11661 | 1 | — | 0170-catalogs.js |
| conversionChips | 11663 | 13 | — | 0170-catalogs.js |
| nameChips | 11678 | 40 | — | 0170-catalogs.js |
| unitCategory | 11719 | 4 | — | 0170-catalogs.js |
| showSuggest | 11723 | 11 | — | 0170-catalogs.js |
| applySuggest | 11735 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11756 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11796 | 62 | — | 0170-catalogs.js |
| argContext | 11863 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11881 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11916 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11944 | 1 | — | 0180-plot.js |
| topParts | 11946 | 12 | — | 0180-plot.js |
| topEquals | 11959 | 9 | — | 0180-plot.js |
| lineItems | 11971 | 28 | — | 0180-plot.js |
| equal2dKey | 12003 | 1 | — | 0180-plot.js |
| equal2dFor | 12004 | 9 | — | 0180-plot.js |
| plotItems | 12013 | 7 | — | 0180-plot.js |
| boxKind | 12021 | 1 | — | 0180-plot.js |
| tRange | 12023 | 1 | — | 0180-plot.js |
| sampleCurve | 12025 | 27 | — | 0180-plot.js |
| marchCells | 12054 | 48 | — | 0180-plot.js |
| gridAxis | 12102 | 1 | — | 0180-plot.js |
| computeImplicit | 12104 | 45 | — | 0180-plot.js |
| implicitWindow | 12150 | 8 | — | 0180-plot.js |
| shownExpr | 12161 | 1 | — | 0180-plot.js |
| setItems | 12162 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12199 | 1 | — | 0190-sliders.js |
| sliderLetters | 12201 | 13 | — | 0190-sliders.js |
| withSliders | 12215 | 4 | — | 0190-sliders.js |
| sliderOf | 12222 | 9 | — | 0190-sliders.js |
| sliderSet | 12231 | 5 | — | 0190-sliders.js |
| sliderNum | 12237 | 5 | — | 0190-sliders.js |
| sliderValues | 12242 | 5 | — | 0190-sliders.js |
| sliderShown | 12247 | 1 | — | 0190-sliders.js |
| sliderBox | 12250 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12376 | 22 | — | 0190-sliders.js |
| sliderGif | 12400 | 39 | — | 0190-sliders.js |
| frameWithBand | 12440 | 12 | — | 0190-sliders.js |
| closedCurve | 12454 | 6 | — | 0190-sliders.js |
| selfCrossings | 12466 | 35 | — | 0190-sliders.js |
| crossesItself | 12501 | 38 | — | 0190-sliders.js |
| overlapShare | 12542 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12578 | 1 | — | 0190-sliders.js |
| curveValue | 12579 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12593 | 23 | — | 0190-sliders.js |
| computeCurves | 12616 | 9 | — | 0190-sliders.js |
| curvesBox | 12626 | 8 | — | 0190-sliders.js |
| drawCurves | 12634 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12654 | 10 | — | 0190-sliders.js |
| openPlot | 12664 | 174 | — | 0190-sliders.js |
| openPlotWith | 12846 | 30 | — | 0190-sliders.js |
| askEngine | 12882 | 4 | — | 0190-sliders.js |
| numValue | 12890 | 4 | — | 0190-sliders.js |
| exactText | 12895 | 4 | — | 0190-sliders.js |
| applyPending | 12900 | 35 | — | 0190-sliders.js |
| compute | 12935 | 84 | — | 0190-sliders.js |
| autoView | 13019 | 50 | — | 0190-sliders.js |
| ctlRoom | 13070 | 4 | — | 0190-sliders.js |
| withoutRoom | 13075 | 5 | — | 0190-sliders.js |
| gifRoom | 13081 | 5 | — | 0190-sliders.js |
| niceStep | 13086 | 6 | — | 0190-sliders.js |
| engineNum | 13093 | 3 | — | 0190-sliders.js |
| fmt | 13097 | 7 | — | 0190-sliders.js |
| gridValues | 13106 | 8 | — | 0190-sliders.js |
| viewOk | 13115 | 4 | — | 0190-sliders.js |
| draw | 13119 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13230 | 27 | — | 0190-sliders.js |
| shortValue | 13259 | 10 | — | 0190-sliders.js |
| zoom | 13269 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13300 | 134 | — | 0190-sliders.js |
| showPoint | 13434 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13460 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13506 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13507 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13512 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13528 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13532 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13533 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13548 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13574 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13581 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13596 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13642 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13644 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13653 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13664 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13675 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13686 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13710 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13723 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13744 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13758 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13777 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13795 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13797 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13810 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13837 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13839 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13844 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13865 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13867 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13886 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13909 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13915 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13922 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13941 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13967 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13979 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13992 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13999 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14000 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14002 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14003 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14009 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14026 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14053 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14120 | 56 | — | 0230-area.js |
| syncAreaBox | 14177 | 8 | — | 0230-area.js |
| setAreaOpen | 14187 | 11 | — | 0230-area.js |
| revToggled | 14200 | 11 | — | 0230-area.js |
| revFailed | 14219 | 6 | — | 0230-area.js |
| revLit | 14225 | 1 | — | 0230-area.js |
| revTo3d | 14226 | 25 | — | 0230-area.js |
| revHint | 14253 | 5 | — | 0230-area.js |
| revReady | 14260 | 7 | — | 0230-area.js |
| buildShapes | 14271 | 27 | — | 0230-area.js |
| buildShapes2d | 14298 | 1 | — | 0230-area.js |
| drawShape2d | 14301 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14312 | 19 | — | 0230-area.js |
| areaG | 14331 | 1 | — | 0230-area.js |
| areaTyped | 14335 | 1 | — | 0230-area.js |
| areaPairChanged | 14336 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14403 | 16 | — | 0230-area.js |
| findCrossings | 14421 | 32 | — | 0230-area.js |
| niceNumber | 14455 | 14 | — | 0230-area.js |
| short | 14469 | 1 | — | 0230-area.js |
| numberPart | 14471 | 4 | — | 0230-area.js |
| splitRoots | 14476 | 8 | — | 0230-area.js |
| computeArea | 14487 | 9 | — | 0230-area.js |
| areaKey | 14497 | 4 | — | 0230-area.js |
| showAreaMode | 14501 | 7 | — | 0230-area.js |
| setAreaMode | 14508 | 11 | — | 0230-area.js |
| revealArea | 14520 | 9 | — | 0230-area.js |
| computeAreaOnly | 14530 | 72 | — | 0230-area.js |
| numberPartVec | 14602 | 1 | — | 0230-area.js |
| seriesY | 14605 | 11 | — | 0230-area.js |
| drawArea | 14616 | 88 | — | 0230-area.js |
| fmtK | 14705 | 5 | — | 0230-area.js |
| revState | 14711 | 4 | — | 0230-area.js |
| revUndoable | 14715 | 12 | — | 0230-area.js |
| revRestore | 14727 | 7 | — | 0230-area.js |
| revOpen | 14735 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14754 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14755 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14757 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14760 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14769 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14772 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14784 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14818 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14825 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14833 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14853 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14863 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14867 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14922 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14924 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15062 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15089 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15168 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15310 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15342 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15355 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15371 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15372 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15374 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15386 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15399 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15406 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15410 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15421 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15627 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15644 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15810 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15828 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15831 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15855 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15875 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15882 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15907 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15920 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15986 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16099 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16134 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16147 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16176 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16198 | 1 | — | 0260-volume.js |
| shapeTo3d | 16200 | 7 | — | 0260-volume.js |
| buildVolume3d | 16207 | 141 | — | 0260-volume.js |
| volumeAuto | 16350 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16362 | 5 | — | 0260-volume.js |
| drawSphere | 16369 | 25 | — | 0260-volume.js |
| clearVolume | 16395 | 8 | — | 0260-volume.js |
| setVolumeShade | 16405 | 14 | — | 0260-volume.js |
| solidNow | 16427 | 7 | — | 0260-volume.js |
| showSolidValues | 16434 | 17 | — | 0260-volume.js |
| solidRefresh | 16452 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16457 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16464 | 30 | — | 0260-volume.js |
| volumeSetup | 16495 | 10 | — | 0260-volume.js |
| realRegion | 16515 | 9 | — | 0260-volume.js |
| findRealRegion | 16524 | 58 | — | 0260-volume.js |
| signChanges | 16583 | 9 | — | 0260-volume.js |
| polar | 16592 | 1 | — | 0260-volume.js |
| regionExpr | 16595 | 6 | — | 0260-volume.js |
| regionNumeric | 16603 | 10 | — | 0260-volume.js |
| regionDigits | 16614 | 1 | — | 0260-volume.js |
| regionExact | 16620 | 1 | — | 0260-volume.js |
| regionIntegral | 16623 | 9 | — | 0260-volume.js |
| aboutValue | 16633 | 1 | — | 0260-volume.js |
| computeVolume | 16636 | 32 | — | 0260-volume.js |
| encOffer | 16671 | 9 | — | 0260-volume.js |
| computeSurface | 16682 | 64 | — | 0260-volume.js |
| encD | 16769 | 1 | — | 0260-volume.js |
| encGrid | 16771 | 5 | — | 0260-volume.js |
| encParts | 16777 | 22 | — | 0260-volume.js |
| encEdge | 16801 | 14 | — | 0260-volume.js |
| nearSimples | 16816 | 12 | — | 0260-volume.js |
| nearSimple | 16828 | 1 | — | 0260-volume.js |
| shiftSq | 16830 | 1 | — | 0260-volume.js |
| encValues | 16832 | 1 | — | 0260-volume.js |
| encRound | 16834 | 39 | — | 0260-volume.js |
| encRect | 16875 | 33 | — | 0260-volume.js |
| encSum | 16910 | 28 | — | 0260-volume.js |
| encNumeric | 16940 | 6 | — | 0260-volume.js |
| encText | 16947 | 12 | — | 0260-volume.js |
| encExpr | 16961 | 13 | — | 0260-volume.js |
| encIntegral | 16976 | 20 | — | 0260-volume.js |
| encRegion | 16999 | 34 | — | 0260-volume.js |
| computeEnclosed | 17034 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17123 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17124 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17138 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17155 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17157 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17256 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17328 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17345 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17345 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17347 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17354 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17369 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17377 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17383 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17417 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17427 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17438 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17522 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17528 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17546 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17619 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17621 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17630 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17655 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17686 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17752 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17772 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17785 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17796 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17797 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17803 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17853 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17854 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17860 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17884 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17893 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17924 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17931 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17934 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17941 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17959 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17963 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17978 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17983 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17984 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18159 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18172 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18222 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18230 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18246 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18280 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18298 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18299 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18306 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18312 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18324 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18329 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18344 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18363 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18384 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18434 | 10 | — | 0290-3d-plot-1.js |
| labText | 18445 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18448 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18449 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18460 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18475 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18480 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18499 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18514 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18543 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18545 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18547 | 1 | — | 0290-3d-plot-1.js |
| digits | 18549 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18559 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18563 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18570 | 29 | — | 0290-3d-plot-1.js |
| digText | 18600 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18609 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18611 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18613 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18617 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18629 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18709 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18718 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18734 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18741 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18905 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18932 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18961 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18982 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18994 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19007 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19020 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19080 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19083 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19112 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19190 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19221 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19263 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19309 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19316 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19322 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19331 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19336 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19342 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19343 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19344 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19348 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19349 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19350 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19358 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19410 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19434 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19491 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19521 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19552 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19576 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19583 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19638 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19645 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19856 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19875 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19918 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19921 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19922 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19924 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19928 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19934 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20049 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20097 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20117 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20252 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20265 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20322 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20443 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20608 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20651 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20851 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20872 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20874 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20885 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20904 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20935 | 1 | — | 0310-3d-plot-3.js |
| pp | 20937 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20940 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20947 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20957 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20964 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21002 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21042 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21050 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21057 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21087 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21089 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21096 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21113 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21127 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21202 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21317 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21387 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21416 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21469 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21494 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21553 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21565 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21817 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21821 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22604 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22617 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22638 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22669 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22889 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22890 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22892 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22901 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22902 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22904 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22907 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22908 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22914 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22925 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22926 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22939 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22972 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22984 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23004 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23027 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23051 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23072 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23087 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23107 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23132 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23142 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23165 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23194 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23716 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23722 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23724 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23743 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23801 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23805 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23811 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23819 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23831 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24031 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24034 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24037 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24038 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24039 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24065 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24072 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24084 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24093 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24113 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24136 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24142 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24146 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24165 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24203 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24247 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24283 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24284 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24290 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24292 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24304 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24317 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24329 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24340 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24359 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24372 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24394 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24401 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24413 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24418 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24463 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24491 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24506 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24543 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24611 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24820 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24845 | 14 | — | 0380-user-definitions.js |
| noteNames | 24860 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24876 | 26 | — | 0380-user-definitions.js |
| renameDef | 24906 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24915 | 1 | — | 0380-user-definitions.js |
| openDefs | 24916 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25063 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25071 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25089 | 9 | — | 0390-exchange-rates.js |
| openRates | 25098 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25132 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25139 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25150 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25160 | 17 | — | 0400-history-search-selection.js |
| openHistSelect | 25196 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25211 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25222 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25235 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25246 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25282 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25295 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25302 | 12 | — | 0400-history-search-selection.js |
| selMore | 25314 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25364 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25369 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25380 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25385 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25398 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25403 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25428 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25453 | 12 | — | 0410-memory-keys.js |
| showMemory | 25465 | 4 | — | 0410-memory-keys.js |
| memOp | 25469 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25522 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25539 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25549 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25555 | 5 | — | 0420-what-is-new.js |
| closeNews | 25562 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25563 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25608 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25631 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25632 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25635 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25646 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25648 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25677 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25687 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25692 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25701 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25751 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25753 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25769 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25778 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25786 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25803 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25825 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25843 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25850 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25866 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25869 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25875 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25884 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25894 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25905 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25928 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25949 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25950 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25964 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25970 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25976 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25991 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26095 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26102 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26130 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26136 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26145 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26152 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26161 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26166 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26171 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26172 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26173 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26182 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26187 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26198 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26205 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26229 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26232 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26249 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26280 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26287 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26290 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26293 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26297 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26308 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26327 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26542 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26560 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26562 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26570 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26573 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26582 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26589 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26596 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26624 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26625 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26629 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26641 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26655 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26717 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26750 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26839 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26852 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26885 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26948 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26950 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26986 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26993 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26995 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26996 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26998 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26998 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26999 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27001 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27003 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27004 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27007 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27011 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27011 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27013 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27014 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27015 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27017 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27019 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27032 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27038 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27041 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27042 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27046 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27107 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27117 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27127 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27230 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27305 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27355 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27428 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27468 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27473 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27479 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27537 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27544 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27546 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27566 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27567 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27568 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27570 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27573 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27574 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27620 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27635 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27639 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27645 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27651 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27697 | 1 | — | 0450-conversion.js |
| fuelFrom | 27698 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27701 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27720 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27722 | 5 | — | 0460-statistics-1.js |
| statNum | 27728 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27743 | 5 | — | 0460-statistics-1.js |
| statVal | 27752 | 4 | — | 0460-statistics-1.js |
| statPlain | 27763 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27784 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27796 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27807 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27820 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27827 | 4 | — | 0460-statistics-1.js |
| statMedian | 27837 | 1 | — | 0460-statistics-1.js |
| statSum | 27841 | 5 | — | 0460-statistics-1.js |
| statOne | 27847 | 17 | — | 0460-statistics-1.js |
| allSame | 27867 | 1 | — | 0460-statistics-1.js |
| statLine | 27870 | 17 | — | 0460-statistics-1.js |
| statR2 | 27889 | 10 | — | 0460-statistics-1.js |
| statModels | 27900 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28019 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28029 | 14 | — | 0460-statistics-1.js |
| slipKey | 28071 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28073 | 155 | — | 0460-statistics-1.js |
| importDecode | 28243 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28260 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28281 | 7 | — | 0460-statistics-1.js |
| importParse | 28289 | 33 | — | 0460-statistics-1.js |
| importFailText | 28322 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28333 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28348 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28423 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28447 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28453 | 2 | — | 0460-statistics-1.js |
| noteWord | 28456 | 1 | — | 0460-statistics-1.js |
| noteUses | 28458 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28467 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29118 | 9 | — | 0460-statistics-1.js |
| DISTS | 29128 | 7 | — | 0460-statistics-1.js |
| distCheck | 29137 | 7 | — | 0460-statistics-1.js |
| distPdf | 29145 | 14 | — | 0460-statistics-1.js |
| distMoments | 29160 | 7 | — | 0470-statistics-2.js |
| distRange | 29167 | 8 | — | 0470-statistics-2.js |
| distExpr | 29181 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29198 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29241 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29269 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29285 | 8 | — | 0470-statistics-2.js |
| tickNum | 29293 | 1 | — | 0470-statistics-2.js |
| binStep | 29297 | 10 | — | 0470-statistics-2.js |
| statPoly | 29308 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29329 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29331 | 1 | — | 0470-statistics-2.js |
| statsWith | 29335 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29341 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30041 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30404 | 1 | — | 0480-tools-1.js |
| toolMatches | 30405 | 6 | — | 0480-tools-1.js |
| toolTexts | 30416 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30429 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30438 | 4 | — | 0480-tools-1.js |
| toolMoment | 30447 | 1 | — | 0480-tools-1.js |
| toolCopy | 30448 | 1 | — | 0480-tools-1.js |
| toolKeep | 30449 | 1 | — | 0480-tools-1.js |
| toolMemo | 30451 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30452 | 1 | — | 0480-tools-1.js |
| itApi | 30453 | 8 | — | 0480-tools-1.js |
| loadCAD | 30462 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30468 | 4 | — | 0480-tools-1.js |
| cadApi | 30472 | 12 | — | 0480-tools-1.js |
| openCAD | 30484 | 4 | — | 0480-tools-1.js |
| pickCad | 30490 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30515 | 8 | — | 0480-tools-1.js |
| cadArrived | 30523 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30550 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30553 | 4 | — | 0480-tools-1.js |
| arApi | 30559 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30566 | 3 | — | 0480-tools-1.js |
| loadTech | 30572 | 4 | — | 0480-tools-1.js |
| jsonOf | 30576 | 1 | — | 0480-tools-1.js |
| techApi | 30577 | 23 | — | 0480-tools-1.js |
| openTech | 30600 | 3 | — | 0480-tools-1.js |
| addToolLine | 30605 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30616 | 1 | — | 0480-tools-1.js |
| itKindOf | 30621 | 15 | — | 0480-tools-1.js |
| itWork | 30636 | 4 | — | 0480-tools-1.js |
| itPreview | 30641 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30650 | 6 | — | 0480-tools-1.js |
| updateItBand | 30659 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30675 | 3 | — | 0480-tools-1.js |
| useTool | 30678 | 11 | — | 0480-tools-1.js |
| toolRow | 30689 | 5 | — | 0480-tools-1.js |
| openTools | 30694 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30737 | 2 | — | 0480-tools-1.js |
| PV | 30740 | 23 | — | 0480-tools-1.js |
| PHYS | 30765 | 144 | — | 0480-tools-1.js |
| sigDigits | 30910 | 8 | — | 0480-tools-1.js |
| sigRound | 30920 | 13 | — | 0480-tools-1.js |
| unitShow | 30934 | 1 | — | 0480-tools-1.js |
| supNum | 30935 | 1 | — | 0480-tools-1.js |
| unitDim | 30938 | 8 | — | 0480-tools-1.js |
| physValue | 30948 | 11 | — | 0480-tools-1.js |
| physParse | 30960 | 6 | — | 0480-tools-1.js |
| physSolve | 30967 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31007 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31204 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31205 | 1 | — | 0480-tools-1.js |
| prRng | 31208 | 5 | — | 0480-tools-1.js |
| prGcd | 31213 | 1 | — | 0480-tools-1.js |
| prQ | 31214 | 1 | — | 0480-tools-1.js |
| prQtext | 31215 | 1 | — | 0480-tools-1.js |
| prPoly | 31218 | 9 | — | 0480-tools-1.js |
| prMake | 31228 | 75 | — | 0480-tools-1.js |
| prSteps | 31304 | 1 | — | 0480-tools-1.js |
| prAsk | 31305 | 6 | — | 0480-tools-1.js |
| prAnswer | 31312 | 8 | — | 0480-tools-1.js |
| prParts | 31321 | 7 | — | 0480-tools-1.js |
| prJudge | 31329 | 23 | — | 0480-tools-1.js |
| prHint | 31353 | 11 | — | 0480-tools-1.js |
| prRedo | 31364 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31365 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31366 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31370 | 2 | — | 0480-tools-1.js |
| prIsIT | 31372 | 1 | — | 0480-tools-1.js |
| prSub | 31373 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31374 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31375 | 76 | — | 0480-tools-1.js |
| prAskIT | 31451 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31477 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31489 | 18 | — | 0480-tools-1.js |
| prHintIT | 31508 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31536 | 32 | — | 0480-tools-1.js |
| itGoName | 31684 | 6 | — | 0490-tools-2.js |
| itGo | 31690 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31695 | 23 | — | 0490-tools-2.js |
| openITIndex | 31718 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31732 | 13 | — | 0490-tools-2.js |
| prPrint | 31745 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31755 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31865 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31949 | 1 | — | 0490-tools-2.js |
| cardOf | 31958 | 1 | — | 0490-tools-2.js |
| levelName | 31959 | 1 | — | 0490-tools-2.js |
| openLearn | 31960 | 30 | — | 0490-tools-2.js |
| cardGraph | 31991 | 34 | — | 0490-tools-2.js |
| cardExample | 32028 | 18 | — | 0490-tools-2.js |
| cardSection | 32046 | 1 | — | 0490-tools-2.js |
| symLearned | 32063 | 1 | — | 0490-tools-2.js |
| symDictInto | 32064 | 26 | — | 0490-tools-2.js |
| symExample | 32092 | 5 | — | 0490-tools-2.js |
| symSlider | 32098 | 25 | — | 0490-tools-2.js |
| openSymCard | 32124 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32151 | 33 | — | 0490-tools-2.js |
| openCard | 32185 | 34 | — | 0490-tools-2.js |
| autoArgs | 32220 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32230 | 27 | — | 0490-tools-2.js |
| keyWhere | 32261 | 8 | — | 0490-tools-2.js |
| howShown | 32269 | 1 | — | 0490-tools-2.js |
| howGo | 32270 | 1 | — | 0490-tools-2.js |
| howRow | 32271 | 9 | — | 0490-tools-2.js |
| cardForLine | 32281 | 24 | — | 0490-tools-2.js |
| cardKeys | 32306 | 1 | — | 0490-tools-2.js |
| cardHow | 32311 | 7 | — | 0490-tools-2.js |
| lsE | 32319 | 1 | — | 0490-tools-2.js |
| lsS | 32320 | 1 | — | 0490-tools-2.js |
| lessonFill | 32331 | 10 | — | 0490-tools-2.js |
| prHow | 32342 | 1 | — | 0490-tools-2.js |
| unitSheet | 32345 | 10 | — | 0490-tools-2.js |
| newestLine | 32358 | 1 | — | 0490-tools-2.js |
| openToolId | 32359 | 1 | — | 0490-tools-2.js |
| open3dTry | 32360 | 7 | — | 0490-tools-2.js |
| needLine | 32367 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32368 | 36 | — | 0490-tools-2.js |
| openAppCard | 32404 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32423 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32428 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32436 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32448 | 8 | — | 0500-lists.js |
| openLists | 32456 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32466 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32523 | 2 | — | 0510-result-actions.js |
| copyActs | 32525 | 1 | — | 0510-result-actions.js |
| valueSheet | 32526 | 6 | — | 0510-result-actions.js |
| resultSheet | 32534 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32548 | 7 | — | 0510-result-actions.js |
| keepResult | 32560 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32721 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32923 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32956 | 10 | — | 0520-settings.js |
| fitBar | 32970 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32981 | 10 | — | 0520-settings.js |
| precisionSheet | 32992 | 14 | — | 0520-settings.js |
| cycle | 33006 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33032 | 5 | — | 0530-about.js |
| shareApp | 33038 | 6 | — | 0530-about.js |
| sendFeedback | 33046 | 9 | — | 0530-about.js |
| openAbout | 33055 | 51 | — | 0530-about.js |
| loadLicenses | 33107 | 10 | — | 0530-about.js |
| openLicenses | 33117 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33150 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33187 | 5 | — | 0540-pro.js |
| openTerms | 33195 | 1 | — | 0540-pro.js |
| cautionLine | 33201 | 4 | — | 0540-pro.js |
| joinSentences | 33206 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33211 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33223 | 1 | — | 0540-pro.js |
| PRO_LINE | 33225 | 24 | — | 0540-pro.js |
| PRO_INFO | 33250 | 32 | — | 0540-pro.js |
| proFeatures | 33286 | 7 | — | 0540-pro.js |
| proIco | 33316 | 6 | — | 0540-pro.js |
| freeFeatures | 33323 | 6 | — | 0540-pro.js |
| openPro | 33329 | 7 | — | 0540-pro.js |
| proStrip | 33340 | 18 | — | 0540-pro.js |
| fillPro | 33358 | 78 | — | 0540-pro.js |
| buyPro | 33436 | 4 | — | 0540-pro.js |
| restorePro | 33440 | 5 | — | 0540-pro.js |
| proChanged | 33446 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33462 | 30 | — | 0550-export.js |
| plainNumber | 33493 | 5 | — | 0550-export.js |
| clearHistImport | 33506 | 4 | histImport | 0550-export.js |
| importHistory | 33510 | 6 | histImport | 0550-export.js |
| fitFormOk | 33530 | 1 | — | 0550-export.js |
| histArith | 33531 | 16 | — | 0550-export.js |
| histValueOk | 33547 | 1 | — | 0550-export.js |
| histDec | 33555 | 1 | — | 0550-export.js |
| histKindCell | 33561 | 1 | — | 0550-export.js |
| histSolFits | 33567 | 7 | — | 0550-export.js |
| histValueFits | 33577 | 14 | — | 0550-export.js |
| histToolFromFile | 33595 | 15 | — | 0550-export.js |
| histKeyExpr | 33611 | 1 | — | 0550-export.js |
| histFromComma | 33613 | 7 | — | 0550-export.js |
| histFromFile | 33624 | 6 | — | 0550-export.js |
| histExprFromFile | 33633 | 4 | — | 0550-export.js |
| histMinute | 33639 | 1 | — | 0550-export.js |
| histFileSame | 33652 | 21 | — | 0550-export.js |
| histAnswerKey | 33676 | 6 | — | 0550-export.js |
| histSameLine | 33682 | 7 | — | 0550-export.js |
| renumberRead | 33693 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33706 | 6 | — | 0550-export.js |
| parseHistoryFile | 33713 | 66 | — | 0550-export.js |
| histCsvKey | 33786 | 1 | — | 0550-export.js |
| readHistoryFile | 33795 | 66 | histPinned | 0550-export.js |
| historyFileText | 33865 | 1 | — | 0550-export.js |
| exportHistory | 33868 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33899 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33904 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33912 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33922 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33928 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33937 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33955 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33985 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34008 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34015 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34050 | 7 | — | 0570-back-pause.js |
| resetKeys | 34061 | 20 | — | 0570-back-pause.js |
| resetSheet | 34081 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34106 | 12 | — | 0570-back-pause.js |
| undoReady | 34120 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34124 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34126 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34129 | 7 | — | 0570-back-pause.js |
| resetAll | 34136 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34166 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34172 | 10 | — | 0570-back-pause.js |
| resetUndo | 34182 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34242 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34251 | 9 | — | 0570-back-pause.js |
| plainObj | 34260 | 1 | — | 0570-back-pause.js |
| nameOk | 34262 | 1 | — | 0570-back-pause.js |
| textOk | 34263 | 1 | — | 0570-back-pause.js |
| defVarOk | 34264 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34265 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34268 | 2 | — | 0570-back-pause.js |
| backupValue | 34271 | 50 | — | 0570-back-pause.js |
| backupCheck | 34324 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34373 | 4 | — | 0570-back-pause.js |
| utf8Size | 34398 | 10 | — | 0570-back-pause.js |
| megabytes | 34408 | 1 | — | 0570-back-pause.js |
| groupedInt | 34409 | 1 | — | 0570-back-pause.js |
| backupOver | 34411 | 35 | — | 0570-back-pause.js |
| backupData | 34447 | 23 | — | 0570-back-pause.js |
| backupExport | 34470 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34507 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34521 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34539 | 13 | — | 0570-back-pause.js |
| backupArrived | 34553 | 7 | — | 0570-back-pause.js |
| backupSheet | 34561 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34591 | 12 | — | 0570-back-pause.js |
| backupApply | 34603 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34651 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34652 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34685 | 3 | — | 0580-boot.js |
| activeSkin | 34688 | 1 | — | 0580-boot.js |
| skinFace | 34690 | 6 | — | 0580-boot.js |
| openSettingAt | 34697 | 8 | — | 0580-boot.js |
| openThemes | 34706 | 5 | — | 0580-boot.js |
| closeSkinTip | 34716 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34717 | 21 | skinTip | 0580-boot.js |
| tellBars | 34741 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34751 | 7 | — | 0580-boot.js |
| addKeyHint | 34759 | 4 | — | 0580-boot.js |
| syncKeyHints | 34763 | 6 | — | 0580-boot.js |
| fitKeyHints | 34771 | 13 | — | 0580-boot.js |
| applyTheme | 34785 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34816 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34840 | 20 | — | 0580-boot.js |
| chooseLanguage | 34863 | 5 | — | 0580-boot.js |
| langAutoLabel | 34869 | 5 | — | 0580-boot.js |
| langAutoNote | 34874 | 1 | — | 0580-boot.js |
| setLanguage | 34875 | 25 | — | 0580-boot.js |
| boot | 34924 | 28 | — | 0580-boot.js |
| startupMark | 34957 | 8 | — | 0580-boot.js |
| startEngine | 34965 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
