# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,412、ページの関数の一番上の関数 1,672、共有の変数（let）125。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23372 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31300 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30331 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24764 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5364 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23116 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26202 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32056 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28199 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13912 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34863 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16839 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25416 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22201 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9211 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33108 | 187 | tools | 0480-tools-1.js |
| build3d | 19510 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21194 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20279 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17062 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21993 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11621 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29931 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26555 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32857 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16582 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17625 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4837 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16334 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14614 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11789 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28433 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10952 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26727 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8328 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26855 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30204 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 8 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12735 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37040 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5328 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5328 | 3 | 2 | commit, commitWork |
| skinTip | 37105 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| keyDone | 2825 | 1 | 2 | action, insert |
| commitWaiting | 5328 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12174 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12735 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35744 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3493 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27637 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35258 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3493 | 2 | 1 | exprChanged |
| busyTimer | 5328 | 2 | 1 | commitWork |
| flashTimer | 5651 | 2 | 1 | flashRecorded |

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
| insert | 2826 | 34 | keyDone | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | keyDone | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3354 | 1 | — | 0086-key-modes.js |
| kmParen | 3356 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3362 | 5 | — | 0086-key-modes.js |
| kmBuild | 3367 | 12 | — | 0086-key-modes.js |
| kmTitle | 3379 | 1 | — | 0086-key-modes.js |
| kmChoose | 3380 | 5 | — | 0086-key-modes.js |
| kmSet | 3385 | 4 | — | 0086-key-modes.js |
| kmSync | 3390 | 22 | — | 0086-key-modes.js |
| kmLeave | 3413 | 1 | — | 0086-key-modes.js |
| focusExpr | 3414 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3427 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3446 | 9 | — | 0090-elements-2.js |
| givenExpr | 3462 | 21 | — | 0090-elements-2.js |
| normalizeField | 3483 | 7 | — | 0090-elements-2.js |
| noteField | 3500 | 9 | — | 0090-elements-2.js |
| stepField | 3509 | 13 | — | 0090-elements-2.js |
| syncTyping | 3524 | 1 | — | 0090-elements-2.js |
| exprChanged | 3525 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3546 | 1 | — | 0090-elements-2.js |
| asRead | 3547 | 1 | — | 0090-elements-2.js |
| treeProblem | 3549 | 17 | — | 0090-elements-2.js |
| isOpen | 3567 | 1 | — | 0090-elements-2.js |
| updateMathView | 3571 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3604 | 9 | — | 0090-elements-2.js |
| mathMarks | 3616 | 9 | — | 0090-elements-2.js |
| naturalSource | 3629 | 8 | — | 0090-elements-2.js |
| revealAt | 3637 | 10 | — | 0090-elements-2.js |
| revealIn | 3648 | 5 | — | 0090-elements-2.js |
| inputNotes | 3685 | 75 | — | 0090-elements-2.js |
| withNotes | 3762 | 10 | — | 0090-elements-2.js |
| previewFor | 3774 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3799 | 9 | — | 0090-elements-2.js |
| previewRefs | 3811 | 9 | — | 0090-elements-2.js |
| runPreview | 3820 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3857 | 16 | — | 0090-elements-2.js |
| shownText | 3874 | 6 | — | 0090-elements-2.js |
| displayResult | 3880 | 6 | — | 0090-elements-2.js |
| copyResultText | 3888 | 5 | — | 0090-elements-2.js |
| latexOf | 3896 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3930 | 20 | — | 0090-elements-2.js |
| ungroupText | 3952 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3958 | 4 | — | 0090-elements-2.js |
| resultText | 3962 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3973 | 40 | — | 0090-elements-2.js |
| supText | 4026 | 1 | — | 0090-elements-2.js |
| topApprox | 4028 | 13 | — | 0090-elements-2.js |
| resultLines | 4042 | 7 | — | 0090-elements-2.js |
| hasUnits | 4050 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4056 | 7 | — | 0090-elements-2.js |
| numberNodes | 4066 | 41 | — | 0090-elements-2.js |
| plainInto | 4108 | 14 | — | 0090-elements-2.js |
| groupText | 4128 | 14 | — | 0090-elements-2.js |
| mathWords | 4146 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4210 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4241 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4278 | 7 | — | 0090-elements-2.js |
| showResult | 4285 | 20 | — | 0090-elements-2.js |
| showReply | 4305 | 1 | — | 0090-elements-2.js |
| fitLines | 4308 | 33 | — | 0090-elements-2.js |
| isMathWord | 4344 | 1 | — | 0090-elements-2.js |
| mathResult | 4347 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4558 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4559 | 6 | — | 0090-elements-2.js |
| kindText | 4597 | 7 | — | 0090-elements-2.js |
| localMessage | 4606 | 15 | — | 0090-elements-2.js |
| sayable | 4629 | 1 | — | 0090-elements-2.js |
| POLE | 4630 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4631 | 1 | — | 0090-elements-2.js |
| typedCall | 4633 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4637 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4648 | 1 | — | 0100-giac-1.js |
| casKind | 4652 | 4 | — | 0100-giac-1.js |
| lateReply | 4656 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4658 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4669 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4670 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4680 | 7 | — | 0100-giac-1.js |
| casHint | 4688 | 13 | — | 0100-giac-1.js |
| casLoad | 4704 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4708 | 9 | — | 0100-giac-1.js |
| casFailText | 4719 | 1 | — | 0100-giac-1.js |
| casPlain | 4726 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4727 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4732 | 6 | — | 0100-giac-1.js |
| casChecks | 4741 | 1 | — | 0100-giac-1.js |
| casSame | 4742 | 1 | — | 0100-giac-1.js |
| casClose | 4742 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4743 | 1 | — | 0100-giac-1.js |
| casCheck | 4743 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4750 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4780 | 21 | — | 0100-giac-1.js |
| casAngled | 4806 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4812 | 12 | — | 0100-giac-1.js |
| casSigned | 4827 | 9 | — | 0100-giac-1.js |
| casTry | 4837 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4983 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5006 | 64 | — | 0100-giac-1.js |
| whyNone | 5071 | 6 | — | 0100-giac-1.js |
| topArgs | 5078 | 10 | — | 0100-giac-1.js |
| orderNote | 5090 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5093 | 1 | — | 0100-giac-1.js |
| engineForm | 5094 | 1 | — | 0100-giac-1.js |
| exactAgain | 5105 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5116 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5154 | 15 | — | 0100-giac-1.js |
| quantityName | 5169 | 1 | — | 0100-giac-1.js |
| dimText | 5171 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5183 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5188 | 25 | — | 0100-giac-1.js |
| showPreview | 5221 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5233 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5234 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5235 | 36 | — | 0100-giac-1.js |
| inchHint | 5274 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5285 | 1 | — | 0100-giac-1.js |
| symbolNote | 5288 | 21 | — | 0100-giac-1.js |
| inchNote | 5309 | 11 | — | 0100-giac-1.js |
| cutMessage | 5321 | 6 | — | 0100-giac-1.js |
| commit | 5345 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5361 | 3 | — | 0100-giac-1.js |
| commitWork | 5364 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5645 | 1 | — | 0100-giac-1.js |
| keptStale | 5646 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5648 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5652 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5661 | 12 | — | 0100-giac-1.js |
| keepLine | 5673 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5714 | 20 | — | 0100-giac-1.js |
| releaseKept | 5736 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5768 | 1 | — | 0100-giac-1.js |
| keptCut | 5775 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5826 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5851 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5861 | 16 | — | 0100-giac-1.js |
| definitionMade | 5877 | 24 | — | 0100-giac-1.js |
| setInput | 5901 | 12 | — | 0100-giac-1.js |
| hasAns | 5919 | 1 | — | 0110-giac-2.js |
| ansResolved | 5920 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5941 | 7 | — | 0110-giac-2.js |
| announce | 5973 | 7 | — | 0110-giac-2.js |
| formBoxes | 6006 | 1 | — | 0110-giac-2.js |
| cfRow | 6008 | 1 | — | 0110-giac-2.js |
| cfCol | 6009 | 1 | — | 0110-giac-2.js |
| cfOp | 6010 | 1 | — | 0110-giac-2.js |
| cfBig | 6011 | 1 | — | 0110-giac-2.js |
| cfT | 6012 | 1 | — | 0110-giac-2.js |
| cfLbl | 6013 | 1 | — | 0110-giac-2.js |
| textWidth | 6113 | 1 | — | 0110-giac-2.js |
| cfTeX | 6115 | 1 | — | 0110-giac-2.js |
| renderTeX | 6116 | 4 | — | 0110-giac-2.js |
| scanBox | 6124 | 11 | — | 0110-giac-2.js |
| boxText | 6136 | 5 | — | 0110-giac-2.js |
| asUnknown | 6144 | 5 | — | 0110-giac-2.js |
| formUnknown | 6152 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6154 | 9 | — | 0110-giac-2.js |
| formVar | 6164 | 5 | — | 0110-giac-2.js |
| formValue | 6169 | 10 | — | 0110-giac-2.js |
| eqNames | 6180 | 4 | — | 0110-giac-2.js |
| countEq | 6184 | 1 | — | 0110-giac-2.js |
| formProblems | 6186 | 36 | — | 0110-giac-2.js |
| formMissing | 6223 | 9 | — | 0110-giac-2.js |
| openForm | 6233 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6356 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6418 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6442 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6492 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6496 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6531 | 7 | — | 0110-giac-2.js |
| showCellPos | 6538 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6543 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6572 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6582 | 1 | — | 0110-giac-2.js |
| buildEquations | 6583 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6617 | 2 | — | 0110-giac-2.js |
| removeEquation | 6619 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6630 | 6 | — | 0110-giac-2.js |
| eqSide | 6637 | 5 | — | 0110-giac-2.js |
| solveExpr | 6642 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6656 | 4 | — | 0110-giac-2.js |
| closeForm | 6660 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6672 | 4 | — | 0110-giac-2.js |
| focusBox | 6679 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6688 | 11 | — | 0110-giac-2.js |
| formEnter | 6702 | 17 | — | 0110-giac-2.js |
| formChanged | 6719 | 68 | — | 0110-giac-2.js |
| revealResult | 6791 | 14 | — | 0110-giac-2.js |
| formInsert | 6806 | 17 | — | 0110-giac-2.js |
| formCalculate | 6823 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6856 | 8 | — | 0110-giac-2.js |
| formRestore | 6864 | 8 | — | 0110-giac-2.js |
| formRemember | 6873 | 19 | — | 0110-giac-2.js |
| keepDraft | 6895 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6900 | 5 | — | 0110-giac-2.js |
| formStep | 6906 | 14 | — | 0110-giac-2.js |
| formClear | 6920 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6931 | 23 | — | 0110-giac-2.js |
| matrixCells | 6955 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6965 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6978 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6995 | 11 | — | 0110-giac-2.js |
| pasteValue | 7008 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7016 | 10 | — | 0110-giac-2.js |
| pastedValues | 7027 | 12 | — | 0110-giac-2.js |
| pasteText | 7041 | 6 | — | 0110-giac-2.js |
| clipApi | 7050 | 1 | — | 0110-giac-2.js |
| clipShow | 7053 | 4 | — | 0110-giac-2.js |
| clipLook | 7057 | 8 | — | 0110-giac-2.js |
| clipPaste | 7065 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7078 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7145 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7154 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7183 | 27 | — | 0110-giac-2.js |
| parseBlock | 7210 | 17 | — | 0110-giac-2.js |
| formPaste | 7227 | 42 | — | 0110-giac-2.js |
| splitTop | 7271 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7282 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7325 | 9 | — | 0110-giac-2.js |
| hasX | 7340 | 1 | — | 0110-giac-2.js |
| r6 | 7341 | 1 | — | 0110-giac-2.js |
| eqVars | 7342 | 4 | — | 0110-giac-2.js |
| formGraphable | 7346 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7366 | 12 | — | 0110-giac-2.js |
| around | 7378 | 1 | — | 0110-giac-2.js |
| pairText | 7379 | 1 | — | 0110-giac-2.js |
| formGraph | 7380 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7464 | 11 | — | 0120-giac-3.js |
| plotSystem | 7476 | 15 | — | 0120-giac-3.js |
| matrixRows | 7502 | 15 | — | 0120-giac-3.js |
| graphRoute | 7517 | 39 | — | 0120-giac-3.js |
| graphOf | 7556 | 23 | — | 0120-giac-3.js |
| graphLabel | 7580 | 2 | — | 0120-giac-3.js |
| plottable | 7587 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7596 | 1 | — | 0120-giac-3.js |
| beforeClose | 7598 | 4 | — | 0120-giac-3.js |
| selectBox | 7604 | 17 | — | 0120-giac-3.js |
| firstPart | 7623 | 1 | — | 0120-giac-3.js |
| referenceParts | 7637 | 1 | — | 0120-giac-3.js |
| referenceText | 7638 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7639 | 1 | — | 0120-giac-3.js |
| lineRefs | 7641 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7642 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7669 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7690 | 22 | — | 0120-giac-3.js |
| putAns | 7716 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7727 | 1 | — | 0120-giac-3.js |
| isOwnName | 7738 | 1 | — | 0120-giac-3.js |
| ansApart | 7739 | 1 | — | 0120-giac-3.js |
| ansFixed | 7740 | 12 | — | 0120-giac-3.js |
| ansNot | 7752 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7766 | 1 | — | 0120-giac-3.js |
| hasConstant | 7797 | 4 | — | 0120-giac-3.js |
| rowValue | 7802 | 9 | — | 0120-giac-3.js |
| insertText | 7814 | 1 | — | 0120-giac-3.js |
| wrapValue | 7815 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7818 | 7 | — | 0120-giac-3.js |
| roundHowText | 7826 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7832 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7838 | 1 | — | 0120-giac-3.js |
| sureZeros | 7843 | 5 | — | 0120-giac-3.js |
| farFrom | 7849 | 8 | — | 0120-giac-3.js |
| halfUlp | 7858 | 1 | — | 0120-giac-3.js |
| keptValue | 7866 | 8 | — | 0120-giac-3.js |
| applyUnc | 7876 | 1 | — | 0120-giac-3.js |
| settlePM | 7881 | 1 | — | 0120-giac-3.js |
| settleUnc | 7886 | 23 | — | 0120-giac-3.js |
| pmRight | 7926 | 1 | — | 0120-giac-3.js |
| lossKind | 7927 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7942 | 1 | — | 0120-giac-3.js |
| lossFound | 7946 | 18 | — | 0120-giac-3.js |
| settleLoss | 7966 | 35 | — | 0120-giac-3.js |
| lossPreview | 8003 | 6 | — | 0120-giac-3.js |
| decParts | 8011 | 1 | — | 0120-giac-3.js |
| sigDigits | 8013 | 1 | — | 0120-giac-3.js |
| roundSig | 8015 | 1 | — | 0120-giac-3.js |
| decAgree | 8017 | 1 | — | 0120-giac-3.js |
| curPrecision | 8019 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8023 | 1 | — | 0120-giac-3.js |
| ansBack | 8039 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8057 | 1 | — | 0120-giac-3.js |
| bigGet | 8063 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8066 | 1 | — | 0120-giac-3.js |
| bigTried | 8067 | 1 | — | 0120-giac-3.js |
| hpGet | 8068 | 1 | — | 0120-giac-3.js |
| selUnc | 8072 | 5 | — | 0120-giac-3.js |
| lineUsable | 8078 | 1 | — | 0120-giac-3.js |
| refApprox | 8080 | 7 | — | 0120-giac-3.js |
| refineRefs | 8091 | 36 | — | 0120-giac-3.js |
| askExact | 8133 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8141 | 10 | — | 0120-giac-3.js |
| knowSure | 8153 | 26 | — | 0120-giac-3.js |
| sureRefs | 8180 | 6 | — | 0120-giac-3.js |
| lineAgain | 8191 | 1 | — | 0120-giac-3.js |
| ungrouped | 8192 | 1 | — | 0120-giac-3.js |
| bigExact | 8193 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8234 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8246 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8252 | 4 | — | 0120-giac-3.js |
| insertResult | 8257 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8295 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8304 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8306 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8312 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8313 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8321 | 1 | — | 0120-giac-3.js |
| renderHistory | 8329 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8368 | 4 | — | 0120-giac-3.js |
| drawOlder | 8372 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8387 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8391 | 12 | — | 0120-giac-3.js |
| historyItem | 8404 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8467 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8493 | 16 | — | 0120-giac-3.js |
| oneItems | 8516 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8517 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8518 | 11 | — | 0120-giac-3.js |
| oneLines | 8529 | 14 | — | 0120-giac-3.js |
| edgeFade | 8545 | 6 | — | 0120-giac-3.js |
| fadeSel | 8555 | 1 | — | 0120-giac-3.js |
| fadesIn | 8556 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8569 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8581 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8612 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8664 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8665 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8673 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8708 | 1 | — | 0120-giac-3.js |
| historyMenu | 8709 | 93 | — | 0120-giac-3.js |
| functionOfX | 8805 | 8 | — | 0120-giac-3.js |
| outerParens | 8814 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8833 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8892 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8902 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8912 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8925 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8929 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8941 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8943 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8956 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8959 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8979 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8985 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8986 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8993 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9023 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9024 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9028 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9046 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9164 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9211 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9402 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9464 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9499 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9520 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10634 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10648 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10651 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10657 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10658 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10675 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10679 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10680 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10692 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10702 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10764 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10804 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10936 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10978 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10985 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10986 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10998 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10999 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11000 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11001 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11007 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11033 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11044 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11058 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11124 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11166 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11175 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11184 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11193 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11203 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11219 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11228 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11244 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11249 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11261 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11262 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11264 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11267 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11273 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11286 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11287 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11289 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11296 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11314 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11325 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11330 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11344 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11360 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11367 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11375 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11376 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11425 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11427 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11471 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11489 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11497 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11518 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11519 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11532 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11548 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11582 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11596 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11603 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11604 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11616 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11621 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11781 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11791 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11809 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11818 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11839 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11845 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11866 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11872 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11882 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11897 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11929 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11934 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11973 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12003 | 4 | — | 0150-a-line-of-the.js |
| layers | 12007 | 17 | — | 0150-a-line-of-the.js |
| panel | 12026 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12071 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12146 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12154 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12175 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12180 | 14 | — | 0160-examples.js |
| runStarter | 12194 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12204 | 1 | — | 0160-examples.js |
| useExample | 12346 | 5 | — | 0160-examples.js |
| openExamples | 12351 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12385 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12425 | 7 | — | 0170-catalogs.js |
| catName | 12469 | 1 | — | 0170-catalogs.js |
| openCatalog | 12588 | 68 | — | 0170-catalogs.js |
| localName | 12661 | 6 | — | 0170-catalogs.js |
| catalogRow | 12667 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12708 | 11 | — | 0170-catalogs.js |
| useItem | 12719 | 5 | — | 0170-catalogs.js |
| unitText | 12761 | 5 | — | 0170-catalogs.js |
| loadSugData | 12766 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12773 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12801 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12817 | 15 | — | 0170-catalogs.js |
| unitsIn | 12834 | 14 | — | 0170-catalogs.js |
| unitNote | 12848 | 1 | — | 0170-catalogs.js |
| conversionChips | 12883 | 13 | — | 0170-catalogs.js |
| nameChips | 12898 | 40 | — | 0170-catalogs.js |
| unitCategory | 12939 | 4 | — | 0170-catalogs.js |
| showSuggest | 12943 | 11 | — | 0170-catalogs.js |
| applySuggest | 12955 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12976 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13018 | 62 | — | 0170-catalogs.js |
| argContext | 13086 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13104 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13141 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13169 | 1 | — | 0180-plot.js |
| topParts | 13171 | 12 | — | 0180-plot.js |
| topEquals | 13184 | 9 | — | 0180-plot.js |
| polarText | 13194 | 1 | — | 0180-plot.js |
| lineItems | 13196 | 28 | — | 0180-plot.js |
| equal2dKey | 13228 | 1 | — | 0180-plot.js |
| equal2dFor | 13229 | 9 | — | 0180-plot.js |
| plotItems | 13238 | 7 | — | 0180-plot.js |
| itemDefines | 13248 | 1 | — | 0180-plot.js |
| boxKind | 13263 | 1 | — | 0180-plot.js |
| tRange | 13265 | 1 | — | 0180-plot.js |
| sampleCurve | 13267 | 27 | — | 0180-plot.js |
| marchCells | 13296 | 48 | — | 0180-plot.js |
| gridAxis | 13344 | 1 | — | 0180-plot.js |
| computeImplicit | 13346 | 50 | — | 0180-plot.js |
| implicitWindow | 13397 | 8 | — | 0180-plot.js |
| shownExpr | 13408 | 1 | — | 0180-plot.js |
| setItems | 13409 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13449 | 1 | — | 0190-sliders.js |
| sliderLetters | 13451 | 10 | — | 0190-sliders.js |
| withSliders | 13462 | 4 | — | 0190-sliders.js |
| sliderOf | 13469 | 9 | — | 0190-sliders.js |
| sliderSet | 13478 | 5 | — | 0190-sliders.js |
| sliderValues | 13483 | 5 | — | 0190-sliders.js |
| sliderShown | 13488 | 1 | — | 0190-sliders.js |
| sliderBox | 13491 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13619 | 22 | — | 0190-sliders.js |
| sliderGif | 13643 | 39 | — | 0190-sliders.js |
| frameWithBand | 13683 | 12 | — | 0190-sliders.js |
| closedCurve | 13697 | 6 | — | 0190-sliders.js |
| selfCrossings | 13709 | 35 | — | 0190-sliders.js |
| crossesItself | 13744 | 38 | — | 0190-sliders.js |
| overlapShare | 13785 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13821 | 1 | — | 0190-sliders.js |
| curveValue | 13822 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13838 | 23 | — | 0190-sliders.js |
| computeCurves | 13861 | 12 | — | 0190-sliders.js |
| curvesBox | 13874 | 8 | — | 0190-sliders.js |
| drawCurves | 13882 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13902 | 10 | — | 0190-sliders.js |
| openPlot | 13912 | 211 | — | 0190-sliders.js |
| openPlotWith | 14131 | 30 | — | 0190-sliders.js |
| askEngine | 14166 | 4 | — | 0190-sliders.js |
| askNumber | 14175 | 4 | — | 0190-sliders.js |
| askText | 14181 | 1 | — | 0190-sliders.js |
| withoutC | 14185 | 8 | — | 0190-sliders.js |
| applyPending | 14194 | 45 | — | 0190-sliders.js |
| compute | 14239 | 98 | — | 0190-sliders.js |
| autoView | 14337 | 50 | — | 0190-sliders.js |
| ctlRoom | 14388 | 4 | — | 0190-sliders.js |
| withoutRoom | 14393 | 5 | — | 0190-sliders.js |
| gifRoom | 14399 | 5 | — | 0190-sliders.js |
| niceStep | 14404 | 6 | — | 0190-sliders.js |
| fmt | 14411 | 7 | — | 0190-sliders.js |
| gridValues | 14420 | 8 | — | 0190-sliders.js |
| viewOk | 14429 | 4 | — | 0190-sliders.js |
| draw | 14433 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14544 | 27 | — | 0190-sliders.js |
| shortValue | 14573 | 10 | — | 0190-sliders.js |
| zoom | 14583 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14614 | 134 | — | 0190-sliders.js |
| showPoint | 14748 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14774 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14822 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14823 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14828 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14844 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14848 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14849 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14864 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14893 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14903 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14924 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14976 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14980 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14987 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14998 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15009 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15019 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15045 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15061 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15082 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15089 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15096 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15115 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15135 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15148 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15175 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15177 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15182 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15203 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15205 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15225 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15248 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15254 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15261 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15280 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15311 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15323 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15336 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15338 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15343 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15349 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15350 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15352 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15353 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15360 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15371 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15399 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15467 | 62 | — | 0230-area.js |
| syncAreaBox | 15530 | 8 | — | 0230-area.js |
| setAreaOpen | 15540 | 11 | — | 0230-area.js |
| revToggled | 15553 | 11 | — | 0230-area.js |
| revFailed | 15572 | 6 | — | 0230-area.js |
| revLit | 15578 | 1 | — | 0230-area.js |
| revTo3d | 15579 | 25 | — | 0230-area.js |
| revHint | 15606 | 13 | — | 0230-area.js |
| revReady | 15621 | 7 | — | 0230-area.js |
| buildShapes | 15632 | 27 | — | 0230-area.js |
| buildShapes2d | 15659 | 1 | — | 0230-area.js |
| drawShape2d | 15662 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15674 | 23 | — | 0230-area.js |
| areaG | 15697 | 1 | — | 0230-area.js |
| areaTyped | 15701 | 1 | — | 0230-area.js |
| areaPairChanged | 15702 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15774 | 16 | — | 0230-area.js |
| findCrossings | 15794 | 35 | — | 0230-area.js |
| crossingsOver | 15832 | 12 | — | 0230-area.js |
| niceNumber | 15846 | 14 | — | 0230-area.js |
| short | 15860 | 1 | — | 0230-area.js |
| splitRoots | 15862 | 8 | — | 0230-area.js |
| computeArea | 15873 | 11 | — | 0230-area.js |
| areaNotDrawn | 15885 | 10 | — | 0230-area.js |
| areaKey | 15896 | 4 | — | 0230-area.js |
| showAreaMode | 15900 | 7 | — | 0230-area.js |
| setAreaMode | 15907 | 11 | — | 0230-area.js |
| revealArea | 15919 | 9 | — | 0230-area.js |
| computeAreaOnly | 15929 | 75 | — | 0230-area.js |
| seriesY | 16006 | 11 | — | 0230-area.js |
| drawArea | 16017 | 88 | — | 0230-area.js |
| fmtK | 16106 | 5 | — | 0230-area.js |
| revState | 16112 | 4 | — | 0230-area.js |
| revUndoable | 16116 | 12 | — | 0230-area.js |
| revRestore | 16128 | 7 | — | 0230-area.js |
| revOpen | 16136 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16155 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16156 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16158 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16163 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16175 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16178 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16193 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16227 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16234 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16242 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16263 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16273 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16277 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16332 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16334 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16472 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16499 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16582 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16728 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16760 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16773 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16789 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16790 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16792 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16804 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16817 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16824 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16828 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16839 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17045 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17062 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17227 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17245 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17248 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17272 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17292 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17299 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17324 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17337 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17403 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17516 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17551 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17564 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17594 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17616 | 1 | — | 0260-volume.js |
| shapeTo3d | 17618 | 7 | — | 0260-volume.js |
| buildVolume3d | 17625 | 143 | — | 0260-volume.js |
| volumeAuto | 17770 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17782 | 6 | — | 0260-volume.js |
| drawSphere | 17790 | 26 | — | 0260-volume.js |
| clearVolume | 17817 | 8 | — | 0260-volume.js |
| setVolumeShade | 17827 | 15 | — | 0260-volume.js |
| solidNow | 17850 | 7 | — | 0260-volume.js |
| showSolidValues | 17857 | 17 | — | 0260-volume.js |
| solidRefresh | 17875 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17880 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17887 | 30 | — | 0260-volume.js |
| volumeSetup | 17918 | 10 | — | 0260-volume.js |
| realRegion | 17938 | 10 | — | 0260-volume.js |
| findRealRegion | 17948 | 58 | — | 0260-volume.js |
| signChanges | 18007 | 9 | — | 0260-volume.js |
| polar | 18016 | 1 | — | 0260-volume.js |
| regionExpr | 18019 | 6 | — | 0260-volume.js |
| regionNumeric | 18027 | 10 | — | 0260-volume.js |
| regionDigits | 18038 | 1 | — | 0260-volume.js |
| regionExact | 18044 | 1 | — | 0260-volume.js |
| regionIntegral | 18047 | 9 | — | 0260-volume.js |
| aboutValue | 18057 | 1 | — | 0260-volume.js |
| computeVolume | 18060 | 32 | — | 0260-volume.js |
| encOffer | 18095 | 9 | — | 0260-volume.js |
| computeSurface | 18106 | 64 | — | 0260-volume.js |
| encD | 18193 | 1 | — | 0260-volume.js |
| encGrid | 18195 | 5 | — | 0260-volume.js |
| encParts | 18201 | 22 | — | 0260-volume.js |
| encEdge | 18225 | 14 | — | 0260-volume.js |
| nearSimples | 18240 | 12 | — | 0260-volume.js |
| nearSimple | 18252 | 1 | — | 0260-volume.js |
| shiftSq | 18254 | 1 | — | 0260-volume.js |
| encValues | 18256 | 1 | — | 0260-volume.js |
| encRound | 18258 | 39 | — | 0260-volume.js |
| encRect | 18299 | 33 | — | 0260-volume.js |
| encSum | 18334 | 28 | — | 0260-volume.js |
| encNumeric | 18364 | 6 | — | 0260-volume.js |
| encText | 18371 | 12 | — | 0260-volume.js |
| encExpr | 18385 | 13 | — | 0260-volume.js |
| encIntegral | 18400 | 20 | — | 0260-volume.js |
| encRegion | 18423 | 34 | — | 0260-volume.js |
| computeEnclosed | 18458 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18548 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18549 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18562 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18574 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18595 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18597 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18697 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18770 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18787 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18787 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18789 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18796 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18811 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18819 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18825 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18859 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18869 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18881 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18965 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18971 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18980 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19059 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19061 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19070 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19095 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19126 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19192 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19212 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19225 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19236 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19237 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19243 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19301 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19302 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19302 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19303 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19304 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19305 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19306 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19343 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19357 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19358 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19364 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19388 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19397 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19432 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19439 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19442 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19449 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19467 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19471 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19497 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19504 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19509 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19510 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19697 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19710 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19760 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19768 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19784 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19818 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19836 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19837 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19844 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19850 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19862 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19867 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19882 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19901 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19922 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19972 | 10 | — | 0290-3d-plot-1.js |
| labText | 19983 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19986 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19987 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19998 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20013 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20018 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20037 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20052 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20081 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20083 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20085 | 1 | — | 0290-3d-plot-1.js |
| digits | 20087 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20097 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20101 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20108 | 29 | — | 0290-3d-plot-1.js |
| digText | 20138 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20147 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20149 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20151 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20155 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20167 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20247 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20256 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20272 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20279 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20452 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20479 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20508 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20529 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20541 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20554 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20567 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20625 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20628 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20657 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20735 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20766 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20807 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20852 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20859 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20865 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20874 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20879 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20885 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20886 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20887 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20891 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20892 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20893 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20901 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20953 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20977 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21034 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21064 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21097 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21121 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21128 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21187 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21194 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21405 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21424 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21467 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21470 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21471 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21473 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21477 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21483 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21598 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21647 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21667 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21802 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21815 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21872 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21993 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22158 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22201 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22402 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22423 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22425 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22436 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22455 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22486 | 1 | — | 0310-3d-plot-3.js |
| pp | 22488 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22491 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22498 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22508 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22515 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22553 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22593 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22601 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22608 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22638 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22640 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22647 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22664 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22678 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22753 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22868 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22938 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22967 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23020 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23045 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23104 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23116 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23368 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23372 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24159 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24172 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24193 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24224 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24444 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24445 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24447 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24456 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24457 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24459 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24462 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24463 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24469 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24480 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24481 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24494 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24527 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24541 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24561 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24584 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24608 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24629 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24644 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24664 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24690 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24701 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24725 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24738 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24764 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25301 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25307 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25309 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25328 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25386 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25390 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25396 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25404 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25416 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25622 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25625 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25628 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25629 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25630 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25656 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25663 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25675 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25684 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25704 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25727 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25733 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25737 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25756 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25794 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25838 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25872 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25874 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25875 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25881 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25883 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25895 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25908 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25920 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25931 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25950 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25963 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25985 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25992 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26004 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26009 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26054 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26082 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26097 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26134 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26202 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26422 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26447 | 14 | — | 0380-user-definitions.js |
| noteNames | 26462 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26481 | 8 | — | 0380-user-definitions.js |
| noArgument | 26490 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26491 | 27 | — | 0380-user-definitions.js |
| renameDef | 26522 | 9 | — | 0380-user-definitions.js |
| defsNow | 26532 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26538 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26554 | 1 | — | 0380-user-definitions.js |
| openDefs | 26555 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26701 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26709 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26728 | 9 | — | 0390-exchange-rates.js |
| openRates | 26737 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26771 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26781 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26782 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26791 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26802 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26812 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26856 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26877 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26889 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26902 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26915 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26916 | 28 | — | 0400-history-search-selection.js |
| selKey | 26949 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26950 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26974 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26999 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27007 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27036 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27044 | 12 | — | 0400-history-search-selection.js |
| selMore | 27056 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27129 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27134 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27146 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27147 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27163 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27172 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27198 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27224 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27238 | 7 | — | 0410-memory-keys.js |
| showMemory | 27245 | 10 | — | 0410-memory-keys.js |
| memOp | 27261 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27279 | 3 | — | 0410-memory-keys.js |
| memAdd | 27284 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27352 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27366 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27371 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27388 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27398 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27404 | 5 | — | 0420-what-is-new.js |
| closeNews | 27411 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27412 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27468 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27491 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27492 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27495 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27506 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27508 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27537 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27547 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27552 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27561 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27611 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27613 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27629 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27638 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27647 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27665 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27687 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27705 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27714 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27731 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27734 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27740 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27749 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27759 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27770 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27794 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27815 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27816 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27830 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27836 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27842 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27857 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27961 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27968 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27996 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28002 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28011 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28018 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28025 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28027 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28033 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28038 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28043 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28044 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28045 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28054 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28059 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28070 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28077 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28101 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28104 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28121 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28152 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28159 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28162 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28165 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28169 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28180 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28199 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28418 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28436 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28438 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28446 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28449 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28458 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28465 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28472 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28500 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28501 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28505 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28517 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28531 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28593 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28626 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28714 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28727 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28760 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28824 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28826 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28864 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28873 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28880 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28890 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28893 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28895 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28913 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28917 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28976 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28986 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28996 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29094 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29168 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29217 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29291 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29331 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29337 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29395 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29402 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29404 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29424 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29425 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29426 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29428 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29431 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29432 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29478 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29493 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29497 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29503 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29509 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29555 | 1 | — | 0450-conversion.js |
| fuelFrom | 29556 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29559 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29578 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29580 | 5 | — | 0460-statistics-1.js |
| statNum | 29586 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29601 | 5 | — | 0460-statistics-1.js |
| statVal | 29610 | 4 | — | 0460-statistics-1.js |
| statPlain | 29622 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29633 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29645 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29657 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29670 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29677 | 4 | — | 0460-statistics-1.js |
| statMedian | 29687 | 1 | — | 0460-statistics-1.js |
| statSum | 29691 | 5 | — | 0460-statistics-1.js |
| statOne | 29697 | 17 | — | 0460-statistics-1.js |
| allSame | 29717 | 1 | — | 0460-statistics-1.js |
| statLine | 29720 | 17 | — | 0460-statistics-1.js |
| statR2 | 29739 | 10 | — | 0460-statistics-1.js |
| statModels | 29750 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29867 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29880 | 21 | — | 0460-statistics-1.js |
| slipKey | 29929 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29931 | 155 | — | 0460-statistics-1.js |
| importDecode | 30101 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30118 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30139 | 7 | — | 0460-statistics-1.js |
| importParse | 30147 | 33 | — | 0460-statistics-1.js |
| importFailText | 30180 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30191 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30206 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30281 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30305 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30311 | 2 | — | 0460-statistics-1.js |
| noteWord | 30315 | 1 | — | 0460-statistics-1.js |
| noteUses | 30317 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30331 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31005 | 9 | — | 0460-statistics-1.js |
| DISTS | 31015 | 7 | — | 0460-statistics-1.js |
| distCheck | 31024 | 7 | — | 0460-statistics-1.js |
| distPdf | 31032 | 14 | — | 0460-statistics-1.js |
| distMoments | 31067 | 7 | — | 0470-statistics-2.js |
| distRange | 31074 | 8 | — | 0470-statistics-2.js |
| distExpr | 31088 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31105 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31148 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31176 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31192 | 8 | — | 0470-statistics-2.js |
| tickNum | 31200 | 1 | — | 0470-statistics-2.js |
| binStep | 31204 | 10 | — | 0470-statistics-2.js |
| statPoly | 31215 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31236 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31238 | 1 | — | 0470-statistics-2.js |
| statsNow | 31244 | 1 | — | 0470-statistics-2.js |
| statsWith | 31251 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31263 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31286 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31300 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32042 | 5 | — | 0470-statistics-2.js |
| convertPane | 32049 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32056 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32480 | 1 | — | 0480-tools-1.js |
| toolMatches | 32481 | 6 | — | 0480-tools-1.js |
| toolTexts | 32492 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32505 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32514 | 4 | — | 0480-tools-1.js |
| toolMoment | 32523 | 1 | — | 0480-tools-1.js |
| toolCopy | 32524 | 1 | — | 0480-tools-1.js |
| toolKeep | 32525 | 1 | — | 0480-tools-1.js |
| toolMemo | 32527 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32528 | 1 | — | 0480-tools-1.js |
| itApi | 32529 | 8 | — | 0480-tools-1.js |
| loadCAD | 32538 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32544 | 4 | — | 0480-tools-1.js |
| cadApi | 32548 | 12 | — | 0480-tools-1.js |
| openCAD | 32560 | 4 | — | 0480-tools-1.js |
| pickCad | 32566 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32591 | 8 | — | 0480-tools-1.js |
| cadArrived | 32599 | 26 | — | 0480-tools-1.js |
| loadAR | 32626 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32629 | 4 | — | 0480-tools-1.js |
| arApi | 32635 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32642 | 3 | — | 0480-tools-1.js |
| loadTech | 32648 | 4 | — | 0480-tools-1.js |
| jsonOf | 32652 | 1 | — | 0480-tools-1.js |
| techApi | 32653 | 23 | — | 0480-tools-1.js |
| openTech | 32676 | 3 | — | 0480-tools-1.js |
| openToolLine | 32680 | 1 | — | 0480-tools-1.js |
| itKindOf | 32685 | 15 | — | 0480-tools-1.js |
| itWork | 32700 | 4 | — | 0480-tools-1.js |
| itPreview | 32705 | 8 | — | 0480-tools-1.js |
| itCommit | 32714 | 11 | — | 0480-tools-1.js |
| updateItBand | 32728 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32744 | 3 | — | 0480-tools-1.js |
| useTool | 32747 | 11 | — | 0480-tools-1.js |
| toolRow | 32758 | 5 | — | 0480-tools-1.js |
| openTools | 32763 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32829 | 2 | — | 0480-tools-1.js |
| PV | 32832 | 23 | — | 0480-tools-1.js |
| PHYS | 32857 | 144 | — | 0480-tools-1.js |
| sigDigits | 33002 | 8 | — | 0480-tools-1.js |
| sigRound | 33012 | 13 | — | 0480-tools-1.js |
| unitShow | 33026 | 1 | — | 0480-tools-1.js |
| supNum | 33027 | 1 | — | 0480-tools-1.js |
| unitDim | 33030 | 8 | — | 0480-tools-1.js |
| closedExpr | 33041 | 1 | — | 0480-tools-1.js |
| physValue | 33042 | 16 | — | 0480-tools-1.js |
| physParse | 33059 | 6 | — | 0480-tools-1.js |
| physSolve | 33066 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33108 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33303 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33304 | 1 | — | 0480-tools-1.js |
| prRng | 33307 | 5 | — | 0480-tools-1.js |
| prGcd | 33312 | 1 | — | 0480-tools-1.js |
| prQ | 33313 | 1 | — | 0480-tools-1.js |
| prQtext | 33314 | 1 | — | 0480-tools-1.js |
| prPoly | 33317 | 9 | — | 0480-tools-1.js |
| prMake | 33327 | 75 | — | 0480-tools-1.js |
| prSteps | 33403 | 1 | — | 0480-tools-1.js |
| prAsk | 33404 | 6 | — | 0480-tools-1.js |
| prAnswer | 33411 | 8 | — | 0480-tools-1.js |
| prParts | 33420 | 7 | — | 0480-tools-1.js |
| prJudge | 33428 | 23 | — | 0480-tools-1.js |
| prHint | 33452 | 11 | — | 0480-tools-1.js |
| prRedo | 33463 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33464 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33465 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33469 | 2 | — | 0480-tools-1.js |
| prIsIT | 33471 | 1 | — | 0480-tools-1.js |
| prSub | 33472 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33473 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33474 | 76 | — | 0480-tools-1.js |
| prAskIT | 33550 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33576 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33588 | 18 | — | 0480-tools-1.js |
| prHintIT | 33607 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33635 | 32 | — | 0480-tools-1.js |
| itGoName | 33783 | 6 | — | 0490-tools-2.js |
| itGo | 33789 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33794 | 23 | — | 0490-tools-2.js |
| openITIndex | 33817 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33831 | 13 | — | 0490-tools-2.js |
| prPrint | 33844 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33854 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33964 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34048 | 1 | — | 0490-tools-2.js |
| cardOf | 34057 | 1 | — | 0490-tools-2.js |
| levelName | 34058 | 1 | — | 0490-tools-2.js |
| openLearn | 34059 | 30 | — | 0490-tools-2.js |
| cardGraph | 34090 | 37 | — | 0490-tools-2.js |
| cardExample | 34131 | 18 | — | 0490-tools-2.js |
| cardSection | 34149 | 1 | — | 0490-tools-2.js |
| symLearned | 34166 | 1 | — | 0490-tools-2.js |
| symDictInto | 34167 | 25 | — | 0490-tools-2.js |
| symExample | 34196 | 7 | — | 0490-tools-2.js |
| symSlider | 34204 | 28 | — | 0490-tools-2.js |
| openSymCard | 34233 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34260 | 33 | — | 0490-tools-2.js |
| openCard | 34294 | 34 | — | 0490-tools-2.js |
| autoArgs | 34329 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34339 | 27 | — | 0490-tools-2.js |
| keyWhere | 34370 | 8 | — | 0490-tools-2.js |
| howShown | 34378 | 1 | — | 0490-tools-2.js |
| howGo | 34379 | 1 | — | 0490-tools-2.js |
| howRow | 34380 | 9 | — | 0490-tools-2.js |
| cardForLine | 34390 | 24 | — | 0490-tools-2.js |
| cardKeys | 34415 | 1 | — | 0490-tools-2.js |
| cardHow | 34420 | 7 | — | 0490-tools-2.js |
| lsE | 34428 | 1 | — | 0490-tools-2.js |
| lsS | 34429 | 1 | — | 0490-tools-2.js |
| ownText | 34431 | 1 | — | 0490-tools-2.js |
| lessonFill | 34442 | 10 | — | 0490-tools-2.js |
| prHow | 34454 | 1 | — | 0490-tools-2.js |
| unitSheet | 34457 | 10 | — | 0490-tools-2.js |
| newestLine | 34470 | 1 | — | 0490-tools-2.js |
| openToolId | 34471 | 1 | — | 0490-tools-2.js |
| open3dTry | 34472 | 7 | — | 0490-tools-2.js |
| needLine | 34479 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34480 | 36 | — | 0490-tools-2.js |
| openAppCard | 34516 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34535 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34540 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34548 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34560 | 8 | — | 0500-lists.js |
| openLists | 34568 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34578 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34645 | 2 | — | 0510-result-actions.js |
| copyActs | 34647 | 1 | — | 0510-result-actions.js |
| valueSheet | 34648 | 6 | — | 0510-result-actions.js |
| resultSheet | 34662 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34675 | 7 | — | 0510-result-actions.js |
| keepResult | 34689 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34863 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35071 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35113 | 1 | — | 0520-settings.js |
| updateChips | 35114 | 12 | — | 0520-settings.js |
| fitBar | 35134 | 6 | — | 0520-settings.js |
| fitEntry | 35159 | 24 | — | 0520-settings.js |
| fieldInSight | 35185 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35195 | 10 | — | 0520-settings.js |
| precisionOther | 35206 | 6 | — | 0520-settings.js |
| cycle | 35212 | 7 | — | 0520-settings.js |
| quickNow | 35223 | 1 | — | 0520-settings.js |
| quickSheet | 35224 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35246 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35268 | 5 | — | 0530-about.js |
| shareApp | 35274 | 6 | — | 0530-about.js |
| sendFeedback | 35282 | 9 | — | 0530-about.js |
| openAbout | 35291 | 51 | — | 0530-about.js |
| loadLicenses | 35343 | 10 | — | 0530-about.js |
| openLicenses | 35353 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35382 | 1 | — | 0540-pro.js |
| proPrompt | 35388 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35425 | 5 | — | 0540-pro.js |
| openTerms | 35433 | 1 | — | 0540-pro.js |
| cautionLine | 35439 | 4 | — | 0540-pro.js |
| joinSentences | 35444 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35449 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35461 | 1 | — | 0540-pro.js |
| PRO_LINE | 35463 | 24 | — | 0540-pro.js |
| PRO_INFO | 35488 | 32 | — | 0540-pro.js |
| proFeatures | 35524 | 7 | — | 0540-pro.js |
| proIco | 35554 | 6 | — | 0540-pro.js |
| freeFeatures | 35561 | 6 | — | 0540-pro.js |
| openPro | 35567 | 7 | — | 0540-pro.js |
| proStrip | 35578 | 18 | — | 0540-pro.js |
| fillPro | 35596 | 78 | — | 0540-pro.js |
| buyPro | 35674 | 4 | — | 0540-pro.js |
| restorePro | 35678 | 5 | — | 0540-pro.js |
| proChanged | 35684 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35700 | 30 | — | 0550-export.js |
| plainNumber | 35735 | 4 | — | 0550-export.js |
| clearHistImport | 35747 | 4 | histImport | 0550-export.js |
| importHistory | 35751 | 6 | histImport | 0550-export.js |
| csvContext | 35772 | 6 | — | 0550-export.js |
| readContext | 35778 | 13 | — | 0550-export.js |
| mapSnapshot | 35791 | 1 | — | 0550-export.js |
| fitFormOk | 35796 | 1 | — | 0550-export.js |
| histArith | 35797 | 1 | — | 0550-export.js |
| histValueOk | 35798 | 1 | — | 0550-export.js |
| saysExact | 35801 | 1 | — | 0550-export.js |
| keptValueOk | 35802 | 1 | — | 0550-export.js |
| histDec | 35810 | 1 | — | 0550-export.js |
| histKindCell | 35818 | 1 | — | 0550-export.js |
| histValueCell | 35826 | 1 | — | 0550-export.js |
| histSolFits | 35829 | 9 | — | 0550-export.js |
| histValueFits | 35841 | 21 | — | 0550-export.js |
| histToolFromFile | 35866 | 15 | — | 0550-export.js |
| exprForm | 35885 | 1 | — | 0550-export.js |
| histKeyExpr | 35886 | 1 | — | 0550-export.js |
| histFromComma | 35888 | 7 | — | 0550-export.js |
| histFromFile | 35899 | 6 | — | 0550-export.js |
| histExprFromFile | 35908 | 4 | — | 0550-export.js |
| histMinute | 35914 | 1 | — | 0550-export.js |
| histFileSame | 35927 | 23 | — | 0550-export.js |
| histAnswerKey | 35953 | 6 | — | 0550-export.js |
| histSameLine | 35962 | 2 | — | 0550-export.js |
| renumberRead | 35968 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35983 | 6 | — | 0550-export.js |
| parseHistoryFile | 35990 | 94 | — | 0550-export.js |
| histCsvKey | 36109 | 1 | — | 0550-export.js |
| readHistoryFile | 36118 | 85 | histPinned | 0550-export.js |
| historyFileText | 36207 | 1 | — | 0550-export.js |
| exportHistory | 36210 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36241 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36246 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36254 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36264 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36270 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36279 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36297 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36327 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36350 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36357 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36393 | 7 | — | 0570-back-pause.js |
| resetKeys | 36404 | 5 | — | 0570-back-pause.js |
| resetSheet | 36409 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36434 | 12 | — | 0570-back-pause.js |
| undoReady | 36448 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36452 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36454 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36457 | 7 | — | 0570-back-pause.js |
| resetAll | 36464 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36494 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36503 | 23 | — | 0570-back-pause.js |
| defsOf | 36526 | 1 | — | 0570-back-pause.js |
| namesGone | 36528 | 10 | — | 0570-back-pause.js |
| putBackLater | 36541 | 7 | — | 0570-back-pause.js |
| lostSheet | 36550 | 10 | — | 0570-back-pause.js |
| resetUndo | 36560 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36621 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36630 | 4 | — | 0570-back-pause.js |
| plainObj | 36634 | 1 | — | 0570-back-pause.js |
| keptInner | 36636 | 1 | — | 0570-back-pause.js |
| nameOk | 36638 | 1 | — | 0570-back-pause.js |
| textOk | 36639 | 1 | — | 0570-back-pause.js |
| defVarOk | 36640 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36641 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36644 | 2 | — | 0570-back-pause.js |
| backupValue | 36647 | 57 | — | 0570-back-pause.js |
| backupCheck | 36707 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36756 | 4 | — | 0570-back-pause.js |
| utf8Size | 36781 | 10 | — | 0570-back-pause.js |
| megabytes | 36791 | 1 | — | 0570-back-pause.js |
| groupedInt | 36792 | 1 | — | 0570-back-pause.js |
| backupOver | 36794 | 35 | — | 0570-back-pause.js |
| backupData | 36830 | 24 | — | 0570-back-pause.js |
| backupExport | 36854 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36891 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36905 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36923 | 13 | — | 0570-back-pause.js |
| backupArrived | 36937 | 7 | — | 0570-back-pause.js |
| backupSheet | 36945 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36975 | 1 | — | 0570-back-pause.js |
| defineEach | 36977 | 13 | — | 0570-back-pause.js |
| backupApply | 36990 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37041 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37042 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37075 | 3 | — | 0580-boot.js |
| activeSkin | 37078 | 1 | — | 0580-boot.js |
| skinFace | 37080 | 6 | — | 0580-boot.js |
| openSettingAt | 37087 | 8 | — | 0580-boot.js |
| openThemes | 37096 | 5 | — | 0580-boot.js |
| closeSkinTip | 37106 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37107 | 21 | skinTip | 0580-boot.js |
| tellBars | 37131 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37141 | 7 | — | 0580-boot.js |
| addKeyHint | 37149 | 4 | — | 0580-boot.js |
| syncKeyHints | 37153 | 6 | — | 0580-boot.js |
| fitKeyHints | 37161 | 13 | — | 0580-boot.js |
| applyTheme | 37175 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37206 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37230 | 19 | — | 0580-boot.js |
| chooseLanguage | 37252 | 5 | — | 0580-boot.js |
| langAutoLabel | 37258 | 5 | — | 0580-boot.js |
| langAutoNote | 37263 | 1 | — | 0580-boot.js |
| setLanguage | 37264 | 25 | — | 0580-boot.js |
| boot | 37313 | 29 | — | 0580-boot.js |
| startupMark | 37347 | 8 | — | 0580-boot.js |
| startEngine | 37355 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
