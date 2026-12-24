# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,551、ページの関数の一番上の関数 1,675、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23524 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31452 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30483 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24916 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5396 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23268 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26354 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32208 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28351 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14062 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35016 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16990 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25568 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22353 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9244 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19661 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33260 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21346 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20431 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17213 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22145 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11641 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30083 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26707 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 33009 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16733 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17776 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4869 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16485 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14765 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11809 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28585 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10983 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26879 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8361 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27007 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30356 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12796 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37179 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5360 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5360 | 3 | 2 | commit, commitWork |
| skinTip | 37244 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5360 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12194 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12796 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35883 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3488 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27789 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35396 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3488 | 2 | 1 | exprChanged |
| busyTimer | 5360 | 2 | 1 | commitWork |
| flashTimer | 5683 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 27 | — | 0050-number-format.js |
| groupedRun | 1139 | 11 | — | 0050-number-format.js |
| barsProblem | 1153 | 5 | — | 0050-number-format.js |
| formatProblem | 1159 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1207 | 8 | — | 0060-pro.js |
| proOffered | 1215 | 1 | — | 0060-pro.js |
| hasPro | 1216 | 1 | — | 0060-pro.js |
| proGate | 1287 | 6 | — | 0060-pro.js |
| maxPrecision | 1293 | 1 | — | 0060-pro.js |
| try3dLeft | 1303 | 4 | — | 0060-pro.js |
| can3d | 1307 | 1 | — | 0060-pro.js |
| may3d | 1309 | 1 | — | 0060-pro.js |
| open3dOk | 1311 | 6 | — | 0060-pro.js |
| startTry3d | 1317 | 6 | — | 0060-pro.js |
| endTry3d | 1324 | 7 | — | 0060-pro.js |
| showTry3d | 1331 | 1 | — | 0060-pro.js |
| trycadLeft | 1336 | 1 | — | 0060-pro.js |
| trycadMark | 1340 | 1 | — | 0060-pro.js |
| trycadWasOn | 1341 | 1 | — | 0060-pro.js |
| cadOk | 1342 | 12 | — | 0060-pro.js |
| endTrycad | 1354 | 6 | — | 0060-pro.js |
| left3d | 1362 | 6 | — | 0060-pro.js |
| reviewApi | 1392 | 4 | — | 0060-pro.js |
| reviewRec | 1396 | 1 | — | 0060-pro.js |
| installTime | 1404 | 6 | — | 0060-pro.js |
| reviewWhy | 1411 | 22 | — | 0060-pro.js |
| reviewMoment | 1434 | 6 | — | 0060-pro.js |
| askReview | 1440 | 6 | — | 0060-pro.js |
| reviewNote | 1446 | 1 | — | 0060-pro.js |
| noteUse | 1452 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1457 | 9 | — | 0060-pro.js |
| reviewDone | 1467 | 7 | — | 0060-pro.js |
| decimalsOnly | 1481 | 1 | — | 0060-pro.js |
| optsFor | 1482 | 4 | — | 0060-pro.js |
| addNotes | 1489 | 4 | — | 0060-pro.js |
| exactBeside | 1496 | 4 | — | 0060-pro.js |
| plainerForms | 1500 | 17 | — | 0060-pro.js |
| engineOpts | 1517 | 7 | — | 0060-pro.js |
| timeLimit | 1547 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1565 | 14 | — | 0070-history.js |
| histLineCheck | 1607 | 16 | — | 0070-history.js |
| validAnsNo | 1623 | 1 | — | 0070-history.js |
| histNoOf | 1641 | 1 | — | 0070-history.js |
| numberLines | 1644 | 6 | histNo | 0070-history.js |
| ansSkip | 1659 | 1 | — | 0070-history.js |
| setAnsNos | 1668 | 4 | ansNos | 0070-history.js |
| ansOf | 1674 | 13 | — | 0070-history.js |
| ansFollowHistory | 1689 | 9 | — | 0070-history.js |
| ansOfNow | 1699 | 7 | — | 0070-history.js |
| keepAsAns | 1708 | 15 | — | 0070-history.js |
| ansAgain | 1723 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1746 | 6 | — | 0070-history.js |
| ansNowAt | 1753 | 6 | — | 0070-history.js |
| toAsk | 1774 | 1 | — | 0070-history.js |
| askUses | 1775 | 16 | — | 0070-history.js |
| saveHistoryNow | 1792 | 1 | — | 0070-history.js |
| trimHistory | 1795 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1854 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1860 | 1 | — | 0080-elements-1.js |
| histUser | 1861 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1862 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1888 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1903 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1914 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1936 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1942 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1961 | 1 | — | 0080-elements-1.js |
| pinchApply | 1964 | 9 | — | 0080-elements-1.js |
| freezeLong | 1977 | 9 | — | 0080-elements-1.js |
| thawLong | 1986 | 1 | — | 0080-elements-1.js |
| bindPinch | 1987 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2097 | 1 | — | 0080-elements-1.js |
| makeKey | 2136 | 45 | — | 0080-elements-1.js |
| bindPress | 2184 | 25 | — | 0080-elements-1.js |
| openVarPop | 2212 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2224 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2230 | 1 | — | 0080-elements-1.js |
| symPage | 2234 | 23 | — | 0080-elements-1.js |
| symFields | 2258 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2275 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2321 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2344 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2345 | 12 | — | 0080-elements-1.js |
| foldKeys | 2364 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2380 | 35 | — | 0080-elements-1.js |
| setPage | 2415 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2428 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2441 | 9 | — | 0080-elements-1.js |
| progOn | 2461 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2462 | 4 | — | 0080-elements-1.js |
| progType | 2467 | 7 | — | 0080-elements-1.js |
| progInt | 2475 | 5 | — | 0080-elements-1.js |
| progParts | 2480 | 11 | — | 0080-elements-1.js |
| progBand | 2492 | 10 | progEl | 0080-elements-1.js |
| progSave | 2502 | 1 | — | 0080-elements-1.js |
| rpnClean | 2518 | 10 | — | 0080-elements-1.js |
| rpnItem | 2529 | 8 | — | 0080-elements-1.js |
| rpnLine | 2538 | 1 | — | 0080-elements-1.js |
| rpnFill | 2540 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2547 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2554 | 1 | — | 0080-elements-1.js |
| rpnSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2557 | 1 | — | 0080-elements-1.js |
| rpnKey | 2561 | 7 | — | 0080-elements-1.js |
| rpnArg | 2571 | 14 | — | 0080-elements-1.js |
| rpnWork | 2588 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2598 | 1 | — | 0080-elements-1.js |
| rpnTake | 2599 | 15 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2824 | 32 | — | 0080-elements-1.js |
| naturalKey | 2861 | 17 | — | 0080-elements-1.js |
| naturalMove | 2880 | 11 | — | 0080-elements-1.js |
| mlOn | 2899 | 1 | — | 0080-elements-1.js |
| mlSetup | 2910 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2941 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2943 | 1 | — | 0080-elements-1.js |
| mlFromField | 2947 | 22 | — | 0080-elements-1.js |
| mlPlain | 2969 | 5 | — | 0080-elements-1.js |
| mlChanged | 2976 | 9 | — | 0080-elements-1.js |
| mlText | 2985 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2986 | 2 | — | 0080-elements-1.js |
| mlWords | 2989 | 5 | — | 0080-elements-1.js |
| mlInsert | 2995 | 10 | — | 0080-elements-1.js |
| mlAction | 3006 | 8 | — | 0080-elements-1.js |
| action | 3014 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3107 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3226 | 14 | — | 0080-elements-1.js |
| autosize | 3240 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3262 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3269 | 15 | — | 0080-elements-1.js |
| revealX | 3284 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3307 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3349 | 1 | — | 0086-key-modes.js |
| kmParen | 3351 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3357 | 5 | — | 0086-key-modes.js |
| kmBuild | 3362 | 12 | — | 0086-key-modes.js |
| kmTitle | 3374 | 1 | — | 0086-key-modes.js |
| kmChoose | 3375 | 5 | — | 0086-key-modes.js |
| kmSet | 3380 | 4 | — | 0086-key-modes.js |
| kmSync | 3385 | 22 | — | 0086-key-modes.js |
| kmLeave | 3408 | 1 | — | 0086-key-modes.js |
| focusExpr | 3409 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3422 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3441 | 9 | — | 0090-elements-2.js |
| givenExpr | 3457 | 21 | — | 0090-elements-2.js |
| normalizeField | 3478 | 7 | — | 0090-elements-2.js |
| noteField | 3495 | 9 | — | 0090-elements-2.js |
| stepField | 3504 | 13 | — | 0090-elements-2.js |
| syncTyping | 3519 | 1 | — | 0090-elements-2.js |
| exprChanged | 3520 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3541 | 1 | — | 0090-elements-2.js |
| asRead | 3542 | 1 | — | 0090-elements-2.js |
| treeProblem | 3544 | 17 | — | 0090-elements-2.js |
| isOpen | 3562 | 1 | — | 0090-elements-2.js |
| updateMathView | 3566 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3596 | 9 | — | 0090-elements-2.js |
| mathMarks | 3608 | 9 | — | 0090-elements-2.js |
| naturalSource | 3621 | 8 | — | 0090-elements-2.js |
| revealAt | 3629 | 10 | — | 0090-elements-2.js |
| revealIn | 3640 | 5 | — | 0090-elements-2.js |
| inputNotes | 3677 | 75 | — | 0090-elements-2.js |
| withNotes | 3754 | 10 | — | 0090-elements-2.js |
| previewFor | 3766 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3791 | 9 | — | 0090-elements-2.js |
| previewRefs | 3803 | 9 | — | 0090-elements-2.js |
| runPreview | 3812 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3849 | 16 | — | 0090-elements-2.js |
| shownText | 3866 | 6 | — | 0090-elements-2.js |
| displayResult | 3872 | 6 | — | 0090-elements-2.js |
| copyResultText | 3880 | 5 | — | 0090-elements-2.js |
| latexOf | 3888 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3922 | 20 | — | 0090-elements-2.js |
| ungroupText | 3944 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3950 | 4 | — | 0090-elements-2.js |
| resultText | 3954 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3965 | 40 | — | 0090-elements-2.js |
| supText | 4018 | 1 | — | 0090-elements-2.js |
| topApprox | 4020 | 13 | — | 0090-elements-2.js |
| resultLines | 4034 | 7 | — | 0090-elements-2.js |
| hasUnits | 4042 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4048 | 7 | — | 0090-elements-2.js |
| numberNodes | 4058 | 41 | — | 0090-elements-2.js |
| plainInto | 4100 | 14 | — | 0090-elements-2.js |
| groupText | 4120 | 14 | — | 0090-elements-2.js |
| mathWords | 4138 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4202 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4233 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4270 | 7 | — | 0090-elements-2.js |
| showResult | 4277 | 20 | — | 0090-elements-2.js |
| showReply | 4297 | 1 | — | 0090-elements-2.js |
| fitLines | 4300 | 33 | — | 0090-elements-2.js |
| isMathWord | 4336 | 1 | — | 0090-elements-2.js |
| mathResult | 4339 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4550 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4551 | 6 | — | 0090-elements-2.js |
| argNames | 4621 | 7 | — | 0090-elements-2.js |
| kindText | 4628 | 7 | — | 0090-elements-2.js |
| localMessage | 4637 | 16 | — | 0090-elements-2.js |
| sayable | 4661 | 1 | — | 0090-elements-2.js |
| POLE | 4662 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4663 | 1 | — | 0090-elements-2.js |
| typedCall | 4665 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4669 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4680 | 1 | — | 0100-giac-1.js |
| casKind | 4684 | 4 | — | 0100-giac-1.js |
| lateReply | 4688 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4690 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4701 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4702 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4712 | 7 | — | 0100-giac-1.js |
| casHint | 4720 | 13 | — | 0100-giac-1.js |
| casLoad | 4736 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4740 | 9 | — | 0100-giac-1.js |
| casFailText | 4751 | 1 | — | 0100-giac-1.js |
| casPlain | 4758 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4759 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4764 | 6 | — | 0100-giac-1.js |
| casChecks | 4773 | 1 | — | 0100-giac-1.js |
| casSame | 4774 | 1 | — | 0100-giac-1.js |
| casClose | 4774 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4775 | 1 | — | 0100-giac-1.js |
| casCheck | 4775 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4782 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4812 | 21 | — | 0100-giac-1.js |
| casAngled | 4838 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4844 | 12 | — | 0100-giac-1.js |
| casSigned | 4859 | 9 | — | 0100-giac-1.js |
| casTry | 4869 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5015 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5038 | 64 | — | 0100-giac-1.js |
| whyNone | 5103 | 6 | — | 0100-giac-1.js |
| topArgs | 5110 | 10 | — | 0100-giac-1.js |
| orderNote | 5122 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5125 | 1 | — | 0100-giac-1.js |
| engineForm | 5126 | 1 | — | 0100-giac-1.js |
| exactAgain | 5137 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5148 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5186 | 15 | — | 0100-giac-1.js |
| quantityName | 5201 | 1 | — | 0100-giac-1.js |
| dimText | 5203 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5215 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5220 | 25 | — | 0100-giac-1.js |
| showPreview | 5253 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5265 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5266 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5267 | 36 | — | 0100-giac-1.js |
| inchHint | 5306 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5317 | 1 | — | 0100-giac-1.js |
| symbolNote | 5320 | 21 | — | 0100-giac-1.js |
| inchNote | 5341 | 11 | — | 0100-giac-1.js |
| cutMessage | 5353 | 6 | — | 0100-giac-1.js |
| commit | 5377 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5393 | 3 | — | 0100-giac-1.js |
| commitWork | 5396 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5677 | 1 | — | 0100-giac-1.js |
| keptStale | 5678 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5680 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5684 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5694 | 12 | — | 0100-giac-1.js |
| keepLine | 5706 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5747 | 20 | — | 0100-giac-1.js |
| releaseKept | 5769 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5801 | 1 | — | 0100-giac-1.js |
| keptCut | 5808 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5859 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5884 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5894 | 16 | — | 0100-giac-1.js |
| definitionMade | 5910 | 24 | — | 0100-giac-1.js |
| setInput | 5934 | 12 | — | 0100-giac-1.js |
| hasAns | 5952 | 1 | — | 0110-giac-2.js |
| ansResolved | 5953 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5974 | 7 | — | 0110-giac-2.js |
| announce | 6006 | 7 | — | 0110-giac-2.js |
| formBoxes | 6039 | 1 | — | 0110-giac-2.js |
| cfRow | 6041 | 1 | — | 0110-giac-2.js |
| cfCol | 6042 | 1 | — | 0110-giac-2.js |
| cfOp | 6043 | 1 | — | 0110-giac-2.js |
| cfBig | 6044 | 1 | — | 0110-giac-2.js |
| cfT | 6045 | 1 | — | 0110-giac-2.js |
| cfLbl | 6046 | 1 | — | 0110-giac-2.js |
| textWidth | 6146 | 1 | — | 0110-giac-2.js |
| cfTeX | 6148 | 1 | — | 0110-giac-2.js |
| renderTeX | 6149 | 4 | — | 0110-giac-2.js |
| scanBox | 6157 | 11 | — | 0110-giac-2.js |
| boxText | 6169 | 5 | — | 0110-giac-2.js |
| asUnknown | 6177 | 5 | — | 0110-giac-2.js |
| formUnknown | 6185 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6187 | 9 | — | 0110-giac-2.js |
| formVar | 6197 | 5 | — | 0110-giac-2.js |
| formValue | 6202 | 10 | — | 0110-giac-2.js |
| eqNames | 6213 | 4 | — | 0110-giac-2.js |
| countEq | 6217 | 1 | — | 0110-giac-2.js |
| formProblems | 6219 | 36 | — | 0110-giac-2.js |
| formMissing | 6256 | 9 | — | 0110-giac-2.js |
| openForm | 6266 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6389 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6451 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6475 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6525 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6529 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6564 | 7 | — | 0110-giac-2.js |
| showCellPos | 6571 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6576 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6605 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6615 | 1 | — | 0110-giac-2.js |
| buildEquations | 6616 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6650 | 2 | — | 0110-giac-2.js |
| removeEquation | 6652 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6663 | 6 | — | 0110-giac-2.js |
| eqSide | 6670 | 5 | — | 0110-giac-2.js |
| solveExpr | 6675 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6689 | 4 | — | 0110-giac-2.js |
| closeForm | 6693 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6705 | 4 | — | 0110-giac-2.js |
| focusBox | 6712 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6721 | 11 | — | 0110-giac-2.js |
| formEnter | 6735 | 17 | — | 0110-giac-2.js |
| formChanged | 6752 | 68 | — | 0110-giac-2.js |
| revealResult | 6824 | 14 | — | 0110-giac-2.js |
| formInsert | 6839 | 17 | — | 0110-giac-2.js |
| formCalculate | 6856 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6889 | 8 | — | 0110-giac-2.js |
| formRestore | 6897 | 8 | — | 0110-giac-2.js |
| formRemember | 6906 | 19 | — | 0110-giac-2.js |
| keepDraft | 6928 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6933 | 5 | — | 0110-giac-2.js |
| formStep | 6939 | 14 | — | 0110-giac-2.js |
| formClear | 6953 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6964 | 23 | — | 0110-giac-2.js |
| matrixCells | 6988 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6998 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7011 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7028 | 11 | — | 0110-giac-2.js |
| pasteValue | 7041 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7049 | 10 | — | 0110-giac-2.js |
| pastedValues | 7060 | 12 | — | 0110-giac-2.js |
| pasteText | 7074 | 6 | — | 0110-giac-2.js |
| clipApi | 7083 | 1 | — | 0110-giac-2.js |
| clipShow | 7086 | 4 | — | 0110-giac-2.js |
| clipLook | 7090 | 8 | — | 0110-giac-2.js |
| clipPaste | 7098 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7111 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7178 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7187 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7216 | 27 | — | 0110-giac-2.js |
| parseBlock | 7243 | 17 | — | 0110-giac-2.js |
| formPaste | 7260 | 42 | — | 0110-giac-2.js |
| splitTop | 7304 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7315 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7358 | 9 | — | 0110-giac-2.js |
| hasX | 7373 | 1 | — | 0110-giac-2.js |
| r6 | 7374 | 1 | — | 0110-giac-2.js |
| eqVars | 7375 | 4 | — | 0110-giac-2.js |
| formGraphable | 7379 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7399 | 12 | — | 0110-giac-2.js |
| around | 7411 | 1 | — | 0110-giac-2.js |
| pairText | 7412 | 1 | — | 0110-giac-2.js |
| formGraph | 7413 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7497 | 11 | — | 0120-giac-3.js |
| plotSystem | 7509 | 15 | — | 0120-giac-3.js |
| matrixRows | 7535 | 15 | — | 0120-giac-3.js |
| graphRoute | 7550 | 39 | — | 0120-giac-3.js |
| graphOf | 7589 | 23 | — | 0120-giac-3.js |
| graphLabel | 7613 | 2 | — | 0120-giac-3.js |
| plottable | 7620 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7629 | 1 | — | 0120-giac-3.js |
| beforeClose | 7631 | 4 | — | 0120-giac-3.js |
| selectBox | 7637 | 17 | — | 0120-giac-3.js |
| firstPart | 7656 | 1 | — | 0120-giac-3.js |
| referenceParts | 7670 | 1 | — | 0120-giac-3.js |
| referenceText | 7671 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7672 | 1 | — | 0120-giac-3.js |
| lineRefs | 7674 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7675 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7702 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7723 | 22 | — | 0120-giac-3.js |
| putAns | 7749 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7760 | 1 | — | 0120-giac-3.js |
| isOwnName | 7771 | 1 | — | 0120-giac-3.js |
| ansApart | 7772 | 1 | — | 0120-giac-3.js |
| ansFixed | 7773 | 12 | — | 0120-giac-3.js |
| ansNot | 7785 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7799 | 1 | — | 0120-giac-3.js |
| hasConstant | 7830 | 4 | — | 0120-giac-3.js |
| rowValue | 7835 | 9 | — | 0120-giac-3.js |
| insertText | 7847 | 1 | — | 0120-giac-3.js |
| wrapValue | 7848 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7851 | 7 | — | 0120-giac-3.js |
| roundHowText | 7859 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7865 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7871 | 1 | — | 0120-giac-3.js |
| sureZeros | 7876 | 5 | — | 0120-giac-3.js |
| farFrom | 7882 | 8 | — | 0120-giac-3.js |
| halfUlp | 7891 | 1 | — | 0120-giac-3.js |
| keptValue | 7899 | 8 | — | 0120-giac-3.js |
| applyUnc | 7909 | 1 | — | 0120-giac-3.js |
| settlePM | 7914 | 1 | — | 0120-giac-3.js |
| settleUnc | 7919 | 23 | — | 0120-giac-3.js |
| pmRight | 7959 | 1 | — | 0120-giac-3.js |
| lossKind | 7960 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7975 | 1 | — | 0120-giac-3.js |
| lossFound | 7979 | 18 | — | 0120-giac-3.js |
| settleLoss | 7999 | 35 | — | 0120-giac-3.js |
| lossPreview | 8036 | 6 | — | 0120-giac-3.js |
| decParts | 8044 | 1 | — | 0120-giac-3.js |
| sigDigits | 8046 | 1 | — | 0120-giac-3.js |
| roundSig | 8048 | 1 | — | 0120-giac-3.js |
| decAgree | 8050 | 1 | — | 0120-giac-3.js |
| curPrecision | 8052 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8056 | 1 | — | 0120-giac-3.js |
| ansBack | 8072 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8090 | 1 | — | 0120-giac-3.js |
| bigGet | 8096 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8099 | 1 | — | 0120-giac-3.js |
| bigTried | 8100 | 1 | — | 0120-giac-3.js |
| hpGet | 8101 | 1 | — | 0120-giac-3.js |
| selUnc | 8105 | 5 | — | 0120-giac-3.js |
| lineUsable | 8111 | 1 | — | 0120-giac-3.js |
| refApprox | 8113 | 7 | — | 0120-giac-3.js |
| refineRefs | 8124 | 36 | — | 0120-giac-3.js |
| askExact | 8166 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8174 | 10 | — | 0120-giac-3.js |
| knowSure | 8186 | 26 | — | 0120-giac-3.js |
| sureRefs | 8213 | 6 | — | 0120-giac-3.js |
| lineAgain | 8224 | 1 | — | 0120-giac-3.js |
| ungrouped | 8225 | 1 | — | 0120-giac-3.js |
| bigExact | 8226 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8267 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8279 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8285 | 4 | — | 0120-giac-3.js |
| insertResult | 8290 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8328 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8337 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8339 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8345 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8346 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8354 | 1 | — | 0120-giac-3.js |
| renderHistory | 8362 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8401 | 4 | — | 0120-giac-3.js |
| drawOlder | 8405 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8420 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8424 | 12 | — | 0120-giac-3.js |
| historyItem | 8437 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8500 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8526 | 16 | — | 0120-giac-3.js |
| oneItems | 8549 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8550 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8551 | 11 | — | 0120-giac-3.js |
| oneLines | 8562 | 14 | — | 0120-giac-3.js |
| edgeFade | 8578 | 6 | — | 0120-giac-3.js |
| fadeSel | 8588 | 1 | — | 0120-giac-3.js |
| fadesIn | 8589 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8602 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8614 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8645 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8697 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8698 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8706 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8741 | 1 | — | 0120-giac-3.js |
| historyMenu | 8742 | 93 | — | 0120-giac-3.js |
| functionOfX | 8838 | 8 | — | 0120-giac-3.js |
| outerParens | 8847 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8866 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8925 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8935 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8945 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8958 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8962 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8974 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8976 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8989 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8992 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9012 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9018 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9019 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9026 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9056 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9057 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9061 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9079 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9197 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9244 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9435 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9497 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9532 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9553 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10667 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10681 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10684 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10690 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10691 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10708 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10712 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10713 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10725 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10735 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10797 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10837 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10967 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11009 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11016 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11017 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11029 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11030 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11031 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11032 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11038 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11064 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11075 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11089 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11155 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11197 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11206 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11215 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11224 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11234 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11248 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11264 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11269 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11281 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11282 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11284 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11287 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11293 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11306 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11307 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11309 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11316 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11334 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11345 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11350 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11364 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11380 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11387 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11395 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11396 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11445 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11447 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11491 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11509 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11517 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11538 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11539 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11552 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11568 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11602 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11616 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11623 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11624 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11636 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11641 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11801 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11811 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11829 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11838 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11859 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11865 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11886 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11892 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11902 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11917 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11949 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11954 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11993 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12023 | 4 | — | 0150-a-line-of-the.js |
| layers | 12027 | 17 | — | 0150-a-line-of-the.js |
| panel | 12046 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12091 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12166 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12174 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12195 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12200 | 14 | — | 0160-examples.js |
| runStarter | 12214 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12224 | 1 | — | 0160-examples.js |
| useExample | 12366 | 5 | — | 0160-examples.js |
| openExamples | 12371 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12405 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12445 | 7 | — | 0170-catalogs.js |
| catName | 12489 | 1 | — | 0170-catalogs.js |
| openCatalog | 12642 | 73 | — | 0170-catalogs.js |
| localName | 12720 | 8 | — | 0170-catalogs.js |
| catalogRow | 12728 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12769 | 11 | — | 0170-catalogs.js |
| useItem | 12780 | 5 | — | 0170-catalogs.js |
| unitText | 12822 | 5 | — | 0170-catalogs.js |
| loadSugData | 12827 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12834 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12862 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12878 | 15 | — | 0170-catalogs.js |
| unitsIn | 12895 | 14 | — | 0170-catalogs.js |
| unitNote | 12909 | 1 | — | 0170-catalogs.js |
| conversionChips | 12944 | 13 | — | 0170-catalogs.js |
| nameChips | 12959 | 40 | — | 0170-catalogs.js |
| unitCategory | 13000 | 4 | — | 0170-catalogs.js |
| showSuggest | 13004 | 11 | — | 0170-catalogs.js |
| applySuggest | 13016 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13037 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13079 | 62 | — | 0170-catalogs.js |
| argContext | 13147 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13165 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13202 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13230 | 1 | — | 0180-plot.js |
| topParts | 13232 | 12 | — | 0180-plot.js |
| topEquals | 13245 | 9 | — | 0180-plot.js |
| polarText | 13255 | 1 | — | 0180-plot.js |
| lineItems | 13257 | 28 | — | 0180-plot.js |
| equal2dKey | 13289 | 1 | — | 0180-plot.js |
| equal2dFor | 13290 | 9 | — | 0180-plot.js |
| plotItems | 13299 | 7 | — | 0180-plot.js |
| itemDefines | 13309 | 1 | — | 0180-plot.js |
| boxKind | 13324 | 1 | — | 0180-plot.js |
| tRange | 13326 | 1 | — | 0180-plot.js |
| sampleCurve | 13328 | 28 | — | 0180-plot.js |
| marchCells | 13358 | 48 | — | 0180-plot.js |
| gridAxis | 13406 | 1 | — | 0180-plot.js |
| computeImplicit | 13408 | 50 | — | 0180-plot.js |
| implicitWindow | 13459 | 8 | — | 0180-plot.js |
| shownExpr | 13470 | 1 | — | 0180-plot.js |
| setItems | 13471 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13511 | 1 | — | 0190-sliders.js |
| fkLetters | 13514 | 4 | — | 0190-sliders.js |
| sliderLetters | 13518 | 10 | — | 0190-sliders.js |
| withSliders | 13529 | 4 | — | 0190-sliders.js |
| sliderOf | 13536 | 9 | — | 0190-sliders.js |
| sliderSet | 13545 | 5 | — | 0190-sliders.js |
| sliderValues | 13550 | 5 | — | 0190-sliders.js |
| sliderShown | 13555 | 1 | — | 0190-sliders.js |
| sliderBox | 13558 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13686 | 22 | — | 0190-sliders.js |
| sliderGif | 13710 | 39 | — | 0190-sliders.js |
| frameWithBand | 13750 | 12 | — | 0190-sliders.js |
| closedCurve | 13764 | 6 | — | 0190-sliders.js |
| selfCrossings | 13776 | 35 | — | 0190-sliders.js |
| crossesItself | 13811 | 38 | — | 0190-sliders.js |
| polarCover | 13858 | 40 | — | 0190-sliders.js |
| overlapShare | 13898 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13938 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13969 | 1 | — | 0190-sliders.js |
| curveValue | 13970 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 13988 | 23 | — | 0190-sliders.js |
| computeCurves | 14011 | 12 | — | 0190-sliders.js |
| curvesBox | 14024 | 8 | — | 0190-sliders.js |
| drawCurves | 14032 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14052 | 10 | — | 0190-sliders.js |
| openPlot | 14062 | 212 | — | 0190-sliders.js |
| openPlotWith | 14282 | 30 | — | 0190-sliders.js |
| askEngine | 14317 | 4 | — | 0190-sliders.js |
| askNumber | 14326 | 4 | — | 0190-sliders.js |
| askText | 14332 | 1 | — | 0190-sliders.js |
| withoutC | 14336 | 8 | — | 0190-sliders.js |
| applyPending | 14345 | 45 | — | 0190-sliders.js |
| compute | 14390 | 98 | — | 0190-sliders.js |
| autoView | 14488 | 50 | — | 0190-sliders.js |
| ctlRoom | 14539 | 4 | — | 0190-sliders.js |
| withoutRoom | 14544 | 5 | — | 0190-sliders.js |
| gifRoom | 14550 | 5 | — | 0190-sliders.js |
| niceStep | 14555 | 6 | — | 0190-sliders.js |
| fmt | 14562 | 7 | — | 0190-sliders.js |
| gridValues | 14571 | 8 | — | 0190-sliders.js |
| viewOk | 14580 | 4 | — | 0190-sliders.js |
| draw | 14584 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14695 | 27 | — | 0190-sliders.js |
| shortValue | 14724 | 10 | — | 0190-sliders.js |
| zoom | 14734 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14765 | 134 | — | 0190-sliders.js |
| showPoint | 14899 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14925 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14973 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14974 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14979 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14995 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14999 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15000 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15015 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15044 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15054 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15075 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15127 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15132 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15138 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15149 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15160 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15170 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15196 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15212 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15233 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15247 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15266 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15284 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15286 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15299 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15328 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15333 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15346 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15354 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15356 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15376 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15399 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15405 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15412 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15431 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15462 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15474 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15487 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15489 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15494 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15500 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15501 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15503 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15504 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15511 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15522 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15550 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15618 | 62 | — | 0230-area.js |
| syncAreaBox | 15681 | 8 | — | 0230-area.js |
| setAreaOpen | 15691 | 11 | — | 0230-area.js |
| revToggled | 15704 | 11 | — | 0230-area.js |
| revFailed | 15723 | 6 | — | 0230-area.js |
| revLit | 15729 | 1 | — | 0230-area.js |
| revTo3d | 15730 | 25 | — | 0230-area.js |
| revHint | 15757 | 13 | — | 0230-area.js |
| revReady | 15772 | 7 | — | 0230-area.js |
| buildShapes | 15783 | 27 | — | 0230-area.js |
| buildShapes2d | 15810 | 1 | — | 0230-area.js |
| drawShape2d | 15813 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15825 | 23 | — | 0230-area.js |
| areaG | 15848 | 1 | — | 0230-area.js |
| areaTyped | 15852 | 1 | — | 0230-area.js |
| areaPairChanged | 15853 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15925 | 16 | — | 0230-area.js |
| findCrossings | 15945 | 35 | — | 0230-area.js |
| crossingsOver | 15983 | 12 | — | 0230-area.js |
| niceNumber | 15997 | 14 | — | 0230-area.js |
| short | 16011 | 1 | — | 0230-area.js |
| splitRoots | 16013 | 8 | — | 0230-area.js |
| computeArea | 16024 | 11 | — | 0230-area.js |
| areaNotDrawn | 16036 | 10 | — | 0230-area.js |
| areaKey | 16047 | 4 | — | 0230-area.js |
| showAreaMode | 16051 | 7 | — | 0230-area.js |
| setAreaMode | 16058 | 11 | — | 0230-area.js |
| revealArea | 16070 | 9 | — | 0230-area.js |
| computeAreaOnly | 16080 | 75 | — | 0230-area.js |
| seriesY | 16157 | 11 | — | 0230-area.js |
| drawArea | 16168 | 88 | — | 0230-area.js |
| fmtK | 16257 | 5 | — | 0230-area.js |
| revState | 16263 | 4 | — | 0230-area.js |
| revUndoable | 16267 | 12 | — | 0230-area.js |
| revRestore | 16279 | 7 | — | 0230-area.js |
| revOpen | 16287 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16306 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16307 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16309 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16314 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16326 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16329 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16344 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16378 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16385 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16393 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16414 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16424 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16428 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16483 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16485 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16623 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16650 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16733 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16879 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16911 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16924 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16940 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16941 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16943 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16955 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16968 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16975 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16979 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16990 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17196 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17213 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17378 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17396 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17399 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17423 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17443 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17450 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17475 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17488 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17554 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17667 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17702 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17715 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17745 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17767 | 1 | — | 0260-volume.js |
| shapeTo3d | 17769 | 7 | — | 0260-volume.js |
| buildVolume3d | 17776 | 143 | — | 0260-volume.js |
| volumeAuto | 17921 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17933 | 6 | — | 0260-volume.js |
| drawSphere | 17941 | 26 | — | 0260-volume.js |
| clearVolume | 17968 | 8 | — | 0260-volume.js |
| setVolumeShade | 17978 | 15 | — | 0260-volume.js |
| solidNow | 18001 | 7 | — | 0260-volume.js |
| showSolidValues | 18008 | 17 | — | 0260-volume.js |
| solidRefresh | 18026 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18031 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18038 | 30 | — | 0260-volume.js |
| volumeSetup | 18069 | 10 | — | 0260-volume.js |
| realRegion | 18089 | 10 | — | 0260-volume.js |
| findRealRegion | 18099 | 58 | — | 0260-volume.js |
| signChanges | 18158 | 9 | — | 0260-volume.js |
| polar | 18167 | 1 | — | 0260-volume.js |
| regionExpr | 18170 | 6 | — | 0260-volume.js |
| regionNumeric | 18178 | 10 | — | 0260-volume.js |
| regionDigits | 18189 | 1 | — | 0260-volume.js |
| regionExact | 18195 | 1 | — | 0260-volume.js |
| regionIntegral | 18198 | 9 | — | 0260-volume.js |
| aboutValue | 18208 | 1 | — | 0260-volume.js |
| computeVolume | 18211 | 32 | — | 0260-volume.js |
| encOffer | 18246 | 9 | — | 0260-volume.js |
| computeSurface | 18257 | 64 | — | 0260-volume.js |
| encD | 18344 | 1 | — | 0260-volume.js |
| encGrid | 18346 | 5 | — | 0260-volume.js |
| encParts | 18352 | 22 | — | 0260-volume.js |
| encEdge | 18376 | 14 | — | 0260-volume.js |
| nearSimples | 18391 | 12 | — | 0260-volume.js |
| nearSimple | 18403 | 1 | — | 0260-volume.js |
| shiftSq | 18405 | 1 | — | 0260-volume.js |
| encValues | 18407 | 1 | — | 0260-volume.js |
| encRound | 18409 | 39 | — | 0260-volume.js |
| encRect | 18450 | 33 | — | 0260-volume.js |
| encSum | 18485 | 28 | — | 0260-volume.js |
| encNumeric | 18515 | 6 | — | 0260-volume.js |
| encText | 18522 | 12 | — | 0260-volume.js |
| encExpr | 18536 | 13 | — | 0260-volume.js |
| encIntegral | 18551 | 20 | — | 0260-volume.js |
| encRegion | 18574 | 34 | — | 0260-volume.js |
| computeEnclosed | 18609 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18699 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18700 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18713 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18725 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18746 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18748 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18848 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18921 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18938 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18938 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18940 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18947 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18962 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18970 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18976 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19010 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19020 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19032 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19116 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19122 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19131 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19210 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19212 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19221 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19246 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19277 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19343 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19363 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19376 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19387 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19388 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19394 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19452 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19453 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19453 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19454 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19455 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19456 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19457 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19494 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19508 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19509 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19515 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19539 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19548 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19583 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19590 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19593 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19600 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19618 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19622 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19648 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19655 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19660 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19661 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19849 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19862 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19912 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19920 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19936 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19970 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19988 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19989 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19996 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20002 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20014 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20019 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20034 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20053 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20074 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20124 | 10 | — | 0290-3d-plot-1.js |
| labText | 20135 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20138 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20139 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20150 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20165 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20170 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20189 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20204 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20233 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20235 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20237 | 1 | — | 0290-3d-plot-1.js |
| digits | 20239 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20249 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20253 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20260 | 29 | — | 0290-3d-plot-1.js |
| digText | 20290 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20299 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20301 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20303 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20307 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20319 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20399 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20408 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20424 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20431 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20604 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20631 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20660 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20681 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20693 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20706 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20719 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20777 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20780 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20809 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20887 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20918 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20959 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21004 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21011 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21017 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21026 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21031 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21037 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21038 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21039 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21043 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21044 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21045 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21053 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21105 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21129 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21186 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21216 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21249 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21273 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21280 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21339 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21346 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21557 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21576 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21619 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21622 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21623 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21625 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21629 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21635 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21750 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21799 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21819 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21954 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21967 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22024 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22145 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22310 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22353 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22554 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22575 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22577 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22588 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22607 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22638 | 1 | — | 0310-3d-plot-3.js |
| pp | 22640 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22643 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22650 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22660 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22667 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22705 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22745 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22753 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22760 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22790 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22792 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22799 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22816 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22830 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22905 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23020 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23090 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23119 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23172 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23197 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23256 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23268 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23520 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23524 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24311 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24324 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24345 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24376 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24596 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24597 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24599 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24608 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24609 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24611 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24614 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24615 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24621 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24632 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24633 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24646 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24679 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24693 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24713 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24736 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24760 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24781 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24796 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24816 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24842 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24853 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24877 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24890 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24916 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25453 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25459 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25461 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25480 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25538 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25542 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25548 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25556 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25568 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25774 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25777 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25780 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25781 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25782 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25808 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25815 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25827 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25836 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25856 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25879 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25885 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25889 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25908 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25946 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25990 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26024 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26026 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26027 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26033 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26035 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26047 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26060 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26072 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26083 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26102 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26115 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26137 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26144 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26156 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26161 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26206 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26234 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26249 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26286 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26354 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26574 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26599 | 14 | — | 0380-user-definitions.js |
| noteNames | 26614 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26633 | 8 | — | 0380-user-definitions.js |
| noArgument | 26642 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26643 | 27 | — | 0380-user-definitions.js |
| renameDef | 26674 | 9 | — | 0380-user-definitions.js |
| defsNow | 26684 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26690 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26706 | 1 | — | 0380-user-definitions.js |
| openDefs | 26707 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26853 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26861 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26880 | 9 | — | 0390-exchange-rates.js |
| openRates | 26889 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26923 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26933 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26934 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26943 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26954 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26964 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27008 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27029 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27041 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27054 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27067 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27068 | 28 | — | 0400-history-search-selection.js |
| selKey | 27101 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27102 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27126 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27151 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27159 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27188 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27196 | 12 | — | 0400-history-search-selection.js |
| selMore | 27208 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27281 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27286 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27298 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27299 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27315 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27324 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27350 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27376 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27390 | 7 | — | 0410-memory-keys.js |
| showMemory | 27397 | 10 | — | 0410-memory-keys.js |
| memOp | 27413 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27431 | 3 | — | 0410-memory-keys.js |
| memAdd | 27436 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27504 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27518 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27523 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27540 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27550 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27556 | 5 | — | 0420-what-is-new.js |
| closeNews | 27563 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27564 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27620 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27643 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27644 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27647 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27658 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27660 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27689 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27699 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27704 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27713 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27763 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27765 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27781 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27790 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27799 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27817 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27839 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27857 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27866 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27883 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27886 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27892 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27901 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27911 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27922 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27946 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27967 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27968 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27982 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27988 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27994 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28009 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28113 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28120 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28148 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28154 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28163 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28170 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28177 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28179 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28185 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28190 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28195 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28196 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28197 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28206 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28211 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28222 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28229 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28253 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28256 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28273 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28304 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28311 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28314 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28317 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28321 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28332 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28351 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28570 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28588 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28590 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28598 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28601 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28610 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28617 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28624 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28652 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28653 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28657 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28669 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28683 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28745 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28778 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28866 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28879 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28912 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28976 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28978 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29016 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29023 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29025 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29030 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29032 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29035 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29039 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29039 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29041 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29042 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29043 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29045 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29047 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29060 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29064 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29065 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29069 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29128 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29138 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29148 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29246 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29320 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29369 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29443 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29483 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29489 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29547 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29554 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29556 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29576 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29577 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29578 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29580 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29583 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29584 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29630 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29645 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29649 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29655 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29661 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29707 | 1 | — | 0450-conversion.js |
| fuelFrom | 29708 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29711 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29730 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29732 | 5 | — | 0460-statistics-1.js |
| statNum | 29738 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29753 | 5 | — | 0460-statistics-1.js |
| statVal | 29762 | 4 | — | 0460-statistics-1.js |
| statPlain | 29774 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29785 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29797 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29809 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29822 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29829 | 4 | — | 0460-statistics-1.js |
| statMedian | 29839 | 1 | — | 0460-statistics-1.js |
| statSum | 29843 | 5 | — | 0460-statistics-1.js |
| statOne | 29849 | 17 | — | 0460-statistics-1.js |
| allSame | 29869 | 1 | — | 0460-statistics-1.js |
| statLine | 29872 | 17 | — | 0460-statistics-1.js |
| statR2 | 29891 | 10 | — | 0460-statistics-1.js |
| statModels | 29902 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30019 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30032 | 21 | — | 0460-statistics-1.js |
| slipKey | 30081 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30083 | 155 | — | 0460-statistics-1.js |
| importDecode | 30253 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30270 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30291 | 7 | — | 0460-statistics-1.js |
| importParse | 30299 | 33 | — | 0460-statistics-1.js |
| importFailText | 30332 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30343 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30358 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30433 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30457 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30463 | 2 | — | 0460-statistics-1.js |
| noteWord | 30467 | 1 | — | 0460-statistics-1.js |
| noteUses | 30469 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30483 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31157 | 9 | — | 0460-statistics-1.js |
| DISTS | 31167 | 7 | — | 0460-statistics-1.js |
| distCheck | 31176 | 7 | — | 0460-statistics-1.js |
| distPdf | 31184 | 14 | — | 0460-statistics-1.js |
| distMoments | 31219 | 7 | — | 0470-statistics-2.js |
| distRange | 31226 | 8 | — | 0470-statistics-2.js |
| distExpr | 31240 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31257 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31300 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31328 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31344 | 8 | — | 0470-statistics-2.js |
| tickNum | 31352 | 1 | — | 0470-statistics-2.js |
| binStep | 31356 | 10 | — | 0470-statistics-2.js |
| statPoly | 31367 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31388 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31390 | 1 | — | 0470-statistics-2.js |
| statsNow | 31396 | 1 | — | 0470-statistics-2.js |
| statsWith | 31403 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31415 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31438 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31452 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32194 | 5 | — | 0470-statistics-2.js |
| convertPane | 32201 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32208 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32632 | 1 | — | 0480-tools-1.js |
| toolMatches | 32633 | 6 | — | 0480-tools-1.js |
| toolTexts | 32644 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32657 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32666 | 4 | — | 0480-tools-1.js |
| toolMoment | 32675 | 1 | — | 0480-tools-1.js |
| toolCopy | 32676 | 1 | — | 0480-tools-1.js |
| toolKeep | 32677 | 1 | — | 0480-tools-1.js |
| toolMemo | 32679 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32680 | 1 | — | 0480-tools-1.js |
| itApi | 32681 | 8 | — | 0480-tools-1.js |
| loadCAD | 32690 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32696 | 4 | — | 0480-tools-1.js |
| cadApi | 32700 | 12 | — | 0480-tools-1.js |
| openCAD | 32712 | 4 | — | 0480-tools-1.js |
| pickCad | 32718 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32743 | 8 | — | 0480-tools-1.js |
| cadArrived | 32751 | 26 | — | 0480-tools-1.js |
| loadAR | 32778 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32781 | 4 | — | 0480-tools-1.js |
| arApi | 32787 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32794 | 3 | — | 0480-tools-1.js |
| loadTech | 32800 | 4 | — | 0480-tools-1.js |
| jsonOf | 32804 | 1 | — | 0480-tools-1.js |
| techApi | 32805 | 23 | — | 0480-tools-1.js |
| openTech | 32828 | 3 | — | 0480-tools-1.js |
| openToolLine | 32832 | 1 | — | 0480-tools-1.js |
| itKindOf | 32837 | 15 | — | 0480-tools-1.js |
| itWork | 32852 | 4 | — | 0480-tools-1.js |
| itPreview | 32857 | 8 | — | 0480-tools-1.js |
| itCommit | 32866 | 11 | — | 0480-tools-1.js |
| updateItBand | 32880 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32896 | 3 | — | 0480-tools-1.js |
| useTool | 32899 | 11 | — | 0480-tools-1.js |
| toolRow | 32910 | 5 | — | 0480-tools-1.js |
| openTools | 32915 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32981 | 2 | — | 0480-tools-1.js |
| PV | 32984 | 23 | — | 0480-tools-1.js |
| PHYS | 33009 | 144 | — | 0480-tools-1.js |
| sigDigits | 33154 | 8 | — | 0480-tools-1.js |
| sigRound | 33164 | 13 | — | 0480-tools-1.js |
| unitShow | 33178 | 1 | — | 0480-tools-1.js |
| supNum | 33179 | 1 | — | 0480-tools-1.js |
| unitDim | 33182 | 8 | — | 0480-tools-1.js |
| closedExpr | 33193 | 1 | — | 0480-tools-1.js |
| physValue | 33194 | 16 | — | 0480-tools-1.js |
| physParse | 33211 | 6 | — | 0480-tools-1.js |
| physSolve | 33218 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33260 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33455 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33456 | 1 | — | 0480-tools-1.js |
| prRng | 33459 | 5 | — | 0480-tools-1.js |
| prGcd | 33464 | 1 | — | 0480-tools-1.js |
| prQ | 33465 | 1 | — | 0480-tools-1.js |
| prQtext | 33466 | 1 | — | 0480-tools-1.js |
| prPoly | 33469 | 9 | — | 0480-tools-1.js |
| prMake | 33479 | 75 | — | 0480-tools-1.js |
| prSteps | 33555 | 1 | — | 0480-tools-1.js |
| prAsk | 33556 | 6 | — | 0480-tools-1.js |
| prAnswer | 33563 | 8 | — | 0480-tools-1.js |
| prParts | 33572 | 7 | — | 0480-tools-1.js |
| prJudge | 33580 | 23 | — | 0480-tools-1.js |
| prHint | 33604 | 11 | — | 0480-tools-1.js |
| prRedo | 33615 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33616 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33617 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33621 | 2 | — | 0480-tools-1.js |
| prIsIT | 33623 | 1 | — | 0480-tools-1.js |
| prSub | 33624 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33625 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33626 | 76 | — | 0480-tools-1.js |
| prAskIT | 33702 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33728 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33740 | 18 | — | 0480-tools-1.js |
| prHintIT | 33759 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33787 | 32 | — | 0480-tools-1.js |
| itGoName | 33935 | 6 | — | 0490-tools-2.js |
| itGo | 33941 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33946 | 23 | — | 0490-tools-2.js |
| openITIndex | 33969 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33983 | 13 | — | 0490-tools-2.js |
| prPrint | 33996 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34006 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34116 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34200 | 1 | — | 0490-tools-2.js |
| cardOf | 34209 | 1 | — | 0490-tools-2.js |
| levelName | 34210 | 1 | — | 0490-tools-2.js |
| openLearn | 34211 | 30 | — | 0490-tools-2.js |
| cardGraph | 34242 | 37 | — | 0490-tools-2.js |
| cardExample | 34283 | 18 | — | 0490-tools-2.js |
| cardSection | 34301 | 1 | — | 0490-tools-2.js |
| symLearned | 34318 | 1 | — | 0490-tools-2.js |
| symDictInto | 34319 | 26 | — | 0490-tools-2.js |
| symExample | 34349 | 7 | — | 0490-tools-2.js |
| symSlider | 34357 | 28 | — | 0490-tools-2.js |
| openSymCard | 34386 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34413 | 33 | — | 0490-tools-2.js |
| openCard | 34447 | 34 | — | 0490-tools-2.js |
| autoArgs | 34482 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34492 | 27 | — | 0490-tools-2.js |
| keyWhere | 34523 | 8 | — | 0490-tools-2.js |
| howShown | 34531 | 1 | — | 0490-tools-2.js |
| howGo | 34532 | 1 | — | 0490-tools-2.js |
| howRow | 34533 | 9 | — | 0490-tools-2.js |
| cardForLine | 34543 | 24 | — | 0490-tools-2.js |
| cardKeys | 34568 | 1 | — | 0490-tools-2.js |
| cardHow | 34573 | 7 | — | 0490-tools-2.js |
| lsE | 34581 | 1 | — | 0490-tools-2.js |
| lsS | 34582 | 1 | — | 0490-tools-2.js |
| ownText | 34584 | 1 | — | 0490-tools-2.js |
| lessonFill | 34595 | 10 | — | 0490-tools-2.js |
| prHow | 34607 | 1 | — | 0490-tools-2.js |
| unitSheet | 34610 | 10 | — | 0490-tools-2.js |
| newestLine | 34623 | 1 | — | 0490-tools-2.js |
| openToolId | 34624 | 1 | — | 0490-tools-2.js |
| open3dTry | 34625 | 7 | — | 0490-tools-2.js |
| needLine | 34632 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34633 | 36 | — | 0490-tools-2.js |
| openAppCard | 34669 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34688 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34693 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34701 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34713 | 8 | — | 0500-lists.js |
| openLists | 34721 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34731 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34798 | 2 | — | 0510-result-actions.js |
| copyActs | 34800 | 1 | — | 0510-result-actions.js |
| valueSheet | 34801 | 6 | — | 0510-result-actions.js |
| resultSheet | 34815 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34828 | 7 | — | 0510-result-actions.js |
| keepResult | 34842 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35016 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35224 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35266 | 1 | — | 0520-settings.js |
| updateChips | 35267 | 12 | — | 0520-settings.js |
| fitBar | 35287 | 6 | — | 0520-settings.js |
| fitEntry | 35307 | 15 | — | 0520-settings.js |
| fieldInSight | 35323 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35333 | 10 | — | 0520-settings.js |
| precisionOther | 35344 | 6 | — | 0520-settings.js |
| cycle | 35350 | 7 | — | 0520-settings.js |
| quickNow | 35361 | 1 | — | 0520-settings.js |
| quickSheet | 35362 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35384 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35406 | 5 | — | 0530-about.js |
| shareApp | 35412 | 6 | — | 0530-about.js |
| sendFeedback | 35420 | 9 | — | 0530-about.js |
| openAbout | 35429 | 51 | — | 0530-about.js |
| loadLicenses | 35481 | 10 | — | 0530-about.js |
| openLicenses | 35491 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35521 | 1 | — | 0540-pro.js |
| proPrompt | 35527 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35564 | 5 | — | 0540-pro.js |
| openTerms | 35572 | 1 | — | 0540-pro.js |
| cautionLine | 35578 | 4 | — | 0540-pro.js |
| joinSentences | 35583 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35588 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35600 | 1 | — | 0540-pro.js |
| PRO_LINE | 35602 | 24 | — | 0540-pro.js |
| PRO_INFO | 35627 | 32 | — | 0540-pro.js |
| proFeatures | 35663 | 7 | — | 0540-pro.js |
| proIco | 35693 | 6 | — | 0540-pro.js |
| freeFeatures | 35700 | 6 | — | 0540-pro.js |
| openPro | 35706 | 7 | — | 0540-pro.js |
| proStrip | 35717 | 18 | — | 0540-pro.js |
| fillPro | 35735 | 78 | — | 0540-pro.js |
| buyPro | 35813 | 4 | — | 0540-pro.js |
| restorePro | 35817 | 5 | — | 0540-pro.js |
| proChanged | 35823 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35839 | 30 | — | 0550-export.js |
| plainNumber | 35874 | 4 | — | 0550-export.js |
| clearHistImport | 35886 | 4 | histImport | 0550-export.js |
| importHistory | 35890 | 6 | histImport | 0550-export.js |
| csvContext | 35911 | 6 | — | 0550-export.js |
| readContext | 35917 | 13 | — | 0550-export.js |
| mapSnapshot | 35930 | 1 | — | 0550-export.js |
| fitFormOk | 35935 | 1 | — | 0550-export.js |
| histArith | 35936 | 1 | — | 0550-export.js |
| histValueOk | 35937 | 1 | — | 0550-export.js |
| saysExact | 35940 | 1 | — | 0550-export.js |
| keptValueOk | 35941 | 1 | — | 0550-export.js |
| histDec | 35949 | 1 | — | 0550-export.js |
| histKindCell | 35957 | 1 | — | 0550-export.js |
| histValueCell | 35965 | 1 | — | 0550-export.js |
| histSolFits | 35968 | 9 | — | 0550-export.js |
| histValueFits | 35980 | 21 | — | 0550-export.js |
| histToolFromFile | 36005 | 15 | — | 0550-export.js |
| exprForm | 36024 | 1 | — | 0550-export.js |
| histKeyExpr | 36025 | 1 | — | 0550-export.js |
| histFromComma | 36027 | 7 | — | 0550-export.js |
| histFromFile | 36038 | 6 | — | 0550-export.js |
| histExprFromFile | 36047 | 4 | — | 0550-export.js |
| histMinute | 36053 | 1 | — | 0550-export.js |
| histFileSame | 36066 | 23 | — | 0550-export.js |
| histAnswerKey | 36092 | 6 | — | 0550-export.js |
| histSameLine | 36101 | 2 | — | 0550-export.js |
| renumberRead | 36107 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36122 | 6 | — | 0550-export.js |
| parseHistoryFile | 36129 | 94 | — | 0550-export.js |
| histCsvKey | 36248 | 1 | — | 0550-export.js |
| readHistoryFile | 36257 | 85 | histPinned | 0550-export.js |
| historyFileText | 36346 | 1 | — | 0550-export.js |
| exportHistory | 36349 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36380 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36385 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36393 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36403 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36409 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36418 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36436 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36466 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36489 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36496 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36532 | 7 | — | 0570-back-pause.js |
| resetKeys | 36543 | 5 | — | 0570-back-pause.js |
| resetSheet | 36548 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36573 | 12 | — | 0570-back-pause.js |
| undoReady | 36587 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36591 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36593 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36596 | 7 | — | 0570-back-pause.js |
| resetAll | 36603 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36633 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36642 | 23 | — | 0570-back-pause.js |
| defsOf | 36665 | 1 | — | 0570-back-pause.js |
| namesGone | 36667 | 10 | — | 0570-back-pause.js |
| putBackLater | 36680 | 7 | — | 0570-back-pause.js |
| lostSheet | 36689 | 10 | — | 0570-back-pause.js |
| resetUndo | 36699 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36760 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36769 | 4 | — | 0570-back-pause.js |
| plainObj | 36773 | 1 | — | 0570-back-pause.js |
| keptInner | 36775 | 1 | — | 0570-back-pause.js |
| nameOk | 36777 | 1 | — | 0570-back-pause.js |
| textOk | 36778 | 1 | — | 0570-back-pause.js |
| defVarOk | 36779 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36780 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36783 | 2 | — | 0570-back-pause.js |
| backupValue | 36786 | 57 | — | 0570-back-pause.js |
| backupCheck | 36846 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36895 | 4 | — | 0570-back-pause.js |
| utf8Size | 36920 | 10 | — | 0570-back-pause.js |
| megabytes | 36930 | 1 | — | 0570-back-pause.js |
| groupedInt | 36931 | 1 | — | 0570-back-pause.js |
| backupOver | 36933 | 35 | — | 0570-back-pause.js |
| backupData | 36969 | 24 | — | 0570-back-pause.js |
| backupExport | 36993 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37030 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37044 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37062 | 13 | — | 0570-back-pause.js |
| backupArrived | 37076 | 7 | — | 0570-back-pause.js |
| backupSheet | 37084 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37114 | 1 | — | 0570-back-pause.js |
| defineEach | 37116 | 13 | — | 0570-back-pause.js |
| backupApply | 37129 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37180 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37181 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37214 | 3 | — | 0580-boot.js |
| activeSkin | 37217 | 1 | — | 0580-boot.js |
| skinFace | 37219 | 6 | — | 0580-boot.js |
| openSettingAt | 37226 | 8 | — | 0580-boot.js |
| openThemes | 37235 | 5 | — | 0580-boot.js |
| closeSkinTip | 37245 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37246 | 21 | skinTip | 0580-boot.js |
| tellBars | 37270 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37280 | 7 | — | 0580-boot.js |
| addKeyHint | 37288 | 4 | — | 0580-boot.js |
| syncKeyHints | 37292 | 6 | — | 0580-boot.js |
| fitKeyHints | 37300 | 13 | — | 0580-boot.js |
| applyTheme | 37314 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37345 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37369 | 19 | — | 0580-boot.js |
| chooseLanguage | 37391 | 5 | — | 0580-boot.js |
| langAutoLabel | 37397 | 5 | — | 0580-boot.js |
| langAutoNote | 37402 | 1 | — | 0580-boot.js |
| setLanguage | 37403 | 25 | — | 0580-boot.js |
| boot | 37452 | 29 | — | 0580-boot.js |
| startupMark | 37486 | 8 | — | 0580-boot.js |
| startEngine | 37494 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
