# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,863、ページの関数の一番上の関数 1,641、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22914 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30801 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29832 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24301 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5116 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22658 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25737 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27698 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13545 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31553 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34363 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16468 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24953 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21744 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32612 | 189 | tools | 0480-tools-1.js |
| openWhole | 8889 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19062 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20737 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19828 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16691 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21536 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11258 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29432 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32354 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16211 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17254 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26090 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4592 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15963 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14243 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11426 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1736 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2726 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27932 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1602 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10619 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1743 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2231 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2467 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26260 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8018 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2691 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26388 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29705 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1740 | 48 | 2 | keepLine, releaseKept |
| histSel | 1718 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1745 | 7 | 2 | liveCell, liveCellOff |
| page | 2027 | 7 | 2 | setPage, settingsChanged |
| sugData | 12365 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1720 | 5 | 2 | memAdd, memOp |
| backupTip | 36490 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1718 | 4 | 2 | closeNews, showNews |
| fromBand | 1746 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5082 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5082 | 3 | 2 | commit, commitWork |
| skinTip | 36555 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1718 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1745 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1816 | 2 | 2 | autoFold, foldKeys |
| refitT | 777 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 858 | 1 | 2 | openSettings, saveSettings |
| livePending | 1744 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5082 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11803 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12365 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35200 | 1 | 2 | clearHistImport, importHistory |
| S | 826 | 81 | 1 | openSettings |
| NF | 897 | 44 | 1 | applyNumFmt |
| commaMode | 897 | 34 | 1 | applyNumFmt |
| engineReady | 3369 | 11 | 1 | startEngine |
| ansNos | 1619 | 9 | 1 | setAnsNos |
| PRO | 1168 | 6 | 1 | proChanged |
| keysFolded | 2275 | 6 | 1 | foldKeys |
| dualKeys | 2231 | 5 | 1 | applyDualKeys |
| histTouching | 1759 | 4 | 1 | histTouchEnd |
| rpnKeys | 2186 | 4 | 1 | buildKeypad |
| digitsSeen | 27136 | 4 | 1 | digitsMark |
| histReveal | 1749 | 3 | 1 | revealHistLine |
| pinch | 1876 | 3 | 1 | bindPinch |
| engineName | 34713 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1744 | 2 | 1 | showPreview |
| progEl | 2403 | 2 | 1 | progBand |
| previewTimer | 3369 | 2 | 1 | exprChanged |
| busyTimer | 5082 | 2 | 1 | commitWork |
| flashTimer | 5402 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 777 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 4 | — | 0020-helpers.js |
| copyText | 389 | 4 | — | 0020-helpers.js |
| openUrl | 393 | 4 | — | 0020-helpers.js |
| manualLang | 407 | 1 | — | 0020-helpers.js |
| manualUrl | 408 | 1 | — | 0020-helpers.js |
| manualPdf | 409 | 1 | — | 0020-helpers.js |
| loadManual | 410 | 11 | — | 0020-helpers.js |
| openManualWeb | 422 | 4 | — | 0020-helpers.js |
| openManual | 427 | 13 | — | 0020-helpers.js |
| renderManual | 440 | 32 | — | 0020-helpers.js |
| manualGo | 472 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 572 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 755 | 1 | — | 0040-settings.js |
| clampText | 756 | 1 | — | 0040-settings.js |
| textFactor | 757 | 1 | — | 0040-settings.js |
| textScale | 758 | 1 | — | 0040-settings.js |
| histScale | 759 | 1 | — | 0040-settings.js |
| wrapMode | 767 | 1 | — | 0040-settings.js |
| wrapChars | 768 | 1 | — | 0040-settings.js |
| applyWrap | 769 | 5 | — | 0040-settings.js |
| applyTextSize | 778 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 794 | 5 | refitT | 0040-settings.js |
| setTextFactor | 801 | 8 | — | 0040-settings.js |
| saveSettings | 859 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 879 | 4 | — | 0050-number-format.js |
| localeFormat | 886 | 11 | — | 0050-number-format.js |
| groupLike | 904 | 14 | — | 0050-number-format.js |
| applyNumFmt | 919 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 951 | 14 | — | 0050-number-format.js |
| isDigit | 965 | 1 | — | 0050-number-format.js |
| ungroupDots | 971 | 5 | — | 0050-number-format.js |
| unApart | 979 | 1 | — | 0050-number-format.js |
| toInternal | 980 | 12 | — | 0050-number-format.js |
| basedPoint | 993 | 1 | — | 0050-number-format.js |
| toDisplay | 996 | 1 | — | 0050-number-format.js |
| answerDisplay | 998 | 1 | — | 0050-number-format.js |
| withSigns | 999 | 7 | — | 0050-number-format.js |
| displayed | 1006 | 8 | — | 0050-number-format.js |
| mathSource | 1031 | 13 | — | 0050-number-format.js |
| commaMath | 1045 | 17 | — | 0050-number-format.js |
| decSign | 1063 | 1 | — | 0050-number-format.js |
| digitSpaces | 1075 | 23 | — | 0050-number-format.js |
| groupedRun | 1101 | 11 | — | 0050-number-format.js |
| barsProblem | 1115 | 5 | — | 0050-number-format.js |
| formatProblem | 1121 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1169 | 8 | — | 0060-pro.js |
| proOffered | 1177 | 1 | — | 0060-pro.js |
| hasPro | 1178 | 1 | — | 0060-pro.js |
| proGate | 1249 | 6 | — | 0060-pro.js |
| maxPrecision | 1255 | 1 | — | 0060-pro.js |
| try3dLeft | 1265 | 4 | — | 0060-pro.js |
| can3d | 1269 | 1 | — | 0060-pro.js |
| may3d | 1271 | 1 | — | 0060-pro.js |
| open3dOk | 1273 | 6 | — | 0060-pro.js |
| startTry3d | 1279 | 6 | — | 0060-pro.js |
| endTry3d | 1286 | 7 | — | 0060-pro.js |
| showTry3d | 1293 | 1 | — | 0060-pro.js |
| trycadLeft | 1298 | 1 | — | 0060-pro.js |
| trycadMark | 1302 | 1 | — | 0060-pro.js |
| trycadWasOn | 1303 | 1 | — | 0060-pro.js |
| cadOk | 1304 | 12 | — | 0060-pro.js |
| endTrycad | 1316 | 6 | — | 0060-pro.js |
| left3d | 1324 | 6 | — | 0060-pro.js |
| reviewApi | 1354 | 4 | — | 0060-pro.js |
| reviewRec | 1358 | 1 | — | 0060-pro.js |
| installTime | 1366 | 6 | — | 0060-pro.js |
| reviewWhy | 1373 | 22 | — | 0060-pro.js |
| reviewMoment | 1396 | 6 | — | 0060-pro.js |
| askReview | 1402 | 6 | — | 0060-pro.js |
| reviewNote | 1408 | 1 | — | 0060-pro.js |
| noteUse | 1414 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1419 | 9 | — | 0060-pro.js |
| reviewDone | 1429 | 7 | — | 0060-pro.js |
| decimalsOnly | 1443 | 1 | — | 0060-pro.js |
| optsFor | 1444 | 4 | — | 0060-pro.js |
| addNotes | 1451 | 4 | — | 0060-pro.js |
| exactBeside | 1458 | 4 | — | 0060-pro.js |
| plainerForms | 1462 | 17 | — | 0060-pro.js |
| engineOpts | 1479 | 7 | — | 0060-pro.js |
| timeLimit | 1509 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1527 | 14 | — | 0070-history.js |
| histLineCheck | 1567 | 16 | — | 0070-history.js |
| validAnsNo | 1583 | 1 | — | 0070-history.js |
| histNoOf | 1601 | 1 | — | 0070-history.js |
| numberLines | 1604 | 6 | histNo | 0070-history.js |
| ansSkip | 1618 | 1 | — | 0070-history.js |
| setAnsNos | 1627 | 4 | ansNos | 0070-history.js |
| ansOf | 1633 | 13 | — | 0070-history.js |
| ansFollowHistory | 1648 | 13 | — | 0070-history.js |
| ansNowIndex | 1662 | 6 | — | 0070-history.js |
| ansNowAt | 1669 | 6 | — | 0070-history.js |
| toAsk | 1690 | 1 | — | 0070-history.js |
| askUses | 1691 | 16 | — | 0070-history.js |
| saveHistoryNow | 1708 | 1 | — | 0070-history.js |
| trimHistory | 1711 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1770 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1776 | 1 | — | 0080-elements-1.js |
| histUser | 1777 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1778 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1804 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1819 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1830 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1852 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1858 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1877 | 1 | — | 0080-elements-1.js |
| pinchApply | 1880 | 9 | — | 0080-elements-1.js |
| freezeLong | 1893 | 9 | — | 0080-elements-1.js |
| thawLong | 1902 | 1 | — | 0080-elements-1.js |
| bindPinch | 1903 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2013 | 1 | — | 0080-elements-1.js |
| makeKey | 2052 | 44 | — | 0080-elements-1.js |
| bindPress | 2099 | 26 | — | 0080-elements-1.js |
| openVarPop | 2128 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2142 | 1 | — | 0080-elements-1.js |
| symPage | 2146 | 23 | — | 0080-elements-1.js |
| symFields | 2170 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2187 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2233 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2256 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2257 | 12 | — | 0080-elements-1.js |
| foldKeys | 2276 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2292 | 35 | — | 0080-elements-1.js |
| setPage | 2327 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2340 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2353 | 9 | — | 0080-elements-1.js |
| progOn | 2373 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2374 | 4 | — | 0080-elements-1.js |
| progType | 2379 | 7 | — | 0080-elements-1.js |
| progInt | 2387 | 5 | — | 0080-elements-1.js |
| progParts | 2392 | 11 | — | 0080-elements-1.js |
| progBand | 2404 | 10 | progEl | 0080-elements-1.js |
| progSave | 2414 | 1 | — | 0080-elements-1.js |
| rpnClean | 2430 | 10 | — | 0080-elements-1.js |
| rpnItem | 2441 | 8 | — | 0080-elements-1.js |
| rpnLine | 2450 | 1 | — | 0080-elements-1.js |
| rpnFill | 2452 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2459 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2466 | 1 | — | 0080-elements-1.js |
| rpnSave | 2468 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2469 | 1 | — | 0080-elements-1.js |
| rpnKey | 2473 | 7 | — | 0080-elements-1.js |
| rpnArg | 2483 | 14 | — | 0080-elements-1.js |
| rpnWork | 2500 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2510 | 1 | — | 0080-elements-1.js |
| rpnTake | 2511 | 15 | — | 0080-elements-1.js |
| rpnOp | 2526 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2551 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2562 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2573 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2579 | 7 | — | 0080-elements-1.js |
| rpnShown | 2590 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2603 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2634 | 6 | — | 0080-elements-1.js |
| progRefresh | 2641 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2646 | 37 | — | 0080-elements-1.js |
| offerUndo | 2692 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2697 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2715 | 8 | — | 0080-elements-1.js |
| tgt | 2727 | 1 | — | 0080-elements-1.js |
| targetChanged | 2728 | 1 | — | 0080-elements-1.js |
| boxSelected | 2730 | 1 | — | 0080-elements-1.js |
| insert | 2731 | 32 | — | 0080-elements-1.js |
| naturalKey | 2768 | 17 | — | 0080-elements-1.js |
| naturalMove | 2787 | 11 | — | 0080-elements-1.js |
| mlOn | 2805 | 1 | — | 0080-elements-1.js |
| mlSetup | 2816 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2845 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2847 | 1 | — | 0080-elements-1.js |
| mlFromField | 2850 | 12 | — | 0080-elements-1.js |
| mlChanged | 2863 | 12 | — | 0080-elements-1.js |
| mlWords | 2876 | 5 | — | 0080-elements-1.js |
| mlTeX | 2886 | 15 | — | 0080-elements-1.js |
| mlInsert | 2902 | 11 | — | 0080-elements-1.js |
| mlAction | 2914 | 9 | — | 0080-elements-1.js |
| action | 2923 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3013 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3131 | 14 | — | 0080-elements-1.js |
| autosize | 3145 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3167 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3174 | 15 | — | 0080-elements-1.js |
| revealX | 3189 | 15 | — | 0080-elements-1.js |
| focusExpr | 3204 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3222 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3262 | 1 | — | 0086-key-modes.js |
| kmParen | 3264 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3270 | 5 | — | 0086-key-modes.js |
| kmPlace | 3277 | 4 | — | 0086-key-modes.js |
| kmBuild | 3281 | 15 | — | 0086-key-modes.js |
| kmSet | 3296 | 4 | — | 0086-key-modes.js |
| kmSync | 3301 | 18 | — | 0086-key-modes.js |
| kmLeave | 3320 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3324 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3342 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3353 | 6 | — | 0090-elements-2.js |
| normalizeField | 3359 | 7 | — | 0090-elements-2.js |
| noteField | 3376 | 9 | — | 0090-elements-2.js |
| stepField | 3385 | 13 | — | 0090-elements-2.js |
| syncTyping | 3400 | 1 | — | 0090-elements-2.js |
| exprChanged | 3401 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3422 | 1 | — | 0090-elements-2.js |
| asRead | 3423 | 1 | — | 0090-elements-2.js |
| treeProblem | 3425 | 16 | — | 0090-elements-2.js |
| isOpen | 3442 | 1 | — | 0090-elements-2.js |
| updateMathView | 3446 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3476 | 8 | — | 0090-elements-2.js |
| mathMarks | 3487 | 9 | — | 0090-elements-2.js |
| naturalSource | 3499 | 8 | — | 0090-elements-2.js |
| revealAt | 3507 | 10 | — | 0090-elements-2.js |
| revealIn | 3518 | 5 | — | 0090-elements-2.js |
| inputNotes | 3555 | 74 | — | 0090-elements-2.js |
| withNotes | 3631 | 10 | — | 0090-elements-2.js |
| previewFor | 3643 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3668 | 9 | — | 0090-elements-2.js |
| previewRefs | 3680 | 9 | — | 0090-elements-2.js |
| runPreview | 3689 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3726 | 16 | — | 0090-elements-2.js |
| shownText | 3743 | 6 | — | 0090-elements-2.js |
| displayResult | 3749 | 6 | — | 0090-elements-2.js |
| copyResultText | 3757 | 5 | — | 0090-elements-2.js |
| latexOf | 3765 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3799 | 20 | — | 0090-elements-2.js |
| ungroupText | 3821 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3827 | 4 | — | 0090-elements-2.js |
| resultText | 3831 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3842 | 40 | — | 0090-elements-2.js |
| supText | 3895 | 1 | — | 0090-elements-2.js |
| topApprox | 3897 | 13 | — | 0090-elements-2.js |
| resultLines | 3911 | 7 | — | 0090-elements-2.js |
| hasUnits | 3919 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3925 | 7 | — | 0090-elements-2.js |
| numberNodes | 3935 | 41 | — | 0090-elements-2.js |
| plainInto | 3977 | 14 | — | 0090-elements-2.js |
| groupText | 3997 | 14 | — | 0090-elements-2.js |
| mathWords | 4015 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4079 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4110 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4147 | 7 | — | 0090-elements-2.js |
| showResult | 4154 | 20 | — | 0090-elements-2.js |
| showReply | 4174 | 1 | — | 0090-elements-2.js |
| fitLines | 4177 | 33 | — | 0090-elements-2.js |
| isMathWord | 4213 | 1 | — | 0090-elements-2.js |
| mathResult | 4216 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4356 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4357 | 6 | — | 0090-elements-2.js |
| localMessage | 4363 | 13 | — | 0090-elements-2.js |
| sayable | 4384 | 1 | — | 0090-elements-2.js |
| POLE | 4385 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4386 | 1 | — | 0090-elements-2.js |
| typedCall | 4388 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4392 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4403 | 1 | — | 0100-giac-1.js |
| casKind | 4407 | 4 | — | 0100-giac-1.js |
| lateReply | 4411 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4413 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4424 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4425 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4435 | 7 | — | 0100-giac-1.js |
| casHint | 4443 | 13 | — | 0100-giac-1.js |
| casLoad | 4459 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4463 | 9 | — | 0100-giac-1.js |
| casFailText | 4474 | 1 | — | 0100-giac-1.js |
| casPlain | 4481 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4482 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4487 | 6 | — | 0100-giac-1.js |
| casChecks | 4496 | 1 | — | 0100-giac-1.js |
| casSame | 4497 | 1 | — | 0100-giac-1.js |
| casClose | 4497 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4498 | 1 | — | 0100-giac-1.js |
| casCheck | 4498 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4505 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4535 | 21 | — | 0100-giac-1.js |
| casAngled | 4561 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4567 | 12 | — | 0100-giac-1.js |
| casSigned | 4582 | 9 | — | 0100-giac-1.js |
| casTry | 4592 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4738 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4761 | 64 | — | 0100-giac-1.js |
| whyNone | 4826 | 6 | — | 0100-giac-1.js |
| topArgs | 4833 | 10 | — | 0100-giac-1.js |
| orderNote | 4845 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4848 | 1 | — | 0100-giac-1.js |
| engineForm | 4849 | 1 | — | 0100-giac-1.js |
| exactAgain | 4860 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4871 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4909 | 15 | — | 0100-giac-1.js |
| quantityName | 4924 | 1 | — | 0100-giac-1.js |
| dimText | 4926 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4938 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4943 | 25 | — | 0100-giac-1.js |
| showPreview | 4976 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4988 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4989 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4990 | 36 | — | 0100-giac-1.js |
| inchHint | 5029 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5040 | 1 | — | 0100-giac-1.js |
| symbolNote | 5043 | 20 | — | 0100-giac-1.js |
| inchNote | 5063 | 11 | — | 0100-giac-1.js |
| cutMessage | 5075 | 6 | — | 0100-giac-1.js |
| commit | 5097 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5113 | 3 | — | 0100-giac-1.js |
| commitWork | 5116 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5396 | 1 | — | 0100-giac-1.js |
| keptStale | 5397 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5399 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5403 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5410 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5456 | 19 | — | 0100-giac-1.js |
| releaseKept | 5477 | 31 | kept | 0100-giac-1.js |
| keptCut | 5514 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5565 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5589 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5599 | 16 | — | 0100-giac-1.js |
| definitionMade | 5615 | 24 | — | 0100-giac-1.js |
| setInput | 5639 | 11 | — | 0100-giac-1.js |
| hasAns | 5656 | 1 | — | 0110-giac-2.js |
| ansResolved | 5657 | 14 | — | 0110-giac-2.js |
| ansAgain | 5676 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5700 | 7 | — | 0110-giac-2.js |
| announce | 5732 | 7 | — | 0110-giac-2.js |
| formBoxes | 5765 | 1 | — | 0110-giac-2.js |
| cfRow | 5767 | 1 | — | 0110-giac-2.js |
| cfCol | 5768 | 1 | — | 0110-giac-2.js |
| cfOp | 5769 | 1 | — | 0110-giac-2.js |
| cfBig | 5770 | 1 | — | 0110-giac-2.js |
| cfT | 5771 | 1 | — | 0110-giac-2.js |
| cfLbl | 5772 | 1 | — | 0110-giac-2.js |
| textWidth | 5872 | 1 | — | 0110-giac-2.js |
| cfTeX | 5874 | 1 | — | 0110-giac-2.js |
| renderTeX | 5875 | 4 | — | 0110-giac-2.js |
| scanBox | 5883 | 11 | — | 0110-giac-2.js |
| boxText | 5895 | 5 | — | 0110-giac-2.js |
| isName | 5900 | 1 | — | 0110-giac-2.js |
| asUnknown | 5903 | 5 | — | 0110-giac-2.js |
| formUnknown | 5911 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5913 | 9 | — | 0110-giac-2.js |
| formVar | 5923 | 5 | — | 0110-giac-2.js |
| formValue | 5928 | 10 | — | 0110-giac-2.js |
| eqNames | 5939 | 4 | — | 0110-giac-2.js |
| countEq | 5943 | 1 | — | 0110-giac-2.js |
| formProblems | 5945 | 36 | — | 0110-giac-2.js |
| formMissing | 5982 | 9 | — | 0110-giac-2.js |
| openForm | 5992 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6115 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6177 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6201 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6251 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6255 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6290 | 7 | — | 0110-giac-2.js |
| showCellPos | 6297 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6302 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6330 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6340 | 1 | — | 0110-giac-2.js |
| buildEquations | 6341 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6375 | 2 | — | 0110-giac-2.js |
| removeEquation | 6377 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6388 | 6 | — | 0110-giac-2.js |
| eqSide | 6395 | 5 | — | 0110-giac-2.js |
| solveExpr | 6400 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6414 | 4 | — | 0110-giac-2.js |
| closeForm | 6418 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6430 | 4 | — | 0110-giac-2.js |
| focusBox | 6437 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6446 | 11 | — | 0110-giac-2.js |
| formEnter | 6460 | 17 | — | 0110-giac-2.js |
| formChanged | 6477 | 68 | — | 0110-giac-2.js |
| revealResult | 6549 | 14 | — | 0110-giac-2.js |
| formInsert | 6564 | 17 | — | 0110-giac-2.js |
| formCalculate | 6581 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6614 | 8 | — | 0110-giac-2.js |
| formRestore | 6622 | 8 | — | 0110-giac-2.js |
| formRemember | 6631 | 19 | — | 0110-giac-2.js |
| keepDraft | 6653 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6658 | 5 | — | 0110-giac-2.js |
| formStep | 6664 | 14 | — | 0110-giac-2.js |
| formClear | 6678 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6689 | 23 | — | 0110-giac-2.js |
| matrixCells | 6713 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6723 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6736 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6753 | 11 | — | 0110-giac-2.js |
| pasteValue | 6766 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6774 | 10 | — | 0110-giac-2.js |
| pastedValues | 6785 | 12 | — | 0110-giac-2.js |
| pasteText | 6799 | 6 | — | 0110-giac-2.js |
| clipApi | 6808 | 1 | — | 0110-giac-2.js |
| clipShow | 6811 | 4 | — | 0110-giac-2.js |
| clipLook | 6815 | 8 | — | 0110-giac-2.js |
| clipPaste | 6823 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6836 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6903 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6912 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6941 | 27 | — | 0110-giac-2.js |
| parseBlock | 6968 | 17 | — | 0110-giac-2.js |
| formPaste | 6985 | 42 | — | 0110-giac-2.js |
| splitTop | 7029 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7040 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7083 | 9 | — | 0110-giac-2.js |
| hasX | 7098 | 1 | — | 0110-giac-2.js |
| r6 | 7099 | 1 | — | 0110-giac-2.js |
| eqVars | 7100 | 4 | — | 0110-giac-2.js |
| formGraphable | 7104 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7124 | 12 | — | 0110-giac-2.js |
| around | 7136 | 1 | — | 0110-giac-2.js |
| pairText | 7137 | 1 | — | 0110-giac-2.js |
| formGraph | 7138 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7222 | 11 | — | 0120-giac-3.js |
| plotSystem | 7234 | 15 | — | 0120-giac-3.js |
| matrixRows | 7260 | 15 | — | 0120-giac-3.js |
| graphRoute | 7275 | 39 | — | 0120-giac-3.js |
| graphOf | 7314 | 23 | — | 0120-giac-3.js |
| graphLabel | 7338 | 2 | — | 0120-giac-3.js |
| plottable | 7345 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7354 | 1 | — | 0120-giac-3.js |
| beforeClose | 7356 | 4 | — | 0120-giac-3.js |
| selectBox | 7362 | 17 | — | 0120-giac-3.js |
| firstPart | 7381 | 1 | — | 0120-giac-3.js |
| referenceParts | 7395 | 1 | — | 0120-giac-3.js |
| referenceText | 7396 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7397 | 1 | — | 0120-giac-3.js |
| lineRefs | 7399 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7400 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7427 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7434 | 20 | — | 0120-giac-3.js |
| putAns | 7457 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7468 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7470 | 1 | — | 0120-giac-3.js |
| rowValue | 7501 | 8 | — | 0120-giac-3.js |
| insertText | 7512 | 1 | — | 0120-giac-3.js |
| wrapValue | 7513 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7516 | 7 | — | 0120-giac-3.js |
| roundHowText | 7524 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7530 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7536 | 1 | — | 0120-giac-3.js |
| sureZeros | 7541 | 5 | — | 0120-giac-3.js |
| farFrom | 7547 | 8 | — | 0120-giac-3.js |
| halfUlp | 7556 | 1 | — | 0120-giac-3.js |
| keptValue | 7564 | 7 | — | 0120-giac-3.js |
| applyUnc | 7573 | 1 | — | 0120-giac-3.js |
| settlePM | 7578 | 1 | — | 0120-giac-3.js |
| settleUnc | 7583 | 22 | — | 0120-giac-3.js |
| pmRight | 7622 | 1 | — | 0120-giac-3.js |
| lossKind | 7623 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7638 | 1 | — | 0120-giac-3.js |
| lossFound | 7642 | 18 | — | 0120-giac-3.js |
| settleLoss | 7662 | 35 | — | 0120-giac-3.js |
| lossPreview | 7699 | 6 | — | 0120-giac-3.js |
| decParts | 7707 | 1 | — | 0120-giac-3.js |
| sigDigits | 7709 | 1 | — | 0120-giac-3.js |
| roundSig | 7711 | 1 | — | 0120-giac-3.js |
| decAgree | 7713 | 1 | — | 0120-giac-3.js |
| curPrecision | 7715 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7719 | 1 | — | 0120-giac-3.js |
| ansBack | 7735 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7753 | 1 | — | 0120-giac-3.js |
| bigGet | 7759 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7762 | 1 | — | 0120-giac-3.js |
| bigTried | 7763 | 1 | — | 0120-giac-3.js |
| hpGet | 7764 | 1 | — | 0120-giac-3.js |
| selUnc | 7768 | 5 | — | 0120-giac-3.js |
| lineUsable | 7774 | 1 | — | 0120-giac-3.js |
| refApprox | 7776 | 6 | — | 0120-giac-3.js |
| refineRefs | 7786 | 36 | — | 0120-giac-3.js |
| askExact | 7828 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7836 | 10 | — | 0120-giac-3.js |
| knowSure | 7848 | 26 | — | 0120-giac-3.js |
| sureRefs | 7875 | 1 | — | 0120-giac-3.js |
| lineAgain | 7881 | 1 | — | 0120-giac-3.js |
| ungrouped | 7882 | 1 | — | 0120-giac-3.js |
| bigExact | 7883 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7924 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7936 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7942 | 4 | — | 0120-giac-3.js |
| insertResult | 7947 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7985 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7994 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7996 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8002 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8003 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8011 | 1 | — | 0120-giac-3.js |
| renderHistory | 8019 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8058 | 4 | — | 0120-giac-3.js |
| drawOlder | 8062 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8077 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8081 | 12 | — | 0120-giac-3.js |
| historyItem | 8094 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8157 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8183 | 16 | — | 0120-giac-3.js |
| oneItems | 8205 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8206 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8207 | 11 | — | 0120-giac-3.js |
| oneLines | 8218 | 14 | — | 0120-giac-3.js |
| edgeFade | 8234 | 6 | — | 0120-giac-3.js |
| fadeSel | 8244 | 1 | — | 0120-giac-3.js |
| fadesIn | 8245 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8258 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8267 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8293 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8344 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8345 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8353 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8387 | 93 | — | 0120-giac-3.js |
| functionOfX | 8483 | 8 | — | 0120-giac-3.js |
| outerParens | 8492 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8511 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8570 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8580 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8590 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8603 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8607 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8619 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8621 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8634 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8637 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8657 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8663 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8664 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8671 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8701 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8702 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8706 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8724 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8842 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8889 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9075 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9137 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9169 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9190 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10304 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10318 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10362 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10372 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10434 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10474 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10603 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10645 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10652 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10653 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10665 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10666 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10667 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10668 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10674 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10700 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10708 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10774 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10816 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10825 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10834 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10843 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10853 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10867 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10883 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10888 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10900 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10901 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10903 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10906 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10912 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10925 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10926 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10928 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10935 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10953 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10964 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10969 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10983 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10999 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11063 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11065 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11108 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11126 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11134 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11155 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11156 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11169 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11219 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11233 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11240 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11241 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11253 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11258 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11418 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11427 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11445 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11454 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11475 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11481 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11502 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11508 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11518 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11533 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11565 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11570 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11609 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11638 | 17 | — | 0150-a-line-of-the.js |
| panel | 11657 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11702 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11775 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11783 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11804 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11809 | 14 | — | 0160-examples.js |
| runStarter | 11823 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11833 | 1 | — | 0160-examples.js |
| useExample | 11975 | 5 | — | 0160-examples.js |
| openExamples | 11980 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12014 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12054 | 7 | — | 0170-catalogs.js |
| catName | 12098 | 1 | — | 0170-catalogs.js |
| openCatalog | 12217 | 73 | — | 0170-catalogs.js |
| localName | 12295 | 6 | — | 0170-catalogs.js |
| catalogRow | 12301 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12338 | 11 | — | 0170-catalogs.js |
| useItem | 12349 | 5 | — | 0170-catalogs.js |
| unitText | 12391 | 5 | — | 0170-catalogs.js |
| loadSugData | 12396 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12403 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12431 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12447 | 15 | — | 0170-catalogs.js |
| unitsIn | 12464 | 14 | — | 0170-catalogs.js |
| unitNote | 12478 | 1 | — | 0170-catalogs.js |
| conversionChips | 12513 | 13 | — | 0170-catalogs.js |
| nameChips | 12528 | 40 | — | 0170-catalogs.js |
| unitCategory | 12569 | 4 | — | 0170-catalogs.js |
| showSuggest | 12573 | 11 | — | 0170-catalogs.js |
| applySuggest | 12585 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12606 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12648 | 62 | — | 0170-catalogs.js |
| argContext | 12716 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12734 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12770 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12798 | 1 | — | 0180-plot.js |
| topParts | 12800 | 12 | — | 0180-plot.js |
| topEquals | 12813 | 9 | — | 0180-plot.js |
| polarText | 12823 | 1 | — | 0180-plot.js |
| lineItems | 12825 | 28 | — | 0180-plot.js |
| equal2dKey | 12857 | 1 | — | 0180-plot.js |
| equal2dFor | 12858 | 9 | — | 0180-plot.js |
| plotItems | 12867 | 7 | — | 0180-plot.js |
| itemDefines | 12877 | 1 | — | 0180-plot.js |
| boxKind | 12892 | 1 | — | 0180-plot.js |
| tRange | 12894 | 1 | — | 0180-plot.js |
| sampleCurve | 12896 | 27 | — | 0180-plot.js |
| marchCells | 12925 | 48 | — | 0180-plot.js |
| gridAxis | 12973 | 1 | — | 0180-plot.js |
| computeImplicit | 12975 | 50 | — | 0180-plot.js |
| implicitWindow | 13026 | 8 | — | 0180-plot.js |
| shownExpr | 13037 | 1 | — | 0180-plot.js |
| setItems | 13038 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13078 | 1 | — | 0190-sliders.js |
| sliderLetters | 13080 | 10 | — | 0190-sliders.js |
| withSliders | 13091 | 8 | — | 0190-sliders.js |
| sliderOf | 13102 | 9 | — | 0190-sliders.js |
| sliderSet | 13111 | 5 | — | 0190-sliders.js |
| sliderValues | 13116 | 5 | — | 0190-sliders.js |
| sliderShown | 13121 | 1 | — | 0190-sliders.js |
| sliderBox | 13124 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13252 | 22 | — | 0190-sliders.js |
| sliderGif | 13276 | 39 | — | 0190-sliders.js |
| frameWithBand | 13316 | 12 | — | 0190-sliders.js |
| closedCurve | 13330 | 6 | — | 0190-sliders.js |
| selfCrossings | 13342 | 35 | — | 0190-sliders.js |
| crossesItself | 13377 | 38 | — | 0190-sliders.js |
| overlapShare | 13418 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13454 | 1 | — | 0190-sliders.js |
| curveValue | 13455 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13471 | 23 | — | 0190-sliders.js |
| computeCurves | 13494 | 12 | — | 0190-sliders.js |
| curvesBox | 13507 | 8 | — | 0190-sliders.js |
| drawCurves | 13515 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13535 | 10 | — | 0190-sliders.js |
| openPlot | 13545 | 207 | — | 0190-sliders.js |
| openPlotWith | 13760 | 30 | — | 0190-sliders.js |
| askEngine | 13795 | 4 | — | 0190-sliders.js |
| askNumber | 13804 | 4 | — | 0190-sliders.js |
| askText | 13810 | 1 | — | 0190-sliders.js |
| withoutC | 13814 | 8 | — | 0190-sliders.js |
| applyPending | 13823 | 45 | — | 0190-sliders.js |
| compute | 13868 | 98 | — | 0190-sliders.js |
| autoView | 13966 | 50 | — | 0190-sliders.js |
| ctlRoom | 14017 | 4 | — | 0190-sliders.js |
| withoutRoom | 14022 | 5 | — | 0190-sliders.js |
| gifRoom | 14028 | 5 | — | 0190-sliders.js |
| niceStep | 14033 | 6 | — | 0190-sliders.js |
| fmt | 14040 | 7 | — | 0190-sliders.js |
| gridValues | 14049 | 8 | — | 0190-sliders.js |
| viewOk | 14058 | 4 | — | 0190-sliders.js |
| draw | 14062 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14173 | 27 | — | 0190-sliders.js |
| shortValue | 14202 | 10 | — | 0190-sliders.js |
| zoom | 14212 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14243 | 134 | — | 0190-sliders.js |
| showPoint | 14377 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14403 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14451 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14452 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14457 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14473 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14477 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14478 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14493 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14522 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14532 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14553 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14609 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14616 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14627 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14638 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14648 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14674 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14690 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14711 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14725 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14744 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14764 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14777 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14806 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14811 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14824 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14832 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14834 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14854 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14877 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14883 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14890 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14909 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14940 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14952 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14965 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14967 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14972 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14978 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14979 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14981 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14982 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14989 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15000 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15028 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15096 | 62 | — | 0230-area.js |
| syncAreaBox | 15159 | 8 | — | 0230-area.js |
| setAreaOpen | 15169 | 11 | — | 0230-area.js |
| revToggled | 15182 | 11 | — | 0230-area.js |
| revFailed | 15201 | 6 | — | 0230-area.js |
| revLit | 15207 | 1 | — | 0230-area.js |
| revTo3d | 15208 | 25 | — | 0230-area.js |
| revHint | 15235 | 13 | — | 0230-area.js |
| revReady | 15250 | 7 | — | 0230-area.js |
| buildShapes | 15261 | 27 | — | 0230-area.js |
| buildShapes2d | 15288 | 1 | — | 0230-area.js |
| drawShape2d | 15291 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15303 | 23 | — | 0230-area.js |
| areaG | 15326 | 1 | — | 0230-area.js |
| areaTyped | 15330 | 1 | — | 0230-area.js |
| areaPairChanged | 15331 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15403 | 16 | — | 0230-area.js |
| findCrossings | 15423 | 35 | — | 0230-area.js |
| crossingsOver | 15461 | 12 | — | 0230-area.js |
| niceNumber | 15475 | 14 | — | 0230-area.js |
| short | 15489 | 1 | — | 0230-area.js |
| splitRoots | 15491 | 8 | — | 0230-area.js |
| computeArea | 15502 | 11 | — | 0230-area.js |
| areaNotDrawn | 15514 | 10 | — | 0230-area.js |
| areaKey | 15525 | 4 | — | 0230-area.js |
| showAreaMode | 15529 | 7 | — | 0230-area.js |
| setAreaMode | 15536 | 11 | — | 0230-area.js |
| revealArea | 15548 | 9 | — | 0230-area.js |
| computeAreaOnly | 15558 | 75 | — | 0230-area.js |
| seriesY | 15635 | 11 | — | 0230-area.js |
| drawArea | 15646 | 88 | — | 0230-area.js |
| fmtK | 15735 | 5 | — | 0230-area.js |
| revState | 15741 | 4 | — | 0230-area.js |
| revUndoable | 15745 | 12 | — | 0230-area.js |
| revRestore | 15757 | 7 | — | 0230-area.js |
| revOpen | 15765 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15784 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15785 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15787 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15792 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15804 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15807 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15822 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15856 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15863 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15871 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15892 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15902 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15906 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15961 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15963 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16101 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16128 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16211 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16357 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16389 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16402 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16418 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16419 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16421 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16433 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16446 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16453 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16457 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16468 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16674 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16691 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16856 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16874 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16877 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16901 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16921 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16928 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16953 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16966 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17032 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17145 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17180 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17193 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17223 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17245 | 1 | — | 0260-volume.js |
| shapeTo3d | 17247 | 7 | — | 0260-volume.js |
| buildVolume3d | 17254 | 143 | — | 0260-volume.js |
| volumeAuto | 17399 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17411 | 6 | — | 0260-volume.js |
| drawSphere | 17419 | 26 | — | 0260-volume.js |
| clearVolume | 17446 | 8 | — | 0260-volume.js |
| setVolumeShade | 17456 | 15 | — | 0260-volume.js |
| solidNow | 17479 | 7 | — | 0260-volume.js |
| showSolidValues | 17486 | 17 | — | 0260-volume.js |
| solidRefresh | 17504 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17509 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17516 | 30 | — | 0260-volume.js |
| volumeSetup | 17547 | 10 | — | 0260-volume.js |
| realRegion | 17567 | 10 | — | 0260-volume.js |
| findRealRegion | 17577 | 58 | — | 0260-volume.js |
| signChanges | 17636 | 9 | — | 0260-volume.js |
| polar | 17645 | 1 | — | 0260-volume.js |
| regionExpr | 17648 | 6 | — | 0260-volume.js |
| regionNumeric | 17656 | 10 | — | 0260-volume.js |
| regionDigits | 17667 | 1 | — | 0260-volume.js |
| regionExact | 17673 | 1 | — | 0260-volume.js |
| regionIntegral | 17676 | 9 | — | 0260-volume.js |
| aboutValue | 17686 | 1 | — | 0260-volume.js |
| computeVolume | 17689 | 32 | — | 0260-volume.js |
| encOffer | 17724 | 9 | — | 0260-volume.js |
| computeSurface | 17735 | 64 | — | 0260-volume.js |
| encD | 17822 | 1 | — | 0260-volume.js |
| encGrid | 17824 | 5 | — | 0260-volume.js |
| encParts | 17830 | 22 | — | 0260-volume.js |
| encEdge | 17854 | 14 | — | 0260-volume.js |
| nearSimples | 17869 | 12 | — | 0260-volume.js |
| nearSimple | 17881 | 1 | — | 0260-volume.js |
| shiftSq | 17883 | 1 | — | 0260-volume.js |
| encValues | 17885 | 1 | — | 0260-volume.js |
| encRound | 17887 | 39 | — | 0260-volume.js |
| encRect | 17928 | 33 | — | 0260-volume.js |
| encSum | 17963 | 28 | — | 0260-volume.js |
| encNumeric | 17993 | 6 | — | 0260-volume.js |
| encText | 18000 | 12 | — | 0260-volume.js |
| encExpr | 18014 | 13 | — | 0260-volume.js |
| encIntegral | 18029 | 20 | — | 0260-volume.js |
| encRegion | 18052 | 34 | — | 0260-volume.js |
| computeEnclosed | 18087 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18177 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18178 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18191 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18203 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18224 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18226 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18326 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18399 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18416 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18416 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18418 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18425 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18440 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18448 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18454 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18488 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18498 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18510 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18594 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18600 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18609 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18681 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18683 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18692 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18717 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18748 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18814 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18834 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18847 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18858 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18859 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18865 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18915 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18916 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18922 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18946 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18955 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18986 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18993 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18996 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19003 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19021 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19025 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19049 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19056 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19061 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19062 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19246 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19259 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19309 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19317 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19333 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19367 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19385 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19386 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19393 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19399 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19411 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19416 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19431 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19450 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19471 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19521 | 10 | — | 0290-3d-plot-1.js |
| labText | 19532 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19535 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19536 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19547 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19562 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19567 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19586 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19601 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19630 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19632 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19634 | 1 | — | 0290-3d-plot-1.js |
| digits | 19636 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19646 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19650 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19657 | 29 | — | 0290-3d-plot-1.js |
| digText | 19687 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19696 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19698 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19700 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19704 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19716 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19796 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19805 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19821 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19828 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20001 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20028 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20057 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20078 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20090 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20103 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20116 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20174 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20177 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20206 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20284 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20315 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20356 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20401 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20408 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20414 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20423 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20428 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20434 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20435 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20436 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20440 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20441 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20442 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20450 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20502 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20526 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20583 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20613 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20644 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20668 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20675 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20730 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20737 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20948 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20967 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21010 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21013 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21014 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21016 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21020 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21026 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21141 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21190 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21210 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21345 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21358 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21415 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21536 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21701 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21744 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21944 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21965 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21967 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21978 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21997 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22028 | 1 | — | 0310-3d-plot-3.js |
| pp | 22030 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22033 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22040 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22050 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22057 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22095 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22135 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22143 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22150 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22180 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22182 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22189 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22206 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22220 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22295 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22410 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22480 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22509 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22562 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22587 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22646 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22658 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22910 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22914 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23697 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23710 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23731 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23762 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23982 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23983 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23985 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23995 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24000 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24001 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24007 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24018 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24019 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24032 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24065 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24079 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24099 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24122 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24146 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24167 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24182 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24202 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24228 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24238 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24262 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24275 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24301 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24838 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24844 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24846 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24865 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24923 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24927 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24933 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24941 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24953 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25157 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25160 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25163 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25164 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25165 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25191 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25198 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25210 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25219 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25239 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25262 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25268 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25272 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25291 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25329 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25373 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25407 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25409 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25410 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25416 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25418 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25430 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25443 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25455 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25466 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25485 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25498 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25520 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25527 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25539 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25544 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25589 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25617 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25632 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25669 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25737 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25957 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25982 | 14 | — | 0380-user-definitions.js |
| noteNames | 25997 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26016 | 8 | — | 0380-user-definitions.js |
| noArgument | 26025 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26026 | 27 | — | 0380-user-definitions.js |
| renameDef | 26057 | 9 | — | 0380-user-definitions.js |
| defsNow | 26067 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26073 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26089 | 1 | — | 0380-user-definitions.js |
| openDefs | 26090 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26234 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26242 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26261 | 9 | — | 0390-exchange-rates.js |
| openRates | 26270 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26304 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26314 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26315 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26324 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26335 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26345 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26389 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26410 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26422 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26435 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26448 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26449 | 28 | — | 0400-history-search-selection.js |
| selKey | 26482 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26483 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26507 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26532 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26540 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26569 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26577 | 12 | — | 0400-history-search-selection.js |
| selMore | 26589 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26662 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26667 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26679 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26680 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26696 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26705 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26730 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26755 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26769 | 7 | — | 0410-memory-keys.js |
| showMemory | 26776 | 9 | — | 0410-memory-keys.js |
| memOp | 26791 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26808 | 3 | — | 0410-memory-keys.js |
| memAdd | 26811 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26870 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26875 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26892 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26902 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26908 | 5 | — | 0420-what-is-new.js |
| closeNews | 26915 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26916 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26967 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26990 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26994 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27005 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27007 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27036 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27046 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27051 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27060 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27110 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27112 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27128 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27137 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27146 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27164 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27186 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27204 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27213 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27230 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27233 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27239 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27248 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27258 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27269 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27293 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27314 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27315 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27329 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27335 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27341 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27356 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27460 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27467 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27495 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27501 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27510 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27517 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27524 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27526 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27532 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27537 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27542 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27543 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27544 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27553 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27558 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27569 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27576 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27600 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27603 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27620 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27651 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27658 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27661 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27664 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27668 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27679 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27698 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27917 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27935 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27937 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27945 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27948 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27957 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27964 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27971 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27999 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28000 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28004 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28016 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28030 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28092 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28125 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28213 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28226 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28259 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28323 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28325 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28363 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28370 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28372 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28373 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28375 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28375 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28377 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28379 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28382 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28386 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28386 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28389 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28390 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28394 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28407 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28411 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28416 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28475 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28485 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28495 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28593 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28667 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28716 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28790 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28830 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28836 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28894 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28901 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28903 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28930 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28931 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28977 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28992 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28996 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29002 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29008 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29054 | 1 | — | 0450-conversion.js |
| fuelFrom | 29055 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29058 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29077 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29079 | 5 | — | 0460-statistics-1.js |
| statNum | 29085 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29100 | 5 | — | 0460-statistics-1.js |
| statVal | 29109 | 4 | — | 0460-statistics-1.js |
| statPlain | 29121 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29132 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29144 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29156 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29169 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29176 | 4 | — | 0460-statistics-1.js |
| statMedian | 29186 | 1 | — | 0460-statistics-1.js |
| statSum | 29190 | 5 | — | 0460-statistics-1.js |
| statOne | 29196 | 17 | — | 0460-statistics-1.js |
| allSame | 29216 | 1 | — | 0460-statistics-1.js |
| statLine | 29219 | 17 | — | 0460-statistics-1.js |
| statR2 | 29238 | 10 | — | 0460-statistics-1.js |
| statModels | 29249 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29368 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29381 | 21 | — | 0460-statistics-1.js |
| slipKey | 29430 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29432 | 155 | — | 0460-statistics-1.js |
| importDecode | 29602 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29619 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29640 | 7 | — | 0460-statistics-1.js |
| importParse | 29648 | 33 | — | 0460-statistics-1.js |
| importFailText | 29681 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29692 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29707 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29782 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29806 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29812 | 2 | — | 0460-statistics-1.js |
| noteWord | 29816 | 1 | — | 0460-statistics-1.js |
| noteUses | 29818 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29832 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30506 | 9 | — | 0460-statistics-1.js |
| DISTS | 30516 | 7 | — | 0460-statistics-1.js |
| distCheck | 30525 | 7 | — | 0460-statistics-1.js |
| distPdf | 30533 | 14 | — | 0460-statistics-1.js |
| distMoments | 30568 | 7 | — | 0470-statistics-2.js |
| distRange | 30575 | 8 | — | 0470-statistics-2.js |
| distExpr | 30589 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30606 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30649 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30677 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30693 | 8 | — | 0470-statistics-2.js |
| tickNum | 30701 | 1 | — | 0470-statistics-2.js |
| binStep | 30705 | 10 | — | 0470-statistics-2.js |
| statPoly | 30716 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30737 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30739 | 1 | — | 0470-statistics-2.js |
| statsNow | 30745 | 1 | — | 0470-statistics-2.js |
| statsWith | 30752 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30764 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30787 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30801 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31539 | 5 | — | 0470-statistics-2.js |
| convertPane | 31546 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31553 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31965 | 1 | — | 0480-tools-1.js |
| toolMatches | 31966 | 6 | — | 0480-tools-1.js |
| toolTexts | 31977 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31990 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31999 | 4 | — | 0480-tools-1.js |
| toolMoment | 32008 | 1 | — | 0480-tools-1.js |
| toolCopy | 32009 | 1 | — | 0480-tools-1.js |
| toolKeep | 32010 | 1 | — | 0480-tools-1.js |
| toolMemo | 32012 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32013 | 1 | — | 0480-tools-1.js |
| itApi | 32014 | 8 | — | 0480-tools-1.js |
| loadCAD | 32023 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32029 | 4 | — | 0480-tools-1.js |
| cadApi | 32033 | 12 | — | 0480-tools-1.js |
| openCAD | 32045 | 4 | — | 0480-tools-1.js |
| pickCad | 32051 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32076 | 8 | — | 0480-tools-1.js |
| cadArrived | 32084 | 26 | — | 0480-tools-1.js |
| loadAR | 32111 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32114 | 4 | — | 0480-tools-1.js |
| arApi | 32120 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32127 | 3 | — | 0480-tools-1.js |
| loadTech | 32133 | 4 | — | 0480-tools-1.js |
| jsonOf | 32137 | 1 | — | 0480-tools-1.js |
| techApi | 32138 | 23 | — | 0480-tools-1.js |
| openTech | 32161 | 3 | — | 0480-tools-1.js |
| addToolLine | 32166 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32180 | 1 | — | 0480-tools-1.js |
| itKindOf | 32185 | 15 | — | 0480-tools-1.js |
| itWork | 32200 | 4 | — | 0480-tools-1.js |
| itPreview | 32205 | 8 | — | 0480-tools-1.js |
| itCommit | 32214 | 8 | — | 0480-tools-1.js |
| updateItBand | 32225 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32241 | 3 | — | 0480-tools-1.js |
| useTool | 32244 | 11 | — | 0480-tools-1.js |
| toolRow | 32255 | 5 | — | 0480-tools-1.js |
| openTools | 32260 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32326 | 2 | — | 0480-tools-1.js |
| PV | 32329 | 23 | — | 0480-tools-1.js |
| PHYS | 32354 | 144 | — | 0480-tools-1.js |
| sigDigits | 32499 | 8 | — | 0480-tools-1.js |
| sigRound | 32509 | 13 | — | 0480-tools-1.js |
| unitShow | 32523 | 1 | — | 0480-tools-1.js |
| supNum | 32524 | 1 | — | 0480-tools-1.js |
| unitDim | 32527 | 8 | — | 0480-tools-1.js |
| ownPut | 32537 | 7 | — | 0480-tools-1.js |
| closedExpr | 32547 | 1 | — | 0480-tools-1.js |
| physValue | 32548 | 15 | — | 0480-tools-1.js |
| physParse | 32564 | 6 | — | 0480-tools-1.js |
| physSolve | 32571 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32612 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32809 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32810 | 1 | — | 0480-tools-1.js |
| prRng | 32813 | 5 | — | 0480-tools-1.js |
| prGcd | 32818 | 1 | — | 0480-tools-1.js |
| prQ | 32819 | 1 | — | 0480-tools-1.js |
| prQtext | 32820 | 1 | — | 0480-tools-1.js |
| prPoly | 32823 | 9 | — | 0480-tools-1.js |
| prMake | 32833 | 75 | — | 0480-tools-1.js |
| prSteps | 32909 | 1 | — | 0480-tools-1.js |
| prAsk | 32910 | 6 | — | 0480-tools-1.js |
| prAnswer | 32917 | 8 | — | 0480-tools-1.js |
| prParts | 32926 | 7 | — | 0480-tools-1.js |
| prJudge | 32934 | 23 | — | 0480-tools-1.js |
| prHint | 32958 | 11 | — | 0480-tools-1.js |
| prRedo | 32969 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32970 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32971 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32975 | 2 | — | 0480-tools-1.js |
| prIsIT | 32977 | 1 | — | 0480-tools-1.js |
| prSub | 32978 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32979 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32980 | 76 | — | 0480-tools-1.js |
| prAskIT | 33056 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33082 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33094 | 18 | — | 0480-tools-1.js |
| prHintIT | 33113 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33141 | 32 | — | 0480-tools-1.js |
| itGoName | 33289 | 6 | — | 0490-tools-2.js |
| itGo | 33295 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33300 | 23 | — | 0490-tools-2.js |
| openITIndex | 33323 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33337 | 13 | — | 0490-tools-2.js |
| prPrint | 33350 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33360 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33470 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33554 | 1 | — | 0490-tools-2.js |
| cardOf | 33563 | 1 | — | 0490-tools-2.js |
| levelName | 33564 | 1 | — | 0490-tools-2.js |
| openLearn | 33565 | 30 | — | 0490-tools-2.js |
| cardGraph | 33596 | 34 | — | 0490-tools-2.js |
| cardExample | 33634 | 18 | — | 0490-tools-2.js |
| cardSection | 33652 | 1 | — | 0490-tools-2.js |
| symLearned | 33669 | 1 | — | 0490-tools-2.js |
| symDictInto | 33670 | 26 | — | 0490-tools-2.js |
| symExample | 33700 | 7 | — | 0490-tools-2.js |
| symSlider | 33708 | 25 | — | 0490-tools-2.js |
| openSymCard | 33734 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33761 | 33 | — | 0490-tools-2.js |
| openCard | 33795 | 34 | — | 0490-tools-2.js |
| autoArgs | 33830 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33840 | 27 | — | 0490-tools-2.js |
| keyWhere | 33871 | 8 | — | 0490-tools-2.js |
| howShown | 33879 | 1 | — | 0490-tools-2.js |
| howGo | 33880 | 1 | — | 0490-tools-2.js |
| howRow | 33881 | 9 | — | 0490-tools-2.js |
| cardForLine | 33891 | 24 | — | 0490-tools-2.js |
| cardKeys | 33916 | 1 | — | 0490-tools-2.js |
| cardHow | 33921 | 7 | — | 0490-tools-2.js |
| lsE | 33929 | 1 | — | 0490-tools-2.js |
| lsS | 33930 | 1 | — | 0490-tools-2.js |
| ownText | 33932 | 1 | — | 0490-tools-2.js |
| lessonFill | 33943 | 10 | — | 0490-tools-2.js |
| prHow | 33955 | 1 | — | 0490-tools-2.js |
| unitSheet | 33958 | 10 | — | 0490-tools-2.js |
| newestLine | 33971 | 1 | — | 0490-tools-2.js |
| openToolId | 33972 | 1 | — | 0490-tools-2.js |
| open3dTry | 33973 | 7 | — | 0490-tools-2.js |
| needLine | 33980 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33981 | 36 | — | 0490-tools-2.js |
| openAppCard | 34017 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34036 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34041 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34049 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34061 | 8 | — | 0500-lists.js |
| openLists | 34069 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34079 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34146 | 2 | — | 0510-result-actions.js |
| copyActs | 34148 | 1 | — | 0510-result-actions.js |
| valueSheet | 34149 | 6 | — | 0510-result-actions.js |
| resultSheet | 34163 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34176 | 7 | — | 0510-result-actions.js |
| keepResult | 34190 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34363 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34568 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34608 | 1 | — | 0520-settings.js |
| updateChips | 34609 | 12 | — | 0520-settings.js |
| fitBar | 34627 | 8 | — | 0520-settings.js |
| fitEntry | 34649 | 12 | — | 0520-settings.js |
| fieldInSight | 34662 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34672 | 10 | — | 0520-settings.js |
| precisionSheet | 34683 | 14 | — | 0520-settings.js |
| cycle | 34697 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34723 | 5 | — | 0530-about.js |
| shareApp | 34729 | 6 | — | 0530-about.js |
| sendFeedback | 34737 | 9 | — | 0530-about.js |
| openAbout | 34746 | 51 | — | 0530-about.js |
| loadLicenses | 34798 | 10 | — | 0530-about.js |
| openLicenses | 34808 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34838 | 1 | — | 0540-pro.js |
| proPrompt | 34844 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34881 | 5 | — | 0540-pro.js |
| openTerms | 34889 | 1 | — | 0540-pro.js |
| cautionLine | 34895 | 4 | — | 0540-pro.js |
| joinSentences | 34900 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34905 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34917 | 1 | — | 0540-pro.js |
| PRO_LINE | 34919 | 24 | — | 0540-pro.js |
| PRO_INFO | 34944 | 32 | — | 0540-pro.js |
| proFeatures | 34980 | 7 | — | 0540-pro.js |
| proIco | 35010 | 6 | — | 0540-pro.js |
| freeFeatures | 35017 | 6 | — | 0540-pro.js |
| openPro | 35023 | 7 | — | 0540-pro.js |
| proStrip | 35034 | 18 | — | 0540-pro.js |
| fillPro | 35052 | 78 | — | 0540-pro.js |
| buyPro | 35130 | 4 | — | 0540-pro.js |
| restorePro | 35134 | 5 | — | 0540-pro.js |
| proChanged | 35140 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35156 | 30 | — | 0550-export.js |
| plainNumber | 35191 | 4 | — | 0550-export.js |
| clearHistImport | 35203 | 4 | histImport | 0550-export.js |
| importHistory | 35207 | 6 | histImport | 0550-export.js |
| csvContext | 35228 | 6 | — | 0550-export.js |
| readContext | 35234 | 13 | — | 0550-export.js |
| mapSnapshot | 35247 | 1 | — | 0550-export.js |
| fitFormOk | 35252 | 1 | — | 0550-export.js |
| histArith | 35253 | 1 | — | 0550-export.js |
| histValueOk | 35254 | 1 | — | 0550-export.js |
| saysExact | 35257 | 1 | — | 0550-export.js |
| keptValueOk | 35258 | 1 | — | 0550-export.js |
| histDec | 35266 | 1 | — | 0550-export.js |
| histKindCell | 35274 | 1 | — | 0550-export.js |
| histValueCell | 35281 | 1 | — | 0550-export.js |
| histSolFits | 35284 | 9 | — | 0550-export.js |
| histValueFits | 35296 | 21 | — | 0550-export.js |
| histToolFromFile | 35321 | 15 | — | 0550-export.js |
| exprForm | 35340 | 1 | — | 0550-export.js |
| histKeyExpr | 35341 | 1 | — | 0550-export.js |
| histFromComma | 35343 | 7 | — | 0550-export.js |
| histFromFile | 35354 | 6 | — | 0550-export.js |
| histExprFromFile | 35363 | 4 | — | 0550-export.js |
| histMinute | 35369 | 1 | — | 0550-export.js |
| histFileSame | 35382 | 23 | — | 0550-export.js |
| histAnswerKey | 35408 | 6 | — | 0550-export.js |
| histSameLine | 35417 | 2 | — | 0550-export.js |
| renumberRead | 35423 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35438 | 6 | — | 0550-export.js |
| parseHistoryFile | 35445 | 91 | — | 0550-export.js |
| histCsvKey | 35561 | 1 | — | 0550-export.js |
| readHistoryFile | 35570 | 85 | histPinned | 0550-export.js |
| historyFileText | 35659 | 1 | — | 0550-export.js |
| exportHistory | 35662 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35693 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35698 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35706 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35716 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35722 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35731 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35749 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35779 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35802 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35809 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35844 | 7 | — | 0570-back-pause.js |
| resetKeys | 35855 | 5 | — | 0570-back-pause.js |
| resetSheet | 35860 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35885 | 12 | — | 0570-back-pause.js |
| undoReady | 35899 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35903 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35905 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35908 | 7 | — | 0570-back-pause.js |
| resetAll | 35915 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35945 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35954 | 23 | — | 0570-back-pause.js |
| defsOf | 35977 | 1 | — | 0570-back-pause.js |
| namesGone | 35979 | 10 | — | 0570-back-pause.js |
| putBackLater | 35992 | 7 | — | 0570-back-pause.js |
| lostSheet | 36001 | 10 | — | 0570-back-pause.js |
| resetUndo | 36011 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36072 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36081 | 4 | — | 0570-back-pause.js |
| plainObj | 36085 | 1 | — | 0570-back-pause.js |
| keptInner | 36087 | 1 | — | 0570-back-pause.js |
| nameOk | 36089 | 1 | — | 0570-back-pause.js |
| textOk | 36090 | 1 | — | 0570-back-pause.js |
| defVarOk | 36091 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36092 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36095 | 2 | — | 0570-back-pause.js |
| backupValue | 36098 | 57 | — | 0570-back-pause.js |
| backupCheck | 36158 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36207 | 4 | — | 0570-back-pause.js |
| utf8Size | 36232 | 10 | — | 0570-back-pause.js |
| megabytes | 36242 | 1 | — | 0570-back-pause.js |
| groupedInt | 36243 | 1 | — | 0570-back-pause.js |
| backupOver | 36245 | 35 | — | 0570-back-pause.js |
| backupData | 36281 | 24 | — | 0570-back-pause.js |
| backupExport | 36305 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36342 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36356 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36374 | 13 | — | 0570-back-pause.js |
| backupArrived | 36388 | 7 | — | 0570-back-pause.js |
| backupSheet | 36396 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36426 | 1 | — | 0570-back-pause.js |
| defineEach | 36428 | 12 | — | 0570-back-pause.js |
| backupApply | 36440 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36491 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36492 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36525 | 3 | — | 0580-boot.js |
| activeSkin | 36528 | 1 | — | 0580-boot.js |
| skinFace | 36530 | 6 | — | 0580-boot.js |
| openSettingAt | 36537 | 8 | — | 0580-boot.js |
| openThemes | 36546 | 5 | — | 0580-boot.js |
| closeSkinTip | 36556 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36557 | 21 | skinTip | 0580-boot.js |
| tellBars | 36581 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36591 | 7 | — | 0580-boot.js |
| addKeyHint | 36599 | 4 | — | 0580-boot.js |
| syncKeyHints | 36603 | 6 | — | 0580-boot.js |
| fitKeyHints | 36611 | 13 | — | 0580-boot.js |
| applyTheme | 36625 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36656 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36680 | 20 | — | 0580-boot.js |
| chooseLanguage | 36703 | 5 | — | 0580-boot.js |
| langAutoLabel | 36709 | 5 | — | 0580-boot.js |
| langAutoNote | 36714 | 1 | — | 0580-boot.js |
| setLanguage | 36715 | 25 | — | 0580-boot.js |
| boot | 36764 | 29 | — | 0580-boot.js |
| startupMark | 36798 | 8 | — | 0580-boot.js |
| startEngine | 36806 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
