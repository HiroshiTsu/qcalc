# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,662、ページの関数の一番上の関数 1,682、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23635 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31563 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30594 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25027 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5358 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23379 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26465 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32319 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28462 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13987 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35127 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17101 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25679 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22464 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9205 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19772 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33371 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21457 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20542 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17324 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22256 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11602 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30194 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26818 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 33120 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16844 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17887 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4831 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16596 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14690 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11770 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28696 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10944 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26990 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8322 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27118 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30467 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12721 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37290 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5322 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5322 | 3 | 2 | commit, commitWork |
| skinTip | 37355 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 35994 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27900 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35507 | 3 | 1 | startEngine |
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
| sampleCurve | 13253 | 28 | — | 0180-plot.js |
| marchCells | 13283 | 48 | — | 0180-plot.js |
| gridAxis | 13331 | 1 | — | 0180-plot.js |
| computeImplicit | 13333 | 50 | — | 0180-plot.js |
| implicitWindow | 13384 | 8 | — | 0180-plot.js |
| shownExpr | 13395 | 1 | — | 0180-plot.js |
| setItems | 13396 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13436 | 1 | — | 0190-sliders.js |
| fkLetters | 13439 | 4 | — | 0190-sliders.js |
| sliderLetters | 13443 | 10 | — | 0190-sliders.js |
| withSliders | 13454 | 4 | — | 0190-sliders.js |
| sliderOf | 13461 | 9 | — | 0190-sliders.js |
| sliderSet | 13470 | 5 | — | 0190-sliders.js |
| sliderValues | 13475 | 5 | — | 0190-sliders.js |
| sliderShown | 13480 | 1 | — | 0190-sliders.js |
| sliderBox | 13483 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13611 | 22 | — | 0190-sliders.js |
| sliderGif | 13635 | 39 | — | 0190-sliders.js |
| frameWithBand | 13675 | 12 | — | 0190-sliders.js |
| closedCurve | 13689 | 6 | — | 0190-sliders.js |
| selfCrossings | 13701 | 35 | — | 0190-sliders.js |
| crossesItself | 13736 | 38 | — | 0190-sliders.js |
| polarCover | 13783 | 40 | — | 0190-sliders.js |
| overlapShare | 13823 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13863 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13894 | 1 | — | 0190-sliders.js |
| curveValue | 13895 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 13913 | 23 | — | 0190-sliders.js |
| computeCurves | 13936 | 12 | — | 0190-sliders.js |
| curvesBox | 13949 | 8 | — | 0190-sliders.js |
| drawCurves | 13957 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13977 | 10 | — | 0190-sliders.js |
| openPlot | 13987 | 212 | — | 0190-sliders.js |
| openPlotWith | 14207 | 30 | — | 0190-sliders.js |
| askEngine | 14242 | 4 | — | 0190-sliders.js |
| askNumber | 14251 | 4 | — | 0190-sliders.js |
| askText | 14257 | 1 | — | 0190-sliders.js |
| withoutC | 14261 | 8 | — | 0190-sliders.js |
| applyPending | 14270 | 45 | — | 0190-sliders.js |
| compute | 14315 | 98 | — | 0190-sliders.js |
| autoView | 14413 | 50 | — | 0190-sliders.js |
| ctlRoom | 14464 | 4 | — | 0190-sliders.js |
| withoutRoom | 14469 | 5 | — | 0190-sliders.js |
| gifRoom | 14475 | 5 | — | 0190-sliders.js |
| niceStep | 14480 | 6 | — | 0190-sliders.js |
| fmt | 14487 | 7 | — | 0190-sliders.js |
| gridValues | 14496 | 8 | — | 0190-sliders.js |
| viewOk | 14505 | 4 | — | 0190-sliders.js |
| draw | 14509 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14620 | 27 | — | 0190-sliders.js |
| shortValue | 14649 | 10 | — | 0190-sliders.js |
| zoom | 14659 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14690 | 134 | — | 0190-sliders.js |
| showPoint | 14824 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14850 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14898 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14899 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14904 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14920 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14924 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14925 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14940 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14969 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14979 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15004 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15065 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15069 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15070 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15072 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15076 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15087 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15098 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15108 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15134 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15150 | 21 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15173 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15189 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15209 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15229 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15242 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15271 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15276 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15297 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15299 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15319 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15342 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15348 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15355 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15374 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15405 | 4 | — | 0220-only-where-the-functions.js |
| breakIn | 15413 | 30 | — | 0220-only-where-the-functions.js |
| breaksOf | 15444 | 19 | — | 0220-only-where-the-functions.js |
| smoothAt | 15464 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15474 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15492 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15501 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15517 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15529 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15542 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15544 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15549 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15555 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15556 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15558 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15559 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15566 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15577 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15605 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15673 | 62 | — | 0230-area.js |
| syncAreaBox | 15736 | 8 | — | 0230-area.js |
| setAreaOpen | 15746 | 11 | — | 0230-area.js |
| revToggled | 15759 | 11 | — | 0230-area.js |
| revFailed | 15778 | 6 | — | 0230-area.js |
| revLit | 15784 | 1 | — | 0230-area.js |
| revTo3d | 15785 | 25 | — | 0230-area.js |
| revHint | 15812 | 13 | — | 0230-area.js |
| revReady | 15827 | 7 | — | 0230-area.js |
| buildShapes | 15838 | 27 | — | 0230-area.js |
| buildShapes2d | 15865 | 1 | — | 0230-area.js |
| drawShape2d | 15868 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15880 | 23 | — | 0230-area.js |
| areaG | 15903 | 1 | — | 0230-area.js |
| areaTyped | 15907 | 1 | — | 0230-area.js |
| areaPairChanged | 15908 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15980 | 16 | — | 0230-area.js |
| findCrossings | 16000 | 44 | — | 0230-area.js |
| crossingsOver | 16047 | 12 | — | 0230-area.js |
| niceNumber | 16061 | 14 | — | 0230-area.js |
| short | 16075 | 1 | — | 0230-area.js |
| splitRoots | 16077 | 8 | — | 0230-area.js |
| computeArea | 16088 | 11 | — | 0230-area.js |
| areaNotDrawn | 16100 | 10 | — | 0230-area.js |
| areaKey | 16111 | 4 | — | 0230-area.js |
| showAreaMode | 16115 | 7 | — | 0230-area.js |
| setAreaMode | 16122 | 11 | — | 0230-area.js |
| revealArea | 16134 | 9 | — | 0230-area.js |
| computeAreaOnly | 16144 | 91 | — | 0230-area.js |
| seriesY | 16237 | 11 | — | 0230-area.js |
| drawArea | 16248 | 88 | — | 0230-area.js |
| fmtK | 16337 | 5 | — | 0230-area.js |
| revState | 16343 | 4 | — | 0230-area.js |
| revUndoable | 16347 | 12 | — | 0230-area.js |
| revRestore | 16359 | 7 | — | 0230-area.js |
| revOpen | 16367 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16386 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16387 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16389 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16394 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16406 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16409 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16424 | 39 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16464 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16471 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16479 | 20 | — | 0240-solids-of-revolution.js |
| areaByPieces | 16501 | 23 | — | 0240-solids-of-revolution.js |
| revConst | 16525 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16535 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16539 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16594 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16596 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16734 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16761 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16844 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16990 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17022 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17035 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17051 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17052 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17054 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17066 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17079 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17086 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17090 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17101 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17307 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17324 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17489 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17507 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17510 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17534 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17554 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17561 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17586 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17599 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17665 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17778 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17813 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17826 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17856 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17878 | 1 | — | 0260-volume.js |
| shapeTo3d | 17880 | 7 | — | 0260-volume.js |
| buildVolume3d | 17887 | 143 | — | 0260-volume.js |
| volumeAuto | 18032 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18044 | 6 | — | 0260-volume.js |
| drawSphere | 18052 | 26 | — | 0260-volume.js |
| clearVolume | 18079 | 8 | — | 0260-volume.js |
| setVolumeShade | 18089 | 15 | — | 0260-volume.js |
| solidNow | 18112 | 7 | — | 0260-volume.js |
| showSolidValues | 18119 | 17 | — | 0260-volume.js |
| solidRefresh | 18137 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18142 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18149 | 30 | — | 0260-volume.js |
| volumeSetup | 18180 | 10 | — | 0260-volume.js |
| realRegion | 18200 | 10 | — | 0260-volume.js |
| findRealRegion | 18210 | 58 | — | 0260-volume.js |
| signChanges | 18269 | 9 | — | 0260-volume.js |
| polar | 18278 | 1 | — | 0260-volume.js |
| regionExpr | 18281 | 6 | — | 0260-volume.js |
| regionNumeric | 18289 | 10 | — | 0260-volume.js |
| regionDigits | 18300 | 1 | — | 0260-volume.js |
| regionExact | 18306 | 1 | — | 0260-volume.js |
| regionIntegral | 18309 | 9 | — | 0260-volume.js |
| aboutValue | 18319 | 1 | — | 0260-volume.js |
| computeVolume | 18322 | 32 | — | 0260-volume.js |
| encOffer | 18357 | 9 | — | 0260-volume.js |
| computeSurface | 18368 | 64 | — | 0260-volume.js |
| encD | 18455 | 1 | — | 0260-volume.js |
| encGrid | 18457 | 5 | — | 0260-volume.js |
| encParts | 18463 | 22 | — | 0260-volume.js |
| encEdge | 18487 | 14 | — | 0260-volume.js |
| nearSimples | 18502 | 12 | — | 0260-volume.js |
| nearSimple | 18514 | 1 | — | 0260-volume.js |
| shiftSq | 18516 | 1 | — | 0260-volume.js |
| encValues | 18518 | 1 | — | 0260-volume.js |
| encRound | 18520 | 39 | — | 0260-volume.js |
| encRect | 18561 | 33 | — | 0260-volume.js |
| encSum | 18596 | 28 | — | 0260-volume.js |
| encNumeric | 18626 | 6 | — | 0260-volume.js |
| encText | 18633 | 12 | — | 0260-volume.js |
| encExpr | 18647 | 13 | — | 0260-volume.js |
| encIntegral | 18662 | 20 | — | 0260-volume.js |
| encRegion | 18685 | 34 | — | 0260-volume.js |
| computeEnclosed | 18720 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18810 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18811 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18824 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18836 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18857 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18859 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18959 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19032 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19049 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19049 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19051 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19058 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19073 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19081 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19087 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19121 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19131 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19143 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19227 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19233 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19242 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19321 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19323 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19332 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19357 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19388 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19454 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19474 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19487 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19498 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19499 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19505 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19563 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19564 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19564 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19565 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19566 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19567 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19568 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19605 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19619 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19620 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19626 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19650 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19659 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19694 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19701 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19704 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19711 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19729 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19733 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19759 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19766 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19771 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19772 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19960 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19973 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20023 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20031 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20047 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20081 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20099 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20100 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20107 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20113 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20125 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20130 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20145 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20164 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20185 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20235 | 10 | — | 0290-3d-plot-1.js |
| labText | 20246 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20249 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20250 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20261 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20276 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20281 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20300 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20315 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20344 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20346 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20348 | 1 | — | 0290-3d-plot-1.js |
| digits | 20350 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20360 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20364 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20371 | 29 | — | 0290-3d-plot-1.js |
| digText | 20401 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20410 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20412 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20414 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20418 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20430 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20510 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20519 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20535 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20542 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20715 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20742 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20771 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20792 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20804 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20817 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20830 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20888 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20891 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20920 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20998 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21029 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21070 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21115 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21122 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21128 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21137 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21142 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21148 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21149 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21150 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21154 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21155 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21156 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21164 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21216 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21240 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21297 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21327 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21360 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21384 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21391 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21450 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21457 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21668 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21687 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21730 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21733 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21734 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21736 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21740 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21746 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21861 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21910 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21930 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22065 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22078 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22135 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22256 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22421 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22464 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22665 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22686 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22688 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22699 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22718 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22749 | 1 | — | 0310-3d-plot-3.js |
| pp | 22751 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22754 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22761 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22771 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22778 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22816 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22856 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22864 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22871 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22901 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22903 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22910 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22927 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22941 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23016 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23131 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23201 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23230 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23283 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23308 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23367 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23379 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23631 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23635 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24422 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24435 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24456 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24487 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24707 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24708 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24710 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24719 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24720 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24722 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24725 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24726 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24732 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24743 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24744 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24757 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24790 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24804 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24824 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24847 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24871 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24892 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24907 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24927 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24953 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24964 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24988 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25001 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25027 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25564 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25570 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25572 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25591 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25649 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25653 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25659 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25667 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25679 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25885 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25888 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25891 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25892 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25893 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25919 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25926 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25938 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25947 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25967 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25990 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25996 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26000 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26019 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26057 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26101 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26135 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26137 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26138 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26144 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26146 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26158 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26171 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26183 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26194 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26213 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26226 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26248 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26255 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26267 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26272 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26317 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26345 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26360 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26397 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26465 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26685 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26710 | 14 | — | 0380-user-definitions.js |
| noteNames | 26725 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26744 | 8 | — | 0380-user-definitions.js |
| noArgument | 26753 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26754 | 27 | — | 0380-user-definitions.js |
| renameDef | 26785 | 9 | — | 0380-user-definitions.js |
| defsNow | 26795 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26801 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26817 | 1 | — | 0380-user-definitions.js |
| openDefs | 26818 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26964 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26972 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26991 | 9 | — | 0390-exchange-rates.js |
| openRates | 27000 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27034 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27044 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27045 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27054 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27065 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27075 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27119 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27140 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27152 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27165 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27178 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27179 | 28 | — | 0400-history-search-selection.js |
| selKey | 27212 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27213 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27237 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27262 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27270 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27299 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27307 | 12 | — | 0400-history-search-selection.js |
| selMore | 27319 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27392 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27397 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27409 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27410 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27426 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27435 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27461 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27487 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27501 | 7 | — | 0410-memory-keys.js |
| showMemory | 27508 | 10 | — | 0410-memory-keys.js |
| memOp | 27524 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27542 | 3 | — | 0410-memory-keys.js |
| memAdd | 27547 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27615 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27629 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27634 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27651 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27661 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27667 | 5 | — | 0420-what-is-new.js |
| closeNews | 27674 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27675 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27731 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27754 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27755 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27758 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27769 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27771 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27800 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27810 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27815 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27824 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27874 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27876 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27892 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27901 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27910 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27928 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27950 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27968 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27977 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27994 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27997 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28003 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28012 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28022 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28033 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28057 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28078 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28079 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28093 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28099 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28105 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28120 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28224 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28231 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28259 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28265 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28274 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28281 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28288 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28290 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28296 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28301 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28306 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28307 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28308 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28317 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28322 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28333 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28340 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28364 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28367 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28384 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28415 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28422 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28425 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28428 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28432 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28443 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28462 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28681 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28699 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28701 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28709 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28712 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28721 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28728 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28735 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28763 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28764 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28768 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28780 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28794 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28856 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28889 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28977 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28990 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29023 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29087 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29089 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29127 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29134 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29136 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29137 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29139 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29139 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29141 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29143 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29146 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29150 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29150 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29152 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29153 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29154 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29156 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29158 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29171 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29175 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29176 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29180 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29239 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29249 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29259 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29357 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29431 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29480 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29554 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29594 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29600 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29658 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29665 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29667 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29687 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29688 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29689 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29691 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29694 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29695 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29741 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29756 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29760 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29766 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29772 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29818 | 1 | — | 0450-conversion.js |
| fuelFrom | 29819 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29822 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29841 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29843 | 5 | — | 0460-statistics-1.js |
| statNum | 29849 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29864 | 5 | — | 0460-statistics-1.js |
| statVal | 29873 | 4 | — | 0460-statistics-1.js |
| statPlain | 29885 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29896 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29908 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29920 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29933 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29940 | 4 | — | 0460-statistics-1.js |
| statMedian | 29950 | 1 | — | 0460-statistics-1.js |
| statSum | 29954 | 5 | — | 0460-statistics-1.js |
| statOne | 29960 | 17 | — | 0460-statistics-1.js |
| allSame | 29980 | 1 | — | 0460-statistics-1.js |
| statLine | 29983 | 17 | — | 0460-statistics-1.js |
| statR2 | 30002 | 10 | — | 0460-statistics-1.js |
| statModels | 30013 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30130 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30143 | 21 | — | 0460-statistics-1.js |
| slipKey | 30192 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30194 | 155 | — | 0460-statistics-1.js |
| importDecode | 30364 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30381 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30402 | 7 | — | 0460-statistics-1.js |
| importParse | 30410 | 33 | — | 0460-statistics-1.js |
| importFailText | 30443 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30454 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30469 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30544 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30568 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30574 | 2 | — | 0460-statistics-1.js |
| noteWord | 30578 | 1 | — | 0460-statistics-1.js |
| noteUses | 30580 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30594 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31268 | 9 | — | 0460-statistics-1.js |
| DISTS | 31278 | 7 | — | 0460-statistics-1.js |
| distCheck | 31287 | 7 | — | 0460-statistics-1.js |
| distPdf | 31295 | 14 | — | 0460-statistics-1.js |
| distMoments | 31330 | 7 | — | 0470-statistics-2.js |
| distRange | 31337 | 8 | — | 0470-statistics-2.js |
| distExpr | 31351 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31368 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31411 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31439 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31455 | 8 | — | 0470-statistics-2.js |
| tickNum | 31463 | 1 | — | 0470-statistics-2.js |
| binStep | 31467 | 10 | — | 0470-statistics-2.js |
| statPoly | 31478 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31499 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31501 | 1 | — | 0470-statistics-2.js |
| statsNow | 31507 | 1 | — | 0470-statistics-2.js |
| statsWith | 31514 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31526 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31549 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31563 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32305 | 5 | — | 0470-statistics-2.js |
| convertPane | 32312 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32319 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32743 | 1 | — | 0480-tools-1.js |
| toolMatches | 32744 | 6 | — | 0480-tools-1.js |
| toolTexts | 32755 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32768 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32777 | 4 | — | 0480-tools-1.js |
| toolMoment | 32786 | 1 | — | 0480-tools-1.js |
| toolCopy | 32787 | 1 | — | 0480-tools-1.js |
| toolKeep | 32788 | 1 | — | 0480-tools-1.js |
| toolMemo | 32790 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32791 | 1 | — | 0480-tools-1.js |
| itApi | 32792 | 8 | — | 0480-tools-1.js |
| loadCAD | 32801 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32807 | 4 | — | 0480-tools-1.js |
| cadApi | 32811 | 12 | — | 0480-tools-1.js |
| openCAD | 32823 | 4 | — | 0480-tools-1.js |
| pickCad | 32829 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32854 | 8 | — | 0480-tools-1.js |
| cadArrived | 32862 | 26 | — | 0480-tools-1.js |
| loadAR | 32889 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32892 | 4 | — | 0480-tools-1.js |
| arApi | 32898 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32905 | 3 | — | 0480-tools-1.js |
| loadTech | 32911 | 4 | — | 0480-tools-1.js |
| jsonOf | 32915 | 1 | — | 0480-tools-1.js |
| techApi | 32916 | 23 | — | 0480-tools-1.js |
| openTech | 32939 | 3 | — | 0480-tools-1.js |
| openToolLine | 32943 | 1 | — | 0480-tools-1.js |
| itKindOf | 32948 | 15 | — | 0480-tools-1.js |
| itWork | 32963 | 4 | — | 0480-tools-1.js |
| itPreview | 32968 | 8 | — | 0480-tools-1.js |
| itCommit | 32977 | 11 | — | 0480-tools-1.js |
| updateItBand | 32991 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33007 | 3 | — | 0480-tools-1.js |
| useTool | 33010 | 11 | — | 0480-tools-1.js |
| toolRow | 33021 | 5 | — | 0480-tools-1.js |
| openTools | 33026 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33092 | 2 | — | 0480-tools-1.js |
| PV | 33095 | 23 | — | 0480-tools-1.js |
| PHYS | 33120 | 144 | — | 0480-tools-1.js |
| sigDigits | 33265 | 8 | — | 0480-tools-1.js |
| sigRound | 33275 | 13 | — | 0480-tools-1.js |
| unitShow | 33289 | 1 | — | 0480-tools-1.js |
| supNum | 33290 | 1 | — | 0480-tools-1.js |
| unitDim | 33293 | 8 | — | 0480-tools-1.js |
| closedExpr | 33304 | 1 | — | 0480-tools-1.js |
| physValue | 33305 | 16 | — | 0480-tools-1.js |
| physParse | 33322 | 6 | — | 0480-tools-1.js |
| physSolve | 33329 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33371 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33566 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33567 | 1 | — | 0480-tools-1.js |
| prRng | 33570 | 5 | — | 0480-tools-1.js |
| prGcd | 33575 | 1 | — | 0480-tools-1.js |
| prQ | 33576 | 1 | — | 0480-tools-1.js |
| prQtext | 33577 | 1 | — | 0480-tools-1.js |
| prPoly | 33580 | 9 | — | 0480-tools-1.js |
| prMake | 33590 | 75 | — | 0480-tools-1.js |
| prSteps | 33666 | 1 | — | 0480-tools-1.js |
| prAsk | 33667 | 6 | — | 0480-tools-1.js |
| prAnswer | 33674 | 8 | — | 0480-tools-1.js |
| prParts | 33683 | 7 | — | 0480-tools-1.js |
| prJudge | 33691 | 23 | — | 0480-tools-1.js |
| prHint | 33715 | 11 | — | 0480-tools-1.js |
| prRedo | 33726 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33727 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33728 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33732 | 2 | — | 0480-tools-1.js |
| prIsIT | 33734 | 1 | — | 0480-tools-1.js |
| prSub | 33735 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33736 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33737 | 76 | — | 0480-tools-1.js |
| prAskIT | 33813 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33839 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33851 | 18 | — | 0480-tools-1.js |
| prHintIT | 33870 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33898 | 32 | — | 0480-tools-1.js |
| itGoName | 34046 | 6 | — | 0490-tools-2.js |
| itGo | 34052 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34057 | 23 | — | 0490-tools-2.js |
| openITIndex | 34080 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34094 | 13 | — | 0490-tools-2.js |
| prPrint | 34107 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34117 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34227 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34311 | 1 | — | 0490-tools-2.js |
| cardOf | 34320 | 1 | — | 0490-tools-2.js |
| levelName | 34321 | 1 | — | 0490-tools-2.js |
| openLearn | 34322 | 30 | — | 0490-tools-2.js |
| cardGraph | 34353 | 37 | — | 0490-tools-2.js |
| cardExample | 34394 | 18 | — | 0490-tools-2.js |
| cardSection | 34412 | 1 | — | 0490-tools-2.js |
| symLearned | 34429 | 1 | — | 0490-tools-2.js |
| symDictInto | 34430 | 26 | — | 0490-tools-2.js |
| symExample | 34460 | 7 | — | 0490-tools-2.js |
| symSlider | 34468 | 28 | — | 0490-tools-2.js |
| openSymCard | 34497 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34524 | 33 | — | 0490-tools-2.js |
| openCard | 34558 | 34 | — | 0490-tools-2.js |
| autoArgs | 34593 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34603 | 27 | — | 0490-tools-2.js |
| keyWhere | 34634 | 8 | — | 0490-tools-2.js |
| howShown | 34642 | 1 | — | 0490-tools-2.js |
| howGo | 34643 | 1 | — | 0490-tools-2.js |
| howRow | 34644 | 9 | — | 0490-tools-2.js |
| cardForLine | 34654 | 24 | — | 0490-tools-2.js |
| cardKeys | 34679 | 1 | — | 0490-tools-2.js |
| cardHow | 34684 | 7 | — | 0490-tools-2.js |
| lsE | 34692 | 1 | — | 0490-tools-2.js |
| lsS | 34693 | 1 | — | 0490-tools-2.js |
| ownText | 34695 | 1 | — | 0490-tools-2.js |
| lessonFill | 34706 | 10 | — | 0490-tools-2.js |
| prHow | 34718 | 1 | — | 0490-tools-2.js |
| unitSheet | 34721 | 10 | — | 0490-tools-2.js |
| newestLine | 34734 | 1 | — | 0490-tools-2.js |
| openToolId | 34735 | 1 | — | 0490-tools-2.js |
| open3dTry | 34736 | 7 | — | 0490-tools-2.js |
| needLine | 34743 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34744 | 36 | — | 0490-tools-2.js |
| openAppCard | 34780 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34799 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34804 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34812 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34824 | 8 | — | 0500-lists.js |
| openLists | 34832 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34842 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34909 | 2 | — | 0510-result-actions.js |
| copyActs | 34911 | 1 | — | 0510-result-actions.js |
| valueSheet | 34912 | 6 | — | 0510-result-actions.js |
| resultSheet | 34926 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34939 | 7 | — | 0510-result-actions.js |
| keepResult | 34953 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35127 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35335 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35377 | 1 | — | 0520-settings.js |
| updateChips | 35378 | 12 | — | 0520-settings.js |
| fitBar | 35398 | 6 | — | 0520-settings.js |
| fitEntry | 35418 | 15 | — | 0520-settings.js |
| fieldInSight | 35434 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35444 | 10 | — | 0520-settings.js |
| precisionOther | 35455 | 6 | — | 0520-settings.js |
| cycle | 35461 | 7 | — | 0520-settings.js |
| quickNow | 35472 | 1 | — | 0520-settings.js |
| quickSheet | 35473 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35495 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35517 | 5 | — | 0530-about.js |
| shareApp | 35523 | 6 | — | 0530-about.js |
| sendFeedback | 35531 | 9 | — | 0530-about.js |
| openAbout | 35540 | 51 | — | 0530-about.js |
| loadLicenses | 35592 | 10 | — | 0530-about.js |
| openLicenses | 35602 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35632 | 1 | — | 0540-pro.js |
| proPrompt | 35638 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35675 | 5 | — | 0540-pro.js |
| openTerms | 35683 | 1 | — | 0540-pro.js |
| cautionLine | 35689 | 4 | — | 0540-pro.js |
| joinSentences | 35694 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35699 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35711 | 1 | — | 0540-pro.js |
| PRO_LINE | 35713 | 24 | — | 0540-pro.js |
| PRO_INFO | 35738 | 32 | — | 0540-pro.js |
| proFeatures | 35774 | 7 | — | 0540-pro.js |
| proIco | 35804 | 6 | — | 0540-pro.js |
| freeFeatures | 35811 | 6 | — | 0540-pro.js |
| openPro | 35817 | 7 | — | 0540-pro.js |
| proStrip | 35828 | 18 | — | 0540-pro.js |
| fillPro | 35846 | 78 | — | 0540-pro.js |
| buyPro | 35924 | 4 | — | 0540-pro.js |
| restorePro | 35928 | 5 | — | 0540-pro.js |
| proChanged | 35934 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35950 | 30 | — | 0550-export.js |
| plainNumber | 35985 | 4 | — | 0550-export.js |
| clearHistImport | 35997 | 4 | histImport | 0550-export.js |
| importHistory | 36001 | 6 | histImport | 0550-export.js |
| csvContext | 36022 | 6 | — | 0550-export.js |
| readContext | 36028 | 13 | — | 0550-export.js |
| mapSnapshot | 36041 | 1 | — | 0550-export.js |
| fitFormOk | 36046 | 1 | — | 0550-export.js |
| histArith | 36047 | 1 | — | 0550-export.js |
| histValueOk | 36048 | 1 | — | 0550-export.js |
| saysExact | 36051 | 1 | — | 0550-export.js |
| keptValueOk | 36052 | 1 | — | 0550-export.js |
| histDec | 36060 | 1 | — | 0550-export.js |
| histKindCell | 36068 | 1 | — | 0550-export.js |
| histValueCell | 36076 | 1 | — | 0550-export.js |
| histSolFits | 36079 | 9 | — | 0550-export.js |
| histValueFits | 36091 | 21 | — | 0550-export.js |
| histToolFromFile | 36116 | 15 | — | 0550-export.js |
| exprForm | 36135 | 1 | — | 0550-export.js |
| histKeyExpr | 36136 | 1 | — | 0550-export.js |
| histFromComma | 36138 | 7 | — | 0550-export.js |
| histFromFile | 36149 | 6 | — | 0550-export.js |
| histExprFromFile | 36158 | 4 | — | 0550-export.js |
| histMinute | 36164 | 1 | — | 0550-export.js |
| histFileSame | 36177 | 23 | — | 0550-export.js |
| histAnswerKey | 36203 | 6 | — | 0550-export.js |
| histSameLine | 36212 | 2 | — | 0550-export.js |
| renumberRead | 36218 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36233 | 6 | — | 0550-export.js |
| parseHistoryFile | 36240 | 94 | — | 0550-export.js |
| histCsvKey | 36359 | 1 | — | 0550-export.js |
| readHistoryFile | 36368 | 85 | histPinned | 0550-export.js |
| historyFileText | 36457 | 1 | — | 0550-export.js |
| exportHistory | 36460 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36491 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36496 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36504 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36514 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36520 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36529 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36547 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36577 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36600 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36607 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36643 | 7 | — | 0570-back-pause.js |
| resetKeys | 36654 | 5 | — | 0570-back-pause.js |
| resetSheet | 36659 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36684 | 12 | — | 0570-back-pause.js |
| undoReady | 36698 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36702 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36704 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36707 | 7 | — | 0570-back-pause.js |
| resetAll | 36714 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36744 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36753 | 23 | — | 0570-back-pause.js |
| defsOf | 36776 | 1 | — | 0570-back-pause.js |
| namesGone | 36778 | 10 | — | 0570-back-pause.js |
| putBackLater | 36791 | 7 | — | 0570-back-pause.js |
| lostSheet | 36800 | 10 | — | 0570-back-pause.js |
| resetUndo | 36810 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36871 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36880 | 4 | — | 0570-back-pause.js |
| plainObj | 36884 | 1 | — | 0570-back-pause.js |
| keptInner | 36886 | 1 | — | 0570-back-pause.js |
| nameOk | 36888 | 1 | — | 0570-back-pause.js |
| textOk | 36889 | 1 | — | 0570-back-pause.js |
| defVarOk | 36890 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36891 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36894 | 2 | — | 0570-back-pause.js |
| backupValue | 36897 | 57 | — | 0570-back-pause.js |
| backupCheck | 36957 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37006 | 4 | — | 0570-back-pause.js |
| utf8Size | 37031 | 10 | — | 0570-back-pause.js |
| megabytes | 37041 | 1 | — | 0570-back-pause.js |
| groupedInt | 37042 | 1 | — | 0570-back-pause.js |
| backupOver | 37044 | 35 | — | 0570-back-pause.js |
| backupData | 37080 | 24 | — | 0570-back-pause.js |
| backupExport | 37104 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37141 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37155 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37173 | 13 | — | 0570-back-pause.js |
| backupArrived | 37187 | 7 | — | 0570-back-pause.js |
| backupSheet | 37195 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37225 | 1 | — | 0570-back-pause.js |
| defineEach | 37227 | 13 | — | 0570-back-pause.js |
| backupApply | 37240 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37291 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37292 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37325 | 3 | — | 0580-boot.js |
| activeSkin | 37328 | 1 | — | 0580-boot.js |
| skinFace | 37330 | 6 | — | 0580-boot.js |
| openSettingAt | 37337 | 8 | — | 0580-boot.js |
| openThemes | 37346 | 5 | — | 0580-boot.js |
| closeSkinTip | 37356 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37357 | 21 | skinTip | 0580-boot.js |
| tellBars | 37381 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37391 | 7 | — | 0580-boot.js |
| addKeyHint | 37399 | 4 | — | 0580-boot.js |
| syncKeyHints | 37403 | 6 | — | 0580-boot.js |
| fitKeyHints | 37411 | 13 | — | 0580-boot.js |
| applyTheme | 37425 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37456 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37480 | 19 | — | 0580-boot.js |
| chooseLanguage | 37502 | 5 | — | 0580-boot.js |
| langAutoLabel | 37508 | 5 | — | 0580-boot.js |
| langAutoNote | 37513 | 1 | — | 0580-boot.js |
| setLanguage | 37514 | 25 | — | 0580-boot.js |
| boot | 37563 | 29 | — | 0580-boot.js |
| startupMark | 37597 | 8 | — | 0580-boot.js |
| startEngine | 37605 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
