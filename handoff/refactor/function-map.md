# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,515、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22709 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30515 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29544 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24094 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22453 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5153 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27402 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25521 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34012 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16265 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13379 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21539 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24739 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32261 | 193 | tools | 0480-tools-1.js |
| openWhole | 8855 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18858 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20532 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31253 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19623 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16488 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21331 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29144 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11163 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25830 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32019 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17053 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16010 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15764 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14059 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21005 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11325 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27636 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10597 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26003 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7991 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26131 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29417 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12236 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36143 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5130 | 3 | 2 | commit, commitWork |
| stopping | 5130 | 3 | 2 | commit, commitWork |
| skinTip | 36208 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5130 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11696 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12236 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34832 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26846 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34345 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1599 | 2 | 1 | showPreview |
| progEl | 2260 | 2 | 1 | progBand |
| previewTimer | 3142 | 2 | 1 | exprChanged |
| busyTimer | 5130 | 2 | 1 | commitWork |
| flashTimer | 5424 | 2 | 1 | flashRecorded |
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
| inputNotes | 3309 | 86 | — | 0090-elements-2.js |
| withNotes | 3396 | 10 | — | 0090-elements-2.js |
| previewFor | 3408 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3435 | 9 | — | 0090-elements-2.js |
| previewRefs | 3447 | 9 | — | 0090-elements-2.js |
| runPreview | 3456 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3492 | 16 | — | 0090-elements-2.js |
| shownText | 3509 | 6 | — | 0090-elements-2.js |
| displayResult | 3515 | 6 | — | 0090-elements-2.js |
| copyResultText | 3523 | 5 | — | 0090-elements-2.js |
| latexOf | 3531 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3565 | 20 | — | 0090-elements-2.js |
| ungroupText | 3587 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3593 | 4 | — | 0090-elements-2.js |
| resultText | 3597 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3608 | 40 | — | 0090-elements-2.js |
| supText | 3661 | 1 | — | 0090-elements-2.js |
| topApprox | 3663 | 13 | — | 0090-elements-2.js |
| resultLines | 3677 | 7 | — | 0090-elements-2.js |
| hasUnits | 3685 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3691 | 7 | — | 0090-elements-2.js |
| numberNodes | 3701 | 41 | — | 0090-elements-2.js |
| plainInto | 3743 | 14 | — | 0090-elements-2.js |
| groupText | 3763 | 14 | — | 0090-elements-2.js |
| mathWords | 3781 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3845 | 8 | — | 0090-elements-2.js |
| mjLoad | 3859 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3879 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3916 | 7 | — | 0090-elements-2.js |
| showResult | 3923 | 20 | — | 0090-elements-2.js |
| showReply | 3943 | 1 | — | 0090-elements-2.js |
| fitLines | 3946 | 27 | — | 0090-elements-2.js |
| isMathWord | 3976 | 1 | — | 0090-elements-2.js |
| mathResult | 3979 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4120 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4121 | 6 | — | 0090-elements-2.js |
| endsOpen | 4128 | 1 | — | 0090-elements-2.js |
| localMessage | 4129 | 13 | — | 0090-elements-2.js |
| sayable | 4150 | 1 | — | 0090-elements-2.js |
| POLE | 4151 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4152 | 1 | — | 0090-elements-2.js |
| typedCall | 4154 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4165 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4178 | 1 | — | 0100-giac-1.js |
| casKind | 4179 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4198 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4210 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4220 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4230 | 10 | — | 0100-giac-1.js |
| casHint | 4241 | 13 | — | 0100-giac-1.js |
| casLoad | 4257 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4261 | 9 | — | 0100-giac-1.js |
| casFailText | 4272 | 1 | — | 0100-giac-1.js |
| casPlain | 4279 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4280 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4285 | 6 | — | 0100-giac-1.js |
| casSame | 4293 | 5 | — | 0100-giac-1.js |
| casNum | 4314 | 6 | — | 0100-giac-1.js |
| casClose | 4322 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4327 | 1 | — | 0100-giac-1.js |
| listOf | 4328 | 1 | — | 0100-giac-1.js |
| casCheck | 4329 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4437 | 5 | — | 0100-giac-1.js |
| casDefinite | 4447 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4499 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4531 | 23 | — | 0100-giac-1.js |
| topSplit | 4555 | 9 | — | 0100-giac-1.js |
| casAngled | 4570 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4576 | 12 | — | 0100-giac-1.js |
| casTry | 4588 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4723 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4742 | 65 | — | 0100-giac-1.js |
| topArgs | 4808 | 10 | — | 0100-giac-1.js |
| engineForm | 4822 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4823 | 75 | — | 0100-giac-1.js |
| exactAgain | 4909 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4920 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4957 | 15 | — | 0100-giac-1.js |
| quantityName | 4972 | 1 | — | 0100-giac-1.js |
| dimText | 4974 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4986 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4991 | 25 | — | 0100-giac-1.js |
| showPreview | 5024 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5036 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5037 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5038 | 36 | — | 0100-giac-1.js |
| inchHint | 5077 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5088 | 1 | — | 0100-giac-1.js |
| symbolNote | 5091 | 20 | — | 0100-giac-1.js |
| inchNote | 5111 | 11 | — | 0100-giac-1.js |
| cutMessage | 5123 | 6 | — | 0100-giac-1.js |
| commit | 5141 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5153 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5418 | 1 | — | 0100-giac-1.js |
| keptStale | 5419 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5421 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5425 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5432 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5476 | 19 | — | 0100-giac-1.js |
| releaseKept | 5497 | 31 | kept | 0100-giac-1.js |
| keptCut | 5534 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5582 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5606 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5616 | 16 | — | 0100-giac-1.js |
| definitionMade | 5632 | 27 | — | 0100-giac-1.js |
| setInput | 5659 | 8 | — | 0100-giac-1.js |
| hasAns | 5673 | 1 | — | 0110-giac-2.js |
| ansResolved | 5674 | 13 | — | 0110-giac-2.js |
| ansAgain | 5692 | 22 | ansLater | 0110-giac-2.js |
| announce | 5737 | 7 | — | 0110-giac-2.js |
| formBoxes | 5770 | 1 | — | 0110-giac-2.js |
| cfRow | 5772 | 1 | — | 0110-giac-2.js |
| cfCol | 5773 | 1 | — | 0110-giac-2.js |
| cfOp | 5774 | 1 | — | 0110-giac-2.js |
| cfBig | 5775 | 1 | — | 0110-giac-2.js |
| cfT | 5776 | 1 | — | 0110-giac-2.js |
| cfLbl | 5777 | 1 | — | 0110-giac-2.js |
| textWidth | 5877 | 1 | — | 0110-giac-2.js |
| cfTeX | 5879 | 1 | — | 0110-giac-2.js |
| renderTeX | 5880 | 4 | — | 0110-giac-2.js |
| scanBox | 5888 | 11 | — | 0110-giac-2.js |
| boxText | 5900 | 5 | — | 0110-giac-2.js |
| isName | 5905 | 1 | — | 0110-giac-2.js |
| asUnknown | 5908 | 5 | — | 0110-giac-2.js |
| formUnknown | 5916 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5918 | 9 | — | 0110-giac-2.js |
| formVar | 5928 | 5 | — | 0110-giac-2.js |
| formValue | 5933 | 10 | — | 0110-giac-2.js |
| eqNames | 5944 | 4 | — | 0110-giac-2.js |
| countEq | 5948 | 1 | — | 0110-giac-2.js |
| formProblems | 5950 | 36 | — | 0110-giac-2.js |
| formMissing | 5987 | 9 | — | 0110-giac-2.js |
| openForm | 5997 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6120 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6182 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6206 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6256 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6260 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6295 | 7 | — | 0110-giac-2.js |
| showCellPos | 6302 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6307 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6335 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6345 | 1 | — | 0110-giac-2.js |
| buildEquations | 6346 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6380 | 2 | — | 0110-giac-2.js |
| removeEquation | 6382 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6393 | 6 | — | 0110-giac-2.js |
| eqSide | 6400 | 5 | — | 0110-giac-2.js |
| solveExpr | 6405 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6419 | 4 | — | 0110-giac-2.js |
| closeForm | 6423 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6435 | 4 | — | 0110-giac-2.js |
| focusBox | 6442 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6451 | 11 | — | 0110-giac-2.js |
| formEnter | 6465 | 17 | — | 0110-giac-2.js |
| formChanged | 6482 | 67 | — | 0110-giac-2.js |
| revealResult | 6553 | 14 | — | 0110-giac-2.js |
| formInsert | 6568 | 17 | — | 0110-giac-2.js |
| formCalculate | 6585 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6618 | 8 | — | 0110-giac-2.js |
| formRestore | 6626 | 8 | — | 0110-giac-2.js |
| formRemember | 6635 | 19 | — | 0110-giac-2.js |
| keepDraft | 6657 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6662 | 5 | — | 0110-giac-2.js |
| formStep | 6668 | 14 | — | 0110-giac-2.js |
| formClear | 6682 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6693 | 23 | — | 0110-giac-2.js |
| matrixCells | 6717 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6727 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6740 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6757 | 11 | — | 0110-giac-2.js |
| pasteValue | 6770 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6778 | 10 | — | 0110-giac-2.js |
| pastedValues | 6789 | 12 | — | 0110-giac-2.js |
| pasteText | 6803 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6809 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6876 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6885 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6914 | 27 | — | 0110-giac-2.js |
| parseBlock | 6941 | 17 | — | 0110-giac-2.js |
| formPaste | 6958 | 42 | — | 0110-giac-2.js |
| splitTop | 7002 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7013 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7056 | 8 | — | 0110-giac-2.js |
| hasX | 7070 | 1 | — | 0110-giac-2.js |
| hasVar | 7071 | 1 | — | 0110-giac-2.js |
| r6 | 7072 | 1 | — | 0110-giac-2.js |
| eqVars | 7073 | 4 | — | 0110-giac-2.js |
| formGraphable | 7077 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7097 | 11 | — | 0110-giac-2.js |
| around | 7108 | 1 | — | 0110-giac-2.js |
| pairText | 7109 | 1 | — | 0110-giac-2.js |
| formGraph | 7110 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7194 | 11 | — | 0120-giac-3.js |
| plotSystem | 7206 | 15 | — | 0120-giac-3.js |
| matrixRows | 7232 | 15 | — | 0120-giac-3.js |
| graphRoute | 7247 | 32 | — | 0120-giac-3.js |
| graphOf | 7279 | 23 | — | 0120-giac-3.js |
| graphLabel | 7303 | 2 | — | 0120-giac-3.js |
| plottable | 7310 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7319 | 1 | — | 0120-giac-3.js |
| beforeClose | 7321 | 4 | — | 0120-giac-3.js |
| selectBox | 7327 | 17 | — | 0120-giac-3.js |
| firstPart | 7346 | 5 | — | 0120-giac-3.js |
| referenceParts | 7364 | 1 | — | 0120-giac-3.js |
| referenceText | 7365 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7366 | 1 | — | 0120-giac-3.js |
| lineRefs | 7368 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7369 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7391 | 16 | — | 0120-giac-3.js |
| rowValue | 7437 | 7 | — | 0120-giac-3.js |
| insertText | 7447 | 7 | — | 0120-giac-3.js |
| wrapValue | 7454 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7468 | 7 | — | 0120-giac-3.js |
| roundHowText | 7476 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7482 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7507 | 4 | — | 0120-giac-3.js |
| halfUlp | 7512 | 5 | — | 0120-giac-3.js |
| keptValue | 7524 | 7 | — | 0120-giac-3.js |
| applyUnc | 7533 | 10 | — | 0120-giac-3.js |
| settlePM | 7547 | 1 | — | 0120-giac-3.js |
| settleUnc | 7552 | 21 | — | 0120-giac-3.js |
| pmRight | 7591 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7592 | 1 | — | 0120-giac-3.js |
| lossKind | 7593 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7608 | 1 | — | 0120-giac-3.js |
| lossFound | 7611 | 17 | — | 0120-giac-3.js |
| settleLoss | 7630 | 31 | — | 0120-giac-3.js |
| lossPreview | 7663 | 6 | — | 0120-giac-3.js |
| decParts | 7671 | 6 | — | 0120-giac-3.js |
| sigDigits | 7678 | 1 | — | 0120-giac-3.js |
| roundSig | 7680 | 12 | — | 0120-giac-3.js |
| decAgree | 7693 | 7 | — | 0120-giac-3.js |
| curPrecision | 7701 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7705 | 1 | — | 0120-giac-3.js |
| ansBack | 7721 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7739 | 1 | — | 0120-giac-3.js |
| bigGet | 7745 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7748 | 1 | — | 0120-giac-3.js |
| bigTried | 7749 | 1 | — | 0120-giac-3.js |
| hpGet | 7750 | 1 | — | 0120-giac-3.js |
| selUnc | 7754 | 5 | — | 0120-giac-3.js |
| lineUsable | 7760 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7762 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7766 | 5 | — | 0120-giac-3.js |
| refApprox | 7772 | 12 | — | 0120-giac-3.js |
| refineRefs | 7788 | 31 | — | 0120-giac-3.js |
| askExact | 7823 | 5 | — | 0120-giac-3.js |
| knowSure | 7830 | 17 | — | 0120-giac-3.js |
| sureRefs | 7848 | 1 | — | 0120-giac-3.js |
| lineAgain | 7854 | 1 | — | 0120-giac-3.js |
| bigExact | 7855 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7897 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7909 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7915 | 4 | — | 0120-giac-3.js |
| insertResult | 7920 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7958 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7967 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7969 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7975 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7976 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7984 | 1 | — | 0120-giac-3.js |
| renderHistory | 7992 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8031 | 4 | — | 0120-giac-3.js |
| drawOlder | 8035 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8050 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8054 | 12 | — | 0120-giac-3.js |
| historyItem | 8067 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8130 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8156 | 16 | — | 0120-giac-3.js |
| oneItems | 8178 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8179 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8180 | 11 | — | 0120-giac-3.js |
| oneLines | 8191 | 14 | — | 0120-giac-3.js |
| edgeFade | 8207 | 6 | — | 0120-giac-3.js |
| fadeSel | 8217 | 1 | — | 0120-giac-3.js |
| fadesIn | 8218 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8231 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8240 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8266 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8317 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8318 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8326 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8360 | 92 | — | 0120-giac-3.js |
| functionOfX | 8455 | 8 | — | 0120-giac-3.js |
| outerParens | 8464 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8483 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8542 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8552 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8562 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8575 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8579 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8591 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8604 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8607 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8627 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8633 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8634 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8641 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8670 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8671 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8675 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8695 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8808 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8855 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9044 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9109 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9141 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9161 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10273 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10285 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10308 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10311 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10315 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10336 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10337 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10349 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10360 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10422 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10461 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10581 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10623 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10630 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10631 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10644 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10645 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10646 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10652 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10678 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10686 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10752 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10794 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10803 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10812 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10821 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10831 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10845 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10861 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10866 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10878 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10879 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10880 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10882 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10885 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10892 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10904 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10905 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10907 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10916 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10919 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10930 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10931 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10948 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10964 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10979 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10993 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10994 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10996 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11043 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11061 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11069 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11090 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11091 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11102 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11115 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11149 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11163 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11317 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11326 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11344 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11353 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11374 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11380 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11401 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11407 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11417 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11432 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11464 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11469 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11508 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11537 | 17 | — | 0150-a-line-of-the.js |
| panel | 11556 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11601 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11668 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11676 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11697 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11702 | 14 | — | 0160-examples.js |
| runStarter | 11716 | 6 | nextOpts | 0160-examples.js |
| useExample | 11866 | 5 | — | 0160-examples.js |
| openExamples | 11871 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11905 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11940 | 7 | — | 0170-catalogs.js |
| catName | 11984 | 1 | — | 0170-catalogs.js |
| openCatalog | 12103 | 73 | — | 0170-catalogs.js |
| catalogRow | 12176 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12209 | 11 | — | 0170-catalogs.js |
| useItem | 12220 | 5 | — | 0170-catalogs.js |
| unitText | 12262 | 5 | — | 0170-catalogs.js |
| loadSugData | 12267 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12274 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12302 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12318 | 15 | — | 0170-catalogs.js |
| unitsIn | 12335 | 14 | — | 0170-catalogs.js |
| unitNote | 12349 | 1 | — | 0170-catalogs.js |
| conversionChips | 12351 | 13 | — | 0170-catalogs.js |
| nameChips | 12366 | 40 | — | 0170-catalogs.js |
| unitCategory | 12407 | 4 | — | 0170-catalogs.js |
| showSuggest | 12411 | 11 | — | 0170-catalogs.js |
| applySuggest | 12423 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12444 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12486 | 62 | — | 0170-catalogs.js |
| argContext | 12553 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12571 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12607 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12635 | 1 | — | 0180-plot.js |
| topParts | 12637 | 12 | — | 0180-plot.js |
| topEquals | 12650 | 9 | — | 0180-plot.js |
| lineItems | 12662 | 28 | — | 0180-plot.js |
| equal2dKey | 12694 | 1 | — | 0180-plot.js |
| equal2dFor | 12695 | 9 | — | 0180-plot.js |
| plotItems | 12704 | 7 | — | 0180-plot.js |
| itemDefines | 12714 | 1 | — | 0180-plot.js |
| boxKind | 12728 | 1 | — | 0180-plot.js |
| tRange | 12730 | 1 | — | 0180-plot.js |
| sampleCurve | 12732 | 27 | — | 0180-plot.js |
| marchCells | 12761 | 48 | — | 0180-plot.js |
| gridAxis | 12809 | 1 | — | 0180-plot.js |
| computeImplicit | 12811 | 50 | — | 0180-plot.js |
| implicitWindow | 12862 | 8 | — | 0180-plot.js |
| shownExpr | 12873 | 1 | — | 0180-plot.js |
| setItems | 12874 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12915 | 1 | — | 0190-sliders.js |
| sliderLetters | 12917 | 13 | — | 0190-sliders.js |
| withSliders | 12931 | 4 | — | 0190-sliders.js |
| sliderOf | 12938 | 9 | — | 0190-sliders.js |
| sliderSet | 12947 | 5 | — | 0190-sliders.js |
| sliderValues | 12952 | 5 | — | 0190-sliders.js |
| sliderShown | 12957 | 1 | — | 0190-sliders.js |
| sliderBox | 12960 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13086 | 22 | — | 0190-sliders.js |
| sliderGif | 13110 | 39 | — | 0190-sliders.js |
| frameWithBand | 13150 | 12 | — | 0190-sliders.js |
| closedCurve | 13164 | 6 | — | 0190-sliders.js |
| selfCrossings | 13176 | 35 | — | 0190-sliders.js |
| crossesItself | 13211 | 38 | — | 0190-sliders.js |
| overlapShare | 13252 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13288 | 1 | — | 0190-sliders.js |
| curveValue | 13289 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13305 | 23 | — | 0190-sliders.js |
| computeCurves | 13328 | 12 | — | 0190-sliders.js |
| curvesBox | 13341 | 8 | — | 0190-sliders.js |
| drawCurves | 13349 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13369 | 10 | — | 0190-sliders.js |
| openPlot | 13379 | 200 | — | 0190-sliders.js |
| openPlotWith | 13587 | 30 | — | 0190-sliders.js |
| askEngine | 13623 | 4 | — | 0190-sliders.js |
| numValue | 13631 | 4 | — | 0190-sliders.js |
| exactText | 13636 | 4 | — | 0190-sliders.js |
| applyPending | 13641 | 45 | — | 0190-sliders.js |
| compute | 13686 | 92 | — | 0190-sliders.js |
| autoView | 13778 | 50 | — | 0190-sliders.js |
| ctlRoom | 13829 | 4 | — | 0190-sliders.js |
| withoutRoom | 13834 | 5 | — | 0190-sliders.js |
| gifRoom | 13840 | 5 | — | 0190-sliders.js |
| niceStep | 13845 | 6 | — | 0190-sliders.js |
| engineNum | 13852 | 3 | — | 0190-sliders.js |
| fmt | 13856 | 7 | — | 0190-sliders.js |
| gridValues | 13865 | 8 | — | 0190-sliders.js |
| viewOk | 13874 | 4 | — | 0190-sliders.js |
| draw | 13878 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13989 | 27 | — | 0190-sliders.js |
| shortValue | 14018 | 10 | — | 0190-sliders.js |
| zoom | 14028 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14059 | 134 | — | 0190-sliders.js |
| showPoint | 14193 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14219 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14268 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14269 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14274 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14290 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14294 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14295 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14310 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14339 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14349 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14370 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14427 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14429 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14438 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14449 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14460 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14471 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14496 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14511 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14532 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14546 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14565 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14585 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14598 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14627 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14632 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14645 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14655 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14674 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14697 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14703 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14711 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14730 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14761 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14773 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14786 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14788 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14793 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14799 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14800 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14802 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14803 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14810 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14828 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14855 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14923 | 56 | — | 0230-area.js |
| syncAreaBox | 14980 | 8 | — | 0230-area.js |
| setAreaOpen | 14990 | 11 | — | 0230-area.js |
| revToggled | 15003 | 11 | — | 0230-area.js |
| revFailed | 15022 | 6 | — | 0230-area.js |
| revLit | 15028 | 1 | — | 0230-area.js |
| revTo3d | 15029 | 25 | — | 0230-area.js |
| revHint | 15056 | 13 | — | 0230-area.js |
| revReady | 15071 | 7 | — | 0230-area.js |
| buildShapes | 15082 | 27 | — | 0230-area.js |
| buildShapes2d | 15109 | 1 | — | 0230-area.js |
| drawShape2d | 15112 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15123 | 19 | — | 0230-area.js |
| areaG | 15142 | 1 | — | 0230-area.js |
| areaTyped | 15146 | 1 | — | 0230-area.js |
| areaPairChanged | 15147 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15214 | 16 | — | 0230-area.js |
| findCrossings | 15234 | 34 | — | 0230-area.js |
| crossingsOver | 15271 | 12 | — | 0230-area.js |
| niceNumber | 15285 | 14 | — | 0230-area.js |
| short | 15299 | 1 | — | 0230-area.js |
| numberPart | 15301 | 4 | — | 0230-area.js |
| splitRoots | 15306 | 8 | — | 0230-area.js |
| computeArea | 15317 | 10 | — | 0230-area.js |
| areaKey | 15328 | 4 | — | 0230-area.js |
| showAreaMode | 15332 | 7 | — | 0230-area.js |
| setAreaMode | 15339 | 11 | — | 0230-area.js |
| revealArea | 15351 | 9 | — | 0230-area.js |
| computeAreaOnly | 15361 | 75 | — | 0230-area.js |
| seriesY | 15438 | 11 | — | 0230-area.js |
| drawArea | 15449 | 88 | — | 0230-area.js |
| fmtK | 15538 | 5 | — | 0230-area.js |
| revState | 15544 | 4 | — | 0230-area.js |
| revUndoable | 15548 | 12 | — | 0230-area.js |
| revRestore | 15560 | 7 | — | 0230-area.js |
| revOpen | 15568 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15587 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15588 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15590 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15595 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15607 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15610 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15624 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15658 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15665 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15673 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15693 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15703 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15707 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15762 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15764 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15902 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15929 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16010 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16154 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16186 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16199 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16215 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16216 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16218 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16230 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16243 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16250 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16254 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16265 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16471 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16488 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16654 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16672 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16675 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16699 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16719 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16726 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16751 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16764 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16830 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16944 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16979 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16992 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17022 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17044 | 1 | — | 0260-volume.js |
| shapeTo3d | 17046 | 7 | — | 0260-volume.js |
| buildVolume3d | 17053 | 143 | — | 0260-volume.js |
| volumeAuto | 17198 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17210 | 6 | — | 0260-volume.js |
| drawSphere | 17218 | 25 | — | 0260-volume.js |
| clearVolume | 17244 | 8 | — | 0260-volume.js |
| setVolumeShade | 17254 | 15 | — | 0260-volume.js |
| solidNow | 17277 | 7 | — | 0260-volume.js |
| showSolidValues | 17284 | 17 | — | 0260-volume.js |
| solidRefresh | 17302 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17307 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17314 | 30 | — | 0260-volume.js |
| volumeSetup | 17345 | 10 | — | 0260-volume.js |
| realRegion | 17365 | 10 | — | 0260-volume.js |
| findRealRegion | 17375 | 58 | — | 0260-volume.js |
| signChanges | 17434 | 9 | — | 0260-volume.js |
| polar | 17443 | 1 | — | 0260-volume.js |
| regionExpr | 17446 | 6 | — | 0260-volume.js |
| regionNumeric | 17454 | 10 | — | 0260-volume.js |
| regionDigits | 17465 | 1 | — | 0260-volume.js |
| regionExact | 17471 | 1 | — | 0260-volume.js |
| regionIntegral | 17474 | 9 | — | 0260-volume.js |
| aboutValue | 17484 | 1 | — | 0260-volume.js |
| computeVolume | 17487 | 32 | — | 0260-volume.js |
| encOffer | 17522 | 9 | — | 0260-volume.js |
| computeSurface | 17533 | 64 | — | 0260-volume.js |
| encD | 17620 | 1 | — | 0260-volume.js |
| encGrid | 17622 | 5 | — | 0260-volume.js |
| encParts | 17628 | 22 | — | 0260-volume.js |
| encEdge | 17652 | 14 | — | 0260-volume.js |
| nearSimples | 17667 | 12 | — | 0260-volume.js |
| nearSimple | 17679 | 1 | — | 0260-volume.js |
| shiftSq | 17681 | 1 | — | 0260-volume.js |
| encValues | 17683 | 1 | — | 0260-volume.js |
| encRound | 17685 | 39 | — | 0260-volume.js |
| encRect | 17726 | 33 | — | 0260-volume.js |
| encSum | 17761 | 28 | — | 0260-volume.js |
| encNumeric | 17791 | 6 | — | 0260-volume.js |
| encText | 17798 | 12 | — | 0260-volume.js |
| encExpr | 17812 | 13 | — | 0260-volume.js |
| encIntegral | 17827 | 20 | — | 0260-volume.js |
| encRegion | 17850 | 34 | — | 0260-volume.js |
| computeEnclosed | 17885 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17975 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17976 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17989 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18001 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18022 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18024 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18123 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18195 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18212 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18212 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18214 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18221 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18236 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18244 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18250 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18284 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18294 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18306 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18390 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18396 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18405 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18478 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18480 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18489 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18514 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18545 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18611 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18631 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18644 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18655 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18656 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18662 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18712 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18713 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18719 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18743 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18752 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18783 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18790 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18793 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18800 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18818 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18822 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18845 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18852 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18857 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18858 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19041 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19054 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19104 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19112 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19128 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19162 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19180 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19181 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19188 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19194 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19206 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19211 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19226 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19245 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19266 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19316 | 10 | — | 0290-3d-plot-1.js |
| labText | 19327 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19330 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19331 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19342 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19357 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19362 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19381 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19396 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19425 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19427 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19429 | 1 | — | 0290-3d-plot-1.js |
| digits | 19431 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19441 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19445 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19452 | 29 | — | 0290-3d-plot-1.js |
| digText | 19482 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19491 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19493 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19495 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19499 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19511 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19591 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19600 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19616 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19623 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19792 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19819 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19848 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19869 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19881 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19894 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19907 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19967 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19970 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19999 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20077 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20108 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20150 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20196 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20203 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20209 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20218 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20223 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20229 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20230 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20231 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20235 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20236 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20237 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20245 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20297 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20321 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20378 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20408 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20439 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20463 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20470 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20525 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20532 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20743 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20762 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20805 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20808 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20809 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20811 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20815 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20821 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20936 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20985 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21005 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21140 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21153 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21210 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21331 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21496 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21539 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21739 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21760 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21762 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21773 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21792 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21823 | 1 | — | 0310-3d-plot-3.js |
| pp | 21825 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21828 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21835 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21845 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21852 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21890 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21930 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21938 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21945 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21975 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21977 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21984 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22001 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22015 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22090 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22205 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22275 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22304 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22357 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22382 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22441 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22453 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22705 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22709 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23492 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23505 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23526 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23557 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23777 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23778 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23780 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23792 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23796 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23802 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23814 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23860 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23874 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23894 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23917 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23941 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23962 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23977 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24022 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24032 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24055 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24068 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24094 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24624 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24630 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24632 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24651 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24709 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24713 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24719 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24727 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24739 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24941 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24944 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24947 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24948 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24949 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24975 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24982 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24994 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25003 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25023 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25046 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25052 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25056 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25075 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25113 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25157 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25191 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25193 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25194 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25200 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25202 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25214 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25227 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25239 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25250 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25269 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25282 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25304 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25311 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25323 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25328 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25373 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25401 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25416 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25453 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25521 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25734 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25759 | 14 | — | 0380-user-definitions.js |
| noteNames | 25774 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25790 | 26 | — | 0380-user-definitions.js |
| renameDef | 25820 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25829 | 1 | — | 0380-user-definitions.js |
| openDefs | 25830 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25977 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25985 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26004 | 9 | — | 0390-exchange-rates.js |
| openRates | 26013 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26047 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26057 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26058 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26067 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26078 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26088 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26132 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26153 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26165 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26178 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26191 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26192 | 28 | — | 0400-history-search-selection.js |
| selKey | 26225 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26226 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26250 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26275 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26283 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26311 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26319 | 12 | — | 0400-history-search-selection.js |
| selMore | 26331 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26404 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26409 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26421 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26422 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26438 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26447 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26472 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26497 | 12 | — | 0410-memory-keys.js |
| showMemory | 26509 | 6 | — | 0410-memory-keys.js |
| memOp | 26521 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26538 | 3 | — | 0410-memory-keys.js |
| memAdd | 26541 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26591 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26608 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26618 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26624 | 5 | — | 0420-what-is-new.js |
| closeNews | 26631 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26632 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26677 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26700 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26701 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26704 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26715 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26717 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26746 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26756 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26761 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26770 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26820 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26822 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26838 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26847 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26856 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26874 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26896 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26914 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26923 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26940 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26943 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26949 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26958 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26968 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26979 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27003 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27024 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27025 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27039 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27045 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27051 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27066 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27170 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27177 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27205 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27211 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27220 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27227 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27236 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27241 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27246 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27247 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27248 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27257 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27262 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27273 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27280 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27304 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27307 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27324 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27355 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27362 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27365 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27368 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27372 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27383 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27402 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27621 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27639 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27641 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27649 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27652 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27661 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27668 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27675 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27703 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27704 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27708 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27720 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27734 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27796 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27829 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27918 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27931 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27964 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28027 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28029 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28065 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28075 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28080 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28083 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28098 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28111 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28125 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28186 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28196 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28206 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28309 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28384 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28434 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28507 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28547 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28552 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28558 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28616 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28623 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28625 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28646 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28649 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28652 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28653 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28699 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28718 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28724 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28730 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28776 | 1 | — | 0450-conversion.js |
| fuelFrom | 28777 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28780 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28799 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28801 | 5 | — | 0460-statistics-1.js |
| statNum | 28807 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28822 | 5 | — | 0460-statistics-1.js |
| statVal | 28831 | 4 | — | 0460-statistics-1.js |
| statPlain | 28843 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28854 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28866 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28878 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28891 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28898 | 4 | — | 0460-statistics-1.js |
| statMedian | 28908 | 1 | — | 0460-statistics-1.js |
| statSum | 28912 | 5 | — | 0460-statistics-1.js |
| statOne | 28918 | 17 | — | 0460-statistics-1.js |
| allSame | 28938 | 1 | — | 0460-statistics-1.js |
| statLine | 28941 | 17 | — | 0460-statistics-1.js |
| statR2 | 28960 | 10 | — | 0460-statistics-1.js |
| statModels | 28971 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29090 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29100 | 14 | — | 0460-statistics-1.js |
| slipKey | 29142 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29144 | 155 | — | 0460-statistics-1.js |
| importDecode | 29314 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29331 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29352 | 7 | — | 0460-statistics-1.js |
| importParse | 29360 | 33 | — | 0460-statistics-1.js |
| importFailText | 29393 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29404 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29419 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29494 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29518 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29524 | 2 | — | 0460-statistics-1.js |
| noteWord | 29528 | 1 | — | 0460-statistics-1.js |
| noteUses | 29530 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29544 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30220 | 9 | — | 0460-statistics-1.js |
| DISTS | 30230 | 7 | — | 0460-statistics-1.js |
| distCheck | 30239 | 7 | — | 0460-statistics-1.js |
| distPdf | 30247 | 14 | — | 0460-statistics-1.js |
| distMoments | 30282 | 7 | — | 0470-statistics-2.js |
| distRange | 30289 | 8 | — | 0470-statistics-2.js |
| distExpr | 30303 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30320 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30363 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30391 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30407 | 8 | — | 0470-statistics-2.js |
| tickNum | 30415 | 1 | — | 0470-statistics-2.js |
| binStep | 30419 | 10 | — | 0470-statistics-2.js |
| statPoly | 30430 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30451 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30453 | 1 | — | 0470-statistics-2.js |
| statsNow | 30459 | 1 | — | 0470-statistics-2.js |
| statsWith | 30466 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30478 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30501 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30515 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31253 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31630 | 1 | — | 0480-tools-1.js |
| toolMatches | 31631 | 6 | — | 0480-tools-1.js |
| toolTexts | 31642 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31655 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31664 | 4 | — | 0480-tools-1.js |
| toolMoment | 31673 | 1 | — | 0480-tools-1.js |
| toolCopy | 31674 | 1 | — | 0480-tools-1.js |
| toolKeep | 31675 | 1 | — | 0480-tools-1.js |
| toolMemo | 31677 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31678 | 1 | — | 0480-tools-1.js |
| itApi | 31679 | 8 | — | 0480-tools-1.js |
| loadCAD | 31688 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31694 | 4 | — | 0480-tools-1.js |
| cadApi | 31698 | 12 | — | 0480-tools-1.js |
| openCAD | 31710 | 4 | — | 0480-tools-1.js |
| pickCad | 31716 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31741 | 8 | — | 0480-tools-1.js |
| cadArrived | 31749 | 26 | — | 0480-tools-1.js |
| loadAR | 31776 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31779 | 4 | — | 0480-tools-1.js |
| arApi | 31785 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31792 | 3 | — | 0480-tools-1.js |
| loadTech | 31798 | 4 | — | 0480-tools-1.js |
| jsonOf | 31802 | 1 | — | 0480-tools-1.js |
| techApi | 31803 | 23 | — | 0480-tools-1.js |
| openTech | 31826 | 3 | — | 0480-tools-1.js |
| addToolLine | 31831 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31845 | 1 | — | 0480-tools-1.js |
| itKindOf | 31850 | 15 | — | 0480-tools-1.js |
| itWork | 31865 | 4 | — | 0480-tools-1.js |
| itPreview | 31870 | 8 | — | 0480-tools-1.js |
| itCommit | 31879 | 8 | — | 0480-tools-1.js |
| updateItBand | 31890 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31906 | 3 | — | 0480-tools-1.js |
| useTool | 31909 | 11 | — | 0480-tools-1.js |
| toolRow | 31920 | 5 | — | 0480-tools-1.js |
| openTools | 31925 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31991 | 2 | — | 0480-tools-1.js |
| PV | 31994 | 23 | — | 0480-tools-1.js |
| PHYS | 32019 | 144 | — | 0480-tools-1.js |
| sigDigits | 32164 | 8 | — | 0480-tools-1.js |
| sigRound | 32174 | 13 | — | 0480-tools-1.js |
| unitShow | 32188 | 1 | — | 0480-tools-1.js |
| supNum | 32189 | 1 | — | 0480-tools-1.js |
| unitDim | 32192 | 8 | — | 0480-tools-1.js |
| physValue | 32202 | 11 | — | 0480-tools-1.js |
| physParse | 32214 | 6 | — | 0480-tools-1.js |
| physSolve | 32221 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32261 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32462 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32463 | 1 | — | 0480-tools-1.js |
| prRng | 32466 | 5 | — | 0480-tools-1.js |
| prGcd | 32471 | 1 | — | 0480-tools-1.js |
| prQ | 32472 | 1 | — | 0480-tools-1.js |
| prQtext | 32473 | 1 | — | 0480-tools-1.js |
| prPoly | 32476 | 9 | — | 0480-tools-1.js |
| prMake | 32486 | 75 | — | 0480-tools-1.js |
| prSteps | 32562 | 1 | — | 0480-tools-1.js |
| prAsk | 32563 | 6 | — | 0480-tools-1.js |
| prAnswer | 32570 | 8 | — | 0480-tools-1.js |
| prParts | 32579 | 7 | — | 0480-tools-1.js |
| prJudge | 32587 | 23 | — | 0480-tools-1.js |
| prHint | 32611 | 11 | — | 0480-tools-1.js |
| prRedo | 32622 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32623 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32624 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32628 | 2 | — | 0480-tools-1.js |
| prIsIT | 32630 | 1 | — | 0480-tools-1.js |
| prSub | 32631 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32632 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32633 | 76 | — | 0480-tools-1.js |
| prAskIT | 32709 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32735 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32747 | 18 | — | 0480-tools-1.js |
| prHintIT | 32766 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32794 | 32 | — | 0480-tools-1.js |
| itGoName | 32942 | 6 | — | 0490-tools-2.js |
| itGo | 32948 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32953 | 23 | — | 0490-tools-2.js |
| openITIndex | 32976 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32990 | 13 | — | 0490-tools-2.js |
| prPrint | 33003 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33013 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33123 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33207 | 1 | — | 0490-tools-2.js |
| cardOf | 33216 | 1 | — | 0490-tools-2.js |
| levelName | 33217 | 1 | — | 0490-tools-2.js |
| openLearn | 33218 | 30 | — | 0490-tools-2.js |
| cardGraph | 33249 | 34 | — | 0490-tools-2.js |
| cardExample | 33287 | 18 | — | 0490-tools-2.js |
| cardSection | 33305 | 1 | — | 0490-tools-2.js |
| symLearned | 33322 | 1 | — | 0490-tools-2.js |
| symDictInto | 33323 | 26 | — | 0490-tools-2.js |
| symExample | 33353 | 7 | — | 0490-tools-2.js |
| symSlider | 33361 | 25 | — | 0490-tools-2.js |
| openSymCard | 33387 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33414 | 33 | — | 0490-tools-2.js |
| openCard | 33448 | 34 | — | 0490-tools-2.js |
| autoArgs | 33483 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33493 | 27 | — | 0490-tools-2.js |
| keyWhere | 33524 | 8 | — | 0490-tools-2.js |
| howShown | 33532 | 1 | — | 0490-tools-2.js |
| howGo | 33533 | 1 | — | 0490-tools-2.js |
| howRow | 33534 | 9 | — | 0490-tools-2.js |
| cardForLine | 33544 | 24 | — | 0490-tools-2.js |
| cardKeys | 33569 | 1 | — | 0490-tools-2.js |
| cardHow | 33574 | 7 | — | 0490-tools-2.js |
| lsE | 33582 | 1 | — | 0490-tools-2.js |
| lsS | 33583 | 1 | — | 0490-tools-2.js |
| lessonFill | 33594 | 10 | — | 0490-tools-2.js |
| prHow | 33605 | 1 | — | 0490-tools-2.js |
| unitSheet | 33608 | 10 | — | 0490-tools-2.js |
| newestLine | 33621 | 1 | — | 0490-tools-2.js |
| openToolId | 33622 | 1 | — | 0490-tools-2.js |
| open3dTry | 33623 | 7 | — | 0490-tools-2.js |
| needLine | 33630 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33631 | 36 | — | 0490-tools-2.js |
| openAppCard | 33667 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33686 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33691 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33699 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33711 | 8 | — | 0500-lists.js |
| openLists | 33719 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33729 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33795 | 2 | — | 0510-result-actions.js |
| copyActs | 33797 | 1 | — | 0510-result-actions.js |
| valueSheet | 33798 | 6 | — | 0510-result-actions.js |
| resultSheet | 33812 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33825 | 7 | — | 0510-result-actions.js |
| keepResult | 33839 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34012 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34217 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34254 | 10 | — | 0520-settings.js |
| fitBar | 34270 | 8 | — | 0520-settings.js |
| fitEntry | 34288 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34304 | 10 | — | 0520-settings.js |
| precisionSheet | 34315 | 14 | — | 0520-settings.js |
| cycle | 34329 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34355 | 5 | — | 0530-about.js |
| shareApp | 34361 | 6 | — | 0530-about.js |
| sendFeedback | 34369 | 9 | — | 0530-about.js |
| openAbout | 34378 | 51 | — | 0530-about.js |
| loadLicenses | 34430 | 10 | — | 0530-about.js |
| openLicenses | 34440 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34470 | 1 | — | 0540-pro.js |
| proPrompt | 34476 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34513 | 5 | — | 0540-pro.js |
| openTerms | 34521 | 1 | — | 0540-pro.js |
| cautionLine | 34527 | 4 | — | 0540-pro.js |
| joinSentences | 34532 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34537 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34549 | 1 | — | 0540-pro.js |
| PRO_LINE | 34551 | 24 | — | 0540-pro.js |
| PRO_INFO | 34576 | 32 | — | 0540-pro.js |
| proFeatures | 34612 | 7 | — | 0540-pro.js |
| proIco | 34642 | 6 | — | 0540-pro.js |
| freeFeatures | 34649 | 6 | — | 0540-pro.js |
| openPro | 34655 | 7 | — | 0540-pro.js |
| proStrip | 34666 | 18 | — | 0540-pro.js |
| fillPro | 34684 | 78 | — | 0540-pro.js |
| buyPro | 34762 | 4 | — | 0540-pro.js |
| restorePro | 34766 | 5 | — | 0540-pro.js |
| proChanged | 34772 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34788 | 30 | — | 0550-export.js |
| plainNumber | 34823 | 4 | — | 0550-export.js |
| clearHistImport | 34835 | 4 | histImport | 0550-export.js |
| importHistory | 34839 | 6 | histImport | 0550-export.js |
| csvContext | 34860 | 6 | — | 0550-export.js |
| readContext | 34866 | 13 | — | 0550-export.js |
| mapSnapshot | 34879 | 1 | — | 0550-export.js |
| fitFormOk | 34884 | 1 | — | 0550-export.js |
| histArith | 34890 | 28 | — | 0550-export.js |
| histValueOk | 34918 | 1 | — | 0550-export.js |
| histDec | 34926 | 1 | — | 0550-export.js |
| histKindCell | 34934 | 1 | — | 0550-export.js |
| histValueCell | 34941 | 1 | — | 0550-export.js |
| histSolFits | 34944 | 9 | — | 0550-export.js |
| histValueFits | 34956 | 21 | — | 0550-export.js |
| histToolFromFile | 34981 | 15 | — | 0550-export.js |
| histKeyExpr | 34997 | 1 | — | 0550-export.js |
| histFromComma | 34999 | 7 | — | 0550-export.js |
| histFromFile | 35010 | 6 | — | 0550-export.js |
| histExprFromFile | 35019 | 4 | — | 0550-export.js |
| histMinute | 35025 | 1 | — | 0550-export.js |
| histFileSame | 35038 | 23 | — | 0550-export.js |
| histAnswerKey | 35064 | 6 | — | 0550-export.js |
| histSameLine | 35073 | 2 | — | 0550-export.js |
| renumberRead | 35079 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35094 | 6 | — | 0550-export.js |
| parseHistoryFile | 35101 | 91 | — | 0550-export.js |
| histCsvKey | 35217 | 1 | — | 0550-export.js |
| readHistoryFile | 35226 | 85 | histPinned | 0550-export.js |
| historyFileText | 35315 | 1 | — | 0550-export.js |
| exportHistory | 35318 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35349 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35354 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35362 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35372 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35378 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35387 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35405 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35435 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35458 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35465 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35500 | 7 | — | 0570-back-pause.js |
| resetKeys | 35511 | 5 | — | 0570-back-pause.js |
| resetSheet | 35516 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35541 | 12 | — | 0570-back-pause.js |
| undoReady | 35555 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35559 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35561 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35564 | 7 | — | 0570-back-pause.js |
| resetAll | 35571 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35601 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35610 | 23 | — | 0570-back-pause.js |
| defsOf | 35633 | 1 | — | 0570-back-pause.js |
| namesGone | 35635 | 10 | — | 0570-back-pause.js |
| putBackLater | 35648 | 7 | — | 0570-back-pause.js |
| lostSheet | 35657 | 10 | — | 0570-back-pause.js |
| resetUndo | 35667 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35728 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35737 | 4 | — | 0570-back-pause.js |
| plainObj | 35741 | 1 | — | 0570-back-pause.js |
| keptInner | 35743 | 1 | — | 0570-back-pause.js |
| nameOk | 35745 | 1 | — | 0570-back-pause.js |
| textOk | 35746 | 1 | — | 0570-back-pause.js |
| defVarOk | 35747 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35748 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35751 | 2 | — | 0570-back-pause.js |
| backupValue | 35754 | 56 | — | 0570-back-pause.js |
| backupCheck | 35813 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35862 | 4 | — | 0570-back-pause.js |
| utf8Size | 35887 | 10 | — | 0570-back-pause.js |
| megabytes | 35897 | 1 | — | 0570-back-pause.js |
| groupedInt | 35898 | 1 | — | 0570-back-pause.js |
| backupOver | 35900 | 35 | — | 0570-back-pause.js |
| backupData | 35936 | 24 | — | 0570-back-pause.js |
| backupExport | 35960 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35997 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36011 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36029 | 13 | — | 0570-back-pause.js |
| backupArrived | 36043 | 7 | — | 0570-back-pause.js |
| backupSheet | 36051 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36081 | 1 | — | 0570-back-pause.js |
| defineEach | 36083 | 12 | — | 0570-back-pause.js |
| backupApply | 36095 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36144 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36145 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36178 | 3 | — | 0580-boot.js |
| activeSkin | 36181 | 1 | — | 0580-boot.js |
| skinFace | 36183 | 6 | — | 0580-boot.js |
| openSettingAt | 36190 | 8 | — | 0580-boot.js |
| openThemes | 36199 | 5 | — | 0580-boot.js |
| closeSkinTip | 36209 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36210 | 21 | skinTip | 0580-boot.js |
| tellBars | 36234 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36244 | 7 | — | 0580-boot.js |
| addKeyHint | 36252 | 4 | — | 0580-boot.js |
| syncKeyHints | 36256 | 6 | — | 0580-boot.js |
| fitKeyHints | 36264 | 13 | — | 0580-boot.js |
| applyTheme | 36278 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36309 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36333 | 20 | — | 0580-boot.js |
| chooseLanguage | 36356 | 5 | — | 0580-boot.js |
| langAutoLabel | 36362 | 5 | — | 0580-boot.js |
| langAutoNote | 36367 | 1 | — | 0580-boot.js |
| setLanguage | 36368 | 25 | — | 0580-boot.js |
| boot | 36417 | 28 | — | 0580-boot.js |
| startupMark | 36450 | 8 | — | 0580-boot.js |
| startEngine | 36458 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
