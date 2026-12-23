# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,682、ページの関数の一番上の関数 1,623、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22786 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30678 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29709 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24173 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5047 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22530 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25609 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27576 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13409 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34198 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16340 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24825 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21616 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32443 | 193 | tools | 0480-tools-1.js |
| openWhole | 8794 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18934 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31416 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20609 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19700 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16563 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21408 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29309 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11147 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32196 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17126 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25962 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16085 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4521 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15837 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14112 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11310 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1731 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2723 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27810 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1597 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10524 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1738 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2228 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2464 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26132 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7923 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2688 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26260 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29582 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1735 | 47 | 2 | keepLine, releaseKept |
| histSel | 1713 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1740 | 7 | 2 | liveCell, liveCellOff |
| page | 2022 | 7 | 2 | setPage, settingsChanged |
| sugData | 12230 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1715 | 5 | 2 | memAdd, memOp |
| backupTip | 36310 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1713 | 4 | 2 | closeNews, showNews |
| fromBand | 1741 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5011 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5011 | 3 | 2 | commit, commitWork |
| skinTip | 36375 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1713 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1740 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1811 | 2 | 2 | autoFold, foldKeys |
| refitT | 779 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 860 | 1 | 2 | openSettings, saveSettings |
| livePending | 1739 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5011 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11687 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12230 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35019 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27014 | 4 | 1 | digitsMark |
| histReveal | 1744 | 3 | 1 | revealHistLine |
| pinch | 1871 | 3 | 1 | bindPinch |
| engineName | 34532 | 3 | 1 | startEngine |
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
| sureRefs | 7780 | 1 | — | 0120-giac-3.js |
| lineAgain | 7786 | 1 | — | 0120-giac-3.js |
| ungrouped | 7787 | 1 | — | 0120-giac-3.js |
| bigExact | 7788 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7829 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7841 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7847 | 4 | — | 0120-giac-3.js |
| insertResult | 7852 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7890 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7899 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7901 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7907 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7908 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7916 | 1 | — | 0120-giac-3.js |
| renderHistory | 7924 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7963 | 4 | — | 0120-giac-3.js |
| drawOlder | 7967 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7982 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7986 | 12 | — | 0120-giac-3.js |
| historyItem | 7999 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8062 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8088 | 16 | — | 0120-giac-3.js |
| oneItems | 8110 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8111 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8112 | 11 | — | 0120-giac-3.js |
| oneLines | 8123 | 14 | — | 0120-giac-3.js |
| edgeFade | 8139 | 6 | — | 0120-giac-3.js |
| fadeSel | 8149 | 1 | — | 0120-giac-3.js |
| fadesIn | 8150 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8163 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8172 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8198 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8249 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8250 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8258 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8292 | 93 | — | 0120-giac-3.js |
| functionOfX | 8388 | 8 | — | 0120-giac-3.js |
| outerParens | 8397 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8416 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8475 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8485 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8495 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8508 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8512 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8524 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8526 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8539 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8542 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8569 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8576 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8606 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8607 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8611 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8629 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8747 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8794 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8980 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9042 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9074 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9095 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10209 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10223 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10233 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10250 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10254 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10255 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10267 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10277 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10339 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10379 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10508 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10550 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10557 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10558 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10570 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10571 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10572 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10573 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10579 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10605 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10613 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10679 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10721 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10730 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10739 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10748 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10758 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10772 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10788 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10793 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10805 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10806 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10808 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10811 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10817 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10830 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10831 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10833 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10840 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10858 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10869 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10874 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10888 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10904 | 6 | — | 0150-a-line-of-the.js |
| memPut | 10911 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 10919 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10920 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10969 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10971 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11015 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11033 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11041 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11062 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11063 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11076 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11092 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11126 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11142 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11147 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11302 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11311 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11329 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11338 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11359 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11365 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11386 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11392 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11402 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11417 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11449 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11454 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11493 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11522 | 17 | — | 0150-a-line-of-the.js |
| panel | 11541 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11586 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11659 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11667 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11688 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11693 | 14 | — | 0160-examples.js |
| runStarter | 11707 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11717 | 1 | — | 0160-examples.js |
| useExample | 11859 | 5 | — | 0160-examples.js |
| openExamples | 11864 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11898 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11933 | 7 | — | 0170-catalogs.js |
| catName | 11977 | 1 | — | 0170-catalogs.js |
| openCatalog | 12096 | 73 | — | 0170-catalogs.js |
| catalogRow | 12169 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12203 | 11 | — | 0170-catalogs.js |
| useItem | 12214 | 5 | — | 0170-catalogs.js |
| unitText | 12256 | 5 | — | 0170-catalogs.js |
| loadSugData | 12261 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12268 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12296 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12312 | 15 | — | 0170-catalogs.js |
| unitsIn | 12329 | 14 | — | 0170-catalogs.js |
| unitNote | 12343 | 1 | — | 0170-catalogs.js |
| conversionChips | 12378 | 13 | — | 0170-catalogs.js |
| nameChips | 12393 | 40 | — | 0170-catalogs.js |
| unitCategory | 12434 | 4 | — | 0170-catalogs.js |
| showSuggest | 12438 | 11 | — | 0170-catalogs.js |
| applySuggest | 12450 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12471 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12513 | 62 | — | 0170-catalogs.js |
| argContext | 12580 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12598 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12634 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12662 | 1 | — | 0180-plot.js |
| topParts | 12664 | 12 | — | 0180-plot.js |
| topEquals | 12677 | 9 | — | 0180-plot.js |
| polarText | 12687 | 1 | — | 0180-plot.js |
| lineItems | 12689 | 28 | — | 0180-plot.js |
| equal2dKey | 12721 | 1 | — | 0180-plot.js |
| equal2dFor | 12722 | 9 | — | 0180-plot.js |
| plotItems | 12731 | 7 | — | 0180-plot.js |
| itemDefines | 12741 | 1 | — | 0180-plot.js |
| boxKind | 12756 | 1 | — | 0180-plot.js |
| tRange | 12758 | 1 | — | 0180-plot.js |
| sampleCurve | 12760 | 27 | — | 0180-plot.js |
| marchCells | 12789 | 48 | — | 0180-plot.js |
| gridAxis | 12837 | 1 | — | 0180-plot.js |
| computeImplicit | 12839 | 50 | — | 0180-plot.js |
| implicitWindow | 12890 | 8 | — | 0180-plot.js |
| shownExpr | 12901 | 1 | — | 0180-plot.js |
| setItems | 12902 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12942 | 1 | — | 0190-sliders.js |
| sliderLetters | 12944 | 10 | — | 0190-sliders.js |
| withSliders | 12955 | 8 | — | 0190-sliders.js |
| sliderOf | 12966 | 9 | — | 0190-sliders.js |
| sliderSet | 12975 | 5 | — | 0190-sliders.js |
| sliderValues | 12980 | 5 | — | 0190-sliders.js |
| sliderShown | 12985 | 1 | — | 0190-sliders.js |
| sliderBox | 12988 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13116 | 22 | — | 0190-sliders.js |
| sliderGif | 13140 | 39 | — | 0190-sliders.js |
| frameWithBand | 13180 | 12 | — | 0190-sliders.js |
| closedCurve | 13194 | 6 | — | 0190-sliders.js |
| selfCrossings | 13206 | 35 | — | 0190-sliders.js |
| crossesItself | 13241 | 38 | — | 0190-sliders.js |
| overlapShare | 13282 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13318 | 1 | — | 0190-sliders.js |
| curveValue | 13319 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13335 | 23 | — | 0190-sliders.js |
| computeCurves | 13358 | 12 | — | 0190-sliders.js |
| curvesBox | 13371 | 8 | — | 0190-sliders.js |
| drawCurves | 13379 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13399 | 10 | — | 0190-sliders.js |
| openPlot | 13409 | 207 | — | 0190-sliders.js |
| openPlotWith | 13624 | 30 | — | 0190-sliders.js |
| askEngine | 13659 | 4 | — | 0190-sliders.js |
| askNumber | 13668 | 4 | — | 0190-sliders.js |
| askText | 13674 | 1 | — | 0190-sliders.js |
| withoutC | 13678 | 8 | — | 0190-sliders.js |
| applyPending | 13687 | 45 | — | 0190-sliders.js |
| compute | 13732 | 98 | — | 0190-sliders.js |
| autoView | 13830 | 50 | — | 0190-sliders.js |
| ctlRoom | 13881 | 4 | — | 0190-sliders.js |
| withoutRoom | 13886 | 5 | — | 0190-sliders.js |
| gifRoom | 13892 | 5 | — | 0190-sliders.js |
| niceStep | 13897 | 6 | — | 0190-sliders.js |
| engineNum | 13905 | 3 | — | 0190-sliders.js |
| fmt | 13909 | 7 | — | 0190-sliders.js |
| gridValues | 13918 | 8 | — | 0190-sliders.js |
| viewOk | 13927 | 4 | — | 0190-sliders.js |
| draw | 13931 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14042 | 27 | — | 0190-sliders.js |
| shortValue | 14071 | 10 | — | 0190-sliders.js |
| zoom | 14081 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14112 | 134 | — | 0190-sliders.js |
| showPoint | 14246 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14272 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14320 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14321 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14326 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14342 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14346 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14347 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14362 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14391 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14401 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14422 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14485 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14496 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14507 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14517 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14543 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14559 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14580 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14587 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14594 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14613 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14631 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14633 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14646 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14675 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14680 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14693 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14703 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14723 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14746 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14752 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14759 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14778 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14809 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14821 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14834 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14836 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14841 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14847 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14848 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14850 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14851 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14858 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14869 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14897 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14965 | 62 | — | 0230-area.js |
| syncAreaBox | 15028 | 8 | — | 0230-area.js |
| setAreaOpen | 15038 | 11 | — | 0230-area.js |
| revToggled | 15051 | 11 | — | 0230-area.js |
| revFailed | 15070 | 6 | — | 0230-area.js |
| revLit | 15076 | 1 | — | 0230-area.js |
| revTo3d | 15077 | 25 | — | 0230-area.js |
| revHint | 15104 | 13 | — | 0230-area.js |
| revReady | 15119 | 7 | — | 0230-area.js |
| buildShapes | 15130 | 27 | — | 0230-area.js |
| buildShapes2d | 15157 | 1 | — | 0230-area.js |
| drawShape2d | 15160 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15172 | 23 | — | 0230-area.js |
| areaG | 15195 | 1 | — | 0230-area.js |
| areaTyped | 15199 | 1 | — | 0230-area.js |
| areaPairChanged | 15200 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15272 | 16 | — | 0230-area.js |
| findCrossings | 15292 | 35 | — | 0230-area.js |
| crossingsOver | 15330 | 12 | — | 0230-area.js |
| niceNumber | 15344 | 14 | — | 0230-area.js |
| short | 15358 | 1 | — | 0230-area.js |
| numberPart | 15360 | 4 | — | 0230-area.js |
| splitRoots | 15365 | 8 | — | 0230-area.js |
| computeArea | 15376 | 11 | — | 0230-area.js |
| areaNotDrawn | 15388 | 10 | — | 0230-area.js |
| areaKey | 15399 | 4 | — | 0230-area.js |
| showAreaMode | 15403 | 7 | — | 0230-area.js |
| setAreaMode | 15410 | 11 | — | 0230-area.js |
| revealArea | 15422 | 9 | — | 0230-area.js |
| computeAreaOnly | 15432 | 75 | — | 0230-area.js |
| seriesY | 15509 | 11 | — | 0230-area.js |
| drawArea | 15520 | 88 | — | 0230-area.js |
| fmtK | 15609 | 5 | — | 0230-area.js |
| revState | 15615 | 4 | — | 0230-area.js |
| revUndoable | 15619 | 12 | — | 0230-area.js |
| revRestore | 15631 | 7 | — | 0230-area.js |
| revOpen | 15639 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15658 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15659 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15661 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15666 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15678 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15681 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15696 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15730 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15737 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15745 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15766 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15776 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15780 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15835 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15837 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15975 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16002 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16085 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16229 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16261 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16274 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16290 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16291 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16293 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16305 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16318 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16325 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16329 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16340 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16546 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16563 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16728 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16746 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16749 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16773 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16793 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16800 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16825 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16838 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16904 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17017 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17052 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17065 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17095 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17117 | 1 | — | 0260-volume.js |
| shapeTo3d | 17119 | 7 | — | 0260-volume.js |
| buildVolume3d | 17126 | 143 | — | 0260-volume.js |
| volumeAuto | 17271 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17283 | 6 | — | 0260-volume.js |
| drawSphere | 17291 | 26 | — | 0260-volume.js |
| clearVolume | 17318 | 8 | — | 0260-volume.js |
| setVolumeShade | 17328 | 15 | — | 0260-volume.js |
| solidNow | 17351 | 7 | — | 0260-volume.js |
| showSolidValues | 17358 | 17 | — | 0260-volume.js |
| solidRefresh | 17376 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17381 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17388 | 30 | — | 0260-volume.js |
| volumeSetup | 17419 | 10 | — | 0260-volume.js |
| realRegion | 17439 | 10 | — | 0260-volume.js |
| findRealRegion | 17449 | 58 | — | 0260-volume.js |
| signChanges | 17508 | 9 | — | 0260-volume.js |
| polar | 17517 | 1 | — | 0260-volume.js |
| regionExpr | 17520 | 6 | — | 0260-volume.js |
| regionNumeric | 17528 | 10 | — | 0260-volume.js |
| regionDigits | 17539 | 1 | — | 0260-volume.js |
| regionExact | 17545 | 1 | — | 0260-volume.js |
| regionIntegral | 17548 | 9 | — | 0260-volume.js |
| aboutValue | 17558 | 1 | — | 0260-volume.js |
| computeVolume | 17561 | 32 | — | 0260-volume.js |
| encOffer | 17596 | 9 | — | 0260-volume.js |
| computeSurface | 17607 | 64 | — | 0260-volume.js |
| encD | 17694 | 1 | — | 0260-volume.js |
| encGrid | 17696 | 5 | — | 0260-volume.js |
| encParts | 17702 | 22 | — | 0260-volume.js |
| encEdge | 17726 | 14 | — | 0260-volume.js |
| nearSimples | 17741 | 12 | — | 0260-volume.js |
| nearSimple | 17753 | 1 | — | 0260-volume.js |
| shiftSq | 17755 | 1 | — | 0260-volume.js |
| encValues | 17757 | 1 | — | 0260-volume.js |
| encRound | 17759 | 39 | — | 0260-volume.js |
| encRect | 17800 | 33 | — | 0260-volume.js |
| encSum | 17835 | 28 | — | 0260-volume.js |
| encNumeric | 17865 | 6 | — | 0260-volume.js |
| encText | 17872 | 12 | — | 0260-volume.js |
| encExpr | 17886 | 13 | — | 0260-volume.js |
| encIntegral | 17901 | 20 | — | 0260-volume.js |
| encRegion | 17924 | 34 | — | 0260-volume.js |
| computeEnclosed | 17959 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18049 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18050 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18063 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18075 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18096 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18098 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18198 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18271 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18288 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18288 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18290 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18297 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18312 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18320 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18326 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18360 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18370 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18382 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18466 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18472 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18481 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18553 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18555 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18564 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18589 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18620 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18686 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18706 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18719 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18731 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18737 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18787 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18788 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18794 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18818 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18827 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18858 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18865 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18868 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18875 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18893 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18897 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18921 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18928 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18933 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18934 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19118 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19131 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19181 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19189 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19205 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19239 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19257 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19258 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19265 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19271 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19283 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19288 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19303 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19322 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19343 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19393 | 10 | — | 0290-3d-plot-1.js |
| labText | 19404 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19407 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19408 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19419 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19434 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19439 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19458 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19473 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19502 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19504 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19506 | 1 | — | 0290-3d-plot-1.js |
| digits | 19508 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19518 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19522 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19529 | 29 | — | 0290-3d-plot-1.js |
| digText | 19559 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19568 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19570 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19572 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19576 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19588 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19668 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19677 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19693 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19700 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19873 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19900 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19929 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19950 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19962 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19975 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19988 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20046 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20049 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20078 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20156 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20187 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20228 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20273 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20280 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20286 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20295 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20300 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20306 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20307 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20308 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20312 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20313 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20314 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20322 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20374 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20398 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20455 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20485 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20516 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20540 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20547 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20602 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20609 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20820 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20839 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20882 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20885 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20886 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20888 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20892 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20898 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21013 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21062 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21082 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21217 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21230 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21287 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21408 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21573 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21616 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21816 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21837 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21839 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21850 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21869 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21900 | 1 | — | 0310-3d-plot-3.js |
| pp | 21902 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21905 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21912 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21922 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21929 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21967 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22007 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22015 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22022 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22052 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22054 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22061 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22078 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22092 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22167 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22282 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22352 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22381 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22434 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22459 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22518 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22530 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22782 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22786 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23569 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23582 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23603 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23634 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23857 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23866 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23867 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23869 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23873 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23879 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23890 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23891 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23904 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23937 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23951 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23971 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23994 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24018 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24039 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24054 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24074 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24100 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24110 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24134 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24147 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24173 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24710 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24716 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24718 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24737 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24795 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24799 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24805 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24813 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24825 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25032 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25035 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25036 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25037 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25063 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25070 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25082 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25091 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25111 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25134 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25140 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25144 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25163 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25201 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25245 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25279 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25282 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25290 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25302 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25315 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25327 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25338 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25357 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25370 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25392 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25399 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25411 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25416 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25461 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25489 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25504 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25541 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25609 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25829 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25854 | 14 | — | 0380-user-definitions.js |
| noteNames | 25869 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25888 | 8 | — | 0380-user-definitions.js |
| noArgument | 25897 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25898 | 27 | — | 0380-user-definitions.js |
| renameDef | 25929 | 9 | — | 0380-user-definitions.js |
| defsNow | 25939 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25945 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25961 | 1 | — | 0380-user-definitions.js |
| openDefs | 25962 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26106 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26114 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26133 | 9 | — | 0390-exchange-rates.js |
| openRates | 26142 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26176 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26186 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26187 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26196 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26207 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26217 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26261 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26282 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26294 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26307 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26320 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26321 | 28 | — | 0400-history-search-selection.js |
| selKey | 26354 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26355 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26379 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26404 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26412 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26441 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26449 | 12 | — | 0400-history-search-selection.js |
| selMore | 26461 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26534 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26539 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26551 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26552 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26568 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26577 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26602 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26627 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26641 | 7 | — | 0410-memory-keys.js |
| showMemory | 26648 | 9 | — | 0410-memory-keys.js |
| memOp | 26663 | 18 | memory | 0410-memory-keys.js |
| memRecall | 26681 | 3 | — | 0410-memory-keys.js |
| memAdd | 26684 | 25 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26748 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26753 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26770 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26780 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26786 | 5 | — | 0420-what-is-new.js |
| closeNews | 26793 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26794 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26845 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26868 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26869 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26872 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26883 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26885 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26914 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26924 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26929 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26938 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26988 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26990 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27006 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27015 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27024 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27042 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27064 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27082 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27091 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27111 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27117 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27126 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27136 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27147 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27171 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27192 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27193 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27207 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27213 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27219 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27234 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27338 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27345 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27373 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27379 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27388 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27395 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27402 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27404 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27410 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27415 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27420 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27421 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27422 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27431 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27436 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27447 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27454 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27478 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27481 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27498 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27529 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27536 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27539 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27542 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27546 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27557 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27576 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27795 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27813 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27815 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27823 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27826 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27835 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27842 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27849 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27877 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27878 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27882 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27894 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27908 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27970 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28003 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28091 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28104 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28137 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28201 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28203 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28241 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28272 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28294 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28353 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28363 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28373 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28471 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28545 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28594 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28668 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28708 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28714 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28772 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28781 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28802 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28803 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28809 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28855 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28870 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28874 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28880 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28886 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28932 | 1 | — | 0450-conversion.js |
| fuelFrom | 28933 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28936 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28955 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28957 | 5 | — | 0460-statistics-1.js |
| statNum | 28963 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28978 | 5 | — | 0460-statistics-1.js |
| statVal | 28987 | 4 | — | 0460-statistics-1.js |
| statPlain | 28999 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29010 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29022 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29034 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29047 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29054 | 4 | — | 0460-statistics-1.js |
| statMedian | 29064 | 1 | — | 0460-statistics-1.js |
| statSum | 29068 | 5 | — | 0460-statistics-1.js |
| statOne | 29074 | 17 | — | 0460-statistics-1.js |
| allSame | 29094 | 1 | — | 0460-statistics-1.js |
| statLine | 29097 | 17 | — | 0460-statistics-1.js |
| statR2 | 29116 | 10 | — | 0460-statistics-1.js |
| statModels | 29127 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29246 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29259 | 20 | — | 0460-statistics-1.js |
| slipKey | 29307 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29309 | 155 | — | 0460-statistics-1.js |
| importDecode | 29479 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29496 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29517 | 7 | — | 0460-statistics-1.js |
| importParse | 29525 | 33 | — | 0460-statistics-1.js |
| importFailText | 29558 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29569 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29584 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29659 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29683 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29689 | 2 | — | 0460-statistics-1.js |
| noteWord | 29693 | 1 | — | 0460-statistics-1.js |
| noteUses | 29695 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29709 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30383 | 9 | — | 0460-statistics-1.js |
| DISTS | 30393 | 7 | — | 0460-statistics-1.js |
| distCheck | 30402 | 7 | — | 0460-statistics-1.js |
| distPdf | 30410 | 14 | — | 0460-statistics-1.js |
| distMoments | 30445 | 7 | — | 0470-statistics-2.js |
| distRange | 30452 | 8 | — | 0470-statistics-2.js |
| distExpr | 30466 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30483 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30526 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30554 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30570 | 8 | — | 0470-statistics-2.js |
| tickNum | 30578 | 1 | — | 0470-statistics-2.js |
| binStep | 30582 | 10 | — | 0470-statistics-2.js |
| statPoly | 30593 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30614 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30616 | 1 | — | 0470-statistics-2.js |
| statsNow | 30622 | 1 | — | 0470-statistics-2.js |
| statsWith | 30629 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30641 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30664 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30678 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31416 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31803 | 1 | — | 0480-tools-1.js |
| toolMatches | 31804 | 6 | — | 0480-tools-1.js |
| toolTexts | 31815 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31828 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31837 | 4 | — | 0480-tools-1.js |
| toolMoment | 31846 | 1 | — | 0480-tools-1.js |
| toolCopy | 31847 | 1 | — | 0480-tools-1.js |
| toolKeep | 31848 | 1 | — | 0480-tools-1.js |
| toolMemo | 31850 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31851 | 1 | — | 0480-tools-1.js |
| itApi | 31852 | 8 | — | 0480-tools-1.js |
| loadCAD | 31861 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31867 | 4 | — | 0480-tools-1.js |
| cadApi | 31871 | 12 | — | 0480-tools-1.js |
| openCAD | 31883 | 4 | — | 0480-tools-1.js |
| pickCad | 31889 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31914 | 8 | — | 0480-tools-1.js |
| cadArrived | 31922 | 26 | — | 0480-tools-1.js |
| loadAR | 31949 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31952 | 4 | — | 0480-tools-1.js |
| arApi | 31958 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31965 | 3 | — | 0480-tools-1.js |
| loadTech | 31971 | 4 | — | 0480-tools-1.js |
| jsonOf | 31975 | 1 | — | 0480-tools-1.js |
| techApi | 31976 | 23 | — | 0480-tools-1.js |
| openTech | 31999 | 3 | — | 0480-tools-1.js |
| addToolLine | 32004 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32019 | 1 | — | 0480-tools-1.js |
| itKindOf | 32024 | 15 | — | 0480-tools-1.js |
| itWork | 32039 | 4 | — | 0480-tools-1.js |
| itPreview | 32044 | 8 | — | 0480-tools-1.js |
| itCommit | 32053 | 11 | — | 0480-tools-1.js |
| updateItBand | 32067 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32083 | 3 | — | 0480-tools-1.js |
| useTool | 32086 | 11 | — | 0480-tools-1.js |
| toolRow | 32097 | 5 | — | 0480-tools-1.js |
| openTools | 32102 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32168 | 2 | — | 0480-tools-1.js |
| PV | 32171 | 23 | — | 0480-tools-1.js |
| PHYS | 32196 | 144 | — | 0480-tools-1.js |
| sigDigits | 32341 | 8 | — | 0480-tools-1.js |
| sigRound | 32351 | 13 | — | 0480-tools-1.js |
| unitShow | 32365 | 1 | — | 0480-tools-1.js |
| supNum | 32366 | 1 | — | 0480-tools-1.js |
| unitDim | 32369 | 8 | — | 0480-tools-1.js |
| physValue | 32379 | 15 | — | 0480-tools-1.js |
| physParse | 32395 | 6 | — | 0480-tools-1.js |
| physSolve | 32402 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32443 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32644 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32645 | 1 | — | 0480-tools-1.js |
| prRng | 32648 | 5 | — | 0480-tools-1.js |
| prGcd | 32653 | 1 | — | 0480-tools-1.js |
| prQ | 32654 | 1 | — | 0480-tools-1.js |
| prQtext | 32655 | 1 | — | 0480-tools-1.js |
| prPoly | 32658 | 9 | — | 0480-tools-1.js |
| prMake | 32668 | 75 | — | 0480-tools-1.js |
| prSteps | 32744 | 1 | — | 0480-tools-1.js |
| prAsk | 32745 | 6 | — | 0480-tools-1.js |
| prAnswer | 32752 | 8 | — | 0480-tools-1.js |
| prParts | 32761 | 7 | — | 0480-tools-1.js |
| prJudge | 32769 | 23 | — | 0480-tools-1.js |
| prHint | 32793 | 11 | — | 0480-tools-1.js |
| prRedo | 32804 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32805 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32806 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32810 | 2 | — | 0480-tools-1.js |
| prIsIT | 32812 | 1 | — | 0480-tools-1.js |
| prSub | 32813 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32814 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32815 | 76 | — | 0480-tools-1.js |
| prAskIT | 32891 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32917 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32929 | 18 | — | 0480-tools-1.js |
| prHintIT | 32948 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32976 | 32 | — | 0480-tools-1.js |
| itGoName | 33124 | 6 | — | 0490-tools-2.js |
| itGo | 33130 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33135 | 23 | — | 0490-tools-2.js |
| openITIndex | 33158 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33172 | 13 | — | 0490-tools-2.js |
| prPrint | 33185 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33195 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33305 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33389 | 1 | — | 0490-tools-2.js |
| cardOf | 33398 | 1 | — | 0490-tools-2.js |
| levelName | 33399 | 1 | — | 0490-tools-2.js |
| openLearn | 33400 | 30 | — | 0490-tools-2.js |
| cardGraph | 33431 | 34 | — | 0490-tools-2.js |
| cardExample | 33469 | 18 | — | 0490-tools-2.js |
| cardSection | 33487 | 1 | — | 0490-tools-2.js |
| symLearned | 33504 | 1 | — | 0490-tools-2.js |
| symDictInto | 33505 | 26 | — | 0490-tools-2.js |
| symExample | 33535 | 7 | — | 0490-tools-2.js |
| symSlider | 33543 | 25 | — | 0490-tools-2.js |
| openSymCard | 33569 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33596 | 33 | — | 0490-tools-2.js |
| openCard | 33630 | 34 | — | 0490-tools-2.js |
| autoArgs | 33665 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33675 | 27 | — | 0490-tools-2.js |
| keyWhere | 33706 | 8 | — | 0490-tools-2.js |
| howShown | 33714 | 1 | — | 0490-tools-2.js |
| howGo | 33715 | 1 | — | 0490-tools-2.js |
| howRow | 33716 | 9 | — | 0490-tools-2.js |
| cardForLine | 33726 | 24 | — | 0490-tools-2.js |
| cardKeys | 33751 | 1 | — | 0490-tools-2.js |
| cardHow | 33756 | 7 | — | 0490-tools-2.js |
| lsE | 33764 | 1 | — | 0490-tools-2.js |
| lsS | 33765 | 1 | — | 0490-tools-2.js |
| ownText | 33767 | 1 | — | 0490-tools-2.js |
| lessonFill | 33778 | 10 | — | 0490-tools-2.js |
| prHow | 33790 | 1 | — | 0490-tools-2.js |
| unitSheet | 33793 | 10 | — | 0490-tools-2.js |
| newestLine | 33806 | 1 | — | 0490-tools-2.js |
| openToolId | 33807 | 1 | — | 0490-tools-2.js |
| open3dTry | 33808 | 7 | — | 0490-tools-2.js |
| needLine | 33815 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33816 | 36 | — | 0490-tools-2.js |
| openAppCard | 33852 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33871 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33876 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33884 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33896 | 8 | — | 0500-lists.js |
| openLists | 33904 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33914 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33981 | 2 | — | 0510-result-actions.js |
| copyActs | 33983 | 1 | — | 0510-result-actions.js |
| valueSheet | 33984 | 6 | — | 0510-result-actions.js |
| resultSheet | 33998 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34011 | 7 | — | 0510-result-actions.js |
| keepResult | 34025 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34198 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34403 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34440 | 11 | — | 0520-settings.js |
| fitBar | 34457 | 8 | — | 0520-settings.js |
| fitEntry | 34475 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34491 | 10 | — | 0520-settings.js |
| precisionSheet | 34502 | 14 | — | 0520-settings.js |
| cycle | 34516 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34542 | 5 | — | 0530-about.js |
| shareApp | 34548 | 6 | — | 0530-about.js |
| sendFeedback | 34556 | 9 | — | 0530-about.js |
| openAbout | 34565 | 51 | — | 0530-about.js |
| loadLicenses | 34617 | 10 | — | 0530-about.js |
| openLicenses | 34627 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34657 | 1 | — | 0540-pro.js |
| proPrompt | 34663 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34700 | 5 | — | 0540-pro.js |
| openTerms | 34708 | 1 | — | 0540-pro.js |
| cautionLine | 34714 | 4 | — | 0540-pro.js |
| joinSentences | 34719 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34724 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34736 | 1 | — | 0540-pro.js |
| PRO_LINE | 34738 | 24 | — | 0540-pro.js |
| PRO_INFO | 34763 | 32 | — | 0540-pro.js |
| proFeatures | 34799 | 7 | — | 0540-pro.js |
| proIco | 34829 | 6 | — | 0540-pro.js |
| freeFeatures | 34836 | 6 | — | 0540-pro.js |
| openPro | 34842 | 7 | — | 0540-pro.js |
| proStrip | 34853 | 18 | — | 0540-pro.js |
| fillPro | 34871 | 78 | — | 0540-pro.js |
| buyPro | 34949 | 4 | — | 0540-pro.js |
| restorePro | 34953 | 5 | — | 0540-pro.js |
| proChanged | 34959 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34975 | 30 | — | 0550-export.js |
| plainNumber | 35010 | 4 | — | 0550-export.js |
| clearHistImport | 35022 | 4 | histImport | 0550-export.js |
| importHistory | 35026 | 6 | histImport | 0550-export.js |
| csvContext | 35047 | 6 | — | 0550-export.js |
| readContext | 35053 | 13 | — | 0550-export.js |
| mapSnapshot | 35066 | 1 | — | 0550-export.js |
| fitFormOk | 35071 | 1 | — | 0550-export.js |
| histArith | 35072 | 1 | — | 0550-export.js |
| histValueOk | 35073 | 1 | — | 0550-export.js |
| saysExact | 35076 | 1 | — | 0550-export.js |
| keptValueOk | 35077 | 1 | — | 0550-export.js |
| histDec | 35085 | 1 | — | 0550-export.js |
| histKindCell | 35093 | 1 | — | 0550-export.js |
| histValueCell | 35101 | 1 | — | 0550-export.js |
| histSolFits | 35104 | 9 | — | 0550-export.js |
| histValueFits | 35116 | 21 | — | 0550-export.js |
| histToolFromFile | 35141 | 15 | — | 0550-export.js |
| withZeros | 35158 | 1 | — | 0550-export.js |
| histKeyExpr | 35159 | 1 | — | 0550-export.js |
| histFromComma | 35161 | 7 | — | 0550-export.js |
| histFromFile | 35172 | 6 | — | 0550-export.js |
| histExprFromFile | 35181 | 4 | — | 0550-export.js |
| histMinute | 35187 | 1 | — | 0550-export.js |
| histFileSame | 35200 | 23 | — | 0550-export.js |
| histAnswerKey | 35226 | 6 | — | 0550-export.js |
| histSameLine | 35235 | 2 | — | 0550-export.js |
| renumberRead | 35241 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35256 | 6 | — | 0550-export.js |
| parseHistoryFile | 35263 | 93 | — | 0550-export.js |
| histCsvKey | 35381 | 1 | — | 0550-export.js |
| readHistoryFile | 35390 | 85 | histPinned | 0550-export.js |
| historyFileText | 35479 | 1 | — | 0550-export.js |
| exportHistory | 35482 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35513 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35518 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35526 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35536 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35542 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35551 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35569 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35599 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35622 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35629 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35664 | 7 | — | 0570-back-pause.js |
| resetKeys | 35675 | 5 | — | 0570-back-pause.js |
| resetSheet | 35680 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35705 | 12 | — | 0570-back-pause.js |
| undoReady | 35719 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35723 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35725 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35728 | 7 | — | 0570-back-pause.js |
| resetAll | 35735 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35765 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35774 | 23 | — | 0570-back-pause.js |
| defsOf | 35797 | 1 | — | 0570-back-pause.js |
| namesGone | 35799 | 10 | — | 0570-back-pause.js |
| putBackLater | 35812 | 7 | — | 0570-back-pause.js |
| lostSheet | 35821 | 10 | — | 0570-back-pause.js |
| resetUndo | 35831 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35892 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35901 | 4 | — | 0570-back-pause.js |
| plainObj | 35905 | 1 | — | 0570-back-pause.js |
| keptInner | 35907 | 1 | — | 0570-back-pause.js |
| nameOk | 35909 | 1 | — | 0570-back-pause.js |
| textOk | 35910 | 1 | — | 0570-back-pause.js |
| defVarOk | 35911 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35912 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35915 | 2 | — | 0570-back-pause.js |
| backupValue | 35918 | 57 | — | 0570-back-pause.js |
| backupCheck | 35978 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36027 | 4 | — | 0570-back-pause.js |
| utf8Size | 36052 | 10 | — | 0570-back-pause.js |
| megabytes | 36062 | 1 | — | 0570-back-pause.js |
| groupedInt | 36063 | 1 | — | 0570-back-pause.js |
| backupOver | 36065 | 35 | — | 0570-back-pause.js |
| backupData | 36101 | 24 | — | 0570-back-pause.js |
| backupExport | 36125 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36162 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36176 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36194 | 13 | — | 0570-back-pause.js |
| backupArrived | 36208 | 7 | — | 0570-back-pause.js |
| backupSheet | 36216 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36246 | 1 | — | 0570-back-pause.js |
| defineEach | 36248 | 12 | — | 0570-back-pause.js |
| backupApply | 36260 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36311 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36312 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36345 | 3 | — | 0580-boot.js |
| activeSkin | 36348 | 1 | — | 0580-boot.js |
| skinFace | 36350 | 6 | — | 0580-boot.js |
| openSettingAt | 36357 | 8 | — | 0580-boot.js |
| openThemes | 36366 | 5 | — | 0580-boot.js |
| closeSkinTip | 36376 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36377 | 21 | skinTip | 0580-boot.js |
| tellBars | 36401 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36411 | 7 | — | 0580-boot.js |
| addKeyHint | 36419 | 4 | — | 0580-boot.js |
| syncKeyHints | 36423 | 6 | — | 0580-boot.js |
| fitKeyHints | 36431 | 13 | — | 0580-boot.js |
| applyTheme | 36445 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36476 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36500 | 20 | — | 0580-boot.js |
| chooseLanguage | 36523 | 5 | — | 0580-boot.js |
| langAutoLabel | 36529 | 5 | — | 0580-boot.js |
| langAutoNote | 36534 | 1 | — | 0580-boot.js |
| setLanguage | 36535 | 25 | — | 0580-boot.js |
| boot | 36584 | 28 | — | 0580-boot.js |
| startupMark | 36617 | 8 | — | 0580-boot.js |
| startEngine | 36625 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
