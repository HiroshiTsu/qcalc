# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,476、ページの関数の一番上の関数 1,674、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23449 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31377 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30408 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24841 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5358 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23193 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26279 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32133 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28276 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13987 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34941 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16915 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25493 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22278 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9205 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19586 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33185 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21271 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20356 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17138 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22070 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11602 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30008 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26632 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32934 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16658 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17701 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4831 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16410 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14690 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11770 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28510 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10944 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26804 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8322 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26932 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30281 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12721 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37104 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5322 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5322 | 3 | 2 | commit, commitWork |
| skinTip | 37169 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 35808 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27714 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35321 | 3 | 1 | startEngine |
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
| drawTangent | 14979 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15000 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15052 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15059 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15063 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15074 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15085 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15095 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15121 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15137 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15158 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15172 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15191 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15209 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15211 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15224 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15253 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15258 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15281 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15301 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15324 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15330 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15337 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15356 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15387 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15399 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15412 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15414 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15419 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15425 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15426 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15428 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15429 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15436 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15447 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15475 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15543 | 62 | — | 0230-area.js |
| syncAreaBox | 15606 | 8 | — | 0230-area.js |
| setAreaOpen | 15616 | 11 | — | 0230-area.js |
| revToggled | 15629 | 11 | — | 0230-area.js |
| revFailed | 15648 | 6 | — | 0230-area.js |
| revLit | 15654 | 1 | — | 0230-area.js |
| revTo3d | 15655 | 25 | — | 0230-area.js |
| revHint | 15682 | 13 | — | 0230-area.js |
| revReady | 15697 | 7 | — | 0230-area.js |
| buildShapes | 15708 | 27 | — | 0230-area.js |
| buildShapes2d | 15735 | 1 | — | 0230-area.js |
| drawShape2d | 15738 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15750 | 23 | — | 0230-area.js |
| areaG | 15773 | 1 | — | 0230-area.js |
| areaTyped | 15777 | 1 | — | 0230-area.js |
| areaPairChanged | 15778 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15850 | 16 | — | 0230-area.js |
| findCrossings | 15870 | 35 | — | 0230-area.js |
| crossingsOver | 15908 | 12 | — | 0230-area.js |
| niceNumber | 15922 | 14 | — | 0230-area.js |
| short | 15936 | 1 | — | 0230-area.js |
| splitRoots | 15938 | 8 | — | 0230-area.js |
| computeArea | 15949 | 11 | — | 0230-area.js |
| areaNotDrawn | 15961 | 10 | — | 0230-area.js |
| areaKey | 15972 | 4 | — | 0230-area.js |
| showAreaMode | 15976 | 7 | — | 0230-area.js |
| setAreaMode | 15983 | 11 | — | 0230-area.js |
| revealArea | 15995 | 9 | — | 0230-area.js |
| computeAreaOnly | 16005 | 75 | — | 0230-area.js |
| seriesY | 16082 | 11 | — | 0230-area.js |
| drawArea | 16093 | 88 | — | 0230-area.js |
| fmtK | 16182 | 5 | — | 0230-area.js |
| revState | 16188 | 4 | — | 0230-area.js |
| revUndoable | 16192 | 12 | — | 0230-area.js |
| revRestore | 16204 | 7 | — | 0230-area.js |
| revOpen | 16212 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16231 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16232 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16234 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16239 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16251 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16254 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16269 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16303 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16310 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16318 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16339 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16349 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16353 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16408 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16410 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16548 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16575 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16658 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16804 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16836 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16849 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16865 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16866 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16868 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16880 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16893 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16900 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16904 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16915 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17121 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17138 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17303 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17321 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17324 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17348 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17368 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17375 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17400 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17413 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17479 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17592 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17627 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17640 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17670 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17692 | 1 | — | 0260-volume.js |
| shapeTo3d | 17694 | 7 | — | 0260-volume.js |
| buildVolume3d | 17701 | 143 | — | 0260-volume.js |
| volumeAuto | 17846 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17858 | 6 | — | 0260-volume.js |
| drawSphere | 17866 | 26 | — | 0260-volume.js |
| clearVolume | 17893 | 8 | — | 0260-volume.js |
| setVolumeShade | 17903 | 15 | — | 0260-volume.js |
| solidNow | 17926 | 7 | — | 0260-volume.js |
| showSolidValues | 17933 | 17 | — | 0260-volume.js |
| solidRefresh | 17951 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17956 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17963 | 30 | — | 0260-volume.js |
| volumeSetup | 17994 | 10 | — | 0260-volume.js |
| realRegion | 18014 | 10 | — | 0260-volume.js |
| findRealRegion | 18024 | 58 | — | 0260-volume.js |
| signChanges | 18083 | 9 | — | 0260-volume.js |
| polar | 18092 | 1 | — | 0260-volume.js |
| regionExpr | 18095 | 6 | — | 0260-volume.js |
| regionNumeric | 18103 | 10 | — | 0260-volume.js |
| regionDigits | 18114 | 1 | — | 0260-volume.js |
| regionExact | 18120 | 1 | — | 0260-volume.js |
| regionIntegral | 18123 | 9 | — | 0260-volume.js |
| aboutValue | 18133 | 1 | — | 0260-volume.js |
| computeVolume | 18136 | 32 | — | 0260-volume.js |
| encOffer | 18171 | 9 | — | 0260-volume.js |
| computeSurface | 18182 | 64 | — | 0260-volume.js |
| encD | 18269 | 1 | — | 0260-volume.js |
| encGrid | 18271 | 5 | — | 0260-volume.js |
| encParts | 18277 | 22 | — | 0260-volume.js |
| encEdge | 18301 | 14 | — | 0260-volume.js |
| nearSimples | 18316 | 12 | — | 0260-volume.js |
| nearSimple | 18328 | 1 | — | 0260-volume.js |
| shiftSq | 18330 | 1 | — | 0260-volume.js |
| encValues | 18332 | 1 | — | 0260-volume.js |
| encRound | 18334 | 39 | — | 0260-volume.js |
| encRect | 18375 | 33 | — | 0260-volume.js |
| encSum | 18410 | 28 | — | 0260-volume.js |
| encNumeric | 18440 | 6 | — | 0260-volume.js |
| encText | 18447 | 12 | — | 0260-volume.js |
| encExpr | 18461 | 13 | — | 0260-volume.js |
| encIntegral | 18476 | 20 | — | 0260-volume.js |
| encRegion | 18499 | 34 | — | 0260-volume.js |
| computeEnclosed | 18534 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18624 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18625 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18638 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18650 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18671 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18673 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18773 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18846 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18863 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18863 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18865 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18872 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18887 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18895 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18901 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18935 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18945 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18957 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19041 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19047 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19056 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19135 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19137 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19146 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19171 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19202 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19268 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19288 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19301 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19312 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19313 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19319 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19377 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19378 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19378 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19379 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19380 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19381 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19382 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19419 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19433 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19434 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19440 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19464 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19473 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19508 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19515 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19518 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19525 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19543 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19547 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19573 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19580 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19585 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19586 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19774 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19787 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19837 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19845 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19861 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19895 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19913 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19914 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19921 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19927 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19939 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19944 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19959 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19978 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19999 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20049 | 10 | — | 0290-3d-plot-1.js |
| labText | 20060 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20063 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20064 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20075 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20090 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20095 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20114 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20129 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20158 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20160 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20162 | 1 | — | 0290-3d-plot-1.js |
| digits | 20164 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20174 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20178 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20185 | 29 | — | 0290-3d-plot-1.js |
| digText | 20215 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20224 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20226 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20228 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20232 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20244 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20324 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20333 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20349 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20356 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20529 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20556 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20585 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20606 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20618 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20631 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20644 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20702 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20705 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20734 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20812 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20843 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20884 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20929 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20936 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20942 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20951 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20956 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20962 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20963 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20964 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20968 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20969 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20970 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20978 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21030 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21054 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21111 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21141 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21174 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21198 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21205 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21264 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21271 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21482 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21501 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21544 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21547 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21548 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21550 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21554 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21560 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21675 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21724 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21744 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21879 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21892 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21949 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22070 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22235 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22278 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22479 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22500 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22502 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22513 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22532 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22563 | 1 | — | 0310-3d-plot-3.js |
| pp | 22565 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22568 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22575 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22585 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22592 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22630 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22670 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22678 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22685 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22715 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22717 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22724 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22741 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22755 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22830 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22945 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23015 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23044 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23097 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23122 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23181 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23193 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23445 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23449 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24236 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24249 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24270 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24301 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24521 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24522 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24524 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24533 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24534 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24536 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24539 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24540 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24546 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24557 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24558 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24571 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24604 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24618 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24638 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24661 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24685 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24706 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24721 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24741 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24767 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24778 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24802 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24815 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24841 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25378 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25384 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25386 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25405 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25463 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25467 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25473 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25481 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25493 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25699 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25702 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25705 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25706 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25707 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25733 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25740 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25752 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25761 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25781 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25804 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25810 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25814 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25833 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25871 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25915 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25949 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25951 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25952 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25958 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25960 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25972 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25985 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25997 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26008 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26027 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26040 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26062 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26069 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26081 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26086 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26131 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26159 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26174 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26211 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26279 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26499 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26524 | 14 | — | 0380-user-definitions.js |
| noteNames | 26539 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26558 | 8 | — | 0380-user-definitions.js |
| noArgument | 26567 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26568 | 27 | — | 0380-user-definitions.js |
| renameDef | 26599 | 9 | — | 0380-user-definitions.js |
| defsNow | 26609 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26615 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26631 | 1 | — | 0380-user-definitions.js |
| openDefs | 26632 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26778 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26786 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26805 | 9 | — | 0390-exchange-rates.js |
| openRates | 26814 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26848 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26858 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26859 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26868 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26879 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26889 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26933 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26954 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26966 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26979 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26992 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26993 | 28 | — | 0400-history-search-selection.js |
| selKey | 27026 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27027 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27051 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27076 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27084 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27113 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27121 | 12 | — | 0400-history-search-selection.js |
| selMore | 27133 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27206 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27211 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27223 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27224 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27240 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27249 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27275 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27301 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27315 | 7 | — | 0410-memory-keys.js |
| showMemory | 27322 | 10 | — | 0410-memory-keys.js |
| memOp | 27338 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27356 | 3 | — | 0410-memory-keys.js |
| memAdd | 27361 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27429 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27443 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27448 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27465 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27475 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27481 | 5 | — | 0420-what-is-new.js |
| closeNews | 27488 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27489 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27545 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27568 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27569 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27572 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27583 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27585 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27614 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27624 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27629 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27638 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27688 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27690 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27706 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27715 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27724 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27742 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27764 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27782 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27791 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27808 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27811 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27817 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27826 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27836 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27847 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27871 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27892 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27893 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27907 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27913 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27919 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27934 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28038 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28045 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28073 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28079 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28088 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28095 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28102 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28104 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28110 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28115 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28120 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28121 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28122 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28131 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28136 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28147 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28154 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28178 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28181 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28198 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28229 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28236 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28239 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28242 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28246 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28257 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28276 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28495 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28513 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28515 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28523 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28526 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28535 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28542 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28549 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28577 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28578 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28582 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28594 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28608 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28670 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28703 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28791 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28804 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28837 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28901 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28903 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28941 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28948 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28950 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28951 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28955 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28957 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28964 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28964 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28966 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28967 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28968 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28970 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28972 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28985 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28989 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28990 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28994 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29053 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29063 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29073 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29171 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29245 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29294 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29368 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29408 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29414 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29472 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29479 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29481 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29501 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29502 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29503 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29505 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29508 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29509 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29555 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29570 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29574 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29580 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29586 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29632 | 1 | — | 0450-conversion.js |
| fuelFrom | 29633 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29636 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29655 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29657 | 5 | — | 0460-statistics-1.js |
| statNum | 29663 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29678 | 5 | — | 0460-statistics-1.js |
| statVal | 29687 | 4 | — | 0460-statistics-1.js |
| statPlain | 29699 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29710 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29722 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29734 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29747 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29754 | 4 | — | 0460-statistics-1.js |
| statMedian | 29764 | 1 | — | 0460-statistics-1.js |
| statSum | 29768 | 5 | — | 0460-statistics-1.js |
| statOne | 29774 | 17 | — | 0460-statistics-1.js |
| allSame | 29794 | 1 | — | 0460-statistics-1.js |
| statLine | 29797 | 17 | — | 0460-statistics-1.js |
| statR2 | 29816 | 10 | — | 0460-statistics-1.js |
| statModels | 29827 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29944 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29957 | 21 | — | 0460-statistics-1.js |
| slipKey | 30006 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30008 | 155 | — | 0460-statistics-1.js |
| importDecode | 30178 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30195 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30216 | 7 | — | 0460-statistics-1.js |
| importParse | 30224 | 33 | — | 0460-statistics-1.js |
| importFailText | 30257 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30268 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30283 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30358 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30382 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30388 | 2 | — | 0460-statistics-1.js |
| noteWord | 30392 | 1 | — | 0460-statistics-1.js |
| noteUses | 30394 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30408 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31082 | 9 | — | 0460-statistics-1.js |
| DISTS | 31092 | 7 | — | 0460-statistics-1.js |
| distCheck | 31101 | 7 | — | 0460-statistics-1.js |
| distPdf | 31109 | 14 | — | 0460-statistics-1.js |
| distMoments | 31144 | 7 | — | 0470-statistics-2.js |
| distRange | 31151 | 8 | — | 0470-statistics-2.js |
| distExpr | 31165 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31182 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31225 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31253 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31269 | 8 | — | 0470-statistics-2.js |
| tickNum | 31277 | 1 | — | 0470-statistics-2.js |
| binStep | 31281 | 10 | — | 0470-statistics-2.js |
| statPoly | 31292 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31313 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31315 | 1 | — | 0470-statistics-2.js |
| statsNow | 31321 | 1 | — | 0470-statistics-2.js |
| statsWith | 31328 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31340 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31363 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31377 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32119 | 5 | — | 0470-statistics-2.js |
| convertPane | 32126 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32133 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32557 | 1 | — | 0480-tools-1.js |
| toolMatches | 32558 | 6 | — | 0480-tools-1.js |
| toolTexts | 32569 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32582 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32591 | 4 | — | 0480-tools-1.js |
| toolMoment | 32600 | 1 | — | 0480-tools-1.js |
| toolCopy | 32601 | 1 | — | 0480-tools-1.js |
| toolKeep | 32602 | 1 | — | 0480-tools-1.js |
| toolMemo | 32604 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32605 | 1 | — | 0480-tools-1.js |
| itApi | 32606 | 8 | — | 0480-tools-1.js |
| loadCAD | 32615 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32621 | 4 | — | 0480-tools-1.js |
| cadApi | 32625 | 12 | — | 0480-tools-1.js |
| openCAD | 32637 | 4 | — | 0480-tools-1.js |
| pickCad | 32643 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32668 | 8 | — | 0480-tools-1.js |
| cadArrived | 32676 | 26 | — | 0480-tools-1.js |
| loadAR | 32703 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32706 | 4 | — | 0480-tools-1.js |
| arApi | 32712 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32719 | 3 | — | 0480-tools-1.js |
| loadTech | 32725 | 4 | — | 0480-tools-1.js |
| jsonOf | 32729 | 1 | — | 0480-tools-1.js |
| techApi | 32730 | 23 | — | 0480-tools-1.js |
| openTech | 32753 | 3 | — | 0480-tools-1.js |
| openToolLine | 32757 | 1 | — | 0480-tools-1.js |
| itKindOf | 32762 | 15 | — | 0480-tools-1.js |
| itWork | 32777 | 4 | — | 0480-tools-1.js |
| itPreview | 32782 | 8 | — | 0480-tools-1.js |
| itCommit | 32791 | 11 | — | 0480-tools-1.js |
| updateItBand | 32805 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32821 | 3 | — | 0480-tools-1.js |
| useTool | 32824 | 11 | — | 0480-tools-1.js |
| toolRow | 32835 | 5 | — | 0480-tools-1.js |
| openTools | 32840 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32906 | 2 | — | 0480-tools-1.js |
| PV | 32909 | 23 | — | 0480-tools-1.js |
| PHYS | 32934 | 144 | — | 0480-tools-1.js |
| sigDigits | 33079 | 8 | — | 0480-tools-1.js |
| sigRound | 33089 | 13 | — | 0480-tools-1.js |
| unitShow | 33103 | 1 | — | 0480-tools-1.js |
| supNum | 33104 | 1 | — | 0480-tools-1.js |
| unitDim | 33107 | 8 | — | 0480-tools-1.js |
| closedExpr | 33118 | 1 | — | 0480-tools-1.js |
| physValue | 33119 | 16 | — | 0480-tools-1.js |
| physParse | 33136 | 6 | — | 0480-tools-1.js |
| physSolve | 33143 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33185 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33380 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33381 | 1 | — | 0480-tools-1.js |
| prRng | 33384 | 5 | — | 0480-tools-1.js |
| prGcd | 33389 | 1 | — | 0480-tools-1.js |
| prQ | 33390 | 1 | — | 0480-tools-1.js |
| prQtext | 33391 | 1 | — | 0480-tools-1.js |
| prPoly | 33394 | 9 | — | 0480-tools-1.js |
| prMake | 33404 | 75 | — | 0480-tools-1.js |
| prSteps | 33480 | 1 | — | 0480-tools-1.js |
| prAsk | 33481 | 6 | — | 0480-tools-1.js |
| prAnswer | 33488 | 8 | — | 0480-tools-1.js |
| prParts | 33497 | 7 | — | 0480-tools-1.js |
| prJudge | 33505 | 23 | — | 0480-tools-1.js |
| prHint | 33529 | 11 | — | 0480-tools-1.js |
| prRedo | 33540 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33541 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33542 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33546 | 2 | — | 0480-tools-1.js |
| prIsIT | 33548 | 1 | — | 0480-tools-1.js |
| prSub | 33549 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33550 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33551 | 76 | — | 0480-tools-1.js |
| prAskIT | 33627 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33653 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33665 | 18 | — | 0480-tools-1.js |
| prHintIT | 33684 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33712 | 32 | — | 0480-tools-1.js |
| itGoName | 33860 | 6 | — | 0490-tools-2.js |
| itGo | 33866 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33871 | 23 | — | 0490-tools-2.js |
| openITIndex | 33894 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33908 | 13 | — | 0490-tools-2.js |
| prPrint | 33921 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33931 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34041 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34125 | 1 | — | 0490-tools-2.js |
| cardOf | 34134 | 1 | — | 0490-tools-2.js |
| levelName | 34135 | 1 | — | 0490-tools-2.js |
| openLearn | 34136 | 30 | — | 0490-tools-2.js |
| cardGraph | 34167 | 37 | — | 0490-tools-2.js |
| cardExample | 34208 | 18 | — | 0490-tools-2.js |
| cardSection | 34226 | 1 | — | 0490-tools-2.js |
| symLearned | 34243 | 1 | — | 0490-tools-2.js |
| symDictInto | 34244 | 26 | — | 0490-tools-2.js |
| symExample | 34274 | 7 | — | 0490-tools-2.js |
| symSlider | 34282 | 28 | — | 0490-tools-2.js |
| openSymCard | 34311 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34338 | 33 | — | 0490-tools-2.js |
| openCard | 34372 | 34 | — | 0490-tools-2.js |
| autoArgs | 34407 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34417 | 27 | — | 0490-tools-2.js |
| keyWhere | 34448 | 8 | — | 0490-tools-2.js |
| howShown | 34456 | 1 | — | 0490-tools-2.js |
| howGo | 34457 | 1 | — | 0490-tools-2.js |
| howRow | 34458 | 9 | — | 0490-tools-2.js |
| cardForLine | 34468 | 24 | — | 0490-tools-2.js |
| cardKeys | 34493 | 1 | — | 0490-tools-2.js |
| cardHow | 34498 | 7 | — | 0490-tools-2.js |
| lsE | 34506 | 1 | — | 0490-tools-2.js |
| lsS | 34507 | 1 | — | 0490-tools-2.js |
| ownText | 34509 | 1 | — | 0490-tools-2.js |
| lessonFill | 34520 | 10 | — | 0490-tools-2.js |
| prHow | 34532 | 1 | — | 0490-tools-2.js |
| unitSheet | 34535 | 10 | — | 0490-tools-2.js |
| newestLine | 34548 | 1 | — | 0490-tools-2.js |
| openToolId | 34549 | 1 | — | 0490-tools-2.js |
| open3dTry | 34550 | 7 | — | 0490-tools-2.js |
| needLine | 34557 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34558 | 36 | — | 0490-tools-2.js |
| openAppCard | 34594 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34613 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34618 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34626 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34638 | 8 | — | 0500-lists.js |
| openLists | 34646 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34656 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34723 | 2 | — | 0510-result-actions.js |
| copyActs | 34725 | 1 | — | 0510-result-actions.js |
| valueSheet | 34726 | 6 | — | 0510-result-actions.js |
| resultSheet | 34740 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34753 | 7 | — | 0510-result-actions.js |
| keepResult | 34767 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34941 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35149 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35191 | 1 | — | 0520-settings.js |
| updateChips | 35192 | 12 | — | 0520-settings.js |
| fitBar | 35212 | 6 | — | 0520-settings.js |
| fitEntry | 35232 | 15 | — | 0520-settings.js |
| fieldInSight | 35248 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35258 | 10 | — | 0520-settings.js |
| precisionOther | 35269 | 6 | — | 0520-settings.js |
| cycle | 35275 | 7 | — | 0520-settings.js |
| quickNow | 35286 | 1 | — | 0520-settings.js |
| quickSheet | 35287 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35309 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35331 | 5 | — | 0530-about.js |
| shareApp | 35337 | 6 | — | 0530-about.js |
| sendFeedback | 35345 | 9 | — | 0530-about.js |
| openAbout | 35354 | 51 | — | 0530-about.js |
| loadLicenses | 35406 | 10 | — | 0530-about.js |
| openLicenses | 35416 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35446 | 1 | — | 0540-pro.js |
| proPrompt | 35452 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35489 | 5 | — | 0540-pro.js |
| openTerms | 35497 | 1 | — | 0540-pro.js |
| cautionLine | 35503 | 4 | — | 0540-pro.js |
| joinSentences | 35508 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35513 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35525 | 1 | — | 0540-pro.js |
| PRO_LINE | 35527 | 24 | — | 0540-pro.js |
| PRO_INFO | 35552 | 32 | — | 0540-pro.js |
| proFeatures | 35588 | 7 | — | 0540-pro.js |
| proIco | 35618 | 6 | — | 0540-pro.js |
| freeFeatures | 35625 | 6 | — | 0540-pro.js |
| openPro | 35631 | 7 | — | 0540-pro.js |
| proStrip | 35642 | 18 | — | 0540-pro.js |
| fillPro | 35660 | 78 | — | 0540-pro.js |
| buyPro | 35738 | 4 | — | 0540-pro.js |
| restorePro | 35742 | 5 | — | 0540-pro.js |
| proChanged | 35748 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35764 | 30 | — | 0550-export.js |
| plainNumber | 35799 | 4 | — | 0550-export.js |
| clearHistImport | 35811 | 4 | histImport | 0550-export.js |
| importHistory | 35815 | 6 | histImport | 0550-export.js |
| csvContext | 35836 | 6 | — | 0550-export.js |
| readContext | 35842 | 13 | — | 0550-export.js |
| mapSnapshot | 35855 | 1 | — | 0550-export.js |
| fitFormOk | 35860 | 1 | — | 0550-export.js |
| histArith | 35861 | 1 | — | 0550-export.js |
| histValueOk | 35862 | 1 | — | 0550-export.js |
| saysExact | 35865 | 1 | — | 0550-export.js |
| keptValueOk | 35866 | 1 | — | 0550-export.js |
| histDec | 35874 | 1 | — | 0550-export.js |
| histKindCell | 35882 | 1 | — | 0550-export.js |
| histValueCell | 35890 | 1 | — | 0550-export.js |
| histSolFits | 35893 | 9 | — | 0550-export.js |
| histValueFits | 35905 | 21 | — | 0550-export.js |
| histToolFromFile | 35930 | 15 | — | 0550-export.js |
| exprForm | 35949 | 1 | — | 0550-export.js |
| histKeyExpr | 35950 | 1 | — | 0550-export.js |
| histFromComma | 35952 | 7 | — | 0550-export.js |
| histFromFile | 35963 | 6 | — | 0550-export.js |
| histExprFromFile | 35972 | 4 | — | 0550-export.js |
| histMinute | 35978 | 1 | — | 0550-export.js |
| histFileSame | 35991 | 23 | — | 0550-export.js |
| histAnswerKey | 36017 | 6 | — | 0550-export.js |
| histSameLine | 36026 | 2 | — | 0550-export.js |
| renumberRead | 36032 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36047 | 6 | — | 0550-export.js |
| parseHistoryFile | 36054 | 94 | — | 0550-export.js |
| histCsvKey | 36173 | 1 | — | 0550-export.js |
| readHistoryFile | 36182 | 85 | histPinned | 0550-export.js |
| historyFileText | 36271 | 1 | — | 0550-export.js |
| exportHistory | 36274 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36305 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36310 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36318 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36328 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36334 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36343 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36361 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36391 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36414 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36421 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36457 | 7 | — | 0570-back-pause.js |
| resetKeys | 36468 | 5 | — | 0570-back-pause.js |
| resetSheet | 36473 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36498 | 12 | — | 0570-back-pause.js |
| undoReady | 36512 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36516 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36518 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36521 | 7 | — | 0570-back-pause.js |
| resetAll | 36528 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36558 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36567 | 23 | — | 0570-back-pause.js |
| defsOf | 36590 | 1 | — | 0570-back-pause.js |
| namesGone | 36592 | 10 | — | 0570-back-pause.js |
| putBackLater | 36605 | 7 | — | 0570-back-pause.js |
| lostSheet | 36614 | 10 | — | 0570-back-pause.js |
| resetUndo | 36624 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36685 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36694 | 4 | — | 0570-back-pause.js |
| plainObj | 36698 | 1 | — | 0570-back-pause.js |
| keptInner | 36700 | 1 | — | 0570-back-pause.js |
| nameOk | 36702 | 1 | — | 0570-back-pause.js |
| textOk | 36703 | 1 | — | 0570-back-pause.js |
| defVarOk | 36704 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36705 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36708 | 2 | — | 0570-back-pause.js |
| backupValue | 36711 | 57 | — | 0570-back-pause.js |
| backupCheck | 36771 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36820 | 4 | — | 0570-back-pause.js |
| utf8Size | 36845 | 10 | — | 0570-back-pause.js |
| megabytes | 36855 | 1 | — | 0570-back-pause.js |
| groupedInt | 36856 | 1 | — | 0570-back-pause.js |
| backupOver | 36858 | 35 | — | 0570-back-pause.js |
| backupData | 36894 | 24 | — | 0570-back-pause.js |
| backupExport | 36918 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36955 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36969 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36987 | 13 | — | 0570-back-pause.js |
| backupArrived | 37001 | 7 | — | 0570-back-pause.js |
| backupSheet | 37009 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37039 | 1 | — | 0570-back-pause.js |
| defineEach | 37041 | 13 | — | 0570-back-pause.js |
| backupApply | 37054 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37105 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37106 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37139 | 3 | — | 0580-boot.js |
| activeSkin | 37142 | 1 | — | 0580-boot.js |
| skinFace | 37144 | 6 | — | 0580-boot.js |
| openSettingAt | 37151 | 8 | — | 0580-boot.js |
| openThemes | 37160 | 5 | — | 0580-boot.js |
| closeSkinTip | 37170 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37171 | 21 | skinTip | 0580-boot.js |
| tellBars | 37195 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37205 | 7 | — | 0580-boot.js |
| addKeyHint | 37213 | 4 | — | 0580-boot.js |
| syncKeyHints | 37217 | 6 | — | 0580-boot.js |
| fitKeyHints | 37225 | 13 | — | 0580-boot.js |
| applyTheme | 37239 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37270 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37294 | 19 | — | 0580-boot.js |
| chooseLanguage | 37316 | 5 | — | 0580-boot.js |
| langAutoLabel | 37322 | 5 | — | 0580-boot.js |
| langAutoNote | 37327 | 1 | — | 0580-boot.js |
| setLanguage | 37328 | 25 | — | 0580-boot.js |
| boot | 37377 | 29 | — | 0580-boot.js |
| startupMark | 37411 | 8 | — | 0580-boot.js |
| startEngine | 37419 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
