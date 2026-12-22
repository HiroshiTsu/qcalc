# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,542、ページの関数の一番上の関数 1,600、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22740 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30544 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29573 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24125 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22484 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5138 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27432 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25551 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34032 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16296 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13410 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21570 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24769 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32290 | 193 | tools | 0480-tools-1.js |
| openWhole | 8871 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18889 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20563 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31282 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19654 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16519 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21362 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29173 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11179 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25860 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32048 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17084 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16041 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15795 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14090 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21036 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11341 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27665 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10613 | 36 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26033 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8008 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26161 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29446 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 47 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12266 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36169 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5115 | 3 | 2 | commit, commitWork |
| stopping | 5115 | 3 | 2 | commit, commitWork |
| skinTip | 36234 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5115 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11712 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12266 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34858 | 1 | 2 | clearHistImport, importHistory |
| S | 723 | 79 | 1 | openSettings |
| NF | 794 | 45 | 1 | applyNumFmt |
| commaMode | 794 | 35 | 1 | applyNumFmt |
| engineReady | 3127 | 11 | 1 | startEngine |
| ansNos | 1459 | 8 | 1 | setAnsNos |
| PRO | 1018 | 6 | 1 | proChanged |
| keysFolded | 2109 | 6 | 1 | foldKeys |
| dualKeys | 2065 | 5 | 1 | applyDualKeys |
| histTouching | 1591 | 4 | 1 | histTouchEnd |
| rpnKeys | 2018 | 4 | 1 | buildKeypad |
| digitsSeen | 26876 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34371 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1576 | 2 | 1 | showPreview |
| progEl | 2237 | 2 | 1 | progBand |
| previewTimer | 3127 | 2 | 1 | exprChanged |
| busyTimer | 5115 | 2 | 1 | commitWork |
| flashTimer | 5409 | 2 | 1 | flashRecorded |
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
| digitSpaces | 940 | 22 | — | 0050-number-format.js |
| groupedRun | 965 | 11 | — | 0050-number-format.js |
| formatProblem | 977 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1019 | 8 | — | 0060-pro.js |
| proOffered | 1027 | 1 | — | 0060-pro.js |
| hasPro | 1028 | 1 | — | 0060-pro.js |
| proGate | 1099 | 6 | — | 0060-pro.js |
| maxPrecision | 1105 | 1 | — | 0060-pro.js |
| try3dLeft | 1115 | 4 | — | 0060-pro.js |
| can3d | 1119 | 1 | — | 0060-pro.js |
| may3d | 1121 | 1 | — | 0060-pro.js |
| open3dOk | 1123 | 6 | — | 0060-pro.js |
| startTry3d | 1129 | 6 | — | 0060-pro.js |
| endTry3d | 1136 | 7 | — | 0060-pro.js |
| showTry3d | 1143 | 1 | — | 0060-pro.js |
| trycadLeft | 1148 | 1 | — | 0060-pro.js |
| trycadMark | 1152 | 1 | — | 0060-pro.js |
| trycadWasOn | 1153 | 1 | — | 0060-pro.js |
| cadOk | 1154 | 12 | — | 0060-pro.js |
| endTrycad | 1166 | 6 | — | 0060-pro.js |
| left3d | 1174 | 6 | — | 0060-pro.js |
| reviewApi | 1204 | 4 | — | 0060-pro.js |
| reviewRec | 1208 | 1 | — | 0060-pro.js |
| installTime | 1216 | 6 | — | 0060-pro.js |
| reviewWhy | 1223 | 22 | — | 0060-pro.js |
| reviewMoment | 1246 | 6 | — | 0060-pro.js |
| askReview | 1252 | 6 | — | 0060-pro.js |
| reviewNote | 1258 | 1 | — | 0060-pro.js |
| noteUse | 1264 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1269 | 9 | — | 0060-pro.js |
| reviewDone | 1279 | 7 | — | 0060-pro.js |
| decimalsOnly | 1293 | 1 | — | 0060-pro.js |
| optsFor | 1294 | 4 | — | 0060-pro.js |
| addNotes | 1301 | 4 | — | 0060-pro.js |
| exactBeside | 1308 | 4 | — | 0060-pro.js |
| plainerForms | 1312 | 16 | — | 0060-pro.js |
| engineOpts | 1328 | 7 | — | 0060-pro.js |
| timeLimit | 1349 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1367 | 14 | — | 0070-history.js |
| histLineCheck | 1407 | 16 | — | 0070-history.js |
| validAnsNo | 1423 | 1 | — | 0070-history.js |
| histNoOf | 1441 | 1 | — | 0070-history.js |
| numberLines | 1444 | 6 | histNo | 0070-history.js |
| ansSkip | 1458 | 1 | — | 0070-history.js |
| setAnsNos | 1467 | 4 | ansNos | 0070-history.js |
| ansOf | 1473 | 13 | — | 0070-history.js |
| ansFollowHistory | 1488 | 12 | — | 0070-history.js |
| ansNowIndex | 1501 | 6 | — | 0070-history.js |
| toAsk | 1522 | 1 | — | 0070-history.js |
| askUses | 1523 | 16 | — | 0070-history.js |
| saveHistoryNow | 1540 | 1 | — | 0070-history.js |
| trimHistory | 1543 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1602 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1608 | 1 | — | 0080-elements-1.js |
| histUser | 1609 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1610 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1636 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1651 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1662 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1684 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1690 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1709 | 1 | — | 0080-elements-1.js |
| pinchApply | 1712 | 9 | — | 0080-elements-1.js |
| freezeLong | 1725 | 9 | — | 0080-elements-1.js |
| thawLong | 1734 | 1 | — | 0080-elements-1.js |
| bindPinch | 1735 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1845 | 1 | — | 0080-elements-1.js |
| makeKey | 1884 | 44 | — | 0080-elements-1.js |
| bindPress | 1931 | 26 | — | 0080-elements-1.js |
| openVarPop | 1960 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1974 | 1 | — | 0080-elements-1.js |
| symPage | 1978 | 23 | — | 0080-elements-1.js |
| symFields | 2002 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2019 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2067 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2090 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2091 | 12 | — | 0080-elements-1.js |
| foldKeys | 2110 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2126 | 35 | — | 0080-elements-1.js |
| setPage | 2161 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2174 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2187 | 9 | — | 0080-elements-1.js |
| progOn | 2207 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2208 | 4 | — | 0080-elements-1.js |
| progType | 2213 | 7 | — | 0080-elements-1.js |
| progInt | 2221 | 5 | — | 0080-elements-1.js |
| progParts | 2226 | 11 | — | 0080-elements-1.js |
| progBand | 2238 | 10 | progEl | 0080-elements-1.js |
| progSave | 2248 | 1 | — | 0080-elements-1.js |
| rpnClean | 2264 | 9 | — | 0080-elements-1.js |
| rpnItem | 2274 | 8 | — | 0080-elements-1.js |
| rpnLine | 2283 | 1 | — | 0080-elements-1.js |
| rpnFill | 2285 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2292 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2299 | 1 | — | 0080-elements-1.js |
| rpnSave | 2301 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2302 | 1 | — | 0080-elements-1.js |
| rpnKey | 2306 | 7 | — | 0080-elements-1.js |
| rpnArg | 2316 | 14 | — | 0080-elements-1.js |
| rpnWork | 2333 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2343 | 1 | — | 0080-elements-1.js |
| rpnTake | 2344 | 15 | — | 0080-elements-1.js |
| rpnOp | 2359 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2384 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2395 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2406 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2412 | 7 | — | 0080-elements-1.js |
| rpnShown | 2423 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2436 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2467 | 6 | — | 0080-elements-1.js |
| progRefresh | 2474 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2479 | 37 | — | 0080-elements-1.js |
| offerUndo | 2525 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2530 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2548 | 8 | — | 0080-elements-1.js |
| tgt | 2560 | 1 | — | 0080-elements-1.js |
| targetChanged | 2561 | 1 | — | 0080-elements-1.js |
| boxSelected | 2563 | 1 | — | 0080-elements-1.js |
| insert | 2564 | 32 | — | 0080-elements-1.js |
| naturalKey | 2601 | 17 | — | 0080-elements-1.js |
| naturalMove | 2620 | 11 | — | 0080-elements-1.js |
| mlOn | 2638 | 1 | — | 0080-elements-1.js |
| mlLoad | 2639 | 10 | — | 0080-elements-1.js |
| mlSetup | 2650 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2679 | 1 | — | 0080-elements-1.js |
| mlFromField | 2682 | 12 | — | 0080-elements-1.js |
| mlChanged | 2695 | 12 | — | 0080-elements-1.js |
| mlTidy | 2710 | 5 | — | 0080-elements-1.js |
| mlWords | 2716 | 5 | — | 0080-elements-1.js |
| mlTeX | 2726 | 15 | — | 0080-elements-1.js |
| mlInsert | 2742 | 11 | — | 0080-elements-1.js |
| mlAction | 2754 | 9 | — | 0080-elements-1.js |
| action | 2763 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2853 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2971 | 14 | — | 0080-elements-1.js |
| autosize | 2985 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3007 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3014 | 15 | — | 0080-elements-1.js |
| revealX | 3029 | 15 | — | 0080-elements-1.js |
| focusExpr | 3044 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3062 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3094 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3110 | 7 | — | 0090-elements-2.js |
| normalizeField | 3117 | 7 | — | 0090-elements-2.js |
| noteField | 3134 | 9 | — | 0090-elements-2.js |
| stepField | 3143 | 13 | — | 0090-elements-2.js |
| syncTyping | 3158 | 1 | — | 0090-elements-2.js |
| exprChanged | 3159 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3180 | 1 | — | 0090-elements-2.js |
| updateMathView | 3184 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3214 | 8 | — | 0090-elements-2.js |
| mathMarks | 3225 | 9 | — | 0090-elements-2.js |
| naturalSource | 3237 | 8 | — | 0090-elements-2.js |
| revealAt | 3245 | 10 | — | 0090-elements-2.js |
| revealIn | 3256 | 5 | — | 0090-elements-2.js |
| inputNotes | 3294 | 86 | — | 0090-elements-2.js |
| withNotes | 3381 | 10 | — | 0090-elements-2.js |
| previewFor | 3393 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3420 | 9 | — | 0090-elements-2.js |
| previewRefs | 3432 | 9 | — | 0090-elements-2.js |
| runPreview | 3441 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3477 | 16 | — | 0090-elements-2.js |
| shownText | 3494 | 6 | — | 0090-elements-2.js |
| displayResult | 3500 | 6 | — | 0090-elements-2.js |
| copyResultText | 3508 | 5 | — | 0090-elements-2.js |
| latexOf | 3516 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3550 | 20 | — | 0090-elements-2.js |
| ungroupText | 3572 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3578 | 4 | — | 0090-elements-2.js |
| resultText | 3582 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3593 | 40 | — | 0090-elements-2.js |
| supText | 3646 | 1 | — | 0090-elements-2.js |
| topApprox | 3648 | 13 | — | 0090-elements-2.js |
| resultLines | 3662 | 7 | — | 0090-elements-2.js |
| hasUnits | 3670 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3676 | 7 | — | 0090-elements-2.js |
| numberNodes | 3686 | 41 | — | 0090-elements-2.js |
| plainInto | 3728 | 14 | — | 0090-elements-2.js |
| groupText | 3748 | 14 | — | 0090-elements-2.js |
| mathWords | 3766 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3830 | 8 | — | 0090-elements-2.js |
| mjLoad | 3844 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3864 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3901 | 7 | — | 0090-elements-2.js |
| showResult | 3908 | 20 | — | 0090-elements-2.js |
| showReply | 3928 | 1 | — | 0090-elements-2.js |
| fitLines | 3931 | 27 | — | 0090-elements-2.js |
| mathResult | 3964 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4105 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4106 | 6 | — | 0090-elements-2.js |
| endsOpen | 4113 | 1 | — | 0090-elements-2.js |
| localMessage | 4114 | 13 | — | 0090-elements-2.js |
| sayable | 4135 | 1 | — | 0090-elements-2.js |
| POLE | 4136 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4137 | 1 | — | 0090-elements-2.js |
| typedCall | 4139 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4150 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4163 | 1 | — | 0100-giac-1.js |
| casKind | 4164 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4183 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4195 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4205 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4215 | 10 | — | 0100-giac-1.js |
| casHint | 4226 | 13 | — | 0100-giac-1.js |
| casLoad | 4242 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4246 | 9 | — | 0100-giac-1.js |
| casFailText | 4257 | 1 | — | 0100-giac-1.js |
| casPlain | 4264 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4265 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4270 | 6 | — | 0100-giac-1.js |
| casSame | 4278 | 5 | — | 0100-giac-1.js |
| casNum | 4299 | 6 | — | 0100-giac-1.js |
| casClose | 4307 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4312 | 1 | — | 0100-giac-1.js |
| listOf | 4313 | 1 | — | 0100-giac-1.js |
| casCheck | 4314 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4422 | 5 | — | 0100-giac-1.js |
| casDefinite | 4432 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4484 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4516 | 23 | — | 0100-giac-1.js |
| topSplit | 4540 | 9 | — | 0100-giac-1.js |
| casAngled | 4555 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4561 | 12 | — | 0100-giac-1.js |
| casTry | 4573 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4708 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4727 | 65 | — | 0100-giac-1.js |
| topArgs | 4793 | 10 | — | 0100-giac-1.js |
| engineForm | 4807 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4808 | 75 | — | 0100-giac-1.js |
| exactAgain | 4894 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4905 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4942 | 15 | — | 0100-giac-1.js |
| quantityName | 4957 | 1 | — | 0100-giac-1.js |
| dimText | 4959 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4971 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4976 | 25 | — | 0100-giac-1.js |
| showPreview | 5009 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5021 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5022 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5023 | 36 | — | 0100-giac-1.js |
| inchHint | 5062 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5073 | 1 | — | 0100-giac-1.js |
| symbolNote | 5076 | 20 | — | 0100-giac-1.js |
| inchNote | 5096 | 11 | — | 0100-giac-1.js |
| cutMessage | 5108 | 6 | — | 0100-giac-1.js |
| commit | 5126 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5138 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5403 | 1 | — | 0100-giac-1.js |
| keptStale | 5404 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5406 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5410 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5417 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5461 | 19 | — | 0100-giac-1.js |
| releaseKept | 5482 | 31 | kept | 0100-giac-1.js |
| keptCut | 5518 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5566 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5589 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5599 | 16 | — | 0100-giac-1.js |
| definitionMade | 5615 | 27 | — | 0100-giac-1.js |
| setInput | 5642 | 8 | — | 0100-giac-1.js |
| hasAns | 5656 | 1 | — | 0110-giac-2.js |
| ansResolved | 5657 | 13 | — | 0110-giac-2.js |
| ansAgain | 5675 | 22 | ansLater | 0110-giac-2.js |
| announce | 5720 | 7 | — | 0110-giac-2.js |
| formBoxes | 5753 | 1 | — | 0110-giac-2.js |
| cfRow | 5755 | 1 | — | 0110-giac-2.js |
| cfCol | 5756 | 1 | — | 0110-giac-2.js |
| cfOp | 5757 | 1 | — | 0110-giac-2.js |
| cfBig | 5758 | 1 | — | 0110-giac-2.js |
| cfT | 5759 | 1 | — | 0110-giac-2.js |
| cfLbl | 5760 | 1 | — | 0110-giac-2.js |
| textWidth | 5860 | 1 | — | 0110-giac-2.js |
| cfTeX | 5862 | 1 | — | 0110-giac-2.js |
| renderTeX | 5863 | 4 | — | 0110-giac-2.js |
| scanBox | 5871 | 11 | — | 0110-giac-2.js |
| boxText | 5883 | 5 | — | 0110-giac-2.js |
| isName | 5888 | 1 | — | 0110-giac-2.js |
| asUnknown | 5891 | 5 | — | 0110-giac-2.js |
| formUnknown | 5899 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5901 | 9 | — | 0110-giac-2.js |
| formVar | 5911 | 5 | — | 0110-giac-2.js |
| formValue | 5916 | 10 | — | 0110-giac-2.js |
| eqNames | 5927 | 4 | — | 0110-giac-2.js |
| countEq | 5931 | 1 | — | 0110-giac-2.js |
| formProblems | 5933 | 36 | — | 0110-giac-2.js |
| formMissing | 5970 | 9 | — | 0110-giac-2.js |
| openForm | 5980 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6103 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6165 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6189 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6239 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6243 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6278 | 7 | — | 0110-giac-2.js |
| showCellPos | 6285 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6290 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6318 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6328 | 1 | — | 0110-giac-2.js |
| buildEquations | 6329 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6363 | 2 | — | 0110-giac-2.js |
| removeEquation | 6365 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6376 | 6 | — | 0110-giac-2.js |
| eqSide | 6383 | 5 | — | 0110-giac-2.js |
| solveExpr | 6388 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6402 | 4 | — | 0110-giac-2.js |
| closeForm | 6406 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6418 | 4 | — | 0110-giac-2.js |
| focusBox | 6425 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6434 | 11 | — | 0110-giac-2.js |
| formEnter | 6448 | 17 | — | 0110-giac-2.js |
| formChanged | 6465 | 67 | — | 0110-giac-2.js |
| revealResult | 6536 | 14 | — | 0110-giac-2.js |
| formInsert | 6551 | 17 | — | 0110-giac-2.js |
| formCalculate | 6568 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6601 | 8 | — | 0110-giac-2.js |
| formRestore | 6609 | 8 | — | 0110-giac-2.js |
| formRemember | 6618 | 19 | — | 0110-giac-2.js |
| keepDraft | 6640 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6645 | 5 | — | 0110-giac-2.js |
| formStep | 6651 | 14 | — | 0110-giac-2.js |
| formClear | 6665 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6676 | 23 | — | 0110-giac-2.js |
| matrixCells | 6700 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6710 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6723 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6740 | 11 | — | 0110-giac-2.js |
| pasteValue | 6753 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6761 | 10 | — | 0110-giac-2.js |
| pastedValues | 6772 | 12 | — | 0110-giac-2.js |
| pasteText | 6786 | 6 | — | 0110-giac-2.js |
| clipApi | 6795 | 1 | — | 0110-giac-2.js |
| clipShow | 6798 | 4 | — | 0110-giac-2.js |
| clipLook | 6802 | 8 | — | 0110-giac-2.js |
| clipPaste | 6810 | 14 | — | 0110-giac-2.js |
| pasteChoice | 6826 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6893 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6902 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6931 | 27 | — | 0110-giac-2.js |
| parseBlock | 6958 | 17 | — | 0110-giac-2.js |
| formPaste | 6975 | 42 | — | 0110-giac-2.js |
| splitTop | 7019 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7030 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7073 | 8 | — | 0110-giac-2.js |
| hasX | 7087 | 1 | — | 0110-giac-2.js |
| hasVar | 7088 | 1 | — | 0110-giac-2.js |
| r6 | 7089 | 1 | — | 0110-giac-2.js |
| eqVars | 7090 | 4 | — | 0110-giac-2.js |
| formGraphable | 7094 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7114 | 11 | — | 0110-giac-2.js |
| around | 7125 | 1 | — | 0110-giac-2.js |
| pairText | 7126 | 1 | — | 0110-giac-2.js |
| formGraph | 7127 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7211 | 11 | — | 0120-giac-3.js |
| plotSystem | 7223 | 15 | — | 0120-giac-3.js |
| matrixRows | 7249 | 15 | — | 0120-giac-3.js |
| graphRoute | 7264 | 32 | — | 0120-giac-3.js |
| graphOf | 7296 | 23 | — | 0120-giac-3.js |
| graphLabel | 7320 | 2 | — | 0120-giac-3.js |
| plottable | 7327 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7336 | 1 | — | 0120-giac-3.js |
| beforeClose | 7338 | 4 | — | 0120-giac-3.js |
| selectBox | 7344 | 17 | — | 0120-giac-3.js |
| firstPart | 7363 | 5 | — | 0120-giac-3.js |
| referenceParts | 7381 | 1 | — | 0120-giac-3.js |
| referenceText | 7382 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7383 | 1 | — | 0120-giac-3.js |
| lineRefs | 7385 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7386 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7408 | 16 | — | 0120-giac-3.js |
| rowValue | 7454 | 7 | — | 0120-giac-3.js |
| insertText | 7464 | 7 | — | 0120-giac-3.js |
| wrapValue | 7471 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7485 | 7 | — | 0120-giac-3.js |
| roundHowText | 7493 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7499 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7524 | 4 | — | 0120-giac-3.js |
| halfUlp | 7529 | 5 | — | 0120-giac-3.js |
| keptValue | 7541 | 7 | — | 0120-giac-3.js |
| applyUnc | 7550 | 10 | — | 0120-giac-3.js |
| settlePM | 7564 | 1 | — | 0120-giac-3.js |
| settleUnc | 7569 | 21 | — | 0120-giac-3.js |
| pmRight | 7608 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7609 | 1 | — | 0120-giac-3.js |
| lossKind | 7610 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7625 | 1 | — | 0120-giac-3.js |
| lossFound | 7628 | 17 | — | 0120-giac-3.js |
| settleLoss | 7647 | 31 | — | 0120-giac-3.js |
| lossPreview | 7680 | 6 | — | 0120-giac-3.js |
| decParts | 7688 | 6 | — | 0120-giac-3.js |
| sigDigits | 7695 | 1 | — | 0120-giac-3.js |
| roundSig | 7697 | 12 | — | 0120-giac-3.js |
| decAgree | 7710 | 7 | — | 0120-giac-3.js |
| curPrecision | 7718 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7722 | 1 | — | 0120-giac-3.js |
| ansBack | 7738 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7756 | 1 | — | 0120-giac-3.js |
| bigGet | 7762 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7765 | 1 | — | 0120-giac-3.js |
| bigTried | 7766 | 1 | — | 0120-giac-3.js |
| hpGet | 7767 | 1 | — | 0120-giac-3.js |
| selUnc | 7771 | 5 | — | 0120-giac-3.js |
| lineUsable | 7777 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7779 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7783 | 5 | — | 0120-giac-3.js |
| refApprox | 7789 | 12 | — | 0120-giac-3.js |
| refineRefs | 7805 | 31 | — | 0120-giac-3.js |
| askExact | 7840 | 5 | — | 0120-giac-3.js |
| knowSure | 7847 | 17 | — | 0120-giac-3.js |
| sureRefs | 7865 | 1 | — | 0120-giac-3.js |
| lineAgain | 7871 | 1 | — | 0120-giac-3.js |
| bigExact | 7872 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7914 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7926 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7932 | 4 | — | 0120-giac-3.js |
| insertResult | 7937 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7975 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7984 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7986 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7992 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7993 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8001 | 1 | — | 0120-giac-3.js |
| renderHistory | 8009 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8048 | 4 | — | 0120-giac-3.js |
| drawOlder | 8052 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8067 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8071 | 12 | — | 0120-giac-3.js |
| historyItem | 8084 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8147 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8173 | 16 | — | 0120-giac-3.js |
| oneItems | 8195 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8196 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8197 | 11 | — | 0120-giac-3.js |
| oneLines | 8208 | 14 | — | 0120-giac-3.js |
| edgeFade | 8224 | 6 | — | 0120-giac-3.js |
| fadeSel | 8234 | 1 | — | 0120-giac-3.js |
| fadesIn | 8235 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8248 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8257 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8283 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8334 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8335 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8343 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8377 | 92 | — | 0120-giac-3.js |
| functionOfX | 8472 | 8 | — | 0120-giac-3.js |
| outerParens | 8481 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8500 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8559 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8569 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8579 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8592 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8596 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8608 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8620 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8623 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8643 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8649 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8650 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8657 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8686 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8687 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8691 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8711 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8824 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8871 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9060 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9125 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9157 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9177 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10289 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10301 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10324 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10331 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10348 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10352 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10353 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10365 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10376 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10438 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10477 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10597 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10639 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10646 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10647 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10660 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10661 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10662 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10668 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10694 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10702 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10768 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10810 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10819 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10828 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10837 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10847 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10861 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10877 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10882 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10894 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10895 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10896 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10898 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10901 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10908 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10920 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10921 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10923 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10932 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10935 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10946 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10947 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10964 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10980 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10995 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11009 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11010 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11012 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11059 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11077 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11085 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11106 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11107 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11118 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11131 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11165 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11179 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11333 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11342 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11360 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11369 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11390 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11396 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11417 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11423 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11433 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11448 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11480 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11485 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11524 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11553 | 17 | — | 0150-a-line-of-the.js |
| panel | 11572 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11617 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11684 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11692 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11713 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11718 | 14 | — | 0160-examples.js |
| runStarter | 11732 | 6 | nextOpts | 0160-examples.js |
| useExample | 11882 | 5 | — | 0160-examples.js |
| openExamples | 11887 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11921 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 11957 | 7 | — | 0170-catalogs.js |
| catName | 12001 | 1 | — | 0170-catalogs.js |
| openCatalog | 12120 | 73 | — | 0170-catalogs.js |
| localName | 12198 | 6 | — | 0170-catalogs.js |
| catalogRow | 12204 | 33 | — | 0170-catalogs.js |
| functionTemplate | 12239 | 11 | — | 0170-catalogs.js |
| useItem | 12250 | 5 | — | 0170-catalogs.js |
| unitText | 12292 | 5 | — | 0170-catalogs.js |
| loadSugData | 12297 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12304 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12332 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12348 | 15 | — | 0170-catalogs.js |
| unitsIn | 12365 | 14 | — | 0170-catalogs.js |
| unitNote | 12379 | 1 | — | 0170-catalogs.js |
| conversionChips | 12381 | 13 | — | 0170-catalogs.js |
| nameChips | 12396 | 40 | — | 0170-catalogs.js |
| unitCategory | 12437 | 4 | — | 0170-catalogs.js |
| showSuggest | 12441 | 11 | — | 0170-catalogs.js |
| applySuggest | 12453 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12474 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12516 | 62 | — | 0170-catalogs.js |
| argContext | 12584 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12602 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12638 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12666 | 1 | — | 0180-plot.js |
| topParts | 12668 | 12 | — | 0180-plot.js |
| topEquals | 12681 | 9 | — | 0180-plot.js |
| lineItems | 12693 | 28 | — | 0180-plot.js |
| equal2dKey | 12725 | 1 | — | 0180-plot.js |
| equal2dFor | 12726 | 9 | — | 0180-plot.js |
| plotItems | 12735 | 7 | — | 0180-plot.js |
| itemDefines | 12745 | 1 | — | 0180-plot.js |
| boxKind | 12759 | 1 | — | 0180-plot.js |
| tRange | 12761 | 1 | — | 0180-plot.js |
| sampleCurve | 12763 | 27 | — | 0180-plot.js |
| marchCells | 12792 | 48 | — | 0180-plot.js |
| gridAxis | 12840 | 1 | — | 0180-plot.js |
| computeImplicit | 12842 | 50 | — | 0180-plot.js |
| implicitWindow | 12893 | 8 | — | 0180-plot.js |
| shownExpr | 12904 | 1 | — | 0180-plot.js |
| setItems | 12905 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12946 | 1 | — | 0190-sliders.js |
| sliderLetters | 12948 | 13 | — | 0190-sliders.js |
| withSliders | 12962 | 4 | — | 0190-sliders.js |
| sliderOf | 12969 | 9 | — | 0190-sliders.js |
| sliderSet | 12978 | 5 | — | 0190-sliders.js |
| sliderValues | 12983 | 5 | — | 0190-sliders.js |
| sliderShown | 12988 | 1 | — | 0190-sliders.js |
| sliderBox | 12991 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13117 | 22 | — | 0190-sliders.js |
| sliderGif | 13141 | 39 | — | 0190-sliders.js |
| frameWithBand | 13181 | 12 | — | 0190-sliders.js |
| closedCurve | 13195 | 6 | — | 0190-sliders.js |
| selfCrossings | 13207 | 35 | — | 0190-sliders.js |
| crossesItself | 13242 | 38 | — | 0190-sliders.js |
| overlapShare | 13283 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13319 | 1 | — | 0190-sliders.js |
| curveValue | 13320 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13336 | 23 | — | 0190-sliders.js |
| computeCurves | 13359 | 12 | — | 0190-sliders.js |
| curvesBox | 13372 | 8 | — | 0190-sliders.js |
| drawCurves | 13380 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13400 | 10 | — | 0190-sliders.js |
| openPlot | 13410 | 200 | — | 0190-sliders.js |
| openPlotWith | 13618 | 30 | — | 0190-sliders.js |
| askEngine | 13654 | 4 | — | 0190-sliders.js |
| numValue | 13662 | 4 | — | 0190-sliders.js |
| exactText | 13667 | 4 | — | 0190-sliders.js |
| applyPending | 13672 | 45 | — | 0190-sliders.js |
| compute | 13717 | 92 | — | 0190-sliders.js |
| autoView | 13809 | 50 | — | 0190-sliders.js |
| ctlRoom | 13860 | 4 | — | 0190-sliders.js |
| withoutRoom | 13865 | 5 | — | 0190-sliders.js |
| gifRoom | 13871 | 5 | — | 0190-sliders.js |
| niceStep | 13876 | 6 | — | 0190-sliders.js |
| engineNum | 13883 | 3 | — | 0190-sliders.js |
| fmt | 13887 | 7 | — | 0190-sliders.js |
| gridValues | 13896 | 8 | — | 0190-sliders.js |
| viewOk | 13905 | 4 | — | 0190-sliders.js |
| draw | 13909 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14020 | 27 | — | 0190-sliders.js |
| shortValue | 14049 | 10 | — | 0190-sliders.js |
| zoom | 14059 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14090 | 134 | — | 0190-sliders.js |
| showPoint | 14224 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14250 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14299 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14300 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14305 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14321 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14325 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14326 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14341 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14370 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14380 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14401 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14460 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14469 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14480 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14491 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14502 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14527 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14542 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14563 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14577 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14596 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14616 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14629 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14658 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14686 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14705 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14728 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14734 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14742 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14761 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14792 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14804 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14817 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14819 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14824 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14831 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14841 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14859 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14886 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14954 | 56 | — | 0230-area.js |
| syncAreaBox | 15011 | 8 | — | 0230-area.js |
| setAreaOpen | 15021 | 11 | — | 0230-area.js |
| revToggled | 15034 | 11 | — | 0230-area.js |
| revFailed | 15053 | 6 | — | 0230-area.js |
| revLit | 15059 | 1 | — | 0230-area.js |
| revTo3d | 15060 | 25 | — | 0230-area.js |
| revHint | 15087 | 13 | — | 0230-area.js |
| revReady | 15102 | 7 | — | 0230-area.js |
| buildShapes | 15113 | 27 | — | 0230-area.js |
| buildShapes2d | 15140 | 1 | — | 0230-area.js |
| drawShape2d | 15143 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15154 | 19 | — | 0230-area.js |
| areaG | 15173 | 1 | — | 0230-area.js |
| areaTyped | 15177 | 1 | — | 0230-area.js |
| areaPairChanged | 15178 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15245 | 16 | — | 0230-area.js |
| findCrossings | 15265 | 34 | — | 0230-area.js |
| crossingsOver | 15302 | 12 | — | 0230-area.js |
| niceNumber | 15316 | 14 | — | 0230-area.js |
| short | 15330 | 1 | — | 0230-area.js |
| numberPart | 15332 | 4 | — | 0230-area.js |
| splitRoots | 15337 | 8 | — | 0230-area.js |
| computeArea | 15348 | 10 | — | 0230-area.js |
| areaKey | 15359 | 4 | — | 0230-area.js |
| showAreaMode | 15363 | 7 | — | 0230-area.js |
| setAreaMode | 15370 | 11 | — | 0230-area.js |
| revealArea | 15382 | 9 | — | 0230-area.js |
| computeAreaOnly | 15392 | 75 | — | 0230-area.js |
| seriesY | 15469 | 11 | — | 0230-area.js |
| drawArea | 15480 | 88 | — | 0230-area.js |
| fmtK | 15569 | 5 | — | 0230-area.js |
| revState | 15575 | 4 | — | 0230-area.js |
| revUndoable | 15579 | 12 | — | 0230-area.js |
| revRestore | 15591 | 7 | — | 0230-area.js |
| revOpen | 15599 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15618 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15621 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15626 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15638 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15641 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15655 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15689 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15696 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15704 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15724 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15734 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15738 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15793 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15795 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15933 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15960 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16041 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16185 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16217 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16230 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16246 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16247 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16249 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16261 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16274 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16281 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16285 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16296 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16502 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16519 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16685 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16703 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16706 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16730 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16750 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16757 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16782 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16795 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16861 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16975 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17010 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17023 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17053 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17075 | 1 | — | 0260-volume.js |
| shapeTo3d | 17077 | 7 | — | 0260-volume.js |
| buildVolume3d | 17084 | 143 | — | 0260-volume.js |
| volumeAuto | 17229 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17241 | 6 | — | 0260-volume.js |
| drawSphere | 17249 | 25 | — | 0260-volume.js |
| clearVolume | 17275 | 8 | — | 0260-volume.js |
| setVolumeShade | 17285 | 15 | — | 0260-volume.js |
| solidNow | 17308 | 7 | — | 0260-volume.js |
| showSolidValues | 17315 | 17 | — | 0260-volume.js |
| solidRefresh | 17333 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17338 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17345 | 30 | — | 0260-volume.js |
| volumeSetup | 17376 | 10 | — | 0260-volume.js |
| realRegion | 17396 | 10 | — | 0260-volume.js |
| findRealRegion | 17406 | 58 | — | 0260-volume.js |
| signChanges | 17465 | 9 | — | 0260-volume.js |
| polar | 17474 | 1 | — | 0260-volume.js |
| regionExpr | 17477 | 6 | — | 0260-volume.js |
| regionNumeric | 17485 | 10 | — | 0260-volume.js |
| regionDigits | 17496 | 1 | — | 0260-volume.js |
| regionExact | 17502 | 1 | — | 0260-volume.js |
| regionIntegral | 17505 | 9 | — | 0260-volume.js |
| aboutValue | 17515 | 1 | — | 0260-volume.js |
| computeVolume | 17518 | 32 | — | 0260-volume.js |
| encOffer | 17553 | 9 | — | 0260-volume.js |
| computeSurface | 17564 | 64 | — | 0260-volume.js |
| encD | 17651 | 1 | — | 0260-volume.js |
| encGrid | 17653 | 5 | — | 0260-volume.js |
| encParts | 17659 | 22 | — | 0260-volume.js |
| encEdge | 17683 | 14 | — | 0260-volume.js |
| nearSimples | 17698 | 12 | — | 0260-volume.js |
| nearSimple | 17710 | 1 | — | 0260-volume.js |
| shiftSq | 17712 | 1 | — | 0260-volume.js |
| encValues | 17714 | 1 | — | 0260-volume.js |
| encRound | 17716 | 39 | — | 0260-volume.js |
| encRect | 17757 | 33 | — | 0260-volume.js |
| encSum | 17792 | 28 | — | 0260-volume.js |
| encNumeric | 17822 | 6 | — | 0260-volume.js |
| encText | 17829 | 12 | — | 0260-volume.js |
| encExpr | 17843 | 13 | — | 0260-volume.js |
| encIntegral | 17858 | 20 | — | 0260-volume.js |
| encRegion | 17881 | 34 | — | 0260-volume.js |
| computeEnclosed | 17916 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18006 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18007 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18020 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18032 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18053 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18055 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18154 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18226 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18243 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18243 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18245 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18252 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18267 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18275 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18281 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18315 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18325 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18337 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18421 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18427 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18436 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18509 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18511 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18520 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18545 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18576 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18642 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18662 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18675 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18686 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18687 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18693 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18743 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18744 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18750 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18774 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18783 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18814 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18821 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18824 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18831 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18849 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18853 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18876 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18883 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18888 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18889 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19072 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19085 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19135 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19143 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19159 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19193 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19211 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19212 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19219 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19225 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19237 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19242 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19257 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19276 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19297 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19347 | 10 | — | 0290-3d-plot-1.js |
| labText | 19358 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19361 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19362 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19373 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19388 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19393 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19412 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19427 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19456 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19458 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19460 | 1 | — | 0290-3d-plot-1.js |
| digits | 19462 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19472 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19476 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19483 | 29 | — | 0290-3d-plot-1.js |
| digText | 19513 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19522 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19524 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19526 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19530 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19542 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19622 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19631 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19647 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19654 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19823 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19850 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19879 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19900 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19912 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19925 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19938 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19998 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20001 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20030 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20108 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20139 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20181 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20227 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20234 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20240 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20249 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20254 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20260 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20261 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20262 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20266 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20267 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20268 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20276 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20328 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20352 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20409 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20439 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20470 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20494 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20501 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20556 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20563 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20774 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20793 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20836 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20839 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20840 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20842 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20846 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20852 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20967 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21016 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21036 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21171 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21184 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21241 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21362 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21527 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21570 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21770 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21791 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21793 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21804 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21823 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21854 | 1 | — | 0310-3d-plot-3.js |
| pp | 21856 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21859 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21866 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21876 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21883 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21921 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21961 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21969 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21976 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22006 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22008 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22015 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22032 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22046 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22121 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22236 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22306 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22335 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22388 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22413 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22472 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22484 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22736 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22740 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23523 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23536 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23557 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23588 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23811 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23827 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23833 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23845 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23891 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23905 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23925 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23948 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23972 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23993 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24008 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24028 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24053 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24063 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24086 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24099 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24125 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24654 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24660 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24662 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24681 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24739 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24743 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24749 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24757 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24769 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24974 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24977 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24978 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24979 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25005 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25012 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25024 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25033 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25053 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25076 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25082 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25086 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25105 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25143 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25187 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25221 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25223 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25224 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25230 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25232 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25244 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25257 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25269 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25280 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25299 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25312 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25334 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25341 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25353 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25358 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25403 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25431 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25446 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25483 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25551 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25764 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25789 | 14 | — | 0380-user-definitions.js |
| noteNames | 25804 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25820 | 26 | — | 0380-user-definitions.js |
| renameDef | 25850 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25859 | 1 | — | 0380-user-definitions.js |
| openDefs | 25860 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26007 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26015 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26034 | 9 | — | 0390-exchange-rates.js |
| openRates | 26043 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26077 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26087 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26088 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26097 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26108 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26118 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26162 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26183 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26195 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26208 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26221 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26222 | 28 | — | 0400-history-search-selection.js |
| selKey | 26255 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26256 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26280 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26305 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26313 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26341 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26349 | 12 | — | 0400-history-search-selection.js |
| selMore | 26361 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26434 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26439 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26451 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26452 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26468 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26477 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26502 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26527 | 12 | — | 0410-memory-keys.js |
| showMemory | 26539 | 6 | — | 0410-memory-keys.js |
| memOp | 26551 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26568 | 3 | — | 0410-memory-keys.js |
| memAdd | 26571 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26621 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26638 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26648 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26654 | 5 | — | 0420-what-is-new.js |
| closeNews | 26661 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26662 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26707 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26730 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26731 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26734 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26745 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26747 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26776 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26786 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26791 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26800 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26850 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26852 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26868 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26877 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26886 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26904 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26926 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26944 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26953 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26973 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26979 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26988 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26998 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27009 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27033 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27054 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27055 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27069 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27075 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27081 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27096 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27200 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27207 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27235 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27241 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27250 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27257 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27266 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27271 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27276 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27277 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27278 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27287 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27292 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27303 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27310 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27334 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27337 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27354 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27385 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27392 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27395 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27398 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27402 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27413 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27432 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27650 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27668 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27670 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27678 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27681 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27690 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27697 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27704 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27732 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27733 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27737 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27749 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27763 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27825 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27858 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27947 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27960 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27993 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28056 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28058 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28094 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28127 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28140 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28154 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28215 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28225 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28235 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28338 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28413 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28463 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28536 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28576 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28581 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28587 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28645 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28652 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28654 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28675 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28678 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28682 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28728 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28747 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28753 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28759 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28805 | 1 | — | 0450-conversion.js |
| fuelFrom | 28806 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28809 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28828 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28830 | 5 | — | 0460-statistics-1.js |
| statNum | 28836 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28851 | 5 | — | 0460-statistics-1.js |
| statVal | 28860 | 4 | — | 0460-statistics-1.js |
| statPlain | 28872 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28883 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28895 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28907 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28920 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28927 | 4 | — | 0460-statistics-1.js |
| statMedian | 28937 | 1 | — | 0460-statistics-1.js |
| statSum | 28941 | 5 | — | 0460-statistics-1.js |
| statOne | 28947 | 17 | — | 0460-statistics-1.js |
| allSame | 28967 | 1 | — | 0460-statistics-1.js |
| statLine | 28970 | 17 | — | 0460-statistics-1.js |
| statR2 | 28989 | 10 | — | 0460-statistics-1.js |
| statModels | 29000 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29119 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29129 | 14 | — | 0460-statistics-1.js |
| slipKey | 29171 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29173 | 155 | — | 0460-statistics-1.js |
| importDecode | 29343 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29360 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29381 | 7 | — | 0460-statistics-1.js |
| importParse | 29389 | 33 | — | 0460-statistics-1.js |
| importFailText | 29422 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29433 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29448 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29523 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29547 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29553 | 2 | — | 0460-statistics-1.js |
| noteWord | 29557 | 1 | — | 0460-statistics-1.js |
| noteUses | 29559 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29573 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30249 | 9 | — | 0460-statistics-1.js |
| DISTS | 30259 | 7 | — | 0460-statistics-1.js |
| distCheck | 30268 | 7 | — | 0460-statistics-1.js |
| distPdf | 30276 | 14 | — | 0460-statistics-1.js |
| distMoments | 30311 | 7 | — | 0470-statistics-2.js |
| distRange | 30318 | 8 | — | 0470-statistics-2.js |
| distExpr | 30332 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30349 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30392 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30420 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30436 | 8 | — | 0470-statistics-2.js |
| tickNum | 30444 | 1 | — | 0470-statistics-2.js |
| binStep | 30448 | 10 | — | 0470-statistics-2.js |
| statPoly | 30459 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30480 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30482 | 1 | — | 0470-statistics-2.js |
| statsNow | 30488 | 1 | — | 0470-statistics-2.js |
| statsWith | 30495 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30507 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30530 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30544 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31282 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31659 | 1 | — | 0480-tools-1.js |
| toolMatches | 31660 | 6 | — | 0480-tools-1.js |
| toolTexts | 31671 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31684 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31693 | 4 | — | 0480-tools-1.js |
| toolMoment | 31702 | 1 | — | 0480-tools-1.js |
| toolCopy | 31703 | 1 | — | 0480-tools-1.js |
| toolKeep | 31704 | 1 | — | 0480-tools-1.js |
| toolMemo | 31706 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31707 | 1 | — | 0480-tools-1.js |
| itApi | 31708 | 8 | — | 0480-tools-1.js |
| loadCAD | 31717 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31723 | 4 | — | 0480-tools-1.js |
| cadApi | 31727 | 12 | — | 0480-tools-1.js |
| openCAD | 31739 | 4 | — | 0480-tools-1.js |
| pickCad | 31745 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31770 | 8 | — | 0480-tools-1.js |
| cadArrived | 31778 | 26 | — | 0480-tools-1.js |
| loadAR | 31805 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31808 | 4 | — | 0480-tools-1.js |
| arApi | 31814 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31821 | 3 | — | 0480-tools-1.js |
| loadTech | 31827 | 4 | — | 0480-tools-1.js |
| jsonOf | 31831 | 1 | — | 0480-tools-1.js |
| techApi | 31832 | 23 | — | 0480-tools-1.js |
| openTech | 31855 | 3 | — | 0480-tools-1.js |
| addToolLine | 31860 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31874 | 1 | — | 0480-tools-1.js |
| itKindOf | 31879 | 15 | — | 0480-tools-1.js |
| itWork | 31894 | 4 | — | 0480-tools-1.js |
| itPreview | 31899 | 8 | — | 0480-tools-1.js |
| itCommit | 31908 | 8 | — | 0480-tools-1.js |
| updateItBand | 31919 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31935 | 3 | — | 0480-tools-1.js |
| useTool | 31938 | 11 | — | 0480-tools-1.js |
| toolRow | 31949 | 5 | — | 0480-tools-1.js |
| openTools | 31954 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32020 | 2 | — | 0480-tools-1.js |
| PV | 32023 | 23 | — | 0480-tools-1.js |
| PHYS | 32048 | 144 | — | 0480-tools-1.js |
| sigDigits | 32193 | 8 | — | 0480-tools-1.js |
| sigRound | 32203 | 13 | — | 0480-tools-1.js |
| unitShow | 32217 | 1 | — | 0480-tools-1.js |
| supNum | 32218 | 1 | — | 0480-tools-1.js |
| unitDim | 32221 | 8 | — | 0480-tools-1.js |
| physValue | 32231 | 11 | — | 0480-tools-1.js |
| physParse | 32243 | 6 | — | 0480-tools-1.js |
| physSolve | 32250 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32290 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32491 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32492 | 1 | — | 0480-tools-1.js |
| prRng | 32495 | 5 | — | 0480-tools-1.js |
| prGcd | 32500 | 1 | — | 0480-tools-1.js |
| prQ | 32501 | 1 | — | 0480-tools-1.js |
| prQtext | 32502 | 1 | — | 0480-tools-1.js |
| prPoly | 32505 | 9 | — | 0480-tools-1.js |
| prMake | 32515 | 75 | — | 0480-tools-1.js |
| prSteps | 32591 | 1 | — | 0480-tools-1.js |
| prAsk | 32592 | 6 | — | 0480-tools-1.js |
| prAnswer | 32599 | 8 | — | 0480-tools-1.js |
| prParts | 32608 | 7 | — | 0480-tools-1.js |
| prJudge | 32616 | 23 | — | 0480-tools-1.js |
| prHint | 32640 | 11 | — | 0480-tools-1.js |
| prRedo | 32651 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32652 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32653 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32657 | 2 | — | 0480-tools-1.js |
| prIsIT | 32659 | 1 | — | 0480-tools-1.js |
| prSub | 32660 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32661 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32662 | 76 | — | 0480-tools-1.js |
| prAskIT | 32738 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32764 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32776 | 18 | — | 0480-tools-1.js |
| prHintIT | 32795 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32823 | 32 | — | 0480-tools-1.js |
| itGoName | 32971 | 6 | — | 0490-tools-2.js |
| itGo | 32977 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32982 | 23 | — | 0490-tools-2.js |
| openITIndex | 33005 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33019 | 13 | — | 0490-tools-2.js |
| prPrint | 33032 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33042 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33152 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33236 | 1 | — | 0490-tools-2.js |
| cardOf | 33245 | 1 | — | 0490-tools-2.js |
| levelName | 33246 | 1 | — | 0490-tools-2.js |
| openLearn | 33247 | 30 | — | 0490-tools-2.js |
| cardGraph | 33278 | 34 | — | 0490-tools-2.js |
| cardExample | 33316 | 18 | — | 0490-tools-2.js |
| cardSection | 33334 | 1 | — | 0490-tools-2.js |
| symLearned | 33351 | 1 | — | 0490-tools-2.js |
| symDictInto | 33352 | 26 | — | 0490-tools-2.js |
| symExample | 33382 | 7 | — | 0490-tools-2.js |
| symSlider | 33390 | 25 | — | 0490-tools-2.js |
| openSymCard | 33416 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33443 | 33 | — | 0490-tools-2.js |
| openCard | 33477 | 34 | — | 0490-tools-2.js |
| autoArgs | 33512 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33522 | 27 | — | 0490-tools-2.js |
| keyWhere | 33553 | 8 | — | 0490-tools-2.js |
| howShown | 33561 | 1 | — | 0490-tools-2.js |
| howGo | 33562 | 1 | — | 0490-tools-2.js |
| howRow | 33563 | 9 | — | 0490-tools-2.js |
| cardForLine | 33573 | 24 | — | 0490-tools-2.js |
| cardKeys | 33598 | 1 | — | 0490-tools-2.js |
| cardHow | 33603 | 7 | — | 0490-tools-2.js |
| lsE | 33611 | 1 | — | 0490-tools-2.js |
| lsS | 33612 | 1 | — | 0490-tools-2.js |
| lessonFill | 33623 | 10 | — | 0490-tools-2.js |
| prHow | 33634 | 1 | — | 0490-tools-2.js |
| unitSheet | 33637 | 10 | — | 0490-tools-2.js |
| newestLine | 33650 | 1 | — | 0490-tools-2.js |
| openToolId | 33651 | 1 | — | 0490-tools-2.js |
| open3dTry | 33652 | 7 | — | 0490-tools-2.js |
| needLine | 33659 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33660 | 36 | — | 0490-tools-2.js |
| openAppCard | 33696 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33715 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33720 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33728 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33740 | 8 | — | 0500-lists.js |
| openLists | 33748 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33758 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33822 | 2 | — | 0510-result-actions.js |
| copyActs | 33824 | 1 | — | 0510-result-actions.js |
| valueSheet | 33825 | 6 | — | 0510-result-actions.js |
| resultSheet | 33834 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33848 | 7 | — | 0510-result-actions.js |
| keepResult | 33860 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34032 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34237 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34277 | 1 | — | 0520-settings.js |
| updateChips | 34278 | 12 | — | 0520-settings.js |
| fitBar | 34296 | 8 | — | 0520-settings.js |
| fitEntry | 34314 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34330 | 10 | — | 0520-settings.js |
| precisionSheet | 34341 | 14 | — | 0520-settings.js |
| cycle | 34355 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34381 | 5 | — | 0530-about.js |
| shareApp | 34387 | 6 | — | 0530-about.js |
| sendFeedback | 34395 | 9 | — | 0530-about.js |
| openAbout | 34404 | 51 | — | 0530-about.js |
| loadLicenses | 34456 | 10 | — | 0530-about.js |
| openLicenses | 34466 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34496 | 1 | — | 0540-pro.js |
| proPrompt | 34502 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34539 | 5 | — | 0540-pro.js |
| openTerms | 34547 | 1 | — | 0540-pro.js |
| cautionLine | 34553 | 4 | — | 0540-pro.js |
| joinSentences | 34558 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34563 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34575 | 1 | — | 0540-pro.js |
| PRO_LINE | 34577 | 24 | — | 0540-pro.js |
| PRO_INFO | 34602 | 32 | — | 0540-pro.js |
| proFeatures | 34638 | 7 | — | 0540-pro.js |
| proIco | 34668 | 6 | — | 0540-pro.js |
| freeFeatures | 34675 | 6 | — | 0540-pro.js |
| openPro | 34681 | 7 | — | 0540-pro.js |
| proStrip | 34692 | 18 | — | 0540-pro.js |
| fillPro | 34710 | 78 | — | 0540-pro.js |
| buyPro | 34788 | 4 | — | 0540-pro.js |
| restorePro | 34792 | 5 | — | 0540-pro.js |
| proChanged | 34798 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34814 | 30 | — | 0550-export.js |
| plainNumber | 34849 | 4 | — | 0550-export.js |
| clearHistImport | 34861 | 4 | histImport | 0550-export.js |
| importHistory | 34865 | 6 | histImport | 0550-export.js |
| csvContext | 34886 | 6 | — | 0550-export.js |
| readContext | 34892 | 13 | — | 0550-export.js |
| mapSnapshot | 34905 | 1 | — | 0550-export.js |
| fitFormOk | 34910 | 1 | — | 0550-export.js |
| histArith | 34916 | 28 | — | 0550-export.js |
| histValueOk | 34944 | 1 | — | 0550-export.js |
| histDec | 34952 | 1 | — | 0550-export.js |
| histKindCell | 34960 | 1 | — | 0550-export.js |
| histValueCell | 34967 | 1 | — | 0550-export.js |
| histSolFits | 34970 | 9 | — | 0550-export.js |
| histValueFits | 34982 | 21 | — | 0550-export.js |
| histToolFromFile | 35007 | 15 | — | 0550-export.js |
| histKeyExpr | 35023 | 1 | — | 0550-export.js |
| histFromComma | 35025 | 7 | — | 0550-export.js |
| histFromFile | 35036 | 6 | — | 0550-export.js |
| histExprFromFile | 35045 | 4 | — | 0550-export.js |
| histMinute | 35051 | 1 | — | 0550-export.js |
| histFileSame | 35064 | 23 | — | 0550-export.js |
| histAnswerKey | 35090 | 6 | — | 0550-export.js |
| histSameLine | 35099 | 2 | — | 0550-export.js |
| renumberRead | 35105 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35120 | 6 | — | 0550-export.js |
| parseHistoryFile | 35127 | 91 | — | 0550-export.js |
| histCsvKey | 35243 | 1 | — | 0550-export.js |
| readHistoryFile | 35252 | 85 | histPinned | 0550-export.js |
| historyFileText | 35341 | 1 | — | 0550-export.js |
| exportHistory | 35344 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35375 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35380 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35388 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35398 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35404 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35413 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35431 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35461 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35484 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35491 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35526 | 7 | — | 0570-back-pause.js |
| resetKeys | 35537 | 5 | — | 0570-back-pause.js |
| resetSheet | 35542 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35567 | 12 | — | 0570-back-pause.js |
| undoReady | 35581 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35585 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35587 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35590 | 7 | — | 0570-back-pause.js |
| resetAll | 35597 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35627 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35636 | 23 | — | 0570-back-pause.js |
| defsOf | 35659 | 1 | — | 0570-back-pause.js |
| namesGone | 35661 | 10 | — | 0570-back-pause.js |
| putBackLater | 35674 | 7 | — | 0570-back-pause.js |
| lostSheet | 35683 | 10 | — | 0570-back-pause.js |
| resetUndo | 35693 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35754 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35763 | 4 | — | 0570-back-pause.js |
| plainObj | 35767 | 1 | — | 0570-back-pause.js |
| keptInner | 35769 | 1 | — | 0570-back-pause.js |
| nameOk | 35771 | 1 | — | 0570-back-pause.js |
| textOk | 35772 | 1 | — | 0570-back-pause.js |
| defVarOk | 35773 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35774 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35777 | 2 | — | 0570-back-pause.js |
| backupValue | 35780 | 56 | — | 0570-back-pause.js |
| backupCheck | 35839 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35888 | 4 | — | 0570-back-pause.js |
| utf8Size | 35913 | 10 | — | 0570-back-pause.js |
| megabytes | 35923 | 1 | — | 0570-back-pause.js |
| groupedInt | 35924 | 1 | — | 0570-back-pause.js |
| backupOver | 35926 | 35 | — | 0570-back-pause.js |
| backupData | 35962 | 24 | — | 0570-back-pause.js |
| backupExport | 35986 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36023 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36037 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36055 | 13 | — | 0570-back-pause.js |
| backupArrived | 36069 | 7 | — | 0570-back-pause.js |
| backupSheet | 36077 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36107 | 1 | — | 0570-back-pause.js |
| defineEach | 36109 | 12 | — | 0570-back-pause.js |
| backupApply | 36121 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36170 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36171 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36204 | 3 | — | 0580-boot.js |
| activeSkin | 36207 | 1 | — | 0580-boot.js |
| skinFace | 36209 | 6 | — | 0580-boot.js |
| openSettingAt | 36216 | 8 | — | 0580-boot.js |
| openThemes | 36225 | 5 | — | 0580-boot.js |
| closeSkinTip | 36235 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36236 | 21 | skinTip | 0580-boot.js |
| tellBars | 36260 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36270 | 7 | — | 0580-boot.js |
| addKeyHint | 36278 | 4 | — | 0580-boot.js |
| syncKeyHints | 36282 | 6 | — | 0580-boot.js |
| fitKeyHints | 36290 | 13 | — | 0580-boot.js |
| applyTheme | 36304 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36335 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36359 | 20 | — | 0580-boot.js |
| chooseLanguage | 36382 | 5 | — | 0580-boot.js |
| langAutoLabel | 36388 | 5 | — | 0580-boot.js |
| langAutoNote | 36393 | 1 | — | 0580-boot.js |
| setLanguage | 36394 | 25 | — | 0580-boot.js |
| boot | 36443 | 29 | — | 0580-boot.js |
| startupMark | 36477 | 8 | — | 0580-boot.js |
| startEngine | 36485 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
