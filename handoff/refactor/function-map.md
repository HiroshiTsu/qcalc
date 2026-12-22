# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,442、ページの関数の一番上の関数 1,590、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22656 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30460 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29489 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24041 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22400 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5141 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27348 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25467 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33939 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16212 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13326 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21486 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24685 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32205 | 193 | tools | 0480-tools-1.js |
| openWhole | 8802 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18805 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20479 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31198 | 170 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19570 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16435 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21278 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29089 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11110 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25776 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31963 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17000 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15957 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15711 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14006 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20952 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11272 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1569 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2560 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27581 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1443 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10544 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1576 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2066 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2301 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25949 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7939 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2525 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26077 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29362 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1573 | 46 | 2 | keepLine, releaseKept |
| histSel | 1551 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1578 | 7 | 2 | liveCell, liveCellOff |
| page | 1860 | 7 | 2 | setPage, settingsChanged |
| sugData | 12183 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36070 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1551 | 4 | 2 | closeNews, showNews |
| memory | 1553 | 4 | 2 | memAdd, memOp |
| fromBand | 1579 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5118 | 3 | 2 | commit, commitWork |
| stopping | 5118 | 3 | 2 | commit, commitWork |
| skinTip | 36135 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1551 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1578 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1649 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1577 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5118 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11643 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12183 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34759 | 1 | 2 | clearHistImport, importHistory |
| S | 723 | 79 | 1 | openSettings |
| NF | 794 | 45 | 1 | applyNumFmt |
| commaMode | 794 | 35 | 1 | applyNumFmt |
| engineReady | 3128 | 11 | 1 | startEngine |
| ansNos | 1460 | 8 | 1 | setAnsNos |
| PRO | 1019 | 6 | 1 | proChanged |
| keysFolded | 2110 | 6 | 1 | foldKeys |
| dualKeys | 2066 | 5 | 1 | applyDualKeys |
| histTouching | 1592 | 4 | 1 | histTouchEnd |
| rpnKeys | 2019 | 4 | 1 | buildKeypad |
| digitsSeen | 26792 | 4 | 1 | digitsMark |
| histReveal | 1582 | 3 | 1 | revealHistLine |
| pinch | 1709 | 3 | 1 | bindPinch |
| engineName | 34272 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1577 | 2 | 1 | showPreview |
| progEl | 2238 | 2 | 1 | progBand |
| previewTimer | 3128 | 2 | 1 | exprChanged |
| busyTimer | 5118 | 2 | 1 | commitWork |
| flashTimer | 5412 | 2 | 1 | flashRecorded |
| heldTimer | 358 | 1 | 1 | heldNote |
| fitScales | 674 | 1 | 1 | applyTextSize |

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
| textMax | 652 | 1 | — | 0040-settings.js |
| clampText | 653 | 1 | — | 0040-settings.js |
| textFactor | 654 | 1 | — | 0040-settings.js |
| textScale | 655 | 1 | — | 0040-settings.js |
| histScale | 656 | 1 | — | 0040-settings.js |
| wrapMode | 664 | 1 | — | 0040-settings.js |
| wrapChars | 665 | 1 | — | 0040-settings.js |
| applyWrap | 666 | 5 | — | 0040-settings.js |
| applyTextSize | 675 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 691 | 5 | refitT | 0040-settings.js |
| setTextFactor | 698 | 8 | — | 0040-settings.js |
| saveSettings | 756 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 776 | 4 | — | 0050-number-format.js |
| localeFormat | 783 | 11 | — | 0050-number-format.js |
| groupLike | 801 | 14 | — | 0050-number-format.js |
| applyNumFmt | 816 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 838 | 13 | — | 0050-number-format.js |
| isDigit | 851 | 1 | — | 0050-number-format.js |
| ungroupDots | 857 | 4 | — | 0050-number-format.js |
| toInternal | 861 | 10 | — | 0050-number-format.js |
| toDisplay | 872 | 8 | — | 0050-number-format.js |
| mathSource | 896 | 13 | — | 0050-number-format.js |
| commaMath | 910 | 17 | — | 0050-number-format.js |
| decSign | 928 | 1 | — | 0050-number-format.js |
| digitSpaces | 941 | 22 | — | 0050-number-format.js |
| groupedRun | 966 | 11 | — | 0050-number-format.js |
| formatProblem | 978 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1020 | 8 | — | 0060-pro.js |
| proOffered | 1028 | 1 | — | 0060-pro.js |
| hasPro | 1029 | 1 | — | 0060-pro.js |
| proGate | 1100 | 6 | — | 0060-pro.js |
| maxPrecision | 1106 | 1 | — | 0060-pro.js |
| try3dLeft | 1116 | 4 | — | 0060-pro.js |
| can3d | 1120 | 1 | — | 0060-pro.js |
| may3d | 1122 | 1 | — | 0060-pro.js |
| open3dOk | 1124 | 6 | — | 0060-pro.js |
| startTry3d | 1130 | 6 | — | 0060-pro.js |
| endTry3d | 1137 | 7 | — | 0060-pro.js |
| showTry3d | 1144 | 1 | — | 0060-pro.js |
| trycadLeft | 1149 | 1 | — | 0060-pro.js |
| trycadMark | 1153 | 1 | — | 0060-pro.js |
| trycadWasOn | 1154 | 1 | — | 0060-pro.js |
| cadOk | 1155 | 12 | — | 0060-pro.js |
| endTrycad | 1167 | 6 | — | 0060-pro.js |
| left3d | 1175 | 6 | — | 0060-pro.js |
| reviewApi | 1205 | 4 | — | 0060-pro.js |
| reviewRec | 1209 | 1 | — | 0060-pro.js |
| installTime | 1217 | 6 | — | 0060-pro.js |
| reviewWhy | 1224 | 22 | — | 0060-pro.js |
| reviewMoment | 1247 | 6 | — | 0060-pro.js |
| askReview | 1253 | 6 | — | 0060-pro.js |
| reviewNote | 1259 | 1 | — | 0060-pro.js |
| noteUse | 1265 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1270 | 9 | — | 0060-pro.js |
| reviewDone | 1280 | 7 | — | 0060-pro.js |
| decimalsOnly | 1294 | 1 | — | 0060-pro.js |
| optsFor | 1295 | 4 | — | 0060-pro.js |
| addNotes | 1302 | 4 | — | 0060-pro.js |
| exactBeside | 1309 | 4 | — | 0060-pro.js |
| plainerForms | 1313 | 16 | — | 0060-pro.js |
| engineOpts | 1329 | 7 | — | 0060-pro.js |
| timeLimit | 1350 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1368 | 14 | — | 0070-history.js |
| histLineCheck | 1408 | 16 | — | 0070-history.js |
| validAnsNo | 1424 | 1 | — | 0070-history.js |
| histNoOf | 1442 | 1 | — | 0070-history.js |
| numberLines | 1445 | 6 | histNo | 0070-history.js |
| ansSkip | 1459 | 1 | — | 0070-history.js |
| setAnsNos | 1468 | 4 | ansNos | 0070-history.js |
| ansOf | 1474 | 13 | — | 0070-history.js |
| ansFollowHistory | 1489 | 12 | — | 0070-history.js |
| ansNowIndex | 1502 | 6 | — | 0070-history.js |
| toAsk | 1523 | 1 | — | 0070-history.js |
| askUses | 1524 | 16 | — | 0070-history.js |
| saveHistoryNow | 1541 | 1 | — | 0070-history.js |
| trimHistory | 1544 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1603 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1609 | 1 | — | 0080-elements-1.js |
| histUser | 1610 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1611 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1637 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1652 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1663 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1685 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1691 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1710 | 1 | — | 0080-elements-1.js |
| pinchApply | 1713 | 9 | — | 0080-elements-1.js |
| freezeLong | 1726 | 9 | — | 0080-elements-1.js |
| thawLong | 1735 | 1 | — | 0080-elements-1.js |
| bindPinch | 1736 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1846 | 1 | — | 0080-elements-1.js |
| makeKey | 1885 | 44 | — | 0080-elements-1.js |
| bindPress | 1932 | 26 | — | 0080-elements-1.js |
| openVarPop | 1961 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1975 | 1 | — | 0080-elements-1.js |
| symPage | 1979 | 23 | — | 0080-elements-1.js |
| symFields | 2003 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2020 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2068 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2091 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2092 | 12 | — | 0080-elements-1.js |
| foldKeys | 2111 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2127 | 35 | — | 0080-elements-1.js |
| setPage | 2162 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2175 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2188 | 9 | — | 0080-elements-1.js |
| progOn | 2208 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2209 | 4 | — | 0080-elements-1.js |
| progType | 2214 | 7 | — | 0080-elements-1.js |
| progInt | 2222 | 5 | — | 0080-elements-1.js |
| progParts | 2227 | 11 | — | 0080-elements-1.js |
| progBand | 2239 | 10 | progEl | 0080-elements-1.js |
| progSave | 2249 | 1 | — | 0080-elements-1.js |
| rpnClean | 2265 | 9 | — | 0080-elements-1.js |
| rpnItem | 2275 | 8 | — | 0080-elements-1.js |
| rpnLine | 2284 | 1 | — | 0080-elements-1.js |
| rpnFill | 2286 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2293 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2300 | 1 | — | 0080-elements-1.js |
| rpnSave | 2302 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2303 | 1 | — | 0080-elements-1.js |
| rpnKey | 2307 | 7 | — | 0080-elements-1.js |
| rpnArg | 2317 | 14 | — | 0080-elements-1.js |
| rpnWork | 2334 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2344 | 1 | — | 0080-elements-1.js |
| rpnTake | 2345 | 15 | — | 0080-elements-1.js |
| rpnOp | 2360 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2385 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2396 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2407 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2413 | 7 | — | 0080-elements-1.js |
| rpnShown | 2424 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2437 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2468 | 6 | — | 0080-elements-1.js |
| progRefresh | 2475 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2480 | 37 | — | 0080-elements-1.js |
| offerUndo | 2526 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2531 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2549 | 8 | — | 0080-elements-1.js |
| tgt | 2561 | 1 | — | 0080-elements-1.js |
| targetChanged | 2562 | 1 | — | 0080-elements-1.js |
| boxSelected | 2564 | 1 | — | 0080-elements-1.js |
| insert | 2565 | 32 | — | 0080-elements-1.js |
| naturalKey | 2602 | 17 | — | 0080-elements-1.js |
| naturalMove | 2621 | 11 | — | 0080-elements-1.js |
| mlOn | 2639 | 1 | — | 0080-elements-1.js |
| mlLoad | 2640 | 10 | — | 0080-elements-1.js |
| mlSetup | 2651 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2680 | 1 | — | 0080-elements-1.js |
| mlFromField | 2683 | 12 | — | 0080-elements-1.js |
| mlChanged | 2696 | 12 | — | 0080-elements-1.js |
| mlTidy | 2711 | 5 | — | 0080-elements-1.js |
| mlWords | 2717 | 5 | — | 0080-elements-1.js |
| mlTeX | 2727 | 15 | — | 0080-elements-1.js |
| mlInsert | 2743 | 11 | — | 0080-elements-1.js |
| mlAction | 2755 | 9 | — | 0080-elements-1.js |
| action | 2764 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2854 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2972 | 14 | — | 0080-elements-1.js |
| autosize | 2986 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3008 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3015 | 15 | — | 0080-elements-1.js |
| revealX | 3030 | 15 | — | 0080-elements-1.js |
| focusExpr | 3045 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3063 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3095 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3111 | 7 | — | 0090-elements-2.js |
| normalizeField | 3118 | 7 | — | 0090-elements-2.js |
| noteField | 3135 | 9 | — | 0090-elements-2.js |
| stepField | 3144 | 13 | — | 0090-elements-2.js |
| syncTyping | 3159 | 1 | — | 0090-elements-2.js |
| exprChanged | 3160 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3181 | 1 | — | 0090-elements-2.js |
| updateMathView | 3185 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3215 | 8 | — | 0090-elements-2.js |
| mathMarks | 3226 | 9 | — | 0090-elements-2.js |
| naturalSource | 3238 | 8 | — | 0090-elements-2.js |
| revealAt | 3246 | 10 | — | 0090-elements-2.js |
| revealIn | 3257 | 5 | — | 0090-elements-2.js |
| inputNotes | 3295 | 86 | — | 0090-elements-2.js |
| withNotes | 3382 | 10 | — | 0090-elements-2.js |
| previewFor | 3394 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3421 | 9 | — | 0090-elements-2.js |
| previewRefs | 3433 | 9 | — | 0090-elements-2.js |
| runPreview | 3442 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3478 | 16 | — | 0090-elements-2.js |
| shownText | 3495 | 6 | — | 0090-elements-2.js |
| displayResult | 3501 | 6 | — | 0090-elements-2.js |
| copyResultText | 3509 | 5 | — | 0090-elements-2.js |
| latexOf | 3517 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3551 | 20 | — | 0090-elements-2.js |
| ungroupText | 3573 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3579 | 4 | — | 0090-elements-2.js |
| resultText | 3583 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3594 | 40 | — | 0090-elements-2.js |
| supText | 3647 | 1 | — | 0090-elements-2.js |
| topApprox | 3649 | 13 | — | 0090-elements-2.js |
| resultLines | 3663 | 7 | — | 0090-elements-2.js |
| hasUnits | 3671 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3677 | 7 | — | 0090-elements-2.js |
| numberNodes | 3687 | 41 | — | 0090-elements-2.js |
| plainInto | 3729 | 14 | — | 0090-elements-2.js |
| groupText | 3749 | 14 | — | 0090-elements-2.js |
| mathWords | 3767 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3831 | 8 | — | 0090-elements-2.js |
| mjLoad | 3845 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3865 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3902 | 7 | — | 0090-elements-2.js |
| showResult | 3909 | 20 | — | 0090-elements-2.js |
| showReply | 3929 | 1 | — | 0090-elements-2.js |
| fitLines | 3932 | 27 | — | 0090-elements-2.js |
| mathResult | 3965 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4106 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4107 | 6 | — | 0090-elements-2.js |
| endsOpen | 4114 | 1 | — | 0090-elements-2.js |
| localMessage | 4115 | 13 | — | 0090-elements-2.js |
| sayable | 4136 | 1 | — | 0090-elements-2.js |
| POLE | 4137 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4138 | 1 | — | 0090-elements-2.js |
| typedCall | 4140 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4151 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4164 | 1 | — | 0100-giac-1.js |
| casKind | 4165 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4184 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4196 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4206 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4216 | 10 | — | 0100-giac-1.js |
| casHint | 4227 | 13 | — | 0100-giac-1.js |
| casLoad | 4243 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4247 | 9 | — | 0100-giac-1.js |
| casFailText | 4258 | 1 | — | 0100-giac-1.js |
| casPlain | 4265 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4266 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4271 | 6 | — | 0100-giac-1.js |
| casSame | 4279 | 5 | — | 0100-giac-1.js |
| casNum | 4300 | 6 | — | 0100-giac-1.js |
| casClose | 4308 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4313 | 1 | — | 0100-giac-1.js |
| listOf | 4314 | 1 | — | 0100-giac-1.js |
| casCheck | 4315 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4423 | 5 | — | 0100-giac-1.js |
| casDefinite | 4433 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4485 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4517 | 23 | — | 0100-giac-1.js |
| topSplit | 4541 | 9 | — | 0100-giac-1.js |
| casAngled | 4556 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4562 | 12 | — | 0100-giac-1.js |
| casTry | 4574 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4709 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4728 | 65 | — | 0100-giac-1.js |
| topArgs | 4794 | 10 | — | 0100-giac-1.js |
| engineForm | 4808 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4809 | 77 | — | 0100-giac-1.js |
| exactAgain | 4897 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4908 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4945 | 15 | — | 0100-giac-1.js |
| quantityName | 4960 | 1 | — | 0100-giac-1.js |
| dimText | 4962 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4974 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4979 | 25 | — | 0100-giac-1.js |
| showPreview | 5012 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5024 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5025 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5026 | 36 | — | 0100-giac-1.js |
| inchHint | 5065 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5076 | 1 | — | 0100-giac-1.js |
| symbolNote | 5079 | 20 | — | 0100-giac-1.js |
| inchNote | 5099 | 11 | — | 0100-giac-1.js |
| cutMessage | 5111 | 6 | — | 0100-giac-1.js |
| commit | 5129 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5141 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5406 | 1 | — | 0100-giac-1.js |
| keptStale | 5407 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5409 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5413 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5420 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5464 | 19 | — | 0100-giac-1.js |
| releaseKept | 5485 | 31 | kept | 0100-giac-1.js |
| keptCut | 5521 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5569 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5592 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5602 | 16 | — | 0100-giac-1.js |
| definitionMade | 5618 | 27 | — | 0100-giac-1.js |
| setInput | 5645 | 8 | — | 0100-giac-1.js |
| hasAns | 5659 | 1 | — | 0110-giac-2.js |
| ansResolved | 5660 | 13 | — | 0110-giac-2.js |
| ansAgain | 5678 | 22 | ansLater | 0110-giac-2.js |
| announce | 5723 | 7 | — | 0110-giac-2.js |
| formBoxes | 5756 | 1 | — | 0110-giac-2.js |
| cfRow | 5758 | 1 | — | 0110-giac-2.js |
| cfCol | 5759 | 1 | — | 0110-giac-2.js |
| cfOp | 5760 | 1 | — | 0110-giac-2.js |
| cfBig | 5761 | 1 | — | 0110-giac-2.js |
| cfT | 5762 | 1 | — | 0110-giac-2.js |
| cfLbl | 5763 | 1 | — | 0110-giac-2.js |
| textWidth | 5863 | 1 | — | 0110-giac-2.js |
| cfTeX | 5865 | 1 | — | 0110-giac-2.js |
| renderTeX | 5866 | 4 | — | 0110-giac-2.js |
| scanBox | 5874 | 11 | — | 0110-giac-2.js |
| boxText | 5886 | 5 | — | 0110-giac-2.js |
| isName | 5891 | 1 | — | 0110-giac-2.js |
| asUnknown | 5894 | 5 | — | 0110-giac-2.js |
| formUnknown | 5902 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5904 | 9 | — | 0110-giac-2.js |
| formVar | 5914 | 5 | — | 0110-giac-2.js |
| formValue | 5919 | 10 | — | 0110-giac-2.js |
| eqNames | 5930 | 4 | — | 0110-giac-2.js |
| countEq | 5934 | 1 | — | 0110-giac-2.js |
| formProblems | 5936 | 36 | — | 0110-giac-2.js |
| formMissing | 5973 | 9 | — | 0110-giac-2.js |
| openForm | 5983 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6106 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6168 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6192 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6242 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6246 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6281 | 7 | — | 0110-giac-2.js |
| showCellPos | 6288 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6293 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6321 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6331 | 1 | — | 0110-giac-2.js |
| buildEquations | 6332 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6366 | 2 | — | 0110-giac-2.js |
| removeEquation | 6368 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6379 | 6 | — | 0110-giac-2.js |
| eqSide | 6386 | 5 | — | 0110-giac-2.js |
| solveExpr | 6391 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6405 | 4 | — | 0110-giac-2.js |
| closeForm | 6409 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6421 | 4 | — | 0110-giac-2.js |
| focusBox | 6428 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6437 | 11 | — | 0110-giac-2.js |
| formEnter | 6451 | 17 | — | 0110-giac-2.js |
| formChanged | 6468 | 67 | — | 0110-giac-2.js |
| revealResult | 6539 | 14 | — | 0110-giac-2.js |
| formInsert | 6554 | 17 | — | 0110-giac-2.js |
| formCalculate | 6571 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6604 | 8 | — | 0110-giac-2.js |
| formRestore | 6612 | 8 | — | 0110-giac-2.js |
| formRemember | 6621 | 19 | — | 0110-giac-2.js |
| keepDraft | 6643 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6648 | 5 | — | 0110-giac-2.js |
| formStep | 6654 | 14 | — | 0110-giac-2.js |
| formClear | 6668 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6679 | 23 | — | 0110-giac-2.js |
| matrixCells | 6703 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6713 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6726 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6743 | 11 | — | 0110-giac-2.js |
| pasteValue | 6756 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6764 | 10 | — | 0110-giac-2.js |
| pastedValues | 6775 | 12 | — | 0110-giac-2.js |
| pasteText | 6789 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6795 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6862 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6871 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6900 | 27 | — | 0110-giac-2.js |
| parseBlock | 6927 | 17 | — | 0110-giac-2.js |
| formPaste | 6944 | 42 | — | 0110-giac-2.js |
| splitTop | 6988 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6999 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7042 | 8 | — | 0110-giac-2.js |
| hasX | 7056 | 1 | — | 0110-giac-2.js |
| hasVar | 7057 | 1 | — | 0110-giac-2.js |
| r6 | 7058 | 1 | — | 0110-giac-2.js |
| eqVars | 7059 | 4 | — | 0110-giac-2.js |
| formGraphable | 7063 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7083 | 11 | — | 0110-giac-2.js |
| around | 7094 | 1 | — | 0110-giac-2.js |
| pairText | 7095 | 1 | — | 0110-giac-2.js |
| formGraph | 7096 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7180 | 11 | — | 0120-giac-3.js |
| plotSystem | 7192 | 15 | — | 0120-giac-3.js |
| matrixRows | 7218 | 15 | — | 0120-giac-3.js |
| graphRoute | 7233 | 32 | — | 0120-giac-3.js |
| graphOf | 7265 | 23 | — | 0120-giac-3.js |
| graphLabel | 7289 | 2 | — | 0120-giac-3.js |
| plottable | 7296 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7305 | 1 | — | 0120-giac-3.js |
| beforeClose | 7307 | 4 | — | 0120-giac-3.js |
| selectBox | 7313 | 17 | — | 0120-giac-3.js |
| firstPart | 7332 | 5 | — | 0120-giac-3.js |
| referenceParts | 7350 | 1 | — | 0120-giac-3.js |
| referenceText | 7351 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7352 | 1 | — | 0120-giac-3.js |
| lineRefs | 7354 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7355 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7377 | 16 | — | 0120-giac-3.js |
| rowValue | 7423 | 7 | — | 0120-giac-3.js |
| insertText | 7433 | 7 | — | 0120-giac-3.js |
| wrapValue | 7440 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7454 | 7 | — | 0120-giac-3.js |
| roundHowText | 7462 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7468 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7493 | 4 | — | 0120-giac-3.js |
| halfUlp | 7498 | 5 | — | 0120-giac-3.js |
| keptValue | 7510 | 7 | — | 0120-giac-3.js |
| applyUnc | 7519 | 10 | — | 0120-giac-3.js |
| settlePM | 7533 | 1 | — | 0120-giac-3.js |
| settleUnc | 7538 | 21 | — | 0120-giac-3.js |
| pmRight | 7577 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7578 | 1 | — | 0120-giac-3.js |
| lossKind | 7579 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7594 | 1 | — | 0120-giac-3.js |
| lossFound | 7597 | 17 | — | 0120-giac-3.js |
| settleLoss | 7616 | 31 | — | 0120-giac-3.js |
| lossPreview | 7649 | 6 | — | 0120-giac-3.js |
| decParts | 7657 | 6 | — | 0120-giac-3.js |
| sigDigits | 7664 | 1 | — | 0120-giac-3.js |
| roundSig | 7666 | 12 | — | 0120-giac-3.js |
| decAgree | 7679 | 7 | — | 0120-giac-3.js |
| curPrecision | 7687 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7691 | 1 | — | 0120-giac-3.js |
| ansBack | 7707 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7726 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7729 | 1 | — | 0120-giac-3.js |
| bigTried | 7730 | 1 | — | 0120-giac-3.js |
| hpGet | 7731 | 1 | — | 0120-giac-3.js |
| selUnc | 7735 | 5 | — | 0120-giac-3.js |
| lineUsable | 7741 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7743 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7747 | 5 | — | 0120-giac-3.js |
| refApprox | 7753 | 10 | — | 0120-giac-3.js |
| refineRefs | 7767 | 30 | — | 0120-giac-3.js |
| lineAgain | 7802 | 1 | — | 0120-giac-3.js |
| bigExact | 7803 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7845 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7857 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7863 | 4 | — | 0120-giac-3.js |
| insertResult | 7868 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7906 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7915 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7917 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7923 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7924 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7932 | 1 | — | 0120-giac-3.js |
| renderHistory | 7940 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7979 | 4 | — | 0120-giac-3.js |
| drawOlder | 7983 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7998 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8002 | 12 | — | 0120-giac-3.js |
| historyItem | 8015 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8078 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8104 | 16 | — | 0120-giac-3.js |
| oneItems | 8126 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8127 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8128 | 11 | — | 0120-giac-3.js |
| oneLines | 8139 | 14 | — | 0120-giac-3.js |
| edgeFade | 8155 | 6 | — | 0120-giac-3.js |
| fadeSel | 8165 | 1 | — | 0120-giac-3.js |
| fadesIn | 8166 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8179 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8188 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8214 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8265 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8266 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8274 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8308 | 92 | — | 0120-giac-3.js |
| functionOfX | 8403 | 8 | — | 0120-giac-3.js |
| outerParens | 8412 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8431 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8490 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8500 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8510 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8523 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8527 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8539 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8551 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8554 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8574 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8580 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8581 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8588 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8617 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8618 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8622 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8642 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8755 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8802 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8991 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9056 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9088 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9108 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10220 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10232 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10255 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10258 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10262 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10279 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10283 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10284 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10296 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10307 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10369 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10408 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10528 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10570 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10577 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10578 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10591 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10592 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10593 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10599 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10625 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10633 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10699 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10741 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10750 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10759 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10768 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10778 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10792 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10808 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10813 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10825 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10826 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10827 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10829 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10832 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10839 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10851 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10852 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10854 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10863 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10866 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10877 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10878 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10895 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10911 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10926 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10940 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10941 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10943 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10990 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11008 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11016 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11037 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11038 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11049 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11062 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11096 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11110 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11264 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11273 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11291 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11300 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11321 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11327 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11348 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11354 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11364 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11379 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11411 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11416 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11455 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11484 | 17 | — | 0150-a-line-of-the.js |
| panel | 11503 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11548 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11615 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11623 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11644 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11649 | 14 | — | 0160-examples.js |
| runStarter | 11663 | 6 | nextOpts | 0160-examples.js |
| useExample | 11813 | 5 | — | 0160-examples.js |
| openExamples | 11818 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11852 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11887 | 7 | — | 0170-catalogs.js |
| catName | 11931 | 1 | — | 0170-catalogs.js |
| openCatalog | 12050 | 73 | — | 0170-catalogs.js |
| catalogRow | 12123 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12156 | 11 | — | 0170-catalogs.js |
| useItem | 12167 | 5 | — | 0170-catalogs.js |
| unitText | 12209 | 5 | — | 0170-catalogs.js |
| loadSugData | 12214 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12221 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12249 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12265 | 15 | — | 0170-catalogs.js |
| unitsIn | 12282 | 14 | — | 0170-catalogs.js |
| unitNote | 12296 | 1 | — | 0170-catalogs.js |
| conversionChips | 12298 | 13 | — | 0170-catalogs.js |
| nameChips | 12313 | 40 | — | 0170-catalogs.js |
| unitCategory | 12354 | 4 | — | 0170-catalogs.js |
| showSuggest | 12358 | 11 | — | 0170-catalogs.js |
| applySuggest | 12370 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12391 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12433 | 62 | — | 0170-catalogs.js |
| argContext | 12500 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12518 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12554 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12582 | 1 | — | 0180-plot.js |
| topParts | 12584 | 12 | — | 0180-plot.js |
| topEquals | 12597 | 9 | — | 0180-plot.js |
| lineItems | 12609 | 28 | — | 0180-plot.js |
| equal2dKey | 12641 | 1 | — | 0180-plot.js |
| equal2dFor | 12642 | 9 | — | 0180-plot.js |
| plotItems | 12651 | 7 | — | 0180-plot.js |
| itemDefines | 12661 | 1 | — | 0180-plot.js |
| boxKind | 12675 | 1 | — | 0180-plot.js |
| tRange | 12677 | 1 | — | 0180-plot.js |
| sampleCurve | 12679 | 27 | — | 0180-plot.js |
| marchCells | 12708 | 48 | — | 0180-plot.js |
| gridAxis | 12756 | 1 | — | 0180-plot.js |
| computeImplicit | 12758 | 50 | — | 0180-plot.js |
| implicitWindow | 12809 | 8 | — | 0180-plot.js |
| shownExpr | 12820 | 1 | — | 0180-plot.js |
| setItems | 12821 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12862 | 1 | — | 0190-sliders.js |
| sliderLetters | 12864 | 13 | — | 0190-sliders.js |
| withSliders | 12878 | 4 | — | 0190-sliders.js |
| sliderOf | 12885 | 9 | — | 0190-sliders.js |
| sliderSet | 12894 | 5 | — | 0190-sliders.js |
| sliderValues | 12899 | 5 | — | 0190-sliders.js |
| sliderShown | 12904 | 1 | — | 0190-sliders.js |
| sliderBox | 12907 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13033 | 22 | — | 0190-sliders.js |
| sliderGif | 13057 | 39 | — | 0190-sliders.js |
| frameWithBand | 13097 | 12 | — | 0190-sliders.js |
| closedCurve | 13111 | 6 | — | 0190-sliders.js |
| selfCrossings | 13123 | 35 | — | 0190-sliders.js |
| crossesItself | 13158 | 38 | — | 0190-sliders.js |
| overlapShare | 13199 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13235 | 1 | — | 0190-sliders.js |
| curveValue | 13236 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13252 | 23 | — | 0190-sliders.js |
| computeCurves | 13275 | 12 | — | 0190-sliders.js |
| curvesBox | 13288 | 8 | — | 0190-sliders.js |
| drawCurves | 13296 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13316 | 10 | — | 0190-sliders.js |
| openPlot | 13326 | 200 | — | 0190-sliders.js |
| openPlotWith | 13534 | 30 | — | 0190-sliders.js |
| askEngine | 13570 | 4 | — | 0190-sliders.js |
| numValue | 13578 | 4 | — | 0190-sliders.js |
| exactText | 13583 | 4 | — | 0190-sliders.js |
| applyPending | 13588 | 45 | — | 0190-sliders.js |
| compute | 13633 | 92 | — | 0190-sliders.js |
| autoView | 13725 | 50 | — | 0190-sliders.js |
| ctlRoom | 13776 | 4 | — | 0190-sliders.js |
| withoutRoom | 13781 | 5 | — | 0190-sliders.js |
| gifRoom | 13787 | 5 | — | 0190-sliders.js |
| niceStep | 13792 | 6 | — | 0190-sliders.js |
| engineNum | 13799 | 3 | — | 0190-sliders.js |
| fmt | 13803 | 7 | — | 0190-sliders.js |
| gridValues | 13812 | 8 | — | 0190-sliders.js |
| viewOk | 13821 | 4 | — | 0190-sliders.js |
| draw | 13825 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13936 | 27 | — | 0190-sliders.js |
| shortValue | 13965 | 10 | — | 0190-sliders.js |
| zoom | 13975 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14006 | 134 | — | 0190-sliders.js |
| showPoint | 14140 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14166 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14215 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14216 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14221 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14237 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14241 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14242 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14257 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14286 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14296 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14317 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14376 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14385 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14396 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14407 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14418 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14443 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14458 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14479 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14493 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14512 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14532 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14545 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14574 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14579 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14602 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14621 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14644 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14650 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14658 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14677 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14708 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14720 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14733 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14735 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14740 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14746 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14747 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14749 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14750 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14757 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14775 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14802 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14870 | 56 | — | 0230-area.js |
| syncAreaBox | 14927 | 8 | — | 0230-area.js |
| setAreaOpen | 14937 | 11 | — | 0230-area.js |
| revToggled | 14950 | 11 | — | 0230-area.js |
| revFailed | 14969 | 6 | — | 0230-area.js |
| revLit | 14975 | 1 | — | 0230-area.js |
| revTo3d | 14976 | 25 | — | 0230-area.js |
| revHint | 15003 | 13 | — | 0230-area.js |
| revReady | 15018 | 7 | — | 0230-area.js |
| buildShapes | 15029 | 27 | — | 0230-area.js |
| buildShapes2d | 15056 | 1 | — | 0230-area.js |
| drawShape2d | 15059 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15070 | 19 | — | 0230-area.js |
| areaG | 15089 | 1 | — | 0230-area.js |
| areaTyped | 15093 | 1 | — | 0230-area.js |
| areaPairChanged | 15094 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15161 | 16 | — | 0230-area.js |
| findCrossings | 15181 | 34 | — | 0230-area.js |
| crossingsOver | 15218 | 12 | — | 0230-area.js |
| niceNumber | 15232 | 14 | — | 0230-area.js |
| short | 15246 | 1 | — | 0230-area.js |
| numberPart | 15248 | 4 | — | 0230-area.js |
| splitRoots | 15253 | 8 | — | 0230-area.js |
| computeArea | 15264 | 10 | — | 0230-area.js |
| areaKey | 15275 | 4 | — | 0230-area.js |
| showAreaMode | 15279 | 7 | — | 0230-area.js |
| setAreaMode | 15286 | 11 | — | 0230-area.js |
| revealArea | 15298 | 9 | — | 0230-area.js |
| computeAreaOnly | 15308 | 75 | — | 0230-area.js |
| seriesY | 15385 | 11 | — | 0230-area.js |
| drawArea | 15396 | 88 | — | 0230-area.js |
| fmtK | 15485 | 5 | — | 0230-area.js |
| revState | 15491 | 4 | — | 0230-area.js |
| revUndoable | 15495 | 12 | — | 0230-area.js |
| revRestore | 15507 | 7 | — | 0230-area.js |
| revOpen | 15515 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15534 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15535 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15537 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15542 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15554 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15557 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15571 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15605 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15612 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15620 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15640 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15650 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15654 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15709 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15711 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15849 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15876 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15957 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16101 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16133 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16146 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16162 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16163 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16165 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16177 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16190 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16197 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16201 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16212 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16418 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16435 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16601 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16619 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16622 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16646 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16666 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16673 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16698 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16711 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16777 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16891 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16926 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16939 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16969 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16991 | 1 | — | 0260-volume.js |
| shapeTo3d | 16993 | 7 | — | 0260-volume.js |
| buildVolume3d | 17000 | 143 | — | 0260-volume.js |
| volumeAuto | 17145 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17157 | 6 | — | 0260-volume.js |
| drawSphere | 17165 | 25 | — | 0260-volume.js |
| clearVolume | 17191 | 8 | — | 0260-volume.js |
| setVolumeShade | 17201 | 15 | — | 0260-volume.js |
| solidNow | 17224 | 7 | — | 0260-volume.js |
| showSolidValues | 17231 | 17 | — | 0260-volume.js |
| solidRefresh | 17249 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17254 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17261 | 30 | — | 0260-volume.js |
| volumeSetup | 17292 | 10 | — | 0260-volume.js |
| realRegion | 17312 | 10 | — | 0260-volume.js |
| findRealRegion | 17322 | 58 | — | 0260-volume.js |
| signChanges | 17381 | 9 | — | 0260-volume.js |
| polar | 17390 | 1 | — | 0260-volume.js |
| regionExpr | 17393 | 6 | — | 0260-volume.js |
| regionNumeric | 17401 | 10 | — | 0260-volume.js |
| regionDigits | 17412 | 1 | — | 0260-volume.js |
| regionExact | 17418 | 1 | — | 0260-volume.js |
| regionIntegral | 17421 | 9 | — | 0260-volume.js |
| aboutValue | 17431 | 1 | — | 0260-volume.js |
| computeVolume | 17434 | 32 | — | 0260-volume.js |
| encOffer | 17469 | 9 | — | 0260-volume.js |
| computeSurface | 17480 | 64 | — | 0260-volume.js |
| encD | 17567 | 1 | — | 0260-volume.js |
| encGrid | 17569 | 5 | — | 0260-volume.js |
| encParts | 17575 | 22 | — | 0260-volume.js |
| encEdge | 17599 | 14 | — | 0260-volume.js |
| nearSimples | 17614 | 12 | — | 0260-volume.js |
| nearSimple | 17626 | 1 | — | 0260-volume.js |
| shiftSq | 17628 | 1 | — | 0260-volume.js |
| encValues | 17630 | 1 | — | 0260-volume.js |
| encRound | 17632 | 39 | — | 0260-volume.js |
| encRect | 17673 | 33 | — | 0260-volume.js |
| encSum | 17708 | 28 | — | 0260-volume.js |
| encNumeric | 17738 | 6 | — | 0260-volume.js |
| encText | 17745 | 12 | — | 0260-volume.js |
| encExpr | 17759 | 13 | — | 0260-volume.js |
| encIntegral | 17774 | 20 | — | 0260-volume.js |
| encRegion | 17797 | 34 | — | 0260-volume.js |
| computeEnclosed | 17832 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17922 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17923 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17936 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17948 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17969 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17971 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18070 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18142 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18159 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18159 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18161 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18168 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18183 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18191 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18197 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18231 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18241 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18253 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18337 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18343 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18352 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18425 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18427 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18436 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18461 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18492 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18558 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18578 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18591 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18602 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18603 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18609 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18659 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18660 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18666 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18690 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18699 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18730 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18737 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18740 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18747 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18765 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18769 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18792 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18799 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18804 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18805 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18988 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19001 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19051 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19059 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19075 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19109 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19127 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19128 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19135 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19141 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19153 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19158 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19173 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19192 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19213 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19263 | 10 | — | 0290-3d-plot-1.js |
| labText | 19274 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19277 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19278 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19289 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19304 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19309 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19328 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19343 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19372 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19374 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19376 | 1 | — | 0290-3d-plot-1.js |
| digits | 19378 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19388 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19392 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19399 | 29 | — | 0290-3d-plot-1.js |
| digText | 19429 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19438 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19440 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19442 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19446 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19458 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19538 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19547 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19563 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19570 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19739 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19766 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19795 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19816 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19828 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19841 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19854 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19914 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19917 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19946 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20024 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20055 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20097 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20143 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20150 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20156 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20165 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20170 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20176 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20177 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20178 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20182 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20183 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20184 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20192 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20244 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20268 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20325 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20355 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20386 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20410 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20417 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20472 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20479 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20690 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20709 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20752 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20755 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20756 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20758 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20762 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20768 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20883 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20932 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20952 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21087 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21100 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21157 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21278 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21443 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21486 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21686 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21707 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21709 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21720 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21739 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21770 | 1 | — | 0310-3d-plot-3.js |
| pp | 21772 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21775 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21782 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21792 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21799 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21837 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21877 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21885 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21892 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21922 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21924 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21931 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21948 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21962 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22037 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22152 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22222 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22251 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22304 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22329 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22388 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22400 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22652 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22656 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23439 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23452 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23473 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23504 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23724 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23725 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23727 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23736 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23737 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23739 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23742 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23743 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23749 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23760 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23761 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23774 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23807 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23821 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23841 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23864 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23888 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23909 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23924 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23969 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23979 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24002 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24015 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24041 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24570 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24576 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24578 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24597 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24655 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24659 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24665 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24673 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24685 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24887 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24890 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24893 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24894 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24895 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24921 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24928 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24940 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24949 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24969 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24992 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24998 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25002 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25021 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25059 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25103 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25137 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25139 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25140 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25146 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25148 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25160 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25173 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25185 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25196 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25215 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25228 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25250 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25257 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25269 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25274 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25319 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25347 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25362 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25399 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25467 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25680 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25705 | 14 | — | 0380-user-definitions.js |
| noteNames | 25720 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25736 | 26 | — | 0380-user-definitions.js |
| renameDef | 25766 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25775 | 1 | — | 0380-user-definitions.js |
| openDefs | 25776 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25923 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25931 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25950 | 9 | — | 0390-exchange-rates.js |
| openRates | 25959 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25993 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26003 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26004 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26013 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26024 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26034 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26078 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26099 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26111 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26124 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26137 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26138 | 28 | — | 0400-history-search-selection.js |
| selKey | 26171 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26172 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26196 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26221 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26229 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26257 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26265 | 12 | — | 0400-history-search-selection.js |
| selMore | 26277 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26350 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26355 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26367 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26368 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26384 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26393 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26418 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26443 | 12 | — | 0410-memory-keys.js |
| showMemory | 26455 | 6 | — | 0410-memory-keys.js |
| memOp | 26467 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26484 | 3 | — | 0410-memory-keys.js |
| memAdd | 26487 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26537 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26554 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26564 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26570 | 5 | — | 0420-what-is-new.js |
| closeNews | 26577 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26578 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26623 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26646 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26647 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26650 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26661 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26663 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26692 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26702 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26707 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26716 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26766 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26768 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26784 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26793 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26802 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26820 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26842 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26860 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26869 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26889 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26895 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26904 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26914 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26925 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26949 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26971 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26985 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26991 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26997 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27012 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27116 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27123 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27151 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27157 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27166 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27173 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27182 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27187 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27192 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27193 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27194 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27203 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27208 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27219 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27226 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27250 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27253 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27270 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27301 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27308 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27311 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27314 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27318 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27329 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27348 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27566 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27584 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27586 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27594 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27597 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27606 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27613 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27620 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27648 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27649 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27653 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27665 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27679 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27741 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27774 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27863 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27876 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27909 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27972 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27974 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28010 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28017 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28019 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28020 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28023 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28025 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28027 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28028 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28031 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28035 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28035 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28037 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28038 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28039 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28041 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28043 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28056 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28065 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28066 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28070 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28131 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28141 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28151 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28254 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28329 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28379 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28452 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28492 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28497 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28503 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28561 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28568 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28570 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28590 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28591 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28592 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28594 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28597 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28598 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28644 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28659 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28663 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28669 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28675 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28721 | 1 | — | 0450-conversion.js |
| fuelFrom | 28722 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28725 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28744 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28746 | 5 | — | 0460-statistics-1.js |
| statNum | 28752 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28767 | 5 | — | 0460-statistics-1.js |
| statVal | 28776 | 4 | — | 0460-statistics-1.js |
| statPlain | 28788 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28799 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28811 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28823 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28836 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28843 | 4 | — | 0460-statistics-1.js |
| statMedian | 28853 | 1 | — | 0460-statistics-1.js |
| statSum | 28857 | 5 | — | 0460-statistics-1.js |
| statOne | 28863 | 17 | — | 0460-statistics-1.js |
| allSame | 28883 | 1 | — | 0460-statistics-1.js |
| statLine | 28886 | 17 | — | 0460-statistics-1.js |
| statR2 | 28905 | 10 | — | 0460-statistics-1.js |
| statModels | 28916 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29035 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29045 | 14 | — | 0460-statistics-1.js |
| slipKey | 29087 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29089 | 155 | — | 0460-statistics-1.js |
| importDecode | 29259 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29276 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29297 | 7 | — | 0460-statistics-1.js |
| importParse | 29305 | 33 | — | 0460-statistics-1.js |
| importFailText | 29338 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29349 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29364 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29439 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29463 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29469 | 2 | — | 0460-statistics-1.js |
| noteWord | 29473 | 1 | — | 0460-statistics-1.js |
| noteUses | 29475 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29489 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30165 | 9 | — | 0460-statistics-1.js |
| DISTS | 30175 | 7 | — | 0460-statistics-1.js |
| distCheck | 30184 | 7 | — | 0460-statistics-1.js |
| distPdf | 30192 | 14 | — | 0460-statistics-1.js |
| distMoments | 30227 | 7 | — | 0470-statistics-2.js |
| distRange | 30234 | 8 | — | 0470-statistics-2.js |
| distExpr | 30248 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30265 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30308 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30336 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30352 | 8 | — | 0470-statistics-2.js |
| tickNum | 30360 | 1 | — | 0470-statistics-2.js |
| binStep | 30364 | 10 | — | 0470-statistics-2.js |
| statPoly | 30375 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30396 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30398 | 1 | — | 0470-statistics-2.js |
| statsNow | 30404 | 1 | — | 0470-statistics-2.js |
| statsWith | 30411 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30423 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30446 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30460 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31198 | 170 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31574 | 1 | — | 0480-tools-1.js |
| toolMatches | 31575 | 6 | — | 0480-tools-1.js |
| toolTexts | 31586 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31599 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31608 | 4 | — | 0480-tools-1.js |
| toolMoment | 31617 | 1 | — | 0480-tools-1.js |
| toolCopy | 31618 | 1 | — | 0480-tools-1.js |
| toolKeep | 31619 | 1 | — | 0480-tools-1.js |
| toolMemo | 31621 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31622 | 1 | — | 0480-tools-1.js |
| itApi | 31623 | 8 | — | 0480-tools-1.js |
| loadCAD | 31632 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31638 | 4 | — | 0480-tools-1.js |
| cadApi | 31642 | 12 | — | 0480-tools-1.js |
| openCAD | 31654 | 4 | — | 0480-tools-1.js |
| pickCad | 31660 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31685 | 8 | — | 0480-tools-1.js |
| cadArrived | 31693 | 26 | — | 0480-tools-1.js |
| loadAR | 31720 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31723 | 4 | — | 0480-tools-1.js |
| arApi | 31729 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31736 | 3 | — | 0480-tools-1.js |
| loadTech | 31742 | 4 | — | 0480-tools-1.js |
| jsonOf | 31746 | 1 | — | 0480-tools-1.js |
| techApi | 31747 | 23 | — | 0480-tools-1.js |
| openTech | 31770 | 3 | — | 0480-tools-1.js |
| addToolLine | 31775 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31789 | 1 | — | 0480-tools-1.js |
| itKindOf | 31794 | 15 | — | 0480-tools-1.js |
| itWork | 31809 | 4 | — | 0480-tools-1.js |
| itPreview | 31814 | 8 | — | 0480-tools-1.js |
| itCommit | 31823 | 8 | — | 0480-tools-1.js |
| updateItBand | 31834 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31850 | 3 | — | 0480-tools-1.js |
| useTool | 31853 | 11 | — | 0480-tools-1.js |
| toolRow | 31864 | 5 | — | 0480-tools-1.js |
| openTools | 31869 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31935 | 2 | — | 0480-tools-1.js |
| PV | 31938 | 23 | — | 0480-tools-1.js |
| PHYS | 31963 | 144 | — | 0480-tools-1.js |
| sigDigits | 32108 | 8 | — | 0480-tools-1.js |
| sigRound | 32118 | 13 | — | 0480-tools-1.js |
| unitShow | 32132 | 1 | — | 0480-tools-1.js |
| supNum | 32133 | 1 | — | 0480-tools-1.js |
| unitDim | 32136 | 8 | — | 0480-tools-1.js |
| physValue | 32146 | 11 | — | 0480-tools-1.js |
| physParse | 32158 | 6 | — | 0480-tools-1.js |
| physSolve | 32165 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32205 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32406 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32407 | 1 | — | 0480-tools-1.js |
| prRng | 32410 | 5 | — | 0480-tools-1.js |
| prGcd | 32415 | 1 | — | 0480-tools-1.js |
| prQ | 32416 | 1 | — | 0480-tools-1.js |
| prQtext | 32417 | 1 | — | 0480-tools-1.js |
| prPoly | 32420 | 9 | — | 0480-tools-1.js |
| prMake | 32430 | 75 | — | 0480-tools-1.js |
| prSteps | 32506 | 1 | — | 0480-tools-1.js |
| prAsk | 32507 | 6 | — | 0480-tools-1.js |
| prAnswer | 32514 | 8 | — | 0480-tools-1.js |
| prParts | 32523 | 7 | — | 0480-tools-1.js |
| prJudge | 32531 | 23 | — | 0480-tools-1.js |
| prHint | 32555 | 11 | — | 0480-tools-1.js |
| prRedo | 32566 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32567 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32568 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32572 | 2 | — | 0480-tools-1.js |
| prIsIT | 32574 | 1 | — | 0480-tools-1.js |
| prSub | 32575 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32576 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32577 | 76 | — | 0480-tools-1.js |
| prAskIT | 32653 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32679 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32691 | 18 | — | 0480-tools-1.js |
| prHintIT | 32710 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32738 | 32 | — | 0480-tools-1.js |
| itGoName | 32886 | 6 | — | 0490-tools-2.js |
| itGo | 32892 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32897 | 23 | — | 0490-tools-2.js |
| openITIndex | 32920 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32934 | 13 | — | 0490-tools-2.js |
| prPrint | 32947 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32957 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33067 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33151 | 1 | — | 0490-tools-2.js |
| cardOf | 33160 | 1 | — | 0490-tools-2.js |
| levelName | 33161 | 1 | — | 0490-tools-2.js |
| openLearn | 33162 | 30 | — | 0490-tools-2.js |
| cardGraph | 33193 | 34 | — | 0490-tools-2.js |
| cardExample | 33231 | 18 | — | 0490-tools-2.js |
| cardSection | 33249 | 1 | — | 0490-tools-2.js |
| symLearned | 33266 | 1 | — | 0490-tools-2.js |
| symDictInto | 33267 | 26 | — | 0490-tools-2.js |
| symExample | 33297 | 7 | — | 0490-tools-2.js |
| symSlider | 33305 | 25 | — | 0490-tools-2.js |
| openSymCard | 33331 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33358 | 33 | — | 0490-tools-2.js |
| openCard | 33392 | 34 | — | 0490-tools-2.js |
| autoArgs | 33427 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33437 | 27 | — | 0490-tools-2.js |
| keyWhere | 33468 | 8 | — | 0490-tools-2.js |
| howShown | 33476 | 1 | — | 0490-tools-2.js |
| howGo | 33477 | 1 | — | 0490-tools-2.js |
| howRow | 33478 | 9 | — | 0490-tools-2.js |
| cardForLine | 33488 | 24 | — | 0490-tools-2.js |
| cardKeys | 33513 | 1 | — | 0490-tools-2.js |
| cardHow | 33518 | 7 | — | 0490-tools-2.js |
| lsE | 33526 | 1 | — | 0490-tools-2.js |
| lsS | 33527 | 1 | — | 0490-tools-2.js |
| lessonFill | 33538 | 10 | — | 0490-tools-2.js |
| prHow | 33549 | 1 | — | 0490-tools-2.js |
| unitSheet | 33552 | 10 | — | 0490-tools-2.js |
| newestLine | 33565 | 1 | — | 0490-tools-2.js |
| openToolId | 33566 | 1 | — | 0490-tools-2.js |
| open3dTry | 33567 | 7 | — | 0490-tools-2.js |
| needLine | 33574 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33575 | 36 | — | 0490-tools-2.js |
| openAppCard | 33611 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33630 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33635 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33643 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33655 | 8 | — | 0500-lists.js |
| openLists | 33663 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33673 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33735 | 2 | — | 0510-result-actions.js |
| copyActs | 33737 | 1 | — | 0510-result-actions.js |
| valueSheet | 33738 | 6 | — | 0510-result-actions.js |
| resultSheet | 33746 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33760 | 7 | — | 0510-result-actions.js |
| keepResult | 33772 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33939 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34144 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34181 | 10 | — | 0520-settings.js |
| fitBar | 34197 | 8 | — | 0520-settings.js |
| fitEntry | 34215 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34231 | 10 | — | 0520-settings.js |
| precisionSheet | 34242 | 14 | — | 0520-settings.js |
| cycle | 34256 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34282 | 5 | — | 0530-about.js |
| shareApp | 34288 | 6 | — | 0530-about.js |
| sendFeedback | 34296 | 9 | — | 0530-about.js |
| openAbout | 34305 | 51 | — | 0530-about.js |
| loadLicenses | 34357 | 10 | — | 0530-about.js |
| openLicenses | 34367 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34397 | 1 | — | 0540-pro.js |
| proPrompt | 34403 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34440 | 5 | — | 0540-pro.js |
| openTerms | 34448 | 1 | — | 0540-pro.js |
| cautionLine | 34454 | 4 | — | 0540-pro.js |
| joinSentences | 34459 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34464 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34476 | 1 | — | 0540-pro.js |
| PRO_LINE | 34478 | 24 | — | 0540-pro.js |
| PRO_INFO | 34503 | 32 | — | 0540-pro.js |
| proFeatures | 34539 | 7 | — | 0540-pro.js |
| proIco | 34569 | 6 | — | 0540-pro.js |
| freeFeatures | 34576 | 6 | — | 0540-pro.js |
| openPro | 34582 | 7 | — | 0540-pro.js |
| proStrip | 34593 | 18 | — | 0540-pro.js |
| fillPro | 34611 | 78 | — | 0540-pro.js |
| buyPro | 34689 | 4 | — | 0540-pro.js |
| restorePro | 34693 | 5 | — | 0540-pro.js |
| proChanged | 34699 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34715 | 30 | — | 0550-export.js |
| plainNumber | 34750 | 4 | — | 0550-export.js |
| clearHistImport | 34762 | 4 | histImport | 0550-export.js |
| importHistory | 34766 | 6 | histImport | 0550-export.js |
| csvContext | 34787 | 6 | — | 0550-export.js |
| readContext | 34793 | 13 | — | 0550-export.js |
| mapSnapshot | 34806 | 1 | — | 0550-export.js |
| fitFormOk | 34811 | 1 | — | 0550-export.js |
| histArith | 34817 | 28 | — | 0550-export.js |
| histValueOk | 34845 | 1 | — | 0550-export.js |
| histDec | 34853 | 1 | — | 0550-export.js |
| histKindCell | 34861 | 1 | — | 0550-export.js |
| histValueCell | 34868 | 1 | — | 0550-export.js |
| histSolFits | 34871 | 9 | — | 0550-export.js |
| histValueFits | 34883 | 21 | — | 0550-export.js |
| histToolFromFile | 34908 | 15 | — | 0550-export.js |
| histKeyExpr | 34924 | 1 | — | 0550-export.js |
| histFromComma | 34926 | 7 | — | 0550-export.js |
| histFromFile | 34937 | 6 | — | 0550-export.js |
| histExprFromFile | 34946 | 4 | — | 0550-export.js |
| histMinute | 34952 | 1 | — | 0550-export.js |
| histFileSame | 34965 | 23 | — | 0550-export.js |
| histAnswerKey | 34991 | 6 | — | 0550-export.js |
| histSameLine | 35000 | 2 | — | 0550-export.js |
| renumberRead | 35006 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35021 | 6 | — | 0550-export.js |
| parseHistoryFile | 35028 | 91 | — | 0550-export.js |
| histCsvKey | 35144 | 1 | — | 0550-export.js |
| readHistoryFile | 35153 | 85 | histPinned | 0550-export.js |
| historyFileText | 35242 | 1 | — | 0550-export.js |
| exportHistory | 35245 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35276 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35281 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35289 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35299 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35305 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35314 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35332 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35362 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35385 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35392 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35427 | 7 | — | 0570-back-pause.js |
| resetKeys | 35438 | 5 | — | 0570-back-pause.js |
| resetSheet | 35443 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35468 | 12 | — | 0570-back-pause.js |
| undoReady | 35482 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35486 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35488 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35491 | 7 | — | 0570-back-pause.js |
| resetAll | 35498 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35528 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35537 | 23 | — | 0570-back-pause.js |
| defsOf | 35560 | 1 | — | 0570-back-pause.js |
| namesGone | 35562 | 10 | — | 0570-back-pause.js |
| putBackLater | 35575 | 7 | — | 0570-back-pause.js |
| lostSheet | 35584 | 10 | — | 0570-back-pause.js |
| resetUndo | 35594 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35655 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35664 | 4 | — | 0570-back-pause.js |
| plainObj | 35668 | 1 | — | 0570-back-pause.js |
| keptInner | 35670 | 1 | — | 0570-back-pause.js |
| nameOk | 35672 | 1 | — | 0570-back-pause.js |
| textOk | 35673 | 1 | — | 0570-back-pause.js |
| defVarOk | 35674 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35675 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35678 | 2 | — | 0570-back-pause.js |
| backupValue | 35681 | 56 | — | 0570-back-pause.js |
| backupCheck | 35740 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35789 | 4 | — | 0570-back-pause.js |
| utf8Size | 35814 | 10 | — | 0570-back-pause.js |
| megabytes | 35824 | 1 | — | 0570-back-pause.js |
| groupedInt | 35825 | 1 | — | 0570-back-pause.js |
| backupOver | 35827 | 35 | — | 0570-back-pause.js |
| backupData | 35863 | 24 | — | 0570-back-pause.js |
| backupExport | 35887 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35924 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35938 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35956 | 13 | — | 0570-back-pause.js |
| backupArrived | 35970 | 7 | — | 0570-back-pause.js |
| backupSheet | 35978 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36008 | 1 | — | 0570-back-pause.js |
| defineEach | 36010 | 12 | — | 0570-back-pause.js |
| backupApply | 36022 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36071 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36072 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36105 | 3 | — | 0580-boot.js |
| activeSkin | 36108 | 1 | — | 0580-boot.js |
| skinFace | 36110 | 6 | — | 0580-boot.js |
| openSettingAt | 36117 | 8 | — | 0580-boot.js |
| openThemes | 36126 | 5 | — | 0580-boot.js |
| closeSkinTip | 36136 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36137 | 21 | skinTip | 0580-boot.js |
| tellBars | 36161 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36171 | 7 | — | 0580-boot.js |
| addKeyHint | 36179 | 4 | — | 0580-boot.js |
| syncKeyHints | 36183 | 6 | — | 0580-boot.js |
| fitKeyHints | 36191 | 13 | — | 0580-boot.js |
| applyTheme | 36205 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36236 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36260 | 20 | — | 0580-boot.js |
| chooseLanguage | 36283 | 5 | — | 0580-boot.js |
| langAutoLabel | 36289 | 5 | — | 0580-boot.js |
| langAutoNote | 36294 | 1 | — | 0580-boot.js |
| setLanguage | 36295 | 25 | — | 0580-boot.js |
| boot | 36344 | 28 | — | 0580-boot.js |
| startupMark | 36377 | 8 | — | 0580-boot.js |
| startEngine | 36385 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
