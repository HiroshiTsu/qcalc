# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,690、ページの関数の一番上の関数 1,621、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22798 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30685 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29716 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24185 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5067 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22542 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25621 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27584 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13419 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34206 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16352 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24837 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21628 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32455 | 189 | tools | 0480-tools-1.js |
| openWhole | 8807 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18946 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31423 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20621 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19712 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16575 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21420 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29316 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11158 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25974 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32199 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16095 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17138 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4542 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15847 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14122 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11321 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1752 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2744 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27818 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1618 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10537 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1759 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2249 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2485 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26146 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7936 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2709 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26274 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29589 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1756 | 47 | 2 | keepLine, releaseKept |
| histSel | 1734 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1761 | 7 | 2 | liveCell, liveCellOff |
| page | 2043 | 7 | 2 | setPage, settingsChanged |
| sugData | 12244 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1736 | 5 | 2 | memAdd, memOp |
| backupTip | 36318 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1734 | 4 | 2 | closeNews, showNews |
| fromBand | 1762 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5033 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5033 | 3 | 2 | commit, commitWork |
| skinTip | 36383 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1734 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1761 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1832 | 2 | 2 | autoFold, foldKeys |
| refitT | 805 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 886 | 1 | 2 | openSettings, saveSettings |
| livePending | 1760 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5033 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11698 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12244 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35027 | 1 | 2 | clearHistImport, importHistory |
| S | 854 | 81 | 1 | openSettings |
| NF | 925 | 44 | 1 | applyNumFmt |
| commaMode | 925 | 34 | 1 | applyNumFmt |
| engineReady | 3318 | 11 | 1 | startEngine |
| ansNos | 1635 | 9 | 1 | setAnsNos |
| PRO | 1184 | 6 | 1 | proChanged |
| keysFolded | 2293 | 6 | 1 | foldKeys |
| dualKeys | 2249 | 5 | 1 | applyDualKeys |
| histTouching | 1775 | 4 | 1 | histTouchEnd |
| rpnKeys | 2202 | 4 | 1 | buildKeypad |
| digitsSeen | 27022 | 4 | 1 | digitsMark |
| histReveal | 1765 | 3 | 1 | revealHistLine |
| pinch | 1892 | 3 | 1 | bindPinch |
| engineName | 34540 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1760 | 2 | 1 | showPreview |
| progEl | 2421 | 2 | 1 | progBand |
| previewTimer | 3318 | 2 | 1 | exprChanged |
| busyTimer | 5033 | 2 | 1 | commitWork |
| flashTimer | 5350 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 805 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 783 | 1 | — | 0040-settings.js |
| clampText | 784 | 1 | — | 0040-settings.js |
| textFactor | 785 | 1 | — | 0040-settings.js |
| textScale | 786 | 1 | — | 0040-settings.js |
| histScale | 787 | 1 | — | 0040-settings.js |
| wrapMode | 795 | 1 | — | 0040-settings.js |
| wrapChars | 796 | 1 | — | 0040-settings.js |
| applyWrap | 797 | 5 | — | 0040-settings.js |
| applyTextSize | 806 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 822 | 5 | refitT | 0040-settings.js |
| setTextFactor | 829 | 8 | — | 0040-settings.js |
| saveSettings | 887 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 907 | 4 | — | 0050-number-format.js |
| localeFormat | 914 | 11 | — | 0050-number-format.js |
| groupLike | 932 | 14 | — | 0050-number-format.js |
| applyNumFmt | 947 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 979 | 14 | — | 0050-number-format.js |
| isDigit | 993 | 1 | — | 0050-number-format.js |
| ungroupDots | 999 | 5 | — | 0050-number-format.js |
| toInternal | 1004 | 10 | — | 0050-number-format.js |
| basedPoint | 1015 | 1 | — | 0050-number-format.js |
| toDisplay | 1018 | 1 | — | 0050-number-format.js |
| answerDisplay | 1020 | 1 | — | 0050-number-format.js |
| withSigns | 1021 | 9 | — | 0050-number-format.js |
| mathSource | 1047 | 13 | — | 0050-number-format.js |
| commaMath | 1061 | 17 | — | 0050-number-format.js |
| decSign | 1079 | 1 | — | 0050-number-format.js |
| digitSpaces | 1091 | 23 | — | 0050-number-format.js |
| groupedRun | 1117 | 11 | — | 0050-number-format.js |
| barsProblem | 1131 | 5 | — | 0050-number-format.js |
| formatProblem | 1137 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1185 | 8 | — | 0060-pro.js |
| proOffered | 1193 | 1 | — | 0060-pro.js |
| hasPro | 1194 | 1 | — | 0060-pro.js |
| proGate | 1265 | 6 | — | 0060-pro.js |
| maxPrecision | 1271 | 1 | — | 0060-pro.js |
| try3dLeft | 1281 | 4 | — | 0060-pro.js |
| can3d | 1285 | 1 | — | 0060-pro.js |
| may3d | 1287 | 1 | — | 0060-pro.js |
| open3dOk | 1289 | 6 | — | 0060-pro.js |
| startTry3d | 1295 | 6 | — | 0060-pro.js |
| endTry3d | 1302 | 7 | — | 0060-pro.js |
| showTry3d | 1309 | 1 | — | 0060-pro.js |
| trycadLeft | 1314 | 1 | — | 0060-pro.js |
| trycadMark | 1318 | 1 | — | 0060-pro.js |
| trycadWasOn | 1319 | 1 | — | 0060-pro.js |
| cadOk | 1320 | 12 | — | 0060-pro.js |
| endTrycad | 1332 | 6 | — | 0060-pro.js |
| left3d | 1340 | 6 | — | 0060-pro.js |
| reviewApi | 1370 | 4 | — | 0060-pro.js |
| reviewRec | 1374 | 1 | — | 0060-pro.js |
| installTime | 1382 | 6 | — | 0060-pro.js |
| reviewWhy | 1389 | 22 | — | 0060-pro.js |
| reviewMoment | 1412 | 6 | — | 0060-pro.js |
| askReview | 1418 | 6 | — | 0060-pro.js |
| reviewNote | 1424 | 1 | — | 0060-pro.js |
| noteUse | 1430 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1435 | 9 | — | 0060-pro.js |
| reviewDone | 1445 | 7 | — | 0060-pro.js |
| decimalsOnly | 1459 | 1 | — | 0060-pro.js |
| optsFor | 1460 | 4 | — | 0060-pro.js |
| addNotes | 1467 | 4 | — | 0060-pro.js |
| exactBeside | 1474 | 4 | — | 0060-pro.js |
| plainerForms | 1478 | 17 | — | 0060-pro.js |
| engineOpts | 1495 | 7 | — | 0060-pro.js |
| timeLimit | 1525 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1543 | 14 | — | 0070-history.js |
| histLineCheck | 1583 | 16 | — | 0070-history.js |
| validAnsNo | 1599 | 1 | — | 0070-history.js |
| histNoOf | 1617 | 1 | — | 0070-history.js |
| numberLines | 1620 | 6 | histNo | 0070-history.js |
| ansSkip | 1634 | 1 | — | 0070-history.js |
| setAnsNos | 1643 | 4 | ansNos | 0070-history.js |
| ansOf | 1649 | 13 | — | 0070-history.js |
| ansFollowHistory | 1664 | 13 | — | 0070-history.js |
| ansNowIndex | 1678 | 6 | — | 0070-history.js |
| ansNowAt | 1685 | 6 | — | 0070-history.js |
| toAsk | 1706 | 1 | — | 0070-history.js |
| askUses | 1707 | 16 | — | 0070-history.js |
| saveHistoryNow | 1724 | 1 | — | 0070-history.js |
| trimHistory | 1727 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1786 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1792 | 1 | — | 0080-elements-1.js |
| histUser | 1793 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1794 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1820 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1835 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1846 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1868 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1874 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1893 | 1 | — | 0080-elements-1.js |
| pinchApply | 1896 | 9 | — | 0080-elements-1.js |
| freezeLong | 1909 | 9 | — | 0080-elements-1.js |
| thawLong | 1918 | 1 | — | 0080-elements-1.js |
| bindPinch | 1919 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2029 | 1 | — | 0080-elements-1.js |
| makeKey | 2068 | 44 | — | 0080-elements-1.js |
| bindPress | 2115 | 26 | — | 0080-elements-1.js |
| openVarPop | 2144 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2158 | 1 | — | 0080-elements-1.js |
| symPage | 2162 | 23 | — | 0080-elements-1.js |
| symFields | 2186 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2203 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2251 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2274 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2275 | 12 | — | 0080-elements-1.js |
| foldKeys | 2294 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2310 | 35 | — | 0080-elements-1.js |
| setPage | 2345 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2358 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2371 | 9 | — | 0080-elements-1.js |
| progOn | 2391 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2392 | 4 | — | 0080-elements-1.js |
| progType | 2397 | 7 | — | 0080-elements-1.js |
| progInt | 2405 | 5 | — | 0080-elements-1.js |
| progParts | 2410 | 11 | — | 0080-elements-1.js |
| progBand | 2422 | 10 | progEl | 0080-elements-1.js |
| progSave | 2432 | 1 | — | 0080-elements-1.js |
| rpnClean | 2448 | 10 | — | 0080-elements-1.js |
| rpnItem | 2459 | 8 | — | 0080-elements-1.js |
| rpnLine | 2468 | 1 | — | 0080-elements-1.js |
| rpnFill | 2470 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2477 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2484 | 1 | — | 0080-elements-1.js |
| rpnSave | 2486 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2487 | 1 | — | 0080-elements-1.js |
| rpnKey | 2491 | 7 | — | 0080-elements-1.js |
| rpnArg | 2501 | 14 | — | 0080-elements-1.js |
| rpnWork | 2518 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2528 | 1 | — | 0080-elements-1.js |
| rpnTake | 2529 | 15 | — | 0080-elements-1.js |
| rpnOp | 2544 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2569 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2580 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2591 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2597 | 7 | — | 0080-elements-1.js |
| rpnShown | 2608 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2621 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2652 | 6 | — | 0080-elements-1.js |
| progRefresh | 2659 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2664 | 37 | — | 0080-elements-1.js |
| offerUndo | 2710 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2715 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2733 | 8 | — | 0080-elements-1.js |
| tgt | 2745 | 1 | — | 0080-elements-1.js |
| targetChanged | 2746 | 1 | — | 0080-elements-1.js |
| boxSelected | 2748 | 1 | — | 0080-elements-1.js |
| insert | 2749 | 32 | — | 0080-elements-1.js |
| naturalKey | 2786 | 17 | — | 0080-elements-1.js |
| naturalMove | 2805 | 11 | — | 0080-elements-1.js |
| mlOn | 2823 | 1 | — | 0080-elements-1.js |
| mlSetup | 2834 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2863 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2865 | 1 | — | 0080-elements-1.js |
| mlFromField | 2868 | 12 | — | 0080-elements-1.js |
| mlChanged | 2881 | 12 | — | 0080-elements-1.js |
| mlWords | 2894 | 5 | — | 0080-elements-1.js |
| mlTeX | 2904 | 15 | — | 0080-elements-1.js |
| mlInsert | 2920 | 11 | — | 0080-elements-1.js |
| mlAction | 2932 | 9 | — | 0080-elements-1.js |
| action | 2941 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3031 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3149 | 14 | — | 0080-elements-1.js |
| autosize | 3163 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3185 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3192 | 15 | — | 0080-elements-1.js |
| revealX | 3207 | 15 | — | 0080-elements-1.js |
| focusExpr | 3222 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3240 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3273 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3291 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3302 | 6 | — | 0090-elements-2.js |
| normalizeField | 3308 | 7 | — | 0090-elements-2.js |
| noteField | 3325 | 9 | — | 0090-elements-2.js |
| stepField | 3334 | 13 | — | 0090-elements-2.js |
| syncTyping | 3349 | 1 | — | 0090-elements-2.js |
| exprChanged | 3350 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3371 | 1 | — | 0090-elements-2.js |
| asRead | 3372 | 1 | — | 0090-elements-2.js |
| treeProblem | 3374 | 17 | — | 0090-elements-2.js |
| isOpen | 3392 | 1 | — | 0090-elements-2.js |
| updateMathView | 3396 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3426 | 8 | — | 0090-elements-2.js |
| mathMarks | 3437 | 9 | — | 0090-elements-2.js |
| naturalSource | 3449 | 8 | — | 0090-elements-2.js |
| revealAt | 3457 | 10 | — | 0090-elements-2.js |
| revealIn | 3468 | 5 | — | 0090-elements-2.js |
| inputNotes | 3505 | 74 | — | 0090-elements-2.js |
| withNotes | 3581 | 10 | — | 0090-elements-2.js |
| previewFor | 3593 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3618 | 9 | — | 0090-elements-2.js |
| previewRefs | 3630 | 9 | — | 0090-elements-2.js |
| runPreview | 3639 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3676 | 16 | — | 0090-elements-2.js |
| shownText | 3693 | 6 | — | 0090-elements-2.js |
| displayResult | 3699 | 6 | — | 0090-elements-2.js |
| copyResultText | 3707 | 5 | — | 0090-elements-2.js |
| latexOf | 3715 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3749 | 20 | — | 0090-elements-2.js |
| ungroupText | 3771 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3777 | 4 | — | 0090-elements-2.js |
| resultText | 3781 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3792 | 40 | — | 0090-elements-2.js |
| supText | 3845 | 1 | — | 0090-elements-2.js |
| topApprox | 3847 | 13 | — | 0090-elements-2.js |
| resultLines | 3861 | 7 | — | 0090-elements-2.js |
| hasUnits | 3869 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3875 | 7 | — | 0090-elements-2.js |
| numberNodes | 3885 | 41 | — | 0090-elements-2.js |
| plainInto | 3927 | 14 | — | 0090-elements-2.js |
| groupText | 3947 | 14 | — | 0090-elements-2.js |
| mathWords | 3965 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4029 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4060 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4097 | 7 | — | 0090-elements-2.js |
| showResult | 4104 | 20 | — | 0090-elements-2.js |
| showReply | 4124 | 1 | — | 0090-elements-2.js |
| fitLines | 4127 | 33 | — | 0090-elements-2.js |
| isMathWord | 4163 | 1 | — | 0090-elements-2.js |
| mathResult | 4166 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4306 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4307 | 6 | — | 0090-elements-2.js |
| localMessage | 4313 | 13 | — | 0090-elements-2.js |
| sayable | 4334 | 1 | — | 0090-elements-2.js |
| POLE | 4335 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4336 | 1 | — | 0090-elements-2.js |
| typedCall | 4338 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4342 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4353 | 1 | — | 0100-giac-1.js |
| casKind | 4357 | 4 | — | 0100-giac-1.js |
| lateReply | 4361 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4363 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4374 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4375 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4385 | 7 | — | 0100-giac-1.js |
| casHint | 4393 | 13 | — | 0100-giac-1.js |
| casLoad | 4409 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4413 | 9 | — | 0100-giac-1.js |
| casFailText | 4424 | 1 | — | 0100-giac-1.js |
| casPlain | 4431 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4432 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4437 | 6 | — | 0100-giac-1.js |
| casChecks | 4446 | 1 | — | 0100-giac-1.js |
| casSame | 4447 | 1 | — | 0100-giac-1.js |
| casClose | 4447 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4448 | 1 | — | 0100-giac-1.js |
| casCheck | 4448 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4455 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4485 | 21 | — | 0100-giac-1.js |
| casAngled | 4511 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4517 | 12 | — | 0100-giac-1.js |
| casSigned | 4532 | 9 | — | 0100-giac-1.js |
| casTry | 4542 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4688 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4711 | 64 | — | 0100-giac-1.js |
| whyNone | 4776 | 6 | — | 0100-giac-1.js |
| topArgs | 4783 | 10 | — | 0100-giac-1.js |
| orderNote | 4795 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4798 | 1 | — | 0100-giac-1.js |
| engineForm | 4799 | 1 | — | 0100-giac-1.js |
| exactAgain | 4810 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4821 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4859 | 15 | — | 0100-giac-1.js |
| quantityName | 4874 | 1 | — | 0100-giac-1.js |
| dimText | 4876 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4888 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4893 | 25 | — | 0100-giac-1.js |
| showPreview | 4926 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4938 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4939 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4940 | 36 | — | 0100-giac-1.js |
| inchHint | 4979 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4990 | 1 | — | 0100-giac-1.js |
| symbolNote | 4993 | 21 | — | 0100-giac-1.js |
| inchNote | 5014 | 11 | — | 0100-giac-1.js |
| cutMessage | 5026 | 6 | — | 0100-giac-1.js |
| commit | 5048 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5064 | 3 | — | 0100-giac-1.js |
| commitWork | 5067 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5344 | 1 | — | 0100-giac-1.js |
| keptStale | 5345 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5347 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5351 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5358 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5404 | 19 | — | 0100-giac-1.js |
| releaseKept | 5425 | 31 | kept | 0100-giac-1.js |
| keptCut | 5462 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5513 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5538 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5548 | 16 | — | 0100-giac-1.js |
| definitionMade | 5564 | 24 | — | 0100-giac-1.js |
| setInput | 5588 | 11 | — | 0100-giac-1.js |
| hasAns | 5605 | 1 | — | 0110-giac-2.js |
| ansResolved | 5606 | 14 | — | 0110-giac-2.js |
| ansAgain | 5625 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5649 | 7 | — | 0110-giac-2.js |
| announce | 5681 | 7 | — | 0110-giac-2.js |
| formBoxes | 5714 | 1 | — | 0110-giac-2.js |
| cfRow | 5716 | 1 | — | 0110-giac-2.js |
| cfCol | 5717 | 1 | — | 0110-giac-2.js |
| cfOp | 5718 | 1 | — | 0110-giac-2.js |
| cfBig | 5719 | 1 | — | 0110-giac-2.js |
| cfT | 5720 | 1 | — | 0110-giac-2.js |
| cfLbl | 5721 | 1 | — | 0110-giac-2.js |
| textWidth | 5821 | 1 | — | 0110-giac-2.js |
| cfTeX | 5823 | 1 | — | 0110-giac-2.js |
| renderTeX | 5824 | 4 | — | 0110-giac-2.js |
| scanBox | 5832 | 11 | — | 0110-giac-2.js |
| boxText | 5844 | 5 | — | 0110-giac-2.js |
| asUnknown | 5852 | 5 | — | 0110-giac-2.js |
| formUnknown | 5860 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5862 | 9 | — | 0110-giac-2.js |
| formVar | 5872 | 5 | — | 0110-giac-2.js |
| formValue | 5877 | 10 | — | 0110-giac-2.js |
| eqNames | 5888 | 4 | — | 0110-giac-2.js |
| countEq | 5892 | 1 | — | 0110-giac-2.js |
| formProblems | 5894 | 36 | — | 0110-giac-2.js |
| formMissing | 5931 | 9 | — | 0110-giac-2.js |
| openForm | 5941 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6064 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6126 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6150 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6200 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6204 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6239 | 7 | — | 0110-giac-2.js |
| showCellPos | 6246 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6251 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6279 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6289 | 1 | — | 0110-giac-2.js |
| buildEquations | 6290 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6324 | 2 | — | 0110-giac-2.js |
| removeEquation | 6326 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6337 | 6 | — | 0110-giac-2.js |
| eqSide | 6344 | 5 | — | 0110-giac-2.js |
| solveExpr | 6349 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6363 | 4 | — | 0110-giac-2.js |
| closeForm | 6367 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6379 | 4 | — | 0110-giac-2.js |
| focusBox | 6386 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6395 | 11 | — | 0110-giac-2.js |
| formEnter | 6409 | 17 | — | 0110-giac-2.js |
| formChanged | 6426 | 68 | — | 0110-giac-2.js |
| revealResult | 6498 | 14 | — | 0110-giac-2.js |
| formInsert | 6513 | 17 | — | 0110-giac-2.js |
| formCalculate | 6530 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6563 | 8 | — | 0110-giac-2.js |
| formRestore | 6571 | 8 | — | 0110-giac-2.js |
| formRemember | 6580 | 19 | — | 0110-giac-2.js |
| keepDraft | 6602 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6607 | 5 | — | 0110-giac-2.js |
| formStep | 6613 | 14 | — | 0110-giac-2.js |
| formClear | 6627 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6638 | 23 | — | 0110-giac-2.js |
| matrixCells | 6662 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6672 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6685 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6702 | 11 | — | 0110-giac-2.js |
| pasteValue | 6715 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6723 | 10 | — | 0110-giac-2.js |
| pastedValues | 6734 | 12 | — | 0110-giac-2.js |
| pasteText | 6748 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6754 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6821 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6830 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6859 | 27 | — | 0110-giac-2.js |
| parseBlock | 6886 | 17 | — | 0110-giac-2.js |
| formPaste | 6903 | 42 | — | 0110-giac-2.js |
| splitTop | 6947 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6958 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7001 | 9 | — | 0110-giac-2.js |
| hasX | 7016 | 1 | — | 0110-giac-2.js |
| r6 | 7017 | 1 | — | 0110-giac-2.js |
| eqVars | 7018 | 4 | — | 0110-giac-2.js |
| formGraphable | 7022 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7042 | 12 | — | 0110-giac-2.js |
| around | 7054 | 1 | — | 0110-giac-2.js |
| pairText | 7055 | 1 | — | 0110-giac-2.js |
| formGraph | 7056 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7140 | 11 | — | 0120-giac-3.js |
| plotSystem | 7152 | 15 | — | 0120-giac-3.js |
| matrixRows | 7178 | 15 | — | 0120-giac-3.js |
| graphRoute | 7193 | 39 | — | 0120-giac-3.js |
| graphOf | 7232 | 23 | — | 0120-giac-3.js |
| graphLabel | 7256 | 2 | — | 0120-giac-3.js |
| plottable | 7263 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7272 | 1 | — | 0120-giac-3.js |
| beforeClose | 7274 | 4 | — | 0120-giac-3.js |
| selectBox | 7280 | 17 | — | 0120-giac-3.js |
| firstPart | 7299 | 1 | — | 0120-giac-3.js |
| referenceParts | 7313 | 1 | — | 0120-giac-3.js |
| referenceText | 7314 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7315 | 1 | — | 0120-giac-3.js |
| lineRefs | 7317 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7318 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7345 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7352 | 20 | — | 0120-giac-3.js |
| putAns | 7375 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7386 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7388 | 1 | — | 0120-giac-3.js |
| rowValue | 7419 | 8 | — | 0120-giac-3.js |
| insertText | 7430 | 1 | — | 0120-giac-3.js |
| wrapValue | 7431 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7434 | 7 | — | 0120-giac-3.js |
| roundHowText | 7442 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7448 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7454 | 1 | — | 0120-giac-3.js |
| sureZeros | 7459 | 5 | — | 0120-giac-3.js |
| farFrom | 7465 | 8 | — | 0120-giac-3.js |
| halfUlp | 7474 | 1 | — | 0120-giac-3.js |
| keptValue | 7482 | 7 | — | 0120-giac-3.js |
| applyUnc | 7491 | 1 | — | 0120-giac-3.js |
| settlePM | 7496 | 1 | — | 0120-giac-3.js |
| settleUnc | 7501 | 22 | — | 0120-giac-3.js |
| pmRight | 7540 | 1 | — | 0120-giac-3.js |
| lossKind | 7541 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7556 | 1 | — | 0120-giac-3.js |
| lossFound | 7560 | 18 | — | 0120-giac-3.js |
| settleLoss | 7580 | 35 | — | 0120-giac-3.js |
| lossPreview | 7617 | 6 | — | 0120-giac-3.js |
| decParts | 7625 | 1 | — | 0120-giac-3.js |
| sigDigits | 7627 | 1 | — | 0120-giac-3.js |
| roundSig | 7629 | 1 | — | 0120-giac-3.js |
| decAgree | 7631 | 1 | — | 0120-giac-3.js |
| curPrecision | 7633 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7637 | 1 | — | 0120-giac-3.js |
| ansBack | 7653 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7671 | 1 | — | 0120-giac-3.js |
| bigGet | 7677 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7680 | 1 | — | 0120-giac-3.js |
| bigTried | 7681 | 1 | — | 0120-giac-3.js |
| hpGet | 7682 | 1 | — | 0120-giac-3.js |
| selUnc | 7686 | 5 | — | 0120-giac-3.js |
| lineUsable | 7692 | 1 | — | 0120-giac-3.js |
| refApprox | 7694 | 6 | — | 0120-giac-3.js |
| refineRefs | 7704 | 36 | — | 0120-giac-3.js |
| askExact | 7746 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7754 | 10 | — | 0120-giac-3.js |
| knowSure | 7766 | 26 | — | 0120-giac-3.js |
| sureRefs | 7793 | 1 | — | 0120-giac-3.js |
| lineAgain | 7799 | 1 | — | 0120-giac-3.js |
| ungrouped | 7800 | 1 | — | 0120-giac-3.js |
| bigExact | 7801 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7842 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7854 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7860 | 4 | — | 0120-giac-3.js |
| insertResult | 7865 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7903 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7912 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7914 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7920 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7921 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7929 | 1 | — | 0120-giac-3.js |
| renderHistory | 7937 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7976 | 4 | — | 0120-giac-3.js |
| drawOlder | 7980 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7995 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7999 | 12 | — | 0120-giac-3.js |
| historyItem | 8012 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8075 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8101 | 16 | — | 0120-giac-3.js |
| oneItems | 8123 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8124 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8125 | 11 | — | 0120-giac-3.js |
| oneLines | 8136 | 14 | — | 0120-giac-3.js |
| edgeFade | 8152 | 6 | — | 0120-giac-3.js |
| fadeSel | 8162 | 1 | — | 0120-giac-3.js |
| fadesIn | 8163 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8176 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8185 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8211 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8262 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8263 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8271 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8305 | 93 | — | 0120-giac-3.js |
| functionOfX | 8401 | 8 | — | 0120-giac-3.js |
| outerParens | 8410 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8429 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8488 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8498 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8508 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8521 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8525 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8537 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8539 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8552 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8555 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8575 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8581 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8582 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8589 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8619 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8620 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8624 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8642 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8760 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8807 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8993 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9055 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9087 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9108 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10222 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10236 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10239 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10245 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10246 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10263 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10267 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10268 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10280 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10290 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10352 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10392 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10521 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10563 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10570 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10571 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10583 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10584 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10585 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10586 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10592 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10618 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10626 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10692 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10734 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10743 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10752 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10761 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10771 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10785 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10801 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10806 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10818 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10819 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10821 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10824 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10830 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10843 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10844 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10846 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10853 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10871 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10882 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10887 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10901 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10917 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10931 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10932 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10981 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10983 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11026 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11044 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11052 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11073 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11074 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11087 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11103 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11137 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11153 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11158 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11313 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11322 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11340 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11349 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11370 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11376 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11397 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11403 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11413 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11428 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11460 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11465 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11504 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11533 | 17 | — | 0150-a-line-of-the.js |
| panel | 11552 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11597 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11670 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11678 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11699 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11704 | 14 | — | 0160-examples.js |
| runStarter | 11718 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11728 | 1 | — | 0160-examples.js |
| useExample | 11870 | 5 | — | 0160-examples.js |
| openExamples | 11875 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11909 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11947 | 7 | — | 0170-catalogs.js |
| catName | 11991 | 1 | — | 0170-catalogs.js |
| openCatalog | 12110 | 73 | — | 0170-catalogs.js |
| catalogRow | 12183 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12217 | 11 | — | 0170-catalogs.js |
| useItem | 12228 | 5 | — | 0170-catalogs.js |
| unitText | 12270 | 5 | — | 0170-catalogs.js |
| loadSugData | 12275 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12282 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12310 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12326 | 15 | — | 0170-catalogs.js |
| unitsIn | 12343 | 14 | — | 0170-catalogs.js |
| unitNote | 12357 | 1 | — | 0170-catalogs.js |
| conversionChips | 12392 | 13 | — | 0170-catalogs.js |
| nameChips | 12407 | 40 | — | 0170-catalogs.js |
| unitCategory | 12448 | 4 | — | 0170-catalogs.js |
| showSuggest | 12452 | 11 | — | 0170-catalogs.js |
| applySuggest | 12464 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12485 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12527 | 62 | — | 0170-catalogs.js |
| argContext | 12594 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12612 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12648 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12676 | 1 | — | 0180-plot.js |
| topParts | 12678 | 12 | — | 0180-plot.js |
| topEquals | 12691 | 9 | — | 0180-plot.js |
| polarText | 12701 | 1 | — | 0180-plot.js |
| lineItems | 12703 | 28 | — | 0180-plot.js |
| equal2dKey | 12735 | 1 | — | 0180-plot.js |
| equal2dFor | 12736 | 9 | — | 0180-plot.js |
| plotItems | 12745 | 7 | — | 0180-plot.js |
| itemDefines | 12755 | 1 | — | 0180-plot.js |
| boxKind | 12770 | 1 | — | 0180-plot.js |
| tRange | 12772 | 1 | — | 0180-plot.js |
| sampleCurve | 12774 | 27 | — | 0180-plot.js |
| marchCells | 12803 | 48 | — | 0180-plot.js |
| gridAxis | 12851 | 1 | — | 0180-plot.js |
| computeImplicit | 12853 | 50 | — | 0180-plot.js |
| implicitWindow | 12904 | 8 | — | 0180-plot.js |
| shownExpr | 12915 | 1 | — | 0180-plot.js |
| setItems | 12916 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12956 | 1 | — | 0190-sliders.js |
| sliderLetters | 12958 | 10 | — | 0190-sliders.js |
| withSliders | 12969 | 4 | — | 0190-sliders.js |
| sliderOf | 12976 | 9 | — | 0190-sliders.js |
| sliderSet | 12985 | 5 | — | 0190-sliders.js |
| sliderValues | 12990 | 5 | — | 0190-sliders.js |
| sliderShown | 12995 | 1 | — | 0190-sliders.js |
| sliderBox | 12998 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13126 | 22 | — | 0190-sliders.js |
| sliderGif | 13150 | 39 | — | 0190-sliders.js |
| frameWithBand | 13190 | 12 | — | 0190-sliders.js |
| closedCurve | 13204 | 6 | — | 0190-sliders.js |
| selfCrossings | 13216 | 35 | — | 0190-sliders.js |
| crossesItself | 13251 | 38 | — | 0190-sliders.js |
| overlapShare | 13292 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13328 | 1 | — | 0190-sliders.js |
| curveValue | 13329 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13345 | 23 | — | 0190-sliders.js |
| computeCurves | 13368 | 12 | — | 0190-sliders.js |
| curvesBox | 13381 | 8 | — | 0190-sliders.js |
| drawCurves | 13389 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13409 | 10 | — | 0190-sliders.js |
| openPlot | 13419 | 207 | — | 0190-sliders.js |
| openPlotWith | 13634 | 30 | — | 0190-sliders.js |
| askEngine | 13669 | 4 | — | 0190-sliders.js |
| askNumber | 13678 | 4 | — | 0190-sliders.js |
| askText | 13684 | 1 | — | 0190-sliders.js |
| withoutC | 13688 | 8 | — | 0190-sliders.js |
| applyPending | 13697 | 45 | — | 0190-sliders.js |
| compute | 13742 | 98 | — | 0190-sliders.js |
| autoView | 13840 | 50 | — | 0190-sliders.js |
| ctlRoom | 13891 | 4 | — | 0190-sliders.js |
| withoutRoom | 13896 | 5 | — | 0190-sliders.js |
| gifRoom | 13902 | 5 | — | 0190-sliders.js |
| niceStep | 13907 | 6 | — | 0190-sliders.js |
| engineNum | 13915 | 3 | — | 0190-sliders.js |
| fmt | 13919 | 7 | — | 0190-sliders.js |
| gridValues | 13928 | 8 | — | 0190-sliders.js |
| viewOk | 13937 | 4 | — | 0190-sliders.js |
| draw | 13941 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14052 | 27 | — | 0190-sliders.js |
| shortValue | 14081 | 10 | — | 0190-sliders.js |
| zoom | 14091 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14122 | 134 | — | 0190-sliders.js |
| showPoint | 14256 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14282 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14330 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14331 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14336 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14352 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14356 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14357 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14372 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14401 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14411 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14432 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14495 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14506 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14517 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14527 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14553 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14569 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14590 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14604 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14623 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14643 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14656 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14685 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14690 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14711 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14713 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14733 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14756 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14762 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14769 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14788 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14819 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14831 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14844 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14846 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14851 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14857 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14858 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14860 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14861 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14868 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14879 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14907 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14975 | 62 | — | 0230-area.js |
| syncAreaBox | 15038 | 8 | — | 0230-area.js |
| setAreaOpen | 15048 | 11 | — | 0230-area.js |
| revToggled | 15061 | 11 | — | 0230-area.js |
| revFailed | 15080 | 6 | — | 0230-area.js |
| revLit | 15086 | 1 | — | 0230-area.js |
| revTo3d | 15087 | 25 | — | 0230-area.js |
| revHint | 15114 | 13 | — | 0230-area.js |
| revReady | 15129 | 7 | — | 0230-area.js |
| buildShapes | 15140 | 27 | — | 0230-area.js |
| buildShapes2d | 15167 | 1 | — | 0230-area.js |
| drawShape2d | 15170 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15182 | 23 | — | 0230-area.js |
| areaG | 15205 | 1 | — | 0230-area.js |
| areaTyped | 15209 | 1 | — | 0230-area.js |
| areaPairChanged | 15210 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15282 | 16 | — | 0230-area.js |
| findCrossings | 15302 | 35 | — | 0230-area.js |
| crossingsOver | 15340 | 12 | — | 0230-area.js |
| niceNumber | 15354 | 14 | — | 0230-area.js |
| short | 15368 | 1 | — | 0230-area.js |
| numberPart | 15370 | 4 | — | 0230-area.js |
| splitRoots | 15375 | 8 | — | 0230-area.js |
| computeArea | 15386 | 11 | — | 0230-area.js |
| areaNotDrawn | 15398 | 10 | — | 0230-area.js |
| areaKey | 15409 | 4 | — | 0230-area.js |
| showAreaMode | 15413 | 7 | — | 0230-area.js |
| setAreaMode | 15420 | 11 | — | 0230-area.js |
| revealArea | 15432 | 9 | — | 0230-area.js |
| computeAreaOnly | 15442 | 75 | — | 0230-area.js |
| seriesY | 15519 | 11 | — | 0230-area.js |
| drawArea | 15530 | 88 | — | 0230-area.js |
| fmtK | 15619 | 5 | — | 0230-area.js |
| revState | 15625 | 4 | — | 0230-area.js |
| revUndoable | 15629 | 12 | — | 0230-area.js |
| revRestore | 15641 | 7 | — | 0230-area.js |
| revOpen | 15649 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15668 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15669 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15671 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15676 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15688 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15691 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15706 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15740 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15747 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15755 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15776 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15786 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15790 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15845 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15847 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15985 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16012 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16095 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16241 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16273 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16286 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16302 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16303 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16305 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16317 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16330 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16337 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16341 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16352 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16558 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16575 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16740 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16758 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16761 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16785 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16805 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16812 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16837 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16850 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16916 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17029 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17064 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17077 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17107 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17129 | 1 | — | 0260-volume.js |
| shapeTo3d | 17131 | 7 | — | 0260-volume.js |
| buildVolume3d | 17138 | 143 | — | 0260-volume.js |
| volumeAuto | 17283 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17295 | 6 | — | 0260-volume.js |
| drawSphere | 17303 | 26 | — | 0260-volume.js |
| clearVolume | 17330 | 8 | — | 0260-volume.js |
| setVolumeShade | 17340 | 15 | — | 0260-volume.js |
| solidNow | 17363 | 7 | — | 0260-volume.js |
| showSolidValues | 17370 | 17 | — | 0260-volume.js |
| solidRefresh | 17388 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17393 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17400 | 30 | — | 0260-volume.js |
| volumeSetup | 17431 | 10 | — | 0260-volume.js |
| realRegion | 17451 | 10 | — | 0260-volume.js |
| findRealRegion | 17461 | 58 | — | 0260-volume.js |
| signChanges | 17520 | 9 | — | 0260-volume.js |
| polar | 17529 | 1 | — | 0260-volume.js |
| regionExpr | 17532 | 6 | — | 0260-volume.js |
| regionNumeric | 17540 | 10 | — | 0260-volume.js |
| regionDigits | 17551 | 1 | — | 0260-volume.js |
| regionExact | 17557 | 1 | — | 0260-volume.js |
| regionIntegral | 17560 | 9 | — | 0260-volume.js |
| aboutValue | 17570 | 1 | — | 0260-volume.js |
| computeVolume | 17573 | 32 | — | 0260-volume.js |
| encOffer | 17608 | 9 | — | 0260-volume.js |
| computeSurface | 17619 | 64 | — | 0260-volume.js |
| encD | 17706 | 1 | — | 0260-volume.js |
| encGrid | 17708 | 5 | — | 0260-volume.js |
| encParts | 17714 | 22 | — | 0260-volume.js |
| encEdge | 17738 | 14 | — | 0260-volume.js |
| nearSimples | 17753 | 12 | — | 0260-volume.js |
| nearSimple | 17765 | 1 | — | 0260-volume.js |
| shiftSq | 17767 | 1 | — | 0260-volume.js |
| encValues | 17769 | 1 | — | 0260-volume.js |
| encRound | 17771 | 39 | — | 0260-volume.js |
| encRect | 17812 | 33 | — | 0260-volume.js |
| encSum | 17847 | 28 | — | 0260-volume.js |
| encNumeric | 17877 | 6 | — | 0260-volume.js |
| encText | 17884 | 12 | — | 0260-volume.js |
| encExpr | 17898 | 13 | — | 0260-volume.js |
| encIntegral | 17913 | 20 | — | 0260-volume.js |
| encRegion | 17936 | 34 | — | 0260-volume.js |
| computeEnclosed | 17971 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18062 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18075 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18087 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18110 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18210 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18283 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18300 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18300 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18302 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18309 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18324 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18332 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18338 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18372 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18382 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18394 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18478 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18484 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18493 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18565 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18567 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18576 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18601 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18632 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18698 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18718 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18731 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18742 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18743 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18749 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18799 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18800 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18806 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18830 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18839 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18870 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18877 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18880 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18887 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18905 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18909 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18933 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18940 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18945 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18946 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19130 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19143 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19193 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19201 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19217 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19251 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19269 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19270 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19277 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19283 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19295 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19300 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19315 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19334 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19355 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19405 | 10 | — | 0290-3d-plot-1.js |
| labText | 19416 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19419 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19420 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19431 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19446 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19451 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19470 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19485 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19514 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19516 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19518 | 1 | — | 0290-3d-plot-1.js |
| digits | 19520 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19530 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19534 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19541 | 29 | — | 0290-3d-plot-1.js |
| digText | 19571 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19580 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19582 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19584 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19588 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19600 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19680 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19689 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19705 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19712 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19885 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19912 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19941 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19962 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19974 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19987 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20000 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20058 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20061 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20090 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20168 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20199 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20240 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20285 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20292 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20298 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20307 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20312 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20318 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20319 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20320 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20324 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20325 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20326 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20334 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20386 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20410 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20467 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20497 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20528 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20552 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20559 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20614 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20621 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20832 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20851 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20894 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20897 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20898 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20900 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20904 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20910 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21025 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21074 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21094 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21229 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21242 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21299 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21420 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21585 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21628 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21828 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21849 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21851 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21862 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21881 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21912 | 1 | — | 0310-3d-plot-3.js |
| pp | 21914 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21917 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21924 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21934 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21941 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21979 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22019 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22027 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22034 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22064 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22066 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22073 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22090 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22104 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22179 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22294 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22364 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22393 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22446 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22471 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22530 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22542 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22794 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22798 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23581 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23594 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23615 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23646 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23866 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23867 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23869 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23884 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23885 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23891 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23902 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23903 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23949 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23963 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23983 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24006 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24030 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24051 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24066 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24086 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24112 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24122 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24146 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24159 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24185 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24722 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24728 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24730 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24749 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24807 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24811 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24817 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24825 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24837 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25041 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25044 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25047 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25048 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25049 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25075 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25082 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25094 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25103 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25123 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25146 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25152 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25156 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25175 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25213 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25257 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25291 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25293 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25294 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25300 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25302 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25314 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25327 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25339 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25350 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25369 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25382 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25404 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25411 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25423 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25428 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25473 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25501 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25516 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25553 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25621 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25841 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25866 | 14 | — | 0380-user-definitions.js |
| noteNames | 25881 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25900 | 8 | — | 0380-user-definitions.js |
| noArgument | 25909 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25910 | 27 | — | 0380-user-definitions.js |
| renameDef | 25941 | 9 | — | 0380-user-definitions.js |
| defsNow | 25951 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25957 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25973 | 1 | — | 0380-user-definitions.js |
| openDefs | 25974 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26120 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26128 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26147 | 9 | — | 0390-exchange-rates.js |
| openRates | 26156 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26190 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26200 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26201 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26210 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26221 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26231 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26275 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26296 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26308 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26321 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26334 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26335 | 28 | — | 0400-history-search-selection.js |
| selKey | 26368 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26369 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26393 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26418 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26426 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26455 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26463 | 12 | — | 0400-history-search-selection.js |
| selMore | 26475 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26548 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26553 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26565 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26566 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26582 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26591 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26616 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26641 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26655 | 7 | — | 0410-memory-keys.js |
| showMemory | 26662 | 9 | — | 0410-memory-keys.js |
| memOp | 26677 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26694 | 3 | — | 0410-memory-keys.js |
| memAdd | 26697 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26756 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26761 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26778 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26788 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26794 | 5 | — | 0420-what-is-new.js |
| closeNews | 26801 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26802 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26853 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26880 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26891 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26893 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26922 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26932 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26937 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26946 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26996 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26998 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27014 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27023 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27032 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27050 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27072 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27090 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27099 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27119 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27125 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27134 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27144 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27155 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27179 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27200 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27201 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27215 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27221 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27227 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27242 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27346 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27353 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27381 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27387 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27396 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27403 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27410 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27412 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27418 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27423 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27428 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27429 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27430 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27439 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27444 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27455 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27462 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27486 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27489 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27506 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27537 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27544 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27547 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27550 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27554 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27565 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27584 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27803 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27821 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27823 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27831 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27834 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27843 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27850 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27857 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27885 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27886 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27890 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27902 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27916 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27978 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28011 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28099 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28112 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28145 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28209 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28211 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28249 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28280 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28302 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28361 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28371 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28381 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28479 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28553 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28602 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28676 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28716 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28722 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28780 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28789 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28817 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28863 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28882 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28888 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28894 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28940 | 1 | — | 0450-conversion.js |
| fuelFrom | 28941 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28944 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28963 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28965 | 5 | — | 0460-statistics-1.js |
| statNum | 28971 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28986 | 5 | — | 0460-statistics-1.js |
| statVal | 28995 | 4 | — | 0460-statistics-1.js |
| statPlain | 29007 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29018 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29030 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29042 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29055 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29062 | 4 | — | 0460-statistics-1.js |
| statMedian | 29072 | 1 | — | 0460-statistics-1.js |
| statSum | 29076 | 5 | — | 0460-statistics-1.js |
| statOne | 29082 | 17 | — | 0460-statistics-1.js |
| allSame | 29102 | 1 | — | 0460-statistics-1.js |
| statLine | 29105 | 17 | — | 0460-statistics-1.js |
| statR2 | 29124 | 10 | — | 0460-statistics-1.js |
| statModels | 29135 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29252 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29265 | 21 | — | 0460-statistics-1.js |
| slipKey | 29314 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29316 | 155 | — | 0460-statistics-1.js |
| importDecode | 29486 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29503 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29524 | 7 | — | 0460-statistics-1.js |
| importParse | 29532 | 33 | — | 0460-statistics-1.js |
| importFailText | 29565 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29576 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29591 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29666 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29690 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29696 | 2 | — | 0460-statistics-1.js |
| noteWord | 29700 | 1 | — | 0460-statistics-1.js |
| noteUses | 29702 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29716 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30390 | 9 | — | 0460-statistics-1.js |
| DISTS | 30400 | 7 | — | 0460-statistics-1.js |
| distCheck | 30409 | 7 | — | 0460-statistics-1.js |
| distPdf | 30417 | 14 | — | 0460-statistics-1.js |
| distMoments | 30452 | 7 | — | 0470-statistics-2.js |
| distRange | 30459 | 8 | — | 0470-statistics-2.js |
| distExpr | 30473 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30490 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30533 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30561 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30577 | 8 | — | 0470-statistics-2.js |
| tickNum | 30585 | 1 | — | 0470-statistics-2.js |
| binStep | 30589 | 10 | — | 0470-statistics-2.js |
| statPoly | 30600 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30621 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30623 | 1 | — | 0470-statistics-2.js |
| statsNow | 30629 | 1 | — | 0470-statistics-2.js |
| statsWith | 30636 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30648 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30671 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30685 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31423 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31810 | 1 | — | 0480-tools-1.js |
| toolMatches | 31811 | 6 | — | 0480-tools-1.js |
| toolTexts | 31822 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31835 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31844 | 4 | — | 0480-tools-1.js |
| toolMoment | 31853 | 1 | — | 0480-tools-1.js |
| toolCopy | 31854 | 1 | — | 0480-tools-1.js |
| toolKeep | 31855 | 1 | — | 0480-tools-1.js |
| toolMemo | 31857 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31858 | 1 | — | 0480-tools-1.js |
| itApi | 31859 | 8 | — | 0480-tools-1.js |
| loadCAD | 31868 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31874 | 4 | — | 0480-tools-1.js |
| cadApi | 31878 | 12 | — | 0480-tools-1.js |
| openCAD | 31890 | 4 | — | 0480-tools-1.js |
| pickCad | 31896 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31921 | 8 | — | 0480-tools-1.js |
| cadArrived | 31929 | 26 | — | 0480-tools-1.js |
| loadAR | 31956 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31959 | 4 | — | 0480-tools-1.js |
| arApi | 31965 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31972 | 3 | — | 0480-tools-1.js |
| loadTech | 31978 | 4 | — | 0480-tools-1.js |
| jsonOf | 31982 | 1 | — | 0480-tools-1.js |
| techApi | 31983 | 23 | — | 0480-tools-1.js |
| openTech | 32006 | 3 | — | 0480-tools-1.js |
| addToolLine | 32011 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32025 | 1 | — | 0480-tools-1.js |
| itKindOf | 32030 | 15 | — | 0480-tools-1.js |
| itWork | 32045 | 4 | — | 0480-tools-1.js |
| itPreview | 32050 | 8 | — | 0480-tools-1.js |
| itCommit | 32059 | 8 | — | 0480-tools-1.js |
| updateItBand | 32070 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32086 | 3 | — | 0480-tools-1.js |
| useTool | 32089 | 11 | — | 0480-tools-1.js |
| toolRow | 32100 | 5 | — | 0480-tools-1.js |
| openTools | 32105 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32171 | 2 | — | 0480-tools-1.js |
| PV | 32174 | 23 | — | 0480-tools-1.js |
| PHYS | 32199 | 144 | — | 0480-tools-1.js |
| sigDigits | 32344 | 8 | — | 0480-tools-1.js |
| sigRound | 32354 | 13 | — | 0480-tools-1.js |
| unitShow | 32368 | 1 | — | 0480-tools-1.js |
| supNum | 32369 | 1 | — | 0480-tools-1.js |
| unitDim | 32372 | 8 | — | 0480-tools-1.js |
| ownPut | 32382 | 7 | — | 0480-tools-1.js |
| physValue | 32391 | 15 | — | 0480-tools-1.js |
| physParse | 32407 | 6 | — | 0480-tools-1.js |
| physSolve | 32414 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32455 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32652 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32653 | 1 | — | 0480-tools-1.js |
| prRng | 32656 | 5 | — | 0480-tools-1.js |
| prGcd | 32661 | 1 | — | 0480-tools-1.js |
| prQ | 32662 | 1 | — | 0480-tools-1.js |
| prQtext | 32663 | 1 | — | 0480-tools-1.js |
| prPoly | 32666 | 9 | — | 0480-tools-1.js |
| prMake | 32676 | 75 | — | 0480-tools-1.js |
| prSteps | 32752 | 1 | — | 0480-tools-1.js |
| prAsk | 32753 | 6 | — | 0480-tools-1.js |
| prAnswer | 32760 | 8 | — | 0480-tools-1.js |
| prParts | 32769 | 7 | — | 0480-tools-1.js |
| prJudge | 32777 | 23 | — | 0480-tools-1.js |
| prHint | 32801 | 11 | — | 0480-tools-1.js |
| prRedo | 32812 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32813 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32814 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32818 | 2 | — | 0480-tools-1.js |
| prIsIT | 32820 | 1 | — | 0480-tools-1.js |
| prSub | 32821 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32822 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32823 | 76 | — | 0480-tools-1.js |
| prAskIT | 32899 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32925 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32937 | 18 | — | 0480-tools-1.js |
| prHintIT | 32956 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32984 | 32 | — | 0480-tools-1.js |
| itGoName | 33132 | 6 | — | 0490-tools-2.js |
| itGo | 33138 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33143 | 23 | — | 0490-tools-2.js |
| openITIndex | 33166 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33180 | 13 | — | 0490-tools-2.js |
| prPrint | 33193 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33203 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33313 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33397 | 1 | — | 0490-tools-2.js |
| cardOf | 33406 | 1 | — | 0490-tools-2.js |
| levelName | 33407 | 1 | — | 0490-tools-2.js |
| openLearn | 33408 | 30 | — | 0490-tools-2.js |
| cardGraph | 33439 | 34 | — | 0490-tools-2.js |
| cardExample | 33477 | 18 | — | 0490-tools-2.js |
| cardSection | 33495 | 1 | — | 0490-tools-2.js |
| symLearned | 33512 | 1 | — | 0490-tools-2.js |
| symDictInto | 33513 | 26 | — | 0490-tools-2.js |
| symExample | 33543 | 7 | — | 0490-tools-2.js |
| symSlider | 33551 | 25 | — | 0490-tools-2.js |
| openSymCard | 33577 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33604 | 33 | — | 0490-tools-2.js |
| openCard | 33638 | 34 | — | 0490-tools-2.js |
| autoArgs | 33673 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33683 | 27 | — | 0490-tools-2.js |
| keyWhere | 33714 | 8 | — | 0490-tools-2.js |
| howShown | 33722 | 1 | — | 0490-tools-2.js |
| howGo | 33723 | 1 | — | 0490-tools-2.js |
| howRow | 33724 | 9 | — | 0490-tools-2.js |
| cardForLine | 33734 | 24 | — | 0490-tools-2.js |
| cardKeys | 33759 | 1 | — | 0490-tools-2.js |
| cardHow | 33764 | 7 | — | 0490-tools-2.js |
| lsE | 33772 | 1 | — | 0490-tools-2.js |
| lsS | 33773 | 1 | — | 0490-tools-2.js |
| ownText | 33775 | 1 | — | 0490-tools-2.js |
| lessonFill | 33786 | 10 | — | 0490-tools-2.js |
| prHow | 33798 | 1 | — | 0490-tools-2.js |
| unitSheet | 33801 | 10 | — | 0490-tools-2.js |
| newestLine | 33814 | 1 | — | 0490-tools-2.js |
| openToolId | 33815 | 1 | — | 0490-tools-2.js |
| open3dTry | 33816 | 7 | — | 0490-tools-2.js |
| needLine | 33823 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33824 | 36 | — | 0490-tools-2.js |
| openAppCard | 33860 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33879 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33884 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33892 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33904 | 8 | — | 0500-lists.js |
| openLists | 33912 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33922 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33989 | 2 | — | 0510-result-actions.js |
| copyActs | 33991 | 1 | — | 0510-result-actions.js |
| valueSheet | 33992 | 6 | — | 0510-result-actions.js |
| resultSheet | 34006 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34019 | 7 | — | 0510-result-actions.js |
| keepResult | 34033 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34206 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34411 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34448 | 11 | — | 0520-settings.js |
| fitBar | 34465 | 8 | — | 0520-settings.js |
| fitEntry | 34483 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34499 | 10 | — | 0520-settings.js |
| precisionSheet | 34510 | 14 | — | 0520-settings.js |
| cycle | 34524 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34550 | 5 | — | 0530-about.js |
| shareApp | 34556 | 6 | — | 0530-about.js |
| sendFeedback | 34564 | 9 | — | 0530-about.js |
| openAbout | 34573 | 51 | — | 0530-about.js |
| loadLicenses | 34625 | 10 | — | 0530-about.js |
| openLicenses | 34635 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34665 | 1 | — | 0540-pro.js |
| proPrompt | 34671 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34708 | 5 | — | 0540-pro.js |
| openTerms | 34716 | 1 | — | 0540-pro.js |
| cautionLine | 34722 | 4 | — | 0540-pro.js |
| joinSentences | 34727 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34732 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34744 | 1 | — | 0540-pro.js |
| PRO_LINE | 34746 | 24 | — | 0540-pro.js |
| PRO_INFO | 34771 | 32 | — | 0540-pro.js |
| proFeatures | 34807 | 7 | — | 0540-pro.js |
| proIco | 34837 | 6 | — | 0540-pro.js |
| freeFeatures | 34844 | 6 | — | 0540-pro.js |
| openPro | 34850 | 7 | — | 0540-pro.js |
| proStrip | 34861 | 18 | — | 0540-pro.js |
| fillPro | 34879 | 78 | — | 0540-pro.js |
| buyPro | 34957 | 4 | — | 0540-pro.js |
| restorePro | 34961 | 5 | — | 0540-pro.js |
| proChanged | 34967 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34983 | 30 | — | 0550-export.js |
| plainNumber | 35018 | 4 | — | 0550-export.js |
| clearHistImport | 35030 | 4 | histImport | 0550-export.js |
| importHistory | 35034 | 6 | histImport | 0550-export.js |
| csvContext | 35055 | 6 | — | 0550-export.js |
| readContext | 35061 | 13 | — | 0550-export.js |
| mapSnapshot | 35074 | 1 | — | 0550-export.js |
| fitFormOk | 35079 | 1 | — | 0550-export.js |
| histArith | 35080 | 1 | — | 0550-export.js |
| histValueOk | 35081 | 1 | — | 0550-export.js |
| saysExact | 35084 | 1 | — | 0550-export.js |
| keptValueOk | 35085 | 1 | — | 0550-export.js |
| histDec | 35093 | 1 | — | 0550-export.js |
| histKindCell | 35101 | 1 | — | 0550-export.js |
| histValueCell | 35108 | 1 | — | 0550-export.js |
| histSolFits | 35111 | 9 | — | 0550-export.js |
| histValueFits | 35123 | 21 | — | 0550-export.js |
| histToolFromFile | 35148 | 15 | — | 0550-export.js |
| exprForm | 35167 | 1 | — | 0550-export.js |
| histKeyExpr | 35168 | 1 | — | 0550-export.js |
| histFromComma | 35170 | 7 | — | 0550-export.js |
| histFromFile | 35181 | 6 | — | 0550-export.js |
| histExprFromFile | 35190 | 4 | — | 0550-export.js |
| histMinute | 35196 | 1 | — | 0550-export.js |
| histFileSame | 35209 | 23 | — | 0550-export.js |
| histAnswerKey | 35235 | 6 | — | 0550-export.js |
| histSameLine | 35244 | 2 | — | 0550-export.js |
| renumberRead | 35250 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35265 | 6 | — | 0550-export.js |
| parseHistoryFile | 35272 | 91 | — | 0550-export.js |
| histCsvKey | 35388 | 1 | — | 0550-export.js |
| readHistoryFile | 35397 | 85 | histPinned | 0550-export.js |
| historyFileText | 35486 | 1 | — | 0550-export.js |
| exportHistory | 35489 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35520 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35525 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35533 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35543 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35549 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35558 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35576 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35606 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35629 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35636 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35671 | 7 | — | 0570-back-pause.js |
| resetKeys | 35682 | 5 | — | 0570-back-pause.js |
| resetSheet | 35687 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35712 | 12 | — | 0570-back-pause.js |
| undoReady | 35726 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35730 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35732 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35735 | 7 | — | 0570-back-pause.js |
| resetAll | 35742 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35772 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35781 | 23 | — | 0570-back-pause.js |
| defsOf | 35804 | 1 | — | 0570-back-pause.js |
| namesGone | 35806 | 10 | — | 0570-back-pause.js |
| putBackLater | 35819 | 7 | — | 0570-back-pause.js |
| lostSheet | 35828 | 10 | — | 0570-back-pause.js |
| resetUndo | 35838 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35899 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35908 | 4 | — | 0570-back-pause.js |
| plainObj | 35912 | 1 | — | 0570-back-pause.js |
| keptInner | 35914 | 1 | — | 0570-back-pause.js |
| nameOk | 35916 | 1 | — | 0570-back-pause.js |
| textOk | 35917 | 1 | — | 0570-back-pause.js |
| defVarOk | 35918 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35919 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35922 | 2 | — | 0570-back-pause.js |
| backupValue | 35925 | 57 | — | 0570-back-pause.js |
| backupCheck | 35985 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36034 | 4 | — | 0570-back-pause.js |
| utf8Size | 36059 | 10 | — | 0570-back-pause.js |
| megabytes | 36069 | 1 | — | 0570-back-pause.js |
| groupedInt | 36070 | 1 | — | 0570-back-pause.js |
| backupOver | 36072 | 35 | — | 0570-back-pause.js |
| backupData | 36108 | 24 | — | 0570-back-pause.js |
| backupExport | 36132 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36169 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36183 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36201 | 13 | — | 0570-back-pause.js |
| backupArrived | 36215 | 7 | — | 0570-back-pause.js |
| backupSheet | 36223 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36253 | 1 | — | 0570-back-pause.js |
| defineEach | 36255 | 13 | — | 0570-back-pause.js |
| backupApply | 36268 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36319 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36320 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36353 | 3 | — | 0580-boot.js |
| activeSkin | 36356 | 1 | — | 0580-boot.js |
| skinFace | 36358 | 6 | — | 0580-boot.js |
| openSettingAt | 36365 | 8 | — | 0580-boot.js |
| openThemes | 36374 | 5 | — | 0580-boot.js |
| closeSkinTip | 36384 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36385 | 21 | skinTip | 0580-boot.js |
| tellBars | 36409 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36419 | 7 | — | 0580-boot.js |
| addKeyHint | 36427 | 4 | — | 0580-boot.js |
| syncKeyHints | 36431 | 6 | — | 0580-boot.js |
| fitKeyHints | 36439 | 13 | — | 0580-boot.js |
| applyTheme | 36453 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36484 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36508 | 20 | — | 0580-boot.js |
| chooseLanguage | 36531 | 5 | — | 0580-boot.js |
| langAutoLabel | 36537 | 5 | — | 0580-boot.js |
| langAutoNote | 36542 | 1 | — | 0580-boot.js |
| setLanguage | 36543 | 25 | — | 0580-boot.js |
| boot | 36592 | 28 | — | 0580-boot.js |
| startupMark | 36625 | 8 | — | 0580-boot.js |
| startEngine | 36633 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
