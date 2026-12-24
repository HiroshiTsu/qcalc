# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,461、ページの関数の一番上の関数 1,672、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23434 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31362 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30393 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24826 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5398 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23178 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26264 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32118 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28261 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13974 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34926 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16901 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25478 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22263 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9245 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33170 | 187 | tools | 0480-tools-1.js |
| build3d | 19572 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21256 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20341 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17124 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22055 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11642 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29993 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26617 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32919 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16644 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17687 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4871 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16396 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14676 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11810 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28495 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10984 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26789 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8362 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26917 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30266 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12797 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37089 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5362 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5362 | 3 | 2 | commit, commitWork |
| skinTip | 37154 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5362 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12195 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12797 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35793 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3490 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27699 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35306 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3490 | 2 | 1 | exprChanged |
| busyTimer | 5362 | 2 | 1 | commitWork |
| flashTimer | 5685 | 2 | 1 | flashRecorded |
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
| mlChanged | 2976 | 11 | — | 0080-elements-1.js |
| mlText | 2987 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2988 | 2 | — | 0080-elements-1.js |
| mlWords | 2991 | 5 | — | 0080-elements-1.js |
| mlInsert | 2997 | 10 | — | 0080-elements-1.js |
| mlAction | 3008 | 8 | — | 0080-elements-1.js |
| action | 3016 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3351 | 1 | — | 0086-key-modes.js |
| kmParen | 3353 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3359 | 5 | — | 0086-key-modes.js |
| kmBuild | 3364 | 12 | — | 0086-key-modes.js |
| kmTitle | 3376 | 1 | — | 0086-key-modes.js |
| kmChoose | 3377 | 5 | — | 0086-key-modes.js |
| kmSet | 3382 | 4 | — | 0086-key-modes.js |
| kmSync | 3387 | 22 | — | 0086-key-modes.js |
| kmLeave | 3410 | 1 | — | 0086-key-modes.js |
| focusExpr | 3411 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3424 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3443 | 9 | — | 0090-elements-2.js |
| givenExpr | 3459 | 21 | — | 0090-elements-2.js |
| normalizeField | 3480 | 7 | — | 0090-elements-2.js |
| noteField | 3497 | 9 | — | 0090-elements-2.js |
| stepField | 3506 | 13 | — | 0090-elements-2.js |
| syncTyping | 3521 | 1 | — | 0090-elements-2.js |
| exprChanged | 3522 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3543 | 1 | — | 0090-elements-2.js |
| asRead | 3544 | 1 | — | 0090-elements-2.js |
| treeProblem | 3546 | 17 | — | 0090-elements-2.js |
| isOpen | 3564 | 1 | — | 0090-elements-2.js |
| updateMathView | 3568 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3598 | 9 | — | 0090-elements-2.js |
| mathMarks | 3610 | 9 | — | 0090-elements-2.js |
| naturalSource | 3623 | 8 | — | 0090-elements-2.js |
| revealAt | 3631 | 10 | — | 0090-elements-2.js |
| revealIn | 3642 | 5 | — | 0090-elements-2.js |
| inputNotes | 3679 | 75 | — | 0090-elements-2.js |
| withNotes | 3756 | 10 | — | 0090-elements-2.js |
| previewFor | 3768 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3793 | 9 | — | 0090-elements-2.js |
| previewRefs | 3805 | 9 | — | 0090-elements-2.js |
| runPreview | 3814 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3851 | 16 | — | 0090-elements-2.js |
| shownText | 3868 | 6 | — | 0090-elements-2.js |
| displayResult | 3874 | 6 | — | 0090-elements-2.js |
| copyResultText | 3882 | 5 | — | 0090-elements-2.js |
| latexOf | 3890 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3924 | 20 | — | 0090-elements-2.js |
| ungroupText | 3946 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3952 | 4 | — | 0090-elements-2.js |
| resultText | 3956 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3967 | 40 | — | 0090-elements-2.js |
| supText | 4020 | 1 | — | 0090-elements-2.js |
| topApprox | 4022 | 13 | — | 0090-elements-2.js |
| resultLines | 4036 | 7 | — | 0090-elements-2.js |
| hasUnits | 4044 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4050 | 7 | — | 0090-elements-2.js |
| numberNodes | 4060 | 41 | — | 0090-elements-2.js |
| plainInto | 4102 | 14 | — | 0090-elements-2.js |
| groupText | 4122 | 14 | — | 0090-elements-2.js |
| mathWords | 4140 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4204 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4235 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4272 | 7 | — | 0090-elements-2.js |
| showResult | 4279 | 20 | — | 0090-elements-2.js |
| showReply | 4299 | 1 | — | 0090-elements-2.js |
| fitLines | 4302 | 33 | — | 0090-elements-2.js |
| isMathWord | 4338 | 1 | — | 0090-elements-2.js |
| mathResult | 4341 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4552 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4553 | 6 | — | 0090-elements-2.js |
| argNames | 4623 | 7 | — | 0090-elements-2.js |
| kindText | 4630 | 7 | — | 0090-elements-2.js |
| localMessage | 4639 | 16 | — | 0090-elements-2.js |
| sayable | 4663 | 1 | — | 0090-elements-2.js |
| POLE | 4664 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4665 | 1 | — | 0090-elements-2.js |
| typedCall | 4667 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4671 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4682 | 1 | — | 0100-giac-1.js |
| casKind | 4686 | 4 | — | 0100-giac-1.js |
| lateReply | 4690 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4692 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4703 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4704 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4714 | 7 | — | 0100-giac-1.js |
| casHint | 4722 | 13 | — | 0100-giac-1.js |
| casLoad | 4738 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4742 | 9 | — | 0100-giac-1.js |
| casFailText | 4753 | 1 | — | 0100-giac-1.js |
| casPlain | 4760 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4761 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4766 | 6 | — | 0100-giac-1.js |
| casChecks | 4775 | 1 | — | 0100-giac-1.js |
| casSame | 4776 | 1 | — | 0100-giac-1.js |
| casClose | 4776 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4777 | 1 | — | 0100-giac-1.js |
| casCheck | 4777 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4784 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4814 | 21 | — | 0100-giac-1.js |
| casAngled | 4840 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4846 | 12 | — | 0100-giac-1.js |
| casSigned | 4861 | 9 | — | 0100-giac-1.js |
| casTry | 4871 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5017 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5040 | 64 | — | 0100-giac-1.js |
| whyNone | 5105 | 6 | — | 0100-giac-1.js |
| topArgs | 5112 | 10 | — | 0100-giac-1.js |
| orderNote | 5124 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5127 | 1 | — | 0100-giac-1.js |
| engineForm | 5128 | 1 | — | 0100-giac-1.js |
| exactAgain | 5139 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5150 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5188 | 15 | — | 0100-giac-1.js |
| quantityName | 5203 | 1 | — | 0100-giac-1.js |
| dimText | 5205 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5217 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5222 | 25 | — | 0100-giac-1.js |
| showPreview | 5255 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5267 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5268 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5269 | 36 | — | 0100-giac-1.js |
| inchHint | 5308 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5319 | 1 | — | 0100-giac-1.js |
| symbolNote | 5322 | 21 | — | 0100-giac-1.js |
| inchNote | 5343 | 11 | — | 0100-giac-1.js |
| cutMessage | 5355 | 6 | — | 0100-giac-1.js |
| commit | 5379 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5395 | 3 | — | 0100-giac-1.js |
| commitWork | 5398 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5679 | 1 | — | 0100-giac-1.js |
| keptStale | 5680 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5682 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5686 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5695 | 12 | — | 0100-giac-1.js |
| keepLine | 5707 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5748 | 20 | — | 0100-giac-1.js |
| releaseKept | 5770 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5802 | 1 | — | 0100-giac-1.js |
| keptCut | 5809 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5860 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5885 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5895 | 16 | — | 0100-giac-1.js |
| definitionMade | 5911 | 24 | — | 0100-giac-1.js |
| setInput | 5935 | 12 | — | 0100-giac-1.js |
| hasAns | 5953 | 1 | — | 0110-giac-2.js |
| ansResolved | 5954 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5975 | 7 | — | 0110-giac-2.js |
| announce | 6007 | 7 | — | 0110-giac-2.js |
| formBoxes | 6040 | 1 | — | 0110-giac-2.js |
| cfRow | 6042 | 1 | — | 0110-giac-2.js |
| cfCol | 6043 | 1 | — | 0110-giac-2.js |
| cfOp | 6044 | 1 | — | 0110-giac-2.js |
| cfBig | 6045 | 1 | — | 0110-giac-2.js |
| cfT | 6046 | 1 | — | 0110-giac-2.js |
| cfLbl | 6047 | 1 | — | 0110-giac-2.js |
| textWidth | 6147 | 1 | — | 0110-giac-2.js |
| cfTeX | 6149 | 1 | — | 0110-giac-2.js |
| renderTeX | 6150 | 4 | — | 0110-giac-2.js |
| scanBox | 6158 | 11 | — | 0110-giac-2.js |
| boxText | 6170 | 5 | — | 0110-giac-2.js |
| asUnknown | 6178 | 5 | — | 0110-giac-2.js |
| formUnknown | 6186 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6188 | 9 | — | 0110-giac-2.js |
| formVar | 6198 | 5 | — | 0110-giac-2.js |
| formValue | 6203 | 10 | — | 0110-giac-2.js |
| eqNames | 6214 | 4 | — | 0110-giac-2.js |
| countEq | 6218 | 1 | — | 0110-giac-2.js |
| formProblems | 6220 | 36 | — | 0110-giac-2.js |
| formMissing | 6257 | 9 | — | 0110-giac-2.js |
| openForm | 6267 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6390 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6452 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6476 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6526 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6530 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6565 | 7 | — | 0110-giac-2.js |
| showCellPos | 6572 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6577 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6606 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6616 | 1 | — | 0110-giac-2.js |
| buildEquations | 6617 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6651 | 2 | — | 0110-giac-2.js |
| removeEquation | 6653 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6664 | 6 | — | 0110-giac-2.js |
| eqSide | 6671 | 5 | — | 0110-giac-2.js |
| solveExpr | 6676 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6690 | 4 | — | 0110-giac-2.js |
| closeForm | 6694 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6706 | 4 | — | 0110-giac-2.js |
| focusBox | 6713 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6722 | 11 | — | 0110-giac-2.js |
| formEnter | 6736 | 17 | — | 0110-giac-2.js |
| formChanged | 6753 | 68 | — | 0110-giac-2.js |
| revealResult | 6825 | 14 | — | 0110-giac-2.js |
| formInsert | 6840 | 17 | — | 0110-giac-2.js |
| formCalculate | 6857 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6890 | 8 | — | 0110-giac-2.js |
| formRestore | 6898 | 8 | — | 0110-giac-2.js |
| formRemember | 6907 | 19 | — | 0110-giac-2.js |
| keepDraft | 6929 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6934 | 5 | — | 0110-giac-2.js |
| formStep | 6940 | 14 | — | 0110-giac-2.js |
| formClear | 6954 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6965 | 23 | — | 0110-giac-2.js |
| matrixCells | 6989 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6999 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7012 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7029 | 11 | — | 0110-giac-2.js |
| pasteValue | 7042 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7050 | 10 | — | 0110-giac-2.js |
| pastedValues | 7061 | 12 | — | 0110-giac-2.js |
| pasteText | 7075 | 6 | — | 0110-giac-2.js |
| clipApi | 7084 | 1 | — | 0110-giac-2.js |
| clipShow | 7087 | 4 | — | 0110-giac-2.js |
| clipLook | 7091 | 8 | — | 0110-giac-2.js |
| clipPaste | 7099 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7112 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7179 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7188 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7217 | 27 | — | 0110-giac-2.js |
| parseBlock | 7244 | 17 | — | 0110-giac-2.js |
| formPaste | 7261 | 42 | — | 0110-giac-2.js |
| splitTop | 7305 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7316 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7359 | 9 | — | 0110-giac-2.js |
| hasX | 7374 | 1 | — | 0110-giac-2.js |
| r6 | 7375 | 1 | — | 0110-giac-2.js |
| eqVars | 7376 | 4 | — | 0110-giac-2.js |
| formGraphable | 7380 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7400 | 12 | — | 0110-giac-2.js |
| around | 7412 | 1 | — | 0110-giac-2.js |
| pairText | 7413 | 1 | — | 0110-giac-2.js |
| formGraph | 7414 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7498 | 11 | — | 0120-giac-3.js |
| plotSystem | 7510 | 15 | — | 0120-giac-3.js |
| matrixRows | 7536 | 15 | — | 0120-giac-3.js |
| graphRoute | 7551 | 39 | — | 0120-giac-3.js |
| graphOf | 7590 | 23 | — | 0120-giac-3.js |
| graphLabel | 7614 | 2 | — | 0120-giac-3.js |
| plottable | 7621 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7630 | 1 | — | 0120-giac-3.js |
| beforeClose | 7632 | 4 | — | 0120-giac-3.js |
| selectBox | 7638 | 17 | — | 0120-giac-3.js |
| firstPart | 7657 | 1 | — | 0120-giac-3.js |
| referenceParts | 7671 | 1 | — | 0120-giac-3.js |
| referenceText | 7672 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7673 | 1 | — | 0120-giac-3.js |
| lineRefs | 7675 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7676 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7703 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7724 | 22 | — | 0120-giac-3.js |
| putAns | 7750 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7761 | 1 | — | 0120-giac-3.js |
| isOwnName | 7772 | 1 | — | 0120-giac-3.js |
| ansApart | 7773 | 1 | — | 0120-giac-3.js |
| ansFixed | 7774 | 12 | — | 0120-giac-3.js |
| ansNot | 7786 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7800 | 1 | — | 0120-giac-3.js |
| hasConstant | 7831 | 4 | — | 0120-giac-3.js |
| rowValue | 7836 | 9 | — | 0120-giac-3.js |
| insertText | 7848 | 1 | — | 0120-giac-3.js |
| wrapValue | 7849 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7852 | 7 | — | 0120-giac-3.js |
| roundHowText | 7860 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7866 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7872 | 1 | — | 0120-giac-3.js |
| sureZeros | 7877 | 5 | — | 0120-giac-3.js |
| farFrom | 7883 | 8 | — | 0120-giac-3.js |
| halfUlp | 7892 | 1 | — | 0120-giac-3.js |
| keptValue | 7900 | 8 | — | 0120-giac-3.js |
| applyUnc | 7910 | 1 | — | 0120-giac-3.js |
| settlePM | 7915 | 1 | — | 0120-giac-3.js |
| settleUnc | 7920 | 23 | — | 0120-giac-3.js |
| pmRight | 7960 | 1 | — | 0120-giac-3.js |
| lossKind | 7961 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7976 | 1 | — | 0120-giac-3.js |
| lossFound | 7980 | 18 | — | 0120-giac-3.js |
| settleLoss | 8000 | 35 | — | 0120-giac-3.js |
| lossPreview | 8037 | 6 | — | 0120-giac-3.js |
| decParts | 8045 | 1 | — | 0120-giac-3.js |
| sigDigits | 8047 | 1 | — | 0120-giac-3.js |
| roundSig | 8049 | 1 | — | 0120-giac-3.js |
| decAgree | 8051 | 1 | — | 0120-giac-3.js |
| curPrecision | 8053 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8057 | 1 | — | 0120-giac-3.js |
| ansBack | 8073 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8091 | 1 | — | 0120-giac-3.js |
| bigGet | 8097 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8100 | 1 | — | 0120-giac-3.js |
| bigTried | 8101 | 1 | — | 0120-giac-3.js |
| hpGet | 8102 | 1 | — | 0120-giac-3.js |
| selUnc | 8106 | 5 | — | 0120-giac-3.js |
| lineUsable | 8112 | 1 | — | 0120-giac-3.js |
| refApprox | 8114 | 7 | — | 0120-giac-3.js |
| refineRefs | 8125 | 36 | — | 0120-giac-3.js |
| askExact | 8167 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8175 | 10 | — | 0120-giac-3.js |
| knowSure | 8187 | 26 | — | 0120-giac-3.js |
| sureRefs | 8214 | 6 | — | 0120-giac-3.js |
| lineAgain | 8225 | 1 | — | 0120-giac-3.js |
| ungrouped | 8226 | 1 | — | 0120-giac-3.js |
| bigExact | 8227 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8268 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8280 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8286 | 4 | — | 0120-giac-3.js |
| insertResult | 8291 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8329 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8338 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8340 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8346 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8347 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8355 | 1 | — | 0120-giac-3.js |
| renderHistory | 8363 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8402 | 4 | — | 0120-giac-3.js |
| drawOlder | 8406 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8421 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8425 | 12 | — | 0120-giac-3.js |
| historyItem | 8438 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8501 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8527 | 16 | — | 0120-giac-3.js |
| oneItems | 8550 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8551 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8552 | 11 | — | 0120-giac-3.js |
| oneLines | 8563 | 14 | — | 0120-giac-3.js |
| edgeFade | 8579 | 6 | — | 0120-giac-3.js |
| fadeSel | 8589 | 1 | — | 0120-giac-3.js |
| fadesIn | 8590 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8603 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8615 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8646 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8698 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8699 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8707 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8742 | 1 | — | 0120-giac-3.js |
| historyMenu | 8743 | 93 | — | 0120-giac-3.js |
| functionOfX | 8839 | 8 | — | 0120-giac-3.js |
| outerParens | 8848 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8867 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8926 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8936 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8946 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8959 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8963 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8975 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8977 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8990 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8993 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9013 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9019 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9020 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9027 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9057 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9058 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9062 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9080 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9198 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9245 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9436 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9498 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9533 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9554 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10668 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10682 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10685 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10691 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10692 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10709 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10713 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10714 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10726 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10736 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10798 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10838 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10968 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11010 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11017 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11018 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11030 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11031 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11032 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11033 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11039 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11065 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11076 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11090 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11156 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11198 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11207 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11216 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11225 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11235 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11249 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11265 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11270 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11282 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11283 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11285 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11288 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11294 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11307 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11308 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11310 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11317 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11335 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11346 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11351 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11365 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11381 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11388 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11396 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11397 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11446 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11448 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11492 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11510 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11518 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11539 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11540 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11553 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11569 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11603 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11617 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11624 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11625 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11637 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11642 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11802 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11812 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11830 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11839 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11860 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11866 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11887 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11893 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11903 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11918 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11950 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11955 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11994 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12024 | 4 | — | 0150-a-line-of-the.js |
| layers | 12028 | 17 | — | 0150-a-line-of-the.js |
| panel | 12047 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12092 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12167 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12175 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12196 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12201 | 14 | — | 0160-examples.js |
| runStarter | 12215 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12225 | 1 | — | 0160-examples.js |
| useExample | 12367 | 5 | — | 0160-examples.js |
| openExamples | 12372 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12406 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12446 | 7 | — | 0170-catalogs.js |
| catName | 12490 | 1 | — | 0170-catalogs.js |
| openCatalog | 12643 | 73 | — | 0170-catalogs.js |
| localName | 12721 | 8 | — | 0170-catalogs.js |
| catalogRow | 12729 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12770 | 11 | — | 0170-catalogs.js |
| useItem | 12781 | 5 | — | 0170-catalogs.js |
| unitText | 12823 | 5 | — | 0170-catalogs.js |
| loadSugData | 12828 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12835 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12863 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12879 | 15 | — | 0170-catalogs.js |
| unitsIn | 12896 | 14 | — | 0170-catalogs.js |
| unitNote | 12910 | 1 | — | 0170-catalogs.js |
| conversionChips | 12945 | 13 | — | 0170-catalogs.js |
| nameChips | 12960 | 40 | — | 0170-catalogs.js |
| unitCategory | 13001 | 4 | — | 0170-catalogs.js |
| showSuggest | 13005 | 11 | — | 0170-catalogs.js |
| applySuggest | 13017 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13038 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13080 | 62 | — | 0170-catalogs.js |
| argContext | 13148 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13166 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13203 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13231 | 1 | — | 0180-plot.js |
| topParts | 13233 | 12 | — | 0180-plot.js |
| topEquals | 13246 | 9 | — | 0180-plot.js |
| polarText | 13256 | 1 | — | 0180-plot.js |
| lineItems | 13258 | 28 | — | 0180-plot.js |
| equal2dKey | 13290 | 1 | — | 0180-plot.js |
| equal2dFor | 13291 | 9 | — | 0180-plot.js |
| plotItems | 13300 | 7 | — | 0180-plot.js |
| itemDefines | 13310 | 1 | — | 0180-plot.js |
| boxKind | 13325 | 1 | — | 0180-plot.js |
| tRange | 13327 | 1 | — | 0180-plot.js |
| sampleCurve | 13329 | 27 | — | 0180-plot.js |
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
| sliderLetters | 13513 | 10 | — | 0190-sliders.js |
| withSliders | 13524 | 4 | — | 0190-sliders.js |
| sliderOf | 13531 | 9 | — | 0190-sliders.js |
| sliderSet | 13540 | 5 | — | 0190-sliders.js |
| sliderValues | 13545 | 5 | — | 0190-sliders.js |
| sliderShown | 13550 | 1 | — | 0190-sliders.js |
| sliderBox | 13553 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13681 | 22 | — | 0190-sliders.js |
| sliderGif | 13705 | 39 | — | 0190-sliders.js |
| frameWithBand | 13745 | 12 | — | 0190-sliders.js |
| closedCurve | 13759 | 6 | — | 0190-sliders.js |
| selfCrossings | 13771 | 35 | — | 0190-sliders.js |
| crossesItself | 13806 | 38 | — | 0190-sliders.js |
| overlapShare | 13847 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13883 | 1 | — | 0190-sliders.js |
| curveValue | 13884 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13900 | 23 | — | 0190-sliders.js |
| computeCurves | 13923 | 12 | — | 0190-sliders.js |
| curvesBox | 13936 | 8 | — | 0190-sliders.js |
| drawCurves | 13944 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13964 | 10 | — | 0190-sliders.js |
| openPlot | 13974 | 211 | — | 0190-sliders.js |
| openPlotWith | 14193 | 30 | — | 0190-sliders.js |
| askEngine | 14228 | 4 | — | 0190-sliders.js |
| askNumber | 14237 | 4 | — | 0190-sliders.js |
| askText | 14243 | 1 | — | 0190-sliders.js |
| withoutC | 14247 | 8 | — | 0190-sliders.js |
| applyPending | 14256 | 45 | — | 0190-sliders.js |
| compute | 14301 | 98 | — | 0190-sliders.js |
| autoView | 14399 | 50 | — | 0190-sliders.js |
| ctlRoom | 14450 | 4 | — | 0190-sliders.js |
| withoutRoom | 14455 | 5 | — | 0190-sliders.js |
| gifRoom | 14461 | 5 | — | 0190-sliders.js |
| niceStep | 14466 | 6 | — | 0190-sliders.js |
| fmt | 14473 | 7 | — | 0190-sliders.js |
| gridValues | 14482 | 8 | — | 0190-sliders.js |
| viewOk | 14491 | 4 | — | 0190-sliders.js |
| draw | 14495 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14606 | 27 | — | 0190-sliders.js |
| shortValue | 14635 | 10 | — | 0190-sliders.js |
| zoom | 14645 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14676 | 134 | — | 0190-sliders.js |
| showPoint | 14810 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14836 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14884 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14885 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14890 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14906 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14910 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14911 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14926 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14955 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14965 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14986 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15049 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15060 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15071 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15081 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15107 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15123 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15144 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15158 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15177 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15197 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15210 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15239 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15244 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15267 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15287 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15310 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15316 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15323 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15342 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15373 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15385 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15398 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15400 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15405 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15411 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15412 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15414 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15415 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15422 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15433 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15461 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15529 | 62 | — | 0230-area.js |
| syncAreaBox | 15592 | 8 | — | 0230-area.js |
| setAreaOpen | 15602 | 11 | — | 0230-area.js |
| revToggled | 15615 | 11 | — | 0230-area.js |
| revFailed | 15634 | 6 | — | 0230-area.js |
| revLit | 15640 | 1 | — | 0230-area.js |
| revTo3d | 15641 | 25 | — | 0230-area.js |
| revHint | 15668 | 13 | — | 0230-area.js |
| revReady | 15683 | 7 | — | 0230-area.js |
| buildShapes | 15694 | 27 | — | 0230-area.js |
| buildShapes2d | 15721 | 1 | — | 0230-area.js |
| drawShape2d | 15724 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15736 | 23 | — | 0230-area.js |
| areaG | 15759 | 1 | — | 0230-area.js |
| areaTyped | 15763 | 1 | — | 0230-area.js |
| areaPairChanged | 15764 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15836 | 16 | — | 0230-area.js |
| findCrossings | 15856 | 35 | — | 0230-area.js |
| crossingsOver | 15894 | 12 | — | 0230-area.js |
| niceNumber | 15908 | 14 | — | 0230-area.js |
| short | 15922 | 1 | — | 0230-area.js |
| splitRoots | 15924 | 8 | — | 0230-area.js |
| computeArea | 15935 | 11 | — | 0230-area.js |
| areaNotDrawn | 15947 | 10 | — | 0230-area.js |
| areaKey | 15958 | 4 | — | 0230-area.js |
| showAreaMode | 15962 | 7 | — | 0230-area.js |
| setAreaMode | 15969 | 11 | — | 0230-area.js |
| revealArea | 15981 | 9 | — | 0230-area.js |
| computeAreaOnly | 15991 | 75 | — | 0230-area.js |
| seriesY | 16068 | 11 | — | 0230-area.js |
| drawArea | 16079 | 88 | — | 0230-area.js |
| fmtK | 16168 | 5 | — | 0230-area.js |
| revState | 16174 | 4 | — | 0230-area.js |
| revUndoable | 16178 | 12 | — | 0230-area.js |
| revRestore | 16190 | 7 | — | 0230-area.js |
| revOpen | 16198 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16217 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16218 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16220 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16225 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16237 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16240 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16255 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16289 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16296 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16304 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16325 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16335 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16339 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16394 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16396 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16534 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16561 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16644 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16790 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16822 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16835 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16851 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16852 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16854 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16866 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16879 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16886 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16890 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16901 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17107 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17124 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17289 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17307 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17310 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17334 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17354 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17361 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17386 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17399 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17465 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17578 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17613 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17626 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17656 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17678 | 1 | — | 0260-volume.js |
| shapeTo3d | 17680 | 7 | — | 0260-volume.js |
| buildVolume3d | 17687 | 143 | — | 0260-volume.js |
| volumeAuto | 17832 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17844 | 6 | — | 0260-volume.js |
| drawSphere | 17852 | 26 | — | 0260-volume.js |
| clearVolume | 17879 | 8 | — | 0260-volume.js |
| setVolumeShade | 17889 | 15 | — | 0260-volume.js |
| solidNow | 17912 | 7 | — | 0260-volume.js |
| showSolidValues | 17919 | 17 | — | 0260-volume.js |
| solidRefresh | 17937 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17942 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17949 | 30 | — | 0260-volume.js |
| volumeSetup | 17980 | 10 | — | 0260-volume.js |
| realRegion | 18000 | 10 | — | 0260-volume.js |
| findRealRegion | 18010 | 58 | — | 0260-volume.js |
| signChanges | 18069 | 9 | — | 0260-volume.js |
| polar | 18078 | 1 | — | 0260-volume.js |
| regionExpr | 18081 | 6 | — | 0260-volume.js |
| regionNumeric | 18089 | 10 | — | 0260-volume.js |
| regionDigits | 18100 | 1 | — | 0260-volume.js |
| regionExact | 18106 | 1 | — | 0260-volume.js |
| regionIntegral | 18109 | 9 | — | 0260-volume.js |
| aboutValue | 18119 | 1 | — | 0260-volume.js |
| computeVolume | 18122 | 32 | — | 0260-volume.js |
| encOffer | 18157 | 9 | — | 0260-volume.js |
| computeSurface | 18168 | 64 | — | 0260-volume.js |
| encD | 18255 | 1 | — | 0260-volume.js |
| encGrid | 18257 | 5 | — | 0260-volume.js |
| encParts | 18263 | 22 | — | 0260-volume.js |
| encEdge | 18287 | 14 | — | 0260-volume.js |
| nearSimples | 18302 | 12 | — | 0260-volume.js |
| nearSimple | 18314 | 1 | — | 0260-volume.js |
| shiftSq | 18316 | 1 | — | 0260-volume.js |
| encValues | 18318 | 1 | — | 0260-volume.js |
| encRound | 18320 | 39 | — | 0260-volume.js |
| encRect | 18361 | 33 | — | 0260-volume.js |
| encSum | 18396 | 28 | — | 0260-volume.js |
| encNumeric | 18426 | 6 | — | 0260-volume.js |
| encText | 18433 | 12 | — | 0260-volume.js |
| encExpr | 18447 | 13 | — | 0260-volume.js |
| encIntegral | 18462 | 20 | — | 0260-volume.js |
| encRegion | 18485 | 34 | — | 0260-volume.js |
| computeEnclosed | 18520 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18610 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18611 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18624 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18636 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18657 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18659 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18759 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18832 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18849 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18849 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18851 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18858 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18873 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18881 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18887 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18921 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18931 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18943 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19027 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19033 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19042 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19121 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19123 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19132 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19157 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19188 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19254 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19274 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19287 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19298 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19299 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19305 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19363 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19366 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19367 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19368 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19405 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19419 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19420 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19426 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19450 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19459 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19494 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19501 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19504 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19511 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19529 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19533 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19559 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19566 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19571 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19572 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19759 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19772 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19822 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19830 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19846 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19880 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19898 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19899 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19906 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19912 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19924 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19929 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19944 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19963 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19984 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20034 | 10 | — | 0290-3d-plot-1.js |
| labText | 20045 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20048 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20049 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20060 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20075 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20080 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20099 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20114 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20143 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20145 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20147 | 1 | — | 0290-3d-plot-1.js |
| digits | 20149 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20159 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20163 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20170 | 29 | — | 0290-3d-plot-1.js |
| digText | 20200 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20209 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20211 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20213 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20217 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20229 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20309 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20318 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20334 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20341 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20514 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20541 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20570 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20591 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20603 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20616 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20629 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20687 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20690 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20719 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20797 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20828 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20869 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20914 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20921 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20927 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20936 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20941 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20947 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20948 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20949 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20953 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20954 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20955 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20963 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21015 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21039 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21096 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21126 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21159 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21183 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21190 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21249 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21256 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21467 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21486 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21529 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21532 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21533 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21535 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21539 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21545 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21660 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21709 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21729 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21864 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21877 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21934 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22055 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22220 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22263 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22464 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22485 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22487 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22498 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22517 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22548 | 1 | — | 0310-3d-plot-3.js |
| pp | 22550 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22553 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22560 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22570 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22577 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22615 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22655 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22663 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22670 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22700 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22702 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22709 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22726 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22740 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22815 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22930 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23000 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23029 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23082 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23107 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23166 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23178 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23430 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23434 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24221 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24234 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24255 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24286 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24506 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24507 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24509 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24518 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24519 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24521 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24524 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24525 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24531 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24542 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24543 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24556 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24589 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24603 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24623 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24646 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24670 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24691 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24706 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24726 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24752 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24763 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24787 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24800 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24826 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25363 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25369 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25371 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25390 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25448 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25452 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25458 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25466 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25478 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25684 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25687 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25690 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25691 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25692 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25718 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25725 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25737 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25746 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25766 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25789 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25795 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25799 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25818 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25856 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25900 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25934 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25936 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25937 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25943 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25945 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25957 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25970 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25982 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25993 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26012 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26025 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26047 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26054 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26066 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26071 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26116 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26144 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26159 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26196 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26264 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26484 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26509 | 14 | — | 0380-user-definitions.js |
| noteNames | 26524 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26543 | 8 | — | 0380-user-definitions.js |
| noArgument | 26552 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26553 | 27 | — | 0380-user-definitions.js |
| renameDef | 26584 | 9 | — | 0380-user-definitions.js |
| defsNow | 26594 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26600 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26616 | 1 | — | 0380-user-definitions.js |
| openDefs | 26617 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26763 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26771 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26790 | 9 | — | 0390-exchange-rates.js |
| openRates | 26799 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26833 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26843 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26844 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26853 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26864 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26874 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26918 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26939 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26951 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26964 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26977 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26978 | 28 | — | 0400-history-search-selection.js |
| selKey | 27011 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27012 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27036 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27061 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27069 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27098 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27106 | 12 | — | 0400-history-search-selection.js |
| selMore | 27118 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27191 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27196 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27208 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27209 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27225 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27234 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27260 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27286 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27300 | 7 | — | 0410-memory-keys.js |
| showMemory | 27307 | 10 | — | 0410-memory-keys.js |
| memOp | 27323 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27341 | 3 | — | 0410-memory-keys.js |
| memAdd | 27346 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27414 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27428 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27433 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27450 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27460 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27466 | 5 | — | 0420-what-is-new.js |
| closeNews | 27473 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27474 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27530 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27553 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27554 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27557 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27568 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27570 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27599 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27609 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27614 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27623 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27673 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27675 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27691 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27700 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27709 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27727 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27749 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27767 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27776 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27793 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27796 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27802 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27811 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27821 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27832 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27856 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27877 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27878 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27892 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27898 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27904 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27919 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28023 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28030 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28058 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28064 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28073 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28080 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28087 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28089 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28095 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28100 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28105 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28106 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28107 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28116 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28121 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28132 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28139 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28163 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28166 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28183 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28214 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28221 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28224 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28227 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28231 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28242 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28261 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28480 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28498 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28500 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28508 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28511 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28520 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28527 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28534 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28562 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28563 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28567 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28579 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28593 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28655 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28688 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28776 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28789 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28822 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28886 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28888 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28926 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28933 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28935 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28936 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28938 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28938 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28942 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28951 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28955 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28957 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28970 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28974 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28975 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28979 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29038 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29048 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29058 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29156 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29230 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29279 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29353 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29393 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29399 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29457 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29464 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29466 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29486 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29487 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29488 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29490 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29493 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29494 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29540 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29555 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29559 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29565 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29571 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29617 | 1 | — | 0450-conversion.js |
| fuelFrom | 29618 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29621 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29640 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29642 | 5 | — | 0460-statistics-1.js |
| statNum | 29648 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29663 | 5 | — | 0460-statistics-1.js |
| statVal | 29672 | 4 | — | 0460-statistics-1.js |
| statPlain | 29684 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29695 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29707 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29719 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29732 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29739 | 4 | — | 0460-statistics-1.js |
| statMedian | 29749 | 1 | — | 0460-statistics-1.js |
| statSum | 29753 | 5 | — | 0460-statistics-1.js |
| statOne | 29759 | 17 | — | 0460-statistics-1.js |
| allSame | 29779 | 1 | — | 0460-statistics-1.js |
| statLine | 29782 | 17 | — | 0460-statistics-1.js |
| statR2 | 29801 | 10 | — | 0460-statistics-1.js |
| statModels | 29812 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29929 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29942 | 21 | — | 0460-statistics-1.js |
| slipKey | 29991 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29993 | 155 | — | 0460-statistics-1.js |
| importDecode | 30163 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30180 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30201 | 7 | — | 0460-statistics-1.js |
| importParse | 30209 | 33 | — | 0460-statistics-1.js |
| importFailText | 30242 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30253 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30268 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30343 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30367 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30373 | 2 | — | 0460-statistics-1.js |
| noteWord | 30377 | 1 | — | 0460-statistics-1.js |
| noteUses | 30379 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30393 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31067 | 9 | — | 0460-statistics-1.js |
| DISTS | 31077 | 7 | — | 0460-statistics-1.js |
| distCheck | 31086 | 7 | — | 0460-statistics-1.js |
| distPdf | 31094 | 14 | — | 0460-statistics-1.js |
| distMoments | 31129 | 7 | — | 0470-statistics-2.js |
| distRange | 31136 | 8 | — | 0470-statistics-2.js |
| distExpr | 31150 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31167 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31210 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31238 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31254 | 8 | — | 0470-statistics-2.js |
| tickNum | 31262 | 1 | — | 0470-statistics-2.js |
| binStep | 31266 | 10 | — | 0470-statistics-2.js |
| statPoly | 31277 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31298 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31300 | 1 | — | 0470-statistics-2.js |
| statsNow | 31306 | 1 | — | 0470-statistics-2.js |
| statsWith | 31313 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31325 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31348 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31362 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32104 | 5 | — | 0470-statistics-2.js |
| convertPane | 32111 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32118 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32542 | 1 | — | 0480-tools-1.js |
| toolMatches | 32543 | 6 | — | 0480-tools-1.js |
| toolTexts | 32554 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32567 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32576 | 4 | — | 0480-tools-1.js |
| toolMoment | 32585 | 1 | — | 0480-tools-1.js |
| toolCopy | 32586 | 1 | — | 0480-tools-1.js |
| toolKeep | 32587 | 1 | — | 0480-tools-1.js |
| toolMemo | 32589 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32590 | 1 | — | 0480-tools-1.js |
| itApi | 32591 | 8 | — | 0480-tools-1.js |
| loadCAD | 32600 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32606 | 4 | — | 0480-tools-1.js |
| cadApi | 32610 | 12 | — | 0480-tools-1.js |
| openCAD | 32622 | 4 | — | 0480-tools-1.js |
| pickCad | 32628 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32653 | 8 | — | 0480-tools-1.js |
| cadArrived | 32661 | 26 | — | 0480-tools-1.js |
| loadAR | 32688 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32691 | 4 | — | 0480-tools-1.js |
| arApi | 32697 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32704 | 3 | — | 0480-tools-1.js |
| loadTech | 32710 | 4 | — | 0480-tools-1.js |
| jsonOf | 32714 | 1 | — | 0480-tools-1.js |
| techApi | 32715 | 23 | — | 0480-tools-1.js |
| openTech | 32738 | 3 | — | 0480-tools-1.js |
| openToolLine | 32742 | 1 | — | 0480-tools-1.js |
| itKindOf | 32747 | 15 | — | 0480-tools-1.js |
| itWork | 32762 | 4 | — | 0480-tools-1.js |
| itPreview | 32767 | 8 | — | 0480-tools-1.js |
| itCommit | 32776 | 11 | — | 0480-tools-1.js |
| updateItBand | 32790 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32806 | 3 | — | 0480-tools-1.js |
| useTool | 32809 | 11 | — | 0480-tools-1.js |
| toolRow | 32820 | 5 | — | 0480-tools-1.js |
| openTools | 32825 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32891 | 2 | — | 0480-tools-1.js |
| PV | 32894 | 23 | — | 0480-tools-1.js |
| PHYS | 32919 | 144 | — | 0480-tools-1.js |
| sigDigits | 33064 | 8 | — | 0480-tools-1.js |
| sigRound | 33074 | 13 | — | 0480-tools-1.js |
| unitShow | 33088 | 1 | — | 0480-tools-1.js |
| supNum | 33089 | 1 | — | 0480-tools-1.js |
| unitDim | 33092 | 8 | — | 0480-tools-1.js |
| closedExpr | 33103 | 1 | — | 0480-tools-1.js |
| physValue | 33104 | 16 | — | 0480-tools-1.js |
| physParse | 33121 | 6 | — | 0480-tools-1.js |
| physSolve | 33128 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33170 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33365 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33366 | 1 | — | 0480-tools-1.js |
| prRng | 33369 | 5 | — | 0480-tools-1.js |
| prGcd | 33374 | 1 | — | 0480-tools-1.js |
| prQ | 33375 | 1 | — | 0480-tools-1.js |
| prQtext | 33376 | 1 | — | 0480-tools-1.js |
| prPoly | 33379 | 9 | — | 0480-tools-1.js |
| prMake | 33389 | 75 | — | 0480-tools-1.js |
| prSteps | 33465 | 1 | — | 0480-tools-1.js |
| prAsk | 33466 | 6 | — | 0480-tools-1.js |
| prAnswer | 33473 | 8 | — | 0480-tools-1.js |
| prParts | 33482 | 7 | — | 0480-tools-1.js |
| prJudge | 33490 | 23 | — | 0480-tools-1.js |
| prHint | 33514 | 11 | — | 0480-tools-1.js |
| prRedo | 33525 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33526 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33527 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33531 | 2 | — | 0480-tools-1.js |
| prIsIT | 33533 | 1 | — | 0480-tools-1.js |
| prSub | 33534 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33535 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33536 | 76 | — | 0480-tools-1.js |
| prAskIT | 33612 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33638 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33650 | 18 | — | 0480-tools-1.js |
| prHintIT | 33669 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33697 | 32 | — | 0480-tools-1.js |
| itGoName | 33845 | 6 | — | 0490-tools-2.js |
| itGo | 33851 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33856 | 23 | — | 0490-tools-2.js |
| openITIndex | 33879 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33893 | 13 | — | 0490-tools-2.js |
| prPrint | 33906 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33916 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34026 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34110 | 1 | — | 0490-tools-2.js |
| cardOf | 34119 | 1 | — | 0490-tools-2.js |
| levelName | 34120 | 1 | — | 0490-tools-2.js |
| openLearn | 34121 | 30 | — | 0490-tools-2.js |
| cardGraph | 34152 | 37 | — | 0490-tools-2.js |
| cardExample | 34193 | 18 | — | 0490-tools-2.js |
| cardSection | 34211 | 1 | — | 0490-tools-2.js |
| symLearned | 34228 | 1 | — | 0490-tools-2.js |
| symDictInto | 34229 | 26 | — | 0490-tools-2.js |
| symExample | 34259 | 7 | — | 0490-tools-2.js |
| symSlider | 34267 | 28 | — | 0490-tools-2.js |
| openSymCard | 34296 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34323 | 33 | — | 0490-tools-2.js |
| openCard | 34357 | 34 | — | 0490-tools-2.js |
| autoArgs | 34392 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34402 | 27 | — | 0490-tools-2.js |
| keyWhere | 34433 | 8 | — | 0490-tools-2.js |
| howShown | 34441 | 1 | — | 0490-tools-2.js |
| howGo | 34442 | 1 | — | 0490-tools-2.js |
| howRow | 34443 | 9 | — | 0490-tools-2.js |
| cardForLine | 34453 | 24 | — | 0490-tools-2.js |
| cardKeys | 34478 | 1 | — | 0490-tools-2.js |
| cardHow | 34483 | 7 | — | 0490-tools-2.js |
| lsE | 34491 | 1 | — | 0490-tools-2.js |
| lsS | 34492 | 1 | — | 0490-tools-2.js |
| ownText | 34494 | 1 | — | 0490-tools-2.js |
| lessonFill | 34505 | 10 | — | 0490-tools-2.js |
| prHow | 34517 | 1 | — | 0490-tools-2.js |
| unitSheet | 34520 | 10 | — | 0490-tools-2.js |
| newestLine | 34533 | 1 | — | 0490-tools-2.js |
| openToolId | 34534 | 1 | — | 0490-tools-2.js |
| open3dTry | 34535 | 7 | — | 0490-tools-2.js |
| needLine | 34542 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34543 | 36 | — | 0490-tools-2.js |
| openAppCard | 34579 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34598 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34603 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34611 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34623 | 8 | — | 0500-lists.js |
| openLists | 34631 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34641 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34708 | 2 | — | 0510-result-actions.js |
| copyActs | 34710 | 1 | — | 0510-result-actions.js |
| valueSheet | 34711 | 6 | — | 0510-result-actions.js |
| resultSheet | 34725 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34738 | 7 | — | 0510-result-actions.js |
| keepResult | 34752 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34926 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35134 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35176 | 1 | — | 0520-settings.js |
| updateChips | 35177 | 12 | — | 0520-settings.js |
| fitBar | 35197 | 6 | — | 0520-settings.js |
| fitEntry | 35217 | 15 | — | 0520-settings.js |
| fieldInSight | 35233 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35243 | 10 | — | 0520-settings.js |
| precisionOther | 35254 | 6 | — | 0520-settings.js |
| cycle | 35260 | 7 | — | 0520-settings.js |
| quickNow | 35271 | 1 | — | 0520-settings.js |
| quickSheet | 35272 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35294 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35316 | 5 | — | 0530-about.js |
| shareApp | 35322 | 6 | — | 0530-about.js |
| sendFeedback | 35330 | 9 | — | 0530-about.js |
| openAbout | 35339 | 51 | — | 0530-about.js |
| loadLicenses | 35391 | 10 | — | 0530-about.js |
| openLicenses | 35401 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35431 | 1 | — | 0540-pro.js |
| proPrompt | 35437 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35474 | 5 | — | 0540-pro.js |
| openTerms | 35482 | 1 | — | 0540-pro.js |
| cautionLine | 35488 | 4 | — | 0540-pro.js |
| joinSentences | 35493 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35498 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35510 | 1 | — | 0540-pro.js |
| PRO_LINE | 35512 | 24 | — | 0540-pro.js |
| PRO_INFO | 35537 | 32 | — | 0540-pro.js |
| proFeatures | 35573 | 7 | — | 0540-pro.js |
| proIco | 35603 | 6 | — | 0540-pro.js |
| freeFeatures | 35610 | 6 | — | 0540-pro.js |
| openPro | 35616 | 7 | — | 0540-pro.js |
| proStrip | 35627 | 18 | — | 0540-pro.js |
| fillPro | 35645 | 78 | — | 0540-pro.js |
| buyPro | 35723 | 4 | — | 0540-pro.js |
| restorePro | 35727 | 5 | — | 0540-pro.js |
| proChanged | 35733 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35749 | 30 | — | 0550-export.js |
| plainNumber | 35784 | 4 | — | 0550-export.js |
| clearHistImport | 35796 | 4 | histImport | 0550-export.js |
| importHistory | 35800 | 6 | histImport | 0550-export.js |
| csvContext | 35821 | 6 | — | 0550-export.js |
| readContext | 35827 | 13 | — | 0550-export.js |
| mapSnapshot | 35840 | 1 | — | 0550-export.js |
| fitFormOk | 35845 | 1 | — | 0550-export.js |
| histArith | 35846 | 1 | — | 0550-export.js |
| histValueOk | 35847 | 1 | — | 0550-export.js |
| saysExact | 35850 | 1 | — | 0550-export.js |
| keptValueOk | 35851 | 1 | — | 0550-export.js |
| histDec | 35859 | 1 | — | 0550-export.js |
| histKindCell | 35867 | 1 | — | 0550-export.js |
| histValueCell | 35875 | 1 | — | 0550-export.js |
| histSolFits | 35878 | 9 | — | 0550-export.js |
| histValueFits | 35890 | 21 | — | 0550-export.js |
| histToolFromFile | 35915 | 15 | — | 0550-export.js |
| exprForm | 35934 | 1 | — | 0550-export.js |
| histKeyExpr | 35935 | 1 | — | 0550-export.js |
| histFromComma | 35937 | 7 | — | 0550-export.js |
| histFromFile | 35948 | 6 | — | 0550-export.js |
| histExprFromFile | 35957 | 4 | — | 0550-export.js |
| histMinute | 35963 | 1 | — | 0550-export.js |
| histFileSame | 35976 | 23 | — | 0550-export.js |
| histAnswerKey | 36002 | 6 | — | 0550-export.js |
| histSameLine | 36011 | 2 | — | 0550-export.js |
| renumberRead | 36017 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36032 | 6 | — | 0550-export.js |
| parseHistoryFile | 36039 | 94 | — | 0550-export.js |
| histCsvKey | 36158 | 1 | — | 0550-export.js |
| readHistoryFile | 36167 | 85 | histPinned | 0550-export.js |
| historyFileText | 36256 | 1 | — | 0550-export.js |
| exportHistory | 36259 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36290 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36295 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36303 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36313 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36319 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36328 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36346 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36376 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36399 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36406 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36442 | 7 | — | 0570-back-pause.js |
| resetKeys | 36453 | 5 | — | 0570-back-pause.js |
| resetSheet | 36458 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36483 | 12 | — | 0570-back-pause.js |
| undoReady | 36497 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36501 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36503 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36506 | 7 | — | 0570-back-pause.js |
| resetAll | 36513 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36543 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36552 | 23 | — | 0570-back-pause.js |
| defsOf | 36575 | 1 | — | 0570-back-pause.js |
| namesGone | 36577 | 10 | — | 0570-back-pause.js |
| putBackLater | 36590 | 7 | — | 0570-back-pause.js |
| lostSheet | 36599 | 10 | — | 0570-back-pause.js |
| resetUndo | 36609 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36670 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36679 | 4 | — | 0570-back-pause.js |
| plainObj | 36683 | 1 | — | 0570-back-pause.js |
| keptInner | 36685 | 1 | — | 0570-back-pause.js |
| nameOk | 36687 | 1 | — | 0570-back-pause.js |
| textOk | 36688 | 1 | — | 0570-back-pause.js |
| defVarOk | 36689 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36690 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36693 | 2 | — | 0570-back-pause.js |
| backupValue | 36696 | 57 | — | 0570-back-pause.js |
| backupCheck | 36756 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36805 | 4 | — | 0570-back-pause.js |
| utf8Size | 36830 | 10 | — | 0570-back-pause.js |
| megabytes | 36840 | 1 | — | 0570-back-pause.js |
| groupedInt | 36841 | 1 | — | 0570-back-pause.js |
| backupOver | 36843 | 35 | — | 0570-back-pause.js |
| backupData | 36879 | 24 | — | 0570-back-pause.js |
| backupExport | 36903 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36940 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36954 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36972 | 13 | — | 0570-back-pause.js |
| backupArrived | 36986 | 7 | — | 0570-back-pause.js |
| backupSheet | 36994 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37024 | 1 | — | 0570-back-pause.js |
| defineEach | 37026 | 13 | — | 0570-back-pause.js |
| backupApply | 37039 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37090 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37091 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37124 | 3 | — | 0580-boot.js |
| activeSkin | 37127 | 1 | — | 0580-boot.js |
| skinFace | 37129 | 6 | — | 0580-boot.js |
| openSettingAt | 37136 | 8 | — | 0580-boot.js |
| openThemes | 37145 | 5 | — | 0580-boot.js |
| closeSkinTip | 37155 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37156 | 21 | skinTip | 0580-boot.js |
| tellBars | 37180 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37190 | 7 | — | 0580-boot.js |
| addKeyHint | 37198 | 4 | — | 0580-boot.js |
| syncKeyHints | 37202 | 6 | — | 0580-boot.js |
| fitKeyHints | 37210 | 13 | — | 0580-boot.js |
| applyTheme | 37224 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37255 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37279 | 19 | — | 0580-boot.js |
| chooseLanguage | 37301 | 5 | — | 0580-boot.js |
| langAutoLabel | 37307 | 5 | — | 0580-boot.js |
| langAutoNote | 37312 | 1 | — | 0580-boot.js |
| setLanguage | 37313 | 25 | — | 0580-boot.js |
| boot | 37362 | 29 | — | 0580-boot.js |
| startupMark | 37396 | 8 | — | 0580-boot.js |
| startEngine | 37404 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
