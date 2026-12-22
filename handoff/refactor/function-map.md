# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,505、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22707 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30511 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29540 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24092 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22451 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5152 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27399 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25518 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34002 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16263 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13377 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21537 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24736 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32257 | 193 | tools | 0480-tools-1.js |
| openWhole | 8853 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18856 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20530 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31249 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19621 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16486 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21329 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29140 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11161 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25827 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32015 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17051 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16008 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15762 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14057 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21003 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11323 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1582 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2573 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27632 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1456 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10595 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1589 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2079 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2314 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26000 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7989 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2538 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26128 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29413 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1586 | 46 | 2 | keepLine, releaseKept |
| histSel | 1564 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1591 | 7 | 2 | liveCell, liveCellOff |
| page | 1873 | 7 | 2 | setPage, settingsChanged |
| sugData | 12234 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36133 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1564 | 4 | 2 | closeNews, showNews |
| memory | 1566 | 4 | 2 | memAdd, memOp |
| fromBand | 1592 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5129 | 3 | 2 | commit, commitWork |
| stopping | 5129 | 3 | 2 | commit, commitWork |
| skinTip | 36198 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1564 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1591 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1662 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1590 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5129 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11694 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12234 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34822 | 1 | 2 | clearHistImport, importHistory |
| S | 726 | 79 | 1 | openSettings |
| NF | 797 | 45 | 1 | applyNumFmt |
| commaMode | 797 | 35 | 1 | applyNumFmt |
| engineReady | 3141 | 11 | 1 | startEngine |
| ansNos | 1473 | 8 | 1 | setAnsNos |
| PRO | 1032 | 6 | 1 | proChanged |
| keysFolded | 2123 | 6 | 1 | foldKeys |
| dualKeys | 2079 | 5 | 1 | applyDualKeys |
| histTouching | 1605 | 4 | 1 | histTouchEnd |
| rpnKeys | 2032 | 4 | 1 | buildKeypad |
| digitsSeen | 26843 | 4 | 1 | digitsMark |
| histReveal | 1595 | 3 | 1 | revealHistLine |
| pinch | 1722 | 3 | 1 | bindPinch |
| engineName | 34335 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1590 | 2 | 1 | showPreview |
| progEl | 2251 | 2 | 1 | progBand |
| previewTimer | 3141 | 2 | 1 | exprChanged |
| busyTimer | 5129 | 2 | 1 | commitWork |
| flashTimer | 5423 | 2 | 1 | flashRecorded |
| heldTimer | 358 | 1 | 1 | heldNote |
| fitScales | 677 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 328 | 1 | — | 0020-helpers.js |
| trf | 331 | 1 | — | 0020-helpers.js |
| debounce | 336 | 1 | — | 0020-helpers.js |
| vibrate | 337 | 1 | — | 0020-helpers.js |
| own | 341 | 1 | — | 0020-helpers.js |
| toast | 346 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 359 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 364 | 4 | — | 0020-helpers.js |
| copyText | 370 | 4 | — | 0020-helpers.js |
| openUrl | 374 | 4 | — | 0020-helpers.js |
| manualLang | 388 | 1 | — | 0020-helpers.js |
| manualUrl | 389 | 1 | — | 0020-helpers.js |
| manualPdf | 390 | 1 | — | 0020-helpers.js |
| loadManual | 391 | 11 | — | 0020-helpers.js |
| openManualWeb | 403 | 4 | — | 0020-helpers.js |
| openManual | 408 | 13 | — | 0020-helpers.js |
| renderManual | 421 | 32 | — | 0020-helpers.js |
| manualGo | 453 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 522 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 655 | 1 | — | 0040-settings.js |
| clampText | 656 | 1 | — | 0040-settings.js |
| textFactor | 657 | 1 | — | 0040-settings.js |
| textScale | 658 | 1 | — | 0040-settings.js |
| histScale | 659 | 1 | — | 0040-settings.js |
| wrapMode | 667 | 1 | — | 0040-settings.js |
| wrapChars | 668 | 1 | — | 0040-settings.js |
| applyWrap | 669 | 5 | — | 0040-settings.js |
| applyTextSize | 678 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 694 | 5 | refitT | 0040-settings.js |
| setTextFactor | 701 | 8 | — | 0040-settings.js |
| saveSettings | 759 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 779 | 4 | — | 0050-number-format.js |
| localeFormat | 786 | 11 | — | 0050-number-format.js |
| groupLike | 804 | 14 | — | 0050-number-format.js |
| applyNumFmt | 819 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 841 | 13 | — | 0050-number-format.js |
| isDigit | 854 | 1 | — | 0050-number-format.js |
| ungroupDots | 860 | 4 | — | 0050-number-format.js |
| toInternal | 864 | 10 | — | 0050-number-format.js |
| toDisplay | 875 | 8 | — | 0050-number-format.js |
| mathSource | 899 | 13 | — | 0050-number-format.js |
| commaMath | 913 | 17 | — | 0050-number-format.js |
| decSign | 931 | 1 | — | 0050-number-format.js |
| digitSpaces | 943 | 22 | — | 0050-number-format.js |
| groupedRun | 968 | 11 | — | 0050-number-format.js |
| inverseProblem | 982 | 5 | — | 0050-number-format.js |
| formatProblem | 988 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1033 | 8 | — | 0060-pro.js |
| proOffered | 1041 | 1 | — | 0060-pro.js |
| hasPro | 1042 | 1 | — | 0060-pro.js |
| proGate | 1113 | 6 | — | 0060-pro.js |
| maxPrecision | 1119 | 1 | — | 0060-pro.js |
| try3dLeft | 1129 | 4 | — | 0060-pro.js |
| can3d | 1133 | 1 | — | 0060-pro.js |
| may3d | 1135 | 1 | — | 0060-pro.js |
| open3dOk | 1137 | 6 | — | 0060-pro.js |
| startTry3d | 1143 | 6 | — | 0060-pro.js |
| endTry3d | 1150 | 7 | — | 0060-pro.js |
| showTry3d | 1157 | 1 | — | 0060-pro.js |
| trycadLeft | 1162 | 1 | — | 0060-pro.js |
| trycadMark | 1166 | 1 | — | 0060-pro.js |
| trycadWasOn | 1167 | 1 | — | 0060-pro.js |
| cadOk | 1168 | 12 | — | 0060-pro.js |
| endTrycad | 1180 | 6 | — | 0060-pro.js |
| left3d | 1188 | 6 | — | 0060-pro.js |
| reviewApi | 1218 | 4 | — | 0060-pro.js |
| reviewRec | 1222 | 1 | — | 0060-pro.js |
| installTime | 1230 | 6 | — | 0060-pro.js |
| reviewWhy | 1237 | 22 | — | 0060-pro.js |
| reviewMoment | 1260 | 6 | — | 0060-pro.js |
| askReview | 1266 | 6 | — | 0060-pro.js |
| reviewNote | 1272 | 1 | — | 0060-pro.js |
| noteUse | 1278 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1283 | 9 | — | 0060-pro.js |
| reviewDone | 1293 | 7 | — | 0060-pro.js |
| decimalsOnly | 1307 | 1 | — | 0060-pro.js |
| optsFor | 1308 | 4 | — | 0060-pro.js |
| addNotes | 1315 | 4 | — | 0060-pro.js |
| exactBeside | 1322 | 4 | — | 0060-pro.js |
| plainerForms | 1326 | 16 | — | 0060-pro.js |
| engineOpts | 1342 | 7 | — | 0060-pro.js |
| timeLimit | 1363 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1381 | 14 | — | 0070-history.js |
| histLineCheck | 1421 | 16 | — | 0070-history.js |
| validAnsNo | 1437 | 1 | — | 0070-history.js |
| histNoOf | 1455 | 1 | — | 0070-history.js |
| numberLines | 1458 | 6 | histNo | 0070-history.js |
| ansSkip | 1472 | 1 | — | 0070-history.js |
| setAnsNos | 1481 | 4 | ansNos | 0070-history.js |
| ansOf | 1487 | 13 | — | 0070-history.js |
| ansFollowHistory | 1502 | 12 | — | 0070-history.js |
| ansNowIndex | 1515 | 6 | — | 0070-history.js |
| toAsk | 1536 | 1 | — | 0070-history.js |
| askUses | 1537 | 16 | — | 0070-history.js |
| saveHistoryNow | 1554 | 1 | — | 0070-history.js |
| trimHistory | 1557 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1616 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1622 | 1 | — | 0080-elements-1.js |
| histUser | 1623 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1624 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1650 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1665 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1676 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1698 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1704 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1723 | 1 | — | 0080-elements-1.js |
| pinchApply | 1726 | 9 | — | 0080-elements-1.js |
| freezeLong | 1739 | 9 | — | 0080-elements-1.js |
| thawLong | 1748 | 1 | — | 0080-elements-1.js |
| bindPinch | 1749 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1859 | 1 | — | 0080-elements-1.js |
| makeKey | 1898 | 44 | — | 0080-elements-1.js |
| bindPress | 1945 | 26 | — | 0080-elements-1.js |
| openVarPop | 1974 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1988 | 1 | — | 0080-elements-1.js |
| symPage | 1992 | 23 | — | 0080-elements-1.js |
| symFields | 2016 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2033 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2081 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2104 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2105 | 12 | — | 0080-elements-1.js |
| foldKeys | 2124 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2140 | 35 | — | 0080-elements-1.js |
| setPage | 2175 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2188 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2201 | 9 | — | 0080-elements-1.js |
| progOn | 2221 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2222 | 4 | — | 0080-elements-1.js |
| progType | 2227 | 7 | — | 0080-elements-1.js |
| progInt | 2235 | 5 | — | 0080-elements-1.js |
| progParts | 2240 | 11 | — | 0080-elements-1.js |
| progBand | 2252 | 10 | progEl | 0080-elements-1.js |
| progSave | 2262 | 1 | — | 0080-elements-1.js |
| rpnClean | 2278 | 9 | — | 0080-elements-1.js |
| rpnItem | 2288 | 8 | — | 0080-elements-1.js |
| rpnLine | 2297 | 1 | — | 0080-elements-1.js |
| rpnFill | 2299 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2306 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2313 | 1 | — | 0080-elements-1.js |
| rpnSave | 2315 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2316 | 1 | — | 0080-elements-1.js |
| rpnKey | 2320 | 7 | — | 0080-elements-1.js |
| rpnArg | 2330 | 14 | — | 0080-elements-1.js |
| rpnWork | 2347 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2357 | 1 | — | 0080-elements-1.js |
| rpnTake | 2358 | 15 | — | 0080-elements-1.js |
| rpnOp | 2373 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2398 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2409 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2420 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2426 | 7 | — | 0080-elements-1.js |
| rpnShown | 2437 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2450 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2481 | 6 | — | 0080-elements-1.js |
| progRefresh | 2488 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2493 | 37 | — | 0080-elements-1.js |
| offerUndo | 2539 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2544 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2562 | 8 | — | 0080-elements-1.js |
| tgt | 2574 | 1 | — | 0080-elements-1.js |
| targetChanged | 2575 | 1 | — | 0080-elements-1.js |
| boxSelected | 2577 | 1 | — | 0080-elements-1.js |
| insert | 2578 | 32 | — | 0080-elements-1.js |
| naturalKey | 2615 | 17 | — | 0080-elements-1.js |
| naturalMove | 2634 | 11 | — | 0080-elements-1.js |
| mlOn | 2652 | 1 | — | 0080-elements-1.js |
| mlLoad | 2653 | 10 | — | 0080-elements-1.js |
| mlSetup | 2664 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2693 | 1 | — | 0080-elements-1.js |
| mlFromField | 2696 | 12 | — | 0080-elements-1.js |
| mlChanged | 2709 | 12 | — | 0080-elements-1.js |
| mlTidy | 2724 | 5 | — | 0080-elements-1.js |
| mlWords | 2730 | 5 | — | 0080-elements-1.js |
| mlTeX | 2740 | 15 | — | 0080-elements-1.js |
| mlInsert | 2756 | 11 | — | 0080-elements-1.js |
| mlAction | 2768 | 9 | — | 0080-elements-1.js |
| action | 2777 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2867 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2985 | 14 | — | 0080-elements-1.js |
| autosize | 2999 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3021 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3028 | 15 | — | 0080-elements-1.js |
| revealX | 3043 | 15 | — | 0080-elements-1.js |
| focusExpr | 3058 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3076 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3108 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3124 | 7 | — | 0090-elements-2.js |
| normalizeField | 3131 | 7 | — | 0090-elements-2.js |
| noteField | 3148 | 9 | — | 0090-elements-2.js |
| stepField | 3157 | 13 | — | 0090-elements-2.js |
| syncTyping | 3172 | 1 | — | 0090-elements-2.js |
| exprChanged | 3173 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3194 | 1 | — | 0090-elements-2.js |
| updateMathView | 3198 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3228 | 8 | — | 0090-elements-2.js |
| mathMarks | 3239 | 9 | — | 0090-elements-2.js |
| naturalSource | 3251 | 8 | — | 0090-elements-2.js |
| revealAt | 3259 | 10 | — | 0090-elements-2.js |
| revealIn | 3270 | 5 | — | 0090-elements-2.js |
| inputNotes | 3308 | 86 | — | 0090-elements-2.js |
| withNotes | 3395 | 10 | — | 0090-elements-2.js |
| previewFor | 3407 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3434 | 9 | — | 0090-elements-2.js |
| previewRefs | 3446 | 9 | — | 0090-elements-2.js |
| runPreview | 3455 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3491 | 16 | — | 0090-elements-2.js |
| shownText | 3508 | 6 | — | 0090-elements-2.js |
| displayResult | 3514 | 6 | — | 0090-elements-2.js |
| copyResultText | 3522 | 5 | — | 0090-elements-2.js |
| latexOf | 3530 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3564 | 20 | — | 0090-elements-2.js |
| ungroupText | 3586 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3592 | 4 | — | 0090-elements-2.js |
| resultText | 3596 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3607 | 40 | — | 0090-elements-2.js |
| supText | 3660 | 1 | — | 0090-elements-2.js |
| topApprox | 3662 | 13 | — | 0090-elements-2.js |
| resultLines | 3676 | 7 | — | 0090-elements-2.js |
| hasUnits | 3684 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3690 | 7 | — | 0090-elements-2.js |
| numberNodes | 3700 | 41 | — | 0090-elements-2.js |
| plainInto | 3742 | 14 | — | 0090-elements-2.js |
| groupText | 3762 | 14 | — | 0090-elements-2.js |
| mathWords | 3780 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3844 | 8 | — | 0090-elements-2.js |
| mjLoad | 3858 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3878 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3915 | 7 | — | 0090-elements-2.js |
| showResult | 3922 | 20 | — | 0090-elements-2.js |
| showReply | 3942 | 1 | — | 0090-elements-2.js |
| fitLines | 3945 | 27 | — | 0090-elements-2.js |
| isMathWord | 3975 | 1 | — | 0090-elements-2.js |
| mathResult | 3978 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4119 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4120 | 6 | — | 0090-elements-2.js |
| endsOpen | 4127 | 1 | — | 0090-elements-2.js |
| localMessage | 4128 | 13 | — | 0090-elements-2.js |
| sayable | 4149 | 1 | — | 0090-elements-2.js |
| POLE | 4150 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4151 | 1 | — | 0090-elements-2.js |
| typedCall | 4153 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4164 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4177 | 1 | — | 0100-giac-1.js |
| casKind | 4178 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4197 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4209 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4219 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4229 | 10 | — | 0100-giac-1.js |
| casHint | 4240 | 13 | — | 0100-giac-1.js |
| casLoad | 4256 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4260 | 9 | — | 0100-giac-1.js |
| casFailText | 4271 | 1 | — | 0100-giac-1.js |
| casPlain | 4278 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4279 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4284 | 6 | — | 0100-giac-1.js |
| casSame | 4292 | 5 | — | 0100-giac-1.js |
| casNum | 4313 | 6 | — | 0100-giac-1.js |
| casClose | 4321 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4326 | 1 | — | 0100-giac-1.js |
| listOf | 4327 | 1 | — | 0100-giac-1.js |
| casCheck | 4328 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4436 | 5 | — | 0100-giac-1.js |
| casDefinite | 4446 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4498 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4530 | 23 | — | 0100-giac-1.js |
| topSplit | 4554 | 9 | — | 0100-giac-1.js |
| casAngled | 4569 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4575 | 12 | — | 0100-giac-1.js |
| casTry | 4587 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4722 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4741 | 65 | — | 0100-giac-1.js |
| topArgs | 4807 | 10 | — | 0100-giac-1.js |
| engineForm | 4821 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4822 | 75 | — | 0100-giac-1.js |
| exactAgain | 4908 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4919 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4956 | 15 | — | 0100-giac-1.js |
| quantityName | 4971 | 1 | — | 0100-giac-1.js |
| dimText | 4973 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4985 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4990 | 25 | — | 0100-giac-1.js |
| showPreview | 5023 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5035 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5036 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5037 | 36 | — | 0100-giac-1.js |
| inchHint | 5076 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5087 | 1 | — | 0100-giac-1.js |
| symbolNote | 5090 | 20 | — | 0100-giac-1.js |
| inchNote | 5110 | 11 | — | 0100-giac-1.js |
| cutMessage | 5122 | 6 | — | 0100-giac-1.js |
| commit | 5140 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5152 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5417 | 1 | — | 0100-giac-1.js |
| keptStale | 5418 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5420 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5424 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5431 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5475 | 19 | — | 0100-giac-1.js |
| releaseKept | 5496 | 31 | kept | 0100-giac-1.js |
| keptCut | 5532 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5580 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5604 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5614 | 16 | — | 0100-giac-1.js |
| definitionMade | 5630 | 27 | — | 0100-giac-1.js |
| setInput | 5657 | 8 | — | 0100-giac-1.js |
| hasAns | 5671 | 1 | — | 0110-giac-2.js |
| ansResolved | 5672 | 13 | — | 0110-giac-2.js |
| ansAgain | 5690 | 22 | ansLater | 0110-giac-2.js |
| announce | 5735 | 7 | — | 0110-giac-2.js |
| formBoxes | 5768 | 1 | — | 0110-giac-2.js |
| cfRow | 5770 | 1 | — | 0110-giac-2.js |
| cfCol | 5771 | 1 | — | 0110-giac-2.js |
| cfOp | 5772 | 1 | — | 0110-giac-2.js |
| cfBig | 5773 | 1 | — | 0110-giac-2.js |
| cfT | 5774 | 1 | — | 0110-giac-2.js |
| cfLbl | 5775 | 1 | — | 0110-giac-2.js |
| textWidth | 5875 | 1 | — | 0110-giac-2.js |
| cfTeX | 5877 | 1 | — | 0110-giac-2.js |
| renderTeX | 5878 | 4 | — | 0110-giac-2.js |
| scanBox | 5886 | 11 | — | 0110-giac-2.js |
| boxText | 5898 | 5 | — | 0110-giac-2.js |
| isName | 5903 | 1 | — | 0110-giac-2.js |
| asUnknown | 5906 | 5 | — | 0110-giac-2.js |
| formUnknown | 5914 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5916 | 9 | — | 0110-giac-2.js |
| formVar | 5926 | 5 | — | 0110-giac-2.js |
| formValue | 5931 | 10 | — | 0110-giac-2.js |
| eqNames | 5942 | 4 | — | 0110-giac-2.js |
| countEq | 5946 | 1 | — | 0110-giac-2.js |
| formProblems | 5948 | 36 | — | 0110-giac-2.js |
| formMissing | 5985 | 9 | — | 0110-giac-2.js |
| openForm | 5995 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6118 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6180 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6204 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6254 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6258 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6293 | 7 | — | 0110-giac-2.js |
| showCellPos | 6300 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6305 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6333 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6343 | 1 | — | 0110-giac-2.js |
| buildEquations | 6344 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6378 | 2 | — | 0110-giac-2.js |
| removeEquation | 6380 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6391 | 6 | — | 0110-giac-2.js |
| eqSide | 6398 | 5 | — | 0110-giac-2.js |
| solveExpr | 6403 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6417 | 4 | — | 0110-giac-2.js |
| closeForm | 6421 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6433 | 4 | — | 0110-giac-2.js |
| focusBox | 6440 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6449 | 11 | — | 0110-giac-2.js |
| formEnter | 6463 | 17 | — | 0110-giac-2.js |
| formChanged | 6480 | 67 | — | 0110-giac-2.js |
| revealResult | 6551 | 14 | — | 0110-giac-2.js |
| formInsert | 6566 | 17 | — | 0110-giac-2.js |
| formCalculate | 6583 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6616 | 8 | — | 0110-giac-2.js |
| formRestore | 6624 | 8 | — | 0110-giac-2.js |
| formRemember | 6633 | 19 | — | 0110-giac-2.js |
| keepDraft | 6655 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6660 | 5 | — | 0110-giac-2.js |
| formStep | 6666 | 14 | — | 0110-giac-2.js |
| formClear | 6680 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6691 | 23 | — | 0110-giac-2.js |
| matrixCells | 6715 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6725 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6738 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6755 | 11 | — | 0110-giac-2.js |
| pasteValue | 6768 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6776 | 10 | — | 0110-giac-2.js |
| pastedValues | 6787 | 12 | — | 0110-giac-2.js |
| pasteText | 6801 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6807 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6874 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6883 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6912 | 27 | — | 0110-giac-2.js |
| parseBlock | 6939 | 17 | — | 0110-giac-2.js |
| formPaste | 6956 | 42 | — | 0110-giac-2.js |
| splitTop | 7000 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7011 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7054 | 8 | — | 0110-giac-2.js |
| hasX | 7068 | 1 | — | 0110-giac-2.js |
| hasVar | 7069 | 1 | — | 0110-giac-2.js |
| r6 | 7070 | 1 | — | 0110-giac-2.js |
| eqVars | 7071 | 4 | — | 0110-giac-2.js |
| formGraphable | 7075 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7095 | 11 | — | 0110-giac-2.js |
| around | 7106 | 1 | — | 0110-giac-2.js |
| pairText | 7107 | 1 | — | 0110-giac-2.js |
| formGraph | 7108 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7192 | 11 | — | 0120-giac-3.js |
| plotSystem | 7204 | 15 | — | 0120-giac-3.js |
| matrixRows | 7230 | 15 | — | 0120-giac-3.js |
| graphRoute | 7245 | 32 | — | 0120-giac-3.js |
| graphOf | 7277 | 23 | — | 0120-giac-3.js |
| graphLabel | 7301 | 2 | — | 0120-giac-3.js |
| plottable | 7308 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7317 | 1 | — | 0120-giac-3.js |
| beforeClose | 7319 | 4 | — | 0120-giac-3.js |
| selectBox | 7325 | 17 | — | 0120-giac-3.js |
| firstPart | 7344 | 5 | — | 0120-giac-3.js |
| referenceParts | 7362 | 1 | — | 0120-giac-3.js |
| referenceText | 7363 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7364 | 1 | — | 0120-giac-3.js |
| lineRefs | 7366 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7367 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7389 | 16 | — | 0120-giac-3.js |
| rowValue | 7435 | 7 | — | 0120-giac-3.js |
| insertText | 7445 | 7 | — | 0120-giac-3.js |
| wrapValue | 7452 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7466 | 7 | — | 0120-giac-3.js |
| roundHowText | 7474 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7480 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7505 | 4 | — | 0120-giac-3.js |
| halfUlp | 7510 | 5 | — | 0120-giac-3.js |
| keptValue | 7522 | 7 | — | 0120-giac-3.js |
| applyUnc | 7531 | 10 | — | 0120-giac-3.js |
| settlePM | 7545 | 1 | — | 0120-giac-3.js |
| settleUnc | 7550 | 21 | — | 0120-giac-3.js |
| pmRight | 7589 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7590 | 1 | — | 0120-giac-3.js |
| lossKind | 7591 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7606 | 1 | — | 0120-giac-3.js |
| lossFound | 7609 | 17 | — | 0120-giac-3.js |
| settleLoss | 7628 | 31 | — | 0120-giac-3.js |
| lossPreview | 7661 | 6 | — | 0120-giac-3.js |
| decParts | 7669 | 6 | — | 0120-giac-3.js |
| sigDigits | 7676 | 1 | — | 0120-giac-3.js |
| roundSig | 7678 | 12 | — | 0120-giac-3.js |
| decAgree | 7691 | 7 | — | 0120-giac-3.js |
| curPrecision | 7699 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7703 | 1 | — | 0120-giac-3.js |
| ansBack | 7719 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7737 | 1 | — | 0120-giac-3.js |
| bigGet | 7743 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7746 | 1 | — | 0120-giac-3.js |
| bigTried | 7747 | 1 | — | 0120-giac-3.js |
| hpGet | 7748 | 1 | — | 0120-giac-3.js |
| selUnc | 7752 | 5 | — | 0120-giac-3.js |
| lineUsable | 7758 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7760 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7764 | 5 | — | 0120-giac-3.js |
| refApprox | 7770 | 12 | — | 0120-giac-3.js |
| refineRefs | 7786 | 31 | — | 0120-giac-3.js |
| askExact | 7821 | 5 | — | 0120-giac-3.js |
| knowSure | 7828 | 17 | — | 0120-giac-3.js |
| sureRefs | 7846 | 1 | — | 0120-giac-3.js |
| lineAgain | 7852 | 1 | — | 0120-giac-3.js |
| bigExact | 7853 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7895 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7907 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7913 | 4 | — | 0120-giac-3.js |
| insertResult | 7918 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7956 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7965 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7967 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7973 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7974 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7982 | 1 | — | 0120-giac-3.js |
| renderHistory | 7990 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8029 | 4 | — | 0120-giac-3.js |
| drawOlder | 8033 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8048 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8052 | 12 | — | 0120-giac-3.js |
| historyItem | 8065 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8128 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8154 | 16 | — | 0120-giac-3.js |
| oneItems | 8176 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8177 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8178 | 11 | — | 0120-giac-3.js |
| oneLines | 8189 | 14 | — | 0120-giac-3.js |
| edgeFade | 8205 | 6 | — | 0120-giac-3.js |
| fadeSel | 8215 | 1 | — | 0120-giac-3.js |
| fadesIn | 8216 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8229 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8238 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8264 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8315 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8316 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8324 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8358 | 92 | — | 0120-giac-3.js |
| functionOfX | 8453 | 8 | — | 0120-giac-3.js |
| outerParens | 8462 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8481 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8540 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8550 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8560 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8573 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8577 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8589 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8602 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8605 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8625 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8631 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8632 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8639 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8668 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8669 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8673 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8693 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8806 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8853 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9042 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9107 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9139 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9159 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10271 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10283 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10306 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10309 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10313 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10330 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10334 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10335 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10347 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10358 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10420 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10459 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10579 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10621 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10628 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10629 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10642 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10643 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10644 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10650 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10676 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10684 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10750 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10792 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10801 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10810 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10819 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10829 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10843 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10859 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10864 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10876 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10877 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10878 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10880 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10883 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10890 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10902 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10903 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10905 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10914 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10917 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10928 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10929 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10946 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10962 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10977 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10991 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10992 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10994 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11041 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11059 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11067 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11088 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11089 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11100 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11113 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11147 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11161 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11315 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11324 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11342 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11351 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11372 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11378 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11399 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11405 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11415 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11430 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11462 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11467 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11506 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11535 | 17 | — | 0150-a-line-of-the.js |
| panel | 11554 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11599 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11666 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11674 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11695 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11700 | 14 | — | 0160-examples.js |
| runStarter | 11714 | 6 | nextOpts | 0160-examples.js |
| useExample | 11864 | 5 | — | 0160-examples.js |
| openExamples | 11869 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11903 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11938 | 7 | — | 0170-catalogs.js |
| catName | 11982 | 1 | — | 0170-catalogs.js |
| openCatalog | 12101 | 73 | — | 0170-catalogs.js |
| catalogRow | 12174 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12207 | 11 | — | 0170-catalogs.js |
| useItem | 12218 | 5 | — | 0170-catalogs.js |
| unitText | 12260 | 5 | — | 0170-catalogs.js |
| loadSugData | 12265 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12272 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12300 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12316 | 15 | — | 0170-catalogs.js |
| unitsIn | 12333 | 14 | — | 0170-catalogs.js |
| unitNote | 12347 | 1 | — | 0170-catalogs.js |
| conversionChips | 12349 | 13 | — | 0170-catalogs.js |
| nameChips | 12364 | 40 | — | 0170-catalogs.js |
| unitCategory | 12405 | 4 | — | 0170-catalogs.js |
| showSuggest | 12409 | 11 | — | 0170-catalogs.js |
| applySuggest | 12421 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12442 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12484 | 62 | — | 0170-catalogs.js |
| argContext | 12551 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12569 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12605 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12633 | 1 | — | 0180-plot.js |
| topParts | 12635 | 12 | — | 0180-plot.js |
| topEquals | 12648 | 9 | — | 0180-plot.js |
| lineItems | 12660 | 28 | — | 0180-plot.js |
| equal2dKey | 12692 | 1 | — | 0180-plot.js |
| equal2dFor | 12693 | 9 | — | 0180-plot.js |
| plotItems | 12702 | 7 | — | 0180-plot.js |
| itemDefines | 12712 | 1 | — | 0180-plot.js |
| boxKind | 12726 | 1 | — | 0180-plot.js |
| tRange | 12728 | 1 | — | 0180-plot.js |
| sampleCurve | 12730 | 27 | — | 0180-plot.js |
| marchCells | 12759 | 48 | — | 0180-plot.js |
| gridAxis | 12807 | 1 | — | 0180-plot.js |
| computeImplicit | 12809 | 50 | — | 0180-plot.js |
| implicitWindow | 12860 | 8 | — | 0180-plot.js |
| shownExpr | 12871 | 1 | — | 0180-plot.js |
| setItems | 12872 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12913 | 1 | — | 0190-sliders.js |
| sliderLetters | 12915 | 13 | — | 0190-sliders.js |
| withSliders | 12929 | 4 | — | 0190-sliders.js |
| sliderOf | 12936 | 9 | — | 0190-sliders.js |
| sliderSet | 12945 | 5 | — | 0190-sliders.js |
| sliderValues | 12950 | 5 | — | 0190-sliders.js |
| sliderShown | 12955 | 1 | — | 0190-sliders.js |
| sliderBox | 12958 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13084 | 22 | — | 0190-sliders.js |
| sliderGif | 13108 | 39 | — | 0190-sliders.js |
| frameWithBand | 13148 | 12 | — | 0190-sliders.js |
| closedCurve | 13162 | 6 | — | 0190-sliders.js |
| selfCrossings | 13174 | 35 | — | 0190-sliders.js |
| crossesItself | 13209 | 38 | — | 0190-sliders.js |
| overlapShare | 13250 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13286 | 1 | — | 0190-sliders.js |
| curveValue | 13287 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13303 | 23 | — | 0190-sliders.js |
| computeCurves | 13326 | 12 | — | 0190-sliders.js |
| curvesBox | 13339 | 8 | — | 0190-sliders.js |
| drawCurves | 13347 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13367 | 10 | — | 0190-sliders.js |
| openPlot | 13377 | 200 | — | 0190-sliders.js |
| openPlotWith | 13585 | 30 | — | 0190-sliders.js |
| askEngine | 13621 | 4 | — | 0190-sliders.js |
| numValue | 13629 | 4 | — | 0190-sliders.js |
| exactText | 13634 | 4 | — | 0190-sliders.js |
| applyPending | 13639 | 45 | — | 0190-sliders.js |
| compute | 13684 | 92 | — | 0190-sliders.js |
| autoView | 13776 | 50 | — | 0190-sliders.js |
| ctlRoom | 13827 | 4 | — | 0190-sliders.js |
| withoutRoom | 13832 | 5 | — | 0190-sliders.js |
| gifRoom | 13838 | 5 | — | 0190-sliders.js |
| niceStep | 13843 | 6 | — | 0190-sliders.js |
| engineNum | 13850 | 3 | — | 0190-sliders.js |
| fmt | 13854 | 7 | — | 0190-sliders.js |
| gridValues | 13863 | 8 | — | 0190-sliders.js |
| viewOk | 13872 | 4 | — | 0190-sliders.js |
| draw | 13876 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13987 | 27 | — | 0190-sliders.js |
| shortValue | 14016 | 10 | — | 0190-sliders.js |
| zoom | 14026 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14057 | 134 | — | 0190-sliders.js |
| showPoint | 14191 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14217 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14266 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14267 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14272 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14288 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14292 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14293 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14308 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14337 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14347 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14368 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14427 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14436 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14447 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14458 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14469 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14494 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14509 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14530 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14537 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14544 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14563 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14583 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14596 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14625 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14630 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14643 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14651 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14653 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14672 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14695 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14701 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14709 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14728 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14759 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14771 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14784 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14786 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14791 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14797 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14798 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14800 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14801 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14808 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14826 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14853 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14921 | 56 | — | 0230-area.js |
| syncAreaBox | 14978 | 8 | — | 0230-area.js |
| setAreaOpen | 14988 | 11 | — | 0230-area.js |
| revToggled | 15001 | 11 | — | 0230-area.js |
| revFailed | 15020 | 6 | — | 0230-area.js |
| revLit | 15026 | 1 | — | 0230-area.js |
| revTo3d | 15027 | 25 | — | 0230-area.js |
| revHint | 15054 | 13 | — | 0230-area.js |
| revReady | 15069 | 7 | — | 0230-area.js |
| buildShapes | 15080 | 27 | — | 0230-area.js |
| buildShapes2d | 15107 | 1 | — | 0230-area.js |
| drawShape2d | 15110 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15121 | 19 | — | 0230-area.js |
| areaG | 15140 | 1 | — | 0230-area.js |
| areaTyped | 15144 | 1 | — | 0230-area.js |
| areaPairChanged | 15145 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15212 | 16 | — | 0230-area.js |
| findCrossings | 15232 | 34 | — | 0230-area.js |
| crossingsOver | 15269 | 12 | — | 0230-area.js |
| niceNumber | 15283 | 14 | — | 0230-area.js |
| short | 15297 | 1 | — | 0230-area.js |
| numberPart | 15299 | 4 | — | 0230-area.js |
| splitRoots | 15304 | 8 | — | 0230-area.js |
| computeArea | 15315 | 10 | — | 0230-area.js |
| areaKey | 15326 | 4 | — | 0230-area.js |
| showAreaMode | 15330 | 7 | — | 0230-area.js |
| setAreaMode | 15337 | 11 | — | 0230-area.js |
| revealArea | 15349 | 9 | — | 0230-area.js |
| computeAreaOnly | 15359 | 75 | — | 0230-area.js |
| seriesY | 15436 | 11 | — | 0230-area.js |
| drawArea | 15447 | 88 | — | 0230-area.js |
| fmtK | 15536 | 5 | — | 0230-area.js |
| revState | 15542 | 4 | — | 0230-area.js |
| revUndoable | 15546 | 12 | — | 0230-area.js |
| revRestore | 15558 | 7 | — | 0230-area.js |
| revOpen | 15566 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15585 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15586 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15588 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15593 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15605 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15608 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15622 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15656 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15663 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15671 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15691 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15701 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15705 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15760 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15762 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15900 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15927 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16008 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16152 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16184 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16197 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16213 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16214 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16216 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16228 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16241 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16248 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16252 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16263 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16469 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16486 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16652 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16670 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16673 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16697 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16717 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16724 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16749 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16762 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16828 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16942 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16977 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16990 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17020 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17042 | 1 | — | 0260-volume.js |
| shapeTo3d | 17044 | 7 | — | 0260-volume.js |
| buildVolume3d | 17051 | 143 | — | 0260-volume.js |
| volumeAuto | 17196 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17208 | 6 | — | 0260-volume.js |
| drawSphere | 17216 | 25 | — | 0260-volume.js |
| clearVolume | 17242 | 8 | — | 0260-volume.js |
| setVolumeShade | 17252 | 15 | — | 0260-volume.js |
| solidNow | 17275 | 7 | — | 0260-volume.js |
| showSolidValues | 17282 | 17 | — | 0260-volume.js |
| solidRefresh | 17300 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17305 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17312 | 30 | — | 0260-volume.js |
| volumeSetup | 17343 | 10 | — | 0260-volume.js |
| realRegion | 17363 | 10 | — | 0260-volume.js |
| findRealRegion | 17373 | 58 | — | 0260-volume.js |
| signChanges | 17432 | 9 | — | 0260-volume.js |
| polar | 17441 | 1 | — | 0260-volume.js |
| regionExpr | 17444 | 6 | — | 0260-volume.js |
| regionNumeric | 17452 | 10 | — | 0260-volume.js |
| regionDigits | 17463 | 1 | — | 0260-volume.js |
| regionExact | 17469 | 1 | — | 0260-volume.js |
| regionIntegral | 17472 | 9 | — | 0260-volume.js |
| aboutValue | 17482 | 1 | — | 0260-volume.js |
| computeVolume | 17485 | 32 | — | 0260-volume.js |
| encOffer | 17520 | 9 | — | 0260-volume.js |
| computeSurface | 17531 | 64 | — | 0260-volume.js |
| encD | 17618 | 1 | — | 0260-volume.js |
| encGrid | 17620 | 5 | — | 0260-volume.js |
| encParts | 17626 | 22 | — | 0260-volume.js |
| encEdge | 17650 | 14 | — | 0260-volume.js |
| nearSimples | 17665 | 12 | — | 0260-volume.js |
| nearSimple | 17677 | 1 | — | 0260-volume.js |
| shiftSq | 17679 | 1 | — | 0260-volume.js |
| encValues | 17681 | 1 | — | 0260-volume.js |
| encRound | 17683 | 39 | — | 0260-volume.js |
| encRect | 17724 | 33 | — | 0260-volume.js |
| encSum | 17759 | 28 | — | 0260-volume.js |
| encNumeric | 17789 | 6 | — | 0260-volume.js |
| encText | 17796 | 12 | — | 0260-volume.js |
| encExpr | 17810 | 13 | — | 0260-volume.js |
| encIntegral | 17825 | 20 | — | 0260-volume.js |
| encRegion | 17848 | 34 | — | 0260-volume.js |
| computeEnclosed | 17883 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17973 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17974 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17987 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17999 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18020 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18022 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18121 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18193 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18210 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18210 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18212 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18219 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18234 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18242 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18248 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18282 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18292 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18304 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18388 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18394 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18403 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18476 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18478 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18487 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18512 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18543 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18609 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18629 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18642 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18653 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18654 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18660 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18710 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18711 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18717 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18741 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18750 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18781 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18788 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18791 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18798 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18816 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18820 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18843 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18850 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18855 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18856 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19039 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19052 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19102 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19110 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19126 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19160 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19178 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19179 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19186 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19192 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19204 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19209 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19224 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19243 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19264 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19314 | 10 | — | 0290-3d-plot-1.js |
| labText | 19325 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19328 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19329 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19340 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19355 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19360 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19379 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19394 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19423 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19425 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19427 | 1 | — | 0290-3d-plot-1.js |
| digits | 19429 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19439 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19443 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19450 | 29 | — | 0290-3d-plot-1.js |
| digText | 19480 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19489 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19491 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19493 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19497 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19509 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19589 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19598 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19614 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19621 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19790 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19817 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19846 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19867 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19879 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19892 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19905 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19965 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19968 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19997 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20075 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20106 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20148 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20194 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20201 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20207 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20216 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20221 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20227 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20228 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20229 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20233 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20234 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20235 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20243 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20295 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20319 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20376 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20406 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20437 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20461 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20468 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20523 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20530 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20741 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20760 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20803 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20806 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20807 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20809 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20813 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20819 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20934 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20983 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21003 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21138 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21151 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21208 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21329 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21494 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21537 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21737 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21758 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21760 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21771 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21790 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21821 | 1 | — | 0310-3d-plot-3.js |
| pp | 21823 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21826 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21833 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21843 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21850 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21888 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21928 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21936 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21943 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21973 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21975 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21982 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21999 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22013 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22088 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22203 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22273 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22302 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22355 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22380 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22439 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22451 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22703 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22707 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23490 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23503 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23524 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23555 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23775 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23776 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23778 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23794 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23800 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23812 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23858 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23872 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23892 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23915 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23939 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23960 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23975 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23995 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24020 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24030 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24053 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24066 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24092 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24621 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24627 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24629 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24648 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24706 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24710 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24716 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24724 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24736 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24938 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24941 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24944 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24945 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24946 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24972 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24979 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24991 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25000 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25020 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25043 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25049 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25053 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25072 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25110 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25154 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25188 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25191 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25199 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25224 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25236 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25247 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25266 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25279 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25301 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25308 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25320 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25325 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25370 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25398 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25413 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25450 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25518 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25731 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25756 | 14 | — | 0380-user-definitions.js |
| noteNames | 25771 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25787 | 26 | — | 0380-user-definitions.js |
| renameDef | 25817 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25826 | 1 | — | 0380-user-definitions.js |
| openDefs | 25827 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25974 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25982 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26001 | 9 | — | 0390-exchange-rates.js |
| openRates | 26010 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26044 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26054 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26055 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26064 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26075 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26085 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26129 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26150 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26162 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26175 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26188 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26189 | 28 | — | 0400-history-search-selection.js |
| selKey | 26222 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26223 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26247 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26272 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26280 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26308 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26316 | 12 | — | 0400-history-search-selection.js |
| selMore | 26328 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26401 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26406 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26418 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26419 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26435 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26444 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26469 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26494 | 12 | — | 0410-memory-keys.js |
| showMemory | 26506 | 6 | — | 0410-memory-keys.js |
| memOp | 26518 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26535 | 3 | — | 0410-memory-keys.js |
| memAdd | 26538 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26588 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26605 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26615 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26621 | 5 | — | 0420-what-is-new.js |
| closeNews | 26628 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26629 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26674 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26697 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26698 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26701 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26712 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26714 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26743 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26753 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26758 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26767 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26817 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26819 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26835 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26844 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26853 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26871 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26893 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26911 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26920 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26937 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26940 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26946 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26955 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26965 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26976 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27000 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27021 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27022 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27036 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27042 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27048 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27063 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27167 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27174 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27202 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27208 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27217 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27224 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27233 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27238 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27243 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27244 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27245 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27254 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27259 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27270 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27277 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27301 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27304 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27321 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27352 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27359 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27362 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27365 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27369 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27380 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27399 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27617 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27635 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27637 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27645 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27648 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27657 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27664 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27671 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27699 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27700 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27704 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27716 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27730 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27792 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27825 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27914 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27927 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27960 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28023 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28025 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28061 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28079 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28094 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28107 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28121 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28182 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28192 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28202 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28305 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28380 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28430 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28503 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28543 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28548 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28554 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28612 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28619 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28621 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28641 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28642 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28643 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28649 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28695 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28714 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28720 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28726 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28772 | 1 | — | 0450-conversion.js |
| fuelFrom | 28773 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28776 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28795 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28797 | 5 | — | 0460-statistics-1.js |
| statNum | 28803 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28818 | 5 | — | 0460-statistics-1.js |
| statVal | 28827 | 4 | — | 0460-statistics-1.js |
| statPlain | 28839 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28850 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28862 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28874 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28887 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28894 | 4 | — | 0460-statistics-1.js |
| statMedian | 28904 | 1 | — | 0460-statistics-1.js |
| statSum | 28908 | 5 | — | 0460-statistics-1.js |
| statOne | 28914 | 17 | — | 0460-statistics-1.js |
| allSame | 28934 | 1 | — | 0460-statistics-1.js |
| statLine | 28937 | 17 | — | 0460-statistics-1.js |
| statR2 | 28956 | 10 | — | 0460-statistics-1.js |
| statModels | 28967 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29086 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29096 | 14 | — | 0460-statistics-1.js |
| slipKey | 29138 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29140 | 155 | — | 0460-statistics-1.js |
| importDecode | 29310 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29327 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29348 | 7 | — | 0460-statistics-1.js |
| importParse | 29356 | 33 | — | 0460-statistics-1.js |
| importFailText | 29389 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29400 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29415 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29490 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29514 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29520 | 2 | — | 0460-statistics-1.js |
| noteWord | 29524 | 1 | — | 0460-statistics-1.js |
| noteUses | 29526 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29540 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30216 | 9 | — | 0460-statistics-1.js |
| DISTS | 30226 | 7 | — | 0460-statistics-1.js |
| distCheck | 30235 | 7 | — | 0460-statistics-1.js |
| distPdf | 30243 | 14 | — | 0460-statistics-1.js |
| distMoments | 30278 | 7 | — | 0470-statistics-2.js |
| distRange | 30285 | 8 | — | 0470-statistics-2.js |
| distExpr | 30299 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30316 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30359 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30387 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30403 | 8 | — | 0470-statistics-2.js |
| tickNum | 30411 | 1 | — | 0470-statistics-2.js |
| binStep | 30415 | 10 | — | 0470-statistics-2.js |
| statPoly | 30426 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30447 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30449 | 1 | — | 0470-statistics-2.js |
| statsNow | 30455 | 1 | — | 0470-statistics-2.js |
| statsWith | 30462 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30474 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30497 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30511 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31249 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31626 | 1 | — | 0480-tools-1.js |
| toolMatches | 31627 | 6 | — | 0480-tools-1.js |
| toolTexts | 31638 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31651 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31660 | 4 | — | 0480-tools-1.js |
| toolMoment | 31669 | 1 | — | 0480-tools-1.js |
| toolCopy | 31670 | 1 | — | 0480-tools-1.js |
| toolKeep | 31671 | 1 | — | 0480-tools-1.js |
| toolMemo | 31673 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31674 | 1 | — | 0480-tools-1.js |
| itApi | 31675 | 8 | — | 0480-tools-1.js |
| loadCAD | 31684 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31690 | 4 | — | 0480-tools-1.js |
| cadApi | 31694 | 12 | — | 0480-tools-1.js |
| openCAD | 31706 | 4 | — | 0480-tools-1.js |
| pickCad | 31712 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31737 | 8 | — | 0480-tools-1.js |
| cadArrived | 31745 | 26 | — | 0480-tools-1.js |
| loadAR | 31772 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31775 | 4 | — | 0480-tools-1.js |
| arApi | 31781 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31788 | 3 | — | 0480-tools-1.js |
| loadTech | 31794 | 4 | — | 0480-tools-1.js |
| jsonOf | 31798 | 1 | — | 0480-tools-1.js |
| techApi | 31799 | 23 | — | 0480-tools-1.js |
| openTech | 31822 | 3 | — | 0480-tools-1.js |
| addToolLine | 31827 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31841 | 1 | — | 0480-tools-1.js |
| itKindOf | 31846 | 15 | — | 0480-tools-1.js |
| itWork | 31861 | 4 | — | 0480-tools-1.js |
| itPreview | 31866 | 8 | — | 0480-tools-1.js |
| itCommit | 31875 | 8 | — | 0480-tools-1.js |
| updateItBand | 31886 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31902 | 3 | — | 0480-tools-1.js |
| useTool | 31905 | 11 | — | 0480-tools-1.js |
| toolRow | 31916 | 5 | — | 0480-tools-1.js |
| openTools | 31921 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31987 | 2 | — | 0480-tools-1.js |
| PV | 31990 | 23 | — | 0480-tools-1.js |
| PHYS | 32015 | 144 | — | 0480-tools-1.js |
| sigDigits | 32160 | 8 | — | 0480-tools-1.js |
| sigRound | 32170 | 13 | — | 0480-tools-1.js |
| unitShow | 32184 | 1 | — | 0480-tools-1.js |
| supNum | 32185 | 1 | — | 0480-tools-1.js |
| unitDim | 32188 | 8 | — | 0480-tools-1.js |
| physValue | 32198 | 11 | — | 0480-tools-1.js |
| physParse | 32210 | 6 | — | 0480-tools-1.js |
| physSolve | 32217 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32257 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32458 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32459 | 1 | — | 0480-tools-1.js |
| prRng | 32462 | 5 | — | 0480-tools-1.js |
| prGcd | 32467 | 1 | — | 0480-tools-1.js |
| prQ | 32468 | 1 | — | 0480-tools-1.js |
| prQtext | 32469 | 1 | — | 0480-tools-1.js |
| prPoly | 32472 | 9 | — | 0480-tools-1.js |
| prMake | 32482 | 75 | — | 0480-tools-1.js |
| prSteps | 32558 | 1 | — | 0480-tools-1.js |
| prAsk | 32559 | 6 | — | 0480-tools-1.js |
| prAnswer | 32566 | 8 | — | 0480-tools-1.js |
| prParts | 32575 | 7 | — | 0480-tools-1.js |
| prJudge | 32583 | 23 | — | 0480-tools-1.js |
| prHint | 32607 | 11 | — | 0480-tools-1.js |
| prRedo | 32618 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32619 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32620 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32624 | 2 | — | 0480-tools-1.js |
| prIsIT | 32626 | 1 | — | 0480-tools-1.js |
| prSub | 32627 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32628 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32629 | 76 | — | 0480-tools-1.js |
| prAskIT | 32705 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32731 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32743 | 18 | — | 0480-tools-1.js |
| prHintIT | 32762 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32790 | 32 | — | 0480-tools-1.js |
| itGoName | 32938 | 6 | — | 0490-tools-2.js |
| itGo | 32944 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32949 | 23 | — | 0490-tools-2.js |
| openITIndex | 32972 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32986 | 13 | — | 0490-tools-2.js |
| prPrint | 32999 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33009 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33119 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33203 | 1 | — | 0490-tools-2.js |
| cardOf | 33212 | 1 | — | 0490-tools-2.js |
| levelName | 33213 | 1 | — | 0490-tools-2.js |
| openLearn | 33214 | 30 | — | 0490-tools-2.js |
| cardGraph | 33245 | 34 | — | 0490-tools-2.js |
| cardExample | 33283 | 18 | — | 0490-tools-2.js |
| cardSection | 33301 | 1 | — | 0490-tools-2.js |
| symLearned | 33318 | 1 | — | 0490-tools-2.js |
| symDictInto | 33319 | 26 | — | 0490-tools-2.js |
| symExample | 33349 | 7 | — | 0490-tools-2.js |
| symSlider | 33357 | 25 | — | 0490-tools-2.js |
| openSymCard | 33383 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33410 | 33 | — | 0490-tools-2.js |
| openCard | 33444 | 34 | — | 0490-tools-2.js |
| autoArgs | 33479 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33489 | 27 | — | 0490-tools-2.js |
| keyWhere | 33520 | 8 | — | 0490-tools-2.js |
| howShown | 33528 | 1 | — | 0490-tools-2.js |
| howGo | 33529 | 1 | — | 0490-tools-2.js |
| howRow | 33530 | 9 | — | 0490-tools-2.js |
| cardForLine | 33540 | 24 | — | 0490-tools-2.js |
| cardKeys | 33565 | 1 | — | 0490-tools-2.js |
| cardHow | 33570 | 7 | — | 0490-tools-2.js |
| lsE | 33578 | 1 | — | 0490-tools-2.js |
| lsS | 33579 | 1 | — | 0490-tools-2.js |
| lessonFill | 33590 | 10 | — | 0490-tools-2.js |
| prHow | 33601 | 1 | — | 0490-tools-2.js |
| unitSheet | 33604 | 10 | — | 0490-tools-2.js |
| newestLine | 33617 | 1 | — | 0490-tools-2.js |
| openToolId | 33618 | 1 | — | 0490-tools-2.js |
| open3dTry | 33619 | 7 | — | 0490-tools-2.js |
| needLine | 33626 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33627 | 36 | — | 0490-tools-2.js |
| openAppCard | 33663 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33682 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33687 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33695 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33707 | 8 | — | 0500-lists.js |
| openLists | 33715 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33725 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33789 | 2 | — | 0510-result-actions.js |
| copyActs | 33791 | 1 | — | 0510-result-actions.js |
| valueSheet | 33792 | 6 | — | 0510-result-actions.js |
| resultSheet | 33801 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33815 | 7 | — | 0510-result-actions.js |
| keepResult | 33828 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34002 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34207 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34244 | 10 | — | 0520-settings.js |
| fitBar | 34260 | 8 | — | 0520-settings.js |
| fitEntry | 34278 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34294 | 10 | — | 0520-settings.js |
| precisionSheet | 34305 | 14 | — | 0520-settings.js |
| cycle | 34319 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34345 | 5 | — | 0530-about.js |
| shareApp | 34351 | 6 | — | 0530-about.js |
| sendFeedback | 34359 | 9 | — | 0530-about.js |
| openAbout | 34368 | 51 | — | 0530-about.js |
| loadLicenses | 34420 | 10 | — | 0530-about.js |
| openLicenses | 34430 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34460 | 1 | — | 0540-pro.js |
| proPrompt | 34466 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34503 | 5 | — | 0540-pro.js |
| openTerms | 34511 | 1 | — | 0540-pro.js |
| cautionLine | 34517 | 4 | — | 0540-pro.js |
| joinSentences | 34522 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34527 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34539 | 1 | — | 0540-pro.js |
| PRO_LINE | 34541 | 24 | — | 0540-pro.js |
| PRO_INFO | 34566 | 32 | — | 0540-pro.js |
| proFeatures | 34602 | 7 | — | 0540-pro.js |
| proIco | 34632 | 6 | — | 0540-pro.js |
| freeFeatures | 34639 | 6 | — | 0540-pro.js |
| openPro | 34645 | 7 | — | 0540-pro.js |
| proStrip | 34656 | 18 | — | 0540-pro.js |
| fillPro | 34674 | 78 | — | 0540-pro.js |
| buyPro | 34752 | 4 | — | 0540-pro.js |
| restorePro | 34756 | 5 | — | 0540-pro.js |
| proChanged | 34762 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34778 | 30 | — | 0550-export.js |
| plainNumber | 34813 | 4 | — | 0550-export.js |
| clearHistImport | 34825 | 4 | histImport | 0550-export.js |
| importHistory | 34829 | 6 | histImport | 0550-export.js |
| csvContext | 34850 | 6 | — | 0550-export.js |
| readContext | 34856 | 13 | — | 0550-export.js |
| mapSnapshot | 34869 | 1 | — | 0550-export.js |
| fitFormOk | 34874 | 1 | — | 0550-export.js |
| histArith | 34880 | 28 | — | 0550-export.js |
| histValueOk | 34908 | 1 | — | 0550-export.js |
| histDec | 34916 | 1 | — | 0550-export.js |
| histKindCell | 34924 | 1 | — | 0550-export.js |
| histValueCell | 34931 | 1 | — | 0550-export.js |
| histSolFits | 34934 | 9 | — | 0550-export.js |
| histValueFits | 34946 | 21 | — | 0550-export.js |
| histToolFromFile | 34971 | 15 | — | 0550-export.js |
| histKeyExpr | 34987 | 1 | — | 0550-export.js |
| histFromComma | 34989 | 7 | — | 0550-export.js |
| histFromFile | 35000 | 6 | — | 0550-export.js |
| histExprFromFile | 35009 | 4 | — | 0550-export.js |
| histMinute | 35015 | 1 | — | 0550-export.js |
| histFileSame | 35028 | 23 | — | 0550-export.js |
| histAnswerKey | 35054 | 6 | — | 0550-export.js |
| histSameLine | 35063 | 2 | — | 0550-export.js |
| renumberRead | 35069 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35084 | 6 | — | 0550-export.js |
| parseHistoryFile | 35091 | 91 | — | 0550-export.js |
| histCsvKey | 35207 | 1 | — | 0550-export.js |
| readHistoryFile | 35216 | 85 | histPinned | 0550-export.js |
| historyFileText | 35305 | 1 | — | 0550-export.js |
| exportHistory | 35308 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35339 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35344 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35352 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35362 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35368 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35377 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35395 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35425 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35448 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35455 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35490 | 7 | — | 0570-back-pause.js |
| resetKeys | 35501 | 5 | — | 0570-back-pause.js |
| resetSheet | 35506 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35531 | 12 | — | 0570-back-pause.js |
| undoReady | 35545 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35549 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35551 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35554 | 7 | — | 0570-back-pause.js |
| resetAll | 35561 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35591 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35600 | 23 | — | 0570-back-pause.js |
| defsOf | 35623 | 1 | — | 0570-back-pause.js |
| namesGone | 35625 | 10 | — | 0570-back-pause.js |
| putBackLater | 35638 | 7 | — | 0570-back-pause.js |
| lostSheet | 35647 | 10 | — | 0570-back-pause.js |
| resetUndo | 35657 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35718 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35727 | 4 | — | 0570-back-pause.js |
| plainObj | 35731 | 1 | — | 0570-back-pause.js |
| keptInner | 35733 | 1 | — | 0570-back-pause.js |
| nameOk | 35735 | 1 | — | 0570-back-pause.js |
| textOk | 35736 | 1 | — | 0570-back-pause.js |
| defVarOk | 35737 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35738 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35741 | 2 | — | 0570-back-pause.js |
| backupValue | 35744 | 56 | — | 0570-back-pause.js |
| backupCheck | 35803 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35852 | 4 | — | 0570-back-pause.js |
| utf8Size | 35877 | 10 | — | 0570-back-pause.js |
| megabytes | 35887 | 1 | — | 0570-back-pause.js |
| groupedInt | 35888 | 1 | — | 0570-back-pause.js |
| backupOver | 35890 | 35 | — | 0570-back-pause.js |
| backupData | 35926 | 24 | — | 0570-back-pause.js |
| backupExport | 35950 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35987 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36001 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36019 | 13 | — | 0570-back-pause.js |
| backupArrived | 36033 | 7 | — | 0570-back-pause.js |
| backupSheet | 36041 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36071 | 1 | — | 0570-back-pause.js |
| defineEach | 36073 | 12 | — | 0570-back-pause.js |
| backupApply | 36085 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36134 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36135 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36168 | 3 | — | 0580-boot.js |
| activeSkin | 36171 | 1 | — | 0580-boot.js |
| skinFace | 36173 | 6 | — | 0580-boot.js |
| openSettingAt | 36180 | 8 | — | 0580-boot.js |
| openThemes | 36189 | 5 | — | 0580-boot.js |
| closeSkinTip | 36199 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36200 | 21 | skinTip | 0580-boot.js |
| tellBars | 36224 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36234 | 7 | — | 0580-boot.js |
| addKeyHint | 36242 | 4 | — | 0580-boot.js |
| syncKeyHints | 36246 | 6 | — | 0580-boot.js |
| fitKeyHints | 36254 | 13 | — | 0580-boot.js |
| applyTheme | 36268 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36299 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36323 | 20 | — | 0580-boot.js |
| chooseLanguage | 36346 | 5 | — | 0580-boot.js |
| langAutoLabel | 36352 | 5 | — | 0580-boot.js |
| langAutoNote | 36357 | 1 | — | 0580-boot.js |
| setLanguage | 36358 | 25 | — | 0580-boot.js |
| boot | 36407 | 28 | — | 0580-boot.js |
| startupMark | 36440 | 8 | — | 0580-boot.js |
| startEngine | 36448 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
