# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,672、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22779 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30668 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29699 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24166 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5047 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22523 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25602 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27566 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13402 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34188 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16333 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24818 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21609 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32433 | 193 | tools | 0480-tools-1.js |
| openWhole | 8787 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18927 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31406 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20602 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19693 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16556 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21401 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29299 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11140 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32186 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17119 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25955 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16078 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4521 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15830 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14105 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11303 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1731 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2723 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27800 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1597 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10517 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1738 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2228 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2464 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26125 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7916 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2688 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26253 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29572 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1735 | 47 | 2 | keepLine, releaseKept |
| histSel | 1713 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1740 | 7 | 2 | liveCell, liveCellOff |
| page | 2022 | 7 | 2 | setPage, settingsChanged |
| sugData | 12223 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1715 | 5 | 2 | memAdd, memOp |
| backupTip | 36300 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1713 | 4 | 2 | closeNews, showNews |
| fromBand | 1741 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5011 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5011 | 3 | 2 | commit, commitWork |
| skinTip | 36365 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1713 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1740 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1811 | 2 | 2 | autoFold, foldKeys |
| refitT | 779 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 860 | 1 | 2 | openSettings, saveSettings |
| livePending | 1739 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5011 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11680 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12223 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35009 | 1 | 2 | clearHistImport, importHistory |
| S | 828 | 81 | 1 | openSettings |
| NF | 899 | 44 | 1 | applyNumFmt |
| commaMode | 899 | 34 | 1 | applyNumFmt |
| engineReady | 3297 | 11 | 1 | startEngine |
| ansNos | 1614 | 9 | 1 | setAnsNos |
| PRO | 1161 | 6 | 1 | proChanged |
| keysFolded | 2272 | 6 | 1 | foldKeys |
| dualKeys | 2228 | 5 | 1 | applyDualKeys |
| histTouching | 1754 | 4 | 1 | histTouchEnd |
| rpnKeys | 2181 | 4 | 1 | buildKeypad |
| digitsSeen | 27004 | 4 | 1 | digitsMark |
| histReveal | 1744 | 3 | 1 | revealHistLine |
| pinch | 1871 | 3 | 1 | bindPinch |
| engineName | 34522 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1739 | 2 | 1 | showPreview |
| progEl | 2400 | 2 | 1 | progBand |
| previewTimer | 3297 | 2 | 1 | exprChanged |
| busyTimer | 5011 | 2 | 1 | commitWork |
| flashTimer | 5330 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 779 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 757 | 1 | — | 0040-settings.js |
| clampText | 758 | 1 | — | 0040-settings.js |
| textFactor | 759 | 1 | — | 0040-settings.js |
| textScale | 760 | 1 | — | 0040-settings.js |
| histScale | 761 | 1 | — | 0040-settings.js |
| wrapMode | 769 | 1 | — | 0040-settings.js |
| wrapChars | 770 | 1 | — | 0040-settings.js |
| applyWrap | 771 | 5 | — | 0040-settings.js |
| applyTextSize | 780 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 796 | 5 | refitT | 0040-settings.js |
| setTextFactor | 803 | 8 | — | 0040-settings.js |
| saveSettings | 861 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 881 | 4 | — | 0050-number-format.js |
| localeFormat | 888 | 11 | — | 0050-number-format.js |
| groupLike | 906 | 14 | — | 0050-number-format.js |
| applyNumFmt | 921 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 953 | 14 | — | 0050-number-format.js |
| isDigit | 967 | 1 | — | 0050-number-format.js |
| ungroupDots | 973 | 5 | — | 0050-number-format.js |
| toInternal | 978 | 11 | — | 0050-number-format.js |
| basedPoint | 990 | 1 | — | 0050-number-format.js |
| toDisplay | 995 | 1 | — | 0050-number-format.js |
| answerDisplay | 997 | 1 | — | 0050-number-format.js |
| withSigns | 998 | 9 | — | 0050-number-format.js |
| mathSource | 1024 | 13 | — | 0050-number-format.js |
| commaMath | 1038 | 17 | — | 0050-number-format.js |
| decSign | 1056 | 1 | — | 0050-number-format.js |
| digitSpaces | 1068 | 23 | — | 0050-number-format.js |
| groupedRun | 1094 | 11 | — | 0050-number-format.js |
| barsProblem | 1108 | 5 | — | 0050-number-format.js |
| formatProblem | 1114 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1162 | 8 | — | 0060-pro.js |
| proOffered | 1170 | 1 | — | 0060-pro.js |
| hasPro | 1171 | 1 | — | 0060-pro.js |
| proGate | 1242 | 6 | — | 0060-pro.js |
| maxPrecision | 1248 | 1 | — | 0060-pro.js |
| try3dLeft | 1258 | 4 | — | 0060-pro.js |
| can3d | 1262 | 1 | — | 0060-pro.js |
| may3d | 1264 | 1 | — | 0060-pro.js |
| open3dOk | 1266 | 6 | — | 0060-pro.js |
| startTry3d | 1272 | 6 | — | 0060-pro.js |
| endTry3d | 1279 | 7 | — | 0060-pro.js |
| showTry3d | 1286 | 1 | — | 0060-pro.js |
| trycadLeft | 1291 | 1 | — | 0060-pro.js |
| trycadMark | 1295 | 1 | — | 0060-pro.js |
| trycadWasOn | 1296 | 1 | — | 0060-pro.js |
| cadOk | 1297 | 12 | — | 0060-pro.js |
| endTrycad | 1309 | 6 | — | 0060-pro.js |
| left3d | 1317 | 6 | — | 0060-pro.js |
| reviewApi | 1347 | 4 | — | 0060-pro.js |
| reviewRec | 1351 | 1 | — | 0060-pro.js |
| installTime | 1359 | 6 | — | 0060-pro.js |
| reviewWhy | 1366 | 22 | — | 0060-pro.js |
| reviewMoment | 1389 | 6 | — | 0060-pro.js |
| askReview | 1395 | 6 | — | 0060-pro.js |
| reviewNote | 1401 | 1 | — | 0060-pro.js |
| noteUse | 1407 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1412 | 9 | — | 0060-pro.js |
| reviewDone | 1422 | 7 | — | 0060-pro.js |
| decimalsOnly | 1436 | 1 | — | 0060-pro.js |
| optsFor | 1437 | 4 | — | 0060-pro.js |
| addNotes | 1444 | 4 | — | 0060-pro.js |
| exactBeside | 1451 | 4 | — | 0060-pro.js |
| plainerForms | 1455 | 17 | — | 0060-pro.js |
| engineOpts | 1472 | 7 | — | 0060-pro.js |
| timeLimit | 1502 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1520 | 14 | — | 0070-history.js |
| histLineCheck | 1562 | 16 | — | 0070-history.js |
| validAnsNo | 1578 | 1 | — | 0070-history.js |
| histNoOf | 1596 | 1 | — | 0070-history.js |
| numberLines | 1599 | 6 | histNo | 0070-history.js |
| ansSkip | 1613 | 1 | — | 0070-history.js |
| setAnsNos | 1622 | 4 | ansNos | 0070-history.js |
| ansOf | 1628 | 13 | — | 0070-history.js |
| ansFollowHistory | 1643 | 13 | — | 0070-history.js |
| ansNowIndex | 1657 | 6 | — | 0070-history.js |
| ansNowAt | 1664 | 6 | — | 0070-history.js |
| toAsk | 1685 | 1 | — | 0070-history.js |
| askUses | 1686 | 16 | — | 0070-history.js |
| saveHistoryNow | 1703 | 1 | — | 0070-history.js |
| trimHistory | 1706 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1765 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1771 | 1 | — | 0080-elements-1.js |
| histUser | 1772 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1773 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1799 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1814 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1825 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1847 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1853 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1872 | 1 | — | 0080-elements-1.js |
| pinchApply | 1875 | 9 | — | 0080-elements-1.js |
| freezeLong | 1888 | 9 | — | 0080-elements-1.js |
| thawLong | 1897 | 1 | — | 0080-elements-1.js |
| bindPinch | 1898 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2008 | 1 | — | 0080-elements-1.js |
| makeKey | 2047 | 44 | — | 0080-elements-1.js |
| bindPress | 2094 | 26 | — | 0080-elements-1.js |
| openVarPop | 2123 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2137 | 1 | — | 0080-elements-1.js |
| symPage | 2141 | 23 | — | 0080-elements-1.js |
| symFields | 2165 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2182 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2230 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2253 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2254 | 12 | — | 0080-elements-1.js |
| foldKeys | 2273 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2289 | 35 | — | 0080-elements-1.js |
| setPage | 2324 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2337 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2350 | 9 | — | 0080-elements-1.js |
| progOn | 2370 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2371 | 4 | — | 0080-elements-1.js |
| progType | 2376 | 7 | — | 0080-elements-1.js |
| progInt | 2384 | 5 | — | 0080-elements-1.js |
| progParts | 2389 | 11 | — | 0080-elements-1.js |
| progBand | 2401 | 10 | progEl | 0080-elements-1.js |
| progSave | 2411 | 1 | — | 0080-elements-1.js |
| rpnClean | 2427 | 10 | — | 0080-elements-1.js |
| rpnItem | 2438 | 8 | — | 0080-elements-1.js |
| rpnLine | 2447 | 1 | — | 0080-elements-1.js |
| rpnFill | 2449 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2456 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2463 | 1 | — | 0080-elements-1.js |
| rpnSave | 2465 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2466 | 1 | — | 0080-elements-1.js |
| rpnKey | 2470 | 7 | — | 0080-elements-1.js |
| rpnArg | 2480 | 14 | — | 0080-elements-1.js |
| rpnWork | 2497 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2507 | 1 | — | 0080-elements-1.js |
| rpnTake | 2508 | 15 | — | 0080-elements-1.js |
| rpnOp | 2523 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2548 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2559 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2570 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2576 | 7 | — | 0080-elements-1.js |
| rpnShown | 2587 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2600 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2631 | 6 | — | 0080-elements-1.js |
| progRefresh | 2638 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2643 | 37 | — | 0080-elements-1.js |
| offerUndo | 2689 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2694 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2712 | 8 | — | 0080-elements-1.js |
| tgt | 2724 | 1 | — | 0080-elements-1.js |
| targetChanged | 2725 | 1 | — | 0080-elements-1.js |
| boxSelected | 2727 | 1 | — | 0080-elements-1.js |
| insert | 2728 | 32 | — | 0080-elements-1.js |
| naturalKey | 2765 | 17 | — | 0080-elements-1.js |
| naturalMove | 2784 | 11 | — | 0080-elements-1.js |
| mlOn | 2802 | 1 | — | 0080-elements-1.js |
| mlSetup | 2813 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2842 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2844 | 1 | — | 0080-elements-1.js |
| mlFromField | 2847 | 12 | — | 0080-elements-1.js |
| mlChanged | 2860 | 12 | — | 0080-elements-1.js |
| mlWords | 2873 | 5 | — | 0080-elements-1.js |
| mlTeX | 2883 | 15 | — | 0080-elements-1.js |
| mlInsert | 2899 | 11 | — | 0080-elements-1.js |
| mlAction | 2911 | 9 | — | 0080-elements-1.js |
| action | 2920 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3010 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3128 | 14 | — | 0080-elements-1.js |
| autosize | 3142 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3164 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3171 | 15 | — | 0080-elements-1.js |
| revealX | 3186 | 15 | — | 0080-elements-1.js |
| focusExpr | 3201 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3219 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3252 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3270 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3281 | 6 | — | 0090-elements-2.js |
| normalizeField | 3287 | 7 | — | 0090-elements-2.js |
| noteField | 3304 | 9 | — | 0090-elements-2.js |
| stepField | 3313 | 13 | — | 0090-elements-2.js |
| syncTyping | 3328 | 1 | — | 0090-elements-2.js |
| exprChanged | 3329 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3350 | 1 | — | 0090-elements-2.js |
| asRead | 3351 | 1 | — | 0090-elements-2.js |
| treeProblem | 3353 | 16 | — | 0090-elements-2.js |
| isOpen | 3370 | 1 | — | 0090-elements-2.js |
| updateMathView | 3374 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3404 | 8 | — | 0090-elements-2.js |
| mathMarks | 3415 | 9 | — | 0090-elements-2.js |
| naturalSource | 3427 | 8 | — | 0090-elements-2.js |
| revealAt | 3435 | 10 | — | 0090-elements-2.js |
| revealIn | 3446 | 5 | — | 0090-elements-2.js |
| inputNotes | 3483 | 75 | — | 0090-elements-2.js |
| withNotes | 3560 | 10 | — | 0090-elements-2.js |
| previewFor | 3572 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3597 | 9 | — | 0090-elements-2.js |
| previewRefs | 3609 | 9 | — | 0090-elements-2.js |
| runPreview | 3618 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3655 | 16 | — | 0090-elements-2.js |
| shownText | 3672 | 6 | — | 0090-elements-2.js |
| displayResult | 3678 | 6 | — | 0090-elements-2.js |
| copyResultText | 3686 | 5 | — | 0090-elements-2.js |
| latexOf | 3694 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3728 | 20 | — | 0090-elements-2.js |
| ungroupText | 3750 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3756 | 4 | — | 0090-elements-2.js |
| resultText | 3760 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3771 | 40 | — | 0090-elements-2.js |
| supText | 3824 | 1 | — | 0090-elements-2.js |
| topApprox | 3826 | 13 | — | 0090-elements-2.js |
| resultLines | 3840 | 7 | — | 0090-elements-2.js |
| hasUnits | 3848 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3854 | 7 | — | 0090-elements-2.js |
| numberNodes | 3864 | 41 | — | 0090-elements-2.js |
| plainInto | 3906 | 14 | — | 0090-elements-2.js |
| groupText | 3926 | 14 | — | 0090-elements-2.js |
| mathWords | 3944 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4008 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4039 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4076 | 7 | — | 0090-elements-2.js |
| showResult | 4083 | 20 | — | 0090-elements-2.js |
| showReply | 4103 | 1 | — | 0090-elements-2.js |
| fitLines | 4106 | 33 | — | 0090-elements-2.js |
| isMathWord | 4142 | 1 | — | 0090-elements-2.js |
| mathResult | 4145 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4285 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4286 | 6 | — | 0090-elements-2.js |
| localMessage | 4292 | 13 | — | 0090-elements-2.js |
| sayable | 4313 | 1 | — | 0090-elements-2.js |
| POLE | 4314 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4315 | 1 | — | 0090-elements-2.js |
| typedCall | 4317 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4321 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4332 | 1 | — | 0100-giac-1.js |
| casKind | 4336 | 4 | — | 0100-giac-1.js |
| lateReply | 4340 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4342 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4353 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4354 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4364 | 7 | — | 0100-giac-1.js |
| casHint | 4372 | 13 | — | 0100-giac-1.js |
| casLoad | 4388 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4392 | 9 | — | 0100-giac-1.js |
| casFailText | 4403 | 1 | — | 0100-giac-1.js |
| casPlain | 4410 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4411 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4416 | 6 | — | 0100-giac-1.js |
| casChecks | 4425 | 1 | — | 0100-giac-1.js |
| casSame | 4426 | 1 | — | 0100-giac-1.js |
| casClose | 4426 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4427 | 1 | — | 0100-giac-1.js |
| casCheck | 4427 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4434 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4464 | 21 | — | 0100-giac-1.js |
| casAngled | 4490 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4496 | 12 | — | 0100-giac-1.js |
| casSigned | 4511 | 9 | — | 0100-giac-1.js |
| casTry | 4521 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4667 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4690 | 64 | — | 0100-giac-1.js |
| whyNone | 4755 | 6 | — | 0100-giac-1.js |
| topArgs | 4762 | 10 | — | 0100-giac-1.js |
| orderNote | 4774 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4777 | 1 | — | 0100-giac-1.js |
| engineForm | 4778 | 1 | — | 0100-giac-1.js |
| exactAgain | 4789 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4800 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4838 | 15 | — | 0100-giac-1.js |
| quantityName | 4853 | 1 | — | 0100-giac-1.js |
| dimText | 4855 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4867 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4872 | 25 | — | 0100-giac-1.js |
| showPreview | 4905 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4917 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4918 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4919 | 36 | — | 0100-giac-1.js |
| inchHint | 4958 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4969 | 1 | — | 0100-giac-1.js |
| symbolNote | 4972 | 20 | — | 0100-giac-1.js |
| inchNote | 4992 | 11 | — | 0100-giac-1.js |
| cutMessage | 5004 | 6 | — | 0100-giac-1.js |
| commit | 5028 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5044 | 3 | — | 0100-giac-1.js |
| commitWork | 5047 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5324 | 1 | — | 0100-giac-1.js |
| keptStale | 5325 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5327 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5331 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5338 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5384 | 19 | — | 0100-giac-1.js |
| releaseKept | 5405 | 31 | kept | 0100-giac-1.js |
| keptCut | 5442 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5493 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5517 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5527 | 16 | — | 0100-giac-1.js |
| definitionMade | 5543 | 24 | — | 0100-giac-1.js |
| setInput | 5567 | 11 | — | 0100-giac-1.js |
| hasAns | 5584 | 1 | — | 0110-giac-2.js |
| ansResolved | 5585 | 14 | — | 0110-giac-2.js |
| ansAgain | 5604 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5628 | 7 | — | 0110-giac-2.js |
| announce | 5660 | 7 | — | 0110-giac-2.js |
| formBoxes | 5693 | 1 | — | 0110-giac-2.js |
| cfRow | 5695 | 1 | — | 0110-giac-2.js |
| cfCol | 5696 | 1 | — | 0110-giac-2.js |
| cfOp | 5697 | 1 | — | 0110-giac-2.js |
| cfBig | 5698 | 1 | — | 0110-giac-2.js |
| cfT | 5699 | 1 | — | 0110-giac-2.js |
| cfLbl | 5700 | 1 | — | 0110-giac-2.js |
| textWidth | 5800 | 1 | — | 0110-giac-2.js |
| cfTeX | 5802 | 1 | — | 0110-giac-2.js |
| renderTeX | 5803 | 4 | — | 0110-giac-2.js |
| scanBox | 5811 | 11 | — | 0110-giac-2.js |
| boxText | 5823 | 5 | — | 0110-giac-2.js |
| isName | 5828 | 1 | — | 0110-giac-2.js |
| asUnknown | 5831 | 5 | — | 0110-giac-2.js |
| formUnknown | 5839 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5841 | 9 | — | 0110-giac-2.js |
| formVar | 5851 | 5 | — | 0110-giac-2.js |
| formValue | 5856 | 10 | — | 0110-giac-2.js |
| eqNames | 5867 | 4 | — | 0110-giac-2.js |
| countEq | 5871 | 1 | — | 0110-giac-2.js |
| formProblems | 5873 | 36 | — | 0110-giac-2.js |
| formMissing | 5910 | 9 | — | 0110-giac-2.js |
| openForm | 5920 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6043 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6105 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6129 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6179 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6183 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6218 | 7 | — | 0110-giac-2.js |
| showCellPos | 6225 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6230 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6258 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6268 | 1 | — | 0110-giac-2.js |
| buildEquations | 6269 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6303 | 2 | — | 0110-giac-2.js |
| removeEquation | 6305 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6316 | 6 | — | 0110-giac-2.js |
| eqSide | 6323 | 5 | — | 0110-giac-2.js |
| solveExpr | 6328 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6342 | 4 | — | 0110-giac-2.js |
| closeForm | 6346 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6358 | 4 | — | 0110-giac-2.js |
| focusBox | 6365 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6374 | 11 | — | 0110-giac-2.js |
| formEnter | 6388 | 17 | — | 0110-giac-2.js |
| formChanged | 6405 | 68 | — | 0110-giac-2.js |
| revealResult | 6477 | 14 | — | 0110-giac-2.js |
| formInsert | 6492 | 17 | — | 0110-giac-2.js |
| formCalculate | 6509 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6542 | 8 | — | 0110-giac-2.js |
| formRestore | 6550 | 8 | — | 0110-giac-2.js |
| formRemember | 6559 | 19 | — | 0110-giac-2.js |
| keepDraft | 6581 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6586 | 5 | — | 0110-giac-2.js |
| formStep | 6592 | 14 | — | 0110-giac-2.js |
| formClear | 6606 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6617 | 23 | — | 0110-giac-2.js |
| matrixCells | 6641 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6651 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6664 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6681 | 11 | — | 0110-giac-2.js |
| pasteValue | 6694 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6702 | 10 | — | 0110-giac-2.js |
| pastedValues | 6713 | 12 | — | 0110-giac-2.js |
| pasteText | 6727 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6733 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6800 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6809 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6838 | 27 | — | 0110-giac-2.js |
| parseBlock | 6865 | 17 | — | 0110-giac-2.js |
| formPaste | 6882 | 42 | — | 0110-giac-2.js |
| splitTop | 6926 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6937 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6980 | 9 | — | 0110-giac-2.js |
| hasX | 6995 | 1 | — | 0110-giac-2.js |
| r6 | 6996 | 1 | — | 0110-giac-2.js |
| eqVars | 6997 | 4 | — | 0110-giac-2.js |
| formGraphable | 7001 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7021 | 12 | — | 0110-giac-2.js |
| around | 7033 | 1 | — | 0110-giac-2.js |
| pairText | 7034 | 1 | — | 0110-giac-2.js |
| formGraph | 7035 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7119 | 11 | — | 0120-giac-3.js |
| plotSystem | 7131 | 15 | — | 0120-giac-3.js |
| matrixRows | 7157 | 15 | — | 0120-giac-3.js |
| graphRoute | 7172 | 39 | — | 0120-giac-3.js |
| graphOf | 7211 | 23 | — | 0120-giac-3.js |
| graphLabel | 7235 | 2 | — | 0120-giac-3.js |
| plottable | 7242 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7251 | 1 | — | 0120-giac-3.js |
| beforeClose | 7253 | 4 | — | 0120-giac-3.js |
| selectBox | 7259 | 17 | — | 0120-giac-3.js |
| firstPart | 7278 | 1 | — | 0120-giac-3.js |
| referenceParts | 7292 | 1 | — | 0120-giac-3.js |
| referenceText | 7293 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7294 | 1 | — | 0120-giac-3.js |
| lineRefs | 7296 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7297 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7324 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7331 | 22 | — | 0120-giac-3.js |
| putAns | 7356 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7367 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7369 | 1 | — | 0120-giac-3.js |
| rowValue | 7400 | 8 | — | 0120-giac-3.js |
| insertText | 7411 | 1 | — | 0120-giac-3.js |
| wrapValue | 7412 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7415 | 7 | — | 0120-giac-3.js |
| roundHowText | 7423 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7429 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7435 | 1 | — | 0120-giac-3.js |
| sureZeros | 7440 | 5 | — | 0120-giac-3.js |
| farFrom | 7446 | 8 | — | 0120-giac-3.js |
| halfUlp | 7455 | 1 | — | 0120-giac-3.js |
| keptValue | 7463 | 7 | — | 0120-giac-3.js |
| applyUnc | 7472 | 1 | — | 0120-giac-3.js |
| settlePM | 7477 | 1 | — | 0120-giac-3.js |
| settleUnc | 7482 | 22 | — | 0120-giac-3.js |
| pmRight | 7521 | 1 | — | 0120-giac-3.js |
| lossKind | 7522 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7537 | 1 | — | 0120-giac-3.js |
| lossFound | 7540 | 18 | — | 0120-giac-3.js |
| settleLoss | 7560 | 34 | — | 0120-giac-3.js |
| lossPreview | 7596 | 6 | — | 0120-giac-3.js |
| decParts | 7604 | 1 | — | 0120-giac-3.js |
| sigDigits | 7606 | 1 | — | 0120-giac-3.js |
| roundSig | 7608 | 1 | — | 0120-giac-3.js |
| decAgree | 7610 | 1 | — | 0120-giac-3.js |
| curPrecision | 7612 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7616 | 1 | — | 0120-giac-3.js |
| ansBack | 7632 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7650 | 1 | — | 0120-giac-3.js |
| bigGet | 7656 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7659 | 1 | — | 0120-giac-3.js |
| bigTried | 7660 | 1 | — | 0120-giac-3.js |
| hpGet | 7661 | 1 | — | 0120-giac-3.js |
| selUnc | 7665 | 5 | — | 0120-giac-3.js |
| lineUsable | 7671 | 1 | — | 0120-giac-3.js |
| refApprox | 7673 | 7 | — | 0120-giac-3.js |
| refineRefs | 7684 | 36 | — | 0120-giac-3.js |
| askExact | 7726 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7734 | 10 | — | 0120-giac-3.js |
| knowSure | 7746 | 26 | — | 0120-giac-3.js |
| sureRefs | 7773 | 1 | — | 0120-giac-3.js |
| lineAgain | 7779 | 1 | — | 0120-giac-3.js |
| ungrouped | 7780 | 1 | — | 0120-giac-3.js |
| bigExact | 7781 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7822 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7834 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7840 | 4 | — | 0120-giac-3.js |
| insertResult | 7845 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7883 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7892 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7894 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7900 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7901 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7909 | 1 | — | 0120-giac-3.js |
| renderHistory | 7917 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7956 | 4 | — | 0120-giac-3.js |
| drawOlder | 7960 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7975 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7979 | 12 | — | 0120-giac-3.js |
| historyItem | 7992 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8055 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8081 | 16 | — | 0120-giac-3.js |
| oneItems | 8103 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8104 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8105 | 11 | — | 0120-giac-3.js |
| oneLines | 8116 | 14 | — | 0120-giac-3.js |
| edgeFade | 8132 | 6 | — | 0120-giac-3.js |
| fadeSel | 8142 | 1 | — | 0120-giac-3.js |
| fadesIn | 8143 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8156 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8165 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8191 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8242 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8243 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8251 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8285 | 93 | — | 0120-giac-3.js |
| functionOfX | 8381 | 8 | — | 0120-giac-3.js |
| outerParens | 8390 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8409 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8468 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8478 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8488 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8501 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8505 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8517 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8519 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8532 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8535 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8555 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8569 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8599 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8600 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8604 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8622 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8740 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8787 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8973 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9035 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9067 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9088 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10202 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10216 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10225 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10226 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10243 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10247 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10248 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10260 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10270 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10332 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10372 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10501 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10543 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10550 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10551 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10563 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10564 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10565 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10566 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10572 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10598 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10606 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10672 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10714 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10723 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10732 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10741 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10751 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10765 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10781 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10786 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10798 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10799 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10801 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10804 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10810 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10823 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10824 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10826 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10833 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10851 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10862 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10867 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10881 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10897 | 6 | — | 0150-a-line-of-the.js |
| memPut | 10904 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 10912 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10913 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10962 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10964 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11008 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11026 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11034 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11055 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11056 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11069 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11085 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11119 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11135 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11140 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11295 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11304 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11322 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11331 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11352 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11358 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11379 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11385 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11395 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11410 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11442 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11447 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11486 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11515 | 17 | — | 0150-a-line-of-the.js |
| panel | 11534 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11579 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11652 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11660 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11681 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11686 | 14 | — | 0160-examples.js |
| runStarter | 11700 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11710 | 1 | — | 0160-examples.js |
| useExample | 11852 | 5 | — | 0160-examples.js |
| openExamples | 11857 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11891 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11926 | 7 | — | 0170-catalogs.js |
| catName | 11970 | 1 | — | 0170-catalogs.js |
| openCatalog | 12089 | 73 | — | 0170-catalogs.js |
| catalogRow | 12162 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12196 | 11 | — | 0170-catalogs.js |
| useItem | 12207 | 5 | — | 0170-catalogs.js |
| unitText | 12249 | 5 | — | 0170-catalogs.js |
| loadSugData | 12254 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12261 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12289 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12305 | 15 | — | 0170-catalogs.js |
| unitsIn | 12322 | 14 | — | 0170-catalogs.js |
| unitNote | 12336 | 1 | — | 0170-catalogs.js |
| conversionChips | 12371 | 13 | — | 0170-catalogs.js |
| nameChips | 12386 | 40 | — | 0170-catalogs.js |
| unitCategory | 12427 | 4 | — | 0170-catalogs.js |
| showSuggest | 12431 | 11 | — | 0170-catalogs.js |
| applySuggest | 12443 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12464 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12506 | 62 | — | 0170-catalogs.js |
| argContext | 12573 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12591 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12627 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12655 | 1 | — | 0180-plot.js |
| topParts | 12657 | 12 | — | 0180-plot.js |
| topEquals | 12670 | 9 | — | 0180-plot.js |
| polarText | 12680 | 1 | — | 0180-plot.js |
| lineItems | 12682 | 28 | — | 0180-plot.js |
| equal2dKey | 12714 | 1 | — | 0180-plot.js |
| equal2dFor | 12715 | 9 | — | 0180-plot.js |
| plotItems | 12724 | 7 | — | 0180-plot.js |
| itemDefines | 12734 | 1 | — | 0180-plot.js |
| boxKind | 12749 | 1 | — | 0180-plot.js |
| tRange | 12751 | 1 | — | 0180-plot.js |
| sampleCurve | 12753 | 27 | — | 0180-plot.js |
| marchCells | 12782 | 48 | — | 0180-plot.js |
| gridAxis | 12830 | 1 | — | 0180-plot.js |
| computeImplicit | 12832 | 50 | — | 0180-plot.js |
| implicitWindow | 12883 | 8 | — | 0180-plot.js |
| shownExpr | 12894 | 1 | — | 0180-plot.js |
| setItems | 12895 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12935 | 1 | — | 0190-sliders.js |
| sliderLetters | 12937 | 10 | — | 0190-sliders.js |
| withSliders | 12948 | 8 | — | 0190-sliders.js |
| sliderOf | 12959 | 9 | — | 0190-sliders.js |
| sliderSet | 12968 | 5 | — | 0190-sliders.js |
| sliderValues | 12973 | 5 | — | 0190-sliders.js |
| sliderShown | 12978 | 1 | — | 0190-sliders.js |
| sliderBox | 12981 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13109 | 22 | — | 0190-sliders.js |
| sliderGif | 13133 | 39 | — | 0190-sliders.js |
| frameWithBand | 13173 | 12 | — | 0190-sliders.js |
| closedCurve | 13187 | 6 | — | 0190-sliders.js |
| selfCrossings | 13199 | 35 | — | 0190-sliders.js |
| crossesItself | 13234 | 38 | — | 0190-sliders.js |
| overlapShare | 13275 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13311 | 1 | — | 0190-sliders.js |
| curveValue | 13312 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13328 | 23 | — | 0190-sliders.js |
| computeCurves | 13351 | 12 | — | 0190-sliders.js |
| curvesBox | 13364 | 8 | — | 0190-sliders.js |
| drawCurves | 13372 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13392 | 10 | — | 0190-sliders.js |
| openPlot | 13402 | 207 | — | 0190-sliders.js |
| openPlotWith | 13617 | 30 | — | 0190-sliders.js |
| askEngine | 13652 | 4 | — | 0190-sliders.js |
| askNumber | 13661 | 4 | — | 0190-sliders.js |
| askText | 13667 | 1 | — | 0190-sliders.js |
| withoutC | 13671 | 8 | — | 0190-sliders.js |
| applyPending | 13680 | 45 | — | 0190-sliders.js |
| compute | 13725 | 98 | — | 0190-sliders.js |
| autoView | 13823 | 50 | — | 0190-sliders.js |
| ctlRoom | 13874 | 4 | — | 0190-sliders.js |
| withoutRoom | 13879 | 5 | — | 0190-sliders.js |
| gifRoom | 13885 | 5 | — | 0190-sliders.js |
| niceStep | 13890 | 6 | — | 0190-sliders.js |
| engineNum | 13898 | 3 | — | 0190-sliders.js |
| fmt | 13902 | 7 | — | 0190-sliders.js |
| gridValues | 13911 | 8 | — | 0190-sliders.js |
| viewOk | 13920 | 4 | — | 0190-sliders.js |
| draw | 13924 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14035 | 27 | — | 0190-sliders.js |
| shortValue | 14064 | 10 | — | 0190-sliders.js |
| zoom | 14074 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14105 | 134 | — | 0190-sliders.js |
| showPoint | 14239 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14265 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14313 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14314 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14319 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14335 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14339 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14340 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14355 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14384 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14394 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14415 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14471 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14472 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14489 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14500 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14510 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14536 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14552 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14573 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14587 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14606 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14626 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14639 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14666 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14668 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14673 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14696 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14716 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14739 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14745 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14752 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14771 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14802 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14814 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14827 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14829 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14834 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14841 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14843 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14844 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14851 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14862 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14890 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14958 | 62 | — | 0230-area.js |
| syncAreaBox | 15021 | 8 | — | 0230-area.js |
| setAreaOpen | 15031 | 11 | — | 0230-area.js |
| revToggled | 15044 | 11 | — | 0230-area.js |
| revFailed | 15063 | 6 | — | 0230-area.js |
| revLit | 15069 | 1 | — | 0230-area.js |
| revTo3d | 15070 | 25 | — | 0230-area.js |
| revHint | 15097 | 13 | — | 0230-area.js |
| revReady | 15112 | 7 | — | 0230-area.js |
| buildShapes | 15123 | 27 | — | 0230-area.js |
| buildShapes2d | 15150 | 1 | — | 0230-area.js |
| drawShape2d | 15153 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15165 | 23 | — | 0230-area.js |
| areaG | 15188 | 1 | — | 0230-area.js |
| areaTyped | 15192 | 1 | — | 0230-area.js |
| areaPairChanged | 15193 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15265 | 16 | — | 0230-area.js |
| findCrossings | 15285 | 35 | — | 0230-area.js |
| crossingsOver | 15323 | 12 | — | 0230-area.js |
| niceNumber | 15337 | 14 | — | 0230-area.js |
| short | 15351 | 1 | — | 0230-area.js |
| numberPart | 15353 | 4 | — | 0230-area.js |
| splitRoots | 15358 | 8 | — | 0230-area.js |
| computeArea | 15369 | 11 | — | 0230-area.js |
| areaNotDrawn | 15381 | 10 | — | 0230-area.js |
| areaKey | 15392 | 4 | — | 0230-area.js |
| showAreaMode | 15396 | 7 | — | 0230-area.js |
| setAreaMode | 15403 | 11 | — | 0230-area.js |
| revealArea | 15415 | 9 | — | 0230-area.js |
| computeAreaOnly | 15425 | 75 | — | 0230-area.js |
| seriesY | 15502 | 11 | — | 0230-area.js |
| drawArea | 15513 | 88 | — | 0230-area.js |
| fmtK | 15602 | 5 | — | 0230-area.js |
| revState | 15608 | 4 | — | 0230-area.js |
| revUndoable | 15612 | 12 | — | 0230-area.js |
| revRestore | 15624 | 7 | — | 0230-area.js |
| revOpen | 15632 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15652 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15654 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15659 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15671 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15674 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15689 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15723 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15730 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15738 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15759 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15769 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15773 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15828 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15830 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15968 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15995 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16078 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16222 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16254 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16267 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16283 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16284 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16286 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16298 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16311 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16318 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16322 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16333 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16539 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16556 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16721 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16739 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16742 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16766 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16786 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16793 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16818 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16831 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16897 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17010 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17045 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17058 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17088 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17110 | 1 | — | 0260-volume.js |
| shapeTo3d | 17112 | 7 | — | 0260-volume.js |
| buildVolume3d | 17119 | 143 | — | 0260-volume.js |
| volumeAuto | 17264 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17276 | 6 | — | 0260-volume.js |
| drawSphere | 17284 | 26 | — | 0260-volume.js |
| clearVolume | 17311 | 8 | — | 0260-volume.js |
| setVolumeShade | 17321 | 15 | — | 0260-volume.js |
| solidNow | 17344 | 7 | — | 0260-volume.js |
| showSolidValues | 17351 | 17 | — | 0260-volume.js |
| solidRefresh | 17369 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17374 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17381 | 30 | — | 0260-volume.js |
| volumeSetup | 17412 | 10 | — | 0260-volume.js |
| realRegion | 17432 | 10 | — | 0260-volume.js |
| findRealRegion | 17442 | 58 | — | 0260-volume.js |
| signChanges | 17501 | 9 | — | 0260-volume.js |
| polar | 17510 | 1 | — | 0260-volume.js |
| regionExpr | 17513 | 6 | — | 0260-volume.js |
| regionNumeric | 17521 | 10 | — | 0260-volume.js |
| regionDigits | 17532 | 1 | — | 0260-volume.js |
| regionExact | 17538 | 1 | — | 0260-volume.js |
| regionIntegral | 17541 | 9 | — | 0260-volume.js |
| aboutValue | 17551 | 1 | — | 0260-volume.js |
| computeVolume | 17554 | 32 | — | 0260-volume.js |
| encOffer | 17589 | 9 | — | 0260-volume.js |
| computeSurface | 17600 | 64 | — | 0260-volume.js |
| encD | 17687 | 1 | — | 0260-volume.js |
| encGrid | 17689 | 5 | — | 0260-volume.js |
| encParts | 17695 | 22 | — | 0260-volume.js |
| encEdge | 17719 | 14 | — | 0260-volume.js |
| nearSimples | 17734 | 12 | — | 0260-volume.js |
| nearSimple | 17746 | 1 | — | 0260-volume.js |
| shiftSq | 17748 | 1 | — | 0260-volume.js |
| encValues | 17750 | 1 | — | 0260-volume.js |
| encRound | 17752 | 39 | — | 0260-volume.js |
| encRect | 17793 | 33 | — | 0260-volume.js |
| encSum | 17828 | 28 | — | 0260-volume.js |
| encNumeric | 17858 | 6 | — | 0260-volume.js |
| encText | 17865 | 12 | — | 0260-volume.js |
| encExpr | 17879 | 13 | — | 0260-volume.js |
| encIntegral | 17894 | 20 | — | 0260-volume.js |
| encRegion | 17917 | 34 | — | 0260-volume.js |
| computeEnclosed | 17952 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18042 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18043 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18056 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18068 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18091 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18191 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18264 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18281 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18281 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18283 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18290 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18305 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18313 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18319 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18353 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18363 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18375 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18459 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18465 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18474 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18546 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18548 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18557 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18582 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18613 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18679 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18699 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18712 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18723 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18724 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18780 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18781 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18787 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18811 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18820 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18851 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18858 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18861 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18868 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18886 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18890 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18914 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18921 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18926 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18927 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19111 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19124 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19174 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19182 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19198 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19232 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19250 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19251 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19258 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19264 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19276 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19281 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19296 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19315 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19336 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19386 | 10 | — | 0290-3d-plot-1.js |
| labText | 19397 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19400 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19401 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19412 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19427 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19432 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19451 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19466 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19495 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19497 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19499 | 1 | — | 0290-3d-plot-1.js |
| digits | 19501 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19511 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19515 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19522 | 29 | — | 0290-3d-plot-1.js |
| digText | 19552 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19561 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19563 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19565 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19569 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19581 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19661 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19670 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19686 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19693 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19866 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19893 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19922 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19943 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19955 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19968 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19981 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20039 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20042 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20071 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20149 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20180 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20221 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20266 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20273 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20279 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20288 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20293 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20299 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20300 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20301 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20305 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20306 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20307 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20315 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20367 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20391 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20448 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20478 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20509 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20533 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20540 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20595 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20602 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20813 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20832 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20875 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20878 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20879 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20881 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20885 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20891 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21006 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21055 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21075 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21210 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21223 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21280 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21401 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21566 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21609 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21809 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21830 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21832 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21843 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21862 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21893 | 1 | — | 0310-3d-plot-3.js |
| pp | 21895 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21898 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21905 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21915 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21922 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21960 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22000 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22008 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22015 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22045 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22047 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22054 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22071 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22085 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22160 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22275 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22345 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22374 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22427 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22452 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22511 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22523 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22775 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22779 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23562 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23575 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23596 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23627 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23850 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23866 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23872 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23884 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23930 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23944 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23964 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23987 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24011 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24032 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24047 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24067 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24093 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24103 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24127 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24140 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24166 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24703 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24709 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24711 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24730 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24788 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24792 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24798 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24806 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24818 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25028 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25030 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25056 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25063 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25075 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25084 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25104 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25127 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25133 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25137 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25156 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25194 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25238 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25272 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25275 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25283 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25295 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25308 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25320 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25331 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25350 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25363 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25385 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25392 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25404 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25409 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25454 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25482 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25497 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25534 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25602 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25822 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25847 | 14 | — | 0380-user-definitions.js |
| noteNames | 25862 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25881 | 8 | — | 0380-user-definitions.js |
| noArgument | 25890 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25891 | 27 | — | 0380-user-definitions.js |
| renameDef | 25922 | 9 | — | 0380-user-definitions.js |
| defsNow | 25932 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25938 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25954 | 1 | — | 0380-user-definitions.js |
| openDefs | 25955 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26099 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26107 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26126 | 9 | — | 0390-exchange-rates.js |
| openRates | 26135 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26169 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26179 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26180 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26189 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26200 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26210 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26254 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26275 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26287 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26300 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26313 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26314 | 28 | — | 0400-history-search-selection.js |
| selKey | 26347 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26348 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26372 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26397 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26405 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26434 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26442 | 12 | — | 0400-history-search-selection.js |
| selMore | 26454 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26527 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26532 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26544 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26545 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26561 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26570 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26595 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26620 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26634 | 7 | — | 0410-memory-keys.js |
| showMemory | 26641 | 9 | — | 0410-memory-keys.js |
| memOp | 26656 | 18 | memory | 0410-memory-keys.js |
| memRecall | 26674 | 3 | — | 0410-memory-keys.js |
| memAdd | 26677 | 22 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26738 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26743 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26760 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26770 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26776 | 5 | — | 0420-what-is-new.js |
| closeNews | 26783 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26784 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26835 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26858 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26859 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26862 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26873 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26875 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26904 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26914 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26919 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26928 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26978 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26980 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26996 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27005 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27014 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27032 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27054 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27072 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27081 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27098 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27101 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27107 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27116 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27126 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27137 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27161 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27182 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27183 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27197 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27203 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27209 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27224 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27328 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27335 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27363 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27369 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27378 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27385 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27392 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27394 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27400 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27405 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27410 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27411 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27412 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27421 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27426 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27437 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27444 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27468 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27471 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27488 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27519 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27526 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27529 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27532 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27536 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27547 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27566 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27785 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27803 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27805 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27813 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27816 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27825 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27832 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27839 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27867 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27868 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27872 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27884 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27898 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27960 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27993 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28081 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28094 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28127 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28191 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28193 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28231 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28262 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28284 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28343 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28353 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28363 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28461 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28535 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28584 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28658 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28698 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28704 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28762 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28771 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28791 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28795 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28799 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28845 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28860 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28864 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28870 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28876 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28922 | 1 | — | 0450-conversion.js |
| fuelFrom | 28923 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28926 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28945 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28947 | 5 | — | 0460-statistics-1.js |
| statNum | 28953 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28968 | 5 | — | 0460-statistics-1.js |
| statVal | 28977 | 4 | — | 0460-statistics-1.js |
| statPlain | 28989 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29000 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29012 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29024 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29037 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29044 | 4 | — | 0460-statistics-1.js |
| statMedian | 29054 | 1 | — | 0460-statistics-1.js |
| statSum | 29058 | 5 | — | 0460-statistics-1.js |
| statOne | 29064 | 17 | — | 0460-statistics-1.js |
| allSame | 29084 | 1 | — | 0460-statistics-1.js |
| statLine | 29087 | 17 | — | 0460-statistics-1.js |
| statR2 | 29106 | 10 | — | 0460-statistics-1.js |
| statModels | 29117 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29236 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29249 | 20 | — | 0460-statistics-1.js |
| slipKey | 29297 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29299 | 155 | — | 0460-statistics-1.js |
| importDecode | 29469 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29486 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29507 | 7 | — | 0460-statistics-1.js |
| importParse | 29515 | 33 | — | 0460-statistics-1.js |
| importFailText | 29548 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29559 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29574 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29649 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29673 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29679 | 2 | — | 0460-statistics-1.js |
| noteWord | 29683 | 1 | — | 0460-statistics-1.js |
| noteUses | 29685 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29699 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30373 | 9 | — | 0460-statistics-1.js |
| DISTS | 30383 | 7 | — | 0460-statistics-1.js |
| distCheck | 30392 | 7 | — | 0460-statistics-1.js |
| distPdf | 30400 | 14 | — | 0460-statistics-1.js |
| distMoments | 30435 | 7 | — | 0470-statistics-2.js |
| distRange | 30442 | 8 | — | 0470-statistics-2.js |
| distExpr | 30456 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30473 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30516 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30544 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30560 | 8 | — | 0470-statistics-2.js |
| tickNum | 30568 | 1 | — | 0470-statistics-2.js |
| binStep | 30572 | 10 | — | 0470-statistics-2.js |
| statPoly | 30583 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30604 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30606 | 1 | — | 0470-statistics-2.js |
| statsNow | 30612 | 1 | — | 0470-statistics-2.js |
| statsWith | 30619 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30631 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30654 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30668 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31406 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31793 | 1 | — | 0480-tools-1.js |
| toolMatches | 31794 | 6 | — | 0480-tools-1.js |
| toolTexts | 31805 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31818 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31827 | 4 | — | 0480-tools-1.js |
| toolMoment | 31836 | 1 | — | 0480-tools-1.js |
| toolCopy | 31837 | 1 | — | 0480-tools-1.js |
| toolKeep | 31838 | 1 | — | 0480-tools-1.js |
| toolMemo | 31840 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31841 | 1 | — | 0480-tools-1.js |
| itApi | 31842 | 8 | — | 0480-tools-1.js |
| loadCAD | 31851 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31857 | 4 | — | 0480-tools-1.js |
| cadApi | 31861 | 12 | — | 0480-tools-1.js |
| openCAD | 31873 | 4 | — | 0480-tools-1.js |
| pickCad | 31879 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31904 | 8 | — | 0480-tools-1.js |
| cadArrived | 31912 | 26 | — | 0480-tools-1.js |
| loadAR | 31939 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31942 | 4 | — | 0480-tools-1.js |
| arApi | 31948 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31955 | 3 | — | 0480-tools-1.js |
| loadTech | 31961 | 4 | — | 0480-tools-1.js |
| jsonOf | 31965 | 1 | — | 0480-tools-1.js |
| techApi | 31966 | 23 | — | 0480-tools-1.js |
| openTech | 31989 | 3 | — | 0480-tools-1.js |
| addToolLine | 31994 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32009 | 1 | — | 0480-tools-1.js |
| itKindOf | 32014 | 15 | — | 0480-tools-1.js |
| itWork | 32029 | 4 | — | 0480-tools-1.js |
| itPreview | 32034 | 8 | — | 0480-tools-1.js |
| itCommit | 32043 | 11 | — | 0480-tools-1.js |
| updateItBand | 32057 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32073 | 3 | — | 0480-tools-1.js |
| useTool | 32076 | 11 | — | 0480-tools-1.js |
| toolRow | 32087 | 5 | — | 0480-tools-1.js |
| openTools | 32092 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32158 | 2 | — | 0480-tools-1.js |
| PV | 32161 | 23 | — | 0480-tools-1.js |
| PHYS | 32186 | 144 | — | 0480-tools-1.js |
| sigDigits | 32331 | 8 | — | 0480-tools-1.js |
| sigRound | 32341 | 13 | — | 0480-tools-1.js |
| unitShow | 32355 | 1 | — | 0480-tools-1.js |
| supNum | 32356 | 1 | — | 0480-tools-1.js |
| unitDim | 32359 | 8 | — | 0480-tools-1.js |
| physValue | 32369 | 15 | — | 0480-tools-1.js |
| physParse | 32385 | 6 | — | 0480-tools-1.js |
| physSolve | 32392 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32433 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32634 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32635 | 1 | — | 0480-tools-1.js |
| prRng | 32638 | 5 | — | 0480-tools-1.js |
| prGcd | 32643 | 1 | — | 0480-tools-1.js |
| prQ | 32644 | 1 | — | 0480-tools-1.js |
| prQtext | 32645 | 1 | — | 0480-tools-1.js |
| prPoly | 32648 | 9 | — | 0480-tools-1.js |
| prMake | 32658 | 75 | — | 0480-tools-1.js |
| prSteps | 32734 | 1 | — | 0480-tools-1.js |
| prAsk | 32735 | 6 | — | 0480-tools-1.js |
| prAnswer | 32742 | 8 | — | 0480-tools-1.js |
| prParts | 32751 | 7 | — | 0480-tools-1.js |
| prJudge | 32759 | 23 | — | 0480-tools-1.js |
| prHint | 32783 | 11 | — | 0480-tools-1.js |
| prRedo | 32794 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32795 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32796 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32800 | 2 | — | 0480-tools-1.js |
| prIsIT | 32802 | 1 | — | 0480-tools-1.js |
| prSub | 32803 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32804 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32805 | 76 | — | 0480-tools-1.js |
| prAskIT | 32881 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32907 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32919 | 18 | — | 0480-tools-1.js |
| prHintIT | 32938 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32966 | 32 | — | 0480-tools-1.js |
| itGoName | 33114 | 6 | — | 0490-tools-2.js |
| itGo | 33120 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33125 | 23 | — | 0490-tools-2.js |
| openITIndex | 33148 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33162 | 13 | — | 0490-tools-2.js |
| prPrint | 33175 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33185 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33295 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33379 | 1 | — | 0490-tools-2.js |
| cardOf | 33388 | 1 | — | 0490-tools-2.js |
| levelName | 33389 | 1 | — | 0490-tools-2.js |
| openLearn | 33390 | 30 | — | 0490-tools-2.js |
| cardGraph | 33421 | 34 | — | 0490-tools-2.js |
| cardExample | 33459 | 18 | — | 0490-tools-2.js |
| cardSection | 33477 | 1 | — | 0490-tools-2.js |
| symLearned | 33494 | 1 | — | 0490-tools-2.js |
| symDictInto | 33495 | 26 | — | 0490-tools-2.js |
| symExample | 33525 | 7 | — | 0490-tools-2.js |
| symSlider | 33533 | 25 | — | 0490-tools-2.js |
| openSymCard | 33559 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33586 | 33 | — | 0490-tools-2.js |
| openCard | 33620 | 34 | — | 0490-tools-2.js |
| autoArgs | 33655 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33665 | 27 | — | 0490-tools-2.js |
| keyWhere | 33696 | 8 | — | 0490-tools-2.js |
| howShown | 33704 | 1 | — | 0490-tools-2.js |
| howGo | 33705 | 1 | — | 0490-tools-2.js |
| howRow | 33706 | 9 | — | 0490-tools-2.js |
| cardForLine | 33716 | 24 | — | 0490-tools-2.js |
| cardKeys | 33741 | 1 | — | 0490-tools-2.js |
| cardHow | 33746 | 7 | — | 0490-tools-2.js |
| lsE | 33754 | 1 | — | 0490-tools-2.js |
| lsS | 33755 | 1 | — | 0490-tools-2.js |
| ownText | 33757 | 1 | — | 0490-tools-2.js |
| lessonFill | 33768 | 10 | — | 0490-tools-2.js |
| prHow | 33780 | 1 | — | 0490-tools-2.js |
| unitSheet | 33783 | 10 | — | 0490-tools-2.js |
| newestLine | 33796 | 1 | — | 0490-tools-2.js |
| openToolId | 33797 | 1 | — | 0490-tools-2.js |
| open3dTry | 33798 | 7 | — | 0490-tools-2.js |
| needLine | 33805 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33806 | 36 | — | 0490-tools-2.js |
| openAppCard | 33842 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33861 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33866 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33874 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33886 | 8 | — | 0500-lists.js |
| openLists | 33894 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33904 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33971 | 2 | — | 0510-result-actions.js |
| copyActs | 33973 | 1 | — | 0510-result-actions.js |
| valueSheet | 33974 | 6 | — | 0510-result-actions.js |
| resultSheet | 33988 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34001 | 7 | — | 0510-result-actions.js |
| keepResult | 34015 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34188 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34393 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34430 | 11 | — | 0520-settings.js |
| fitBar | 34447 | 8 | — | 0520-settings.js |
| fitEntry | 34465 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34481 | 10 | — | 0520-settings.js |
| precisionSheet | 34492 | 14 | — | 0520-settings.js |
| cycle | 34506 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34532 | 5 | — | 0530-about.js |
| shareApp | 34538 | 6 | — | 0530-about.js |
| sendFeedback | 34546 | 9 | — | 0530-about.js |
| openAbout | 34555 | 51 | — | 0530-about.js |
| loadLicenses | 34607 | 10 | — | 0530-about.js |
| openLicenses | 34617 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34647 | 1 | — | 0540-pro.js |
| proPrompt | 34653 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34690 | 5 | — | 0540-pro.js |
| openTerms | 34698 | 1 | — | 0540-pro.js |
| cautionLine | 34704 | 4 | — | 0540-pro.js |
| joinSentences | 34709 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34714 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34726 | 1 | — | 0540-pro.js |
| PRO_LINE | 34728 | 24 | — | 0540-pro.js |
| PRO_INFO | 34753 | 32 | — | 0540-pro.js |
| proFeatures | 34789 | 7 | — | 0540-pro.js |
| proIco | 34819 | 6 | — | 0540-pro.js |
| freeFeatures | 34826 | 6 | — | 0540-pro.js |
| openPro | 34832 | 7 | — | 0540-pro.js |
| proStrip | 34843 | 18 | — | 0540-pro.js |
| fillPro | 34861 | 78 | — | 0540-pro.js |
| buyPro | 34939 | 4 | — | 0540-pro.js |
| restorePro | 34943 | 5 | — | 0540-pro.js |
| proChanged | 34949 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34965 | 30 | — | 0550-export.js |
| plainNumber | 35000 | 4 | — | 0550-export.js |
| clearHistImport | 35012 | 4 | histImport | 0550-export.js |
| importHistory | 35016 | 6 | histImport | 0550-export.js |
| csvContext | 35037 | 6 | — | 0550-export.js |
| readContext | 35043 | 13 | — | 0550-export.js |
| mapSnapshot | 35056 | 1 | — | 0550-export.js |
| fitFormOk | 35061 | 1 | — | 0550-export.js |
| histArith | 35062 | 1 | — | 0550-export.js |
| histValueOk | 35063 | 1 | — | 0550-export.js |
| saysExact | 35066 | 1 | — | 0550-export.js |
| keptValueOk | 35067 | 1 | — | 0550-export.js |
| histDec | 35075 | 1 | — | 0550-export.js |
| histKindCell | 35083 | 1 | — | 0550-export.js |
| histValueCell | 35091 | 1 | — | 0550-export.js |
| histSolFits | 35094 | 9 | — | 0550-export.js |
| histValueFits | 35106 | 21 | — | 0550-export.js |
| histToolFromFile | 35131 | 15 | — | 0550-export.js |
| withZeros | 35148 | 1 | — | 0550-export.js |
| histKeyExpr | 35149 | 1 | — | 0550-export.js |
| histFromComma | 35151 | 7 | — | 0550-export.js |
| histFromFile | 35162 | 6 | — | 0550-export.js |
| histExprFromFile | 35171 | 4 | — | 0550-export.js |
| histMinute | 35177 | 1 | — | 0550-export.js |
| histFileSame | 35190 | 23 | — | 0550-export.js |
| histAnswerKey | 35216 | 6 | — | 0550-export.js |
| histSameLine | 35225 | 2 | — | 0550-export.js |
| renumberRead | 35231 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35246 | 6 | — | 0550-export.js |
| parseHistoryFile | 35253 | 93 | — | 0550-export.js |
| histCsvKey | 35371 | 1 | — | 0550-export.js |
| readHistoryFile | 35380 | 85 | histPinned | 0550-export.js |
| historyFileText | 35469 | 1 | — | 0550-export.js |
| exportHistory | 35472 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35503 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35508 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35516 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35526 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35532 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35541 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35559 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35589 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35612 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35619 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35654 | 7 | — | 0570-back-pause.js |
| resetKeys | 35665 | 5 | — | 0570-back-pause.js |
| resetSheet | 35670 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35695 | 12 | — | 0570-back-pause.js |
| undoReady | 35709 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35713 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35715 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35718 | 7 | — | 0570-back-pause.js |
| resetAll | 35725 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35755 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35764 | 23 | — | 0570-back-pause.js |
| defsOf | 35787 | 1 | — | 0570-back-pause.js |
| namesGone | 35789 | 10 | — | 0570-back-pause.js |
| putBackLater | 35802 | 7 | — | 0570-back-pause.js |
| lostSheet | 35811 | 10 | — | 0570-back-pause.js |
| resetUndo | 35821 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35882 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35891 | 4 | — | 0570-back-pause.js |
| plainObj | 35895 | 1 | — | 0570-back-pause.js |
| keptInner | 35897 | 1 | — | 0570-back-pause.js |
| nameOk | 35899 | 1 | — | 0570-back-pause.js |
| textOk | 35900 | 1 | — | 0570-back-pause.js |
| defVarOk | 35901 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35902 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35905 | 2 | — | 0570-back-pause.js |
| backupValue | 35908 | 57 | — | 0570-back-pause.js |
| backupCheck | 35968 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36017 | 4 | — | 0570-back-pause.js |
| utf8Size | 36042 | 10 | — | 0570-back-pause.js |
| megabytes | 36052 | 1 | — | 0570-back-pause.js |
| groupedInt | 36053 | 1 | — | 0570-back-pause.js |
| backupOver | 36055 | 35 | — | 0570-back-pause.js |
| backupData | 36091 | 24 | — | 0570-back-pause.js |
| backupExport | 36115 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36152 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36166 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36184 | 13 | — | 0570-back-pause.js |
| backupArrived | 36198 | 7 | — | 0570-back-pause.js |
| backupSheet | 36206 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36236 | 1 | — | 0570-back-pause.js |
| defineEach | 36238 | 12 | — | 0570-back-pause.js |
| backupApply | 36250 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36301 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36302 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36335 | 3 | — | 0580-boot.js |
| activeSkin | 36338 | 1 | — | 0580-boot.js |
| skinFace | 36340 | 6 | — | 0580-boot.js |
| openSettingAt | 36347 | 8 | — | 0580-boot.js |
| openThemes | 36356 | 5 | — | 0580-boot.js |
| closeSkinTip | 36366 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36367 | 21 | skinTip | 0580-boot.js |
| tellBars | 36391 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36401 | 7 | — | 0580-boot.js |
| addKeyHint | 36409 | 4 | — | 0580-boot.js |
| syncKeyHints | 36413 | 6 | — | 0580-boot.js |
| fitKeyHints | 36421 | 13 | — | 0580-boot.js |
| applyTheme | 36435 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36466 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36490 | 20 | — | 0580-boot.js |
| chooseLanguage | 36513 | 5 | — | 0580-boot.js |
| langAutoLabel | 36519 | 5 | — | 0580-boot.js |
| langAutoNote | 36524 | 1 | — | 0580-boot.js |
| setLanguage | 36525 | 25 | — | 0580-boot.js |
| boot | 36574 | 28 | — | 0580-boot.js |
| startupMark | 36607 | 8 | — | 0580-boot.js |
| startEngine | 36615 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
