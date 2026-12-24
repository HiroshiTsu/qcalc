# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,855、ページの関数の一番上の関数 1,640、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22912 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30798 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29829 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24299 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5116 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22656 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25735 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27696 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13543 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31550 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34355 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16466 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24951 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21742 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32600 | 193 | tools | 0480-tools-1.js |
| openWhole | 8887 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19060 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20735 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19826 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16689 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21534 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11256 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29429 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32351 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16209 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17252 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26088 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4592 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15961 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14241 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11424 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1736 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2726 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27930 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1602 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10617 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1743 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2231 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2467 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26258 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8016 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2691 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26386 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29702 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1740 | 48 | 2 | keepLine, releaseKept |
| histSel | 1718 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1745 | 7 | 2 | liveCell, liveCellOff |
| page | 2027 | 7 | 2 | setPage, settingsChanged |
| sugData | 12363 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1720 | 5 | 2 | memAdd, memOp |
| backupTip | 36482 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1718 | 4 | 2 | closeNews, showNews |
| fromBand | 1746 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5082 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5082 | 3 | 2 | commit, commitWork |
| skinTip | 36547 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1718 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1745 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1816 | 2 | 2 | autoFold, foldKeys |
| refitT | 777 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 858 | 1 | 2 | openSettings, saveSettings |
| livePending | 1744 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5082 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11801 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12363 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35192 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27134 | 4 | 1 | digitsMark |
| histReveal | 1749 | 3 | 1 | revealHistLine |
| pinch | 1876 | 3 | 1 | bindPinch |
| engineName | 34705 | 3 | 1 | startEngine |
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
| lossFound | 7641 | 18 | — | 0120-giac-3.js |
| settleLoss | 7661 | 34 | — | 0120-giac-3.js |
| lossPreview | 7697 | 6 | — | 0120-giac-3.js |
| decParts | 7705 | 1 | — | 0120-giac-3.js |
| sigDigits | 7707 | 1 | — | 0120-giac-3.js |
| roundSig | 7709 | 1 | — | 0120-giac-3.js |
| decAgree | 7711 | 1 | — | 0120-giac-3.js |
| curPrecision | 7713 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7717 | 1 | — | 0120-giac-3.js |
| ansBack | 7733 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7751 | 1 | — | 0120-giac-3.js |
| bigGet | 7757 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7760 | 1 | — | 0120-giac-3.js |
| bigTried | 7761 | 1 | — | 0120-giac-3.js |
| hpGet | 7762 | 1 | — | 0120-giac-3.js |
| selUnc | 7766 | 5 | — | 0120-giac-3.js |
| lineUsable | 7772 | 1 | — | 0120-giac-3.js |
| refApprox | 7774 | 6 | — | 0120-giac-3.js |
| refineRefs | 7784 | 36 | — | 0120-giac-3.js |
| askExact | 7826 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7834 | 10 | — | 0120-giac-3.js |
| knowSure | 7846 | 26 | — | 0120-giac-3.js |
| sureRefs | 7873 | 1 | — | 0120-giac-3.js |
| lineAgain | 7879 | 1 | — | 0120-giac-3.js |
| ungrouped | 7880 | 1 | — | 0120-giac-3.js |
| bigExact | 7881 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7922 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7934 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7940 | 4 | — | 0120-giac-3.js |
| insertResult | 7945 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7983 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7992 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7994 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8000 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8001 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8009 | 1 | — | 0120-giac-3.js |
| renderHistory | 8017 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8056 | 4 | — | 0120-giac-3.js |
| drawOlder | 8060 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8075 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8079 | 12 | — | 0120-giac-3.js |
| historyItem | 8092 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8155 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8181 | 16 | — | 0120-giac-3.js |
| oneItems | 8203 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8204 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8205 | 11 | — | 0120-giac-3.js |
| oneLines | 8216 | 14 | — | 0120-giac-3.js |
| edgeFade | 8232 | 6 | — | 0120-giac-3.js |
| fadeSel | 8242 | 1 | — | 0120-giac-3.js |
| fadesIn | 8243 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8256 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8265 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8291 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8342 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8343 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8351 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8385 | 93 | — | 0120-giac-3.js |
| functionOfX | 8481 | 8 | — | 0120-giac-3.js |
| outerParens | 8490 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8509 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8568 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8578 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8588 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8601 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8605 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8617 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8619 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8632 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8635 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8655 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8661 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8662 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8669 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8699 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8700 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8704 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8722 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8840 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8887 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9073 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9135 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9167 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9188 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10302 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10316 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10319 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10325 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10326 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10343 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10348 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10360 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10370 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10432 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10472 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10601 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10643 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10650 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10651 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10663 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10664 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10665 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10666 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10672 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10698 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10706 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10772 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10814 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10823 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10832 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10841 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10851 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10865 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10881 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10886 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10898 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10899 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10901 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10904 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10910 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10923 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10926 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10933 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10951 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10962 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10967 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10981 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10997 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11011 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11012 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11061 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11063 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11106 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11124 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11132 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11153 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11154 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11167 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11183 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11217 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11231 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11238 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11239 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11251 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11256 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11416 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11425 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11443 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11452 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11473 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11479 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11500 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11506 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11516 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11531 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11563 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11568 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11607 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11636 | 17 | — | 0150-a-line-of-the.js |
| panel | 11655 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11700 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11773 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11781 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11802 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11807 | 14 | — | 0160-examples.js |
| runStarter | 11821 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11831 | 1 | — | 0160-examples.js |
| useExample | 11973 | 5 | — | 0160-examples.js |
| openExamples | 11978 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12012 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12052 | 7 | — | 0170-catalogs.js |
| catName | 12096 | 1 | — | 0170-catalogs.js |
| openCatalog | 12215 | 73 | — | 0170-catalogs.js |
| localName | 12293 | 6 | — | 0170-catalogs.js |
| catalogRow | 12299 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12336 | 11 | — | 0170-catalogs.js |
| useItem | 12347 | 5 | — | 0170-catalogs.js |
| unitText | 12389 | 5 | — | 0170-catalogs.js |
| loadSugData | 12394 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12401 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12429 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12445 | 15 | — | 0170-catalogs.js |
| unitsIn | 12462 | 14 | — | 0170-catalogs.js |
| unitNote | 12476 | 1 | — | 0170-catalogs.js |
| conversionChips | 12511 | 13 | — | 0170-catalogs.js |
| nameChips | 12526 | 40 | — | 0170-catalogs.js |
| unitCategory | 12567 | 4 | — | 0170-catalogs.js |
| showSuggest | 12571 | 11 | — | 0170-catalogs.js |
| applySuggest | 12583 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12604 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12646 | 62 | — | 0170-catalogs.js |
| argContext | 12714 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12732 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12768 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12796 | 1 | — | 0180-plot.js |
| topParts | 12798 | 12 | — | 0180-plot.js |
| topEquals | 12811 | 9 | — | 0180-plot.js |
| polarText | 12821 | 1 | — | 0180-plot.js |
| lineItems | 12823 | 28 | — | 0180-plot.js |
| equal2dKey | 12855 | 1 | — | 0180-plot.js |
| equal2dFor | 12856 | 9 | — | 0180-plot.js |
| plotItems | 12865 | 7 | — | 0180-plot.js |
| itemDefines | 12875 | 1 | — | 0180-plot.js |
| boxKind | 12890 | 1 | — | 0180-plot.js |
| tRange | 12892 | 1 | — | 0180-plot.js |
| sampleCurve | 12894 | 27 | — | 0180-plot.js |
| marchCells | 12923 | 48 | — | 0180-plot.js |
| gridAxis | 12971 | 1 | — | 0180-plot.js |
| computeImplicit | 12973 | 50 | — | 0180-plot.js |
| implicitWindow | 13024 | 8 | — | 0180-plot.js |
| shownExpr | 13035 | 1 | — | 0180-plot.js |
| setItems | 13036 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13076 | 1 | — | 0190-sliders.js |
| sliderLetters | 13078 | 10 | — | 0190-sliders.js |
| withSliders | 13089 | 8 | — | 0190-sliders.js |
| sliderOf | 13100 | 9 | — | 0190-sliders.js |
| sliderSet | 13109 | 5 | — | 0190-sliders.js |
| sliderValues | 13114 | 5 | — | 0190-sliders.js |
| sliderShown | 13119 | 1 | — | 0190-sliders.js |
| sliderBox | 13122 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13250 | 22 | — | 0190-sliders.js |
| sliderGif | 13274 | 39 | — | 0190-sliders.js |
| frameWithBand | 13314 | 12 | — | 0190-sliders.js |
| closedCurve | 13328 | 6 | — | 0190-sliders.js |
| selfCrossings | 13340 | 35 | — | 0190-sliders.js |
| crossesItself | 13375 | 38 | — | 0190-sliders.js |
| overlapShare | 13416 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13452 | 1 | — | 0190-sliders.js |
| curveValue | 13453 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13469 | 23 | — | 0190-sliders.js |
| computeCurves | 13492 | 12 | — | 0190-sliders.js |
| curvesBox | 13505 | 8 | — | 0190-sliders.js |
| drawCurves | 13513 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13533 | 10 | — | 0190-sliders.js |
| openPlot | 13543 | 207 | — | 0190-sliders.js |
| openPlotWith | 13758 | 30 | — | 0190-sliders.js |
| askEngine | 13793 | 4 | — | 0190-sliders.js |
| askNumber | 13802 | 4 | — | 0190-sliders.js |
| askText | 13808 | 1 | — | 0190-sliders.js |
| withoutC | 13812 | 8 | — | 0190-sliders.js |
| applyPending | 13821 | 45 | — | 0190-sliders.js |
| compute | 13866 | 98 | — | 0190-sliders.js |
| autoView | 13964 | 50 | — | 0190-sliders.js |
| ctlRoom | 14015 | 4 | — | 0190-sliders.js |
| withoutRoom | 14020 | 5 | — | 0190-sliders.js |
| gifRoom | 14026 | 5 | — | 0190-sliders.js |
| niceStep | 14031 | 6 | — | 0190-sliders.js |
| fmt | 14038 | 7 | — | 0190-sliders.js |
| gridValues | 14047 | 8 | — | 0190-sliders.js |
| viewOk | 14056 | 4 | — | 0190-sliders.js |
| draw | 14060 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14171 | 27 | — | 0190-sliders.js |
| shortValue | 14200 | 10 | — | 0190-sliders.js |
| zoom | 14210 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14241 | 134 | — | 0190-sliders.js |
| showPoint | 14375 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14401 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14449 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14450 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14455 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14471 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14475 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14476 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14491 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14520 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14530 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14551 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14614 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14625 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14636 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14646 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14672 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14688 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14709 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14723 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14742 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14762 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14775 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14802 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14804 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14809 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14822 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14830 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14832 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14852 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14875 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14881 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14888 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14907 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14938 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14950 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14963 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14965 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14970 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14976 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14977 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14979 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14980 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14987 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14998 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15026 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15094 | 62 | — | 0230-area.js |
| syncAreaBox | 15157 | 8 | — | 0230-area.js |
| setAreaOpen | 15167 | 11 | — | 0230-area.js |
| revToggled | 15180 | 11 | — | 0230-area.js |
| revFailed | 15199 | 6 | — | 0230-area.js |
| revLit | 15205 | 1 | — | 0230-area.js |
| revTo3d | 15206 | 25 | — | 0230-area.js |
| revHint | 15233 | 13 | — | 0230-area.js |
| revReady | 15248 | 7 | — | 0230-area.js |
| buildShapes | 15259 | 27 | — | 0230-area.js |
| buildShapes2d | 15286 | 1 | — | 0230-area.js |
| drawShape2d | 15289 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15301 | 23 | — | 0230-area.js |
| areaG | 15324 | 1 | — | 0230-area.js |
| areaTyped | 15328 | 1 | — | 0230-area.js |
| areaPairChanged | 15329 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15401 | 16 | — | 0230-area.js |
| findCrossings | 15421 | 35 | — | 0230-area.js |
| crossingsOver | 15459 | 12 | — | 0230-area.js |
| niceNumber | 15473 | 14 | — | 0230-area.js |
| short | 15487 | 1 | — | 0230-area.js |
| splitRoots | 15489 | 8 | — | 0230-area.js |
| computeArea | 15500 | 11 | — | 0230-area.js |
| areaNotDrawn | 15512 | 10 | — | 0230-area.js |
| areaKey | 15523 | 4 | — | 0230-area.js |
| showAreaMode | 15527 | 7 | — | 0230-area.js |
| setAreaMode | 15534 | 11 | — | 0230-area.js |
| revealArea | 15546 | 9 | — | 0230-area.js |
| computeAreaOnly | 15556 | 75 | — | 0230-area.js |
| seriesY | 15633 | 11 | — | 0230-area.js |
| drawArea | 15644 | 88 | — | 0230-area.js |
| fmtK | 15733 | 5 | — | 0230-area.js |
| revState | 15739 | 4 | — | 0230-area.js |
| revUndoable | 15743 | 12 | — | 0230-area.js |
| revRestore | 15755 | 7 | — | 0230-area.js |
| revOpen | 15763 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15782 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15783 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15785 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15790 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15802 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15805 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15820 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15854 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15861 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15869 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15890 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15900 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15904 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15959 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15961 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16099 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16126 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16209 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16355 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16387 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16400 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16416 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16417 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16419 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16431 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16444 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16451 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16455 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16466 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16672 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16689 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16854 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16872 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16875 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16899 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16919 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16926 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16951 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16964 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17030 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17143 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17178 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17191 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17221 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17243 | 1 | — | 0260-volume.js |
| shapeTo3d | 17245 | 7 | — | 0260-volume.js |
| buildVolume3d | 17252 | 143 | — | 0260-volume.js |
| volumeAuto | 17397 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17409 | 6 | — | 0260-volume.js |
| drawSphere | 17417 | 26 | — | 0260-volume.js |
| clearVolume | 17444 | 8 | — | 0260-volume.js |
| setVolumeShade | 17454 | 15 | — | 0260-volume.js |
| solidNow | 17477 | 7 | — | 0260-volume.js |
| showSolidValues | 17484 | 17 | — | 0260-volume.js |
| solidRefresh | 17502 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17507 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17514 | 30 | — | 0260-volume.js |
| volumeSetup | 17545 | 10 | — | 0260-volume.js |
| realRegion | 17565 | 10 | — | 0260-volume.js |
| findRealRegion | 17575 | 58 | — | 0260-volume.js |
| signChanges | 17634 | 9 | — | 0260-volume.js |
| polar | 17643 | 1 | — | 0260-volume.js |
| regionExpr | 17646 | 6 | — | 0260-volume.js |
| regionNumeric | 17654 | 10 | — | 0260-volume.js |
| regionDigits | 17665 | 1 | — | 0260-volume.js |
| regionExact | 17671 | 1 | — | 0260-volume.js |
| regionIntegral | 17674 | 9 | — | 0260-volume.js |
| aboutValue | 17684 | 1 | — | 0260-volume.js |
| computeVolume | 17687 | 32 | — | 0260-volume.js |
| encOffer | 17722 | 9 | — | 0260-volume.js |
| computeSurface | 17733 | 64 | — | 0260-volume.js |
| encD | 17820 | 1 | — | 0260-volume.js |
| encGrid | 17822 | 5 | — | 0260-volume.js |
| encParts | 17828 | 22 | — | 0260-volume.js |
| encEdge | 17852 | 14 | — | 0260-volume.js |
| nearSimples | 17867 | 12 | — | 0260-volume.js |
| nearSimple | 17879 | 1 | — | 0260-volume.js |
| shiftSq | 17881 | 1 | — | 0260-volume.js |
| encValues | 17883 | 1 | — | 0260-volume.js |
| encRound | 17885 | 39 | — | 0260-volume.js |
| encRect | 17926 | 33 | — | 0260-volume.js |
| encSum | 17961 | 28 | — | 0260-volume.js |
| encNumeric | 17991 | 6 | — | 0260-volume.js |
| encText | 17998 | 12 | — | 0260-volume.js |
| encExpr | 18012 | 13 | — | 0260-volume.js |
| encIntegral | 18027 | 20 | — | 0260-volume.js |
| encRegion | 18050 | 34 | — | 0260-volume.js |
| computeEnclosed | 18085 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18175 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18176 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18189 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18201 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18222 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18224 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18324 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18397 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18416 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18423 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18438 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18446 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18452 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18486 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18496 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18508 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18592 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18598 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18607 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18679 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18681 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18690 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18715 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18746 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18812 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18832 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18845 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18856 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18857 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18863 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18913 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18914 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18920 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18944 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18953 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18984 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18991 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18994 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19001 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19019 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19023 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19047 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19054 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19059 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19060 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19244 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19257 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19307 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19315 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19331 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19365 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19383 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19384 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19391 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19397 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19409 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19414 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19429 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19448 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19469 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19519 | 10 | — | 0290-3d-plot-1.js |
| labText | 19530 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19533 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19534 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19545 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19560 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19565 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19584 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19599 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19628 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19630 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19632 | 1 | — | 0290-3d-plot-1.js |
| digits | 19634 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19644 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19648 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19655 | 29 | — | 0290-3d-plot-1.js |
| digText | 19685 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19694 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19696 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19698 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19702 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19714 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19794 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19803 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19819 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19826 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19999 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20026 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20055 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20076 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20088 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20101 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20114 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20172 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20175 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20204 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20282 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20313 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20354 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20399 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20406 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20412 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20421 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20426 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20432 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20433 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20434 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20438 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20439 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20440 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20448 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20500 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20524 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20581 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20611 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20642 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20666 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20673 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20728 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20735 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20946 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20965 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21008 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21011 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21012 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21014 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21018 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21024 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21139 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21188 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21208 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21343 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21356 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21413 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21534 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21699 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21742 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21942 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21963 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21965 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21976 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21995 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22026 | 1 | — | 0310-3d-plot-3.js |
| pp | 22028 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22031 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22038 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22048 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22055 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22093 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22133 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22141 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22148 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22178 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22180 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22187 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22204 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22218 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22293 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22408 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22478 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22507 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22560 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22585 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22644 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22656 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22908 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22912 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23695 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23708 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23729 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23760 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23981 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23983 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23992 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23993 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23995 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23998 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23999 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24005 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24016 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24017 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24030 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24063 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24077 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24097 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24120 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24144 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24165 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24180 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24200 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24226 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24236 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24260 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24273 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24299 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24836 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24842 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24844 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24863 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24921 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24925 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24931 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24939 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24951 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25155 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25158 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25161 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25162 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25163 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25189 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25196 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25208 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25217 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25237 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25260 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25266 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25270 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25289 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25327 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25371 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25405 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25407 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25408 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25414 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25416 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25428 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25441 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25453 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25464 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25483 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25496 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25518 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25525 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25537 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25542 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25587 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25615 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25630 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25667 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25735 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25955 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25980 | 14 | — | 0380-user-definitions.js |
| noteNames | 25995 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26014 | 8 | — | 0380-user-definitions.js |
| noArgument | 26023 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26024 | 27 | — | 0380-user-definitions.js |
| renameDef | 26055 | 9 | — | 0380-user-definitions.js |
| defsNow | 26065 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26071 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26087 | 1 | — | 0380-user-definitions.js |
| openDefs | 26088 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26232 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26240 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26259 | 9 | — | 0390-exchange-rates.js |
| openRates | 26268 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26302 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26312 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26313 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26322 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26333 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26343 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26387 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26408 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26420 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26433 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26446 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26447 | 28 | — | 0400-history-search-selection.js |
| selKey | 26480 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26481 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26505 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26530 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26538 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26567 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26575 | 12 | — | 0400-history-search-selection.js |
| selMore | 26587 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26660 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26665 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26677 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26678 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26694 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26703 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26728 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26753 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26767 | 7 | — | 0410-memory-keys.js |
| showMemory | 26774 | 9 | — | 0410-memory-keys.js |
| memOp | 26789 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26806 | 3 | — | 0410-memory-keys.js |
| memAdd | 26809 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26868 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26873 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26890 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26900 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26906 | 5 | — | 0420-what-is-new.js |
| closeNews | 26913 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26914 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26965 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26988 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26989 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26992 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27003 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27005 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27034 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27044 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27049 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27058 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27110 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27126 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27135 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27144 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27162 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27184 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27202 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27211 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27228 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27231 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27237 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27246 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27267 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27291 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27312 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27313 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27327 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27333 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27339 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27354 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27458 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27465 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27493 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27499 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27508 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27515 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27522 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27524 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27530 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27535 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27540 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27541 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27542 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27551 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27556 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27567 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27574 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27598 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27601 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27618 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27649 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27656 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27659 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27662 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27666 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27677 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27696 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27915 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27933 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27935 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27943 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27946 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27955 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27962 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27969 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27997 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27998 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28002 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28014 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28028 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28090 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28123 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28211 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28224 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28257 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28321 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28323 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28361 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28368 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28370 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28371 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28373 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28373 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28375 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28377 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28380 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28384 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28384 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28386 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28387 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28390 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28392 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28405 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28409 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28410 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28414 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28473 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28483 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28493 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28591 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28665 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28714 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28788 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28828 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28834 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28892 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28899 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28901 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28922 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28929 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28975 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28990 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28994 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29000 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29006 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29052 | 1 | — | 0450-conversion.js |
| fuelFrom | 29053 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29056 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29075 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29077 | 5 | — | 0460-statistics-1.js |
| statNum | 29083 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29098 | 5 | — | 0460-statistics-1.js |
| statVal | 29107 | 4 | — | 0460-statistics-1.js |
| statPlain | 29119 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29130 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29142 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29154 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29167 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29174 | 4 | — | 0460-statistics-1.js |
| statMedian | 29184 | 1 | — | 0460-statistics-1.js |
| statSum | 29188 | 5 | — | 0460-statistics-1.js |
| statOne | 29194 | 17 | — | 0460-statistics-1.js |
| allSame | 29214 | 1 | — | 0460-statistics-1.js |
| statLine | 29217 | 17 | — | 0460-statistics-1.js |
| statR2 | 29236 | 10 | — | 0460-statistics-1.js |
| statModels | 29247 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29366 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29379 | 20 | — | 0460-statistics-1.js |
| slipKey | 29427 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29429 | 155 | — | 0460-statistics-1.js |
| importDecode | 29599 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29616 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29637 | 7 | — | 0460-statistics-1.js |
| importParse | 29645 | 33 | — | 0460-statistics-1.js |
| importFailText | 29678 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29689 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29704 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29779 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29803 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29809 | 2 | — | 0460-statistics-1.js |
| noteWord | 29813 | 1 | — | 0460-statistics-1.js |
| noteUses | 29815 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29829 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30503 | 9 | — | 0460-statistics-1.js |
| DISTS | 30513 | 7 | — | 0460-statistics-1.js |
| distCheck | 30522 | 7 | — | 0460-statistics-1.js |
| distPdf | 30530 | 14 | — | 0460-statistics-1.js |
| distMoments | 30565 | 7 | — | 0470-statistics-2.js |
| distRange | 30572 | 8 | — | 0470-statistics-2.js |
| distExpr | 30586 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30603 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30646 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30674 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30690 | 8 | — | 0470-statistics-2.js |
| tickNum | 30698 | 1 | — | 0470-statistics-2.js |
| binStep | 30702 | 10 | — | 0470-statistics-2.js |
| statPoly | 30713 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30734 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30736 | 1 | — | 0470-statistics-2.js |
| statsNow | 30742 | 1 | — | 0470-statistics-2.js |
| statsWith | 30749 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30761 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30784 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30798 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31536 | 5 | — | 0470-statistics-2.js |
| convertPane | 31543 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31550 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31962 | 1 | — | 0480-tools-1.js |
| toolMatches | 31963 | 6 | — | 0480-tools-1.js |
| toolTexts | 31974 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31987 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31996 | 4 | — | 0480-tools-1.js |
| toolMoment | 32005 | 1 | — | 0480-tools-1.js |
| toolCopy | 32006 | 1 | — | 0480-tools-1.js |
| toolKeep | 32007 | 1 | — | 0480-tools-1.js |
| toolMemo | 32009 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32010 | 1 | — | 0480-tools-1.js |
| itApi | 32011 | 8 | — | 0480-tools-1.js |
| loadCAD | 32020 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32026 | 4 | — | 0480-tools-1.js |
| cadApi | 32030 | 12 | — | 0480-tools-1.js |
| openCAD | 32042 | 4 | — | 0480-tools-1.js |
| pickCad | 32048 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32073 | 8 | — | 0480-tools-1.js |
| cadArrived | 32081 | 26 | — | 0480-tools-1.js |
| loadAR | 32108 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32111 | 4 | — | 0480-tools-1.js |
| arApi | 32117 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32124 | 3 | — | 0480-tools-1.js |
| loadTech | 32130 | 4 | — | 0480-tools-1.js |
| jsonOf | 32134 | 1 | — | 0480-tools-1.js |
| techApi | 32135 | 23 | — | 0480-tools-1.js |
| openTech | 32158 | 3 | — | 0480-tools-1.js |
| addToolLine | 32163 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32177 | 1 | — | 0480-tools-1.js |
| itKindOf | 32182 | 15 | — | 0480-tools-1.js |
| itWork | 32197 | 4 | — | 0480-tools-1.js |
| itPreview | 32202 | 8 | — | 0480-tools-1.js |
| itCommit | 32211 | 8 | — | 0480-tools-1.js |
| updateItBand | 32222 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32238 | 3 | — | 0480-tools-1.js |
| useTool | 32241 | 11 | — | 0480-tools-1.js |
| toolRow | 32252 | 5 | — | 0480-tools-1.js |
| openTools | 32257 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32323 | 2 | — | 0480-tools-1.js |
| PV | 32326 | 23 | — | 0480-tools-1.js |
| PHYS | 32351 | 144 | — | 0480-tools-1.js |
| sigDigits | 32496 | 8 | — | 0480-tools-1.js |
| sigRound | 32506 | 13 | — | 0480-tools-1.js |
| unitShow | 32520 | 1 | — | 0480-tools-1.js |
| supNum | 32521 | 1 | — | 0480-tools-1.js |
| unitDim | 32524 | 8 | — | 0480-tools-1.js |
| closedExpr | 32535 | 1 | — | 0480-tools-1.js |
| physValue | 32536 | 15 | — | 0480-tools-1.js |
| physParse | 32552 | 6 | — | 0480-tools-1.js |
| physSolve | 32559 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32600 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32801 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32802 | 1 | — | 0480-tools-1.js |
| prRng | 32805 | 5 | — | 0480-tools-1.js |
| prGcd | 32810 | 1 | — | 0480-tools-1.js |
| prQ | 32811 | 1 | — | 0480-tools-1.js |
| prQtext | 32812 | 1 | — | 0480-tools-1.js |
| prPoly | 32815 | 9 | — | 0480-tools-1.js |
| prMake | 32825 | 75 | — | 0480-tools-1.js |
| prSteps | 32901 | 1 | — | 0480-tools-1.js |
| prAsk | 32902 | 6 | — | 0480-tools-1.js |
| prAnswer | 32909 | 8 | — | 0480-tools-1.js |
| prParts | 32918 | 7 | — | 0480-tools-1.js |
| prJudge | 32926 | 23 | — | 0480-tools-1.js |
| prHint | 32950 | 11 | — | 0480-tools-1.js |
| prRedo | 32961 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32962 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32963 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32967 | 2 | — | 0480-tools-1.js |
| prIsIT | 32969 | 1 | — | 0480-tools-1.js |
| prSub | 32970 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32971 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32972 | 76 | — | 0480-tools-1.js |
| prAskIT | 33048 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33074 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33086 | 18 | — | 0480-tools-1.js |
| prHintIT | 33105 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33133 | 32 | — | 0480-tools-1.js |
| itGoName | 33281 | 6 | — | 0490-tools-2.js |
| itGo | 33287 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33292 | 23 | — | 0490-tools-2.js |
| openITIndex | 33315 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33329 | 13 | — | 0490-tools-2.js |
| prPrint | 33342 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33352 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33462 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33546 | 1 | — | 0490-tools-2.js |
| cardOf | 33555 | 1 | — | 0490-tools-2.js |
| levelName | 33556 | 1 | — | 0490-tools-2.js |
| openLearn | 33557 | 30 | — | 0490-tools-2.js |
| cardGraph | 33588 | 34 | — | 0490-tools-2.js |
| cardExample | 33626 | 18 | — | 0490-tools-2.js |
| cardSection | 33644 | 1 | — | 0490-tools-2.js |
| symLearned | 33661 | 1 | — | 0490-tools-2.js |
| symDictInto | 33662 | 26 | — | 0490-tools-2.js |
| symExample | 33692 | 7 | — | 0490-tools-2.js |
| symSlider | 33700 | 25 | — | 0490-tools-2.js |
| openSymCard | 33726 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33753 | 33 | — | 0490-tools-2.js |
| openCard | 33787 | 34 | — | 0490-tools-2.js |
| autoArgs | 33822 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33832 | 27 | — | 0490-tools-2.js |
| keyWhere | 33863 | 8 | — | 0490-tools-2.js |
| howShown | 33871 | 1 | — | 0490-tools-2.js |
| howGo | 33872 | 1 | — | 0490-tools-2.js |
| howRow | 33873 | 9 | — | 0490-tools-2.js |
| cardForLine | 33883 | 24 | — | 0490-tools-2.js |
| cardKeys | 33908 | 1 | — | 0490-tools-2.js |
| cardHow | 33913 | 7 | — | 0490-tools-2.js |
| lsE | 33921 | 1 | — | 0490-tools-2.js |
| lsS | 33922 | 1 | — | 0490-tools-2.js |
| ownText | 33924 | 1 | — | 0490-tools-2.js |
| lessonFill | 33935 | 10 | — | 0490-tools-2.js |
| prHow | 33947 | 1 | — | 0490-tools-2.js |
| unitSheet | 33950 | 10 | — | 0490-tools-2.js |
| newestLine | 33963 | 1 | — | 0490-tools-2.js |
| openToolId | 33964 | 1 | — | 0490-tools-2.js |
| open3dTry | 33965 | 7 | — | 0490-tools-2.js |
| needLine | 33972 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33973 | 36 | — | 0490-tools-2.js |
| openAppCard | 34009 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34028 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34033 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34041 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34053 | 8 | — | 0500-lists.js |
| openLists | 34061 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34071 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34138 | 2 | — | 0510-result-actions.js |
| copyActs | 34140 | 1 | — | 0510-result-actions.js |
| valueSheet | 34141 | 6 | — | 0510-result-actions.js |
| resultSheet | 34155 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34168 | 7 | — | 0510-result-actions.js |
| keepResult | 34182 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34355 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34560 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34600 | 1 | — | 0520-settings.js |
| updateChips | 34601 | 12 | — | 0520-settings.js |
| fitBar | 34619 | 8 | — | 0520-settings.js |
| fitEntry | 34641 | 12 | — | 0520-settings.js |
| fieldInSight | 34654 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34664 | 10 | — | 0520-settings.js |
| precisionSheet | 34675 | 14 | — | 0520-settings.js |
| cycle | 34689 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34715 | 5 | — | 0530-about.js |
| shareApp | 34721 | 6 | — | 0530-about.js |
| sendFeedback | 34729 | 9 | — | 0530-about.js |
| openAbout | 34738 | 51 | — | 0530-about.js |
| loadLicenses | 34790 | 10 | — | 0530-about.js |
| openLicenses | 34800 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34830 | 1 | — | 0540-pro.js |
| proPrompt | 34836 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34873 | 5 | — | 0540-pro.js |
| openTerms | 34881 | 1 | — | 0540-pro.js |
| cautionLine | 34887 | 4 | — | 0540-pro.js |
| joinSentences | 34892 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34897 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34909 | 1 | — | 0540-pro.js |
| PRO_LINE | 34911 | 24 | — | 0540-pro.js |
| PRO_INFO | 34936 | 32 | — | 0540-pro.js |
| proFeatures | 34972 | 7 | — | 0540-pro.js |
| proIco | 35002 | 6 | — | 0540-pro.js |
| freeFeatures | 35009 | 6 | — | 0540-pro.js |
| openPro | 35015 | 7 | — | 0540-pro.js |
| proStrip | 35026 | 18 | — | 0540-pro.js |
| fillPro | 35044 | 78 | — | 0540-pro.js |
| buyPro | 35122 | 4 | — | 0540-pro.js |
| restorePro | 35126 | 5 | — | 0540-pro.js |
| proChanged | 35132 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35148 | 30 | — | 0550-export.js |
| plainNumber | 35183 | 4 | — | 0550-export.js |
| clearHistImport | 35195 | 4 | histImport | 0550-export.js |
| importHistory | 35199 | 6 | histImport | 0550-export.js |
| csvContext | 35220 | 6 | — | 0550-export.js |
| readContext | 35226 | 13 | — | 0550-export.js |
| mapSnapshot | 35239 | 1 | — | 0550-export.js |
| fitFormOk | 35244 | 1 | — | 0550-export.js |
| histArith | 35245 | 1 | — | 0550-export.js |
| histValueOk | 35246 | 1 | — | 0550-export.js |
| saysExact | 35249 | 1 | — | 0550-export.js |
| keptValueOk | 35250 | 1 | — | 0550-export.js |
| histDec | 35258 | 1 | — | 0550-export.js |
| histKindCell | 35266 | 1 | — | 0550-export.js |
| histValueCell | 35273 | 1 | — | 0550-export.js |
| histSolFits | 35276 | 9 | — | 0550-export.js |
| histValueFits | 35288 | 21 | — | 0550-export.js |
| histToolFromFile | 35313 | 15 | — | 0550-export.js |
| exprForm | 35332 | 1 | — | 0550-export.js |
| histKeyExpr | 35333 | 1 | — | 0550-export.js |
| histFromComma | 35335 | 7 | — | 0550-export.js |
| histFromFile | 35346 | 6 | — | 0550-export.js |
| histExprFromFile | 35355 | 4 | — | 0550-export.js |
| histMinute | 35361 | 1 | — | 0550-export.js |
| histFileSame | 35374 | 23 | — | 0550-export.js |
| histAnswerKey | 35400 | 6 | — | 0550-export.js |
| histSameLine | 35409 | 2 | — | 0550-export.js |
| renumberRead | 35415 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35430 | 6 | — | 0550-export.js |
| parseHistoryFile | 35437 | 91 | — | 0550-export.js |
| histCsvKey | 35553 | 1 | — | 0550-export.js |
| readHistoryFile | 35562 | 85 | histPinned | 0550-export.js |
| historyFileText | 35651 | 1 | — | 0550-export.js |
| exportHistory | 35654 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35685 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35690 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35698 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35708 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35714 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35723 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35741 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35771 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35794 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35801 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35836 | 7 | — | 0570-back-pause.js |
| resetKeys | 35847 | 5 | — | 0570-back-pause.js |
| resetSheet | 35852 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35877 | 12 | — | 0570-back-pause.js |
| undoReady | 35891 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35895 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35897 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35900 | 7 | — | 0570-back-pause.js |
| resetAll | 35907 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35937 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35946 | 23 | — | 0570-back-pause.js |
| defsOf | 35969 | 1 | — | 0570-back-pause.js |
| namesGone | 35971 | 10 | — | 0570-back-pause.js |
| putBackLater | 35984 | 7 | — | 0570-back-pause.js |
| lostSheet | 35993 | 10 | — | 0570-back-pause.js |
| resetUndo | 36003 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36064 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36073 | 4 | — | 0570-back-pause.js |
| plainObj | 36077 | 1 | — | 0570-back-pause.js |
| keptInner | 36079 | 1 | — | 0570-back-pause.js |
| nameOk | 36081 | 1 | — | 0570-back-pause.js |
| textOk | 36082 | 1 | — | 0570-back-pause.js |
| defVarOk | 36083 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36084 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36087 | 2 | — | 0570-back-pause.js |
| backupValue | 36090 | 57 | — | 0570-back-pause.js |
| backupCheck | 36150 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36199 | 4 | — | 0570-back-pause.js |
| utf8Size | 36224 | 10 | — | 0570-back-pause.js |
| megabytes | 36234 | 1 | — | 0570-back-pause.js |
| groupedInt | 36235 | 1 | — | 0570-back-pause.js |
| backupOver | 36237 | 35 | — | 0570-back-pause.js |
| backupData | 36273 | 24 | — | 0570-back-pause.js |
| backupExport | 36297 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36334 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36348 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36366 | 13 | — | 0570-back-pause.js |
| backupArrived | 36380 | 7 | — | 0570-back-pause.js |
| backupSheet | 36388 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36418 | 1 | — | 0570-back-pause.js |
| defineEach | 36420 | 12 | — | 0570-back-pause.js |
| backupApply | 36432 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36483 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36484 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36517 | 3 | — | 0580-boot.js |
| activeSkin | 36520 | 1 | — | 0580-boot.js |
| skinFace | 36522 | 6 | — | 0580-boot.js |
| openSettingAt | 36529 | 8 | — | 0580-boot.js |
| openThemes | 36538 | 5 | — | 0580-boot.js |
| closeSkinTip | 36548 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36549 | 21 | skinTip | 0580-boot.js |
| tellBars | 36573 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36583 | 7 | — | 0580-boot.js |
| addKeyHint | 36591 | 4 | — | 0580-boot.js |
| syncKeyHints | 36595 | 6 | — | 0580-boot.js |
| fitKeyHints | 36603 | 13 | — | 0580-boot.js |
| applyTheme | 36617 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36648 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36672 | 20 | — | 0580-boot.js |
| chooseLanguage | 36695 | 5 | — | 0580-boot.js |
| langAutoLabel | 36701 | 5 | — | 0580-boot.js |
| langAutoNote | 36706 | 1 | — | 0580-boot.js |
| setLanguage | 36707 | 25 | — | 0580-boot.js |
| boot | 36756 | 29 | — | 0580-boot.js |
| startupMark | 36790 | 8 | — | 0580-boot.js |
| startEngine | 36798 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
