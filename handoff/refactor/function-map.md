# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,688、ページの関数の一番上の関数 1,623、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22791 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30684 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29715 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24178 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5047 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22535 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25614 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27582 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13414 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34204 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16345 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24830 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21621 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32449 | 193 | tools | 0480-tools-1.js |
| openWhole | 8799 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18939 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31422 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20614 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19705 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16568 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21413 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29315 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11152 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32202 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17131 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25967 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16090 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4521 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15842 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14117 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11315 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1731 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2723 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27816 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1597 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10529 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1738 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2228 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2464 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26137 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7928 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2688 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26265 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29588 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1735 | 47 | 2 | keepLine, releaseKept |
| histSel | 1713 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1740 | 7 | 2 | liveCell, liveCellOff |
| page | 2022 | 7 | 2 | setPage, settingsChanged |
| sugData | 12235 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1715 | 5 | 2 | memAdd, memOp |
| backupTip | 36316 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1713 | 4 | 2 | closeNews, showNews |
| fromBand | 1741 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5011 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5011 | 3 | 2 | commit, commitWork |
| skinTip | 36381 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1713 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1740 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1811 | 2 | 2 | autoFold, foldKeys |
| refitT | 779 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 860 | 1 | 2 | openSettings, saveSettings |
| livePending | 1739 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5011 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11692 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12235 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35025 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27020 | 4 | 1 | digitsMark |
| histReveal | 1744 | 3 | 1 | revealHistLine |
| pinch | 1871 | 3 | 1 | bindPinch |
| engineName | 34538 | 3 | 1 | startEngine |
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
| hasConstant | 7400 | 4 | — | 0120-giac-3.js |
| rowValue | 7405 | 9 | — | 0120-giac-3.js |
| insertText | 7417 | 1 | — | 0120-giac-3.js |
| wrapValue | 7418 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7421 | 7 | — | 0120-giac-3.js |
| roundHowText | 7429 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7435 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7441 | 1 | — | 0120-giac-3.js |
| sureZeros | 7446 | 5 | — | 0120-giac-3.js |
| farFrom | 7452 | 8 | — | 0120-giac-3.js |
| halfUlp | 7461 | 1 | — | 0120-giac-3.js |
| keptValue | 7469 | 8 | — | 0120-giac-3.js |
| applyUnc | 7479 | 1 | — | 0120-giac-3.js |
| settlePM | 7484 | 1 | — | 0120-giac-3.js |
| settleUnc | 7489 | 22 | — | 0120-giac-3.js |
| pmRight | 7528 | 1 | — | 0120-giac-3.js |
| lossKind | 7529 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7544 | 1 | — | 0120-giac-3.js |
| lossFound | 7547 | 18 | — | 0120-giac-3.js |
| settleLoss | 7567 | 34 | — | 0120-giac-3.js |
| lossPreview | 7603 | 6 | — | 0120-giac-3.js |
| decParts | 7611 | 1 | — | 0120-giac-3.js |
| sigDigits | 7613 | 1 | — | 0120-giac-3.js |
| roundSig | 7615 | 1 | — | 0120-giac-3.js |
| decAgree | 7617 | 1 | — | 0120-giac-3.js |
| curPrecision | 7619 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7623 | 1 | — | 0120-giac-3.js |
| ansBack | 7639 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7657 | 1 | — | 0120-giac-3.js |
| bigGet | 7663 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7666 | 1 | — | 0120-giac-3.js |
| bigTried | 7667 | 1 | — | 0120-giac-3.js |
| hpGet | 7668 | 1 | — | 0120-giac-3.js |
| selUnc | 7672 | 5 | — | 0120-giac-3.js |
| lineUsable | 7678 | 1 | — | 0120-giac-3.js |
| refApprox | 7680 | 7 | — | 0120-giac-3.js |
| refineRefs | 7691 | 36 | — | 0120-giac-3.js |
| askExact | 7733 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7741 | 10 | — | 0120-giac-3.js |
| knowSure | 7753 | 26 | — | 0120-giac-3.js |
| sureRefs | 7780 | 6 | — | 0120-giac-3.js |
| lineAgain | 7791 | 1 | — | 0120-giac-3.js |
| ungrouped | 7792 | 1 | — | 0120-giac-3.js |
| bigExact | 7793 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7834 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7846 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7852 | 4 | — | 0120-giac-3.js |
| insertResult | 7857 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7895 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7904 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7906 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7912 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7913 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7921 | 1 | — | 0120-giac-3.js |
| renderHistory | 7929 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7968 | 4 | — | 0120-giac-3.js |
| drawOlder | 7972 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7987 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7991 | 12 | — | 0120-giac-3.js |
| historyItem | 8004 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8067 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8093 | 16 | — | 0120-giac-3.js |
| oneItems | 8115 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8116 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8117 | 11 | — | 0120-giac-3.js |
| oneLines | 8128 | 14 | — | 0120-giac-3.js |
| edgeFade | 8144 | 6 | — | 0120-giac-3.js |
| fadeSel | 8154 | 1 | — | 0120-giac-3.js |
| fadesIn | 8155 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8168 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8177 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8203 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8254 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8255 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8263 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8297 | 93 | — | 0120-giac-3.js |
| functionOfX | 8393 | 8 | — | 0120-giac-3.js |
| outerParens | 8402 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8421 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8480 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8490 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8500 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8513 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8517 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8529 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8531 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8544 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8547 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8567 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8573 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8574 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8581 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8611 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8612 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8616 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8634 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8752 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8799 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8985 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9047 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9079 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9100 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10214 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10228 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10231 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10237 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10238 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10255 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10259 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10260 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10272 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10282 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10344 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10384 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10513 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10555 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10562 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10563 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10575 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10576 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10577 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10578 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10584 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10610 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10618 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10684 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10726 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10735 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10744 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10753 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10763 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10777 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10793 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10798 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10810 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10811 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10813 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10816 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10822 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10835 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10836 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10838 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10845 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10863 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10874 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10879 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10893 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10909 | 6 | — | 0150-a-line-of-the.js |
| memPut | 10916 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 10924 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10925 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10974 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10976 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11020 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11038 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11046 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11067 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11068 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11081 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11097 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11131 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11147 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11152 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11307 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11316 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11334 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11343 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11364 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11370 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11391 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11397 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11407 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11422 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11454 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11459 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11498 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11527 | 17 | — | 0150-a-line-of-the.js |
| panel | 11546 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11591 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11664 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11672 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11693 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11698 | 14 | — | 0160-examples.js |
| runStarter | 11712 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11722 | 1 | — | 0160-examples.js |
| useExample | 11864 | 5 | — | 0160-examples.js |
| openExamples | 11869 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11903 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11938 | 7 | — | 0170-catalogs.js |
| catName | 11982 | 1 | — | 0170-catalogs.js |
| openCatalog | 12101 | 73 | — | 0170-catalogs.js |
| catalogRow | 12174 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12208 | 11 | — | 0170-catalogs.js |
| useItem | 12219 | 5 | — | 0170-catalogs.js |
| unitText | 12261 | 5 | — | 0170-catalogs.js |
| loadSugData | 12266 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12273 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12301 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12317 | 15 | — | 0170-catalogs.js |
| unitsIn | 12334 | 14 | — | 0170-catalogs.js |
| unitNote | 12348 | 1 | — | 0170-catalogs.js |
| conversionChips | 12383 | 13 | — | 0170-catalogs.js |
| nameChips | 12398 | 40 | — | 0170-catalogs.js |
| unitCategory | 12439 | 4 | — | 0170-catalogs.js |
| showSuggest | 12443 | 11 | — | 0170-catalogs.js |
| applySuggest | 12455 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12476 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12518 | 62 | — | 0170-catalogs.js |
| argContext | 12585 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12603 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12639 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12667 | 1 | — | 0180-plot.js |
| topParts | 12669 | 12 | — | 0180-plot.js |
| topEquals | 12682 | 9 | — | 0180-plot.js |
| polarText | 12692 | 1 | — | 0180-plot.js |
| lineItems | 12694 | 28 | — | 0180-plot.js |
| equal2dKey | 12726 | 1 | — | 0180-plot.js |
| equal2dFor | 12727 | 9 | — | 0180-plot.js |
| plotItems | 12736 | 7 | — | 0180-plot.js |
| itemDefines | 12746 | 1 | — | 0180-plot.js |
| boxKind | 12761 | 1 | — | 0180-plot.js |
| tRange | 12763 | 1 | — | 0180-plot.js |
| sampleCurve | 12765 | 27 | — | 0180-plot.js |
| marchCells | 12794 | 48 | — | 0180-plot.js |
| gridAxis | 12842 | 1 | — | 0180-plot.js |
| computeImplicit | 12844 | 50 | — | 0180-plot.js |
| implicitWindow | 12895 | 8 | — | 0180-plot.js |
| shownExpr | 12906 | 1 | — | 0180-plot.js |
| setItems | 12907 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12947 | 1 | — | 0190-sliders.js |
| sliderLetters | 12949 | 10 | — | 0190-sliders.js |
| withSliders | 12960 | 8 | — | 0190-sliders.js |
| sliderOf | 12971 | 9 | — | 0190-sliders.js |
| sliderSet | 12980 | 5 | — | 0190-sliders.js |
| sliderValues | 12985 | 5 | — | 0190-sliders.js |
| sliderShown | 12990 | 1 | — | 0190-sliders.js |
| sliderBox | 12993 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13121 | 22 | — | 0190-sliders.js |
| sliderGif | 13145 | 39 | — | 0190-sliders.js |
| frameWithBand | 13185 | 12 | — | 0190-sliders.js |
| closedCurve | 13199 | 6 | — | 0190-sliders.js |
| selfCrossings | 13211 | 35 | — | 0190-sliders.js |
| crossesItself | 13246 | 38 | — | 0190-sliders.js |
| overlapShare | 13287 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13323 | 1 | — | 0190-sliders.js |
| curveValue | 13324 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13340 | 23 | — | 0190-sliders.js |
| computeCurves | 13363 | 12 | — | 0190-sliders.js |
| curvesBox | 13376 | 8 | — | 0190-sliders.js |
| drawCurves | 13384 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13404 | 10 | — | 0190-sliders.js |
| openPlot | 13414 | 207 | — | 0190-sliders.js |
| openPlotWith | 13629 | 30 | — | 0190-sliders.js |
| askEngine | 13664 | 4 | — | 0190-sliders.js |
| askNumber | 13673 | 4 | — | 0190-sliders.js |
| askText | 13679 | 1 | — | 0190-sliders.js |
| withoutC | 13683 | 8 | — | 0190-sliders.js |
| applyPending | 13692 | 45 | — | 0190-sliders.js |
| compute | 13737 | 98 | — | 0190-sliders.js |
| autoView | 13835 | 50 | — | 0190-sliders.js |
| ctlRoom | 13886 | 4 | — | 0190-sliders.js |
| withoutRoom | 13891 | 5 | — | 0190-sliders.js |
| gifRoom | 13897 | 5 | — | 0190-sliders.js |
| niceStep | 13902 | 6 | — | 0190-sliders.js |
| engineNum | 13910 | 3 | — | 0190-sliders.js |
| fmt | 13914 | 7 | — | 0190-sliders.js |
| gridValues | 13923 | 8 | — | 0190-sliders.js |
| viewOk | 13932 | 4 | — | 0190-sliders.js |
| draw | 13936 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14047 | 27 | — | 0190-sliders.js |
| shortValue | 14076 | 10 | — | 0190-sliders.js |
| zoom | 14086 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14117 | 134 | — | 0190-sliders.js |
| showPoint | 14251 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14277 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14325 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14326 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14331 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14347 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14351 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14352 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14367 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14396 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14406 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14427 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14490 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14501 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14512 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14522 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14548 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14564 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14585 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14599 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14618 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14638 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14651 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14680 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14685 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14698 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14708 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14728 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14751 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14757 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14764 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14783 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14814 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14826 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14839 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14841 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14846 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14852 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14853 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14856 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14863 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14874 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14902 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14970 | 62 | — | 0230-area.js |
| syncAreaBox | 15033 | 8 | — | 0230-area.js |
| setAreaOpen | 15043 | 11 | — | 0230-area.js |
| revToggled | 15056 | 11 | — | 0230-area.js |
| revFailed | 15075 | 6 | — | 0230-area.js |
| revLit | 15081 | 1 | — | 0230-area.js |
| revTo3d | 15082 | 25 | — | 0230-area.js |
| revHint | 15109 | 13 | — | 0230-area.js |
| revReady | 15124 | 7 | — | 0230-area.js |
| buildShapes | 15135 | 27 | — | 0230-area.js |
| buildShapes2d | 15162 | 1 | — | 0230-area.js |
| drawShape2d | 15165 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15177 | 23 | — | 0230-area.js |
| areaG | 15200 | 1 | — | 0230-area.js |
| areaTyped | 15204 | 1 | — | 0230-area.js |
| areaPairChanged | 15205 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15277 | 16 | — | 0230-area.js |
| findCrossings | 15297 | 35 | — | 0230-area.js |
| crossingsOver | 15335 | 12 | — | 0230-area.js |
| niceNumber | 15349 | 14 | — | 0230-area.js |
| short | 15363 | 1 | — | 0230-area.js |
| numberPart | 15365 | 4 | — | 0230-area.js |
| splitRoots | 15370 | 8 | — | 0230-area.js |
| computeArea | 15381 | 11 | — | 0230-area.js |
| areaNotDrawn | 15393 | 10 | — | 0230-area.js |
| areaKey | 15404 | 4 | — | 0230-area.js |
| showAreaMode | 15408 | 7 | — | 0230-area.js |
| setAreaMode | 15415 | 11 | — | 0230-area.js |
| revealArea | 15427 | 9 | — | 0230-area.js |
| computeAreaOnly | 15437 | 75 | — | 0230-area.js |
| seriesY | 15514 | 11 | — | 0230-area.js |
| drawArea | 15525 | 88 | — | 0230-area.js |
| fmtK | 15614 | 5 | — | 0230-area.js |
| revState | 15620 | 4 | — | 0230-area.js |
| revUndoable | 15624 | 12 | — | 0230-area.js |
| revRestore | 15636 | 7 | — | 0230-area.js |
| revOpen | 15644 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15663 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15664 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15666 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15671 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15683 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15686 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15701 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15735 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15742 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15750 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15771 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15781 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15785 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15840 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15842 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15980 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16007 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16090 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16234 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16266 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16279 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16295 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16296 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16298 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16310 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16323 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16330 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16334 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16345 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16551 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16568 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16733 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16751 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16754 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16778 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16798 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16805 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16830 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16843 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16909 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17022 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17057 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17070 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17100 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17122 | 1 | — | 0260-volume.js |
| shapeTo3d | 17124 | 7 | — | 0260-volume.js |
| buildVolume3d | 17131 | 143 | — | 0260-volume.js |
| volumeAuto | 17276 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17288 | 6 | — | 0260-volume.js |
| drawSphere | 17296 | 26 | — | 0260-volume.js |
| clearVolume | 17323 | 8 | — | 0260-volume.js |
| setVolumeShade | 17333 | 15 | — | 0260-volume.js |
| solidNow | 17356 | 7 | — | 0260-volume.js |
| showSolidValues | 17363 | 17 | — | 0260-volume.js |
| solidRefresh | 17381 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17386 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17393 | 30 | — | 0260-volume.js |
| volumeSetup | 17424 | 10 | — | 0260-volume.js |
| realRegion | 17444 | 10 | — | 0260-volume.js |
| findRealRegion | 17454 | 58 | — | 0260-volume.js |
| signChanges | 17513 | 9 | — | 0260-volume.js |
| polar | 17522 | 1 | — | 0260-volume.js |
| regionExpr | 17525 | 6 | — | 0260-volume.js |
| regionNumeric | 17533 | 10 | — | 0260-volume.js |
| regionDigits | 17544 | 1 | — | 0260-volume.js |
| regionExact | 17550 | 1 | — | 0260-volume.js |
| regionIntegral | 17553 | 9 | — | 0260-volume.js |
| aboutValue | 17563 | 1 | — | 0260-volume.js |
| computeVolume | 17566 | 32 | — | 0260-volume.js |
| encOffer | 17601 | 9 | — | 0260-volume.js |
| computeSurface | 17612 | 64 | — | 0260-volume.js |
| encD | 17699 | 1 | — | 0260-volume.js |
| encGrid | 17701 | 5 | — | 0260-volume.js |
| encParts | 17707 | 22 | — | 0260-volume.js |
| encEdge | 17731 | 14 | — | 0260-volume.js |
| nearSimples | 17746 | 12 | — | 0260-volume.js |
| nearSimple | 17758 | 1 | — | 0260-volume.js |
| shiftSq | 17760 | 1 | — | 0260-volume.js |
| encValues | 17762 | 1 | — | 0260-volume.js |
| encRound | 17764 | 39 | — | 0260-volume.js |
| encRect | 17805 | 33 | — | 0260-volume.js |
| encSum | 17840 | 28 | — | 0260-volume.js |
| encNumeric | 17870 | 6 | — | 0260-volume.js |
| encText | 17877 | 12 | — | 0260-volume.js |
| encExpr | 17891 | 13 | — | 0260-volume.js |
| encIntegral | 17906 | 20 | — | 0260-volume.js |
| encRegion | 17929 | 34 | — | 0260-volume.js |
| computeEnclosed | 17964 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18054 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18055 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18068 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18080 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18101 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18103 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18203 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18276 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18293 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18293 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18295 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18302 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18317 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18325 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18331 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18365 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18375 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18387 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18471 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18477 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18486 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18558 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18560 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18569 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18594 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18625 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18691 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18711 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18724 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18735 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18736 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18742 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18792 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18793 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18799 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18823 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18832 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18863 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18870 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18873 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18880 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18898 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18902 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18926 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18933 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18938 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18939 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19123 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19136 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19186 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19194 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19210 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19244 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19262 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19263 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19270 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19276 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19288 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19293 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19308 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19327 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19348 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19398 | 10 | — | 0290-3d-plot-1.js |
| labText | 19409 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19412 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19413 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19424 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19439 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19444 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19463 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19478 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19507 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19509 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19511 | 1 | — | 0290-3d-plot-1.js |
| digits | 19513 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19523 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19527 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19534 | 29 | — | 0290-3d-plot-1.js |
| digText | 19564 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19573 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19575 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19577 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19581 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19593 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19673 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19682 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19698 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19705 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19878 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19905 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19934 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19955 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19967 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19980 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19993 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20051 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20054 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20083 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20161 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20192 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20233 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20278 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20285 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20291 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20300 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20305 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20311 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20312 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20313 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20317 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20318 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20319 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20327 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20379 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20403 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20460 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20490 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20521 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20545 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20552 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20607 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20614 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20825 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20844 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20887 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20890 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20891 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20893 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20897 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20903 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21018 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21067 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21087 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21222 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21235 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21292 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21413 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21578 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21621 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21821 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21842 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21844 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21855 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21874 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21905 | 1 | — | 0310-3d-plot-3.js |
| pp | 21907 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21910 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21917 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21927 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21934 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21972 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22012 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22020 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22027 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22057 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22059 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22066 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22083 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22097 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22172 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22287 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22357 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22386 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22439 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22464 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22523 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22535 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22787 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22791 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23574 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23587 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23608 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23639 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23862 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23878 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23884 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23896 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23942 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23956 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23976 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23999 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24023 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24044 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24059 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24079 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24105 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24115 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24139 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24152 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24178 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24715 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24721 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24723 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24742 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24800 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24804 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24810 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24818 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24830 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25034 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25037 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25040 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25041 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25042 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25068 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25075 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25087 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25096 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25116 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25139 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25145 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25149 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25168 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25206 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25250 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25284 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25286 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25287 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25293 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25295 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25307 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25320 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25332 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25343 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25362 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25375 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25397 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25404 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25416 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25421 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25466 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25494 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25509 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25546 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25614 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25834 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25859 | 14 | — | 0380-user-definitions.js |
| noteNames | 25874 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25893 | 8 | — | 0380-user-definitions.js |
| noArgument | 25902 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25903 | 27 | — | 0380-user-definitions.js |
| renameDef | 25934 | 9 | — | 0380-user-definitions.js |
| defsNow | 25944 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25950 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25966 | 1 | — | 0380-user-definitions.js |
| openDefs | 25967 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26111 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26119 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26138 | 9 | — | 0390-exchange-rates.js |
| openRates | 26147 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26181 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26191 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26192 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26201 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26212 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26222 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26266 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26287 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26299 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26312 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26325 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26326 | 28 | — | 0400-history-search-selection.js |
| selKey | 26359 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26360 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26384 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26409 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26417 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26446 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26454 | 12 | — | 0400-history-search-selection.js |
| selMore | 26466 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26539 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26544 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26556 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26557 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26573 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26582 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26607 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26632 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26646 | 7 | — | 0410-memory-keys.js |
| showMemory | 26653 | 9 | — | 0410-memory-keys.js |
| memOp | 26668 | 18 | memory | 0410-memory-keys.js |
| memRecall | 26686 | 3 | — | 0410-memory-keys.js |
| memAdd | 26689 | 26 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26754 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26759 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26776 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26786 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26792 | 5 | — | 0420-what-is-new.js |
| closeNews | 26799 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26800 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26851 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26874 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26875 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26878 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26889 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26891 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26920 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26930 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26935 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26944 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26994 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26996 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27012 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27021 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27030 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27048 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27070 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27088 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27097 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27117 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27123 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27132 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27142 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27153 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27177 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27198 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27199 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27213 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27219 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27225 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27240 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27344 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27351 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27379 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27385 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27394 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27401 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27408 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27410 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27416 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27421 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27426 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27427 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27428 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27437 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27442 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27453 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27460 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27484 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27487 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27504 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27535 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27542 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27545 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27548 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27552 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27563 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27582 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27801 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27819 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27821 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27829 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27832 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27841 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27848 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27855 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27883 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27884 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27888 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27900 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27914 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27976 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28009 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28097 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28110 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28143 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28207 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28209 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28247 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28278 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28300 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28359 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28369 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28379 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28477 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28551 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28600 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28674 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28714 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28720 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28778 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28787 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28815 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28861 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28880 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28886 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28892 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28938 | 1 | — | 0450-conversion.js |
| fuelFrom | 28939 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28942 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28961 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28963 | 5 | — | 0460-statistics-1.js |
| statNum | 28969 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28984 | 5 | — | 0460-statistics-1.js |
| statVal | 28993 | 4 | — | 0460-statistics-1.js |
| statPlain | 29005 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29016 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29028 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29040 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29053 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29060 | 4 | — | 0460-statistics-1.js |
| statMedian | 29070 | 1 | — | 0460-statistics-1.js |
| statSum | 29074 | 5 | — | 0460-statistics-1.js |
| statOne | 29080 | 17 | — | 0460-statistics-1.js |
| allSame | 29100 | 1 | — | 0460-statistics-1.js |
| statLine | 29103 | 17 | — | 0460-statistics-1.js |
| statR2 | 29122 | 10 | — | 0460-statistics-1.js |
| statModels | 29133 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29252 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29265 | 20 | — | 0460-statistics-1.js |
| slipKey | 29313 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29315 | 155 | — | 0460-statistics-1.js |
| importDecode | 29485 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29502 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29523 | 7 | — | 0460-statistics-1.js |
| importParse | 29531 | 33 | — | 0460-statistics-1.js |
| importFailText | 29564 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29575 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29590 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29665 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29689 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29695 | 2 | — | 0460-statistics-1.js |
| noteWord | 29699 | 1 | — | 0460-statistics-1.js |
| noteUses | 29701 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29715 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30389 | 9 | — | 0460-statistics-1.js |
| DISTS | 30399 | 7 | — | 0460-statistics-1.js |
| distCheck | 30408 | 7 | — | 0460-statistics-1.js |
| distPdf | 30416 | 14 | — | 0460-statistics-1.js |
| distMoments | 30451 | 7 | — | 0470-statistics-2.js |
| distRange | 30458 | 8 | — | 0470-statistics-2.js |
| distExpr | 30472 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30489 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30532 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30560 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30576 | 8 | — | 0470-statistics-2.js |
| tickNum | 30584 | 1 | — | 0470-statistics-2.js |
| binStep | 30588 | 10 | — | 0470-statistics-2.js |
| statPoly | 30599 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30620 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30622 | 1 | — | 0470-statistics-2.js |
| statsNow | 30628 | 1 | — | 0470-statistics-2.js |
| statsWith | 30635 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30647 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30670 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30684 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31422 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31809 | 1 | — | 0480-tools-1.js |
| toolMatches | 31810 | 6 | — | 0480-tools-1.js |
| toolTexts | 31821 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31834 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31843 | 4 | — | 0480-tools-1.js |
| toolMoment | 31852 | 1 | — | 0480-tools-1.js |
| toolCopy | 31853 | 1 | — | 0480-tools-1.js |
| toolKeep | 31854 | 1 | — | 0480-tools-1.js |
| toolMemo | 31856 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31857 | 1 | — | 0480-tools-1.js |
| itApi | 31858 | 8 | — | 0480-tools-1.js |
| loadCAD | 31867 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31873 | 4 | — | 0480-tools-1.js |
| cadApi | 31877 | 12 | — | 0480-tools-1.js |
| openCAD | 31889 | 4 | — | 0480-tools-1.js |
| pickCad | 31895 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31920 | 8 | — | 0480-tools-1.js |
| cadArrived | 31928 | 26 | — | 0480-tools-1.js |
| loadAR | 31955 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31958 | 4 | — | 0480-tools-1.js |
| arApi | 31964 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31971 | 3 | — | 0480-tools-1.js |
| loadTech | 31977 | 4 | — | 0480-tools-1.js |
| jsonOf | 31981 | 1 | — | 0480-tools-1.js |
| techApi | 31982 | 23 | — | 0480-tools-1.js |
| openTech | 32005 | 3 | — | 0480-tools-1.js |
| addToolLine | 32010 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32025 | 1 | — | 0480-tools-1.js |
| itKindOf | 32030 | 15 | — | 0480-tools-1.js |
| itWork | 32045 | 4 | — | 0480-tools-1.js |
| itPreview | 32050 | 8 | — | 0480-tools-1.js |
| itCommit | 32059 | 11 | — | 0480-tools-1.js |
| updateItBand | 32073 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32089 | 3 | — | 0480-tools-1.js |
| useTool | 32092 | 11 | — | 0480-tools-1.js |
| toolRow | 32103 | 5 | — | 0480-tools-1.js |
| openTools | 32108 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32174 | 2 | — | 0480-tools-1.js |
| PV | 32177 | 23 | — | 0480-tools-1.js |
| PHYS | 32202 | 144 | — | 0480-tools-1.js |
| sigDigits | 32347 | 8 | — | 0480-tools-1.js |
| sigRound | 32357 | 13 | — | 0480-tools-1.js |
| unitShow | 32371 | 1 | — | 0480-tools-1.js |
| supNum | 32372 | 1 | — | 0480-tools-1.js |
| unitDim | 32375 | 8 | — | 0480-tools-1.js |
| physValue | 32385 | 15 | — | 0480-tools-1.js |
| physParse | 32401 | 6 | — | 0480-tools-1.js |
| physSolve | 32408 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32449 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32650 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32651 | 1 | — | 0480-tools-1.js |
| prRng | 32654 | 5 | — | 0480-tools-1.js |
| prGcd | 32659 | 1 | — | 0480-tools-1.js |
| prQ | 32660 | 1 | — | 0480-tools-1.js |
| prQtext | 32661 | 1 | — | 0480-tools-1.js |
| prPoly | 32664 | 9 | — | 0480-tools-1.js |
| prMake | 32674 | 75 | — | 0480-tools-1.js |
| prSteps | 32750 | 1 | — | 0480-tools-1.js |
| prAsk | 32751 | 6 | — | 0480-tools-1.js |
| prAnswer | 32758 | 8 | — | 0480-tools-1.js |
| prParts | 32767 | 7 | — | 0480-tools-1.js |
| prJudge | 32775 | 23 | — | 0480-tools-1.js |
| prHint | 32799 | 11 | — | 0480-tools-1.js |
| prRedo | 32810 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32811 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32812 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32816 | 2 | — | 0480-tools-1.js |
| prIsIT | 32818 | 1 | — | 0480-tools-1.js |
| prSub | 32819 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32820 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32821 | 76 | — | 0480-tools-1.js |
| prAskIT | 32897 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32923 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32935 | 18 | — | 0480-tools-1.js |
| prHintIT | 32954 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32982 | 32 | — | 0480-tools-1.js |
| itGoName | 33130 | 6 | — | 0490-tools-2.js |
| itGo | 33136 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33141 | 23 | — | 0490-tools-2.js |
| openITIndex | 33164 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33178 | 13 | — | 0490-tools-2.js |
| prPrint | 33191 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33201 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33311 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33395 | 1 | — | 0490-tools-2.js |
| cardOf | 33404 | 1 | — | 0490-tools-2.js |
| levelName | 33405 | 1 | — | 0490-tools-2.js |
| openLearn | 33406 | 30 | — | 0490-tools-2.js |
| cardGraph | 33437 | 34 | — | 0490-tools-2.js |
| cardExample | 33475 | 18 | — | 0490-tools-2.js |
| cardSection | 33493 | 1 | — | 0490-tools-2.js |
| symLearned | 33510 | 1 | — | 0490-tools-2.js |
| symDictInto | 33511 | 26 | — | 0490-tools-2.js |
| symExample | 33541 | 7 | — | 0490-tools-2.js |
| symSlider | 33549 | 25 | — | 0490-tools-2.js |
| openSymCard | 33575 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33602 | 33 | — | 0490-tools-2.js |
| openCard | 33636 | 34 | — | 0490-tools-2.js |
| autoArgs | 33671 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33681 | 27 | — | 0490-tools-2.js |
| keyWhere | 33712 | 8 | — | 0490-tools-2.js |
| howShown | 33720 | 1 | — | 0490-tools-2.js |
| howGo | 33721 | 1 | — | 0490-tools-2.js |
| howRow | 33722 | 9 | — | 0490-tools-2.js |
| cardForLine | 33732 | 24 | — | 0490-tools-2.js |
| cardKeys | 33757 | 1 | — | 0490-tools-2.js |
| cardHow | 33762 | 7 | — | 0490-tools-2.js |
| lsE | 33770 | 1 | — | 0490-tools-2.js |
| lsS | 33771 | 1 | — | 0490-tools-2.js |
| ownText | 33773 | 1 | — | 0490-tools-2.js |
| lessonFill | 33784 | 10 | — | 0490-tools-2.js |
| prHow | 33796 | 1 | — | 0490-tools-2.js |
| unitSheet | 33799 | 10 | — | 0490-tools-2.js |
| newestLine | 33812 | 1 | — | 0490-tools-2.js |
| openToolId | 33813 | 1 | — | 0490-tools-2.js |
| open3dTry | 33814 | 7 | — | 0490-tools-2.js |
| needLine | 33821 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33822 | 36 | — | 0490-tools-2.js |
| openAppCard | 33858 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33877 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33882 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33890 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33902 | 8 | — | 0500-lists.js |
| openLists | 33910 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33920 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33987 | 2 | — | 0510-result-actions.js |
| copyActs | 33989 | 1 | — | 0510-result-actions.js |
| valueSheet | 33990 | 6 | — | 0510-result-actions.js |
| resultSheet | 34004 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34017 | 7 | — | 0510-result-actions.js |
| keepResult | 34031 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34204 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34409 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34446 | 11 | — | 0520-settings.js |
| fitBar | 34463 | 8 | — | 0520-settings.js |
| fitEntry | 34481 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34497 | 10 | — | 0520-settings.js |
| precisionSheet | 34508 | 14 | — | 0520-settings.js |
| cycle | 34522 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34548 | 5 | — | 0530-about.js |
| shareApp | 34554 | 6 | — | 0530-about.js |
| sendFeedback | 34562 | 9 | — | 0530-about.js |
| openAbout | 34571 | 51 | — | 0530-about.js |
| loadLicenses | 34623 | 10 | — | 0530-about.js |
| openLicenses | 34633 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34663 | 1 | — | 0540-pro.js |
| proPrompt | 34669 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34706 | 5 | — | 0540-pro.js |
| openTerms | 34714 | 1 | — | 0540-pro.js |
| cautionLine | 34720 | 4 | — | 0540-pro.js |
| joinSentences | 34725 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34730 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34742 | 1 | — | 0540-pro.js |
| PRO_LINE | 34744 | 24 | — | 0540-pro.js |
| PRO_INFO | 34769 | 32 | — | 0540-pro.js |
| proFeatures | 34805 | 7 | — | 0540-pro.js |
| proIco | 34835 | 6 | — | 0540-pro.js |
| freeFeatures | 34842 | 6 | — | 0540-pro.js |
| openPro | 34848 | 7 | — | 0540-pro.js |
| proStrip | 34859 | 18 | — | 0540-pro.js |
| fillPro | 34877 | 78 | — | 0540-pro.js |
| buyPro | 34955 | 4 | — | 0540-pro.js |
| restorePro | 34959 | 5 | — | 0540-pro.js |
| proChanged | 34965 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34981 | 30 | — | 0550-export.js |
| plainNumber | 35016 | 4 | — | 0550-export.js |
| clearHistImport | 35028 | 4 | histImport | 0550-export.js |
| importHistory | 35032 | 6 | histImport | 0550-export.js |
| csvContext | 35053 | 6 | — | 0550-export.js |
| readContext | 35059 | 13 | — | 0550-export.js |
| mapSnapshot | 35072 | 1 | — | 0550-export.js |
| fitFormOk | 35077 | 1 | — | 0550-export.js |
| histArith | 35078 | 1 | — | 0550-export.js |
| histValueOk | 35079 | 1 | — | 0550-export.js |
| saysExact | 35082 | 1 | — | 0550-export.js |
| keptValueOk | 35083 | 1 | — | 0550-export.js |
| histDec | 35091 | 1 | — | 0550-export.js |
| histKindCell | 35099 | 1 | — | 0550-export.js |
| histValueCell | 35107 | 1 | — | 0550-export.js |
| histSolFits | 35110 | 9 | — | 0550-export.js |
| histValueFits | 35122 | 21 | — | 0550-export.js |
| histToolFromFile | 35147 | 15 | — | 0550-export.js |
| withZeros | 35164 | 1 | — | 0550-export.js |
| histKeyExpr | 35165 | 1 | — | 0550-export.js |
| histFromComma | 35167 | 7 | — | 0550-export.js |
| histFromFile | 35178 | 6 | — | 0550-export.js |
| histExprFromFile | 35187 | 4 | — | 0550-export.js |
| histMinute | 35193 | 1 | — | 0550-export.js |
| histFileSame | 35206 | 23 | — | 0550-export.js |
| histAnswerKey | 35232 | 6 | — | 0550-export.js |
| histSameLine | 35241 | 2 | — | 0550-export.js |
| renumberRead | 35247 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35262 | 6 | — | 0550-export.js |
| parseHistoryFile | 35269 | 93 | — | 0550-export.js |
| histCsvKey | 35387 | 1 | — | 0550-export.js |
| readHistoryFile | 35396 | 85 | histPinned | 0550-export.js |
| historyFileText | 35485 | 1 | — | 0550-export.js |
| exportHistory | 35488 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35519 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35524 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35532 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35542 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35548 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35557 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35575 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35605 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35628 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35635 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35670 | 7 | — | 0570-back-pause.js |
| resetKeys | 35681 | 5 | — | 0570-back-pause.js |
| resetSheet | 35686 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35711 | 12 | — | 0570-back-pause.js |
| undoReady | 35725 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35729 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35731 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35734 | 7 | — | 0570-back-pause.js |
| resetAll | 35741 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35771 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35780 | 23 | — | 0570-back-pause.js |
| defsOf | 35803 | 1 | — | 0570-back-pause.js |
| namesGone | 35805 | 10 | — | 0570-back-pause.js |
| putBackLater | 35818 | 7 | — | 0570-back-pause.js |
| lostSheet | 35827 | 10 | — | 0570-back-pause.js |
| resetUndo | 35837 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35898 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35907 | 4 | — | 0570-back-pause.js |
| plainObj | 35911 | 1 | — | 0570-back-pause.js |
| keptInner | 35913 | 1 | — | 0570-back-pause.js |
| nameOk | 35915 | 1 | — | 0570-back-pause.js |
| textOk | 35916 | 1 | — | 0570-back-pause.js |
| defVarOk | 35917 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35918 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35921 | 2 | — | 0570-back-pause.js |
| backupValue | 35924 | 57 | — | 0570-back-pause.js |
| backupCheck | 35984 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36033 | 4 | — | 0570-back-pause.js |
| utf8Size | 36058 | 10 | — | 0570-back-pause.js |
| megabytes | 36068 | 1 | — | 0570-back-pause.js |
| groupedInt | 36069 | 1 | — | 0570-back-pause.js |
| backupOver | 36071 | 35 | — | 0570-back-pause.js |
| backupData | 36107 | 24 | — | 0570-back-pause.js |
| backupExport | 36131 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36168 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36182 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36200 | 13 | — | 0570-back-pause.js |
| backupArrived | 36214 | 7 | — | 0570-back-pause.js |
| backupSheet | 36222 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36252 | 1 | — | 0570-back-pause.js |
| defineEach | 36254 | 12 | — | 0570-back-pause.js |
| backupApply | 36266 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36317 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36318 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36351 | 3 | — | 0580-boot.js |
| activeSkin | 36354 | 1 | — | 0580-boot.js |
| skinFace | 36356 | 6 | — | 0580-boot.js |
| openSettingAt | 36363 | 8 | — | 0580-boot.js |
| openThemes | 36372 | 5 | — | 0580-boot.js |
| closeSkinTip | 36382 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36383 | 21 | skinTip | 0580-boot.js |
| tellBars | 36407 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36417 | 7 | — | 0580-boot.js |
| addKeyHint | 36425 | 4 | — | 0580-boot.js |
| syncKeyHints | 36429 | 6 | — | 0580-boot.js |
| fitKeyHints | 36437 | 13 | — | 0580-boot.js |
| applyTheme | 36451 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36482 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36506 | 20 | — | 0580-boot.js |
| chooseLanguage | 36529 | 5 | — | 0580-boot.js |
| langAutoLabel | 36535 | 5 | — | 0580-boot.js |
| langAutoNote | 36540 | 1 | — | 0580-boot.js |
| setLanguage | 36541 | 25 | — | 0580-boot.js |
| boot | 36590 | 28 | — | 0580-boot.js |
| startupMark | 36623 | 8 | — | 0580-boot.js |
| startEngine | 36631 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
