# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,496、ページの関数の一番上の関数 1,684、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23358 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31388 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30419 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24774 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5358 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23102 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32144 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26215 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28238 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13898 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34960 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16825 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25429 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22187 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9205 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33202 | 189 | tools | 0480-tools-1.js |
| build3d | 19496 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21180 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20265 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17048 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21979 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11602 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30019 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26568 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32951 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16568 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17611 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4831 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16320 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14600 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11770 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28472 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10944 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26740 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8322 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26879 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30292 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12721 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37123 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5322 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5322 | 3 | 2 | commit, commitWork |
| skinTip | 37188 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5322 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12155 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12721 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35827 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27664 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35340 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3490 | 2 | 1 | exprChanged |
| busyTimer | 5322 | 2 | 1 | commitWork |
| flashTimer | 5645 | 2 | 1 | flashRecorded |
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
| kindText | 4591 | 7 | — | 0090-elements-2.js |
| localMessage | 4600 | 15 | — | 0090-elements-2.js |
| sayable | 4623 | 1 | — | 0090-elements-2.js |
| POLE | 4624 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4625 | 1 | — | 0090-elements-2.js |
| typedCall | 4627 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4631 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4642 | 1 | — | 0100-giac-1.js |
| casKind | 4646 | 4 | — | 0100-giac-1.js |
| lateReply | 4650 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4652 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4663 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4664 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4674 | 7 | — | 0100-giac-1.js |
| casHint | 4682 | 13 | — | 0100-giac-1.js |
| casLoad | 4698 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4702 | 9 | — | 0100-giac-1.js |
| casFailText | 4713 | 1 | — | 0100-giac-1.js |
| casPlain | 4720 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4721 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4726 | 6 | — | 0100-giac-1.js |
| casChecks | 4735 | 1 | — | 0100-giac-1.js |
| casSame | 4736 | 1 | — | 0100-giac-1.js |
| casClose | 4736 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4737 | 1 | — | 0100-giac-1.js |
| casCheck | 4737 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4744 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4774 | 21 | — | 0100-giac-1.js |
| casAngled | 4800 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4806 | 12 | — | 0100-giac-1.js |
| casSigned | 4821 | 9 | — | 0100-giac-1.js |
| casTry | 4831 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4977 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5000 | 64 | — | 0100-giac-1.js |
| whyNone | 5065 | 6 | — | 0100-giac-1.js |
| topArgs | 5072 | 10 | — | 0100-giac-1.js |
| orderNote | 5084 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5087 | 1 | — | 0100-giac-1.js |
| engineForm | 5088 | 1 | — | 0100-giac-1.js |
| exactAgain | 5099 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5110 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5148 | 15 | — | 0100-giac-1.js |
| quantityName | 5163 | 1 | — | 0100-giac-1.js |
| dimText | 5165 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5177 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5182 | 25 | — | 0100-giac-1.js |
| showPreview | 5215 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5227 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5228 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5229 | 36 | — | 0100-giac-1.js |
| inchHint | 5268 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5279 | 1 | — | 0100-giac-1.js |
| symbolNote | 5282 | 21 | — | 0100-giac-1.js |
| inchNote | 5303 | 11 | — | 0100-giac-1.js |
| cutMessage | 5315 | 6 | — | 0100-giac-1.js |
| commit | 5339 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5355 | 3 | — | 0100-giac-1.js |
| commitWork | 5358 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5639 | 1 | — | 0100-giac-1.js |
| keptStale | 5640 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5642 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5646 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5655 | 12 | — | 0100-giac-1.js |
| keepLine | 5667 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5708 | 20 | — | 0100-giac-1.js |
| releaseKept | 5730 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5762 | 1 | — | 0100-giac-1.js |
| keptCut | 5769 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5820 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5845 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5855 | 16 | — | 0100-giac-1.js |
| definitionMade | 5871 | 24 | — | 0100-giac-1.js |
| setInput | 5895 | 12 | — | 0100-giac-1.js |
| hasAns | 5913 | 1 | — | 0110-giac-2.js |
| ansResolved | 5914 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5935 | 7 | — | 0110-giac-2.js |
| announce | 5967 | 7 | — | 0110-giac-2.js |
| formBoxes | 6000 | 1 | — | 0110-giac-2.js |
| cfRow | 6002 | 1 | — | 0110-giac-2.js |
| cfCol | 6003 | 1 | — | 0110-giac-2.js |
| cfOp | 6004 | 1 | — | 0110-giac-2.js |
| cfBig | 6005 | 1 | — | 0110-giac-2.js |
| cfT | 6006 | 1 | — | 0110-giac-2.js |
| cfLbl | 6007 | 1 | — | 0110-giac-2.js |
| textWidth | 6107 | 1 | — | 0110-giac-2.js |
| cfTeX | 6109 | 1 | — | 0110-giac-2.js |
| renderTeX | 6110 | 4 | — | 0110-giac-2.js |
| scanBox | 6118 | 11 | — | 0110-giac-2.js |
| boxText | 6130 | 5 | — | 0110-giac-2.js |
| asUnknown | 6138 | 5 | — | 0110-giac-2.js |
| formUnknown | 6146 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6148 | 9 | — | 0110-giac-2.js |
| formVar | 6158 | 5 | — | 0110-giac-2.js |
| formValue | 6163 | 10 | — | 0110-giac-2.js |
| eqNames | 6174 | 4 | — | 0110-giac-2.js |
| countEq | 6178 | 1 | — | 0110-giac-2.js |
| formProblems | 6180 | 36 | — | 0110-giac-2.js |
| formMissing | 6217 | 9 | — | 0110-giac-2.js |
| openForm | 6227 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6350 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6412 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6436 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6486 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6490 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6525 | 7 | — | 0110-giac-2.js |
| showCellPos | 6532 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6537 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6566 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6576 | 1 | — | 0110-giac-2.js |
| buildEquations | 6577 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6611 | 2 | — | 0110-giac-2.js |
| removeEquation | 6613 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6624 | 6 | — | 0110-giac-2.js |
| eqSide | 6631 | 5 | — | 0110-giac-2.js |
| solveExpr | 6636 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6650 | 4 | — | 0110-giac-2.js |
| closeForm | 6654 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6666 | 4 | — | 0110-giac-2.js |
| focusBox | 6673 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6682 | 11 | — | 0110-giac-2.js |
| formEnter | 6696 | 17 | — | 0110-giac-2.js |
| formChanged | 6713 | 68 | — | 0110-giac-2.js |
| revealResult | 6785 | 14 | — | 0110-giac-2.js |
| formInsert | 6800 | 17 | — | 0110-giac-2.js |
| formCalculate | 6817 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6850 | 8 | — | 0110-giac-2.js |
| formRestore | 6858 | 8 | — | 0110-giac-2.js |
| formRemember | 6867 | 19 | — | 0110-giac-2.js |
| keepDraft | 6889 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6894 | 5 | — | 0110-giac-2.js |
| formStep | 6900 | 14 | — | 0110-giac-2.js |
| formClear | 6914 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6925 | 23 | — | 0110-giac-2.js |
| matrixCells | 6949 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6959 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6972 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6989 | 11 | — | 0110-giac-2.js |
| pasteValue | 7002 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7010 | 10 | — | 0110-giac-2.js |
| pastedValues | 7021 | 12 | — | 0110-giac-2.js |
| pasteText | 7035 | 6 | — | 0110-giac-2.js |
| clipApi | 7044 | 1 | — | 0110-giac-2.js |
| clipShow | 7047 | 4 | — | 0110-giac-2.js |
| clipLook | 7051 | 8 | — | 0110-giac-2.js |
| clipPaste | 7059 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7072 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7139 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7148 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7177 | 27 | — | 0110-giac-2.js |
| parseBlock | 7204 | 17 | — | 0110-giac-2.js |
| formPaste | 7221 | 42 | — | 0110-giac-2.js |
| splitTop | 7265 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7276 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7319 | 9 | — | 0110-giac-2.js |
| hasX | 7334 | 1 | — | 0110-giac-2.js |
| r6 | 7335 | 1 | — | 0110-giac-2.js |
| eqVars | 7336 | 4 | — | 0110-giac-2.js |
| formGraphable | 7340 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7360 | 12 | — | 0110-giac-2.js |
| around | 7372 | 1 | — | 0110-giac-2.js |
| pairText | 7373 | 1 | — | 0110-giac-2.js |
| formGraph | 7374 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7458 | 11 | — | 0120-giac-3.js |
| plotSystem | 7470 | 15 | — | 0120-giac-3.js |
| matrixRows | 7496 | 15 | — | 0120-giac-3.js |
| graphRoute | 7511 | 39 | — | 0120-giac-3.js |
| graphOf | 7550 | 23 | — | 0120-giac-3.js |
| graphLabel | 7574 | 2 | — | 0120-giac-3.js |
| plottable | 7581 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7590 | 1 | — | 0120-giac-3.js |
| beforeClose | 7592 | 4 | — | 0120-giac-3.js |
| selectBox | 7598 | 17 | — | 0120-giac-3.js |
| firstPart | 7617 | 1 | — | 0120-giac-3.js |
| referenceParts | 7631 | 1 | — | 0120-giac-3.js |
| referenceText | 7632 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7633 | 1 | — | 0120-giac-3.js |
| lineRefs | 7635 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7636 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7663 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7684 | 22 | — | 0120-giac-3.js |
| putAns | 7710 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7721 | 1 | — | 0120-giac-3.js |
| isOwnName | 7732 | 1 | — | 0120-giac-3.js |
| ansApart | 7733 | 1 | — | 0120-giac-3.js |
| ansFixed | 7734 | 12 | — | 0120-giac-3.js |
| ansNot | 7746 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7760 | 1 | — | 0120-giac-3.js |
| hasConstant | 7791 | 4 | — | 0120-giac-3.js |
| rowValue | 7796 | 9 | — | 0120-giac-3.js |
| insertText | 7808 | 1 | — | 0120-giac-3.js |
| wrapValue | 7809 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7812 | 7 | — | 0120-giac-3.js |
| roundHowText | 7820 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7826 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7832 | 1 | — | 0120-giac-3.js |
| sureZeros | 7837 | 5 | — | 0120-giac-3.js |
| farFrom | 7843 | 8 | — | 0120-giac-3.js |
| halfUlp | 7852 | 1 | — | 0120-giac-3.js |
| keptValue | 7860 | 8 | — | 0120-giac-3.js |
| applyUnc | 7870 | 1 | — | 0120-giac-3.js |
| settlePM | 7875 | 1 | — | 0120-giac-3.js |
| settleUnc | 7880 | 23 | — | 0120-giac-3.js |
| pmRight | 7920 | 1 | — | 0120-giac-3.js |
| lossKind | 7921 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7936 | 1 | — | 0120-giac-3.js |
| lossFound | 7940 | 18 | — | 0120-giac-3.js |
| settleLoss | 7960 | 35 | — | 0120-giac-3.js |
| lossPreview | 7997 | 6 | — | 0120-giac-3.js |
| decParts | 8005 | 1 | — | 0120-giac-3.js |
| sigDigits | 8007 | 1 | — | 0120-giac-3.js |
| roundSig | 8009 | 1 | — | 0120-giac-3.js |
| decAgree | 8011 | 1 | — | 0120-giac-3.js |
| curPrecision | 8013 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8017 | 1 | — | 0120-giac-3.js |
| ansBack | 8033 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8051 | 1 | — | 0120-giac-3.js |
| bigGet | 8057 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8060 | 1 | — | 0120-giac-3.js |
| bigTried | 8061 | 1 | — | 0120-giac-3.js |
| hpGet | 8062 | 1 | — | 0120-giac-3.js |
| selUnc | 8066 | 5 | — | 0120-giac-3.js |
| lineUsable | 8072 | 1 | — | 0120-giac-3.js |
| refApprox | 8074 | 7 | — | 0120-giac-3.js |
| refineRefs | 8085 | 36 | — | 0120-giac-3.js |
| askExact | 8127 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8135 | 10 | — | 0120-giac-3.js |
| knowSure | 8147 | 26 | — | 0120-giac-3.js |
| sureRefs | 8174 | 6 | — | 0120-giac-3.js |
| lineAgain | 8185 | 1 | — | 0120-giac-3.js |
| ungrouped | 8186 | 1 | — | 0120-giac-3.js |
| bigExact | 8187 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8228 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8240 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8246 | 4 | — | 0120-giac-3.js |
| insertResult | 8251 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8289 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8298 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8300 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8306 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8307 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8315 | 1 | — | 0120-giac-3.js |
| renderHistory | 8323 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8362 | 4 | — | 0120-giac-3.js |
| drawOlder | 8366 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8381 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8385 | 12 | — | 0120-giac-3.js |
| historyItem | 8398 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8461 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8487 | 16 | — | 0120-giac-3.js |
| oneItems | 8510 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8511 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8512 | 11 | — | 0120-giac-3.js |
| oneLines | 8523 | 14 | — | 0120-giac-3.js |
| edgeFade | 8539 | 6 | — | 0120-giac-3.js |
| fadeSel | 8549 | 1 | — | 0120-giac-3.js |
| fadesIn | 8550 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8563 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8575 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8606 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8658 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8659 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8667 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8702 | 1 | — | 0120-giac-3.js |
| historyMenu | 8703 | 93 | — | 0120-giac-3.js |
| functionOfX | 8799 | 8 | — | 0120-giac-3.js |
| outerParens | 8808 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8827 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8886 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8896 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8906 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8919 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8923 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8935 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8937 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8950 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8953 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8973 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8979 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8980 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8987 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9017 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9018 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9022 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9040 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9158 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9205 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9396 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9458 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9493 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9514 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10628 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10642 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10645 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10651 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10652 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10669 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10673 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10674 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10686 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10696 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10758 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10798 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10928 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10970 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10977 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10978 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10990 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10991 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10992 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10993 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10999 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11025 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11036 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11050 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11116 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11158 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11167 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11176 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11185 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11195 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11209 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11225 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11230 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11242 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11243 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11245 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11248 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11254 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11267 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11268 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11270 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11277 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11295 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11306 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11311 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11325 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11341 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11348 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11356 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11357 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11406 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11408 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11452 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11470 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11478 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11499 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11500 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11513 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11529 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11563 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11577 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11584 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11585 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11597 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11602 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11762 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11772 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11790 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11799 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11820 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11826 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11847 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11853 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11863 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11878 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11910 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11915 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11954 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11984 | 4 | — | 0150-a-line-of-the.js |
| layers | 11988 | 17 | — | 0150-a-line-of-the.js |
| panel | 12007 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12052 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12127 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12135 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12156 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12161 | 14 | — | 0160-examples.js |
| runStarter | 12175 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12185 | 1 | — | 0160-examples.js |
| useExample | 12327 | 5 | — | 0160-examples.js |
| openExamples | 12332 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12366 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12406 | 7 | — | 0170-catalogs.js |
| catName | 12450 | 1 | — | 0170-catalogs.js |
| openCatalog | 12569 | 73 | — | 0170-catalogs.js |
| localName | 12647 | 6 | — | 0170-catalogs.js |
| catalogRow | 12653 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12694 | 11 | — | 0170-catalogs.js |
| useItem | 12705 | 5 | — | 0170-catalogs.js |
| unitText | 12747 | 5 | — | 0170-catalogs.js |
| loadSugData | 12752 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12759 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12787 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12803 | 15 | — | 0170-catalogs.js |
| unitsIn | 12820 | 14 | — | 0170-catalogs.js |
| unitNote | 12834 | 1 | — | 0170-catalogs.js |
| conversionChips | 12869 | 13 | — | 0170-catalogs.js |
| nameChips | 12884 | 40 | — | 0170-catalogs.js |
| unitCategory | 12925 | 4 | — | 0170-catalogs.js |
| showSuggest | 12929 | 11 | — | 0170-catalogs.js |
| applySuggest | 12941 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12962 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13004 | 62 | — | 0170-catalogs.js |
| argContext | 13072 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13090 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13127 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13155 | 1 | — | 0180-plot.js |
| topParts | 13157 | 12 | — | 0180-plot.js |
| topEquals | 13170 | 9 | — | 0180-plot.js |
| polarText | 13180 | 1 | — | 0180-plot.js |
| lineItems | 13182 | 28 | — | 0180-plot.js |
| equal2dKey | 13214 | 1 | — | 0180-plot.js |
| equal2dFor | 13215 | 9 | — | 0180-plot.js |
| plotItems | 13224 | 7 | — | 0180-plot.js |
| itemDefines | 13234 | 1 | — | 0180-plot.js |
| boxKind | 13249 | 1 | — | 0180-plot.js |
| tRange | 13251 | 1 | — | 0180-plot.js |
| sampleCurve | 13253 | 27 | — | 0180-plot.js |
| marchCells | 13282 | 48 | — | 0180-plot.js |
| gridAxis | 13330 | 1 | — | 0180-plot.js |
| computeImplicit | 13332 | 50 | — | 0180-plot.js |
| implicitWindow | 13383 | 8 | — | 0180-plot.js |
| shownExpr | 13394 | 1 | — | 0180-plot.js |
| setItems | 13395 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13435 | 1 | — | 0190-sliders.js |
| sliderLetters | 13437 | 10 | — | 0190-sliders.js |
| withSliders | 13448 | 4 | — | 0190-sliders.js |
| sliderOf | 13455 | 9 | — | 0190-sliders.js |
| sliderSet | 13464 | 5 | — | 0190-sliders.js |
| sliderValues | 13469 | 5 | — | 0190-sliders.js |
| sliderShown | 13474 | 1 | — | 0190-sliders.js |
| sliderBox | 13477 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13605 | 22 | — | 0190-sliders.js |
| sliderGif | 13629 | 39 | — | 0190-sliders.js |
| frameWithBand | 13669 | 12 | — | 0190-sliders.js |
| closedCurve | 13683 | 6 | — | 0190-sliders.js |
| selfCrossings | 13695 | 35 | — | 0190-sliders.js |
| crossesItself | 13730 | 38 | — | 0190-sliders.js |
| overlapShare | 13771 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13807 | 1 | — | 0190-sliders.js |
| curveValue | 13808 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13824 | 23 | — | 0190-sliders.js |
| computeCurves | 13847 | 12 | — | 0190-sliders.js |
| curvesBox | 13860 | 8 | — | 0190-sliders.js |
| drawCurves | 13868 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13888 | 10 | — | 0190-sliders.js |
| openPlot | 13898 | 211 | — | 0190-sliders.js |
| openPlotWith | 14117 | 30 | — | 0190-sliders.js |
| askEngine | 14152 | 4 | — | 0190-sliders.js |
| askNumber | 14161 | 4 | — | 0190-sliders.js |
| askText | 14167 | 1 | — | 0190-sliders.js |
| withoutC | 14171 | 8 | — | 0190-sliders.js |
| applyPending | 14180 | 45 | — | 0190-sliders.js |
| compute | 14225 | 98 | — | 0190-sliders.js |
| autoView | 14323 | 50 | — | 0190-sliders.js |
| ctlRoom | 14374 | 4 | — | 0190-sliders.js |
| withoutRoom | 14379 | 5 | — | 0190-sliders.js |
| gifRoom | 14385 | 5 | — | 0190-sliders.js |
| niceStep | 14390 | 6 | — | 0190-sliders.js |
| fmt | 14397 | 7 | — | 0190-sliders.js |
| gridValues | 14406 | 8 | — | 0190-sliders.js |
| viewOk | 14415 | 4 | — | 0190-sliders.js |
| draw | 14419 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14530 | 27 | — | 0190-sliders.js |
| shortValue | 14559 | 10 | — | 0190-sliders.js |
| zoom | 14569 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14600 | 134 | — | 0190-sliders.js |
| showPoint | 14734 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14760 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14808 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14809 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14814 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14830 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14834 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14835 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14850 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14879 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14889 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14910 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14962 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14973 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14984 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14995 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15005 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15031 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15047 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15068 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15075 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15082 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15101 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15121 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15134 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15163 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15168 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15191 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15211 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15234 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15240 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15247 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15266 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15297 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15309 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15322 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15324 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15329 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15335 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15336 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15338 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15339 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15346 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15357 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15385 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15453 | 62 | — | 0230-area.js |
| syncAreaBox | 15516 | 8 | — | 0230-area.js |
| setAreaOpen | 15526 | 11 | — | 0230-area.js |
| revToggled | 15539 | 11 | — | 0230-area.js |
| revFailed | 15558 | 6 | — | 0230-area.js |
| revLit | 15564 | 1 | — | 0230-area.js |
| revTo3d | 15565 | 25 | — | 0230-area.js |
| revHint | 15592 | 13 | — | 0230-area.js |
| revReady | 15607 | 7 | — | 0230-area.js |
| buildShapes | 15618 | 27 | — | 0230-area.js |
| buildShapes2d | 15645 | 1 | — | 0230-area.js |
| drawShape2d | 15648 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15660 | 23 | — | 0230-area.js |
| areaG | 15683 | 1 | — | 0230-area.js |
| areaTyped | 15687 | 1 | — | 0230-area.js |
| areaPairChanged | 15688 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15760 | 16 | — | 0230-area.js |
| findCrossings | 15780 | 35 | — | 0230-area.js |
| crossingsOver | 15818 | 12 | — | 0230-area.js |
| niceNumber | 15832 | 14 | — | 0230-area.js |
| short | 15846 | 1 | — | 0230-area.js |
| splitRoots | 15848 | 8 | — | 0230-area.js |
| computeArea | 15859 | 11 | — | 0230-area.js |
| areaNotDrawn | 15871 | 10 | — | 0230-area.js |
| areaKey | 15882 | 4 | — | 0230-area.js |
| showAreaMode | 15886 | 7 | — | 0230-area.js |
| setAreaMode | 15893 | 11 | — | 0230-area.js |
| revealArea | 15905 | 9 | — | 0230-area.js |
| computeAreaOnly | 15915 | 75 | — | 0230-area.js |
| seriesY | 15992 | 11 | — | 0230-area.js |
| drawArea | 16003 | 88 | — | 0230-area.js |
| fmtK | 16092 | 5 | — | 0230-area.js |
| revState | 16098 | 4 | — | 0230-area.js |
| revUndoable | 16102 | 12 | — | 0230-area.js |
| revRestore | 16114 | 7 | — | 0230-area.js |
| revOpen | 16122 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16141 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16142 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16144 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16149 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16161 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16164 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16179 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16213 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16220 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16228 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16249 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16259 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16263 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16318 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16320 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16458 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16485 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16568 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16714 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16746 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16759 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16775 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16776 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16778 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16790 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16803 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16810 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16814 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16825 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17031 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17048 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17213 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17231 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17234 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17258 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17278 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17285 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17310 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17323 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17389 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17502 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17537 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17550 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17580 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17602 | 1 | — | 0260-volume.js |
| shapeTo3d | 17604 | 7 | — | 0260-volume.js |
| buildVolume3d | 17611 | 143 | — | 0260-volume.js |
| volumeAuto | 17756 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17768 | 6 | — | 0260-volume.js |
| drawSphere | 17776 | 26 | — | 0260-volume.js |
| clearVolume | 17803 | 8 | — | 0260-volume.js |
| setVolumeShade | 17813 | 15 | — | 0260-volume.js |
| solidNow | 17836 | 7 | — | 0260-volume.js |
| showSolidValues | 17843 | 17 | — | 0260-volume.js |
| solidRefresh | 17861 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17866 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17873 | 30 | — | 0260-volume.js |
| volumeSetup | 17904 | 10 | — | 0260-volume.js |
| realRegion | 17924 | 10 | — | 0260-volume.js |
| findRealRegion | 17934 | 58 | — | 0260-volume.js |
| signChanges | 17993 | 9 | — | 0260-volume.js |
| polar | 18002 | 1 | — | 0260-volume.js |
| regionExpr | 18005 | 6 | — | 0260-volume.js |
| regionNumeric | 18013 | 10 | — | 0260-volume.js |
| regionDigits | 18024 | 1 | — | 0260-volume.js |
| regionExact | 18030 | 1 | — | 0260-volume.js |
| regionIntegral | 18033 | 9 | — | 0260-volume.js |
| aboutValue | 18043 | 1 | — | 0260-volume.js |
| computeVolume | 18046 | 32 | — | 0260-volume.js |
| encOffer | 18081 | 9 | — | 0260-volume.js |
| computeSurface | 18092 | 64 | — | 0260-volume.js |
| encD | 18179 | 1 | — | 0260-volume.js |
| encGrid | 18181 | 5 | — | 0260-volume.js |
| encParts | 18187 | 22 | — | 0260-volume.js |
| encEdge | 18211 | 14 | — | 0260-volume.js |
| nearSimples | 18226 | 12 | — | 0260-volume.js |
| nearSimple | 18238 | 1 | — | 0260-volume.js |
| shiftSq | 18240 | 1 | — | 0260-volume.js |
| encValues | 18242 | 1 | — | 0260-volume.js |
| encRound | 18244 | 39 | — | 0260-volume.js |
| encRect | 18285 | 33 | — | 0260-volume.js |
| encSum | 18320 | 28 | — | 0260-volume.js |
| encNumeric | 18350 | 6 | — | 0260-volume.js |
| encText | 18357 | 12 | — | 0260-volume.js |
| encExpr | 18371 | 13 | — | 0260-volume.js |
| encIntegral | 18386 | 20 | — | 0260-volume.js |
| encRegion | 18409 | 34 | — | 0260-volume.js |
| computeEnclosed | 18444 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18534 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18535 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18548 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18560 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18581 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18583 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18683 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18756 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18773 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18773 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18775 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18782 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18797 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18805 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18811 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18845 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18855 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18867 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18951 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18957 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18966 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19045 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19047 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19056 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19081 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19112 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19178 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19198 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19211 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19222 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19223 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19229 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19287 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19288 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19288 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19289 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19290 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19291 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19329 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19343 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19344 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19350 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19374 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19383 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19418 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19425 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19428 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19435 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19453 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19457 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19483 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19490 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19495 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19496 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19683 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19696 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19746 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19754 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19770 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19804 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19822 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19823 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19830 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19836 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19848 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19853 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19868 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19887 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19908 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19958 | 10 | — | 0290-3d-plot-1.js |
| labText | 19969 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19972 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19973 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19984 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19999 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20004 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20023 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20038 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20067 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20069 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20071 | 1 | — | 0290-3d-plot-1.js |
| digits | 20073 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20083 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20087 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20094 | 29 | — | 0290-3d-plot-1.js |
| digText | 20124 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20133 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20135 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20137 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20141 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20153 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20233 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20242 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20258 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20265 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20438 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20465 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20494 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20515 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20527 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20540 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20553 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20611 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20614 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20643 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20721 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20752 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20793 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20838 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20845 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20851 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20860 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20865 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20871 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20872 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20873 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20877 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20878 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20879 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20887 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20939 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20963 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21020 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21050 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21083 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21107 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21114 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21173 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21180 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21391 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21410 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21453 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21456 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21457 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21459 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21463 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21469 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21584 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21633 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21653 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21788 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21801 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21858 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21979 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22144 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22187 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22388 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22409 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22411 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22422 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22441 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22472 | 1 | — | 0310-3d-plot-3.js |
| pp | 22474 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22477 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22484 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22494 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22501 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22539 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22579 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22587 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22594 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22624 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22626 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22633 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22650 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22664 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22739 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22854 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22924 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22953 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23006 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23031 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23090 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23102 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23354 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23358 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24145 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24158 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24179 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24210 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24430 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24431 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24433 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24442 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24443 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24445 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24448 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24449 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24455 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24466 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24467 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24480 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24513 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24527 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24547 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24570 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24594 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24614 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24631 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 24636 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24642 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 24656 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 24657 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24674 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24700 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24711 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24735 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24748 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24774 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25314 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25320 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25322 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25341 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25399 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25403 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25409 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25417 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25429 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25635 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25638 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25641 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25642 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25643 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25669 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25676 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25688 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25697 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25717 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25740 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25746 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25750 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25769 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25807 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25851 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25885 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25887 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25888 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25894 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25896 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25908 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25921 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25933 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25944 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25963 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25976 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25998 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26005 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26017 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26022 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26067 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26095 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26110 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26147 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26215 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26435 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26460 | 14 | — | 0380-user-definitions.js |
| noteNames | 26475 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26494 | 8 | — | 0380-user-definitions.js |
| noArgument | 26503 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26504 | 27 | — | 0380-user-definitions.js |
| renameDef | 26535 | 9 | — | 0380-user-definitions.js |
| defsNow | 26545 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26551 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26567 | 1 | — | 0380-user-definitions.js |
| openDefs | 26568 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26714 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26722 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26741 | 9 | — | 0390-exchange-rates.js |
| openRates | 26761 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26795 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26805 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26806 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26815 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26826 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26836 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26880 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26901 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26913 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26926 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26939 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26940 | 28 | — | 0400-history-search-selection.js |
| selKey | 26973 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26974 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26998 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27023 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27031 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27060 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27068 | 12 | — | 0400-history-search-selection.js |
| selMore | 27080 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27153 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27158 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27170 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27171 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27187 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27196 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27222 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27248 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27262 | 7 | — | 0410-memory-keys.js |
| showMemory | 27269 | 10 | — | 0410-memory-keys.js |
| memOp | 27285 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27303 | 3 | — | 0410-memory-keys.js |
| memAdd | 27308 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27376 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27393 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27398 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27415 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27425 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27431 | 5 | — | 0420-what-is-new.js |
| closeNews | 27438 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27439 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27495 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27518 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27519 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27522 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27533 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27535 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27564 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27574 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27579 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27588 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27638 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27640 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27656 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27665 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27674 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27692 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27714 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27732 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27741 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27758 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27761 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27767 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27776 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27786 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27797 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 27822 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 27826 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27833 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27854 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27855 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27869 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27875 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27881 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27896 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28000 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28007 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28035 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28041 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28050 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28057 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28064 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28066 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28072 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28077 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28082 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28083 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28084 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28093 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28098 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28109 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28116 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28140 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28143 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28160 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28191 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28198 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28201 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28204 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28208 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28219 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28238 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28457 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28475 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28477 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28485 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28488 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28497 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28504 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28511 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28539 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28540 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28544 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28556 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28570 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28632 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28665 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28753 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28766 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 28803 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 28805 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 28807 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 28810 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 28817 | 1 | — | 0440-everyday-calculations.js |
| grown | 28820 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 28822 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 28901 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28903 | 33 | — | 0440-everyday-calculations.js |
| investLine | 28942 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28951 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28958 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28961 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28965 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28965 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28967 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28968 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28969 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28971 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28973 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28986 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28990 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28991 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28995 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29054 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29064 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29074 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29172 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29246 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29295 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29372 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29412 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29418 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29476 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29483 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29485 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29505 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29506 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29507 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29509 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29512 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29513 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29559 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29574 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29578 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29584 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29590 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 29639 | 4 | — | 0450-conversion.js |
| fuelTo | 29643 | 1 | — | 0450-conversion.js |
| fuelFrom | 29644 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29647 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29666 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29668 | 5 | — | 0460-statistics-1.js |
| statNum | 29674 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29689 | 5 | — | 0460-statistics-1.js |
| statVal | 29698 | 4 | — | 0460-statistics-1.js |
| statPlain | 29710 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29721 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29733 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29745 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29758 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29765 | 4 | — | 0460-statistics-1.js |
| statMedian | 29775 | 1 | — | 0460-statistics-1.js |
| statSum | 29779 | 5 | — | 0460-statistics-1.js |
| statOne | 29785 | 17 | — | 0460-statistics-1.js |
| allSame | 29805 | 1 | — | 0460-statistics-1.js |
| statLine | 29808 | 17 | — | 0460-statistics-1.js |
| statR2 | 29827 | 10 | — | 0460-statistics-1.js |
| statModels | 29838 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29955 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29968 | 21 | — | 0460-statistics-1.js |
| slipKey | 30017 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30019 | 155 | — | 0460-statistics-1.js |
| importDecode | 30189 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30206 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30227 | 7 | — | 0460-statistics-1.js |
| importParse | 30235 | 33 | — | 0460-statistics-1.js |
| importFailText | 30268 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30279 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30294 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30369 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30393 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30399 | 2 | — | 0460-statistics-1.js |
| noteWord | 30403 | 1 | — | 0460-statistics-1.js |
| noteUses | 30405 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30419 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31093 | 9 | — | 0460-statistics-1.js |
| DISTS | 31103 | 7 | — | 0460-statistics-1.js |
| distCheck | 31112 | 7 | — | 0460-statistics-1.js |
| distPdf | 31120 | 14 | — | 0460-statistics-1.js |
| distMoments | 31155 | 7 | — | 0470-statistics-2.js |
| distRange | 31162 | 8 | — | 0470-statistics-2.js |
| distExpr | 31176 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31193 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31236 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31264 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31280 | 8 | — | 0470-statistics-2.js |
| tickNum | 31288 | 1 | — | 0470-statistics-2.js |
| binStep | 31292 | 10 | — | 0470-statistics-2.js |
| statPoly | 31303 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31324 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31326 | 1 | — | 0470-statistics-2.js |
| statsNow | 31332 | 1 | — | 0470-statistics-2.js |
| statsWith | 31339 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31351 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31374 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31388 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32130 | 5 | — | 0470-statistics-2.js |
| convertPane | 32137 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32144 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32574 | 1 | — | 0480-tools-1.js |
| toolMatches | 32575 | 6 | — | 0480-tools-1.js |
| toolTexts | 32586 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32599 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32608 | 4 | — | 0480-tools-1.js |
| toolMoment | 32617 | 1 | — | 0480-tools-1.js |
| toolCopy | 32618 | 1 | — | 0480-tools-1.js |
| toolKeep | 32619 | 1 | — | 0480-tools-1.js |
| toolMemo | 32621 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32622 | 1 | — | 0480-tools-1.js |
| itApi | 32623 | 8 | — | 0480-tools-1.js |
| loadCAD | 32632 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32638 | 4 | — | 0480-tools-1.js |
| cadApi | 32642 | 12 | — | 0480-tools-1.js |
| openCAD | 32654 | 4 | — | 0480-tools-1.js |
| pickCad | 32660 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32685 | 8 | — | 0480-tools-1.js |
| cadArrived | 32693 | 26 | — | 0480-tools-1.js |
| loadAR | 32720 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32723 | 4 | — | 0480-tools-1.js |
| arApi | 32729 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32736 | 3 | — | 0480-tools-1.js |
| loadTech | 32742 | 4 | — | 0480-tools-1.js |
| jsonOf | 32746 | 1 | — | 0480-tools-1.js |
| techApi | 32747 | 23 | — | 0480-tools-1.js |
| openTech | 32770 | 3 | — | 0480-tools-1.js |
| openToolLine | 32774 | 1 | — | 0480-tools-1.js |
| itKindOf | 32779 | 15 | — | 0480-tools-1.js |
| itWork | 32794 | 4 | — | 0480-tools-1.js |
| itPreview | 32799 | 8 | — | 0480-tools-1.js |
| itCommit | 32808 | 11 | — | 0480-tools-1.js |
| updateItBand | 32822 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32838 | 3 | — | 0480-tools-1.js |
| useTool | 32841 | 11 | — | 0480-tools-1.js |
| toolRow | 32852 | 5 | — | 0480-tools-1.js |
| openTools | 32857 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32923 | 2 | — | 0480-tools-1.js |
| PV | 32926 | 23 | — | 0480-tools-1.js |
| PHYS | 32951 | 144 | — | 0480-tools-1.js |
| sigDigits | 33096 | 8 | — | 0480-tools-1.js |
| sigRound | 33106 | 13 | — | 0480-tools-1.js |
| unitShow | 33120 | 1 | — | 0480-tools-1.js |
| supNum | 33121 | 1 | — | 0480-tools-1.js |
| unitDim | 33124 | 8 | — | 0480-tools-1.js |
| closedExpr | 33135 | 1 | — | 0480-tools-1.js |
| physValue | 33136 | 16 | — | 0480-tools-1.js |
| physParse | 33153 | 6 | — | 0480-tools-1.js |
| physSolve | 33160 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33202 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33399 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33400 | 1 | — | 0480-tools-1.js |
| prRng | 33403 | 5 | — | 0480-tools-1.js |
| prGcd | 33408 | 1 | — | 0480-tools-1.js |
| prQ | 33409 | 1 | — | 0480-tools-1.js |
| prQtext | 33410 | 1 | — | 0480-tools-1.js |
| prPoly | 33413 | 9 | — | 0480-tools-1.js |
| prMake | 33423 | 75 | — | 0480-tools-1.js |
| prSteps | 33499 | 1 | — | 0480-tools-1.js |
| prAsk | 33500 | 6 | — | 0480-tools-1.js |
| prAnswer | 33507 | 8 | — | 0480-tools-1.js |
| prParts | 33516 | 7 | — | 0480-tools-1.js |
| prJudge | 33524 | 23 | — | 0480-tools-1.js |
| prHint | 33548 | 11 | — | 0480-tools-1.js |
| prRedo | 33559 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33560 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33561 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33565 | 2 | — | 0480-tools-1.js |
| prIsIT | 33567 | 1 | — | 0480-tools-1.js |
| prSub | 33568 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33569 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33570 | 76 | — | 0480-tools-1.js |
| prAskIT | 33646 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33672 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33684 | 18 | — | 0480-tools-1.js |
| prHintIT | 33703 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33731 | 32 | — | 0480-tools-1.js |
| itGoName | 33879 | 6 | — | 0490-tools-2.js |
| itGo | 33885 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33890 | 23 | — | 0490-tools-2.js |
| openITIndex | 33913 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33927 | 13 | — | 0490-tools-2.js |
| prPrint | 33940 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33950 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34060 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34144 | 1 | — | 0490-tools-2.js |
| cardOf | 34153 | 1 | — | 0490-tools-2.js |
| levelName | 34154 | 1 | — | 0490-tools-2.js |
| openLearn | 34155 | 30 | — | 0490-tools-2.js |
| cardGraph | 34186 | 37 | — | 0490-tools-2.js |
| cardExample | 34227 | 18 | — | 0490-tools-2.js |
| cardSection | 34245 | 1 | — | 0490-tools-2.js |
| symLearned | 34262 | 1 | — | 0490-tools-2.js |
| symDictInto | 34263 | 26 | — | 0490-tools-2.js |
| symExample | 34293 | 7 | — | 0490-tools-2.js |
| symSlider | 34301 | 28 | — | 0490-tools-2.js |
| openSymCard | 34330 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34357 | 33 | — | 0490-tools-2.js |
| openCard | 34391 | 34 | — | 0490-tools-2.js |
| autoArgs | 34426 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34436 | 27 | — | 0490-tools-2.js |
| keyWhere | 34467 | 8 | — | 0490-tools-2.js |
| howShown | 34475 | 1 | — | 0490-tools-2.js |
| howGo | 34476 | 1 | — | 0490-tools-2.js |
| howRow | 34477 | 9 | — | 0490-tools-2.js |
| cardForLine | 34487 | 24 | — | 0490-tools-2.js |
| cardKeys | 34512 | 1 | — | 0490-tools-2.js |
| cardHow | 34517 | 7 | — | 0490-tools-2.js |
| lsE | 34525 | 1 | — | 0490-tools-2.js |
| lsS | 34526 | 1 | — | 0490-tools-2.js |
| ownText | 34528 | 1 | — | 0490-tools-2.js |
| lessonFill | 34539 | 10 | — | 0490-tools-2.js |
| prHow | 34551 | 1 | — | 0490-tools-2.js |
| unitSheet | 34554 | 10 | — | 0490-tools-2.js |
| newestLine | 34567 | 1 | — | 0490-tools-2.js |
| openToolId | 34568 | 1 | — | 0490-tools-2.js |
| open3dTry | 34569 | 7 | — | 0490-tools-2.js |
| needLine | 34576 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34577 | 36 | — | 0490-tools-2.js |
| openAppCard | 34613 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34632 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34637 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34645 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34657 | 8 | — | 0500-lists.js |
| openLists | 34665 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34675 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34742 | 2 | — | 0510-result-actions.js |
| copyActs | 34744 | 1 | — | 0510-result-actions.js |
| valueSheet | 34745 | 6 | — | 0510-result-actions.js |
| resultSheet | 34759 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34772 | 7 | — | 0510-result-actions.js |
| keepResult | 34786 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34960 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35168 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35210 | 1 | — | 0520-settings.js |
| updateChips | 35211 | 12 | — | 0520-settings.js |
| fitBar | 35231 | 6 | — | 0520-settings.js |
| fitEntry | 35251 | 15 | — | 0520-settings.js |
| fieldInSight | 35267 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35277 | 10 | — | 0520-settings.js |
| precisionOther | 35288 | 6 | — | 0520-settings.js |
| cycle | 35294 | 7 | — | 0520-settings.js |
| quickNow | 35305 | 1 | — | 0520-settings.js |
| quickSheet | 35306 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35328 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35350 | 5 | — | 0530-about.js |
| shareApp | 35356 | 6 | — | 0530-about.js |
| sendFeedback | 35364 | 9 | — | 0530-about.js |
| openAbout | 35373 | 51 | — | 0530-about.js |
| loadLicenses | 35425 | 10 | — | 0530-about.js |
| openLicenses | 35435 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35465 | 1 | — | 0540-pro.js |
| proPrompt | 35471 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35508 | 5 | — | 0540-pro.js |
| openTerms | 35516 | 1 | — | 0540-pro.js |
| cautionLine | 35522 | 4 | — | 0540-pro.js |
| joinSentences | 35527 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35532 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35544 | 1 | — | 0540-pro.js |
| PRO_LINE | 35546 | 24 | — | 0540-pro.js |
| PRO_INFO | 35571 | 32 | — | 0540-pro.js |
| proFeatures | 35607 | 7 | — | 0540-pro.js |
| proIco | 35637 | 6 | — | 0540-pro.js |
| freeFeatures | 35644 | 6 | — | 0540-pro.js |
| openPro | 35650 | 7 | — | 0540-pro.js |
| proStrip | 35661 | 18 | — | 0540-pro.js |
| fillPro | 35679 | 78 | — | 0540-pro.js |
| buyPro | 35757 | 4 | — | 0540-pro.js |
| restorePro | 35761 | 5 | — | 0540-pro.js |
| proChanged | 35767 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35783 | 30 | — | 0550-export.js |
| plainNumber | 35818 | 4 | — | 0550-export.js |
| clearHistImport | 35830 | 4 | histImport | 0550-export.js |
| importHistory | 35834 | 6 | histImport | 0550-export.js |
| csvContext | 35855 | 6 | — | 0550-export.js |
| readContext | 35861 | 13 | — | 0550-export.js |
| mapSnapshot | 35874 | 1 | — | 0550-export.js |
| fitFormOk | 35879 | 1 | — | 0550-export.js |
| histArith | 35880 | 1 | — | 0550-export.js |
| histValueOk | 35881 | 1 | — | 0550-export.js |
| saysExact | 35884 | 1 | — | 0550-export.js |
| keptValueOk | 35885 | 1 | — | 0550-export.js |
| histDec | 35893 | 1 | — | 0550-export.js |
| histKindCell | 35901 | 1 | — | 0550-export.js |
| histValueCell | 35909 | 1 | — | 0550-export.js |
| histSolFits | 35912 | 9 | — | 0550-export.js |
| histValueFits | 35924 | 21 | — | 0550-export.js |
| histToolFromFile | 35949 | 15 | — | 0550-export.js |
| exprForm | 35968 | 1 | — | 0550-export.js |
| histKeyExpr | 35969 | 1 | — | 0550-export.js |
| histFromComma | 35971 | 7 | — | 0550-export.js |
| histFromFile | 35982 | 6 | — | 0550-export.js |
| histExprFromFile | 35991 | 4 | — | 0550-export.js |
| histMinute | 35997 | 1 | — | 0550-export.js |
| histFileSame | 36010 | 23 | — | 0550-export.js |
| histAnswerKey | 36036 | 6 | — | 0550-export.js |
| histSameLine | 36045 | 2 | — | 0550-export.js |
| renumberRead | 36051 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36066 | 6 | — | 0550-export.js |
| parseHistoryFile | 36073 | 94 | — | 0550-export.js |
| histCsvKey | 36192 | 1 | — | 0550-export.js |
| readHistoryFile | 36201 | 85 | histPinned | 0550-export.js |
| historyFileText | 36290 | 1 | — | 0550-export.js |
| exportHistory | 36293 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36324 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36329 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36337 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36347 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36353 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36362 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36380 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36410 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36433 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36440 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36476 | 7 | — | 0570-back-pause.js |
| resetKeys | 36487 | 5 | — | 0570-back-pause.js |
| resetSheet | 36492 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36517 | 12 | — | 0570-back-pause.js |
| undoReady | 36531 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36535 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36537 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36540 | 7 | — | 0570-back-pause.js |
| resetAll | 36547 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36577 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36586 | 23 | — | 0570-back-pause.js |
| defsOf | 36609 | 1 | — | 0570-back-pause.js |
| namesGone | 36611 | 10 | — | 0570-back-pause.js |
| putBackLater | 36624 | 7 | — | 0570-back-pause.js |
| lostSheet | 36633 | 10 | — | 0570-back-pause.js |
| resetUndo | 36643 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36704 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36713 | 4 | — | 0570-back-pause.js |
| plainObj | 36717 | 1 | — | 0570-back-pause.js |
| keptInner | 36719 | 1 | — | 0570-back-pause.js |
| nameOk | 36721 | 1 | — | 0570-back-pause.js |
| textOk | 36722 | 1 | — | 0570-back-pause.js |
| defVarOk | 36723 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36724 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36727 | 2 | — | 0570-back-pause.js |
| backupValue | 36730 | 57 | — | 0570-back-pause.js |
| backupCheck | 36790 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36839 | 4 | — | 0570-back-pause.js |
| utf8Size | 36864 | 10 | — | 0570-back-pause.js |
| megabytes | 36874 | 1 | — | 0570-back-pause.js |
| groupedInt | 36875 | 1 | — | 0570-back-pause.js |
| backupOver | 36877 | 35 | — | 0570-back-pause.js |
| backupData | 36913 | 24 | — | 0570-back-pause.js |
| backupExport | 36937 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36974 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36988 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37006 | 13 | — | 0570-back-pause.js |
| backupArrived | 37020 | 7 | — | 0570-back-pause.js |
| backupSheet | 37028 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37058 | 1 | — | 0570-back-pause.js |
| defineEach | 37060 | 13 | — | 0570-back-pause.js |
| backupApply | 37073 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37124 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37125 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37158 | 3 | — | 0580-boot.js |
| activeSkin | 37161 | 1 | — | 0580-boot.js |
| skinFace | 37163 | 6 | — | 0580-boot.js |
| openSettingAt | 37170 | 8 | — | 0580-boot.js |
| openThemes | 37179 | 5 | — | 0580-boot.js |
| closeSkinTip | 37189 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37190 | 21 | skinTip | 0580-boot.js |
| tellBars | 37214 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37224 | 7 | — | 0580-boot.js |
| addKeyHint | 37232 | 4 | — | 0580-boot.js |
| syncKeyHints | 37236 | 6 | — | 0580-boot.js |
| fitKeyHints | 37244 | 13 | — | 0580-boot.js |
| applyTheme | 37258 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37289 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37314 | 19 | — | 0580-boot.js |
| chooseLanguage | 37336 | 5 | — | 0580-boot.js |
| langAutoLabel | 37342 | 5 | — | 0580-boot.js |
| langAutoNote | 37347 | 1 | — | 0580-boot.js |
| setLanguage | 37348 | 25 | — | 0580-boot.js |
| boot | 37397 | 29 | — | 0580-boot.js |
| startupMark | 37431 | 8 | — | 0580-boot.js |
| startEngine | 37439 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
