# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,989、ページの関数の一番上の関数 1,530、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21791 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29312 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28438 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23164 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21535 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4841 | 242 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26297 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24581 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15391 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32688 | 202 | settings | 0520-settings.js |
| liquidPaint | 20621 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23801 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8347 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30978 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19615 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12634 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17954 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15614 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18711 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20413 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30012 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28043 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24886 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30736 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16177 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15138 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14894 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13270 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20087 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4274 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10638 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1315 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2305 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26527 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1214 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10078 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1322 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1811 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2046 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25058 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7505 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2270 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25165 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28316 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1319 | 45 | 2 | keepLine, releaseKept |
| histSel | 1295 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1324 | 7 | 2 | liveCell, liveCellOff |
| page | 1606 | 7 | 2 | setPage, settingsChanged |
| sugData | 11523 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34617 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1295 | 4 | 2 | closeNews, showNews |
| fromBand | 1325 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4818 | 3 | 2 | commit, commitWork |
| stopping | 4818 | 3 | 2 | commit, commitWork |
| skinTip | 34682 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1295 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1324 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1395 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1295 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1323 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4818 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10969 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11523 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11523 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33470 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25747 | 4 | 1 | digitsMark |
| histReveal | 1328 | 3 | 1 | revealHistLine |
| pinch | 1455 | 3 | 1 | bindPinch |
| olderJob | 7505 | 3 | 1 | renderHistory |
| engineName | 32989 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1297 | 2 | 1 | memOp |
| liveRes | 1323 | 2 | 1 | showPreview |
| progEl | 1983 | 2 | 1 | progBand |
| previewTimer | 2870 | 2 | 1 | exprChanged |
| busyTimer | 4818 | 2 | 1 | commitWork |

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
| previewFor | 3118 | 26 | — | 0090-elements-2.js |
| runPreview | 3144 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3182 | 16 | — | 0090-elements-2.js |
| shownText | 3199 | 6 | — | 0090-elements-2.js |
| displayResult | 3205 | 6 | — | 0090-elements-2.js |
| copyResultText | 3213 | 5 | — | 0090-elements-2.js |
| latexOf | 3221 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3255 | 20 | — | 0090-elements-2.js |
| ungroupText | 3277 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3283 | 4 | — | 0090-elements-2.js |
| resultText | 3287 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3298 | 40 | — | 0090-elements-2.js |
| supText | 3351 | 1 | — | 0090-elements-2.js |
| topApprox | 3353 | 13 | — | 0090-elements-2.js |
| resultLines | 3367 | 7 | — | 0090-elements-2.js |
| hasUnits | 3375 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3380 | 7 | — | 0090-elements-2.js |
| numberNodes | 3390 | 41 | — | 0090-elements-2.js |
| plainInto | 3432 | 13 | — | 0090-elements-2.js |
| groupText | 3451 | 14 | — | 0090-elements-2.js |
| mathWords | 3469 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3533 | 8 | — | 0090-elements-2.js |
| mjLoad | 3547 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3567 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3604 | 7 | — | 0090-elements-2.js |
| showResult | 3611 | 20 | — | 0090-elements-2.js |
| fitLines | 3633 | 27 | — | 0090-elements-2.js |
| mathResult | 3666 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3806 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3807 | 6 | — | 0090-elements-2.js |
| endsOpen | 3814 | 1 | — | 0090-elements-2.js |
| localMessage | 3815 | 13 | — | 0090-elements-2.js |
| sayable | 3836 | 1 | — | 0090-elements-2.js |
| POLE | 3837 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3838 | 1 | — | 0090-elements-2.js |
| typedCall | 3840 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3851 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3864 | 1 | — | 0100-giac-1.js |
| casKind | 3865 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3884 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3896 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3906 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3916 | 10 | — | 0100-giac-1.js |
| casHint | 3928 | 13 | — | 0100-giac-1.js |
| casLoad | 3944 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3948 | 9 | — | 0100-giac-1.js |
| casFailText | 3959 | 1 | — | 0100-giac-1.js |
| casPlain | 3966 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3967 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3972 | 6 | — | 0100-giac-1.js |
| casSame | 3979 | 5 | — | 0100-giac-1.js |
| casNum | 4000 | 6 | — | 0100-giac-1.js |
| casClose | 4008 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4013 | 1 | — | 0100-giac-1.js |
| listOf | 4014 | 1 | — | 0100-giac-1.js |
| casCheck | 4015 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4123 | 5 | — | 0100-giac-1.js |
| casDefinite | 4133 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4185 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4217 | 23 | — | 0100-giac-1.js |
| topSplit | 4241 | 9 | — | 0100-giac-1.js |
| casAngled | 4256 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4262 | 12 | — | 0100-giac-1.js |
| casTry | 4274 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4409 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4428 | 65 | — | 0100-giac-1.js |
| topArgs | 4494 | 10 | — | 0100-giac-1.js |
| engineForm | 4508 | 77 | — | 0100-giac-1.js |
| exactAgain | 4596 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4607 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4644 | 15 | — | 0100-giac-1.js |
| quantityName | 4659 | 1 | — | 0100-giac-1.js |
| dimText | 4661 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4673 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4678 | 25 | — | 0100-giac-1.js |
| showPreview | 4711 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4723 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4724 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4725 | 36 | — | 0100-giac-1.js |
| inchHint | 4764 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4775 | 1 | — | 0100-giac-1.js |
| symbolNote | 4778 | 20 | — | 0100-giac-1.js |
| inchNote | 4798 | 11 | — | 0100-giac-1.js |
| cutMessage | 4810 | 6 | — | 0100-giac-1.js |
| commit | 4829 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4841 | 242 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5098 | 1 | — | 0100-giac-1.js |
| keptStale | 5099 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5101 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5105 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5112 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5156 | 19 | — | 0100-giac-1.js |
| releaseKept | 5177 | 31 | kept | 0100-giac-1.js |
| keptCut | 5213 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5261 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5285 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5295 | 16 | — | 0100-giac-1.js |
| definitionMade | 5311 | 27 | — | 0100-giac-1.js |
| setInput | 5339 | 8 | — | 0100-giac-1.js |
| ansResolved | 5353 | 13 | — | 0110-giac-2.js |
| ansAgain | 5371 | 22 | ansLater | 0110-giac-2.js |
| announce | 5416 | 7 | — | 0110-giac-2.js |
| formBoxes | 5449 | 1 | — | 0110-giac-2.js |
| cfRow | 5451 | 1 | — | 0110-giac-2.js |
| cfCol | 5452 | 1 | — | 0110-giac-2.js |
| cfOp | 5453 | 1 | — | 0110-giac-2.js |
| cfBig | 5454 | 1 | — | 0110-giac-2.js |
| cfT | 5455 | 1 | — | 0110-giac-2.js |
| cfLbl | 5456 | 1 | — | 0110-giac-2.js |
| textWidth | 5556 | 1 | — | 0110-giac-2.js |
| cfTeX | 5558 | 1 | — | 0110-giac-2.js |
| renderTeX | 5559 | 4 | — | 0110-giac-2.js |
| scanBox | 5567 | 11 | — | 0110-giac-2.js |
| boxText | 5579 | 5 | — | 0110-giac-2.js |
| isName | 5584 | 1 | — | 0110-giac-2.js |
| asUnknown | 5587 | 5 | — | 0110-giac-2.js |
| formUnknown | 5595 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5597 | 9 | — | 0110-giac-2.js |
| formVar | 5607 | 5 | — | 0110-giac-2.js |
| formValue | 5612 | 10 | — | 0110-giac-2.js |
| eqNames | 5623 | 4 | — | 0110-giac-2.js |
| countEq | 5627 | 1 | — | 0110-giac-2.js |
| formProblems | 5629 | 36 | — | 0110-giac-2.js |
| formMissing | 5666 | 9 | — | 0110-giac-2.js |
| openForm | 5676 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5797 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5859 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5883 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5933 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5937 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5972 | 7 | — | 0110-giac-2.js |
| showCellPos | 5979 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5984 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6012 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6022 | 1 | — | 0110-giac-2.js |
| buildEquations | 6023 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6057 | 2 | — | 0110-giac-2.js |
| removeEquation | 6059 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6070 | 6 | — | 0110-giac-2.js |
| eqSide | 6077 | 5 | — | 0110-giac-2.js |
| solveExpr | 6082 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6096 | 4 | — | 0110-giac-2.js |
| closeForm | 6100 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6112 | 4 | — | 0110-giac-2.js |
| focusBox | 6119 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6128 | 11 | — | 0110-giac-2.js |
| formEnter | 6142 | 17 | — | 0110-giac-2.js |
| formChanged | 6159 | 63 | — | 0110-giac-2.js |
| revealResult | 6226 | 14 | — | 0110-giac-2.js |
| formInsert | 6241 | 17 | — | 0110-giac-2.js |
| formCalculate | 6258 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6283 | 8 | — | 0110-giac-2.js |
| formRestore | 6291 | 8 | — | 0110-giac-2.js |
| formRemember | 6300 | 19 | — | 0110-giac-2.js |
| keepDraft | 6322 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6327 | 5 | — | 0110-giac-2.js |
| formStep | 6333 | 14 | — | 0110-giac-2.js |
| formClear | 6347 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6358 | 23 | — | 0110-giac-2.js |
| matrixCells | 6382 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6392 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6405 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6422 | 7 | — | 0110-giac-2.js |
| pasteValue | 6431 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6439 | 10 | — | 0110-giac-2.js |
| pastedValues | 6450 | 11 | — | 0110-giac-2.js |
| pasteText | 6463 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6469 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6536 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6545 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6571 | 27 | — | 0110-giac-2.js |
| parseBlock | 6598 | 17 | — | 0110-giac-2.js |
| formPaste | 6615 | 42 | — | 0110-giac-2.js |
| splitTop | 6659 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6670 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6713 | 8 | — | 0110-giac-2.js |
| hasX | 6727 | 1 | — | 0110-giac-2.js |
| hasVar | 6728 | 1 | — | 0110-giac-2.js |
| r6 | 6729 | 1 | — | 0110-giac-2.js |
| eqVars | 6730 | 4 | — | 0110-giac-2.js |
| formGraphable | 6734 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6754 | 11 | — | 0110-giac-2.js |
| around | 6765 | 1 | — | 0110-giac-2.js |
| pairText | 6766 | 1 | — | 0110-giac-2.js |
| formGraph | 6767 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6851 | 11 | — | 0120-giac-3.js |
| plotSystem | 6863 | 15 | — | 0120-giac-3.js |
| matrixRows | 6889 | 15 | — | 0120-giac-3.js |
| graphRoute | 6904 | 32 | — | 0120-giac-3.js |
| graphOf | 6936 | 23 | — | 0120-giac-3.js |
| graphLabel | 6960 | 2 | — | 0120-giac-3.js |
| plottable | 6967 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6976 | 1 | — | 0120-giac-3.js |
| beforeClose | 6978 | 4 | — | 0120-giac-3.js |
| selectBox | 6984 | 17 | — | 0120-giac-3.js |
| firstPart | 7003 | 5 | — | 0120-giac-3.js |
| lineRefs | 7015 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7016 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7038 | 18 | — | 0120-giac-3.js |
| insertText | 7059 | 7 | — | 0120-giac-3.js |
| wrapValue | 7066 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7080 | 7 | — | 0120-giac-3.js |
| roundHowText | 7088 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7094 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7119 | 4 | — | 0120-giac-3.js |
| halfUlp | 7124 | 5 | — | 0120-giac-3.js |
| applyUnc | 7131 | 10 | — | 0120-giac-3.js |
| settlePM | 7145 | 1 | — | 0120-giac-3.js |
| settleUnc | 7150 | 21 | — | 0120-giac-3.js |
| pmRight | 7189 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7190 | 1 | — | 0120-giac-3.js |
| lossKind | 7191 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7206 | 1 | — | 0120-giac-3.js |
| lossFound | 7209 | 17 | — | 0120-giac-3.js |
| settleLoss | 7228 | 31 | — | 0120-giac-3.js |
| lossPreview | 7261 | 6 | — | 0120-giac-3.js |
| decParts | 7268 | 6 | — | 0120-giac-3.js |
| sigDigits | 7275 | 1 | — | 0120-giac-3.js |
| roundSig | 7277 | 12 | — | 0120-giac-3.js |
| decAgree | 7290 | 7 | — | 0120-giac-3.js |
| curPrecision | 7298 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7302 | 1 | — | 0120-giac-3.js |
| ansBack | 7318 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7337 | 1 | — | 0120-giac-3.js |
| hpGet | 7338 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7340 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7344 | 5 | — | 0120-giac-3.js |
| refApprox | 7350 | 10 | — | 0120-giac-3.js |
| refineRefs | 7364 | 20 | — | 0120-giac-3.js |
| lineAgain | 7387 | 1 | — | 0120-giac-3.js |
| bigExact | 7388 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7415 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7427 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7433 | 4 | — | 0120-giac-3.js |
| insertResult | 7438 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7472 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7481 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7483 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7489 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7490 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7498 | 1 | — | 0120-giac-3.js |
| renderHistory | 7506 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7545 | 4 | — | 0120-giac-3.js |
| drawOlder | 7549 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7564 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7568 | 12 | — | 0120-giac-3.js |
| historyItem | 7581 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7643 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7669 | 16 | — | 0120-giac-3.js |
| oneItems | 7690 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7691 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7692 | 11 | — | 0120-giac-3.js |
| oneLines | 7703 | 14 | — | 0120-giac-3.js |
| edgeFade | 7719 | 6 | — | 0120-giac-3.js |
| fadeSel | 7729 | 1 | — | 0120-giac-3.js |
| fadesIn | 7730 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7743 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7752 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7778 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7829 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7830 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7838 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7872 | 89 | — | 0120-giac-3.js |
| functionOfX | 7964 | 8 | — | 0120-giac-3.js |
| outerParens | 7973 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7992 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8051 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8061 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8071 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8084 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8088 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8100 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8111 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8114 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8134 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8140 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8141 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8148 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8175 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8195 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8305 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8347 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8536 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8601 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8633 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8653 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9765 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9777 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9800 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9803 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9807 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9824 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9825 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9837 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9848 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9910 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9949 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10062 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10104 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10111 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10112 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10125 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10126 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10127 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10133 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10159 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10167 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10233 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10275 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10284 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10293 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10302 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10312 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10326 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10342 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10347 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10359 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10360 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10361 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10362 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10366 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10369 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10377 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10378 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10390 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10391 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10393 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10421 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10436 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10437 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10447 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10460 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10494 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10506 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10630 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10639 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10656 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10665 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10686 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10692 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10713 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10719 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10729 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10744 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10776 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10781 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10818 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10831 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10875 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10942 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10950 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10970 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10975 | 14 | — | 0160-examples.js |
| runStarter | 10989 | 6 | nextOpts | 0160-examples.js |
| useExample | 11137 | 5 | — | 0160-examples.js |
| openExamples | 11142 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11176 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11211 | 7 | — | 0170-catalogs.js |
| catName | 11255 | 1 | — | 0170-catalogs.js |
| openCatalog | 11390 | 73 | — | 0170-catalogs.js |
| catalogRow | 11463 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11496 | 11 | — | 0170-catalogs.js |
| useItem | 11507 | 5 | — | 0170-catalogs.js |
| unitText | 11549 | 5 | — | 0170-catalogs.js |
| loadSugData | 11554 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11561 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11589 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11600 | 15 | — | 0170-catalogs.js |
| unitsIn | 11617 | 14 | — | 0170-catalogs.js |
| unitNote | 11631 | 1 | — | 0170-catalogs.js |
| conversionChips | 11633 | 13 | — | 0170-catalogs.js |
| nameChips | 11648 | 40 | — | 0170-catalogs.js |
| unitCategory | 11689 | 4 | — | 0170-catalogs.js |
| showSuggest | 11693 | 11 | — | 0170-catalogs.js |
| applySuggest | 11705 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11726 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11766 | 62 | — | 0170-catalogs.js |
| argContext | 11833 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11851 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11886 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11914 | 1 | — | 0180-plot.js |
| topParts | 11916 | 12 | — | 0180-plot.js |
| topEquals | 11929 | 9 | — | 0180-plot.js |
| lineItems | 11941 | 28 | — | 0180-plot.js |
| equal2dKey | 11973 | 1 | — | 0180-plot.js |
| equal2dFor | 11974 | 9 | — | 0180-plot.js |
| plotItems | 11983 | 7 | — | 0180-plot.js |
| boxKind | 11991 | 1 | — | 0180-plot.js |
| tRange | 11993 | 1 | — | 0180-plot.js |
| sampleCurve | 11995 | 27 | — | 0180-plot.js |
| marchCells | 12024 | 48 | — | 0180-plot.js |
| gridAxis | 12072 | 1 | — | 0180-plot.js |
| computeImplicit | 12074 | 45 | — | 0180-plot.js |
| implicitWindow | 12120 | 8 | — | 0180-plot.js |
| shownExpr | 12131 | 1 | — | 0180-plot.js |
| setItems | 12132 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12169 | 1 | — | 0190-sliders.js |
| sliderLetters | 12171 | 13 | — | 0190-sliders.js |
| withSliders | 12185 | 4 | — | 0190-sliders.js |
| sliderOf | 12192 | 9 | — | 0190-sliders.js |
| sliderSet | 12201 | 5 | — | 0190-sliders.js |
| sliderNum | 12207 | 5 | — | 0190-sliders.js |
| sliderValues | 12212 | 5 | — | 0190-sliders.js |
| sliderShown | 12217 | 1 | — | 0190-sliders.js |
| sliderBox | 12220 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12346 | 22 | — | 0190-sliders.js |
| sliderGif | 12370 | 39 | — | 0190-sliders.js |
| frameWithBand | 12410 | 12 | — | 0190-sliders.js |
| closedCurve | 12424 | 6 | — | 0190-sliders.js |
| selfCrossings | 12436 | 35 | — | 0190-sliders.js |
| crossesItself | 12471 | 38 | — | 0190-sliders.js |
| overlapShare | 12512 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12548 | 1 | — | 0190-sliders.js |
| curveValue | 12549 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12563 | 23 | — | 0190-sliders.js |
| computeCurves | 12586 | 9 | — | 0190-sliders.js |
| curvesBox | 12596 | 8 | — | 0190-sliders.js |
| drawCurves | 12604 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12624 | 10 | — | 0190-sliders.js |
| openPlot | 12634 | 174 | — | 0190-sliders.js |
| openPlotWith | 12816 | 30 | — | 0190-sliders.js |
| askEngine | 12852 | 4 | — | 0190-sliders.js |
| numValue | 12860 | 4 | — | 0190-sliders.js |
| exactText | 12865 | 4 | — | 0190-sliders.js |
| applyPending | 12870 | 35 | — | 0190-sliders.js |
| compute | 12905 | 84 | — | 0190-sliders.js |
| autoView | 12989 | 50 | — | 0190-sliders.js |
| ctlRoom | 13040 | 4 | — | 0190-sliders.js |
| withoutRoom | 13045 | 5 | — | 0190-sliders.js |
| gifRoom | 13051 | 5 | — | 0190-sliders.js |
| niceStep | 13056 | 6 | — | 0190-sliders.js |
| engineNum | 13063 | 3 | — | 0190-sliders.js |
| fmt | 13067 | 7 | — | 0190-sliders.js |
| gridValues | 13076 | 8 | — | 0190-sliders.js |
| viewOk | 13085 | 4 | — | 0190-sliders.js |
| draw | 13089 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13200 | 27 | — | 0190-sliders.js |
| shortValue | 13229 | 10 | — | 0190-sliders.js |
| zoom | 13239 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13270 | 134 | — | 0190-sliders.js |
| showPoint | 13404 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13430 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13476 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13477 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13482 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13498 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13502 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13503 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13518 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13544 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13551 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13566 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13614 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13623 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13634 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13645 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13656 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13680 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13693 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13714 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13721 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13728 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13747 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13767 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13780 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13807 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13809 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13814 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13827 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13835 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13837 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13856 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13879 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13885 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13892 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13911 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13937 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13949 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13962 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13969 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13970 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13972 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13973 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13979 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13996 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14023 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14090 | 56 | — | 0230-area.js |
| syncAreaBox | 14147 | 8 | — | 0230-area.js |
| setAreaOpen | 14157 | 11 | — | 0230-area.js |
| revToggled | 14170 | 11 | — | 0230-area.js |
| revFailed | 14189 | 6 | — | 0230-area.js |
| revLit | 14195 | 1 | — | 0230-area.js |
| revTo3d | 14196 | 25 | — | 0230-area.js |
| revHint | 14223 | 5 | — | 0230-area.js |
| revReady | 14230 | 7 | — | 0230-area.js |
| buildShapes | 14241 | 27 | — | 0230-area.js |
| buildShapes2d | 14268 | 1 | — | 0230-area.js |
| drawShape2d | 14271 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14282 | 19 | — | 0230-area.js |
| areaG | 14301 | 1 | — | 0230-area.js |
| areaTyped | 14305 | 1 | — | 0230-area.js |
| areaPairChanged | 14306 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14373 | 16 | — | 0230-area.js |
| findCrossings | 14391 | 32 | — | 0230-area.js |
| niceNumber | 14425 | 14 | — | 0230-area.js |
| short | 14439 | 1 | — | 0230-area.js |
| numberPart | 14441 | 4 | — | 0230-area.js |
| splitRoots | 14446 | 8 | — | 0230-area.js |
| computeArea | 14457 | 9 | — | 0230-area.js |
| areaKey | 14467 | 4 | — | 0230-area.js |
| showAreaMode | 14471 | 7 | — | 0230-area.js |
| setAreaMode | 14478 | 11 | — | 0230-area.js |
| revealArea | 14490 | 9 | — | 0230-area.js |
| computeAreaOnly | 14500 | 72 | — | 0230-area.js |
| numberPartVec | 14572 | 1 | — | 0230-area.js |
| seriesY | 14575 | 11 | — | 0230-area.js |
| drawArea | 14586 | 88 | — | 0230-area.js |
| fmtK | 14675 | 5 | — | 0230-area.js |
| revState | 14681 | 4 | — | 0230-area.js |
| revUndoable | 14685 | 12 | — | 0230-area.js |
| revRestore | 14697 | 7 | — | 0230-area.js |
| revOpen | 14705 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14724 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14725 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14727 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14730 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14739 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14742 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14754 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14788 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14795 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14803 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14823 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14833 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14837 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14892 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14894 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15032 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15059 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15138 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15280 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15312 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15325 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15341 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15342 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15344 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15356 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15369 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15376 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15380 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15391 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15597 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15614 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15780 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15798 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15801 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15825 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15845 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15852 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15877 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15890 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15956 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16069 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16104 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16117 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16146 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16168 | 1 | — | 0260-volume.js |
| shapeTo3d | 16170 | 7 | — | 0260-volume.js |
| buildVolume3d | 16177 | 141 | — | 0260-volume.js |
| volumeAuto | 16320 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16332 | 5 | — | 0260-volume.js |
| drawSphere | 16339 | 25 | — | 0260-volume.js |
| clearVolume | 16365 | 8 | — | 0260-volume.js |
| setVolumeShade | 16375 | 14 | — | 0260-volume.js |
| solidNow | 16397 | 7 | — | 0260-volume.js |
| showSolidValues | 16404 | 17 | — | 0260-volume.js |
| solidRefresh | 16422 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16427 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16434 | 30 | — | 0260-volume.js |
| volumeSetup | 16465 | 10 | — | 0260-volume.js |
| realRegion | 16485 | 9 | — | 0260-volume.js |
| findRealRegion | 16494 | 58 | — | 0260-volume.js |
| signChanges | 16553 | 9 | — | 0260-volume.js |
| polar | 16562 | 1 | — | 0260-volume.js |
| regionExpr | 16565 | 6 | — | 0260-volume.js |
| regionNumeric | 16573 | 10 | — | 0260-volume.js |
| regionDigits | 16584 | 1 | — | 0260-volume.js |
| regionExact | 16590 | 1 | — | 0260-volume.js |
| regionIntegral | 16593 | 9 | — | 0260-volume.js |
| aboutValue | 16603 | 1 | — | 0260-volume.js |
| computeVolume | 16606 | 32 | — | 0260-volume.js |
| encOffer | 16641 | 9 | — | 0260-volume.js |
| computeSurface | 16652 | 64 | — | 0260-volume.js |
| encD | 16739 | 1 | — | 0260-volume.js |
| encGrid | 16741 | 5 | — | 0260-volume.js |
| encParts | 16747 | 22 | — | 0260-volume.js |
| encEdge | 16771 | 14 | — | 0260-volume.js |
| nearSimples | 16786 | 12 | — | 0260-volume.js |
| nearSimple | 16798 | 1 | — | 0260-volume.js |
| shiftSq | 16800 | 1 | — | 0260-volume.js |
| encValues | 16802 | 1 | — | 0260-volume.js |
| encRound | 16804 | 39 | — | 0260-volume.js |
| encRect | 16845 | 33 | — | 0260-volume.js |
| encSum | 16880 | 28 | — | 0260-volume.js |
| encNumeric | 16910 | 6 | — | 0260-volume.js |
| encText | 16917 | 12 | — | 0260-volume.js |
| encExpr | 16931 | 13 | — | 0260-volume.js |
| encIntegral | 16946 | 20 | — | 0260-volume.js |
| encRegion | 16969 | 34 | — | 0260-volume.js |
| computeEnclosed | 17004 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17093 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17094 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17108 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17125 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17127 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17226 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17298 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17315 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17315 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17317 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17324 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17339 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17347 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17353 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17387 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17397 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17408 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17492 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17498 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17516 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17589 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17591 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17600 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17625 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17656 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17722 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17742 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17755 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17766 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17767 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17773 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17823 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17824 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17830 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17854 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17863 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17894 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17901 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17904 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17911 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17929 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17933 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17948 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17953 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17954 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18129 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18142 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18192 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18200 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18216 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18250 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18268 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18269 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18276 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18282 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18294 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18299 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18314 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18333 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18354 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18404 | 10 | — | 0290-3d-plot-1.js |
| labText | 18415 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18418 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18419 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18430 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18445 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18450 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18469 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18484 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18513 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18515 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18517 | 1 | — | 0290-3d-plot-1.js |
| digits | 18519 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18529 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18533 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18540 | 29 | — | 0290-3d-plot-1.js |
| digText | 18570 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18579 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18581 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18583 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18587 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18599 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18679 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18688 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18704 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18711 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18875 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18902 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18931 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18952 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18964 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18977 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18990 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19050 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19053 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19082 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19160 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19191 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19233 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19279 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19286 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19292 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19301 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19306 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19312 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19313 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19314 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19318 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19319 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19320 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19328 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19380 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19404 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19461 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19491 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19522 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19546 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19553 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19608 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19615 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19826 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19845 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19888 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19891 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19892 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19894 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19898 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19904 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20019 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20067 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20087 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20222 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20235 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20292 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20413 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20578 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20621 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20821 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20842 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20844 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20855 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20874 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20905 | 1 | — | 0310-3d-plot-3.js |
| pp | 20907 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20910 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20917 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20927 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20934 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20972 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21012 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21020 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21027 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21057 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21059 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21066 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21083 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21097 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21172 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21287 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21357 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21386 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21439 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21464 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21523 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21535 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21787 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21791 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22574 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22587 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22608 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22639 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22859 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22860 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22862 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22871 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22872 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22874 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22877 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22878 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22884 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22895 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22896 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22909 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22942 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22954 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22974 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22997 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23021 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23042 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23057 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23077 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23102 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23112 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23135 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23164 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23686 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23692 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23694 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23713 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23771 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23775 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23781 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23789 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23801 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24001 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24004 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24007 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24008 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24009 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24035 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24042 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24054 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24063 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24083 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24106 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24112 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24116 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24135 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24173 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24217 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24251 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24253 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24254 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24260 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24262 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24274 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24287 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24299 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24310 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24329 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24342 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24364 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24371 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24383 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24388 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24433 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24461 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24476 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24513 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24581 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24790 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24815 | 14 | — | 0380-user-definitions.js |
| noteNames | 24830 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24846 | 26 | — | 0380-user-definitions.js |
| renameDef | 24876 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24885 | 1 | — | 0380-user-definitions.js |
| openDefs | 24886 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25033 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25041 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25059 | 9 | — | 0390-exchange-rates.js |
| openRates | 25068 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25102 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25109 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25120 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25130 | 17 | — | 0400-history-search-selection.js |
| openHistSelect | 25166 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25181 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25192 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25205 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25216 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25252 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25265 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25272 | 12 | — | 0400-history-search-selection.js |
| selMore | 25284 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25334 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25339 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25350 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25355 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25368 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25373 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25398 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25423 | 12 | — | 0410-memory-keys.js |
| showMemory | 25435 | 4 | — | 0410-memory-keys.js |
| memOp | 25439 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25492 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25509 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25519 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25525 | 5 | — | 0420-what-is-new.js |
| closeNews | 25532 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25533 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25578 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25601 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25602 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25605 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25616 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25618 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25647 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25657 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25662 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25671 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25721 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25723 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25739 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25748 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25756 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25773 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25795 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25813 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25820 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25836 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25839 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25845 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25854 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25864 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25875 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25898 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25919 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25920 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25934 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25940 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25946 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25961 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26065 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26072 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26100 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26106 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26115 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26122 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26131 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26136 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26141 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26142 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26143 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26152 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26157 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26168 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26175 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26199 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26202 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26219 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26250 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26257 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26260 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26263 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26267 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26278 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26297 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26512 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26530 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26532 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26540 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26543 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26552 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26559 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26566 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26594 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26595 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26599 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26611 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26625 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26687 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26720 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26809 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26822 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26855 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26918 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26920 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26956 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26963 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26965 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26966 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26968 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26968 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26969 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26971 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26973 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26974 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26977 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26981 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26981 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26983 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26984 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26985 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26987 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26989 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27002 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27008 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27011 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27012 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27016 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27077 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27087 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27097 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27200 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27275 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27325 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27398 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27438 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27443 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27449 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27507 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27514 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27516 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27537 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27538 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27540 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27543 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27544 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27590 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27605 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27609 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27615 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27621 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27667 | 1 | — | 0450-conversion.js |
| fuelFrom | 27668 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27671 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27690 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27692 | 5 | — | 0460-statistics-1.js |
| statNum | 27698 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27713 | 5 | — | 0460-statistics-1.js |
| statVal | 27722 | 4 | — | 0460-statistics-1.js |
| statPlain | 27733 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27754 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27766 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27777 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27790 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27797 | 4 | — | 0460-statistics-1.js |
| statMedian | 27807 | 1 | — | 0460-statistics-1.js |
| statSum | 27811 | 5 | — | 0460-statistics-1.js |
| statOne | 27817 | 17 | — | 0460-statistics-1.js |
| allSame | 27837 | 1 | — | 0460-statistics-1.js |
| statLine | 27840 | 17 | — | 0460-statistics-1.js |
| statR2 | 27859 | 10 | — | 0460-statistics-1.js |
| statModels | 27870 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27989 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27999 | 14 | — | 0460-statistics-1.js |
| slipKey | 28041 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28043 | 155 | — | 0460-statistics-1.js |
| importDecode | 28213 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28230 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28251 | 7 | — | 0460-statistics-1.js |
| importParse | 28259 | 33 | — | 0460-statistics-1.js |
| importFailText | 28292 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28303 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28318 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28393 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28418 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28424 | 2 | — | 0460-statistics-1.js |
| noteWord | 28427 | 1 | — | 0460-statistics-1.js |
| noteUses | 28429 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28438 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29089 | 9 | — | 0460-statistics-1.js |
| DISTS | 29099 | 7 | — | 0460-statistics-1.js |
| distCheck | 29108 | 7 | — | 0460-statistics-1.js |
| distPdf | 29116 | 14 | — | 0460-statistics-1.js |
| distMoments | 29131 | 7 | — | 0470-statistics-2.js |
| distRange | 29138 | 8 | — | 0470-statistics-2.js |
| distExpr | 29152 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29169 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29212 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29240 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29256 | 8 | — | 0470-statistics-2.js |
| tickNum | 29264 | 1 | — | 0470-statistics-2.js |
| binStep | 29268 | 10 | — | 0470-statistics-2.js |
| statPoly | 29279 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29300 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29302 | 1 | — | 0470-statistics-2.js |
| statsWith | 29306 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29312 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30012 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30375 | 1 | — | 0480-tools-1.js |
| toolMatches | 30376 | 6 | — | 0480-tools-1.js |
| toolTexts | 30387 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30400 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30409 | 4 | — | 0480-tools-1.js |
| toolMoment | 30418 | 1 | — | 0480-tools-1.js |
| toolCopy | 30419 | 1 | — | 0480-tools-1.js |
| toolKeep | 30420 | 1 | — | 0480-tools-1.js |
| toolMemo | 30422 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30423 | 1 | — | 0480-tools-1.js |
| itApi | 30424 | 8 | — | 0480-tools-1.js |
| loadCAD | 30433 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30439 | 4 | — | 0480-tools-1.js |
| cadApi | 30443 | 12 | — | 0480-tools-1.js |
| openCAD | 30455 | 4 | — | 0480-tools-1.js |
| pickCad | 30461 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30486 | 8 | — | 0480-tools-1.js |
| cadArrived | 30494 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30521 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30524 | 4 | — | 0480-tools-1.js |
| arApi | 30530 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30537 | 3 | — | 0480-tools-1.js |
| loadTech | 30543 | 4 | — | 0480-tools-1.js |
| jsonOf | 30547 | 1 | — | 0480-tools-1.js |
| techApi | 30548 | 23 | — | 0480-tools-1.js |
| openTech | 30571 | 3 | — | 0480-tools-1.js |
| addToolLine | 30576 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30587 | 1 | — | 0480-tools-1.js |
| itKindOf | 30592 | 15 | — | 0480-tools-1.js |
| itWork | 30607 | 4 | — | 0480-tools-1.js |
| itPreview | 30612 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30621 | 6 | — | 0480-tools-1.js |
| updateItBand | 30630 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30646 | 3 | — | 0480-tools-1.js |
| useTool | 30649 | 11 | — | 0480-tools-1.js |
| toolRow | 30660 | 5 | — | 0480-tools-1.js |
| openTools | 30665 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30708 | 2 | — | 0480-tools-1.js |
| PV | 30711 | 23 | — | 0480-tools-1.js |
| PHYS | 30736 | 144 | — | 0480-tools-1.js |
| sigDigits | 30881 | 8 | — | 0480-tools-1.js |
| sigRound | 30891 | 13 | — | 0480-tools-1.js |
| unitShow | 30905 | 1 | — | 0480-tools-1.js |
| supNum | 30906 | 1 | — | 0480-tools-1.js |
| unitDim | 30909 | 8 | — | 0480-tools-1.js |
| physValue | 30919 | 11 | — | 0480-tools-1.js |
| physParse | 30931 | 6 | — | 0480-tools-1.js |
| physSolve | 30938 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30978 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31175 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31176 | 1 | — | 0480-tools-1.js |
| prRng | 31179 | 5 | — | 0480-tools-1.js |
| prGcd | 31184 | 1 | — | 0480-tools-1.js |
| prQ | 31185 | 1 | — | 0480-tools-1.js |
| prQtext | 31186 | 1 | — | 0480-tools-1.js |
| prPoly | 31189 | 9 | — | 0480-tools-1.js |
| prMake | 31199 | 75 | — | 0480-tools-1.js |
| prSteps | 31275 | 1 | — | 0480-tools-1.js |
| prAsk | 31276 | 6 | — | 0480-tools-1.js |
| prAnswer | 31283 | 8 | — | 0480-tools-1.js |
| prParts | 31292 | 7 | — | 0480-tools-1.js |
| prJudge | 31300 | 23 | — | 0480-tools-1.js |
| prHint | 31324 | 11 | — | 0480-tools-1.js |
| prRedo | 31335 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31336 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31337 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31341 | 2 | — | 0480-tools-1.js |
| prIsIT | 31343 | 1 | — | 0480-tools-1.js |
| prSub | 31344 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31345 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31346 | 76 | — | 0480-tools-1.js |
| prAskIT | 31422 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31448 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31460 | 18 | — | 0480-tools-1.js |
| prHintIT | 31479 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31507 | 32 | — | 0480-tools-1.js |
| itGoName | 31655 | 6 | — | 0490-tools-2.js |
| itGo | 31661 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31666 | 23 | — | 0490-tools-2.js |
| openITIndex | 31689 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31703 | 13 | — | 0490-tools-2.js |
| prPrint | 31716 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31726 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31836 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31920 | 1 | — | 0490-tools-2.js |
| cardOf | 31929 | 1 | — | 0490-tools-2.js |
| levelName | 31930 | 1 | — | 0490-tools-2.js |
| openLearn | 31931 | 30 | — | 0490-tools-2.js |
| cardGraph | 31962 | 34 | — | 0490-tools-2.js |
| cardExample | 31999 | 18 | — | 0490-tools-2.js |
| cardSection | 32017 | 1 | — | 0490-tools-2.js |
| symLearned | 32034 | 1 | — | 0490-tools-2.js |
| symDictInto | 32035 | 26 | — | 0490-tools-2.js |
| symExample | 32063 | 5 | — | 0490-tools-2.js |
| symSlider | 32069 | 25 | — | 0490-tools-2.js |
| openSymCard | 32095 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32122 | 33 | — | 0490-tools-2.js |
| openCard | 32156 | 34 | — | 0490-tools-2.js |
| autoArgs | 32191 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32201 | 27 | — | 0490-tools-2.js |
| keyWhere | 32232 | 8 | — | 0490-tools-2.js |
| howShown | 32240 | 1 | — | 0490-tools-2.js |
| howGo | 32241 | 1 | — | 0490-tools-2.js |
| howRow | 32242 | 9 | — | 0490-tools-2.js |
| cardForLine | 32252 | 24 | — | 0490-tools-2.js |
| cardKeys | 32277 | 1 | — | 0490-tools-2.js |
| cardHow | 32282 | 7 | — | 0490-tools-2.js |
| lsE | 32290 | 1 | — | 0490-tools-2.js |
| lsS | 32291 | 1 | — | 0490-tools-2.js |
| lessonFill | 32302 | 10 | — | 0490-tools-2.js |
| prHow | 32313 | 1 | — | 0490-tools-2.js |
| unitSheet | 32316 | 10 | — | 0490-tools-2.js |
| newestLine | 32329 | 1 | — | 0490-tools-2.js |
| openToolId | 32330 | 1 | — | 0490-tools-2.js |
| open3dTry | 32331 | 7 | — | 0490-tools-2.js |
| needLine | 32338 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32339 | 36 | — | 0490-tools-2.js |
| openAppCard | 32375 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32394 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32399 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32407 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32419 | 8 | — | 0500-lists.js |
| openLists | 32427 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32437 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32490 | 2 | — | 0510-result-actions.js |
| copyActs | 32492 | 1 | — | 0510-result-actions.js |
| valueSheet | 32493 | 6 | — | 0510-result-actions.js |
| resultSheet | 32501 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32515 | 7 | — | 0510-result-actions.js |
| keepResult | 32527 | 43 | histPinned | 0510-result-actions.js |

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
| proPrompt | 33117 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33154 | 5 | — | 0540-pro.js |
| openTerms | 33162 | 1 | — | 0540-pro.js |
| cautionLine | 33168 | 4 | — | 0540-pro.js |
| joinSentences | 33173 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33178 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33190 | 1 | — | 0540-pro.js |
| PRO_LINE | 33192 | 24 | — | 0540-pro.js |
| PRO_INFO | 33217 | 32 | — | 0540-pro.js |
| proFeatures | 33253 | 7 | — | 0540-pro.js |
| proIco | 33283 | 6 | — | 0540-pro.js |
| freeFeatures | 33290 | 6 | — | 0540-pro.js |
| openPro | 33296 | 7 | — | 0540-pro.js |
| proStrip | 33307 | 18 | — | 0540-pro.js |
| fillPro | 33325 | 78 | — | 0540-pro.js |
| buyPro | 33403 | 4 | — | 0540-pro.js |
| restorePro | 33407 | 5 | — | 0540-pro.js |
| proChanged | 33413 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33429 | 30 | — | 0550-export.js |
| plainNumber | 33460 | 5 | — | 0550-export.js |
| clearHistImport | 33473 | 4 | histImport | 0550-export.js |
| importHistory | 33477 | 6 | histImport | 0550-export.js |
| fitFormOk | 33497 | 1 | — | 0550-export.js |
| histArith | 33498 | 16 | — | 0550-export.js |
| histValueOk | 33514 | 1 | — | 0550-export.js |
| histDec | 33522 | 1 | — | 0550-export.js |
| histKindCell | 33528 | 1 | — | 0550-export.js |
| histSolFits | 33534 | 7 | — | 0550-export.js |
| histValueFits | 33544 | 14 | — | 0550-export.js |
| histToolFromFile | 33562 | 15 | — | 0550-export.js |
| histKeyExpr | 33578 | 1 | — | 0550-export.js |
| histFromComma | 33580 | 7 | — | 0550-export.js |
| histFromFile | 33591 | 6 | — | 0550-export.js |
| histExprFromFile | 33600 | 4 | — | 0550-export.js |
| histMinute | 33606 | 1 | — | 0550-export.js |
| histFileSame | 33619 | 21 | — | 0550-export.js |
| histAnswerKey | 33643 | 6 | — | 0550-export.js |
| histSameLine | 33649 | 7 | — | 0550-export.js |
| renumberRead | 33660 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33673 | 6 | — | 0550-export.js |
| parseHistoryFile | 33680 | 66 | — | 0550-export.js |
| histCsvKey | 33753 | 1 | — | 0550-export.js |
| readHistoryFile | 33762 | 66 | histPinned | 0550-export.js |
| historyFileText | 33832 | 1 | — | 0550-export.js |
| exportHistory | 33835 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33866 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33871 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33879 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33889 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33895 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33904 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33922 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33952 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33975 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33982 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34017 | 7 | — | 0570-back-pause.js |
| resetKeys | 34028 | 20 | — | 0570-back-pause.js |
| resetSheet | 34048 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34073 | 12 | — | 0570-back-pause.js |
| undoReady | 34087 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34091 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34093 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34096 | 7 | — | 0570-back-pause.js |
| resetAll | 34103 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34133 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34139 | 10 | — | 0570-back-pause.js |
| resetUndo | 34149 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34209 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34218 | 9 | — | 0570-back-pause.js |
| plainObj | 34227 | 1 | — | 0570-back-pause.js |
| nameOk | 34229 | 1 | — | 0570-back-pause.js |
| textOk | 34230 | 1 | — | 0570-back-pause.js |
| defVarOk | 34231 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34232 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34235 | 2 | — | 0570-back-pause.js |
| backupValue | 34238 | 50 | — | 0570-back-pause.js |
| backupCheck | 34291 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34340 | 4 | — | 0570-back-pause.js |
| utf8Size | 34365 | 10 | — | 0570-back-pause.js |
| megabytes | 34375 | 1 | — | 0570-back-pause.js |
| groupedInt | 34376 | 1 | — | 0570-back-pause.js |
| backupOver | 34378 | 35 | — | 0570-back-pause.js |
| backupData | 34414 | 23 | — | 0570-back-pause.js |
| backupExport | 34437 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34474 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34488 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34506 | 13 | — | 0570-back-pause.js |
| backupArrived | 34520 | 7 | — | 0570-back-pause.js |
| backupSheet | 34528 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34558 | 12 | — | 0570-back-pause.js |
| backupApply | 34570 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34618 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34619 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34652 | 3 | — | 0580-boot.js |
| activeSkin | 34655 | 1 | — | 0580-boot.js |
| skinFace | 34657 | 6 | — | 0580-boot.js |
| openSettingAt | 34664 | 8 | — | 0580-boot.js |
| openThemes | 34673 | 5 | — | 0580-boot.js |
| closeSkinTip | 34683 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34684 | 21 | skinTip | 0580-boot.js |
| tellBars | 34708 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34718 | 7 | — | 0580-boot.js |
| addKeyHint | 34726 | 4 | — | 0580-boot.js |
| syncKeyHints | 34730 | 6 | — | 0580-boot.js |
| fitKeyHints | 34738 | 13 | — | 0580-boot.js |
| applyTheme | 34752 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34783 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34807 | 20 | — | 0580-boot.js |
| chooseLanguage | 34830 | 5 | — | 0580-boot.js |
| langAutoLabel | 34836 | 5 | — | 0580-boot.js |
| langAutoNote | 34841 | 1 | — | 0580-boot.js |
| setLanguage | 34842 | 25 | — | 0580-boot.js |
| boot | 34891 | 28 | — | 0580-boot.js |
| startupMark | 34924 | 8 | — | 0580-boot.js |
| startEngine | 34932 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
