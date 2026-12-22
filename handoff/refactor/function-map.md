# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,531、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22725 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30531 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29560 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24110 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22469 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5157 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27418 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25537 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34028 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16281 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13395 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21555 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24755 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32277 | 193 | tools | 0480-tools-1.js |
| openWhole | 8871 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18874 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20548 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31269 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19639 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16504 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21347 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29160 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11179 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25846 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32035 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17069 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16026 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15780 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14075 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21021 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11341 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27652 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10613 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26019 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8007 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26147 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29433 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12252 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36159 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5134 | 3 | 2 | commit, commitWork |
| stopping | 5134 | 3 | 2 | commit, commitWork |
| skinTip | 36224 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5134 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11712 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12252 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34848 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26862 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34361 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1599 | 2 | 1 | showPreview |
| progEl | 2260 | 2 | 1 | progBand |
| previewTimer | 3142 | 2 | 1 | exprChanged |
| busyTimer | 5134 | 2 | 1 | commitWork |
| flashTimer | 5428 | 2 | 1 | flashRecorded |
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
| inputNotes | 3309 | 90 | — | 0090-elements-2.js |
| withNotes | 3400 | 10 | — | 0090-elements-2.js |
| previewFor | 3412 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3439 | 9 | — | 0090-elements-2.js |
| previewRefs | 3451 | 9 | — | 0090-elements-2.js |
| runPreview | 3460 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3496 | 16 | — | 0090-elements-2.js |
| shownText | 3513 | 6 | — | 0090-elements-2.js |
| displayResult | 3519 | 6 | — | 0090-elements-2.js |
| copyResultText | 3527 | 5 | — | 0090-elements-2.js |
| latexOf | 3535 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3569 | 20 | — | 0090-elements-2.js |
| ungroupText | 3591 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3597 | 4 | — | 0090-elements-2.js |
| resultText | 3601 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3612 | 40 | — | 0090-elements-2.js |
| supText | 3665 | 1 | — | 0090-elements-2.js |
| topApprox | 3667 | 13 | — | 0090-elements-2.js |
| resultLines | 3681 | 7 | — | 0090-elements-2.js |
| hasUnits | 3689 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3695 | 7 | — | 0090-elements-2.js |
| numberNodes | 3705 | 41 | — | 0090-elements-2.js |
| plainInto | 3747 | 14 | — | 0090-elements-2.js |
| groupText | 3767 | 14 | — | 0090-elements-2.js |
| mathWords | 3785 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3849 | 8 | — | 0090-elements-2.js |
| mjLoad | 3863 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3883 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3920 | 7 | — | 0090-elements-2.js |
| showResult | 3927 | 20 | — | 0090-elements-2.js |
| showReply | 3947 | 1 | — | 0090-elements-2.js |
| fitLines | 3950 | 27 | — | 0090-elements-2.js |
| isMathWord | 3980 | 1 | — | 0090-elements-2.js |
| mathResult | 3983 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4124 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4125 | 6 | — | 0090-elements-2.js |
| endsOpen | 4132 | 1 | — | 0090-elements-2.js |
| localMessage | 4133 | 13 | — | 0090-elements-2.js |
| sayable | 4154 | 1 | — | 0090-elements-2.js |
| POLE | 4155 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4156 | 1 | — | 0090-elements-2.js |
| typedCall | 4158 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4169 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4182 | 1 | — | 0100-giac-1.js |
| casKind | 4183 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4202 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4214 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4224 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4234 | 10 | — | 0100-giac-1.js |
| casHint | 4245 | 13 | — | 0100-giac-1.js |
| casLoad | 4261 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4265 | 9 | — | 0100-giac-1.js |
| casFailText | 4276 | 1 | — | 0100-giac-1.js |
| casPlain | 4283 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4284 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4289 | 6 | — | 0100-giac-1.js |
| casSame | 4297 | 5 | — | 0100-giac-1.js |
| casNum | 4318 | 6 | — | 0100-giac-1.js |
| casClose | 4326 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4331 | 1 | — | 0100-giac-1.js |
| listOf | 4332 | 1 | — | 0100-giac-1.js |
| casCheck | 4333 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4441 | 5 | — | 0100-giac-1.js |
| casDefinite | 4451 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4503 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4535 | 23 | — | 0100-giac-1.js |
| topSplit | 4559 | 9 | — | 0100-giac-1.js |
| casAngled | 4574 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4580 | 12 | — | 0100-giac-1.js |
| casTry | 4592 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4727 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4746 | 65 | — | 0100-giac-1.js |
| topArgs | 4812 | 10 | — | 0100-giac-1.js |
| engineForm | 4826 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4827 | 75 | — | 0100-giac-1.js |
| exactAgain | 4913 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4924 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4961 | 15 | — | 0100-giac-1.js |
| quantityName | 4976 | 1 | — | 0100-giac-1.js |
| dimText | 4978 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4990 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4995 | 25 | — | 0100-giac-1.js |
| showPreview | 5028 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5040 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5041 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5042 | 36 | — | 0100-giac-1.js |
| inchHint | 5081 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5092 | 1 | — | 0100-giac-1.js |
| symbolNote | 5095 | 20 | — | 0100-giac-1.js |
| inchNote | 5115 | 11 | — | 0100-giac-1.js |
| cutMessage | 5127 | 6 | — | 0100-giac-1.js |
| commit | 5145 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5157 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5422 | 1 | — | 0100-giac-1.js |
| keptStale | 5423 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5425 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5429 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5436 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5480 | 19 | — | 0100-giac-1.js |
| releaseKept | 5501 | 31 | kept | 0100-giac-1.js |
| keptCut | 5538 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5586 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5610 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5620 | 16 | — | 0100-giac-1.js |
| definitionMade | 5636 | 27 | — | 0100-giac-1.js |
| setInput | 5663 | 8 | — | 0100-giac-1.js |
| hasAns | 5677 | 1 | — | 0110-giac-2.js |
| ansResolved | 5678 | 13 | — | 0110-giac-2.js |
| ansAgain | 5696 | 22 | ansLater | 0110-giac-2.js |
| announce | 5741 | 7 | — | 0110-giac-2.js |
| formBoxes | 5774 | 1 | — | 0110-giac-2.js |
| cfRow | 5776 | 1 | — | 0110-giac-2.js |
| cfCol | 5777 | 1 | — | 0110-giac-2.js |
| cfOp | 5778 | 1 | — | 0110-giac-2.js |
| cfBig | 5779 | 1 | — | 0110-giac-2.js |
| cfT | 5780 | 1 | — | 0110-giac-2.js |
| cfLbl | 5781 | 1 | — | 0110-giac-2.js |
| textWidth | 5881 | 1 | — | 0110-giac-2.js |
| cfTeX | 5883 | 1 | — | 0110-giac-2.js |
| renderTeX | 5884 | 4 | — | 0110-giac-2.js |
| scanBox | 5892 | 11 | — | 0110-giac-2.js |
| boxText | 5904 | 5 | — | 0110-giac-2.js |
| isName | 5909 | 1 | — | 0110-giac-2.js |
| asUnknown | 5912 | 5 | — | 0110-giac-2.js |
| formUnknown | 5920 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5922 | 9 | — | 0110-giac-2.js |
| formVar | 5932 | 5 | — | 0110-giac-2.js |
| formValue | 5937 | 10 | — | 0110-giac-2.js |
| eqNames | 5948 | 4 | — | 0110-giac-2.js |
| countEq | 5952 | 1 | — | 0110-giac-2.js |
| formProblems | 5954 | 36 | — | 0110-giac-2.js |
| formMissing | 5991 | 9 | — | 0110-giac-2.js |
| openForm | 6001 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6124 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6186 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6210 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6260 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6264 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6299 | 7 | — | 0110-giac-2.js |
| showCellPos | 6306 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6311 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6339 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6349 | 1 | — | 0110-giac-2.js |
| buildEquations | 6350 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6384 | 2 | — | 0110-giac-2.js |
| removeEquation | 6386 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6397 | 6 | — | 0110-giac-2.js |
| eqSide | 6404 | 5 | — | 0110-giac-2.js |
| solveExpr | 6409 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6423 | 4 | — | 0110-giac-2.js |
| closeForm | 6427 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6439 | 4 | — | 0110-giac-2.js |
| focusBox | 6446 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6455 | 11 | — | 0110-giac-2.js |
| formEnter | 6469 | 17 | — | 0110-giac-2.js |
| formChanged | 6486 | 67 | — | 0110-giac-2.js |
| revealResult | 6557 | 14 | — | 0110-giac-2.js |
| formInsert | 6572 | 17 | — | 0110-giac-2.js |
| formCalculate | 6589 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6622 | 8 | — | 0110-giac-2.js |
| formRestore | 6630 | 8 | — | 0110-giac-2.js |
| formRemember | 6639 | 19 | — | 0110-giac-2.js |
| keepDraft | 6661 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6666 | 5 | — | 0110-giac-2.js |
| formStep | 6672 | 14 | — | 0110-giac-2.js |
| formClear | 6686 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6697 | 23 | — | 0110-giac-2.js |
| matrixCells | 6721 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6731 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6744 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6761 | 11 | — | 0110-giac-2.js |
| pasteValue | 6774 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6782 | 10 | — | 0110-giac-2.js |
| pastedValues | 6793 | 12 | — | 0110-giac-2.js |
| pasteText | 6807 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6813 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6880 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6889 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6918 | 27 | — | 0110-giac-2.js |
| parseBlock | 6945 | 17 | — | 0110-giac-2.js |
| formPaste | 6962 | 42 | — | 0110-giac-2.js |
| splitTop | 7006 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7017 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7060 | 8 | — | 0110-giac-2.js |
| hasX | 7074 | 1 | — | 0110-giac-2.js |
| hasVar | 7075 | 1 | — | 0110-giac-2.js |
| r6 | 7076 | 1 | — | 0110-giac-2.js |
| eqVars | 7077 | 4 | — | 0110-giac-2.js |
| formGraphable | 7081 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7101 | 11 | — | 0110-giac-2.js |
| around | 7112 | 1 | — | 0110-giac-2.js |
| pairText | 7113 | 1 | — | 0110-giac-2.js |
| formGraph | 7114 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7198 | 11 | — | 0120-giac-3.js |
| plotSystem | 7210 | 15 | — | 0120-giac-3.js |
| matrixRows | 7236 | 15 | — | 0120-giac-3.js |
| graphRoute | 7251 | 32 | — | 0120-giac-3.js |
| graphOf | 7283 | 23 | — | 0120-giac-3.js |
| graphLabel | 7307 | 2 | — | 0120-giac-3.js |
| plottable | 7314 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7323 | 1 | — | 0120-giac-3.js |
| beforeClose | 7325 | 4 | — | 0120-giac-3.js |
| selectBox | 7331 | 17 | — | 0120-giac-3.js |
| firstPart | 7350 | 5 | — | 0120-giac-3.js |
| referenceParts | 7368 | 1 | — | 0120-giac-3.js |
| referenceText | 7369 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7370 | 1 | — | 0120-giac-3.js |
| lineRefs | 7372 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7373 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7395 | 16 | — | 0120-giac-3.js |
| rowValue | 7441 | 7 | — | 0120-giac-3.js |
| insertText | 7451 | 7 | — | 0120-giac-3.js |
| wrapValue | 7458 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7472 | 7 | — | 0120-giac-3.js |
| roundHowText | 7480 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7486 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7511 | 4 | — | 0120-giac-3.js |
| halfUlp | 7516 | 5 | — | 0120-giac-3.js |
| keptValue | 7528 | 7 | — | 0120-giac-3.js |
| applyUnc | 7537 | 10 | — | 0120-giac-3.js |
| settlePM | 7551 | 1 | — | 0120-giac-3.js |
| settleUnc | 7556 | 21 | — | 0120-giac-3.js |
| pmRight | 7595 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7596 | 1 | — | 0120-giac-3.js |
| lossKind | 7597 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7612 | 1 | — | 0120-giac-3.js |
| lossFound | 7615 | 17 | — | 0120-giac-3.js |
| settleLoss | 7634 | 31 | — | 0120-giac-3.js |
| lossPreview | 7667 | 6 | — | 0120-giac-3.js |
| decParts | 7675 | 6 | — | 0120-giac-3.js |
| sigDigits | 7682 | 1 | — | 0120-giac-3.js |
| roundSig | 7684 | 12 | — | 0120-giac-3.js |
| decAgree | 7697 | 7 | — | 0120-giac-3.js |
| curPrecision | 7705 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7709 | 1 | — | 0120-giac-3.js |
| ansBack | 7725 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7743 | 1 | — | 0120-giac-3.js |
| bigGet | 7749 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7752 | 1 | — | 0120-giac-3.js |
| bigTried | 7753 | 1 | — | 0120-giac-3.js |
| hpGet | 7754 | 1 | — | 0120-giac-3.js |
| selUnc | 7758 | 5 | — | 0120-giac-3.js |
| lineUsable | 7764 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7766 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7770 | 5 | — | 0120-giac-3.js |
| refApprox | 7776 | 12 | — | 0120-giac-3.js |
| refineRefs | 7792 | 31 | — | 0120-giac-3.js |
| askExact | 7829 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7836 | 8 | — | 0120-giac-3.js |
| knowSure | 7846 | 17 | — | 0120-giac-3.js |
| sureRefs | 7864 | 1 | — | 0120-giac-3.js |
| lineAgain | 7870 | 1 | — | 0120-giac-3.js |
| bigExact | 7871 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7913 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7925 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7931 | 4 | — | 0120-giac-3.js |
| insertResult | 7936 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7974 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7983 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7985 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7991 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7992 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8000 | 1 | — | 0120-giac-3.js |
| renderHistory | 8008 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8047 | 4 | — | 0120-giac-3.js |
| drawOlder | 8051 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8066 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8070 | 12 | — | 0120-giac-3.js |
| historyItem | 8083 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8146 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8172 | 16 | — | 0120-giac-3.js |
| oneItems | 8194 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8195 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8196 | 11 | — | 0120-giac-3.js |
| oneLines | 8207 | 14 | — | 0120-giac-3.js |
| edgeFade | 8223 | 6 | — | 0120-giac-3.js |
| fadeSel | 8233 | 1 | — | 0120-giac-3.js |
| fadesIn | 8234 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8247 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8256 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8282 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8333 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8334 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8342 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8376 | 92 | — | 0120-giac-3.js |
| functionOfX | 8471 | 8 | — | 0120-giac-3.js |
| outerParens | 8480 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8499 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8558 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8568 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8578 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8591 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8595 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8607 | 10 | — | 0130-next-steps-and-details-1.js |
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
| loadCatalog | 11921 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11956 | 7 | — | 0170-catalogs.js |
| catName | 12000 | 1 | — | 0170-catalogs.js |
| openCatalog | 12119 | 73 | — | 0170-catalogs.js |
| catalogRow | 12192 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12225 | 11 | — | 0170-catalogs.js |
| useItem | 12236 | 5 | — | 0170-catalogs.js |
| unitText | 12278 | 5 | — | 0170-catalogs.js |
| loadSugData | 12283 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12290 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12318 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12334 | 15 | — | 0170-catalogs.js |
| unitsIn | 12351 | 14 | — | 0170-catalogs.js |
| unitNote | 12365 | 1 | — | 0170-catalogs.js |
| conversionChips | 12367 | 13 | — | 0170-catalogs.js |
| nameChips | 12382 | 40 | — | 0170-catalogs.js |
| unitCategory | 12423 | 4 | — | 0170-catalogs.js |
| showSuggest | 12427 | 11 | — | 0170-catalogs.js |
| applySuggest | 12439 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12460 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12502 | 62 | — | 0170-catalogs.js |
| argContext | 12569 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12587 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12623 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12651 | 1 | — | 0180-plot.js |
| topParts | 12653 | 12 | — | 0180-plot.js |
| topEquals | 12666 | 9 | — | 0180-plot.js |
| lineItems | 12678 | 28 | — | 0180-plot.js |
| equal2dKey | 12710 | 1 | — | 0180-plot.js |
| equal2dFor | 12711 | 9 | — | 0180-plot.js |
| plotItems | 12720 | 7 | — | 0180-plot.js |
| itemDefines | 12730 | 1 | — | 0180-plot.js |
| boxKind | 12744 | 1 | — | 0180-plot.js |
| tRange | 12746 | 1 | — | 0180-plot.js |
| sampleCurve | 12748 | 27 | — | 0180-plot.js |
| marchCells | 12777 | 48 | — | 0180-plot.js |
| gridAxis | 12825 | 1 | — | 0180-plot.js |
| computeImplicit | 12827 | 50 | — | 0180-plot.js |
| implicitWindow | 12878 | 8 | — | 0180-plot.js |
| shownExpr | 12889 | 1 | — | 0180-plot.js |
| setItems | 12890 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12931 | 1 | — | 0190-sliders.js |
| sliderLetters | 12933 | 13 | — | 0190-sliders.js |
| withSliders | 12947 | 4 | — | 0190-sliders.js |
| sliderOf | 12954 | 9 | — | 0190-sliders.js |
| sliderSet | 12963 | 5 | — | 0190-sliders.js |
| sliderValues | 12968 | 5 | — | 0190-sliders.js |
| sliderShown | 12973 | 1 | — | 0190-sliders.js |
| sliderBox | 12976 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13102 | 22 | — | 0190-sliders.js |
| sliderGif | 13126 | 39 | — | 0190-sliders.js |
| frameWithBand | 13166 | 12 | — | 0190-sliders.js |
| closedCurve | 13180 | 6 | — | 0190-sliders.js |
| selfCrossings | 13192 | 35 | — | 0190-sliders.js |
| crossesItself | 13227 | 38 | — | 0190-sliders.js |
| overlapShare | 13268 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13304 | 1 | — | 0190-sliders.js |
| curveValue | 13305 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13321 | 23 | — | 0190-sliders.js |
| computeCurves | 13344 | 12 | — | 0190-sliders.js |
| curvesBox | 13357 | 8 | — | 0190-sliders.js |
| drawCurves | 13365 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13385 | 10 | — | 0190-sliders.js |
| openPlot | 13395 | 200 | — | 0190-sliders.js |
| openPlotWith | 13603 | 30 | — | 0190-sliders.js |
| askEngine | 13639 | 4 | — | 0190-sliders.js |
| numValue | 13647 | 4 | — | 0190-sliders.js |
| exactText | 13652 | 4 | — | 0190-sliders.js |
| applyPending | 13657 | 45 | — | 0190-sliders.js |
| compute | 13702 | 92 | — | 0190-sliders.js |
| autoView | 13794 | 50 | — | 0190-sliders.js |
| ctlRoom | 13845 | 4 | — | 0190-sliders.js |
| withoutRoom | 13850 | 5 | — | 0190-sliders.js |
| gifRoom | 13856 | 5 | — | 0190-sliders.js |
| niceStep | 13861 | 6 | — | 0190-sliders.js |
| engineNum | 13868 | 3 | — | 0190-sliders.js |
| fmt | 13872 | 7 | — | 0190-sliders.js |
| gridValues | 13881 | 8 | — | 0190-sliders.js |
| viewOk | 13890 | 4 | — | 0190-sliders.js |
| draw | 13894 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14005 | 27 | — | 0190-sliders.js |
| shortValue | 14034 | 10 | — | 0190-sliders.js |
| zoom | 14044 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14075 | 134 | — | 0190-sliders.js |
| showPoint | 14209 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14235 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14284 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14285 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14290 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14306 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14310 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14311 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14326 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14355 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14365 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14386 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14438 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14445 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14454 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14465 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14476 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14487 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14512 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14527 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14548 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14562 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14581 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14601 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14614 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14643 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14648 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14669 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14671 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14690 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14713 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14719 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14727 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14746 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14777 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14789 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14802 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14804 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14809 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14815 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14816 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14818 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14819 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14826 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14844 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14871 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14939 | 56 | — | 0230-area.js |
| syncAreaBox | 14996 | 8 | — | 0230-area.js |
| setAreaOpen | 15006 | 11 | — | 0230-area.js |
| revToggled | 15019 | 11 | — | 0230-area.js |
| revFailed | 15038 | 6 | — | 0230-area.js |
| revLit | 15044 | 1 | — | 0230-area.js |
| revTo3d | 15045 | 25 | — | 0230-area.js |
| revHint | 15072 | 13 | — | 0230-area.js |
| revReady | 15087 | 7 | — | 0230-area.js |
| buildShapes | 15098 | 27 | — | 0230-area.js |
| buildShapes2d | 15125 | 1 | — | 0230-area.js |
| drawShape2d | 15128 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15139 | 19 | — | 0230-area.js |
| areaG | 15158 | 1 | — | 0230-area.js |
| areaTyped | 15162 | 1 | — | 0230-area.js |
| areaPairChanged | 15163 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15230 | 16 | — | 0230-area.js |
| findCrossings | 15250 | 34 | — | 0230-area.js |
| crossingsOver | 15287 | 12 | — | 0230-area.js |
| niceNumber | 15301 | 14 | — | 0230-area.js |
| short | 15315 | 1 | — | 0230-area.js |
| numberPart | 15317 | 4 | — | 0230-area.js |
| splitRoots | 15322 | 8 | — | 0230-area.js |
| computeArea | 15333 | 10 | — | 0230-area.js |
| areaKey | 15344 | 4 | — | 0230-area.js |
| showAreaMode | 15348 | 7 | — | 0230-area.js |
| setAreaMode | 15355 | 11 | — | 0230-area.js |
| revealArea | 15367 | 9 | — | 0230-area.js |
| computeAreaOnly | 15377 | 75 | — | 0230-area.js |
| seriesY | 15454 | 11 | — | 0230-area.js |
| drawArea | 15465 | 88 | — | 0230-area.js |
| fmtK | 15554 | 5 | — | 0230-area.js |
| revState | 15560 | 4 | — | 0230-area.js |
| revUndoable | 15564 | 12 | — | 0230-area.js |
| revRestore | 15576 | 7 | — | 0230-area.js |
| revOpen | 15584 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15603 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15604 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15606 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15611 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15623 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15626 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15640 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15674 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15681 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15689 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15709 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15719 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15723 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15778 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15780 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15918 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15945 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16026 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16170 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16202 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16215 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16231 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16232 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16234 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16246 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16259 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16266 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16270 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16281 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16487 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16504 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16670 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16688 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16691 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16715 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16735 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16742 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16767 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16780 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16846 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16960 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16995 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17008 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17038 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17060 | 1 | — | 0260-volume.js |
| shapeTo3d | 17062 | 7 | — | 0260-volume.js |
| buildVolume3d | 17069 | 143 | — | 0260-volume.js |
| volumeAuto | 17214 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17226 | 6 | — | 0260-volume.js |
| drawSphere | 17234 | 25 | — | 0260-volume.js |
| clearVolume | 17260 | 8 | — | 0260-volume.js |
| setVolumeShade | 17270 | 15 | — | 0260-volume.js |
| solidNow | 17293 | 7 | — | 0260-volume.js |
| showSolidValues | 17300 | 17 | — | 0260-volume.js |
| solidRefresh | 17318 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17323 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17330 | 30 | — | 0260-volume.js |
| volumeSetup | 17361 | 10 | — | 0260-volume.js |
| realRegion | 17381 | 10 | — | 0260-volume.js |
| findRealRegion | 17391 | 58 | — | 0260-volume.js |
| signChanges | 17450 | 9 | — | 0260-volume.js |
| polar | 17459 | 1 | — | 0260-volume.js |
| regionExpr | 17462 | 6 | — | 0260-volume.js |
| regionNumeric | 17470 | 10 | — | 0260-volume.js |
| regionDigits | 17481 | 1 | — | 0260-volume.js |
| regionExact | 17487 | 1 | — | 0260-volume.js |
| regionIntegral | 17490 | 9 | — | 0260-volume.js |
| aboutValue | 17500 | 1 | — | 0260-volume.js |
| computeVolume | 17503 | 32 | — | 0260-volume.js |
| encOffer | 17538 | 9 | — | 0260-volume.js |
| computeSurface | 17549 | 64 | — | 0260-volume.js |
| encD | 17636 | 1 | — | 0260-volume.js |
| encGrid | 17638 | 5 | — | 0260-volume.js |
| encParts | 17644 | 22 | — | 0260-volume.js |
| encEdge | 17668 | 14 | — | 0260-volume.js |
| nearSimples | 17683 | 12 | — | 0260-volume.js |
| nearSimple | 17695 | 1 | — | 0260-volume.js |
| shiftSq | 17697 | 1 | — | 0260-volume.js |
| encValues | 17699 | 1 | — | 0260-volume.js |
| encRound | 17701 | 39 | — | 0260-volume.js |
| encRect | 17742 | 33 | — | 0260-volume.js |
| encSum | 17777 | 28 | — | 0260-volume.js |
| encNumeric | 17807 | 6 | — | 0260-volume.js |
| encText | 17814 | 12 | — | 0260-volume.js |
| encExpr | 17828 | 13 | — | 0260-volume.js |
| encIntegral | 17843 | 20 | — | 0260-volume.js |
| encRegion | 17866 | 34 | — | 0260-volume.js |
| computeEnclosed | 17901 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17991 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17992 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18005 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18017 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18038 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18040 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18139 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18211 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18228 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18228 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18230 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18237 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18252 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18260 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18266 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18300 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18310 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18322 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18406 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18412 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18421 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18494 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18496 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18505 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18530 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18561 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18627 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18647 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18660 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18671 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18672 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18678 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18728 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18729 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18735 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18759 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18768 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18799 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18806 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18809 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18816 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18834 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18838 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18861 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18868 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18873 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18874 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19057 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19070 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19120 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19128 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19144 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19178 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19196 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19197 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19204 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19210 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19222 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19227 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19242 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19261 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19282 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19332 | 10 | — | 0290-3d-plot-1.js |
| labText | 19343 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19346 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19347 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19358 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19373 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19378 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19397 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19412 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19441 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19443 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19445 | 1 | — | 0290-3d-plot-1.js |
| digits | 19447 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19457 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19461 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19468 | 29 | — | 0290-3d-plot-1.js |
| digText | 19498 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19507 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19509 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19511 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19515 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19527 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19607 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19616 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19632 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19639 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19808 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19835 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19864 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19885 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19897 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19910 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19923 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19983 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19986 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20015 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20093 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20124 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20166 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20212 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20219 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20225 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20234 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20239 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20245 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20246 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20247 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20251 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20252 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20253 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20261 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20313 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20337 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20394 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20424 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20455 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20479 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20486 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20541 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20548 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20759 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20778 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20821 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20824 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20825 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20827 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20831 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20837 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20952 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21001 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21021 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21156 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21169 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21226 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21347 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21512 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21555 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21755 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21776 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21778 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21789 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21808 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21839 | 1 | — | 0310-3d-plot-3.js |
| pp | 21841 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21844 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21851 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21861 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21868 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21906 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21946 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21954 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21961 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21991 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21993 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22000 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22017 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22031 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22106 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22221 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22291 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22320 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22373 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22398 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22457 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22469 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22721 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22725 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23508 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23521 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23542 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23573 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23796 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23805 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23812 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23818 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23830 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23876 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23890 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23933 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23957 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23978 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23993 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24013 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24038 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24048 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24071 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24084 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24110 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24640 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24646 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24648 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24667 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24725 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24729 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24735 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24743 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24755 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24957 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24960 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24963 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24964 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24965 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24991 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24998 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25010 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25019 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25039 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25062 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25068 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25072 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25091 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25129 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25173 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25207 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25209 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25210 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25216 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25218 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25230 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25243 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25255 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25266 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25285 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25298 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25320 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25327 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25339 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25344 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25389 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25417 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25432 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25469 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25537 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25750 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25775 | 14 | — | 0380-user-definitions.js |
| noteNames | 25790 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25806 | 26 | — | 0380-user-definitions.js |
| renameDef | 25836 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25845 | 1 | — | 0380-user-definitions.js |
| openDefs | 25846 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25993 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26001 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26020 | 9 | — | 0390-exchange-rates.js |
| openRates | 26029 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26063 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26073 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26074 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26083 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26094 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26104 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26148 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26169 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26181 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26194 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26207 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26208 | 28 | — | 0400-history-search-selection.js |
| selKey | 26241 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26242 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26266 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26291 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26299 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26327 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26335 | 12 | — | 0400-history-search-selection.js |
| selMore | 26347 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26420 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26425 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26437 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26438 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26454 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26463 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26488 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26513 | 12 | — | 0410-memory-keys.js |
| showMemory | 26525 | 6 | — | 0410-memory-keys.js |
| memOp | 26537 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26554 | 3 | — | 0410-memory-keys.js |
| memAdd | 26557 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26607 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26624 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26634 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26640 | 5 | — | 0420-what-is-new.js |
| closeNews | 26647 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26648 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26693 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26716 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26717 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26720 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26731 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26733 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26762 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26772 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26777 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26786 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26836 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26838 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26854 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26863 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26872 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26890 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26912 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26930 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26939 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26956 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26959 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26965 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26974 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26984 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26995 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27019 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27040 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27041 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27055 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27061 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27067 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27082 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27186 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27193 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27221 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27227 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27236 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27243 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27252 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27257 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27262 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27263 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27264 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27273 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27278 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27289 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27296 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27320 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27323 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27340 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27371 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27378 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27381 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27384 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27388 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27399 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27418 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27637 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27655 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27657 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27665 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27668 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27677 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27684 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27691 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27719 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27720 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27724 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27736 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27750 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27812 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27845 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27934 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27947 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27980 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28043 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28045 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28081 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28091 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28114 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28127 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28141 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28202 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28212 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28222 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28325 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28400 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28450 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28523 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28563 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28568 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28574 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28632 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28639 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28641 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28662 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28663 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28665 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28669 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28715 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28730 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28734 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28740 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28746 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28792 | 1 | — | 0450-conversion.js |
| fuelFrom | 28793 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28796 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28815 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28817 | 5 | — | 0460-statistics-1.js |
| statNum | 28823 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28838 | 5 | — | 0460-statistics-1.js |
| statVal | 28847 | 4 | — | 0460-statistics-1.js |
| statPlain | 28859 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28870 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28882 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28894 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28907 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28914 | 4 | — | 0460-statistics-1.js |
| statMedian | 28924 | 1 | — | 0460-statistics-1.js |
| statSum | 28928 | 5 | — | 0460-statistics-1.js |
| statOne | 28934 | 17 | — | 0460-statistics-1.js |
| allSame | 28954 | 1 | — | 0460-statistics-1.js |
| statLine | 28957 | 17 | — | 0460-statistics-1.js |
| statR2 | 28976 | 10 | — | 0460-statistics-1.js |
| statModels | 28987 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29106 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29116 | 14 | — | 0460-statistics-1.js |
| slipKey | 29158 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29160 | 155 | — | 0460-statistics-1.js |
| importDecode | 29330 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29347 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29368 | 7 | — | 0460-statistics-1.js |
| importParse | 29376 | 33 | — | 0460-statistics-1.js |
| importFailText | 29409 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29420 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29435 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29510 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29534 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29540 | 2 | — | 0460-statistics-1.js |
| noteWord | 29544 | 1 | — | 0460-statistics-1.js |
| noteUses | 29546 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29560 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30236 | 9 | — | 0460-statistics-1.js |
| DISTS | 30246 | 7 | — | 0460-statistics-1.js |
| distCheck | 30255 | 7 | — | 0460-statistics-1.js |
| distPdf | 30263 | 14 | — | 0460-statistics-1.js |
| distMoments | 30298 | 7 | — | 0470-statistics-2.js |
| distRange | 30305 | 8 | — | 0470-statistics-2.js |
| distExpr | 30319 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30336 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30379 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30407 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30423 | 8 | — | 0470-statistics-2.js |
| tickNum | 30431 | 1 | — | 0470-statistics-2.js |
| binStep | 30435 | 10 | — | 0470-statistics-2.js |
| statPoly | 30446 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30467 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30469 | 1 | — | 0470-statistics-2.js |
| statsNow | 30475 | 1 | — | 0470-statistics-2.js |
| statsWith | 30482 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30494 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30517 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30531 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31269 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31646 | 1 | — | 0480-tools-1.js |
| toolMatches | 31647 | 6 | — | 0480-tools-1.js |
| toolTexts | 31658 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31671 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31680 | 4 | — | 0480-tools-1.js |
| toolMoment | 31689 | 1 | — | 0480-tools-1.js |
| toolCopy | 31690 | 1 | — | 0480-tools-1.js |
| toolKeep | 31691 | 1 | — | 0480-tools-1.js |
| toolMemo | 31693 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31694 | 1 | — | 0480-tools-1.js |
| itApi | 31695 | 8 | — | 0480-tools-1.js |
| loadCAD | 31704 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31710 | 4 | — | 0480-tools-1.js |
| cadApi | 31714 | 12 | — | 0480-tools-1.js |
| openCAD | 31726 | 4 | — | 0480-tools-1.js |
| pickCad | 31732 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31757 | 8 | — | 0480-tools-1.js |
| cadArrived | 31765 | 26 | — | 0480-tools-1.js |
| loadAR | 31792 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31795 | 4 | — | 0480-tools-1.js |
| arApi | 31801 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31808 | 3 | — | 0480-tools-1.js |
| loadTech | 31814 | 4 | — | 0480-tools-1.js |
| jsonOf | 31818 | 1 | — | 0480-tools-1.js |
| techApi | 31819 | 23 | — | 0480-tools-1.js |
| openTech | 31842 | 3 | — | 0480-tools-1.js |
| addToolLine | 31847 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31861 | 1 | — | 0480-tools-1.js |
| itKindOf | 31866 | 15 | — | 0480-tools-1.js |
| itWork | 31881 | 4 | — | 0480-tools-1.js |
| itPreview | 31886 | 8 | — | 0480-tools-1.js |
| itCommit | 31895 | 8 | — | 0480-tools-1.js |
| updateItBand | 31906 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31922 | 3 | — | 0480-tools-1.js |
| useTool | 31925 | 11 | — | 0480-tools-1.js |
| toolRow | 31936 | 5 | — | 0480-tools-1.js |
| openTools | 31941 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32007 | 2 | — | 0480-tools-1.js |
| PV | 32010 | 23 | — | 0480-tools-1.js |
| PHYS | 32035 | 144 | — | 0480-tools-1.js |
| sigDigits | 32180 | 8 | — | 0480-tools-1.js |
| sigRound | 32190 | 13 | — | 0480-tools-1.js |
| unitShow | 32204 | 1 | — | 0480-tools-1.js |
| supNum | 32205 | 1 | — | 0480-tools-1.js |
| unitDim | 32208 | 8 | — | 0480-tools-1.js |
| physValue | 32218 | 11 | — | 0480-tools-1.js |
| physParse | 32230 | 6 | — | 0480-tools-1.js |
| physSolve | 32237 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32277 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32478 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32479 | 1 | — | 0480-tools-1.js |
| prRng | 32482 | 5 | — | 0480-tools-1.js |
| prGcd | 32487 | 1 | — | 0480-tools-1.js |
| prQ | 32488 | 1 | — | 0480-tools-1.js |
| prQtext | 32489 | 1 | — | 0480-tools-1.js |
| prPoly | 32492 | 9 | — | 0480-tools-1.js |
| prMake | 32502 | 75 | — | 0480-tools-1.js |
| prSteps | 32578 | 1 | — | 0480-tools-1.js |
| prAsk | 32579 | 6 | — | 0480-tools-1.js |
| prAnswer | 32586 | 8 | — | 0480-tools-1.js |
| prParts | 32595 | 7 | — | 0480-tools-1.js |
| prJudge | 32603 | 23 | — | 0480-tools-1.js |
| prHint | 32627 | 11 | — | 0480-tools-1.js |
| prRedo | 32638 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32639 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32640 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32644 | 2 | — | 0480-tools-1.js |
| prIsIT | 32646 | 1 | — | 0480-tools-1.js |
| prSub | 32647 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32648 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32649 | 76 | — | 0480-tools-1.js |
| prAskIT | 32725 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32751 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32763 | 18 | — | 0480-tools-1.js |
| prHintIT | 32782 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32810 | 32 | — | 0480-tools-1.js |
| itGoName | 32958 | 6 | — | 0490-tools-2.js |
| itGo | 32964 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32969 | 23 | — | 0490-tools-2.js |
| openITIndex | 32992 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33006 | 13 | — | 0490-tools-2.js |
| prPrint | 33019 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33029 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33139 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33223 | 1 | — | 0490-tools-2.js |
| cardOf | 33232 | 1 | — | 0490-tools-2.js |
| levelName | 33233 | 1 | — | 0490-tools-2.js |
| openLearn | 33234 | 30 | — | 0490-tools-2.js |
| cardGraph | 33265 | 34 | — | 0490-tools-2.js |
| cardExample | 33303 | 18 | — | 0490-tools-2.js |
| cardSection | 33321 | 1 | — | 0490-tools-2.js |
| symLearned | 33338 | 1 | — | 0490-tools-2.js |
| symDictInto | 33339 | 26 | — | 0490-tools-2.js |
| symExample | 33369 | 7 | — | 0490-tools-2.js |
| symSlider | 33377 | 25 | — | 0490-tools-2.js |
| openSymCard | 33403 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33430 | 33 | — | 0490-tools-2.js |
| openCard | 33464 | 34 | — | 0490-tools-2.js |
| autoArgs | 33499 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33509 | 27 | — | 0490-tools-2.js |
| keyWhere | 33540 | 8 | — | 0490-tools-2.js |
| howShown | 33548 | 1 | — | 0490-tools-2.js |
| howGo | 33549 | 1 | — | 0490-tools-2.js |
| howRow | 33550 | 9 | — | 0490-tools-2.js |
| cardForLine | 33560 | 24 | — | 0490-tools-2.js |
| cardKeys | 33585 | 1 | — | 0490-tools-2.js |
| cardHow | 33590 | 7 | — | 0490-tools-2.js |
| lsE | 33598 | 1 | — | 0490-tools-2.js |
| lsS | 33599 | 1 | — | 0490-tools-2.js |
| lessonFill | 33610 | 10 | — | 0490-tools-2.js |
| prHow | 33621 | 1 | — | 0490-tools-2.js |
| unitSheet | 33624 | 10 | — | 0490-tools-2.js |
| newestLine | 33637 | 1 | — | 0490-tools-2.js |
| openToolId | 33638 | 1 | — | 0490-tools-2.js |
| open3dTry | 33639 | 7 | — | 0490-tools-2.js |
| needLine | 33646 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33647 | 36 | — | 0490-tools-2.js |
| openAppCard | 33683 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33702 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33707 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33715 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33727 | 8 | — | 0500-lists.js |
| openLists | 33735 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33745 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33811 | 2 | — | 0510-result-actions.js |
| copyActs | 33813 | 1 | — | 0510-result-actions.js |
| valueSheet | 33814 | 6 | — | 0510-result-actions.js |
| resultSheet | 33828 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33841 | 7 | — | 0510-result-actions.js |
| keepResult | 33855 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34028 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34233 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34270 | 10 | — | 0520-settings.js |
| fitBar | 34286 | 8 | — | 0520-settings.js |
| fitEntry | 34304 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34320 | 10 | — | 0520-settings.js |
| precisionSheet | 34331 | 14 | — | 0520-settings.js |
| cycle | 34345 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34371 | 5 | — | 0530-about.js |
| shareApp | 34377 | 6 | — | 0530-about.js |
| sendFeedback | 34385 | 9 | — | 0530-about.js |
| openAbout | 34394 | 51 | — | 0530-about.js |
| loadLicenses | 34446 | 10 | — | 0530-about.js |
| openLicenses | 34456 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34486 | 1 | — | 0540-pro.js |
| proPrompt | 34492 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34529 | 5 | — | 0540-pro.js |
| openTerms | 34537 | 1 | — | 0540-pro.js |
| cautionLine | 34543 | 4 | — | 0540-pro.js |
| joinSentences | 34548 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34553 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34565 | 1 | — | 0540-pro.js |
| PRO_LINE | 34567 | 24 | — | 0540-pro.js |
| PRO_INFO | 34592 | 32 | — | 0540-pro.js |
| proFeatures | 34628 | 7 | — | 0540-pro.js |
| proIco | 34658 | 6 | — | 0540-pro.js |
| freeFeatures | 34665 | 6 | — | 0540-pro.js |
| openPro | 34671 | 7 | — | 0540-pro.js |
| proStrip | 34682 | 18 | — | 0540-pro.js |
| fillPro | 34700 | 78 | — | 0540-pro.js |
| buyPro | 34778 | 4 | — | 0540-pro.js |
| restorePro | 34782 | 5 | — | 0540-pro.js |
| proChanged | 34788 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34804 | 30 | — | 0550-export.js |
| plainNumber | 34839 | 4 | — | 0550-export.js |
| clearHistImport | 34851 | 4 | histImport | 0550-export.js |
| importHistory | 34855 | 6 | histImport | 0550-export.js |
| csvContext | 34876 | 6 | — | 0550-export.js |
| readContext | 34882 | 13 | — | 0550-export.js |
| mapSnapshot | 34895 | 1 | — | 0550-export.js |
| fitFormOk | 34900 | 1 | — | 0550-export.js |
| histArith | 34906 | 28 | — | 0550-export.js |
| histValueOk | 34934 | 1 | — | 0550-export.js |
| histDec | 34942 | 1 | — | 0550-export.js |
| histKindCell | 34950 | 1 | — | 0550-export.js |
| histValueCell | 34957 | 1 | — | 0550-export.js |
| histSolFits | 34960 | 9 | — | 0550-export.js |
| histValueFits | 34972 | 21 | — | 0550-export.js |
| histToolFromFile | 34997 | 15 | — | 0550-export.js |
| histKeyExpr | 35013 | 1 | — | 0550-export.js |
| histFromComma | 35015 | 7 | — | 0550-export.js |
| histFromFile | 35026 | 6 | — | 0550-export.js |
| histExprFromFile | 35035 | 4 | — | 0550-export.js |
| histMinute | 35041 | 1 | — | 0550-export.js |
| histFileSame | 35054 | 23 | — | 0550-export.js |
| histAnswerKey | 35080 | 6 | — | 0550-export.js |
| histSameLine | 35089 | 2 | — | 0550-export.js |
| renumberRead | 35095 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35110 | 6 | — | 0550-export.js |
| parseHistoryFile | 35117 | 91 | — | 0550-export.js |
| histCsvKey | 35233 | 1 | — | 0550-export.js |
| readHistoryFile | 35242 | 85 | histPinned | 0550-export.js |
| historyFileText | 35331 | 1 | — | 0550-export.js |
| exportHistory | 35334 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35365 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35370 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35378 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35388 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35394 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35403 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35421 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35451 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35474 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35481 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35516 | 7 | — | 0570-back-pause.js |
| resetKeys | 35527 | 5 | — | 0570-back-pause.js |
| resetSheet | 35532 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35557 | 12 | — | 0570-back-pause.js |
| undoReady | 35571 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35575 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35577 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35580 | 7 | — | 0570-back-pause.js |
| resetAll | 35587 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35617 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35626 | 23 | — | 0570-back-pause.js |
| defsOf | 35649 | 1 | — | 0570-back-pause.js |
| namesGone | 35651 | 10 | — | 0570-back-pause.js |
| putBackLater | 35664 | 7 | — | 0570-back-pause.js |
| lostSheet | 35673 | 10 | — | 0570-back-pause.js |
| resetUndo | 35683 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35744 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35753 | 4 | — | 0570-back-pause.js |
| plainObj | 35757 | 1 | — | 0570-back-pause.js |
| keptInner | 35759 | 1 | — | 0570-back-pause.js |
| nameOk | 35761 | 1 | — | 0570-back-pause.js |
| textOk | 35762 | 1 | — | 0570-back-pause.js |
| defVarOk | 35763 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35764 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35767 | 2 | — | 0570-back-pause.js |
| backupValue | 35770 | 56 | — | 0570-back-pause.js |
| backupCheck | 35829 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35878 | 4 | — | 0570-back-pause.js |
| utf8Size | 35903 | 10 | — | 0570-back-pause.js |
| megabytes | 35913 | 1 | — | 0570-back-pause.js |
| groupedInt | 35914 | 1 | — | 0570-back-pause.js |
| backupOver | 35916 | 35 | — | 0570-back-pause.js |
| backupData | 35952 | 24 | — | 0570-back-pause.js |
| backupExport | 35976 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36013 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36027 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36045 | 13 | — | 0570-back-pause.js |
| backupArrived | 36059 | 7 | — | 0570-back-pause.js |
| backupSheet | 36067 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36097 | 1 | — | 0570-back-pause.js |
| defineEach | 36099 | 12 | — | 0570-back-pause.js |
| backupApply | 36111 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36160 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36161 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36194 | 3 | — | 0580-boot.js |
| activeSkin | 36197 | 1 | — | 0580-boot.js |
| skinFace | 36199 | 6 | — | 0580-boot.js |
| openSettingAt | 36206 | 8 | — | 0580-boot.js |
| openThemes | 36215 | 5 | — | 0580-boot.js |
| closeSkinTip | 36225 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36226 | 21 | skinTip | 0580-boot.js |
| tellBars | 36250 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36260 | 7 | — | 0580-boot.js |
| addKeyHint | 36268 | 4 | — | 0580-boot.js |
| syncKeyHints | 36272 | 6 | — | 0580-boot.js |
| fitKeyHints | 36280 | 13 | — | 0580-boot.js |
| applyTheme | 36294 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36325 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36349 | 20 | — | 0580-boot.js |
| chooseLanguage | 36372 | 5 | — | 0580-boot.js |
| langAutoLabel | 36378 | 5 | — | 0580-boot.js |
| langAutoNote | 36383 | 1 | — | 0580-boot.js |
| setLanguage | 36384 | 25 | — | 0580-boot.js |
| boot | 36433 | 28 | — | 0580-boot.js |
| startupMark | 36466 | 8 | — | 0580-boot.js |
| startEngine | 36474 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
