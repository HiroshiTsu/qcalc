# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,414、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23387 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31315 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30346 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24779 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5386 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23131 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26217 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32071 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28214 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13927 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34879 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16854 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25431 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22216 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9234 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33123 | 187 | tools | 0480-tools-1.js |
| build3d | 19525 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21209 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20294 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17077 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22008 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11631 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29946 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26570 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32872 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16597 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17640 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4859 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16349 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14629 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11799 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28448 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10973 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26742 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8351 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26870 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30219 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12750 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37042 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5350 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5350 | 3 | 2 | commit, commitWork |
| skinTip | 37107 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5350 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12184 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12750 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35746 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3518 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27652 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35259 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5350 | 2 | 1 | commitWork |
| flashTimer | 5673 | 2 | 1 | flashRecorded |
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
| lowScreen | 3344 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3345 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3379 | 1 | — | 0086-key-modes.js |
| kmParen | 3381 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3387 | 5 | — | 0086-key-modes.js |
| kmBuild | 3392 | 12 | — | 0086-key-modes.js |
| kmTitle | 3404 | 1 | — | 0086-key-modes.js |
| kmChoose | 3405 | 5 | — | 0086-key-modes.js |
| kmSet | 3410 | 4 | — | 0086-key-modes.js |
| kmSync | 3415 | 22 | — | 0086-key-modes.js |
| kmLeave | 3438 | 1 | — | 0086-key-modes.js |
| focusExpr | 3439 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3452 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3471 | 9 | — | 0090-elements-2.js |
| givenExpr | 3487 | 21 | — | 0090-elements-2.js |
| normalizeField | 3508 | 7 | — | 0090-elements-2.js |
| noteField | 3525 | 9 | — | 0090-elements-2.js |
| stepField | 3534 | 13 | — | 0090-elements-2.js |
| syncTyping | 3549 | 1 | — | 0090-elements-2.js |
| exprChanged | 3550 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3571 | 1 | — | 0090-elements-2.js |
| asRead | 3572 | 1 | — | 0090-elements-2.js |
| treeProblem | 3574 | 17 | — | 0090-elements-2.js |
| isOpen | 3592 | 1 | — | 0090-elements-2.js |
| updateMathView | 3596 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3626 | 9 | — | 0090-elements-2.js |
| mathMarks | 3638 | 9 | — | 0090-elements-2.js |
| naturalSource | 3651 | 8 | — | 0090-elements-2.js |
| revealAt | 3659 | 10 | — | 0090-elements-2.js |
| revealIn | 3670 | 5 | — | 0090-elements-2.js |
| inputNotes | 3707 | 75 | — | 0090-elements-2.js |
| withNotes | 3784 | 10 | — | 0090-elements-2.js |
| previewFor | 3796 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3821 | 9 | — | 0090-elements-2.js |
| previewRefs | 3833 | 9 | — | 0090-elements-2.js |
| runPreview | 3842 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3879 | 16 | — | 0090-elements-2.js |
| shownText | 3896 | 6 | — | 0090-elements-2.js |
| displayResult | 3902 | 6 | — | 0090-elements-2.js |
| copyResultText | 3910 | 5 | — | 0090-elements-2.js |
| latexOf | 3918 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3952 | 20 | — | 0090-elements-2.js |
| ungroupText | 3974 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3980 | 4 | — | 0090-elements-2.js |
| resultText | 3984 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3995 | 40 | — | 0090-elements-2.js |
| supText | 4048 | 1 | — | 0090-elements-2.js |
| topApprox | 4050 | 13 | — | 0090-elements-2.js |
| resultLines | 4064 | 7 | — | 0090-elements-2.js |
| hasUnits | 4072 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4078 | 7 | — | 0090-elements-2.js |
| numberNodes | 4088 | 41 | — | 0090-elements-2.js |
| plainInto | 4130 | 14 | — | 0090-elements-2.js |
| groupText | 4150 | 14 | — | 0090-elements-2.js |
| mathWords | 4168 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4232 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4263 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4300 | 7 | — | 0090-elements-2.js |
| showResult | 4307 | 20 | — | 0090-elements-2.js |
| showReply | 4327 | 1 | — | 0090-elements-2.js |
| fitLines | 4330 | 33 | — | 0090-elements-2.js |
| isMathWord | 4366 | 1 | — | 0090-elements-2.js |
| mathResult | 4369 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4580 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4581 | 6 | — | 0090-elements-2.js |
| kindText | 4619 | 7 | — | 0090-elements-2.js |
| localMessage | 4628 | 15 | — | 0090-elements-2.js |
| sayable | 4651 | 1 | — | 0090-elements-2.js |
| POLE | 4652 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4653 | 1 | — | 0090-elements-2.js |
| typedCall | 4655 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4659 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4670 | 1 | — | 0100-giac-1.js |
| casKind | 4674 | 4 | — | 0100-giac-1.js |
| lateReply | 4678 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4680 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4691 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4692 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4702 | 7 | — | 0100-giac-1.js |
| casHint | 4710 | 13 | — | 0100-giac-1.js |
| casLoad | 4726 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4730 | 9 | — | 0100-giac-1.js |
| casFailText | 4741 | 1 | — | 0100-giac-1.js |
| casPlain | 4748 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4749 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4754 | 6 | — | 0100-giac-1.js |
| casChecks | 4763 | 1 | — | 0100-giac-1.js |
| casSame | 4764 | 1 | — | 0100-giac-1.js |
| casClose | 4764 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4765 | 1 | — | 0100-giac-1.js |
| casCheck | 4765 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4772 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4802 | 21 | — | 0100-giac-1.js |
| casAngled | 4828 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4834 | 12 | — | 0100-giac-1.js |
| casSigned | 4849 | 9 | — | 0100-giac-1.js |
| casTry | 4859 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5005 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5028 | 64 | — | 0100-giac-1.js |
| whyNone | 5093 | 6 | — | 0100-giac-1.js |
| topArgs | 5100 | 10 | — | 0100-giac-1.js |
| orderNote | 5112 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5115 | 1 | — | 0100-giac-1.js |
| engineForm | 5116 | 1 | — | 0100-giac-1.js |
| exactAgain | 5127 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5138 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5176 | 15 | — | 0100-giac-1.js |
| quantityName | 5191 | 1 | — | 0100-giac-1.js |
| dimText | 5193 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5205 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5210 | 25 | — | 0100-giac-1.js |
| showPreview | 5243 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5255 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5256 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5257 | 36 | — | 0100-giac-1.js |
| inchHint | 5296 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5307 | 1 | — | 0100-giac-1.js |
| symbolNote | 5310 | 21 | — | 0100-giac-1.js |
| inchNote | 5331 | 11 | — | 0100-giac-1.js |
| cutMessage | 5343 | 6 | — | 0100-giac-1.js |
| commit | 5367 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5383 | 3 | — | 0100-giac-1.js |
| commitWork | 5386 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5667 | 1 | — | 0100-giac-1.js |
| keptStale | 5668 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5670 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5674 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5684 | 12 | — | 0100-giac-1.js |
| keepLine | 5696 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5737 | 20 | — | 0100-giac-1.js |
| releaseKept | 5759 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5791 | 1 | — | 0100-giac-1.js |
| keptCut | 5798 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5849 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5874 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5884 | 16 | — | 0100-giac-1.js |
| definitionMade | 5900 | 24 | — | 0100-giac-1.js |
| setInput | 5924 | 12 | — | 0100-giac-1.js |
| hasAns | 5942 | 1 | — | 0110-giac-2.js |
| ansResolved | 5943 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5964 | 7 | — | 0110-giac-2.js |
| announce | 5996 | 7 | — | 0110-giac-2.js |
| formBoxes | 6029 | 1 | — | 0110-giac-2.js |
| cfRow | 6031 | 1 | — | 0110-giac-2.js |
| cfCol | 6032 | 1 | — | 0110-giac-2.js |
| cfOp | 6033 | 1 | — | 0110-giac-2.js |
| cfBig | 6034 | 1 | — | 0110-giac-2.js |
| cfT | 6035 | 1 | — | 0110-giac-2.js |
| cfLbl | 6036 | 1 | — | 0110-giac-2.js |
| textWidth | 6136 | 1 | — | 0110-giac-2.js |
| cfTeX | 6138 | 1 | — | 0110-giac-2.js |
| renderTeX | 6139 | 4 | — | 0110-giac-2.js |
| scanBox | 6147 | 11 | — | 0110-giac-2.js |
| boxText | 6159 | 5 | — | 0110-giac-2.js |
| asUnknown | 6167 | 5 | — | 0110-giac-2.js |
| formUnknown | 6175 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6177 | 9 | — | 0110-giac-2.js |
| formVar | 6187 | 5 | — | 0110-giac-2.js |
| formValue | 6192 | 10 | — | 0110-giac-2.js |
| eqNames | 6203 | 4 | — | 0110-giac-2.js |
| countEq | 6207 | 1 | — | 0110-giac-2.js |
| formProblems | 6209 | 36 | — | 0110-giac-2.js |
| formMissing | 6246 | 9 | — | 0110-giac-2.js |
| openForm | 6256 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6379 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6441 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6465 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6515 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6519 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6554 | 7 | — | 0110-giac-2.js |
| showCellPos | 6561 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6566 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6595 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6605 | 1 | — | 0110-giac-2.js |
| buildEquations | 6606 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6640 | 2 | — | 0110-giac-2.js |
| removeEquation | 6642 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6653 | 6 | — | 0110-giac-2.js |
| eqSide | 6660 | 5 | — | 0110-giac-2.js |
| solveExpr | 6665 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6679 | 4 | — | 0110-giac-2.js |
| closeForm | 6683 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6695 | 4 | — | 0110-giac-2.js |
| focusBox | 6702 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6711 | 11 | — | 0110-giac-2.js |
| formEnter | 6725 | 17 | — | 0110-giac-2.js |
| formChanged | 6742 | 68 | — | 0110-giac-2.js |
| revealResult | 6814 | 14 | — | 0110-giac-2.js |
| formInsert | 6829 | 17 | — | 0110-giac-2.js |
| formCalculate | 6846 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6879 | 8 | — | 0110-giac-2.js |
| formRestore | 6887 | 8 | — | 0110-giac-2.js |
| formRemember | 6896 | 19 | — | 0110-giac-2.js |
| keepDraft | 6918 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6923 | 5 | — | 0110-giac-2.js |
| formStep | 6929 | 14 | — | 0110-giac-2.js |
| formClear | 6943 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6954 | 23 | — | 0110-giac-2.js |
| matrixCells | 6978 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6988 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7001 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7018 | 11 | — | 0110-giac-2.js |
| pasteValue | 7031 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7039 | 10 | — | 0110-giac-2.js |
| pastedValues | 7050 | 12 | — | 0110-giac-2.js |
| pasteText | 7064 | 6 | — | 0110-giac-2.js |
| clipApi | 7073 | 1 | — | 0110-giac-2.js |
| clipShow | 7076 | 4 | — | 0110-giac-2.js |
| clipLook | 7080 | 8 | — | 0110-giac-2.js |
| clipPaste | 7088 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7101 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7168 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7177 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7206 | 27 | — | 0110-giac-2.js |
| parseBlock | 7233 | 17 | — | 0110-giac-2.js |
| formPaste | 7250 | 42 | — | 0110-giac-2.js |
| splitTop | 7294 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7305 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7348 | 9 | — | 0110-giac-2.js |
| hasX | 7363 | 1 | — | 0110-giac-2.js |
| r6 | 7364 | 1 | — | 0110-giac-2.js |
| eqVars | 7365 | 4 | — | 0110-giac-2.js |
| formGraphable | 7369 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7389 | 12 | — | 0110-giac-2.js |
| around | 7401 | 1 | — | 0110-giac-2.js |
| pairText | 7402 | 1 | — | 0110-giac-2.js |
| formGraph | 7403 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7487 | 11 | — | 0120-giac-3.js |
| plotSystem | 7499 | 15 | — | 0120-giac-3.js |
| matrixRows | 7525 | 15 | — | 0120-giac-3.js |
| graphRoute | 7540 | 39 | — | 0120-giac-3.js |
| graphOf | 7579 | 23 | — | 0120-giac-3.js |
| graphLabel | 7603 | 2 | — | 0120-giac-3.js |
| plottable | 7610 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7619 | 1 | — | 0120-giac-3.js |
| beforeClose | 7621 | 4 | — | 0120-giac-3.js |
| selectBox | 7627 | 17 | — | 0120-giac-3.js |
| firstPart | 7646 | 1 | — | 0120-giac-3.js |
| referenceParts | 7660 | 1 | — | 0120-giac-3.js |
| referenceText | 7661 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7662 | 1 | — | 0120-giac-3.js |
| lineRefs | 7664 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7665 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7692 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7713 | 22 | — | 0120-giac-3.js |
| putAns | 7739 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7750 | 1 | — | 0120-giac-3.js |
| isOwnName | 7761 | 1 | — | 0120-giac-3.js |
| ansApart | 7762 | 1 | — | 0120-giac-3.js |
| ansFixed | 7763 | 12 | — | 0120-giac-3.js |
| ansNot | 7775 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7789 | 1 | — | 0120-giac-3.js |
| hasConstant | 7820 | 4 | — | 0120-giac-3.js |
| rowValue | 7825 | 9 | — | 0120-giac-3.js |
| insertText | 7837 | 1 | — | 0120-giac-3.js |
| wrapValue | 7838 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7841 | 7 | — | 0120-giac-3.js |
| roundHowText | 7849 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7855 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7861 | 1 | — | 0120-giac-3.js |
| sureZeros | 7866 | 5 | — | 0120-giac-3.js |
| farFrom | 7872 | 8 | — | 0120-giac-3.js |
| halfUlp | 7881 | 1 | — | 0120-giac-3.js |
| keptValue | 7889 | 8 | — | 0120-giac-3.js |
| applyUnc | 7899 | 1 | — | 0120-giac-3.js |
| settlePM | 7904 | 1 | — | 0120-giac-3.js |
| settleUnc | 7909 | 23 | — | 0120-giac-3.js |
| pmRight | 7949 | 1 | — | 0120-giac-3.js |
| lossKind | 7950 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7965 | 1 | — | 0120-giac-3.js |
| lossFound | 7969 | 18 | — | 0120-giac-3.js |
| settleLoss | 7989 | 35 | — | 0120-giac-3.js |
| lossPreview | 8026 | 6 | — | 0120-giac-3.js |
| decParts | 8034 | 1 | — | 0120-giac-3.js |
| sigDigits | 8036 | 1 | — | 0120-giac-3.js |
| roundSig | 8038 | 1 | — | 0120-giac-3.js |
| decAgree | 8040 | 1 | — | 0120-giac-3.js |
| curPrecision | 8042 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8046 | 1 | — | 0120-giac-3.js |
| ansBack | 8062 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8080 | 1 | — | 0120-giac-3.js |
| bigGet | 8086 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8089 | 1 | — | 0120-giac-3.js |
| bigTried | 8090 | 1 | — | 0120-giac-3.js |
| hpGet | 8091 | 1 | — | 0120-giac-3.js |
| selUnc | 8095 | 5 | — | 0120-giac-3.js |
| lineUsable | 8101 | 1 | — | 0120-giac-3.js |
| refApprox | 8103 | 7 | — | 0120-giac-3.js |
| refineRefs | 8114 | 36 | — | 0120-giac-3.js |
| askExact | 8156 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8164 | 10 | — | 0120-giac-3.js |
| knowSure | 8176 | 26 | — | 0120-giac-3.js |
| sureRefs | 8203 | 6 | — | 0120-giac-3.js |
| lineAgain | 8214 | 1 | — | 0120-giac-3.js |
| ungrouped | 8215 | 1 | — | 0120-giac-3.js |
| bigExact | 8216 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8257 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8269 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8275 | 4 | — | 0120-giac-3.js |
| insertResult | 8280 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8318 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8327 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8329 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8335 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8336 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8344 | 1 | — | 0120-giac-3.js |
| renderHistory | 8352 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8391 | 4 | — | 0120-giac-3.js |
| drawOlder | 8395 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8410 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8414 | 12 | — | 0120-giac-3.js |
| historyItem | 8427 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8490 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8516 | 16 | — | 0120-giac-3.js |
| oneItems | 8539 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8540 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8541 | 11 | — | 0120-giac-3.js |
| oneLines | 8552 | 14 | — | 0120-giac-3.js |
| edgeFade | 8568 | 6 | — | 0120-giac-3.js |
| fadeSel | 8578 | 1 | — | 0120-giac-3.js |
| fadesIn | 8579 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8592 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8604 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8635 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8687 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8688 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8696 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8731 | 1 | — | 0120-giac-3.js |
| historyMenu | 8732 | 93 | — | 0120-giac-3.js |
| functionOfX | 8828 | 8 | — | 0120-giac-3.js |
| outerParens | 8837 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8856 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8915 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8925 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8935 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8948 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8952 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8964 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8966 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8979 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8982 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9002 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9008 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9009 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9016 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9046 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9047 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9051 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9069 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9187 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9234 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9425 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9487 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9522 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9543 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10657 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10671 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10674 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10680 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10681 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10698 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10702 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10703 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10715 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10725 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10787 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10827 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10957 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10999 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11006 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11007 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11019 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11020 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11021 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11022 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11028 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11054 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11065 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11079 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11145 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11187 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11196 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11205 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11214 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11224 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11238 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11254 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11259 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11271 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11272 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11274 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11277 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11283 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11296 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11297 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11299 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11306 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11324 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11335 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11340 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11354 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11370 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11377 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11385 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11386 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11435 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11437 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11481 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11499 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11507 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11528 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11529 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11542 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11558 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11592 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11606 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11613 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11614 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11626 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11631 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11791 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11801 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11819 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11828 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11849 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11855 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11876 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11882 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11892 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11907 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11939 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11944 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11983 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12013 | 4 | — | 0150-a-line-of-the.js |
| layers | 12017 | 17 | — | 0150-a-line-of-the.js |
| panel | 12036 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12081 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12156 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12164 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12185 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12190 | 14 | — | 0160-examples.js |
| runStarter | 12204 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12214 | 1 | — | 0160-examples.js |
| useExample | 12356 | 5 | — | 0160-examples.js |
| openExamples | 12361 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12395 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12435 | 7 | — | 0170-catalogs.js |
| catName | 12479 | 1 | — | 0170-catalogs.js |
| openCatalog | 12598 | 73 | — | 0170-catalogs.js |
| localName | 12676 | 6 | — | 0170-catalogs.js |
| catalogRow | 12682 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12723 | 11 | — | 0170-catalogs.js |
| useItem | 12734 | 5 | — | 0170-catalogs.js |
| unitText | 12776 | 5 | — | 0170-catalogs.js |
| loadSugData | 12781 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12788 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12816 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12832 | 15 | — | 0170-catalogs.js |
| unitsIn | 12849 | 14 | — | 0170-catalogs.js |
| unitNote | 12863 | 1 | — | 0170-catalogs.js |
| conversionChips | 12898 | 13 | — | 0170-catalogs.js |
| nameChips | 12913 | 40 | — | 0170-catalogs.js |
| unitCategory | 12954 | 4 | — | 0170-catalogs.js |
| showSuggest | 12958 | 11 | — | 0170-catalogs.js |
| applySuggest | 12970 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12991 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13033 | 62 | — | 0170-catalogs.js |
| argContext | 13101 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13119 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13156 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13184 | 1 | — | 0180-plot.js |
| topParts | 13186 | 12 | — | 0180-plot.js |
| topEquals | 13199 | 9 | — | 0180-plot.js |
| polarText | 13209 | 1 | — | 0180-plot.js |
| lineItems | 13211 | 28 | — | 0180-plot.js |
| equal2dKey | 13243 | 1 | — | 0180-plot.js |
| equal2dFor | 13244 | 9 | — | 0180-plot.js |
| plotItems | 13253 | 7 | — | 0180-plot.js |
| itemDefines | 13263 | 1 | — | 0180-plot.js |
| boxKind | 13278 | 1 | — | 0180-plot.js |
| tRange | 13280 | 1 | — | 0180-plot.js |
| sampleCurve | 13282 | 27 | — | 0180-plot.js |
| marchCells | 13311 | 48 | — | 0180-plot.js |
| gridAxis | 13359 | 1 | — | 0180-plot.js |
| computeImplicit | 13361 | 50 | — | 0180-plot.js |
| implicitWindow | 13412 | 8 | — | 0180-plot.js |
| shownExpr | 13423 | 1 | — | 0180-plot.js |
| setItems | 13424 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13464 | 1 | — | 0190-sliders.js |
| sliderLetters | 13466 | 10 | — | 0190-sliders.js |
| withSliders | 13477 | 4 | — | 0190-sliders.js |
| sliderOf | 13484 | 9 | — | 0190-sliders.js |
| sliderSet | 13493 | 5 | — | 0190-sliders.js |
| sliderValues | 13498 | 5 | — | 0190-sliders.js |
| sliderShown | 13503 | 1 | — | 0190-sliders.js |
| sliderBox | 13506 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13634 | 22 | — | 0190-sliders.js |
| sliderGif | 13658 | 39 | — | 0190-sliders.js |
| frameWithBand | 13698 | 12 | — | 0190-sliders.js |
| closedCurve | 13712 | 6 | — | 0190-sliders.js |
| selfCrossings | 13724 | 35 | — | 0190-sliders.js |
| crossesItself | 13759 | 38 | — | 0190-sliders.js |
| overlapShare | 13800 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13836 | 1 | — | 0190-sliders.js |
| curveValue | 13837 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13853 | 23 | — | 0190-sliders.js |
| computeCurves | 13876 | 12 | — | 0190-sliders.js |
| curvesBox | 13889 | 8 | — | 0190-sliders.js |
| drawCurves | 13897 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13917 | 10 | — | 0190-sliders.js |
| openPlot | 13927 | 211 | — | 0190-sliders.js |
| openPlotWith | 14146 | 30 | — | 0190-sliders.js |
| askEngine | 14181 | 4 | — | 0190-sliders.js |
| askNumber | 14190 | 4 | — | 0190-sliders.js |
| askText | 14196 | 1 | — | 0190-sliders.js |
| withoutC | 14200 | 8 | — | 0190-sliders.js |
| applyPending | 14209 | 45 | — | 0190-sliders.js |
| compute | 14254 | 98 | — | 0190-sliders.js |
| autoView | 14352 | 50 | — | 0190-sliders.js |
| ctlRoom | 14403 | 4 | — | 0190-sliders.js |
| withoutRoom | 14408 | 5 | — | 0190-sliders.js |
| gifRoom | 14414 | 5 | — | 0190-sliders.js |
| niceStep | 14419 | 6 | — | 0190-sliders.js |
| fmt | 14426 | 7 | — | 0190-sliders.js |
| gridValues | 14435 | 8 | — | 0190-sliders.js |
| viewOk | 14444 | 4 | — | 0190-sliders.js |
| draw | 14448 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14559 | 27 | — | 0190-sliders.js |
| shortValue | 14588 | 10 | — | 0190-sliders.js |
| zoom | 14598 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14629 | 134 | — | 0190-sliders.js |
| showPoint | 14763 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14789 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14837 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14838 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14843 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14859 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14863 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14864 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14879 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14908 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14918 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14939 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15002 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15013 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15024 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15034 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15060 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15076 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15097 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15104 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15111 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15130 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15150 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15163 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15192 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15197 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15218 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15220 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15240 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15263 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15269 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15276 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15295 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15326 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15338 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15351 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15353 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15358 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15364 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15365 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15367 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15368 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15375 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15386 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15414 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15482 | 62 | — | 0230-area.js |
| syncAreaBox | 15545 | 8 | — | 0230-area.js |
| setAreaOpen | 15555 | 11 | — | 0230-area.js |
| revToggled | 15568 | 11 | — | 0230-area.js |
| revFailed | 15587 | 6 | — | 0230-area.js |
| revLit | 15593 | 1 | — | 0230-area.js |
| revTo3d | 15594 | 25 | — | 0230-area.js |
| revHint | 15621 | 13 | — | 0230-area.js |
| revReady | 15636 | 7 | — | 0230-area.js |
| buildShapes | 15647 | 27 | — | 0230-area.js |
| buildShapes2d | 15674 | 1 | — | 0230-area.js |
| drawShape2d | 15677 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15689 | 23 | — | 0230-area.js |
| areaG | 15712 | 1 | — | 0230-area.js |
| areaTyped | 15716 | 1 | — | 0230-area.js |
| areaPairChanged | 15717 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15789 | 16 | — | 0230-area.js |
| findCrossings | 15809 | 35 | — | 0230-area.js |
| crossingsOver | 15847 | 12 | — | 0230-area.js |
| niceNumber | 15861 | 14 | — | 0230-area.js |
| short | 15875 | 1 | — | 0230-area.js |
| splitRoots | 15877 | 8 | — | 0230-area.js |
| computeArea | 15888 | 11 | — | 0230-area.js |
| areaNotDrawn | 15900 | 10 | — | 0230-area.js |
| areaKey | 15911 | 4 | — | 0230-area.js |
| showAreaMode | 15915 | 7 | — | 0230-area.js |
| setAreaMode | 15922 | 11 | — | 0230-area.js |
| revealArea | 15934 | 9 | — | 0230-area.js |
| computeAreaOnly | 15944 | 75 | — | 0230-area.js |
| seriesY | 16021 | 11 | — | 0230-area.js |
| drawArea | 16032 | 88 | — | 0230-area.js |
| fmtK | 16121 | 5 | — | 0230-area.js |
| revState | 16127 | 4 | — | 0230-area.js |
| revUndoable | 16131 | 12 | — | 0230-area.js |
| revRestore | 16143 | 7 | — | 0230-area.js |
| revOpen | 16151 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16170 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16171 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16173 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16178 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16190 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16193 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16208 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16242 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16249 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16257 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16278 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16288 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16292 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16347 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16349 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16487 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16514 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16597 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16743 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16775 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16788 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16804 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16805 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16807 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16819 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16832 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16839 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16843 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16854 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17060 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17077 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17242 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17260 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17263 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17287 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17307 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17314 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17339 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17352 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17418 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17531 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17566 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17579 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17609 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17631 | 1 | — | 0260-volume.js |
| shapeTo3d | 17633 | 7 | — | 0260-volume.js |
| buildVolume3d | 17640 | 143 | — | 0260-volume.js |
| volumeAuto | 17785 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17797 | 6 | — | 0260-volume.js |
| drawSphere | 17805 | 26 | — | 0260-volume.js |
| clearVolume | 17832 | 8 | — | 0260-volume.js |
| setVolumeShade | 17842 | 15 | — | 0260-volume.js |
| solidNow | 17865 | 7 | — | 0260-volume.js |
| showSolidValues | 17872 | 17 | — | 0260-volume.js |
| solidRefresh | 17890 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17895 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17902 | 30 | — | 0260-volume.js |
| volumeSetup | 17933 | 10 | — | 0260-volume.js |
| realRegion | 17953 | 10 | — | 0260-volume.js |
| findRealRegion | 17963 | 58 | — | 0260-volume.js |
| signChanges | 18022 | 9 | — | 0260-volume.js |
| polar | 18031 | 1 | — | 0260-volume.js |
| regionExpr | 18034 | 6 | — | 0260-volume.js |
| regionNumeric | 18042 | 10 | — | 0260-volume.js |
| regionDigits | 18053 | 1 | — | 0260-volume.js |
| regionExact | 18059 | 1 | — | 0260-volume.js |
| regionIntegral | 18062 | 9 | — | 0260-volume.js |
| aboutValue | 18072 | 1 | — | 0260-volume.js |
| computeVolume | 18075 | 32 | — | 0260-volume.js |
| encOffer | 18110 | 9 | — | 0260-volume.js |
| computeSurface | 18121 | 64 | — | 0260-volume.js |
| encD | 18208 | 1 | — | 0260-volume.js |
| encGrid | 18210 | 5 | — | 0260-volume.js |
| encParts | 18216 | 22 | — | 0260-volume.js |
| encEdge | 18240 | 14 | — | 0260-volume.js |
| nearSimples | 18255 | 12 | — | 0260-volume.js |
| nearSimple | 18267 | 1 | — | 0260-volume.js |
| shiftSq | 18269 | 1 | — | 0260-volume.js |
| encValues | 18271 | 1 | — | 0260-volume.js |
| encRound | 18273 | 39 | — | 0260-volume.js |
| encRect | 18314 | 33 | — | 0260-volume.js |
| encSum | 18349 | 28 | — | 0260-volume.js |
| encNumeric | 18379 | 6 | — | 0260-volume.js |
| encText | 18386 | 12 | — | 0260-volume.js |
| encExpr | 18400 | 13 | — | 0260-volume.js |
| encIntegral | 18415 | 20 | — | 0260-volume.js |
| encRegion | 18438 | 34 | — | 0260-volume.js |
| computeEnclosed | 18473 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18563 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18564 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18577 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18589 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18610 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18612 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18712 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18785 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18802 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18802 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18804 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18811 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18826 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18834 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18840 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18874 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18884 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18896 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18980 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18986 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18995 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19074 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19076 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19085 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19110 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19141 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19207 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19227 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19240 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19251 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19252 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19258 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19316 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19317 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19317 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19318 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19319 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19320 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19321 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19358 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19372 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19373 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19379 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19403 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19412 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19447 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19454 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19457 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19464 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19482 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19486 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19512 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19519 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19524 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19525 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19712 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19725 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19775 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19783 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19799 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19833 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19851 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19852 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19859 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19865 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19877 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19882 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19897 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19916 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19937 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19987 | 10 | — | 0290-3d-plot-1.js |
| labText | 19998 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20001 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20002 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20013 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20028 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20033 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20052 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20067 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20096 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20098 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20100 | 1 | — | 0290-3d-plot-1.js |
| digits | 20102 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20112 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20116 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20123 | 29 | — | 0290-3d-plot-1.js |
| digText | 20153 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20162 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20164 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20166 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20170 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20182 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20262 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20271 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20287 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20294 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20467 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20494 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20523 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20544 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20556 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20569 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20582 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20640 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20643 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20672 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20750 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20781 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20822 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20867 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20874 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20880 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20889 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20894 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20900 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20901 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20902 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20906 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20907 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20908 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20916 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20968 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20992 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21049 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21079 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21112 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21136 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21143 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21202 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21209 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21420 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21439 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21482 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21485 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21486 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21488 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21492 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21498 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21613 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21662 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21682 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21817 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21830 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21887 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22008 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22173 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22216 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22417 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22438 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22440 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22451 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22470 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22501 | 1 | — | 0310-3d-plot-3.js |
| pp | 22503 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22506 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22513 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22523 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22530 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22568 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22608 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22616 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22623 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22653 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22655 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22662 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22679 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22693 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22768 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22883 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22953 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22982 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23035 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23060 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23119 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23131 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23383 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23387 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24174 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24187 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24208 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24239 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24459 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24460 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24462 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24471 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24472 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24474 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24477 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24478 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24484 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24495 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24496 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24509 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24542 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24556 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24576 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24599 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24623 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24644 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24659 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24679 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24705 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24716 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24740 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24753 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24779 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25316 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25322 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25324 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25343 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25401 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25405 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25411 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25419 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25431 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25637 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25640 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25643 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25644 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25645 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25671 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25678 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25690 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25699 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25719 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25742 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25748 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25752 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25771 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25809 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25853 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25887 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25889 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25890 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25896 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25898 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25910 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25923 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25935 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25946 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25965 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25978 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26000 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26007 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26019 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26024 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26069 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26097 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26112 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26149 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26217 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26437 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26462 | 14 | — | 0380-user-definitions.js |
| noteNames | 26477 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26496 | 8 | — | 0380-user-definitions.js |
| noArgument | 26505 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26506 | 27 | — | 0380-user-definitions.js |
| renameDef | 26537 | 9 | — | 0380-user-definitions.js |
| defsNow | 26547 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26553 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26569 | 1 | — | 0380-user-definitions.js |
| openDefs | 26570 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26716 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26724 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26743 | 9 | — | 0390-exchange-rates.js |
| openRates | 26752 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26786 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26796 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26797 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26806 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26817 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26827 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26871 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26892 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26904 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26917 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26930 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26931 | 28 | — | 0400-history-search-selection.js |
| selKey | 26964 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26965 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26989 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27014 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27022 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27051 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27059 | 12 | — | 0400-history-search-selection.js |
| selMore | 27071 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27144 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27149 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27161 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27162 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27178 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27187 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27213 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27239 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27253 | 7 | — | 0410-memory-keys.js |
| showMemory | 27260 | 10 | — | 0410-memory-keys.js |
| memOp | 27276 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27294 | 3 | — | 0410-memory-keys.js |
| memAdd | 27299 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27367 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27381 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27386 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27403 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27413 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27419 | 5 | — | 0420-what-is-new.js |
| closeNews | 27426 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27427 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27483 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27506 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27507 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27510 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27521 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27523 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27552 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27562 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27567 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27576 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27626 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27628 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27644 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27653 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27662 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27680 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27702 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27720 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27729 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27746 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27749 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27764 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27774 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27785 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27809 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27830 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27831 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27845 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27851 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27857 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27872 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27976 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27983 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28011 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28017 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28026 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28033 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28040 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28042 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28048 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28053 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28058 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28059 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28060 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28069 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28074 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28085 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28092 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28116 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28119 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28136 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28167 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28174 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28177 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28180 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28184 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28195 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28214 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28433 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28451 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28453 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28461 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28464 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28473 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28480 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28487 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28515 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28516 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28520 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28532 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28546 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28608 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28641 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28729 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28742 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28775 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28839 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28841 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28879 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28893 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28906 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28910 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28932 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28991 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29001 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29011 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29109 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29183 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29232 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29306 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29346 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29352 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29410 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29417 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29419 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29439 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29440 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29441 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29443 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29446 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29447 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29493 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29508 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29512 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29518 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29524 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29570 | 1 | — | 0450-conversion.js |
| fuelFrom | 29571 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29574 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29593 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29595 | 5 | — | 0460-statistics-1.js |
| statNum | 29601 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29616 | 5 | — | 0460-statistics-1.js |
| statVal | 29625 | 4 | — | 0460-statistics-1.js |
| statPlain | 29637 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29648 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29660 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29672 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29685 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29692 | 4 | — | 0460-statistics-1.js |
| statMedian | 29702 | 1 | — | 0460-statistics-1.js |
| statSum | 29706 | 5 | — | 0460-statistics-1.js |
| statOne | 29712 | 17 | — | 0460-statistics-1.js |
| allSame | 29732 | 1 | — | 0460-statistics-1.js |
| statLine | 29735 | 17 | — | 0460-statistics-1.js |
| statR2 | 29754 | 10 | — | 0460-statistics-1.js |
| statModels | 29765 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29882 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29895 | 21 | — | 0460-statistics-1.js |
| slipKey | 29944 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29946 | 155 | — | 0460-statistics-1.js |
| importDecode | 30116 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30133 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30154 | 7 | — | 0460-statistics-1.js |
| importParse | 30162 | 33 | — | 0460-statistics-1.js |
| importFailText | 30195 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30206 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30221 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30296 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30320 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30326 | 2 | — | 0460-statistics-1.js |
| noteWord | 30330 | 1 | — | 0460-statistics-1.js |
| noteUses | 30332 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30346 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31020 | 9 | — | 0460-statistics-1.js |
| DISTS | 31030 | 7 | — | 0460-statistics-1.js |
| distCheck | 31039 | 7 | — | 0460-statistics-1.js |
| distPdf | 31047 | 14 | — | 0460-statistics-1.js |
| distMoments | 31082 | 7 | — | 0470-statistics-2.js |
| distRange | 31089 | 8 | — | 0470-statistics-2.js |
| distExpr | 31103 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31120 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31163 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31191 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31207 | 8 | — | 0470-statistics-2.js |
| tickNum | 31215 | 1 | — | 0470-statistics-2.js |
| binStep | 31219 | 10 | — | 0470-statistics-2.js |
| statPoly | 31230 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31251 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31253 | 1 | — | 0470-statistics-2.js |
| statsNow | 31259 | 1 | — | 0470-statistics-2.js |
| statsWith | 31266 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31278 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31301 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31315 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32057 | 5 | — | 0470-statistics-2.js |
| convertPane | 32064 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32071 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32495 | 1 | — | 0480-tools-1.js |
| toolMatches | 32496 | 6 | — | 0480-tools-1.js |
| toolTexts | 32507 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32520 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32529 | 4 | — | 0480-tools-1.js |
| toolMoment | 32538 | 1 | — | 0480-tools-1.js |
| toolCopy | 32539 | 1 | — | 0480-tools-1.js |
| toolKeep | 32540 | 1 | — | 0480-tools-1.js |
| toolMemo | 32542 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32543 | 1 | — | 0480-tools-1.js |
| itApi | 32544 | 8 | — | 0480-tools-1.js |
| loadCAD | 32553 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32559 | 4 | — | 0480-tools-1.js |
| cadApi | 32563 | 12 | — | 0480-tools-1.js |
| openCAD | 32575 | 4 | — | 0480-tools-1.js |
| pickCad | 32581 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32606 | 8 | — | 0480-tools-1.js |
| cadArrived | 32614 | 26 | — | 0480-tools-1.js |
| loadAR | 32641 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32644 | 4 | — | 0480-tools-1.js |
| arApi | 32650 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32657 | 3 | — | 0480-tools-1.js |
| loadTech | 32663 | 4 | — | 0480-tools-1.js |
| jsonOf | 32667 | 1 | — | 0480-tools-1.js |
| techApi | 32668 | 23 | — | 0480-tools-1.js |
| openTech | 32691 | 3 | — | 0480-tools-1.js |
| openToolLine | 32695 | 1 | — | 0480-tools-1.js |
| itKindOf | 32700 | 15 | — | 0480-tools-1.js |
| itWork | 32715 | 4 | — | 0480-tools-1.js |
| itPreview | 32720 | 8 | — | 0480-tools-1.js |
| itCommit | 32729 | 11 | — | 0480-tools-1.js |
| updateItBand | 32743 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32759 | 3 | — | 0480-tools-1.js |
| useTool | 32762 | 11 | — | 0480-tools-1.js |
| toolRow | 32773 | 5 | — | 0480-tools-1.js |
| openTools | 32778 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32844 | 2 | — | 0480-tools-1.js |
| PV | 32847 | 23 | — | 0480-tools-1.js |
| PHYS | 32872 | 144 | — | 0480-tools-1.js |
| sigDigits | 33017 | 8 | — | 0480-tools-1.js |
| sigRound | 33027 | 13 | — | 0480-tools-1.js |
| unitShow | 33041 | 1 | — | 0480-tools-1.js |
| supNum | 33042 | 1 | — | 0480-tools-1.js |
| unitDim | 33045 | 8 | — | 0480-tools-1.js |
| closedExpr | 33056 | 1 | — | 0480-tools-1.js |
| physValue | 33057 | 16 | — | 0480-tools-1.js |
| physParse | 33074 | 6 | — | 0480-tools-1.js |
| physSolve | 33081 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33123 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33318 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33319 | 1 | — | 0480-tools-1.js |
| prRng | 33322 | 5 | — | 0480-tools-1.js |
| prGcd | 33327 | 1 | — | 0480-tools-1.js |
| prQ | 33328 | 1 | — | 0480-tools-1.js |
| prQtext | 33329 | 1 | — | 0480-tools-1.js |
| prPoly | 33332 | 9 | — | 0480-tools-1.js |
| prMake | 33342 | 75 | — | 0480-tools-1.js |
| prSteps | 33418 | 1 | — | 0480-tools-1.js |
| prAsk | 33419 | 6 | — | 0480-tools-1.js |
| prAnswer | 33426 | 8 | — | 0480-tools-1.js |
| prParts | 33435 | 7 | — | 0480-tools-1.js |
| prJudge | 33443 | 23 | — | 0480-tools-1.js |
| prHint | 33467 | 11 | — | 0480-tools-1.js |
| prRedo | 33478 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33479 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33480 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33484 | 2 | — | 0480-tools-1.js |
| prIsIT | 33486 | 1 | — | 0480-tools-1.js |
| prSub | 33487 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33488 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33489 | 76 | — | 0480-tools-1.js |
| prAskIT | 33565 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33591 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33603 | 18 | — | 0480-tools-1.js |
| prHintIT | 33622 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33650 | 32 | — | 0480-tools-1.js |
| itGoName | 33798 | 6 | — | 0490-tools-2.js |
| itGo | 33804 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33809 | 23 | — | 0490-tools-2.js |
| openITIndex | 33832 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33846 | 13 | — | 0490-tools-2.js |
| prPrint | 33859 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33869 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33979 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34063 | 1 | — | 0490-tools-2.js |
| cardOf | 34072 | 1 | — | 0490-tools-2.js |
| levelName | 34073 | 1 | — | 0490-tools-2.js |
| openLearn | 34074 | 30 | — | 0490-tools-2.js |
| cardGraph | 34105 | 37 | — | 0490-tools-2.js |
| cardExample | 34146 | 18 | — | 0490-tools-2.js |
| cardSection | 34164 | 1 | — | 0490-tools-2.js |
| symLearned | 34181 | 1 | — | 0490-tools-2.js |
| symDictInto | 34182 | 26 | — | 0490-tools-2.js |
| symExample | 34212 | 7 | — | 0490-tools-2.js |
| symSlider | 34220 | 28 | — | 0490-tools-2.js |
| openSymCard | 34249 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34276 | 33 | — | 0490-tools-2.js |
| openCard | 34310 | 34 | — | 0490-tools-2.js |
| autoArgs | 34345 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34355 | 27 | — | 0490-tools-2.js |
| keyWhere | 34386 | 8 | — | 0490-tools-2.js |
| howShown | 34394 | 1 | — | 0490-tools-2.js |
| howGo | 34395 | 1 | — | 0490-tools-2.js |
| howRow | 34396 | 9 | — | 0490-tools-2.js |
| cardForLine | 34406 | 24 | — | 0490-tools-2.js |
| cardKeys | 34431 | 1 | — | 0490-tools-2.js |
| cardHow | 34436 | 7 | — | 0490-tools-2.js |
| lsE | 34444 | 1 | — | 0490-tools-2.js |
| lsS | 34445 | 1 | — | 0490-tools-2.js |
| ownText | 34447 | 1 | — | 0490-tools-2.js |
| lessonFill | 34458 | 10 | — | 0490-tools-2.js |
| prHow | 34470 | 1 | — | 0490-tools-2.js |
| unitSheet | 34473 | 10 | — | 0490-tools-2.js |
| newestLine | 34486 | 1 | — | 0490-tools-2.js |
| openToolId | 34487 | 1 | — | 0490-tools-2.js |
| open3dTry | 34488 | 7 | — | 0490-tools-2.js |
| needLine | 34495 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34496 | 36 | — | 0490-tools-2.js |
| openAppCard | 34532 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34551 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34556 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34564 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34576 | 8 | — | 0500-lists.js |
| openLists | 34584 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34594 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34661 | 2 | — | 0510-result-actions.js |
| copyActs | 34663 | 1 | — | 0510-result-actions.js |
| valueSheet | 34664 | 6 | — | 0510-result-actions.js |
| resultSheet | 34678 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34691 | 7 | — | 0510-result-actions.js |
| keepResult | 34705 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34879 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35087 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35129 | 1 | — | 0520-settings.js |
| updateChips | 35130 | 12 | — | 0520-settings.js |
| fitBar | 35150 | 6 | — | 0520-settings.js |
| fitEntry | 35170 | 15 | — | 0520-settings.js |
| fieldInSight | 35186 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35196 | 10 | — | 0520-settings.js |
| precisionOther | 35207 | 6 | — | 0520-settings.js |
| cycle | 35213 | 7 | — | 0520-settings.js |
| quickNow | 35224 | 1 | — | 0520-settings.js |
| quickSheet | 35225 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35247 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35269 | 5 | — | 0530-about.js |
| shareApp | 35275 | 6 | — | 0530-about.js |
| sendFeedback | 35283 | 9 | — | 0530-about.js |
| openAbout | 35292 | 51 | — | 0530-about.js |
| loadLicenses | 35344 | 10 | — | 0530-about.js |
| openLicenses | 35354 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35384 | 1 | — | 0540-pro.js |
| proPrompt | 35390 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35427 | 5 | — | 0540-pro.js |
| openTerms | 35435 | 1 | — | 0540-pro.js |
| cautionLine | 35441 | 4 | — | 0540-pro.js |
| joinSentences | 35446 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35451 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35463 | 1 | — | 0540-pro.js |
| PRO_LINE | 35465 | 24 | — | 0540-pro.js |
| PRO_INFO | 35490 | 32 | — | 0540-pro.js |
| proFeatures | 35526 | 7 | — | 0540-pro.js |
| proIco | 35556 | 6 | — | 0540-pro.js |
| freeFeatures | 35563 | 6 | — | 0540-pro.js |
| openPro | 35569 | 7 | — | 0540-pro.js |
| proStrip | 35580 | 18 | — | 0540-pro.js |
| fillPro | 35598 | 78 | — | 0540-pro.js |
| buyPro | 35676 | 4 | — | 0540-pro.js |
| restorePro | 35680 | 5 | — | 0540-pro.js |
| proChanged | 35686 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35702 | 30 | — | 0550-export.js |
| plainNumber | 35737 | 4 | — | 0550-export.js |
| clearHistImport | 35749 | 4 | histImport | 0550-export.js |
| importHistory | 35753 | 6 | histImport | 0550-export.js |
| csvContext | 35774 | 6 | — | 0550-export.js |
| readContext | 35780 | 13 | — | 0550-export.js |
| mapSnapshot | 35793 | 1 | — | 0550-export.js |
| fitFormOk | 35798 | 1 | — | 0550-export.js |
| histArith | 35799 | 1 | — | 0550-export.js |
| histValueOk | 35800 | 1 | — | 0550-export.js |
| saysExact | 35803 | 1 | — | 0550-export.js |
| keptValueOk | 35804 | 1 | — | 0550-export.js |
| histDec | 35812 | 1 | — | 0550-export.js |
| histKindCell | 35820 | 1 | — | 0550-export.js |
| histValueCell | 35828 | 1 | — | 0550-export.js |
| histSolFits | 35831 | 9 | — | 0550-export.js |
| histValueFits | 35843 | 21 | — | 0550-export.js |
| histToolFromFile | 35868 | 15 | — | 0550-export.js |
| exprForm | 35887 | 1 | — | 0550-export.js |
| histKeyExpr | 35888 | 1 | — | 0550-export.js |
| histFromComma | 35890 | 7 | — | 0550-export.js |
| histFromFile | 35901 | 6 | — | 0550-export.js |
| histExprFromFile | 35910 | 4 | — | 0550-export.js |
| histMinute | 35916 | 1 | — | 0550-export.js |
| histFileSame | 35929 | 23 | — | 0550-export.js |
| histAnswerKey | 35955 | 6 | — | 0550-export.js |
| histSameLine | 35964 | 2 | — | 0550-export.js |
| renumberRead | 35970 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35985 | 6 | — | 0550-export.js |
| parseHistoryFile | 35992 | 94 | — | 0550-export.js |
| histCsvKey | 36111 | 1 | — | 0550-export.js |
| readHistoryFile | 36120 | 85 | histPinned | 0550-export.js |
| historyFileText | 36209 | 1 | — | 0550-export.js |
| exportHistory | 36212 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36243 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36248 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36256 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36266 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36272 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36281 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36299 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36329 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36352 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36359 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36395 | 7 | — | 0570-back-pause.js |
| resetKeys | 36406 | 5 | — | 0570-back-pause.js |
| resetSheet | 36411 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36436 | 12 | — | 0570-back-pause.js |
| undoReady | 36450 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36454 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36456 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36459 | 7 | — | 0570-back-pause.js |
| resetAll | 36466 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36496 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36505 | 23 | — | 0570-back-pause.js |
| defsOf | 36528 | 1 | — | 0570-back-pause.js |
| namesGone | 36530 | 10 | — | 0570-back-pause.js |
| putBackLater | 36543 | 7 | — | 0570-back-pause.js |
| lostSheet | 36552 | 10 | — | 0570-back-pause.js |
| resetUndo | 36562 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36623 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36632 | 4 | — | 0570-back-pause.js |
| plainObj | 36636 | 1 | — | 0570-back-pause.js |
| keptInner | 36638 | 1 | — | 0570-back-pause.js |
| nameOk | 36640 | 1 | — | 0570-back-pause.js |
| textOk | 36641 | 1 | — | 0570-back-pause.js |
| defVarOk | 36642 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36643 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36646 | 2 | — | 0570-back-pause.js |
| backupValue | 36649 | 57 | — | 0570-back-pause.js |
| backupCheck | 36709 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36758 | 4 | — | 0570-back-pause.js |
| utf8Size | 36783 | 10 | — | 0570-back-pause.js |
| megabytes | 36793 | 1 | — | 0570-back-pause.js |
| groupedInt | 36794 | 1 | — | 0570-back-pause.js |
| backupOver | 36796 | 35 | — | 0570-back-pause.js |
| backupData | 36832 | 24 | — | 0570-back-pause.js |
| backupExport | 36856 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36893 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36907 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36925 | 13 | — | 0570-back-pause.js |
| backupArrived | 36939 | 7 | — | 0570-back-pause.js |
| backupSheet | 36947 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36977 | 1 | — | 0570-back-pause.js |
| defineEach | 36979 | 13 | — | 0570-back-pause.js |
| backupApply | 36992 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37043 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37044 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37077 | 3 | — | 0580-boot.js |
| activeSkin | 37080 | 1 | — | 0580-boot.js |
| skinFace | 37082 | 6 | — | 0580-boot.js |
| openSettingAt | 37089 | 8 | — | 0580-boot.js |
| openThemes | 37098 | 5 | — | 0580-boot.js |
| closeSkinTip | 37108 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37109 | 21 | skinTip | 0580-boot.js |
| tellBars | 37133 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37143 | 7 | — | 0580-boot.js |
| addKeyHint | 37151 | 4 | — | 0580-boot.js |
| syncKeyHints | 37155 | 6 | — | 0580-boot.js |
| fitKeyHints | 37163 | 13 | — | 0580-boot.js |
| applyTheme | 37177 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37208 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37232 | 19 | — | 0580-boot.js |
| chooseLanguage | 37254 | 5 | — | 0580-boot.js |
| langAutoLabel | 37260 | 5 | — | 0580-boot.js |
| langAutoNote | 37265 | 1 | — | 0580-boot.js |
| setLanguage | 37266 | 25 | — | 0580-boot.js |
| boot | 37315 | 29 | — | 0580-boot.js |
| startupMark | 37349 | 8 | — | 0580-boot.js |
| startEngine | 37357 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
