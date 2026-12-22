# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,441、ページの関数の一番上の関数 1,590、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22655 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30459 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29488 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24040 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22399 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5140 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27347 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25466 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33938 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16211 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13325 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21485 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24684 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32204 | 193 | tools | 0480-tools-1.js |
| openWhole | 8801 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18804 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20478 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31197 | 170 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19569 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16434 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21277 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29088 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11109 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25775 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31962 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16999 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15956 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15710 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14005 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20951 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11271 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27580 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10543 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25948 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7938 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26076 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29361 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 46 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12182 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36069 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5117 | 3 | 2 | commit, commitWork |
| stopping | 5117 | 3 | 2 | commit, commitWork |
| skinTip | 36134 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5117 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11642 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12182 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34758 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26791 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34271 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1576 | 2 | 1 | showPreview |
| progEl | 2237 | 2 | 1 | progBand |
| previewTimer | 3127 | 2 | 1 | exprChanged |
| busyTimer | 5117 | 2 | 1 | commitWork |
| flashTimer | 5411 | 2 | 1 | flashRecorded |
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
| engineFormOutside | 4808 | 77 | — | 0100-giac-1.js |
| exactAgain | 4896 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4907 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4944 | 15 | — | 0100-giac-1.js |
| quantityName | 4959 | 1 | — | 0100-giac-1.js |
| dimText | 4961 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4973 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4978 | 25 | — | 0100-giac-1.js |
| showPreview | 5011 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5023 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5024 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5025 | 36 | — | 0100-giac-1.js |
| inchHint | 5064 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5075 | 1 | — | 0100-giac-1.js |
| symbolNote | 5078 | 20 | — | 0100-giac-1.js |
| inchNote | 5098 | 11 | — | 0100-giac-1.js |
| cutMessage | 5110 | 6 | — | 0100-giac-1.js |
| commit | 5128 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5140 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5405 | 1 | — | 0100-giac-1.js |
| keptStale | 5406 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5408 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5412 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5419 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5463 | 19 | — | 0100-giac-1.js |
| releaseKept | 5484 | 31 | kept | 0100-giac-1.js |
| keptCut | 5520 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5568 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5591 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5601 | 16 | — | 0100-giac-1.js |
| definitionMade | 5617 | 27 | — | 0100-giac-1.js |
| setInput | 5644 | 8 | — | 0100-giac-1.js |
| hasAns | 5658 | 1 | — | 0110-giac-2.js |
| ansResolved | 5659 | 13 | — | 0110-giac-2.js |
| ansAgain | 5677 | 22 | ansLater | 0110-giac-2.js |
| announce | 5722 | 7 | — | 0110-giac-2.js |
| formBoxes | 5755 | 1 | — | 0110-giac-2.js |
| cfRow | 5757 | 1 | — | 0110-giac-2.js |
| cfCol | 5758 | 1 | — | 0110-giac-2.js |
| cfOp | 5759 | 1 | — | 0110-giac-2.js |
| cfBig | 5760 | 1 | — | 0110-giac-2.js |
| cfT | 5761 | 1 | — | 0110-giac-2.js |
| cfLbl | 5762 | 1 | — | 0110-giac-2.js |
| textWidth | 5862 | 1 | — | 0110-giac-2.js |
| cfTeX | 5864 | 1 | — | 0110-giac-2.js |
| renderTeX | 5865 | 4 | — | 0110-giac-2.js |
| scanBox | 5873 | 11 | — | 0110-giac-2.js |
| boxText | 5885 | 5 | — | 0110-giac-2.js |
| isName | 5890 | 1 | — | 0110-giac-2.js |
| asUnknown | 5893 | 5 | — | 0110-giac-2.js |
| formUnknown | 5901 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5903 | 9 | — | 0110-giac-2.js |
| formVar | 5913 | 5 | — | 0110-giac-2.js |
| formValue | 5918 | 10 | — | 0110-giac-2.js |
| eqNames | 5929 | 4 | — | 0110-giac-2.js |
| countEq | 5933 | 1 | — | 0110-giac-2.js |
| formProblems | 5935 | 36 | — | 0110-giac-2.js |
| formMissing | 5972 | 9 | — | 0110-giac-2.js |
| openForm | 5982 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6105 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6167 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6191 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6241 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6245 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6280 | 7 | — | 0110-giac-2.js |
| showCellPos | 6287 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6292 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6320 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6330 | 1 | — | 0110-giac-2.js |
| buildEquations | 6331 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6365 | 2 | — | 0110-giac-2.js |
| removeEquation | 6367 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6378 | 6 | — | 0110-giac-2.js |
| eqSide | 6385 | 5 | — | 0110-giac-2.js |
| solveExpr | 6390 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6404 | 4 | — | 0110-giac-2.js |
| closeForm | 6408 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6420 | 4 | — | 0110-giac-2.js |
| focusBox | 6427 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6436 | 11 | — | 0110-giac-2.js |
| formEnter | 6450 | 17 | — | 0110-giac-2.js |
| formChanged | 6467 | 67 | — | 0110-giac-2.js |
| revealResult | 6538 | 14 | — | 0110-giac-2.js |
| formInsert | 6553 | 17 | — | 0110-giac-2.js |
| formCalculate | 6570 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6603 | 8 | — | 0110-giac-2.js |
| formRestore | 6611 | 8 | — | 0110-giac-2.js |
| formRemember | 6620 | 19 | — | 0110-giac-2.js |
| keepDraft | 6642 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6647 | 5 | — | 0110-giac-2.js |
| formStep | 6653 | 14 | — | 0110-giac-2.js |
| formClear | 6667 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6678 | 23 | — | 0110-giac-2.js |
| matrixCells | 6702 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6712 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6725 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6742 | 11 | — | 0110-giac-2.js |
| pasteValue | 6755 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6763 | 10 | — | 0110-giac-2.js |
| pastedValues | 6774 | 12 | — | 0110-giac-2.js |
| pasteText | 6788 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6794 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6861 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6870 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6899 | 27 | — | 0110-giac-2.js |
| parseBlock | 6926 | 17 | — | 0110-giac-2.js |
| formPaste | 6943 | 42 | — | 0110-giac-2.js |
| splitTop | 6987 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6998 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7041 | 8 | — | 0110-giac-2.js |
| hasX | 7055 | 1 | — | 0110-giac-2.js |
| hasVar | 7056 | 1 | — | 0110-giac-2.js |
| r6 | 7057 | 1 | — | 0110-giac-2.js |
| eqVars | 7058 | 4 | — | 0110-giac-2.js |
| formGraphable | 7062 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7082 | 11 | — | 0110-giac-2.js |
| around | 7093 | 1 | — | 0110-giac-2.js |
| pairText | 7094 | 1 | — | 0110-giac-2.js |
| formGraph | 7095 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7179 | 11 | — | 0120-giac-3.js |
| plotSystem | 7191 | 15 | — | 0120-giac-3.js |
| matrixRows | 7217 | 15 | — | 0120-giac-3.js |
| graphRoute | 7232 | 32 | — | 0120-giac-3.js |
| graphOf | 7264 | 23 | — | 0120-giac-3.js |
| graphLabel | 7288 | 2 | — | 0120-giac-3.js |
| plottable | 7295 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7304 | 1 | — | 0120-giac-3.js |
| beforeClose | 7306 | 4 | — | 0120-giac-3.js |
| selectBox | 7312 | 17 | — | 0120-giac-3.js |
| firstPart | 7331 | 5 | — | 0120-giac-3.js |
| referenceParts | 7349 | 1 | — | 0120-giac-3.js |
| referenceText | 7350 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7351 | 1 | — | 0120-giac-3.js |
| lineRefs | 7353 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7354 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7376 | 16 | — | 0120-giac-3.js |
| rowValue | 7422 | 7 | — | 0120-giac-3.js |
| insertText | 7432 | 7 | — | 0120-giac-3.js |
| wrapValue | 7439 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7453 | 7 | — | 0120-giac-3.js |
| roundHowText | 7461 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7467 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7492 | 4 | — | 0120-giac-3.js |
| halfUlp | 7497 | 5 | — | 0120-giac-3.js |
| keptValue | 7509 | 7 | — | 0120-giac-3.js |
| applyUnc | 7518 | 10 | — | 0120-giac-3.js |
| settlePM | 7532 | 1 | — | 0120-giac-3.js |
| settleUnc | 7537 | 21 | — | 0120-giac-3.js |
| pmRight | 7576 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7577 | 1 | — | 0120-giac-3.js |
| lossKind | 7578 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7593 | 1 | — | 0120-giac-3.js |
| lossFound | 7596 | 17 | — | 0120-giac-3.js |
| settleLoss | 7615 | 31 | — | 0120-giac-3.js |
| lossPreview | 7648 | 6 | — | 0120-giac-3.js |
| decParts | 7656 | 6 | — | 0120-giac-3.js |
| sigDigits | 7663 | 1 | — | 0120-giac-3.js |
| roundSig | 7665 | 12 | — | 0120-giac-3.js |
| decAgree | 7678 | 7 | — | 0120-giac-3.js |
| curPrecision | 7686 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7690 | 1 | — | 0120-giac-3.js |
| ansBack | 7706 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7725 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7728 | 1 | — | 0120-giac-3.js |
| bigTried | 7729 | 1 | — | 0120-giac-3.js |
| hpGet | 7730 | 1 | — | 0120-giac-3.js |
| selUnc | 7734 | 5 | — | 0120-giac-3.js |
| lineUsable | 7740 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7742 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7746 | 5 | — | 0120-giac-3.js |
| refApprox | 7752 | 10 | — | 0120-giac-3.js |
| refineRefs | 7766 | 30 | — | 0120-giac-3.js |
| lineAgain | 7801 | 1 | — | 0120-giac-3.js |
| bigExact | 7802 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7844 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7856 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7862 | 4 | — | 0120-giac-3.js |
| insertResult | 7867 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7905 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7914 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7916 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7922 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7923 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7931 | 1 | — | 0120-giac-3.js |
| renderHistory | 7939 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7978 | 4 | — | 0120-giac-3.js |
| drawOlder | 7982 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7997 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8001 | 12 | — | 0120-giac-3.js |
| historyItem | 8014 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8077 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8103 | 16 | — | 0120-giac-3.js |
| oneItems | 8125 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8126 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8127 | 11 | — | 0120-giac-3.js |
| oneLines | 8138 | 14 | — | 0120-giac-3.js |
| edgeFade | 8154 | 6 | — | 0120-giac-3.js |
| fadeSel | 8164 | 1 | — | 0120-giac-3.js |
| fadesIn | 8165 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8178 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8187 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8213 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8264 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8265 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8273 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8307 | 92 | — | 0120-giac-3.js |
| functionOfX | 8402 | 8 | — | 0120-giac-3.js |
| outerParens | 8411 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8430 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8489 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8499 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8509 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8522 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8526 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8538 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8550 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8553 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8573 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8579 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8580 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8587 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8616 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8617 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8621 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8641 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8754 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8801 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8990 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9055 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9087 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9107 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10219 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10231 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10254 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10257 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10261 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10278 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10282 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10283 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10295 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10306 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10368 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10407 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10527 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10569 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10576 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10577 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10590 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10591 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10592 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10598 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10624 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10632 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10698 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10740 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10749 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10758 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10767 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10777 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10791 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10807 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10812 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10824 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10825 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10826 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10828 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10831 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10838 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10850 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10851 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10853 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10862 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10865 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10876 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10877 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10894 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10910 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10925 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10939 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10940 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10942 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10989 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11007 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11015 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11036 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11037 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11048 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11061 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11095 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11109 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11263 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11272 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11290 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11299 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11320 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11326 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11347 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11353 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11363 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11378 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11410 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11415 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11454 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11483 | 17 | — | 0150-a-line-of-the.js |
| panel | 11502 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11547 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11614 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11622 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11643 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11648 | 14 | — | 0160-examples.js |
| runStarter | 11662 | 6 | nextOpts | 0160-examples.js |
| useExample | 11812 | 5 | — | 0160-examples.js |
| openExamples | 11817 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11851 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11886 | 7 | — | 0170-catalogs.js |
| catName | 11930 | 1 | — | 0170-catalogs.js |
| openCatalog | 12049 | 73 | — | 0170-catalogs.js |
| catalogRow | 12122 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12155 | 11 | — | 0170-catalogs.js |
| useItem | 12166 | 5 | — | 0170-catalogs.js |
| unitText | 12208 | 5 | — | 0170-catalogs.js |
| loadSugData | 12213 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12220 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12248 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12264 | 15 | — | 0170-catalogs.js |
| unitsIn | 12281 | 14 | — | 0170-catalogs.js |
| unitNote | 12295 | 1 | — | 0170-catalogs.js |
| conversionChips | 12297 | 13 | — | 0170-catalogs.js |
| nameChips | 12312 | 40 | — | 0170-catalogs.js |
| unitCategory | 12353 | 4 | — | 0170-catalogs.js |
| showSuggest | 12357 | 11 | — | 0170-catalogs.js |
| applySuggest | 12369 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12390 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12432 | 62 | — | 0170-catalogs.js |
| argContext | 12499 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12517 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12553 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12581 | 1 | — | 0180-plot.js |
| topParts | 12583 | 12 | — | 0180-plot.js |
| topEquals | 12596 | 9 | — | 0180-plot.js |
| lineItems | 12608 | 28 | — | 0180-plot.js |
| equal2dKey | 12640 | 1 | — | 0180-plot.js |
| equal2dFor | 12641 | 9 | — | 0180-plot.js |
| plotItems | 12650 | 7 | — | 0180-plot.js |
| itemDefines | 12660 | 1 | — | 0180-plot.js |
| boxKind | 12674 | 1 | — | 0180-plot.js |
| tRange | 12676 | 1 | — | 0180-plot.js |
| sampleCurve | 12678 | 27 | — | 0180-plot.js |
| marchCells | 12707 | 48 | — | 0180-plot.js |
| gridAxis | 12755 | 1 | — | 0180-plot.js |
| computeImplicit | 12757 | 50 | — | 0180-plot.js |
| implicitWindow | 12808 | 8 | — | 0180-plot.js |
| shownExpr | 12819 | 1 | — | 0180-plot.js |
| setItems | 12820 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12861 | 1 | — | 0190-sliders.js |
| sliderLetters | 12863 | 13 | — | 0190-sliders.js |
| withSliders | 12877 | 4 | — | 0190-sliders.js |
| sliderOf | 12884 | 9 | — | 0190-sliders.js |
| sliderSet | 12893 | 5 | — | 0190-sliders.js |
| sliderValues | 12898 | 5 | — | 0190-sliders.js |
| sliderShown | 12903 | 1 | — | 0190-sliders.js |
| sliderBox | 12906 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13032 | 22 | — | 0190-sliders.js |
| sliderGif | 13056 | 39 | — | 0190-sliders.js |
| frameWithBand | 13096 | 12 | — | 0190-sliders.js |
| closedCurve | 13110 | 6 | — | 0190-sliders.js |
| selfCrossings | 13122 | 35 | — | 0190-sliders.js |
| crossesItself | 13157 | 38 | — | 0190-sliders.js |
| overlapShare | 13198 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13234 | 1 | — | 0190-sliders.js |
| curveValue | 13235 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13251 | 23 | — | 0190-sliders.js |
| computeCurves | 13274 | 12 | — | 0190-sliders.js |
| curvesBox | 13287 | 8 | — | 0190-sliders.js |
| drawCurves | 13295 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13315 | 10 | — | 0190-sliders.js |
| openPlot | 13325 | 200 | — | 0190-sliders.js |
| openPlotWith | 13533 | 30 | — | 0190-sliders.js |
| askEngine | 13569 | 4 | — | 0190-sliders.js |
| numValue | 13577 | 4 | — | 0190-sliders.js |
| exactText | 13582 | 4 | — | 0190-sliders.js |
| applyPending | 13587 | 45 | — | 0190-sliders.js |
| compute | 13632 | 92 | — | 0190-sliders.js |
| autoView | 13724 | 50 | — | 0190-sliders.js |
| ctlRoom | 13775 | 4 | — | 0190-sliders.js |
| withoutRoom | 13780 | 5 | — | 0190-sliders.js |
| gifRoom | 13786 | 5 | — | 0190-sliders.js |
| niceStep | 13791 | 6 | — | 0190-sliders.js |
| engineNum | 13798 | 3 | — | 0190-sliders.js |
| fmt | 13802 | 7 | — | 0190-sliders.js |
| gridValues | 13811 | 8 | — | 0190-sliders.js |
| viewOk | 13820 | 4 | — | 0190-sliders.js |
| draw | 13824 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13935 | 27 | — | 0190-sliders.js |
| shortValue | 13964 | 10 | — | 0190-sliders.js |
| zoom | 13974 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14005 | 134 | — | 0190-sliders.js |
| showPoint | 14139 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14165 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14214 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14215 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14220 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14236 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14240 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14241 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14256 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14285 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14295 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14316 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14368 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14372 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14375 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14384 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14395 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14406 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14417 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14442 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14457 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14478 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14492 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14511 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14531 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14544 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14573 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14578 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14601 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14620 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14643 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14649 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14657 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14676 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14707 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14719 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14732 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14734 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14739 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14745 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14746 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14748 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14749 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14756 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14774 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14801 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14869 | 56 | — | 0230-area.js |
| syncAreaBox | 14926 | 8 | — | 0230-area.js |
| setAreaOpen | 14936 | 11 | — | 0230-area.js |
| revToggled | 14949 | 11 | — | 0230-area.js |
| revFailed | 14968 | 6 | — | 0230-area.js |
| revLit | 14974 | 1 | — | 0230-area.js |
| revTo3d | 14975 | 25 | — | 0230-area.js |
| revHint | 15002 | 13 | — | 0230-area.js |
| revReady | 15017 | 7 | — | 0230-area.js |
| buildShapes | 15028 | 27 | — | 0230-area.js |
| buildShapes2d | 15055 | 1 | — | 0230-area.js |
| drawShape2d | 15058 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15069 | 19 | — | 0230-area.js |
| areaG | 15088 | 1 | — | 0230-area.js |
| areaTyped | 15092 | 1 | — | 0230-area.js |
| areaPairChanged | 15093 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15160 | 16 | — | 0230-area.js |
| findCrossings | 15180 | 34 | — | 0230-area.js |
| crossingsOver | 15217 | 12 | — | 0230-area.js |
| niceNumber | 15231 | 14 | — | 0230-area.js |
| short | 15245 | 1 | — | 0230-area.js |
| numberPart | 15247 | 4 | — | 0230-area.js |
| splitRoots | 15252 | 8 | — | 0230-area.js |
| computeArea | 15263 | 10 | — | 0230-area.js |
| areaKey | 15274 | 4 | — | 0230-area.js |
| showAreaMode | 15278 | 7 | — | 0230-area.js |
| setAreaMode | 15285 | 11 | — | 0230-area.js |
| revealArea | 15297 | 9 | — | 0230-area.js |
| computeAreaOnly | 15307 | 75 | — | 0230-area.js |
| seriesY | 15384 | 11 | — | 0230-area.js |
| drawArea | 15395 | 88 | — | 0230-area.js |
| fmtK | 15484 | 5 | — | 0230-area.js |
| revState | 15490 | 4 | — | 0230-area.js |
| revUndoable | 15494 | 12 | — | 0230-area.js |
| revRestore | 15506 | 7 | — | 0230-area.js |
| revOpen | 15514 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15533 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15534 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15536 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15541 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15553 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15556 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15570 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15604 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15611 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15619 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15639 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15649 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15653 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15708 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15710 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15848 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15875 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15956 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16100 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16132 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16145 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16161 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16162 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16164 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16176 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16189 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16196 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16200 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16211 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16417 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16434 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16600 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16618 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16621 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16645 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16665 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16672 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16697 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16710 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16776 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16890 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16925 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16938 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16968 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16990 | 1 | — | 0260-volume.js |
| shapeTo3d | 16992 | 7 | — | 0260-volume.js |
| buildVolume3d | 16999 | 143 | — | 0260-volume.js |
| volumeAuto | 17144 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17156 | 6 | — | 0260-volume.js |
| drawSphere | 17164 | 25 | — | 0260-volume.js |
| clearVolume | 17190 | 8 | — | 0260-volume.js |
| setVolumeShade | 17200 | 15 | — | 0260-volume.js |
| solidNow | 17223 | 7 | — | 0260-volume.js |
| showSolidValues | 17230 | 17 | — | 0260-volume.js |
| solidRefresh | 17248 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17253 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17260 | 30 | — | 0260-volume.js |
| volumeSetup | 17291 | 10 | — | 0260-volume.js |
| realRegion | 17311 | 10 | — | 0260-volume.js |
| findRealRegion | 17321 | 58 | — | 0260-volume.js |
| signChanges | 17380 | 9 | — | 0260-volume.js |
| polar | 17389 | 1 | — | 0260-volume.js |
| regionExpr | 17392 | 6 | — | 0260-volume.js |
| regionNumeric | 17400 | 10 | — | 0260-volume.js |
| regionDigits | 17411 | 1 | — | 0260-volume.js |
| regionExact | 17417 | 1 | — | 0260-volume.js |
| regionIntegral | 17420 | 9 | — | 0260-volume.js |
| aboutValue | 17430 | 1 | — | 0260-volume.js |
| computeVolume | 17433 | 32 | — | 0260-volume.js |
| encOffer | 17468 | 9 | — | 0260-volume.js |
| computeSurface | 17479 | 64 | — | 0260-volume.js |
| encD | 17566 | 1 | — | 0260-volume.js |
| encGrid | 17568 | 5 | — | 0260-volume.js |
| encParts | 17574 | 22 | — | 0260-volume.js |
| encEdge | 17598 | 14 | — | 0260-volume.js |
| nearSimples | 17613 | 12 | — | 0260-volume.js |
| nearSimple | 17625 | 1 | — | 0260-volume.js |
| shiftSq | 17627 | 1 | — | 0260-volume.js |
| encValues | 17629 | 1 | — | 0260-volume.js |
| encRound | 17631 | 39 | — | 0260-volume.js |
| encRect | 17672 | 33 | — | 0260-volume.js |
| encSum | 17707 | 28 | — | 0260-volume.js |
| encNumeric | 17737 | 6 | — | 0260-volume.js |
| encText | 17744 | 12 | — | 0260-volume.js |
| encExpr | 17758 | 13 | — | 0260-volume.js |
| encIntegral | 17773 | 20 | — | 0260-volume.js |
| encRegion | 17796 | 34 | — | 0260-volume.js |
| computeEnclosed | 17831 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17921 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17922 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17935 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17947 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17968 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17970 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18069 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18141 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18158 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18158 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18160 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18167 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18182 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18190 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18196 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18230 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18240 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18252 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18336 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18342 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18351 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18424 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18426 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18435 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18460 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18491 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18557 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18577 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18590 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18601 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18602 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18608 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18658 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18659 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18665 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18689 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18698 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18729 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18736 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18739 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18746 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18764 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18768 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18791 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18798 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18803 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18804 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18987 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19000 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19050 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19058 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19074 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19108 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19126 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19127 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19134 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19140 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19152 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19157 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19172 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19191 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19212 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19262 | 10 | — | 0290-3d-plot-1.js |
| labText | 19273 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19276 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19277 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19288 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19303 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19308 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19327 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19342 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19371 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19373 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19375 | 1 | — | 0290-3d-plot-1.js |
| digits | 19377 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19387 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19391 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19398 | 29 | — | 0290-3d-plot-1.js |
| digText | 19428 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19437 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19439 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19441 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19445 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19457 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19537 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19546 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19562 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19569 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19738 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19765 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19794 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19815 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19827 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19840 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19853 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19913 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19916 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19945 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20023 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20054 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20096 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20142 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20149 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20155 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20164 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20169 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20175 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20176 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20177 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20181 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20182 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20183 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20191 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20243 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20267 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20324 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20354 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20385 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20409 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20416 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20471 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20478 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20689 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20708 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20751 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20754 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20755 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20757 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20761 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20767 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20882 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20931 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20951 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21086 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21099 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21156 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21277 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21442 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21485 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21685 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21706 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21708 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21719 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21738 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21769 | 1 | — | 0310-3d-plot-3.js |
| pp | 21771 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21774 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21781 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21791 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21798 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21836 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21876 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21884 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21891 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21921 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21923 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21930 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21947 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21961 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22036 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22151 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22221 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22250 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22303 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22328 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22387 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22399 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22651 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22655 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23438 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23451 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23472 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23503 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23723 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23724 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23726 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23735 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23736 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23738 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23741 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23742 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23748 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23759 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23760 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23773 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23806 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23820 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23840 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23863 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23887 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23908 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23923 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23943 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23968 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23978 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24001 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24014 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24040 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24569 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24575 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24577 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24596 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24654 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24658 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24664 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24672 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24684 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24886 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24889 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24892 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24893 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24894 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24920 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24927 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24939 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24948 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24968 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24991 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24997 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25001 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25020 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25058 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25102 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25136 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25138 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25139 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25145 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25147 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25159 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25172 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25184 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25195 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25214 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25227 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25249 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25256 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25268 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25273 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25318 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25346 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25361 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25398 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25466 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25679 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25704 | 14 | — | 0380-user-definitions.js |
| noteNames | 25719 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25735 | 26 | — | 0380-user-definitions.js |
| renameDef | 25765 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25774 | 1 | — | 0380-user-definitions.js |
| openDefs | 25775 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25922 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25930 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25949 | 9 | — | 0390-exchange-rates.js |
| openRates | 25958 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25992 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26002 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26003 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26012 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26023 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26033 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26077 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26098 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26110 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26123 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26136 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26137 | 28 | — | 0400-history-search-selection.js |
| selKey | 26170 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26171 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26195 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26220 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26228 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26256 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26264 | 12 | — | 0400-history-search-selection.js |
| selMore | 26276 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26349 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26354 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26366 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26367 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26383 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26392 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26417 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26442 | 12 | — | 0410-memory-keys.js |
| showMemory | 26454 | 6 | — | 0410-memory-keys.js |
| memOp | 26466 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26483 | 3 | — | 0410-memory-keys.js |
| memAdd | 26486 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26536 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26553 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26563 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26569 | 5 | — | 0420-what-is-new.js |
| closeNews | 26576 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26577 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26622 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26645 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26646 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26649 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26660 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26662 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26691 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26701 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26706 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26715 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26765 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26767 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26783 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26792 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26801 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26819 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26841 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26859 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26868 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26885 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26888 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26894 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26903 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26913 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26924 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26948 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26969 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26970 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26984 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26990 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26996 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27011 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27115 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27122 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27150 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27156 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27165 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27172 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27181 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27186 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27191 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27192 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27193 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27202 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27207 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27218 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27225 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27249 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27252 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27269 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27300 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27307 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27310 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27313 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27317 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27328 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27347 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27565 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27583 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27585 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27593 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27596 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27605 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27612 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27619 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27647 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27648 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27652 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27664 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27678 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27740 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27773 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27862 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27875 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27908 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27971 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27973 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28009 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28016 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28019 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28021 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28021 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28027 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28030 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28034 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28034 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28036 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28037 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28038 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28040 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28042 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28055 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28061 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28065 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28069 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28130 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28140 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28150 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28253 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28328 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28378 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28451 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28491 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28496 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28502 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28560 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28567 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28569 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28589 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28590 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28591 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28593 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28596 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28597 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28643 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28658 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28662 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28668 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28674 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28720 | 1 | — | 0450-conversion.js |
| fuelFrom | 28721 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28724 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28743 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28745 | 5 | — | 0460-statistics-1.js |
| statNum | 28751 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28766 | 5 | — | 0460-statistics-1.js |
| statVal | 28775 | 4 | — | 0460-statistics-1.js |
| statPlain | 28787 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28798 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28810 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28822 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28835 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28842 | 4 | — | 0460-statistics-1.js |
| statMedian | 28852 | 1 | — | 0460-statistics-1.js |
| statSum | 28856 | 5 | — | 0460-statistics-1.js |
| statOne | 28862 | 17 | — | 0460-statistics-1.js |
| allSame | 28882 | 1 | — | 0460-statistics-1.js |
| statLine | 28885 | 17 | — | 0460-statistics-1.js |
| statR2 | 28904 | 10 | — | 0460-statistics-1.js |
| statModels | 28915 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29034 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29044 | 14 | — | 0460-statistics-1.js |
| slipKey | 29086 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29088 | 155 | — | 0460-statistics-1.js |
| importDecode | 29258 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29275 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29296 | 7 | — | 0460-statistics-1.js |
| importParse | 29304 | 33 | — | 0460-statistics-1.js |
| importFailText | 29337 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29348 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29363 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29438 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29462 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29468 | 2 | — | 0460-statistics-1.js |
| noteWord | 29472 | 1 | — | 0460-statistics-1.js |
| noteUses | 29474 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29488 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30164 | 9 | — | 0460-statistics-1.js |
| DISTS | 30174 | 7 | — | 0460-statistics-1.js |
| distCheck | 30183 | 7 | — | 0460-statistics-1.js |
| distPdf | 30191 | 14 | — | 0460-statistics-1.js |
| distMoments | 30226 | 7 | — | 0470-statistics-2.js |
| distRange | 30233 | 8 | — | 0470-statistics-2.js |
| distExpr | 30247 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30264 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30307 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30335 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30351 | 8 | — | 0470-statistics-2.js |
| tickNum | 30359 | 1 | — | 0470-statistics-2.js |
| binStep | 30363 | 10 | — | 0470-statistics-2.js |
| statPoly | 30374 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30395 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30397 | 1 | — | 0470-statistics-2.js |
| statsNow | 30403 | 1 | — | 0470-statistics-2.js |
| statsWith | 30410 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30422 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30445 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30459 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31197 | 170 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31573 | 1 | — | 0480-tools-1.js |
| toolMatches | 31574 | 6 | — | 0480-tools-1.js |
| toolTexts | 31585 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31598 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31607 | 4 | — | 0480-tools-1.js |
| toolMoment | 31616 | 1 | — | 0480-tools-1.js |
| toolCopy | 31617 | 1 | — | 0480-tools-1.js |
| toolKeep | 31618 | 1 | — | 0480-tools-1.js |
| toolMemo | 31620 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31621 | 1 | — | 0480-tools-1.js |
| itApi | 31622 | 8 | — | 0480-tools-1.js |
| loadCAD | 31631 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31637 | 4 | — | 0480-tools-1.js |
| cadApi | 31641 | 12 | — | 0480-tools-1.js |
| openCAD | 31653 | 4 | — | 0480-tools-1.js |
| pickCad | 31659 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31684 | 8 | — | 0480-tools-1.js |
| cadArrived | 31692 | 26 | — | 0480-tools-1.js |
| loadAR | 31719 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31722 | 4 | — | 0480-tools-1.js |
| arApi | 31728 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31735 | 3 | — | 0480-tools-1.js |
| loadTech | 31741 | 4 | — | 0480-tools-1.js |
| jsonOf | 31745 | 1 | — | 0480-tools-1.js |
| techApi | 31746 | 23 | — | 0480-tools-1.js |
| openTech | 31769 | 3 | — | 0480-tools-1.js |
| addToolLine | 31774 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31788 | 1 | — | 0480-tools-1.js |
| itKindOf | 31793 | 15 | — | 0480-tools-1.js |
| itWork | 31808 | 4 | — | 0480-tools-1.js |
| itPreview | 31813 | 8 | — | 0480-tools-1.js |
| itCommit | 31822 | 8 | — | 0480-tools-1.js |
| updateItBand | 31833 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31849 | 3 | — | 0480-tools-1.js |
| useTool | 31852 | 11 | — | 0480-tools-1.js |
| toolRow | 31863 | 5 | — | 0480-tools-1.js |
| openTools | 31868 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31934 | 2 | — | 0480-tools-1.js |
| PV | 31937 | 23 | — | 0480-tools-1.js |
| PHYS | 31962 | 144 | — | 0480-tools-1.js |
| sigDigits | 32107 | 8 | — | 0480-tools-1.js |
| sigRound | 32117 | 13 | — | 0480-tools-1.js |
| unitShow | 32131 | 1 | — | 0480-tools-1.js |
| supNum | 32132 | 1 | — | 0480-tools-1.js |
| unitDim | 32135 | 8 | — | 0480-tools-1.js |
| physValue | 32145 | 11 | — | 0480-tools-1.js |
| physParse | 32157 | 6 | — | 0480-tools-1.js |
| physSolve | 32164 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32204 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32405 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32406 | 1 | — | 0480-tools-1.js |
| prRng | 32409 | 5 | — | 0480-tools-1.js |
| prGcd | 32414 | 1 | — | 0480-tools-1.js |
| prQ | 32415 | 1 | — | 0480-tools-1.js |
| prQtext | 32416 | 1 | — | 0480-tools-1.js |
| prPoly | 32419 | 9 | — | 0480-tools-1.js |
| prMake | 32429 | 75 | — | 0480-tools-1.js |
| prSteps | 32505 | 1 | — | 0480-tools-1.js |
| prAsk | 32506 | 6 | — | 0480-tools-1.js |
| prAnswer | 32513 | 8 | — | 0480-tools-1.js |
| prParts | 32522 | 7 | — | 0480-tools-1.js |
| prJudge | 32530 | 23 | — | 0480-tools-1.js |
| prHint | 32554 | 11 | — | 0480-tools-1.js |
| prRedo | 32565 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32566 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32567 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32571 | 2 | — | 0480-tools-1.js |
| prIsIT | 32573 | 1 | — | 0480-tools-1.js |
| prSub | 32574 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32575 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32576 | 76 | — | 0480-tools-1.js |
| prAskIT | 32652 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32678 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32690 | 18 | — | 0480-tools-1.js |
| prHintIT | 32709 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32737 | 32 | — | 0480-tools-1.js |
| itGoName | 32885 | 6 | — | 0490-tools-2.js |
| itGo | 32891 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32896 | 23 | — | 0490-tools-2.js |
| openITIndex | 32919 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32933 | 13 | — | 0490-tools-2.js |
| prPrint | 32946 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32956 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33066 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33150 | 1 | — | 0490-tools-2.js |
| cardOf | 33159 | 1 | — | 0490-tools-2.js |
| levelName | 33160 | 1 | — | 0490-tools-2.js |
| openLearn | 33161 | 30 | — | 0490-tools-2.js |
| cardGraph | 33192 | 34 | — | 0490-tools-2.js |
| cardExample | 33230 | 18 | — | 0490-tools-2.js |
| cardSection | 33248 | 1 | — | 0490-tools-2.js |
| symLearned | 33265 | 1 | — | 0490-tools-2.js |
| symDictInto | 33266 | 26 | — | 0490-tools-2.js |
| symExample | 33296 | 7 | — | 0490-tools-2.js |
| symSlider | 33304 | 25 | — | 0490-tools-2.js |
| openSymCard | 33330 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33357 | 33 | — | 0490-tools-2.js |
| openCard | 33391 | 34 | — | 0490-tools-2.js |
| autoArgs | 33426 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33436 | 27 | — | 0490-tools-2.js |
| keyWhere | 33467 | 8 | — | 0490-tools-2.js |
| howShown | 33475 | 1 | — | 0490-tools-2.js |
| howGo | 33476 | 1 | — | 0490-tools-2.js |
| howRow | 33477 | 9 | — | 0490-tools-2.js |
| cardForLine | 33487 | 24 | — | 0490-tools-2.js |
| cardKeys | 33512 | 1 | — | 0490-tools-2.js |
| cardHow | 33517 | 7 | — | 0490-tools-2.js |
| lsE | 33525 | 1 | — | 0490-tools-2.js |
| lsS | 33526 | 1 | — | 0490-tools-2.js |
| lessonFill | 33537 | 10 | — | 0490-tools-2.js |
| prHow | 33548 | 1 | — | 0490-tools-2.js |
| unitSheet | 33551 | 10 | — | 0490-tools-2.js |
| newestLine | 33564 | 1 | — | 0490-tools-2.js |
| openToolId | 33565 | 1 | — | 0490-tools-2.js |
| open3dTry | 33566 | 7 | — | 0490-tools-2.js |
| needLine | 33573 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33574 | 36 | — | 0490-tools-2.js |
| openAppCard | 33610 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33629 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33634 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33642 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33654 | 8 | — | 0500-lists.js |
| openLists | 33662 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33672 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33734 | 2 | — | 0510-result-actions.js |
| copyActs | 33736 | 1 | — | 0510-result-actions.js |
| valueSheet | 33737 | 6 | — | 0510-result-actions.js |
| resultSheet | 33745 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33759 | 7 | — | 0510-result-actions.js |
| keepResult | 33771 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33938 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34143 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34180 | 10 | — | 0520-settings.js |
| fitBar | 34196 | 8 | — | 0520-settings.js |
| fitEntry | 34214 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34230 | 10 | — | 0520-settings.js |
| precisionSheet | 34241 | 14 | — | 0520-settings.js |
| cycle | 34255 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34281 | 5 | — | 0530-about.js |
| shareApp | 34287 | 6 | — | 0530-about.js |
| sendFeedback | 34295 | 9 | — | 0530-about.js |
| openAbout | 34304 | 51 | — | 0530-about.js |
| loadLicenses | 34356 | 10 | — | 0530-about.js |
| openLicenses | 34366 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34396 | 1 | — | 0540-pro.js |
| proPrompt | 34402 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34439 | 5 | — | 0540-pro.js |
| openTerms | 34447 | 1 | — | 0540-pro.js |
| cautionLine | 34453 | 4 | — | 0540-pro.js |
| joinSentences | 34458 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34463 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34475 | 1 | — | 0540-pro.js |
| PRO_LINE | 34477 | 24 | — | 0540-pro.js |
| PRO_INFO | 34502 | 32 | — | 0540-pro.js |
| proFeatures | 34538 | 7 | — | 0540-pro.js |
| proIco | 34568 | 6 | — | 0540-pro.js |
| freeFeatures | 34575 | 6 | — | 0540-pro.js |
| openPro | 34581 | 7 | — | 0540-pro.js |
| proStrip | 34592 | 18 | — | 0540-pro.js |
| fillPro | 34610 | 78 | — | 0540-pro.js |
| buyPro | 34688 | 4 | — | 0540-pro.js |
| restorePro | 34692 | 5 | — | 0540-pro.js |
| proChanged | 34698 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34714 | 30 | — | 0550-export.js |
| plainNumber | 34749 | 4 | — | 0550-export.js |
| clearHistImport | 34761 | 4 | histImport | 0550-export.js |
| importHistory | 34765 | 6 | histImport | 0550-export.js |
| csvContext | 34786 | 6 | — | 0550-export.js |
| readContext | 34792 | 13 | — | 0550-export.js |
| mapSnapshot | 34805 | 1 | — | 0550-export.js |
| fitFormOk | 34810 | 1 | — | 0550-export.js |
| histArith | 34816 | 28 | — | 0550-export.js |
| histValueOk | 34844 | 1 | — | 0550-export.js |
| histDec | 34852 | 1 | — | 0550-export.js |
| histKindCell | 34860 | 1 | — | 0550-export.js |
| histValueCell | 34867 | 1 | — | 0550-export.js |
| histSolFits | 34870 | 9 | — | 0550-export.js |
| histValueFits | 34882 | 21 | — | 0550-export.js |
| histToolFromFile | 34907 | 15 | — | 0550-export.js |
| histKeyExpr | 34923 | 1 | — | 0550-export.js |
| histFromComma | 34925 | 7 | — | 0550-export.js |
| histFromFile | 34936 | 6 | — | 0550-export.js |
| histExprFromFile | 34945 | 4 | — | 0550-export.js |
| histMinute | 34951 | 1 | — | 0550-export.js |
| histFileSame | 34964 | 23 | — | 0550-export.js |
| histAnswerKey | 34990 | 6 | — | 0550-export.js |
| histSameLine | 34999 | 2 | — | 0550-export.js |
| renumberRead | 35005 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35020 | 6 | — | 0550-export.js |
| parseHistoryFile | 35027 | 91 | — | 0550-export.js |
| histCsvKey | 35143 | 1 | — | 0550-export.js |
| readHistoryFile | 35152 | 85 | histPinned | 0550-export.js |
| historyFileText | 35241 | 1 | — | 0550-export.js |
| exportHistory | 35244 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35275 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35280 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35288 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35298 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35304 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35313 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35331 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35361 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35384 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35391 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35426 | 7 | — | 0570-back-pause.js |
| resetKeys | 35437 | 5 | — | 0570-back-pause.js |
| resetSheet | 35442 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35467 | 12 | — | 0570-back-pause.js |
| undoReady | 35481 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35485 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35487 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35490 | 7 | — | 0570-back-pause.js |
| resetAll | 35497 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35527 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35536 | 23 | — | 0570-back-pause.js |
| defsOf | 35559 | 1 | — | 0570-back-pause.js |
| namesGone | 35561 | 10 | — | 0570-back-pause.js |
| putBackLater | 35574 | 7 | — | 0570-back-pause.js |
| lostSheet | 35583 | 10 | — | 0570-back-pause.js |
| resetUndo | 35593 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35654 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35663 | 4 | — | 0570-back-pause.js |
| plainObj | 35667 | 1 | — | 0570-back-pause.js |
| keptInner | 35669 | 1 | — | 0570-back-pause.js |
| nameOk | 35671 | 1 | — | 0570-back-pause.js |
| textOk | 35672 | 1 | — | 0570-back-pause.js |
| defVarOk | 35673 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35674 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35677 | 2 | — | 0570-back-pause.js |
| backupValue | 35680 | 56 | — | 0570-back-pause.js |
| backupCheck | 35739 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35788 | 4 | — | 0570-back-pause.js |
| utf8Size | 35813 | 10 | — | 0570-back-pause.js |
| megabytes | 35823 | 1 | — | 0570-back-pause.js |
| groupedInt | 35824 | 1 | — | 0570-back-pause.js |
| backupOver | 35826 | 35 | — | 0570-back-pause.js |
| backupData | 35862 | 24 | — | 0570-back-pause.js |
| backupExport | 35886 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35923 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35937 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35955 | 13 | — | 0570-back-pause.js |
| backupArrived | 35969 | 7 | — | 0570-back-pause.js |
| backupSheet | 35977 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36007 | 1 | — | 0570-back-pause.js |
| defineEach | 36009 | 12 | — | 0570-back-pause.js |
| backupApply | 36021 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36070 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36071 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36104 | 3 | — | 0580-boot.js |
| activeSkin | 36107 | 1 | — | 0580-boot.js |
| skinFace | 36109 | 6 | — | 0580-boot.js |
| openSettingAt | 36116 | 8 | — | 0580-boot.js |
| openThemes | 36125 | 5 | — | 0580-boot.js |
| closeSkinTip | 36135 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36136 | 21 | skinTip | 0580-boot.js |
| tellBars | 36160 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36170 | 7 | — | 0580-boot.js |
| addKeyHint | 36178 | 4 | — | 0580-boot.js |
| syncKeyHints | 36182 | 6 | — | 0580-boot.js |
| fitKeyHints | 36190 | 13 | — | 0580-boot.js |
| applyTheme | 36204 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36235 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36259 | 20 | — | 0580-boot.js |
| chooseLanguage | 36282 | 5 | — | 0580-boot.js |
| langAutoLabel | 36288 | 5 | — | 0580-boot.js |
| langAutoNote | 36293 | 1 | — | 0580-boot.js |
| setLanguage | 36294 | 25 | — | 0580-boot.js |
| boot | 36343 | 28 | — | 0580-boot.js |
| startupMark | 36376 | 8 | — | 0580-boot.js |
| startEngine | 36384 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
