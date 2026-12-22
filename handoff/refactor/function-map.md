# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,519、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22713 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30519 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29548 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24098 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22457 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5157 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27406 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25525 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34016 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16269 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13383 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21543 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24743 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32265 | 193 | tools | 0480-tools-1.js |
| openWhole | 8859 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18862 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20536 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31257 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19627 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16492 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21335 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29148 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11167 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25834 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32023 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17057 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16014 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15768 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14063 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21009 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11329 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27640 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10601 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26007 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7995 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26135 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29421 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12240 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36147 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5134 | 3 | 2 | commit, commitWork |
| stopping | 5134 | 3 | 2 | commit, commitWork |
| skinTip | 36212 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5134 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11700 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12240 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34836 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26850 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34349 | 3 | 1 | startEngine |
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
| askExact | 7827 | 5 | — | 0120-giac-3.js |
| knowSure | 7834 | 17 | — | 0120-giac-3.js |
| sureRefs | 7852 | 1 | — | 0120-giac-3.js |
| lineAgain | 7858 | 1 | — | 0120-giac-3.js |
| bigExact | 7859 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7901 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7913 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7919 | 4 | — | 0120-giac-3.js |
| insertResult | 7924 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7962 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7971 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7973 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7979 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7980 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7988 | 1 | — | 0120-giac-3.js |
| renderHistory | 7996 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8035 | 4 | — | 0120-giac-3.js |
| drawOlder | 8039 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8054 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8058 | 12 | — | 0120-giac-3.js |
| historyItem | 8071 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8134 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8160 | 16 | — | 0120-giac-3.js |
| oneItems | 8182 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8183 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8184 | 11 | — | 0120-giac-3.js |
| oneLines | 8195 | 14 | — | 0120-giac-3.js |
| edgeFade | 8211 | 6 | — | 0120-giac-3.js |
| fadeSel | 8221 | 1 | — | 0120-giac-3.js |
| fadesIn | 8222 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8235 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8244 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8270 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8321 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8322 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8330 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8364 | 92 | — | 0120-giac-3.js |
| functionOfX | 8459 | 8 | — | 0120-giac-3.js |
| outerParens | 8468 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8487 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8546 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8556 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8566 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8579 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8583 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8595 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8608 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8611 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8631 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8637 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8638 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8645 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8674 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8675 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8679 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8699 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8812 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8859 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9048 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9113 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9145 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9165 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10277 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10289 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10312 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10315 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10319 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10336 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10341 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10353 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10364 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10426 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10465 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10585 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10627 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10634 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10635 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10648 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10649 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10650 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10656 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10682 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10690 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10756 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10798 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10807 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10816 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10825 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10835 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10849 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10865 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10870 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10882 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10883 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10884 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10886 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10889 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10896 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10908 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10909 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10911 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10920 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10923 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10934 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10935 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10952 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10968 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10983 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10997 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10998 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11000 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11047 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11065 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11073 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11094 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11095 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11106 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11119 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11153 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11167 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11321 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11330 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11348 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11357 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11378 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11384 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11405 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11411 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11421 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11436 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11468 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11473 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11512 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11541 | 17 | — | 0150-a-line-of-the.js |
| panel | 11560 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11605 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11672 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11680 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11701 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11706 | 14 | — | 0160-examples.js |
| runStarter | 11720 | 6 | nextOpts | 0160-examples.js |
| useExample | 11870 | 5 | — | 0160-examples.js |
| openExamples | 11875 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11909 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11944 | 7 | — | 0170-catalogs.js |
| catName | 11988 | 1 | — | 0170-catalogs.js |
| openCatalog | 12107 | 73 | — | 0170-catalogs.js |
| catalogRow | 12180 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12213 | 11 | — | 0170-catalogs.js |
| useItem | 12224 | 5 | — | 0170-catalogs.js |
| unitText | 12266 | 5 | — | 0170-catalogs.js |
| loadSugData | 12271 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12278 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12306 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12322 | 15 | — | 0170-catalogs.js |
| unitsIn | 12339 | 14 | — | 0170-catalogs.js |
| unitNote | 12353 | 1 | — | 0170-catalogs.js |
| conversionChips | 12355 | 13 | — | 0170-catalogs.js |
| nameChips | 12370 | 40 | — | 0170-catalogs.js |
| unitCategory | 12411 | 4 | — | 0170-catalogs.js |
| showSuggest | 12415 | 11 | — | 0170-catalogs.js |
| applySuggest | 12427 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12448 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12490 | 62 | — | 0170-catalogs.js |
| argContext | 12557 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12575 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12611 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12639 | 1 | — | 0180-plot.js |
| topParts | 12641 | 12 | — | 0180-plot.js |
| topEquals | 12654 | 9 | — | 0180-plot.js |
| lineItems | 12666 | 28 | — | 0180-plot.js |
| equal2dKey | 12698 | 1 | — | 0180-plot.js |
| equal2dFor | 12699 | 9 | — | 0180-plot.js |
| plotItems | 12708 | 7 | — | 0180-plot.js |
| itemDefines | 12718 | 1 | — | 0180-plot.js |
| boxKind | 12732 | 1 | — | 0180-plot.js |
| tRange | 12734 | 1 | — | 0180-plot.js |
| sampleCurve | 12736 | 27 | — | 0180-plot.js |
| marchCells | 12765 | 48 | — | 0180-plot.js |
| gridAxis | 12813 | 1 | — | 0180-plot.js |
| computeImplicit | 12815 | 50 | — | 0180-plot.js |
| implicitWindow | 12866 | 8 | — | 0180-plot.js |
| shownExpr | 12877 | 1 | — | 0180-plot.js |
| setItems | 12878 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12919 | 1 | — | 0190-sliders.js |
| sliderLetters | 12921 | 13 | — | 0190-sliders.js |
| withSliders | 12935 | 4 | — | 0190-sliders.js |
| sliderOf | 12942 | 9 | — | 0190-sliders.js |
| sliderSet | 12951 | 5 | — | 0190-sliders.js |
| sliderValues | 12956 | 5 | — | 0190-sliders.js |
| sliderShown | 12961 | 1 | — | 0190-sliders.js |
| sliderBox | 12964 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13090 | 22 | — | 0190-sliders.js |
| sliderGif | 13114 | 39 | — | 0190-sliders.js |
| frameWithBand | 13154 | 12 | — | 0190-sliders.js |
| closedCurve | 13168 | 6 | — | 0190-sliders.js |
| selfCrossings | 13180 | 35 | — | 0190-sliders.js |
| crossesItself | 13215 | 38 | — | 0190-sliders.js |
| overlapShare | 13256 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13292 | 1 | — | 0190-sliders.js |
| curveValue | 13293 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13309 | 23 | — | 0190-sliders.js |
| computeCurves | 13332 | 12 | — | 0190-sliders.js |
| curvesBox | 13345 | 8 | — | 0190-sliders.js |
| drawCurves | 13353 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13373 | 10 | — | 0190-sliders.js |
| openPlot | 13383 | 200 | — | 0190-sliders.js |
| openPlotWith | 13591 | 30 | — | 0190-sliders.js |
| askEngine | 13627 | 4 | — | 0190-sliders.js |
| numValue | 13635 | 4 | — | 0190-sliders.js |
| exactText | 13640 | 4 | — | 0190-sliders.js |
| applyPending | 13645 | 45 | — | 0190-sliders.js |
| compute | 13690 | 92 | — | 0190-sliders.js |
| autoView | 13782 | 50 | — | 0190-sliders.js |
| ctlRoom | 13833 | 4 | — | 0190-sliders.js |
| withoutRoom | 13838 | 5 | — | 0190-sliders.js |
| gifRoom | 13844 | 5 | — | 0190-sliders.js |
| niceStep | 13849 | 6 | — | 0190-sliders.js |
| engineNum | 13856 | 3 | — | 0190-sliders.js |
| fmt | 13860 | 7 | — | 0190-sliders.js |
| gridValues | 13869 | 8 | — | 0190-sliders.js |
| viewOk | 13878 | 4 | — | 0190-sliders.js |
| draw | 13882 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13993 | 27 | — | 0190-sliders.js |
| shortValue | 14022 | 10 | — | 0190-sliders.js |
| zoom | 14032 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14063 | 134 | — | 0190-sliders.js |
| showPoint | 14197 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14223 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14272 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14273 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14278 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14294 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14298 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14299 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14314 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14343 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14353 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14374 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14431 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14433 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14442 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14453 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14464 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14475 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14500 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14515 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14536 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14543 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14550 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14569 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14587 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14589 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14602 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14629 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14631 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14636 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14659 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14678 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14701 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14707 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14715 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14734 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14765 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14777 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14790 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14792 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14797 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14803 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14804 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14806 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14807 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14814 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14832 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14859 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14927 | 56 | — | 0230-area.js |
| syncAreaBox | 14984 | 8 | — | 0230-area.js |
| setAreaOpen | 14994 | 11 | — | 0230-area.js |
| revToggled | 15007 | 11 | — | 0230-area.js |
| revFailed | 15026 | 6 | — | 0230-area.js |
| revLit | 15032 | 1 | — | 0230-area.js |
| revTo3d | 15033 | 25 | — | 0230-area.js |
| revHint | 15060 | 13 | — | 0230-area.js |
| revReady | 15075 | 7 | — | 0230-area.js |
| buildShapes | 15086 | 27 | — | 0230-area.js |
| buildShapes2d | 15113 | 1 | — | 0230-area.js |
| drawShape2d | 15116 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15127 | 19 | — | 0230-area.js |
| areaG | 15146 | 1 | — | 0230-area.js |
| areaTyped | 15150 | 1 | — | 0230-area.js |
| areaPairChanged | 15151 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15218 | 16 | — | 0230-area.js |
| findCrossings | 15238 | 34 | — | 0230-area.js |
| crossingsOver | 15275 | 12 | — | 0230-area.js |
| niceNumber | 15289 | 14 | — | 0230-area.js |
| short | 15303 | 1 | — | 0230-area.js |
| numberPart | 15305 | 4 | — | 0230-area.js |
| splitRoots | 15310 | 8 | — | 0230-area.js |
| computeArea | 15321 | 10 | — | 0230-area.js |
| areaKey | 15332 | 4 | — | 0230-area.js |
| showAreaMode | 15336 | 7 | — | 0230-area.js |
| setAreaMode | 15343 | 11 | — | 0230-area.js |
| revealArea | 15355 | 9 | — | 0230-area.js |
| computeAreaOnly | 15365 | 75 | — | 0230-area.js |
| seriesY | 15442 | 11 | — | 0230-area.js |
| drawArea | 15453 | 88 | — | 0230-area.js |
| fmtK | 15542 | 5 | — | 0230-area.js |
| revState | 15548 | 4 | — | 0230-area.js |
| revUndoable | 15552 | 12 | — | 0230-area.js |
| revRestore | 15564 | 7 | — | 0230-area.js |
| revOpen | 15572 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15591 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15592 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15594 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15599 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15611 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15614 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15628 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15662 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15669 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15677 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15697 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15707 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15711 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15766 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15768 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15906 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15933 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16014 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16158 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16190 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16203 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16219 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16220 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16222 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16234 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16247 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16254 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16258 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16269 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16475 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16492 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16658 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16676 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16679 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16703 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16723 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16730 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16755 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16768 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16834 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16948 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16983 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16996 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17026 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17048 | 1 | — | 0260-volume.js |
| shapeTo3d | 17050 | 7 | — | 0260-volume.js |
| buildVolume3d | 17057 | 143 | — | 0260-volume.js |
| volumeAuto | 17202 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17214 | 6 | — | 0260-volume.js |
| drawSphere | 17222 | 25 | — | 0260-volume.js |
| clearVolume | 17248 | 8 | — | 0260-volume.js |
| setVolumeShade | 17258 | 15 | — | 0260-volume.js |
| solidNow | 17281 | 7 | — | 0260-volume.js |
| showSolidValues | 17288 | 17 | — | 0260-volume.js |
| solidRefresh | 17306 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17311 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17318 | 30 | — | 0260-volume.js |
| volumeSetup | 17349 | 10 | — | 0260-volume.js |
| realRegion | 17369 | 10 | — | 0260-volume.js |
| findRealRegion | 17379 | 58 | — | 0260-volume.js |
| signChanges | 17438 | 9 | — | 0260-volume.js |
| polar | 17447 | 1 | — | 0260-volume.js |
| regionExpr | 17450 | 6 | — | 0260-volume.js |
| regionNumeric | 17458 | 10 | — | 0260-volume.js |
| regionDigits | 17469 | 1 | — | 0260-volume.js |
| regionExact | 17475 | 1 | — | 0260-volume.js |
| regionIntegral | 17478 | 9 | — | 0260-volume.js |
| aboutValue | 17488 | 1 | — | 0260-volume.js |
| computeVolume | 17491 | 32 | — | 0260-volume.js |
| encOffer | 17526 | 9 | — | 0260-volume.js |
| computeSurface | 17537 | 64 | — | 0260-volume.js |
| encD | 17624 | 1 | — | 0260-volume.js |
| encGrid | 17626 | 5 | — | 0260-volume.js |
| encParts | 17632 | 22 | — | 0260-volume.js |
| encEdge | 17656 | 14 | — | 0260-volume.js |
| nearSimples | 17671 | 12 | — | 0260-volume.js |
| nearSimple | 17683 | 1 | — | 0260-volume.js |
| shiftSq | 17685 | 1 | — | 0260-volume.js |
| encValues | 17687 | 1 | — | 0260-volume.js |
| encRound | 17689 | 39 | — | 0260-volume.js |
| encRect | 17730 | 33 | — | 0260-volume.js |
| encSum | 17765 | 28 | — | 0260-volume.js |
| encNumeric | 17795 | 6 | — | 0260-volume.js |
| encText | 17802 | 12 | — | 0260-volume.js |
| encExpr | 17816 | 13 | — | 0260-volume.js |
| encIntegral | 17831 | 20 | — | 0260-volume.js |
| encRegion | 17854 | 34 | — | 0260-volume.js |
| computeEnclosed | 17889 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17979 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17980 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17993 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18005 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18026 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18028 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18127 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18199 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18216 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18216 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18218 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18225 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18240 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18248 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18254 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18288 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18298 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18310 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18394 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18400 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18409 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18482 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18484 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18493 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18518 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18549 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18615 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18635 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18648 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18659 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18660 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18666 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18716 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18717 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18723 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18747 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18756 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18787 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18794 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18797 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18804 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18822 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18826 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18849 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18856 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18861 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18862 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19045 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19058 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19108 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19116 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19132 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19166 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19184 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19185 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19192 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19198 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19210 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19215 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19230 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19249 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19270 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19320 | 10 | — | 0290-3d-plot-1.js |
| labText | 19331 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19334 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19335 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19346 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19361 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19366 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19385 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19400 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19429 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19431 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19433 | 1 | — | 0290-3d-plot-1.js |
| digits | 19435 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19445 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19449 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19456 | 29 | — | 0290-3d-plot-1.js |
| digText | 19486 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19495 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19497 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19499 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19503 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19515 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19595 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19604 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19620 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19627 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19796 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19823 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19852 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19873 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19885 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19898 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19911 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19971 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19974 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20003 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20081 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20112 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20154 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20200 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20207 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20213 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20222 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20227 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20233 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20234 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20235 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20239 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20240 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20241 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20249 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20301 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20325 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20382 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20412 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20443 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20467 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20474 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20529 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20536 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20747 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20766 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20809 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20812 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20813 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20815 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20819 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20825 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20940 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20989 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21009 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21144 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21157 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21214 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21335 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21500 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21543 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21743 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21764 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21766 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21777 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21796 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21827 | 1 | — | 0310-3d-plot-3.js |
| pp | 21829 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21832 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21839 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21849 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21856 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21894 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21934 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21942 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21949 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21979 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21981 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21988 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22005 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22019 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22094 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22209 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22279 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22308 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22361 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22386 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22445 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22457 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22709 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22713 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23496 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23509 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23530 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23561 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23781 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23782 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23784 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23796 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23799 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23800 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23806 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23817 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23818 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23864 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23878 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23898 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23921 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23945 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23966 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23981 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24001 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24026 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24036 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24059 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24072 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24098 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24628 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24634 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24636 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24655 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24713 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24717 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24723 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24731 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24743 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24945 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24948 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24951 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24952 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24953 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24979 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24986 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24998 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25007 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25027 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25050 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25056 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25060 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25079 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25117 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25161 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25195 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25198 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25204 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25206 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25218 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25231 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25243 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25254 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25273 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25286 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25308 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25315 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25327 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25332 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25377 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25405 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25420 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25457 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25525 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25738 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25763 | 14 | — | 0380-user-definitions.js |
| noteNames | 25778 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25794 | 26 | — | 0380-user-definitions.js |
| renameDef | 25824 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25833 | 1 | — | 0380-user-definitions.js |
| openDefs | 25834 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25981 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25989 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26008 | 9 | — | 0390-exchange-rates.js |
| openRates | 26017 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26051 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26061 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26062 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26071 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26082 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26092 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26136 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26157 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26169 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26182 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26195 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26196 | 28 | — | 0400-history-search-selection.js |
| selKey | 26229 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26230 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26254 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26279 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26287 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26315 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26323 | 12 | — | 0400-history-search-selection.js |
| selMore | 26335 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26408 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26413 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26425 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26426 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26442 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26451 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26476 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26501 | 12 | — | 0410-memory-keys.js |
| showMemory | 26513 | 6 | — | 0410-memory-keys.js |
| memOp | 26525 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26542 | 3 | — | 0410-memory-keys.js |
| memAdd | 26545 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26595 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26612 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26622 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26628 | 5 | — | 0420-what-is-new.js |
| closeNews | 26635 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26636 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26681 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26704 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26705 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26708 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26719 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26721 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26750 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26760 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26765 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26774 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26824 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26826 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26842 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26851 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26860 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26878 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26900 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26918 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26927 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26944 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26947 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26953 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26962 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26972 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26983 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27007 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27029 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27043 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27049 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27055 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27070 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27174 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27181 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27209 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27215 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27224 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27231 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27240 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27245 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27250 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27251 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27252 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27261 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27266 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27277 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27284 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27308 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27311 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27328 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27359 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27366 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27369 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27372 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27376 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27387 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27406 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27625 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27643 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27645 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27653 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27656 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27665 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27672 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27679 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27707 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27708 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27712 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27724 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27738 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27800 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27833 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27922 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27935 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27968 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28031 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28033 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28069 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28079 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28081 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28081 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28084 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28087 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28102 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28115 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28124 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28129 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28190 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28200 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28210 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28313 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28388 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28438 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28511 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28551 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28556 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28562 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28620 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28627 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28629 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28649 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28653 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28656 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28657 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28703 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28718 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28722 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28728 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28734 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28780 | 1 | — | 0450-conversion.js |
| fuelFrom | 28781 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28784 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28803 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28805 | 5 | — | 0460-statistics-1.js |
| statNum | 28811 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28826 | 5 | — | 0460-statistics-1.js |
| statVal | 28835 | 4 | — | 0460-statistics-1.js |
| statPlain | 28847 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28858 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28870 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28882 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28895 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28902 | 4 | — | 0460-statistics-1.js |
| statMedian | 28912 | 1 | — | 0460-statistics-1.js |
| statSum | 28916 | 5 | — | 0460-statistics-1.js |
| statOne | 28922 | 17 | — | 0460-statistics-1.js |
| allSame | 28942 | 1 | — | 0460-statistics-1.js |
| statLine | 28945 | 17 | — | 0460-statistics-1.js |
| statR2 | 28964 | 10 | — | 0460-statistics-1.js |
| statModels | 28975 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29094 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29104 | 14 | — | 0460-statistics-1.js |
| slipKey | 29146 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29148 | 155 | — | 0460-statistics-1.js |
| importDecode | 29318 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29335 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29356 | 7 | — | 0460-statistics-1.js |
| importParse | 29364 | 33 | — | 0460-statistics-1.js |
| importFailText | 29397 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29408 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29423 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29498 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29522 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29528 | 2 | — | 0460-statistics-1.js |
| noteWord | 29532 | 1 | — | 0460-statistics-1.js |
| noteUses | 29534 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29548 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30224 | 9 | — | 0460-statistics-1.js |
| DISTS | 30234 | 7 | — | 0460-statistics-1.js |
| distCheck | 30243 | 7 | — | 0460-statistics-1.js |
| distPdf | 30251 | 14 | — | 0460-statistics-1.js |
| distMoments | 30286 | 7 | — | 0470-statistics-2.js |
| distRange | 30293 | 8 | — | 0470-statistics-2.js |
| distExpr | 30307 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30324 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30367 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30395 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30411 | 8 | — | 0470-statistics-2.js |
| tickNum | 30419 | 1 | — | 0470-statistics-2.js |
| binStep | 30423 | 10 | — | 0470-statistics-2.js |
| statPoly | 30434 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30455 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30457 | 1 | — | 0470-statistics-2.js |
| statsNow | 30463 | 1 | — | 0470-statistics-2.js |
| statsWith | 30470 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30482 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30505 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30519 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31257 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31634 | 1 | — | 0480-tools-1.js |
| toolMatches | 31635 | 6 | — | 0480-tools-1.js |
| toolTexts | 31646 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31659 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31668 | 4 | — | 0480-tools-1.js |
| toolMoment | 31677 | 1 | — | 0480-tools-1.js |
| toolCopy | 31678 | 1 | — | 0480-tools-1.js |
| toolKeep | 31679 | 1 | — | 0480-tools-1.js |
| toolMemo | 31681 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31682 | 1 | — | 0480-tools-1.js |
| itApi | 31683 | 8 | — | 0480-tools-1.js |
| loadCAD | 31692 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31698 | 4 | — | 0480-tools-1.js |
| cadApi | 31702 | 12 | — | 0480-tools-1.js |
| openCAD | 31714 | 4 | — | 0480-tools-1.js |
| pickCad | 31720 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31745 | 8 | — | 0480-tools-1.js |
| cadArrived | 31753 | 26 | — | 0480-tools-1.js |
| loadAR | 31780 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31783 | 4 | — | 0480-tools-1.js |
| arApi | 31789 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31796 | 3 | — | 0480-tools-1.js |
| loadTech | 31802 | 4 | — | 0480-tools-1.js |
| jsonOf | 31806 | 1 | — | 0480-tools-1.js |
| techApi | 31807 | 23 | — | 0480-tools-1.js |
| openTech | 31830 | 3 | — | 0480-tools-1.js |
| addToolLine | 31835 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31849 | 1 | — | 0480-tools-1.js |
| itKindOf | 31854 | 15 | — | 0480-tools-1.js |
| itWork | 31869 | 4 | — | 0480-tools-1.js |
| itPreview | 31874 | 8 | — | 0480-tools-1.js |
| itCommit | 31883 | 8 | — | 0480-tools-1.js |
| updateItBand | 31894 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31910 | 3 | — | 0480-tools-1.js |
| useTool | 31913 | 11 | — | 0480-tools-1.js |
| toolRow | 31924 | 5 | — | 0480-tools-1.js |
| openTools | 31929 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31995 | 2 | — | 0480-tools-1.js |
| PV | 31998 | 23 | — | 0480-tools-1.js |
| PHYS | 32023 | 144 | — | 0480-tools-1.js |
| sigDigits | 32168 | 8 | — | 0480-tools-1.js |
| sigRound | 32178 | 13 | — | 0480-tools-1.js |
| unitShow | 32192 | 1 | — | 0480-tools-1.js |
| supNum | 32193 | 1 | — | 0480-tools-1.js |
| unitDim | 32196 | 8 | — | 0480-tools-1.js |
| physValue | 32206 | 11 | — | 0480-tools-1.js |
| physParse | 32218 | 6 | — | 0480-tools-1.js |
| physSolve | 32225 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32265 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32466 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32467 | 1 | — | 0480-tools-1.js |
| prRng | 32470 | 5 | — | 0480-tools-1.js |
| prGcd | 32475 | 1 | — | 0480-tools-1.js |
| prQ | 32476 | 1 | — | 0480-tools-1.js |
| prQtext | 32477 | 1 | — | 0480-tools-1.js |
| prPoly | 32480 | 9 | — | 0480-tools-1.js |
| prMake | 32490 | 75 | — | 0480-tools-1.js |
| prSteps | 32566 | 1 | — | 0480-tools-1.js |
| prAsk | 32567 | 6 | — | 0480-tools-1.js |
| prAnswer | 32574 | 8 | — | 0480-tools-1.js |
| prParts | 32583 | 7 | — | 0480-tools-1.js |
| prJudge | 32591 | 23 | — | 0480-tools-1.js |
| prHint | 32615 | 11 | — | 0480-tools-1.js |
| prRedo | 32626 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32627 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32628 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32632 | 2 | — | 0480-tools-1.js |
| prIsIT | 32634 | 1 | — | 0480-tools-1.js |
| prSub | 32635 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32636 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32637 | 76 | — | 0480-tools-1.js |
| prAskIT | 32713 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32739 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32751 | 18 | — | 0480-tools-1.js |
| prHintIT | 32770 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32798 | 32 | — | 0480-tools-1.js |
| itGoName | 32946 | 6 | — | 0490-tools-2.js |
| itGo | 32952 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32957 | 23 | — | 0490-tools-2.js |
| openITIndex | 32980 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32994 | 13 | — | 0490-tools-2.js |
| prPrint | 33007 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33017 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33127 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33211 | 1 | — | 0490-tools-2.js |
| cardOf | 33220 | 1 | — | 0490-tools-2.js |
| levelName | 33221 | 1 | — | 0490-tools-2.js |
| openLearn | 33222 | 30 | — | 0490-tools-2.js |
| cardGraph | 33253 | 34 | — | 0490-tools-2.js |
| cardExample | 33291 | 18 | — | 0490-tools-2.js |
| cardSection | 33309 | 1 | — | 0490-tools-2.js |
| symLearned | 33326 | 1 | — | 0490-tools-2.js |
| symDictInto | 33327 | 26 | — | 0490-tools-2.js |
| symExample | 33357 | 7 | — | 0490-tools-2.js |
| symSlider | 33365 | 25 | — | 0490-tools-2.js |
| openSymCard | 33391 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33418 | 33 | — | 0490-tools-2.js |
| openCard | 33452 | 34 | — | 0490-tools-2.js |
| autoArgs | 33487 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33497 | 27 | — | 0490-tools-2.js |
| keyWhere | 33528 | 8 | — | 0490-tools-2.js |
| howShown | 33536 | 1 | — | 0490-tools-2.js |
| howGo | 33537 | 1 | — | 0490-tools-2.js |
| howRow | 33538 | 9 | — | 0490-tools-2.js |
| cardForLine | 33548 | 24 | — | 0490-tools-2.js |
| cardKeys | 33573 | 1 | — | 0490-tools-2.js |
| cardHow | 33578 | 7 | — | 0490-tools-2.js |
| lsE | 33586 | 1 | — | 0490-tools-2.js |
| lsS | 33587 | 1 | — | 0490-tools-2.js |
| lessonFill | 33598 | 10 | — | 0490-tools-2.js |
| prHow | 33609 | 1 | — | 0490-tools-2.js |
| unitSheet | 33612 | 10 | — | 0490-tools-2.js |
| newestLine | 33625 | 1 | — | 0490-tools-2.js |
| openToolId | 33626 | 1 | — | 0490-tools-2.js |
| open3dTry | 33627 | 7 | — | 0490-tools-2.js |
| needLine | 33634 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33635 | 36 | — | 0490-tools-2.js |
| openAppCard | 33671 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33690 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33695 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33703 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33715 | 8 | — | 0500-lists.js |
| openLists | 33723 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33733 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33799 | 2 | — | 0510-result-actions.js |
| copyActs | 33801 | 1 | — | 0510-result-actions.js |
| valueSheet | 33802 | 6 | — | 0510-result-actions.js |
| resultSheet | 33816 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33829 | 7 | — | 0510-result-actions.js |
| keepResult | 33843 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34016 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34221 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34258 | 10 | — | 0520-settings.js |
| fitBar | 34274 | 8 | — | 0520-settings.js |
| fitEntry | 34292 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34308 | 10 | — | 0520-settings.js |
| precisionSheet | 34319 | 14 | — | 0520-settings.js |
| cycle | 34333 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34359 | 5 | — | 0530-about.js |
| shareApp | 34365 | 6 | — | 0530-about.js |
| sendFeedback | 34373 | 9 | — | 0530-about.js |
| openAbout | 34382 | 51 | — | 0530-about.js |
| loadLicenses | 34434 | 10 | — | 0530-about.js |
| openLicenses | 34444 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34474 | 1 | — | 0540-pro.js |
| proPrompt | 34480 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34517 | 5 | — | 0540-pro.js |
| openTerms | 34525 | 1 | — | 0540-pro.js |
| cautionLine | 34531 | 4 | — | 0540-pro.js |
| joinSentences | 34536 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34541 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34553 | 1 | — | 0540-pro.js |
| PRO_LINE | 34555 | 24 | — | 0540-pro.js |
| PRO_INFO | 34580 | 32 | — | 0540-pro.js |
| proFeatures | 34616 | 7 | — | 0540-pro.js |
| proIco | 34646 | 6 | — | 0540-pro.js |
| freeFeatures | 34653 | 6 | — | 0540-pro.js |
| openPro | 34659 | 7 | — | 0540-pro.js |
| proStrip | 34670 | 18 | — | 0540-pro.js |
| fillPro | 34688 | 78 | — | 0540-pro.js |
| buyPro | 34766 | 4 | — | 0540-pro.js |
| restorePro | 34770 | 5 | — | 0540-pro.js |
| proChanged | 34776 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34792 | 30 | — | 0550-export.js |
| plainNumber | 34827 | 4 | — | 0550-export.js |
| clearHistImport | 34839 | 4 | histImport | 0550-export.js |
| importHistory | 34843 | 6 | histImport | 0550-export.js |
| csvContext | 34864 | 6 | — | 0550-export.js |
| readContext | 34870 | 13 | — | 0550-export.js |
| mapSnapshot | 34883 | 1 | — | 0550-export.js |
| fitFormOk | 34888 | 1 | — | 0550-export.js |
| histArith | 34894 | 28 | — | 0550-export.js |
| histValueOk | 34922 | 1 | — | 0550-export.js |
| histDec | 34930 | 1 | — | 0550-export.js |
| histKindCell | 34938 | 1 | — | 0550-export.js |
| histValueCell | 34945 | 1 | — | 0550-export.js |
| histSolFits | 34948 | 9 | — | 0550-export.js |
| histValueFits | 34960 | 21 | — | 0550-export.js |
| histToolFromFile | 34985 | 15 | — | 0550-export.js |
| histKeyExpr | 35001 | 1 | — | 0550-export.js |
| histFromComma | 35003 | 7 | — | 0550-export.js |
| histFromFile | 35014 | 6 | — | 0550-export.js |
| histExprFromFile | 35023 | 4 | — | 0550-export.js |
| histMinute | 35029 | 1 | — | 0550-export.js |
| histFileSame | 35042 | 23 | — | 0550-export.js |
| histAnswerKey | 35068 | 6 | — | 0550-export.js |
| histSameLine | 35077 | 2 | — | 0550-export.js |
| renumberRead | 35083 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35098 | 6 | — | 0550-export.js |
| parseHistoryFile | 35105 | 91 | — | 0550-export.js |
| histCsvKey | 35221 | 1 | — | 0550-export.js |
| readHistoryFile | 35230 | 85 | histPinned | 0550-export.js |
| historyFileText | 35319 | 1 | — | 0550-export.js |
| exportHistory | 35322 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35353 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35358 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35366 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35376 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35382 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35391 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35409 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35439 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35462 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35469 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35504 | 7 | — | 0570-back-pause.js |
| resetKeys | 35515 | 5 | — | 0570-back-pause.js |
| resetSheet | 35520 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35545 | 12 | — | 0570-back-pause.js |
| undoReady | 35559 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35563 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35565 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35568 | 7 | — | 0570-back-pause.js |
| resetAll | 35575 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35605 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35614 | 23 | — | 0570-back-pause.js |
| defsOf | 35637 | 1 | — | 0570-back-pause.js |
| namesGone | 35639 | 10 | — | 0570-back-pause.js |
| putBackLater | 35652 | 7 | — | 0570-back-pause.js |
| lostSheet | 35661 | 10 | — | 0570-back-pause.js |
| resetUndo | 35671 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35732 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35741 | 4 | — | 0570-back-pause.js |
| plainObj | 35745 | 1 | — | 0570-back-pause.js |
| keptInner | 35747 | 1 | — | 0570-back-pause.js |
| nameOk | 35749 | 1 | — | 0570-back-pause.js |
| textOk | 35750 | 1 | — | 0570-back-pause.js |
| defVarOk | 35751 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35752 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35755 | 2 | — | 0570-back-pause.js |
| backupValue | 35758 | 56 | — | 0570-back-pause.js |
| backupCheck | 35817 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35866 | 4 | — | 0570-back-pause.js |
| utf8Size | 35891 | 10 | — | 0570-back-pause.js |
| megabytes | 35901 | 1 | — | 0570-back-pause.js |
| groupedInt | 35902 | 1 | — | 0570-back-pause.js |
| backupOver | 35904 | 35 | — | 0570-back-pause.js |
| backupData | 35940 | 24 | — | 0570-back-pause.js |
| backupExport | 35964 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36001 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36015 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36033 | 13 | — | 0570-back-pause.js |
| backupArrived | 36047 | 7 | — | 0570-back-pause.js |
| backupSheet | 36055 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36085 | 1 | — | 0570-back-pause.js |
| defineEach | 36087 | 12 | — | 0570-back-pause.js |
| backupApply | 36099 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36148 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36149 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36182 | 3 | — | 0580-boot.js |
| activeSkin | 36185 | 1 | — | 0580-boot.js |
| skinFace | 36187 | 6 | — | 0580-boot.js |
| openSettingAt | 36194 | 8 | — | 0580-boot.js |
| openThemes | 36203 | 5 | — | 0580-boot.js |
| closeSkinTip | 36213 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36214 | 21 | skinTip | 0580-boot.js |
| tellBars | 36238 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36248 | 7 | — | 0580-boot.js |
| addKeyHint | 36256 | 4 | — | 0580-boot.js |
| syncKeyHints | 36260 | 6 | — | 0580-boot.js |
| fitKeyHints | 36268 | 13 | — | 0580-boot.js |
| applyTheme | 36282 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36313 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36337 | 20 | — | 0580-boot.js |
| chooseLanguage | 36360 | 5 | — | 0580-boot.js |
| langAutoLabel | 36366 | 5 | — | 0580-boot.js |
| langAutoNote | 36371 | 1 | — | 0580-boot.js |
| setLanguage | 36372 | 25 | — | 0580-boot.js |
| boot | 36421 | 28 | — | 0580-boot.js |
| startupMark | 36454 | 8 | — | 0580-boot.js |
| startEngine | 36462 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
