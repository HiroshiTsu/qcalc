# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,526、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22720 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30526 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29555 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24105 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22464 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5153 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27413 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25532 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34023 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16276 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13390 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21550 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24750 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32272 | 193 | tools | 0480-tools-1.js |
| openWhole | 8866 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18869 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20543 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31264 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19634 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16499 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21342 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29155 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11174 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25841 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32030 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17064 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16021 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15775 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14070 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21016 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11336 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27647 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10608 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26014 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8002 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26142 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29428 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12247 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36154 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5130 | 3 | 2 | commit, commitWork |
| stopping | 5130 | 3 | 2 | commit, commitWork |
| skinTip | 36219 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5130 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11707 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12247 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34843 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26857 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34356 | 3 | 1 | startEngine |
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
| keptCut | 5533 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5581 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5605 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5615 | 16 | — | 0100-giac-1.js |
| definitionMade | 5631 | 27 | — | 0100-giac-1.js |
| setInput | 5658 | 8 | — | 0100-giac-1.js |
| hasAns | 5672 | 1 | — | 0110-giac-2.js |
| ansResolved | 5673 | 13 | — | 0110-giac-2.js |
| ansAgain | 5691 | 22 | ansLater | 0110-giac-2.js |
| announce | 5736 | 7 | — | 0110-giac-2.js |
| formBoxes | 5769 | 1 | — | 0110-giac-2.js |
| cfRow | 5771 | 1 | — | 0110-giac-2.js |
| cfCol | 5772 | 1 | — | 0110-giac-2.js |
| cfOp | 5773 | 1 | — | 0110-giac-2.js |
| cfBig | 5774 | 1 | — | 0110-giac-2.js |
| cfT | 5775 | 1 | — | 0110-giac-2.js |
| cfLbl | 5776 | 1 | — | 0110-giac-2.js |
| textWidth | 5876 | 1 | — | 0110-giac-2.js |
| cfTeX | 5878 | 1 | — | 0110-giac-2.js |
| renderTeX | 5879 | 4 | — | 0110-giac-2.js |
| scanBox | 5887 | 11 | — | 0110-giac-2.js |
| boxText | 5899 | 5 | — | 0110-giac-2.js |
| isName | 5904 | 1 | — | 0110-giac-2.js |
| asUnknown | 5907 | 5 | — | 0110-giac-2.js |
| formUnknown | 5915 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5917 | 9 | — | 0110-giac-2.js |
| formVar | 5927 | 5 | — | 0110-giac-2.js |
| formValue | 5932 | 10 | — | 0110-giac-2.js |
| eqNames | 5943 | 4 | — | 0110-giac-2.js |
| countEq | 5947 | 1 | — | 0110-giac-2.js |
| formProblems | 5949 | 36 | — | 0110-giac-2.js |
| formMissing | 5986 | 9 | — | 0110-giac-2.js |
| openForm | 5996 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6119 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6181 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6205 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6255 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6259 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6294 | 7 | — | 0110-giac-2.js |
| showCellPos | 6301 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6306 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6334 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6344 | 1 | — | 0110-giac-2.js |
| buildEquations | 6345 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6379 | 2 | — | 0110-giac-2.js |
| removeEquation | 6381 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6392 | 6 | — | 0110-giac-2.js |
| eqSide | 6399 | 5 | — | 0110-giac-2.js |
| solveExpr | 6404 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6418 | 4 | — | 0110-giac-2.js |
| closeForm | 6422 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6434 | 4 | — | 0110-giac-2.js |
| focusBox | 6441 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6450 | 11 | — | 0110-giac-2.js |
| formEnter | 6464 | 17 | — | 0110-giac-2.js |
| formChanged | 6481 | 67 | — | 0110-giac-2.js |
| revealResult | 6552 | 14 | — | 0110-giac-2.js |
| formInsert | 6567 | 17 | — | 0110-giac-2.js |
| formCalculate | 6584 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6617 | 8 | — | 0110-giac-2.js |
| formRestore | 6625 | 8 | — | 0110-giac-2.js |
| formRemember | 6634 | 19 | — | 0110-giac-2.js |
| keepDraft | 6656 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6661 | 5 | — | 0110-giac-2.js |
| formStep | 6667 | 14 | — | 0110-giac-2.js |
| formClear | 6681 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6692 | 23 | — | 0110-giac-2.js |
| matrixCells | 6716 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6726 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6739 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6756 | 11 | — | 0110-giac-2.js |
| pasteValue | 6769 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6777 | 10 | — | 0110-giac-2.js |
| pastedValues | 6788 | 12 | — | 0110-giac-2.js |
| pasteText | 6802 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6808 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6875 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6884 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6913 | 27 | — | 0110-giac-2.js |
| parseBlock | 6940 | 17 | — | 0110-giac-2.js |
| formPaste | 6957 | 42 | — | 0110-giac-2.js |
| splitTop | 7001 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7012 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7055 | 8 | — | 0110-giac-2.js |
| hasX | 7069 | 1 | — | 0110-giac-2.js |
| hasVar | 7070 | 1 | — | 0110-giac-2.js |
| r6 | 7071 | 1 | — | 0110-giac-2.js |
| eqVars | 7072 | 4 | — | 0110-giac-2.js |
| formGraphable | 7076 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7096 | 11 | — | 0110-giac-2.js |
| around | 7107 | 1 | — | 0110-giac-2.js |
| pairText | 7108 | 1 | — | 0110-giac-2.js |
| formGraph | 7109 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7193 | 11 | — | 0120-giac-3.js |
| plotSystem | 7205 | 15 | — | 0120-giac-3.js |
| matrixRows | 7231 | 15 | — | 0120-giac-3.js |
| graphRoute | 7246 | 32 | — | 0120-giac-3.js |
| graphOf | 7278 | 23 | — | 0120-giac-3.js |
| graphLabel | 7302 | 2 | — | 0120-giac-3.js |
| plottable | 7309 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7318 | 1 | — | 0120-giac-3.js |
| beforeClose | 7320 | 4 | — | 0120-giac-3.js |
| selectBox | 7326 | 17 | — | 0120-giac-3.js |
| firstPart | 7345 | 5 | — | 0120-giac-3.js |
| referenceParts | 7363 | 1 | — | 0120-giac-3.js |
| referenceText | 7364 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7365 | 1 | — | 0120-giac-3.js |
| lineRefs | 7367 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7368 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7390 | 16 | — | 0120-giac-3.js |
| rowValue | 7436 | 7 | — | 0120-giac-3.js |
| insertText | 7446 | 7 | — | 0120-giac-3.js |
| wrapValue | 7453 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7467 | 7 | — | 0120-giac-3.js |
| roundHowText | 7475 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7481 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7506 | 4 | — | 0120-giac-3.js |
| halfUlp | 7511 | 5 | — | 0120-giac-3.js |
| keptValue | 7523 | 7 | — | 0120-giac-3.js |
| applyUnc | 7532 | 10 | — | 0120-giac-3.js |
| settlePM | 7546 | 1 | — | 0120-giac-3.js |
| settleUnc | 7551 | 21 | — | 0120-giac-3.js |
| pmRight | 7590 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7591 | 1 | — | 0120-giac-3.js |
| lossKind | 7592 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7607 | 1 | — | 0120-giac-3.js |
| lossFound | 7610 | 17 | — | 0120-giac-3.js |
| settleLoss | 7629 | 31 | — | 0120-giac-3.js |
| lossPreview | 7662 | 6 | — | 0120-giac-3.js |
| decParts | 7670 | 6 | — | 0120-giac-3.js |
| sigDigits | 7677 | 1 | — | 0120-giac-3.js |
| roundSig | 7679 | 12 | — | 0120-giac-3.js |
| decAgree | 7692 | 7 | — | 0120-giac-3.js |
| curPrecision | 7700 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7704 | 1 | — | 0120-giac-3.js |
| ansBack | 7720 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7738 | 1 | — | 0120-giac-3.js |
| bigGet | 7744 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7747 | 1 | — | 0120-giac-3.js |
| bigTried | 7748 | 1 | — | 0120-giac-3.js |
| hpGet | 7749 | 1 | — | 0120-giac-3.js |
| selUnc | 7753 | 5 | — | 0120-giac-3.js |
| lineUsable | 7759 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7761 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7765 | 5 | — | 0120-giac-3.js |
| refApprox | 7771 | 12 | — | 0120-giac-3.js |
| refineRefs | 7787 | 31 | — | 0120-giac-3.js |
| askExact | 7824 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7831 | 8 | — | 0120-giac-3.js |
| knowSure | 7841 | 17 | — | 0120-giac-3.js |
| sureRefs | 7859 | 1 | — | 0120-giac-3.js |
| lineAgain | 7865 | 1 | — | 0120-giac-3.js |
| bigExact | 7866 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7908 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7920 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7926 | 4 | — | 0120-giac-3.js |
| insertResult | 7931 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7969 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7978 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7980 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7986 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7987 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7995 | 1 | — | 0120-giac-3.js |
| renderHistory | 8003 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8042 | 4 | — | 0120-giac-3.js |
| drawOlder | 8046 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8061 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8065 | 12 | — | 0120-giac-3.js |
| historyItem | 8078 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8141 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8167 | 16 | — | 0120-giac-3.js |
| oneItems | 8189 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8190 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8191 | 11 | — | 0120-giac-3.js |
| oneLines | 8202 | 14 | — | 0120-giac-3.js |
| edgeFade | 8218 | 6 | — | 0120-giac-3.js |
| fadeSel | 8228 | 1 | — | 0120-giac-3.js |
| fadesIn | 8229 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8242 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8251 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8277 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8328 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8329 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8337 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8371 | 92 | — | 0120-giac-3.js |
| functionOfX | 8466 | 8 | — | 0120-giac-3.js |
| outerParens | 8475 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8494 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8553 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8563 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8573 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8586 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8590 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8602 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8615 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8618 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8638 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8644 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8645 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8652 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8681 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8682 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8686 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8706 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8819 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8866 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9055 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9120 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9152 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9172 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10284 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10296 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10319 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10322 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10326 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10343 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10348 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10360 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10371 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10433 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10472 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10592 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10634 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10641 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10642 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10655 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10656 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10657 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10663 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10689 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10697 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10763 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10805 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10814 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10823 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10832 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10842 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10856 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10872 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10877 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10889 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10890 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10891 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10893 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10896 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10903 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10915 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10916 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10918 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10927 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10930 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10941 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10942 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10959 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10975 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10990 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11004 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11005 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11007 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11054 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11072 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11080 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11101 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11102 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11113 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11126 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11160 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11174 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11328 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11337 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11355 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11364 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11385 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11391 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11412 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11418 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11428 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11443 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11475 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11480 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11519 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11548 | 17 | — | 0150-a-line-of-the.js |
| panel | 11567 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11612 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11679 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11687 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11708 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11713 | 14 | — | 0160-examples.js |
| runStarter | 11727 | 6 | nextOpts | 0160-examples.js |
| useExample | 11877 | 5 | — | 0160-examples.js |
| openExamples | 11882 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11916 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11951 | 7 | — | 0170-catalogs.js |
| catName | 11995 | 1 | — | 0170-catalogs.js |
| openCatalog | 12114 | 73 | — | 0170-catalogs.js |
| catalogRow | 12187 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12220 | 11 | — | 0170-catalogs.js |
| useItem | 12231 | 5 | — | 0170-catalogs.js |
| unitText | 12273 | 5 | — | 0170-catalogs.js |
| loadSugData | 12278 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12285 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12313 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12329 | 15 | — | 0170-catalogs.js |
| unitsIn | 12346 | 14 | — | 0170-catalogs.js |
| unitNote | 12360 | 1 | — | 0170-catalogs.js |
| conversionChips | 12362 | 13 | — | 0170-catalogs.js |
| nameChips | 12377 | 40 | — | 0170-catalogs.js |
| unitCategory | 12418 | 4 | — | 0170-catalogs.js |
| showSuggest | 12422 | 11 | — | 0170-catalogs.js |
| applySuggest | 12434 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12455 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12497 | 62 | — | 0170-catalogs.js |
| argContext | 12564 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12582 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12618 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12646 | 1 | — | 0180-plot.js |
| topParts | 12648 | 12 | — | 0180-plot.js |
| topEquals | 12661 | 9 | — | 0180-plot.js |
| lineItems | 12673 | 28 | — | 0180-plot.js |
| equal2dKey | 12705 | 1 | — | 0180-plot.js |
| equal2dFor | 12706 | 9 | — | 0180-plot.js |
| plotItems | 12715 | 7 | — | 0180-plot.js |
| itemDefines | 12725 | 1 | — | 0180-plot.js |
| boxKind | 12739 | 1 | — | 0180-plot.js |
| tRange | 12741 | 1 | — | 0180-plot.js |
| sampleCurve | 12743 | 27 | — | 0180-plot.js |
| marchCells | 12772 | 48 | — | 0180-plot.js |
| gridAxis | 12820 | 1 | — | 0180-plot.js |
| computeImplicit | 12822 | 50 | — | 0180-plot.js |
| implicitWindow | 12873 | 8 | — | 0180-plot.js |
| shownExpr | 12884 | 1 | — | 0180-plot.js |
| setItems | 12885 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12926 | 1 | — | 0190-sliders.js |
| sliderLetters | 12928 | 13 | — | 0190-sliders.js |
| withSliders | 12942 | 4 | — | 0190-sliders.js |
| sliderOf | 12949 | 9 | — | 0190-sliders.js |
| sliderSet | 12958 | 5 | — | 0190-sliders.js |
| sliderValues | 12963 | 5 | — | 0190-sliders.js |
| sliderShown | 12968 | 1 | — | 0190-sliders.js |
| sliderBox | 12971 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13097 | 22 | — | 0190-sliders.js |
| sliderGif | 13121 | 39 | — | 0190-sliders.js |
| frameWithBand | 13161 | 12 | — | 0190-sliders.js |
| closedCurve | 13175 | 6 | — | 0190-sliders.js |
| selfCrossings | 13187 | 35 | — | 0190-sliders.js |
| crossesItself | 13222 | 38 | — | 0190-sliders.js |
| overlapShare | 13263 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13299 | 1 | — | 0190-sliders.js |
| curveValue | 13300 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13316 | 23 | — | 0190-sliders.js |
| computeCurves | 13339 | 12 | — | 0190-sliders.js |
| curvesBox | 13352 | 8 | — | 0190-sliders.js |
| drawCurves | 13360 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13380 | 10 | — | 0190-sliders.js |
| openPlot | 13390 | 200 | — | 0190-sliders.js |
| openPlotWith | 13598 | 30 | — | 0190-sliders.js |
| askEngine | 13634 | 4 | — | 0190-sliders.js |
| numValue | 13642 | 4 | — | 0190-sliders.js |
| exactText | 13647 | 4 | — | 0190-sliders.js |
| applyPending | 13652 | 45 | — | 0190-sliders.js |
| compute | 13697 | 92 | — | 0190-sliders.js |
| autoView | 13789 | 50 | — | 0190-sliders.js |
| ctlRoom | 13840 | 4 | — | 0190-sliders.js |
| withoutRoom | 13845 | 5 | — | 0190-sliders.js |
| gifRoom | 13851 | 5 | — | 0190-sliders.js |
| niceStep | 13856 | 6 | — | 0190-sliders.js |
| engineNum | 13863 | 3 | — | 0190-sliders.js |
| fmt | 13867 | 7 | — | 0190-sliders.js |
| gridValues | 13876 | 8 | — | 0190-sliders.js |
| viewOk | 13885 | 4 | — | 0190-sliders.js |
| draw | 13889 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14000 | 27 | — | 0190-sliders.js |
| shortValue | 14029 | 10 | — | 0190-sliders.js |
| zoom | 14039 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14070 | 134 | — | 0190-sliders.js |
| showPoint | 14204 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14230 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14279 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14280 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14285 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14301 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14305 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14306 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14321 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14350 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14360 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14381 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14438 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14440 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14449 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14460 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14471 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14482 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14507 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14522 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14543 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14557 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14576 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14596 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14609 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14638 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14643 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14664 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14666 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14685 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14708 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14714 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14722 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14741 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14772 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14784 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14797 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14799 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14804 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14810 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14811 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14813 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14814 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14821 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14839 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14866 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14934 | 56 | — | 0230-area.js |
| syncAreaBox | 14991 | 8 | — | 0230-area.js |
| setAreaOpen | 15001 | 11 | — | 0230-area.js |
| revToggled | 15014 | 11 | — | 0230-area.js |
| revFailed | 15033 | 6 | — | 0230-area.js |
| revLit | 15039 | 1 | — | 0230-area.js |
| revTo3d | 15040 | 25 | — | 0230-area.js |
| revHint | 15067 | 13 | — | 0230-area.js |
| revReady | 15082 | 7 | — | 0230-area.js |
| buildShapes | 15093 | 27 | — | 0230-area.js |
| buildShapes2d | 15120 | 1 | — | 0230-area.js |
| drawShape2d | 15123 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15134 | 19 | — | 0230-area.js |
| areaG | 15153 | 1 | — | 0230-area.js |
| areaTyped | 15157 | 1 | — | 0230-area.js |
| areaPairChanged | 15158 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15225 | 16 | — | 0230-area.js |
| findCrossings | 15245 | 34 | — | 0230-area.js |
| crossingsOver | 15282 | 12 | — | 0230-area.js |
| niceNumber | 15296 | 14 | — | 0230-area.js |
| short | 15310 | 1 | — | 0230-area.js |
| numberPart | 15312 | 4 | — | 0230-area.js |
| splitRoots | 15317 | 8 | — | 0230-area.js |
| computeArea | 15328 | 10 | — | 0230-area.js |
| areaKey | 15339 | 4 | — | 0230-area.js |
| showAreaMode | 15343 | 7 | — | 0230-area.js |
| setAreaMode | 15350 | 11 | — | 0230-area.js |
| revealArea | 15362 | 9 | — | 0230-area.js |
| computeAreaOnly | 15372 | 75 | — | 0230-area.js |
| seriesY | 15449 | 11 | — | 0230-area.js |
| drawArea | 15460 | 88 | — | 0230-area.js |
| fmtK | 15549 | 5 | — | 0230-area.js |
| revState | 15555 | 4 | — | 0230-area.js |
| revUndoable | 15559 | 12 | — | 0230-area.js |
| revRestore | 15571 | 7 | — | 0230-area.js |
| revOpen | 15579 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15598 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15599 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15601 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15606 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15618 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15621 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15635 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15669 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15676 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15684 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15704 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15714 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15718 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15773 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15775 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15913 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15940 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16021 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16165 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16197 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16210 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16226 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16227 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16229 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16241 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16254 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16261 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16265 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16276 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16482 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16499 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16665 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16683 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16686 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16710 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16730 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16737 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16762 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16775 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16841 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16955 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16990 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17003 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17033 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17055 | 1 | — | 0260-volume.js |
| shapeTo3d | 17057 | 7 | — | 0260-volume.js |
| buildVolume3d | 17064 | 143 | — | 0260-volume.js |
| volumeAuto | 17209 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17221 | 6 | — | 0260-volume.js |
| drawSphere | 17229 | 25 | — | 0260-volume.js |
| clearVolume | 17255 | 8 | — | 0260-volume.js |
| setVolumeShade | 17265 | 15 | — | 0260-volume.js |
| solidNow | 17288 | 7 | — | 0260-volume.js |
| showSolidValues | 17295 | 17 | — | 0260-volume.js |
| solidRefresh | 17313 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17318 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17325 | 30 | — | 0260-volume.js |
| volumeSetup | 17356 | 10 | — | 0260-volume.js |
| realRegion | 17376 | 10 | — | 0260-volume.js |
| findRealRegion | 17386 | 58 | — | 0260-volume.js |
| signChanges | 17445 | 9 | — | 0260-volume.js |
| polar | 17454 | 1 | — | 0260-volume.js |
| regionExpr | 17457 | 6 | — | 0260-volume.js |
| regionNumeric | 17465 | 10 | — | 0260-volume.js |
| regionDigits | 17476 | 1 | — | 0260-volume.js |
| regionExact | 17482 | 1 | — | 0260-volume.js |
| regionIntegral | 17485 | 9 | — | 0260-volume.js |
| aboutValue | 17495 | 1 | — | 0260-volume.js |
| computeVolume | 17498 | 32 | — | 0260-volume.js |
| encOffer | 17533 | 9 | — | 0260-volume.js |
| computeSurface | 17544 | 64 | — | 0260-volume.js |
| encD | 17631 | 1 | — | 0260-volume.js |
| encGrid | 17633 | 5 | — | 0260-volume.js |
| encParts | 17639 | 22 | — | 0260-volume.js |
| encEdge | 17663 | 14 | — | 0260-volume.js |
| nearSimples | 17678 | 12 | — | 0260-volume.js |
| nearSimple | 17690 | 1 | — | 0260-volume.js |
| shiftSq | 17692 | 1 | — | 0260-volume.js |
| encValues | 17694 | 1 | — | 0260-volume.js |
| encRound | 17696 | 39 | — | 0260-volume.js |
| encRect | 17737 | 33 | — | 0260-volume.js |
| encSum | 17772 | 28 | — | 0260-volume.js |
| encNumeric | 17802 | 6 | — | 0260-volume.js |
| encText | 17809 | 12 | — | 0260-volume.js |
| encExpr | 17823 | 13 | — | 0260-volume.js |
| encIntegral | 17838 | 20 | — | 0260-volume.js |
| encRegion | 17861 | 34 | — | 0260-volume.js |
| computeEnclosed | 17896 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17986 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17987 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18000 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18012 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18033 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18035 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18134 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18206 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18223 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18223 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18225 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18232 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18247 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18255 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18261 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18295 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18305 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18317 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18407 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18416 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18489 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18491 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18500 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18525 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18556 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18622 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18642 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18655 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18666 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18667 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18673 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18723 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18724 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18730 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18754 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18763 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18794 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18801 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18804 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18811 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18829 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18833 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18856 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18863 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18868 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18869 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19052 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19065 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19115 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19123 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19139 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19173 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19191 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19192 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19199 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19205 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19217 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19222 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19237 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19256 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19277 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19327 | 10 | — | 0290-3d-plot-1.js |
| labText | 19338 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19341 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19342 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19353 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19368 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19373 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19392 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19407 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19436 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19438 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19440 | 1 | — | 0290-3d-plot-1.js |
| digits | 19442 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19452 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19456 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19463 | 29 | — | 0290-3d-plot-1.js |
| digText | 19493 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19502 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19504 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19506 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19510 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19522 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19602 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19611 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19627 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19634 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19803 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19830 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19859 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19880 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19892 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19905 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19918 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19978 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19981 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20010 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20088 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20119 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20161 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20207 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20214 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20220 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20229 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20234 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20240 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20241 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20242 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20246 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20247 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20248 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20256 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20308 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20332 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20389 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20419 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20450 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20474 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20481 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20536 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20543 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20754 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20773 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20816 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20819 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20820 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20822 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20826 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20832 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20947 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20996 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21016 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21151 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21164 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21221 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21342 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21507 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21550 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21750 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21771 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21773 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21784 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21803 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21834 | 1 | — | 0310-3d-plot-3.js |
| pp | 21836 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21839 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21846 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21856 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21863 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21901 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21941 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21949 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21956 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21986 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21988 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21995 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22012 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22026 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22101 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22216 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22286 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22315 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22368 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22393 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22452 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22464 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22716 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22720 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23503 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23516 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23537 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23568 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23791 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23800 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23803 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23807 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23813 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23825 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23838 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23871 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23885 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23905 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23928 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23952 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23973 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23988 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24008 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24033 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24043 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24066 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24079 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24105 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24635 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24641 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24643 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24662 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24720 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24724 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24730 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24738 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24750 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24952 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24955 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24958 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24959 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24960 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24986 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24993 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25005 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25014 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25034 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25057 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25063 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25067 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25086 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25124 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25168 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25202 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25204 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25205 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25211 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25213 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25225 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25238 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25250 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25261 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25280 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25293 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25315 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25322 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25334 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25339 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25384 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25412 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25427 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25464 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25532 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25745 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25770 | 14 | — | 0380-user-definitions.js |
| noteNames | 25785 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25801 | 26 | — | 0380-user-definitions.js |
| renameDef | 25831 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25840 | 1 | — | 0380-user-definitions.js |
| openDefs | 25841 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25988 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25996 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26015 | 9 | — | 0390-exchange-rates.js |
| openRates | 26024 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26058 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26068 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26069 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26078 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26089 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26099 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26143 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26164 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26176 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26189 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26202 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26203 | 28 | — | 0400-history-search-selection.js |
| selKey | 26236 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26237 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26261 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26286 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26294 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26322 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26330 | 12 | — | 0400-history-search-selection.js |
| selMore | 26342 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26415 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26420 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26432 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26433 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26449 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26458 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26483 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26508 | 12 | — | 0410-memory-keys.js |
| showMemory | 26520 | 6 | — | 0410-memory-keys.js |
| memOp | 26532 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26549 | 3 | — | 0410-memory-keys.js |
| memAdd | 26552 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26602 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26619 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26629 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26635 | 5 | — | 0420-what-is-new.js |
| closeNews | 26642 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26643 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26688 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26711 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26712 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26715 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26726 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26728 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26757 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26767 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26772 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26781 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26831 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26833 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26849 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26858 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26867 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26885 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26907 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26925 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26934 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26951 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26954 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26960 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26969 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26979 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26990 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27014 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27035 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27036 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27050 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27062 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27077 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27181 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27188 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27216 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27222 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27231 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27238 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27247 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27252 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27257 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27258 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27259 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27268 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27273 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27284 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27291 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27315 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27318 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27335 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27366 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27373 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27376 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27379 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27383 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27394 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27413 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27632 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27650 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27652 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27660 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27663 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27672 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27679 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27686 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27714 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27715 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27719 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27731 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27745 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27807 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27840 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27929 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27942 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27975 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28038 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28040 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28076 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28083 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28091 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28101 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28109 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28122 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28136 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28197 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28207 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28217 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28320 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28395 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28445 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28518 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28558 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28563 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28569 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28627 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28634 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28636 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28656 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28658 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28663 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28664 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28710 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28725 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28729 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28735 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28741 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28787 | 1 | — | 0450-conversion.js |
| fuelFrom | 28788 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28791 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28810 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28812 | 5 | — | 0460-statistics-1.js |
| statNum | 28818 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28833 | 5 | — | 0460-statistics-1.js |
| statVal | 28842 | 4 | — | 0460-statistics-1.js |
| statPlain | 28854 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28865 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28877 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28889 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28902 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28909 | 4 | — | 0460-statistics-1.js |
| statMedian | 28919 | 1 | — | 0460-statistics-1.js |
| statSum | 28923 | 5 | — | 0460-statistics-1.js |
| statOne | 28929 | 17 | — | 0460-statistics-1.js |
| allSame | 28949 | 1 | — | 0460-statistics-1.js |
| statLine | 28952 | 17 | — | 0460-statistics-1.js |
| statR2 | 28971 | 10 | — | 0460-statistics-1.js |
| statModels | 28982 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29101 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29111 | 14 | — | 0460-statistics-1.js |
| slipKey | 29153 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29155 | 155 | — | 0460-statistics-1.js |
| importDecode | 29325 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29342 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29363 | 7 | — | 0460-statistics-1.js |
| importParse | 29371 | 33 | — | 0460-statistics-1.js |
| importFailText | 29404 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29415 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29430 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29505 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29529 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29535 | 2 | — | 0460-statistics-1.js |
| noteWord | 29539 | 1 | — | 0460-statistics-1.js |
| noteUses | 29541 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29555 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30231 | 9 | — | 0460-statistics-1.js |
| DISTS | 30241 | 7 | — | 0460-statistics-1.js |
| distCheck | 30250 | 7 | — | 0460-statistics-1.js |
| distPdf | 30258 | 14 | — | 0460-statistics-1.js |
| distMoments | 30293 | 7 | — | 0470-statistics-2.js |
| distRange | 30300 | 8 | — | 0470-statistics-2.js |
| distExpr | 30314 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30331 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30374 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30402 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30418 | 8 | — | 0470-statistics-2.js |
| tickNum | 30426 | 1 | — | 0470-statistics-2.js |
| binStep | 30430 | 10 | — | 0470-statistics-2.js |
| statPoly | 30441 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30462 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30464 | 1 | — | 0470-statistics-2.js |
| statsNow | 30470 | 1 | — | 0470-statistics-2.js |
| statsWith | 30477 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30489 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30512 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30526 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31264 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31641 | 1 | — | 0480-tools-1.js |
| toolMatches | 31642 | 6 | — | 0480-tools-1.js |
| toolTexts | 31653 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31666 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31675 | 4 | — | 0480-tools-1.js |
| toolMoment | 31684 | 1 | — | 0480-tools-1.js |
| toolCopy | 31685 | 1 | — | 0480-tools-1.js |
| toolKeep | 31686 | 1 | — | 0480-tools-1.js |
| toolMemo | 31688 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31689 | 1 | — | 0480-tools-1.js |
| itApi | 31690 | 8 | — | 0480-tools-1.js |
| loadCAD | 31699 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31705 | 4 | — | 0480-tools-1.js |
| cadApi | 31709 | 12 | — | 0480-tools-1.js |
| openCAD | 31721 | 4 | — | 0480-tools-1.js |
| pickCad | 31727 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31752 | 8 | — | 0480-tools-1.js |
| cadArrived | 31760 | 26 | — | 0480-tools-1.js |
| loadAR | 31787 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31790 | 4 | — | 0480-tools-1.js |
| arApi | 31796 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31803 | 3 | — | 0480-tools-1.js |
| loadTech | 31809 | 4 | — | 0480-tools-1.js |
| jsonOf | 31813 | 1 | — | 0480-tools-1.js |
| techApi | 31814 | 23 | — | 0480-tools-1.js |
| openTech | 31837 | 3 | — | 0480-tools-1.js |
| addToolLine | 31842 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31856 | 1 | — | 0480-tools-1.js |
| itKindOf | 31861 | 15 | — | 0480-tools-1.js |
| itWork | 31876 | 4 | — | 0480-tools-1.js |
| itPreview | 31881 | 8 | — | 0480-tools-1.js |
| itCommit | 31890 | 8 | — | 0480-tools-1.js |
| updateItBand | 31901 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31917 | 3 | — | 0480-tools-1.js |
| useTool | 31920 | 11 | — | 0480-tools-1.js |
| toolRow | 31931 | 5 | — | 0480-tools-1.js |
| openTools | 31936 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32002 | 2 | — | 0480-tools-1.js |
| PV | 32005 | 23 | — | 0480-tools-1.js |
| PHYS | 32030 | 144 | — | 0480-tools-1.js |
| sigDigits | 32175 | 8 | — | 0480-tools-1.js |
| sigRound | 32185 | 13 | — | 0480-tools-1.js |
| unitShow | 32199 | 1 | — | 0480-tools-1.js |
| supNum | 32200 | 1 | — | 0480-tools-1.js |
| unitDim | 32203 | 8 | — | 0480-tools-1.js |
| physValue | 32213 | 11 | — | 0480-tools-1.js |
| physParse | 32225 | 6 | — | 0480-tools-1.js |
| physSolve | 32232 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32272 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32473 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32474 | 1 | — | 0480-tools-1.js |
| prRng | 32477 | 5 | — | 0480-tools-1.js |
| prGcd | 32482 | 1 | — | 0480-tools-1.js |
| prQ | 32483 | 1 | — | 0480-tools-1.js |
| prQtext | 32484 | 1 | — | 0480-tools-1.js |
| prPoly | 32487 | 9 | — | 0480-tools-1.js |
| prMake | 32497 | 75 | — | 0480-tools-1.js |
| prSteps | 32573 | 1 | — | 0480-tools-1.js |
| prAsk | 32574 | 6 | — | 0480-tools-1.js |
| prAnswer | 32581 | 8 | — | 0480-tools-1.js |
| prParts | 32590 | 7 | — | 0480-tools-1.js |
| prJudge | 32598 | 23 | — | 0480-tools-1.js |
| prHint | 32622 | 11 | — | 0480-tools-1.js |
| prRedo | 32633 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32634 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32635 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32639 | 2 | — | 0480-tools-1.js |
| prIsIT | 32641 | 1 | — | 0480-tools-1.js |
| prSub | 32642 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32643 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32644 | 76 | — | 0480-tools-1.js |
| prAskIT | 32720 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32746 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32758 | 18 | — | 0480-tools-1.js |
| prHintIT | 32777 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32805 | 32 | — | 0480-tools-1.js |
| itGoName | 32953 | 6 | — | 0490-tools-2.js |
| itGo | 32959 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32964 | 23 | — | 0490-tools-2.js |
| openITIndex | 32987 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33001 | 13 | — | 0490-tools-2.js |
| prPrint | 33014 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33024 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33134 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33218 | 1 | — | 0490-tools-2.js |
| cardOf | 33227 | 1 | — | 0490-tools-2.js |
| levelName | 33228 | 1 | — | 0490-tools-2.js |
| openLearn | 33229 | 30 | — | 0490-tools-2.js |
| cardGraph | 33260 | 34 | — | 0490-tools-2.js |
| cardExample | 33298 | 18 | — | 0490-tools-2.js |
| cardSection | 33316 | 1 | — | 0490-tools-2.js |
| symLearned | 33333 | 1 | — | 0490-tools-2.js |
| symDictInto | 33334 | 26 | — | 0490-tools-2.js |
| symExample | 33364 | 7 | — | 0490-tools-2.js |
| symSlider | 33372 | 25 | — | 0490-tools-2.js |
| openSymCard | 33398 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33425 | 33 | — | 0490-tools-2.js |
| openCard | 33459 | 34 | — | 0490-tools-2.js |
| autoArgs | 33494 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33504 | 27 | — | 0490-tools-2.js |
| keyWhere | 33535 | 8 | — | 0490-tools-2.js |
| howShown | 33543 | 1 | — | 0490-tools-2.js |
| howGo | 33544 | 1 | — | 0490-tools-2.js |
| howRow | 33545 | 9 | — | 0490-tools-2.js |
| cardForLine | 33555 | 24 | — | 0490-tools-2.js |
| cardKeys | 33580 | 1 | — | 0490-tools-2.js |
| cardHow | 33585 | 7 | — | 0490-tools-2.js |
| lsE | 33593 | 1 | — | 0490-tools-2.js |
| lsS | 33594 | 1 | — | 0490-tools-2.js |
| lessonFill | 33605 | 10 | — | 0490-tools-2.js |
| prHow | 33616 | 1 | — | 0490-tools-2.js |
| unitSheet | 33619 | 10 | — | 0490-tools-2.js |
| newestLine | 33632 | 1 | — | 0490-tools-2.js |
| openToolId | 33633 | 1 | — | 0490-tools-2.js |
| open3dTry | 33634 | 7 | — | 0490-tools-2.js |
| needLine | 33641 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33642 | 36 | — | 0490-tools-2.js |
| openAppCard | 33678 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33697 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33702 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33710 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33722 | 8 | — | 0500-lists.js |
| openLists | 33730 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33740 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33806 | 2 | — | 0510-result-actions.js |
| copyActs | 33808 | 1 | — | 0510-result-actions.js |
| valueSheet | 33809 | 6 | — | 0510-result-actions.js |
| resultSheet | 33823 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33836 | 7 | — | 0510-result-actions.js |
| keepResult | 33850 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34023 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34228 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34265 | 10 | — | 0520-settings.js |
| fitBar | 34281 | 8 | — | 0520-settings.js |
| fitEntry | 34299 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34315 | 10 | — | 0520-settings.js |
| precisionSheet | 34326 | 14 | — | 0520-settings.js |
| cycle | 34340 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34366 | 5 | — | 0530-about.js |
| shareApp | 34372 | 6 | — | 0530-about.js |
| sendFeedback | 34380 | 9 | — | 0530-about.js |
| openAbout | 34389 | 51 | — | 0530-about.js |
| loadLicenses | 34441 | 10 | — | 0530-about.js |
| openLicenses | 34451 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34481 | 1 | — | 0540-pro.js |
| proPrompt | 34487 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34524 | 5 | — | 0540-pro.js |
| openTerms | 34532 | 1 | — | 0540-pro.js |
| cautionLine | 34538 | 4 | — | 0540-pro.js |
| joinSentences | 34543 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34548 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34560 | 1 | — | 0540-pro.js |
| PRO_LINE | 34562 | 24 | — | 0540-pro.js |
| PRO_INFO | 34587 | 32 | — | 0540-pro.js |
| proFeatures | 34623 | 7 | — | 0540-pro.js |
| proIco | 34653 | 6 | — | 0540-pro.js |
| freeFeatures | 34660 | 6 | — | 0540-pro.js |
| openPro | 34666 | 7 | — | 0540-pro.js |
| proStrip | 34677 | 18 | — | 0540-pro.js |
| fillPro | 34695 | 78 | — | 0540-pro.js |
| buyPro | 34773 | 4 | — | 0540-pro.js |
| restorePro | 34777 | 5 | — | 0540-pro.js |
| proChanged | 34783 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34799 | 30 | — | 0550-export.js |
| plainNumber | 34834 | 4 | — | 0550-export.js |
| clearHistImport | 34846 | 4 | histImport | 0550-export.js |
| importHistory | 34850 | 6 | histImport | 0550-export.js |
| csvContext | 34871 | 6 | — | 0550-export.js |
| readContext | 34877 | 13 | — | 0550-export.js |
| mapSnapshot | 34890 | 1 | — | 0550-export.js |
| fitFormOk | 34895 | 1 | — | 0550-export.js |
| histArith | 34901 | 28 | — | 0550-export.js |
| histValueOk | 34929 | 1 | — | 0550-export.js |
| histDec | 34937 | 1 | — | 0550-export.js |
| histKindCell | 34945 | 1 | — | 0550-export.js |
| histValueCell | 34952 | 1 | — | 0550-export.js |
| histSolFits | 34955 | 9 | — | 0550-export.js |
| histValueFits | 34967 | 21 | — | 0550-export.js |
| histToolFromFile | 34992 | 15 | — | 0550-export.js |
| histKeyExpr | 35008 | 1 | — | 0550-export.js |
| histFromComma | 35010 | 7 | — | 0550-export.js |
| histFromFile | 35021 | 6 | — | 0550-export.js |
| histExprFromFile | 35030 | 4 | — | 0550-export.js |
| histMinute | 35036 | 1 | — | 0550-export.js |
| histFileSame | 35049 | 23 | — | 0550-export.js |
| histAnswerKey | 35075 | 6 | — | 0550-export.js |
| histSameLine | 35084 | 2 | — | 0550-export.js |
| renumberRead | 35090 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35105 | 6 | — | 0550-export.js |
| parseHistoryFile | 35112 | 91 | — | 0550-export.js |
| histCsvKey | 35228 | 1 | — | 0550-export.js |
| readHistoryFile | 35237 | 85 | histPinned | 0550-export.js |
| historyFileText | 35326 | 1 | — | 0550-export.js |
| exportHistory | 35329 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35360 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35365 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35373 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35383 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35389 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35398 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35416 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35446 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35469 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35476 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35511 | 7 | — | 0570-back-pause.js |
| resetKeys | 35522 | 5 | — | 0570-back-pause.js |
| resetSheet | 35527 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35552 | 12 | — | 0570-back-pause.js |
| undoReady | 35566 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35570 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35572 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35575 | 7 | — | 0570-back-pause.js |
| resetAll | 35582 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35612 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35621 | 23 | — | 0570-back-pause.js |
| defsOf | 35644 | 1 | — | 0570-back-pause.js |
| namesGone | 35646 | 10 | — | 0570-back-pause.js |
| putBackLater | 35659 | 7 | — | 0570-back-pause.js |
| lostSheet | 35668 | 10 | — | 0570-back-pause.js |
| resetUndo | 35678 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35739 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35748 | 4 | — | 0570-back-pause.js |
| plainObj | 35752 | 1 | — | 0570-back-pause.js |
| keptInner | 35754 | 1 | — | 0570-back-pause.js |
| nameOk | 35756 | 1 | — | 0570-back-pause.js |
| textOk | 35757 | 1 | — | 0570-back-pause.js |
| defVarOk | 35758 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35759 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35762 | 2 | — | 0570-back-pause.js |
| backupValue | 35765 | 56 | — | 0570-back-pause.js |
| backupCheck | 35824 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35873 | 4 | — | 0570-back-pause.js |
| utf8Size | 35898 | 10 | — | 0570-back-pause.js |
| megabytes | 35908 | 1 | — | 0570-back-pause.js |
| groupedInt | 35909 | 1 | — | 0570-back-pause.js |
| backupOver | 35911 | 35 | — | 0570-back-pause.js |
| backupData | 35947 | 24 | — | 0570-back-pause.js |
| backupExport | 35971 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36008 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36022 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36040 | 13 | — | 0570-back-pause.js |
| backupArrived | 36054 | 7 | — | 0570-back-pause.js |
| backupSheet | 36062 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36092 | 1 | — | 0570-back-pause.js |
| defineEach | 36094 | 12 | — | 0570-back-pause.js |
| backupApply | 36106 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36155 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36156 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36189 | 3 | — | 0580-boot.js |
| activeSkin | 36192 | 1 | — | 0580-boot.js |
| skinFace | 36194 | 6 | — | 0580-boot.js |
| openSettingAt | 36201 | 8 | — | 0580-boot.js |
| openThemes | 36210 | 5 | — | 0580-boot.js |
| closeSkinTip | 36220 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36221 | 21 | skinTip | 0580-boot.js |
| tellBars | 36245 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36255 | 7 | — | 0580-boot.js |
| addKeyHint | 36263 | 4 | — | 0580-boot.js |
| syncKeyHints | 36267 | 6 | — | 0580-boot.js |
| fitKeyHints | 36275 | 13 | — | 0580-boot.js |
| applyTheme | 36289 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36320 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36344 | 20 | — | 0580-boot.js |
| chooseLanguage | 36367 | 5 | — | 0580-boot.js |
| langAutoLabel | 36373 | 5 | — | 0580-boot.js |
| langAutoNote | 36378 | 1 | — | 0580-boot.js |
| setLanguage | 36379 | 25 | — | 0580-boot.js |
| boot | 36428 | 28 | — | 0580-boot.js |
| startupMark | 36461 | 8 | — | 0580-boot.js |
| startEngine | 36469 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
