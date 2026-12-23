# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,661、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22770 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30657 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29688 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24157 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5040 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22514 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25593 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27554 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13391 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34178 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16324 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24809 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21600 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32427 | 189 | tools | 0480-tools-1.js |
| openWhole | 8779 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18918 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31395 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20593 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19684 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16547 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21392 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29288 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11130 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32171 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16067 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17110 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25946 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4516 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15819 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14094 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11293 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1727 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2719 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27788 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1593 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10509 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1734 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2224 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2460 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26116 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7908 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2684 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26244 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29561 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1731 | 47 | 2 | keepLine, releaseKept |
| histSel | 1709 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1736 | 7 | 2 | liveCell, liveCellOff |
| page | 2018 | 7 | 2 | setPage, settingsChanged |
| sugData | 12216 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1711 | 5 | 2 | memAdd, memOp |
| backupTip | 36289 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1709 | 4 | 2 | closeNews, showNews |
| fromBand | 1737 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5006 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5006 | 3 | 2 | commit, commitWork |
| skinTip | 36354 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1709 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1736 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1807 | 2 | 2 | autoFold, foldKeys |
| refitT | 780 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 861 | 1 | 2 | openSettings, saveSettings |
| livePending | 1735 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5006 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11670 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12216 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34999 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26992 | 4 | 1 | digitsMark |
| histReveal | 1740 | 3 | 1 | revealHistLine |
| pinch | 1867 | 3 | 1 | bindPinch |
| engineName | 34512 | 3 | 1 | startEngine |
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
| withSliders | 12941 | 4 | — | 0190-sliders.js |
| sliderOf | 12948 | 9 | — | 0190-sliders.js |
| sliderSet | 12957 | 5 | — | 0190-sliders.js |
| sliderValues | 12962 | 5 | — | 0190-sliders.js |
| sliderShown | 12967 | 1 | — | 0190-sliders.js |
| sliderBox | 12970 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13098 | 22 | — | 0190-sliders.js |
| sliderGif | 13122 | 39 | — | 0190-sliders.js |
| frameWithBand | 13162 | 12 | — | 0190-sliders.js |
| closedCurve | 13176 | 6 | — | 0190-sliders.js |
| selfCrossings | 13188 | 35 | — | 0190-sliders.js |
| crossesItself | 13223 | 38 | — | 0190-sliders.js |
| overlapShare | 13264 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13300 | 1 | — | 0190-sliders.js |
| curveValue | 13301 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13317 | 23 | — | 0190-sliders.js |
| computeCurves | 13340 | 12 | — | 0190-sliders.js |
| curvesBox | 13353 | 8 | — | 0190-sliders.js |
| drawCurves | 13361 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13381 | 10 | — | 0190-sliders.js |
| openPlot | 13391 | 207 | — | 0190-sliders.js |
| openPlotWith | 13606 | 30 | — | 0190-sliders.js |
| askEngine | 13641 | 4 | — | 0190-sliders.js |
| askNumber | 13650 | 4 | — | 0190-sliders.js |
| askText | 13656 | 1 | — | 0190-sliders.js |
| withoutC | 13660 | 8 | — | 0190-sliders.js |
| applyPending | 13669 | 45 | — | 0190-sliders.js |
| compute | 13714 | 98 | — | 0190-sliders.js |
| autoView | 13812 | 50 | — | 0190-sliders.js |
| ctlRoom | 13863 | 4 | — | 0190-sliders.js |
| withoutRoom | 13868 | 5 | — | 0190-sliders.js |
| gifRoom | 13874 | 5 | — | 0190-sliders.js |
| niceStep | 13879 | 6 | — | 0190-sliders.js |
| engineNum | 13887 | 3 | — | 0190-sliders.js |
| fmt | 13891 | 7 | — | 0190-sliders.js |
| gridValues | 13900 | 8 | — | 0190-sliders.js |
| viewOk | 13909 | 4 | — | 0190-sliders.js |
| draw | 13913 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14024 | 27 | — | 0190-sliders.js |
| shortValue | 14053 | 10 | — | 0190-sliders.js |
| zoom | 14063 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14094 | 134 | — | 0190-sliders.js |
| showPoint | 14228 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14254 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14302 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14303 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14308 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14324 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14328 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14329 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14344 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14373 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14383 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14404 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14467 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14489 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14499 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14525 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14541 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14562 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14576 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14595 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14615 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14628 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14657 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14662 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14685 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14705 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14728 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14734 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14741 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14760 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14791 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14803 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14816 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14818 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14823 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14829 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14830 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14840 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14851 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14879 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14947 | 62 | — | 0230-area.js |
| syncAreaBox | 15010 | 8 | — | 0230-area.js |
| setAreaOpen | 15020 | 11 | — | 0230-area.js |
| revToggled | 15033 | 11 | — | 0230-area.js |
| revFailed | 15052 | 6 | — | 0230-area.js |
| revLit | 15058 | 1 | — | 0230-area.js |
| revTo3d | 15059 | 25 | — | 0230-area.js |
| revHint | 15086 | 13 | — | 0230-area.js |
| revReady | 15101 | 7 | — | 0230-area.js |
| buildShapes | 15112 | 27 | — | 0230-area.js |
| buildShapes2d | 15139 | 1 | — | 0230-area.js |
| drawShape2d | 15142 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15154 | 23 | — | 0230-area.js |
| areaG | 15177 | 1 | — | 0230-area.js |
| areaTyped | 15181 | 1 | — | 0230-area.js |
| areaPairChanged | 15182 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15254 | 16 | — | 0230-area.js |
| findCrossings | 15274 | 35 | — | 0230-area.js |
| crossingsOver | 15312 | 12 | — | 0230-area.js |
| niceNumber | 15326 | 14 | — | 0230-area.js |
| short | 15340 | 1 | — | 0230-area.js |
| numberPart | 15342 | 4 | — | 0230-area.js |
| splitRoots | 15347 | 8 | — | 0230-area.js |
| computeArea | 15358 | 11 | — | 0230-area.js |
| areaNotDrawn | 15370 | 10 | — | 0230-area.js |
| areaKey | 15381 | 4 | — | 0230-area.js |
| showAreaMode | 15385 | 7 | — | 0230-area.js |
| setAreaMode | 15392 | 11 | — | 0230-area.js |
| revealArea | 15404 | 9 | — | 0230-area.js |
| computeAreaOnly | 15414 | 75 | — | 0230-area.js |
| seriesY | 15491 | 11 | — | 0230-area.js |
| drawArea | 15502 | 88 | — | 0230-area.js |
| fmtK | 15591 | 5 | — | 0230-area.js |
| revState | 15597 | 4 | — | 0230-area.js |
| revUndoable | 15601 | 12 | — | 0230-area.js |
| revRestore | 15613 | 7 | — | 0230-area.js |
| revOpen | 15621 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15640 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15648 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15660 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15663 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15678 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15712 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15719 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15727 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15748 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15758 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15762 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15817 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15819 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15957 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15984 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16067 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16213 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16245 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16258 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16274 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16275 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16277 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16289 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16302 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16309 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16313 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16324 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16530 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16547 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16712 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16730 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16733 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16757 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16777 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16784 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16809 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16822 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16888 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17001 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17036 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17049 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17079 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17101 | 1 | — | 0260-volume.js |
| shapeTo3d | 17103 | 7 | — | 0260-volume.js |
| buildVolume3d | 17110 | 143 | — | 0260-volume.js |
| volumeAuto | 17255 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17267 | 6 | — | 0260-volume.js |
| drawSphere | 17275 | 26 | — | 0260-volume.js |
| clearVolume | 17302 | 8 | — | 0260-volume.js |
| setVolumeShade | 17312 | 15 | — | 0260-volume.js |
| solidNow | 17335 | 7 | — | 0260-volume.js |
| showSolidValues | 17342 | 17 | — | 0260-volume.js |
| solidRefresh | 17360 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17365 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17372 | 30 | — | 0260-volume.js |
| volumeSetup | 17403 | 10 | — | 0260-volume.js |
| realRegion | 17423 | 10 | — | 0260-volume.js |
| findRealRegion | 17433 | 58 | — | 0260-volume.js |
| signChanges | 17492 | 9 | — | 0260-volume.js |
| polar | 17501 | 1 | — | 0260-volume.js |
| regionExpr | 17504 | 6 | — | 0260-volume.js |
| regionNumeric | 17512 | 10 | — | 0260-volume.js |
| regionDigits | 17523 | 1 | — | 0260-volume.js |
| regionExact | 17529 | 1 | — | 0260-volume.js |
| regionIntegral | 17532 | 9 | — | 0260-volume.js |
| aboutValue | 17542 | 1 | — | 0260-volume.js |
| computeVolume | 17545 | 32 | — | 0260-volume.js |
| encOffer | 17580 | 9 | — | 0260-volume.js |
| computeSurface | 17591 | 64 | — | 0260-volume.js |
| encD | 17678 | 1 | — | 0260-volume.js |
| encGrid | 17680 | 5 | — | 0260-volume.js |
| encParts | 17686 | 22 | — | 0260-volume.js |
| encEdge | 17710 | 14 | — | 0260-volume.js |
| nearSimples | 17725 | 12 | — | 0260-volume.js |
| nearSimple | 17737 | 1 | — | 0260-volume.js |
| shiftSq | 17739 | 1 | — | 0260-volume.js |
| encValues | 17741 | 1 | — | 0260-volume.js |
| encRound | 17743 | 39 | — | 0260-volume.js |
| encRect | 17784 | 33 | — | 0260-volume.js |
| encSum | 17819 | 28 | — | 0260-volume.js |
| encNumeric | 17849 | 6 | — | 0260-volume.js |
| encText | 17856 | 12 | — | 0260-volume.js |
| encExpr | 17870 | 13 | — | 0260-volume.js |
| encIntegral | 17885 | 20 | — | 0260-volume.js |
| encRegion | 17908 | 34 | — | 0260-volume.js |
| computeEnclosed | 17943 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18033 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18034 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18047 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18059 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18080 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18082 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18182 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18255 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18272 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18272 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18274 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18281 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18296 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18304 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18310 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18344 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18354 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18366 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18450 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18456 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18465 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18537 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18539 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18548 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18573 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18604 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18670 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18690 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18703 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18714 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18715 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18721 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18771 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18772 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18778 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18802 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18811 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18842 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18849 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18852 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18859 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18877 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18881 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18905 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18912 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18917 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18918 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19102 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19115 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19165 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19173 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19189 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19223 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19241 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19242 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19249 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19255 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19267 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19272 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19287 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19306 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19327 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19377 | 10 | — | 0290-3d-plot-1.js |
| labText | 19388 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19391 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19392 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19403 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19418 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19423 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19442 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19457 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19486 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19488 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19490 | 1 | — | 0290-3d-plot-1.js |
| digits | 19492 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19502 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19506 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19513 | 29 | — | 0290-3d-plot-1.js |
| digText | 19543 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19552 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19554 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19556 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19560 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19572 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19652 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19661 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19677 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19684 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19857 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19884 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19913 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19934 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19946 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19959 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19972 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20030 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20033 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20062 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20140 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20171 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20212 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20257 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20264 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20270 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20279 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20284 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20290 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20296 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20297 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20298 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20306 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20358 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20382 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20439 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20469 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20500 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20524 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20531 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20586 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20593 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20804 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20823 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20866 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20869 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20870 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20872 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20876 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20882 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20997 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21046 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21066 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21201 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21214 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21271 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21392 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21557 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21600 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21800 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21821 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21823 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21834 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21853 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21884 | 1 | — | 0310-3d-plot-3.js |
| pp | 21886 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21889 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21896 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21906 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21913 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21951 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21991 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21999 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22006 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22036 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22038 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22045 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22062 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22076 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22151 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22266 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22336 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22365 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22418 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22443 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22502 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22514 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22766 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22770 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23553 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23566 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23587 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23618 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23838 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23841 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23857 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23863 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23875 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23921 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23935 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23955 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23978 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24002 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24023 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24038 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24058 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24084 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24094 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24118 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24131 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24157 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24694 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24700 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24702 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24721 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24779 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24783 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24789 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24797 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24809 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25013 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25016 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25021 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25047 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25054 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25066 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25075 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25095 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25118 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25124 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25128 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25147 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25185 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25229 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25263 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25265 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25266 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25272 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25274 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25286 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25299 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25311 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25322 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25341 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25354 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25376 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25383 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25395 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25400 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25445 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25473 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25488 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25525 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25593 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25813 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25838 | 14 | — | 0380-user-definitions.js |
| noteNames | 25853 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25872 | 8 | — | 0380-user-definitions.js |
| noArgument | 25881 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25882 | 27 | — | 0380-user-definitions.js |
| renameDef | 25913 | 9 | — | 0380-user-definitions.js |
| defsNow | 25923 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25929 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25945 | 1 | — | 0380-user-definitions.js |
| openDefs | 25946 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26090 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26098 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26117 | 9 | — | 0390-exchange-rates.js |
| openRates | 26126 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26160 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26170 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26171 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26180 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26191 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26201 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26245 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26266 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26278 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26291 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26304 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26305 | 28 | — | 0400-history-search-selection.js |
| selKey | 26338 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26339 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26363 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26388 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26396 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26425 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26433 | 12 | — | 0400-history-search-selection.js |
| selMore | 26445 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26518 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26523 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26535 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26536 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26552 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26561 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26586 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26611 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26625 | 7 | — | 0410-memory-keys.js |
| showMemory | 26632 | 9 | — | 0410-memory-keys.js |
| memOp | 26647 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26664 | 3 | — | 0410-memory-keys.js |
| memAdd | 26667 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26726 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26731 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26748 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26758 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26764 | 5 | — | 0420-what-is-new.js |
| closeNews | 26771 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26772 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26823 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26850 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26863 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26892 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26902 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26907 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26916 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26966 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26968 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26984 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26993 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27002 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27020 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27042 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27060 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27069 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27095 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27104 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27114 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27125 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27149 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27171 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27185 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27191 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27197 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27212 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27316 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27323 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27351 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27357 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27366 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27373 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27380 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27382 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27388 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27393 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27398 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27399 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27400 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27409 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27414 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27425 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27432 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27456 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27459 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27476 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27507 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27514 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27517 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27520 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27524 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27535 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27554 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27773 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27791 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27793 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27801 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27804 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27813 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27820 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27827 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27855 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27856 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27860 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27872 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27886 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27948 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27981 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28069 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28082 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28115 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28179 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28181 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28219 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28250 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28272 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28331 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28341 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28351 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28449 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28523 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28572 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28646 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28686 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28692 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28750 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28759 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28787 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28833 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28852 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28858 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28864 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28910 | 1 | — | 0450-conversion.js |
| fuelFrom | 28911 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28914 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28933 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28935 | 5 | — | 0460-statistics-1.js |
| statNum | 28941 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28956 | 5 | — | 0460-statistics-1.js |
| statVal | 28965 | 4 | — | 0460-statistics-1.js |
| statPlain | 28977 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28988 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29000 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29012 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29025 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29032 | 4 | — | 0460-statistics-1.js |
| statMedian | 29042 | 1 | — | 0460-statistics-1.js |
| statSum | 29046 | 5 | — | 0460-statistics-1.js |
| statOne | 29052 | 17 | — | 0460-statistics-1.js |
| allSame | 29072 | 1 | — | 0460-statistics-1.js |
| statLine | 29075 | 17 | — | 0460-statistics-1.js |
| statR2 | 29094 | 10 | — | 0460-statistics-1.js |
| statModels | 29105 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29224 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29237 | 21 | — | 0460-statistics-1.js |
| slipKey | 29286 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29288 | 155 | — | 0460-statistics-1.js |
| importDecode | 29458 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29475 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29496 | 7 | — | 0460-statistics-1.js |
| importParse | 29504 | 33 | — | 0460-statistics-1.js |
| importFailText | 29537 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29548 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29563 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29638 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29662 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29668 | 2 | — | 0460-statistics-1.js |
| noteWord | 29672 | 1 | — | 0460-statistics-1.js |
| noteUses | 29674 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29688 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30362 | 9 | — | 0460-statistics-1.js |
| DISTS | 30372 | 7 | — | 0460-statistics-1.js |
| distCheck | 30381 | 7 | — | 0460-statistics-1.js |
| distPdf | 30389 | 14 | — | 0460-statistics-1.js |
| distMoments | 30424 | 7 | — | 0470-statistics-2.js |
| distRange | 30431 | 8 | — | 0470-statistics-2.js |
| distExpr | 30445 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30549 | 8 | — | 0470-statistics-2.js |
| tickNum | 30557 | 1 | — | 0470-statistics-2.js |
| binStep | 30561 | 10 | — | 0470-statistics-2.js |
| statPoly | 30572 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30593 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30595 | 1 | — | 0470-statistics-2.js |
| statsNow | 30601 | 1 | — | 0470-statistics-2.js |
| statsWith | 30608 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30620 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30643 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30657 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31395 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31782 | 1 | — | 0480-tools-1.js |
| toolMatches | 31783 | 6 | — | 0480-tools-1.js |
| toolTexts | 31794 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31807 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31816 | 4 | — | 0480-tools-1.js |
| toolMoment | 31825 | 1 | — | 0480-tools-1.js |
| toolCopy | 31826 | 1 | — | 0480-tools-1.js |
| toolKeep | 31827 | 1 | — | 0480-tools-1.js |
| toolMemo | 31829 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31830 | 1 | — | 0480-tools-1.js |
| itApi | 31831 | 8 | — | 0480-tools-1.js |
| loadCAD | 31840 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31846 | 4 | — | 0480-tools-1.js |
| cadApi | 31850 | 12 | — | 0480-tools-1.js |
| openCAD | 31862 | 4 | — | 0480-tools-1.js |
| pickCad | 31868 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31893 | 8 | — | 0480-tools-1.js |
| cadArrived | 31901 | 26 | — | 0480-tools-1.js |
| loadAR | 31928 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31931 | 4 | — | 0480-tools-1.js |
| arApi | 31937 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31944 | 3 | — | 0480-tools-1.js |
| loadTech | 31950 | 4 | — | 0480-tools-1.js |
| jsonOf | 31954 | 1 | — | 0480-tools-1.js |
| techApi | 31955 | 23 | — | 0480-tools-1.js |
| openTech | 31978 | 3 | — | 0480-tools-1.js |
| addToolLine | 31983 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31997 | 1 | — | 0480-tools-1.js |
| itKindOf | 32002 | 15 | — | 0480-tools-1.js |
| itWork | 32017 | 4 | — | 0480-tools-1.js |
| itPreview | 32022 | 8 | — | 0480-tools-1.js |
| itCommit | 32031 | 8 | — | 0480-tools-1.js |
| updateItBand | 32042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32058 | 3 | — | 0480-tools-1.js |
| useTool | 32061 | 11 | — | 0480-tools-1.js |
| toolRow | 32072 | 5 | — | 0480-tools-1.js |
| openTools | 32077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32143 | 2 | — | 0480-tools-1.js |
| PV | 32146 | 23 | — | 0480-tools-1.js |
| PHYS | 32171 | 144 | — | 0480-tools-1.js |
| sigDigits | 32316 | 8 | — | 0480-tools-1.js |
| sigRound | 32326 | 13 | — | 0480-tools-1.js |
| unitShow | 32340 | 1 | — | 0480-tools-1.js |
| supNum | 32341 | 1 | — | 0480-tools-1.js |
| unitDim | 32344 | 8 | — | 0480-tools-1.js |
| ownPut | 32354 | 7 | — | 0480-tools-1.js |
| physValue | 32363 | 15 | — | 0480-tools-1.js |
| physParse | 32379 | 6 | — | 0480-tools-1.js |
| physSolve | 32386 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32427 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32624 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32625 | 1 | — | 0480-tools-1.js |
| prRng | 32628 | 5 | — | 0480-tools-1.js |
| prGcd | 32633 | 1 | — | 0480-tools-1.js |
| prQ | 32634 | 1 | — | 0480-tools-1.js |
| prQtext | 32635 | 1 | — | 0480-tools-1.js |
| prPoly | 32638 | 9 | — | 0480-tools-1.js |
| prMake | 32648 | 75 | — | 0480-tools-1.js |
| prSteps | 32724 | 1 | — | 0480-tools-1.js |
| prAsk | 32725 | 6 | — | 0480-tools-1.js |
| prAnswer | 32732 | 8 | — | 0480-tools-1.js |
| prParts | 32741 | 7 | — | 0480-tools-1.js |
| prJudge | 32749 | 23 | — | 0480-tools-1.js |
| prHint | 32773 | 11 | — | 0480-tools-1.js |
| prRedo | 32784 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32785 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32786 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32790 | 2 | — | 0480-tools-1.js |
| prIsIT | 32792 | 1 | — | 0480-tools-1.js |
| prSub | 32793 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32794 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32795 | 76 | — | 0480-tools-1.js |
| prAskIT | 32871 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32897 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32909 | 18 | — | 0480-tools-1.js |
| prHintIT | 32928 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32956 | 32 | — | 0480-tools-1.js |
| itGoName | 33104 | 6 | — | 0490-tools-2.js |
| itGo | 33110 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33115 | 23 | — | 0490-tools-2.js |
| openITIndex | 33138 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33152 | 13 | — | 0490-tools-2.js |
| prPrint | 33165 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33175 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33285 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33369 | 1 | — | 0490-tools-2.js |
| cardOf | 33378 | 1 | — | 0490-tools-2.js |
| levelName | 33379 | 1 | — | 0490-tools-2.js |
| openLearn | 33380 | 30 | — | 0490-tools-2.js |
| cardGraph | 33411 | 34 | — | 0490-tools-2.js |
| cardExample | 33449 | 18 | — | 0490-tools-2.js |
| cardSection | 33467 | 1 | — | 0490-tools-2.js |
| symLearned | 33484 | 1 | — | 0490-tools-2.js |
| symDictInto | 33485 | 26 | — | 0490-tools-2.js |
| symExample | 33515 | 7 | — | 0490-tools-2.js |
| symSlider | 33523 | 25 | — | 0490-tools-2.js |
| openSymCard | 33549 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33576 | 33 | — | 0490-tools-2.js |
| openCard | 33610 | 34 | — | 0490-tools-2.js |
| autoArgs | 33645 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33655 | 27 | — | 0490-tools-2.js |
| keyWhere | 33686 | 8 | — | 0490-tools-2.js |
| howShown | 33694 | 1 | — | 0490-tools-2.js |
| howGo | 33695 | 1 | — | 0490-tools-2.js |
| howRow | 33696 | 9 | — | 0490-tools-2.js |
| cardForLine | 33706 | 24 | — | 0490-tools-2.js |
| cardKeys | 33731 | 1 | — | 0490-tools-2.js |
| cardHow | 33736 | 7 | — | 0490-tools-2.js |
| lsE | 33744 | 1 | — | 0490-tools-2.js |
| lsS | 33745 | 1 | — | 0490-tools-2.js |
| ownText | 33747 | 1 | — | 0490-tools-2.js |
| lessonFill | 33758 | 10 | — | 0490-tools-2.js |
| prHow | 33770 | 1 | — | 0490-tools-2.js |
| unitSheet | 33773 | 10 | — | 0490-tools-2.js |
| newestLine | 33786 | 1 | — | 0490-tools-2.js |
| openToolId | 33787 | 1 | — | 0490-tools-2.js |
| open3dTry | 33788 | 7 | — | 0490-tools-2.js |
| needLine | 33795 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33796 | 36 | — | 0490-tools-2.js |
| openAppCard | 33832 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33851 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33856 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33864 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33876 | 8 | — | 0500-lists.js |
| openLists | 33884 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33894 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33961 | 2 | — | 0510-result-actions.js |
| copyActs | 33963 | 1 | — | 0510-result-actions.js |
| valueSheet | 33964 | 6 | — | 0510-result-actions.js |
| resultSheet | 33978 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33991 | 7 | — | 0510-result-actions.js |
| keepResult | 34005 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34178 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34383 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34420 | 11 | — | 0520-settings.js |
| fitBar | 34437 | 8 | — | 0520-settings.js |
| fitEntry | 34455 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34471 | 10 | — | 0520-settings.js |
| precisionSheet | 34482 | 14 | — | 0520-settings.js |
| cycle | 34496 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34522 | 5 | — | 0530-about.js |
| shareApp | 34528 | 6 | — | 0530-about.js |
| sendFeedback | 34536 | 9 | — | 0530-about.js |
| openAbout | 34545 | 51 | — | 0530-about.js |
| loadLicenses | 34597 | 10 | — | 0530-about.js |
| openLicenses | 34607 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34637 | 1 | — | 0540-pro.js |
| proPrompt | 34643 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34680 | 5 | — | 0540-pro.js |
| openTerms | 34688 | 1 | — | 0540-pro.js |
| cautionLine | 34694 | 4 | — | 0540-pro.js |
| joinSentences | 34699 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34704 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34716 | 1 | — | 0540-pro.js |
| PRO_LINE | 34718 | 24 | — | 0540-pro.js |
| PRO_INFO | 34743 | 32 | — | 0540-pro.js |
| proFeatures | 34779 | 7 | — | 0540-pro.js |
| proIco | 34809 | 6 | — | 0540-pro.js |
| freeFeatures | 34816 | 6 | — | 0540-pro.js |
| openPro | 34822 | 7 | — | 0540-pro.js |
| proStrip | 34833 | 18 | — | 0540-pro.js |
| fillPro | 34851 | 78 | — | 0540-pro.js |
| buyPro | 34929 | 4 | — | 0540-pro.js |
| restorePro | 34933 | 5 | — | 0540-pro.js |
| proChanged | 34939 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34955 | 30 | — | 0550-export.js |
| plainNumber | 34990 | 4 | — | 0550-export.js |
| clearHistImport | 35002 | 4 | histImport | 0550-export.js |
| importHistory | 35006 | 6 | histImport | 0550-export.js |
| csvContext | 35027 | 6 | — | 0550-export.js |
| readContext | 35033 | 13 | — | 0550-export.js |
| mapSnapshot | 35046 | 1 | — | 0550-export.js |
| fitFormOk | 35051 | 1 | — | 0550-export.js |
| histArith | 35052 | 1 | — | 0550-export.js |
| histValueOk | 35053 | 1 | — | 0550-export.js |
| saysExact | 35056 | 1 | — | 0550-export.js |
| keptValueOk | 35057 | 1 | — | 0550-export.js |
| histDec | 35065 | 1 | — | 0550-export.js |
| histKindCell | 35073 | 1 | — | 0550-export.js |
| histValueCell | 35080 | 1 | — | 0550-export.js |
| histSolFits | 35083 | 9 | — | 0550-export.js |
| histValueFits | 35095 | 21 | — | 0550-export.js |
| histToolFromFile | 35120 | 15 | — | 0550-export.js |
| exprForm | 35139 | 1 | — | 0550-export.js |
| histKeyExpr | 35140 | 1 | — | 0550-export.js |
| histFromComma | 35142 | 7 | — | 0550-export.js |
| histFromFile | 35153 | 6 | — | 0550-export.js |
| histExprFromFile | 35162 | 4 | — | 0550-export.js |
| histMinute | 35168 | 1 | — | 0550-export.js |
| histFileSame | 35181 | 23 | — | 0550-export.js |
| histAnswerKey | 35207 | 6 | — | 0550-export.js |
| histSameLine | 35216 | 2 | — | 0550-export.js |
| renumberRead | 35222 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35237 | 6 | — | 0550-export.js |
| parseHistoryFile | 35244 | 91 | — | 0550-export.js |
| histCsvKey | 35360 | 1 | — | 0550-export.js |
| readHistoryFile | 35369 | 85 | histPinned | 0550-export.js |
| historyFileText | 35458 | 1 | — | 0550-export.js |
| exportHistory | 35461 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35492 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35497 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35505 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35515 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35521 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35530 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35548 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35578 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35601 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35608 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35643 | 7 | — | 0570-back-pause.js |
| resetKeys | 35654 | 5 | — | 0570-back-pause.js |
| resetSheet | 35659 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35684 | 12 | — | 0570-back-pause.js |
| undoReady | 35698 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35702 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35704 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35707 | 7 | — | 0570-back-pause.js |
| resetAll | 35714 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35744 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35753 | 23 | — | 0570-back-pause.js |
| defsOf | 35776 | 1 | — | 0570-back-pause.js |
| namesGone | 35778 | 10 | — | 0570-back-pause.js |
| putBackLater | 35791 | 7 | — | 0570-back-pause.js |
| lostSheet | 35800 | 10 | — | 0570-back-pause.js |
| resetUndo | 35810 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35871 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35880 | 4 | — | 0570-back-pause.js |
| plainObj | 35884 | 1 | — | 0570-back-pause.js |
| keptInner | 35886 | 1 | — | 0570-back-pause.js |
| nameOk | 35888 | 1 | — | 0570-back-pause.js |
| textOk | 35889 | 1 | — | 0570-back-pause.js |
| defVarOk | 35890 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35891 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35894 | 2 | — | 0570-back-pause.js |
| backupValue | 35897 | 57 | — | 0570-back-pause.js |
| backupCheck | 35957 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36006 | 4 | — | 0570-back-pause.js |
| utf8Size | 36031 | 10 | — | 0570-back-pause.js |
| megabytes | 36041 | 1 | — | 0570-back-pause.js |
| groupedInt | 36042 | 1 | — | 0570-back-pause.js |
| backupOver | 36044 | 35 | — | 0570-back-pause.js |
| backupData | 36080 | 24 | — | 0570-back-pause.js |
| backupExport | 36104 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36141 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36155 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36173 | 13 | — | 0570-back-pause.js |
| backupArrived | 36187 | 7 | — | 0570-back-pause.js |
| backupSheet | 36195 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36225 | 1 | — | 0570-back-pause.js |
| defineEach | 36227 | 12 | — | 0570-back-pause.js |
| backupApply | 36239 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36290 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36291 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36324 | 3 | — | 0580-boot.js |
| activeSkin | 36327 | 1 | — | 0580-boot.js |
| skinFace | 36329 | 6 | — | 0580-boot.js |
| openSettingAt | 36336 | 8 | — | 0580-boot.js |
| openThemes | 36345 | 5 | — | 0580-boot.js |
| closeSkinTip | 36355 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36356 | 21 | skinTip | 0580-boot.js |
| tellBars | 36380 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36390 | 7 | — | 0580-boot.js |
| addKeyHint | 36398 | 4 | — | 0580-boot.js |
| syncKeyHints | 36402 | 6 | — | 0580-boot.js |
| fitKeyHints | 36410 | 13 | — | 0580-boot.js |
| applyTheme | 36424 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36455 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36479 | 20 | — | 0580-boot.js |
| chooseLanguage | 36502 | 5 | — | 0580-boot.js |
| langAutoLabel | 36508 | 5 | — | 0580-boot.js |
| langAutoNote | 36513 | 1 | — | 0580-boot.js |
| setLanguage | 36514 | 25 | — | 0580-boot.js |
| boot | 36563 | 28 | — | 0580-boot.js |
| startupMark | 36596 | 8 | — | 0580-boot.js |
| startEngine | 36604 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
