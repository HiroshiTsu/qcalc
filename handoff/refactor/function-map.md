# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,061、ページの関数の一番上の関数 1,578、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22382 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30147 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29189 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23755 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22126 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5056 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27052 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25176 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15949 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33580 | 202 | settings | 0520-settings.js |
| openPlot | 13118 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21212 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24394 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31856 | 191 | tools | 0480-tools-1.js |
| openWhole | 8669 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18535 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20206 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19297 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16172 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21004 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30884 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28790 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10938 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25483 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31614 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16737 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15694 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15449 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13795 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20678 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11100 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1518 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2508 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27282 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1390 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10402 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1525 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2014 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2249 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25656 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7823 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2473 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25784 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29063 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1522 | 45 | 2 | keepLine, releaseKept |
| histSel | 1498 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1527 | 7 | 2 | liveCell, liveCellOff |
| page | 1809 | 7 | 2 | setPage, settingsChanged |
| sugData | 11978 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35689 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1498 | 4 | 2 | closeNews, showNews |
| memory | 1500 | 4 | 2 | memAdd, memOp |
| fromBand | 1528 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5033 | 3 | 2 | commit, commitWork |
| stopping | 5033 | 3 | 2 | commit, commitWork |
| skinTip | 35754 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1498 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1527 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1598 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 728 | 1 | 2 | openSettings, saveSettings |
| livePending | 1526 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5033 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11440 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11978 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34396 | 1 | 2 | clearHistImport, importHistory |
| S | 696 | 79 | 1 | openSettings |
| NF | 767 | 46 | 1 | applyNumFmt |
| commaMode | 767 | 36 | 1 | applyNumFmt |
| engineReady | 3076 | 11 | 1 | startEngine |
| ansNos | 1407 | 8 | 1 | setAnsNos |
| PRO | 977 | 6 | 1 | proChanged |
| keysFolded | 2058 | 6 | 1 | foldKeys |
| dualKeys | 2014 | 5 | 1 | applyDualKeys |
| histTouching | 1541 | 4 | 1 | histTouchEnd |
| rpnKeys | 1967 | 4 | 1 | buildKeypad |
| digitsSeen | 26497 | 4 | 1 | digitsMark |
| histReveal | 1531 | 3 | 1 | revealHistLine |
| pinch | 1658 | 3 | 1 | bindPinch |
| engineName | 33909 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1526 | 2 | 1 | showPreview |
| progEl | 2186 | 2 | 1 | progBand |
| previewTimer | 3076 | 2 | 1 | exprChanged |
| busyTimer | 5033 | 2 | 1 | commitWork |
| flashTimer | 5327 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 729 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 749 | 4 | — | 0050-number-format.js |
| localeFormat | 756 | 11 | — | 0050-number-format.js |
| groupLike | 774 | 14 | — | 0050-number-format.js |
| applyNumFmt | 789 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 811 | 13 | — | 0050-number-format.js |
| isDigit | 824 | 1 | — | 0050-number-format.js |
| ungroupDots | 830 | 4 | — | 0050-number-format.js |
| toInternal | 834 | 10 | — | 0050-number-format.js |
| toDisplay | 845 | 8 | — | 0050-number-format.js |
| mathSource | 856 | 13 | — | 0050-number-format.js |
| commaMath | 870 | 17 | — | 0050-number-format.js |
| decSign | 888 | 1 | — | 0050-number-format.js |
| digitSpaces | 900 | 21 | — | 0050-number-format.js |
| groupedRun | 924 | 11 | — | 0050-number-format.js |
| formatProblem | 936 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 978 | 8 | — | 0060-pro.js |
| proOffered | 986 | 1 | — | 0060-pro.js |
| hasPro | 987 | 1 | — | 0060-pro.js |
| proGate | 1058 | 6 | — | 0060-pro.js |
| maxPrecision | 1064 | 1 | — | 0060-pro.js |
| try3dLeft | 1074 | 4 | — | 0060-pro.js |
| can3d | 1078 | 1 | — | 0060-pro.js |
| may3d | 1080 | 1 | — | 0060-pro.js |
| open3dOk | 1082 | 6 | — | 0060-pro.js |
| startTry3d | 1088 | 6 | — | 0060-pro.js |
| endTry3d | 1095 | 7 | — | 0060-pro.js |
| showTry3d | 1102 | 1 | — | 0060-pro.js |
| trycadLeft | 1107 | 1 | — | 0060-pro.js |
| trycadMark | 1111 | 1 | — | 0060-pro.js |
| trycadWasOn | 1112 | 1 | — | 0060-pro.js |
| cadOk | 1113 | 12 | — | 0060-pro.js |
| endTrycad | 1125 | 6 | — | 0060-pro.js |
| left3d | 1133 | 6 | — | 0060-pro.js |
| reviewApi | 1163 | 4 | — | 0060-pro.js |
| reviewRec | 1167 | 1 | — | 0060-pro.js |
| installTime | 1175 | 6 | — | 0060-pro.js |
| reviewWhy | 1182 | 22 | — | 0060-pro.js |
| reviewMoment | 1205 | 6 | — | 0060-pro.js |
| askReview | 1211 | 6 | — | 0060-pro.js |
| reviewNote | 1217 | 1 | — | 0060-pro.js |
| noteUse | 1223 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1228 | 9 | — | 0060-pro.js |
| reviewDone | 1238 | 7 | — | 0060-pro.js |
| decimalsOnly | 1252 | 1 | — | 0060-pro.js |
| optsFor | 1253 | 4 | — | 0060-pro.js |
| addNotes | 1260 | 4 | — | 0060-pro.js |
| exactBeside | 1267 | 4 | — | 0060-pro.js |
| plainerForms | 1271 | 16 | — | 0060-pro.js |
| engineOpts | 1287 | 7 | — | 0060-pro.js |
| timeLimit | 1297 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1315 | 14 | — | 0070-history.js |
| histLineCheck | 1355 | 16 | — | 0070-history.js |
| validAnsNo | 1371 | 1 | — | 0070-history.js |
| histNoOf | 1389 | 1 | — | 0070-history.js |
| numberLines | 1392 | 6 | histNo | 0070-history.js |
| ansSkip | 1406 | 1 | — | 0070-history.js |
| setAnsNos | 1415 | 4 | ansNos | 0070-history.js |
| ansOf | 1421 | 13 | — | 0070-history.js |
| ansFollowHistory | 1436 | 12 | — | 0070-history.js |
| ansNowIndex | 1449 | 6 | — | 0070-history.js |
| toAsk | 1470 | 1 | — | 0070-history.js |
| askUses | 1471 | 16 | — | 0070-history.js |
| saveHistoryNow | 1488 | 1 | — | 0070-history.js |
| trimHistory | 1491 | 6 | — | 0070-history.js |
| clip | 1503 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1552 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1558 | 1 | — | 0080-elements-1.js |
| histUser | 1559 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1560 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1586 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1601 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1612 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1634 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1640 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1659 | 1 | — | 0080-elements-1.js |
| pinchApply | 1662 | 9 | — | 0080-elements-1.js |
| freezeLong | 1675 | 9 | — | 0080-elements-1.js |
| thawLong | 1684 | 1 | — | 0080-elements-1.js |
| bindPinch | 1685 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1795 | 1 | — | 0080-elements-1.js |
| makeKey | 1834 | 44 | — | 0080-elements-1.js |
| bindPress | 1881 | 26 | — | 0080-elements-1.js |
| openVarPop | 1910 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1924 | 1 | — | 0080-elements-1.js |
| symPage | 1928 | 22 | — | 0080-elements-1.js |
| symFields | 1951 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1968 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2016 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2039 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2040 | 12 | — | 0080-elements-1.js |
| foldKeys | 2059 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2075 | 35 | — | 0080-elements-1.js |
| setPage | 2110 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2123 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2136 | 9 | — | 0080-elements-1.js |
| progOn | 2156 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2157 | 4 | — | 0080-elements-1.js |
| progType | 2162 | 7 | — | 0080-elements-1.js |
| progInt | 2170 | 5 | — | 0080-elements-1.js |
| progParts | 2175 | 11 | — | 0080-elements-1.js |
| progBand | 2187 | 10 | progEl | 0080-elements-1.js |
| progSave | 2197 | 1 | — | 0080-elements-1.js |
| rpnClean | 2213 | 9 | — | 0080-elements-1.js |
| rpnItem | 2223 | 8 | — | 0080-elements-1.js |
| rpnLine | 2232 | 1 | — | 0080-elements-1.js |
| rpnFill | 2234 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2241 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2248 | 1 | — | 0080-elements-1.js |
| rpnSave | 2250 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2251 | 1 | — | 0080-elements-1.js |
| rpnKey | 2255 | 7 | — | 0080-elements-1.js |
| rpnArg | 2265 | 14 | — | 0080-elements-1.js |
| rpnWork | 2282 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2292 | 1 | — | 0080-elements-1.js |
| rpnTake | 2293 | 15 | — | 0080-elements-1.js |
| rpnOp | 2308 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2333 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2344 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2355 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2361 | 7 | — | 0080-elements-1.js |
| rpnShown | 2372 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2385 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2416 | 6 | — | 0080-elements-1.js |
| progRefresh | 2423 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2428 | 37 | — | 0080-elements-1.js |
| offerUndo | 2474 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2479 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2497 | 8 | — | 0080-elements-1.js |
| tgt | 2509 | 1 | — | 0080-elements-1.js |
| targetChanged | 2510 | 1 | — | 0080-elements-1.js |
| boxSelected | 2512 | 1 | — | 0080-elements-1.js |
| insert | 2513 | 32 | — | 0080-elements-1.js |
| naturalKey | 2550 | 17 | — | 0080-elements-1.js |
| naturalMove | 2569 | 11 | — | 0080-elements-1.js |
| mlOn | 2587 | 1 | — | 0080-elements-1.js |
| mlLoad | 2588 | 10 | — | 0080-elements-1.js |
| mlSetup | 2599 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2628 | 1 | — | 0080-elements-1.js |
| mlFromField | 2631 | 12 | — | 0080-elements-1.js |
| mlChanged | 2644 | 12 | — | 0080-elements-1.js |
| mlTidy | 2659 | 5 | — | 0080-elements-1.js |
| mlWords | 2665 | 5 | — | 0080-elements-1.js |
| mlTeX | 2675 | 15 | — | 0080-elements-1.js |
| mlInsert | 2691 | 11 | — | 0080-elements-1.js |
| mlAction | 2703 | 9 | — | 0080-elements-1.js |
| action | 2712 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2802 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2920 | 14 | — | 0080-elements-1.js |
| autosize | 2934 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2956 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2963 | 15 | — | 0080-elements-1.js |
| revealX | 2978 | 15 | — | 0080-elements-1.js |
| focusExpr | 2993 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3011 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3043 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3059 | 7 | — | 0090-elements-2.js |
| normalizeField | 3066 | 7 | — | 0090-elements-2.js |
| noteField | 3083 | 9 | — | 0090-elements-2.js |
| stepField | 3092 | 13 | — | 0090-elements-2.js |
| syncTyping | 3107 | 1 | — | 0090-elements-2.js |
| exprChanged | 3108 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3129 | 1 | — | 0090-elements-2.js |
| updateMathView | 3133 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3163 | 8 | — | 0090-elements-2.js |
| mathMarks | 3174 | 9 | — | 0090-elements-2.js |
| naturalSource | 3186 | 8 | — | 0090-elements-2.js |
| revealAt | 3194 | 10 | — | 0090-elements-2.js |
| revealIn | 3205 | 5 | — | 0090-elements-2.js |
| inputNotes | 3242 | 80 | — | 0090-elements-2.js |
| withNotes | 3323 | 10 | — | 0090-elements-2.js |
| previewFor | 3335 | 25 | — | 0090-elements-2.js |
| runPreview | 3360 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3397 | 16 | — | 0090-elements-2.js |
| shownText | 3414 | 6 | — | 0090-elements-2.js |
| displayResult | 3420 | 6 | — | 0090-elements-2.js |
| copyResultText | 3428 | 5 | — | 0090-elements-2.js |
| latexOf | 3436 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3470 | 20 | — | 0090-elements-2.js |
| ungroupText | 3492 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3498 | 4 | — | 0090-elements-2.js |
| resultText | 3502 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3513 | 40 | — | 0090-elements-2.js |
| supText | 3566 | 1 | — | 0090-elements-2.js |
| topApprox | 3568 | 13 | — | 0090-elements-2.js |
| resultLines | 3582 | 7 | — | 0090-elements-2.js |
| hasUnits | 3590 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3595 | 7 | — | 0090-elements-2.js |
| numberNodes | 3605 | 41 | — | 0090-elements-2.js |
| plainInto | 3647 | 13 | — | 0090-elements-2.js |
| groupText | 3666 | 14 | — | 0090-elements-2.js |
| mathWords | 3684 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3748 | 8 | — | 0090-elements-2.js |
| mjLoad | 3762 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3782 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3819 | 7 | — | 0090-elements-2.js |
| showResult | 3826 | 20 | — | 0090-elements-2.js |
| fitLines | 3848 | 27 | — | 0090-elements-2.js |
| mathResult | 3881 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4021 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4022 | 6 | — | 0090-elements-2.js |
| endsOpen | 4029 | 1 | — | 0090-elements-2.js |
| localMessage | 4030 | 13 | — | 0090-elements-2.js |
| sayable | 4051 | 1 | — | 0090-elements-2.js |
| POLE | 4052 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4053 | 1 | — | 0090-elements-2.js |
| typedCall | 4055 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4066 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4079 | 1 | — | 0100-giac-1.js |
| casKind | 4080 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4099 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4111 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4121 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4131 | 10 | — | 0100-giac-1.js |
| casHint | 4142 | 13 | — | 0100-giac-1.js |
| casLoad | 4158 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4162 | 9 | — | 0100-giac-1.js |
| casFailText | 4173 | 1 | — | 0100-giac-1.js |
| casPlain | 4180 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4181 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4186 | 6 | — | 0100-giac-1.js |
| casSame | 4194 | 5 | — | 0100-giac-1.js |
| casNum | 4215 | 6 | — | 0100-giac-1.js |
| casClose | 4223 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4228 | 1 | — | 0100-giac-1.js |
| listOf | 4229 | 1 | — | 0100-giac-1.js |
| casCheck | 4230 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4338 | 5 | — | 0100-giac-1.js |
| casDefinite | 4348 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4400 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4432 | 23 | — | 0100-giac-1.js |
| topSplit | 4456 | 9 | — | 0100-giac-1.js |
| casAngled | 4471 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4477 | 12 | — | 0100-giac-1.js |
| casTry | 4489 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4624 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4643 | 65 | — | 0100-giac-1.js |
| topArgs | 4709 | 10 | — | 0100-giac-1.js |
| engineForm | 4723 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4724 | 77 | — | 0100-giac-1.js |
| exactAgain | 4812 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4823 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4860 | 15 | — | 0100-giac-1.js |
| quantityName | 4875 | 1 | — | 0100-giac-1.js |
| dimText | 4877 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4889 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4894 | 25 | — | 0100-giac-1.js |
| showPreview | 4927 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4939 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4940 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4941 | 36 | — | 0100-giac-1.js |
| inchHint | 4980 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4991 | 1 | — | 0100-giac-1.js |
| symbolNote | 4994 | 20 | — | 0100-giac-1.js |
| inchNote | 5014 | 11 | — | 0100-giac-1.js |
| cutMessage | 5026 | 6 | — | 0100-giac-1.js |
| commit | 5044 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5056 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5321 | 1 | — | 0100-giac-1.js |
| keptStale | 5322 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5324 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5328 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5335 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5379 | 19 | — | 0100-giac-1.js |
| releaseKept | 5400 | 31 | kept | 0100-giac-1.js |
| keptCut | 5436 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5484 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5507 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5517 | 16 | — | 0100-giac-1.js |
| definitionMade | 5533 | 27 | — | 0100-giac-1.js |
| setInput | 5560 | 8 | — | 0100-giac-1.js |
| hasAns | 5574 | 1 | — | 0110-giac-2.js |
| ansResolved | 5575 | 13 | — | 0110-giac-2.js |
| ansAgain | 5593 | 22 | ansLater | 0110-giac-2.js |
| announce | 5638 | 7 | — | 0110-giac-2.js |
| formBoxes | 5671 | 1 | — | 0110-giac-2.js |
| cfRow | 5673 | 1 | — | 0110-giac-2.js |
| cfCol | 5674 | 1 | — | 0110-giac-2.js |
| cfOp | 5675 | 1 | — | 0110-giac-2.js |
| cfBig | 5676 | 1 | — | 0110-giac-2.js |
| cfT | 5677 | 1 | — | 0110-giac-2.js |
| cfLbl | 5678 | 1 | — | 0110-giac-2.js |
| textWidth | 5778 | 1 | — | 0110-giac-2.js |
| cfTeX | 5780 | 1 | — | 0110-giac-2.js |
| renderTeX | 5781 | 4 | — | 0110-giac-2.js |
| scanBox | 5789 | 11 | — | 0110-giac-2.js |
| boxText | 5801 | 5 | — | 0110-giac-2.js |
| isName | 5806 | 1 | — | 0110-giac-2.js |
| asUnknown | 5809 | 5 | — | 0110-giac-2.js |
| formUnknown | 5817 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5819 | 9 | — | 0110-giac-2.js |
| formVar | 5829 | 5 | — | 0110-giac-2.js |
| formValue | 5834 | 10 | — | 0110-giac-2.js |
| eqNames | 5845 | 4 | — | 0110-giac-2.js |
| countEq | 5849 | 1 | — | 0110-giac-2.js |
| formProblems | 5851 | 36 | — | 0110-giac-2.js |
| formMissing | 5888 | 9 | — | 0110-giac-2.js |
| openForm | 5898 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6019 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6081 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6105 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6155 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6159 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6194 | 7 | — | 0110-giac-2.js |
| showCellPos | 6201 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6206 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6234 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6244 | 1 | — | 0110-giac-2.js |
| buildEquations | 6245 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6279 | 2 | — | 0110-giac-2.js |
| removeEquation | 6281 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6292 | 6 | — | 0110-giac-2.js |
| eqSide | 6299 | 5 | — | 0110-giac-2.js |
| solveExpr | 6304 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6318 | 4 | — | 0110-giac-2.js |
| closeForm | 6322 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6334 | 4 | — | 0110-giac-2.js |
| focusBox | 6341 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6350 | 11 | — | 0110-giac-2.js |
| formEnter | 6364 | 17 | — | 0110-giac-2.js |
| formChanged | 6381 | 63 | — | 0110-giac-2.js |
| revealResult | 6448 | 14 | — | 0110-giac-2.js |
| formInsert | 6463 | 17 | — | 0110-giac-2.js |
| formCalculate | 6480 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6513 | 8 | — | 0110-giac-2.js |
| formRestore | 6521 | 8 | — | 0110-giac-2.js |
| formRemember | 6530 | 19 | — | 0110-giac-2.js |
| keepDraft | 6552 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6557 | 5 | — | 0110-giac-2.js |
| formStep | 6563 | 14 | — | 0110-giac-2.js |
| formClear | 6577 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6588 | 23 | — | 0110-giac-2.js |
| matrixCells | 6612 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6622 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6635 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6652 | 11 | — | 0110-giac-2.js |
| pasteValue | 6665 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6673 | 10 | — | 0110-giac-2.js |
| pastedValues | 6684 | 12 | — | 0110-giac-2.js |
| pasteText | 6698 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6704 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6771 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6780 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6809 | 27 | — | 0110-giac-2.js |
| parseBlock | 6836 | 17 | — | 0110-giac-2.js |
| formPaste | 6853 | 42 | — | 0110-giac-2.js |
| splitTop | 6897 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6908 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6951 | 8 | — | 0110-giac-2.js |
| hasX | 6965 | 1 | — | 0110-giac-2.js |
| hasVar | 6966 | 1 | — | 0110-giac-2.js |
| r6 | 6967 | 1 | — | 0110-giac-2.js |
| eqVars | 6968 | 4 | — | 0110-giac-2.js |
| formGraphable | 6972 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6992 | 11 | — | 0110-giac-2.js |
| around | 7003 | 1 | — | 0110-giac-2.js |
| pairText | 7004 | 1 | — | 0110-giac-2.js |
| formGraph | 7005 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7089 | 11 | — | 0120-giac-3.js |
| plotSystem | 7101 | 15 | — | 0120-giac-3.js |
| matrixRows | 7127 | 15 | — | 0120-giac-3.js |
| graphRoute | 7142 | 32 | — | 0120-giac-3.js |
| graphOf | 7174 | 23 | — | 0120-giac-3.js |
| graphLabel | 7198 | 2 | — | 0120-giac-3.js |
| plottable | 7205 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7214 | 1 | — | 0120-giac-3.js |
| beforeClose | 7216 | 4 | — | 0120-giac-3.js |
| selectBox | 7222 | 17 | — | 0120-giac-3.js |
| firstPart | 7241 | 5 | — | 0120-giac-3.js |
| referenceParts | 7259 | 1 | — | 0120-giac-3.js |
| referenceText | 7260 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7261 | 1 | — | 0120-giac-3.js |
| lineRefs | 7263 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7264 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7286 | 16 | — | 0120-giac-3.js |
| rowValue | 7307 | 7 | — | 0120-giac-3.js |
| insertText | 7317 | 7 | — | 0120-giac-3.js |
| wrapValue | 7324 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7338 | 7 | — | 0120-giac-3.js |
| roundHowText | 7346 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7352 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7377 | 4 | — | 0120-giac-3.js |
| halfUlp | 7382 | 5 | — | 0120-giac-3.js |
| keptValue | 7394 | 7 | — | 0120-giac-3.js |
| applyUnc | 7403 | 10 | — | 0120-giac-3.js |
| settlePM | 7417 | 1 | — | 0120-giac-3.js |
| settleUnc | 7422 | 21 | — | 0120-giac-3.js |
| pmRight | 7461 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7462 | 1 | — | 0120-giac-3.js |
| lossKind | 7463 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7478 | 1 | — | 0120-giac-3.js |
| lossFound | 7481 | 17 | — | 0120-giac-3.js |
| settleLoss | 7500 | 31 | — | 0120-giac-3.js |
| lossPreview | 7533 | 6 | — | 0120-giac-3.js |
| decParts | 7541 | 6 | — | 0120-giac-3.js |
| sigDigits | 7548 | 1 | — | 0120-giac-3.js |
| roundSig | 7550 | 12 | — | 0120-giac-3.js |
| decAgree | 7563 | 7 | — | 0120-giac-3.js |
| curPrecision | 7571 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7575 | 1 | — | 0120-giac-3.js |
| ansBack | 7591 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7610 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7613 | 1 | — | 0120-giac-3.js |
| bigTried | 7614 | 1 | — | 0120-giac-3.js |
| hpGet | 7615 | 1 | — | 0120-giac-3.js |
| selUnc | 7619 | 5 | — | 0120-giac-3.js |
| lineUsable | 7625 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7627 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7631 | 5 | — | 0120-giac-3.js |
| refApprox | 7637 | 10 | — | 0120-giac-3.js |
| refineRefs | 7651 | 30 | — | 0120-giac-3.js |
| lineAgain | 7686 | 1 | — | 0120-giac-3.js |
| bigExact | 7687 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7729 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7741 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7747 | 4 | — | 0120-giac-3.js |
| insertResult | 7752 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7790 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7799 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7801 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7807 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7808 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7816 | 1 | — | 0120-giac-3.js |
| renderHistory | 7824 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7863 | 4 | — | 0120-giac-3.js |
| drawOlder | 7867 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7882 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7886 | 12 | — | 0120-giac-3.js |
| historyItem | 7899 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7962 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7988 | 16 | — | 0120-giac-3.js |
| oneItems | 8009 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8010 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8011 | 11 | — | 0120-giac-3.js |
| oneLines | 8022 | 14 | — | 0120-giac-3.js |
| edgeFade | 8038 | 6 | — | 0120-giac-3.js |
| fadeSel | 8048 | 1 | — | 0120-giac-3.js |
| fadesIn | 8049 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8062 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8071 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8097 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8148 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8149 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8157 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8191 | 89 | — | 0120-giac-3.js |
| functionOfX | 8283 | 8 | — | 0120-giac-3.js |
| outerParens | 8292 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8311 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8370 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8380 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8390 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8403 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8407 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8419 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8430 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8433 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8453 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8459 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8460 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8467 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8494 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8514 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8627 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8669 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8858 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8923 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8955 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8975 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10087 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10099 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10122 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10125 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10129 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10147 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10159 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10170 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10232 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10271 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10386 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10428 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10435 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10436 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10449 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10450 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10451 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10457 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10483 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10491 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10557 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10599 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10608 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10617 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10626 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10636 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10650 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10666 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10671 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10683 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10684 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10685 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10687 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10690 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10697 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10709 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10710 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10712 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10721 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10724 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10735 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10736 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10753 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10768 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10769 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10771 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10818 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10836 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10844 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10865 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10866 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10877 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10890 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10924 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10938 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11092 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11101 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11119 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11128 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11149 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11155 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11176 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11182 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11192 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11207 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11239 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11244 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11283 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11302 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11346 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11413 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11421 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11441 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11446 | 14 | — | 0160-examples.js |
| runStarter | 11460 | 6 | nextOpts | 0160-examples.js |
| useExample | 11608 | 5 | — | 0160-examples.js |
| openExamples | 11613 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11647 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11682 | 7 | — | 0170-catalogs.js |
| catName | 11726 | 1 | — | 0170-catalogs.js |
| openCatalog | 11845 | 73 | — | 0170-catalogs.js |
| catalogRow | 11918 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11951 | 11 | — | 0170-catalogs.js |
| useItem | 11962 | 5 | — | 0170-catalogs.js |
| unitText | 12004 | 5 | — | 0170-catalogs.js |
| loadSugData | 12009 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12016 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12044 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12060 | 15 | — | 0170-catalogs.js |
| unitsIn | 12077 | 14 | — | 0170-catalogs.js |
| unitNote | 12091 | 1 | — | 0170-catalogs.js |
| conversionChips | 12093 | 13 | — | 0170-catalogs.js |
| nameChips | 12108 | 40 | — | 0170-catalogs.js |
| unitCategory | 12149 | 4 | — | 0170-catalogs.js |
| showSuggest | 12153 | 11 | — | 0170-catalogs.js |
| applySuggest | 12165 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12186 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12226 | 62 | — | 0170-catalogs.js |
| argContext | 12293 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12311 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12346 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12374 | 1 | — | 0180-plot.js |
| topParts | 12376 | 12 | — | 0180-plot.js |
| topEquals | 12389 | 9 | — | 0180-plot.js |
| lineItems | 12401 | 28 | — | 0180-plot.js |
| equal2dKey | 12433 | 1 | — | 0180-plot.js |
| equal2dFor | 12434 | 9 | — | 0180-plot.js |
| plotItems | 12443 | 7 | — | 0180-plot.js |
| itemDefines | 12453 | 1 | — | 0180-plot.js |
| boxKind | 12467 | 1 | — | 0180-plot.js |
| tRange | 12469 | 1 | — | 0180-plot.js |
| sampleCurve | 12471 | 27 | — | 0180-plot.js |
| marchCells | 12500 | 48 | — | 0180-plot.js |
| gridAxis | 12548 | 1 | — | 0180-plot.js |
| computeImplicit | 12550 | 50 | — | 0180-plot.js |
| implicitWindow | 12601 | 8 | — | 0180-plot.js |
| shownExpr | 12612 | 1 | — | 0180-plot.js |
| setItems | 12613 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12653 | 1 | — | 0190-sliders.js |
| sliderLetters | 12655 | 13 | — | 0190-sliders.js |
| withSliders | 12669 | 4 | — | 0190-sliders.js |
| sliderOf | 12676 | 9 | — | 0190-sliders.js |
| sliderSet | 12685 | 5 | — | 0190-sliders.js |
| sliderNum | 12691 | 5 | — | 0190-sliders.js |
| sliderValues | 12696 | 5 | — | 0190-sliders.js |
| sliderShown | 12701 | 1 | — | 0190-sliders.js |
| sliderBox | 12704 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12830 | 22 | — | 0190-sliders.js |
| sliderGif | 12854 | 39 | — | 0190-sliders.js |
| frameWithBand | 12894 | 12 | — | 0190-sliders.js |
| closedCurve | 12908 | 6 | — | 0190-sliders.js |
| selfCrossings | 12920 | 35 | — | 0190-sliders.js |
| crossesItself | 12955 | 38 | — | 0190-sliders.js |
| overlapShare | 12996 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13032 | 1 | — | 0190-sliders.js |
| curveValue | 13033 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13047 | 23 | — | 0190-sliders.js |
| computeCurves | 13070 | 9 | — | 0190-sliders.js |
| curvesBox | 13080 | 8 | — | 0190-sliders.js |
| drawCurves | 13088 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13108 | 10 | — | 0190-sliders.js |
| openPlot | 13118 | 197 | — | 0190-sliders.js |
| openPlotWith | 13323 | 30 | — | 0190-sliders.js |
| askEngine | 13359 | 4 | — | 0190-sliders.js |
| numValue | 13367 | 4 | — | 0190-sliders.js |
| exactText | 13372 | 4 | — | 0190-sliders.js |
| applyPending | 13377 | 45 | — | 0190-sliders.js |
| compute | 13422 | 92 | — | 0190-sliders.js |
| autoView | 13514 | 50 | — | 0190-sliders.js |
| ctlRoom | 13565 | 4 | — | 0190-sliders.js |
| withoutRoom | 13570 | 5 | — | 0190-sliders.js |
| gifRoom | 13576 | 5 | — | 0190-sliders.js |
| niceStep | 13581 | 6 | — | 0190-sliders.js |
| engineNum | 13588 | 3 | — | 0190-sliders.js |
| fmt | 13592 | 7 | — | 0190-sliders.js |
| gridValues | 13601 | 8 | — | 0190-sliders.js |
| viewOk | 13610 | 4 | — | 0190-sliders.js |
| draw | 13614 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13725 | 27 | — | 0190-sliders.js |
| shortValue | 13754 | 10 | — | 0190-sliders.js |
| zoom | 13764 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13795 | 134 | — | 0190-sliders.js |
| showPoint | 13929 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13955 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14004 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14005 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14010 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14026 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14030 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14031 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14046 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14073 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14083 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14104 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14163 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14172 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14183 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14194 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14205 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14229 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14242 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14263 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14277 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14296 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14314 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14316 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14329 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14356 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14358 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14363 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14376 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14384 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14386 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14405 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14428 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14434 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14441 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14460 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14486 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14498 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14511 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14518 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14519 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14521 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14522 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14528 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14545 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14572 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14640 | 56 | — | 0230-area.js |
| syncAreaBox | 14697 | 8 | — | 0230-area.js |
| setAreaOpen | 14707 | 11 | — | 0230-area.js |
| revToggled | 14720 | 11 | — | 0230-area.js |
| revFailed | 14739 | 6 | — | 0230-area.js |
| revLit | 14745 | 1 | — | 0230-area.js |
| revTo3d | 14746 | 25 | — | 0230-area.js |
| revHint | 14773 | 5 | — | 0230-area.js |
| revReady | 14780 | 7 | — | 0230-area.js |
| buildShapes | 14791 | 27 | — | 0230-area.js |
| buildShapes2d | 14818 | 1 | — | 0230-area.js |
| drawShape2d | 14821 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14832 | 19 | — | 0230-area.js |
| areaG | 14851 | 1 | — | 0230-area.js |
| areaTyped | 14855 | 1 | — | 0230-area.js |
| areaPairChanged | 14856 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14923 | 16 | — | 0230-area.js |
| findCrossings | 14941 | 32 | — | 0230-area.js |
| niceNumber | 14975 | 14 | — | 0230-area.js |
| short | 14989 | 1 | — | 0230-area.js |
| numberPart | 14991 | 4 | — | 0230-area.js |
| splitRoots | 14996 | 8 | — | 0230-area.js |
| computeArea | 15007 | 10 | — | 0230-area.js |
| areaKey | 15018 | 4 | — | 0230-area.js |
| showAreaMode | 15022 | 7 | — | 0230-area.js |
| setAreaMode | 15029 | 11 | — | 0230-area.js |
| revealArea | 15041 | 9 | — | 0230-area.js |
| computeAreaOnly | 15051 | 72 | — | 0230-area.js |
| numberPartVec | 15123 | 1 | — | 0230-area.js |
| seriesY | 15126 | 11 | — | 0230-area.js |
| drawArea | 15137 | 88 | — | 0230-area.js |
| fmtK | 15226 | 5 | — | 0230-area.js |
| revState | 15232 | 4 | — | 0230-area.js |
| revUndoable | 15236 | 12 | — | 0230-area.js |
| revRestore | 15248 | 7 | — | 0230-area.js |
| revOpen | 15256 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15275 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15276 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15278 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15283 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15293 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15296 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15309 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15343 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15350 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15358 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15378 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15388 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15392 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15447 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15449 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15587 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15614 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15694 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15838 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15870 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15883 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15899 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15900 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15902 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15914 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15927 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15934 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15938 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15949 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16155 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16172 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16338 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16356 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16359 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16383 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16403 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16410 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16435 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16448 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16514 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16628 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16663 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16676 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16706 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16728 | 1 | — | 0260-volume.js |
| shapeTo3d | 16730 | 7 | — | 0260-volume.js |
| buildVolume3d | 16737 | 143 | — | 0260-volume.js |
| volumeAuto | 16882 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16894 | 6 | — | 0260-volume.js |
| drawSphere | 16902 | 25 | — | 0260-volume.js |
| clearVolume | 16928 | 8 | — | 0260-volume.js |
| setVolumeShade | 16938 | 15 | — | 0260-volume.js |
| solidNow | 16961 | 7 | — | 0260-volume.js |
| showSolidValues | 16968 | 17 | — | 0260-volume.js |
| solidRefresh | 16986 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16991 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16998 | 30 | — | 0260-volume.js |
| volumeSetup | 17029 | 10 | — | 0260-volume.js |
| realRegion | 17049 | 9 | — | 0260-volume.js |
| findRealRegion | 17058 | 58 | — | 0260-volume.js |
| signChanges | 17117 | 9 | — | 0260-volume.js |
| polar | 17126 | 1 | — | 0260-volume.js |
| regionExpr | 17129 | 6 | — | 0260-volume.js |
| regionNumeric | 17137 | 10 | — | 0260-volume.js |
| regionDigits | 17148 | 1 | — | 0260-volume.js |
| regionExact | 17154 | 1 | — | 0260-volume.js |
| regionIntegral | 17157 | 9 | — | 0260-volume.js |
| aboutValue | 17167 | 1 | — | 0260-volume.js |
| computeVolume | 17170 | 32 | — | 0260-volume.js |
| encOffer | 17205 | 9 | — | 0260-volume.js |
| computeSurface | 17216 | 64 | — | 0260-volume.js |
| encD | 17303 | 1 | — | 0260-volume.js |
| encGrid | 17305 | 5 | — | 0260-volume.js |
| encParts | 17311 | 22 | — | 0260-volume.js |
| encEdge | 17335 | 14 | — | 0260-volume.js |
| nearSimples | 17350 | 12 | — | 0260-volume.js |
| nearSimple | 17362 | 1 | — | 0260-volume.js |
| shiftSq | 17364 | 1 | — | 0260-volume.js |
| encValues | 17366 | 1 | — | 0260-volume.js |
| encRound | 17368 | 39 | — | 0260-volume.js |
| encRect | 17409 | 33 | — | 0260-volume.js |
| encSum | 17444 | 28 | — | 0260-volume.js |
| encNumeric | 17474 | 6 | — | 0260-volume.js |
| encText | 17481 | 12 | — | 0260-volume.js |
| encExpr | 17495 | 13 | — | 0260-volume.js |
| encIntegral | 17510 | 20 | — | 0260-volume.js |
| encRegion | 17533 | 34 | — | 0260-volume.js |
| computeEnclosed | 17568 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17658 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17659 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17673 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17690 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17692 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17791 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17863 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17880 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17880 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17882 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17889 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17904 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17912 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17918 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17952 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17962 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17974 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18058 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18064 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18082 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18155 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18157 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18166 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18191 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18222 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18288 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18308 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18321 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18332 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18333 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18339 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18389 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18390 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18396 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18420 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18429 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18460 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18467 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18470 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18477 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18495 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18499 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18522 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18529 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18534 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18535 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18715 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18728 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18778 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18786 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18802 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18836 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18854 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18855 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18862 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18868 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18880 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18885 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18900 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18919 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18940 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18990 | 10 | — | 0290-3d-plot-1.js |
| labText | 19001 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19004 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19005 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19016 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19031 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19036 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19055 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19070 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19099 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19101 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19103 | 1 | — | 0290-3d-plot-1.js |
| digits | 19105 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19115 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19119 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19126 | 29 | — | 0290-3d-plot-1.js |
| digText | 19156 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19165 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19167 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19169 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19173 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19185 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19265 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19274 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19290 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19297 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19466 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19493 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19522 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19543 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19555 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19568 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19581 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19641 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19644 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19673 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19751 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19782 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19824 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19870 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19877 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19883 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19892 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19897 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19903 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19904 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19905 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19909 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19910 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19911 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19919 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19971 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19995 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20052 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20082 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20113 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20137 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20144 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20199 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20206 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20417 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20436 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20479 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20482 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20483 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20485 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20489 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20495 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20610 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20658 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20678 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20813 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20826 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20883 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21004 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21169 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21212 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21412 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21433 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21435 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21446 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21465 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21496 | 1 | — | 0310-3d-plot-3.js |
| pp | 21498 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21501 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21508 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21518 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21525 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21563 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21603 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21611 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21618 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21648 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21650 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21657 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21674 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21688 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21763 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21878 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21948 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21977 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22030 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22055 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22114 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22126 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22378 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22382 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23165 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23178 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23199 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23230 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23450 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23451 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23453 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23462 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23463 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23465 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23468 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23469 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23475 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23486 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23487 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23500 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23533 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23545 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23565 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23588 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23612 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23633 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23648 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23668 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23693 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23703 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23726 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23755 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24279 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24285 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24287 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24306 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24364 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24368 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24374 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24382 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24394 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24596 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24599 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24602 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24603 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24604 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24630 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24637 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24649 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24658 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24678 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24701 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24707 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24711 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24730 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24768 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24812 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24846 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24848 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24849 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24855 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24857 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24869 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24882 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24894 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24905 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24924 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24937 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24959 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24966 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24978 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24983 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25028 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25056 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25071 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25108 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25176 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25387 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25412 | 14 | — | 0380-user-definitions.js |
| noteNames | 25427 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25443 | 26 | — | 0380-user-definitions.js |
| renameDef | 25473 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25482 | 1 | — | 0380-user-definitions.js |
| openDefs | 25483 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25630 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25638 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25657 | 9 | — | 0390-exchange-rates.js |
| openRates | 25666 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25700 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25710 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25711 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25720 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25731 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25741 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25785 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25805 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25816 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25829 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25842 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25843 | 28 | — | 0400-history-search-selection.js |
| selKey | 25876 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25877 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25901 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25926 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25934 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25962 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25970 | 12 | — | 0400-history-search-selection.js |
| selMore | 25982 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26055 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26060 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26072 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26073 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26089 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26098 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26123 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26148 | 12 | — | 0410-memory-keys.js |
| showMemory | 26160 | 6 | — | 0410-memory-keys.js |
| memOp | 26172 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26189 | 3 | — | 0410-memory-keys.js |
| memAdd | 26192 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26242 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26259 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26269 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26275 | 5 | — | 0420-what-is-new.js |
| closeNews | 26282 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26283 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26328 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26351 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26352 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26355 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26366 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26368 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26397 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26407 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26412 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26421 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26471 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26473 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26489 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26498 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26507 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26525 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26547 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26565 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26574 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26591 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26594 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26600 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26609 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26619 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26630 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26653 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26674 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26675 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26689 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26695 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26701 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26716 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26820 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26827 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26855 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26861 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26870 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26877 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26886 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26891 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26896 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26897 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26898 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26907 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26912 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26923 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26930 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26954 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26957 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26974 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27005 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27012 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27015 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27018 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27022 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27033 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27052 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27267 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27285 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27287 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27295 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27298 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27307 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27314 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27321 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27349 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27350 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27354 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27366 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27380 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27442 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27475 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27564 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27577 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27610 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27673 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27675 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27711 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27718 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27721 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27724 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27728 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27732 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27740 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27744 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27757 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27763 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27766 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27771 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27832 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27842 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27852 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27955 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28030 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28080 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28153 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28193 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28198 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28204 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28262 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28271 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28299 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28345 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28360 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28364 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28370 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28376 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28422 | 1 | — | 0450-conversion.js |
| fuelFrom | 28423 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28426 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28445 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28447 | 5 | — | 0460-statistics-1.js |
| statNum | 28453 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28468 | 5 | — | 0460-statistics-1.js |
| statVal | 28477 | 4 | — | 0460-statistics-1.js |
| statPlain | 28489 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28500 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28512 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28524 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28537 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28544 | 4 | — | 0460-statistics-1.js |
| statMedian | 28554 | 1 | — | 0460-statistics-1.js |
| statSum | 28558 | 5 | — | 0460-statistics-1.js |
| statOne | 28564 | 17 | — | 0460-statistics-1.js |
| allSame | 28584 | 1 | — | 0460-statistics-1.js |
| statLine | 28587 | 17 | — | 0460-statistics-1.js |
| statR2 | 28606 | 10 | — | 0460-statistics-1.js |
| statModels | 28617 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28736 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28746 | 14 | — | 0460-statistics-1.js |
| slipKey | 28788 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28790 | 155 | — | 0460-statistics-1.js |
| importDecode | 28960 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28977 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28998 | 7 | — | 0460-statistics-1.js |
| importParse | 29006 | 33 | — | 0460-statistics-1.js |
| importFailText | 29039 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29050 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29065 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29140 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29164 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29170 | 2 | — | 0460-statistics-1.js |
| noteWord | 29173 | 1 | — | 0460-statistics-1.js |
| noteUses | 29175 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29189 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29852 | 9 | — | 0460-statistics-1.js |
| DISTS | 29862 | 7 | — | 0460-statistics-1.js |
| distCheck | 29871 | 7 | — | 0460-statistics-1.js |
| distPdf | 29879 | 14 | — | 0460-statistics-1.js |
| distMoments | 29914 | 7 | — | 0470-statistics-2.js |
| distRange | 29921 | 8 | — | 0470-statistics-2.js |
| distExpr | 29935 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29952 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29995 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30023 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30039 | 8 | — | 0470-statistics-2.js |
| tickNum | 30047 | 1 | — | 0470-statistics-2.js |
| binStep | 30051 | 10 | — | 0470-statistics-2.js |
| statPoly | 30062 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30083 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30085 | 1 | — | 0470-statistics-2.js |
| statsNow | 30091 | 1 | — | 0470-statistics-2.js |
| statsWith | 30098 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30110 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30133 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30147 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30884 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31249 | 1 | — | 0480-tools-1.js |
| toolMatches | 31250 | 6 | — | 0480-tools-1.js |
| toolTexts | 31261 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31274 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31283 | 4 | — | 0480-tools-1.js |
| toolMoment | 31292 | 1 | — | 0480-tools-1.js |
| toolCopy | 31293 | 1 | — | 0480-tools-1.js |
| toolKeep | 31294 | 1 | — | 0480-tools-1.js |
| toolMemo | 31296 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31297 | 1 | — | 0480-tools-1.js |
| itApi | 31298 | 8 | — | 0480-tools-1.js |
| loadCAD | 31307 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31313 | 4 | — | 0480-tools-1.js |
| cadApi | 31317 | 12 | — | 0480-tools-1.js |
| openCAD | 31329 | 4 | — | 0480-tools-1.js |
| pickCad | 31335 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31360 | 8 | — | 0480-tools-1.js |
| cadArrived | 31368 | 26 | — | 0480-tools-1.js |
| loadAR | 31395 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31398 | 4 | — | 0480-tools-1.js |
| arApi | 31404 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31411 | 3 | — | 0480-tools-1.js |
| loadTech | 31417 | 4 | — | 0480-tools-1.js |
| jsonOf | 31421 | 1 | — | 0480-tools-1.js |
| techApi | 31422 | 23 | — | 0480-tools-1.js |
| openTech | 31445 | 3 | — | 0480-tools-1.js |
| addToolLine | 31450 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31463 | 1 | — | 0480-tools-1.js |
| itKindOf | 31468 | 15 | — | 0480-tools-1.js |
| itWork | 31483 | 4 | — | 0480-tools-1.js |
| itPreview | 31488 | 8 | — | 0480-tools-1.js |
| itCommit | 31497 | 8 | — | 0480-tools-1.js |
| updateItBand | 31508 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31524 | 3 | — | 0480-tools-1.js |
| useTool | 31527 | 11 | — | 0480-tools-1.js |
| toolRow | 31538 | 5 | — | 0480-tools-1.js |
| openTools | 31543 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31586 | 2 | — | 0480-tools-1.js |
| PV | 31589 | 23 | — | 0480-tools-1.js |
| PHYS | 31614 | 144 | — | 0480-tools-1.js |
| sigDigits | 31759 | 8 | — | 0480-tools-1.js |
| sigRound | 31769 | 13 | — | 0480-tools-1.js |
| unitShow | 31783 | 1 | — | 0480-tools-1.js |
| supNum | 31784 | 1 | — | 0480-tools-1.js |
| unitDim | 31787 | 8 | — | 0480-tools-1.js |
| physValue | 31797 | 11 | — | 0480-tools-1.js |
| physParse | 31809 | 6 | — | 0480-tools-1.js |
| physSolve | 31816 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31856 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32055 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32056 | 1 | — | 0480-tools-1.js |
| prRng | 32059 | 5 | — | 0480-tools-1.js |
| prGcd | 32064 | 1 | — | 0480-tools-1.js |
| prQ | 32065 | 1 | — | 0480-tools-1.js |
| prQtext | 32066 | 1 | — | 0480-tools-1.js |
| prPoly | 32069 | 9 | — | 0480-tools-1.js |
| prMake | 32079 | 75 | — | 0480-tools-1.js |
| prSteps | 32155 | 1 | — | 0480-tools-1.js |
| prAsk | 32156 | 6 | — | 0480-tools-1.js |
| prAnswer | 32163 | 8 | — | 0480-tools-1.js |
| prParts | 32172 | 7 | — | 0480-tools-1.js |
| prJudge | 32180 | 23 | — | 0480-tools-1.js |
| prHint | 32204 | 11 | — | 0480-tools-1.js |
| prRedo | 32215 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32216 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32217 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32221 | 2 | — | 0480-tools-1.js |
| prIsIT | 32223 | 1 | — | 0480-tools-1.js |
| prSub | 32224 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32225 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32226 | 76 | — | 0480-tools-1.js |
| prAskIT | 32302 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32328 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32340 | 18 | — | 0480-tools-1.js |
| prHintIT | 32359 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32387 | 32 | — | 0480-tools-1.js |
| itGoName | 32535 | 6 | — | 0490-tools-2.js |
| itGo | 32541 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32546 | 23 | — | 0490-tools-2.js |
| openITIndex | 32569 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32583 | 13 | — | 0490-tools-2.js |
| prPrint | 32596 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32606 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32716 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32800 | 1 | — | 0490-tools-2.js |
| cardOf | 32809 | 1 | — | 0490-tools-2.js |
| levelName | 32810 | 1 | — | 0490-tools-2.js |
| openLearn | 32811 | 30 | — | 0490-tools-2.js |
| cardGraph | 32842 | 34 | — | 0490-tools-2.js |
| cardExample | 32879 | 18 | — | 0490-tools-2.js |
| cardSection | 32897 | 1 | — | 0490-tools-2.js |
| symLearned | 32914 | 1 | — | 0490-tools-2.js |
| symDictInto | 32915 | 26 | — | 0490-tools-2.js |
| symExample | 32943 | 5 | — | 0490-tools-2.js |
| symSlider | 32949 | 25 | — | 0490-tools-2.js |
| openSymCard | 32975 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33002 | 33 | — | 0490-tools-2.js |
| openCard | 33036 | 34 | — | 0490-tools-2.js |
| autoArgs | 33071 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33081 | 27 | — | 0490-tools-2.js |
| keyWhere | 33112 | 8 | — | 0490-tools-2.js |
| howShown | 33120 | 1 | — | 0490-tools-2.js |
| howGo | 33121 | 1 | — | 0490-tools-2.js |
| howRow | 33122 | 9 | — | 0490-tools-2.js |
| cardForLine | 33132 | 24 | — | 0490-tools-2.js |
| cardKeys | 33157 | 1 | — | 0490-tools-2.js |
| cardHow | 33162 | 7 | — | 0490-tools-2.js |
| lsE | 33170 | 1 | — | 0490-tools-2.js |
| lsS | 33171 | 1 | — | 0490-tools-2.js |
| lessonFill | 33182 | 10 | — | 0490-tools-2.js |
| prHow | 33193 | 1 | — | 0490-tools-2.js |
| unitSheet | 33196 | 10 | — | 0490-tools-2.js |
| newestLine | 33209 | 1 | — | 0490-tools-2.js |
| openToolId | 33210 | 1 | — | 0490-tools-2.js |
| open3dTry | 33211 | 7 | — | 0490-tools-2.js |
| needLine | 33218 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33219 | 36 | — | 0490-tools-2.js |
| openAppCard | 33255 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33274 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33279 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33287 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33299 | 8 | — | 0500-lists.js |
| openLists | 33307 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33317 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33376 | 2 | — | 0510-result-actions.js |
| copyActs | 33378 | 1 | — | 0510-result-actions.js |
| valueSheet | 33379 | 6 | — | 0510-result-actions.js |
| resultSheet | 33387 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33401 | 7 | — | 0510-result-actions.js |
| keepResult | 33413 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33580 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33782 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33818 | 10 | — | 0520-settings.js |
| fitBar | 33834 | 8 | — | 0520-settings.js |
| fitEntry | 33852 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33868 | 10 | — | 0520-settings.js |
| precisionSheet | 33879 | 14 | — | 0520-settings.js |
| cycle | 33893 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33919 | 5 | — | 0530-about.js |
| shareApp | 33925 | 6 | — | 0530-about.js |
| sendFeedback | 33933 | 9 | — | 0530-about.js |
| openAbout | 33942 | 51 | — | 0530-about.js |
| loadLicenses | 33994 | 10 | — | 0530-about.js |
| openLicenses | 34004 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34034 | 1 | — | 0540-pro.js |
| proPrompt | 34040 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34077 | 5 | — | 0540-pro.js |
| openTerms | 34085 | 1 | — | 0540-pro.js |
| cautionLine | 34091 | 4 | — | 0540-pro.js |
| joinSentences | 34096 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34101 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34113 | 1 | — | 0540-pro.js |
| PRO_LINE | 34115 | 24 | — | 0540-pro.js |
| PRO_INFO | 34140 | 32 | — | 0540-pro.js |
| proFeatures | 34176 | 7 | — | 0540-pro.js |
| proIco | 34206 | 6 | — | 0540-pro.js |
| freeFeatures | 34213 | 6 | — | 0540-pro.js |
| openPro | 34219 | 7 | — | 0540-pro.js |
| proStrip | 34230 | 18 | — | 0540-pro.js |
| fillPro | 34248 | 78 | — | 0540-pro.js |
| buyPro | 34326 | 4 | — | 0540-pro.js |
| restorePro | 34330 | 5 | — | 0540-pro.js |
| proChanged | 34336 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34352 | 30 | — | 0550-export.js |
| plainNumber | 34387 | 4 | — | 0550-export.js |
| clearHistImport | 34399 | 4 | histImport | 0550-export.js |
| importHistory | 34403 | 6 | histImport | 0550-export.js |
| csvContext | 34424 | 6 | — | 0550-export.js |
| readContext | 34430 | 13 | — | 0550-export.js |
| mapSnapshot | 34443 | 1 | — | 0550-export.js |
| fitFormOk | 34448 | 1 | — | 0550-export.js |
| histArith | 34454 | 28 | — | 0550-export.js |
| histValueOk | 34482 | 1 | — | 0550-export.js |
| histDec | 34490 | 1 | — | 0550-export.js |
| histKindCell | 34498 | 1 | — | 0550-export.js |
| histValueCell | 34505 | 1 | — | 0550-export.js |
| histSolFits | 34508 | 9 | — | 0550-export.js |
| histValueFits | 34520 | 21 | — | 0550-export.js |
| histToolFromFile | 34545 | 15 | — | 0550-export.js |
| histKeyExpr | 34561 | 1 | — | 0550-export.js |
| histFromComma | 34563 | 7 | — | 0550-export.js |
| histFromFile | 34574 | 6 | — | 0550-export.js |
| histExprFromFile | 34583 | 4 | — | 0550-export.js |
| histMinute | 34589 | 1 | — | 0550-export.js |
| histFileSame | 34602 | 23 | — | 0550-export.js |
| histAnswerKey | 34628 | 6 | — | 0550-export.js |
| histSameLine | 34637 | 2 | — | 0550-export.js |
| renumberRead | 34643 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34658 | 6 | — | 0550-export.js |
| parseHistoryFile | 34665 | 91 | — | 0550-export.js |
| histCsvKey | 34781 | 1 | — | 0550-export.js |
| readHistoryFile | 34790 | 85 | histPinned | 0550-export.js |
| historyFileText | 34879 | 1 | — | 0550-export.js |
| exportHistory | 34882 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34913 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34918 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34926 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34936 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34942 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34951 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34969 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34999 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35022 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35029 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35064 | 7 | — | 0570-back-pause.js |
| resetKeys | 35075 | 5 | — | 0570-back-pause.js |
| resetSheet | 35080 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35105 | 12 | — | 0570-back-pause.js |
| undoReady | 35119 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35123 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35125 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35128 | 6 | — | 0570-back-pause.js |
| resetAll | 35134 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35164 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35173 | 23 | — | 0570-back-pause.js |
| defsOf | 35196 | 1 | — | 0570-back-pause.js |
| namesGone | 35198 | 10 | — | 0570-back-pause.js |
| putBackLater | 35210 | 7 | — | 0570-back-pause.js |
| resetUndo | 35217 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35278 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35287 | 4 | — | 0570-back-pause.js |
| plainObj | 35291 | 1 | — | 0570-back-pause.js |
| keptInner | 35293 | 1 | — | 0570-back-pause.js |
| nameOk | 35295 | 1 | — | 0570-back-pause.js |
| textOk | 35296 | 1 | — | 0570-back-pause.js |
| defVarOk | 35297 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35298 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35301 | 2 | — | 0570-back-pause.js |
| backupValue | 35304 | 53 | — | 0570-back-pause.js |
| backupCheck | 35360 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35409 | 4 | — | 0570-back-pause.js |
| utf8Size | 35434 | 10 | — | 0570-back-pause.js |
| megabytes | 35444 | 1 | — | 0570-back-pause.js |
| groupedInt | 35445 | 1 | — | 0570-back-pause.js |
| backupOver | 35447 | 35 | — | 0570-back-pause.js |
| backupData | 35483 | 23 | — | 0570-back-pause.js |
| backupExport | 35506 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35543 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35557 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35575 | 13 | — | 0570-back-pause.js |
| backupArrived | 35589 | 7 | — | 0570-back-pause.js |
| backupSheet | 35597 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35627 | 1 | — | 0570-back-pause.js |
| defineEach | 35629 | 12 | — | 0570-back-pause.js |
| backupApply | 35641 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35690 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35691 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35724 | 3 | — | 0580-boot.js |
| activeSkin | 35727 | 1 | — | 0580-boot.js |
| skinFace | 35729 | 6 | — | 0580-boot.js |
| openSettingAt | 35736 | 8 | — | 0580-boot.js |
| openThemes | 35745 | 5 | — | 0580-boot.js |
| closeSkinTip | 35755 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35756 | 21 | skinTip | 0580-boot.js |
| tellBars | 35780 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35790 | 7 | — | 0580-boot.js |
| addKeyHint | 35798 | 4 | — | 0580-boot.js |
| syncKeyHints | 35802 | 6 | — | 0580-boot.js |
| fitKeyHints | 35810 | 13 | — | 0580-boot.js |
| applyTheme | 35824 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35855 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35879 | 20 | — | 0580-boot.js |
| chooseLanguage | 35902 | 5 | — | 0580-boot.js |
| langAutoLabel | 35908 | 5 | — | 0580-boot.js |
| langAutoNote | 35913 | 1 | — | 0580-boot.js |
| setLanguage | 35914 | 25 | — | 0580-boot.js |
| boot | 35963 | 28 | — | 0580-boot.js |
| startupMark | 35996 | 8 | — | 0580-boot.js |
| startEngine | 36004 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
