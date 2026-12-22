# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,527、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22721 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30527 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29556 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24106 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22465 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5153 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27414 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25533 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34024 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16277 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13391 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21551 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24751 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32273 | 193 | tools | 0480-tools-1.js |
| openWhole | 8867 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18870 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20544 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31265 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19635 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16500 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21343 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29156 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11175 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25842 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32031 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17065 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16022 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15776 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14071 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21017 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11337 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27648 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10609 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26015 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8003 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26143 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29429 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12248 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36155 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5130 | 3 | 2 | commit, commitWork |
| stopping | 5130 | 3 | 2 | commit, commitWork |
| skinTip | 36220 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5130 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11708 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12248 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34844 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26858 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34357 | 3 | 1 | startEngine |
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
| askExact | 7825 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7832 | 8 | — | 0120-giac-3.js |
| knowSure | 7842 | 17 | — | 0120-giac-3.js |
| sureRefs | 7860 | 1 | — | 0120-giac-3.js |
| lineAgain | 7866 | 1 | — | 0120-giac-3.js |
| bigExact | 7867 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7909 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7921 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7927 | 4 | — | 0120-giac-3.js |
| insertResult | 7932 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7970 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7979 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7981 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7987 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7988 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7996 | 1 | — | 0120-giac-3.js |
| renderHistory | 8004 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8043 | 4 | — | 0120-giac-3.js |
| drawOlder | 8047 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8062 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8066 | 12 | — | 0120-giac-3.js |
| historyItem | 8079 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8142 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8168 | 16 | — | 0120-giac-3.js |
| oneItems | 8190 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8191 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8192 | 11 | — | 0120-giac-3.js |
| oneLines | 8203 | 14 | — | 0120-giac-3.js |
| edgeFade | 8219 | 6 | — | 0120-giac-3.js |
| fadeSel | 8229 | 1 | — | 0120-giac-3.js |
| fadesIn | 8230 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8243 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8252 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8278 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8329 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8330 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8338 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8372 | 92 | — | 0120-giac-3.js |
| functionOfX | 8467 | 8 | — | 0120-giac-3.js |
| outerParens | 8476 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8495 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8554 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8564 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8574 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8587 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8591 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8603 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8616 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8619 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8639 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8645 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8646 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8653 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8682 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8683 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8687 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8707 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8820 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8867 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9056 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9121 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9153 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9173 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10285 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10297 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10320 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10327 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10344 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10348 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10349 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10361 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10372 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10434 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10473 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10593 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10635 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10642 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10643 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10656 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10657 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10658 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10664 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10690 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10698 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10764 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10806 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10815 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10824 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10833 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10843 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10857 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10873 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10878 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10890 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10891 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10892 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10894 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10897 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10904 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10916 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10917 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10919 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10928 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10931 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10942 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10943 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10960 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10976 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10991 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11005 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11006 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11008 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11055 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11073 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11081 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11102 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11103 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11114 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11127 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11161 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11175 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11329 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11338 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11356 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11365 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11386 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11392 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11413 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11419 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11429 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11444 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11476 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11481 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11520 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11549 | 17 | — | 0150-a-line-of-the.js |
| panel | 11568 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11613 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11680 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11688 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11709 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11714 | 14 | — | 0160-examples.js |
| runStarter | 11728 | 6 | nextOpts | 0160-examples.js |
| useExample | 11878 | 5 | — | 0160-examples.js |
| openExamples | 11883 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11917 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11952 | 7 | — | 0170-catalogs.js |
| catName | 11996 | 1 | — | 0170-catalogs.js |
| openCatalog | 12115 | 73 | — | 0170-catalogs.js |
| catalogRow | 12188 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12221 | 11 | — | 0170-catalogs.js |
| useItem | 12232 | 5 | — | 0170-catalogs.js |
| unitText | 12274 | 5 | — | 0170-catalogs.js |
| loadSugData | 12279 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12286 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12314 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12330 | 15 | — | 0170-catalogs.js |
| unitsIn | 12347 | 14 | — | 0170-catalogs.js |
| unitNote | 12361 | 1 | — | 0170-catalogs.js |
| conversionChips | 12363 | 13 | — | 0170-catalogs.js |
| nameChips | 12378 | 40 | — | 0170-catalogs.js |
| unitCategory | 12419 | 4 | — | 0170-catalogs.js |
| showSuggest | 12423 | 11 | — | 0170-catalogs.js |
| applySuggest | 12435 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12456 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12498 | 62 | — | 0170-catalogs.js |
| argContext | 12565 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12583 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12619 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12647 | 1 | — | 0180-plot.js |
| topParts | 12649 | 12 | — | 0180-plot.js |
| topEquals | 12662 | 9 | — | 0180-plot.js |
| lineItems | 12674 | 28 | — | 0180-plot.js |
| equal2dKey | 12706 | 1 | — | 0180-plot.js |
| equal2dFor | 12707 | 9 | — | 0180-plot.js |
| plotItems | 12716 | 7 | — | 0180-plot.js |
| itemDefines | 12726 | 1 | — | 0180-plot.js |
| boxKind | 12740 | 1 | — | 0180-plot.js |
| tRange | 12742 | 1 | — | 0180-plot.js |
| sampleCurve | 12744 | 27 | — | 0180-plot.js |
| marchCells | 12773 | 48 | — | 0180-plot.js |
| gridAxis | 12821 | 1 | — | 0180-plot.js |
| computeImplicit | 12823 | 50 | — | 0180-plot.js |
| implicitWindow | 12874 | 8 | — | 0180-plot.js |
| shownExpr | 12885 | 1 | — | 0180-plot.js |
| setItems | 12886 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12927 | 1 | — | 0190-sliders.js |
| sliderLetters | 12929 | 13 | — | 0190-sliders.js |
| withSliders | 12943 | 4 | — | 0190-sliders.js |
| sliderOf | 12950 | 9 | — | 0190-sliders.js |
| sliderSet | 12959 | 5 | — | 0190-sliders.js |
| sliderValues | 12964 | 5 | — | 0190-sliders.js |
| sliderShown | 12969 | 1 | — | 0190-sliders.js |
| sliderBox | 12972 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13098 | 22 | — | 0190-sliders.js |
| sliderGif | 13122 | 39 | — | 0190-sliders.js |
| frameWithBand | 13162 | 12 | — | 0190-sliders.js |
| closedCurve | 13176 | 6 | — | 0190-sliders.js |
| selfCrossings | 13188 | 35 | — | 0190-sliders.js |
| crossesItself | 13223 | 38 | — | 0190-sliders.js |
| overlapShare | 13264 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13300 | 1 | — | 0190-sliders.js |
| curveValue | 13301 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13317 | 23 | — | 0190-sliders.js |
| computeCurves | 13340 | 12 | — | 0190-sliders.js |
| curvesBox | 13353 | 8 | — | 0190-sliders.js |
| drawCurves | 13361 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13381 | 10 | — | 0190-sliders.js |
| openPlot | 13391 | 200 | — | 0190-sliders.js |
| openPlotWith | 13599 | 30 | — | 0190-sliders.js |
| askEngine | 13635 | 4 | — | 0190-sliders.js |
| numValue | 13643 | 4 | — | 0190-sliders.js |
| exactText | 13648 | 4 | — | 0190-sliders.js |
| applyPending | 13653 | 45 | — | 0190-sliders.js |
| compute | 13698 | 92 | — | 0190-sliders.js |
| autoView | 13790 | 50 | — | 0190-sliders.js |
| ctlRoom | 13841 | 4 | — | 0190-sliders.js |
| withoutRoom | 13846 | 5 | — | 0190-sliders.js |
| gifRoom | 13852 | 5 | — | 0190-sliders.js |
| niceStep | 13857 | 6 | — | 0190-sliders.js |
| engineNum | 13864 | 3 | — | 0190-sliders.js |
| fmt | 13868 | 7 | — | 0190-sliders.js |
| gridValues | 13877 | 8 | — | 0190-sliders.js |
| viewOk | 13886 | 4 | — | 0190-sliders.js |
| draw | 13890 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14001 | 27 | — | 0190-sliders.js |
| shortValue | 14030 | 10 | — | 0190-sliders.js |
| zoom | 14040 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14071 | 134 | — | 0190-sliders.js |
| showPoint | 14205 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14231 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14280 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14281 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14286 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14302 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14306 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14307 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14322 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14351 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14361 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14382 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14438 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14441 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14450 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14461 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14472 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14483 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14508 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14523 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14544 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14558 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14577 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14597 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14610 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14639 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14644 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14665 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14667 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14686 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14709 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14715 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14723 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14742 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14773 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14785 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14798 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14800 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14805 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14811 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14812 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14814 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14815 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14822 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14840 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14867 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14935 | 56 | — | 0230-area.js |
| syncAreaBox | 14992 | 8 | — | 0230-area.js |
| setAreaOpen | 15002 | 11 | — | 0230-area.js |
| revToggled | 15015 | 11 | — | 0230-area.js |
| revFailed | 15034 | 6 | — | 0230-area.js |
| revLit | 15040 | 1 | — | 0230-area.js |
| revTo3d | 15041 | 25 | — | 0230-area.js |
| revHint | 15068 | 13 | — | 0230-area.js |
| revReady | 15083 | 7 | — | 0230-area.js |
| buildShapes | 15094 | 27 | — | 0230-area.js |
| buildShapes2d | 15121 | 1 | — | 0230-area.js |
| drawShape2d | 15124 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15135 | 19 | — | 0230-area.js |
| areaG | 15154 | 1 | — | 0230-area.js |
| areaTyped | 15158 | 1 | — | 0230-area.js |
| areaPairChanged | 15159 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15226 | 16 | — | 0230-area.js |
| findCrossings | 15246 | 34 | — | 0230-area.js |
| crossingsOver | 15283 | 12 | — | 0230-area.js |
| niceNumber | 15297 | 14 | — | 0230-area.js |
| short | 15311 | 1 | — | 0230-area.js |
| numberPart | 15313 | 4 | — | 0230-area.js |
| splitRoots | 15318 | 8 | — | 0230-area.js |
| computeArea | 15329 | 10 | — | 0230-area.js |
| areaKey | 15340 | 4 | — | 0230-area.js |
| showAreaMode | 15344 | 7 | — | 0230-area.js |
| setAreaMode | 15351 | 11 | — | 0230-area.js |
| revealArea | 15363 | 9 | — | 0230-area.js |
| computeAreaOnly | 15373 | 75 | — | 0230-area.js |
| seriesY | 15450 | 11 | — | 0230-area.js |
| drawArea | 15461 | 88 | — | 0230-area.js |
| fmtK | 15550 | 5 | — | 0230-area.js |
| revState | 15556 | 4 | — | 0230-area.js |
| revUndoable | 15560 | 12 | — | 0230-area.js |
| revRestore | 15572 | 7 | — | 0230-area.js |
| revOpen | 15580 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15599 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15602 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15607 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15622 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15636 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15670 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15677 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15685 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15705 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15715 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15719 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15774 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15776 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15914 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15941 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16022 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16166 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16198 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16211 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16227 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16228 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16230 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16242 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16255 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16262 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16266 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16277 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16483 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16500 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16666 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16684 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16687 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16711 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16731 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16738 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16763 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16776 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16842 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16956 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16991 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17004 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17034 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17056 | 1 | — | 0260-volume.js |
| shapeTo3d | 17058 | 7 | — | 0260-volume.js |
| buildVolume3d | 17065 | 143 | — | 0260-volume.js |
| volumeAuto | 17210 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17222 | 6 | — | 0260-volume.js |
| drawSphere | 17230 | 25 | — | 0260-volume.js |
| clearVolume | 17256 | 8 | — | 0260-volume.js |
| setVolumeShade | 17266 | 15 | — | 0260-volume.js |
| solidNow | 17289 | 7 | — | 0260-volume.js |
| showSolidValues | 17296 | 17 | — | 0260-volume.js |
| solidRefresh | 17314 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17319 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17326 | 30 | — | 0260-volume.js |
| volumeSetup | 17357 | 10 | — | 0260-volume.js |
| realRegion | 17377 | 10 | — | 0260-volume.js |
| findRealRegion | 17387 | 58 | — | 0260-volume.js |
| signChanges | 17446 | 9 | — | 0260-volume.js |
| polar | 17455 | 1 | — | 0260-volume.js |
| regionExpr | 17458 | 6 | — | 0260-volume.js |
| regionNumeric | 17466 | 10 | — | 0260-volume.js |
| regionDigits | 17477 | 1 | — | 0260-volume.js |
| regionExact | 17483 | 1 | — | 0260-volume.js |
| regionIntegral | 17486 | 9 | — | 0260-volume.js |
| aboutValue | 17496 | 1 | — | 0260-volume.js |
| computeVolume | 17499 | 32 | — | 0260-volume.js |
| encOffer | 17534 | 9 | — | 0260-volume.js |
| computeSurface | 17545 | 64 | — | 0260-volume.js |
| encD | 17632 | 1 | — | 0260-volume.js |
| encGrid | 17634 | 5 | — | 0260-volume.js |
| encParts | 17640 | 22 | — | 0260-volume.js |
| encEdge | 17664 | 14 | — | 0260-volume.js |
| nearSimples | 17679 | 12 | — | 0260-volume.js |
| nearSimple | 17691 | 1 | — | 0260-volume.js |
| shiftSq | 17693 | 1 | — | 0260-volume.js |
| encValues | 17695 | 1 | — | 0260-volume.js |
| encRound | 17697 | 39 | — | 0260-volume.js |
| encRect | 17738 | 33 | — | 0260-volume.js |
| encSum | 17773 | 28 | — | 0260-volume.js |
| encNumeric | 17803 | 6 | — | 0260-volume.js |
| encText | 17810 | 12 | — | 0260-volume.js |
| encExpr | 17824 | 13 | — | 0260-volume.js |
| encIntegral | 17839 | 20 | — | 0260-volume.js |
| encRegion | 17862 | 34 | — | 0260-volume.js |
| computeEnclosed | 17897 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17987 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17988 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18001 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18013 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18034 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18036 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18135 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18207 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18224 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18224 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18226 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18233 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18248 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18256 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18262 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18296 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18306 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18318 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18402 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18408 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18417 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18490 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18492 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18501 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18526 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18557 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18623 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18643 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18656 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18667 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18668 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18674 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18724 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18725 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18731 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18755 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18764 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18795 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18802 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18805 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18812 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18830 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18834 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18857 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18864 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18869 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18870 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19053 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19066 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19116 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19124 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19140 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19174 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19192 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19193 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19200 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19206 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19218 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19223 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19238 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19257 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19278 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19328 | 10 | — | 0290-3d-plot-1.js |
| labText | 19339 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19342 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19343 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19354 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19369 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19374 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19393 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19408 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19437 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19439 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19441 | 1 | — | 0290-3d-plot-1.js |
| digits | 19443 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19453 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19457 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19464 | 29 | — | 0290-3d-plot-1.js |
| digText | 19494 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19503 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19505 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19507 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19511 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19523 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19603 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19612 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19628 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19635 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19804 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19831 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19860 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19881 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19893 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19906 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19919 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19979 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19982 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20011 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20089 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20120 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20162 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20208 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20215 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20221 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20230 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20235 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20241 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20242 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20243 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20247 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20248 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20249 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20257 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20309 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20333 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20390 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20420 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20451 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20475 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20482 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20537 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20544 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20755 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20774 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20817 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20820 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20821 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20823 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20827 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20833 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20948 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20997 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21017 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21152 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21165 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21222 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21343 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21508 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21551 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21751 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21772 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21774 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21785 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21804 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21835 | 1 | — | 0310-3d-plot-3.js |
| pp | 21837 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21840 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21847 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21857 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21864 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21902 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21942 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21950 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21957 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21987 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21989 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21996 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22013 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22027 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22102 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22217 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22287 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22316 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22369 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22394 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22453 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22465 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22717 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22721 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23504 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23517 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23538 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23569 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23792 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23802 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23804 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23808 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23814 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23826 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23872 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23886 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23906 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23929 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23953 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23974 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23989 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24009 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24034 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24044 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24067 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24080 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24106 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24636 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24642 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24644 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24663 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24721 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24725 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24731 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24739 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24751 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24953 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24956 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24959 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24960 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24961 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24987 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24994 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25006 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25015 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25035 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25058 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25064 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25068 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25087 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25125 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25169 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25203 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25205 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25206 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25212 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25214 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25226 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25239 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25251 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25262 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25281 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25294 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25316 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25323 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25335 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25340 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25385 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25413 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25428 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25465 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25533 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25746 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25771 | 14 | — | 0380-user-definitions.js |
| noteNames | 25786 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25802 | 26 | — | 0380-user-definitions.js |
| renameDef | 25832 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25841 | 1 | — | 0380-user-definitions.js |
| openDefs | 25842 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25989 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25997 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26016 | 9 | — | 0390-exchange-rates.js |
| openRates | 26025 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26059 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26069 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26070 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26079 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26090 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26100 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26144 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26165 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26177 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26190 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26203 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26204 | 28 | — | 0400-history-search-selection.js |
| selKey | 26237 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26238 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26262 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26287 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26295 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26323 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26331 | 12 | — | 0400-history-search-selection.js |
| selMore | 26343 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26416 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26421 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26433 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26434 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26450 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26459 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26484 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26509 | 12 | — | 0410-memory-keys.js |
| showMemory | 26521 | 6 | — | 0410-memory-keys.js |
| memOp | 26533 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26550 | 3 | — | 0410-memory-keys.js |
| memAdd | 26553 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26603 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26620 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26630 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26636 | 5 | — | 0420-what-is-new.js |
| closeNews | 26643 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26644 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26689 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26712 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26713 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26716 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26727 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26729 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26758 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26768 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26773 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26782 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26832 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26834 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26850 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26859 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26868 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26886 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26908 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26926 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26935 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26952 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26955 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26961 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26970 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26991 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27015 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27036 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27037 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27051 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27063 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27078 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27182 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27189 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27217 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27223 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27232 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27239 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27248 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27253 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27258 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27259 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27260 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27269 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27274 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27285 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27292 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27316 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27319 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27336 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27367 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27374 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27377 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27380 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27384 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27395 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27414 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27633 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27651 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27653 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27661 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27664 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27673 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27680 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27687 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27715 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27716 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27720 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27732 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27746 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27808 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27841 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27930 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27943 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27976 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28039 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28041 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28077 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28084 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28087 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28089 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28090 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28110 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28123 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28137 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28198 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28208 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28218 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28321 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28396 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28446 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28519 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28559 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28564 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28570 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28628 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28635 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28637 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28658 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28659 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28661 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28665 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28711 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28726 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28730 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28736 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28742 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28788 | 1 | — | 0450-conversion.js |
| fuelFrom | 28789 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28792 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28811 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28813 | 5 | — | 0460-statistics-1.js |
| statNum | 28819 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28834 | 5 | — | 0460-statistics-1.js |
| statVal | 28843 | 4 | — | 0460-statistics-1.js |
| statPlain | 28855 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28866 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28878 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28890 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28903 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28910 | 4 | — | 0460-statistics-1.js |
| statMedian | 28920 | 1 | — | 0460-statistics-1.js |
| statSum | 28924 | 5 | — | 0460-statistics-1.js |
| statOne | 28930 | 17 | — | 0460-statistics-1.js |
| allSame | 28950 | 1 | — | 0460-statistics-1.js |
| statLine | 28953 | 17 | — | 0460-statistics-1.js |
| statR2 | 28972 | 10 | — | 0460-statistics-1.js |
| statModels | 28983 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29102 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29112 | 14 | — | 0460-statistics-1.js |
| slipKey | 29154 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29156 | 155 | — | 0460-statistics-1.js |
| importDecode | 29326 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29343 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29364 | 7 | — | 0460-statistics-1.js |
| importParse | 29372 | 33 | — | 0460-statistics-1.js |
| importFailText | 29405 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29416 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29431 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29506 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29530 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29536 | 2 | — | 0460-statistics-1.js |
| noteWord | 29540 | 1 | — | 0460-statistics-1.js |
| noteUses | 29542 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29556 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30232 | 9 | — | 0460-statistics-1.js |
| DISTS | 30242 | 7 | — | 0460-statistics-1.js |
| distCheck | 30251 | 7 | — | 0460-statistics-1.js |
| distPdf | 30259 | 14 | — | 0460-statistics-1.js |
| distMoments | 30294 | 7 | — | 0470-statistics-2.js |
| distRange | 30301 | 8 | — | 0470-statistics-2.js |
| distExpr | 30315 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30332 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30375 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30403 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30419 | 8 | — | 0470-statistics-2.js |
| tickNum | 30427 | 1 | — | 0470-statistics-2.js |
| binStep | 30431 | 10 | — | 0470-statistics-2.js |
| statPoly | 30442 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30463 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30465 | 1 | — | 0470-statistics-2.js |
| statsNow | 30471 | 1 | — | 0470-statistics-2.js |
| statsWith | 30478 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30490 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30513 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30527 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31265 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31642 | 1 | — | 0480-tools-1.js |
| toolMatches | 31643 | 6 | — | 0480-tools-1.js |
| toolTexts | 31654 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31667 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31676 | 4 | — | 0480-tools-1.js |
| toolMoment | 31685 | 1 | — | 0480-tools-1.js |
| toolCopy | 31686 | 1 | — | 0480-tools-1.js |
| toolKeep | 31687 | 1 | — | 0480-tools-1.js |
| toolMemo | 31689 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31690 | 1 | — | 0480-tools-1.js |
| itApi | 31691 | 8 | — | 0480-tools-1.js |
| loadCAD | 31700 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31706 | 4 | — | 0480-tools-1.js |
| cadApi | 31710 | 12 | — | 0480-tools-1.js |
| openCAD | 31722 | 4 | — | 0480-tools-1.js |
| pickCad | 31728 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31753 | 8 | — | 0480-tools-1.js |
| cadArrived | 31761 | 26 | — | 0480-tools-1.js |
| loadAR | 31788 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31791 | 4 | — | 0480-tools-1.js |
| arApi | 31797 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31804 | 3 | — | 0480-tools-1.js |
| loadTech | 31810 | 4 | — | 0480-tools-1.js |
| jsonOf | 31814 | 1 | — | 0480-tools-1.js |
| techApi | 31815 | 23 | — | 0480-tools-1.js |
| openTech | 31838 | 3 | — | 0480-tools-1.js |
| addToolLine | 31843 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31857 | 1 | — | 0480-tools-1.js |
| itKindOf | 31862 | 15 | — | 0480-tools-1.js |
| itWork | 31877 | 4 | — | 0480-tools-1.js |
| itPreview | 31882 | 8 | — | 0480-tools-1.js |
| itCommit | 31891 | 8 | — | 0480-tools-1.js |
| updateItBand | 31902 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31918 | 3 | — | 0480-tools-1.js |
| useTool | 31921 | 11 | — | 0480-tools-1.js |
| toolRow | 31932 | 5 | — | 0480-tools-1.js |
| openTools | 31937 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32003 | 2 | — | 0480-tools-1.js |
| PV | 32006 | 23 | — | 0480-tools-1.js |
| PHYS | 32031 | 144 | — | 0480-tools-1.js |
| sigDigits | 32176 | 8 | — | 0480-tools-1.js |
| sigRound | 32186 | 13 | — | 0480-tools-1.js |
| unitShow | 32200 | 1 | — | 0480-tools-1.js |
| supNum | 32201 | 1 | — | 0480-tools-1.js |
| unitDim | 32204 | 8 | — | 0480-tools-1.js |
| physValue | 32214 | 11 | — | 0480-tools-1.js |
| physParse | 32226 | 6 | — | 0480-tools-1.js |
| physSolve | 32233 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32273 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32474 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32475 | 1 | — | 0480-tools-1.js |
| prRng | 32478 | 5 | — | 0480-tools-1.js |
| prGcd | 32483 | 1 | — | 0480-tools-1.js |
| prQ | 32484 | 1 | — | 0480-tools-1.js |
| prQtext | 32485 | 1 | — | 0480-tools-1.js |
| prPoly | 32488 | 9 | — | 0480-tools-1.js |
| prMake | 32498 | 75 | — | 0480-tools-1.js |
| prSteps | 32574 | 1 | — | 0480-tools-1.js |
| prAsk | 32575 | 6 | — | 0480-tools-1.js |
| prAnswer | 32582 | 8 | — | 0480-tools-1.js |
| prParts | 32591 | 7 | — | 0480-tools-1.js |
| prJudge | 32599 | 23 | — | 0480-tools-1.js |
| prHint | 32623 | 11 | — | 0480-tools-1.js |
| prRedo | 32634 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32635 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32636 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32640 | 2 | — | 0480-tools-1.js |
| prIsIT | 32642 | 1 | — | 0480-tools-1.js |
| prSub | 32643 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32644 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32645 | 76 | — | 0480-tools-1.js |
| prAskIT | 32721 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32747 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32759 | 18 | — | 0480-tools-1.js |
| prHintIT | 32778 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32806 | 32 | — | 0480-tools-1.js |
| itGoName | 32954 | 6 | — | 0490-tools-2.js |
| itGo | 32960 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32965 | 23 | — | 0490-tools-2.js |
| openITIndex | 32988 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33002 | 13 | — | 0490-tools-2.js |
| prPrint | 33015 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33025 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33135 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33219 | 1 | — | 0490-tools-2.js |
| cardOf | 33228 | 1 | — | 0490-tools-2.js |
| levelName | 33229 | 1 | — | 0490-tools-2.js |
| openLearn | 33230 | 30 | — | 0490-tools-2.js |
| cardGraph | 33261 | 34 | — | 0490-tools-2.js |
| cardExample | 33299 | 18 | — | 0490-tools-2.js |
| cardSection | 33317 | 1 | — | 0490-tools-2.js |
| symLearned | 33334 | 1 | — | 0490-tools-2.js |
| symDictInto | 33335 | 26 | — | 0490-tools-2.js |
| symExample | 33365 | 7 | — | 0490-tools-2.js |
| symSlider | 33373 | 25 | — | 0490-tools-2.js |
| openSymCard | 33399 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33426 | 33 | — | 0490-tools-2.js |
| openCard | 33460 | 34 | — | 0490-tools-2.js |
| autoArgs | 33495 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33505 | 27 | — | 0490-tools-2.js |
| keyWhere | 33536 | 8 | — | 0490-tools-2.js |
| howShown | 33544 | 1 | — | 0490-tools-2.js |
| howGo | 33545 | 1 | — | 0490-tools-2.js |
| howRow | 33546 | 9 | — | 0490-tools-2.js |
| cardForLine | 33556 | 24 | — | 0490-tools-2.js |
| cardKeys | 33581 | 1 | — | 0490-tools-2.js |
| cardHow | 33586 | 7 | — | 0490-tools-2.js |
| lsE | 33594 | 1 | — | 0490-tools-2.js |
| lsS | 33595 | 1 | — | 0490-tools-2.js |
| lessonFill | 33606 | 10 | — | 0490-tools-2.js |
| prHow | 33617 | 1 | — | 0490-tools-2.js |
| unitSheet | 33620 | 10 | — | 0490-tools-2.js |
| newestLine | 33633 | 1 | — | 0490-tools-2.js |
| openToolId | 33634 | 1 | — | 0490-tools-2.js |
| open3dTry | 33635 | 7 | — | 0490-tools-2.js |
| needLine | 33642 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33643 | 36 | — | 0490-tools-2.js |
| openAppCard | 33679 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33698 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33703 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33711 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33723 | 8 | — | 0500-lists.js |
| openLists | 33731 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33741 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33807 | 2 | — | 0510-result-actions.js |
| copyActs | 33809 | 1 | — | 0510-result-actions.js |
| valueSheet | 33810 | 6 | — | 0510-result-actions.js |
| resultSheet | 33824 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33837 | 7 | — | 0510-result-actions.js |
| keepResult | 33851 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34024 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34229 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34266 | 10 | — | 0520-settings.js |
| fitBar | 34282 | 8 | — | 0520-settings.js |
| fitEntry | 34300 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34316 | 10 | — | 0520-settings.js |
| precisionSheet | 34327 | 14 | — | 0520-settings.js |
| cycle | 34341 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34367 | 5 | — | 0530-about.js |
| shareApp | 34373 | 6 | — | 0530-about.js |
| sendFeedback | 34381 | 9 | — | 0530-about.js |
| openAbout | 34390 | 51 | — | 0530-about.js |
| loadLicenses | 34442 | 10 | — | 0530-about.js |
| openLicenses | 34452 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34482 | 1 | — | 0540-pro.js |
| proPrompt | 34488 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34525 | 5 | — | 0540-pro.js |
| openTerms | 34533 | 1 | — | 0540-pro.js |
| cautionLine | 34539 | 4 | — | 0540-pro.js |
| joinSentences | 34544 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34549 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34561 | 1 | — | 0540-pro.js |
| PRO_LINE | 34563 | 24 | — | 0540-pro.js |
| PRO_INFO | 34588 | 32 | — | 0540-pro.js |
| proFeatures | 34624 | 7 | — | 0540-pro.js |
| proIco | 34654 | 6 | — | 0540-pro.js |
| freeFeatures | 34661 | 6 | — | 0540-pro.js |
| openPro | 34667 | 7 | — | 0540-pro.js |
| proStrip | 34678 | 18 | — | 0540-pro.js |
| fillPro | 34696 | 78 | — | 0540-pro.js |
| buyPro | 34774 | 4 | — | 0540-pro.js |
| restorePro | 34778 | 5 | — | 0540-pro.js |
| proChanged | 34784 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34800 | 30 | — | 0550-export.js |
| plainNumber | 34835 | 4 | — | 0550-export.js |
| clearHistImport | 34847 | 4 | histImport | 0550-export.js |
| importHistory | 34851 | 6 | histImport | 0550-export.js |
| csvContext | 34872 | 6 | — | 0550-export.js |
| readContext | 34878 | 13 | — | 0550-export.js |
| mapSnapshot | 34891 | 1 | — | 0550-export.js |
| fitFormOk | 34896 | 1 | — | 0550-export.js |
| histArith | 34902 | 28 | — | 0550-export.js |
| histValueOk | 34930 | 1 | — | 0550-export.js |
| histDec | 34938 | 1 | — | 0550-export.js |
| histKindCell | 34946 | 1 | — | 0550-export.js |
| histValueCell | 34953 | 1 | — | 0550-export.js |
| histSolFits | 34956 | 9 | — | 0550-export.js |
| histValueFits | 34968 | 21 | — | 0550-export.js |
| histToolFromFile | 34993 | 15 | — | 0550-export.js |
| histKeyExpr | 35009 | 1 | — | 0550-export.js |
| histFromComma | 35011 | 7 | — | 0550-export.js |
| histFromFile | 35022 | 6 | — | 0550-export.js |
| histExprFromFile | 35031 | 4 | — | 0550-export.js |
| histMinute | 35037 | 1 | — | 0550-export.js |
| histFileSame | 35050 | 23 | — | 0550-export.js |
| histAnswerKey | 35076 | 6 | — | 0550-export.js |
| histSameLine | 35085 | 2 | — | 0550-export.js |
| renumberRead | 35091 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35106 | 6 | — | 0550-export.js |
| parseHistoryFile | 35113 | 91 | — | 0550-export.js |
| histCsvKey | 35229 | 1 | — | 0550-export.js |
| readHistoryFile | 35238 | 85 | histPinned | 0550-export.js |
| historyFileText | 35327 | 1 | — | 0550-export.js |
| exportHistory | 35330 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35361 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35366 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35374 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35384 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35390 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35399 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35417 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35447 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35470 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35477 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35512 | 7 | — | 0570-back-pause.js |
| resetKeys | 35523 | 5 | — | 0570-back-pause.js |
| resetSheet | 35528 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35553 | 12 | — | 0570-back-pause.js |
| undoReady | 35567 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35571 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35573 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35576 | 7 | — | 0570-back-pause.js |
| resetAll | 35583 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35613 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35622 | 23 | — | 0570-back-pause.js |
| defsOf | 35645 | 1 | — | 0570-back-pause.js |
| namesGone | 35647 | 10 | — | 0570-back-pause.js |
| putBackLater | 35660 | 7 | — | 0570-back-pause.js |
| lostSheet | 35669 | 10 | — | 0570-back-pause.js |
| resetUndo | 35679 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35740 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35749 | 4 | — | 0570-back-pause.js |
| plainObj | 35753 | 1 | — | 0570-back-pause.js |
| keptInner | 35755 | 1 | — | 0570-back-pause.js |
| nameOk | 35757 | 1 | — | 0570-back-pause.js |
| textOk | 35758 | 1 | — | 0570-back-pause.js |
| defVarOk | 35759 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35760 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35763 | 2 | — | 0570-back-pause.js |
| backupValue | 35766 | 56 | — | 0570-back-pause.js |
| backupCheck | 35825 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35874 | 4 | — | 0570-back-pause.js |
| utf8Size | 35899 | 10 | — | 0570-back-pause.js |
| megabytes | 35909 | 1 | — | 0570-back-pause.js |
| groupedInt | 35910 | 1 | — | 0570-back-pause.js |
| backupOver | 35912 | 35 | — | 0570-back-pause.js |
| backupData | 35948 | 24 | — | 0570-back-pause.js |
| backupExport | 35972 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36009 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36023 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36041 | 13 | — | 0570-back-pause.js |
| backupArrived | 36055 | 7 | — | 0570-back-pause.js |
| backupSheet | 36063 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36093 | 1 | — | 0570-back-pause.js |
| defineEach | 36095 | 12 | — | 0570-back-pause.js |
| backupApply | 36107 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36156 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36157 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36190 | 3 | — | 0580-boot.js |
| activeSkin | 36193 | 1 | — | 0580-boot.js |
| skinFace | 36195 | 6 | — | 0580-boot.js |
| openSettingAt | 36202 | 8 | — | 0580-boot.js |
| openThemes | 36211 | 5 | — | 0580-boot.js |
| closeSkinTip | 36221 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36222 | 21 | skinTip | 0580-boot.js |
| tellBars | 36246 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36256 | 7 | — | 0580-boot.js |
| addKeyHint | 36264 | 4 | — | 0580-boot.js |
| syncKeyHints | 36268 | 6 | — | 0580-boot.js |
| fitKeyHints | 36276 | 13 | — | 0580-boot.js |
| applyTheme | 36290 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36321 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36345 | 20 | — | 0580-boot.js |
| chooseLanguage | 36368 | 5 | — | 0580-boot.js |
| langAutoLabel | 36374 | 5 | — | 0580-boot.js |
| langAutoNote | 36379 | 1 | — | 0580-boot.js |
| setLanguage | 36380 | 25 | — | 0580-boot.js |
| boot | 36429 | 28 | — | 0580-boot.js |
| startupMark | 36462 | 8 | — | 0580-boot.js |
| startEngine | 36470 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
