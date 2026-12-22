# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,478、ページの関数の一番上の関数 1,593、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22683 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30487 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29516 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24068 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22427 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5130 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27375 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25494 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33975 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16239 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13353 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21513 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24712 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32233 | 193 | tools | 0480-tools-1.js |
| openWhole | 8829 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18832 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20506 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31225 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19597 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16462 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21305 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29116 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11137 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25803 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31991 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17027 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15984 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15738 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14033 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20979 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11299 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27608 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10571 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25976 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7966 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26104 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29389 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 46 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12210 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36106 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5107 | 3 | 2 | commit, commitWork |
| stopping | 5107 | 3 | 2 | commit, commitWork |
| skinTip | 36171 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5107 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11670 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12210 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34795 | 1 | 2 | clearHistImport, importHistory |
| S | 723 | 79 | 1 | openSettings |
| NF | 794 | 45 | 1 | applyNumFmt |
| commaMode | 794 | 35 | 1 | applyNumFmt |
| engineReady | 3119 | 11 | 1 | startEngine |
| ansNos | 1459 | 8 | 1 | setAnsNos |
| PRO | 1018 | 6 | 1 | proChanged |
| keysFolded | 2109 | 6 | 1 | foldKeys |
| dualKeys | 2065 | 5 | 1 | applyDualKeys |
| histTouching | 1591 | 4 | 1 | histTouchEnd |
| rpnKeys | 2018 | 4 | 1 | buildKeypad |
| digitsSeen | 26819 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34308 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1576 | 2 | 1 | showPreview |
| progEl | 2237 | 2 | 1 | progBand |
| previewTimer | 3119 | 2 | 1 | exprChanged |
| busyTimer | 5107 | 2 | 1 | commitWork |
| flashTimer | 5401 | 2 | 1 | flashRecorded |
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
| mlWords | 2708 | 5 | — | 0080-elements-1.js |
| mlTeX | 2718 | 15 | — | 0080-elements-1.js |
| mlInsert | 2734 | 11 | — | 0080-elements-1.js |
| mlAction | 2746 | 9 | — | 0080-elements-1.js |
| action | 2755 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2845 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2963 | 14 | — | 0080-elements-1.js |
| autosize | 2977 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2999 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3006 | 15 | — | 0080-elements-1.js |
| revealX | 3021 | 15 | — | 0080-elements-1.js |
| focusExpr | 3036 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3054 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3086 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3102 | 7 | — | 0090-elements-2.js |
| normalizeField | 3109 | 7 | — | 0090-elements-2.js |
| noteField | 3126 | 9 | — | 0090-elements-2.js |
| stepField | 3135 | 13 | — | 0090-elements-2.js |
| syncTyping | 3150 | 1 | — | 0090-elements-2.js |
| exprChanged | 3151 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3172 | 1 | — | 0090-elements-2.js |
| updateMathView | 3176 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3206 | 8 | — | 0090-elements-2.js |
| mathMarks | 3217 | 9 | — | 0090-elements-2.js |
| naturalSource | 3229 | 8 | — | 0090-elements-2.js |
| revealAt | 3237 | 10 | — | 0090-elements-2.js |
| revealIn | 3248 | 5 | — | 0090-elements-2.js |
| inputNotes | 3286 | 86 | — | 0090-elements-2.js |
| withNotes | 3373 | 10 | — | 0090-elements-2.js |
| previewFor | 3385 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3412 | 9 | — | 0090-elements-2.js |
| previewRefs | 3424 | 9 | — | 0090-elements-2.js |
| runPreview | 3433 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3469 | 16 | — | 0090-elements-2.js |
| shownText | 3486 | 6 | — | 0090-elements-2.js |
| displayResult | 3492 | 6 | — | 0090-elements-2.js |
| copyResultText | 3500 | 5 | — | 0090-elements-2.js |
| latexOf | 3508 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3542 | 20 | — | 0090-elements-2.js |
| ungroupText | 3564 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3570 | 4 | — | 0090-elements-2.js |
| resultText | 3574 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3585 | 40 | — | 0090-elements-2.js |
| supText | 3638 | 1 | — | 0090-elements-2.js |
| topApprox | 3640 | 13 | — | 0090-elements-2.js |
| resultLines | 3654 | 7 | — | 0090-elements-2.js |
| hasUnits | 3662 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3668 | 7 | — | 0090-elements-2.js |
| numberNodes | 3678 | 41 | — | 0090-elements-2.js |
| plainInto | 3720 | 14 | — | 0090-elements-2.js |
| groupText | 3740 | 14 | — | 0090-elements-2.js |
| mathWords | 3758 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3822 | 8 | — | 0090-elements-2.js |
| mjLoad | 3836 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3856 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3893 | 7 | — | 0090-elements-2.js |
| showResult | 3900 | 20 | — | 0090-elements-2.js |
| showReply | 3920 | 1 | — | 0090-elements-2.js |
| fitLines | 3923 | 27 | — | 0090-elements-2.js |
| mathResult | 3956 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4097 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4098 | 6 | — | 0090-elements-2.js |
| endsOpen | 4105 | 1 | — | 0090-elements-2.js |
| localMessage | 4106 | 13 | — | 0090-elements-2.js |
| sayable | 4127 | 1 | — | 0090-elements-2.js |
| POLE | 4128 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4129 | 1 | — | 0090-elements-2.js |
| typedCall | 4131 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4142 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4155 | 1 | — | 0100-giac-1.js |
| casKind | 4156 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4175 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4187 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4197 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4207 | 10 | — | 0100-giac-1.js |
| casHint | 4218 | 13 | — | 0100-giac-1.js |
| casLoad | 4234 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4238 | 9 | — | 0100-giac-1.js |
| casFailText | 4249 | 1 | — | 0100-giac-1.js |
| casPlain | 4256 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4257 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4262 | 6 | — | 0100-giac-1.js |
| casSame | 4270 | 5 | — | 0100-giac-1.js |
| casNum | 4291 | 6 | — | 0100-giac-1.js |
| casClose | 4299 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4304 | 1 | — | 0100-giac-1.js |
| listOf | 4305 | 1 | — | 0100-giac-1.js |
| casCheck | 4306 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4414 | 5 | — | 0100-giac-1.js |
| casDefinite | 4424 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4476 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4508 | 23 | — | 0100-giac-1.js |
| topSplit | 4532 | 9 | — | 0100-giac-1.js |
| casAngled | 4547 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4553 | 12 | — | 0100-giac-1.js |
| casTry | 4565 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4700 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4719 | 65 | — | 0100-giac-1.js |
| topArgs | 4785 | 10 | — | 0100-giac-1.js |
| engineForm | 4799 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4800 | 75 | — | 0100-giac-1.js |
| exactAgain | 4886 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4897 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4934 | 15 | — | 0100-giac-1.js |
| quantityName | 4949 | 1 | — | 0100-giac-1.js |
| dimText | 4951 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4963 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4968 | 25 | — | 0100-giac-1.js |
| showPreview | 5001 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5013 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5014 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5015 | 36 | — | 0100-giac-1.js |
| inchHint | 5054 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5065 | 1 | — | 0100-giac-1.js |
| symbolNote | 5068 | 20 | — | 0100-giac-1.js |
| inchNote | 5088 | 11 | — | 0100-giac-1.js |
| cutMessage | 5100 | 6 | — | 0100-giac-1.js |
| commit | 5118 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5130 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5395 | 1 | — | 0100-giac-1.js |
| keptStale | 5396 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5398 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5402 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5409 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5453 | 19 | — | 0100-giac-1.js |
| releaseKept | 5474 | 31 | kept | 0100-giac-1.js |
| keptCut | 5510 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5558 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5581 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5591 | 16 | — | 0100-giac-1.js |
| definitionMade | 5607 | 27 | — | 0100-giac-1.js |
| setInput | 5634 | 8 | — | 0100-giac-1.js |
| hasAns | 5648 | 1 | — | 0110-giac-2.js |
| ansResolved | 5649 | 13 | — | 0110-giac-2.js |
| ansAgain | 5667 | 22 | ansLater | 0110-giac-2.js |
| announce | 5712 | 7 | — | 0110-giac-2.js |
| formBoxes | 5745 | 1 | — | 0110-giac-2.js |
| cfRow | 5747 | 1 | — | 0110-giac-2.js |
| cfCol | 5748 | 1 | — | 0110-giac-2.js |
| cfOp | 5749 | 1 | — | 0110-giac-2.js |
| cfBig | 5750 | 1 | — | 0110-giac-2.js |
| cfT | 5751 | 1 | — | 0110-giac-2.js |
| cfLbl | 5752 | 1 | — | 0110-giac-2.js |
| textWidth | 5852 | 1 | — | 0110-giac-2.js |
| cfTeX | 5854 | 1 | — | 0110-giac-2.js |
| renderTeX | 5855 | 4 | — | 0110-giac-2.js |
| scanBox | 5863 | 11 | — | 0110-giac-2.js |
| boxText | 5875 | 5 | — | 0110-giac-2.js |
| isName | 5880 | 1 | — | 0110-giac-2.js |
| asUnknown | 5883 | 5 | — | 0110-giac-2.js |
| formUnknown | 5891 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5893 | 9 | — | 0110-giac-2.js |
| formVar | 5903 | 5 | — | 0110-giac-2.js |
| formValue | 5908 | 10 | — | 0110-giac-2.js |
| eqNames | 5919 | 4 | — | 0110-giac-2.js |
| countEq | 5923 | 1 | — | 0110-giac-2.js |
| formProblems | 5925 | 36 | — | 0110-giac-2.js |
| formMissing | 5962 | 9 | — | 0110-giac-2.js |
| openForm | 5972 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6095 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6157 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6181 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6231 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6235 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6270 | 7 | — | 0110-giac-2.js |
| showCellPos | 6277 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6282 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6310 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6320 | 1 | — | 0110-giac-2.js |
| buildEquations | 6321 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6355 | 2 | — | 0110-giac-2.js |
| removeEquation | 6357 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6368 | 6 | — | 0110-giac-2.js |
| eqSide | 6375 | 5 | — | 0110-giac-2.js |
| solveExpr | 6380 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6394 | 4 | — | 0110-giac-2.js |
| closeForm | 6398 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6410 | 4 | — | 0110-giac-2.js |
| focusBox | 6417 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6426 | 11 | — | 0110-giac-2.js |
| formEnter | 6440 | 17 | — | 0110-giac-2.js |
| formChanged | 6457 | 67 | — | 0110-giac-2.js |
| revealResult | 6528 | 14 | — | 0110-giac-2.js |
| formInsert | 6543 | 17 | — | 0110-giac-2.js |
| formCalculate | 6560 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6593 | 8 | — | 0110-giac-2.js |
| formRestore | 6601 | 8 | — | 0110-giac-2.js |
| formRemember | 6610 | 19 | — | 0110-giac-2.js |
| keepDraft | 6632 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6637 | 5 | — | 0110-giac-2.js |
| formStep | 6643 | 14 | — | 0110-giac-2.js |
| formClear | 6657 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6668 | 23 | — | 0110-giac-2.js |
| matrixCells | 6692 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6702 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6715 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6732 | 11 | — | 0110-giac-2.js |
| pasteValue | 6745 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6753 | 10 | — | 0110-giac-2.js |
| pastedValues | 6764 | 12 | — | 0110-giac-2.js |
| pasteText | 6778 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6784 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6851 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6860 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6889 | 27 | — | 0110-giac-2.js |
| parseBlock | 6916 | 17 | — | 0110-giac-2.js |
| formPaste | 6933 | 42 | — | 0110-giac-2.js |
| splitTop | 6977 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6988 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7031 | 8 | — | 0110-giac-2.js |
| hasX | 7045 | 1 | — | 0110-giac-2.js |
| hasVar | 7046 | 1 | — | 0110-giac-2.js |
| r6 | 7047 | 1 | — | 0110-giac-2.js |
| eqVars | 7048 | 4 | — | 0110-giac-2.js |
| formGraphable | 7052 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7072 | 11 | — | 0110-giac-2.js |
| around | 7083 | 1 | — | 0110-giac-2.js |
| pairText | 7084 | 1 | — | 0110-giac-2.js |
| formGraph | 7085 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7169 | 11 | — | 0120-giac-3.js |
| plotSystem | 7181 | 15 | — | 0120-giac-3.js |
| matrixRows | 7207 | 15 | — | 0120-giac-3.js |
| graphRoute | 7222 | 32 | — | 0120-giac-3.js |
| graphOf | 7254 | 23 | — | 0120-giac-3.js |
| graphLabel | 7278 | 2 | — | 0120-giac-3.js |
| plottable | 7285 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7294 | 1 | — | 0120-giac-3.js |
| beforeClose | 7296 | 4 | — | 0120-giac-3.js |
| selectBox | 7302 | 17 | — | 0120-giac-3.js |
| firstPart | 7321 | 5 | — | 0120-giac-3.js |
| referenceParts | 7339 | 1 | — | 0120-giac-3.js |
| referenceText | 7340 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7341 | 1 | — | 0120-giac-3.js |
| lineRefs | 7343 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7344 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7366 | 16 | — | 0120-giac-3.js |
| rowValue | 7412 | 7 | — | 0120-giac-3.js |
| insertText | 7422 | 7 | — | 0120-giac-3.js |
| wrapValue | 7429 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7443 | 7 | — | 0120-giac-3.js |
| roundHowText | 7451 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7457 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7482 | 4 | — | 0120-giac-3.js |
| halfUlp | 7487 | 5 | — | 0120-giac-3.js |
| keptValue | 7499 | 7 | — | 0120-giac-3.js |
| applyUnc | 7508 | 10 | — | 0120-giac-3.js |
| settlePM | 7522 | 1 | — | 0120-giac-3.js |
| settleUnc | 7527 | 21 | — | 0120-giac-3.js |
| pmRight | 7566 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7567 | 1 | — | 0120-giac-3.js |
| lossKind | 7568 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7583 | 1 | — | 0120-giac-3.js |
| lossFound | 7586 | 17 | — | 0120-giac-3.js |
| settleLoss | 7605 | 31 | — | 0120-giac-3.js |
| lossPreview | 7638 | 6 | — | 0120-giac-3.js |
| decParts | 7646 | 6 | — | 0120-giac-3.js |
| sigDigits | 7653 | 1 | — | 0120-giac-3.js |
| roundSig | 7655 | 12 | — | 0120-giac-3.js |
| decAgree | 7668 | 7 | — | 0120-giac-3.js |
| curPrecision | 7676 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7680 | 1 | — | 0120-giac-3.js |
| ansBack | 7696 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7714 | 1 | — | 0120-giac-3.js |
| bigGet | 7720 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7723 | 1 | — | 0120-giac-3.js |
| bigTried | 7724 | 1 | — | 0120-giac-3.js |
| hpGet | 7725 | 1 | — | 0120-giac-3.js |
| selUnc | 7729 | 5 | — | 0120-giac-3.js |
| lineUsable | 7735 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7737 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7741 | 5 | — | 0120-giac-3.js |
| refApprox | 7747 | 12 | — | 0120-giac-3.js |
| refineRefs | 7763 | 31 | — | 0120-giac-3.js |
| askExact | 7798 | 5 | — | 0120-giac-3.js |
| knowSure | 7805 | 17 | — | 0120-giac-3.js |
| sureRefs | 7823 | 1 | — | 0120-giac-3.js |
| lineAgain | 7829 | 1 | — | 0120-giac-3.js |
| bigExact | 7830 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7872 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7884 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7890 | 4 | — | 0120-giac-3.js |
| insertResult | 7895 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7933 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7942 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7944 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7950 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7951 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7959 | 1 | — | 0120-giac-3.js |
| renderHistory | 7967 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8006 | 4 | — | 0120-giac-3.js |
| drawOlder | 8010 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8025 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8029 | 12 | — | 0120-giac-3.js |
| historyItem | 8042 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8105 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8131 | 16 | — | 0120-giac-3.js |
| oneItems | 8153 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8154 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8155 | 11 | — | 0120-giac-3.js |
| oneLines | 8166 | 14 | — | 0120-giac-3.js |
| edgeFade | 8182 | 6 | — | 0120-giac-3.js |
| fadeSel | 8192 | 1 | — | 0120-giac-3.js |
| fadesIn | 8193 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8206 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8215 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8241 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8292 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8293 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8301 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8335 | 92 | — | 0120-giac-3.js |
| functionOfX | 8430 | 8 | — | 0120-giac-3.js |
| outerParens | 8439 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8458 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8517 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8527 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8537 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8550 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8554 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8566 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8578 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8581 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8601 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8607 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8608 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8615 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8644 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8645 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8649 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8669 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8782 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8829 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9018 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9083 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9115 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9135 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10247 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10259 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10282 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10285 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10289 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10306 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10310 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10311 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10323 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10334 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10396 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10435 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10555 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10597 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10604 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10605 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10618 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10619 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10620 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10626 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10652 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10660 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10726 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10768 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10777 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10786 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10795 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10805 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10819 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10835 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10840 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10852 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10853 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10854 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10856 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10859 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10866 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10878 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10879 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10881 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10890 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10893 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10904 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10905 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10922 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10938 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10953 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10967 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10968 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10970 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11017 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11035 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11043 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11064 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11065 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11076 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11089 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11123 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11137 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11291 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11300 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11318 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11327 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11348 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11354 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11375 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11381 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11391 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11406 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11438 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11443 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11482 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11511 | 17 | — | 0150-a-line-of-the.js |
| panel | 11530 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11575 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11642 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11650 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11671 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11676 | 14 | — | 0160-examples.js |
| runStarter | 11690 | 6 | nextOpts | 0160-examples.js |
| useExample | 11840 | 5 | — | 0160-examples.js |
| openExamples | 11845 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11879 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11914 | 7 | — | 0170-catalogs.js |
| catName | 11958 | 1 | — | 0170-catalogs.js |
| openCatalog | 12077 | 73 | — | 0170-catalogs.js |
| catalogRow | 12150 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12183 | 11 | — | 0170-catalogs.js |
| useItem | 12194 | 5 | — | 0170-catalogs.js |
| unitText | 12236 | 5 | — | 0170-catalogs.js |
| loadSugData | 12241 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12248 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12276 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12292 | 15 | — | 0170-catalogs.js |
| unitsIn | 12309 | 14 | — | 0170-catalogs.js |
| unitNote | 12323 | 1 | — | 0170-catalogs.js |
| conversionChips | 12325 | 13 | — | 0170-catalogs.js |
| nameChips | 12340 | 40 | — | 0170-catalogs.js |
| unitCategory | 12381 | 4 | — | 0170-catalogs.js |
| showSuggest | 12385 | 11 | — | 0170-catalogs.js |
| applySuggest | 12397 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12418 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12460 | 62 | — | 0170-catalogs.js |
| argContext | 12527 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12545 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12581 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12609 | 1 | — | 0180-plot.js |
| topParts | 12611 | 12 | — | 0180-plot.js |
| topEquals | 12624 | 9 | — | 0180-plot.js |
| lineItems | 12636 | 28 | — | 0180-plot.js |
| equal2dKey | 12668 | 1 | — | 0180-plot.js |
| equal2dFor | 12669 | 9 | — | 0180-plot.js |
| plotItems | 12678 | 7 | — | 0180-plot.js |
| itemDefines | 12688 | 1 | — | 0180-plot.js |
| boxKind | 12702 | 1 | — | 0180-plot.js |
| tRange | 12704 | 1 | — | 0180-plot.js |
| sampleCurve | 12706 | 27 | — | 0180-plot.js |
| marchCells | 12735 | 48 | — | 0180-plot.js |
| gridAxis | 12783 | 1 | — | 0180-plot.js |
| computeImplicit | 12785 | 50 | — | 0180-plot.js |
| implicitWindow | 12836 | 8 | — | 0180-plot.js |
| shownExpr | 12847 | 1 | — | 0180-plot.js |
| setItems | 12848 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12889 | 1 | — | 0190-sliders.js |
| sliderLetters | 12891 | 13 | — | 0190-sliders.js |
| withSliders | 12905 | 4 | — | 0190-sliders.js |
| sliderOf | 12912 | 9 | — | 0190-sliders.js |
| sliderSet | 12921 | 5 | — | 0190-sliders.js |
| sliderValues | 12926 | 5 | — | 0190-sliders.js |
| sliderShown | 12931 | 1 | — | 0190-sliders.js |
| sliderBox | 12934 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13060 | 22 | — | 0190-sliders.js |
| sliderGif | 13084 | 39 | — | 0190-sliders.js |
| frameWithBand | 13124 | 12 | — | 0190-sliders.js |
| closedCurve | 13138 | 6 | — | 0190-sliders.js |
| selfCrossings | 13150 | 35 | — | 0190-sliders.js |
| crossesItself | 13185 | 38 | — | 0190-sliders.js |
| overlapShare | 13226 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13262 | 1 | — | 0190-sliders.js |
| curveValue | 13263 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13279 | 23 | — | 0190-sliders.js |
| computeCurves | 13302 | 12 | — | 0190-sliders.js |
| curvesBox | 13315 | 8 | — | 0190-sliders.js |
| drawCurves | 13323 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13343 | 10 | — | 0190-sliders.js |
| openPlot | 13353 | 200 | — | 0190-sliders.js |
| openPlotWith | 13561 | 30 | — | 0190-sliders.js |
| askEngine | 13597 | 4 | — | 0190-sliders.js |
| numValue | 13605 | 4 | — | 0190-sliders.js |
| exactText | 13610 | 4 | — | 0190-sliders.js |
| applyPending | 13615 | 45 | — | 0190-sliders.js |
| compute | 13660 | 92 | — | 0190-sliders.js |
| autoView | 13752 | 50 | — | 0190-sliders.js |
| ctlRoom | 13803 | 4 | — | 0190-sliders.js |
| withoutRoom | 13808 | 5 | — | 0190-sliders.js |
| gifRoom | 13814 | 5 | — | 0190-sliders.js |
| niceStep | 13819 | 6 | — | 0190-sliders.js |
| engineNum | 13826 | 3 | — | 0190-sliders.js |
| fmt | 13830 | 7 | — | 0190-sliders.js |
| gridValues | 13839 | 8 | — | 0190-sliders.js |
| viewOk | 13848 | 4 | — | 0190-sliders.js |
| draw | 13852 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13963 | 27 | — | 0190-sliders.js |
| shortValue | 13992 | 10 | — | 0190-sliders.js |
| zoom | 14002 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14033 | 134 | — | 0190-sliders.js |
| showPoint | 14167 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14193 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14242 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14243 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14248 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14264 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14268 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14269 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14284 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14313 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14323 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14344 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14403 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14412 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14423 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14434 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14445 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14470 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14485 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14506 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14520 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14539 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14557 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14559 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14572 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14601 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14606 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14619 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14629 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14648 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14671 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14677 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14685 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14704 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14735 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14747 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14760 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14762 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14767 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14773 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14774 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14776 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14777 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14784 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14802 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14829 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14897 | 56 | — | 0230-area.js |
| syncAreaBox | 14954 | 8 | — | 0230-area.js |
| setAreaOpen | 14964 | 11 | — | 0230-area.js |
| revToggled | 14977 | 11 | — | 0230-area.js |
| revFailed | 14996 | 6 | — | 0230-area.js |
| revLit | 15002 | 1 | — | 0230-area.js |
| revTo3d | 15003 | 25 | — | 0230-area.js |
| revHint | 15030 | 13 | — | 0230-area.js |
| revReady | 15045 | 7 | — | 0230-area.js |
| buildShapes | 15056 | 27 | — | 0230-area.js |
| buildShapes2d | 15083 | 1 | — | 0230-area.js |
| drawShape2d | 15086 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15097 | 19 | — | 0230-area.js |
| areaG | 15116 | 1 | — | 0230-area.js |
| areaTyped | 15120 | 1 | — | 0230-area.js |
| areaPairChanged | 15121 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15188 | 16 | — | 0230-area.js |
| findCrossings | 15208 | 34 | — | 0230-area.js |
| crossingsOver | 15245 | 12 | — | 0230-area.js |
| niceNumber | 15259 | 14 | — | 0230-area.js |
| short | 15273 | 1 | — | 0230-area.js |
| numberPart | 15275 | 4 | — | 0230-area.js |
| splitRoots | 15280 | 8 | — | 0230-area.js |
| computeArea | 15291 | 10 | — | 0230-area.js |
| areaKey | 15302 | 4 | — | 0230-area.js |
| showAreaMode | 15306 | 7 | — | 0230-area.js |
| setAreaMode | 15313 | 11 | — | 0230-area.js |
| revealArea | 15325 | 9 | — | 0230-area.js |
| computeAreaOnly | 15335 | 75 | — | 0230-area.js |
| seriesY | 15412 | 11 | — | 0230-area.js |
| drawArea | 15423 | 88 | — | 0230-area.js |
| fmtK | 15512 | 5 | — | 0230-area.js |
| revState | 15518 | 4 | — | 0230-area.js |
| revUndoable | 15522 | 12 | — | 0230-area.js |
| revRestore | 15534 | 7 | — | 0230-area.js |
| revOpen | 15542 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15561 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15562 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15564 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15569 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15581 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15584 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15598 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15632 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15639 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15647 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15667 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15677 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15681 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15736 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15738 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15876 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15903 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15984 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16128 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16160 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16173 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16189 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16190 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16192 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16204 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16217 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16224 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16228 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16239 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16445 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16462 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16628 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16646 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16649 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16673 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16693 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16700 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16725 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16738 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16804 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16918 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16953 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16966 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16996 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17018 | 1 | — | 0260-volume.js |
| shapeTo3d | 17020 | 7 | — | 0260-volume.js |
| buildVolume3d | 17027 | 143 | — | 0260-volume.js |
| volumeAuto | 17172 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17184 | 6 | — | 0260-volume.js |
| drawSphere | 17192 | 25 | — | 0260-volume.js |
| clearVolume | 17218 | 8 | — | 0260-volume.js |
| setVolumeShade | 17228 | 15 | — | 0260-volume.js |
| solidNow | 17251 | 7 | — | 0260-volume.js |
| showSolidValues | 17258 | 17 | — | 0260-volume.js |
| solidRefresh | 17276 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17281 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17288 | 30 | — | 0260-volume.js |
| volumeSetup | 17319 | 10 | — | 0260-volume.js |
| realRegion | 17339 | 10 | — | 0260-volume.js |
| findRealRegion | 17349 | 58 | — | 0260-volume.js |
| signChanges | 17408 | 9 | — | 0260-volume.js |
| polar | 17417 | 1 | — | 0260-volume.js |
| regionExpr | 17420 | 6 | — | 0260-volume.js |
| regionNumeric | 17428 | 10 | — | 0260-volume.js |
| regionDigits | 17439 | 1 | — | 0260-volume.js |
| regionExact | 17445 | 1 | — | 0260-volume.js |
| regionIntegral | 17448 | 9 | — | 0260-volume.js |
| aboutValue | 17458 | 1 | — | 0260-volume.js |
| computeVolume | 17461 | 32 | — | 0260-volume.js |
| encOffer | 17496 | 9 | — | 0260-volume.js |
| computeSurface | 17507 | 64 | — | 0260-volume.js |
| encD | 17594 | 1 | — | 0260-volume.js |
| encGrid | 17596 | 5 | — | 0260-volume.js |
| encParts | 17602 | 22 | — | 0260-volume.js |
| encEdge | 17626 | 14 | — | 0260-volume.js |
| nearSimples | 17641 | 12 | — | 0260-volume.js |
| nearSimple | 17653 | 1 | — | 0260-volume.js |
| shiftSq | 17655 | 1 | — | 0260-volume.js |
| encValues | 17657 | 1 | — | 0260-volume.js |
| encRound | 17659 | 39 | — | 0260-volume.js |
| encRect | 17700 | 33 | — | 0260-volume.js |
| encSum | 17735 | 28 | — | 0260-volume.js |
| encNumeric | 17765 | 6 | — | 0260-volume.js |
| encText | 17772 | 12 | — | 0260-volume.js |
| encExpr | 17786 | 13 | — | 0260-volume.js |
| encIntegral | 17801 | 20 | — | 0260-volume.js |
| encRegion | 17824 | 34 | — | 0260-volume.js |
| computeEnclosed | 17859 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17949 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17950 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17963 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17975 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17996 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17998 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18097 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18169 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18188 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18195 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18210 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18218 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18224 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18258 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18268 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18280 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18364 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18370 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18379 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18452 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18454 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18463 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18488 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18519 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18585 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18605 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18618 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18629 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18630 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18636 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18686 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18687 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18693 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18717 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18726 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18757 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18764 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18767 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18774 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18792 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18796 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18819 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18826 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18831 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18832 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19015 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19028 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19078 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19086 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19102 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19136 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19154 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19155 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19162 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19168 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19180 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19185 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19200 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19219 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19240 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19290 | 10 | — | 0290-3d-plot-1.js |
| labText | 19301 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19304 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19305 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19316 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19331 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19336 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19355 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19370 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19399 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19401 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19403 | 1 | — | 0290-3d-plot-1.js |
| digits | 19405 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19415 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19419 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19426 | 29 | — | 0290-3d-plot-1.js |
| digText | 19456 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19465 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19467 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19469 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19473 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19485 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19565 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19574 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19590 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19597 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19766 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19793 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19822 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19843 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19855 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19868 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19881 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19941 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19944 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19973 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20051 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20082 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20124 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20170 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20177 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20183 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20192 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20197 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20203 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20204 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20205 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20209 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20210 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20211 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20219 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20271 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20295 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20352 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20382 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20413 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20437 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20444 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20499 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20506 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20717 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20736 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20779 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20782 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20783 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20785 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20789 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20795 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20910 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20959 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20979 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21114 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21127 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21184 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21305 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21470 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21513 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21713 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21734 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21736 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21747 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21766 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21797 | 1 | — | 0310-3d-plot-3.js |
| pp | 21799 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21802 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21809 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21819 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21826 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21864 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21904 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21912 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21919 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21949 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21951 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21958 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21975 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21989 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22064 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22179 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22249 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22278 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22331 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22356 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22415 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22427 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22679 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22683 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23466 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23479 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23500 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23531 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23751 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23752 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23754 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23763 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23764 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23766 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23769 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23770 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23776 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23788 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23834 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23848 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23868 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23891 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23915 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23936 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23951 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23971 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23996 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24006 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24029 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24042 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24068 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24597 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24603 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24605 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24624 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24682 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24686 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24692 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24700 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24712 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24914 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24917 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24920 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24921 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24922 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24948 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24955 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24967 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24976 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24996 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25019 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25025 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25029 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25048 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25086 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25130 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25164 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25166 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25167 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25173 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25175 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25187 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25200 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25212 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25223 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25242 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25255 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25277 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25284 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25296 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25301 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25346 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25374 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25389 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25426 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25494 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25707 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25732 | 14 | — | 0380-user-definitions.js |
| noteNames | 25747 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25763 | 26 | — | 0380-user-definitions.js |
| renameDef | 25793 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25802 | 1 | — | 0380-user-definitions.js |
| openDefs | 25803 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25950 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25958 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25977 | 9 | — | 0390-exchange-rates.js |
| openRates | 25986 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26020 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26030 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26031 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26040 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26051 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26061 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26105 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26126 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26138 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26151 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26164 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26165 | 28 | — | 0400-history-search-selection.js |
| selKey | 26198 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26199 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26223 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26248 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26256 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26284 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26292 | 12 | — | 0400-history-search-selection.js |
| selMore | 26304 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26377 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26382 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26394 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26395 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26411 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26420 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26445 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26470 | 12 | — | 0410-memory-keys.js |
| showMemory | 26482 | 6 | — | 0410-memory-keys.js |
| memOp | 26494 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26511 | 3 | — | 0410-memory-keys.js |
| memAdd | 26514 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26564 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26581 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26591 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26597 | 5 | — | 0420-what-is-new.js |
| closeNews | 26604 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26605 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26650 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26673 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26674 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26677 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26688 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26690 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26719 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26729 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26734 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26743 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26793 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26795 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26811 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26820 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26829 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26847 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26869 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26887 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26896 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26913 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26916 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26922 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26931 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26941 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26952 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26976 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26997 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26998 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27012 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27018 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27024 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27039 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27143 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27150 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27178 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27184 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27193 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27200 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27209 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27214 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27219 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27220 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27221 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27230 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27235 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27246 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27253 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27277 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27280 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27297 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27328 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27335 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27338 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27341 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27345 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27356 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27375 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27593 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27611 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27613 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27621 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27624 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27633 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27640 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27647 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27675 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27676 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27680 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27692 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27706 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27768 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27801 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27890 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27903 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27936 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27999 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28001 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28037 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28044 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28046 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28047 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28049 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28049 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28050 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28052 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28054 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28065 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28066 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28070 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28083 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28097 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28158 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28168 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28178 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28281 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28356 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28406 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28479 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28519 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28524 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28530 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28588 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28595 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28597 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28617 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28618 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28619 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28621 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28624 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28625 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28671 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28690 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28696 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28702 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28748 | 1 | — | 0450-conversion.js |
| fuelFrom | 28749 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28752 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28771 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28773 | 5 | — | 0460-statistics-1.js |
| statNum | 28779 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28794 | 5 | — | 0460-statistics-1.js |
| statVal | 28803 | 4 | — | 0460-statistics-1.js |
| statPlain | 28815 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28826 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28838 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28850 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28863 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28870 | 4 | — | 0460-statistics-1.js |
| statMedian | 28880 | 1 | — | 0460-statistics-1.js |
| statSum | 28884 | 5 | — | 0460-statistics-1.js |
| statOne | 28890 | 17 | — | 0460-statistics-1.js |
| allSame | 28910 | 1 | — | 0460-statistics-1.js |
| statLine | 28913 | 17 | — | 0460-statistics-1.js |
| statR2 | 28932 | 10 | — | 0460-statistics-1.js |
| statModels | 28943 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29062 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29072 | 14 | — | 0460-statistics-1.js |
| slipKey | 29114 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29116 | 155 | — | 0460-statistics-1.js |
| importDecode | 29286 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29303 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29324 | 7 | — | 0460-statistics-1.js |
| importParse | 29332 | 33 | — | 0460-statistics-1.js |
| importFailText | 29365 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29376 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29391 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29466 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29490 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29496 | 2 | — | 0460-statistics-1.js |
| noteWord | 29500 | 1 | — | 0460-statistics-1.js |
| noteUses | 29502 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29516 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30192 | 9 | — | 0460-statistics-1.js |
| DISTS | 30202 | 7 | — | 0460-statistics-1.js |
| distCheck | 30211 | 7 | — | 0460-statistics-1.js |
| distPdf | 30219 | 14 | — | 0460-statistics-1.js |
| distMoments | 30254 | 7 | — | 0470-statistics-2.js |
| distRange | 30261 | 8 | — | 0470-statistics-2.js |
| distExpr | 30275 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30292 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30335 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30363 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30379 | 8 | — | 0470-statistics-2.js |
| tickNum | 30387 | 1 | — | 0470-statistics-2.js |
| binStep | 30391 | 10 | — | 0470-statistics-2.js |
| statPoly | 30402 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30423 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30425 | 1 | — | 0470-statistics-2.js |
| statsNow | 30431 | 1 | — | 0470-statistics-2.js |
| statsWith | 30438 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30450 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30473 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30487 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31225 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31602 | 1 | — | 0480-tools-1.js |
| toolMatches | 31603 | 6 | — | 0480-tools-1.js |
| toolTexts | 31614 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31627 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31636 | 4 | — | 0480-tools-1.js |
| toolMoment | 31645 | 1 | — | 0480-tools-1.js |
| toolCopy | 31646 | 1 | — | 0480-tools-1.js |
| toolKeep | 31647 | 1 | — | 0480-tools-1.js |
| toolMemo | 31649 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31650 | 1 | — | 0480-tools-1.js |
| itApi | 31651 | 8 | — | 0480-tools-1.js |
| loadCAD | 31660 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31666 | 4 | — | 0480-tools-1.js |
| cadApi | 31670 | 12 | — | 0480-tools-1.js |
| openCAD | 31682 | 4 | — | 0480-tools-1.js |
| pickCad | 31688 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31713 | 8 | — | 0480-tools-1.js |
| cadArrived | 31721 | 26 | — | 0480-tools-1.js |
| loadAR | 31748 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31751 | 4 | — | 0480-tools-1.js |
| arApi | 31757 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31764 | 3 | — | 0480-tools-1.js |
| loadTech | 31770 | 4 | — | 0480-tools-1.js |
| jsonOf | 31774 | 1 | — | 0480-tools-1.js |
| techApi | 31775 | 23 | — | 0480-tools-1.js |
| openTech | 31798 | 3 | — | 0480-tools-1.js |
| addToolLine | 31803 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31817 | 1 | — | 0480-tools-1.js |
| itKindOf | 31822 | 15 | — | 0480-tools-1.js |
| itWork | 31837 | 4 | — | 0480-tools-1.js |
| itPreview | 31842 | 8 | — | 0480-tools-1.js |
| itCommit | 31851 | 8 | — | 0480-tools-1.js |
| updateItBand | 31862 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31878 | 3 | — | 0480-tools-1.js |
| useTool | 31881 | 11 | — | 0480-tools-1.js |
| toolRow | 31892 | 5 | — | 0480-tools-1.js |
| openTools | 31897 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31963 | 2 | — | 0480-tools-1.js |
| PV | 31966 | 23 | — | 0480-tools-1.js |
| PHYS | 31991 | 144 | — | 0480-tools-1.js |
| sigDigits | 32136 | 8 | — | 0480-tools-1.js |
| sigRound | 32146 | 13 | — | 0480-tools-1.js |
| unitShow | 32160 | 1 | — | 0480-tools-1.js |
| supNum | 32161 | 1 | — | 0480-tools-1.js |
| unitDim | 32164 | 8 | — | 0480-tools-1.js |
| physValue | 32174 | 11 | — | 0480-tools-1.js |
| physParse | 32186 | 6 | — | 0480-tools-1.js |
| physSolve | 32193 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32233 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32434 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32435 | 1 | — | 0480-tools-1.js |
| prRng | 32438 | 5 | — | 0480-tools-1.js |
| prGcd | 32443 | 1 | — | 0480-tools-1.js |
| prQ | 32444 | 1 | — | 0480-tools-1.js |
| prQtext | 32445 | 1 | — | 0480-tools-1.js |
| prPoly | 32448 | 9 | — | 0480-tools-1.js |
| prMake | 32458 | 75 | — | 0480-tools-1.js |
| prSteps | 32534 | 1 | — | 0480-tools-1.js |
| prAsk | 32535 | 6 | — | 0480-tools-1.js |
| prAnswer | 32542 | 8 | — | 0480-tools-1.js |
| prParts | 32551 | 7 | — | 0480-tools-1.js |
| prJudge | 32559 | 23 | — | 0480-tools-1.js |
| prHint | 32583 | 11 | — | 0480-tools-1.js |
| prRedo | 32594 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32595 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32596 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32600 | 2 | — | 0480-tools-1.js |
| prIsIT | 32602 | 1 | — | 0480-tools-1.js |
| prSub | 32603 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32604 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32605 | 76 | — | 0480-tools-1.js |
| prAskIT | 32681 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32707 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32719 | 18 | — | 0480-tools-1.js |
| prHintIT | 32738 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32766 | 32 | — | 0480-tools-1.js |
| itGoName | 32914 | 6 | — | 0490-tools-2.js |
| itGo | 32920 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32925 | 23 | — | 0490-tools-2.js |
| openITIndex | 32948 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32962 | 13 | — | 0490-tools-2.js |
| prPrint | 32975 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32985 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33095 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33179 | 1 | — | 0490-tools-2.js |
| cardOf | 33188 | 1 | — | 0490-tools-2.js |
| levelName | 33189 | 1 | — | 0490-tools-2.js |
| openLearn | 33190 | 30 | — | 0490-tools-2.js |
| cardGraph | 33221 | 34 | — | 0490-tools-2.js |
| cardExample | 33259 | 18 | — | 0490-tools-2.js |
| cardSection | 33277 | 1 | — | 0490-tools-2.js |
| symLearned | 33294 | 1 | — | 0490-tools-2.js |
| symDictInto | 33295 | 26 | — | 0490-tools-2.js |
| symExample | 33325 | 7 | — | 0490-tools-2.js |
| symSlider | 33333 | 25 | — | 0490-tools-2.js |
| openSymCard | 33359 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33386 | 33 | — | 0490-tools-2.js |
| openCard | 33420 | 34 | — | 0490-tools-2.js |
| autoArgs | 33455 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33465 | 27 | — | 0490-tools-2.js |
| keyWhere | 33496 | 8 | — | 0490-tools-2.js |
| howShown | 33504 | 1 | — | 0490-tools-2.js |
| howGo | 33505 | 1 | — | 0490-tools-2.js |
| howRow | 33506 | 9 | — | 0490-tools-2.js |
| cardForLine | 33516 | 24 | — | 0490-tools-2.js |
| cardKeys | 33541 | 1 | — | 0490-tools-2.js |
| cardHow | 33546 | 7 | — | 0490-tools-2.js |
| lsE | 33554 | 1 | — | 0490-tools-2.js |
| lsS | 33555 | 1 | — | 0490-tools-2.js |
| lessonFill | 33566 | 10 | — | 0490-tools-2.js |
| prHow | 33577 | 1 | — | 0490-tools-2.js |
| unitSheet | 33580 | 10 | — | 0490-tools-2.js |
| newestLine | 33593 | 1 | — | 0490-tools-2.js |
| openToolId | 33594 | 1 | — | 0490-tools-2.js |
| open3dTry | 33595 | 7 | — | 0490-tools-2.js |
| needLine | 33602 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33603 | 36 | — | 0490-tools-2.js |
| openAppCard | 33639 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33658 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33663 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33671 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33683 | 8 | — | 0500-lists.js |
| openLists | 33691 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33701 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33765 | 2 | — | 0510-result-actions.js |
| copyActs | 33767 | 1 | — | 0510-result-actions.js |
| valueSheet | 33768 | 6 | — | 0510-result-actions.js |
| resultSheet | 33777 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33791 | 7 | — | 0510-result-actions.js |
| keepResult | 33803 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33975 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34180 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34217 | 10 | — | 0520-settings.js |
| fitBar | 34233 | 8 | — | 0520-settings.js |
| fitEntry | 34251 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34267 | 10 | — | 0520-settings.js |
| precisionSheet | 34278 | 14 | — | 0520-settings.js |
| cycle | 34292 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34318 | 5 | — | 0530-about.js |
| shareApp | 34324 | 6 | — | 0530-about.js |
| sendFeedback | 34332 | 9 | — | 0530-about.js |
| openAbout | 34341 | 51 | — | 0530-about.js |
| loadLicenses | 34393 | 10 | — | 0530-about.js |
| openLicenses | 34403 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34433 | 1 | — | 0540-pro.js |
| proPrompt | 34439 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34476 | 5 | — | 0540-pro.js |
| openTerms | 34484 | 1 | — | 0540-pro.js |
| cautionLine | 34490 | 4 | — | 0540-pro.js |
| joinSentences | 34495 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34500 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34512 | 1 | — | 0540-pro.js |
| PRO_LINE | 34514 | 24 | — | 0540-pro.js |
| PRO_INFO | 34539 | 32 | — | 0540-pro.js |
| proFeatures | 34575 | 7 | — | 0540-pro.js |
| proIco | 34605 | 6 | — | 0540-pro.js |
| freeFeatures | 34612 | 6 | — | 0540-pro.js |
| openPro | 34618 | 7 | — | 0540-pro.js |
| proStrip | 34629 | 18 | — | 0540-pro.js |
| fillPro | 34647 | 78 | — | 0540-pro.js |
| buyPro | 34725 | 4 | — | 0540-pro.js |
| restorePro | 34729 | 5 | — | 0540-pro.js |
| proChanged | 34735 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34751 | 30 | — | 0550-export.js |
| plainNumber | 34786 | 4 | — | 0550-export.js |
| clearHistImport | 34798 | 4 | histImport | 0550-export.js |
| importHistory | 34802 | 6 | histImport | 0550-export.js |
| csvContext | 34823 | 6 | — | 0550-export.js |
| readContext | 34829 | 13 | — | 0550-export.js |
| mapSnapshot | 34842 | 1 | — | 0550-export.js |
| fitFormOk | 34847 | 1 | — | 0550-export.js |
| histArith | 34853 | 28 | — | 0550-export.js |
| histValueOk | 34881 | 1 | — | 0550-export.js |
| histDec | 34889 | 1 | — | 0550-export.js |
| histKindCell | 34897 | 1 | — | 0550-export.js |
| histValueCell | 34904 | 1 | — | 0550-export.js |
| histSolFits | 34907 | 9 | — | 0550-export.js |
| histValueFits | 34919 | 21 | — | 0550-export.js |
| histToolFromFile | 34944 | 15 | — | 0550-export.js |
| histKeyExpr | 34960 | 1 | — | 0550-export.js |
| histFromComma | 34962 | 7 | — | 0550-export.js |
| histFromFile | 34973 | 6 | — | 0550-export.js |
| histExprFromFile | 34982 | 4 | — | 0550-export.js |
| histMinute | 34988 | 1 | — | 0550-export.js |
| histFileSame | 35001 | 23 | — | 0550-export.js |
| histAnswerKey | 35027 | 6 | — | 0550-export.js |
| histSameLine | 35036 | 2 | — | 0550-export.js |
| renumberRead | 35042 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35057 | 6 | — | 0550-export.js |
| parseHistoryFile | 35064 | 91 | — | 0550-export.js |
| histCsvKey | 35180 | 1 | — | 0550-export.js |
| readHistoryFile | 35189 | 85 | histPinned | 0550-export.js |
| historyFileText | 35278 | 1 | — | 0550-export.js |
| exportHistory | 35281 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35312 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35317 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35325 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35335 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35341 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35350 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35368 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35398 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35421 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35428 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35463 | 7 | — | 0570-back-pause.js |
| resetKeys | 35474 | 5 | — | 0570-back-pause.js |
| resetSheet | 35479 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35504 | 12 | — | 0570-back-pause.js |
| undoReady | 35518 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35522 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35524 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35527 | 7 | — | 0570-back-pause.js |
| resetAll | 35534 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35564 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35573 | 23 | — | 0570-back-pause.js |
| defsOf | 35596 | 1 | — | 0570-back-pause.js |
| namesGone | 35598 | 10 | — | 0570-back-pause.js |
| putBackLater | 35611 | 7 | — | 0570-back-pause.js |
| lostSheet | 35620 | 10 | — | 0570-back-pause.js |
| resetUndo | 35630 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35691 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35700 | 4 | — | 0570-back-pause.js |
| plainObj | 35704 | 1 | — | 0570-back-pause.js |
| keptInner | 35706 | 1 | — | 0570-back-pause.js |
| nameOk | 35708 | 1 | — | 0570-back-pause.js |
| textOk | 35709 | 1 | — | 0570-back-pause.js |
| defVarOk | 35710 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35711 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35714 | 2 | — | 0570-back-pause.js |
| backupValue | 35717 | 56 | — | 0570-back-pause.js |
| backupCheck | 35776 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35825 | 4 | — | 0570-back-pause.js |
| utf8Size | 35850 | 10 | — | 0570-back-pause.js |
| megabytes | 35860 | 1 | — | 0570-back-pause.js |
| groupedInt | 35861 | 1 | — | 0570-back-pause.js |
| backupOver | 35863 | 35 | — | 0570-back-pause.js |
| backupData | 35899 | 24 | — | 0570-back-pause.js |
| backupExport | 35923 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35960 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35974 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35992 | 13 | — | 0570-back-pause.js |
| backupArrived | 36006 | 7 | — | 0570-back-pause.js |
| backupSheet | 36014 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36044 | 1 | — | 0570-back-pause.js |
| defineEach | 36046 | 12 | — | 0570-back-pause.js |
| backupApply | 36058 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36107 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36108 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36141 | 3 | — | 0580-boot.js |
| activeSkin | 36144 | 1 | — | 0580-boot.js |
| skinFace | 36146 | 6 | — | 0580-boot.js |
| openSettingAt | 36153 | 8 | — | 0580-boot.js |
| openThemes | 36162 | 5 | — | 0580-boot.js |
| closeSkinTip | 36172 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36173 | 21 | skinTip | 0580-boot.js |
| tellBars | 36197 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36207 | 7 | — | 0580-boot.js |
| addKeyHint | 36215 | 4 | — | 0580-boot.js |
| syncKeyHints | 36219 | 6 | — | 0580-boot.js |
| fitKeyHints | 36227 | 13 | — | 0580-boot.js |
| applyTheme | 36241 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36272 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36296 | 20 | — | 0580-boot.js |
| chooseLanguage | 36319 | 5 | — | 0580-boot.js |
| langAutoLabel | 36325 | 5 | — | 0580-boot.js |
| langAutoNote | 36330 | 1 | — | 0580-boot.js |
| setLanguage | 36331 | 25 | — | 0580-boot.js |
| boot | 36380 | 28 | — | 0580-boot.js |
| startupMark | 36413 | 8 | — | 0580-boot.js |
| startEngine | 36421 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
