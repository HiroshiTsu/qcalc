# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,539、ページの関数の一番上の関数 1,600、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22737 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30541 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29570 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24122 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22481 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5138 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27429 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25548 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34029 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16293 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13407 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21567 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24766 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32287 | 193 | tools | 0480-tools-1.js |
| openWhole | 8868 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18886 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20560 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31279 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19651 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16516 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21359 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29170 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11176 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25857 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32045 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17081 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16038 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15792 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14087 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21033 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11338 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1568 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2559 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27662 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1442 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10610 | 36 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1575 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2065 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2300 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26030 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8005 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2524 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26158 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29443 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1572 | 46 | 2 | keepLine, releaseKept |
| histSel | 1550 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1577 | 7 | 2 | liveCell, liveCellOff |
| page | 1859 | 7 | 2 | setPage, settingsChanged |
| sugData | 12263 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36166 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1550 | 4 | 2 | closeNews, showNews |
| memory | 1552 | 4 | 2 | memAdd, memOp |
| fromBand | 1578 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5115 | 3 | 2 | commit, commitWork |
| stopping | 5115 | 3 | 2 | commit, commitWork |
| skinTip | 36231 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1550 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1577 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1648 | 2 | 2 | autoFold, foldKeys |
| refitT | 674 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 755 | 1 | 2 | openSettings, saveSettings |
| livePending | 1576 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5115 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11709 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12263 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34855 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26873 | 4 | 1 | digitsMark |
| histReveal | 1581 | 3 | 1 | revealHistLine |
| pinch | 1708 | 3 | 1 | bindPinch |
| engineName | 34368 | 3 | 1 | startEngine |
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
| clipPaste | 6810 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6823 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6890 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6899 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6928 | 27 | — | 0110-giac-2.js |
| parseBlock | 6955 | 17 | — | 0110-giac-2.js |
| formPaste | 6972 | 42 | — | 0110-giac-2.js |
| splitTop | 7016 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7027 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7070 | 8 | — | 0110-giac-2.js |
| hasX | 7084 | 1 | — | 0110-giac-2.js |
| hasVar | 7085 | 1 | — | 0110-giac-2.js |
| r6 | 7086 | 1 | — | 0110-giac-2.js |
| eqVars | 7087 | 4 | — | 0110-giac-2.js |
| formGraphable | 7091 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7111 | 11 | — | 0110-giac-2.js |
| around | 7122 | 1 | — | 0110-giac-2.js |
| pairText | 7123 | 1 | — | 0110-giac-2.js |
| formGraph | 7124 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7208 | 11 | — | 0120-giac-3.js |
| plotSystem | 7220 | 15 | — | 0120-giac-3.js |
| matrixRows | 7246 | 15 | — | 0120-giac-3.js |
| graphRoute | 7261 | 32 | — | 0120-giac-3.js |
| graphOf | 7293 | 23 | — | 0120-giac-3.js |
| graphLabel | 7317 | 2 | — | 0120-giac-3.js |
| plottable | 7324 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7333 | 1 | — | 0120-giac-3.js |
| beforeClose | 7335 | 4 | — | 0120-giac-3.js |
| selectBox | 7341 | 17 | — | 0120-giac-3.js |
| firstPart | 7360 | 5 | — | 0120-giac-3.js |
| referenceParts | 7378 | 1 | — | 0120-giac-3.js |
| referenceText | 7379 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7380 | 1 | — | 0120-giac-3.js |
| lineRefs | 7382 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7383 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7405 | 16 | — | 0120-giac-3.js |
| rowValue | 7451 | 7 | — | 0120-giac-3.js |
| insertText | 7461 | 7 | — | 0120-giac-3.js |
| wrapValue | 7468 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7482 | 7 | — | 0120-giac-3.js |
| roundHowText | 7490 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7496 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7521 | 4 | — | 0120-giac-3.js |
| halfUlp | 7526 | 5 | — | 0120-giac-3.js |
| keptValue | 7538 | 7 | — | 0120-giac-3.js |
| applyUnc | 7547 | 10 | — | 0120-giac-3.js |
| settlePM | 7561 | 1 | — | 0120-giac-3.js |
| settleUnc | 7566 | 21 | — | 0120-giac-3.js |
| pmRight | 7605 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7606 | 1 | — | 0120-giac-3.js |
| lossKind | 7607 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7622 | 1 | — | 0120-giac-3.js |
| lossFound | 7625 | 17 | — | 0120-giac-3.js |
| settleLoss | 7644 | 31 | — | 0120-giac-3.js |
| lossPreview | 7677 | 6 | — | 0120-giac-3.js |
| decParts | 7685 | 6 | — | 0120-giac-3.js |
| sigDigits | 7692 | 1 | — | 0120-giac-3.js |
| roundSig | 7694 | 12 | — | 0120-giac-3.js |
| decAgree | 7707 | 7 | — | 0120-giac-3.js |
| curPrecision | 7715 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7719 | 1 | — | 0120-giac-3.js |
| ansBack | 7735 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7753 | 1 | — | 0120-giac-3.js |
| bigGet | 7759 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7762 | 1 | — | 0120-giac-3.js |
| bigTried | 7763 | 1 | — | 0120-giac-3.js |
| hpGet | 7764 | 1 | — | 0120-giac-3.js |
| selUnc | 7768 | 5 | — | 0120-giac-3.js |
| lineUsable | 7774 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7776 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7780 | 5 | — | 0120-giac-3.js |
| refApprox | 7786 | 12 | — | 0120-giac-3.js |
| refineRefs | 7802 | 31 | — | 0120-giac-3.js |
| askExact | 7837 | 5 | — | 0120-giac-3.js |
| knowSure | 7844 | 17 | — | 0120-giac-3.js |
| sureRefs | 7862 | 1 | — | 0120-giac-3.js |
| lineAgain | 7868 | 1 | — | 0120-giac-3.js |
| bigExact | 7869 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7911 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7923 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7929 | 4 | — | 0120-giac-3.js |
| insertResult | 7934 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7972 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7981 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7983 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7989 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7990 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7998 | 1 | — | 0120-giac-3.js |
| renderHistory | 8006 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8045 | 4 | — | 0120-giac-3.js |
| drawOlder | 8049 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8064 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8068 | 12 | — | 0120-giac-3.js |
| historyItem | 8081 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8144 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8170 | 16 | — | 0120-giac-3.js |
| oneItems | 8192 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8193 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8194 | 11 | — | 0120-giac-3.js |
| oneLines | 8205 | 14 | — | 0120-giac-3.js |
| edgeFade | 8221 | 6 | — | 0120-giac-3.js |
| fadeSel | 8231 | 1 | — | 0120-giac-3.js |
| fadesIn | 8232 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8245 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8254 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8280 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8331 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8332 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8340 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8374 | 92 | — | 0120-giac-3.js |
| functionOfX | 8469 | 8 | — | 0120-giac-3.js |
| outerParens | 8478 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8497 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8556 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8566 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8576 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8589 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8593 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8605 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8617 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8620 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8640 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8646 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8647 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8654 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8683 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8684 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8688 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8708 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8821 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8868 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9057 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9122 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9154 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9174 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10286 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10298 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10321 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10324 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10362 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10435 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10474 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10594 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10636 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10643 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10644 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10657 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10658 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10659 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10665 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10691 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10699 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10765 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10807 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10816 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10825 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10834 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10844 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10858 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10874 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10879 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10891 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10892 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10893 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10895 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10898 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10905 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10917 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10918 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10920 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10929 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10932 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10943 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10944 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10961 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10977 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10992 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11006 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11007 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11009 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11056 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11074 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11082 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11103 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11104 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11115 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11128 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11162 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11176 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11330 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11339 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11357 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11366 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11387 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11393 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11414 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11420 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11430 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11445 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11477 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11482 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11521 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11550 | 17 | — | 0150-a-line-of-the.js |
| panel | 11569 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11614 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11681 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11689 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11710 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11715 | 14 | — | 0160-examples.js |
| runStarter | 11729 | 6 | nextOpts | 0160-examples.js |
| useExample | 11879 | 5 | — | 0160-examples.js |
| openExamples | 11884 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11918 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 11954 | 7 | — | 0170-catalogs.js |
| catName | 11998 | 1 | — | 0170-catalogs.js |
| openCatalog | 12117 | 73 | — | 0170-catalogs.js |
| localName | 12195 | 6 | — | 0170-catalogs.js |
| catalogRow | 12201 | 33 | — | 0170-catalogs.js |
| functionTemplate | 12236 | 11 | — | 0170-catalogs.js |
| useItem | 12247 | 5 | — | 0170-catalogs.js |
| unitText | 12289 | 5 | — | 0170-catalogs.js |
| loadSugData | 12294 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12301 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12329 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12345 | 15 | — | 0170-catalogs.js |
| unitsIn | 12362 | 14 | — | 0170-catalogs.js |
| unitNote | 12376 | 1 | — | 0170-catalogs.js |
| conversionChips | 12378 | 13 | — | 0170-catalogs.js |
| nameChips | 12393 | 40 | — | 0170-catalogs.js |
| unitCategory | 12434 | 4 | — | 0170-catalogs.js |
| showSuggest | 12438 | 11 | — | 0170-catalogs.js |
| applySuggest | 12450 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12471 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12513 | 62 | — | 0170-catalogs.js |
| argContext | 12581 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12599 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12635 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12663 | 1 | — | 0180-plot.js |
| topParts | 12665 | 12 | — | 0180-plot.js |
| topEquals | 12678 | 9 | — | 0180-plot.js |
| lineItems | 12690 | 28 | — | 0180-plot.js |
| equal2dKey | 12722 | 1 | — | 0180-plot.js |
| equal2dFor | 12723 | 9 | — | 0180-plot.js |
| plotItems | 12732 | 7 | — | 0180-plot.js |
| itemDefines | 12742 | 1 | — | 0180-plot.js |
| boxKind | 12756 | 1 | — | 0180-plot.js |
| tRange | 12758 | 1 | — | 0180-plot.js |
| sampleCurve | 12760 | 27 | — | 0180-plot.js |
| marchCells | 12789 | 48 | — | 0180-plot.js |
| gridAxis | 12837 | 1 | — | 0180-plot.js |
| computeImplicit | 12839 | 50 | — | 0180-plot.js |
| implicitWindow | 12890 | 8 | — | 0180-plot.js |
| shownExpr | 12901 | 1 | — | 0180-plot.js |
| setItems | 12902 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12943 | 1 | — | 0190-sliders.js |
| sliderLetters | 12945 | 13 | — | 0190-sliders.js |
| withSliders | 12959 | 4 | — | 0190-sliders.js |
| sliderOf | 12966 | 9 | — | 0190-sliders.js |
| sliderSet | 12975 | 5 | — | 0190-sliders.js |
| sliderValues | 12980 | 5 | — | 0190-sliders.js |
| sliderShown | 12985 | 1 | — | 0190-sliders.js |
| sliderBox | 12988 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13114 | 22 | — | 0190-sliders.js |
| sliderGif | 13138 | 39 | — | 0190-sliders.js |
| frameWithBand | 13178 | 12 | — | 0190-sliders.js |
| closedCurve | 13192 | 6 | — | 0190-sliders.js |
| selfCrossings | 13204 | 35 | — | 0190-sliders.js |
| crossesItself | 13239 | 38 | — | 0190-sliders.js |
| overlapShare | 13280 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13316 | 1 | — | 0190-sliders.js |
| curveValue | 13317 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13333 | 23 | — | 0190-sliders.js |
| computeCurves | 13356 | 12 | — | 0190-sliders.js |
| curvesBox | 13369 | 8 | — | 0190-sliders.js |
| drawCurves | 13377 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13397 | 10 | — | 0190-sliders.js |
| openPlot | 13407 | 200 | — | 0190-sliders.js |
| openPlotWith | 13615 | 30 | — | 0190-sliders.js |
| askEngine | 13651 | 4 | — | 0190-sliders.js |
| numValue | 13659 | 4 | — | 0190-sliders.js |
| exactText | 13664 | 4 | — | 0190-sliders.js |
| applyPending | 13669 | 45 | — | 0190-sliders.js |
| compute | 13714 | 92 | — | 0190-sliders.js |
| autoView | 13806 | 50 | — | 0190-sliders.js |
| ctlRoom | 13857 | 4 | — | 0190-sliders.js |
| withoutRoom | 13862 | 5 | — | 0190-sliders.js |
| gifRoom | 13868 | 5 | — | 0190-sliders.js |
| niceStep | 13873 | 6 | — | 0190-sliders.js |
| engineNum | 13880 | 3 | — | 0190-sliders.js |
| fmt | 13884 | 7 | — | 0190-sliders.js |
| gridValues | 13893 | 8 | — | 0190-sliders.js |
| viewOk | 13902 | 4 | — | 0190-sliders.js |
| draw | 13906 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14017 | 27 | — | 0190-sliders.js |
| shortValue | 14046 | 10 | — | 0190-sliders.js |
| zoom | 14056 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14087 | 134 | — | 0190-sliders.js |
| showPoint | 14221 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14247 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14296 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14297 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14302 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14318 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14322 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14323 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14338 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14367 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14377 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14398 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14457 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14466 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14488 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14499 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14524 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14539 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14560 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14574 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14593 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14613 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14626 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14655 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14660 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14683 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14702 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14725 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14731 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14739 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14758 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14789 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14801 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14814 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14816 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14821 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14827 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14828 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14838 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14856 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14883 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14951 | 56 | — | 0230-area.js |
| syncAreaBox | 15008 | 8 | — | 0230-area.js |
| setAreaOpen | 15018 | 11 | — | 0230-area.js |
| revToggled | 15031 | 11 | — | 0230-area.js |
| revFailed | 15050 | 6 | — | 0230-area.js |
| revLit | 15056 | 1 | — | 0230-area.js |
| revTo3d | 15057 | 25 | — | 0230-area.js |
| revHint | 15084 | 13 | — | 0230-area.js |
| revReady | 15099 | 7 | — | 0230-area.js |
| buildShapes | 15110 | 27 | — | 0230-area.js |
| buildShapes2d | 15137 | 1 | — | 0230-area.js |
| drawShape2d | 15140 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15151 | 19 | — | 0230-area.js |
| areaG | 15170 | 1 | — | 0230-area.js |
| areaTyped | 15174 | 1 | — | 0230-area.js |
| areaPairChanged | 15175 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15242 | 16 | — | 0230-area.js |
| findCrossings | 15262 | 34 | — | 0230-area.js |
| crossingsOver | 15299 | 12 | — | 0230-area.js |
| niceNumber | 15313 | 14 | — | 0230-area.js |
| short | 15327 | 1 | — | 0230-area.js |
| numberPart | 15329 | 4 | — | 0230-area.js |
| splitRoots | 15334 | 8 | — | 0230-area.js |
| computeArea | 15345 | 10 | — | 0230-area.js |
| areaKey | 15356 | 4 | — | 0230-area.js |
| showAreaMode | 15360 | 7 | — | 0230-area.js |
| setAreaMode | 15367 | 11 | — | 0230-area.js |
| revealArea | 15379 | 9 | — | 0230-area.js |
| computeAreaOnly | 15389 | 75 | — | 0230-area.js |
| seriesY | 15466 | 11 | — | 0230-area.js |
| drawArea | 15477 | 88 | — | 0230-area.js |
| fmtK | 15566 | 5 | — | 0230-area.js |
| revState | 15572 | 4 | — | 0230-area.js |
| revUndoable | 15576 | 12 | — | 0230-area.js |
| revRestore | 15588 | 7 | — | 0230-area.js |
| revOpen | 15596 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15615 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15616 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15618 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15623 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15635 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15638 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15652 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15686 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15693 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15701 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15721 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15731 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15735 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15790 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15792 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15930 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15957 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16038 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16182 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16214 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16227 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16243 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16244 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16246 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16258 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16271 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16278 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16282 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16293 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16499 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16516 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16682 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16700 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16703 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16727 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16747 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16754 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16779 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16792 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16858 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16972 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17007 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17020 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17050 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17072 | 1 | — | 0260-volume.js |
| shapeTo3d | 17074 | 7 | — | 0260-volume.js |
| buildVolume3d | 17081 | 143 | — | 0260-volume.js |
| volumeAuto | 17226 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17238 | 6 | — | 0260-volume.js |
| drawSphere | 17246 | 25 | — | 0260-volume.js |
| clearVolume | 17272 | 8 | — | 0260-volume.js |
| setVolumeShade | 17282 | 15 | — | 0260-volume.js |
| solidNow | 17305 | 7 | — | 0260-volume.js |
| showSolidValues | 17312 | 17 | — | 0260-volume.js |
| solidRefresh | 17330 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17335 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17342 | 30 | — | 0260-volume.js |
| volumeSetup | 17373 | 10 | — | 0260-volume.js |
| realRegion | 17393 | 10 | — | 0260-volume.js |
| findRealRegion | 17403 | 58 | — | 0260-volume.js |
| signChanges | 17462 | 9 | — | 0260-volume.js |
| polar | 17471 | 1 | — | 0260-volume.js |
| regionExpr | 17474 | 6 | — | 0260-volume.js |
| regionNumeric | 17482 | 10 | — | 0260-volume.js |
| regionDigits | 17493 | 1 | — | 0260-volume.js |
| regionExact | 17499 | 1 | — | 0260-volume.js |
| regionIntegral | 17502 | 9 | — | 0260-volume.js |
| aboutValue | 17512 | 1 | — | 0260-volume.js |
| computeVolume | 17515 | 32 | — | 0260-volume.js |
| encOffer | 17550 | 9 | — | 0260-volume.js |
| computeSurface | 17561 | 64 | — | 0260-volume.js |
| encD | 17648 | 1 | — | 0260-volume.js |
| encGrid | 17650 | 5 | — | 0260-volume.js |
| encParts | 17656 | 22 | — | 0260-volume.js |
| encEdge | 17680 | 14 | — | 0260-volume.js |
| nearSimples | 17695 | 12 | — | 0260-volume.js |
| nearSimple | 17707 | 1 | — | 0260-volume.js |
| shiftSq | 17709 | 1 | — | 0260-volume.js |
| encValues | 17711 | 1 | — | 0260-volume.js |
| encRound | 17713 | 39 | — | 0260-volume.js |
| encRect | 17754 | 33 | — | 0260-volume.js |
| encSum | 17789 | 28 | — | 0260-volume.js |
| encNumeric | 17819 | 6 | — | 0260-volume.js |
| encText | 17826 | 12 | — | 0260-volume.js |
| encExpr | 17840 | 13 | — | 0260-volume.js |
| encIntegral | 17855 | 20 | — | 0260-volume.js |
| encRegion | 17878 | 34 | — | 0260-volume.js |
| computeEnclosed | 17913 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18003 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18004 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18017 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18029 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18050 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18052 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18151 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18223 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18240 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18240 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18242 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18249 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18264 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18272 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18278 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18312 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18322 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18334 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18418 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18424 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18433 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18506 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18508 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18517 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18542 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18573 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18639 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18659 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18672 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18683 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18684 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18690 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18740 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18741 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18747 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18771 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18780 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18811 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18818 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18821 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18828 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18846 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18850 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18873 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18880 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18885 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18886 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19069 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19082 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19132 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19140 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19156 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19190 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19208 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19209 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19216 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19222 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19234 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19239 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19254 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19273 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19294 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19344 | 10 | — | 0290-3d-plot-1.js |
| labText | 19355 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19358 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19359 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19370 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19385 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19390 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19409 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19424 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19453 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19455 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19457 | 1 | — | 0290-3d-plot-1.js |
| digits | 19459 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19469 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19473 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19480 | 29 | — | 0290-3d-plot-1.js |
| digText | 19510 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19519 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19521 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19523 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19527 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19539 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19619 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19628 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19644 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19651 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19820 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19847 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19876 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19897 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19909 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19922 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19935 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19995 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19998 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20027 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20105 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20136 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20178 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20224 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20231 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20237 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20246 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20251 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20257 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20258 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20259 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20263 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20264 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20265 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20273 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20325 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20349 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20406 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20436 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20467 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20491 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20498 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20553 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20560 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20771 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20790 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20833 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20836 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20837 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20839 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20843 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20849 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20964 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21013 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21033 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21168 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21181 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21238 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21359 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21524 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21567 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21767 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21788 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21790 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21801 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21820 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21851 | 1 | — | 0310-3d-plot-3.js |
| pp | 21853 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21856 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21863 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21873 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21880 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21918 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21958 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21966 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21973 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22003 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22005 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22012 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22029 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22043 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22118 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22233 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22303 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22332 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22385 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22410 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22469 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22481 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22733 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22737 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23520 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23533 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23554 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23585 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23805 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23808 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23817 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23818 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23824 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23830 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23841 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23842 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23888 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23902 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23922 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23945 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23969 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23990 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24005 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24025 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24050 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24060 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24083 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24096 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24122 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24651 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24657 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24659 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24678 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24736 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24740 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24746 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24754 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24766 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24974 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24975 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24976 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25002 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25009 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25021 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25030 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25050 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25073 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25079 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25083 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25102 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25140 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25184 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25218 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25221 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25227 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25229 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25241 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25254 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25266 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25277 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25296 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25309 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25331 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25338 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25350 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25355 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25400 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25428 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25443 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25480 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25548 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25761 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25786 | 14 | — | 0380-user-definitions.js |
| noteNames | 25801 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25817 | 26 | — | 0380-user-definitions.js |
| renameDef | 25847 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25856 | 1 | — | 0380-user-definitions.js |
| openDefs | 25857 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26004 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26012 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26031 | 9 | — | 0390-exchange-rates.js |
| openRates | 26040 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26074 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26084 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26085 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26094 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26105 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26115 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26159 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26180 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26192 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26205 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26218 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26219 | 28 | — | 0400-history-search-selection.js |
| selKey | 26252 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26253 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26277 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26302 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26310 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26338 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26346 | 12 | — | 0400-history-search-selection.js |
| selMore | 26358 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26431 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26436 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26448 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26449 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26465 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26474 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26499 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26524 | 12 | — | 0410-memory-keys.js |
| showMemory | 26536 | 6 | — | 0410-memory-keys.js |
| memOp | 26548 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26565 | 3 | — | 0410-memory-keys.js |
| memAdd | 26568 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26618 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26635 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26645 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26651 | 5 | — | 0420-what-is-new.js |
| closeNews | 26658 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26659 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26704 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26727 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26728 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26731 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26742 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26744 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26773 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26783 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26788 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26797 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26849 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26865 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26874 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26883 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26901 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26923 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26941 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26950 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26976 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26985 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26995 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27006 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27030 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27051 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27052 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27066 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27072 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27078 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27093 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27197 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27204 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27232 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27238 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27247 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27254 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27263 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27268 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27273 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27274 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27275 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27284 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27289 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27300 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27307 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27331 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27334 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27351 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27382 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27389 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27392 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27395 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27399 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27410 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27429 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27647 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27665 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27667 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27675 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27678 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27687 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27694 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27701 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27729 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27730 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27734 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27746 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27760 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27822 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27855 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27944 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27957 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27990 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28053 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28055 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28091 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28124 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28137 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28151 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28212 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28222 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28232 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28335 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28410 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28460 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28533 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28573 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28578 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28584 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28642 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28649 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28651 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28673 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28675 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28678 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28679 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28725 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28744 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28750 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28756 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28802 | 1 | — | 0450-conversion.js |
| fuelFrom | 28803 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28806 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28825 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28827 | 5 | — | 0460-statistics-1.js |
| statNum | 28833 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28848 | 5 | — | 0460-statistics-1.js |
| statVal | 28857 | 4 | — | 0460-statistics-1.js |
| statPlain | 28869 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28880 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28892 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28904 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28917 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28924 | 4 | — | 0460-statistics-1.js |
| statMedian | 28934 | 1 | — | 0460-statistics-1.js |
| statSum | 28938 | 5 | — | 0460-statistics-1.js |
| statOne | 28944 | 17 | — | 0460-statistics-1.js |
| allSame | 28964 | 1 | — | 0460-statistics-1.js |
| statLine | 28967 | 17 | — | 0460-statistics-1.js |
| statR2 | 28986 | 10 | — | 0460-statistics-1.js |
| statModels | 28997 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29116 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29126 | 14 | — | 0460-statistics-1.js |
| slipKey | 29168 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29170 | 155 | — | 0460-statistics-1.js |
| importDecode | 29340 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29357 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29378 | 7 | — | 0460-statistics-1.js |
| importParse | 29386 | 33 | — | 0460-statistics-1.js |
| importFailText | 29419 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29430 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29445 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29520 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29544 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29550 | 2 | — | 0460-statistics-1.js |
| noteWord | 29554 | 1 | — | 0460-statistics-1.js |
| noteUses | 29556 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29570 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30246 | 9 | — | 0460-statistics-1.js |
| DISTS | 30256 | 7 | — | 0460-statistics-1.js |
| distCheck | 30265 | 7 | — | 0460-statistics-1.js |
| distPdf | 30273 | 14 | — | 0460-statistics-1.js |
| distMoments | 30308 | 7 | — | 0470-statistics-2.js |
| distRange | 30315 | 8 | — | 0470-statistics-2.js |
| distExpr | 30329 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30346 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30389 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30417 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30433 | 8 | — | 0470-statistics-2.js |
| tickNum | 30441 | 1 | — | 0470-statistics-2.js |
| binStep | 30445 | 10 | — | 0470-statistics-2.js |
| statPoly | 30456 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30477 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30479 | 1 | — | 0470-statistics-2.js |
| statsNow | 30485 | 1 | — | 0470-statistics-2.js |
| statsWith | 30492 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30504 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30527 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30541 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31279 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31656 | 1 | — | 0480-tools-1.js |
| toolMatches | 31657 | 6 | — | 0480-tools-1.js |
| toolTexts | 31668 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31681 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31690 | 4 | — | 0480-tools-1.js |
| toolMoment | 31699 | 1 | — | 0480-tools-1.js |
| toolCopy | 31700 | 1 | — | 0480-tools-1.js |
| toolKeep | 31701 | 1 | — | 0480-tools-1.js |
| toolMemo | 31703 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31704 | 1 | — | 0480-tools-1.js |
| itApi | 31705 | 8 | — | 0480-tools-1.js |
| loadCAD | 31714 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31720 | 4 | — | 0480-tools-1.js |
| cadApi | 31724 | 12 | — | 0480-tools-1.js |
| openCAD | 31736 | 4 | — | 0480-tools-1.js |
| pickCad | 31742 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31767 | 8 | — | 0480-tools-1.js |
| cadArrived | 31775 | 26 | — | 0480-tools-1.js |
| loadAR | 31802 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31805 | 4 | — | 0480-tools-1.js |
| arApi | 31811 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31818 | 3 | — | 0480-tools-1.js |
| loadTech | 31824 | 4 | — | 0480-tools-1.js |
| jsonOf | 31828 | 1 | — | 0480-tools-1.js |
| techApi | 31829 | 23 | — | 0480-tools-1.js |
| openTech | 31852 | 3 | — | 0480-tools-1.js |
| addToolLine | 31857 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31871 | 1 | — | 0480-tools-1.js |
| itKindOf | 31876 | 15 | — | 0480-tools-1.js |
| itWork | 31891 | 4 | — | 0480-tools-1.js |
| itPreview | 31896 | 8 | — | 0480-tools-1.js |
| itCommit | 31905 | 8 | — | 0480-tools-1.js |
| updateItBand | 31916 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31932 | 3 | — | 0480-tools-1.js |
| useTool | 31935 | 11 | — | 0480-tools-1.js |
| toolRow | 31946 | 5 | — | 0480-tools-1.js |
| openTools | 31951 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32017 | 2 | — | 0480-tools-1.js |
| PV | 32020 | 23 | — | 0480-tools-1.js |
| PHYS | 32045 | 144 | — | 0480-tools-1.js |
| sigDigits | 32190 | 8 | — | 0480-tools-1.js |
| sigRound | 32200 | 13 | — | 0480-tools-1.js |
| unitShow | 32214 | 1 | — | 0480-tools-1.js |
| supNum | 32215 | 1 | — | 0480-tools-1.js |
| unitDim | 32218 | 8 | — | 0480-tools-1.js |
| physValue | 32228 | 11 | — | 0480-tools-1.js |
| physParse | 32240 | 6 | — | 0480-tools-1.js |
| physSolve | 32247 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32287 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32488 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32489 | 1 | — | 0480-tools-1.js |
| prRng | 32492 | 5 | — | 0480-tools-1.js |
| prGcd | 32497 | 1 | — | 0480-tools-1.js |
| prQ | 32498 | 1 | — | 0480-tools-1.js |
| prQtext | 32499 | 1 | — | 0480-tools-1.js |
| prPoly | 32502 | 9 | — | 0480-tools-1.js |
| prMake | 32512 | 75 | — | 0480-tools-1.js |
| prSteps | 32588 | 1 | — | 0480-tools-1.js |
| prAsk | 32589 | 6 | — | 0480-tools-1.js |
| prAnswer | 32596 | 8 | — | 0480-tools-1.js |
| prParts | 32605 | 7 | — | 0480-tools-1.js |
| prJudge | 32613 | 23 | — | 0480-tools-1.js |
| prHint | 32637 | 11 | — | 0480-tools-1.js |
| prRedo | 32648 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32649 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32650 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32654 | 2 | — | 0480-tools-1.js |
| prIsIT | 32656 | 1 | — | 0480-tools-1.js |
| prSub | 32657 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32658 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32659 | 76 | — | 0480-tools-1.js |
| prAskIT | 32735 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32761 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32773 | 18 | — | 0480-tools-1.js |
| prHintIT | 32792 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32820 | 32 | — | 0480-tools-1.js |
| itGoName | 32968 | 6 | — | 0490-tools-2.js |
| itGo | 32974 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32979 | 23 | — | 0490-tools-2.js |
| openITIndex | 33002 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33016 | 13 | — | 0490-tools-2.js |
| prPrint | 33029 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33039 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33149 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33233 | 1 | — | 0490-tools-2.js |
| cardOf | 33242 | 1 | — | 0490-tools-2.js |
| levelName | 33243 | 1 | — | 0490-tools-2.js |
| openLearn | 33244 | 30 | — | 0490-tools-2.js |
| cardGraph | 33275 | 34 | — | 0490-tools-2.js |
| cardExample | 33313 | 18 | — | 0490-tools-2.js |
| cardSection | 33331 | 1 | — | 0490-tools-2.js |
| symLearned | 33348 | 1 | — | 0490-tools-2.js |
| symDictInto | 33349 | 26 | — | 0490-tools-2.js |
| symExample | 33379 | 7 | — | 0490-tools-2.js |
| symSlider | 33387 | 25 | — | 0490-tools-2.js |
| openSymCard | 33413 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33440 | 33 | — | 0490-tools-2.js |
| openCard | 33474 | 34 | — | 0490-tools-2.js |
| autoArgs | 33509 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33519 | 27 | — | 0490-tools-2.js |
| keyWhere | 33550 | 8 | — | 0490-tools-2.js |
| howShown | 33558 | 1 | — | 0490-tools-2.js |
| howGo | 33559 | 1 | — | 0490-tools-2.js |
| howRow | 33560 | 9 | — | 0490-tools-2.js |
| cardForLine | 33570 | 24 | — | 0490-tools-2.js |
| cardKeys | 33595 | 1 | — | 0490-tools-2.js |
| cardHow | 33600 | 7 | — | 0490-tools-2.js |
| lsE | 33608 | 1 | — | 0490-tools-2.js |
| lsS | 33609 | 1 | — | 0490-tools-2.js |
| lessonFill | 33620 | 10 | — | 0490-tools-2.js |
| prHow | 33631 | 1 | — | 0490-tools-2.js |
| unitSheet | 33634 | 10 | — | 0490-tools-2.js |
| newestLine | 33647 | 1 | — | 0490-tools-2.js |
| openToolId | 33648 | 1 | — | 0490-tools-2.js |
| open3dTry | 33649 | 7 | — | 0490-tools-2.js |
| needLine | 33656 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33657 | 36 | — | 0490-tools-2.js |
| openAppCard | 33693 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33712 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33717 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33725 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33737 | 8 | — | 0500-lists.js |
| openLists | 33745 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33755 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33819 | 2 | — | 0510-result-actions.js |
| copyActs | 33821 | 1 | — | 0510-result-actions.js |
| valueSheet | 33822 | 6 | — | 0510-result-actions.js |
| resultSheet | 33831 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33845 | 7 | — | 0510-result-actions.js |
| keepResult | 33857 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34029 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34234 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34274 | 1 | — | 0520-settings.js |
| updateChips | 34275 | 12 | — | 0520-settings.js |
| fitBar | 34293 | 8 | — | 0520-settings.js |
| fitEntry | 34311 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34327 | 10 | — | 0520-settings.js |
| precisionSheet | 34338 | 14 | — | 0520-settings.js |
| cycle | 34352 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34378 | 5 | — | 0530-about.js |
| shareApp | 34384 | 6 | — | 0530-about.js |
| sendFeedback | 34392 | 9 | — | 0530-about.js |
| openAbout | 34401 | 51 | — | 0530-about.js |
| loadLicenses | 34453 | 10 | — | 0530-about.js |
| openLicenses | 34463 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34493 | 1 | — | 0540-pro.js |
| proPrompt | 34499 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34536 | 5 | — | 0540-pro.js |
| openTerms | 34544 | 1 | — | 0540-pro.js |
| cautionLine | 34550 | 4 | — | 0540-pro.js |
| joinSentences | 34555 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34560 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34572 | 1 | — | 0540-pro.js |
| PRO_LINE | 34574 | 24 | — | 0540-pro.js |
| PRO_INFO | 34599 | 32 | — | 0540-pro.js |
| proFeatures | 34635 | 7 | — | 0540-pro.js |
| proIco | 34665 | 6 | — | 0540-pro.js |
| freeFeatures | 34672 | 6 | — | 0540-pro.js |
| openPro | 34678 | 7 | — | 0540-pro.js |
| proStrip | 34689 | 18 | — | 0540-pro.js |
| fillPro | 34707 | 78 | — | 0540-pro.js |
| buyPro | 34785 | 4 | — | 0540-pro.js |
| restorePro | 34789 | 5 | — | 0540-pro.js |
| proChanged | 34795 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34811 | 30 | — | 0550-export.js |
| plainNumber | 34846 | 4 | — | 0550-export.js |
| clearHistImport | 34858 | 4 | histImport | 0550-export.js |
| importHistory | 34862 | 6 | histImport | 0550-export.js |
| csvContext | 34883 | 6 | — | 0550-export.js |
| readContext | 34889 | 13 | — | 0550-export.js |
| mapSnapshot | 34902 | 1 | — | 0550-export.js |
| fitFormOk | 34907 | 1 | — | 0550-export.js |
| histArith | 34913 | 28 | — | 0550-export.js |
| histValueOk | 34941 | 1 | — | 0550-export.js |
| histDec | 34949 | 1 | — | 0550-export.js |
| histKindCell | 34957 | 1 | — | 0550-export.js |
| histValueCell | 34964 | 1 | — | 0550-export.js |
| histSolFits | 34967 | 9 | — | 0550-export.js |
| histValueFits | 34979 | 21 | — | 0550-export.js |
| histToolFromFile | 35004 | 15 | — | 0550-export.js |
| histKeyExpr | 35020 | 1 | — | 0550-export.js |
| histFromComma | 35022 | 7 | — | 0550-export.js |
| histFromFile | 35033 | 6 | — | 0550-export.js |
| histExprFromFile | 35042 | 4 | — | 0550-export.js |
| histMinute | 35048 | 1 | — | 0550-export.js |
| histFileSame | 35061 | 23 | — | 0550-export.js |
| histAnswerKey | 35087 | 6 | — | 0550-export.js |
| histSameLine | 35096 | 2 | — | 0550-export.js |
| renumberRead | 35102 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35117 | 6 | — | 0550-export.js |
| parseHistoryFile | 35124 | 91 | — | 0550-export.js |
| histCsvKey | 35240 | 1 | — | 0550-export.js |
| readHistoryFile | 35249 | 85 | histPinned | 0550-export.js |
| historyFileText | 35338 | 1 | — | 0550-export.js |
| exportHistory | 35341 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35372 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35377 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35385 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35395 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35401 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35410 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35428 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35458 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35481 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35488 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35523 | 7 | — | 0570-back-pause.js |
| resetKeys | 35534 | 5 | — | 0570-back-pause.js |
| resetSheet | 35539 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35564 | 12 | — | 0570-back-pause.js |
| undoReady | 35578 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35582 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35584 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35587 | 7 | — | 0570-back-pause.js |
| resetAll | 35594 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35624 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35633 | 23 | — | 0570-back-pause.js |
| defsOf | 35656 | 1 | — | 0570-back-pause.js |
| namesGone | 35658 | 10 | — | 0570-back-pause.js |
| putBackLater | 35671 | 7 | — | 0570-back-pause.js |
| lostSheet | 35680 | 10 | — | 0570-back-pause.js |
| resetUndo | 35690 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35751 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35760 | 4 | — | 0570-back-pause.js |
| plainObj | 35764 | 1 | — | 0570-back-pause.js |
| keptInner | 35766 | 1 | — | 0570-back-pause.js |
| nameOk | 35768 | 1 | — | 0570-back-pause.js |
| textOk | 35769 | 1 | — | 0570-back-pause.js |
| defVarOk | 35770 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35771 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35774 | 2 | — | 0570-back-pause.js |
| backupValue | 35777 | 56 | — | 0570-back-pause.js |
| backupCheck | 35836 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35885 | 4 | — | 0570-back-pause.js |
| utf8Size | 35910 | 10 | — | 0570-back-pause.js |
| megabytes | 35920 | 1 | — | 0570-back-pause.js |
| groupedInt | 35921 | 1 | — | 0570-back-pause.js |
| backupOver | 35923 | 35 | — | 0570-back-pause.js |
| backupData | 35959 | 24 | — | 0570-back-pause.js |
| backupExport | 35983 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36020 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36034 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36052 | 13 | — | 0570-back-pause.js |
| backupArrived | 36066 | 7 | — | 0570-back-pause.js |
| backupSheet | 36074 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36104 | 1 | — | 0570-back-pause.js |
| defineEach | 36106 | 12 | — | 0570-back-pause.js |
| backupApply | 36118 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36167 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36168 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36201 | 3 | — | 0580-boot.js |
| activeSkin | 36204 | 1 | — | 0580-boot.js |
| skinFace | 36206 | 6 | — | 0580-boot.js |
| openSettingAt | 36213 | 8 | — | 0580-boot.js |
| openThemes | 36222 | 5 | — | 0580-boot.js |
| closeSkinTip | 36232 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36233 | 21 | skinTip | 0580-boot.js |
| tellBars | 36257 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36267 | 7 | — | 0580-boot.js |
| addKeyHint | 36275 | 4 | — | 0580-boot.js |
| syncKeyHints | 36279 | 6 | — | 0580-boot.js |
| fitKeyHints | 36287 | 13 | — | 0580-boot.js |
| applyTheme | 36301 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36332 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36356 | 20 | — | 0580-boot.js |
| chooseLanguage | 36379 | 5 | — | 0580-boot.js |
| langAutoLabel | 36385 | 5 | — | 0580-boot.js |
| langAutoNote | 36390 | 1 | — | 0580-boot.js |
| setLanguage | 36391 | 25 | — | 0580-boot.js |
| boot | 36440 | 29 | — | 0580-boot.js |
| startupMark | 36474 | 8 | — | 0580-boot.js |
| startEngine | 36482 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
