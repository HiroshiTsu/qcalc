# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,665、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22774 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30661 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29692 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24161 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5040 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22518 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25597 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27558 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13395 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34182 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16328 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24813 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21604 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32431 | 189 | tools | 0480-tools-1.js |
| openWhole | 8779 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18922 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31399 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20597 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19688 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16551 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21396 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29292 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11130 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32175 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16071 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17114 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25950 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4516 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15823 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14098 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11293 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1727 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2719 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27792 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1593 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10509 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1734 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2224 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2460 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26120 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7908 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2684 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26248 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29565 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1731 | 47 | 2 | keepLine, releaseKept |
| histSel | 1709 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1736 | 7 | 2 | liveCell, liveCellOff |
| page | 2018 | 7 | 2 | setPage, settingsChanged |
| sugData | 12216 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1711 | 5 | 2 | memAdd, memOp |
| backupTip | 36293 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1709 | 4 | 2 | closeNews, showNews |
| fromBand | 1737 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5006 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5006 | 3 | 2 | commit, commitWork |
| skinTip | 36358 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1709 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1736 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1807 | 2 | 2 | autoFold, foldKeys |
| refitT | 780 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 861 | 1 | 2 | openSettings, saveSettings |
| livePending | 1735 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5006 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11670 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12216 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35003 | 1 | 2 | clearHistImport, importHistory |
| S | 829 | 81 | 1 | openSettings |
| NF | 900 | 44 | 1 | applyNumFmt |
| commaMode | 900 | 34 | 1 | applyNumFmt |
| engineReady | 3293 | 11 | 1 | startEngine |
| ansNos | 1610 | 9 | 1 | setAnsNos |
| PRO | 1159 | 6 | 1 | proChanged |
| keysFolded | 2268 | 6 | 1 | foldKeys |
| dualKeys | 2224 | 5 | 1 | applyDualKeys |
| histTouching | 1750 | 4 | 1 | histTouchEnd |
| rpnKeys | 2177 | 4 | 1 | buildKeypad |
| digitsSeen | 26996 | 4 | 1 | digitsMark |
| histReveal | 1740 | 3 | 1 | revealHistLine |
| pinch | 1867 | 3 | 1 | bindPinch |
| engineName | 34516 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1735 | 2 | 1 | showPreview |
| progEl | 2396 | 2 | 1 | progBand |
| previewTimer | 3293 | 2 | 1 | exprChanged |
| busyTimer | 5006 | 2 | 1 | commitWork |
| flashTimer | 5323 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 780 | 1 | 1 | applyTextSize |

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
| textMax | 758 | 1 | — | 0040-settings.js |
| clampText | 759 | 1 | — | 0040-settings.js |
| textFactor | 760 | 1 | — | 0040-settings.js |
| textScale | 761 | 1 | — | 0040-settings.js |
| histScale | 762 | 1 | — | 0040-settings.js |
| wrapMode | 770 | 1 | — | 0040-settings.js |
| wrapChars | 771 | 1 | — | 0040-settings.js |
| applyWrap | 772 | 5 | — | 0040-settings.js |
| applyTextSize | 781 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 797 | 5 | refitT | 0040-settings.js |
| setTextFactor | 804 | 8 | — | 0040-settings.js |
| saveSettings | 862 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 882 | 4 | — | 0050-number-format.js |
| localeFormat | 889 | 11 | — | 0050-number-format.js |
| groupLike | 907 | 14 | — | 0050-number-format.js |
| applyNumFmt | 922 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 954 | 14 | — | 0050-number-format.js |
| isDigit | 968 | 1 | — | 0050-number-format.js |
| ungroupDots | 974 | 5 | — | 0050-number-format.js |
| toInternal | 979 | 10 | — | 0050-number-format.js |
| basedPoint | 990 | 1 | — | 0050-number-format.js |
| toDisplay | 993 | 1 | — | 0050-number-format.js |
| answerDisplay | 995 | 1 | — | 0050-number-format.js |
| withSigns | 996 | 9 | — | 0050-number-format.js |
| mathSource | 1022 | 13 | — | 0050-number-format.js |
| commaMath | 1036 | 17 | — | 0050-number-format.js |
| decSign | 1054 | 1 | — | 0050-number-format.js |
| digitSpaces | 1066 | 23 | — | 0050-number-format.js |
| groupedRun | 1092 | 11 | — | 0050-number-format.js |
| barsProblem | 1106 | 5 | — | 0050-number-format.js |
| formatProblem | 1112 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1160 | 8 | — | 0060-pro.js |
| proOffered | 1168 | 1 | — | 0060-pro.js |
| hasPro | 1169 | 1 | — | 0060-pro.js |
| proGate | 1240 | 6 | — | 0060-pro.js |
| maxPrecision | 1246 | 1 | — | 0060-pro.js |
| try3dLeft | 1256 | 4 | — | 0060-pro.js |
| can3d | 1260 | 1 | — | 0060-pro.js |
| may3d | 1262 | 1 | — | 0060-pro.js |
| open3dOk | 1264 | 6 | — | 0060-pro.js |
| startTry3d | 1270 | 6 | — | 0060-pro.js |
| endTry3d | 1277 | 7 | — | 0060-pro.js |
| showTry3d | 1284 | 1 | — | 0060-pro.js |
| trycadLeft | 1289 | 1 | — | 0060-pro.js |
| trycadMark | 1293 | 1 | — | 0060-pro.js |
| trycadWasOn | 1294 | 1 | — | 0060-pro.js |
| cadOk | 1295 | 12 | — | 0060-pro.js |
| endTrycad | 1307 | 6 | — | 0060-pro.js |
| left3d | 1315 | 6 | — | 0060-pro.js |
| reviewApi | 1345 | 4 | — | 0060-pro.js |
| reviewRec | 1349 | 1 | — | 0060-pro.js |
| installTime | 1357 | 6 | — | 0060-pro.js |
| reviewWhy | 1364 | 22 | — | 0060-pro.js |
| reviewMoment | 1387 | 6 | — | 0060-pro.js |
| askReview | 1393 | 6 | — | 0060-pro.js |
| reviewNote | 1399 | 1 | — | 0060-pro.js |
| noteUse | 1405 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1410 | 9 | — | 0060-pro.js |
| reviewDone | 1420 | 7 | — | 0060-pro.js |
| decimalsOnly | 1434 | 1 | — | 0060-pro.js |
| optsFor | 1435 | 4 | — | 0060-pro.js |
| addNotes | 1442 | 4 | — | 0060-pro.js |
| exactBeside | 1449 | 4 | — | 0060-pro.js |
| plainerForms | 1453 | 17 | — | 0060-pro.js |
| engineOpts | 1470 | 7 | — | 0060-pro.js |
| timeLimit | 1500 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1518 | 14 | — | 0070-history.js |
| histLineCheck | 1558 | 16 | — | 0070-history.js |
| validAnsNo | 1574 | 1 | — | 0070-history.js |
| histNoOf | 1592 | 1 | — | 0070-history.js |
| numberLines | 1595 | 6 | histNo | 0070-history.js |
| ansSkip | 1609 | 1 | — | 0070-history.js |
| setAnsNos | 1618 | 4 | ansNos | 0070-history.js |
| ansOf | 1624 | 13 | — | 0070-history.js |
| ansFollowHistory | 1639 | 13 | — | 0070-history.js |
| ansNowIndex | 1653 | 6 | — | 0070-history.js |
| ansNowAt | 1660 | 6 | — | 0070-history.js |
| toAsk | 1681 | 1 | — | 0070-history.js |
| askUses | 1682 | 16 | — | 0070-history.js |
| saveHistoryNow | 1699 | 1 | — | 0070-history.js |
| trimHistory | 1702 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1761 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1767 | 1 | — | 0080-elements-1.js |
| histUser | 1768 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1769 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1795 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1810 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1821 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1843 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1849 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1868 | 1 | — | 0080-elements-1.js |
| pinchApply | 1871 | 9 | — | 0080-elements-1.js |
| freezeLong | 1884 | 9 | — | 0080-elements-1.js |
| thawLong | 1893 | 1 | — | 0080-elements-1.js |
| bindPinch | 1894 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2004 | 1 | — | 0080-elements-1.js |
| makeKey | 2043 | 44 | — | 0080-elements-1.js |
| bindPress | 2090 | 26 | — | 0080-elements-1.js |
| openVarPop | 2119 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2133 | 1 | — | 0080-elements-1.js |
| symPage | 2137 | 23 | — | 0080-elements-1.js |
| symFields | 2161 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2178 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2226 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2249 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2250 | 12 | — | 0080-elements-1.js |
| foldKeys | 2269 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2285 | 35 | — | 0080-elements-1.js |
| setPage | 2320 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2333 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2346 | 9 | — | 0080-elements-1.js |
| progOn | 2366 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2367 | 4 | — | 0080-elements-1.js |
| progType | 2372 | 7 | — | 0080-elements-1.js |
| progInt | 2380 | 5 | — | 0080-elements-1.js |
| progParts | 2385 | 11 | — | 0080-elements-1.js |
| progBand | 2397 | 10 | progEl | 0080-elements-1.js |
| progSave | 2407 | 1 | — | 0080-elements-1.js |
| rpnClean | 2423 | 10 | — | 0080-elements-1.js |
| rpnItem | 2434 | 8 | — | 0080-elements-1.js |
| rpnLine | 2443 | 1 | — | 0080-elements-1.js |
| rpnFill | 2445 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2452 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2459 | 1 | — | 0080-elements-1.js |
| rpnSave | 2461 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2462 | 1 | — | 0080-elements-1.js |
| rpnKey | 2466 | 7 | — | 0080-elements-1.js |
| rpnArg | 2476 | 14 | — | 0080-elements-1.js |
| rpnWork | 2493 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2503 | 1 | — | 0080-elements-1.js |
| rpnTake | 2504 | 15 | — | 0080-elements-1.js |
| rpnOp | 2519 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2544 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2555 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2566 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2572 | 7 | — | 0080-elements-1.js |
| rpnShown | 2583 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2596 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2627 | 6 | — | 0080-elements-1.js |
| progRefresh | 2634 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2639 | 37 | — | 0080-elements-1.js |
| offerUndo | 2685 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2690 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2708 | 8 | — | 0080-elements-1.js |
| tgt | 2720 | 1 | — | 0080-elements-1.js |
| targetChanged | 2721 | 1 | — | 0080-elements-1.js |
| boxSelected | 2723 | 1 | — | 0080-elements-1.js |
| insert | 2724 | 32 | — | 0080-elements-1.js |
| naturalKey | 2761 | 17 | — | 0080-elements-1.js |
| naturalMove | 2780 | 11 | — | 0080-elements-1.js |
| mlOn | 2798 | 1 | — | 0080-elements-1.js |
| mlSetup | 2809 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2838 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2840 | 1 | — | 0080-elements-1.js |
| mlFromField | 2843 | 12 | — | 0080-elements-1.js |
| mlChanged | 2856 | 12 | — | 0080-elements-1.js |
| mlWords | 2869 | 5 | — | 0080-elements-1.js |
| mlTeX | 2879 | 15 | — | 0080-elements-1.js |
| mlInsert | 2895 | 11 | — | 0080-elements-1.js |
| mlAction | 2907 | 9 | — | 0080-elements-1.js |
| action | 2916 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3006 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3124 | 14 | — | 0080-elements-1.js |
| autosize | 3138 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3160 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3167 | 15 | — | 0080-elements-1.js |
| revealX | 3182 | 15 | — | 0080-elements-1.js |
| focusExpr | 3197 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3215 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3248 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3266 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3277 | 6 | — | 0090-elements-2.js |
| normalizeField | 3283 | 7 | — | 0090-elements-2.js |
| noteField | 3300 | 9 | — | 0090-elements-2.js |
| stepField | 3309 | 13 | — | 0090-elements-2.js |
| syncTyping | 3324 | 1 | — | 0090-elements-2.js |
| exprChanged | 3325 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3346 | 1 | — | 0090-elements-2.js |
| asRead | 3347 | 1 | — | 0090-elements-2.js |
| treeProblem | 3349 | 16 | — | 0090-elements-2.js |
| isOpen | 3366 | 1 | — | 0090-elements-2.js |
| updateMathView | 3370 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3400 | 8 | — | 0090-elements-2.js |
| mathMarks | 3411 | 9 | — | 0090-elements-2.js |
| naturalSource | 3423 | 8 | — | 0090-elements-2.js |
| revealAt | 3431 | 10 | — | 0090-elements-2.js |
| revealIn | 3442 | 5 | — | 0090-elements-2.js |
| inputNotes | 3479 | 74 | — | 0090-elements-2.js |
| withNotes | 3555 | 10 | — | 0090-elements-2.js |
| previewFor | 3567 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3592 | 9 | — | 0090-elements-2.js |
| previewRefs | 3604 | 9 | — | 0090-elements-2.js |
| runPreview | 3613 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3650 | 16 | — | 0090-elements-2.js |
| shownText | 3667 | 6 | — | 0090-elements-2.js |
| displayResult | 3673 | 6 | — | 0090-elements-2.js |
| copyResultText | 3681 | 5 | — | 0090-elements-2.js |
| latexOf | 3689 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3723 | 20 | — | 0090-elements-2.js |
| ungroupText | 3745 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3751 | 4 | — | 0090-elements-2.js |
| resultText | 3755 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3766 | 40 | — | 0090-elements-2.js |
| supText | 3819 | 1 | — | 0090-elements-2.js |
| topApprox | 3821 | 13 | — | 0090-elements-2.js |
| resultLines | 3835 | 7 | — | 0090-elements-2.js |
| hasUnits | 3843 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3849 | 7 | — | 0090-elements-2.js |
| numberNodes | 3859 | 41 | — | 0090-elements-2.js |
| plainInto | 3901 | 14 | — | 0090-elements-2.js |
| groupText | 3921 | 14 | — | 0090-elements-2.js |
| mathWords | 3939 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4003 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4034 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4071 | 7 | — | 0090-elements-2.js |
| showResult | 4078 | 20 | — | 0090-elements-2.js |
| showReply | 4098 | 1 | — | 0090-elements-2.js |
| fitLines | 4101 | 33 | — | 0090-elements-2.js |
| isMathWord | 4137 | 1 | — | 0090-elements-2.js |
| mathResult | 4140 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4280 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4281 | 6 | — | 0090-elements-2.js |
| localMessage | 4287 | 13 | — | 0090-elements-2.js |
| sayable | 4308 | 1 | — | 0090-elements-2.js |
| POLE | 4309 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4310 | 1 | — | 0090-elements-2.js |
| typedCall | 4312 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4316 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4327 | 1 | — | 0100-giac-1.js |
| casKind | 4331 | 4 | — | 0100-giac-1.js |
| lateReply | 4335 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4337 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4348 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4349 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4359 | 7 | — | 0100-giac-1.js |
| casHint | 4367 | 13 | — | 0100-giac-1.js |
| casLoad | 4383 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4387 | 9 | — | 0100-giac-1.js |
| casFailText | 4398 | 1 | — | 0100-giac-1.js |
| casPlain | 4405 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4406 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4411 | 6 | — | 0100-giac-1.js |
| casChecks | 4420 | 1 | — | 0100-giac-1.js |
| casSame | 4421 | 1 | — | 0100-giac-1.js |
| casClose | 4421 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4422 | 1 | — | 0100-giac-1.js |
| casCheck | 4422 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4429 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4459 | 21 | — | 0100-giac-1.js |
| casAngled | 4485 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4491 | 12 | — | 0100-giac-1.js |
| casSigned | 4506 | 9 | — | 0100-giac-1.js |
| casTry | 4516 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4662 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4685 | 64 | — | 0100-giac-1.js |
| whyNone | 4750 | 6 | — | 0100-giac-1.js |
| topArgs | 4757 | 10 | — | 0100-giac-1.js |
| orderNote | 4769 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4772 | 1 | — | 0100-giac-1.js |
| engineForm | 4773 | 1 | — | 0100-giac-1.js |
| exactAgain | 4784 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4795 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4833 | 15 | — | 0100-giac-1.js |
| quantityName | 4848 | 1 | — | 0100-giac-1.js |
| dimText | 4850 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4862 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4867 | 25 | — | 0100-giac-1.js |
| showPreview | 4900 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4912 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4913 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4914 | 36 | — | 0100-giac-1.js |
| inchHint | 4953 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4964 | 1 | — | 0100-giac-1.js |
| symbolNote | 4967 | 20 | — | 0100-giac-1.js |
| inchNote | 4987 | 11 | — | 0100-giac-1.js |
| cutMessage | 4999 | 6 | — | 0100-giac-1.js |
| commit | 5021 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5037 | 3 | — | 0100-giac-1.js |
| commitWork | 5040 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5317 | 1 | — | 0100-giac-1.js |
| keptStale | 5318 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5320 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5324 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5331 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5377 | 19 | — | 0100-giac-1.js |
| releaseKept | 5398 | 31 | kept | 0100-giac-1.js |
| keptCut | 5435 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5486 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5510 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5520 | 16 | — | 0100-giac-1.js |
| definitionMade | 5536 | 24 | — | 0100-giac-1.js |
| setInput | 5560 | 11 | — | 0100-giac-1.js |
| hasAns | 5577 | 1 | — | 0110-giac-2.js |
| ansResolved | 5578 | 14 | — | 0110-giac-2.js |
| ansAgain | 5597 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5621 | 7 | — | 0110-giac-2.js |
| announce | 5653 | 7 | — | 0110-giac-2.js |
| formBoxes | 5686 | 1 | — | 0110-giac-2.js |
| cfRow | 5688 | 1 | — | 0110-giac-2.js |
| cfCol | 5689 | 1 | — | 0110-giac-2.js |
| cfOp | 5690 | 1 | — | 0110-giac-2.js |
| cfBig | 5691 | 1 | — | 0110-giac-2.js |
| cfT | 5692 | 1 | — | 0110-giac-2.js |
| cfLbl | 5693 | 1 | — | 0110-giac-2.js |
| textWidth | 5793 | 1 | — | 0110-giac-2.js |
| cfTeX | 5795 | 1 | — | 0110-giac-2.js |
| renderTeX | 5796 | 4 | — | 0110-giac-2.js |
| scanBox | 5804 | 11 | — | 0110-giac-2.js |
| boxText | 5816 | 5 | — | 0110-giac-2.js |
| isName | 5821 | 1 | — | 0110-giac-2.js |
| asUnknown | 5824 | 5 | — | 0110-giac-2.js |
| formUnknown | 5832 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5834 | 9 | — | 0110-giac-2.js |
| formVar | 5844 | 5 | — | 0110-giac-2.js |
| formValue | 5849 | 10 | — | 0110-giac-2.js |
| eqNames | 5860 | 4 | — | 0110-giac-2.js |
| countEq | 5864 | 1 | — | 0110-giac-2.js |
| formProblems | 5866 | 36 | — | 0110-giac-2.js |
| formMissing | 5903 | 9 | — | 0110-giac-2.js |
| openForm | 5913 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6036 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6098 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6122 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6172 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6176 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6211 | 7 | — | 0110-giac-2.js |
| showCellPos | 6218 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6223 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6251 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6261 | 1 | — | 0110-giac-2.js |
| buildEquations | 6262 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6296 | 2 | — | 0110-giac-2.js |
| removeEquation | 6298 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6309 | 6 | — | 0110-giac-2.js |
| eqSide | 6316 | 5 | — | 0110-giac-2.js |
| solveExpr | 6321 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6335 | 4 | — | 0110-giac-2.js |
| closeForm | 6339 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6351 | 4 | — | 0110-giac-2.js |
| focusBox | 6358 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6367 | 11 | — | 0110-giac-2.js |
| formEnter | 6381 | 17 | — | 0110-giac-2.js |
| formChanged | 6398 | 68 | — | 0110-giac-2.js |
| revealResult | 6470 | 14 | — | 0110-giac-2.js |
| formInsert | 6485 | 17 | — | 0110-giac-2.js |
| formCalculate | 6502 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6535 | 8 | — | 0110-giac-2.js |
| formRestore | 6543 | 8 | — | 0110-giac-2.js |
| formRemember | 6552 | 19 | — | 0110-giac-2.js |
| keepDraft | 6574 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6579 | 5 | — | 0110-giac-2.js |
| formStep | 6585 | 14 | — | 0110-giac-2.js |
| formClear | 6599 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6610 | 23 | — | 0110-giac-2.js |
| matrixCells | 6634 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6644 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6657 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6674 | 11 | — | 0110-giac-2.js |
| pasteValue | 6687 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6695 | 10 | — | 0110-giac-2.js |
| pastedValues | 6706 | 12 | — | 0110-giac-2.js |
| pasteText | 6720 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6726 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6793 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6802 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6831 | 27 | — | 0110-giac-2.js |
| parseBlock | 6858 | 17 | — | 0110-giac-2.js |
| formPaste | 6875 | 42 | — | 0110-giac-2.js |
| splitTop | 6919 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6930 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6973 | 9 | — | 0110-giac-2.js |
| hasX | 6988 | 1 | — | 0110-giac-2.js |
| r6 | 6989 | 1 | — | 0110-giac-2.js |
| eqVars | 6990 | 4 | — | 0110-giac-2.js |
| formGraphable | 6994 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7014 | 12 | — | 0110-giac-2.js |
| around | 7026 | 1 | — | 0110-giac-2.js |
| pairText | 7027 | 1 | — | 0110-giac-2.js |
| formGraph | 7028 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7112 | 11 | — | 0120-giac-3.js |
| plotSystem | 7124 | 15 | — | 0120-giac-3.js |
| matrixRows | 7150 | 15 | — | 0120-giac-3.js |
| graphRoute | 7165 | 39 | — | 0120-giac-3.js |
| graphOf | 7204 | 23 | — | 0120-giac-3.js |
| graphLabel | 7228 | 2 | — | 0120-giac-3.js |
| plottable | 7235 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7244 | 1 | — | 0120-giac-3.js |
| beforeClose | 7246 | 4 | — | 0120-giac-3.js |
| selectBox | 7252 | 17 | — | 0120-giac-3.js |
| firstPart | 7271 | 1 | — | 0120-giac-3.js |
| referenceParts | 7285 | 1 | — | 0120-giac-3.js |
| referenceText | 7286 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7287 | 1 | — | 0120-giac-3.js |
| lineRefs | 7289 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7290 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7317 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7324 | 20 | — | 0120-giac-3.js |
| putAns | 7347 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7358 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7360 | 1 | — | 0120-giac-3.js |
| rowValue | 7391 | 8 | — | 0120-giac-3.js |
| insertText | 7402 | 1 | — | 0120-giac-3.js |
| wrapValue | 7403 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7406 | 7 | — | 0120-giac-3.js |
| roundHowText | 7414 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7420 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7426 | 1 | — | 0120-giac-3.js |
| sureZeros | 7431 | 5 | — | 0120-giac-3.js |
| farFrom | 7437 | 8 | — | 0120-giac-3.js |
| halfUlp | 7446 | 1 | — | 0120-giac-3.js |
| keptValue | 7454 | 7 | — | 0120-giac-3.js |
| applyUnc | 7463 | 1 | — | 0120-giac-3.js |
| settlePM | 7468 | 1 | — | 0120-giac-3.js |
| settleUnc | 7473 | 22 | — | 0120-giac-3.js |
| pmRight | 7512 | 1 | — | 0120-giac-3.js |
| lossKind | 7513 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7528 | 1 | — | 0120-giac-3.js |
| lossFound | 7532 | 18 | — | 0120-giac-3.js |
| settleLoss | 7552 | 35 | — | 0120-giac-3.js |
| lossPreview | 7589 | 6 | — | 0120-giac-3.js |
| decParts | 7597 | 1 | — | 0120-giac-3.js |
| sigDigits | 7599 | 1 | — | 0120-giac-3.js |
| roundSig | 7601 | 1 | — | 0120-giac-3.js |
| decAgree | 7603 | 1 | — | 0120-giac-3.js |
| curPrecision | 7605 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7609 | 1 | — | 0120-giac-3.js |
| ansBack | 7625 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7643 | 1 | — | 0120-giac-3.js |
| bigGet | 7649 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7652 | 1 | — | 0120-giac-3.js |
| bigTried | 7653 | 1 | — | 0120-giac-3.js |
| hpGet | 7654 | 1 | — | 0120-giac-3.js |
| selUnc | 7658 | 5 | — | 0120-giac-3.js |
| lineUsable | 7664 | 1 | — | 0120-giac-3.js |
| refApprox | 7666 | 6 | — | 0120-giac-3.js |
| refineRefs | 7676 | 36 | — | 0120-giac-3.js |
| askExact | 7718 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7726 | 10 | — | 0120-giac-3.js |
| knowSure | 7738 | 26 | — | 0120-giac-3.js |
| sureRefs | 7765 | 1 | — | 0120-giac-3.js |
| lineAgain | 7771 | 1 | — | 0120-giac-3.js |
| ungrouped | 7772 | 1 | — | 0120-giac-3.js |
| bigExact | 7773 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7814 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7826 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7832 | 4 | — | 0120-giac-3.js |
| insertResult | 7837 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7875 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7884 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7886 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7892 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7893 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7901 | 1 | — | 0120-giac-3.js |
| renderHistory | 7909 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7948 | 4 | — | 0120-giac-3.js |
| drawOlder | 7952 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7967 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7971 | 12 | — | 0120-giac-3.js |
| historyItem | 7984 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8047 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8073 | 16 | — | 0120-giac-3.js |
| oneItems | 8095 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8096 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8097 | 11 | — | 0120-giac-3.js |
| oneLines | 8108 | 14 | — | 0120-giac-3.js |
| edgeFade | 8124 | 6 | — | 0120-giac-3.js |
| fadeSel | 8134 | 1 | — | 0120-giac-3.js |
| fadesIn | 8135 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8148 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8157 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8183 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8234 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8235 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8243 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8277 | 93 | — | 0120-giac-3.js |
| functionOfX | 8373 | 8 | — | 0120-giac-3.js |
| outerParens | 8382 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8401 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8460 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8470 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8480 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8493 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8497 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8509 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8511 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8524 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8527 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8547 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8553 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8554 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8561 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8591 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8592 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8596 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8614 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8732 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8779 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8965 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9027 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9059 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9080 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10194 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10208 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10211 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10217 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10218 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10235 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10239 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10240 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10252 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10262 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10324 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10364 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10493 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10535 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10542 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10543 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10555 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10556 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10557 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10558 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10564 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10590 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10598 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10664 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10706 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10715 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10724 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10733 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10743 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10757 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10773 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10778 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10790 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10791 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10793 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10796 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10802 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10815 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10816 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10818 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10825 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10843 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10854 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10859 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10873 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10889 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10903 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10904 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10953 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10955 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10998 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11016 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11024 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11045 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11046 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11059 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11075 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11109 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11125 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11130 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11285 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11294 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11312 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11321 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11342 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11348 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11369 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11375 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11385 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11400 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11432 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11437 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11476 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11505 | 17 | — | 0150-a-line-of-the.js |
| panel | 11524 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11569 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11642 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11650 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11671 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11676 | 14 | — | 0160-examples.js |
| runStarter | 11690 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11700 | 1 | — | 0160-examples.js |
| useExample | 11842 | 5 | — | 0160-examples.js |
| openExamples | 11847 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11881 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11919 | 7 | — | 0170-catalogs.js |
| catName | 11963 | 1 | — | 0170-catalogs.js |
| openCatalog | 12082 | 73 | — | 0170-catalogs.js |
| catalogRow | 12155 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12189 | 11 | — | 0170-catalogs.js |
| useItem | 12200 | 5 | — | 0170-catalogs.js |
| unitText | 12242 | 5 | — | 0170-catalogs.js |
| loadSugData | 12247 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12254 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12282 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12298 | 15 | — | 0170-catalogs.js |
| unitsIn | 12315 | 14 | — | 0170-catalogs.js |
| unitNote | 12329 | 1 | — | 0170-catalogs.js |
| conversionChips | 12364 | 13 | — | 0170-catalogs.js |
| nameChips | 12379 | 40 | — | 0170-catalogs.js |
| unitCategory | 12420 | 4 | — | 0170-catalogs.js |
| showSuggest | 12424 | 11 | — | 0170-catalogs.js |
| applySuggest | 12436 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12457 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12499 | 62 | — | 0170-catalogs.js |
| argContext | 12566 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12584 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12620 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12648 | 1 | — | 0180-plot.js |
| topParts | 12650 | 12 | — | 0180-plot.js |
| topEquals | 12663 | 9 | — | 0180-plot.js |
| polarText | 12673 | 1 | — | 0180-plot.js |
| lineItems | 12675 | 28 | — | 0180-plot.js |
| equal2dKey | 12707 | 1 | — | 0180-plot.js |
| equal2dFor | 12708 | 9 | — | 0180-plot.js |
| plotItems | 12717 | 7 | — | 0180-plot.js |
| itemDefines | 12727 | 1 | — | 0180-plot.js |
| boxKind | 12742 | 1 | — | 0180-plot.js |
| tRange | 12744 | 1 | — | 0180-plot.js |
| sampleCurve | 12746 | 27 | — | 0180-plot.js |
| marchCells | 12775 | 48 | — | 0180-plot.js |
| gridAxis | 12823 | 1 | — | 0180-plot.js |
| computeImplicit | 12825 | 50 | — | 0180-plot.js |
| implicitWindow | 12876 | 8 | — | 0180-plot.js |
| shownExpr | 12887 | 1 | — | 0180-plot.js |
| setItems | 12888 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12928 | 1 | — | 0190-sliders.js |
| sliderLetters | 12930 | 10 | — | 0190-sliders.js |
| withSliders | 12941 | 8 | — | 0190-sliders.js |
| sliderOf | 12952 | 9 | — | 0190-sliders.js |
| sliderSet | 12961 | 5 | — | 0190-sliders.js |
| sliderValues | 12966 | 5 | — | 0190-sliders.js |
| sliderShown | 12971 | 1 | — | 0190-sliders.js |
| sliderBox | 12974 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13102 | 22 | — | 0190-sliders.js |
| sliderGif | 13126 | 39 | — | 0190-sliders.js |
| frameWithBand | 13166 | 12 | — | 0190-sliders.js |
| closedCurve | 13180 | 6 | — | 0190-sliders.js |
| selfCrossings | 13192 | 35 | — | 0190-sliders.js |
| crossesItself | 13227 | 38 | — | 0190-sliders.js |
| overlapShare | 13268 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13304 | 1 | — | 0190-sliders.js |
| curveValue | 13305 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13321 | 23 | — | 0190-sliders.js |
| computeCurves | 13344 | 12 | — | 0190-sliders.js |
| curvesBox | 13357 | 8 | — | 0190-sliders.js |
| drawCurves | 13365 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13385 | 10 | — | 0190-sliders.js |
| openPlot | 13395 | 207 | — | 0190-sliders.js |
| openPlotWith | 13610 | 30 | — | 0190-sliders.js |
| askEngine | 13645 | 4 | — | 0190-sliders.js |
| askNumber | 13654 | 4 | — | 0190-sliders.js |
| askText | 13660 | 1 | — | 0190-sliders.js |
| withoutC | 13664 | 8 | — | 0190-sliders.js |
| applyPending | 13673 | 45 | — | 0190-sliders.js |
| compute | 13718 | 98 | — | 0190-sliders.js |
| autoView | 13816 | 50 | — | 0190-sliders.js |
| ctlRoom | 13867 | 4 | — | 0190-sliders.js |
| withoutRoom | 13872 | 5 | — | 0190-sliders.js |
| gifRoom | 13878 | 5 | — | 0190-sliders.js |
| niceStep | 13883 | 6 | — | 0190-sliders.js |
| engineNum | 13891 | 3 | — | 0190-sliders.js |
| fmt | 13895 | 7 | — | 0190-sliders.js |
| gridValues | 13904 | 8 | — | 0190-sliders.js |
| viewOk | 13913 | 4 | — | 0190-sliders.js |
| draw | 13917 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14028 | 27 | — | 0190-sliders.js |
| shortValue | 14057 | 10 | — | 0190-sliders.js |
| zoom | 14067 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14098 | 134 | — | 0190-sliders.js |
| showPoint | 14232 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14258 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14306 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14307 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14312 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14328 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14332 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14333 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14348 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14377 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14387 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14408 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14471 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14482 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14493 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14503 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14529 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14545 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14566 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14580 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14599 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14619 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14632 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14661 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14666 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14689 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14709 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14732 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14738 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14745 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14764 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14795 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14807 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14820 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14822 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14827 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14834 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14844 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14855 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14883 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14951 | 62 | — | 0230-area.js |
| syncAreaBox | 15014 | 8 | — | 0230-area.js |
| setAreaOpen | 15024 | 11 | — | 0230-area.js |
| revToggled | 15037 | 11 | — | 0230-area.js |
| revFailed | 15056 | 6 | — | 0230-area.js |
| revLit | 15062 | 1 | — | 0230-area.js |
| revTo3d | 15063 | 25 | — | 0230-area.js |
| revHint | 15090 | 13 | — | 0230-area.js |
| revReady | 15105 | 7 | — | 0230-area.js |
| buildShapes | 15116 | 27 | — | 0230-area.js |
| buildShapes2d | 15143 | 1 | — | 0230-area.js |
| drawShape2d | 15146 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15158 | 23 | — | 0230-area.js |
| areaG | 15181 | 1 | — | 0230-area.js |
| areaTyped | 15185 | 1 | — | 0230-area.js |
| areaPairChanged | 15186 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15258 | 16 | — | 0230-area.js |
| findCrossings | 15278 | 35 | — | 0230-area.js |
| crossingsOver | 15316 | 12 | — | 0230-area.js |
| niceNumber | 15330 | 14 | — | 0230-area.js |
| short | 15344 | 1 | — | 0230-area.js |
| numberPart | 15346 | 4 | — | 0230-area.js |
| splitRoots | 15351 | 8 | — | 0230-area.js |
| computeArea | 15362 | 11 | — | 0230-area.js |
| areaNotDrawn | 15374 | 10 | — | 0230-area.js |
| areaKey | 15385 | 4 | — | 0230-area.js |
| showAreaMode | 15389 | 7 | — | 0230-area.js |
| setAreaMode | 15396 | 11 | — | 0230-area.js |
| revealArea | 15408 | 9 | — | 0230-area.js |
| computeAreaOnly | 15418 | 75 | — | 0230-area.js |
| seriesY | 15495 | 11 | — | 0230-area.js |
| drawArea | 15506 | 88 | — | 0230-area.js |
| fmtK | 15595 | 5 | — | 0230-area.js |
| revState | 15601 | 4 | — | 0230-area.js |
| revUndoable | 15605 | 12 | — | 0230-area.js |
| revRestore | 15617 | 7 | — | 0230-area.js |
| revOpen | 15625 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15647 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15652 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15664 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15667 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15682 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15716 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15723 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15731 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15752 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15762 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15766 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15821 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15823 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15961 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15988 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16071 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16217 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16249 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16262 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16278 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16279 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16281 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16293 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16306 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16313 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16317 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16328 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16534 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16551 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16716 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16734 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16737 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16761 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16781 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16788 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16813 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16826 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16892 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17005 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17040 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17053 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17083 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17105 | 1 | — | 0260-volume.js |
| shapeTo3d | 17107 | 7 | — | 0260-volume.js |
| buildVolume3d | 17114 | 143 | — | 0260-volume.js |
| volumeAuto | 17259 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17271 | 6 | — | 0260-volume.js |
| drawSphere | 17279 | 26 | — | 0260-volume.js |
| clearVolume | 17306 | 8 | — | 0260-volume.js |
| setVolumeShade | 17316 | 15 | — | 0260-volume.js |
| solidNow | 17339 | 7 | — | 0260-volume.js |
| showSolidValues | 17346 | 17 | — | 0260-volume.js |
| solidRefresh | 17364 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17369 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17376 | 30 | — | 0260-volume.js |
| volumeSetup | 17407 | 10 | — | 0260-volume.js |
| realRegion | 17427 | 10 | — | 0260-volume.js |
| findRealRegion | 17437 | 58 | — | 0260-volume.js |
| signChanges | 17496 | 9 | — | 0260-volume.js |
| polar | 17505 | 1 | — | 0260-volume.js |
| regionExpr | 17508 | 6 | — | 0260-volume.js |
| regionNumeric | 17516 | 10 | — | 0260-volume.js |
| regionDigits | 17527 | 1 | — | 0260-volume.js |
| regionExact | 17533 | 1 | — | 0260-volume.js |
| regionIntegral | 17536 | 9 | — | 0260-volume.js |
| aboutValue | 17546 | 1 | — | 0260-volume.js |
| computeVolume | 17549 | 32 | — | 0260-volume.js |
| encOffer | 17584 | 9 | — | 0260-volume.js |
| computeSurface | 17595 | 64 | — | 0260-volume.js |
| encD | 17682 | 1 | — | 0260-volume.js |
| encGrid | 17684 | 5 | — | 0260-volume.js |
| encParts | 17690 | 22 | — | 0260-volume.js |
| encEdge | 17714 | 14 | — | 0260-volume.js |
| nearSimples | 17729 | 12 | — | 0260-volume.js |
| nearSimple | 17741 | 1 | — | 0260-volume.js |
| shiftSq | 17743 | 1 | — | 0260-volume.js |
| encValues | 17745 | 1 | — | 0260-volume.js |
| encRound | 17747 | 39 | — | 0260-volume.js |
| encRect | 17788 | 33 | — | 0260-volume.js |
| encSum | 17823 | 28 | — | 0260-volume.js |
| encNumeric | 17853 | 6 | — | 0260-volume.js |
| encText | 17860 | 12 | — | 0260-volume.js |
| encExpr | 17874 | 13 | — | 0260-volume.js |
| encIntegral | 17889 | 20 | — | 0260-volume.js |
| encRegion | 17912 | 34 | — | 0260-volume.js |
| computeEnclosed | 17947 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18037 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18038 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18051 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18063 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18084 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18086 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18186 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18259 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18276 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18276 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18278 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18285 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18300 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18308 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18314 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18348 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18358 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18370 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18454 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18460 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18469 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18541 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18543 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18552 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18577 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18608 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18674 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18694 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18707 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18718 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18719 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18725 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18775 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18776 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18782 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18806 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18815 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18846 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18853 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18856 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18863 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18881 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18885 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18909 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18916 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18921 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18922 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19106 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19119 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19169 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19177 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19193 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19227 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19245 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19246 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19253 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19259 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19271 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19276 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19291 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19310 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19331 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19381 | 10 | — | 0290-3d-plot-1.js |
| labText | 19392 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19395 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19396 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19407 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19422 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19427 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19446 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19461 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19490 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19492 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19494 | 1 | — | 0290-3d-plot-1.js |
| digits | 19496 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19506 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19510 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19517 | 29 | — | 0290-3d-plot-1.js |
| digText | 19547 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19556 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19558 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19560 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19564 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19576 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19656 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19665 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19681 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19688 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19861 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19888 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19917 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19938 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19950 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19963 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19976 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20034 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20037 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20066 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20144 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20175 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20216 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20261 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20268 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20274 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20283 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20288 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20294 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20300 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20301 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20302 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20310 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20362 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20386 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20443 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20473 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20504 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20528 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20535 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20590 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20597 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20808 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20827 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20870 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20873 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20874 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20876 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20880 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20886 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21001 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21050 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21070 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21205 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21218 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21275 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21396 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21561 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21604 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21804 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21825 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21827 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21838 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21857 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21888 | 1 | — | 0310-3d-plot-3.js |
| pp | 21890 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21893 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21900 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21910 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21917 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21955 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21995 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22003 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22010 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22040 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22042 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22049 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22066 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22080 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22155 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22270 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22340 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22369 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22422 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22447 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22506 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22518 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22770 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22774 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23557 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23570 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23591 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23622 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23845 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23861 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23867 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23879 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23892 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23925 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23939 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23959 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23982 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24006 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24027 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24042 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24062 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24088 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24098 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24122 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24135 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24161 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24698 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24704 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24706 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24725 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24783 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24787 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24793 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24801 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24813 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25023 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25025 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25051 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25058 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25070 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25079 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25099 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25122 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25128 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25132 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25151 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25189 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25233 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25267 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25269 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25270 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25278 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25290 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25303 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25315 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25326 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25345 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25358 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25380 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25387 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25399 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25404 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25449 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25477 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25492 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25529 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25597 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25817 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25842 | 14 | — | 0380-user-definitions.js |
| noteNames | 25857 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25876 | 8 | — | 0380-user-definitions.js |
| noArgument | 25885 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25886 | 27 | — | 0380-user-definitions.js |
| renameDef | 25917 | 9 | — | 0380-user-definitions.js |
| defsNow | 25927 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25933 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25949 | 1 | — | 0380-user-definitions.js |
| openDefs | 25950 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26094 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26102 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26121 | 9 | — | 0390-exchange-rates.js |
| openRates | 26130 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26164 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26174 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26175 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26184 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26195 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26205 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26249 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26270 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26282 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26295 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26308 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26309 | 28 | — | 0400-history-search-selection.js |
| selKey | 26342 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26343 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26367 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26392 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26400 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26429 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26437 | 12 | — | 0400-history-search-selection.js |
| selMore | 26449 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26522 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26527 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26539 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26540 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26556 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26565 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26590 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26615 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26629 | 7 | — | 0410-memory-keys.js |
| showMemory | 26636 | 9 | — | 0410-memory-keys.js |
| memOp | 26651 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26668 | 3 | — | 0410-memory-keys.js |
| memAdd | 26671 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26730 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26735 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26752 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26762 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26768 | 5 | — | 0420-what-is-new.js |
| closeNews | 26775 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26776 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26827 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26850 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26851 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26854 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26867 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26896 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26906 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26911 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26920 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26972 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26988 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26997 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27006 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27024 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27046 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27064 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27073 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27093 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27099 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27108 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27118 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27129 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27153 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27174 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27175 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27189 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27195 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27201 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27216 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27320 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27327 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27355 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27361 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27370 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27377 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27384 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27386 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27392 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27397 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27402 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27403 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27404 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27413 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27418 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27429 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27436 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27460 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27463 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27480 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27511 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27518 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27521 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27524 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27528 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27539 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27558 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27777 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27795 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27797 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27805 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27808 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27817 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27824 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27831 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27859 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27860 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27864 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27876 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27890 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27952 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27985 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28073 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28086 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28119 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28183 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28185 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28223 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28254 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28276 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28335 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28345 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28355 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28453 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28527 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28576 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28650 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28690 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28696 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28754 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28761 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28763 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28791 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28837 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28852 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28856 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28862 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28868 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28914 | 1 | — | 0450-conversion.js |
| fuelFrom | 28915 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28918 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28937 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28939 | 5 | — | 0460-statistics-1.js |
| statNum | 28945 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28960 | 5 | — | 0460-statistics-1.js |
| statVal | 28969 | 4 | — | 0460-statistics-1.js |
| statPlain | 28981 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28992 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29004 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29016 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29029 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29036 | 4 | — | 0460-statistics-1.js |
| statMedian | 29046 | 1 | — | 0460-statistics-1.js |
| statSum | 29050 | 5 | — | 0460-statistics-1.js |
| statOne | 29056 | 17 | — | 0460-statistics-1.js |
| allSame | 29076 | 1 | — | 0460-statistics-1.js |
| statLine | 29079 | 17 | — | 0460-statistics-1.js |
| statR2 | 29098 | 10 | — | 0460-statistics-1.js |
| statModels | 29109 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29228 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29241 | 21 | — | 0460-statistics-1.js |
| slipKey | 29290 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29292 | 155 | — | 0460-statistics-1.js |
| importDecode | 29462 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29479 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29500 | 7 | — | 0460-statistics-1.js |
| importParse | 29508 | 33 | — | 0460-statistics-1.js |
| importFailText | 29541 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29552 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29567 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29642 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29666 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29672 | 2 | — | 0460-statistics-1.js |
| noteWord | 29676 | 1 | — | 0460-statistics-1.js |
| noteUses | 29678 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29692 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30366 | 9 | — | 0460-statistics-1.js |
| DISTS | 30376 | 7 | — | 0460-statistics-1.js |
| distCheck | 30385 | 7 | — | 0460-statistics-1.js |
| distPdf | 30393 | 14 | — | 0460-statistics-1.js |
| distMoments | 30428 | 7 | — | 0470-statistics-2.js |
| distRange | 30435 | 8 | — | 0470-statistics-2.js |
| distExpr | 30449 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30466 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30509 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30537 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30553 | 8 | — | 0470-statistics-2.js |
| tickNum | 30561 | 1 | — | 0470-statistics-2.js |
| binStep | 30565 | 10 | — | 0470-statistics-2.js |
| statPoly | 30576 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30597 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30599 | 1 | — | 0470-statistics-2.js |
| statsNow | 30605 | 1 | — | 0470-statistics-2.js |
| statsWith | 30612 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30624 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30647 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30661 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31399 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31786 | 1 | — | 0480-tools-1.js |
| toolMatches | 31787 | 6 | — | 0480-tools-1.js |
| toolTexts | 31798 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31811 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31820 | 4 | — | 0480-tools-1.js |
| toolMoment | 31829 | 1 | — | 0480-tools-1.js |
| toolCopy | 31830 | 1 | — | 0480-tools-1.js |
| toolKeep | 31831 | 1 | — | 0480-tools-1.js |
| toolMemo | 31833 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31834 | 1 | — | 0480-tools-1.js |
| itApi | 31835 | 8 | — | 0480-tools-1.js |
| loadCAD | 31844 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31850 | 4 | — | 0480-tools-1.js |
| cadApi | 31854 | 12 | — | 0480-tools-1.js |
| openCAD | 31866 | 4 | — | 0480-tools-1.js |
| pickCad | 31872 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31897 | 8 | — | 0480-tools-1.js |
| cadArrived | 31905 | 26 | — | 0480-tools-1.js |
| loadAR | 31932 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31935 | 4 | — | 0480-tools-1.js |
| arApi | 31941 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31948 | 3 | — | 0480-tools-1.js |
| loadTech | 31954 | 4 | — | 0480-tools-1.js |
| jsonOf | 31958 | 1 | — | 0480-tools-1.js |
| techApi | 31959 | 23 | — | 0480-tools-1.js |
| openTech | 31982 | 3 | — | 0480-tools-1.js |
| addToolLine | 31987 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32001 | 1 | — | 0480-tools-1.js |
| itKindOf | 32006 | 15 | — | 0480-tools-1.js |
| itWork | 32021 | 4 | — | 0480-tools-1.js |
| itPreview | 32026 | 8 | — | 0480-tools-1.js |
| itCommit | 32035 | 8 | — | 0480-tools-1.js |
| updateItBand | 32046 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32062 | 3 | — | 0480-tools-1.js |
| useTool | 32065 | 11 | — | 0480-tools-1.js |
| toolRow | 32076 | 5 | — | 0480-tools-1.js |
| openTools | 32081 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32147 | 2 | — | 0480-tools-1.js |
| PV | 32150 | 23 | — | 0480-tools-1.js |
| PHYS | 32175 | 144 | — | 0480-tools-1.js |
| sigDigits | 32320 | 8 | — | 0480-tools-1.js |
| sigRound | 32330 | 13 | — | 0480-tools-1.js |
| unitShow | 32344 | 1 | — | 0480-tools-1.js |
| supNum | 32345 | 1 | — | 0480-tools-1.js |
| unitDim | 32348 | 8 | — | 0480-tools-1.js |
| ownPut | 32358 | 7 | — | 0480-tools-1.js |
| physValue | 32367 | 15 | — | 0480-tools-1.js |
| physParse | 32383 | 6 | — | 0480-tools-1.js |
| physSolve | 32390 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32431 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32628 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32629 | 1 | — | 0480-tools-1.js |
| prRng | 32632 | 5 | — | 0480-tools-1.js |
| prGcd | 32637 | 1 | — | 0480-tools-1.js |
| prQ | 32638 | 1 | — | 0480-tools-1.js |
| prQtext | 32639 | 1 | — | 0480-tools-1.js |
| prPoly | 32642 | 9 | — | 0480-tools-1.js |
| prMake | 32652 | 75 | — | 0480-tools-1.js |
| prSteps | 32728 | 1 | — | 0480-tools-1.js |
| prAsk | 32729 | 6 | — | 0480-tools-1.js |
| prAnswer | 32736 | 8 | — | 0480-tools-1.js |
| prParts | 32745 | 7 | — | 0480-tools-1.js |
| prJudge | 32753 | 23 | — | 0480-tools-1.js |
| prHint | 32777 | 11 | — | 0480-tools-1.js |
| prRedo | 32788 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32789 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32790 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32794 | 2 | — | 0480-tools-1.js |
| prIsIT | 32796 | 1 | — | 0480-tools-1.js |
| prSub | 32797 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32798 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32799 | 76 | — | 0480-tools-1.js |
| prAskIT | 32875 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32901 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32913 | 18 | — | 0480-tools-1.js |
| prHintIT | 32932 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32960 | 32 | — | 0480-tools-1.js |
| itGoName | 33108 | 6 | — | 0490-tools-2.js |
| itGo | 33114 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33119 | 23 | — | 0490-tools-2.js |
| openITIndex | 33142 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33156 | 13 | — | 0490-tools-2.js |
| prPrint | 33169 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33179 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33289 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33373 | 1 | — | 0490-tools-2.js |
| cardOf | 33382 | 1 | — | 0490-tools-2.js |
| levelName | 33383 | 1 | — | 0490-tools-2.js |
| openLearn | 33384 | 30 | — | 0490-tools-2.js |
| cardGraph | 33415 | 34 | — | 0490-tools-2.js |
| cardExample | 33453 | 18 | — | 0490-tools-2.js |
| cardSection | 33471 | 1 | — | 0490-tools-2.js |
| symLearned | 33488 | 1 | — | 0490-tools-2.js |
| symDictInto | 33489 | 26 | — | 0490-tools-2.js |
| symExample | 33519 | 7 | — | 0490-tools-2.js |
| symSlider | 33527 | 25 | — | 0490-tools-2.js |
| openSymCard | 33553 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33580 | 33 | — | 0490-tools-2.js |
| openCard | 33614 | 34 | — | 0490-tools-2.js |
| autoArgs | 33649 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33659 | 27 | — | 0490-tools-2.js |
| keyWhere | 33690 | 8 | — | 0490-tools-2.js |
| howShown | 33698 | 1 | — | 0490-tools-2.js |
| howGo | 33699 | 1 | — | 0490-tools-2.js |
| howRow | 33700 | 9 | — | 0490-tools-2.js |
| cardForLine | 33710 | 24 | — | 0490-tools-2.js |
| cardKeys | 33735 | 1 | — | 0490-tools-2.js |
| cardHow | 33740 | 7 | — | 0490-tools-2.js |
| lsE | 33748 | 1 | — | 0490-tools-2.js |
| lsS | 33749 | 1 | — | 0490-tools-2.js |
| ownText | 33751 | 1 | — | 0490-tools-2.js |
| lessonFill | 33762 | 10 | — | 0490-tools-2.js |
| prHow | 33774 | 1 | — | 0490-tools-2.js |
| unitSheet | 33777 | 10 | — | 0490-tools-2.js |
| newestLine | 33790 | 1 | — | 0490-tools-2.js |
| openToolId | 33791 | 1 | — | 0490-tools-2.js |
| open3dTry | 33792 | 7 | — | 0490-tools-2.js |
| needLine | 33799 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33800 | 36 | — | 0490-tools-2.js |
| openAppCard | 33836 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33855 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33860 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33868 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33880 | 8 | — | 0500-lists.js |
| openLists | 33888 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33898 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33965 | 2 | — | 0510-result-actions.js |
| copyActs | 33967 | 1 | — | 0510-result-actions.js |
| valueSheet | 33968 | 6 | — | 0510-result-actions.js |
| resultSheet | 33982 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33995 | 7 | — | 0510-result-actions.js |
| keepResult | 34009 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34182 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34387 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34424 | 11 | — | 0520-settings.js |
| fitBar | 34441 | 8 | — | 0520-settings.js |
| fitEntry | 34459 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34475 | 10 | — | 0520-settings.js |
| precisionSheet | 34486 | 14 | — | 0520-settings.js |
| cycle | 34500 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34526 | 5 | — | 0530-about.js |
| shareApp | 34532 | 6 | — | 0530-about.js |
| sendFeedback | 34540 | 9 | — | 0530-about.js |
| openAbout | 34549 | 51 | — | 0530-about.js |
| loadLicenses | 34601 | 10 | — | 0530-about.js |
| openLicenses | 34611 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34641 | 1 | — | 0540-pro.js |
| proPrompt | 34647 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34684 | 5 | — | 0540-pro.js |
| openTerms | 34692 | 1 | — | 0540-pro.js |
| cautionLine | 34698 | 4 | — | 0540-pro.js |
| joinSentences | 34703 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34708 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34720 | 1 | — | 0540-pro.js |
| PRO_LINE | 34722 | 24 | — | 0540-pro.js |
| PRO_INFO | 34747 | 32 | — | 0540-pro.js |
| proFeatures | 34783 | 7 | — | 0540-pro.js |
| proIco | 34813 | 6 | — | 0540-pro.js |
| freeFeatures | 34820 | 6 | — | 0540-pro.js |
| openPro | 34826 | 7 | — | 0540-pro.js |
| proStrip | 34837 | 18 | — | 0540-pro.js |
| fillPro | 34855 | 78 | — | 0540-pro.js |
| buyPro | 34933 | 4 | — | 0540-pro.js |
| restorePro | 34937 | 5 | — | 0540-pro.js |
| proChanged | 34943 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34959 | 30 | — | 0550-export.js |
| plainNumber | 34994 | 4 | — | 0550-export.js |
| clearHistImport | 35006 | 4 | histImport | 0550-export.js |
| importHistory | 35010 | 6 | histImport | 0550-export.js |
| csvContext | 35031 | 6 | — | 0550-export.js |
| readContext | 35037 | 13 | — | 0550-export.js |
| mapSnapshot | 35050 | 1 | — | 0550-export.js |
| fitFormOk | 35055 | 1 | — | 0550-export.js |
| histArith | 35056 | 1 | — | 0550-export.js |
| histValueOk | 35057 | 1 | — | 0550-export.js |
| saysExact | 35060 | 1 | — | 0550-export.js |
| keptValueOk | 35061 | 1 | — | 0550-export.js |
| histDec | 35069 | 1 | — | 0550-export.js |
| histKindCell | 35077 | 1 | — | 0550-export.js |
| histValueCell | 35084 | 1 | — | 0550-export.js |
| histSolFits | 35087 | 9 | — | 0550-export.js |
| histValueFits | 35099 | 21 | — | 0550-export.js |
| histToolFromFile | 35124 | 15 | — | 0550-export.js |
| exprForm | 35143 | 1 | — | 0550-export.js |
| histKeyExpr | 35144 | 1 | — | 0550-export.js |
| histFromComma | 35146 | 7 | — | 0550-export.js |
| histFromFile | 35157 | 6 | — | 0550-export.js |
| histExprFromFile | 35166 | 4 | — | 0550-export.js |
| histMinute | 35172 | 1 | — | 0550-export.js |
| histFileSame | 35185 | 23 | — | 0550-export.js |
| histAnswerKey | 35211 | 6 | — | 0550-export.js |
| histSameLine | 35220 | 2 | — | 0550-export.js |
| renumberRead | 35226 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35241 | 6 | — | 0550-export.js |
| parseHistoryFile | 35248 | 91 | — | 0550-export.js |
| histCsvKey | 35364 | 1 | — | 0550-export.js |
| readHistoryFile | 35373 | 85 | histPinned | 0550-export.js |
| historyFileText | 35462 | 1 | — | 0550-export.js |
| exportHistory | 35465 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35496 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35501 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35509 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35519 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35525 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35534 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35552 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35582 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35605 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35612 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35647 | 7 | — | 0570-back-pause.js |
| resetKeys | 35658 | 5 | — | 0570-back-pause.js |
| resetSheet | 35663 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35688 | 12 | — | 0570-back-pause.js |
| undoReady | 35702 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35706 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35708 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35711 | 7 | — | 0570-back-pause.js |
| resetAll | 35718 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35748 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35757 | 23 | — | 0570-back-pause.js |
| defsOf | 35780 | 1 | — | 0570-back-pause.js |
| namesGone | 35782 | 10 | — | 0570-back-pause.js |
| putBackLater | 35795 | 7 | — | 0570-back-pause.js |
| lostSheet | 35804 | 10 | — | 0570-back-pause.js |
| resetUndo | 35814 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35875 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35884 | 4 | — | 0570-back-pause.js |
| plainObj | 35888 | 1 | — | 0570-back-pause.js |
| keptInner | 35890 | 1 | — | 0570-back-pause.js |
| nameOk | 35892 | 1 | — | 0570-back-pause.js |
| textOk | 35893 | 1 | — | 0570-back-pause.js |
| defVarOk | 35894 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35895 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35898 | 2 | — | 0570-back-pause.js |
| backupValue | 35901 | 57 | — | 0570-back-pause.js |
| backupCheck | 35961 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36010 | 4 | — | 0570-back-pause.js |
| utf8Size | 36035 | 10 | — | 0570-back-pause.js |
| megabytes | 36045 | 1 | — | 0570-back-pause.js |
| groupedInt | 36046 | 1 | — | 0570-back-pause.js |
| backupOver | 36048 | 35 | — | 0570-back-pause.js |
| backupData | 36084 | 24 | — | 0570-back-pause.js |
| backupExport | 36108 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36145 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36159 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36177 | 13 | — | 0570-back-pause.js |
| backupArrived | 36191 | 7 | — | 0570-back-pause.js |
| backupSheet | 36199 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36229 | 1 | — | 0570-back-pause.js |
| defineEach | 36231 | 12 | — | 0570-back-pause.js |
| backupApply | 36243 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36294 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36295 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36328 | 3 | — | 0580-boot.js |
| activeSkin | 36331 | 1 | — | 0580-boot.js |
| skinFace | 36333 | 6 | — | 0580-boot.js |
| openSettingAt | 36340 | 8 | — | 0580-boot.js |
| openThemes | 36349 | 5 | — | 0580-boot.js |
| closeSkinTip | 36359 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36360 | 21 | skinTip | 0580-boot.js |
| tellBars | 36384 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36394 | 7 | — | 0580-boot.js |
| addKeyHint | 36402 | 4 | — | 0580-boot.js |
| syncKeyHints | 36406 | 6 | — | 0580-boot.js |
| fitKeyHints | 36414 | 13 | — | 0580-boot.js |
| applyTheme | 36428 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36459 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36483 | 20 | — | 0580-boot.js |
| chooseLanguage | 36506 | 5 | — | 0580-boot.js |
| langAutoLabel | 36512 | 5 | — | 0580-boot.js |
| langAutoNote | 36517 | 1 | — | 0580-boot.js |
| setLanguage | 36518 | 25 | — | 0580-boot.js |
| boot | 36567 | 28 | — | 0580-boot.js |
| startupMark | 36600 | 8 | — | 0580-boot.js |
| startEngine | 36608 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
