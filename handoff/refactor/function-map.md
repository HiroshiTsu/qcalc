# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,871、ページの関数の一番上の関数 1,642、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22925 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30813 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29844 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24312 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5120 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22669 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25748 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27711 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13547 | 214 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31565 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34370 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16477 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24964 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21755 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32615 | 193 | tools | 0480-tools-1.js |
| openWhole | 8891 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19071 | 185 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20748 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19839 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16700 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21547 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11260 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29444 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32366 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16220 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17263 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26101 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4596 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15972 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14252 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11428 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1736 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2726 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27945 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1602 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10621 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1743 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2231 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2467 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26271 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8020 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2691 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26399 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29717 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1740 | 48 | 2 | keepLine, releaseKept |
| histSel | 1718 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1745 | 7 | 2 | liveCell, liveCellOff |
| page | 2027 | 7 | 2 | setPage, settingsChanged |
| sugData | 12367 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1720 | 5 | 2 | memAdd, memOp |
| backupTip | 36498 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1718 | 4 | 2 | closeNews, showNews |
| fromBand | 1746 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5086 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5086 | 3 | 2 | commit, commitWork |
| skinTip | 36563 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1718 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1745 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1816 | 2 | 2 | autoFold, foldKeys |
| refitT | 777 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 858 | 1 | 2 | openSettings, saveSettings |
| livePending | 1744 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5086 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11805 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12367 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35207 | 1 | 2 | clearHistImport, importHistory |
| S | 826 | 81 | 1 | openSettings |
| NF | 897 | 44 | 1 | applyNumFmt |
| commaMode | 897 | 34 | 1 | applyNumFmt |
| engineReady | 3373 | 11 | 1 | startEngine |
| ansNos | 1619 | 9 | 1 | setAnsNos |
| PRO | 1168 | 6 | 1 | proChanged |
| keysFolded | 2275 | 6 | 1 | foldKeys |
| dualKeys | 2231 | 5 | 1 | applyDualKeys |
| histTouching | 1759 | 4 | 1 | histTouchEnd |
| rpnKeys | 2186 | 4 | 1 | buildKeypad |
| digitsSeen | 27149 | 4 | 1 | digitsMark |
| histReveal | 1749 | 3 | 1 | revealHistLine |
| pinch | 1876 | 3 | 1 | bindPinch |
| engineName | 34720 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1744 | 2 | 1 | showPreview |
| progEl | 2403 | 2 | 1 | progBand |
| previewTimer | 3373 | 2 | 1 | exprChanged |
| busyTimer | 5086 | 2 | 1 | commitWork |
| flashTimer | 5406 | 2 | 1 | flashRecorded |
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
| nfOpts | 2727 | 1 | — | 0080-elements-1.js |
| tgt | 2730 | 1 | — | 0080-elements-1.js |
| boxed | 2730 | 1 | — | 0080-elements-1.js |
| targetChanged | 2731 | 1 | — | 0080-elements-1.js |
| boxSelected | 2733 | 1 | — | 0080-elements-1.js |
| insert | 2734 | 32 | — | 0080-elements-1.js |
| naturalKey | 2771 | 17 | — | 0080-elements-1.js |
| naturalMove | 2790 | 11 | — | 0080-elements-1.js |
| mlOn | 2808 | 1 | — | 0080-elements-1.js |
| mlSetup | 2819 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2848 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2850 | 1 | — | 0080-elements-1.js |
| mlFromField | 2853 | 12 | — | 0080-elements-1.js |
| mlChanged | 2866 | 12 | — | 0080-elements-1.js |
| mlWords | 2879 | 5 | — | 0080-elements-1.js |
| mlTeX | 2889 | 15 | — | 0080-elements-1.js |
| mlInsert | 2905 | 11 | — | 0080-elements-1.js |
| mlAction | 2917 | 9 | — | 0080-elements-1.js |
| action | 2926 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3017 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3135 | 14 | — | 0080-elements-1.js |
| autosize | 3149 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3171 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3178 | 15 | — | 0080-elements-1.js |
| revealX | 3193 | 15 | — | 0080-elements-1.js |
| focusExpr | 3208 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3226 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3266 | 1 | — | 0086-key-modes.js |
| kmParen | 3268 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3274 | 5 | — | 0086-key-modes.js |
| kmPlace | 3281 | 4 | — | 0086-key-modes.js |
| kmBuild | 3285 | 15 | — | 0086-key-modes.js |
| kmSet | 3300 | 4 | — | 0086-key-modes.js |
| kmSync | 3305 | 18 | — | 0086-key-modes.js |
| kmLeave | 3324 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3328 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3346 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3357 | 6 | — | 0090-elements-2.js |
| normalizeField | 3363 | 7 | — | 0090-elements-2.js |
| noteField | 3380 | 9 | — | 0090-elements-2.js |
| stepField | 3389 | 13 | — | 0090-elements-2.js |
| syncTyping | 3404 | 1 | — | 0090-elements-2.js |
| exprChanged | 3405 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3426 | 1 | — | 0090-elements-2.js |
| asRead | 3427 | 1 | — | 0090-elements-2.js |
| treeProblem | 3429 | 16 | — | 0090-elements-2.js |
| isOpen | 3446 | 1 | — | 0090-elements-2.js |
| updateMathView | 3450 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3480 | 8 | — | 0090-elements-2.js |
| mathMarks | 3491 | 9 | — | 0090-elements-2.js |
| naturalSource | 3503 | 8 | — | 0090-elements-2.js |
| revealAt | 3511 | 10 | — | 0090-elements-2.js |
| revealIn | 3522 | 5 | — | 0090-elements-2.js |
| inputNotes | 3559 | 74 | — | 0090-elements-2.js |
| withNotes | 3635 | 10 | — | 0090-elements-2.js |
| previewFor | 3647 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3672 | 9 | — | 0090-elements-2.js |
| previewRefs | 3684 | 9 | — | 0090-elements-2.js |
| runPreview | 3693 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3730 | 16 | — | 0090-elements-2.js |
| shownText | 3747 | 6 | — | 0090-elements-2.js |
| displayResult | 3753 | 6 | — | 0090-elements-2.js |
| copyResultText | 3761 | 5 | — | 0090-elements-2.js |
| latexOf | 3769 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3803 | 20 | — | 0090-elements-2.js |
| ungroupText | 3825 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3831 | 4 | — | 0090-elements-2.js |
| resultText | 3835 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3846 | 40 | — | 0090-elements-2.js |
| supText | 3899 | 1 | — | 0090-elements-2.js |
| topApprox | 3901 | 13 | — | 0090-elements-2.js |
| resultLines | 3915 | 7 | — | 0090-elements-2.js |
| hasUnits | 3923 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3929 | 7 | — | 0090-elements-2.js |
| numberNodes | 3939 | 41 | — | 0090-elements-2.js |
| plainInto | 3981 | 14 | — | 0090-elements-2.js |
| groupText | 4001 | 14 | — | 0090-elements-2.js |
| mathWords | 4019 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4083 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4114 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4151 | 7 | — | 0090-elements-2.js |
| showResult | 4158 | 20 | — | 0090-elements-2.js |
| showReply | 4178 | 1 | — | 0090-elements-2.js |
| fitLines | 4181 | 33 | — | 0090-elements-2.js |
| isMathWord | 4217 | 1 | — | 0090-elements-2.js |
| mathResult | 4220 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4360 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4361 | 6 | — | 0090-elements-2.js |
| localMessage | 4367 | 13 | — | 0090-elements-2.js |
| sayable | 4388 | 1 | — | 0090-elements-2.js |
| POLE | 4389 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4390 | 1 | — | 0090-elements-2.js |
| typedCall | 4392 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4396 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4407 | 1 | — | 0100-giac-1.js |
| casKind | 4411 | 4 | — | 0100-giac-1.js |
| lateReply | 4415 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4417 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4428 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4429 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4439 | 7 | — | 0100-giac-1.js |
| casHint | 4447 | 13 | — | 0100-giac-1.js |
| casLoad | 4463 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4467 | 9 | — | 0100-giac-1.js |
| casFailText | 4478 | 1 | — | 0100-giac-1.js |
| casPlain | 4485 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4486 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4491 | 6 | — | 0100-giac-1.js |
| casChecks | 4500 | 1 | — | 0100-giac-1.js |
| casSame | 4501 | 1 | — | 0100-giac-1.js |
| casClose | 4501 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4502 | 1 | — | 0100-giac-1.js |
| casCheck | 4502 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4509 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4539 | 21 | — | 0100-giac-1.js |
| casAngled | 4565 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4571 | 12 | — | 0100-giac-1.js |
| casSigned | 4586 | 9 | — | 0100-giac-1.js |
| casTry | 4596 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4742 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4765 | 64 | — | 0100-giac-1.js |
| whyNone | 4830 | 6 | — | 0100-giac-1.js |
| topArgs | 4837 | 10 | — | 0100-giac-1.js |
| orderNote | 4849 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4852 | 1 | — | 0100-giac-1.js |
| engineForm | 4853 | 1 | — | 0100-giac-1.js |
| exactAgain | 4864 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4875 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4913 | 15 | — | 0100-giac-1.js |
| quantityName | 4928 | 1 | — | 0100-giac-1.js |
| dimText | 4930 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4942 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4947 | 25 | — | 0100-giac-1.js |
| showPreview | 4980 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4992 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4993 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4994 | 36 | — | 0100-giac-1.js |
| inchHint | 5033 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5044 | 1 | — | 0100-giac-1.js |
| symbolNote | 5047 | 20 | — | 0100-giac-1.js |
| inchNote | 5067 | 11 | — | 0100-giac-1.js |
| cutMessage | 5079 | 6 | — | 0100-giac-1.js |
| commit | 5101 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5117 | 3 | — | 0100-giac-1.js |
| commitWork | 5120 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5400 | 1 | — | 0100-giac-1.js |
| keptStale | 5401 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5403 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5407 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5414 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5460 | 19 | — | 0100-giac-1.js |
| releaseKept | 5481 | 31 | kept | 0100-giac-1.js |
| keptCut | 5518 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5569 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5593 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5603 | 16 | — | 0100-giac-1.js |
| definitionMade | 5619 | 24 | — | 0100-giac-1.js |
| setInput | 5643 | 11 | — | 0100-giac-1.js |
| hasAns | 5660 | 1 | — | 0110-giac-2.js |
| ansResolved | 5661 | 14 | — | 0110-giac-2.js |
| ansAgain | 5680 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5704 | 7 | — | 0110-giac-2.js |
| announce | 5736 | 7 | — | 0110-giac-2.js |
| formBoxes | 5769 | 1 | — | 0110-giac-2.js |
| cfRow | 5771 | 1 | — | 0110-giac-2.js |
| cfCol | 5772 | 1 | — | 0110-giac-2.js |
| cfOp | 5773 | 1 | — | 0110-giac-2.js |
| cfBig | 5774 | 1 | — | 0110-giac-2.js |
| cfT | 5775 | 1 | — | 0110-giac-2.js |
| cfLbl | 5776 | 1 | — | 0110-giac-2.js |
| textWidth | 5876 | 1 | — | 0110-giac-2.js |
| cfTeX | 5878 | 1 | — | 0110-giac-2.js |
| renderTeX | 5879 | 4 | — | 0110-giac-2.js |
| scanBox | 5887 | 11 | — | 0110-giac-2.js |
| boxText | 5899 | 5 | — | 0110-giac-2.js |
| isName | 5904 | 1 | — | 0110-giac-2.js |
| asUnknown | 5907 | 5 | — | 0110-giac-2.js |
| formUnknown | 5915 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5917 | 9 | — | 0110-giac-2.js |
| formVar | 5927 | 5 | — | 0110-giac-2.js |
| formValue | 5932 | 10 | — | 0110-giac-2.js |
| eqNames | 5943 | 4 | — | 0110-giac-2.js |
| countEq | 5947 | 1 | — | 0110-giac-2.js |
| formProblems | 5949 | 36 | — | 0110-giac-2.js |
| formMissing | 5986 | 9 | — | 0110-giac-2.js |
| openForm | 5996 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6119 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6181 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6205 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6255 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6259 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6294 | 7 | — | 0110-giac-2.js |
| showCellPos | 6301 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6306 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6334 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6344 | 1 | — | 0110-giac-2.js |
| buildEquations | 6345 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6379 | 2 | — | 0110-giac-2.js |
| removeEquation | 6381 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6392 | 6 | — | 0110-giac-2.js |
| eqSide | 6399 | 5 | — | 0110-giac-2.js |
| solveExpr | 6404 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6418 | 4 | — | 0110-giac-2.js |
| closeForm | 6422 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6434 | 4 | — | 0110-giac-2.js |
| focusBox | 6441 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6450 | 11 | — | 0110-giac-2.js |
| formEnter | 6464 | 17 | — | 0110-giac-2.js |
| formChanged | 6481 | 68 | — | 0110-giac-2.js |
| revealResult | 6553 | 14 | — | 0110-giac-2.js |
| formInsert | 6568 | 17 | — | 0110-giac-2.js |
| formCalculate | 6585 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6618 | 8 | — | 0110-giac-2.js |
| formRestore | 6626 | 8 | — | 0110-giac-2.js |
| formRemember | 6635 | 19 | — | 0110-giac-2.js |
| keepDraft | 6657 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6662 | 5 | — | 0110-giac-2.js |
| formStep | 6668 | 14 | — | 0110-giac-2.js |
| formClear | 6682 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6693 | 23 | — | 0110-giac-2.js |
| matrixCells | 6717 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6727 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6740 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6757 | 11 | — | 0110-giac-2.js |
| pasteValue | 6770 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6778 | 10 | — | 0110-giac-2.js |
| pastedValues | 6789 | 12 | — | 0110-giac-2.js |
| pasteText | 6803 | 6 | — | 0110-giac-2.js |
| clipApi | 6812 | 1 | — | 0110-giac-2.js |
| clipShow | 6815 | 4 | — | 0110-giac-2.js |
| clipLook | 6819 | 8 | — | 0110-giac-2.js |
| clipPaste | 6827 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6840 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6907 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6916 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6945 | 27 | — | 0110-giac-2.js |
| parseBlock | 6972 | 17 | — | 0110-giac-2.js |
| formPaste | 6989 | 42 | — | 0110-giac-2.js |
| splitTop | 7033 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7044 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7087 | 9 | — | 0110-giac-2.js |
| hasX | 7102 | 1 | — | 0110-giac-2.js |
| r6 | 7103 | 1 | — | 0110-giac-2.js |
| eqVars | 7104 | 4 | — | 0110-giac-2.js |
| formGraphable | 7108 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7128 | 12 | — | 0110-giac-2.js |
| around | 7140 | 1 | — | 0110-giac-2.js |
| pairText | 7141 | 1 | — | 0110-giac-2.js |
| formGraph | 7142 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7226 | 11 | — | 0120-giac-3.js |
| plotSystem | 7238 | 15 | — | 0120-giac-3.js |
| matrixRows | 7264 | 15 | — | 0120-giac-3.js |
| graphRoute | 7279 | 39 | — | 0120-giac-3.js |
| graphOf | 7318 | 23 | — | 0120-giac-3.js |
| graphLabel | 7342 | 2 | — | 0120-giac-3.js |
| plottable | 7349 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7358 | 1 | — | 0120-giac-3.js |
| beforeClose | 7360 | 4 | — | 0120-giac-3.js |
| selectBox | 7366 | 17 | — | 0120-giac-3.js |
| firstPart | 7385 | 1 | — | 0120-giac-3.js |
| referenceParts | 7399 | 1 | — | 0120-giac-3.js |
| referenceText | 7400 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7401 | 1 | — | 0120-giac-3.js |
| lineRefs | 7403 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7404 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7431 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7438 | 20 | — | 0120-giac-3.js |
| putAns | 7461 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7472 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7474 | 1 | — | 0120-giac-3.js |
| rowValue | 7505 | 8 | — | 0120-giac-3.js |
| insertText | 7516 | 1 | — | 0120-giac-3.js |
| wrapValue | 7517 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7520 | 7 | — | 0120-giac-3.js |
| roundHowText | 7528 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7534 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7540 | 1 | — | 0120-giac-3.js |
| sureZeros | 7545 | 5 | — | 0120-giac-3.js |
| farFrom | 7551 | 8 | — | 0120-giac-3.js |
| halfUlp | 7560 | 1 | — | 0120-giac-3.js |
| keptValue | 7568 | 7 | — | 0120-giac-3.js |
| applyUnc | 7577 | 1 | — | 0120-giac-3.js |
| settlePM | 7582 | 1 | — | 0120-giac-3.js |
| settleUnc | 7587 | 22 | — | 0120-giac-3.js |
| pmRight | 7626 | 1 | — | 0120-giac-3.js |
| lossKind | 7627 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7642 | 1 | — | 0120-giac-3.js |
| lossFound | 7645 | 18 | — | 0120-giac-3.js |
| settleLoss | 7665 | 34 | — | 0120-giac-3.js |
| lossPreview | 7701 | 6 | — | 0120-giac-3.js |
| decParts | 7709 | 1 | — | 0120-giac-3.js |
| sigDigits | 7711 | 1 | — | 0120-giac-3.js |
| roundSig | 7713 | 1 | — | 0120-giac-3.js |
| decAgree | 7715 | 1 | — | 0120-giac-3.js |
| curPrecision | 7717 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7721 | 1 | — | 0120-giac-3.js |
| ansBack | 7737 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7755 | 1 | — | 0120-giac-3.js |
| bigGet | 7761 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7764 | 1 | — | 0120-giac-3.js |
| bigTried | 7765 | 1 | — | 0120-giac-3.js |
| hpGet | 7766 | 1 | — | 0120-giac-3.js |
| selUnc | 7770 | 5 | — | 0120-giac-3.js |
| lineUsable | 7776 | 1 | — | 0120-giac-3.js |
| refApprox | 7778 | 6 | — | 0120-giac-3.js |
| refineRefs | 7788 | 36 | — | 0120-giac-3.js |
| askExact | 7830 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7838 | 10 | — | 0120-giac-3.js |
| knowSure | 7850 | 26 | — | 0120-giac-3.js |
| sureRefs | 7877 | 1 | — | 0120-giac-3.js |
| lineAgain | 7883 | 1 | — | 0120-giac-3.js |
| ungrouped | 7884 | 1 | — | 0120-giac-3.js |
| bigExact | 7885 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7926 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7938 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7944 | 4 | — | 0120-giac-3.js |
| insertResult | 7949 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7987 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7996 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7998 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8004 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8005 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8013 | 1 | — | 0120-giac-3.js |
| renderHistory | 8021 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8060 | 4 | — | 0120-giac-3.js |
| drawOlder | 8064 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8079 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8083 | 12 | — | 0120-giac-3.js |
| historyItem | 8096 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8159 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8185 | 16 | — | 0120-giac-3.js |
| oneItems | 8207 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8208 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8209 | 11 | — | 0120-giac-3.js |
| oneLines | 8220 | 14 | — | 0120-giac-3.js |
| edgeFade | 8236 | 6 | — | 0120-giac-3.js |
| fadeSel | 8246 | 1 | — | 0120-giac-3.js |
| fadesIn | 8247 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8260 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8269 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8295 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8346 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8347 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8355 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8389 | 93 | — | 0120-giac-3.js |
| functionOfX | 8485 | 8 | — | 0120-giac-3.js |
| outerParens | 8494 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8513 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8572 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8582 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8592 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8605 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8609 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8621 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8623 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8636 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8639 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8659 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8665 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8666 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8673 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8703 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8704 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8708 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8726 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8844 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8891 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9077 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9139 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9171 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9192 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10306 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10320 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10329 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10330 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10352 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10364 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10374 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10436 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10476 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10605 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10647 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10654 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10655 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10667 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10668 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10669 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10670 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10676 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10702 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10710 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10776 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10818 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10827 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10836 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10845 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10855 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10869 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10885 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10890 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10902 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10903 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10905 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10908 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10914 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10927 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10928 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10930 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10937 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10955 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10966 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10971 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10985 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11001 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11015 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11016 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11065 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11067 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11110 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11128 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11136 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11157 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11158 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11171 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11187 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11221 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11235 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11242 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11243 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11255 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11260 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11420 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11429 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11447 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11456 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11477 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11483 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11504 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11510 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11520 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11535 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11567 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11572 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11611 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11640 | 17 | — | 0150-a-line-of-the.js |
| panel | 11659 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11704 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11777 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11785 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11806 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11811 | 14 | — | 0160-examples.js |
| runStarter | 11825 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11835 | 1 | — | 0160-examples.js |
| useExample | 11977 | 5 | — | 0160-examples.js |
| openExamples | 11982 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12016 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12056 | 7 | — | 0170-catalogs.js |
| catName | 12100 | 1 | — | 0170-catalogs.js |
| openCatalog | 12219 | 73 | — | 0170-catalogs.js |
| localName | 12297 | 6 | — | 0170-catalogs.js |
| catalogRow | 12303 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12340 | 11 | — | 0170-catalogs.js |
| useItem | 12351 | 5 | — | 0170-catalogs.js |
| unitText | 12393 | 5 | — | 0170-catalogs.js |
| loadSugData | 12398 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12405 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12433 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12449 | 15 | — | 0170-catalogs.js |
| unitsIn | 12466 | 14 | — | 0170-catalogs.js |
| unitNote | 12480 | 1 | — | 0170-catalogs.js |
| conversionChips | 12515 | 13 | — | 0170-catalogs.js |
| nameChips | 12530 | 40 | — | 0170-catalogs.js |
| unitCategory | 12571 | 4 | — | 0170-catalogs.js |
| showSuggest | 12575 | 11 | — | 0170-catalogs.js |
| applySuggest | 12587 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12608 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12650 | 62 | — | 0170-catalogs.js |
| argContext | 12718 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12736 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12772 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12800 | 1 | — | 0180-plot.js |
| topParts | 12802 | 12 | — | 0180-plot.js |
| topEquals | 12815 | 9 | — | 0180-plot.js |
| polarText | 12825 | 1 | — | 0180-plot.js |
| lineItems | 12827 | 28 | — | 0180-plot.js |
| equal2dKey | 12859 | 1 | — | 0180-plot.js |
| equal2dFor | 12860 | 9 | — | 0180-plot.js |
| plotItems | 12869 | 7 | — | 0180-plot.js |
| itemDefines | 12879 | 1 | — | 0180-plot.js |
| boxKind | 12894 | 1 | — | 0180-plot.js |
| tRange | 12896 | 1 | — | 0180-plot.js |
| sampleCurve | 12898 | 27 | — | 0180-plot.js |
| marchCells | 12927 | 48 | — | 0180-plot.js |
| gridAxis | 12975 | 1 | — | 0180-plot.js |
| computeImplicit | 12977 | 50 | — | 0180-plot.js |
| implicitWindow | 13028 | 8 | — | 0180-plot.js |
| shownExpr | 13039 | 1 | — | 0180-plot.js |
| setItems | 13040 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13080 | 1 | — | 0190-sliders.js |
| sliderLetters | 13082 | 10 | — | 0190-sliders.js |
| withSliders | 13093 | 8 | — | 0190-sliders.js |
| sliderOf | 13104 | 9 | — | 0190-sliders.js |
| sliderSet | 13113 | 5 | — | 0190-sliders.js |
| sliderValues | 13118 | 5 | — | 0190-sliders.js |
| sliderShown | 13123 | 1 | — | 0190-sliders.js |
| sliderBox | 13126 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13254 | 22 | — | 0190-sliders.js |
| sliderGif | 13278 | 39 | — | 0190-sliders.js |
| frameWithBand | 13318 | 12 | — | 0190-sliders.js |
| closedCurve | 13332 | 6 | — | 0190-sliders.js |
| selfCrossings | 13344 | 35 | — | 0190-sliders.js |
| crossesItself | 13379 | 38 | — | 0190-sliders.js |
| overlapShare | 13420 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13456 | 1 | — | 0190-sliders.js |
| curveValue | 13457 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13473 | 23 | — | 0190-sliders.js |
| computeCurves | 13496 | 12 | — | 0190-sliders.js |
| curvesBox | 13509 | 8 | — | 0190-sliders.js |
| drawCurves | 13517 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13537 | 10 | — | 0190-sliders.js |
| openPlot | 13547 | 214 | — | 0190-sliders.js |
| openPlotWith | 13769 | 30 | — | 0190-sliders.js |
| askEngine | 13804 | 4 | — | 0190-sliders.js |
| askNumber | 13813 | 4 | — | 0190-sliders.js |
| askText | 13819 | 1 | — | 0190-sliders.js |
| withoutC | 13823 | 8 | — | 0190-sliders.js |
| applyPending | 13832 | 45 | — | 0190-sliders.js |
| compute | 13877 | 98 | — | 0190-sliders.js |
| autoView | 13975 | 50 | — | 0190-sliders.js |
| ctlRoom | 14026 | 4 | — | 0190-sliders.js |
| withoutRoom | 14031 | 5 | — | 0190-sliders.js |
| gifRoom | 14037 | 5 | — | 0190-sliders.js |
| niceStep | 14042 | 6 | — | 0190-sliders.js |
| fmt | 14049 | 7 | — | 0190-sliders.js |
| gridValues | 14058 | 8 | — | 0190-sliders.js |
| viewOk | 14067 | 4 | — | 0190-sliders.js |
| draw | 14071 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14182 | 27 | — | 0190-sliders.js |
| shortValue | 14211 | 10 | — | 0190-sliders.js |
| zoom | 14221 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14252 | 134 | — | 0190-sliders.js |
| showPoint | 14386 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14412 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14460 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14461 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14466 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14482 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14486 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14487 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14502 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14531 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14541 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14562 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14619 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14621 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14625 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14636 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14647 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14657 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14683 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14699 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14720 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14734 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14753 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14771 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14773 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14786 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14813 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14815 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14820 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14833 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14841 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14843 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14863 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14886 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14892 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14899 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14918 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14949 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14961 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14974 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14976 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14981 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14987 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14988 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14990 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14991 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14998 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15009 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15037 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15105 | 62 | — | 0230-area.js |
| syncAreaBox | 15168 | 8 | — | 0230-area.js |
| setAreaOpen | 15178 | 11 | — | 0230-area.js |
| revToggled | 15191 | 11 | — | 0230-area.js |
| revFailed | 15210 | 6 | — | 0230-area.js |
| revLit | 15216 | 1 | — | 0230-area.js |
| revTo3d | 15217 | 25 | — | 0230-area.js |
| revHint | 15244 | 13 | — | 0230-area.js |
| revReady | 15259 | 7 | — | 0230-area.js |
| buildShapes | 15270 | 27 | — | 0230-area.js |
| buildShapes2d | 15297 | 1 | — | 0230-area.js |
| drawShape2d | 15300 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15312 | 23 | — | 0230-area.js |
| areaG | 15335 | 1 | — | 0230-area.js |
| areaTyped | 15339 | 1 | — | 0230-area.js |
| areaPairChanged | 15340 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15412 | 16 | — | 0230-area.js |
| findCrossings | 15432 | 35 | — | 0230-area.js |
| crossingsOver | 15470 | 12 | — | 0230-area.js |
| niceNumber | 15484 | 14 | — | 0230-area.js |
| short | 15498 | 1 | — | 0230-area.js |
| splitRoots | 15500 | 8 | — | 0230-area.js |
| computeArea | 15511 | 11 | — | 0230-area.js |
| areaNotDrawn | 15523 | 10 | — | 0230-area.js |
| areaKey | 15534 | 4 | — | 0230-area.js |
| showAreaMode | 15538 | 7 | — | 0230-area.js |
| setAreaMode | 15545 | 11 | — | 0230-area.js |
| revealArea | 15557 | 9 | — | 0230-area.js |
| computeAreaOnly | 15567 | 75 | — | 0230-area.js |
| seriesY | 15644 | 11 | — | 0230-area.js |
| drawArea | 15655 | 88 | — | 0230-area.js |
| fmtK | 15744 | 5 | — | 0230-area.js |
| revState | 15750 | 4 | — | 0230-area.js |
| revUndoable | 15754 | 12 | — | 0230-area.js |
| revRestore | 15766 | 7 | — | 0230-area.js |
| revOpen | 15774 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15793 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15794 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15796 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15801 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15813 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15816 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15831 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15865 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15872 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15880 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15901 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15911 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15915 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15970 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15972 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16110 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16137 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16220 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16366 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16398 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16411 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16427 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16428 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16430 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16442 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16455 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16462 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16466 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16477 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16683 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16700 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16865 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16883 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16886 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16910 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16930 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16937 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16962 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16975 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17041 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17154 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17189 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17202 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17232 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17254 | 1 | — | 0260-volume.js |
| shapeTo3d | 17256 | 7 | — | 0260-volume.js |
| buildVolume3d | 17263 | 143 | — | 0260-volume.js |
| volumeAuto | 17408 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17420 | 6 | — | 0260-volume.js |
| drawSphere | 17428 | 26 | — | 0260-volume.js |
| clearVolume | 17455 | 8 | — | 0260-volume.js |
| setVolumeShade | 17465 | 15 | — | 0260-volume.js |
| solidNow | 17488 | 7 | — | 0260-volume.js |
| showSolidValues | 17495 | 17 | — | 0260-volume.js |
| solidRefresh | 17513 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17518 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17525 | 30 | — | 0260-volume.js |
| volumeSetup | 17556 | 10 | — | 0260-volume.js |
| realRegion | 17576 | 10 | — | 0260-volume.js |
| findRealRegion | 17586 | 58 | — | 0260-volume.js |
| signChanges | 17645 | 9 | — | 0260-volume.js |
| polar | 17654 | 1 | — | 0260-volume.js |
| regionExpr | 17657 | 6 | — | 0260-volume.js |
| regionNumeric | 17665 | 10 | — | 0260-volume.js |
| regionDigits | 17676 | 1 | — | 0260-volume.js |
| regionExact | 17682 | 1 | — | 0260-volume.js |
| regionIntegral | 17685 | 9 | — | 0260-volume.js |
| aboutValue | 17695 | 1 | — | 0260-volume.js |
| computeVolume | 17698 | 32 | — | 0260-volume.js |
| encOffer | 17733 | 9 | — | 0260-volume.js |
| computeSurface | 17744 | 64 | — | 0260-volume.js |
| encD | 17831 | 1 | — | 0260-volume.js |
| encGrid | 17833 | 5 | — | 0260-volume.js |
| encParts | 17839 | 22 | — | 0260-volume.js |
| encEdge | 17863 | 14 | — | 0260-volume.js |
| nearSimples | 17878 | 12 | — | 0260-volume.js |
| nearSimple | 17890 | 1 | — | 0260-volume.js |
| shiftSq | 17892 | 1 | — | 0260-volume.js |
| encValues | 17894 | 1 | — | 0260-volume.js |
| encRound | 17896 | 39 | — | 0260-volume.js |
| encRect | 17937 | 33 | — | 0260-volume.js |
| encSum | 17972 | 28 | — | 0260-volume.js |
| encNumeric | 18002 | 6 | — | 0260-volume.js |
| encText | 18009 | 12 | — | 0260-volume.js |
| encExpr | 18023 | 13 | — | 0260-volume.js |
| encIntegral | 18038 | 20 | — | 0260-volume.js |
| encRegion | 18061 | 34 | — | 0260-volume.js |
| computeEnclosed | 18096 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18187 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18200 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18212 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18233 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18235 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18335 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18408 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18425 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18425 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18427 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18434 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18449 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18457 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18463 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18497 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18507 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18519 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18603 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18609 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18618 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18690 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18692 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18701 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18726 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18757 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18823 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18843 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18856 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18867 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18868 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18874 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18924 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18925 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18931 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18955 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18964 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18995 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19002 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19005 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19012 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19030 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19034 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19058 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19065 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19070 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19071 | 185 | — | 0290-3d-plot-1.js |
| zRange3d | 19257 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19270 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19320 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19328 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19344 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19378 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19396 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19397 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19404 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19410 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19422 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19427 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19442 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19461 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19482 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19532 | 10 | — | 0290-3d-plot-1.js |
| labText | 19543 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19546 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19547 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19558 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19573 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19578 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19597 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19612 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19641 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19643 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19645 | 1 | — | 0290-3d-plot-1.js |
| digits | 19647 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19657 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19661 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19668 | 29 | — | 0290-3d-plot-1.js |
| digText | 19698 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19707 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19709 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19711 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19715 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19727 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19807 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19816 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19832 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19839 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20012 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20039 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20068 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20089 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20101 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20114 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20127 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20185 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20188 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20217 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20295 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20326 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20367 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20412 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20419 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20425 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20434 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20439 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20445 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20446 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20447 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20451 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20452 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20453 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20461 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20513 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20537 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20594 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20624 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20655 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20679 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20686 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20741 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20748 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20959 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20978 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21021 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21024 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21025 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21027 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21031 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21037 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21152 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21201 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21221 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21356 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21369 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21426 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21547 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21712 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21755 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21955 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21976 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21978 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21989 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22008 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22039 | 1 | — | 0310-3d-plot-3.js |
| pp | 22041 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22044 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22051 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22061 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22068 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22106 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22146 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22154 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22161 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22191 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22193 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22200 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22217 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22231 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22306 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22421 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22491 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22520 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22573 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22598 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22657 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22669 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22921 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22925 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23708 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23721 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23742 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23773 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23993 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23996 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24005 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24006 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24008 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24011 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24012 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24018 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24029 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24030 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24043 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24076 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24090 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24110 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24133 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24157 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24178 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24193 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24213 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24239 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24249 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24273 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24286 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24312 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24849 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24855 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24857 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24876 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24934 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24938 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24944 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24952 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24964 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25168 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25171 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25174 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25175 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25176 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25202 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25209 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25221 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25230 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25250 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25273 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25279 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25283 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25302 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25340 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25384 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25418 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25420 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25421 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25427 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25429 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25441 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25454 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25466 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25477 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25496 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25509 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25531 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25538 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25550 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25555 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25600 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25628 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25643 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25680 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25748 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25968 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25993 | 14 | — | 0380-user-definitions.js |
| noteNames | 26008 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26027 | 8 | — | 0380-user-definitions.js |
| noArgument | 26036 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26037 | 27 | — | 0380-user-definitions.js |
| renameDef | 26068 | 9 | — | 0380-user-definitions.js |
| defsNow | 26078 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26084 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26100 | 1 | — | 0380-user-definitions.js |
| openDefs | 26101 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26245 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26253 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26272 | 9 | — | 0390-exchange-rates.js |
| openRates | 26281 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26315 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26325 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26326 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26335 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26346 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26356 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26400 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26421 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26433 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26446 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26459 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26460 | 28 | — | 0400-history-search-selection.js |
| selKey | 26493 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26494 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26518 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26543 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26551 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26580 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26588 | 12 | — | 0400-history-search-selection.js |
| selMore | 26600 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26673 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26678 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26690 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26691 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26707 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26716 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26742 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26768 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26782 | 7 | — | 0410-memory-keys.js |
| showMemory | 26789 | 9 | — | 0410-memory-keys.js |
| memOp | 26804 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26821 | 3 | — | 0410-memory-keys.js |
| memAdd | 26824 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26883 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26888 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26905 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26915 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26921 | 5 | — | 0420-what-is-new.js |
| closeNews | 26928 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26929 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26980 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27003 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27004 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27007 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27018 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27020 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27049 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27059 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27064 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27073 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27123 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27125 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27141 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27150 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27159 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27177 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27199 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27217 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27226 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27243 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27246 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27252 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27261 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27271 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27282 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27306 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27327 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27328 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27342 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27348 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27354 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27369 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27473 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27480 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27508 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27514 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27523 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27530 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27537 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27539 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27545 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27550 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27555 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27556 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27557 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27566 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27571 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27582 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27589 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27613 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27616 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27633 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27664 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27671 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27674 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27677 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27681 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27692 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27711 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27930 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27948 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27950 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27958 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27961 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27970 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27977 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27984 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28012 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28013 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28017 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28029 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28043 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28105 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28138 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28226 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28239 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28272 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28336 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28338 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28376 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28383 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28385 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28386 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28390 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28395 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28401 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28402 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28403 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28405 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28407 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28420 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28424 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28425 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28429 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28488 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28498 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28508 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28606 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28680 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28729 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28803 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28843 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28849 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28907 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28914 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28916 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28936 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28937 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28938 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28944 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28990 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29005 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29009 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29015 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29021 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29067 | 1 | — | 0450-conversion.js |
| fuelFrom | 29068 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29071 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29090 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29092 | 5 | — | 0460-statistics-1.js |
| statNum | 29098 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29113 | 5 | — | 0460-statistics-1.js |
| statVal | 29122 | 4 | — | 0460-statistics-1.js |
| statPlain | 29134 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29145 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29157 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29169 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29182 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29189 | 4 | — | 0460-statistics-1.js |
| statMedian | 29199 | 1 | — | 0460-statistics-1.js |
| statSum | 29203 | 5 | — | 0460-statistics-1.js |
| statOne | 29209 | 17 | — | 0460-statistics-1.js |
| allSame | 29229 | 1 | — | 0460-statistics-1.js |
| statLine | 29232 | 17 | — | 0460-statistics-1.js |
| statR2 | 29251 | 10 | — | 0460-statistics-1.js |
| statModels | 29262 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29381 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29394 | 20 | — | 0460-statistics-1.js |
| slipKey | 29442 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29444 | 155 | — | 0460-statistics-1.js |
| importDecode | 29614 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29631 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29652 | 7 | — | 0460-statistics-1.js |
| importParse | 29660 | 33 | — | 0460-statistics-1.js |
| importFailText | 29693 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29704 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29719 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29794 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29818 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29824 | 2 | — | 0460-statistics-1.js |
| noteWord | 29828 | 1 | — | 0460-statistics-1.js |
| noteUses | 29830 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29844 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30518 | 9 | — | 0460-statistics-1.js |
| DISTS | 30528 | 7 | — | 0460-statistics-1.js |
| distCheck | 30537 | 7 | — | 0460-statistics-1.js |
| distPdf | 30545 | 14 | — | 0460-statistics-1.js |
| distMoments | 30580 | 7 | — | 0470-statistics-2.js |
| distRange | 30587 | 8 | — | 0470-statistics-2.js |
| distExpr | 30601 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30618 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30661 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30689 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30705 | 8 | — | 0470-statistics-2.js |
| tickNum | 30713 | 1 | — | 0470-statistics-2.js |
| binStep | 30717 | 10 | — | 0470-statistics-2.js |
| statPoly | 30728 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30749 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30751 | 1 | — | 0470-statistics-2.js |
| statsNow | 30757 | 1 | — | 0470-statistics-2.js |
| statsWith | 30764 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30776 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30799 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30813 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31551 | 5 | — | 0470-statistics-2.js |
| convertPane | 31558 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31565 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31977 | 1 | — | 0480-tools-1.js |
| toolMatches | 31978 | 6 | — | 0480-tools-1.js |
| toolTexts | 31989 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32002 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32011 | 4 | — | 0480-tools-1.js |
| toolMoment | 32020 | 1 | — | 0480-tools-1.js |
| toolCopy | 32021 | 1 | — | 0480-tools-1.js |
| toolKeep | 32022 | 1 | — | 0480-tools-1.js |
| toolMemo | 32024 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32025 | 1 | — | 0480-tools-1.js |
| itApi | 32026 | 8 | — | 0480-tools-1.js |
| loadCAD | 32035 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32041 | 4 | — | 0480-tools-1.js |
| cadApi | 32045 | 12 | — | 0480-tools-1.js |
| openCAD | 32057 | 4 | — | 0480-tools-1.js |
| pickCad | 32063 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32088 | 8 | — | 0480-tools-1.js |
| cadArrived | 32096 | 26 | — | 0480-tools-1.js |
| loadAR | 32123 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32126 | 4 | — | 0480-tools-1.js |
| arApi | 32132 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32139 | 3 | — | 0480-tools-1.js |
| loadTech | 32145 | 4 | — | 0480-tools-1.js |
| jsonOf | 32149 | 1 | — | 0480-tools-1.js |
| techApi | 32150 | 23 | — | 0480-tools-1.js |
| openTech | 32173 | 3 | — | 0480-tools-1.js |
| addToolLine | 32178 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32192 | 1 | — | 0480-tools-1.js |
| itKindOf | 32197 | 15 | — | 0480-tools-1.js |
| itWork | 32212 | 4 | — | 0480-tools-1.js |
| itPreview | 32217 | 8 | — | 0480-tools-1.js |
| itCommit | 32226 | 8 | — | 0480-tools-1.js |
| updateItBand | 32237 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32253 | 3 | — | 0480-tools-1.js |
| useTool | 32256 | 11 | — | 0480-tools-1.js |
| toolRow | 32267 | 5 | — | 0480-tools-1.js |
| openTools | 32272 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32338 | 2 | — | 0480-tools-1.js |
| PV | 32341 | 23 | — | 0480-tools-1.js |
| PHYS | 32366 | 144 | — | 0480-tools-1.js |
| sigDigits | 32511 | 8 | — | 0480-tools-1.js |
| sigRound | 32521 | 13 | — | 0480-tools-1.js |
| unitShow | 32535 | 1 | — | 0480-tools-1.js |
| supNum | 32536 | 1 | — | 0480-tools-1.js |
| unitDim | 32539 | 8 | — | 0480-tools-1.js |
| closedExpr | 32550 | 1 | — | 0480-tools-1.js |
| physValue | 32551 | 15 | — | 0480-tools-1.js |
| physParse | 32567 | 6 | — | 0480-tools-1.js |
| physSolve | 32574 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32615 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32816 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32817 | 1 | — | 0480-tools-1.js |
| prRng | 32820 | 5 | — | 0480-tools-1.js |
| prGcd | 32825 | 1 | — | 0480-tools-1.js |
| prQ | 32826 | 1 | — | 0480-tools-1.js |
| prQtext | 32827 | 1 | — | 0480-tools-1.js |
| prPoly | 32830 | 9 | — | 0480-tools-1.js |
| prMake | 32840 | 75 | — | 0480-tools-1.js |
| prSteps | 32916 | 1 | — | 0480-tools-1.js |
| prAsk | 32917 | 6 | — | 0480-tools-1.js |
| prAnswer | 32924 | 8 | — | 0480-tools-1.js |
| prParts | 32933 | 7 | — | 0480-tools-1.js |
| prJudge | 32941 | 23 | — | 0480-tools-1.js |
| prHint | 32965 | 11 | — | 0480-tools-1.js |
| prRedo | 32976 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32977 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32978 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32982 | 2 | — | 0480-tools-1.js |
| prIsIT | 32984 | 1 | — | 0480-tools-1.js |
| prSub | 32985 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32986 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32987 | 76 | — | 0480-tools-1.js |
| prAskIT | 33063 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33089 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33101 | 18 | — | 0480-tools-1.js |
| prHintIT | 33120 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33148 | 32 | — | 0480-tools-1.js |
| itGoName | 33296 | 6 | — | 0490-tools-2.js |
| itGo | 33302 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33307 | 23 | — | 0490-tools-2.js |
| openITIndex | 33330 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33344 | 13 | — | 0490-tools-2.js |
| prPrint | 33357 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33367 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33477 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33561 | 1 | — | 0490-tools-2.js |
| cardOf | 33570 | 1 | — | 0490-tools-2.js |
| levelName | 33571 | 1 | — | 0490-tools-2.js |
| openLearn | 33572 | 30 | — | 0490-tools-2.js |
| cardGraph | 33603 | 34 | — | 0490-tools-2.js |
| cardExample | 33641 | 18 | — | 0490-tools-2.js |
| cardSection | 33659 | 1 | — | 0490-tools-2.js |
| symLearned | 33676 | 1 | — | 0490-tools-2.js |
| symDictInto | 33677 | 26 | — | 0490-tools-2.js |
| symExample | 33707 | 7 | — | 0490-tools-2.js |
| symSlider | 33715 | 25 | — | 0490-tools-2.js |
| openSymCard | 33741 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33768 | 33 | — | 0490-tools-2.js |
| openCard | 33802 | 34 | — | 0490-tools-2.js |
| autoArgs | 33837 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33847 | 27 | — | 0490-tools-2.js |
| keyWhere | 33878 | 8 | — | 0490-tools-2.js |
| howShown | 33886 | 1 | — | 0490-tools-2.js |
| howGo | 33887 | 1 | — | 0490-tools-2.js |
| howRow | 33888 | 9 | — | 0490-tools-2.js |
| cardForLine | 33898 | 24 | — | 0490-tools-2.js |
| cardKeys | 33923 | 1 | — | 0490-tools-2.js |
| cardHow | 33928 | 7 | — | 0490-tools-2.js |
| lsE | 33936 | 1 | — | 0490-tools-2.js |
| lsS | 33937 | 1 | — | 0490-tools-2.js |
| ownText | 33939 | 1 | — | 0490-tools-2.js |
| lessonFill | 33950 | 10 | — | 0490-tools-2.js |
| prHow | 33962 | 1 | — | 0490-tools-2.js |
| unitSheet | 33965 | 10 | — | 0490-tools-2.js |
| newestLine | 33978 | 1 | — | 0490-tools-2.js |
| openToolId | 33979 | 1 | — | 0490-tools-2.js |
| open3dTry | 33980 | 7 | — | 0490-tools-2.js |
| needLine | 33987 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33988 | 36 | — | 0490-tools-2.js |
| openAppCard | 34024 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34043 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34048 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34056 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34068 | 8 | — | 0500-lists.js |
| openLists | 34076 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34086 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34153 | 2 | — | 0510-result-actions.js |
| copyActs | 34155 | 1 | — | 0510-result-actions.js |
| valueSheet | 34156 | 6 | — | 0510-result-actions.js |
| resultSheet | 34170 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34183 | 7 | — | 0510-result-actions.js |
| keepResult | 34197 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34370 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34575 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34615 | 1 | — | 0520-settings.js |
| updateChips | 34616 | 12 | — | 0520-settings.js |
| fitBar | 34634 | 8 | — | 0520-settings.js |
| fitEntry | 34656 | 12 | — | 0520-settings.js |
| fieldInSight | 34669 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34679 | 10 | — | 0520-settings.js |
| precisionSheet | 34690 | 14 | — | 0520-settings.js |
| cycle | 34704 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34730 | 5 | — | 0530-about.js |
| shareApp | 34736 | 6 | — | 0530-about.js |
| sendFeedback | 34744 | 9 | — | 0530-about.js |
| openAbout | 34753 | 51 | — | 0530-about.js |
| loadLicenses | 34805 | 10 | — | 0530-about.js |
| openLicenses | 34815 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34845 | 1 | — | 0540-pro.js |
| proPrompt | 34851 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34888 | 5 | — | 0540-pro.js |
| openTerms | 34896 | 1 | — | 0540-pro.js |
| cautionLine | 34902 | 4 | — | 0540-pro.js |
| joinSentences | 34907 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34912 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34924 | 1 | — | 0540-pro.js |
| PRO_LINE | 34926 | 24 | — | 0540-pro.js |
| PRO_INFO | 34951 | 32 | — | 0540-pro.js |
| proFeatures | 34987 | 7 | — | 0540-pro.js |
| proIco | 35017 | 6 | — | 0540-pro.js |
| freeFeatures | 35024 | 6 | — | 0540-pro.js |
| openPro | 35030 | 7 | — | 0540-pro.js |
| proStrip | 35041 | 18 | — | 0540-pro.js |
| fillPro | 35059 | 78 | — | 0540-pro.js |
| buyPro | 35137 | 4 | — | 0540-pro.js |
| restorePro | 35141 | 5 | — | 0540-pro.js |
| proChanged | 35147 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35163 | 30 | — | 0550-export.js |
| plainNumber | 35198 | 4 | — | 0550-export.js |
| clearHistImport | 35210 | 4 | histImport | 0550-export.js |
| importHistory | 35214 | 6 | histImport | 0550-export.js |
| csvContext | 35235 | 6 | — | 0550-export.js |
| readContext | 35241 | 13 | — | 0550-export.js |
| mapSnapshot | 35254 | 1 | — | 0550-export.js |
| fitFormOk | 35259 | 1 | — | 0550-export.js |
| histArith | 35260 | 1 | — | 0550-export.js |
| histValueOk | 35261 | 1 | — | 0550-export.js |
| saysExact | 35264 | 1 | — | 0550-export.js |
| keptValueOk | 35265 | 1 | — | 0550-export.js |
| histDec | 35273 | 1 | — | 0550-export.js |
| histKindCell | 35281 | 1 | — | 0550-export.js |
| histValueCell | 35288 | 1 | — | 0550-export.js |
| histSolFits | 35291 | 9 | — | 0550-export.js |
| histValueFits | 35303 | 21 | — | 0550-export.js |
| histToolFromFile | 35328 | 15 | — | 0550-export.js |
| exprForm | 35347 | 1 | — | 0550-export.js |
| histKeyExpr | 35348 | 1 | — | 0550-export.js |
| histFromComma | 35350 | 7 | — | 0550-export.js |
| histFromFile | 35361 | 6 | — | 0550-export.js |
| histExprFromFile | 35370 | 4 | — | 0550-export.js |
| histMinute | 35376 | 1 | — | 0550-export.js |
| histFileSame | 35389 | 23 | — | 0550-export.js |
| histAnswerKey | 35415 | 6 | — | 0550-export.js |
| histSameLine | 35424 | 2 | — | 0550-export.js |
| renumberRead | 35430 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35445 | 6 | — | 0550-export.js |
| parseHistoryFile | 35452 | 91 | — | 0550-export.js |
| histCsvKey | 35568 | 1 | — | 0550-export.js |
| readHistoryFile | 35577 | 85 | histPinned | 0550-export.js |
| historyFileText | 35666 | 1 | — | 0550-export.js |
| exportHistory | 35669 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35700 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35705 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35713 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35723 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35729 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35738 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35756 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35786 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35809 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35816 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35852 | 7 | — | 0570-back-pause.js |
| resetKeys | 35863 | 5 | — | 0570-back-pause.js |
| resetSheet | 35868 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35893 | 12 | — | 0570-back-pause.js |
| undoReady | 35907 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35911 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35913 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35916 | 7 | — | 0570-back-pause.js |
| resetAll | 35923 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35953 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35962 | 23 | — | 0570-back-pause.js |
| defsOf | 35985 | 1 | — | 0570-back-pause.js |
| namesGone | 35987 | 10 | — | 0570-back-pause.js |
| putBackLater | 36000 | 7 | — | 0570-back-pause.js |
| lostSheet | 36009 | 10 | — | 0570-back-pause.js |
| resetUndo | 36019 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36080 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36089 | 4 | — | 0570-back-pause.js |
| plainObj | 36093 | 1 | — | 0570-back-pause.js |
| keptInner | 36095 | 1 | — | 0570-back-pause.js |
| nameOk | 36097 | 1 | — | 0570-back-pause.js |
| textOk | 36098 | 1 | — | 0570-back-pause.js |
| defVarOk | 36099 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36100 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36103 | 2 | — | 0570-back-pause.js |
| backupValue | 36106 | 57 | — | 0570-back-pause.js |
| backupCheck | 36166 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36215 | 4 | — | 0570-back-pause.js |
| utf8Size | 36240 | 10 | — | 0570-back-pause.js |
| megabytes | 36250 | 1 | — | 0570-back-pause.js |
| groupedInt | 36251 | 1 | — | 0570-back-pause.js |
| backupOver | 36253 | 35 | — | 0570-back-pause.js |
| backupData | 36289 | 24 | — | 0570-back-pause.js |
| backupExport | 36313 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36350 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36364 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36382 | 13 | — | 0570-back-pause.js |
| backupArrived | 36396 | 7 | — | 0570-back-pause.js |
| backupSheet | 36404 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36434 | 1 | — | 0570-back-pause.js |
| defineEach | 36436 | 12 | — | 0570-back-pause.js |
| backupApply | 36448 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36499 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36500 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36533 | 3 | — | 0580-boot.js |
| activeSkin | 36536 | 1 | — | 0580-boot.js |
| skinFace | 36538 | 6 | — | 0580-boot.js |
| openSettingAt | 36545 | 8 | — | 0580-boot.js |
| openThemes | 36554 | 5 | — | 0580-boot.js |
| closeSkinTip | 36564 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36565 | 21 | skinTip | 0580-boot.js |
| tellBars | 36589 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36599 | 7 | — | 0580-boot.js |
| addKeyHint | 36607 | 4 | — | 0580-boot.js |
| syncKeyHints | 36611 | 6 | — | 0580-boot.js |
| fitKeyHints | 36619 | 13 | — | 0580-boot.js |
| applyTheme | 36633 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36664 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36688 | 20 | — | 0580-boot.js |
| chooseLanguage | 36711 | 5 | — | 0580-boot.js |
| langAutoLabel | 36717 | 5 | — | 0580-boot.js |
| langAutoNote | 36722 | 1 | — | 0580-boot.js |
| setLanguage | 36723 | 25 | — | 0580-boot.js |
| boot | 36772 | 29 | — | 0580-boot.js |
| startupMark | 36806 | 8 | — | 0580-boot.js |
| startEngine | 36814 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
