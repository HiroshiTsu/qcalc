# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,514、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22708 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30514 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29543 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24093 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22452 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5153 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27401 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25520 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34011 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16264 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13378 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21538 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24738 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32260 | 193 | tools | 0480-tools-1.js |
| openWhole | 8854 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18857 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20531 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31252 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19622 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16487 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21330 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29143 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11162 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25829 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32018 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17052 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16009 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15763 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14058 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21004 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11324 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27635 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10596 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26002 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7990 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26130 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29416 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12235 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36142 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5130 | 3 | 2 | commit, commitWork |
| stopping | 5130 | 3 | 2 | commit, commitWork |
| skinTip | 36207 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5130 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11695 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12235 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34831 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26845 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34344 | 3 | 1 | startEngine |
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
| askExact | 7822 | 5 | — | 0120-giac-3.js |
| knowSure | 7829 | 17 | — | 0120-giac-3.js |
| sureRefs | 7847 | 1 | — | 0120-giac-3.js |
| lineAgain | 7853 | 1 | — | 0120-giac-3.js |
| bigExact | 7854 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7896 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7908 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7914 | 4 | — | 0120-giac-3.js |
| insertResult | 7919 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7957 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7966 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7968 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7974 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7975 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7983 | 1 | — | 0120-giac-3.js |
| renderHistory | 7991 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8030 | 4 | — | 0120-giac-3.js |
| drawOlder | 8034 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8049 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8053 | 12 | — | 0120-giac-3.js |
| historyItem | 8066 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8129 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8155 | 16 | — | 0120-giac-3.js |
| oneItems | 8177 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8178 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8179 | 11 | — | 0120-giac-3.js |
| oneLines | 8190 | 14 | — | 0120-giac-3.js |
| edgeFade | 8206 | 6 | — | 0120-giac-3.js |
| fadeSel | 8216 | 1 | — | 0120-giac-3.js |
| fadesIn | 8217 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8230 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8239 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8265 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8316 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8317 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8325 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8359 | 92 | — | 0120-giac-3.js |
| functionOfX | 8454 | 8 | — | 0120-giac-3.js |
| outerParens | 8463 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8482 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8541 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8551 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8561 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8574 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8578 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8590 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8603 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8606 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8626 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8632 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8633 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8640 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8670 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8674 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8694 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8807 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8854 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9043 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9108 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9140 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9160 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10272 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10284 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10307 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10310 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10314 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10331 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10335 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10336 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10348 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10359 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10421 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10460 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10580 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10622 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10629 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10630 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10643 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10644 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10645 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10651 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10677 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10685 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10751 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10793 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10802 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10811 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10820 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10830 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10844 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10860 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10865 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10877 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10878 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10879 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10881 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10884 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10891 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10903 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10904 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10906 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10915 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10918 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10929 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10930 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10947 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10963 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10978 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10992 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10993 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10995 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11042 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11060 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11068 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11089 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11090 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11101 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11114 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11148 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11162 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11316 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11325 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11343 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11352 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11373 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11379 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11400 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11406 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11416 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11431 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11463 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11468 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11507 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11536 | 17 | — | 0150-a-line-of-the.js |
| panel | 11555 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11600 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11667 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11675 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11696 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11701 | 14 | — | 0160-examples.js |
| runStarter | 11715 | 6 | nextOpts | 0160-examples.js |
| useExample | 11865 | 5 | — | 0160-examples.js |
| openExamples | 11870 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11904 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11939 | 7 | — | 0170-catalogs.js |
| catName | 11983 | 1 | — | 0170-catalogs.js |
| openCatalog | 12102 | 73 | — | 0170-catalogs.js |
| catalogRow | 12175 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12208 | 11 | — | 0170-catalogs.js |
| useItem | 12219 | 5 | — | 0170-catalogs.js |
| unitText | 12261 | 5 | — | 0170-catalogs.js |
| loadSugData | 12266 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12273 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12301 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12317 | 15 | — | 0170-catalogs.js |
| unitsIn | 12334 | 14 | — | 0170-catalogs.js |
| unitNote | 12348 | 1 | — | 0170-catalogs.js |
| conversionChips | 12350 | 13 | — | 0170-catalogs.js |
| nameChips | 12365 | 40 | — | 0170-catalogs.js |
| unitCategory | 12406 | 4 | — | 0170-catalogs.js |
| showSuggest | 12410 | 11 | — | 0170-catalogs.js |
| applySuggest | 12422 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12443 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12485 | 62 | — | 0170-catalogs.js |
| argContext | 12552 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12570 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12606 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12634 | 1 | — | 0180-plot.js |
| topParts | 12636 | 12 | — | 0180-plot.js |
| topEquals | 12649 | 9 | — | 0180-plot.js |
| lineItems | 12661 | 28 | — | 0180-plot.js |
| equal2dKey | 12693 | 1 | — | 0180-plot.js |
| equal2dFor | 12694 | 9 | — | 0180-plot.js |
| plotItems | 12703 | 7 | — | 0180-plot.js |
| itemDefines | 12713 | 1 | — | 0180-plot.js |
| boxKind | 12727 | 1 | — | 0180-plot.js |
| tRange | 12729 | 1 | — | 0180-plot.js |
| sampleCurve | 12731 | 27 | — | 0180-plot.js |
| marchCells | 12760 | 48 | — | 0180-plot.js |
| gridAxis | 12808 | 1 | — | 0180-plot.js |
| computeImplicit | 12810 | 50 | — | 0180-plot.js |
| implicitWindow | 12861 | 8 | — | 0180-plot.js |
| shownExpr | 12872 | 1 | — | 0180-plot.js |
| setItems | 12873 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12914 | 1 | — | 0190-sliders.js |
| sliderLetters | 12916 | 13 | — | 0190-sliders.js |
| withSliders | 12930 | 4 | — | 0190-sliders.js |
| sliderOf | 12937 | 9 | — | 0190-sliders.js |
| sliderSet | 12946 | 5 | — | 0190-sliders.js |
| sliderValues | 12951 | 5 | — | 0190-sliders.js |
| sliderShown | 12956 | 1 | — | 0190-sliders.js |
| sliderBox | 12959 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13085 | 22 | — | 0190-sliders.js |
| sliderGif | 13109 | 39 | — | 0190-sliders.js |
| frameWithBand | 13149 | 12 | — | 0190-sliders.js |
| closedCurve | 13163 | 6 | — | 0190-sliders.js |
| selfCrossings | 13175 | 35 | — | 0190-sliders.js |
| crossesItself | 13210 | 38 | — | 0190-sliders.js |
| overlapShare | 13251 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13287 | 1 | — | 0190-sliders.js |
| curveValue | 13288 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13304 | 23 | — | 0190-sliders.js |
| computeCurves | 13327 | 12 | — | 0190-sliders.js |
| curvesBox | 13340 | 8 | — | 0190-sliders.js |
| drawCurves | 13348 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13368 | 10 | — | 0190-sliders.js |
| openPlot | 13378 | 200 | — | 0190-sliders.js |
| openPlotWith | 13586 | 30 | — | 0190-sliders.js |
| askEngine | 13622 | 4 | — | 0190-sliders.js |
| numValue | 13630 | 4 | — | 0190-sliders.js |
| exactText | 13635 | 4 | — | 0190-sliders.js |
| applyPending | 13640 | 45 | — | 0190-sliders.js |
| compute | 13685 | 92 | — | 0190-sliders.js |
| autoView | 13777 | 50 | — | 0190-sliders.js |
| ctlRoom | 13828 | 4 | — | 0190-sliders.js |
| withoutRoom | 13833 | 5 | — | 0190-sliders.js |
| gifRoom | 13839 | 5 | — | 0190-sliders.js |
| niceStep | 13844 | 6 | — | 0190-sliders.js |
| engineNum | 13851 | 3 | — | 0190-sliders.js |
| fmt | 13855 | 7 | — | 0190-sliders.js |
| gridValues | 13864 | 8 | — | 0190-sliders.js |
| viewOk | 13873 | 4 | — | 0190-sliders.js |
| draw | 13877 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13988 | 27 | — | 0190-sliders.js |
| shortValue | 14017 | 10 | — | 0190-sliders.js |
| zoom | 14027 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14058 | 134 | — | 0190-sliders.js |
| showPoint | 14192 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14218 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14267 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14268 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14273 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14289 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14293 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14294 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14309 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14338 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14348 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14369 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14428 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14437 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14448 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14459 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14470 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14495 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14510 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14531 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14545 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14564 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14582 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14584 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14597 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14626 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14631 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14644 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14654 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14673 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14696 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14702 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14710 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14729 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14760 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14772 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14785 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14787 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14792 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14798 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14799 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14801 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14802 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14809 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14827 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14854 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14922 | 56 | — | 0230-area.js |
| syncAreaBox | 14979 | 8 | — | 0230-area.js |
| setAreaOpen | 14989 | 11 | — | 0230-area.js |
| revToggled | 15002 | 11 | — | 0230-area.js |
| revFailed | 15021 | 6 | — | 0230-area.js |
| revLit | 15027 | 1 | — | 0230-area.js |
| revTo3d | 15028 | 25 | — | 0230-area.js |
| revHint | 15055 | 13 | — | 0230-area.js |
| revReady | 15070 | 7 | — | 0230-area.js |
| buildShapes | 15081 | 27 | — | 0230-area.js |
| buildShapes2d | 15108 | 1 | — | 0230-area.js |
| drawShape2d | 15111 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15122 | 19 | — | 0230-area.js |
| areaG | 15141 | 1 | — | 0230-area.js |
| areaTyped | 15145 | 1 | — | 0230-area.js |
| areaPairChanged | 15146 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15213 | 16 | — | 0230-area.js |
| findCrossings | 15233 | 34 | — | 0230-area.js |
| crossingsOver | 15270 | 12 | — | 0230-area.js |
| niceNumber | 15284 | 14 | — | 0230-area.js |
| short | 15298 | 1 | — | 0230-area.js |
| numberPart | 15300 | 4 | — | 0230-area.js |
| splitRoots | 15305 | 8 | — | 0230-area.js |
| computeArea | 15316 | 10 | — | 0230-area.js |
| areaKey | 15327 | 4 | — | 0230-area.js |
| showAreaMode | 15331 | 7 | — | 0230-area.js |
| setAreaMode | 15338 | 11 | — | 0230-area.js |
| revealArea | 15350 | 9 | — | 0230-area.js |
| computeAreaOnly | 15360 | 75 | — | 0230-area.js |
| seriesY | 15437 | 11 | — | 0230-area.js |
| drawArea | 15448 | 88 | — | 0230-area.js |
| fmtK | 15537 | 5 | — | 0230-area.js |
| revState | 15543 | 4 | — | 0230-area.js |
| revUndoable | 15547 | 12 | — | 0230-area.js |
| revRestore | 15559 | 7 | — | 0230-area.js |
| revOpen | 15567 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15586 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15587 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15589 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15594 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15606 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15609 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15623 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15657 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15664 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15672 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15692 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15702 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15706 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15761 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15763 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15901 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15928 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16009 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16153 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16185 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16198 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16214 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16215 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16217 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16229 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16242 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16249 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16253 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16264 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16470 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16487 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16653 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16671 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16674 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16698 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16718 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16725 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16750 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16763 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16829 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16943 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16978 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16991 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17021 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17043 | 1 | — | 0260-volume.js |
| shapeTo3d | 17045 | 7 | — | 0260-volume.js |
| buildVolume3d | 17052 | 143 | — | 0260-volume.js |
| volumeAuto | 17197 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17209 | 6 | — | 0260-volume.js |
| drawSphere | 17217 | 25 | — | 0260-volume.js |
| clearVolume | 17243 | 8 | — | 0260-volume.js |
| setVolumeShade | 17253 | 15 | — | 0260-volume.js |
| solidNow | 17276 | 7 | — | 0260-volume.js |
| showSolidValues | 17283 | 17 | — | 0260-volume.js |
| solidRefresh | 17301 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17306 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17313 | 30 | — | 0260-volume.js |
| volumeSetup | 17344 | 10 | — | 0260-volume.js |
| realRegion | 17364 | 10 | — | 0260-volume.js |
| findRealRegion | 17374 | 58 | — | 0260-volume.js |
| signChanges | 17433 | 9 | — | 0260-volume.js |
| polar | 17442 | 1 | — | 0260-volume.js |
| regionExpr | 17445 | 6 | — | 0260-volume.js |
| regionNumeric | 17453 | 10 | — | 0260-volume.js |
| regionDigits | 17464 | 1 | — | 0260-volume.js |
| regionExact | 17470 | 1 | — | 0260-volume.js |
| regionIntegral | 17473 | 9 | — | 0260-volume.js |
| aboutValue | 17483 | 1 | — | 0260-volume.js |
| computeVolume | 17486 | 32 | — | 0260-volume.js |
| encOffer | 17521 | 9 | — | 0260-volume.js |
| computeSurface | 17532 | 64 | — | 0260-volume.js |
| encD | 17619 | 1 | — | 0260-volume.js |
| encGrid | 17621 | 5 | — | 0260-volume.js |
| encParts | 17627 | 22 | — | 0260-volume.js |
| encEdge | 17651 | 14 | — | 0260-volume.js |
| nearSimples | 17666 | 12 | — | 0260-volume.js |
| nearSimple | 17678 | 1 | — | 0260-volume.js |
| shiftSq | 17680 | 1 | — | 0260-volume.js |
| encValues | 17682 | 1 | — | 0260-volume.js |
| encRound | 17684 | 39 | — | 0260-volume.js |
| encRect | 17725 | 33 | — | 0260-volume.js |
| encSum | 17760 | 28 | — | 0260-volume.js |
| encNumeric | 17790 | 6 | — | 0260-volume.js |
| encText | 17797 | 12 | — | 0260-volume.js |
| encExpr | 17811 | 13 | — | 0260-volume.js |
| encIntegral | 17826 | 20 | — | 0260-volume.js |
| encRegion | 17849 | 34 | — | 0260-volume.js |
| computeEnclosed | 17884 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17974 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17975 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17988 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18000 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18021 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18023 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18122 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18194 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18211 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18211 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18213 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18220 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18235 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18243 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18249 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18283 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18293 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18305 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18389 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18395 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18404 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18477 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18479 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18488 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18513 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18544 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18610 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18630 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18643 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18654 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18655 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18661 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18711 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18712 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18718 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18742 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18751 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18782 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18789 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18792 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18799 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18817 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18821 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18844 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18851 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18856 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18857 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19040 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19053 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19103 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19111 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19127 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19161 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19179 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19180 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19187 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19193 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19205 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19210 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19225 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19244 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19265 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19315 | 10 | — | 0290-3d-plot-1.js |
| labText | 19326 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19329 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19330 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19341 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19356 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19361 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19380 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19395 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19424 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19426 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19428 | 1 | — | 0290-3d-plot-1.js |
| digits | 19430 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19440 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19444 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19451 | 29 | — | 0290-3d-plot-1.js |
| digText | 19481 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19490 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19492 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19494 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19498 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19510 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19590 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19599 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19615 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19622 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19791 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19818 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19847 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19868 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19880 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19893 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19906 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19966 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19969 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19998 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20076 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20107 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20149 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20195 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20202 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20208 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20217 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20222 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20228 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20229 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20230 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20234 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20235 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20236 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20244 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20296 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20320 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20377 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20407 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20438 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20462 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20469 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20524 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20531 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20742 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20761 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20804 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20807 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20808 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20810 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20814 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20820 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20935 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20984 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21004 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21139 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21152 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21209 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21330 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21495 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21538 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21738 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21759 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21761 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21772 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21791 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21822 | 1 | — | 0310-3d-plot-3.js |
| pp | 21824 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21827 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21834 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21844 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21851 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21889 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21929 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21937 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21944 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21974 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21976 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21983 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22000 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22014 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22089 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22204 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22274 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22303 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22356 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22381 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22440 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22452 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22704 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22708 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23491 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23504 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23525 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23556 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23776 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23777 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23779 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23791 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23795 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23801 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23813 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23859 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23873 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23893 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23916 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23940 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23961 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23976 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23996 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24021 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24031 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24054 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24067 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24093 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24623 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24629 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24631 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24650 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24708 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24712 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24718 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24726 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24738 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24940 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24943 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24946 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24947 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24948 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24974 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24981 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24993 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25002 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25022 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25045 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25051 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25055 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25074 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25112 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25156 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25192 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25193 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25199 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25201 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25213 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25226 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25238 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25249 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25268 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25281 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25303 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25310 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25327 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25372 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25400 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25415 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25452 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25520 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25733 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25758 | 14 | — | 0380-user-definitions.js |
| noteNames | 25773 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25789 | 26 | — | 0380-user-definitions.js |
| renameDef | 25819 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25828 | 1 | — | 0380-user-definitions.js |
| openDefs | 25829 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25976 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25984 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26003 | 9 | — | 0390-exchange-rates.js |
| openRates | 26012 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26046 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26056 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26057 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26066 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26077 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26087 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26131 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26152 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26164 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26177 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26190 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26191 | 28 | — | 0400-history-search-selection.js |
| selKey | 26224 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26225 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26249 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26274 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26282 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26310 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26318 | 12 | — | 0400-history-search-selection.js |
| selMore | 26330 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26403 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26408 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26420 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26421 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26437 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26446 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26471 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26496 | 12 | — | 0410-memory-keys.js |
| showMemory | 26508 | 6 | — | 0410-memory-keys.js |
| memOp | 26520 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26537 | 3 | — | 0410-memory-keys.js |
| memAdd | 26540 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26590 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26607 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26617 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26623 | 5 | — | 0420-what-is-new.js |
| closeNews | 26630 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26631 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26676 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26699 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26700 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26703 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26714 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26716 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26745 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26755 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26760 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26769 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26819 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26821 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26837 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26846 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26855 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26873 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26895 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26913 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26922 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26939 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26942 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26948 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26957 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26978 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27002 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27023 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27024 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27038 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27044 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27050 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27065 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27169 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27176 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27204 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27210 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27219 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27226 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27235 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27240 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27245 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27246 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27247 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27256 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27261 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27272 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27279 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27303 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27306 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27323 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27354 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27361 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27364 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27367 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27371 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27382 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27401 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27620 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27638 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27640 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27648 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27651 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27660 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27667 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27674 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27702 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27703 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27707 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27719 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27733 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27795 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27828 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27917 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27930 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27963 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28026 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28028 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28064 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28079 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28081 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28091 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28097 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28110 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28124 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28185 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28195 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28205 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28308 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28383 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28433 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28506 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28546 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28551 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28557 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28615 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28622 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28624 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28646 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28652 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28698 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28717 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28723 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28729 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28775 | 1 | — | 0450-conversion.js |
| fuelFrom | 28776 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28779 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28798 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28800 | 5 | — | 0460-statistics-1.js |
| statNum | 28806 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28821 | 5 | — | 0460-statistics-1.js |
| statVal | 28830 | 4 | — | 0460-statistics-1.js |
| statPlain | 28842 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28853 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28865 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28877 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28890 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28897 | 4 | — | 0460-statistics-1.js |
| statMedian | 28907 | 1 | — | 0460-statistics-1.js |
| statSum | 28911 | 5 | — | 0460-statistics-1.js |
| statOne | 28917 | 17 | — | 0460-statistics-1.js |
| allSame | 28937 | 1 | — | 0460-statistics-1.js |
| statLine | 28940 | 17 | — | 0460-statistics-1.js |
| statR2 | 28959 | 10 | — | 0460-statistics-1.js |
| statModels | 28970 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29089 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29099 | 14 | — | 0460-statistics-1.js |
| slipKey | 29141 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29143 | 155 | — | 0460-statistics-1.js |
| importDecode | 29313 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29330 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29351 | 7 | — | 0460-statistics-1.js |
| importParse | 29359 | 33 | — | 0460-statistics-1.js |
| importFailText | 29392 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29403 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29418 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29493 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29517 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29523 | 2 | — | 0460-statistics-1.js |
| noteWord | 29527 | 1 | — | 0460-statistics-1.js |
| noteUses | 29529 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29543 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30219 | 9 | — | 0460-statistics-1.js |
| DISTS | 30229 | 7 | — | 0460-statistics-1.js |
| distCheck | 30238 | 7 | — | 0460-statistics-1.js |
| distPdf | 30246 | 14 | — | 0460-statistics-1.js |
| distMoments | 30281 | 7 | — | 0470-statistics-2.js |
| distRange | 30288 | 8 | — | 0470-statistics-2.js |
| distExpr | 30302 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30319 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30362 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30390 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30406 | 8 | — | 0470-statistics-2.js |
| tickNum | 30414 | 1 | — | 0470-statistics-2.js |
| binStep | 30418 | 10 | — | 0470-statistics-2.js |
| statPoly | 30429 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30450 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30452 | 1 | — | 0470-statistics-2.js |
| statsNow | 30458 | 1 | — | 0470-statistics-2.js |
| statsWith | 30465 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30477 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30500 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30514 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31252 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31629 | 1 | — | 0480-tools-1.js |
| toolMatches | 31630 | 6 | — | 0480-tools-1.js |
| toolTexts | 31641 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31654 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31663 | 4 | — | 0480-tools-1.js |
| toolMoment | 31672 | 1 | — | 0480-tools-1.js |
| toolCopy | 31673 | 1 | — | 0480-tools-1.js |
| toolKeep | 31674 | 1 | — | 0480-tools-1.js |
| toolMemo | 31676 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31677 | 1 | — | 0480-tools-1.js |
| itApi | 31678 | 8 | — | 0480-tools-1.js |
| loadCAD | 31687 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31693 | 4 | — | 0480-tools-1.js |
| cadApi | 31697 | 12 | — | 0480-tools-1.js |
| openCAD | 31709 | 4 | — | 0480-tools-1.js |
| pickCad | 31715 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31740 | 8 | — | 0480-tools-1.js |
| cadArrived | 31748 | 26 | — | 0480-tools-1.js |
| loadAR | 31775 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31778 | 4 | — | 0480-tools-1.js |
| arApi | 31784 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31791 | 3 | — | 0480-tools-1.js |
| loadTech | 31797 | 4 | — | 0480-tools-1.js |
| jsonOf | 31801 | 1 | — | 0480-tools-1.js |
| techApi | 31802 | 23 | — | 0480-tools-1.js |
| openTech | 31825 | 3 | — | 0480-tools-1.js |
| addToolLine | 31830 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31844 | 1 | — | 0480-tools-1.js |
| itKindOf | 31849 | 15 | — | 0480-tools-1.js |
| itWork | 31864 | 4 | — | 0480-tools-1.js |
| itPreview | 31869 | 8 | — | 0480-tools-1.js |
| itCommit | 31878 | 8 | — | 0480-tools-1.js |
| updateItBand | 31889 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31905 | 3 | — | 0480-tools-1.js |
| useTool | 31908 | 11 | — | 0480-tools-1.js |
| toolRow | 31919 | 5 | — | 0480-tools-1.js |
| openTools | 31924 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31990 | 2 | — | 0480-tools-1.js |
| PV | 31993 | 23 | — | 0480-tools-1.js |
| PHYS | 32018 | 144 | — | 0480-tools-1.js |
| sigDigits | 32163 | 8 | — | 0480-tools-1.js |
| sigRound | 32173 | 13 | — | 0480-tools-1.js |
| unitShow | 32187 | 1 | — | 0480-tools-1.js |
| supNum | 32188 | 1 | — | 0480-tools-1.js |
| unitDim | 32191 | 8 | — | 0480-tools-1.js |
| physValue | 32201 | 11 | — | 0480-tools-1.js |
| physParse | 32213 | 6 | — | 0480-tools-1.js |
| physSolve | 32220 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32260 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32461 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32462 | 1 | — | 0480-tools-1.js |
| prRng | 32465 | 5 | — | 0480-tools-1.js |
| prGcd | 32470 | 1 | — | 0480-tools-1.js |
| prQ | 32471 | 1 | — | 0480-tools-1.js |
| prQtext | 32472 | 1 | — | 0480-tools-1.js |
| prPoly | 32475 | 9 | — | 0480-tools-1.js |
| prMake | 32485 | 75 | — | 0480-tools-1.js |
| prSteps | 32561 | 1 | — | 0480-tools-1.js |
| prAsk | 32562 | 6 | — | 0480-tools-1.js |
| prAnswer | 32569 | 8 | — | 0480-tools-1.js |
| prParts | 32578 | 7 | — | 0480-tools-1.js |
| prJudge | 32586 | 23 | — | 0480-tools-1.js |
| prHint | 32610 | 11 | — | 0480-tools-1.js |
| prRedo | 32621 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32622 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32623 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32627 | 2 | — | 0480-tools-1.js |
| prIsIT | 32629 | 1 | — | 0480-tools-1.js |
| prSub | 32630 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32631 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32632 | 76 | — | 0480-tools-1.js |
| prAskIT | 32708 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32734 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32746 | 18 | — | 0480-tools-1.js |
| prHintIT | 32765 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32793 | 32 | — | 0480-tools-1.js |
| itGoName | 32941 | 6 | — | 0490-tools-2.js |
| itGo | 32947 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32952 | 23 | — | 0490-tools-2.js |
| openITIndex | 32975 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32989 | 13 | — | 0490-tools-2.js |
| prPrint | 33002 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33012 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33122 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33206 | 1 | — | 0490-tools-2.js |
| cardOf | 33215 | 1 | — | 0490-tools-2.js |
| levelName | 33216 | 1 | — | 0490-tools-2.js |
| openLearn | 33217 | 30 | — | 0490-tools-2.js |
| cardGraph | 33248 | 34 | — | 0490-tools-2.js |
| cardExample | 33286 | 18 | — | 0490-tools-2.js |
| cardSection | 33304 | 1 | — | 0490-tools-2.js |
| symLearned | 33321 | 1 | — | 0490-tools-2.js |
| symDictInto | 33322 | 26 | — | 0490-tools-2.js |
| symExample | 33352 | 7 | — | 0490-tools-2.js |
| symSlider | 33360 | 25 | — | 0490-tools-2.js |
| openSymCard | 33386 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33413 | 33 | — | 0490-tools-2.js |
| openCard | 33447 | 34 | — | 0490-tools-2.js |
| autoArgs | 33482 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33492 | 27 | — | 0490-tools-2.js |
| keyWhere | 33523 | 8 | — | 0490-tools-2.js |
| howShown | 33531 | 1 | — | 0490-tools-2.js |
| howGo | 33532 | 1 | — | 0490-tools-2.js |
| howRow | 33533 | 9 | — | 0490-tools-2.js |
| cardForLine | 33543 | 24 | — | 0490-tools-2.js |
| cardKeys | 33568 | 1 | — | 0490-tools-2.js |
| cardHow | 33573 | 7 | — | 0490-tools-2.js |
| lsE | 33581 | 1 | — | 0490-tools-2.js |
| lsS | 33582 | 1 | — | 0490-tools-2.js |
| lessonFill | 33593 | 10 | — | 0490-tools-2.js |
| prHow | 33604 | 1 | — | 0490-tools-2.js |
| unitSheet | 33607 | 10 | — | 0490-tools-2.js |
| newestLine | 33620 | 1 | — | 0490-tools-2.js |
| openToolId | 33621 | 1 | — | 0490-tools-2.js |
| open3dTry | 33622 | 7 | — | 0490-tools-2.js |
| needLine | 33629 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33630 | 36 | — | 0490-tools-2.js |
| openAppCard | 33666 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33685 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33690 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33698 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33710 | 8 | — | 0500-lists.js |
| openLists | 33718 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33728 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33794 | 2 | — | 0510-result-actions.js |
| copyActs | 33796 | 1 | — | 0510-result-actions.js |
| valueSheet | 33797 | 6 | — | 0510-result-actions.js |
| resultSheet | 33811 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33824 | 7 | — | 0510-result-actions.js |
| keepResult | 33838 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34011 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34216 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34253 | 10 | — | 0520-settings.js |
| fitBar | 34269 | 8 | — | 0520-settings.js |
| fitEntry | 34287 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34303 | 10 | — | 0520-settings.js |
| precisionSheet | 34314 | 14 | — | 0520-settings.js |
| cycle | 34328 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34354 | 5 | — | 0530-about.js |
| shareApp | 34360 | 6 | — | 0530-about.js |
| sendFeedback | 34368 | 9 | — | 0530-about.js |
| openAbout | 34377 | 51 | — | 0530-about.js |
| loadLicenses | 34429 | 10 | — | 0530-about.js |
| openLicenses | 34439 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34469 | 1 | — | 0540-pro.js |
| proPrompt | 34475 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34512 | 5 | — | 0540-pro.js |
| openTerms | 34520 | 1 | — | 0540-pro.js |
| cautionLine | 34526 | 4 | — | 0540-pro.js |
| joinSentences | 34531 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34536 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34548 | 1 | — | 0540-pro.js |
| PRO_LINE | 34550 | 24 | — | 0540-pro.js |
| PRO_INFO | 34575 | 32 | — | 0540-pro.js |
| proFeatures | 34611 | 7 | — | 0540-pro.js |
| proIco | 34641 | 6 | — | 0540-pro.js |
| freeFeatures | 34648 | 6 | — | 0540-pro.js |
| openPro | 34654 | 7 | — | 0540-pro.js |
| proStrip | 34665 | 18 | — | 0540-pro.js |
| fillPro | 34683 | 78 | — | 0540-pro.js |
| buyPro | 34761 | 4 | — | 0540-pro.js |
| restorePro | 34765 | 5 | — | 0540-pro.js |
| proChanged | 34771 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34787 | 30 | — | 0550-export.js |
| plainNumber | 34822 | 4 | — | 0550-export.js |
| clearHistImport | 34834 | 4 | histImport | 0550-export.js |
| importHistory | 34838 | 6 | histImport | 0550-export.js |
| csvContext | 34859 | 6 | — | 0550-export.js |
| readContext | 34865 | 13 | — | 0550-export.js |
| mapSnapshot | 34878 | 1 | — | 0550-export.js |
| fitFormOk | 34883 | 1 | — | 0550-export.js |
| histArith | 34889 | 28 | — | 0550-export.js |
| histValueOk | 34917 | 1 | — | 0550-export.js |
| histDec | 34925 | 1 | — | 0550-export.js |
| histKindCell | 34933 | 1 | — | 0550-export.js |
| histValueCell | 34940 | 1 | — | 0550-export.js |
| histSolFits | 34943 | 9 | — | 0550-export.js |
| histValueFits | 34955 | 21 | — | 0550-export.js |
| histToolFromFile | 34980 | 15 | — | 0550-export.js |
| histKeyExpr | 34996 | 1 | — | 0550-export.js |
| histFromComma | 34998 | 7 | — | 0550-export.js |
| histFromFile | 35009 | 6 | — | 0550-export.js |
| histExprFromFile | 35018 | 4 | — | 0550-export.js |
| histMinute | 35024 | 1 | — | 0550-export.js |
| histFileSame | 35037 | 23 | — | 0550-export.js |
| histAnswerKey | 35063 | 6 | — | 0550-export.js |
| histSameLine | 35072 | 2 | — | 0550-export.js |
| renumberRead | 35078 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35093 | 6 | — | 0550-export.js |
| parseHistoryFile | 35100 | 91 | — | 0550-export.js |
| histCsvKey | 35216 | 1 | — | 0550-export.js |
| readHistoryFile | 35225 | 85 | histPinned | 0550-export.js |
| historyFileText | 35314 | 1 | — | 0550-export.js |
| exportHistory | 35317 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35348 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35353 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35361 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35371 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35377 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35386 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35404 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35434 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35457 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35464 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35499 | 7 | — | 0570-back-pause.js |
| resetKeys | 35510 | 5 | — | 0570-back-pause.js |
| resetSheet | 35515 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35540 | 12 | — | 0570-back-pause.js |
| undoReady | 35554 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35558 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35560 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35563 | 7 | — | 0570-back-pause.js |
| resetAll | 35570 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35600 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35609 | 23 | — | 0570-back-pause.js |
| defsOf | 35632 | 1 | — | 0570-back-pause.js |
| namesGone | 35634 | 10 | — | 0570-back-pause.js |
| putBackLater | 35647 | 7 | — | 0570-back-pause.js |
| lostSheet | 35656 | 10 | — | 0570-back-pause.js |
| resetUndo | 35666 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35727 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35736 | 4 | — | 0570-back-pause.js |
| plainObj | 35740 | 1 | — | 0570-back-pause.js |
| keptInner | 35742 | 1 | — | 0570-back-pause.js |
| nameOk | 35744 | 1 | — | 0570-back-pause.js |
| textOk | 35745 | 1 | — | 0570-back-pause.js |
| defVarOk | 35746 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35747 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35750 | 2 | — | 0570-back-pause.js |
| backupValue | 35753 | 56 | — | 0570-back-pause.js |
| backupCheck | 35812 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35861 | 4 | — | 0570-back-pause.js |
| utf8Size | 35886 | 10 | — | 0570-back-pause.js |
| megabytes | 35896 | 1 | — | 0570-back-pause.js |
| groupedInt | 35897 | 1 | — | 0570-back-pause.js |
| backupOver | 35899 | 35 | — | 0570-back-pause.js |
| backupData | 35935 | 24 | — | 0570-back-pause.js |
| backupExport | 35959 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35996 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36010 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36028 | 13 | — | 0570-back-pause.js |
| backupArrived | 36042 | 7 | — | 0570-back-pause.js |
| backupSheet | 36050 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36080 | 1 | — | 0570-back-pause.js |
| defineEach | 36082 | 12 | — | 0570-back-pause.js |
| backupApply | 36094 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36143 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36144 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36177 | 3 | — | 0580-boot.js |
| activeSkin | 36180 | 1 | — | 0580-boot.js |
| skinFace | 36182 | 6 | — | 0580-boot.js |
| openSettingAt | 36189 | 8 | — | 0580-boot.js |
| openThemes | 36198 | 5 | — | 0580-boot.js |
| closeSkinTip | 36208 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36209 | 21 | skinTip | 0580-boot.js |
| tellBars | 36233 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36243 | 7 | — | 0580-boot.js |
| addKeyHint | 36251 | 4 | — | 0580-boot.js |
| syncKeyHints | 36255 | 6 | — | 0580-boot.js |
| fitKeyHints | 36263 | 13 | — | 0580-boot.js |
| applyTheme | 36277 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36308 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36332 | 20 | — | 0580-boot.js |
| chooseLanguage | 36355 | 5 | — | 0580-boot.js |
| langAutoLabel | 36361 | 5 | — | 0580-boot.js |
| langAutoNote | 36366 | 1 | — | 0580-boot.js |
| setLanguage | 36367 | 25 | — | 0580-boot.js |
| boot | 36416 | 28 | — | 0580-boot.js |
| startupMark | 36449 | 8 | — | 0580-boot.js |
| startEngine | 36457 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
