# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,667、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22768 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30659 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29690 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24155 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5040 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22512 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25591 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27557 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13391 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34175 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16322 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24807 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21598 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32420 | 193 | tools | 0480-tools-1.js |
| openWhole | 8777 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18916 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31397 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20591 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19682 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16545 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21390 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29290 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11129 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32173 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17108 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25944 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16067 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4516 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15819 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14094 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11292 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1727 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2719 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27791 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1593 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10507 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1734 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2224 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2460 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26114 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7906 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2684 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26242 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29563 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1731 | 47 | 2 | keepLine, releaseKept |
| histSel | 1709 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1736 | 7 | 2 | liveCell, liveCellOff |
| page | 2018 | 7 | 2 | setPage, settingsChanged |
| sugData | 12212 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1711 | 5 | 2 | memAdd, memOp |
| backupTip | 36295 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1709 | 4 | 2 | closeNews, showNews |
| fromBand | 1737 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5006 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5006 | 3 | 2 | commit, commitWork |
| skinTip | 36360 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1709 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1736 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1807 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1735 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5006 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11669 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12212 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35007 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3293 | 11 | 1 | startEngine |
| ansNos | 1610 | 9 | 1 | setAnsNos |
| PRO | 1159 | 6 | 1 | proChanged |
| keysFolded | 2268 | 6 | 1 | foldKeys |
| dualKeys | 2224 | 5 | 1 | applyDualKeys |
| histTouching | 1750 | 4 | 1 | histTouchEnd |
| rpnKeys | 2177 | 4 | 1 | buildKeypad |
| digitsSeen | 26995 | 4 | 1 | digitsMark |
| histReveal | 1740 | 3 | 1 | revealHistLine |
| pinch | 1867 | 3 | 1 | bindPinch |
| engineName | 34520 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1735 | 2 | 1 | showPreview |
| progEl | 2396 | 2 | 1 | progBand |
| previewTimer | 3293 | 2 | 1 | exprChanged |
| busyTimer | 5006 | 2 | 1 | commitWork |
| flashTimer | 5323 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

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
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 9 | — | 0050-number-format.js |
| mathSource | 1020 | 13 | — | 0050-number-format.js |
| commaMath | 1034 | 17 | — | 0050-number-format.js |
| decSign | 1052 | 1 | — | 0050-number-format.js |
| digitSpaces | 1064 | 25 | — | 0050-number-format.js |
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
| lossFound | 7531 | 18 | — | 0120-giac-3.js |
| settleLoss | 7551 | 34 | — | 0120-giac-3.js |
| lossPreview | 7587 | 6 | — | 0120-giac-3.js |
| decParts | 7595 | 1 | — | 0120-giac-3.js |
| sigDigits | 7597 | 1 | — | 0120-giac-3.js |
| roundSig | 7599 | 1 | — | 0120-giac-3.js |
| decAgree | 7601 | 1 | — | 0120-giac-3.js |
| curPrecision | 7603 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7607 | 1 | — | 0120-giac-3.js |
| ansBack | 7623 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7641 | 1 | — | 0120-giac-3.js |
| bigGet | 7647 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7650 | 1 | — | 0120-giac-3.js |
| bigTried | 7651 | 1 | — | 0120-giac-3.js |
| hpGet | 7652 | 1 | — | 0120-giac-3.js |
| selUnc | 7656 | 5 | — | 0120-giac-3.js |
| lineUsable | 7662 | 1 | — | 0120-giac-3.js |
| refApprox | 7664 | 6 | — | 0120-giac-3.js |
| refineRefs | 7674 | 36 | — | 0120-giac-3.js |
| askExact | 7716 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7724 | 10 | — | 0120-giac-3.js |
| knowSure | 7736 | 26 | — | 0120-giac-3.js |
| sureRefs | 7763 | 1 | — | 0120-giac-3.js |
| lineAgain | 7769 | 1 | — | 0120-giac-3.js |
| ungrouped | 7770 | 1 | — | 0120-giac-3.js |
| bigExact | 7771 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7812 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7824 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7830 | 4 | — | 0120-giac-3.js |
| insertResult | 7835 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7873 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7882 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7884 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7890 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7891 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7899 | 1 | — | 0120-giac-3.js |
| renderHistory | 7907 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7946 | 4 | — | 0120-giac-3.js |
| drawOlder | 7950 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7965 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7969 | 12 | — | 0120-giac-3.js |
| historyItem | 7982 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8045 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8071 | 16 | — | 0120-giac-3.js |
| oneItems | 8093 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8094 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8095 | 11 | — | 0120-giac-3.js |
| oneLines | 8106 | 14 | — | 0120-giac-3.js |
| edgeFade | 8122 | 6 | — | 0120-giac-3.js |
| fadeSel | 8132 | 1 | — | 0120-giac-3.js |
| fadesIn | 8133 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8146 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8155 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8181 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8232 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8233 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8241 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8275 | 93 | — | 0120-giac-3.js |
| functionOfX | 8371 | 8 | — | 0120-giac-3.js |
| outerParens | 8380 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8399 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8458 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8468 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8478 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8491 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8495 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8507 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8509 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8522 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8525 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8545 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8551 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8552 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8559 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8589 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8590 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8594 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8612 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8730 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8777 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8963 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9025 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9057 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9078 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10192 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10206 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10209 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10215 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10216 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10233 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10237 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10238 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10250 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10260 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10322 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10362 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10491 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10533 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10540 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10541 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10553 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10554 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10555 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10556 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10562 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10588 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10596 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10662 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10704 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10713 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10722 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10731 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10741 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10755 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10771 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10776 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10788 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10789 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10791 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10794 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10800 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10813 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10814 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10816 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10823 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10841 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10852 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10857 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10871 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10887 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10902 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10903 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10952 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10954 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10997 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11015 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11023 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11044 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11045 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11058 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11074 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11108 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11124 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11129 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11284 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11293 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11311 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11320 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11341 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11347 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11368 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11374 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11384 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11399 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11431 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11436 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11475 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11504 | 17 | — | 0150-a-line-of-the.js |
| panel | 11523 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11568 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11641 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11649 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11670 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11675 | 14 | — | 0160-examples.js |
| runStarter | 11689 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11699 | 1 | — | 0160-examples.js |
| useExample | 11841 | 5 | — | 0160-examples.js |
| openExamples | 11846 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11880 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11915 | 7 | — | 0170-catalogs.js |
| catName | 11959 | 1 | — | 0170-catalogs.js |
| openCatalog | 12078 | 73 | — | 0170-catalogs.js |
| catalogRow | 12151 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12185 | 11 | — | 0170-catalogs.js |
| useItem | 12196 | 5 | — | 0170-catalogs.js |
| unitText | 12238 | 5 | — | 0170-catalogs.js |
| loadSugData | 12243 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12250 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12278 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12294 | 15 | — | 0170-catalogs.js |
| unitsIn | 12311 | 14 | — | 0170-catalogs.js |
| unitNote | 12325 | 1 | — | 0170-catalogs.js |
| conversionChips | 12360 | 13 | — | 0170-catalogs.js |
| nameChips | 12375 | 40 | — | 0170-catalogs.js |
| unitCategory | 12416 | 4 | — | 0170-catalogs.js |
| showSuggest | 12420 | 11 | — | 0170-catalogs.js |
| applySuggest | 12432 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12453 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12495 | 62 | — | 0170-catalogs.js |
| argContext | 12562 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12580 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12616 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12644 | 1 | — | 0180-plot.js |
| topParts | 12646 | 12 | — | 0180-plot.js |
| topEquals | 12659 | 9 | — | 0180-plot.js |
| polarText | 12669 | 1 | — | 0180-plot.js |
| lineItems | 12671 | 28 | — | 0180-plot.js |
| equal2dKey | 12703 | 1 | — | 0180-plot.js |
| equal2dFor | 12704 | 9 | — | 0180-plot.js |
| plotItems | 12713 | 7 | — | 0180-plot.js |
| itemDefines | 12723 | 1 | — | 0180-plot.js |
| boxKind | 12738 | 1 | — | 0180-plot.js |
| tRange | 12740 | 1 | — | 0180-plot.js |
| sampleCurve | 12742 | 27 | — | 0180-plot.js |
| marchCells | 12771 | 48 | — | 0180-plot.js |
| gridAxis | 12819 | 1 | — | 0180-plot.js |
| computeImplicit | 12821 | 50 | — | 0180-plot.js |
| implicitWindow | 12872 | 8 | — | 0180-plot.js |
| shownExpr | 12883 | 1 | — | 0180-plot.js |
| setItems | 12884 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12924 | 1 | — | 0190-sliders.js |
| sliderLetters | 12926 | 10 | — | 0190-sliders.js |
| withSliders | 12937 | 8 | — | 0190-sliders.js |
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
| buildRevolution | 16067 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16211 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16243 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16256 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16272 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16273 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16275 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16287 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16300 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16307 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16311 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16322 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16528 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16545 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16710 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16728 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16731 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16755 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16775 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16782 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16807 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16820 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16886 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16999 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17034 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17047 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17077 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17099 | 1 | — | 0260-volume.js |
| shapeTo3d | 17101 | 7 | — | 0260-volume.js |
| buildVolume3d | 17108 | 143 | — | 0260-volume.js |
| volumeAuto | 17253 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17265 | 6 | — | 0260-volume.js |
| drawSphere | 17273 | 26 | — | 0260-volume.js |
| clearVolume | 17300 | 8 | — | 0260-volume.js |
| setVolumeShade | 17310 | 15 | — | 0260-volume.js |
| solidNow | 17333 | 7 | — | 0260-volume.js |
| showSolidValues | 17340 | 17 | — | 0260-volume.js |
| solidRefresh | 17358 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17363 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17370 | 30 | — | 0260-volume.js |
| volumeSetup | 17401 | 10 | — | 0260-volume.js |
| realRegion | 17421 | 10 | — | 0260-volume.js |
| findRealRegion | 17431 | 58 | — | 0260-volume.js |
| signChanges | 17490 | 9 | — | 0260-volume.js |
| polar | 17499 | 1 | — | 0260-volume.js |
| regionExpr | 17502 | 6 | — | 0260-volume.js |
| regionNumeric | 17510 | 10 | — | 0260-volume.js |
| regionDigits | 17521 | 1 | — | 0260-volume.js |
| regionExact | 17527 | 1 | — | 0260-volume.js |
| regionIntegral | 17530 | 9 | — | 0260-volume.js |
| aboutValue | 17540 | 1 | — | 0260-volume.js |
| computeVolume | 17543 | 32 | — | 0260-volume.js |
| encOffer | 17578 | 9 | — | 0260-volume.js |
| computeSurface | 17589 | 64 | — | 0260-volume.js |
| encD | 17676 | 1 | — | 0260-volume.js |
| encGrid | 17678 | 5 | — | 0260-volume.js |
| encParts | 17684 | 22 | — | 0260-volume.js |
| encEdge | 17708 | 14 | — | 0260-volume.js |
| nearSimples | 17723 | 12 | — | 0260-volume.js |
| nearSimple | 17735 | 1 | — | 0260-volume.js |
| shiftSq | 17737 | 1 | — | 0260-volume.js |
| encValues | 17739 | 1 | — | 0260-volume.js |
| encRound | 17741 | 39 | — | 0260-volume.js |
| encRect | 17782 | 33 | — | 0260-volume.js |
| encSum | 17817 | 28 | — | 0260-volume.js |
| encNumeric | 17847 | 6 | — | 0260-volume.js |
| encText | 17854 | 12 | — | 0260-volume.js |
| encExpr | 17868 | 13 | — | 0260-volume.js |
| encIntegral | 17883 | 20 | — | 0260-volume.js |
| encRegion | 17906 | 34 | — | 0260-volume.js |
| computeEnclosed | 17941 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18031 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18032 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18045 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18057 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18078 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18080 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18180 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18253 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18270 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18270 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18272 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18279 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18294 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18302 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18308 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18342 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18352 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18364 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18448 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18454 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18463 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18535 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18537 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18546 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18571 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18602 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18668 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18688 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18701 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18712 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18713 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18769 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18770 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18776 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18800 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18809 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18840 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18847 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18850 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18857 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18875 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18879 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18903 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18910 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18915 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18916 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19100 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19113 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19163 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19171 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19187 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19221 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19239 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19240 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19247 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19253 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19265 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19270 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19285 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19304 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19325 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19375 | 10 | — | 0290-3d-plot-1.js |
| labText | 19386 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19389 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19390 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19401 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19416 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19421 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19440 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19455 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19484 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19486 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19488 | 1 | — | 0290-3d-plot-1.js |
| digits | 19490 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19500 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19504 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19511 | 29 | — | 0290-3d-plot-1.js |
| digText | 19541 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19550 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19552 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19554 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19558 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19570 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19650 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19659 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19675 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19682 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19855 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19882 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19911 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19932 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19944 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19957 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19970 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20028 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20031 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20060 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20138 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20169 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20210 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20255 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20262 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20268 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20277 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20282 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20288 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20289 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20290 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20294 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20295 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20296 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20304 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20356 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20380 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20437 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20467 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20498 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20522 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20529 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20584 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20591 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20802 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20821 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20864 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20867 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20868 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20870 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20874 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20880 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20995 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21044 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21064 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21199 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21212 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21269 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21390 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21555 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21598 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21798 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21819 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21821 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21832 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21851 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21882 | 1 | — | 0310-3d-plot-3.js |
| pp | 21884 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21887 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21894 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21904 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21911 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21949 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21989 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21997 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22004 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22034 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22036 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22043 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22060 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22074 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22149 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22264 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22334 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22363 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22416 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22441 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22500 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22512 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22764 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22768 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23551 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23564 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23585 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23616 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23839 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23855 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23861 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23873 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23919 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23933 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23953 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23976 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24000 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24021 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24036 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24056 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24082 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24092 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24116 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24129 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24155 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24692 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24698 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24700 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24719 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24777 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24781 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24787 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24795 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24807 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25011 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25019 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25045 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25052 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25064 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25073 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25093 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25116 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25122 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25126 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25145 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25183 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25227 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25261 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25263 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25264 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25272 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25284 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25297 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25309 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25320 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25339 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25352 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25374 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25381 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25393 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25398 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25443 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25471 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25486 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25523 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25591 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25811 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25836 | 14 | — | 0380-user-definitions.js |
| noteNames | 25851 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25870 | 8 | — | 0380-user-definitions.js |
| noArgument | 25879 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25880 | 27 | — | 0380-user-definitions.js |
| renameDef | 25911 | 9 | — | 0380-user-definitions.js |
| defsNow | 25921 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25927 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25943 | 1 | — | 0380-user-definitions.js |
| openDefs | 25944 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26088 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26096 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26115 | 9 | — | 0390-exchange-rates.js |
| openRates | 26124 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26158 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26168 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26169 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26178 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26189 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26199 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26243 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26264 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26276 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26289 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26302 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26303 | 28 | — | 0400-history-search-selection.js |
| selKey | 26336 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26337 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26361 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26386 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26394 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26423 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26431 | 12 | — | 0400-history-search-selection.js |
| selMore | 26443 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26516 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26521 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26533 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26534 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26550 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26559 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26584 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26609 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26623 | 7 | — | 0410-memory-keys.js |
| showMemory | 26630 | 9 | — | 0410-memory-keys.js |
| memOp | 26645 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26662 | 3 | — | 0410-memory-keys.js |
| memAdd | 26667 | 23 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26729 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26734 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26751 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26761 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26767 | 5 | — | 0420-what-is-new.js |
| closeNews | 26774 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26775 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26826 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26849 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26850 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26853 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26866 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26895 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26905 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26910 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26919 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26969 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26971 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26987 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26996 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27005 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27023 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27045 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27063 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27072 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27092 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27098 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27107 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27117 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27128 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27152 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27173 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27174 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27188 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27194 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27200 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27215 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27319 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27326 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27354 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27360 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27369 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27376 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27383 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27385 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27391 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27396 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27401 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27402 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27403 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27412 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27417 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27428 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27435 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27459 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27462 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27479 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27510 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27517 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27520 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27523 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27527 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27538 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27557 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27776 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27794 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27796 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27804 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27807 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27816 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27823 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27830 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27858 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27859 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27863 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27875 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27889 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27951 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27984 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28072 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28085 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28118 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28182 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28184 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28222 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28253 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28275 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28334 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28344 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28354 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28452 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28526 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28575 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28649 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28689 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28695 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28753 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28762 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28790 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28836 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28851 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28855 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28861 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28867 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28913 | 1 | — | 0450-conversion.js |
| fuelFrom | 28914 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28917 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28936 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28938 | 5 | — | 0460-statistics-1.js |
| statNum | 28944 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28959 | 5 | — | 0460-statistics-1.js |
| statVal | 28968 | 4 | — | 0460-statistics-1.js |
| statPlain | 28980 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28991 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29003 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29015 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29028 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29035 | 4 | — | 0460-statistics-1.js |
| statMedian | 29045 | 1 | — | 0460-statistics-1.js |
| statSum | 29049 | 5 | — | 0460-statistics-1.js |
| statOne | 29055 | 17 | — | 0460-statistics-1.js |
| allSame | 29075 | 1 | — | 0460-statistics-1.js |
| statLine | 29078 | 17 | — | 0460-statistics-1.js |
| statR2 | 29097 | 10 | — | 0460-statistics-1.js |
| statModels | 29108 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29227 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29240 | 20 | — | 0460-statistics-1.js |
| slipKey | 29288 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29290 | 155 | — | 0460-statistics-1.js |
| importDecode | 29460 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29477 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29498 | 7 | — | 0460-statistics-1.js |
| importParse | 29506 | 33 | — | 0460-statistics-1.js |
| importFailText | 29539 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29550 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29565 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29640 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29664 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29670 | 2 | — | 0460-statistics-1.js |
| noteWord | 29674 | 1 | — | 0460-statistics-1.js |
| noteUses | 29676 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29690 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30364 | 9 | — | 0460-statistics-1.js |
| DISTS | 30374 | 7 | — | 0460-statistics-1.js |
| distCheck | 30383 | 7 | — | 0460-statistics-1.js |
| distPdf | 30391 | 14 | — | 0460-statistics-1.js |
| distMoments | 30426 | 7 | — | 0470-statistics-2.js |
| distRange | 30433 | 8 | — | 0470-statistics-2.js |
| distExpr | 30447 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30464 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30507 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30535 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30551 | 8 | — | 0470-statistics-2.js |
| tickNum | 30559 | 1 | — | 0470-statistics-2.js |
| binStep | 30563 | 10 | — | 0470-statistics-2.js |
| statPoly | 30574 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30595 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30597 | 1 | — | 0470-statistics-2.js |
| statsNow | 30603 | 1 | — | 0470-statistics-2.js |
| statsWith | 30610 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30622 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30645 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30659 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31397 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31784 | 1 | — | 0480-tools-1.js |
| toolMatches | 31785 | 6 | — | 0480-tools-1.js |
| toolTexts | 31796 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31809 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31818 | 4 | — | 0480-tools-1.js |
| toolMoment | 31827 | 1 | — | 0480-tools-1.js |
| toolCopy | 31828 | 1 | — | 0480-tools-1.js |
| toolKeep | 31829 | 1 | — | 0480-tools-1.js |
| toolMemo | 31831 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31832 | 1 | — | 0480-tools-1.js |
| itApi | 31833 | 8 | — | 0480-tools-1.js |
| loadCAD | 31842 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31848 | 4 | — | 0480-tools-1.js |
| cadApi | 31852 | 12 | — | 0480-tools-1.js |
| openCAD | 31864 | 4 | — | 0480-tools-1.js |
| pickCad | 31870 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31895 | 8 | — | 0480-tools-1.js |
| cadArrived | 31903 | 26 | — | 0480-tools-1.js |
| loadAR | 31930 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31933 | 4 | — | 0480-tools-1.js |
| arApi | 31939 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31946 | 3 | — | 0480-tools-1.js |
| loadTech | 31952 | 4 | — | 0480-tools-1.js |
| jsonOf | 31956 | 1 | — | 0480-tools-1.js |
| techApi | 31957 | 23 | — | 0480-tools-1.js |
| openTech | 31980 | 3 | — | 0480-tools-1.js |
| addToolLine | 31985 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31999 | 1 | — | 0480-tools-1.js |
| itKindOf | 32004 | 15 | — | 0480-tools-1.js |
| itWork | 32019 | 4 | — | 0480-tools-1.js |
| itPreview | 32024 | 8 | — | 0480-tools-1.js |
| itCommit | 32033 | 8 | — | 0480-tools-1.js |
| updateItBand | 32044 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32060 | 3 | — | 0480-tools-1.js |
| useTool | 32063 | 11 | — | 0480-tools-1.js |
| toolRow | 32074 | 5 | — | 0480-tools-1.js |
| openTools | 32079 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32145 | 2 | — | 0480-tools-1.js |
| PV | 32148 | 23 | — | 0480-tools-1.js |
| PHYS | 32173 | 144 | — | 0480-tools-1.js |
| sigDigits | 32318 | 8 | — | 0480-tools-1.js |
| sigRound | 32328 | 13 | — | 0480-tools-1.js |
| unitShow | 32342 | 1 | — | 0480-tools-1.js |
| supNum | 32343 | 1 | — | 0480-tools-1.js |
| unitDim | 32346 | 8 | — | 0480-tools-1.js |
| physValue | 32356 | 15 | — | 0480-tools-1.js |
| physParse | 32372 | 6 | — | 0480-tools-1.js |
| physSolve | 32379 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32420 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32621 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32622 | 1 | — | 0480-tools-1.js |
| prRng | 32625 | 5 | — | 0480-tools-1.js |
| prGcd | 32630 | 1 | — | 0480-tools-1.js |
| prQ | 32631 | 1 | — | 0480-tools-1.js |
| prQtext | 32632 | 1 | — | 0480-tools-1.js |
| prPoly | 32635 | 9 | — | 0480-tools-1.js |
| prMake | 32645 | 75 | — | 0480-tools-1.js |
| prSteps | 32721 | 1 | — | 0480-tools-1.js |
| prAsk | 32722 | 6 | — | 0480-tools-1.js |
| prAnswer | 32729 | 8 | — | 0480-tools-1.js |
| prParts | 32738 | 7 | — | 0480-tools-1.js |
| prJudge | 32746 | 23 | — | 0480-tools-1.js |
| prHint | 32770 | 11 | — | 0480-tools-1.js |
| prRedo | 32781 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32782 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32783 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32787 | 2 | — | 0480-tools-1.js |
| prIsIT | 32789 | 1 | — | 0480-tools-1.js |
| prSub | 32790 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32791 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32792 | 76 | — | 0480-tools-1.js |
| prAskIT | 32868 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32894 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32906 | 18 | — | 0480-tools-1.js |
| prHintIT | 32925 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32953 | 32 | — | 0480-tools-1.js |
| itGoName | 33101 | 6 | — | 0490-tools-2.js |
| itGo | 33107 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33112 | 23 | — | 0490-tools-2.js |
| openITIndex | 33135 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33149 | 13 | — | 0490-tools-2.js |
| prPrint | 33162 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33172 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33282 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33366 | 1 | — | 0490-tools-2.js |
| cardOf | 33375 | 1 | — | 0490-tools-2.js |
| levelName | 33376 | 1 | — | 0490-tools-2.js |
| openLearn | 33377 | 30 | — | 0490-tools-2.js |
| cardGraph | 33408 | 34 | — | 0490-tools-2.js |
| cardExample | 33446 | 18 | — | 0490-tools-2.js |
| cardSection | 33464 | 1 | — | 0490-tools-2.js |
| symLearned | 33481 | 1 | — | 0490-tools-2.js |
| symDictInto | 33482 | 26 | — | 0490-tools-2.js |
| symExample | 33512 | 7 | — | 0490-tools-2.js |
| symSlider | 33520 | 25 | — | 0490-tools-2.js |
| openSymCard | 33546 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33573 | 33 | — | 0490-tools-2.js |
| openCard | 33607 | 34 | — | 0490-tools-2.js |
| autoArgs | 33642 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33652 | 27 | — | 0490-tools-2.js |
| keyWhere | 33683 | 8 | — | 0490-tools-2.js |
| howShown | 33691 | 1 | — | 0490-tools-2.js |
| howGo | 33692 | 1 | — | 0490-tools-2.js |
| howRow | 33693 | 9 | — | 0490-tools-2.js |
| cardForLine | 33703 | 24 | — | 0490-tools-2.js |
| cardKeys | 33728 | 1 | — | 0490-tools-2.js |
| cardHow | 33733 | 7 | — | 0490-tools-2.js |
| lsE | 33741 | 1 | — | 0490-tools-2.js |
| lsS | 33742 | 1 | — | 0490-tools-2.js |
| ownText | 33744 | 1 | — | 0490-tools-2.js |
| lessonFill | 33755 | 10 | — | 0490-tools-2.js |
| prHow | 33767 | 1 | — | 0490-tools-2.js |
| unitSheet | 33770 | 10 | — | 0490-tools-2.js |
| newestLine | 33783 | 1 | — | 0490-tools-2.js |
| openToolId | 33784 | 1 | — | 0490-tools-2.js |
| open3dTry | 33785 | 7 | — | 0490-tools-2.js |
| needLine | 33792 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33793 | 36 | — | 0490-tools-2.js |
| openAppCard | 33829 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33848 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33853 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33861 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33873 | 8 | — | 0500-lists.js |
| openLists | 33881 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33891 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33958 | 2 | — | 0510-result-actions.js |
| copyActs | 33960 | 1 | — | 0510-result-actions.js |
| valueSheet | 33961 | 6 | — | 0510-result-actions.js |
| resultSheet | 33975 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33988 | 7 | — | 0510-result-actions.js |
| keepResult | 34002 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34175 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34380 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34417 | 11 | — | 0520-settings.js |
| fitBar | 34434 | 8 | — | 0520-settings.js |
| fitEntry | 34456 | 12 | — | 0520-settings.js |
| fieldInSight | 34469 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34479 | 10 | — | 0520-settings.js |
| precisionSheet | 34490 | 14 | — | 0520-settings.js |
| cycle | 34504 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34530 | 5 | — | 0530-about.js |
| shareApp | 34536 | 6 | — | 0530-about.js |
| sendFeedback | 34544 | 9 | — | 0530-about.js |
| openAbout | 34553 | 51 | — | 0530-about.js |
| loadLicenses | 34605 | 10 | — | 0530-about.js |
| openLicenses | 34615 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34645 | 1 | — | 0540-pro.js |
| proPrompt | 34651 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34688 | 5 | — | 0540-pro.js |
| openTerms | 34696 | 1 | — | 0540-pro.js |
| cautionLine | 34702 | 4 | — | 0540-pro.js |
| joinSentences | 34707 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34712 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34724 | 1 | — | 0540-pro.js |
| PRO_LINE | 34726 | 24 | — | 0540-pro.js |
| PRO_INFO | 34751 | 32 | — | 0540-pro.js |
| proFeatures | 34787 | 7 | — | 0540-pro.js |
| proIco | 34817 | 6 | — | 0540-pro.js |
| freeFeatures | 34824 | 6 | — | 0540-pro.js |
| openPro | 34830 | 7 | — | 0540-pro.js |
| proStrip | 34841 | 18 | — | 0540-pro.js |
| fillPro | 34859 | 78 | — | 0540-pro.js |
| buyPro | 34937 | 4 | — | 0540-pro.js |
| restorePro | 34941 | 5 | — | 0540-pro.js |
| proChanged | 34947 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34963 | 30 | — | 0550-export.js |
| plainNumber | 34998 | 4 | — | 0550-export.js |
| clearHistImport | 35010 | 4 | histImport | 0550-export.js |
| importHistory | 35014 | 6 | histImport | 0550-export.js |
| csvContext | 35035 | 6 | — | 0550-export.js |
| readContext | 35041 | 13 | — | 0550-export.js |
| mapSnapshot | 35054 | 1 | — | 0550-export.js |
| fitFormOk | 35059 | 1 | — | 0550-export.js |
| histArith | 35060 | 1 | — | 0550-export.js |
| histValueOk | 35061 | 1 | — | 0550-export.js |
| saysExact | 35064 | 1 | — | 0550-export.js |
| keptValueOk | 35065 | 1 | — | 0550-export.js |
| histDec | 35073 | 1 | — | 0550-export.js |
| histKindCell | 35081 | 1 | — | 0550-export.js |
| histValueCell | 35088 | 1 | — | 0550-export.js |
| histSolFits | 35091 | 9 | — | 0550-export.js |
| histValueFits | 35103 | 21 | — | 0550-export.js |
| histToolFromFile | 35128 | 15 | — | 0550-export.js |
| withZeros | 35145 | 1 | — | 0550-export.js |
| histKeyExpr | 35146 | 1 | — | 0550-export.js |
| histFromComma | 35148 | 7 | — | 0550-export.js |
| histFromFile | 35159 | 6 | — | 0550-export.js |
| histExprFromFile | 35168 | 4 | — | 0550-export.js |
| histMinute | 35174 | 1 | — | 0550-export.js |
| histFileSame | 35187 | 23 | — | 0550-export.js |
| histAnswerKey | 35213 | 6 | — | 0550-export.js |
| histSameLine | 35222 | 2 | — | 0550-export.js |
| renumberRead | 35228 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35243 | 6 | — | 0550-export.js |
| parseHistoryFile | 35250 | 91 | — | 0550-export.js |
| histCsvKey | 35366 | 1 | — | 0550-export.js |
| readHistoryFile | 35375 | 85 | histPinned | 0550-export.js |
| historyFileText | 35464 | 1 | — | 0550-export.js |
| exportHistory | 35467 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35498 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35503 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35511 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35521 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35527 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35536 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35554 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35584 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35607 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35614 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35649 | 7 | — | 0570-back-pause.js |
| resetKeys | 35660 | 5 | — | 0570-back-pause.js |
| resetSheet | 35665 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35690 | 12 | — | 0570-back-pause.js |
| undoReady | 35704 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35708 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35710 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35713 | 7 | — | 0570-back-pause.js |
| resetAll | 35720 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35750 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35759 | 23 | — | 0570-back-pause.js |
| defsOf | 35782 | 1 | — | 0570-back-pause.js |
| namesGone | 35784 | 10 | — | 0570-back-pause.js |
| putBackLater | 35797 | 7 | — | 0570-back-pause.js |
| lostSheet | 35806 | 10 | — | 0570-back-pause.js |
| resetUndo | 35816 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35877 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35886 | 4 | — | 0570-back-pause.js |
| plainObj | 35890 | 1 | — | 0570-back-pause.js |
| keptInner | 35892 | 1 | — | 0570-back-pause.js |
| nameOk | 35894 | 1 | — | 0570-back-pause.js |
| textOk | 35895 | 1 | — | 0570-back-pause.js |
| defVarOk | 35896 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35897 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35900 | 2 | — | 0570-back-pause.js |
| backupValue | 35903 | 57 | — | 0570-back-pause.js |
| backupCheck | 35963 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36012 | 4 | — | 0570-back-pause.js |
| utf8Size | 36037 | 10 | — | 0570-back-pause.js |
| megabytes | 36047 | 1 | — | 0570-back-pause.js |
| groupedInt | 36048 | 1 | — | 0570-back-pause.js |
| backupOver | 36050 | 35 | — | 0570-back-pause.js |
| backupData | 36086 | 24 | — | 0570-back-pause.js |
| backupExport | 36110 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36147 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36161 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36179 | 13 | — | 0570-back-pause.js |
| backupArrived | 36193 | 7 | — | 0570-back-pause.js |
| backupSheet | 36201 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36231 | 1 | — | 0570-back-pause.js |
| defineEach | 36233 | 12 | — | 0570-back-pause.js |
| backupApply | 36245 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36296 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36297 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36330 | 3 | — | 0580-boot.js |
| activeSkin | 36333 | 1 | — | 0580-boot.js |
| skinFace | 36335 | 6 | — | 0580-boot.js |
| openSettingAt | 36342 | 8 | — | 0580-boot.js |
| openThemes | 36351 | 5 | — | 0580-boot.js |
| closeSkinTip | 36361 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36362 | 21 | skinTip | 0580-boot.js |
| tellBars | 36386 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36396 | 7 | — | 0580-boot.js |
| addKeyHint | 36404 | 4 | — | 0580-boot.js |
| syncKeyHints | 36408 | 6 | — | 0580-boot.js |
| fitKeyHints | 36416 | 13 | — | 0580-boot.js |
| applyTheme | 36430 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36461 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36485 | 20 | — | 0580-boot.js |
| chooseLanguage | 36508 | 5 | — | 0580-boot.js |
| langAutoLabel | 36514 | 5 | — | 0580-boot.js |
| langAutoNote | 36519 | 1 | — | 0580-boot.js |
| setLanguage | 36520 | 25 | — | 0580-boot.js |
| boot | 36569 | 28 | — | 0580-boot.js |
| startupMark | 36602 | 8 | — | 0580-boot.js |
| startEngine | 36610 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
