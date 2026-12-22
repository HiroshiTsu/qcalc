# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,517、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22711 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30517 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29546 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24096 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22455 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5155 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27404 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25523 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34014 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16267 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13381 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21541 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24741 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32263 | 193 | tools | 0480-tools-1.js |
| openWhole | 8857 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18860 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20534 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31255 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19625 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16490 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21333 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29146 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11165 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25832 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32021 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17055 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16012 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15766 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14061 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21007 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11327 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27638 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10599 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26005 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7993 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26133 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29419 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12238 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36145 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5132 | 3 | 2 | commit, commitWork |
| stopping | 5132 | 3 | 2 | commit, commitWork |
| skinTip | 36210 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5132 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11698 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12238 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34834 | 1 | 2 | clearHistImport, importHistory |
| S | 726 | 79 | 1 | openSettings |
| NF | 797 | 45 | 1 | applyNumFmt |
| commaMode | 797 | 35 | 1 | applyNumFmt |
| engineReady | 3142 | 11 | 1 | startEngine |
| ansNos | 1482 | 8 | 1 | setAnsNos |
| PRO | 1032 | 6 | 1 | proChanged |
| keysFolded | 2132 | 6 | 1 | foldKeys |
| dualKeys | 2088 | 5 | 1 | applyDualKeys |
| histTouching | 1614 | 4 | 1 | histTouchEnd |
| rpnKeys | 2041 | 4 | 1 | buildKeypad |
| digitsSeen | 26848 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34347 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1599 | 2 | 1 | showPreview |
| progEl | 2260 | 2 | 1 | progBand |
| previewTimer | 3142 | 2 | 1 | exprChanged |
| busyTimer | 5132 | 2 | 1 | commitWork |
| flashTimer | 5426 | 2 | 1 | flashRecorded |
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
| timeLimit | 1372 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1390 | 14 | — | 0070-history.js |
| histLineCheck | 1430 | 16 | — | 0070-history.js |
| validAnsNo | 1446 | 1 | — | 0070-history.js |
| histNoOf | 1464 | 1 | — | 0070-history.js |
| numberLines | 1467 | 6 | histNo | 0070-history.js |
| ansSkip | 1481 | 1 | — | 0070-history.js |
| setAnsNos | 1490 | 4 | ansNos | 0070-history.js |
| ansOf | 1496 | 13 | — | 0070-history.js |
| ansFollowHistory | 1511 | 12 | — | 0070-history.js |
| ansNowIndex | 1524 | 6 | — | 0070-history.js |
| toAsk | 1545 | 1 | — | 0070-history.js |
| askUses | 1546 | 16 | — | 0070-history.js |
| saveHistoryNow | 1563 | 1 | — | 0070-history.js |
| trimHistory | 1566 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1625 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1631 | 1 | — | 0080-elements-1.js |
| histUser | 1632 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1633 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1659 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1674 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1685 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1707 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1713 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1732 | 1 | — | 0080-elements-1.js |
| pinchApply | 1735 | 9 | — | 0080-elements-1.js |
| freezeLong | 1748 | 9 | — | 0080-elements-1.js |
| thawLong | 1757 | 1 | — | 0080-elements-1.js |
| bindPinch | 1758 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1868 | 1 | — | 0080-elements-1.js |
| makeKey | 1907 | 44 | — | 0080-elements-1.js |
| bindPress | 1954 | 26 | — | 0080-elements-1.js |
| openVarPop | 1983 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1997 | 1 | — | 0080-elements-1.js |
| symPage | 2001 | 23 | — | 0080-elements-1.js |
| symFields | 2025 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2042 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2090 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2113 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2114 | 12 | — | 0080-elements-1.js |
| foldKeys | 2133 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2149 | 35 | — | 0080-elements-1.js |
| setPage | 2184 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2197 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2210 | 9 | — | 0080-elements-1.js |
| progOn | 2230 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2231 | 4 | — | 0080-elements-1.js |
| progType | 2236 | 7 | — | 0080-elements-1.js |
| progInt | 2244 | 5 | — | 0080-elements-1.js |
| progParts | 2249 | 11 | — | 0080-elements-1.js |
| progBand | 2261 | 10 | progEl | 0080-elements-1.js |
| progSave | 2271 | 1 | — | 0080-elements-1.js |
| rpnClean | 2287 | 9 | — | 0080-elements-1.js |
| rpnItem | 2297 | 8 | — | 0080-elements-1.js |
| rpnLine | 2306 | 1 | — | 0080-elements-1.js |
| rpnFill | 2308 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2315 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2322 | 1 | — | 0080-elements-1.js |
| rpnSave | 2324 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2325 | 1 | — | 0080-elements-1.js |
| rpnKey | 2329 | 7 | — | 0080-elements-1.js |
| rpnArg | 2339 | 14 | — | 0080-elements-1.js |
| rpnWork | 2356 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2366 | 1 | — | 0080-elements-1.js |
| rpnTake | 2367 | 15 | — | 0080-elements-1.js |
| rpnOp | 2382 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2407 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2418 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2429 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2435 | 7 | — | 0080-elements-1.js |
| rpnShown | 2446 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2459 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2490 | 6 | — | 0080-elements-1.js |
| progRefresh | 2497 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2502 | 37 | — | 0080-elements-1.js |
| offerUndo | 2548 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2553 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2571 | 8 | — | 0080-elements-1.js |
| tgt | 2583 | 1 | — | 0080-elements-1.js |
| targetChanged | 2584 | 1 | — | 0080-elements-1.js |
| boxSelected | 2586 | 1 | — | 0080-elements-1.js |
| insert | 2587 | 32 | — | 0080-elements-1.js |
| naturalKey | 2624 | 17 | — | 0080-elements-1.js |
| naturalMove | 2643 | 11 | — | 0080-elements-1.js |
| mlOn | 2661 | 1 | — | 0080-elements-1.js |
| mlLoad | 2662 | 10 | — | 0080-elements-1.js |
| mlSetup | 2673 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2702 | 1 | — | 0080-elements-1.js |
| mlFromField | 2705 | 12 | — | 0080-elements-1.js |
| mlChanged | 2718 | 12 | — | 0080-elements-1.js |
| mlWords | 2731 | 5 | — | 0080-elements-1.js |
| mlTeX | 2741 | 15 | — | 0080-elements-1.js |
| mlInsert | 2757 | 11 | — | 0080-elements-1.js |
| mlAction | 2769 | 9 | — | 0080-elements-1.js |
| action | 2778 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2868 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2986 | 14 | — | 0080-elements-1.js |
| autosize | 3000 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3022 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3029 | 15 | — | 0080-elements-1.js |
| revealX | 3044 | 15 | — | 0080-elements-1.js |
| focusExpr | 3059 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3077 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3109 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3125 | 7 | — | 0090-elements-2.js |
| normalizeField | 3132 | 7 | — | 0090-elements-2.js |
| noteField | 3149 | 9 | — | 0090-elements-2.js |
| stepField | 3158 | 13 | — | 0090-elements-2.js |
| syncTyping | 3173 | 1 | — | 0090-elements-2.js |
| exprChanged | 3174 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3195 | 1 | — | 0090-elements-2.js |
| updateMathView | 3199 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3229 | 8 | — | 0090-elements-2.js |
| mathMarks | 3240 | 9 | — | 0090-elements-2.js |
| naturalSource | 3252 | 8 | — | 0090-elements-2.js |
| revealAt | 3260 | 10 | — | 0090-elements-2.js |
| revealIn | 3271 | 5 | — | 0090-elements-2.js |
| inputNotes | 3309 | 88 | — | 0090-elements-2.js |
| withNotes | 3398 | 10 | — | 0090-elements-2.js |
| previewFor | 3410 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3437 | 9 | — | 0090-elements-2.js |
| previewRefs | 3449 | 9 | — | 0090-elements-2.js |
| runPreview | 3458 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3494 | 16 | — | 0090-elements-2.js |
| shownText | 3511 | 6 | — | 0090-elements-2.js |
| displayResult | 3517 | 6 | — | 0090-elements-2.js |
| copyResultText | 3525 | 5 | — | 0090-elements-2.js |
| latexOf | 3533 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3567 | 20 | — | 0090-elements-2.js |
| ungroupText | 3589 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3595 | 4 | — | 0090-elements-2.js |
| resultText | 3599 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3610 | 40 | — | 0090-elements-2.js |
| supText | 3663 | 1 | — | 0090-elements-2.js |
| topApprox | 3665 | 13 | — | 0090-elements-2.js |
| resultLines | 3679 | 7 | — | 0090-elements-2.js |
| hasUnits | 3687 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3693 | 7 | — | 0090-elements-2.js |
| numberNodes | 3703 | 41 | — | 0090-elements-2.js |
| plainInto | 3745 | 14 | — | 0090-elements-2.js |
| groupText | 3765 | 14 | — | 0090-elements-2.js |
| mathWords | 3783 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3847 | 8 | — | 0090-elements-2.js |
| mjLoad | 3861 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3881 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3918 | 7 | — | 0090-elements-2.js |
| showResult | 3925 | 20 | — | 0090-elements-2.js |
| showReply | 3945 | 1 | — | 0090-elements-2.js |
| fitLines | 3948 | 27 | — | 0090-elements-2.js |
| isMathWord | 3978 | 1 | — | 0090-elements-2.js |
| mathResult | 3981 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4122 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4123 | 6 | — | 0090-elements-2.js |
| endsOpen | 4130 | 1 | — | 0090-elements-2.js |
| localMessage | 4131 | 13 | — | 0090-elements-2.js |
| sayable | 4152 | 1 | — | 0090-elements-2.js |
| POLE | 4153 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4154 | 1 | — | 0090-elements-2.js |
| typedCall | 4156 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4167 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4180 | 1 | — | 0100-giac-1.js |
| casKind | 4181 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4200 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4212 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4222 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4232 | 10 | — | 0100-giac-1.js |
| casHint | 4243 | 13 | — | 0100-giac-1.js |
| casLoad | 4259 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4263 | 9 | — | 0100-giac-1.js |
| casFailText | 4274 | 1 | — | 0100-giac-1.js |
| casPlain | 4281 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4282 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4287 | 6 | — | 0100-giac-1.js |
| casSame | 4295 | 5 | — | 0100-giac-1.js |
| casNum | 4316 | 6 | — | 0100-giac-1.js |
| casClose | 4324 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4329 | 1 | — | 0100-giac-1.js |
| listOf | 4330 | 1 | — | 0100-giac-1.js |
| casCheck | 4331 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4439 | 5 | — | 0100-giac-1.js |
| casDefinite | 4449 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4501 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4533 | 23 | — | 0100-giac-1.js |
| topSplit | 4557 | 9 | — | 0100-giac-1.js |
| casAngled | 4572 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4578 | 12 | — | 0100-giac-1.js |
| casTry | 4590 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4725 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4744 | 65 | — | 0100-giac-1.js |
| topArgs | 4810 | 10 | — | 0100-giac-1.js |
| engineForm | 4824 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4825 | 75 | — | 0100-giac-1.js |
| exactAgain | 4911 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4922 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4959 | 15 | — | 0100-giac-1.js |
| quantityName | 4974 | 1 | — | 0100-giac-1.js |
| dimText | 4976 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4988 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4993 | 25 | — | 0100-giac-1.js |
| showPreview | 5026 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5038 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5039 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5040 | 36 | — | 0100-giac-1.js |
| inchHint | 5079 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5090 | 1 | — | 0100-giac-1.js |
| symbolNote | 5093 | 20 | — | 0100-giac-1.js |
| inchNote | 5113 | 11 | — | 0100-giac-1.js |
| cutMessage | 5125 | 6 | — | 0100-giac-1.js |
| commit | 5143 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5155 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5420 | 1 | — | 0100-giac-1.js |
| keptStale | 5421 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5423 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5427 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5434 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5478 | 19 | — | 0100-giac-1.js |
| releaseKept | 5499 | 31 | kept | 0100-giac-1.js |
| keptCut | 5536 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5584 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5608 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5618 | 16 | — | 0100-giac-1.js |
| definitionMade | 5634 | 27 | — | 0100-giac-1.js |
| setInput | 5661 | 8 | — | 0100-giac-1.js |
| hasAns | 5675 | 1 | — | 0110-giac-2.js |
| ansResolved | 5676 | 13 | — | 0110-giac-2.js |
| ansAgain | 5694 | 22 | ansLater | 0110-giac-2.js |
| announce | 5739 | 7 | — | 0110-giac-2.js |
| formBoxes | 5772 | 1 | — | 0110-giac-2.js |
| cfRow | 5774 | 1 | — | 0110-giac-2.js |
| cfCol | 5775 | 1 | — | 0110-giac-2.js |
| cfOp | 5776 | 1 | — | 0110-giac-2.js |
| cfBig | 5777 | 1 | — | 0110-giac-2.js |
| cfT | 5778 | 1 | — | 0110-giac-2.js |
| cfLbl | 5779 | 1 | — | 0110-giac-2.js |
| textWidth | 5879 | 1 | — | 0110-giac-2.js |
| cfTeX | 5881 | 1 | — | 0110-giac-2.js |
| renderTeX | 5882 | 4 | — | 0110-giac-2.js |
| scanBox | 5890 | 11 | — | 0110-giac-2.js |
| boxText | 5902 | 5 | — | 0110-giac-2.js |
| isName | 5907 | 1 | — | 0110-giac-2.js |
| asUnknown | 5910 | 5 | — | 0110-giac-2.js |
| formUnknown | 5918 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5920 | 9 | — | 0110-giac-2.js |
| formVar | 5930 | 5 | — | 0110-giac-2.js |
| formValue | 5935 | 10 | — | 0110-giac-2.js |
| eqNames | 5946 | 4 | — | 0110-giac-2.js |
| countEq | 5950 | 1 | — | 0110-giac-2.js |
| formProblems | 5952 | 36 | — | 0110-giac-2.js |
| formMissing | 5989 | 9 | — | 0110-giac-2.js |
| openForm | 5999 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6122 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6184 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6208 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6258 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6262 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6297 | 7 | — | 0110-giac-2.js |
| showCellPos | 6304 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6309 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6337 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6347 | 1 | — | 0110-giac-2.js |
| buildEquations | 6348 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6382 | 2 | — | 0110-giac-2.js |
| removeEquation | 6384 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6395 | 6 | — | 0110-giac-2.js |
| eqSide | 6402 | 5 | — | 0110-giac-2.js |
| solveExpr | 6407 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6421 | 4 | — | 0110-giac-2.js |
| closeForm | 6425 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6437 | 4 | — | 0110-giac-2.js |
| focusBox | 6444 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6453 | 11 | — | 0110-giac-2.js |
| formEnter | 6467 | 17 | — | 0110-giac-2.js |
| formChanged | 6484 | 67 | — | 0110-giac-2.js |
| revealResult | 6555 | 14 | — | 0110-giac-2.js |
| formInsert | 6570 | 17 | — | 0110-giac-2.js |
| formCalculate | 6587 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6620 | 8 | — | 0110-giac-2.js |
| formRestore | 6628 | 8 | — | 0110-giac-2.js |
| formRemember | 6637 | 19 | — | 0110-giac-2.js |
| keepDraft | 6659 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6664 | 5 | — | 0110-giac-2.js |
| formStep | 6670 | 14 | — | 0110-giac-2.js |
| formClear | 6684 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6695 | 23 | — | 0110-giac-2.js |
| matrixCells | 6719 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6729 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6742 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6759 | 11 | — | 0110-giac-2.js |
| pasteValue | 6772 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6780 | 10 | — | 0110-giac-2.js |
| pastedValues | 6791 | 12 | — | 0110-giac-2.js |
| pasteText | 6805 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6811 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6878 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6887 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6916 | 27 | — | 0110-giac-2.js |
| parseBlock | 6943 | 17 | — | 0110-giac-2.js |
| formPaste | 6960 | 42 | — | 0110-giac-2.js |
| splitTop | 7004 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7015 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7058 | 8 | — | 0110-giac-2.js |
| hasX | 7072 | 1 | — | 0110-giac-2.js |
| hasVar | 7073 | 1 | — | 0110-giac-2.js |
| r6 | 7074 | 1 | — | 0110-giac-2.js |
| eqVars | 7075 | 4 | — | 0110-giac-2.js |
| formGraphable | 7079 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7099 | 11 | — | 0110-giac-2.js |
| around | 7110 | 1 | — | 0110-giac-2.js |
| pairText | 7111 | 1 | — | 0110-giac-2.js |
| formGraph | 7112 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7196 | 11 | — | 0120-giac-3.js |
| plotSystem | 7208 | 15 | — | 0120-giac-3.js |
| matrixRows | 7234 | 15 | — | 0120-giac-3.js |
| graphRoute | 7249 | 32 | — | 0120-giac-3.js |
| graphOf | 7281 | 23 | — | 0120-giac-3.js |
| graphLabel | 7305 | 2 | — | 0120-giac-3.js |
| plottable | 7312 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7321 | 1 | — | 0120-giac-3.js |
| beforeClose | 7323 | 4 | — | 0120-giac-3.js |
| selectBox | 7329 | 17 | — | 0120-giac-3.js |
| firstPart | 7348 | 5 | — | 0120-giac-3.js |
| referenceParts | 7366 | 1 | — | 0120-giac-3.js |
| referenceText | 7367 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7368 | 1 | — | 0120-giac-3.js |
| lineRefs | 7370 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7371 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7393 | 16 | — | 0120-giac-3.js |
| rowValue | 7439 | 7 | — | 0120-giac-3.js |
| insertText | 7449 | 7 | — | 0120-giac-3.js |
| wrapValue | 7456 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7470 | 7 | — | 0120-giac-3.js |
| roundHowText | 7478 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7484 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7509 | 4 | — | 0120-giac-3.js |
| halfUlp | 7514 | 5 | — | 0120-giac-3.js |
| keptValue | 7526 | 7 | — | 0120-giac-3.js |
| applyUnc | 7535 | 10 | — | 0120-giac-3.js |
| settlePM | 7549 | 1 | — | 0120-giac-3.js |
| settleUnc | 7554 | 21 | — | 0120-giac-3.js |
| pmRight | 7593 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7594 | 1 | — | 0120-giac-3.js |
| lossKind | 7595 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7610 | 1 | — | 0120-giac-3.js |
| lossFound | 7613 | 17 | — | 0120-giac-3.js |
| settleLoss | 7632 | 31 | — | 0120-giac-3.js |
| lossPreview | 7665 | 6 | — | 0120-giac-3.js |
| decParts | 7673 | 6 | — | 0120-giac-3.js |
| sigDigits | 7680 | 1 | — | 0120-giac-3.js |
| roundSig | 7682 | 12 | — | 0120-giac-3.js |
| decAgree | 7695 | 7 | — | 0120-giac-3.js |
| curPrecision | 7703 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7707 | 1 | — | 0120-giac-3.js |
| ansBack | 7723 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7741 | 1 | — | 0120-giac-3.js |
| bigGet | 7747 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7750 | 1 | — | 0120-giac-3.js |
| bigTried | 7751 | 1 | — | 0120-giac-3.js |
| hpGet | 7752 | 1 | — | 0120-giac-3.js |
| selUnc | 7756 | 5 | — | 0120-giac-3.js |
| lineUsable | 7762 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7764 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7768 | 5 | — | 0120-giac-3.js |
| refApprox | 7774 | 12 | — | 0120-giac-3.js |
| refineRefs | 7790 | 31 | — | 0120-giac-3.js |
| askExact | 7825 | 5 | — | 0120-giac-3.js |
| knowSure | 7832 | 17 | — | 0120-giac-3.js |
| sureRefs | 7850 | 1 | — | 0120-giac-3.js |
| lineAgain | 7856 | 1 | — | 0120-giac-3.js |
| bigExact | 7857 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7899 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7911 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7917 | 4 | — | 0120-giac-3.js |
| insertResult | 7922 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7960 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7969 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7971 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7977 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7978 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7986 | 1 | — | 0120-giac-3.js |
| renderHistory | 7994 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8033 | 4 | — | 0120-giac-3.js |
| drawOlder | 8037 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8052 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8056 | 12 | — | 0120-giac-3.js |
| historyItem | 8069 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8132 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8158 | 16 | — | 0120-giac-3.js |
| oneItems | 8180 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8181 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8182 | 11 | — | 0120-giac-3.js |
| oneLines | 8193 | 14 | — | 0120-giac-3.js |
| edgeFade | 8209 | 6 | — | 0120-giac-3.js |
| fadeSel | 8219 | 1 | — | 0120-giac-3.js |
| fadesIn | 8220 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8233 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8242 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8268 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8319 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8320 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8328 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8362 | 92 | — | 0120-giac-3.js |
| functionOfX | 8457 | 8 | — | 0120-giac-3.js |
| outerParens | 8466 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8485 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8544 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8554 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8564 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8577 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8581 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8593 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8606 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8609 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8629 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8635 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8636 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8643 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8672 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8673 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8677 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8697 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8810 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8857 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9046 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9111 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9143 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9163 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10275 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10287 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10310 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10313 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10317 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10334 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10339 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10351 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10362 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10424 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10463 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10583 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10625 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10632 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10633 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10646 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10647 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10648 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10654 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10680 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10688 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10754 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10796 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10805 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10814 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10823 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10833 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10847 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10863 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10868 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10880 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10881 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10882 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10884 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10887 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10894 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10906 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10907 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10909 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10918 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10921 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10932 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10933 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10950 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10966 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10981 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10995 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10996 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10998 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11045 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11063 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11071 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11092 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11093 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11104 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11117 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11151 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11165 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11319 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11328 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11346 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11355 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11376 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11382 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11403 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11409 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11419 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11434 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11466 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11471 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11510 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11539 | 17 | — | 0150-a-line-of-the.js |
| panel | 11558 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11603 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11670 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11678 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11699 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11704 | 14 | — | 0160-examples.js |
| runStarter | 11718 | 6 | nextOpts | 0160-examples.js |
| useExample | 11868 | 5 | — | 0160-examples.js |
| openExamples | 11873 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11907 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11942 | 7 | — | 0170-catalogs.js |
| catName | 11986 | 1 | — | 0170-catalogs.js |
| openCatalog | 12105 | 73 | — | 0170-catalogs.js |
| catalogRow | 12178 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12211 | 11 | — | 0170-catalogs.js |
| useItem | 12222 | 5 | — | 0170-catalogs.js |
| unitText | 12264 | 5 | — | 0170-catalogs.js |
| loadSugData | 12269 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12276 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12304 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12320 | 15 | — | 0170-catalogs.js |
| unitsIn | 12337 | 14 | — | 0170-catalogs.js |
| unitNote | 12351 | 1 | — | 0170-catalogs.js |
| conversionChips | 12353 | 13 | — | 0170-catalogs.js |
| nameChips | 12368 | 40 | — | 0170-catalogs.js |
| unitCategory | 12409 | 4 | — | 0170-catalogs.js |
| showSuggest | 12413 | 11 | — | 0170-catalogs.js |
| applySuggest | 12425 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12446 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12488 | 62 | — | 0170-catalogs.js |
| argContext | 12555 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12573 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12609 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12637 | 1 | — | 0180-plot.js |
| topParts | 12639 | 12 | — | 0180-plot.js |
| topEquals | 12652 | 9 | — | 0180-plot.js |
| lineItems | 12664 | 28 | — | 0180-plot.js |
| equal2dKey | 12696 | 1 | — | 0180-plot.js |
| equal2dFor | 12697 | 9 | — | 0180-plot.js |
| plotItems | 12706 | 7 | — | 0180-plot.js |
| itemDefines | 12716 | 1 | — | 0180-plot.js |
| boxKind | 12730 | 1 | — | 0180-plot.js |
| tRange | 12732 | 1 | — | 0180-plot.js |
| sampleCurve | 12734 | 27 | — | 0180-plot.js |
| marchCells | 12763 | 48 | — | 0180-plot.js |
| gridAxis | 12811 | 1 | — | 0180-plot.js |
| computeImplicit | 12813 | 50 | — | 0180-plot.js |
| implicitWindow | 12864 | 8 | — | 0180-plot.js |
| shownExpr | 12875 | 1 | — | 0180-plot.js |
| setItems | 12876 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12917 | 1 | — | 0190-sliders.js |
| sliderLetters | 12919 | 13 | — | 0190-sliders.js |
| withSliders | 12933 | 4 | — | 0190-sliders.js |
| sliderOf | 12940 | 9 | — | 0190-sliders.js |
| sliderSet | 12949 | 5 | — | 0190-sliders.js |
| sliderValues | 12954 | 5 | — | 0190-sliders.js |
| sliderShown | 12959 | 1 | — | 0190-sliders.js |
| sliderBox | 12962 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13088 | 22 | — | 0190-sliders.js |
| sliderGif | 13112 | 39 | — | 0190-sliders.js |
| frameWithBand | 13152 | 12 | — | 0190-sliders.js |
| closedCurve | 13166 | 6 | — | 0190-sliders.js |
| selfCrossings | 13178 | 35 | — | 0190-sliders.js |
| crossesItself | 13213 | 38 | — | 0190-sliders.js |
| overlapShare | 13254 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13290 | 1 | — | 0190-sliders.js |
| curveValue | 13291 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13307 | 23 | — | 0190-sliders.js |
| computeCurves | 13330 | 12 | — | 0190-sliders.js |
| curvesBox | 13343 | 8 | — | 0190-sliders.js |
| drawCurves | 13351 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13371 | 10 | — | 0190-sliders.js |
| openPlot | 13381 | 200 | — | 0190-sliders.js |
| openPlotWith | 13589 | 30 | — | 0190-sliders.js |
| askEngine | 13625 | 4 | — | 0190-sliders.js |
| numValue | 13633 | 4 | — | 0190-sliders.js |
| exactText | 13638 | 4 | — | 0190-sliders.js |
| applyPending | 13643 | 45 | — | 0190-sliders.js |
| compute | 13688 | 92 | — | 0190-sliders.js |
| autoView | 13780 | 50 | — | 0190-sliders.js |
| ctlRoom | 13831 | 4 | — | 0190-sliders.js |
| withoutRoom | 13836 | 5 | — | 0190-sliders.js |
| gifRoom | 13842 | 5 | — | 0190-sliders.js |
| niceStep | 13847 | 6 | — | 0190-sliders.js |
| engineNum | 13854 | 3 | — | 0190-sliders.js |
| fmt | 13858 | 7 | — | 0190-sliders.js |
| gridValues | 13867 | 8 | — | 0190-sliders.js |
| viewOk | 13876 | 4 | — | 0190-sliders.js |
| draw | 13880 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13991 | 27 | — | 0190-sliders.js |
| shortValue | 14020 | 10 | — | 0190-sliders.js |
| zoom | 14030 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14061 | 134 | — | 0190-sliders.js |
| showPoint | 14195 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14221 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14270 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14271 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14276 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14292 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14296 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14297 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14312 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14341 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14351 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14372 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14429 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14431 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14440 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14451 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14462 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14473 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14498 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14513 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14534 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14548 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14567 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14585 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14587 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14600 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14629 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14634 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14657 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14676 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14699 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14705 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14713 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14732 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14763 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14775 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14788 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14790 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14795 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14801 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14802 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14804 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14805 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14812 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14830 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14857 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14925 | 56 | — | 0230-area.js |
| syncAreaBox | 14982 | 8 | — | 0230-area.js |
| setAreaOpen | 14992 | 11 | — | 0230-area.js |
| revToggled | 15005 | 11 | — | 0230-area.js |
| revFailed | 15024 | 6 | — | 0230-area.js |
| revLit | 15030 | 1 | — | 0230-area.js |
| revTo3d | 15031 | 25 | — | 0230-area.js |
| revHint | 15058 | 13 | — | 0230-area.js |
| revReady | 15073 | 7 | — | 0230-area.js |
| buildShapes | 15084 | 27 | — | 0230-area.js |
| buildShapes2d | 15111 | 1 | — | 0230-area.js |
| drawShape2d | 15114 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15125 | 19 | — | 0230-area.js |
| areaG | 15144 | 1 | — | 0230-area.js |
| areaTyped | 15148 | 1 | — | 0230-area.js |
| areaPairChanged | 15149 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15216 | 16 | — | 0230-area.js |
| findCrossings | 15236 | 34 | — | 0230-area.js |
| crossingsOver | 15273 | 12 | — | 0230-area.js |
| niceNumber | 15287 | 14 | — | 0230-area.js |
| short | 15301 | 1 | — | 0230-area.js |
| numberPart | 15303 | 4 | — | 0230-area.js |
| splitRoots | 15308 | 8 | — | 0230-area.js |
| computeArea | 15319 | 10 | — | 0230-area.js |
| areaKey | 15330 | 4 | — | 0230-area.js |
| showAreaMode | 15334 | 7 | — | 0230-area.js |
| setAreaMode | 15341 | 11 | — | 0230-area.js |
| revealArea | 15353 | 9 | — | 0230-area.js |
| computeAreaOnly | 15363 | 75 | — | 0230-area.js |
| seriesY | 15440 | 11 | — | 0230-area.js |
| drawArea | 15451 | 88 | — | 0230-area.js |
| fmtK | 15540 | 5 | — | 0230-area.js |
| revState | 15546 | 4 | — | 0230-area.js |
| revUndoable | 15550 | 12 | — | 0230-area.js |
| revRestore | 15562 | 7 | — | 0230-area.js |
| revOpen | 15570 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15589 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15590 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15592 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15597 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15609 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15612 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15626 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15660 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15667 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15675 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15695 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15705 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15709 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15764 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15766 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15904 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15931 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16012 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16156 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16188 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16201 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16217 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16218 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16220 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16232 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16245 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16252 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16256 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16267 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16473 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16490 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16656 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16674 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16677 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16701 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16721 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16728 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16753 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16766 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16832 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16946 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16981 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16994 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17024 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17046 | 1 | — | 0260-volume.js |
| shapeTo3d | 17048 | 7 | — | 0260-volume.js |
| buildVolume3d | 17055 | 143 | — | 0260-volume.js |
| volumeAuto | 17200 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17212 | 6 | — | 0260-volume.js |
| drawSphere | 17220 | 25 | — | 0260-volume.js |
| clearVolume | 17246 | 8 | — | 0260-volume.js |
| setVolumeShade | 17256 | 15 | — | 0260-volume.js |
| solidNow | 17279 | 7 | — | 0260-volume.js |
| showSolidValues | 17286 | 17 | — | 0260-volume.js |
| solidRefresh | 17304 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17309 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17316 | 30 | — | 0260-volume.js |
| volumeSetup | 17347 | 10 | — | 0260-volume.js |
| realRegion | 17367 | 10 | — | 0260-volume.js |
| findRealRegion | 17377 | 58 | — | 0260-volume.js |
| signChanges | 17436 | 9 | — | 0260-volume.js |
| polar | 17445 | 1 | — | 0260-volume.js |
| regionExpr | 17448 | 6 | — | 0260-volume.js |
| regionNumeric | 17456 | 10 | — | 0260-volume.js |
| regionDigits | 17467 | 1 | — | 0260-volume.js |
| regionExact | 17473 | 1 | — | 0260-volume.js |
| regionIntegral | 17476 | 9 | — | 0260-volume.js |
| aboutValue | 17486 | 1 | — | 0260-volume.js |
| computeVolume | 17489 | 32 | — | 0260-volume.js |
| encOffer | 17524 | 9 | — | 0260-volume.js |
| computeSurface | 17535 | 64 | — | 0260-volume.js |
| encD | 17622 | 1 | — | 0260-volume.js |
| encGrid | 17624 | 5 | — | 0260-volume.js |
| encParts | 17630 | 22 | — | 0260-volume.js |
| encEdge | 17654 | 14 | — | 0260-volume.js |
| nearSimples | 17669 | 12 | — | 0260-volume.js |
| nearSimple | 17681 | 1 | — | 0260-volume.js |
| shiftSq | 17683 | 1 | — | 0260-volume.js |
| encValues | 17685 | 1 | — | 0260-volume.js |
| encRound | 17687 | 39 | — | 0260-volume.js |
| encRect | 17728 | 33 | — | 0260-volume.js |
| encSum | 17763 | 28 | — | 0260-volume.js |
| encNumeric | 17793 | 6 | — | 0260-volume.js |
| encText | 17800 | 12 | — | 0260-volume.js |
| encExpr | 17814 | 13 | — | 0260-volume.js |
| encIntegral | 17829 | 20 | — | 0260-volume.js |
| encRegion | 17852 | 34 | — | 0260-volume.js |
| computeEnclosed | 17887 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17977 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17978 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17991 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18003 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18024 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18026 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18125 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18197 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18214 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18214 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18216 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18223 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18238 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18246 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18252 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18286 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18296 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18308 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18392 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18398 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18407 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18480 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18482 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18491 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18516 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18547 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18613 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18633 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18646 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18657 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18658 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18664 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18714 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18715 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18721 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18745 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18754 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18785 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18792 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18795 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18802 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18820 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18824 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18847 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18854 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18859 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18860 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19043 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19056 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19106 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19114 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19130 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19164 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19182 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19183 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19190 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19196 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19208 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19213 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19228 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19247 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19268 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19318 | 10 | — | 0290-3d-plot-1.js |
| labText | 19329 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19332 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19333 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19344 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19359 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19364 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19383 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19398 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19427 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19429 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19431 | 1 | — | 0290-3d-plot-1.js |
| digits | 19433 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19443 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19447 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19454 | 29 | — | 0290-3d-plot-1.js |
| digText | 19484 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19493 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19495 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19497 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19501 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19513 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19593 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19602 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19618 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19625 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19794 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19821 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19850 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19871 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19883 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19896 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19909 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19969 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19972 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20001 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20079 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20110 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20152 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20198 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20205 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20211 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20220 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20225 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20231 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20232 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20233 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20237 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20238 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20239 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20247 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20299 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20323 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20380 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20410 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20441 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20465 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20472 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20527 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20534 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20745 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20764 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20807 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20810 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20811 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20813 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20817 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20823 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20938 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20987 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21007 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21142 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21155 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21212 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21333 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21498 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21541 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21741 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21762 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21764 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21775 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21794 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21825 | 1 | — | 0310-3d-plot-3.js |
| pp | 21827 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21830 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21837 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21847 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21854 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21892 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21932 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21940 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21947 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21977 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21979 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21986 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22003 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22017 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22092 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22207 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22277 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22306 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22359 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22384 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22443 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22455 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22707 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22711 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23494 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23507 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23528 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23559 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23779 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23780 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23782 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23791 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23792 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23797 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23798 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23804 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23816 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23862 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23876 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23896 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23919 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23943 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23964 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23979 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23999 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24024 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24034 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24057 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24070 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24096 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24626 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24632 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24634 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24653 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24711 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24715 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24721 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24729 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24741 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24943 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24946 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24949 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24950 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24951 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24977 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24984 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24996 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25005 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25025 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25048 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25054 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25058 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25077 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25115 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25159 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25193 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25195 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25196 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25202 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25204 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25216 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25229 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25241 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25252 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25271 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25284 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25306 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25313 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25325 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25330 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25375 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25403 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25418 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25455 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25523 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25736 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25761 | 14 | — | 0380-user-definitions.js |
| noteNames | 25776 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25792 | 26 | — | 0380-user-definitions.js |
| renameDef | 25822 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25831 | 1 | — | 0380-user-definitions.js |
| openDefs | 25832 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25979 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25987 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26006 | 9 | — | 0390-exchange-rates.js |
| openRates | 26015 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26049 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26059 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26060 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26069 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26080 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26090 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26134 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26155 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26167 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26180 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26193 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26194 | 28 | — | 0400-history-search-selection.js |
| selKey | 26227 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26228 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26252 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26277 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26285 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26313 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26321 | 12 | — | 0400-history-search-selection.js |
| selMore | 26333 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26406 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26411 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26423 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26424 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26440 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26449 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26474 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26499 | 12 | — | 0410-memory-keys.js |
| showMemory | 26511 | 6 | — | 0410-memory-keys.js |
| memOp | 26523 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26540 | 3 | — | 0410-memory-keys.js |
| memAdd | 26543 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26593 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26610 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26620 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26626 | 5 | — | 0420-what-is-new.js |
| closeNews | 26633 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26634 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26679 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26702 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26703 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26706 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26717 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26719 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26748 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26758 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26763 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26772 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26822 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26824 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26840 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26849 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26858 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26876 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26898 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26916 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26925 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26942 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26945 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26951 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26960 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26970 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26981 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27005 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27026 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27027 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27041 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27053 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27068 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27172 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27179 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27207 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27213 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27222 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27229 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27238 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27243 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27248 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27249 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27250 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27259 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27264 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27275 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27282 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27306 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27309 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27326 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27357 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27364 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27367 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27370 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27374 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27385 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27404 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27623 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27641 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27643 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27651 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27654 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27663 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27670 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27677 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27705 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27706 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27710 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27722 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27736 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27798 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27831 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27920 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27933 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27966 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28029 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28031 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28067 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28079 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28079 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28080 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28084 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28100 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28113 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28127 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28188 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28198 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28208 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28311 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28386 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28436 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28509 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28549 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28554 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28560 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28618 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28625 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28627 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28649 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28655 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28701 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28716 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28720 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28726 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28732 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28778 | 1 | — | 0450-conversion.js |
| fuelFrom | 28779 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28782 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28801 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28803 | 5 | — | 0460-statistics-1.js |
| statNum | 28809 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28824 | 5 | — | 0460-statistics-1.js |
| statVal | 28833 | 4 | — | 0460-statistics-1.js |
| statPlain | 28845 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28856 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28868 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28880 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28893 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28900 | 4 | — | 0460-statistics-1.js |
| statMedian | 28910 | 1 | — | 0460-statistics-1.js |
| statSum | 28914 | 5 | — | 0460-statistics-1.js |
| statOne | 28920 | 17 | — | 0460-statistics-1.js |
| allSame | 28940 | 1 | — | 0460-statistics-1.js |
| statLine | 28943 | 17 | — | 0460-statistics-1.js |
| statR2 | 28962 | 10 | — | 0460-statistics-1.js |
| statModels | 28973 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29092 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29102 | 14 | — | 0460-statistics-1.js |
| slipKey | 29144 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29146 | 155 | — | 0460-statistics-1.js |
| importDecode | 29316 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29333 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29354 | 7 | — | 0460-statistics-1.js |
| importParse | 29362 | 33 | — | 0460-statistics-1.js |
| importFailText | 29395 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29406 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29421 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29496 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29520 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29526 | 2 | — | 0460-statistics-1.js |
| noteWord | 29530 | 1 | — | 0460-statistics-1.js |
| noteUses | 29532 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29546 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30222 | 9 | — | 0460-statistics-1.js |
| DISTS | 30232 | 7 | — | 0460-statistics-1.js |
| distCheck | 30241 | 7 | — | 0460-statistics-1.js |
| distPdf | 30249 | 14 | — | 0460-statistics-1.js |
| distMoments | 30284 | 7 | — | 0470-statistics-2.js |
| distRange | 30291 | 8 | — | 0470-statistics-2.js |
| distExpr | 30305 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30322 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30365 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30393 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30409 | 8 | — | 0470-statistics-2.js |
| tickNum | 30417 | 1 | — | 0470-statistics-2.js |
| binStep | 30421 | 10 | — | 0470-statistics-2.js |
| statPoly | 30432 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30453 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30455 | 1 | — | 0470-statistics-2.js |
| statsNow | 30461 | 1 | — | 0470-statistics-2.js |
| statsWith | 30468 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30480 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30503 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30517 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31255 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31632 | 1 | — | 0480-tools-1.js |
| toolMatches | 31633 | 6 | — | 0480-tools-1.js |
| toolTexts | 31644 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31657 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31666 | 4 | — | 0480-tools-1.js |
| toolMoment | 31675 | 1 | — | 0480-tools-1.js |
| toolCopy | 31676 | 1 | — | 0480-tools-1.js |
| toolKeep | 31677 | 1 | — | 0480-tools-1.js |
| toolMemo | 31679 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31680 | 1 | — | 0480-tools-1.js |
| itApi | 31681 | 8 | — | 0480-tools-1.js |
| loadCAD | 31690 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31696 | 4 | — | 0480-tools-1.js |
| cadApi | 31700 | 12 | — | 0480-tools-1.js |
| openCAD | 31712 | 4 | — | 0480-tools-1.js |
| pickCad | 31718 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31743 | 8 | — | 0480-tools-1.js |
| cadArrived | 31751 | 26 | — | 0480-tools-1.js |
| loadAR | 31778 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31781 | 4 | — | 0480-tools-1.js |
| arApi | 31787 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31794 | 3 | — | 0480-tools-1.js |
| loadTech | 31800 | 4 | — | 0480-tools-1.js |
| jsonOf | 31804 | 1 | — | 0480-tools-1.js |
| techApi | 31805 | 23 | — | 0480-tools-1.js |
| openTech | 31828 | 3 | — | 0480-tools-1.js |
| addToolLine | 31833 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31847 | 1 | — | 0480-tools-1.js |
| itKindOf | 31852 | 15 | — | 0480-tools-1.js |
| itWork | 31867 | 4 | — | 0480-tools-1.js |
| itPreview | 31872 | 8 | — | 0480-tools-1.js |
| itCommit | 31881 | 8 | — | 0480-tools-1.js |
| updateItBand | 31892 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31908 | 3 | — | 0480-tools-1.js |
| useTool | 31911 | 11 | — | 0480-tools-1.js |
| toolRow | 31922 | 5 | — | 0480-tools-1.js |
| openTools | 31927 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31993 | 2 | — | 0480-tools-1.js |
| PV | 31996 | 23 | — | 0480-tools-1.js |
| PHYS | 32021 | 144 | — | 0480-tools-1.js |
| sigDigits | 32166 | 8 | — | 0480-tools-1.js |
| sigRound | 32176 | 13 | — | 0480-tools-1.js |
| unitShow | 32190 | 1 | — | 0480-tools-1.js |
| supNum | 32191 | 1 | — | 0480-tools-1.js |
| unitDim | 32194 | 8 | — | 0480-tools-1.js |
| physValue | 32204 | 11 | — | 0480-tools-1.js |
| physParse | 32216 | 6 | — | 0480-tools-1.js |
| physSolve | 32223 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32263 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32464 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32465 | 1 | — | 0480-tools-1.js |
| prRng | 32468 | 5 | — | 0480-tools-1.js |
| prGcd | 32473 | 1 | — | 0480-tools-1.js |
| prQ | 32474 | 1 | — | 0480-tools-1.js |
| prQtext | 32475 | 1 | — | 0480-tools-1.js |
| prPoly | 32478 | 9 | — | 0480-tools-1.js |
| prMake | 32488 | 75 | — | 0480-tools-1.js |
| prSteps | 32564 | 1 | — | 0480-tools-1.js |
| prAsk | 32565 | 6 | — | 0480-tools-1.js |
| prAnswer | 32572 | 8 | — | 0480-tools-1.js |
| prParts | 32581 | 7 | — | 0480-tools-1.js |
| prJudge | 32589 | 23 | — | 0480-tools-1.js |
| prHint | 32613 | 11 | — | 0480-tools-1.js |
| prRedo | 32624 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32625 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32626 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32630 | 2 | — | 0480-tools-1.js |
| prIsIT | 32632 | 1 | — | 0480-tools-1.js |
| prSub | 32633 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32634 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32635 | 76 | — | 0480-tools-1.js |
| prAskIT | 32711 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32737 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32749 | 18 | — | 0480-tools-1.js |
| prHintIT | 32768 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32796 | 32 | — | 0480-tools-1.js |
| itGoName | 32944 | 6 | — | 0490-tools-2.js |
| itGo | 32950 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32955 | 23 | — | 0490-tools-2.js |
| openITIndex | 32978 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32992 | 13 | — | 0490-tools-2.js |
| prPrint | 33005 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33015 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33125 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33209 | 1 | — | 0490-tools-2.js |
| cardOf | 33218 | 1 | — | 0490-tools-2.js |
| levelName | 33219 | 1 | — | 0490-tools-2.js |
| openLearn | 33220 | 30 | — | 0490-tools-2.js |
| cardGraph | 33251 | 34 | — | 0490-tools-2.js |
| cardExample | 33289 | 18 | — | 0490-tools-2.js |
| cardSection | 33307 | 1 | — | 0490-tools-2.js |
| symLearned | 33324 | 1 | — | 0490-tools-2.js |
| symDictInto | 33325 | 26 | — | 0490-tools-2.js |
| symExample | 33355 | 7 | — | 0490-tools-2.js |
| symSlider | 33363 | 25 | — | 0490-tools-2.js |
| openSymCard | 33389 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33416 | 33 | — | 0490-tools-2.js |
| openCard | 33450 | 34 | — | 0490-tools-2.js |
| autoArgs | 33485 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33495 | 27 | — | 0490-tools-2.js |
| keyWhere | 33526 | 8 | — | 0490-tools-2.js |
| howShown | 33534 | 1 | — | 0490-tools-2.js |
| howGo | 33535 | 1 | — | 0490-tools-2.js |
| howRow | 33536 | 9 | — | 0490-tools-2.js |
| cardForLine | 33546 | 24 | — | 0490-tools-2.js |
| cardKeys | 33571 | 1 | — | 0490-tools-2.js |
| cardHow | 33576 | 7 | — | 0490-tools-2.js |
| lsE | 33584 | 1 | — | 0490-tools-2.js |
| lsS | 33585 | 1 | — | 0490-tools-2.js |
| lessonFill | 33596 | 10 | — | 0490-tools-2.js |
| prHow | 33607 | 1 | — | 0490-tools-2.js |
| unitSheet | 33610 | 10 | — | 0490-tools-2.js |
| newestLine | 33623 | 1 | — | 0490-tools-2.js |
| openToolId | 33624 | 1 | — | 0490-tools-2.js |
| open3dTry | 33625 | 7 | — | 0490-tools-2.js |
| needLine | 33632 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33633 | 36 | — | 0490-tools-2.js |
| openAppCard | 33669 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33688 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33693 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33701 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33713 | 8 | — | 0500-lists.js |
| openLists | 33721 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33731 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33797 | 2 | — | 0510-result-actions.js |
| copyActs | 33799 | 1 | — | 0510-result-actions.js |
| valueSheet | 33800 | 6 | — | 0510-result-actions.js |
| resultSheet | 33814 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33827 | 7 | — | 0510-result-actions.js |
| keepResult | 33841 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34014 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34219 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34256 | 10 | — | 0520-settings.js |
| fitBar | 34272 | 8 | — | 0520-settings.js |
| fitEntry | 34290 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34306 | 10 | — | 0520-settings.js |
| precisionSheet | 34317 | 14 | — | 0520-settings.js |
| cycle | 34331 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34357 | 5 | — | 0530-about.js |
| shareApp | 34363 | 6 | — | 0530-about.js |
| sendFeedback | 34371 | 9 | — | 0530-about.js |
| openAbout | 34380 | 51 | — | 0530-about.js |
| loadLicenses | 34432 | 10 | — | 0530-about.js |
| openLicenses | 34442 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34472 | 1 | — | 0540-pro.js |
| proPrompt | 34478 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34515 | 5 | — | 0540-pro.js |
| openTerms | 34523 | 1 | — | 0540-pro.js |
| cautionLine | 34529 | 4 | — | 0540-pro.js |
| joinSentences | 34534 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34539 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34551 | 1 | — | 0540-pro.js |
| PRO_LINE | 34553 | 24 | — | 0540-pro.js |
| PRO_INFO | 34578 | 32 | — | 0540-pro.js |
| proFeatures | 34614 | 7 | — | 0540-pro.js |
| proIco | 34644 | 6 | — | 0540-pro.js |
| freeFeatures | 34651 | 6 | — | 0540-pro.js |
| openPro | 34657 | 7 | — | 0540-pro.js |
| proStrip | 34668 | 18 | — | 0540-pro.js |
| fillPro | 34686 | 78 | — | 0540-pro.js |
| buyPro | 34764 | 4 | — | 0540-pro.js |
| restorePro | 34768 | 5 | — | 0540-pro.js |
| proChanged | 34774 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34790 | 30 | — | 0550-export.js |
| plainNumber | 34825 | 4 | — | 0550-export.js |
| clearHistImport | 34837 | 4 | histImport | 0550-export.js |
| importHistory | 34841 | 6 | histImport | 0550-export.js |
| csvContext | 34862 | 6 | — | 0550-export.js |
| readContext | 34868 | 13 | — | 0550-export.js |
| mapSnapshot | 34881 | 1 | — | 0550-export.js |
| fitFormOk | 34886 | 1 | — | 0550-export.js |
| histArith | 34892 | 28 | — | 0550-export.js |
| histValueOk | 34920 | 1 | — | 0550-export.js |
| histDec | 34928 | 1 | — | 0550-export.js |
| histKindCell | 34936 | 1 | — | 0550-export.js |
| histValueCell | 34943 | 1 | — | 0550-export.js |
| histSolFits | 34946 | 9 | — | 0550-export.js |
| histValueFits | 34958 | 21 | — | 0550-export.js |
| histToolFromFile | 34983 | 15 | — | 0550-export.js |
| histKeyExpr | 34999 | 1 | — | 0550-export.js |
| histFromComma | 35001 | 7 | — | 0550-export.js |
| histFromFile | 35012 | 6 | — | 0550-export.js |
| histExprFromFile | 35021 | 4 | — | 0550-export.js |
| histMinute | 35027 | 1 | — | 0550-export.js |
| histFileSame | 35040 | 23 | — | 0550-export.js |
| histAnswerKey | 35066 | 6 | — | 0550-export.js |
| histSameLine | 35075 | 2 | — | 0550-export.js |
| renumberRead | 35081 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35096 | 6 | — | 0550-export.js |
| parseHistoryFile | 35103 | 91 | — | 0550-export.js |
| histCsvKey | 35219 | 1 | — | 0550-export.js |
| readHistoryFile | 35228 | 85 | histPinned | 0550-export.js |
| historyFileText | 35317 | 1 | — | 0550-export.js |
| exportHistory | 35320 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35351 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35356 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35364 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35374 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35380 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35389 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35407 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35437 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35460 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35467 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35502 | 7 | — | 0570-back-pause.js |
| resetKeys | 35513 | 5 | — | 0570-back-pause.js |
| resetSheet | 35518 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35543 | 12 | — | 0570-back-pause.js |
| undoReady | 35557 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35561 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35563 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35566 | 7 | — | 0570-back-pause.js |
| resetAll | 35573 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35603 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35612 | 23 | — | 0570-back-pause.js |
| defsOf | 35635 | 1 | — | 0570-back-pause.js |
| namesGone | 35637 | 10 | — | 0570-back-pause.js |
| putBackLater | 35650 | 7 | — | 0570-back-pause.js |
| lostSheet | 35659 | 10 | — | 0570-back-pause.js |
| resetUndo | 35669 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35730 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35739 | 4 | — | 0570-back-pause.js |
| plainObj | 35743 | 1 | — | 0570-back-pause.js |
| keptInner | 35745 | 1 | — | 0570-back-pause.js |
| nameOk | 35747 | 1 | — | 0570-back-pause.js |
| textOk | 35748 | 1 | — | 0570-back-pause.js |
| defVarOk | 35749 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35750 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35753 | 2 | — | 0570-back-pause.js |
| backupValue | 35756 | 56 | — | 0570-back-pause.js |
| backupCheck | 35815 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35864 | 4 | — | 0570-back-pause.js |
| utf8Size | 35889 | 10 | — | 0570-back-pause.js |
| megabytes | 35899 | 1 | — | 0570-back-pause.js |
| groupedInt | 35900 | 1 | — | 0570-back-pause.js |
| backupOver | 35902 | 35 | — | 0570-back-pause.js |
| backupData | 35938 | 24 | — | 0570-back-pause.js |
| backupExport | 35962 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35999 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36013 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36031 | 13 | — | 0570-back-pause.js |
| backupArrived | 36045 | 7 | — | 0570-back-pause.js |
| backupSheet | 36053 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36083 | 1 | — | 0570-back-pause.js |
| defineEach | 36085 | 12 | — | 0570-back-pause.js |
| backupApply | 36097 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36146 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36147 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36180 | 3 | — | 0580-boot.js |
| activeSkin | 36183 | 1 | — | 0580-boot.js |
| skinFace | 36185 | 6 | — | 0580-boot.js |
| openSettingAt | 36192 | 8 | — | 0580-boot.js |
| openThemes | 36201 | 5 | — | 0580-boot.js |
| closeSkinTip | 36211 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36212 | 21 | skinTip | 0580-boot.js |
| tellBars | 36236 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36246 | 7 | — | 0580-boot.js |
| addKeyHint | 36254 | 4 | — | 0580-boot.js |
| syncKeyHints | 36258 | 6 | — | 0580-boot.js |
| fitKeyHints | 36266 | 13 | — | 0580-boot.js |
| applyTheme | 36280 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36311 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36335 | 20 | — | 0580-boot.js |
| chooseLanguage | 36358 | 5 | — | 0580-boot.js |
| langAutoLabel | 36364 | 5 | — | 0580-boot.js |
| langAutoNote | 36369 | 1 | — | 0580-boot.js |
| setLanguage | 36370 | 25 | — | 0580-boot.js |
| boot | 36419 | 28 | — | 0580-boot.js |
| startupMark | 36452 | 8 | — | 0580-boot.js |
| startEngine | 36460 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
