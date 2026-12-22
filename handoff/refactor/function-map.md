# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,493、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22691 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30495 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29524 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24076 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22435 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5138 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27383 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25502 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33983 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16247 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13361 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21521 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24720 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32241 | 193 | tools | 0480-tools-1.js |
| openWhole | 8837 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18840 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20514 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31233 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19605 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16470 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21313 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29124 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11145 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25811 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31999 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17035 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15992 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15746 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14041 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20987 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11307 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27616 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10579 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25984 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7974 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26112 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29397 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 46 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12218 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36121 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5115 | 3 | 2 | commit, commitWork |
| stopping | 5115 | 3 | 2 | commit, commitWork |
| skinTip | 36186 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5115 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11678 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12218 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34810 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26827 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34323 | 3 | 1 | startEngine |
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
| keepWithOpts | 8574 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8586 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8589 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8609 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8615 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8616 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8623 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8652 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8653 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8657 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8677 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8790 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8837 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9026 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9091 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9123 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9143 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10255 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10267 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10290 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10297 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10314 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10318 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10319 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10331 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10342 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10404 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10443 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10563 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10605 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10612 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10613 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10626 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10627 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10628 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10634 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10660 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10668 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10734 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10776 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10785 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10794 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10803 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10813 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10827 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10843 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10848 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10860 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10861 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10862 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10864 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10867 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10874 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10886 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10887 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10889 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10898 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10901 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10912 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10913 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10930 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10946 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10961 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10975 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10976 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10978 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11025 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11043 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11051 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11072 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11073 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11084 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11097 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11131 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11145 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11299 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11308 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11326 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11335 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11356 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11362 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11383 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11389 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11399 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11414 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11446 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11451 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11490 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11519 | 17 | — | 0150-a-line-of-the.js |
| panel | 11538 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11583 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11650 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11658 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11679 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11684 | 14 | — | 0160-examples.js |
| runStarter | 11698 | 6 | nextOpts | 0160-examples.js |
| useExample | 11848 | 5 | — | 0160-examples.js |
| openExamples | 11853 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11887 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11922 | 7 | — | 0170-catalogs.js |
| catName | 11966 | 1 | — | 0170-catalogs.js |
| openCatalog | 12085 | 73 | — | 0170-catalogs.js |
| catalogRow | 12158 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12191 | 11 | — | 0170-catalogs.js |
| useItem | 12202 | 5 | — | 0170-catalogs.js |
| unitText | 12244 | 5 | — | 0170-catalogs.js |
| loadSugData | 12249 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12256 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12284 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12300 | 15 | — | 0170-catalogs.js |
| unitsIn | 12317 | 14 | — | 0170-catalogs.js |
| unitNote | 12331 | 1 | — | 0170-catalogs.js |
| conversionChips | 12333 | 13 | — | 0170-catalogs.js |
| nameChips | 12348 | 40 | — | 0170-catalogs.js |
| unitCategory | 12389 | 4 | — | 0170-catalogs.js |
| showSuggest | 12393 | 11 | — | 0170-catalogs.js |
| applySuggest | 12405 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12426 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12468 | 62 | — | 0170-catalogs.js |
| argContext | 12535 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12553 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12589 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12617 | 1 | — | 0180-plot.js |
| topParts | 12619 | 12 | — | 0180-plot.js |
| topEquals | 12632 | 9 | — | 0180-plot.js |
| lineItems | 12644 | 28 | — | 0180-plot.js |
| equal2dKey | 12676 | 1 | — | 0180-plot.js |
| equal2dFor | 12677 | 9 | — | 0180-plot.js |
| plotItems | 12686 | 7 | — | 0180-plot.js |
| itemDefines | 12696 | 1 | — | 0180-plot.js |
| boxKind | 12710 | 1 | — | 0180-plot.js |
| tRange | 12712 | 1 | — | 0180-plot.js |
| sampleCurve | 12714 | 27 | — | 0180-plot.js |
| marchCells | 12743 | 48 | — | 0180-plot.js |
| gridAxis | 12791 | 1 | — | 0180-plot.js |
| computeImplicit | 12793 | 50 | — | 0180-plot.js |
| implicitWindow | 12844 | 8 | — | 0180-plot.js |
| shownExpr | 12855 | 1 | — | 0180-plot.js |
| setItems | 12856 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12897 | 1 | — | 0190-sliders.js |
| sliderLetters | 12899 | 13 | — | 0190-sliders.js |
| withSliders | 12913 | 4 | — | 0190-sliders.js |
| sliderOf | 12920 | 9 | — | 0190-sliders.js |
| sliderSet | 12929 | 5 | — | 0190-sliders.js |
| sliderValues | 12934 | 5 | — | 0190-sliders.js |
| sliderShown | 12939 | 1 | — | 0190-sliders.js |
| sliderBox | 12942 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13068 | 22 | — | 0190-sliders.js |
| sliderGif | 13092 | 39 | — | 0190-sliders.js |
| frameWithBand | 13132 | 12 | — | 0190-sliders.js |
| closedCurve | 13146 | 6 | — | 0190-sliders.js |
| selfCrossings | 13158 | 35 | — | 0190-sliders.js |
| crossesItself | 13193 | 38 | — | 0190-sliders.js |
| overlapShare | 13234 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13270 | 1 | — | 0190-sliders.js |
| curveValue | 13271 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13287 | 23 | — | 0190-sliders.js |
| computeCurves | 13310 | 12 | — | 0190-sliders.js |
| curvesBox | 13323 | 8 | — | 0190-sliders.js |
| drawCurves | 13331 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13351 | 10 | — | 0190-sliders.js |
| openPlot | 13361 | 200 | — | 0190-sliders.js |
| openPlotWith | 13569 | 30 | — | 0190-sliders.js |
| askEngine | 13605 | 4 | — | 0190-sliders.js |
| numValue | 13613 | 4 | — | 0190-sliders.js |
| exactText | 13618 | 4 | — | 0190-sliders.js |
| applyPending | 13623 | 45 | — | 0190-sliders.js |
| compute | 13668 | 92 | — | 0190-sliders.js |
| autoView | 13760 | 50 | — | 0190-sliders.js |
| ctlRoom | 13811 | 4 | — | 0190-sliders.js |
| withoutRoom | 13816 | 5 | — | 0190-sliders.js |
| gifRoom | 13822 | 5 | — | 0190-sliders.js |
| niceStep | 13827 | 6 | — | 0190-sliders.js |
| engineNum | 13834 | 3 | — | 0190-sliders.js |
| fmt | 13838 | 7 | — | 0190-sliders.js |
| gridValues | 13847 | 8 | — | 0190-sliders.js |
| viewOk | 13856 | 4 | — | 0190-sliders.js |
| draw | 13860 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13971 | 27 | — | 0190-sliders.js |
| shortValue | 14000 | 10 | — | 0190-sliders.js |
| zoom | 14010 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14041 | 134 | — | 0190-sliders.js |
| showPoint | 14175 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14201 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14250 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14251 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14256 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14272 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14276 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14277 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14292 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14321 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14331 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14352 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14411 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14420 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14431 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14442 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14453 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14493 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14514 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14528 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14547 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14565 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14567 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14580 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14609 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14614 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14637 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14656 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14679 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14685 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14693 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14712 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14743 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14755 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14768 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14770 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14775 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14781 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14782 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14784 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14785 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14792 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14810 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14837 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14905 | 56 | — | 0230-area.js |
| syncAreaBox | 14962 | 8 | — | 0230-area.js |
| setAreaOpen | 14972 | 11 | — | 0230-area.js |
| revToggled | 14985 | 11 | — | 0230-area.js |
| revFailed | 15004 | 6 | — | 0230-area.js |
| revLit | 15010 | 1 | — | 0230-area.js |
| revTo3d | 15011 | 25 | — | 0230-area.js |
| revHint | 15038 | 13 | — | 0230-area.js |
| revReady | 15053 | 7 | — | 0230-area.js |
| buildShapes | 15064 | 27 | — | 0230-area.js |
| buildShapes2d | 15091 | 1 | — | 0230-area.js |
| drawShape2d | 15094 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15105 | 19 | — | 0230-area.js |
| areaG | 15124 | 1 | — | 0230-area.js |
| areaTyped | 15128 | 1 | — | 0230-area.js |
| areaPairChanged | 15129 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15196 | 16 | — | 0230-area.js |
| findCrossings | 15216 | 34 | — | 0230-area.js |
| crossingsOver | 15253 | 12 | — | 0230-area.js |
| niceNumber | 15267 | 14 | — | 0230-area.js |
| short | 15281 | 1 | — | 0230-area.js |
| numberPart | 15283 | 4 | — | 0230-area.js |
| splitRoots | 15288 | 8 | — | 0230-area.js |
| computeArea | 15299 | 10 | — | 0230-area.js |
| areaKey | 15310 | 4 | — | 0230-area.js |
| showAreaMode | 15314 | 7 | — | 0230-area.js |
| setAreaMode | 15321 | 11 | — | 0230-area.js |
| revealArea | 15333 | 9 | — | 0230-area.js |
| computeAreaOnly | 15343 | 75 | — | 0230-area.js |
| seriesY | 15420 | 11 | — | 0230-area.js |
| drawArea | 15431 | 88 | — | 0230-area.js |
| fmtK | 15520 | 5 | — | 0230-area.js |
| revState | 15526 | 4 | — | 0230-area.js |
| revUndoable | 15530 | 12 | — | 0230-area.js |
| revRestore | 15542 | 7 | — | 0230-area.js |
| revOpen | 15550 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15569 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15570 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15572 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15577 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15589 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15592 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15606 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15640 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15647 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15655 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15675 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15685 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15689 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15744 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15746 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15884 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15911 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15992 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16136 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16168 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16181 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16197 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16198 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16200 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16212 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16225 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16232 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16236 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16247 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16453 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16470 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16636 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16654 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16657 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16681 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16701 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16708 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16733 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16746 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16812 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16926 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16961 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16974 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17004 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17026 | 1 | — | 0260-volume.js |
| shapeTo3d | 17028 | 7 | — | 0260-volume.js |
| buildVolume3d | 17035 | 143 | — | 0260-volume.js |
| volumeAuto | 17180 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17192 | 6 | — | 0260-volume.js |
| drawSphere | 17200 | 25 | — | 0260-volume.js |
| clearVolume | 17226 | 8 | — | 0260-volume.js |
| setVolumeShade | 17236 | 15 | — | 0260-volume.js |
| solidNow | 17259 | 7 | — | 0260-volume.js |
| showSolidValues | 17266 | 17 | — | 0260-volume.js |
| solidRefresh | 17284 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17289 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17296 | 30 | — | 0260-volume.js |
| volumeSetup | 17327 | 10 | — | 0260-volume.js |
| realRegion | 17347 | 10 | — | 0260-volume.js |
| findRealRegion | 17357 | 58 | — | 0260-volume.js |
| signChanges | 17416 | 9 | — | 0260-volume.js |
| polar | 17425 | 1 | — | 0260-volume.js |
| regionExpr | 17428 | 6 | — | 0260-volume.js |
| regionNumeric | 17436 | 10 | — | 0260-volume.js |
| regionDigits | 17447 | 1 | — | 0260-volume.js |
| regionExact | 17453 | 1 | — | 0260-volume.js |
| regionIntegral | 17456 | 9 | — | 0260-volume.js |
| aboutValue | 17466 | 1 | — | 0260-volume.js |
| computeVolume | 17469 | 32 | — | 0260-volume.js |
| encOffer | 17504 | 9 | — | 0260-volume.js |
| computeSurface | 17515 | 64 | — | 0260-volume.js |
| encD | 17602 | 1 | — | 0260-volume.js |
| encGrid | 17604 | 5 | — | 0260-volume.js |
| encParts | 17610 | 22 | — | 0260-volume.js |
| encEdge | 17634 | 14 | — | 0260-volume.js |
| nearSimples | 17649 | 12 | — | 0260-volume.js |
| nearSimple | 17661 | 1 | — | 0260-volume.js |
| shiftSq | 17663 | 1 | — | 0260-volume.js |
| encValues | 17665 | 1 | — | 0260-volume.js |
| encRound | 17667 | 39 | — | 0260-volume.js |
| encRect | 17708 | 33 | — | 0260-volume.js |
| encSum | 17743 | 28 | — | 0260-volume.js |
| encNumeric | 17773 | 6 | — | 0260-volume.js |
| encText | 17780 | 12 | — | 0260-volume.js |
| encExpr | 17794 | 13 | — | 0260-volume.js |
| encIntegral | 17809 | 20 | — | 0260-volume.js |
| encRegion | 17832 | 34 | — | 0260-volume.js |
| computeEnclosed | 17867 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17957 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17958 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17971 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17983 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18004 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18006 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18105 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18177 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18194 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18194 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18196 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18203 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18218 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18226 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18232 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18266 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18276 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18288 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18372 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18378 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18387 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18460 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18462 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18471 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18496 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18527 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18593 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18613 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18626 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18637 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18638 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18644 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18694 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18695 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18701 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18725 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18734 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18765 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18772 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18775 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18782 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18800 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18804 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18827 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18834 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18839 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18840 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19023 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19036 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19086 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19094 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19110 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19144 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19162 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19163 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19170 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19176 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19188 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19193 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19208 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19227 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19248 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19298 | 10 | — | 0290-3d-plot-1.js |
| labText | 19309 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19312 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19313 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19324 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19339 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19344 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19363 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19378 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19407 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19409 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19411 | 1 | — | 0290-3d-plot-1.js |
| digits | 19413 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19423 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19427 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19434 | 29 | — | 0290-3d-plot-1.js |
| digText | 19464 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19473 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19475 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19477 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19481 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19493 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19573 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19582 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19598 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19605 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19774 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19801 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19830 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19851 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19863 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19876 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19889 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19949 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19952 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19981 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20059 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20090 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20132 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20178 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20185 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20191 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20200 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20205 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20211 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20212 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20213 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20217 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20218 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20219 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20227 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20279 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20303 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20360 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20390 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20421 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20445 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20452 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20507 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20514 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20725 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20744 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20787 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20790 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20791 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20793 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20797 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20803 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20918 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20967 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20987 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21122 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21135 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21192 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21313 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21478 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21521 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21721 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21742 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21744 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21755 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21774 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21805 | 1 | — | 0310-3d-plot-3.js |
| pp | 21807 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21810 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21817 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21827 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21834 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21872 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21912 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21920 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21927 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21957 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21959 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21966 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21983 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21997 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22072 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22187 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22257 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22286 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22339 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22364 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22423 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22435 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22687 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22691 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23474 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23487 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23508 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23539 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23759 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23760 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23762 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23771 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23772 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23774 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23777 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23778 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23784 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23796 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23842 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23856 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23876 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23899 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23923 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23944 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23959 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23979 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24004 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24014 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24037 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24050 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24076 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24605 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24611 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24613 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24632 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24690 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24694 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24700 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24708 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24720 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24922 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24925 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24928 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24929 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24930 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24956 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24963 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24975 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24984 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25004 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25027 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25033 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25037 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25056 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25094 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25138 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25172 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25174 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25175 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25181 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25183 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25195 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25208 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25220 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25231 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25250 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25263 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25285 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25292 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25304 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25309 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25354 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25382 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25397 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25434 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25502 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25715 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25740 | 14 | — | 0380-user-definitions.js |
| noteNames | 25755 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25771 | 26 | — | 0380-user-definitions.js |
| renameDef | 25801 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25810 | 1 | — | 0380-user-definitions.js |
| openDefs | 25811 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25958 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25966 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25985 | 9 | — | 0390-exchange-rates.js |
| openRates | 25994 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26028 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26038 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26039 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26048 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26059 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26069 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26113 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26134 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26146 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26159 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26172 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26173 | 28 | — | 0400-history-search-selection.js |
| selKey | 26206 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26207 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26231 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26256 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26264 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26292 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26300 | 12 | — | 0400-history-search-selection.js |
| selMore | 26312 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26385 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26390 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26402 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26403 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26419 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26428 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26453 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26478 | 12 | — | 0410-memory-keys.js |
| showMemory | 26490 | 6 | — | 0410-memory-keys.js |
| memOp | 26502 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26519 | 3 | — | 0410-memory-keys.js |
| memAdd | 26522 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26572 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26589 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26599 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26605 | 5 | — | 0420-what-is-new.js |
| closeNews | 26612 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26613 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26658 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26681 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26682 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26685 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26696 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26698 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26727 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26737 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26742 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26751 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26801 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26803 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26819 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26828 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26837 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26855 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26877 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26895 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26904 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26921 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26924 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26930 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26939 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26949 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26960 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26984 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27005 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27006 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27020 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27026 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27032 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27047 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27151 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27158 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27186 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27192 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27201 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27208 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27217 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27222 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27227 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27228 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27229 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27238 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27243 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27254 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27261 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27285 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27288 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27305 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27336 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27343 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27346 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27349 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27353 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27364 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27383 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27601 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27619 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27621 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27629 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27632 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27641 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27648 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27655 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27683 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27684 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27688 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27700 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27714 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27776 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27809 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27898 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27911 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27944 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28007 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28009 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28045 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28052 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28054 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28057 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28057 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28060 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28063 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28066 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28078 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28091 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28105 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28166 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28176 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28186 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28289 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28364 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28414 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28487 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28527 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28532 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28538 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28596 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28603 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28605 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28625 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28626 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28627 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28629 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28632 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28633 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28679 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28698 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28704 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28710 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28756 | 1 | — | 0450-conversion.js |
| fuelFrom | 28757 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28760 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28779 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28781 | 5 | — | 0460-statistics-1.js |
| statNum | 28787 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28802 | 5 | — | 0460-statistics-1.js |
| statVal | 28811 | 4 | — | 0460-statistics-1.js |
| statPlain | 28823 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28834 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28846 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28858 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28871 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28878 | 4 | — | 0460-statistics-1.js |
| statMedian | 28888 | 1 | — | 0460-statistics-1.js |
| statSum | 28892 | 5 | — | 0460-statistics-1.js |
| statOne | 28898 | 17 | — | 0460-statistics-1.js |
| allSame | 28918 | 1 | — | 0460-statistics-1.js |
| statLine | 28921 | 17 | — | 0460-statistics-1.js |
| statR2 | 28940 | 10 | — | 0460-statistics-1.js |
| statModels | 28951 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29070 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29080 | 14 | — | 0460-statistics-1.js |
| slipKey | 29122 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29124 | 155 | — | 0460-statistics-1.js |
| importDecode | 29294 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29311 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29332 | 7 | — | 0460-statistics-1.js |
| importParse | 29340 | 33 | — | 0460-statistics-1.js |
| importFailText | 29373 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29384 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29399 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29474 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29498 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29504 | 2 | — | 0460-statistics-1.js |
| noteWord | 29508 | 1 | — | 0460-statistics-1.js |
| noteUses | 29510 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29524 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30200 | 9 | — | 0460-statistics-1.js |
| DISTS | 30210 | 7 | — | 0460-statistics-1.js |
| distCheck | 30219 | 7 | — | 0460-statistics-1.js |
| distPdf | 30227 | 14 | — | 0460-statistics-1.js |
| distMoments | 30262 | 7 | — | 0470-statistics-2.js |
| distRange | 30269 | 8 | — | 0470-statistics-2.js |
| distExpr | 30283 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30300 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30343 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30371 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30387 | 8 | — | 0470-statistics-2.js |
| tickNum | 30395 | 1 | — | 0470-statistics-2.js |
| binStep | 30399 | 10 | — | 0470-statistics-2.js |
| statPoly | 30410 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30431 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30433 | 1 | — | 0470-statistics-2.js |
| statsNow | 30439 | 1 | — | 0470-statistics-2.js |
| statsWith | 30446 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30458 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30481 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30495 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31233 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31610 | 1 | — | 0480-tools-1.js |
| toolMatches | 31611 | 6 | — | 0480-tools-1.js |
| toolTexts | 31622 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31635 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31644 | 4 | — | 0480-tools-1.js |
| toolMoment | 31653 | 1 | — | 0480-tools-1.js |
| toolCopy | 31654 | 1 | — | 0480-tools-1.js |
| toolKeep | 31655 | 1 | — | 0480-tools-1.js |
| toolMemo | 31657 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31658 | 1 | — | 0480-tools-1.js |
| itApi | 31659 | 8 | — | 0480-tools-1.js |
| loadCAD | 31668 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31674 | 4 | — | 0480-tools-1.js |
| cadApi | 31678 | 12 | — | 0480-tools-1.js |
| openCAD | 31690 | 4 | — | 0480-tools-1.js |
| pickCad | 31696 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31721 | 8 | — | 0480-tools-1.js |
| cadArrived | 31729 | 26 | — | 0480-tools-1.js |
| loadAR | 31756 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31759 | 4 | — | 0480-tools-1.js |
| arApi | 31765 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31772 | 3 | — | 0480-tools-1.js |
| loadTech | 31778 | 4 | — | 0480-tools-1.js |
| jsonOf | 31782 | 1 | — | 0480-tools-1.js |
| techApi | 31783 | 23 | — | 0480-tools-1.js |
| openTech | 31806 | 3 | — | 0480-tools-1.js |
| addToolLine | 31811 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31825 | 1 | — | 0480-tools-1.js |
| itKindOf | 31830 | 15 | — | 0480-tools-1.js |
| itWork | 31845 | 4 | — | 0480-tools-1.js |
| itPreview | 31850 | 8 | — | 0480-tools-1.js |
| itCommit | 31859 | 8 | — | 0480-tools-1.js |
| updateItBand | 31870 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31886 | 3 | — | 0480-tools-1.js |
| useTool | 31889 | 11 | — | 0480-tools-1.js |
| toolRow | 31900 | 5 | — | 0480-tools-1.js |
| openTools | 31905 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31971 | 2 | — | 0480-tools-1.js |
| PV | 31974 | 23 | — | 0480-tools-1.js |
| PHYS | 31999 | 144 | — | 0480-tools-1.js |
| sigDigits | 32144 | 8 | — | 0480-tools-1.js |
| sigRound | 32154 | 13 | — | 0480-tools-1.js |
| unitShow | 32168 | 1 | — | 0480-tools-1.js |
| supNum | 32169 | 1 | — | 0480-tools-1.js |
| unitDim | 32172 | 8 | — | 0480-tools-1.js |
| physValue | 32182 | 11 | — | 0480-tools-1.js |
| physParse | 32194 | 6 | — | 0480-tools-1.js |
| physSolve | 32201 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32241 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32442 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32443 | 1 | — | 0480-tools-1.js |
| prRng | 32446 | 5 | — | 0480-tools-1.js |
| prGcd | 32451 | 1 | — | 0480-tools-1.js |
| prQ | 32452 | 1 | — | 0480-tools-1.js |
| prQtext | 32453 | 1 | — | 0480-tools-1.js |
| prPoly | 32456 | 9 | — | 0480-tools-1.js |
| prMake | 32466 | 75 | — | 0480-tools-1.js |
| prSteps | 32542 | 1 | — | 0480-tools-1.js |
| prAsk | 32543 | 6 | — | 0480-tools-1.js |
| prAnswer | 32550 | 8 | — | 0480-tools-1.js |
| prParts | 32559 | 7 | — | 0480-tools-1.js |
| prJudge | 32567 | 23 | — | 0480-tools-1.js |
| prHint | 32591 | 11 | — | 0480-tools-1.js |
| prRedo | 32602 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32603 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32604 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32608 | 2 | — | 0480-tools-1.js |
| prIsIT | 32610 | 1 | — | 0480-tools-1.js |
| prSub | 32611 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32612 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32613 | 76 | — | 0480-tools-1.js |
| prAskIT | 32689 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32715 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32727 | 18 | — | 0480-tools-1.js |
| prHintIT | 32746 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32774 | 32 | — | 0480-tools-1.js |
| itGoName | 32922 | 6 | — | 0490-tools-2.js |
| itGo | 32928 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32933 | 23 | — | 0490-tools-2.js |
| openITIndex | 32956 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32970 | 13 | — | 0490-tools-2.js |
| prPrint | 32983 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32993 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33103 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33187 | 1 | — | 0490-tools-2.js |
| cardOf | 33196 | 1 | — | 0490-tools-2.js |
| levelName | 33197 | 1 | — | 0490-tools-2.js |
| openLearn | 33198 | 30 | — | 0490-tools-2.js |
| cardGraph | 33229 | 34 | — | 0490-tools-2.js |
| cardExample | 33267 | 18 | — | 0490-tools-2.js |
| cardSection | 33285 | 1 | — | 0490-tools-2.js |
| symLearned | 33302 | 1 | — | 0490-tools-2.js |
| symDictInto | 33303 | 26 | — | 0490-tools-2.js |
| symExample | 33333 | 7 | — | 0490-tools-2.js |
| symSlider | 33341 | 25 | — | 0490-tools-2.js |
| openSymCard | 33367 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33394 | 33 | — | 0490-tools-2.js |
| openCard | 33428 | 34 | — | 0490-tools-2.js |
| autoArgs | 33463 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33473 | 27 | — | 0490-tools-2.js |
| keyWhere | 33504 | 8 | — | 0490-tools-2.js |
| howShown | 33512 | 1 | — | 0490-tools-2.js |
| howGo | 33513 | 1 | — | 0490-tools-2.js |
| howRow | 33514 | 9 | — | 0490-tools-2.js |
| cardForLine | 33524 | 24 | — | 0490-tools-2.js |
| cardKeys | 33549 | 1 | — | 0490-tools-2.js |
| cardHow | 33554 | 7 | — | 0490-tools-2.js |
| lsE | 33562 | 1 | — | 0490-tools-2.js |
| lsS | 33563 | 1 | — | 0490-tools-2.js |
| lessonFill | 33574 | 10 | — | 0490-tools-2.js |
| prHow | 33585 | 1 | — | 0490-tools-2.js |
| unitSheet | 33588 | 10 | — | 0490-tools-2.js |
| newestLine | 33601 | 1 | — | 0490-tools-2.js |
| openToolId | 33602 | 1 | — | 0490-tools-2.js |
| open3dTry | 33603 | 7 | — | 0490-tools-2.js |
| needLine | 33610 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33611 | 36 | — | 0490-tools-2.js |
| openAppCard | 33647 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33666 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33671 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33679 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33691 | 8 | — | 0500-lists.js |
| openLists | 33699 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33709 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33773 | 2 | — | 0510-result-actions.js |
| copyActs | 33775 | 1 | — | 0510-result-actions.js |
| valueSheet | 33776 | 6 | — | 0510-result-actions.js |
| resultSheet | 33785 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33799 | 7 | — | 0510-result-actions.js |
| keepResult | 33811 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33983 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34188 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34228 | 1 | — | 0520-settings.js |
| updateChips | 34229 | 13 | — | 0520-settings.js |
| fitBar | 34248 | 8 | — | 0520-settings.js |
| fitEntry | 34266 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34282 | 10 | — | 0520-settings.js |
| precisionSheet | 34293 | 14 | — | 0520-settings.js |
| cycle | 34307 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34333 | 5 | — | 0530-about.js |
| shareApp | 34339 | 6 | — | 0530-about.js |
| sendFeedback | 34347 | 9 | — | 0530-about.js |
| openAbout | 34356 | 51 | — | 0530-about.js |
| loadLicenses | 34408 | 10 | — | 0530-about.js |
| openLicenses | 34418 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34448 | 1 | — | 0540-pro.js |
| proPrompt | 34454 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34491 | 5 | — | 0540-pro.js |
| openTerms | 34499 | 1 | — | 0540-pro.js |
| cautionLine | 34505 | 4 | — | 0540-pro.js |
| joinSentences | 34510 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34515 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34527 | 1 | — | 0540-pro.js |
| PRO_LINE | 34529 | 24 | — | 0540-pro.js |
| PRO_INFO | 34554 | 32 | — | 0540-pro.js |
| proFeatures | 34590 | 7 | — | 0540-pro.js |
| proIco | 34620 | 6 | — | 0540-pro.js |
| freeFeatures | 34627 | 6 | — | 0540-pro.js |
| openPro | 34633 | 7 | — | 0540-pro.js |
| proStrip | 34644 | 18 | — | 0540-pro.js |
| fillPro | 34662 | 78 | — | 0540-pro.js |
| buyPro | 34740 | 4 | — | 0540-pro.js |
| restorePro | 34744 | 5 | — | 0540-pro.js |
| proChanged | 34750 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34766 | 30 | — | 0550-export.js |
| plainNumber | 34801 | 4 | — | 0550-export.js |
| clearHistImport | 34813 | 4 | histImport | 0550-export.js |
| importHistory | 34817 | 6 | histImport | 0550-export.js |
| csvContext | 34838 | 6 | — | 0550-export.js |
| readContext | 34844 | 13 | — | 0550-export.js |
| mapSnapshot | 34857 | 1 | — | 0550-export.js |
| fitFormOk | 34862 | 1 | — | 0550-export.js |
| histArith | 34868 | 28 | — | 0550-export.js |
| histValueOk | 34896 | 1 | — | 0550-export.js |
| histDec | 34904 | 1 | — | 0550-export.js |
| histKindCell | 34912 | 1 | — | 0550-export.js |
| histValueCell | 34919 | 1 | — | 0550-export.js |
| histSolFits | 34922 | 9 | — | 0550-export.js |
| histValueFits | 34934 | 21 | — | 0550-export.js |
| histToolFromFile | 34959 | 15 | — | 0550-export.js |
| histKeyExpr | 34975 | 1 | — | 0550-export.js |
| histFromComma | 34977 | 7 | — | 0550-export.js |
| histFromFile | 34988 | 6 | — | 0550-export.js |
| histExprFromFile | 34997 | 4 | — | 0550-export.js |
| histMinute | 35003 | 1 | — | 0550-export.js |
| histFileSame | 35016 | 23 | — | 0550-export.js |
| histAnswerKey | 35042 | 6 | — | 0550-export.js |
| histSameLine | 35051 | 2 | — | 0550-export.js |
| renumberRead | 35057 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35072 | 6 | — | 0550-export.js |
| parseHistoryFile | 35079 | 91 | — | 0550-export.js |
| histCsvKey | 35195 | 1 | — | 0550-export.js |
| readHistoryFile | 35204 | 85 | histPinned | 0550-export.js |
| historyFileText | 35293 | 1 | — | 0550-export.js |
| exportHistory | 35296 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35327 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35332 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35340 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35350 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35356 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35365 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35383 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35413 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35436 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35443 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35478 | 7 | — | 0570-back-pause.js |
| resetKeys | 35489 | 5 | — | 0570-back-pause.js |
| resetSheet | 35494 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35519 | 12 | — | 0570-back-pause.js |
| undoReady | 35533 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35537 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35539 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35542 | 7 | — | 0570-back-pause.js |
| resetAll | 35549 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35579 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35588 | 23 | — | 0570-back-pause.js |
| defsOf | 35611 | 1 | — | 0570-back-pause.js |
| namesGone | 35613 | 10 | — | 0570-back-pause.js |
| putBackLater | 35626 | 7 | — | 0570-back-pause.js |
| lostSheet | 35635 | 10 | — | 0570-back-pause.js |
| resetUndo | 35645 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35706 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35715 | 4 | — | 0570-back-pause.js |
| plainObj | 35719 | 1 | — | 0570-back-pause.js |
| keptInner | 35721 | 1 | — | 0570-back-pause.js |
| nameOk | 35723 | 1 | — | 0570-back-pause.js |
| textOk | 35724 | 1 | — | 0570-back-pause.js |
| defVarOk | 35725 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35726 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35729 | 2 | — | 0570-back-pause.js |
| backupValue | 35732 | 56 | — | 0570-back-pause.js |
| backupCheck | 35791 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35840 | 4 | — | 0570-back-pause.js |
| utf8Size | 35865 | 10 | — | 0570-back-pause.js |
| megabytes | 35875 | 1 | — | 0570-back-pause.js |
| groupedInt | 35876 | 1 | — | 0570-back-pause.js |
| backupOver | 35878 | 35 | — | 0570-back-pause.js |
| backupData | 35914 | 24 | — | 0570-back-pause.js |
| backupExport | 35938 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35975 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35989 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36007 | 13 | — | 0570-back-pause.js |
| backupArrived | 36021 | 7 | — | 0570-back-pause.js |
| backupSheet | 36029 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36059 | 1 | — | 0570-back-pause.js |
| defineEach | 36061 | 12 | — | 0570-back-pause.js |
| backupApply | 36073 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36122 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36123 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36156 | 3 | — | 0580-boot.js |
| activeSkin | 36159 | 1 | — | 0580-boot.js |
| skinFace | 36161 | 6 | — | 0580-boot.js |
| openSettingAt | 36168 | 8 | — | 0580-boot.js |
| openThemes | 36177 | 5 | — | 0580-boot.js |
| closeSkinTip | 36187 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36188 | 21 | skinTip | 0580-boot.js |
| tellBars | 36212 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36222 | 7 | — | 0580-boot.js |
| addKeyHint | 36230 | 4 | — | 0580-boot.js |
| syncKeyHints | 36234 | 6 | — | 0580-boot.js |
| fitKeyHints | 36242 | 13 | — | 0580-boot.js |
| applyTheme | 36256 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36287 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36311 | 20 | — | 0580-boot.js |
| chooseLanguage | 36334 | 5 | — | 0580-boot.js |
| langAutoLabel | 36340 | 5 | — | 0580-boot.js |
| langAutoNote | 36345 | 1 | — | 0580-boot.js |
| setLanguage | 36346 | 25 | — | 0580-boot.js |
| boot | 36395 | 28 | — | 0580-boot.js |
| startupMark | 36428 | 8 | — | 0580-boot.js |
| startEngine | 36436 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
