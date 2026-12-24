# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,391、ページの関数の一番上の関数 1,671、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23364 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31292 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30323 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24756 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5364 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23108 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26194 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32048 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28191 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13904 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34856 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16831 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25408 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22193 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9211 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33100 | 187 | tools | 0480-tools-1.js |
| build3d | 19502 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21186 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20271 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17054 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21985 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11608 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29923 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26547 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32849 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16574 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17617 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4835 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16326 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14606 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11776 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28425 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10950 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26719 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8328 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26847 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30196 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12727 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37019 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5328 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5328 | 3 | 2 | commit, commitWork |
| skinTip | 37084 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5328 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12161 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12727 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35723 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27629 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35236 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3490 | 2 | 1 | exprChanged |
| busyTimer | 5328 | 2 | 1 | commitWork |
| flashTimer | 5651 | 2 | 1 | flashRecorded |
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
| giacPairExact | 4806 | 16 | — | 0100-giac-1.js |
| casSigned | 4825 | 9 | — | 0100-giac-1.js |
| casTry | 4835 | 142 | casUsed | 0100-giac-1.js |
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
| openSteps | 10804 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10934 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10976 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10983 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10984 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10996 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10997 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10998 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10999 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11005 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11031 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11042 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11056 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11122 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11164 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11173 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11182 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11191 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11201 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11215 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11231 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11236 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11248 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11249 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11251 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11254 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11260 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11273 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11274 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11276 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11283 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11301 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11312 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11317 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11331 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11347 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11354 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11362 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11363 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11412 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11414 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11458 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11476 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11484 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11505 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11506 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11519 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11535 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11569 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11583 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11590 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11591 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11603 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11608 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11768 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11778 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11796 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11805 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11826 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11832 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11853 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11859 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11869 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11884 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11916 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11921 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11960 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11990 | 4 | — | 0150-a-line-of-the.js |
| layers | 11994 | 17 | — | 0150-a-line-of-the.js |
| panel | 12013 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12058 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12133 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12141 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12162 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12167 | 14 | — | 0160-examples.js |
| runStarter | 12181 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12191 | 1 | — | 0160-examples.js |
| useExample | 12333 | 5 | — | 0160-examples.js |
| openExamples | 12338 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12372 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12412 | 7 | — | 0170-catalogs.js |
| catName | 12456 | 1 | — | 0170-catalogs.js |
| openCatalog | 12575 | 73 | — | 0170-catalogs.js |
| localName | 12653 | 6 | — | 0170-catalogs.js |
| catalogRow | 12659 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12700 | 11 | — | 0170-catalogs.js |
| useItem | 12711 | 5 | — | 0170-catalogs.js |
| unitText | 12753 | 5 | — | 0170-catalogs.js |
| loadSugData | 12758 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12765 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12793 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12809 | 15 | — | 0170-catalogs.js |
| unitsIn | 12826 | 14 | — | 0170-catalogs.js |
| unitNote | 12840 | 1 | — | 0170-catalogs.js |
| conversionChips | 12875 | 13 | — | 0170-catalogs.js |
| nameChips | 12890 | 40 | — | 0170-catalogs.js |
| unitCategory | 12931 | 4 | — | 0170-catalogs.js |
| showSuggest | 12935 | 11 | — | 0170-catalogs.js |
| applySuggest | 12947 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12968 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13010 | 62 | — | 0170-catalogs.js |
| argContext | 13078 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13096 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13133 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13161 | 1 | — | 0180-plot.js |
| topParts | 13163 | 12 | — | 0180-plot.js |
| topEquals | 13176 | 9 | — | 0180-plot.js |
| polarText | 13186 | 1 | — | 0180-plot.js |
| lineItems | 13188 | 28 | — | 0180-plot.js |
| equal2dKey | 13220 | 1 | — | 0180-plot.js |
| equal2dFor | 13221 | 9 | — | 0180-plot.js |
| plotItems | 13230 | 7 | — | 0180-plot.js |
| itemDefines | 13240 | 1 | — | 0180-plot.js |
| boxKind | 13255 | 1 | — | 0180-plot.js |
| tRange | 13257 | 1 | — | 0180-plot.js |
| sampleCurve | 13259 | 27 | — | 0180-plot.js |
| marchCells | 13288 | 48 | — | 0180-plot.js |
| gridAxis | 13336 | 1 | — | 0180-plot.js |
| computeImplicit | 13338 | 50 | — | 0180-plot.js |
| implicitWindow | 13389 | 8 | — | 0180-plot.js |
| shownExpr | 13400 | 1 | — | 0180-plot.js |
| setItems | 13401 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13441 | 1 | — | 0190-sliders.js |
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
| overlapShare | 13777 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13813 | 1 | — | 0190-sliders.js |
| curveValue | 13814 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13830 | 23 | — | 0190-sliders.js |
| computeCurves | 13853 | 12 | — | 0190-sliders.js |
| curvesBox | 13866 | 8 | — | 0190-sliders.js |
| drawCurves | 13874 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13894 | 10 | — | 0190-sliders.js |
| openPlot | 13904 | 211 | — | 0190-sliders.js |
| openPlotWith | 14123 | 30 | — | 0190-sliders.js |
| askEngine | 14158 | 4 | — | 0190-sliders.js |
| askNumber | 14167 | 4 | — | 0190-sliders.js |
| askText | 14173 | 1 | — | 0190-sliders.js |
| withoutC | 14177 | 8 | — | 0190-sliders.js |
| applyPending | 14186 | 45 | — | 0190-sliders.js |
| compute | 14231 | 98 | — | 0190-sliders.js |
| autoView | 14329 | 50 | — | 0190-sliders.js |
| ctlRoom | 14380 | 4 | — | 0190-sliders.js |
| withoutRoom | 14385 | 5 | — | 0190-sliders.js |
| gifRoom | 14391 | 5 | — | 0190-sliders.js |
| niceStep | 14396 | 6 | — | 0190-sliders.js |
| fmt | 14403 | 7 | — | 0190-sliders.js |
| gridValues | 14412 | 8 | — | 0190-sliders.js |
| viewOk | 14421 | 4 | — | 0190-sliders.js |
| draw | 14425 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14536 | 27 | — | 0190-sliders.js |
| shortValue | 14565 | 10 | — | 0190-sliders.js |
| zoom | 14575 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14606 | 134 | — | 0190-sliders.js |
| showPoint | 14740 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14766 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14814 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14815 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14820 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14836 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14840 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14841 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14856 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14885 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14895 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14916 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14968 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14972 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14979 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14990 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15001 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15011 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15037 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15053 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15074 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15088 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15107 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15125 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15127 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15140 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15169 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15174 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15197 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15217 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15240 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15246 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15253 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15272 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15303 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15315 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15328 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15330 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15335 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15341 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15342 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15344 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15345 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15352 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15363 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15391 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15459 | 62 | — | 0230-area.js |
| syncAreaBox | 15522 | 8 | — | 0230-area.js |
| setAreaOpen | 15532 | 11 | — | 0230-area.js |
| revToggled | 15545 | 11 | — | 0230-area.js |
| revFailed | 15564 | 6 | — | 0230-area.js |
| revLit | 15570 | 1 | — | 0230-area.js |
| revTo3d | 15571 | 25 | — | 0230-area.js |
| revHint | 15598 | 13 | — | 0230-area.js |
| revReady | 15613 | 7 | — | 0230-area.js |
| buildShapes | 15624 | 27 | — | 0230-area.js |
| buildShapes2d | 15651 | 1 | — | 0230-area.js |
| drawShape2d | 15654 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15666 | 23 | — | 0230-area.js |
| areaG | 15689 | 1 | — | 0230-area.js |
| areaTyped | 15693 | 1 | — | 0230-area.js |
| areaPairChanged | 15694 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15766 | 16 | — | 0230-area.js |
| findCrossings | 15786 | 35 | — | 0230-area.js |
| crossingsOver | 15824 | 12 | — | 0230-area.js |
| niceNumber | 15838 | 14 | — | 0230-area.js |
| short | 15852 | 1 | — | 0230-area.js |
| splitRoots | 15854 | 8 | — | 0230-area.js |
| computeArea | 15865 | 11 | — | 0230-area.js |
| areaNotDrawn | 15877 | 10 | — | 0230-area.js |
| areaKey | 15888 | 4 | — | 0230-area.js |
| showAreaMode | 15892 | 7 | — | 0230-area.js |
| setAreaMode | 15899 | 11 | — | 0230-area.js |
| revealArea | 15911 | 9 | — | 0230-area.js |
| computeAreaOnly | 15921 | 75 | — | 0230-area.js |
| seriesY | 15998 | 11 | — | 0230-area.js |
| drawArea | 16009 | 88 | — | 0230-area.js |
| fmtK | 16098 | 5 | — | 0230-area.js |
| revState | 16104 | 4 | — | 0230-area.js |
| revUndoable | 16108 | 12 | — | 0230-area.js |
| revRestore | 16120 | 7 | — | 0230-area.js |
| revOpen | 16128 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16147 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16148 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16150 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16155 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16167 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16170 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16185 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16219 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16226 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16234 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16255 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16265 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16269 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16324 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16326 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16464 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16491 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16574 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16720 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16752 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16765 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16781 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16782 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16784 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16796 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16809 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16816 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16820 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16831 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17037 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17054 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17219 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17237 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17240 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17264 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17284 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17291 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17316 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17329 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17395 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17508 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17543 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17556 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17586 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17608 | 1 | — | 0260-volume.js |
| shapeTo3d | 17610 | 7 | — | 0260-volume.js |
| buildVolume3d | 17617 | 143 | — | 0260-volume.js |
| volumeAuto | 17762 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17774 | 6 | — | 0260-volume.js |
| drawSphere | 17782 | 26 | — | 0260-volume.js |
| clearVolume | 17809 | 8 | — | 0260-volume.js |
| setVolumeShade | 17819 | 15 | — | 0260-volume.js |
| solidNow | 17842 | 7 | — | 0260-volume.js |
| showSolidValues | 17849 | 17 | — | 0260-volume.js |
| solidRefresh | 17867 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17872 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17879 | 30 | — | 0260-volume.js |
| volumeSetup | 17910 | 10 | — | 0260-volume.js |
| realRegion | 17930 | 10 | — | 0260-volume.js |
| findRealRegion | 17940 | 58 | — | 0260-volume.js |
| signChanges | 17999 | 9 | — | 0260-volume.js |
| polar | 18008 | 1 | — | 0260-volume.js |
| regionExpr | 18011 | 6 | — | 0260-volume.js |
| regionNumeric | 18019 | 10 | — | 0260-volume.js |
| regionDigits | 18030 | 1 | — | 0260-volume.js |
| regionExact | 18036 | 1 | — | 0260-volume.js |
| regionIntegral | 18039 | 9 | — | 0260-volume.js |
| aboutValue | 18049 | 1 | — | 0260-volume.js |
| computeVolume | 18052 | 32 | — | 0260-volume.js |
| encOffer | 18087 | 9 | — | 0260-volume.js |
| computeSurface | 18098 | 64 | — | 0260-volume.js |
| encD | 18185 | 1 | — | 0260-volume.js |
| encGrid | 18187 | 5 | — | 0260-volume.js |
| encParts | 18193 | 22 | — | 0260-volume.js |
| encEdge | 18217 | 14 | — | 0260-volume.js |
| nearSimples | 18232 | 12 | — | 0260-volume.js |
| nearSimple | 18244 | 1 | — | 0260-volume.js |
| shiftSq | 18246 | 1 | — | 0260-volume.js |
| encValues | 18248 | 1 | — | 0260-volume.js |
| encRound | 18250 | 39 | — | 0260-volume.js |
| encRect | 18291 | 33 | — | 0260-volume.js |
| encSum | 18326 | 28 | — | 0260-volume.js |
| encNumeric | 18356 | 6 | — | 0260-volume.js |
| encText | 18363 | 12 | — | 0260-volume.js |
| encExpr | 18377 | 13 | — | 0260-volume.js |
| encIntegral | 18392 | 20 | — | 0260-volume.js |
| encRegion | 18415 | 34 | — | 0260-volume.js |
| computeEnclosed | 18450 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18540 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18541 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18554 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18566 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18587 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18589 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18689 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18762 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18779 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18779 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18781 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18788 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18803 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18811 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18817 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18851 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18861 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18873 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18957 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18963 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18972 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19051 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19053 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19062 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19087 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19118 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19184 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19204 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19217 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19228 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19229 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19235 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19294 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19294 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19295 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19296 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19297 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19298 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19335 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19349 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19350 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19356 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19380 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19389 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19424 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19431 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19434 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19441 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19459 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19463 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19489 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19496 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19501 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19502 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19689 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19702 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19752 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19760 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19776 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19810 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19828 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19829 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19836 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19842 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19854 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19859 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19874 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19893 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19914 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19964 | 10 | — | 0290-3d-plot-1.js |
| labText | 19975 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19978 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19979 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19990 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20005 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20010 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20029 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20044 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20073 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20075 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20077 | 1 | — | 0290-3d-plot-1.js |
| digits | 20079 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20089 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20093 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20100 | 29 | — | 0290-3d-plot-1.js |
| digText | 20130 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20139 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20141 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20143 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20147 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20159 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20239 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20248 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20264 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20271 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20444 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20471 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20500 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20521 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20533 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20546 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20559 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20617 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20620 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20649 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20727 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20758 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20799 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20844 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20851 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20857 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20866 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20871 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20877 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20878 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20879 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20883 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20884 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20885 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20893 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20945 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20969 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21026 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21056 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21089 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21113 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21120 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21179 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21186 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21397 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21416 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21459 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21462 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21463 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21465 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21469 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21475 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21590 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21639 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21659 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21794 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21807 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21864 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21985 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22150 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22193 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22394 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22415 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22417 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22428 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22447 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22478 | 1 | — | 0310-3d-plot-3.js |
| pp | 22480 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22483 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22490 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22500 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22507 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22545 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22585 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22593 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22600 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22630 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22632 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22639 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22656 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22670 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22745 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22860 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22930 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22959 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23012 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23037 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23096 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23108 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23360 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23364 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24151 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24164 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24185 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24216 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24436 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24437 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24439 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24448 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24449 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24451 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24454 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24455 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24461 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24472 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24473 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24486 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24519 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24533 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24553 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24576 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24600 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24621 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24636 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24656 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24682 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24693 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24717 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24730 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24756 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25293 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25299 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25301 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25320 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25378 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25382 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25388 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25396 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25408 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25614 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25617 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25620 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25621 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25622 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25648 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25655 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25667 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25676 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25696 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25719 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25725 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25729 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25748 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25786 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25830 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25864 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25866 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25867 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25873 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25875 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25887 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25900 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25912 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25923 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25942 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25955 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25977 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25984 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25996 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26001 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26046 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26074 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26089 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26126 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26194 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26414 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26439 | 14 | — | 0380-user-definitions.js |
| noteNames | 26454 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26473 | 8 | — | 0380-user-definitions.js |
| noArgument | 26482 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26483 | 27 | — | 0380-user-definitions.js |
| renameDef | 26514 | 9 | — | 0380-user-definitions.js |
| defsNow | 26524 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26530 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26546 | 1 | — | 0380-user-definitions.js |
| openDefs | 26547 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26693 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26701 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26720 | 9 | — | 0390-exchange-rates.js |
| openRates | 26729 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26763 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26773 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26774 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26783 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26794 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26804 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26848 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26869 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26881 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26894 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26907 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26908 | 28 | — | 0400-history-search-selection.js |
| selKey | 26941 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26942 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26966 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26991 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26999 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27028 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27036 | 12 | — | 0400-history-search-selection.js |
| selMore | 27048 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27121 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27126 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27138 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27139 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27155 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27164 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27190 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27216 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27230 | 7 | — | 0410-memory-keys.js |
| showMemory | 27237 | 10 | — | 0410-memory-keys.js |
| memOp | 27253 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27271 | 3 | — | 0410-memory-keys.js |
| memAdd | 27276 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27344 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27358 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27363 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27380 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27390 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27396 | 5 | — | 0420-what-is-new.js |
| closeNews | 27403 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27404 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27460 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27483 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27484 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27487 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27498 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27500 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27529 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27539 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27544 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27553 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27603 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27605 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27621 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27630 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27639 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27657 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27679 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27697 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27706 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27723 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27726 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27732 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27741 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27751 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27762 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27786 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27807 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27808 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27822 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27828 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27834 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27849 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27953 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27960 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27988 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27994 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28003 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28010 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28017 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28019 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28025 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28030 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28035 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28036 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28037 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28046 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28051 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28062 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28069 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28093 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28096 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28113 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28144 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28151 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28154 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28157 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28161 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28172 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28191 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28410 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28428 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28430 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28438 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28441 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28450 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28457 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28464 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28492 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28493 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28497 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28509 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28523 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28585 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28618 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28706 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28719 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28752 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28816 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28818 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28856 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28863 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28865 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28870 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28881 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28882 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28887 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28900 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28909 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28968 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28978 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28988 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29086 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29160 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29209 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29283 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29323 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29329 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29387 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29394 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29396 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29416 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29417 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29418 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29420 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29423 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29424 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29470 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29485 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29489 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29495 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29501 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29547 | 1 | — | 0450-conversion.js |
| fuelFrom | 29548 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29551 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29570 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29572 | 5 | — | 0460-statistics-1.js |
| statNum | 29578 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29593 | 5 | — | 0460-statistics-1.js |
| statVal | 29602 | 4 | — | 0460-statistics-1.js |
| statPlain | 29614 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29625 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29637 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29649 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29662 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29669 | 4 | — | 0460-statistics-1.js |
| statMedian | 29679 | 1 | — | 0460-statistics-1.js |
| statSum | 29683 | 5 | — | 0460-statistics-1.js |
| statOne | 29689 | 17 | — | 0460-statistics-1.js |
| allSame | 29709 | 1 | — | 0460-statistics-1.js |
| statLine | 29712 | 17 | — | 0460-statistics-1.js |
| statR2 | 29731 | 10 | — | 0460-statistics-1.js |
| statModels | 29742 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29859 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29872 | 21 | — | 0460-statistics-1.js |
| slipKey | 29921 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29923 | 155 | — | 0460-statistics-1.js |
| importDecode | 30093 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30110 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30131 | 7 | — | 0460-statistics-1.js |
| importParse | 30139 | 33 | — | 0460-statistics-1.js |
| importFailText | 30172 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30183 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30198 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30273 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30297 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30303 | 2 | — | 0460-statistics-1.js |
| noteWord | 30307 | 1 | — | 0460-statistics-1.js |
| noteUses | 30309 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30323 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30997 | 9 | — | 0460-statistics-1.js |
| DISTS | 31007 | 7 | — | 0460-statistics-1.js |
| distCheck | 31016 | 7 | — | 0460-statistics-1.js |
| distPdf | 31024 | 14 | — | 0460-statistics-1.js |
| distMoments | 31059 | 7 | — | 0470-statistics-2.js |
| distRange | 31066 | 8 | — | 0470-statistics-2.js |
| distExpr | 31080 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31097 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31140 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31168 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31184 | 8 | — | 0470-statistics-2.js |
| tickNum | 31192 | 1 | — | 0470-statistics-2.js |
| binStep | 31196 | 10 | — | 0470-statistics-2.js |
| statPoly | 31207 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31228 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31230 | 1 | — | 0470-statistics-2.js |
| statsNow | 31236 | 1 | — | 0470-statistics-2.js |
| statsWith | 31243 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31255 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31278 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31292 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32034 | 5 | — | 0470-statistics-2.js |
| convertPane | 32041 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32048 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32472 | 1 | — | 0480-tools-1.js |
| toolMatches | 32473 | 6 | — | 0480-tools-1.js |
| toolTexts | 32484 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32497 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32506 | 4 | — | 0480-tools-1.js |
| toolMoment | 32515 | 1 | — | 0480-tools-1.js |
| toolCopy | 32516 | 1 | — | 0480-tools-1.js |
| toolKeep | 32517 | 1 | — | 0480-tools-1.js |
| toolMemo | 32519 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32520 | 1 | — | 0480-tools-1.js |
| itApi | 32521 | 8 | — | 0480-tools-1.js |
| loadCAD | 32530 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32536 | 4 | — | 0480-tools-1.js |
| cadApi | 32540 | 12 | — | 0480-tools-1.js |
| openCAD | 32552 | 4 | — | 0480-tools-1.js |
| pickCad | 32558 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32583 | 8 | — | 0480-tools-1.js |
| cadArrived | 32591 | 26 | — | 0480-tools-1.js |
| loadAR | 32618 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32621 | 4 | — | 0480-tools-1.js |
| arApi | 32627 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32634 | 3 | — | 0480-tools-1.js |
| loadTech | 32640 | 4 | — | 0480-tools-1.js |
| jsonOf | 32644 | 1 | — | 0480-tools-1.js |
| techApi | 32645 | 23 | — | 0480-tools-1.js |
| openTech | 32668 | 3 | — | 0480-tools-1.js |
| openToolLine | 32672 | 1 | — | 0480-tools-1.js |
| itKindOf | 32677 | 15 | — | 0480-tools-1.js |
| itWork | 32692 | 4 | — | 0480-tools-1.js |
| itPreview | 32697 | 8 | — | 0480-tools-1.js |
| itCommit | 32706 | 11 | — | 0480-tools-1.js |
| updateItBand | 32720 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32736 | 3 | — | 0480-tools-1.js |
| useTool | 32739 | 11 | — | 0480-tools-1.js |
| toolRow | 32750 | 5 | — | 0480-tools-1.js |
| openTools | 32755 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32821 | 2 | — | 0480-tools-1.js |
| PV | 32824 | 23 | — | 0480-tools-1.js |
| PHYS | 32849 | 144 | — | 0480-tools-1.js |
| sigDigits | 32994 | 8 | — | 0480-tools-1.js |
| sigRound | 33004 | 13 | — | 0480-tools-1.js |
| unitShow | 33018 | 1 | — | 0480-tools-1.js |
| supNum | 33019 | 1 | — | 0480-tools-1.js |
| unitDim | 33022 | 8 | — | 0480-tools-1.js |
| closedExpr | 33033 | 1 | — | 0480-tools-1.js |
| physValue | 33034 | 16 | — | 0480-tools-1.js |
| physParse | 33051 | 6 | — | 0480-tools-1.js |
| physSolve | 33058 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33100 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33295 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33296 | 1 | — | 0480-tools-1.js |
| prRng | 33299 | 5 | — | 0480-tools-1.js |
| prGcd | 33304 | 1 | — | 0480-tools-1.js |
| prQ | 33305 | 1 | — | 0480-tools-1.js |
| prQtext | 33306 | 1 | — | 0480-tools-1.js |
| prPoly | 33309 | 9 | — | 0480-tools-1.js |
| prMake | 33319 | 75 | — | 0480-tools-1.js |
| prSteps | 33395 | 1 | — | 0480-tools-1.js |
| prAsk | 33396 | 6 | — | 0480-tools-1.js |
| prAnswer | 33403 | 8 | — | 0480-tools-1.js |
| prParts | 33412 | 7 | — | 0480-tools-1.js |
| prJudge | 33420 | 23 | — | 0480-tools-1.js |
| prHint | 33444 | 11 | — | 0480-tools-1.js |
| prRedo | 33455 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33456 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33457 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33461 | 2 | — | 0480-tools-1.js |
| prIsIT | 33463 | 1 | — | 0480-tools-1.js |
| prSub | 33464 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33465 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33466 | 76 | — | 0480-tools-1.js |
| prAskIT | 33542 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33568 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33580 | 18 | — | 0480-tools-1.js |
| prHintIT | 33599 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33627 | 32 | — | 0480-tools-1.js |
| itGoName | 33775 | 6 | — | 0490-tools-2.js |
| itGo | 33781 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33786 | 23 | — | 0490-tools-2.js |
| openITIndex | 33809 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33823 | 13 | — | 0490-tools-2.js |
| prPrint | 33836 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33846 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33956 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34040 | 1 | — | 0490-tools-2.js |
| cardOf | 34049 | 1 | — | 0490-tools-2.js |
| levelName | 34050 | 1 | — | 0490-tools-2.js |
| openLearn | 34051 | 30 | — | 0490-tools-2.js |
| cardGraph | 34082 | 37 | — | 0490-tools-2.js |
| cardExample | 34123 | 18 | — | 0490-tools-2.js |
| cardSection | 34141 | 1 | — | 0490-tools-2.js |
| symLearned | 34158 | 1 | — | 0490-tools-2.js |
| symDictInto | 34159 | 26 | — | 0490-tools-2.js |
| symExample | 34189 | 7 | — | 0490-tools-2.js |
| symSlider | 34197 | 28 | — | 0490-tools-2.js |
| openSymCard | 34226 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34253 | 33 | — | 0490-tools-2.js |
| openCard | 34287 | 34 | — | 0490-tools-2.js |
| autoArgs | 34322 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34332 | 27 | — | 0490-tools-2.js |
| keyWhere | 34363 | 8 | — | 0490-tools-2.js |
| howShown | 34371 | 1 | — | 0490-tools-2.js |
| howGo | 34372 | 1 | — | 0490-tools-2.js |
| howRow | 34373 | 9 | — | 0490-tools-2.js |
| cardForLine | 34383 | 24 | — | 0490-tools-2.js |
| cardKeys | 34408 | 1 | — | 0490-tools-2.js |
| cardHow | 34413 | 7 | — | 0490-tools-2.js |
| lsE | 34421 | 1 | — | 0490-tools-2.js |
| lsS | 34422 | 1 | — | 0490-tools-2.js |
| ownText | 34424 | 1 | — | 0490-tools-2.js |
| lessonFill | 34435 | 10 | — | 0490-tools-2.js |
| prHow | 34447 | 1 | — | 0490-tools-2.js |
| unitSheet | 34450 | 10 | — | 0490-tools-2.js |
| newestLine | 34463 | 1 | — | 0490-tools-2.js |
| openToolId | 34464 | 1 | — | 0490-tools-2.js |
| open3dTry | 34465 | 7 | — | 0490-tools-2.js |
| needLine | 34472 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34473 | 36 | — | 0490-tools-2.js |
| openAppCard | 34509 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34528 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34533 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34541 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34553 | 8 | — | 0500-lists.js |
| openLists | 34561 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34571 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34638 | 2 | — | 0510-result-actions.js |
| copyActs | 34640 | 1 | — | 0510-result-actions.js |
| valueSheet | 34641 | 6 | — | 0510-result-actions.js |
| resultSheet | 34655 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34668 | 7 | — | 0510-result-actions.js |
| keepResult | 34682 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34856 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35064 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35106 | 1 | — | 0520-settings.js |
| updateChips | 35107 | 12 | — | 0520-settings.js |
| fitBar | 35127 | 6 | — | 0520-settings.js |
| fitEntry | 35147 | 15 | — | 0520-settings.js |
| fieldInSight | 35163 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35173 | 10 | — | 0520-settings.js |
| precisionOther | 35184 | 6 | — | 0520-settings.js |
| cycle | 35190 | 7 | — | 0520-settings.js |
| quickNow | 35201 | 1 | — | 0520-settings.js |
| quickSheet | 35202 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35224 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35246 | 5 | — | 0530-about.js |
| shareApp | 35252 | 6 | — | 0530-about.js |
| sendFeedback | 35260 | 9 | — | 0530-about.js |
| openAbout | 35269 | 51 | — | 0530-about.js |
| loadLicenses | 35321 | 10 | — | 0530-about.js |
| openLicenses | 35331 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35361 | 1 | — | 0540-pro.js |
| proPrompt | 35367 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35404 | 5 | — | 0540-pro.js |
| openTerms | 35412 | 1 | — | 0540-pro.js |
| cautionLine | 35418 | 4 | — | 0540-pro.js |
| joinSentences | 35423 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35428 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35440 | 1 | — | 0540-pro.js |
| PRO_LINE | 35442 | 24 | — | 0540-pro.js |
| PRO_INFO | 35467 | 32 | — | 0540-pro.js |
| proFeatures | 35503 | 7 | — | 0540-pro.js |
| proIco | 35533 | 6 | — | 0540-pro.js |
| freeFeatures | 35540 | 6 | — | 0540-pro.js |
| openPro | 35546 | 7 | — | 0540-pro.js |
| proStrip | 35557 | 18 | — | 0540-pro.js |
| fillPro | 35575 | 78 | — | 0540-pro.js |
| buyPro | 35653 | 4 | — | 0540-pro.js |
| restorePro | 35657 | 5 | — | 0540-pro.js |
| proChanged | 35663 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35679 | 30 | — | 0550-export.js |
| plainNumber | 35714 | 4 | — | 0550-export.js |
| clearHistImport | 35726 | 4 | histImport | 0550-export.js |
| importHistory | 35730 | 6 | histImport | 0550-export.js |
| csvContext | 35751 | 6 | — | 0550-export.js |
| readContext | 35757 | 13 | — | 0550-export.js |
| mapSnapshot | 35770 | 1 | — | 0550-export.js |
| fitFormOk | 35775 | 1 | — | 0550-export.js |
| histArith | 35776 | 1 | — | 0550-export.js |
| histValueOk | 35777 | 1 | — | 0550-export.js |
| saysExact | 35780 | 1 | — | 0550-export.js |
| keptValueOk | 35781 | 1 | — | 0550-export.js |
| histDec | 35789 | 1 | — | 0550-export.js |
| histKindCell | 35797 | 1 | — | 0550-export.js |
| histValueCell | 35805 | 1 | — | 0550-export.js |
| histSolFits | 35808 | 9 | — | 0550-export.js |
| histValueFits | 35820 | 21 | — | 0550-export.js |
| histToolFromFile | 35845 | 15 | — | 0550-export.js |
| exprForm | 35864 | 1 | — | 0550-export.js |
| histKeyExpr | 35865 | 1 | — | 0550-export.js |
| histFromComma | 35867 | 7 | — | 0550-export.js |
| histFromFile | 35878 | 6 | — | 0550-export.js |
| histExprFromFile | 35887 | 4 | — | 0550-export.js |
| histMinute | 35893 | 1 | — | 0550-export.js |
| histFileSame | 35906 | 23 | — | 0550-export.js |
| histAnswerKey | 35932 | 6 | — | 0550-export.js |
| histSameLine | 35941 | 2 | — | 0550-export.js |
| renumberRead | 35947 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35962 | 6 | — | 0550-export.js |
| parseHistoryFile | 35969 | 94 | — | 0550-export.js |
| histCsvKey | 36088 | 1 | — | 0550-export.js |
| readHistoryFile | 36097 | 85 | histPinned | 0550-export.js |
| historyFileText | 36186 | 1 | — | 0550-export.js |
| exportHistory | 36189 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36220 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36225 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36233 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36243 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36249 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36258 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36276 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36306 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36329 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36336 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36372 | 7 | — | 0570-back-pause.js |
| resetKeys | 36383 | 5 | — | 0570-back-pause.js |
| resetSheet | 36388 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36413 | 12 | — | 0570-back-pause.js |
| undoReady | 36427 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36431 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36433 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36436 | 7 | — | 0570-back-pause.js |
| resetAll | 36443 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36473 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36482 | 23 | — | 0570-back-pause.js |
| defsOf | 36505 | 1 | — | 0570-back-pause.js |
| namesGone | 36507 | 10 | — | 0570-back-pause.js |
| putBackLater | 36520 | 7 | — | 0570-back-pause.js |
| lostSheet | 36529 | 10 | — | 0570-back-pause.js |
| resetUndo | 36539 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36600 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36609 | 4 | — | 0570-back-pause.js |
| plainObj | 36613 | 1 | — | 0570-back-pause.js |
| keptInner | 36615 | 1 | — | 0570-back-pause.js |
| nameOk | 36617 | 1 | — | 0570-back-pause.js |
| textOk | 36618 | 1 | — | 0570-back-pause.js |
| defVarOk | 36619 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36620 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36623 | 2 | — | 0570-back-pause.js |
| backupValue | 36626 | 57 | — | 0570-back-pause.js |
| backupCheck | 36686 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36735 | 4 | — | 0570-back-pause.js |
| utf8Size | 36760 | 10 | — | 0570-back-pause.js |
| megabytes | 36770 | 1 | — | 0570-back-pause.js |
| groupedInt | 36771 | 1 | — | 0570-back-pause.js |
| backupOver | 36773 | 35 | — | 0570-back-pause.js |
| backupData | 36809 | 24 | — | 0570-back-pause.js |
| backupExport | 36833 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36870 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36884 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36902 | 13 | — | 0570-back-pause.js |
| backupArrived | 36916 | 7 | — | 0570-back-pause.js |
| backupSheet | 36924 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36954 | 1 | — | 0570-back-pause.js |
| defineEach | 36956 | 13 | — | 0570-back-pause.js |
| backupApply | 36969 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37020 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37021 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37054 | 3 | — | 0580-boot.js |
| activeSkin | 37057 | 1 | — | 0580-boot.js |
| skinFace | 37059 | 6 | — | 0580-boot.js |
| openSettingAt | 37066 | 8 | — | 0580-boot.js |
| openThemes | 37075 | 5 | — | 0580-boot.js |
| closeSkinTip | 37085 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37086 | 21 | skinTip | 0580-boot.js |
| tellBars | 37110 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37120 | 7 | — | 0580-boot.js |
| addKeyHint | 37128 | 4 | — | 0580-boot.js |
| syncKeyHints | 37132 | 6 | — | 0580-boot.js |
| fitKeyHints | 37140 | 13 | — | 0580-boot.js |
| applyTheme | 37154 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37185 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37209 | 19 | — | 0580-boot.js |
| chooseLanguage | 37231 | 5 | — | 0580-boot.js |
| langAutoLabel | 37237 | 5 | — | 0580-boot.js |
| langAutoNote | 37242 | 1 | — | 0580-boot.js |
| setLanguage | 37243 | 25 | — | 0580-boot.js |
| boot | 37292 | 29 | — | 0580-boot.js |
| startupMark | 37326 | 8 | — | 0580-boot.js |
| startEngine | 37334 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
