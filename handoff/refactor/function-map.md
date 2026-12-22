# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,501、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22706 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30510 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29539 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24091 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22450 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5152 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27398 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25517 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33998 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16262 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13376 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21536 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24735 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32256 | 193 | tools | 0480-tools-1.js |
| openWhole | 8852 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18855 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20529 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31248 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19620 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16485 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21328 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29139 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11160 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25826 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32014 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17050 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16007 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15761 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14056 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21002 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11322 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1582 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2573 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27631 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1456 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10594 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1589 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2079 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2314 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25999 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7989 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2538 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26127 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29412 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1586 | 46 | 2 | keepLine, releaseKept |
| histSel | 1564 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1591 | 7 | 2 | liveCell, liveCellOff |
| page | 1873 | 7 | 2 | setPage, settingsChanged |
| sugData | 12233 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36129 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1564 | 4 | 2 | closeNews, showNews |
| memory | 1566 | 4 | 2 | memAdd, memOp |
| fromBand | 1592 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5129 | 3 | 2 | commit, commitWork |
| stopping | 5129 | 3 | 2 | commit, commitWork |
| skinTip | 36194 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1564 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1591 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1662 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1590 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5129 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11693 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12233 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34818 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26842 | 4 | 1 | digitsMark |
| histReveal | 1595 | 3 | 1 | revealHistLine |
| pinch | 1722 | 3 | 1 | bindPinch |
| engineName | 34331 | 3 | 1 | startEngine |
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
| keepWithOpts | 8589 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8601 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8604 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8624 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8630 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8631 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8638 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8667 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8668 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8672 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8692 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8805 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8852 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9041 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9106 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9138 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9158 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10270 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10282 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10305 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10308 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10312 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10329 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10333 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10334 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10346 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10357 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10419 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10458 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10578 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10620 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10627 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10628 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10641 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10642 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10643 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10649 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10675 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10683 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10749 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10791 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10800 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10809 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10818 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10828 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10842 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10858 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10863 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10875 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10876 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10877 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10879 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10882 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10889 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10901 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10902 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10904 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10913 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10916 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10927 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10928 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10945 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10961 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10976 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10990 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10991 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10993 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11040 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11058 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11066 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11087 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11088 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11099 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11112 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11146 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11160 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11314 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11323 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11341 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11350 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11371 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11377 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11398 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11404 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11414 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11429 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11461 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11466 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11505 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11534 | 17 | — | 0150-a-line-of-the.js |
| panel | 11553 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11598 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11665 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11673 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11694 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11699 | 14 | — | 0160-examples.js |
| runStarter | 11713 | 6 | nextOpts | 0160-examples.js |
| useExample | 11863 | 5 | — | 0160-examples.js |
| openExamples | 11868 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11902 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11937 | 7 | — | 0170-catalogs.js |
| catName | 11981 | 1 | — | 0170-catalogs.js |
| openCatalog | 12100 | 73 | — | 0170-catalogs.js |
| catalogRow | 12173 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12206 | 11 | — | 0170-catalogs.js |
| useItem | 12217 | 5 | — | 0170-catalogs.js |
| unitText | 12259 | 5 | — | 0170-catalogs.js |
| loadSugData | 12264 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12271 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12299 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12315 | 15 | — | 0170-catalogs.js |
| unitsIn | 12332 | 14 | — | 0170-catalogs.js |
| unitNote | 12346 | 1 | — | 0170-catalogs.js |
| conversionChips | 12348 | 13 | — | 0170-catalogs.js |
| nameChips | 12363 | 40 | — | 0170-catalogs.js |
| unitCategory | 12404 | 4 | — | 0170-catalogs.js |
| showSuggest | 12408 | 11 | — | 0170-catalogs.js |
| applySuggest | 12420 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12441 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12483 | 62 | — | 0170-catalogs.js |
| argContext | 12550 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12568 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12604 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12632 | 1 | — | 0180-plot.js |
| topParts | 12634 | 12 | — | 0180-plot.js |
| topEquals | 12647 | 9 | — | 0180-plot.js |
| lineItems | 12659 | 28 | — | 0180-plot.js |
| equal2dKey | 12691 | 1 | — | 0180-plot.js |
| equal2dFor | 12692 | 9 | — | 0180-plot.js |
| plotItems | 12701 | 7 | — | 0180-plot.js |
| itemDefines | 12711 | 1 | — | 0180-plot.js |
| boxKind | 12725 | 1 | — | 0180-plot.js |
| tRange | 12727 | 1 | — | 0180-plot.js |
| sampleCurve | 12729 | 27 | — | 0180-plot.js |
| marchCells | 12758 | 48 | — | 0180-plot.js |
| gridAxis | 12806 | 1 | — | 0180-plot.js |
| computeImplicit | 12808 | 50 | — | 0180-plot.js |
| implicitWindow | 12859 | 8 | — | 0180-plot.js |
| shownExpr | 12870 | 1 | — | 0180-plot.js |
| setItems | 12871 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12912 | 1 | — | 0190-sliders.js |
| sliderLetters | 12914 | 13 | — | 0190-sliders.js |
| withSliders | 12928 | 4 | — | 0190-sliders.js |
| sliderOf | 12935 | 9 | — | 0190-sliders.js |
| sliderSet | 12944 | 5 | — | 0190-sliders.js |
| sliderValues | 12949 | 5 | — | 0190-sliders.js |
| sliderShown | 12954 | 1 | — | 0190-sliders.js |
| sliderBox | 12957 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13083 | 22 | — | 0190-sliders.js |
| sliderGif | 13107 | 39 | — | 0190-sliders.js |
| frameWithBand | 13147 | 12 | — | 0190-sliders.js |
| closedCurve | 13161 | 6 | — | 0190-sliders.js |
| selfCrossings | 13173 | 35 | — | 0190-sliders.js |
| crossesItself | 13208 | 38 | — | 0190-sliders.js |
| overlapShare | 13249 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13285 | 1 | — | 0190-sliders.js |
| curveValue | 13286 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13302 | 23 | — | 0190-sliders.js |
| computeCurves | 13325 | 12 | — | 0190-sliders.js |
| curvesBox | 13338 | 8 | — | 0190-sliders.js |
| drawCurves | 13346 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13366 | 10 | — | 0190-sliders.js |
| openPlot | 13376 | 200 | — | 0190-sliders.js |
| openPlotWith | 13584 | 30 | — | 0190-sliders.js |
| askEngine | 13620 | 4 | — | 0190-sliders.js |
| numValue | 13628 | 4 | — | 0190-sliders.js |
| exactText | 13633 | 4 | — | 0190-sliders.js |
| applyPending | 13638 | 45 | — | 0190-sliders.js |
| compute | 13683 | 92 | — | 0190-sliders.js |
| autoView | 13775 | 50 | — | 0190-sliders.js |
| ctlRoom | 13826 | 4 | — | 0190-sliders.js |
| withoutRoom | 13831 | 5 | — | 0190-sliders.js |
| gifRoom | 13837 | 5 | — | 0190-sliders.js |
| niceStep | 13842 | 6 | — | 0190-sliders.js |
| engineNum | 13849 | 3 | — | 0190-sliders.js |
| fmt | 13853 | 7 | — | 0190-sliders.js |
| gridValues | 13862 | 8 | — | 0190-sliders.js |
| viewOk | 13871 | 4 | — | 0190-sliders.js |
| draw | 13875 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13986 | 27 | — | 0190-sliders.js |
| shortValue | 14015 | 10 | — | 0190-sliders.js |
| zoom | 14025 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14056 | 134 | — | 0190-sliders.js |
| showPoint | 14190 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14216 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14265 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14266 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14271 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14287 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14291 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14292 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14307 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14336 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14346 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14367 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14426 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14435 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14446 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14457 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14468 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14493 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14508 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14529 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14536 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14543 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14562 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14582 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14595 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14624 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14629 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14642 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14650 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14652 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14671 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14694 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14700 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14708 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14727 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14758 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14770 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14783 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14785 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14790 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14796 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14797 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14799 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14800 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14807 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14825 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14852 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14920 | 56 | — | 0230-area.js |
| syncAreaBox | 14977 | 8 | — | 0230-area.js |
| setAreaOpen | 14987 | 11 | — | 0230-area.js |
| revToggled | 15000 | 11 | — | 0230-area.js |
| revFailed | 15019 | 6 | — | 0230-area.js |
| revLit | 15025 | 1 | — | 0230-area.js |
| revTo3d | 15026 | 25 | — | 0230-area.js |
| revHint | 15053 | 13 | — | 0230-area.js |
| revReady | 15068 | 7 | — | 0230-area.js |
| buildShapes | 15079 | 27 | — | 0230-area.js |
| buildShapes2d | 15106 | 1 | — | 0230-area.js |
| drawShape2d | 15109 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15120 | 19 | — | 0230-area.js |
| areaG | 15139 | 1 | — | 0230-area.js |
| areaTyped | 15143 | 1 | — | 0230-area.js |
| areaPairChanged | 15144 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15211 | 16 | — | 0230-area.js |
| findCrossings | 15231 | 34 | — | 0230-area.js |
| crossingsOver | 15268 | 12 | — | 0230-area.js |
| niceNumber | 15282 | 14 | — | 0230-area.js |
| short | 15296 | 1 | — | 0230-area.js |
| numberPart | 15298 | 4 | — | 0230-area.js |
| splitRoots | 15303 | 8 | — | 0230-area.js |
| computeArea | 15314 | 10 | — | 0230-area.js |
| areaKey | 15325 | 4 | — | 0230-area.js |
| showAreaMode | 15329 | 7 | — | 0230-area.js |
| setAreaMode | 15336 | 11 | — | 0230-area.js |
| revealArea | 15348 | 9 | — | 0230-area.js |
| computeAreaOnly | 15358 | 75 | — | 0230-area.js |
| seriesY | 15435 | 11 | — | 0230-area.js |
| drawArea | 15446 | 88 | — | 0230-area.js |
| fmtK | 15535 | 5 | — | 0230-area.js |
| revState | 15541 | 4 | — | 0230-area.js |
| revUndoable | 15545 | 12 | — | 0230-area.js |
| revRestore | 15557 | 7 | — | 0230-area.js |
| revOpen | 15565 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15584 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15585 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15587 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15592 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15604 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15607 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15621 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15655 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15662 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15670 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15690 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15700 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15704 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15759 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15761 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15899 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15926 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16007 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16151 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16183 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16196 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16212 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16213 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16215 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16227 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16240 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16247 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16251 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16262 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16468 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16485 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16651 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16669 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16672 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16696 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16716 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16723 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16748 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16761 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16827 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16941 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16976 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16989 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17019 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17041 | 1 | — | 0260-volume.js |
| shapeTo3d | 17043 | 7 | — | 0260-volume.js |
| buildVolume3d | 17050 | 143 | — | 0260-volume.js |
| volumeAuto | 17195 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17207 | 6 | — | 0260-volume.js |
| drawSphere | 17215 | 25 | — | 0260-volume.js |
| clearVolume | 17241 | 8 | — | 0260-volume.js |
| setVolumeShade | 17251 | 15 | — | 0260-volume.js |
| solidNow | 17274 | 7 | — | 0260-volume.js |
| showSolidValues | 17281 | 17 | — | 0260-volume.js |
| solidRefresh | 17299 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17304 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17311 | 30 | — | 0260-volume.js |
| volumeSetup | 17342 | 10 | — | 0260-volume.js |
| realRegion | 17362 | 10 | — | 0260-volume.js |
| findRealRegion | 17372 | 58 | — | 0260-volume.js |
| signChanges | 17431 | 9 | — | 0260-volume.js |
| polar | 17440 | 1 | — | 0260-volume.js |
| regionExpr | 17443 | 6 | — | 0260-volume.js |
| regionNumeric | 17451 | 10 | — | 0260-volume.js |
| regionDigits | 17462 | 1 | — | 0260-volume.js |
| regionExact | 17468 | 1 | — | 0260-volume.js |
| regionIntegral | 17471 | 9 | — | 0260-volume.js |
| aboutValue | 17481 | 1 | — | 0260-volume.js |
| computeVolume | 17484 | 32 | — | 0260-volume.js |
| encOffer | 17519 | 9 | — | 0260-volume.js |
| computeSurface | 17530 | 64 | — | 0260-volume.js |
| encD | 17617 | 1 | — | 0260-volume.js |
| encGrid | 17619 | 5 | — | 0260-volume.js |
| encParts | 17625 | 22 | — | 0260-volume.js |
| encEdge | 17649 | 14 | — | 0260-volume.js |
| nearSimples | 17664 | 12 | — | 0260-volume.js |
| nearSimple | 17676 | 1 | — | 0260-volume.js |
| shiftSq | 17678 | 1 | — | 0260-volume.js |
| encValues | 17680 | 1 | — | 0260-volume.js |
| encRound | 17682 | 39 | — | 0260-volume.js |
| encRect | 17723 | 33 | — | 0260-volume.js |
| encSum | 17758 | 28 | — | 0260-volume.js |
| encNumeric | 17788 | 6 | — | 0260-volume.js |
| encText | 17795 | 12 | — | 0260-volume.js |
| encExpr | 17809 | 13 | — | 0260-volume.js |
| encIntegral | 17824 | 20 | — | 0260-volume.js |
| encRegion | 17847 | 34 | — | 0260-volume.js |
| computeEnclosed | 17882 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17972 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17973 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17986 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17998 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18019 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18021 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18120 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18192 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18209 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18209 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18211 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18218 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18233 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18241 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18247 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18281 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18291 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18303 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18387 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18393 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18402 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18475 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18477 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18486 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18511 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18542 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18608 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18628 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18641 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18652 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18653 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18659 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18709 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18710 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18716 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18740 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18749 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18780 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18787 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18790 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18797 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18815 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18819 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18842 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18849 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18854 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18855 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19038 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19051 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19101 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19109 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19125 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19159 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19177 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19178 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19185 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19191 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19203 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19208 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19223 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19242 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19263 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19313 | 10 | — | 0290-3d-plot-1.js |
| labText | 19324 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19327 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19328 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19339 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19354 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19359 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19378 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19393 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19422 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19424 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19426 | 1 | — | 0290-3d-plot-1.js |
| digits | 19428 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19438 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19442 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19449 | 29 | — | 0290-3d-plot-1.js |
| digText | 19479 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19488 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19490 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19492 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19496 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19508 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19588 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19597 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19613 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19620 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19789 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19816 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19845 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19866 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19878 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19891 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19904 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19964 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19967 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19996 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20074 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20105 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20147 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20193 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20200 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20206 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20215 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20220 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20226 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20227 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20228 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20232 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20233 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20234 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20242 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20294 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20318 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20375 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20405 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20436 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20460 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20467 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20522 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20529 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20740 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20759 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20802 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20805 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20806 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20808 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20812 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20818 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20933 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20982 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21002 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21137 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21150 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21207 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21328 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21493 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21536 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21736 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21757 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21759 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21770 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21789 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21820 | 1 | — | 0310-3d-plot-3.js |
| pp | 21822 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21825 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21832 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21842 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21849 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21887 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21927 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21935 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21942 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21972 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21974 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21981 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21998 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22012 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22087 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22202 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22272 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22301 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22354 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22379 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22438 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22450 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22702 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22706 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23489 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23502 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23523 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23554 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23774 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23775 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23777 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23786 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23792 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23793 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23799 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23811 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23857 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23871 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23891 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23914 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23938 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23959 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23974 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24019 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24029 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24052 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24065 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24091 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24620 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24626 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24628 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24647 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24705 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24709 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24715 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24723 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24735 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24937 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24940 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24943 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24944 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24945 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24971 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24978 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24990 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24999 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25019 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25042 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25048 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25052 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25071 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25109 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25153 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25187 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25189 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25190 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25196 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25198 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25210 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25223 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25235 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25246 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25265 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25278 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25300 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25307 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25319 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25324 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25369 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25397 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25412 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25449 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25517 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25730 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25755 | 14 | — | 0380-user-definitions.js |
| noteNames | 25770 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25786 | 26 | — | 0380-user-definitions.js |
| renameDef | 25816 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25825 | 1 | — | 0380-user-definitions.js |
| openDefs | 25826 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25973 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25981 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26000 | 9 | — | 0390-exchange-rates.js |
| openRates | 26009 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26043 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26053 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26054 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26063 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26074 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26084 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26128 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26149 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26161 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26174 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26187 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26188 | 28 | — | 0400-history-search-selection.js |
| selKey | 26221 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26222 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26246 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26271 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26279 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26307 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26315 | 12 | — | 0400-history-search-selection.js |
| selMore | 26327 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26400 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26405 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26417 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26418 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26434 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26443 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26468 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26493 | 12 | — | 0410-memory-keys.js |
| showMemory | 26505 | 6 | — | 0410-memory-keys.js |
| memOp | 26517 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26534 | 3 | — | 0410-memory-keys.js |
| memAdd | 26537 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26587 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26604 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26614 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26620 | 5 | — | 0420-what-is-new.js |
| closeNews | 26627 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26628 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26673 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26696 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26697 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26700 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26711 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26713 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26742 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26752 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26757 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26766 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26816 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26818 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26834 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26843 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26852 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26870 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26892 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26910 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26919 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26936 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26939 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26945 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26954 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26964 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26975 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26999 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27020 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27021 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27035 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27041 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27047 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27062 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27166 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27173 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27201 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27207 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27216 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27223 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27232 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27237 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27242 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27243 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27244 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27253 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27258 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27269 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27276 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27300 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27303 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27320 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27351 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27358 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27361 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27364 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27368 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27379 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27398 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27616 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27634 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27636 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27644 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27647 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27656 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27663 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27670 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27698 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27699 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27703 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27715 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27729 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27791 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27824 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27913 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27926 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27959 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28022 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28024 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28060 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28067 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28069 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28075 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28081 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28087 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28091 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28093 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28106 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28120 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28181 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28191 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28201 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28304 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28379 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28429 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28502 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28542 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28547 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28553 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28611 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28618 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28620 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28641 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28642 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28648 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28694 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28713 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28719 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28725 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28771 | 1 | — | 0450-conversion.js |
| fuelFrom | 28772 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28775 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28794 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28796 | 5 | — | 0460-statistics-1.js |
| statNum | 28802 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28817 | 5 | — | 0460-statistics-1.js |
| statVal | 28826 | 4 | — | 0460-statistics-1.js |
| statPlain | 28838 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28849 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28861 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28873 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28886 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28893 | 4 | — | 0460-statistics-1.js |
| statMedian | 28903 | 1 | — | 0460-statistics-1.js |
| statSum | 28907 | 5 | — | 0460-statistics-1.js |
| statOne | 28913 | 17 | — | 0460-statistics-1.js |
| allSame | 28933 | 1 | — | 0460-statistics-1.js |
| statLine | 28936 | 17 | — | 0460-statistics-1.js |
| statR2 | 28955 | 10 | — | 0460-statistics-1.js |
| statModels | 28966 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29085 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29095 | 14 | — | 0460-statistics-1.js |
| slipKey | 29137 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29139 | 155 | — | 0460-statistics-1.js |
| importDecode | 29309 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29326 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29347 | 7 | — | 0460-statistics-1.js |
| importParse | 29355 | 33 | — | 0460-statistics-1.js |
| importFailText | 29388 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29399 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29414 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29489 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29513 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29519 | 2 | — | 0460-statistics-1.js |
| noteWord | 29523 | 1 | — | 0460-statistics-1.js |
| noteUses | 29525 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29539 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30215 | 9 | — | 0460-statistics-1.js |
| DISTS | 30225 | 7 | — | 0460-statistics-1.js |
| distCheck | 30234 | 7 | — | 0460-statistics-1.js |
| distPdf | 30242 | 14 | — | 0460-statistics-1.js |
| distMoments | 30277 | 7 | — | 0470-statistics-2.js |
| distRange | 30284 | 8 | — | 0470-statistics-2.js |
| distExpr | 30298 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30315 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30358 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30386 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30402 | 8 | — | 0470-statistics-2.js |
| tickNum | 30410 | 1 | — | 0470-statistics-2.js |
| binStep | 30414 | 10 | — | 0470-statistics-2.js |
| statPoly | 30425 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30446 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30448 | 1 | — | 0470-statistics-2.js |
| statsNow | 30454 | 1 | — | 0470-statistics-2.js |
| statsWith | 30461 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30473 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30496 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30510 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31248 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31625 | 1 | — | 0480-tools-1.js |
| toolMatches | 31626 | 6 | — | 0480-tools-1.js |
| toolTexts | 31637 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31650 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31659 | 4 | — | 0480-tools-1.js |
| toolMoment | 31668 | 1 | — | 0480-tools-1.js |
| toolCopy | 31669 | 1 | — | 0480-tools-1.js |
| toolKeep | 31670 | 1 | — | 0480-tools-1.js |
| toolMemo | 31672 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31673 | 1 | — | 0480-tools-1.js |
| itApi | 31674 | 8 | — | 0480-tools-1.js |
| loadCAD | 31683 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31689 | 4 | — | 0480-tools-1.js |
| cadApi | 31693 | 12 | — | 0480-tools-1.js |
| openCAD | 31705 | 4 | — | 0480-tools-1.js |
| pickCad | 31711 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31736 | 8 | — | 0480-tools-1.js |
| cadArrived | 31744 | 26 | — | 0480-tools-1.js |
| loadAR | 31771 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31774 | 4 | — | 0480-tools-1.js |
| arApi | 31780 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31787 | 3 | — | 0480-tools-1.js |
| loadTech | 31793 | 4 | — | 0480-tools-1.js |
| jsonOf | 31797 | 1 | — | 0480-tools-1.js |
| techApi | 31798 | 23 | — | 0480-tools-1.js |
| openTech | 31821 | 3 | — | 0480-tools-1.js |
| addToolLine | 31826 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31840 | 1 | — | 0480-tools-1.js |
| itKindOf | 31845 | 15 | — | 0480-tools-1.js |
| itWork | 31860 | 4 | — | 0480-tools-1.js |
| itPreview | 31865 | 8 | — | 0480-tools-1.js |
| itCommit | 31874 | 8 | — | 0480-tools-1.js |
| updateItBand | 31885 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31901 | 3 | — | 0480-tools-1.js |
| useTool | 31904 | 11 | — | 0480-tools-1.js |
| toolRow | 31915 | 5 | — | 0480-tools-1.js |
| openTools | 31920 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31986 | 2 | — | 0480-tools-1.js |
| PV | 31989 | 23 | — | 0480-tools-1.js |
| PHYS | 32014 | 144 | — | 0480-tools-1.js |
| sigDigits | 32159 | 8 | — | 0480-tools-1.js |
| sigRound | 32169 | 13 | — | 0480-tools-1.js |
| unitShow | 32183 | 1 | — | 0480-tools-1.js |
| supNum | 32184 | 1 | — | 0480-tools-1.js |
| unitDim | 32187 | 8 | — | 0480-tools-1.js |
| physValue | 32197 | 11 | — | 0480-tools-1.js |
| physParse | 32209 | 6 | — | 0480-tools-1.js |
| physSolve | 32216 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32256 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32457 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32458 | 1 | — | 0480-tools-1.js |
| prRng | 32461 | 5 | — | 0480-tools-1.js |
| prGcd | 32466 | 1 | — | 0480-tools-1.js |
| prQ | 32467 | 1 | — | 0480-tools-1.js |
| prQtext | 32468 | 1 | — | 0480-tools-1.js |
| prPoly | 32471 | 9 | — | 0480-tools-1.js |
| prMake | 32481 | 75 | — | 0480-tools-1.js |
| prSteps | 32557 | 1 | — | 0480-tools-1.js |
| prAsk | 32558 | 6 | — | 0480-tools-1.js |
| prAnswer | 32565 | 8 | — | 0480-tools-1.js |
| prParts | 32574 | 7 | — | 0480-tools-1.js |
| prJudge | 32582 | 23 | — | 0480-tools-1.js |
| prHint | 32606 | 11 | — | 0480-tools-1.js |
| prRedo | 32617 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32618 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32619 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32623 | 2 | — | 0480-tools-1.js |
| prIsIT | 32625 | 1 | — | 0480-tools-1.js |
| prSub | 32626 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32627 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32628 | 76 | — | 0480-tools-1.js |
| prAskIT | 32704 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32730 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32742 | 18 | — | 0480-tools-1.js |
| prHintIT | 32761 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32789 | 32 | — | 0480-tools-1.js |
| itGoName | 32937 | 6 | — | 0490-tools-2.js |
| itGo | 32943 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32948 | 23 | — | 0490-tools-2.js |
| openITIndex | 32971 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32985 | 13 | — | 0490-tools-2.js |
| prPrint | 32998 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33008 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33118 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33202 | 1 | — | 0490-tools-2.js |
| cardOf | 33211 | 1 | — | 0490-tools-2.js |
| levelName | 33212 | 1 | — | 0490-tools-2.js |
| openLearn | 33213 | 30 | — | 0490-tools-2.js |
| cardGraph | 33244 | 34 | — | 0490-tools-2.js |
| cardExample | 33282 | 18 | — | 0490-tools-2.js |
| cardSection | 33300 | 1 | — | 0490-tools-2.js |
| symLearned | 33317 | 1 | — | 0490-tools-2.js |
| symDictInto | 33318 | 26 | — | 0490-tools-2.js |
| symExample | 33348 | 7 | — | 0490-tools-2.js |
| symSlider | 33356 | 25 | — | 0490-tools-2.js |
| openSymCard | 33382 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33409 | 33 | — | 0490-tools-2.js |
| openCard | 33443 | 34 | — | 0490-tools-2.js |
| autoArgs | 33478 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33488 | 27 | — | 0490-tools-2.js |
| keyWhere | 33519 | 8 | — | 0490-tools-2.js |
| howShown | 33527 | 1 | — | 0490-tools-2.js |
| howGo | 33528 | 1 | — | 0490-tools-2.js |
| howRow | 33529 | 9 | — | 0490-tools-2.js |
| cardForLine | 33539 | 24 | — | 0490-tools-2.js |
| cardKeys | 33564 | 1 | — | 0490-tools-2.js |
| cardHow | 33569 | 7 | — | 0490-tools-2.js |
| lsE | 33577 | 1 | — | 0490-tools-2.js |
| lsS | 33578 | 1 | — | 0490-tools-2.js |
| lessonFill | 33589 | 10 | — | 0490-tools-2.js |
| prHow | 33600 | 1 | — | 0490-tools-2.js |
| unitSheet | 33603 | 10 | — | 0490-tools-2.js |
| newestLine | 33616 | 1 | — | 0490-tools-2.js |
| openToolId | 33617 | 1 | — | 0490-tools-2.js |
| open3dTry | 33618 | 7 | — | 0490-tools-2.js |
| needLine | 33625 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33626 | 36 | — | 0490-tools-2.js |
| openAppCard | 33662 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33681 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33686 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33694 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33706 | 8 | — | 0500-lists.js |
| openLists | 33714 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33724 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33788 | 2 | — | 0510-result-actions.js |
| copyActs | 33790 | 1 | — | 0510-result-actions.js |
| valueSheet | 33791 | 6 | — | 0510-result-actions.js |
| resultSheet | 33800 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33814 | 7 | — | 0510-result-actions.js |
| keepResult | 33826 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33998 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34203 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34240 | 10 | — | 0520-settings.js |
| fitBar | 34256 | 8 | — | 0520-settings.js |
| fitEntry | 34274 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34290 | 10 | — | 0520-settings.js |
| precisionSheet | 34301 | 14 | — | 0520-settings.js |
| cycle | 34315 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34341 | 5 | — | 0530-about.js |
| shareApp | 34347 | 6 | — | 0530-about.js |
| sendFeedback | 34355 | 9 | — | 0530-about.js |
| openAbout | 34364 | 51 | — | 0530-about.js |
| loadLicenses | 34416 | 10 | — | 0530-about.js |
| openLicenses | 34426 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34456 | 1 | — | 0540-pro.js |
| proPrompt | 34462 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34499 | 5 | — | 0540-pro.js |
| openTerms | 34507 | 1 | — | 0540-pro.js |
| cautionLine | 34513 | 4 | — | 0540-pro.js |
| joinSentences | 34518 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34523 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34535 | 1 | — | 0540-pro.js |
| PRO_LINE | 34537 | 24 | — | 0540-pro.js |
| PRO_INFO | 34562 | 32 | — | 0540-pro.js |
| proFeatures | 34598 | 7 | — | 0540-pro.js |
| proIco | 34628 | 6 | — | 0540-pro.js |
| freeFeatures | 34635 | 6 | — | 0540-pro.js |
| openPro | 34641 | 7 | — | 0540-pro.js |
| proStrip | 34652 | 18 | — | 0540-pro.js |
| fillPro | 34670 | 78 | — | 0540-pro.js |
| buyPro | 34748 | 4 | — | 0540-pro.js |
| restorePro | 34752 | 5 | — | 0540-pro.js |
| proChanged | 34758 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34774 | 30 | — | 0550-export.js |
| plainNumber | 34809 | 4 | — | 0550-export.js |
| clearHistImport | 34821 | 4 | histImport | 0550-export.js |
| importHistory | 34825 | 6 | histImport | 0550-export.js |
| csvContext | 34846 | 6 | — | 0550-export.js |
| readContext | 34852 | 13 | — | 0550-export.js |
| mapSnapshot | 34865 | 1 | — | 0550-export.js |
| fitFormOk | 34870 | 1 | — | 0550-export.js |
| histArith | 34876 | 28 | — | 0550-export.js |
| histValueOk | 34904 | 1 | — | 0550-export.js |
| histDec | 34912 | 1 | — | 0550-export.js |
| histKindCell | 34920 | 1 | — | 0550-export.js |
| histValueCell | 34927 | 1 | — | 0550-export.js |
| histSolFits | 34930 | 9 | — | 0550-export.js |
| histValueFits | 34942 | 21 | — | 0550-export.js |
| histToolFromFile | 34967 | 15 | — | 0550-export.js |
| histKeyExpr | 34983 | 1 | — | 0550-export.js |
| histFromComma | 34985 | 7 | — | 0550-export.js |
| histFromFile | 34996 | 6 | — | 0550-export.js |
| histExprFromFile | 35005 | 4 | — | 0550-export.js |
| histMinute | 35011 | 1 | — | 0550-export.js |
| histFileSame | 35024 | 23 | — | 0550-export.js |
| histAnswerKey | 35050 | 6 | — | 0550-export.js |
| histSameLine | 35059 | 2 | — | 0550-export.js |
| renumberRead | 35065 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35080 | 6 | — | 0550-export.js |
| parseHistoryFile | 35087 | 91 | — | 0550-export.js |
| histCsvKey | 35203 | 1 | — | 0550-export.js |
| readHistoryFile | 35212 | 85 | histPinned | 0550-export.js |
| historyFileText | 35301 | 1 | — | 0550-export.js |
| exportHistory | 35304 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35335 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35340 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35348 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35358 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35364 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35373 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35391 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35421 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35444 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35451 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35486 | 7 | — | 0570-back-pause.js |
| resetKeys | 35497 | 5 | — | 0570-back-pause.js |
| resetSheet | 35502 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35527 | 12 | — | 0570-back-pause.js |
| undoReady | 35541 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35545 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35547 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35550 | 7 | — | 0570-back-pause.js |
| resetAll | 35557 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35587 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35596 | 23 | — | 0570-back-pause.js |
| defsOf | 35619 | 1 | — | 0570-back-pause.js |
| namesGone | 35621 | 10 | — | 0570-back-pause.js |
| putBackLater | 35634 | 7 | — | 0570-back-pause.js |
| lostSheet | 35643 | 10 | — | 0570-back-pause.js |
| resetUndo | 35653 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35714 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35723 | 4 | — | 0570-back-pause.js |
| plainObj | 35727 | 1 | — | 0570-back-pause.js |
| keptInner | 35729 | 1 | — | 0570-back-pause.js |
| nameOk | 35731 | 1 | — | 0570-back-pause.js |
| textOk | 35732 | 1 | — | 0570-back-pause.js |
| defVarOk | 35733 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35734 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35737 | 2 | — | 0570-back-pause.js |
| backupValue | 35740 | 56 | — | 0570-back-pause.js |
| backupCheck | 35799 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35848 | 4 | — | 0570-back-pause.js |
| utf8Size | 35873 | 10 | — | 0570-back-pause.js |
| megabytes | 35883 | 1 | — | 0570-back-pause.js |
| groupedInt | 35884 | 1 | — | 0570-back-pause.js |
| backupOver | 35886 | 35 | — | 0570-back-pause.js |
| backupData | 35922 | 24 | — | 0570-back-pause.js |
| backupExport | 35946 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35983 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35997 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36015 | 13 | — | 0570-back-pause.js |
| backupArrived | 36029 | 7 | — | 0570-back-pause.js |
| backupSheet | 36037 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36067 | 1 | — | 0570-back-pause.js |
| defineEach | 36069 | 12 | — | 0570-back-pause.js |
| backupApply | 36081 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36130 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36131 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36164 | 3 | — | 0580-boot.js |
| activeSkin | 36167 | 1 | — | 0580-boot.js |
| skinFace | 36169 | 6 | — | 0580-boot.js |
| openSettingAt | 36176 | 8 | — | 0580-boot.js |
| openThemes | 36185 | 5 | — | 0580-boot.js |
| closeSkinTip | 36195 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36196 | 21 | skinTip | 0580-boot.js |
| tellBars | 36220 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36230 | 7 | — | 0580-boot.js |
| addKeyHint | 36238 | 4 | — | 0580-boot.js |
| syncKeyHints | 36242 | 6 | — | 0580-boot.js |
| fitKeyHints | 36250 | 13 | — | 0580-boot.js |
| applyTheme | 36264 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36295 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36319 | 20 | — | 0580-boot.js |
| chooseLanguage | 36342 | 5 | — | 0580-boot.js |
| langAutoLabel | 36348 | 5 | — | 0580-boot.js |
| langAutoNote | 36353 | 1 | — | 0580-boot.js |
| setLanguage | 36354 | 25 | — | 0580-boot.js |
| boot | 36403 | 28 | — | 0580-boot.js |
| startupMark | 36436 | 8 | — | 0580-boot.js |
| startEngine | 36444 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
