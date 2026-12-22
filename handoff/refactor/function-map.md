# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,490、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22692 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30496 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29525 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24077 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22436 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5138 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27384 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25503 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33987 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16248 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13362 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21522 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24721 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32242 | 193 | tools | 0480-tools-1.js |
| openWhole | 8838 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18841 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20515 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31234 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19606 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16471 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21314 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29125 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11146 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25812 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32000 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17036 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15993 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15747 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14042 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20988 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11308 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27617 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10580 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25985 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7974 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26113 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29398 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 46 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12219 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36118 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5115 | 3 | 2 | commit, commitWork |
| stopping | 5115 | 3 | 2 | commit, commitWork |
| skinTip | 36183 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5115 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11679 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12219 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34807 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26828 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34320 | 3 | 1 | startEngine |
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
| pasteChoice | 6792 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6859 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6868 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6897 | 27 | — | 0110-giac-2.js |
| parseBlock | 6924 | 17 | — | 0110-giac-2.js |
| formPaste | 6941 | 42 | — | 0110-giac-2.js |
| splitTop | 6985 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6996 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7039 | 8 | — | 0110-giac-2.js |
| hasX | 7053 | 1 | — | 0110-giac-2.js |
| hasVar | 7054 | 1 | — | 0110-giac-2.js |
| r6 | 7055 | 1 | — | 0110-giac-2.js |
| eqVars | 7056 | 4 | — | 0110-giac-2.js |
| formGraphable | 7060 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7080 | 11 | — | 0110-giac-2.js |
| around | 7091 | 1 | — | 0110-giac-2.js |
| pairText | 7092 | 1 | — | 0110-giac-2.js |
| formGraph | 7093 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7177 | 11 | — | 0120-giac-3.js |
| plotSystem | 7189 | 15 | — | 0120-giac-3.js |
| matrixRows | 7215 | 15 | — | 0120-giac-3.js |
| graphRoute | 7230 | 32 | — | 0120-giac-3.js |
| graphOf | 7262 | 23 | — | 0120-giac-3.js |
| graphLabel | 7286 | 2 | — | 0120-giac-3.js |
| plottable | 7293 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7302 | 1 | — | 0120-giac-3.js |
| beforeClose | 7304 | 4 | — | 0120-giac-3.js |
| selectBox | 7310 | 17 | — | 0120-giac-3.js |
| firstPart | 7329 | 5 | — | 0120-giac-3.js |
| referenceParts | 7347 | 1 | — | 0120-giac-3.js |
| referenceText | 7348 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7349 | 1 | — | 0120-giac-3.js |
| lineRefs | 7351 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7352 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7374 | 16 | — | 0120-giac-3.js |
| rowValue | 7420 | 7 | — | 0120-giac-3.js |
| insertText | 7430 | 7 | — | 0120-giac-3.js |
| wrapValue | 7437 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7451 | 7 | — | 0120-giac-3.js |
| roundHowText | 7459 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7465 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7490 | 4 | — | 0120-giac-3.js |
| halfUlp | 7495 | 5 | — | 0120-giac-3.js |
| keptValue | 7507 | 7 | — | 0120-giac-3.js |
| applyUnc | 7516 | 10 | — | 0120-giac-3.js |
| settlePM | 7530 | 1 | — | 0120-giac-3.js |
| settleUnc | 7535 | 21 | — | 0120-giac-3.js |
| pmRight | 7574 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7575 | 1 | — | 0120-giac-3.js |
| lossKind | 7576 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7591 | 1 | — | 0120-giac-3.js |
| lossFound | 7594 | 17 | — | 0120-giac-3.js |
| settleLoss | 7613 | 31 | — | 0120-giac-3.js |
| lossPreview | 7646 | 6 | — | 0120-giac-3.js |
| decParts | 7654 | 6 | — | 0120-giac-3.js |
| sigDigits | 7661 | 1 | — | 0120-giac-3.js |
| roundSig | 7663 | 12 | — | 0120-giac-3.js |
| decAgree | 7676 | 7 | — | 0120-giac-3.js |
| curPrecision | 7684 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7688 | 1 | — | 0120-giac-3.js |
| ansBack | 7704 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7722 | 1 | — | 0120-giac-3.js |
| bigGet | 7728 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7731 | 1 | — | 0120-giac-3.js |
| bigTried | 7732 | 1 | — | 0120-giac-3.js |
| hpGet | 7733 | 1 | — | 0120-giac-3.js |
| selUnc | 7737 | 5 | — | 0120-giac-3.js |
| lineUsable | 7743 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7745 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7749 | 5 | — | 0120-giac-3.js |
| refApprox | 7755 | 12 | — | 0120-giac-3.js |
| refineRefs | 7771 | 31 | — | 0120-giac-3.js |
| askExact | 7806 | 5 | — | 0120-giac-3.js |
| knowSure | 7813 | 17 | — | 0120-giac-3.js |
| sureRefs | 7831 | 1 | — | 0120-giac-3.js |
| lineAgain | 7837 | 1 | — | 0120-giac-3.js |
| bigExact | 7838 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7880 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7892 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7898 | 4 | — | 0120-giac-3.js |
| insertResult | 7903 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7941 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7950 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7952 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7958 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7959 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7967 | 1 | — | 0120-giac-3.js |
| renderHistory | 7975 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8014 | 4 | — | 0120-giac-3.js |
| drawOlder | 8018 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8033 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8037 | 12 | — | 0120-giac-3.js |
| historyItem | 8050 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8113 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8139 | 16 | — | 0120-giac-3.js |
| oneItems | 8161 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8162 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8163 | 11 | — | 0120-giac-3.js |
| oneLines | 8174 | 14 | — | 0120-giac-3.js |
| edgeFade | 8190 | 6 | — | 0120-giac-3.js |
| fadeSel | 8200 | 1 | — | 0120-giac-3.js |
| fadesIn | 8201 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8214 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8223 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8249 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8300 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8301 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8309 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8343 | 92 | — | 0120-giac-3.js |
| functionOfX | 8438 | 8 | — | 0120-giac-3.js |
| outerParens | 8447 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8466 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8525 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8535 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8545 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8558 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8562 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8574 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8587 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8590 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8610 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8616 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8617 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8624 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8653 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8654 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8658 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8678 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8791 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8838 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9027 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9092 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9124 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9144 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10256 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10268 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10291 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10294 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10298 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10315 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10319 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10320 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10332 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10343 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10405 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10444 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10564 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10606 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10613 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10614 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10627 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10628 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10629 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10635 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10661 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10669 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10735 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10777 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10786 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10795 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10804 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10814 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10828 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10844 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10849 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10861 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10862 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10863 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10865 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10868 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10875 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10887 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10888 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10890 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10899 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10902 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10913 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10914 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10931 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10947 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10962 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10976 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10977 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10979 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11026 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11044 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11052 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11073 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11074 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11085 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11098 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11132 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11146 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11300 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11309 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11327 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11336 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11357 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11363 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11384 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11390 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11400 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11415 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11447 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11452 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11491 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11520 | 17 | — | 0150-a-line-of-the.js |
| panel | 11539 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11584 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11651 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11659 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11680 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11685 | 14 | — | 0160-examples.js |
| runStarter | 11699 | 6 | nextOpts | 0160-examples.js |
| useExample | 11849 | 5 | — | 0160-examples.js |
| openExamples | 11854 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11888 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11923 | 7 | — | 0170-catalogs.js |
| catName | 11967 | 1 | — | 0170-catalogs.js |
| openCatalog | 12086 | 73 | — | 0170-catalogs.js |
| catalogRow | 12159 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12192 | 11 | — | 0170-catalogs.js |
| useItem | 12203 | 5 | — | 0170-catalogs.js |
| unitText | 12245 | 5 | — | 0170-catalogs.js |
| loadSugData | 12250 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12257 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12285 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12301 | 15 | — | 0170-catalogs.js |
| unitsIn | 12318 | 14 | — | 0170-catalogs.js |
| unitNote | 12332 | 1 | — | 0170-catalogs.js |
| conversionChips | 12334 | 13 | — | 0170-catalogs.js |
| nameChips | 12349 | 40 | — | 0170-catalogs.js |
| unitCategory | 12390 | 4 | — | 0170-catalogs.js |
| showSuggest | 12394 | 11 | — | 0170-catalogs.js |
| applySuggest | 12406 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12427 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12469 | 62 | — | 0170-catalogs.js |
| argContext | 12536 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12554 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12590 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12618 | 1 | — | 0180-plot.js |
| topParts | 12620 | 12 | — | 0180-plot.js |
| topEquals | 12633 | 9 | — | 0180-plot.js |
| lineItems | 12645 | 28 | — | 0180-plot.js |
| equal2dKey | 12677 | 1 | — | 0180-plot.js |
| equal2dFor | 12678 | 9 | — | 0180-plot.js |
| plotItems | 12687 | 7 | — | 0180-plot.js |
| itemDefines | 12697 | 1 | — | 0180-plot.js |
| boxKind | 12711 | 1 | — | 0180-plot.js |
| tRange | 12713 | 1 | — | 0180-plot.js |
| sampleCurve | 12715 | 27 | — | 0180-plot.js |
| marchCells | 12744 | 48 | — | 0180-plot.js |
| gridAxis | 12792 | 1 | — | 0180-plot.js |
| computeImplicit | 12794 | 50 | — | 0180-plot.js |
| implicitWindow | 12845 | 8 | — | 0180-plot.js |
| shownExpr | 12856 | 1 | — | 0180-plot.js |
| setItems | 12857 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12898 | 1 | — | 0190-sliders.js |
| sliderLetters | 12900 | 13 | — | 0190-sliders.js |
| withSliders | 12914 | 4 | — | 0190-sliders.js |
| sliderOf | 12921 | 9 | — | 0190-sliders.js |
| sliderSet | 12930 | 5 | — | 0190-sliders.js |
| sliderValues | 12935 | 5 | — | 0190-sliders.js |
| sliderShown | 12940 | 1 | — | 0190-sliders.js |
| sliderBox | 12943 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13069 | 22 | — | 0190-sliders.js |
| sliderGif | 13093 | 39 | — | 0190-sliders.js |
| frameWithBand | 13133 | 12 | — | 0190-sliders.js |
| closedCurve | 13147 | 6 | — | 0190-sliders.js |
| selfCrossings | 13159 | 35 | — | 0190-sliders.js |
| crossesItself | 13194 | 38 | — | 0190-sliders.js |
| overlapShare | 13235 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13271 | 1 | — | 0190-sliders.js |
| curveValue | 13272 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13288 | 23 | — | 0190-sliders.js |
| computeCurves | 13311 | 12 | — | 0190-sliders.js |
| curvesBox | 13324 | 8 | — | 0190-sliders.js |
| drawCurves | 13332 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13352 | 10 | — | 0190-sliders.js |
| openPlot | 13362 | 200 | — | 0190-sliders.js |
| openPlotWith | 13570 | 30 | — | 0190-sliders.js |
| askEngine | 13606 | 4 | — | 0190-sliders.js |
| numValue | 13614 | 4 | — | 0190-sliders.js |
| exactText | 13619 | 4 | — | 0190-sliders.js |
| applyPending | 13624 | 45 | — | 0190-sliders.js |
| compute | 13669 | 92 | — | 0190-sliders.js |
| autoView | 13761 | 50 | — | 0190-sliders.js |
| ctlRoom | 13812 | 4 | — | 0190-sliders.js |
| withoutRoom | 13817 | 5 | — | 0190-sliders.js |
| gifRoom | 13823 | 5 | — | 0190-sliders.js |
| niceStep | 13828 | 6 | — | 0190-sliders.js |
| engineNum | 13835 | 3 | — | 0190-sliders.js |
| fmt | 13839 | 7 | — | 0190-sliders.js |
| gridValues | 13848 | 8 | — | 0190-sliders.js |
| viewOk | 13857 | 4 | — | 0190-sliders.js |
| draw | 13861 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13972 | 27 | — | 0190-sliders.js |
| shortValue | 14001 | 10 | — | 0190-sliders.js |
| zoom | 14011 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14042 | 134 | — | 0190-sliders.js |
| showPoint | 14176 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14202 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14251 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14252 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14257 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14273 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14277 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14278 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14293 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14322 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14332 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14353 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14410 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14412 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14421 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14432 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14443 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14454 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14479 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14494 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14515 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14529 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14548 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14568 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14581 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14610 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14615 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14638 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14657 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14680 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14686 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14694 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14713 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14744 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14756 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14769 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14771 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14776 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14782 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14783 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14785 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14786 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14793 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14811 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14838 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14906 | 56 | — | 0230-area.js |
| syncAreaBox | 14963 | 8 | — | 0230-area.js |
| setAreaOpen | 14973 | 11 | — | 0230-area.js |
| revToggled | 14986 | 11 | — | 0230-area.js |
| revFailed | 15005 | 6 | — | 0230-area.js |
| revLit | 15011 | 1 | — | 0230-area.js |
| revTo3d | 15012 | 25 | — | 0230-area.js |
| revHint | 15039 | 13 | — | 0230-area.js |
| revReady | 15054 | 7 | — | 0230-area.js |
| buildShapes | 15065 | 27 | — | 0230-area.js |
| buildShapes2d | 15092 | 1 | — | 0230-area.js |
| drawShape2d | 15095 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15106 | 19 | — | 0230-area.js |
| areaG | 15125 | 1 | — | 0230-area.js |
| areaTyped | 15129 | 1 | — | 0230-area.js |
| areaPairChanged | 15130 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15197 | 16 | — | 0230-area.js |
| findCrossings | 15217 | 34 | — | 0230-area.js |
| crossingsOver | 15254 | 12 | — | 0230-area.js |
| niceNumber | 15268 | 14 | — | 0230-area.js |
| short | 15282 | 1 | — | 0230-area.js |
| numberPart | 15284 | 4 | — | 0230-area.js |
| splitRoots | 15289 | 8 | — | 0230-area.js |
| computeArea | 15300 | 10 | — | 0230-area.js |
| areaKey | 15311 | 4 | — | 0230-area.js |
| showAreaMode | 15315 | 7 | — | 0230-area.js |
| setAreaMode | 15322 | 11 | — | 0230-area.js |
| revealArea | 15334 | 9 | — | 0230-area.js |
| computeAreaOnly | 15344 | 75 | — | 0230-area.js |
| seriesY | 15421 | 11 | — | 0230-area.js |
| drawArea | 15432 | 88 | — | 0230-area.js |
| fmtK | 15521 | 5 | — | 0230-area.js |
| revState | 15527 | 4 | — | 0230-area.js |
| revUndoable | 15531 | 12 | — | 0230-area.js |
| revRestore | 15543 | 7 | — | 0230-area.js |
| revOpen | 15551 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15570 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15571 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15573 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15578 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15590 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15593 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15607 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15641 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15648 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15656 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15676 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15686 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15690 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15747 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15885 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15912 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15993 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16137 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16169 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16182 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16198 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16199 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16201 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16213 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16226 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16233 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16237 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16248 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16454 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16471 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16637 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16655 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16658 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16682 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16702 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16709 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16734 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16747 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16813 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16927 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16962 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16975 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17005 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17027 | 1 | — | 0260-volume.js |
| shapeTo3d | 17029 | 7 | — | 0260-volume.js |
| buildVolume3d | 17036 | 143 | — | 0260-volume.js |
| volumeAuto | 17181 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17193 | 6 | — | 0260-volume.js |
| drawSphere | 17201 | 25 | — | 0260-volume.js |
| clearVolume | 17227 | 8 | — | 0260-volume.js |
| setVolumeShade | 17237 | 15 | — | 0260-volume.js |
| solidNow | 17260 | 7 | — | 0260-volume.js |
| showSolidValues | 17267 | 17 | — | 0260-volume.js |
| solidRefresh | 17285 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17290 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17297 | 30 | — | 0260-volume.js |
| volumeSetup | 17328 | 10 | — | 0260-volume.js |
| realRegion | 17348 | 10 | — | 0260-volume.js |
| findRealRegion | 17358 | 58 | — | 0260-volume.js |
| signChanges | 17417 | 9 | — | 0260-volume.js |
| polar | 17426 | 1 | — | 0260-volume.js |
| regionExpr | 17429 | 6 | — | 0260-volume.js |
| regionNumeric | 17437 | 10 | — | 0260-volume.js |
| regionDigits | 17448 | 1 | — | 0260-volume.js |
| regionExact | 17454 | 1 | — | 0260-volume.js |
| regionIntegral | 17457 | 9 | — | 0260-volume.js |
| aboutValue | 17467 | 1 | — | 0260-volume.js |
| computeVolume | 17470 | 32 | — | 0260-volume.js |
| encOffer | 17505 | 9 | — | 0260-volume.js |
| computeSurface | 17516 | 64 | — | 0260-volume.js |
| encD | 17603 | 1 | — | 0260-volume.js |
| encGrid | 17605 | 5 | — | 0260-volume.js |
| encParts | 17611 | 22 | — | 0260-volume.js |
| encEdge | 17635 | 14 | — | 0260-volume.js |
| nearSimples | 17650 | 12 | — | 0260-volume.js |
| nearSimple | 17662 | 1 | — | 0260-volume.js |
| shiftSq | 17664 | 1 | — | 0260-volume.js |
| encValues | 17666 | 1 | — | 0260-volume.js |
| encRound | 17668 | 39 | — | 0260-volume.js |
| encRect | 17709 | 33 | — | 0260-volume.js |
| encSum | 17744 | 28 | — | 0260-volume.js |
| encNumeric | 17774 | 6 | — | 0260-volume.js |
| encText | 17781 | 12 | — | 0260-volume.js |
| encExpr | 17795 | 13 | — | 0260-volume.js |
| encIntegral | 17810 | 20 | — | 0260-volume.js |
| encRegion | 17833 | 34 | — | 0260-volume.js |
| computeEnclosed | 17868 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17958 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17959 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17972 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17984 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18005 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18007 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18106 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18178 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18195 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18195 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18197 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18204 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18219 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18227 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18233 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18267 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18277 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18289 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18373 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18379 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18388 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18461 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18463 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18472 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18497 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18528 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18594 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18614 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18627 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18638 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18639 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18645 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18695 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18696 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18702 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18726 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18735 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18766 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18773 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18776 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18783 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18801 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18805 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18828 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18835 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18840 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18841 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19024 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19037 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19087 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19095 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19111 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19145 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19163 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19164 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19171 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19177 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19189 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19194 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19209 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19228 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19249 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19299 | 10 | — | 0290-3d-plot-1.js |
| labText | 19310 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19313 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19314 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19325 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19340 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19345 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19364 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19379 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19408 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19410 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19412 | 1 | — | 0290-3d-plot-1.js |
| digits | 19414 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19424 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19428 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19435 | 29 | — | 0290-3d-plot-1.js |
| digText | 19465 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19474 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19476 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19478 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19482 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19494 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19574 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19583 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19599 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19606 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19775 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19802 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19831 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19852 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19864 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19877 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19890 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19950 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19953 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19982 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20060 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20091 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20133 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20179 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20186 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20192 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20201 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20206 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20212 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20213 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20214 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20218 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20219 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20220 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20228 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20280 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20304 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20361 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20391 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20422 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20446 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20453 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20508 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20515 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20726 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20745 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20788 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20791 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20792 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20794 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20798 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20804 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20919 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20968 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20988 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21123 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21136 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21193 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21314 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21479 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21522 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21722 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21743 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21745 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21756 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21775 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21806 | 1 | — | 0310-3d-plot-3.js |
| pp | 21808 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21811 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21818 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21828 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21835 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21873 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21913 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21921 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21928 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21958 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21960 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21967 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21984 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21998 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22073 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22188 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22258 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22287 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22340 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22365 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22424 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22436 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22688 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22692 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23475 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23488 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23509 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23540 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23760 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23761 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23763 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23772 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23773 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23775 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23778 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23779 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23785 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23796 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23797 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23843 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23857 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23877 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23900 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23924 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23945 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23960 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24005 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24015 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24038 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24051 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24077 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24606 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24612 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24614 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24633 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24691 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24695 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24701 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24709 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24721 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24923 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24926 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24929 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24930 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24931 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24957 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24964 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24976 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24985 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25005 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25028 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25034 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25038 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25057 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25095 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25139 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25173 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25175 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25176 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25182 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25184 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25196 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25209 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25221 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25232 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25251 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25264 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25286 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25293 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25305 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25310 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25355 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25383 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25398 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25435 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25503 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25716 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25741 | 14 | — | 0380-user-definitions.js |
| noteNames | 25756 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25772 | 26 | — | 0380-user-definitions.js |
| renameDef | 25802 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25811 | 1 | — | 0380-user-definitions.js |
| openDefs | 25812 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25959 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25967 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25986 | 9 | — | 0390-exchange-rates.js |
| openRates | 25995 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26029 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26039 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26040 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26049 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26060 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26070 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26114 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26135 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26147 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26160 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26173 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26174 | 28 | — | 0400-history-search-selection.js |
| selKey | 26207 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26208 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26232 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26257 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26265 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26293 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26301 | 12 | — | 0400-history-search-selection.js |
| selMore | 26313 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26386 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26391 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26403 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26404 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26420 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26429 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26454 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26479 | 12 | — | 0410-memory-keys.js |
| showMemory | 26491 | 6 | — | 0410-memory-keys.js |
| memOp | 26503 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26520 | 3 | — | 0410-memory-keys.js |
| memAdd | 26523 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26573 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26590 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26600 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26606 | 5 | — | 0420-what-is-new.js |
| closeNews | 26613 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26614 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26659 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26682 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26683 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26686 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26697 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26699 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26728 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26738 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26743 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26752 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26802 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26804 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26820 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26829 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26838 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26856 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26878 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26896 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26905 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26922 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26925 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26931 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26940 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26950 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26961 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26985 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27006 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27007 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27021 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27027 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27033 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27048 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27152 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27159 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27187 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27193 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27202 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27209 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27218 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27223 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27228 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27229 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27230 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27239 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27244 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27255 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27262 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27286 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27289 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27306 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27337 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27344 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27347 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27350 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27354 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27365 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27384 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27602 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27620 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27622 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27630 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27633 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27642 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27649 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27656 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27684 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27685 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27689 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27701 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27715 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27777 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27810 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27899 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27912 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27945 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28008 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28010 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28046 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28053 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28056 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28059 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28061 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28063 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28067 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28075 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28079 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28092 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28106 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28167 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28177 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28187 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28290 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28365 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28415 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28488 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28528 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28533 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28539 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28597 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28604 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28606 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28626 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28627 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28628 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28630 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28633 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28634 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28680 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28699 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28705 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28711 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28757 | 1 | — | 0450-conversion.js |
| fuelFrom | 28758 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28761 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28780 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28782 | 5 | — | 0460-statistics-1.js |
| statNum | 28788 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28803 | 5 | — | 0460-statistics-1.js |
| statVal | 28812 | 4 | — | 0460-statistics-1.js |
| statPlain | 28824 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28835 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28847 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28859 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28872 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28879 | 4 | — | 0460-statistics-1.js |
| statMedian | 28889 | 1 | — | 0460-statistics-1.js |
| statSum | 28893 | 5 | — | 0460-statistics-1.js |
| statOne | 28899 | 17 | — | 0460-statistics-1.js |
| allSame | 28919 | 1 | — | 0460-statistics-1.js |
| statLine | 28922 | 17 | — | 0460-statistics-1.js |
| statR2 | 28941 | 10 | — | 0460-statistics-1.js |
| statModels | 28952 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29071 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29081 | 14 | — | 0460-statistics-1.js |
| slipKey | 29123 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29125 | 155 | — | 0460-statistics-1.js |
| importDecode | 29295 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29312 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29333 | 7 | — | 0460-statistics-1.js |
| importParse | 29341 | 33 | — | 0460-statistics-1.js |
| importFailText | 29374 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29385 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29400 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29475 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29499 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29505 | 2 | — | 0460-statistics-1.js |
| noteWord | 29509 | 1 | — | 0460-statistics-1.js |
| noteUses | 29511 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29525 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30201 | 9 | — | 0460-statistics-1.js |
| DISTS | 30211 | 7 | — | 0460-statistics-1.js |
| distCheck | 30220 | 7 | — | 0460-statistics-1.js |
| distPdf | 30228 | 14 | — | 0460-statistics-1.js |
| distMoments | 30263 | 7 | — | 0470-statistics-2.js |
| distRange | 30270 | 8 | — | 0470-statistics-2.js |
| distExpr | 30284 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30301 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30344 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30372 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30388 | 8 | — | 0470-statistics-2.js |
| tickNum | 30396 | 1 | — | 0470-statistics-2.js |
| binStep | 30400 | 10 | — | 0470-statistics-2.js |
| statPoly | 30411 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30432 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30434 | 1 | — | 0470-statistics-2.js |
| statsNow | 30440 | 1 | — | 0470-statistics-2.js |
| statsWith | 30447 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30459 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30482 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30496 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31234 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31611 | 1 | — | 0480-tools-1.js |
| toolMatches | 31612 | 6 | — | 0480-tools-1.js |
| toolTexts | 31623 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31636 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31645 | 4 | — | 0480-tools-1.js |
| toolMoment | 31654 | 1 | — | 0480-tools-1.js |
| toolCopy | 31655 | 1 | — | 0480-tools-1.js |
| toolKeep | 31656 | 1 | — | 0480-tools-1.js |
| toolMemo | 31658 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31659 | 1 | — | 0480-tools-1.js |
| itApi | 31660 | 8 | — | 0480-tools-1.js |
| loadCAD | 31669 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31675 | 4 | — | 0480-tools-1.js |
| cadApi | 31679 | 12 | — | 0480-tools-1.js |
| openCAD | 31691 | 4 | — | 0480-tools-1.js |
| pickCad | 31697 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31722 | 8 | — | 0480-tools-1.js |
| cadArrived | 31730 | 26 | — | 0480-tools-1.js |
| loadAR | 31757 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31760 | 4 | — | 0480-tools-1.js |
| arApi | 31766 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31773 | 3 | — | 0480-tools-1.js |
| loadTech | 31779 | 4 | — | 0480-tools-1.js |
| jsonOf | 31783 | 1 | — | 0480-tools-1.js |
| techApi | 31784 | 23 | — | 0480-tools-1.js |
| openTech | 31807 | 3 | — | 0480-tools-1.js |
| addToolLine | 31812 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31826 | 1 | — | 0480-tools-1.js |
| itKindOf | 31831 | 15 | — | 0480-tools-1.js |
| itWork | 31846 | 4 | — | 0480-tools-1.js |
| itPreview | 31851 | 8 | — | 0480-tools-1.js |
| itCommit | 31860 | 8 | — | 0480-tools-1.js |
| updateItBand | 31871 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31887 | 3 | — | 0480-tools-1.js |
| useTool | 31890 | 11 | — | 0480-tools-1.js |
| toolRow | 31901 | 5 | — | 0480-tools-1.js |
| openTools | 31906 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31972 | 2 | — | 0480-tools-1.js |
| PV | 31975 | 23 | — | 0480-tools-1.js |
| PHYS | 32000 | 144 | — | 0480-tools-1.js |
| sigDigits | 32145 | 8 | — | 0480-tools-1.js |
| sigRound | 32155 | 13 | — | 0480-tools-1.js |
| unitShow | 32169 | 1 | — | 0480-tools-1.js |
| supNum | 32170 | 1 | — | 0480-tools-1.js |
| unitDim | 32173 | 8 | — | 0480-tools-1.js |
| physValue | 32183 | 11 | — | 0480-tools-1.js |
| physParse | 32195 | 6 | — | 0480-tools-1.js |
| physSolve | 32202 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32242 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32443 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32444 | 1 | — | 0480-tools-1.js |
| prRng | 32447 | 5 | — | 0480-tools-1.js |
| prGcd | 32452 | 1 | — | 0480-tools-1.js |
| prQ | 32453 | 1 | — | 0480-tools-1.js |
| prQtext | 32454 | 1 | — | 0480-tools-1.js |
| prPoly | 32457 | 9 | — | 0480-tools-1.js |
| prMake | 32467 | 75 | — | 0480-tools-1.js |
| prSteps | 32543 | 1 | — | 0480-tools-1.js |
| prAsk | 32544 | 6 | — | 0480-tools-1.js |
| prAnswer | 32551 | 8 | — | 0480-tools-1.js |
| prParts | 32560 | 7 | — | 0480-tools-1.js |
| prJudge | 32568 | 23 | — | 0480-tools-1.js |
| prHint | 32592 | 11 | — | 0480-tools-1.js |
| prRedo | 32603 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32604 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32605 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32609 | 2 | — | 0480-tools-1.js |
| prIsIT | 32611 | 1 | — | 0480-tools-1.js |
| prSub | 32612 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32613 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32614 | 76 | — | 0480-tools-1.js |
| prAskIT | 32690 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32716 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32728 | 18 | — | 0480-tools-1.js |
| prHintIT | 32747 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32775 | 32 | — | 0480-tools-1.js |
| itGoName | 32923 | 6 | — | 0490-tools-2.js |
| itGo | 32929 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32934 | 23 | — | 0490-tools-2.js |
| openITIndex | 32957 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32971 | 13 | — | 0490-tools-2.js |
| prPrint | 32984 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32994 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33104 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33188 | 1 | — | 0490-tools-2.js |
| cardOf | 33197 | 1 | — | 0490-tools-2.js |
| levelName | 33198 | 1 | — | 0490-tools-2.js |
| openLearn | 33199 | 30 | — | 0490-tools-2.js |
| cardGraph | 33230 | 34 | — | 0490-tools-2.js |
| cardExample | 33268 | 18 | — | 0490-tools-2.js |
| cardSection | 33286 | 1 | — | 0490-tools-2.js |
| symLearned | 33303 | 1 | — | 0490-tools-2.js |
| symDictInto | 33304 | 26 | — | 0490-tools-2.js |
| symExample | 33334 | 7 | — | 0490-tools-2.js |
| symSlider | 33342 | 25 | — | 0490-tools-2.js |
| openSymCard | 33368 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33395 | 33 | — | 0490-tools-2.js |
| openCard | 33429 | 34 | — | 0490-tools-2.js |
| autoArgs | 33464 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33474 | 27 | — | 0490-tools-2.js |
| keyWhere | 33505 | 8 | — | 0490-tools-2.js |
| howShown | 33513 | 1 | — | 0490-tools-2.js |
| howGo | 33514 | 1 | — | 0490-tools-2.js |
| howRow | 33515 | 9 | — | 0490-tools-2.js |
| cardForLine | 33525 | 24 | — | 0490-tools-2.js |
| cardKeys | 33550 | 1 | — | 0490-tools-2.js |
| cardHow | 33555 | 7 | — | 0490-tools-2.js |
| lsE | 33563 | 1 | — | 0490-tools-2.js |
| lsS | 33564 | 1 | — | 0490-tools-2.js |
| lessonFill | 33575 | 10 | — | 0490-tools-2.js |
| prHow | 33586 | 1 | — | 0490-tools-2.js |
| unitSheet | 33589 | 10 | — | 0490-tools-2.js |
| newestLine | 33602 | 1 | — | 0490-tools-2.js |
| openToolId | 33603 | 1 | — | 0490-tools-2.js |
| open3dTry | 33604 | 7 | — | 0490-tools-2.js |
| needLine | 33611 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33612 | 36 | — | 0490-tools-2.js |
| openAppCard | 33648 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33667 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33672 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33680 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33692 | 8 | — | 0500-lists.js |
| openLists | 33700 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33710 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33774 | 2 | — | 0510-result-actions.js |
| copyActs | 33776 | 1 | — | 0510-result-actions.js |
| valueSheet | 33777 | 6 | — | 0510-result-actions.js |
| resultSheet | 33786 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33800 | 7 | — | 0510-result-actions.js |
| keepResult | 33813 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33987 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34192 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34229 | 10 | — | 0520-settings.js |
| fitBar | 34245 | 8 | — | 0520-settings.js |
| fitEntry | 34263 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34279 | 10 | — | 0520-settings.js |
| precisionSheet | 34290 | 14 | — | 0520-settings.js |
| cycle | 34304 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34330 | 5 | — | 0530-about.js |
| shareApp | 34336 | 6 | — | 0530-about.js |
| sendFeedback | 34344 | 9 | — | 0530-about.js |
| openAbout | 34353 | 51 | — | 0530-about.js |
| loadLicenses | 34405 | 10 | — | 0530-about.js |
| openLicenses | 34415 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34445 | 1 | — | 0540-pro.js |
| proPrompt | 34451 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34488 | 5 | — | 0540-pro.js |
| openTerms | 34496 | 1 | — | 0540-pro.js |
| cautionLine | 34502 | 4 | — | 0540-pro.js |
| joinSentences | 34507 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34512 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34524 | 1 | — | 0540-pro.js |
| PRO_LINE | 34526 | 24 | — | 0540-pro.js |
| PRO_INFO | 34551 | 32 | — | 0540-pro.js |
| proFeatures | 34587 | 7 | — | 0540-pro.js |
| proIco | 34617 | 6 | — | 0540-pro.js |
| freeFeatures | 34624 | 6 | — | 0540-pro.js |
| openPro | 34630 | 7 | — | 0540-pro.js |
| proStrip | 34641 | 18 | — | 0540-pro.js |
| fillPro | 34659 | 78 | — | 0540-pro.js |
| buyPro | 34737 | 4 | — | 0540-pro.js |
| restorePro | 34741 | 5 | — | 0540-pro.js |
| proChanged | 34747 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34763 | 30 | — | 0550-export.js |
| plainNumber | 34798 | 4 | — | 0550-export.js |
| clearHistImport | 34810 | 4 | histImport | 0550-export.js |
| importHistory | 34814 | 6 | histImport | 0550-export.js |
| csvContext | 34835 | 6 | — | 0550-export.js |
| readContext | 34841 | 13 | — | 0550-export.js |
| mapSnapshot | 34854 | 1 | — | 0550-export.js |
| fitFormOk | 34859 | 1 | — | 0550-export.js |
| histArith | 34865 | 28 | — | 0550-export.js |
| histValueOk | 34893 | 1 | — | 0550-export.js |
| histDec | 34901 | 1 | — | 0550-export.js |
| histKindCell | 34909 | 1 | — | 0550-export.js |
| histValueCell | 34916 | 1 | — | 0550-export.js |
| histSolFits | 34919 | 9 | — | 0550-export.js |
| histValueFits | 34931 | 21 | — | 0550-export.js |
| histToolFromFile | 34956 | 15 | — | 0550-export.js |
| histKeyExpr | 34972 | 1 | — | 0550-export.js |
| histFromComma | 34974 | 7 | — | 0550-export.js |
| histFromFile | 34985 | 6 | — | 0550-export.js |
| histExprFromFile | 34994 | 4 | — | 0550-export.js |
| histMinute | 35000 | 1 | — | 0550-export.js |
| histFileSame | 35013 | 23 | — | 0550-export.js |
| histAnswerKey | 35039 | 6 | — | 0550-export.js |
| histSameLine | 35048 | 2 | — | 0550-export.js |
| renumberRead | 35054 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35069 | 6 | — | 0550-export.js |
| parseHistoryFile | 35076 | 91 | — | 0550-export.js |
| histCsvKey | 35192 | 1 | — | 0550-export.js |
| readHistoryFile | 35201 | 85 | histPinned | 0550-export.js |
| historyFileText | 35290 | 1 | — | 0550-export.js |
| exportHistory | 35293 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35324 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35329 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35337 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35347 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35353 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35362 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35380 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35410 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35433 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35440 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35475 | 7 | — | 0570-back-pause.js |
| resetKeys | 35486 | 5 | — | 0570-back-pause.js |
| resetSheet | 35491 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35516 | 12 | — | 0570-back-pause.js |
| undoReady | 35530 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35534 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35536 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35539 | 7 | — | 0570-back-pause.js |
| resetAll | 35546 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35576 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35585 | 23 | — | 0570-back-pause.js |
| defsOf | 35608 | 1 | — | 0570-back-pause.js |
| namesGone | 35610 | 10 | — | 0570-back-pause.js |
| putBackLater | 35623 | 7 | — | 0570-back-pause.js |
| lostSheet | 35632 | 10 | — | 0570-back-pause.js |
| resetUndo | 35642 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35703 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35712 | 4 | — | 0570-back-pause.js |
| plainObj | 35716 | 1 | — | 0570-back-pause.js |
| keptInner | 35718 | 1 | — | 0570-back-pause.js |
| nameOk | 35720 | 1 | — | 0570-back-pause.js |
| textOk | 35721 | 1 | — | 0570-back-pause.js |
| defVarOk | 35722 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35723 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35726 | 2 | — | 0570-back-pause.js |
| backupValue | 35729 | 56 | — | 0570-back-pause.js |
| backupCheck | 35788 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35837 | 4 | — | 0570-back-pause.js |
| utf8Size | 35862 | 10 | — | 0570-back-pause.js |
| megabytes | 35872 | 1 | — | 0570-back-pause.js |
| groupedInt | 35873 | 1 | — | 0570-back-pause.js |
| backupOver | 35875 | 35 | — | 0570-back-pause.js |
| backupData | 35911 | 24 | — | 0570-back-pause.js |
| backupExport | 35935 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35972 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35986 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36004 | 13 | — | 0570-back-pause.js |
| backupArrived | 36018 | 7 | — | 0570-back-pause.js |
| backupSheet | 36026 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36056 | 1 | — | 0570-back-pause.js |
| defineEach | 36058 | 12 | — | 0570-back-pause.js |
| backupApply | 36070 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36119 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36120 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36153 | 3 | — | 0580-boot.js |
| activeSkin | 36156 | 1 | — | 0580-boot.js |
| skinFace | 36158 | 6 | — | 0580-boot.js |
| openSettingAt | 36165 | 8 | — | 0580-boot.js |
| openThemes | 36174 | 5 | — | 0580-boot.js |
| closeSkinTip | 36184 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36185 | 21 | skinTip | 0580-boot.js |
| tellBars | 36209 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36219 | 7 | — | 0580-boot.js |
| addKeyHint | 36227 | 4 | — | 0580-boot.js |
| syncKeyHints | 36231 | 6 | — | 0580-boot.js |
| fitKeyHints | 36239 | 13 | — | 0580-boot.js |
| applyTheme | 36253 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36284 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36308 | 20 | — | 0580-boot.js |
| chooseLanguage | 36331 | 5 | — | 0580-boot.js |
| langAutoLabel | 36337 | 5 | — | 0580-boot.js |
| langAutoNote | 36342 | 1 | — | 0580-boot.js |
| setLanguage | 36343 | 25 | — | 0580-boot.js |
| boot | 36392 | 28 | — | 0580-boot.js |
| startupMark | 36425 | 8 | — | 0580-boot.js |
| startEngine | 36433 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
