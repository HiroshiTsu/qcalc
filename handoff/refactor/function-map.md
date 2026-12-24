# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,389、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23363 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31285 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30316 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24754 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5357 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23107 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26192 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28184 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32041 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13901 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34844 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16829 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25406 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22192 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9203 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19500 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33088 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21185 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20270 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17052 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21984 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11600 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29916 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26545 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32839 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16572 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17615 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4830 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16324 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14604 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11768 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28418 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10942 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2554 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26717 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8321 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26845 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30189 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12719 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37017 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5321 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5321 | 3 | 2 | commit, commitWork |
| skinTip | 37082 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5321 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12153 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12719 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35721 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3489 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 27622 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35234 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2689 | 2 | 1 | rpnPaint |
| previewTimer | 3489 | 2 | 1 | exprChanged |
| busyTimer | 5321 | 2 | 1 | commitWork |
| flashTimer | 5644 | 2 | 1 | flashRecorded |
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
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 15 | — | 0080-elements-1.js |
| rpnOp | 2613 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2638 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2649 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2660 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2666 | 7 | — | 0080-elements-1.js |
| rpnShown | 2677 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2690 | 29 | rpnEl | 0080-elements-1.js |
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
| kmBuild | 3364 | 11 | — | 0086-key-modes.js |
| kmTitle | 3375 | 1 | — | 0086-key-modes.js |
| kmChoose | 3376 | 5 | — | 0086-key-modes.js |
| kmSet | 3381 | 4 | — | 0086-key-modes.js |
| kmSync | 3386 | 22 | — | 0086-key-modes.js |
| kmLeave | 3409 | 1 | — | 0086-key-modes.js |
| focusExpr | 3410 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3423 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3442 | 9 | — | 0090-elements-2.js |
| givenExpr | 3458 | 21 | — | 0090-elements-2.js |
| normalizeField | 3479 | 7 | — | 0090-elements-2.js |
| noteField | 3496 | 9 | — | 0090-elements-2.js |
| stepField | 3505 | 13 | — | 0090-elements-2.js |
| syncTyping | 3520 | 1 | — | 0090-elements-2.js |
| exprChanged | 3521 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3542 | 1 | — | 0090-elements-2.js |
| asRead | 3543 | 1 | — | 0090-elements-2.js |
| treeProblem | 3545 | 17 | — | 0090-elements-2.js |
| isOpen | 3563 | 1 | — | 0090-elements-2.js |
| updateMathView | 3568 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3598 | 9 | — | 0090-elements-2.js |
| mathMarks | 3610 | 9 | — | 0090-elements-2.js |
| naturalSource | 3622 | 8 | — | 0090-elements-2.js |
| revealAt | 3630 | 10 | — | 0090-elements-2.js |
| revealIn | 3641 | 5 | — | 0090-elements-2.js |
| inputNotes | 3678 | 75 | — | 0090-elements-2.js |
| withNotes | 3755 | 10 | — | 0090-elements-2.js |
| previewFor | 3767 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3792 | 9 | — | 0090-elements-2.js |
| previewRefs | 3804 | 9 | — | 0090-elements-2.js |
| runPreview | 3813 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3850 | 16 | — | 0090-elements-2.js |
| shownText | 3867 | 6 | — | 0090-elements-2.js |
| displayResult | 3873 | 6 | — | 0090-elements-2.js |
| copyResultText | 3881 | 5 | — | 0090-elements-2.js |
| latexOf | 3889 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3923 | 20 | — | 0090-elements-2.js |
| ungroupText | 3945 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3951 | 4 | — | 0090-elements-2.js |
| resultText | 3955 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3966 | 40 | — | 0090-elements-2.js |
| supText | 4019 | 1 | — | 0090-elements-2.js |
| topApprox | 4021 | 13 | — | 0090-elements-2.js |
| resultLines | 4035 | 7 | — | 0090-elements-2.js |
| hasUnits | 4043 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4049 | 7 | — | 0090-elements-2.js |
| numberNodes | 4059 | 41 | — | 0090-elements-2.js |
| plainInto | 4101 | 14 | — | 0090-elements-2.js |
| groupText | 4121 | 14 | — | 0090-elements-2.js |
| mathWords | 4139 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4203 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4234 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4271 | 7 | — | 0090-elements-2.js |
| showResult | 4278 | 20 | — | 0090-elements-2.js |
| showReply | 4298 | 1 | — | 0090-elements-2.js |
| fitLines | 4301 | 33 | — | 0090-elements-2.js |
| isMathWord | 4337 | 1 | — | 0090-elements-2.js |
| mathResult | 4340 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4551 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4552 | 6 | — | 0090-elements-2.js |
| kindText | 4590 | 7 | — | 0090-elements-2.js |
| localMessage | 4599 | 15 | — | 0090-elements-2.js |
| sayable | 4622 | 1 | — | 0090-elements-2.js |
| POLE | 4623 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4624 | 1 | — | 0090-elements-2.js |
| typedCall | 4626 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4630 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4641 | 1 | — | 0100-giac-1.js |
| casKind | 4645 | 4 | — | 0100-giac-1.js |
| lateReply | 4649 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4651 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4662 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4663 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4673 | 7 | — | 0100-giac-1.js |
| casHint | 4681 | 13 | — | 0100-giac-1.js |
| casLoad | 4697 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4701 | 9 | — | 0100-giac-1.js |
| casFailText | 4712 | 1 | — | 0100-giac-1.js |
| casPlain | 4719 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4720 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4725 | 6 | — | 0100-giac-1.js |
| casChecks | 4734 | 1 | — | 0100-giac-1.js |
| casSame | 4735 | 1 | — | 0100-giac-1.js |
| casClose | 4735 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4736 | 1 | — | 0100-giac-1.js |
| casCheck | 4736 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4743 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4773 | 21 | — | 0100-giac-1.js |
| casAngled | 4799 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4805 | 12 | — | 0100-giac-1.js |
| casSigned | 4820 | 9 | — | 0100-giac-1.js |
| casTry | 4830 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4976 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4999 | 64 | — | 0100-giac-1.js |
| whyNone | 5064 | 6 | — | 0100-giac-1.js |
| topArgs | 5071 | 10 | — | 0100-giac-1.js |
| orderNote | 5083 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5086 | 1 | — | 0100-giac-1.js |
| engineForm | 5087 | 1 | — | 0100-giac-1.js |
| exactAgain | 5098 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5109 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5147 | 15 | — | 0100-giac-1.js |
| quantityName | 5162 | 1 | — | 0100-giac-1.js |
| dimText | 5164 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5176 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5181 | 25 | — | 0100-giac-1.js |
| showPreview | 5214 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5226 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5227 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5228 | 36 | — | 0100-giac-1.js |
| inchHint | 5267 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5278 | 1 | — | 0100-giac-1.js |
| symbolNote | 5281 | 21 | — | 0100-giac-1.js |
| inchNote | 5302 | 11 | — | 0100-giac-1.js |
| cutMessage | 5314 | 6 | — | 0100-giac-1.js |
| commit | 5338 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5354 | 3 | — | 0100-giac-1.js |
| commitWork | 5357 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5638 | 1 | — | 0100-giac-1.js |
| keptStale | 5639 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5641 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5645 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5654 | 12 | — | 0100-giac-1.js |
| keepLine | 5666 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5707 | 20 | — | 0100-giac-1.js |
| releaseKept | 5729 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5761 | 1 | — | 0100-giac-1.js |
| keptCut | 5768 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5819 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5844 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5854 | 16 | — | 0100-giac-1.js |
| definitionMade | 5870 | 24 | — | 0100-giac-1.js |
| setInput | 5894 | 12 | — | 0100-giac-1.js |
| hasAns | 5912 | 1 | — | 0110-giac-2.js |
| ansResolved | 5913 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5934 | 7 | — | 0110-giac-2.js |
| announce | 5966 | 7 | — | 0110-giac-2.js |
| formBoxes | 5999 | 1 | — | 0110-giac-2.js |
| cfRow | 6001 | 1 | — | 0110-giac-2.js |
| cfCol | 6002 | 1 | — | 0110-giac-2.js |
| cfOp | 6003 | 1 | — | 0110-giac-2.js |
| cfBig | 6004 | 1 | — | 0110-giac-2.js |
| cfT | 6005 | 1 | — | 0110-giac-2.js |
| cfLbl | 6006 | 1 | — | 0110-giac-2.js |
| textWidth | 6106 | 1 | — | 0110-giac-2.js |
| cfTeX | 6108 | 1 | — | 0110-giac-2.js |
| renderTeX | 6109 | 4 | — | 0110-giac-2.js |
| scanBox | 6117 | 11 | — | 0110-giac-2.js |
| boxText | 6129 | 5 | — | 0110-giac-2.js |
| asUnknown | 6137 | 5 | — | 0110-giac-2.js |
| formUnknown | 6145 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6147 | 9 | — | 0110-giac-2.js |
| formVar | 6157 | 5 | — | 0110-giac-2.js |
| formValue | 6162 | 10 | — | 0110-giac-2.js |
| eqNames | 6173 | 4 | — | 0110-giac-2.js |
| countEq | 6177 | 1 | — | 0110-giac-2.js |
| formProblems | 6179 | 36 | — | 0110-giac-2.js |
| formMissing | 6216 | 9 | — | 0110-giac-2.js |
| openForm | 6226 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6349 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6411 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6435 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6485 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6489 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6524 | 7 | — | 0110-giac-2.js |
| showCellPos | 6531 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6536 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6565 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6575 | 1 | — | 0110-giac-2.js |
| buildEquations | 6576 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6610 | 2 | — | 0110-giac-2.js |
| removeEquation | 6612 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6623 | 6 | — | 0110-giac-2.js |
| eqSide | 6630 | 5 | — | 0110-giac-2.js |
| solveExpr | 6635 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6649 | 4 | — | 0110-giac-2.js |
| closeForm | 6653 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6665 | 4 | — | 0110-giac-2.js |
| focusBox | 6672 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6681 | 11 | — | 0110-giac-2.js |
| formEnter | 6695 | 17 | — | 0110-giac-2.js |
| formChanged | 6712 | 68 | — | 0110-giac-2.js |
| revealResult | 6784 | 14 | — | 0110-giac-2.js |
| formInsert | 6799 | 17 | — | 0110-giac-2.js |
| formCalculate | 6816 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6849 | 8 | — | 0110-giac-2.js |
| formRestore | 6857 | 8 | — | 0110-giac-2.js |
| formRemember | 6866 | 19 | — | 0110-giac-2.js |
| keepDraft | 6888 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6893 | 5 | — | 0110-giac-2.js |
| formStep | 6899 | 14 | — | 0110-giac-2.js |
| formClear | 6913 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6924 | 23 | — | 0110-giac-2.js |
| matrixCells | 6948 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6958 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6971 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6988 | 11 | — | 0110-giac-2.js |
| pasteValue | 7001 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7009 | 10 | — | 0110-giac-2.js |
| pastedValues | 7020 | 12 | — | 0110-giac-2.js |
| pasteText | 7034 | 6 | — | 0110-giac-2.js |
| clipApi | 7043 | 1 | — | 0110-giac-2.js |
| clipShow | 7046 | 4 | — | 0110-giac-2.js |
| clipLook | 7050 | 8 | — | 0110-giac-2.js |
| clipPaste | 7058 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7071 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7138 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7147 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7176 | 27 | — | 0110-giac-2.js |
| parseBlock | 7203 | 17 | — | 0110-giac-2.js |
| formPaste | 7220 | 42 | — | 0110-giac-2.js |
| splitTop | 7264 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7275 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7318 | 9 | — | 0110-giac-2.js |
| hasX | 7333 | 1 | — | 0110-giac-2.js |
| r6 | 7334 | 1 | — | 0110-giac-2.js |
| eqVars | 7335 | 4 | — | 0110-giac-2.js |
| formGraphable | 7339 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7359 | 12 | — | 0110-giac-2.js |
| around | 7371 | 1 | — | 0110-giac-2.js |
| pairText | 7372 | 1 | — | 0110-giac-2.js |
| formGraph | 7373 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7457 | 11 | — | 0120-giac-3.js |
| plotSystem | 7469 | 15 | — | 0120-giac-3.js |
| matrixRows | 7495 | 15 | — | 0120-giac-3.js |
| graphRoute | 7510 | 39 | — | 0120-giac-3.js |
| graphOf | 7549 | 23 | — | 0120-giac-3.js |
| graphLabel | 7573 | 2 | — | 0120-giac-3.js |
| plottable | 7580 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7589 | 1 | — | 0120-giac-3.js |
| beforeClose | 7591 | 4 | — | 0120-giac-3.js |
| selectBox | 7597 | 17 | — | 0120-giac-3.js |
| firstPart | 7616 | 1 | — | 0120-giac-3.js |
| referenceParts | 7630 | 1 | — | 0120-giac-3.js |
| referenceText | 7631 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7632 | 1 | — | 0120-giac-3.js |
| lineRefs | 7634 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7635 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7662 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7683 | 22 | — | 0120-giac-3.js |
| putAns | 7709 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7720 | 1 | — | 0120-giac-3.js |
| isOwnName | 7731 | 1 | — | 0120-giac-3.js |
| ansApart | 7732 | 1 | — | 0120-giac-3.js |
| ansFixed | 7733 | 12 | — | 0120-giac-3.js |
| ansNot | 7745 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7759 | 1 | — | 0120-giac-3.js |
| hasConstant | 7790 | 4 | — | 0120-giac-3.js |
| rowValue | 7795 | 9 | — | 0120-giac-3.js |
| insertText | 7807 | 1 | — | 0120-giac-3.js |
| wrapValue | 7808 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7811 | 7 | — | 0120-giac-3.js |
| roundHowText | 7819 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7825 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7831 | 1 | — | 0120-giac-3.js |
| sureZeros | 7836 | 5 | — | 0120-giac-3.js |
| farFrom | 7842 | 8 | — | 0120-giac-3.js |
| halfUlp | 7851 | 1 | — | 0120-giac-3.js |
| keptValue | 7859 | 8 | — | 0120-giac-3.js |
| applyUnc | 7869 | 1 | — | 0120-giac-3.js |
| settlePM | 7874 | 1 | — | 0120-giac-3.js |
| settleUnc | 7879 | 23 | — | 0120-giac-3.js |
| pmRight | 7919 | 1 | — | 0120-giac-3.js |
| lossKind | 7920 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7935 | 1 | — | 0120-giac-3.js |
| lossFound | 7939 | 18 | — | 0120-giac-3.js |
| settleLoss | 7959 | 35 | — | 0120-giac-3.js |
| lossPreview | 7996 | 6 | — | 0120-giac-3.js |
| decParts | 8004 | 1 | — | 0120-giac-3.js |
| sigDigits | 8006 | 1 | — | 0120-giac-3.js |
| roundSig | 8008 | 1 | — | 0120-giac-3.js |
| decAgree | 8010 | 1 | — | 0120-giac-3.js |
| curPrecision | 8012 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8016 | 1 | — | 0120-giac-3.js |
| ansBack | 8032 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8050 | 1 | — | 0120-giac-3.js |
| bigGet | 8056 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8059 | 1 | — | 0120-giac-3.js |
| bigTried | 8060 | 1 | — | 0120-giac-3.js |
| hpGet | 8061 | 1 | — | 0120-giac-3.js |
| selUnc | 8065 | 5 | — | 0120-giac-3.js |
| lineUsable | 8071 | 1 | — | 0120-giac-3.js |
| refApprox | 8073 | 7 | — | 0120-giac-3.js |
| refineRefs | 8084 | 36 | — | 0120-giac-3.js |
| askExact | 8126 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8134 | 10 | — | 0120-giac-3.js |
| knowSure | 8146 | 26 | — | 0120-giac-3.js |
| sureRefs | 8173 | 6 | — | 0120-giac-3.js |
| lineAgain | 8184 | 1 | — | 0120-giac-3.js |
| ungrouped | 8185 | 1 | — | 0120-giac-3.js |
| bigExact | 8186 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8227 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8239 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8245 | 4 | — | 0120-giac-3.js |
| insertResult | 8250 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8288 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8297 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8299 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8305 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8306 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8314 | 1 | — | 0120-giac-3.js |
| renderHistory | 8322 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8361 | 4 | — | 0120-giac-3.js |
| drawOlder | 8365 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8380 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8384 | 12 | — | 0120-giac-3.js |
| historyItem | 8397 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8460 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8486 | 16 | — | 0120-giac-3.js |
| oneItems | 8508 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8509 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8510 | 11 | — | 0120-giac-3.js |
| oneLines | 8521 | 14 | — | 0120-giac-3.js |
| edgeFade | 8537 | 6 | — | 0120-giac-3.js |
| fadeSel | 8547 | 1 | — | 0120-giac-3.js |
| fadesIn | 8548 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8561 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8573 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8604 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8656 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8657 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8665 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8700 | 1 | — | 0120-giac-3.js |
| historyMenu | 8701 | 93 | — | 0120-giac-3.js |
| functionOfX | 8797 | 8 | — | 0120-giac-3.js |
| outerParens | 8806 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8825 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8884 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8894 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8904 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8917 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8921 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8933 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8935 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8948 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8951 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8971 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8977 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8978 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8985 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9015 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9016 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9020 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9038 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9156 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9203 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9394 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9456 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9491 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9512 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10626 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10640 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10643 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10649 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10650 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10667 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10671 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10672 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10684 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10694 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10756 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10796 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10926 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10968 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10975 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10976 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10988 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10989 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10990 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10991 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10997 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11023 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11033 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11048 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11114 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11156 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11165 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11174 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11183 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11193 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11207 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11223 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11228 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11240 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11241 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11243 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11246 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11252 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11265 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11266 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11268 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11275 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11293 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11304 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11309 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11323 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11339 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11346 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11354 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11355 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11404 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11406 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11450 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11468 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11476 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11497 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11498 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11511 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11527 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11561 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11575 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11582 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11583 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11595 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11600 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11760 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11770 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11788 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11797 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11818 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11824 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11845 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11851 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11861 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11876 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11908 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11913 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11952 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11982 | 4 | — | 0150-a-line-of-the.js |
| layers | 11986 | 17 | — | 0150-a-line-of-the.js |
| panel | 12005 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12050 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12125 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12133 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12154 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12159 | 14 | — | 0160-examples.js |
| runStarter | 12173 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12183 | 1 | — | 0160-examples.js |
| useExample | 12325 | 5 | — | 0160-examples.js |
| openExamples | 12330 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12364 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12404 | 7 | — | 0170-catalogs.js |
| catName | 12448 | 1 | — | 0170-catalogs.js |
| openCatalog | 12567 | 73 | — | 0170-catalogs.js |
| localName | 12645 | 6 | — | 0170-catalogs.js |
| catalogRow | 12651 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12692 | 11 | — | 0170-catalogs.js |
| useItem | 12703 | 5 | — | 0170-catalogs.js |
| unitText | 12745 | 5 | — | 0170-catalogs.js |
| loadSugData | 12750 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12757 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12785 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12801 | 15 | — | 0170-catalogs.js |
| unitsIn | 12818 | 14 | — | 0170-catalogs.js |
| unitNote | 12832 | 1 | — | 0170-catalogs.js |
| conversionChips | 12867 | 13 | — | 0170-catalogs.js |
| nameChips | 12882 | 40 | — | 0170-catalogs.js |
| unitCategory | 12923 | 4 | — | 0170-catalogs.js |
| showSuggest | 12927 | 11 | — | 0170-catalogs.js |
| applySuggest | 12939 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12960 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13002 | 62 | — | 0170-catalogs.js |
| argContext | 13070 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13089 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13125 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13153 | 1 | — | 0180-plot.js |
| topParts | 13155 | 12 | — | 0180-plot.js |
| topEquals | 13168 | 9 | — | 0180-plot.js |
| polarText | 13178 | 1 | — | 0180-plot.js |
| lineItems | 13180 | 28 | — | 0180-plot.js |
| equal2dKey | 13212 | 1 | — | 0180-plot.js |
| equal2dFor | 13213 | 9 | — | 0180-plot.js |
| plotItems | 13222 | 7 | — | 0180-plot.js |
| itemDefines | 13232 | 1 | — | 0180-plot.js |
| boxKind | 13247 | 1 | — | 0180-plot.js |
| tRange | 13249 | 1 | — | 0180-plot.js |
| sampleCurve | 13251 | 27 | — | 0180-plot.js |
| marchCells | 13280 | 48 | — | 0180-plot.js |
| gridAxis | 13328 | 1 | — | 0180-plot.js |
| computeImplicit | 13330 | 50 | — | 0180-plot.js |
| implicitWindow | 13381 | 8 | — | 0180-plot.js |
| shownExpr | 13392 | 1 | — | 0180-plot.js |
| setItems | 13393 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13433 | 1 | — | 0190-sliders.js |
| fkLetters | 13436 | 4 | — | 0190-sliders.js |
| sliderLetters | 13440 | 10 | — | 0190-sliders.js |
| withSliders | 13451 | 4 | — | 0190-sliders.js |
| sliderOf | 13458 | 9 | — | 0190-sliders.js |
| sliderSet | 13467 | 5 | — | 0190-sliders.js |
| sliderValues | 13472 | 5 | — | 0190-sliders.js |
| sliderShown | 13477 | 1 | — | 0190-sliders.js |
| sliderBox | 13480 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13608 | 22 | — | 0190-sliders.js |
| sliderGif | 13632 | 39 | — | 0190-sliders.js |
| frameWithBand | 13672 | 12 | — | 0190-sliders.js |
| closedCurve | 13686 | 6 | — | 0190-sliders.js |
| selfCrossings | 13698 | 35 | — | 0190-sliders.js |
| crossesItself | 13733 | 38 | — | 0190-sliders.js |
| overlapShare | 13774 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13810 | 1 | — | 0190-sliders.js |
| curveValue | 13811 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13827 | 23 | — | 0190-sliders.js |
| computeCurves | 13850 | 12 | — | 0190-sliders.js |
| curvesBox | 13863 | 8 | — | 0190-sliders.js |
| drawCurves | 13871 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13891 | 10 | — | 0190-sliders.js |
| openPlot | 13901 | 212 | — | 0190-sliders.js |
| openPlotWith | 14121 | 30 | — | 0190-sliders.js |
| askEngine | 14156 | 4 | — | 0190-sliders.js |
| askNumber | 14165 | 4 | — | 0190-sliders.js |
| askText | 14171 | 1 | — | 0190-sliders.js |
| withoutC | 14175 | 8 | — | 0190-sliders.js |
| applyPending | 14184 | 45 | — | 0190-sliders.js |
| compute | 14229 | 98 | — | 0190-sliders.js |
| autoView | 14327 | 50 | — | 0190-sliders.js |
| ctlRoom | 14378 | 4 | — | 0190-sliders.js |
| withoutRoom | 14383 | 5 | — | 0190-sliders.js |
| gifRoom | 14389 | 5 | — | 0190-sliders.js |
| niceStep | 14394 | 6 | — | 0190-sliders.js |
| fmt | 14401 | 7 | — | 0190-sliders.js |
| gridValues | 14410 | 8 | — | 0190-sliders.js |
| viewOk | 14419 | 4 | — | 0190-sliders.js |
| draw | 14423 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14534 | 27 | — | 0190-sliders.js |
| shortValue | 14563 | 10 | — | 0190-sliders.js |
| zoom | 14573 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14604 | 134 | — | 0190-sliders.js |
| showPoint | 14738 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14764 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14812 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14813 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14818 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14834 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14838 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14839 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14854 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14883 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14893 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14914 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14977 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14988 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14999 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15009 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15035 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15051 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15072 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15086 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15105 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15125 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15138 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15167 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15172 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15195 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15215 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15238 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15244 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15251 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15270 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15301 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15313 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15326 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15328 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15333 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15339 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15340 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15342 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15343 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15350 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15361 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15389 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15457 | 62 | — | 0230-area.js |
| syncAreaBox | 15520 | 8 | — | 0230-area.js |
| setAreaOpen | 15530 | 11 | — | 0230-area.js |
| revToggled | 15543 | 11 | — | 0230-area.js |
| revFailed | 15562 | 6 | — | 0230-area.js |
| revLit | 15568 | 1 | — | 0230-area.js |
| revTo3d | 15569 | 25 | — | 0230-area.js |
| revHint | 15596 | 13 | — | 0230-area.js |
| revReady | 15611 | 7 | — | 0230-area.js |
| buildShapes | 15622 | 27 | — | 0230-area.js |
| buildShapes2d | 15649 | 1 | — | 0230-area.js |
| drawShape2d | 15652 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15664 | 23 | — | 0230-area.js |
| areaG | 15687 | 1 | — | 0230-area.js |
| areaTyped | 15691 | 1 | — | 0230-area.js |
| areaPairChanged | 15692 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15764 | 16 | — | 0230-area.js |
| findCrossings | 15784 | 35 | — | 0230-area.js |
| crossingsOver | 15822 | 12 | — | 0230-area.js |
| niceNumber | 15836 | 14 | — | 0230-area.js |
| short | 15850 | 1 | — | 0230-area.js |
| splitRoots | 15852 | 8 | — | 0230-area.js |
| computeArea | 15863 | 11 | — | 0230-area.js |
| areaNotDrawn | 15875 | 10 | — | 0230-area.js |
| areaKey | 15886 | 4 | — | 0230-area.js |
| showAreaMode | 15890 | 7 | — | 0230-area.js |
| setAreaMode | 15897 | 11 | — | 0230-area.js |
| revealArea | 15909 | 9 | — | 0230-area.js |
| computeAreaOnly | 15919 | 75 | — | 0230-area.js |
| seriesY | 15996 | 11 | — | 0230-area.js |
| drawArea | 16007 | 88 | — | 0230-area.js |
| fmtK | 16096 | 5 | — | 0230-area.js |
| revState | 16102 | 4 | — | 0230-area.js |
| revUndoable | 16106 | 12 | — | 0230-area.js |
| revRestore | 16118 | 7 | — | 0230-area.js |
| revOpen | 16126 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16145 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16146 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16148 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16153 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16165 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16168 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16183 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16217 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16224 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16232 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16253 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16263 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16267 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16322 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16324 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16462 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16489 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16572 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16718 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16750 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16763 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16779 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16780 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16782 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16794 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16807 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16814 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16818 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16829 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17035 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17052 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17217 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17235 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17238 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17262 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17282 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17289 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17314 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17327 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17393 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17506 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17541 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17554 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17584 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17606 | 1 | — | 0260-volume.js |
| shapeTo3d | 17608 | 7 | — | 0260-volume.js |
| buildVolume3d | 17615 | 143 | — | 0260-volume.js |
| volumeAuto | 17760 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17772 | 6 | — | 0260-volume.js |
| drawSphere | 17780 | 26 | — | 0260-volume.js |
| clearVolume | 17807 | 8 | — | 0260-volume.js |
| setVolumeShade | 17817 | 15 | — | 0260-volume.js |
| solidNow | 17840 | 7 | — | 0260-volume.js |
| showSolidValues | 17847 | 17 | — | 0260-volume.js |
| solidRefresh | 17865 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17870 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17877 | 30 | — | 0260-volume.js |
| volumeSetup | 17908 | 10 | — | 0260-volume.js |
| realRegion | 17928 | 10 | — | 0260-volume.js |
| findRealRegion | 17938 | 58 | — | 0260-volume.js |
| signChanges | 17997 | 9 | — | 0260-volume.js |
| polar | 18006 | 1 | — | 0260-volume.js |
| regionExpr | 18009 | 6 | — | 0260-volume.js |
| regionNumeric | 18017 | 10 | — | 0260-volume.js |
| regionDigits | 18028 | 1 | — | 0260-volume.js |
| regionExact | 18034 | 1 | — | 0260-volume.js |
| regionIntegral | 18037 | 9 | — | 0260-volume.js |
| aboutValue | 18047 | 1 | — | 0260-volume.js |
| computeVolume | 18050 | 32 | — | 0260-volume.js |
| encOffer | 18085 | 9 | — | 0260-volume.js |
| computeSurface | 18096 | 64 | — | 0260-volume.js |
| encD | 18183 | 1 | — | 0260-volume.js |
| encGrid | 18185 | 5 | — | 0260-volume.js |
| encParts | 18191 | 22 | — | 0260-volume.js |
| encEdge | 18215 | 14 | — | 0260-volume.js |
| nearSimples | 18230 | 12 | — | 0260-volume.js |
| nearSimple | 18242 | 1 | — | 0260-volume.js |
| shiftSq | 18244 | 1 | — | 0260-volume.js |
| encValues | 18246 | 1 | — | 0260-volume.js |
| encRound | 18248 | 39 | — | 0260-volume.js |
| encRect | 18289 | 33 | — | 0260-volume.js |
| encSum | 18324 | 28 | — | 0260-volume.js |
| encNumeric | 18354 | 6 | — | 0260-volume.js |
| encText | 18361 | 12 | — | 0260-volume.js |
| encExpr | 18375 | 13 | — | 0260-volume.js |
| encIntegral | 18390 | 20 | — | 0260-volume.js |
| encRegion | 18413 | 34 | — | 0260-volume.js |
| computeEnclosed | 18448 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18538 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18539 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18552 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18564 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18585 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18587 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18687 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18760 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18777 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18777 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18779 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18786 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18801 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18809 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18815 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18849 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18859 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18871 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18955 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18961 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18970 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19049 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19051 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19060 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19085 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19116 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19182 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19202 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19215 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19226 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19227 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19233 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19291 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19294 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19295 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19296 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19333 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19347 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19348 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19354 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19378 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19387 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19422 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19429 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19432 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19439 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19457 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19461 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19487 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19494 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19499 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19500 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19688 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19701 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19751 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19759 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19775 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19809 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19827 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19828 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19835 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19841 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19853 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19858 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19873 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19892 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19913 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19963 | 10 | — | 0290-3d-plot-1.js |
| labText | 19974 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19977 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19978 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19989 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20004 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20009 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20028 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20043 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20072 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20074 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20076 | 1 | — | 0290-3d-plot-1.js |
| digits | 20078 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20088 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20092 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20099 | 29 | — | 0290-3d-plot-1.js |
| digText | 20129 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20138 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20140 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20142 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20146 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20158 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20238 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20247 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20263 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20270 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20443 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20470 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20499 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20520 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20532 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20545 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20558 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20616 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20619 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20648 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20726 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20757 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20798 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20843 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20850 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20856 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20865 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20870 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20876 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20877 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20878 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20882 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20883 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20884 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20892 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20944 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20968 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21025 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21055 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21088 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21112 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21119 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21178 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21185 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21396 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21415 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21458 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21461 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21462 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21464 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21468 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21474 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21589 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21638 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21658 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21793 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21806 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21863 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21984 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22149 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22192 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22393 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22414 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22416 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22427 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22446 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22477 | 1 | — | 0310-3d-plot-3.js |
| pp | 22479 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22482 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22489 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22499 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22506 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22544 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22584 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22592 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22599 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22629 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22631 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22638 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22655 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22669 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22744 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22859 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22929 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22958 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23011 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23036 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23095 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23107 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23359 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23363 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24150 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24163 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24184 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24215 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24435 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24436 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24438 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24447 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24448 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24450 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24453 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24454 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24460 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24471 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24472 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24485 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24518 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24532 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24552 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24575 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24599 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24620 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24635 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24655 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24681 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24691 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24715 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24728 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24754 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25291 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25297 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25299 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25318 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25376 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25380 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25386 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25394 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25406 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25612 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25615 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25618 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25619 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25620 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25646 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25653 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25665 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25674 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25694 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25717 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25723 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25727 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25746 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25784 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25828 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25862 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25864 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25865 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25871 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25873 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25885 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25898 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25910 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25921 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25940 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25953 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25975 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25982 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25994 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25999 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26044 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26072 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26087 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26124 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26192 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26412 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26437 | 14 | — | 0380-user-definitions.js |
| noteNames | 26452 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26471 | 8 | — | 0380-user-definitions.js |
| noArgument | 26480 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26481 | 27 | — | 0380-user-definitions.js |
| renameDef | 26512 | 9 | — | 0380-user-definitions.js |
| defsNow | 26522 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26528 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26544 | 1 | — | 0380-user-definitions.js |
| openDefs | 26545 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26691 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26699 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26718 | 9 | — | 0390-exchange-rates.js |
| openRates | 26727 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26761 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26771 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26772 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26781 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26792 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26802 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26846 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26867 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26879 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26892 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26905 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26906 | 28 | — | 0400-history-search-selection.js |
| selKey | 26939 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26940 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26964 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26989 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26997 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27026 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27034 | 12 | — | 0400-history-search-selection.js |
| selMore | 27046 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27119 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27124 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27136 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27137 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27153 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27162 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27188 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27214 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27228 | 7 | — | 0410-memory-keys.js |
| showMemory | 27235 | 10 | — | 0410-memory-keys.js |
| memOp | 27251 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27269 | 3 | — | 0410-memory-keys.js |
| memAdd | 27274 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27342 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27351 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27356 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27373 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27383 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27389 | 5 | — | 0420-what-is-new.js |
| closeNews | 27396 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27397 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27453 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27476 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27477 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27480 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27491 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27493 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27522 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27532 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27537 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27546 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27596 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27598 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27614 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27623 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27632 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27650 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27672 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27690 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27699 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27716 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27719 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27725 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27734 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27744 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27755 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27779 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27801 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27815 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27821 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27827 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27842 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27946 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27953 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27981 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27987 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27996 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28003 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28010 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28012 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28018 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28023 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28028 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28029 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28030 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28039 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28044 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28055 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28062 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28086 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28089 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28106 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28137 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28144 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28147 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28150 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28154 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28165 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28184 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28403 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28421 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28423 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28431 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28434 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28443 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28450 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28457 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28485 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28486 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28490 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28502 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28516 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28578 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28611 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28699 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28712 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28745 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28809 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28811 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28849 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28856 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28858 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28859 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28861 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28861 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28863 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28865 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28880 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28893 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28897 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28902 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28961 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28971 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28981 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29079 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29153 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29202 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29276 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29316 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29322 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29380 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29387 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29389 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29409 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29410 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29411 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29413 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29416 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29417 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29463 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29478 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29482 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29488 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29494 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29540 | 1 | — | 0450-conversion.js |
| fuelFrom | 29541 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29544 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29563 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29565 | 5 | — | 0460-statistics-1.js |
| statNum | 29571 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29586 | 5 | — | 0460-statistics-1.js |
| statVal | 29595 | 4 | — | 0460-statistics-1.js |
| statPlain | 29607 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29618 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29630 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29642 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29655 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29662 | 4 | — | 0460-statistics-1.js |
| statMedian | 29672 | 1 | — | 0460-statistics-1.js |
| statSum | 29676 | 5 | — | 0460-statistics-1.js |
| statOne | 29682 | 17 | — | 0460-statistics-1.js |
| allSame | 29702 | 1 | — | 0460-statistics-1.js |
| statLine | 29705 | 17 | — | 0460-statistics-1.js |
| statR2 | 29724 | 10 | — | 0460-statistics-1.js |
| statModels | 29735 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29852 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29865 | 21 | — | 0460-statistics-1.js |
| slipKey | 29914 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29916 | 155 | — | 0460-statistics-1.js |
| importDecode | 30086 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30103 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30124 | 7 | — | 0460-statistics-1.js |
| importParse | 30132 | 33 | — | 0460-statistics-1.js |
| importFailText | 30165 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30176 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30191 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30266 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30290 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30296 | 2 | — | 0460-statistics-1.js |
| noteWord | 30300 | 1 | — | 0460-statistics-1.js |
| noteUses | 30302 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30316 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30990 | 9 | — | 0460-statistics-1.js |
| DISTS | 31000 | 7 | — | 0460-statistics-1.js |
| distCheck | 31009 | 7 | — | 0460-statistics-1.js |
| distPdf | 31017 | 14 | — | 0460-statistics-1.js |
| distMoments | 31052 | 7 | — | 0470-statistics-2.js |
| distRange | 31059 | 8 | — | 0470-statistics-2.js |
| distExpr | 31073 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31090 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31133 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31161 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31177 | 8 | — | 0470-statistics-2.js |
| tickNum | 31185 | 1 | — | 0470-statistics-2.js |
| binStep | 31189 | 10 | — | 0470-statistics-2.js |
| statPoly | 31200 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31221 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31223 | 1 | — | 0470-statistics-2.js |
| statsNow | 31229 | 1 | — | 0470-statistics-2.js |
| statsWith | 31236 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31248 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31271 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31285 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32027 | 5 | — | 0470-statistics-2.js |
| convertPane | 32034 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32041 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32462 | 1 | — | 0480-tools-1.js |
| toolMatches | 32463 | 6 | — | 0480-tools-1.js |
| toolTexts | 32474 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32487 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32496 | 4 | — | 0480-tools-1.js |
| toolMoment | 32505 | 1 | — | 0480-tools-1.js |
| toolCopy | 32506 | 1 | — | 0480-tools-1.js |
| toolKeep | 32507 | 1 | — | 0480-tools-1.js |
| toolMemo | 32509 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32510 | 1 | — | 0480-tools-1.js |
| itApi | 32511 | 8 | — | 0480-tools-1.js |
| loadCAD | 32520 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32526 | 4 | — | 0480-tools-1.js |
| cadApi | 32530 | 12 | — | 0480-tools-1.js |
| openCAD | 32542 | 4 | — | 0480-tools-1.js |
| pickCad | 32548 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32573 | 8 | — | 0480-tools-1.js |
| cadArrived | 32581 | 26 | — | 0480-tools-1.js |
| loadAR | 32608 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32611 | 4 | — | 0480-tools-1.js |
| arApi | 32617 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32624 | 3 | — | 0480-tools-1.js |
| loadTech | 32630 | 4 | — | 0480-tools-1.js |
| jsonOf | 32634 | 1 | — | 0480-tools-1.js |
| techApi | 32635 | 23 | — | 0480-tools-1.js |
| openTech | 32658 | 3 | — | 0480-tools-1.js |
| openToolLine | 32662 | 1 | — | 0480-tools-1.js |
| itKindOf | 32667 | 15 | — | 0480-tools-1.js |
| itWork | 32682 | 4 | — | 0480-tools-1.js |
| itPreview | 32687 | 8 | — | 0480-tools-1.js |
| itCommit | 32696 | 11 | — | 0480-tools-1.js |
| updateItBand | 32710 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32726 | 3 | — | 0480-tools-1.js |
| useTool | 32729 | 11 | — | 0480-tools-1.js |
| toolRow | 32740 | 5 | — | 0480-tools-1.js |
| openTools | 32745 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32811 | 2 | — | 0480-tools-1.js |
| PV | 32814 | 23 | — | 0480-tools-1.js |
| PHYS | 32839 | 144 | — | 0480-tools-1.js |
| sigDigits | 32984 | 8 | — | 0480-tools-1.js |
| sigRound | 32994 | 13 | — | 0480-tools-1.js |
| unitShow | 33008 | 1 | — | 0480-tools-1.js |
| supNum | 33009 | 1 | — | 0480-tools-1.js |
| unitDim | 33012 | 8 | — | 0480-tools-1.js |
| closedExpr | 33023 | 1 | — | 0480-tools-1.js |
| physValue | 33024 | 15 | — | 0480-tools-1.js |
| physParse | 33040 | 6 | — | 0480-tools-1.js |
| physSolve | 33047 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33088 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33283 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33284 | 1 | — | 0480-tools-1.js |
| prRng | 33287 | 5 | — | 0480-tools-1.js |
| prGcd | 33292 | 1 | — | 0480-tools-1.js |
| prQ | 33293 | 1 | — | 0480-tools-1.js |
| prQtext | 33294 | 1 | — | 0480-tools-1.js |
| prPoly | 33297 | 9 | — | 0480-tools-1.js |
| prMake | 33307 | 75 | — | 0480-tools-1.js |
| prSteps | 33383 | 1 | — | 0480-tools-1.js |
| prAsk | 33384 | 6 | — | 0480-tools-1.js |
| prAnswer | 33391 | 8 | — | 0480-tools-1.js |
| prParts | 33400 | 7 | — | 0480-tools-1.js |
| prJudge | 33408 | 23 | — | 0480-tools-1.js |
| prHint | 33432 | 11 | — | 0480-tools-1.js |
| prRedo | 33443 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33444 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33445 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33449 | 2 | — | 0480-tools-1.js |
| prIsIT | 33451 | 1 | — | 0480-tools-1.js |
| prSub | 33452 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33453 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33454 | 76 | — | 0480-tools-1.js |
| prAskIT | 33530 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33556 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33568 | 18 | — | 0480-tools-1.js |
| prHintIT | 33587 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33615 | 32 | — | 0480-tools-1.js |
| itGoName | 33763 | 6 | — | 0490-tools-2.js |
| itGo | 33769 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33774 | 23 | — | 0490-tools-2.js |
| openITIndex | 33797 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33811 | 13 | — | 0490-tools-2.js |
| prPrint | 33824 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33834 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33944 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34028 | 1 | — | 0490-tools-2.js |
| cardOf | 34037 | 1 | — | 0490-tools-2.js |
| levelName | 34038 | 1 | — | 0490-tools-2.js |
| openLearn | 34039 | 30 | — | 0490-tools-2.js |
| cardGraph | 34070 | 37 | — | 0490-tools-2.js |
| cardExample | 34111 | 18 | — | 0490-tools-2.js |
| cardSection | 34129 | 1 | — | 0490-tools-2.js |
| symLearned | 34146 | 1 | — | 0490-tools-2.js |
| symDictInto | 34147 | 26 | — | 0490-tools-2.js |
| symExample | 34177 | 7 | — | 0490-tools-2.js |
| symSlider | 34185 | 28 | — | 0490-tools-2.js |
| openSymCard | 34214 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34241 | 33 | — | 0490-tools-2.js |
| openCard | 34275 | 34 | — | 0490-tools-2.js |
| autoArgs | 34310 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34320 | 27 | — | 0490-tools-2.js |
| keyWhere | 34351 | 8 | — | 0490-tools-2.js |
| howShown | 34359 | 1 | — | 0490-tools-2.js |
| howGo | 34360 | 1 | — | 0490-tools-2.js |
| howRow | 34361 | 9 | — | 0490-tools-2.js |
| cardForLine | 34371 | 24 | — | 0490-tools-2.js |
| cardKeys | 34396 | 1 | — | 0490-tools-2.js |
| cardHow | 34401 | 7 | — | 0490-tools-2.js |
| lsE | 34409 | 1 | — | 0490-tools-2.js |
| lsS | 34410 | 1 | — | 0490-tools-2.js |
| ownText | 34412 | 1 | — | 0490-tools-2.js |
| lessonFill | 34423 | 10 | — | 0490-tools-2.js |
| prHow | 34435 | 1 | — | 0490-tools-2.js |
| unitSheet | 34438 | 10 | — | 0490-tools-2.js |
| newestLine | 34451 | 1 | — | 0490-tools-2.js |
| openToolId | 34452 | 1 | — | 0490-tools-2.js |
| open3dTry | 34453 | 7 | — | 0490-tools-2.js |
| needLine | 34460 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34461 | 36 | — | 0490-tools-2.js |
| openAppCard | 34497 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34516 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34521 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34529 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34541 | 8 | — | 0500-lists.js |
| openLists | 34549 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34559 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34626 | 2 | — | 0510-result-actions.js |
| copyActs | 34628 | 1 | — | 0510-result-actions.js |
| valueSheet | 34629 | 6 | — | 0510-result-actions.js |
| resultSheet | 34643 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34656 | 7 | — | 0510-result-actions.js |
| keepResult | 34670 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34844 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35052 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35094 | 1 | — | 0520-settings.js |
| updateChips | 35095 | 12 | — | 0520-settings.js |
| fitBar | 35115 | 6 | — | 0520-settings.js |
| fitEntry | 35135 | 15 | — | 0520-settings.js |
| fieldInSight | 35151 | 6 | — | 0520-settings.js |
| newScreen | 35161 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35171 | 10 | — | 0520-settings.js |
| precisionOther | 35182 | 6 | — | 0520-settings.js |
| cycle | 35188 | 7 | — | 0520-settings.js |
| quickNow | 35199 | 1 | — | 0520-settings.js |
| quickSheet | 35200 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35222 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35244 | 5 | — | 0530-about.js |
| shareApp | 35250 | 6 | — | 0530-about.js |
| sendFeedback | 35258 | 9 | — | 0530-about.js |
| openAbout | 35267 | 51 | — | 0530-about.js |
| loadLicenses | 35319 | 10 | — | 0530-about.js |
| openLicenses | 35329 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35359 | 1 | — | 0540-pro.js |
| proPrompt | 35365 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35402 | 5 | — | 0540-pro.js |
| openTerms | 35410 | 1 | — | 0540-pro.js |
| cautionLine | 35416 | 4 | — | 0540-pro.js |
| joinSentences | 35421 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35426 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35438 | 1 | — | 0540-pro.js |
| PRO_LINE | 35440 | 24 | — | 0540-pro.js |
| PRO_INFO | 35465 | 32 | — | 0540-pro.js |
| proFeatures | 35501 | 7 | — | 0540-pro.js |
| proIco | 35531 | 6 | — | 0540-pro.js |
| freeFeatures | 35538 | 6 | — | 0540-pro.js |
| openPro | 35544 | 7 | — | 0540-pro.js |
| proStrip | 35555 | 18 | — | 0540-pro.js |
| fillPro | 35573 | 78 | — | 0540-pro.js |
| buyPro | 35651 | 4 | — | 0540-pro.js |
| restorePro | 35655 | 5 | — | 0540-pro.js |
| proChanged | 35661 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35677 | 30 | — | 0550-export.js |
| plainNumber | 35712 | 4 | — | 0550-export.js |
| clearHistImport | 35724 | 4 | histImport | 0550-export.js |
| importHistory | 35728 | 6 | histImport | 0550-export.js |
| csvContext | 35749 | 6 | — | 0550-export.js |
| readContext | 35755 | 13 | — | 0550-export.js |
| mapSnapshot | 35768 | 1 | — | 0550-export.js |
| fitFormOk | 35773 | 1 | — | 0550-export.js |
| histArith | 35774 | 1 | — | 0550-export.js |
| histValueOk | 35775 | 1 | — | 0550-export.js |
| saysExact | 35778 | 1 | — | 0550-export.js |
| keptValueOk | 35779 | 1 | — | 0550-export.js |
| histDec | 35787 | 1 | — | 0550-export.js |
| histKindCell | 35795 | 1 | — | 0550-export.js |
| histValueCell | 35803 | 1 | — | 0550-export.js |
| histSolFits | 35806 | 9 | — | 0550-export.js |
| histValueFits | 35818 | 21 | — | 0550-export.js |
| histToolFromFile | 35843 | 15 | — | 0550-export.js |
| exprForm | 35862 | 1 | — | 0550-export.js |
| histKeyExpr | 35863 | 1 | — | 0550-export.js |
| histFromComma | 35865 | 7 | — | 0550-export.js |
| histFromFile | 35876 | 6 | — | 0550-export.js |
| histExprFromFile | 35885 | 4 | — | 0550-export.js |
| histMinute | 35891 | 1 | — | 0550-export.js |
| histFileSame | 35904 | 23 | — | 0550-export.js |
| histAnswerKey | 35930 | 6 | — | 0550-export.js |
| histSameLine | 35939 | 2 | — | 0550-export.js |
| renumberRead | 35945 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35960 | 6 | — | 0550-export.js |
| parseHistoryFile | 35967 | 94 | — | 0550-export.js |
| histCsvKey | 36086 | 1 | — | 0550-export.js |
| readHistoryFile | 36095 | 85 | histPinned | 0550-export.js |
| historyFileText | 36184 | 1 | — | 0550-export.js |
| exportHistory | 36187 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36218 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36223 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36231 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36241 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36247 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36256 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36274 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36304 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36327 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36334 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36370 | 7 | — | 0570-back-pause.js |
| resetKeys | 36381 | 5 | — | 0570-back-pause.js |
| resetSheet | 36386 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36411 | 12 | — | 0570-back-pause.js |
| undoReady | 36425 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36429 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36431 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36434 | 7 | — | 0570-back-pause.js |
| resetAll | 36441 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36471 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36480 | 23 | — | 0570-back-pause.js |
| defsOf | 36503 | 1 | — | 0570-back-pause.js |
| namesGone | 36505 | 10 | — | 0570-back-pause.js |
| putBackLater | 36518 | 7 | — | 0570-back-pause.js |
| lostSheet | 36527 | 10 | — | 0570-back-pause.js |
| resetUndo | 36537 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36598 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36607 | 4 | — | 0570-back-pause.js |
| plainObj | 36611 | 1 | — | 0570-back-pause.js |
| keptInner | 36613 | 1 | — | 0570-back-pause.js |
| nameOk | 36615 | 1 | — | 0570-back-pause.js |
| textOk | 36616 | 1 | — | 0570-back-pause.js |
| defVarOk | 36617 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36618 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36621 | 2 | — | 0570-back-pause.js |
| backupValue | 36624 | 57 | — | 0570-back-pause.js |
| backupCheck | 36684 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36733 | 4 | — | 0570-back-pause.js |
| utf8Size | 36758 | 10 | — | 0570-back-pause.js |
| megabytes | 36768 | 1 | — | 0570-back-pause.js |
| groupedInt | 36769 | 1 | — | 0570-back-pause.js |
| backupOver | 36771 | 35 | — | 0570-back-pause.js |
| backupData | 36807 | 24 | — | 0570-back-pause.js |
| backupExport | 36831 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36868 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36882 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36900 | 13 | — | 0570-back-pause.js |
| backupArrived | 36914 | 7 | — | 0570-back-pause.js |
| backupSheet | 36922 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36952 | 1 | — | 0570-back-pause.js |
| defineEach | 36954 | 13 | — | 0570-back-pause.js |
| backupApply | 36967 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37018 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37019 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37052 | 3 | — | 0580-boot.js |
| activeSkin | 37055 | 1 | — | 0580-boot.js |
| skinFace | 37057 | 6 | — | 0580-boot.js |
| openSettingAt | 37064 | 8 | — | 0580-boot.js |
| openThemes | 37073 | 5 | — | 0580-boot.js |
| closeSkinTip | 37083 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37084 | 21 | skinTip | 0580-boot.js |
| tellBars | 37108 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37118 | 7 | — | 0580-boot.js |
| addKeyHint | 37126 | 4 | — | 0580-boot.js |
| syncKeyHints | 37130 | 6 | — | 0580-boot.js |
| fitKeyHints | 37138 | 13 | — | 0580-boot.js |
| applyTheme | 37152 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37183 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37207 | 19 | — | 0580-boot.js |
| chooseLanguage | 37229 | 5 | — | 0580-boot.js |
| langAutoLabel | 37235 | 5 | — | 0580-boot.js |
| langAutoNote | 37240 | 1 | — | 0580-boot.js |
| setLanguage | 37241 | 25 | — | 0580-boot.js |
| boot | 37290 | 29 | — | 0580-boot.js |
| startupMark | 37324 | 8 | — | 0580-boot.js |
| startEngine | 37332 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
