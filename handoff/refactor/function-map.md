# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,473、ページの関数の一番上の関数 1,675、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23447 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31369 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30400 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24838 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5357 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23191 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26276 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28268 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32125 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13985 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34928 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16913 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25490 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22276 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9203 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19584 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33172 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21269 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20354 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17136 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22068 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11600 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30000 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26629 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32923 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16656 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17699 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4830 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16408 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14688 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11768 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28502 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10942 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2554 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26801 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8321 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26929 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30273 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12719 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37101 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5321 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5321 | 3 | 2 | commit, commitWork |
| skinTip | 37166 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 35805 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27706 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35318 | 3 | 1 | startEngine |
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
| sampleCurve | 13251 | 28 | — | 0180-plot.js |
| marchCells | 13281 | 48 | — | 0180-plot.js |
| gridAxis | 13329 | 1 | — | 0180-plot.js |
| computeImplicit | 13331 | 50 | — | 0180-plot.js |
| implicitWindow | 13382 | 8 | — | 0180-plot.js |
| shownExpr | 13393 | 1 | — | 0180-plot.js |
| setItems | 13394 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13434 | 1 | — | 0190-sliders.js |
| fkLetters | 13437 | 4 | — | 0190-sliders.js |
| sliderLetters | 13441 | 10 | — | 0190-sliders.js |
| withSliders | 13452 | 4 | — | 0190-sliders.js |
| sliderOf | 13459 | 9 | — | 0190-sliders.js |
| sliderSet | 13468 | 5 | — | 0190-sliders.js |
| sliderValues | 13473 | 5 | — | 0190-sliders.js |
| sliderShown | 13478 | 1 | — | 0190-sliders.js |
| sliderBox | 13481 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13609 | 22 | — | 0190-sliders.js |
| sliderGif | 13633 | 39 | — | 0190-sliders.js |
| frameWithBand | 13673 | 12 | — | 0190-sliders.js |
| closedCurve | 13687 | 6 | — | 0190-sliders.js |
| selfCrossings | 13699 | 35 | — | 0190-sliders.js |
| crossesItself | 13734 | 38 | — | 0190-sliders.js |
| polarCover | 13781 | 40 | — | 0190-sliders.js |
| overlapShare | 13821 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13861 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 13892 | 1 | — | 0190-sliders.js |
| curveValue | 13893 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 13911 | 23 | — | 0190-sliders.js |
| computeCurves | 13934 | 12 | — | 0190-sliders.js |
| curvesBox | 13947 | 8 | — | 0190-sliders.js |
| drawCurves | 13955 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13975 | 10 | — | 0190-sliders.js |
| openPlot | 13985 | 212 | — | 0190-sliders.js |
| openPlotWith | 14205 | 30 | — | 0190-sliders.js |
| askEngine | 14240 | 4 | — | 0190-sliders.js |
| askNumber | 14249 | 4 | — | 0190-sliders.js |
| askText | 14255 | 1 | — | 0190-sliders.js |
| withoutC | 14259 | 8 | — | 0190-sliders.js |
| applyPending | 14268 | 45 | — | 0190-sliders.js |
| compute | 14313 | 98 | — | 0190-sliders.js |
| autoView | 14411 | 50 | — | 0190-sliders.js |
| ctlRoom | 14462 | 4 | — | 0190-sliders.js |
| withoutRoom | 14467 | 5 | — | 0190-sliders.js |
| gifRoom | 14473 | 5 | — | 0190-sliders.js |
| niceStep | 14478 | 6 | — | 0190-sliders.js |
| fmt | 14485 | 7 | — | 0190-sliders.js |
| gridValues | 14494 | 8 | — | 0190-sliders.js |
| viewOk | 14503 | 4 | — | 0190-sliders.js |
| draw | 14507 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14618 | 27 | — | 0190-sliders.js |
| shortValue | 14647 | 10 | — | 0190-sliders.js |
| zoom | 14657 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14688 | 134 | — | 0190-sliders.js |
| showPoint | 14822 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14848 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14896 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14897 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14902 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14918 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14922 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14923 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14938 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14967 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14977 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14998 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15050 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15054 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15055 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15061 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15072 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15083 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15093 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15119 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15135 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15156 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15170 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15189 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15209 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15222 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15251 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15256 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15277 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15279 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15299 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15322 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15328 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15335 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15354 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15385 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15397 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15410 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15412 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15417 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15423 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15424 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15426 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15427 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15434 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15445 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15473 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15541 | 62 | — | 0230-area.js |
| syncAreaBox | 15604 | 8 | — | 0230-area.js |
| setAreaOpen | 15614 | 11 | — | 0230-area.js |
| revToggled | 15627 | 11 | — | 0230-area.js |
| revFailed | 15646 | 6 | — | 0230-area.js |
| revLit | 15652 | 1 | — | 0230-area.js |
| revTo3d | 15653 | 25 | — | 0230-area.js |
| revHint | 15680 | 13 | — | 0230-area.js |
| revReady | 15695 | 7 | — | 0230-area.js |
| buildShapes | 15706 | 27 | — | 0230-area.js |
| buildShapes2d | 15733 | 1 | — | 0230-area.js |
| drawShape2d | 15736 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15748 | 23 | — | 0230-area.js |
| areaG | 15771 | 1 | — | 0230-area.js |
| areaTyped | 15775 | 1 | — | 0230-area.js |
| areaPairChanged | 15776 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15848 | 16 | — | 0230-area.js |
| findCrossings | 15868 | 35 | — | 0230-area.js |
| crossingsOver | 15906 | 12 | — | 0230-area.js |
| niceNumber | 15920 | 14 | — | 0230-area.js |
| short | 15934 | 1 | — | 0230-area.js |
| splitRoots | 15936 | 8 | — | 0230-area.js |
| computeArea | 15947 | 11 | — | 0230-area.js |
| areaNotDrawn | 15959 | 10 | — | 0230-area.js |
| areaKey | 15970 | 4 | — | 0230-area.js |
| showAreaMode | 15974 | 7 | — | 0230-area.js |
| setAreaMode | 15981 | 11 | — | 0230-area.js |
| revealArea | 15993 | 9 | — | 0230-area.js |
| computeAreaOnly | 16003 | 75 | — | 0230-area.js |
| seriesY | 16080 | 11 | — | 0230-area.js |
| drawArea | 16091 | 88 | — | 0230-area.js |
| fmtK | 16180 | 5 | — | 0230-area.js |
| revState | 16186 | 4 | — | 0230-area.js |
| revUndoable | 16190 | 12 | — | 0230-area.js |
| revRestore | 16202 | 7 | — | 0230-area.js |
| revOpen | 16210 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16229 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16230 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16232 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16237 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16249 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16252 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16267 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16301 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16308 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16316 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16337 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16347 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16351 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16406 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16408 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16546 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16573 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16656 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16802 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16834 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16847 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16863 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16864 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16866 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16878 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16891 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16898 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16902 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16913 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17119 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17136 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17301 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17319 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17322 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17346 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17366 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17373 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17398 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17411 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17477 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17590 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17625 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17638 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17668 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17690 | 1 | — | 0260-volume.js |
| shapeTo3d | 17692 | 7 | — | 0260-volume.js |
| buildVolume3d | 17699 | 143 | — | 0260-volume.js |
| volumeAuto | 17844 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17856 | 6 | — | 0260-volume.js |
| drawSphere | 17864 | 26 | — | 0260-volume.js |
| clearVolume | 17891 | 8 | — | 0260-volume.js |
| setVolumeShade | 17901 | 15 | — | 0260-volume.js |
| solidNow | 17924 | 7 | — | 0260-volume.js |
| showSolidValues | 17931 | 17 | — | 0260-volume.js |
| solidRefresh | 17949 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17954 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17961 | 30 | — | 0260-volume.js |
| volumeSetup | 17992 | 10 | — | 0260-volume.js |
| realRegion | 18012 | 10 | — | 0260-volume.js |
| findRealRegion | 18022 | 58 | — | 0260-volume.js |
| signChanges | 18081 | 9 | — | 0260-volume.js |
| polar | 18090 | 1 | — | 0260-volume.js |
| regionExpr | 18093 | 6 | — | 0260-volume.js |
| regionNumeric | 18101 | 10 | — | 0260-volume.js |
| regionDigits | 18112 | 1 | — | 0260-volume.js |
| regionExact | 18118 | 1 | — | 0260-volume.js |
| regionIntegral | 18121 | 9 | — | 0260-volume.js |
| aboutValue | 18131 | 1 | — | 0260-volume.js |
| computeVolume | 18134 | 32 | — | 0260-volume.js |
| encOffer | 18169 | 9 | — | 0260-volume.js |
| computeSurface | 18180 | 64 | — | 0260-volume.js |
| encD | 18267 | 1 | — | 0260-volume.js |
| encGrid | 18269 | 5 | — | 0260-volume.js |
| encParts | 18275 | 22 | — | 0260-volume.js |
| encEdge | 18299 | 14 | — | 0260-volume.js |
| nearSimples | 18314 | 12 | — | 0260-volume.js |
| nearSimple | 18326 | 1 | — | 0260-volume.js |
| shiftSq | 18328 | 1 | — | 0260-volume.js |
| encValues | 18330 | 1 | — | 0260-volume.js |
| encRound | 18332 | 39 | — | 0260-volume.js |
| encRect | 18373 | 33 | — | 0260-volume.js |
| encSum | 18408 | 28 | — | 0260-volume.js |
| encNumeric | 18438 | 6 | — | 0260-volume.js |
| encText | 18445 | 12 | — | 0260-volume.js |
| encExpr | 18459 | 13 | — | 0260-volume.js |
| encIntegral | 18474 | 20 | — | 0260-volume.js |
| encRegion | 18497 | 34 | — | 0260-volume.js |
| computeEnclosed | 18532 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18622 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18623 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18636 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18648 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18669 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18671 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18771 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18844 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18861 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18861 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18863 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18870 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18885 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18893 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18899 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18933 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18943 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18955 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19039 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19045 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19054 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19133 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19135 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19144 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19169 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19200 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19266 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19286 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19299 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19310 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19311 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19317 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19375 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19376 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19376 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19377 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19378 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19379 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19380 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19417 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19431 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19432 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19438 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19462 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19471 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19506 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19513 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19516 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19523 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19541 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19545 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19571 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19578 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19583 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19584 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19772 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19785 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19835 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19843 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19859 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19893 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19911 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19912 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19919 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19925 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19937 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19942 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19957 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19976 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19997 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20047 | 10 | — | 0290-3d-plot-1.js |
| labText | 20058 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20061 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20062 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20073 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20088 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20093 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20112 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20127 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20156 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20158 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20160 | 1 | — | 0290-3d-plot-1.js |
| digits | 20162 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20172 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20176 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20183 | 29 | — | 0290-3d-plot-1.js |
| digText | 20213 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20222 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20224 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20226 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20230 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20242 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20322 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20331 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20347 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20354 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20527 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20554 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20583 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20604 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20616 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20629 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20642 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20700 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20703 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20732 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20810 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20841 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20882 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20927 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20934 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20940 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20949 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20954 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20960 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20961 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20962 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20966 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20967 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20968 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20976 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21028 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21052 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21109 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21139 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21172 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21196 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21203 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21262 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21269 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21480 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21499 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21542 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21545 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21546 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21548 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21552 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21558 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21673 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21722 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21742 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21877 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21890 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21947 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22068 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22233 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22276 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22477 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22498 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22500 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22511 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22530 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22561 | 1 | — | 0310-3d-plot-3.js |
| pp | 22563 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22566 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22573 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22583 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22590 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22628 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22668 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22676 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22683 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22713 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22715 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22722 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22739 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22753 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22828 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22943 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23013 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23042 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23095 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23120 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23179 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23191 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23443 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23447 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24234 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24247 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24268 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24299 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24519 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24520 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24522 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24531 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24532 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24534 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24537 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24538 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24544 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24555 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24556 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24569 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24602 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24616 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24636 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24659 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24683 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24704 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24719 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24739 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24765 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24775 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24799 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24812 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24838 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25375 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25381 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25383 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25402 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25460 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25464 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25470 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25478 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25490 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25696 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25699 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25702 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25703 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25704 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25730 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25737 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25749 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25758 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25778 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25801 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25807 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25811 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25830 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25868 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25912 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25946 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25948 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25949 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25955 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25957 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25969 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25982 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25994 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26005 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26024 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26037 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26059 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26066 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26078 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26083 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26128 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26156 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26171 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26208 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26276 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26496 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26521 | 14 | — | 0380-user-definitions.js |
| noteNames | 26536 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26555 | 8 | — | 0380-user-definitions.js |
| noArgument | 26564 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26565 | 27 | — | 0380-user-definitions.js |
| renameDef | 26596 | 9 | — | 0380-user-definitions.js |
| defsNow | 26606 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26612 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26628 | 1 | — | 0380-user-definitions.js |
| openDefs | 26629 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26775 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26783 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26802 | 9 | — | 0390-exchange-rates.js |
| openRates | 26811 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26845 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26855 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26856 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26865 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26876 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26886 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26930 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26951 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26963 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26976 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26989 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26990 | 28 | — | 0400-history-search-selection.js |
| selKey | 27023 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27024 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27048 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27073 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27081 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27110 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27118 | 12 | — | 0400-history-search-selection.js |
| selMore | 27130 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27203 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27208 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27220 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27221 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27237 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27246 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27272 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27298 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27312 | 7 | — | 0410-memory-keys.js |
| showMemory | 27319 | 10 | — | 0410-memory-keys.js |
| memOp | 27335 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27353 | 3 | — | 0410-memory-keys.js |
| memAdd | 27358 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27426 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27435 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27440 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27457 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27467 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27473 | 5 | — | 0420-what-is-new.js |
| closeNews | 27480 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27481 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27537 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27560 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27561 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27564 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27575 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27577 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27606 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27616 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27621 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27630 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27680 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27682 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27698 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27707 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27716 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27734 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27756 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27774 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27783 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27800 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27803 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27809 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27818 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27828 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27839 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27863 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27884 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27885 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27899 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27905 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27911 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27926 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28030 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28037 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28065 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28071 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28080 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28087 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28094 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28096 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28102 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28107 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28112 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28113 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28114 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28123 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28128 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28139 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28146 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28170 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28173 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28190 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28221 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28228 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28231 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28234 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28238 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28249 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28268 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28487 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28505 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28507 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28515 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28518 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28527 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28534 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28541 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28569 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28570 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28574 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28586 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28600 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28662 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28695 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28783 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28796 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28829 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28893 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28895 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28933 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28942 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28947 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28952 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28958 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28959 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28962 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28964 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28977 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28981 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28982 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28986 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29045 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29055 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29065 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29163 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29237 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29286 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29360 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29400 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29406 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29464 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29471 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29473 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29493 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29494 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29495 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29497 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29500 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29501 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29547 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29562 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29566 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29572 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29578 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29624 | 1 | — | 0450-conversion.js |
| fuelFrom | 29625 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29628 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29647 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29649 | 5 | — | 0460-statistics-1.js |
| statNum | 29655 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29670 | 5 | — | 0460-statistics-1.js |
| statVal | 29679 | 4 | — | 0460-statistics-1.js |
| statPlain | 29691 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29702 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29714 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29726 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29739 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29746 | 4 | — | 0460-statistics-1.js |
| statMedian | 29756 | 1 | — | 0460-statistics-1.js |
| statSum | 29760 | 5 | — | 0460-statistics-1.js |
| statOne | 29766 | 17 | — | 0460-statistics-1.js |
| allSame | 29786 | 1 | — | 0460-statistics-1.js |
| statLine | 29789 | 17 | — | 0460-statistics-1.js |
| statR2 | 29808 | 10 | — | 0460-statistics-1.js |
| statModels | 29819 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29936 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29949 | 21 | — | 0460-statistics-1.js |
| slipKey | 29998 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30000 | 155 | — | 0460-statistics-1.js |
| importDecode | 30170 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30187 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30208 | 7 | — | 0460-statistics-1.js |
| importParse | 30216 | 33 | — | 0460-statistics-1.js |
| importFailText | 30249 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30260 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30275 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30350 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30374 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30380 | 2 | — | 0460-statistics-1.js |
| noteWord | 30384 | 1 | — | 0460-statistics-1.js |
| noteUses | 30386 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30400 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31074 | 9 | — | 0460-statistics-1.js |
| DISTS | 31084 | 7 | — | 0460-statistics-1.js |
| distCheck | 31093 | 7 | — | 0460-statistics-1.js |
| distPdf | 31101 | 14 | — | 0460-statistics-1.js |
| distMoments | 31136 | 7 | — | 0470-statistics-2.js |
| distRange | 31143 | 8 | — | 0470-statistics-2.js |
| distExpr | 31157 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31174 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31217 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31245 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31261 | 8 | — | 0470-statistics-2.js |
| tickNum | 31269 | 1 | — | 0470-statistics-2.js |
| binStep | 31273 | 10 | — | 0470-statistics-2.js |
| statPoly | 31284 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31305 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31307 | 1 | — | 0470-statistics-2.js |
| statsNow | 31313 | 1 | — | 0470-statistics-2.js |
| statsWith | 31320 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31332 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31355 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31369 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32111 | 5 | — | 0470-statistics-2.js |
| convertPane | 32118 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32125 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32546 | 1 | — | 0480-tools-1.js |
| toolMatches | 32547 | 6 | — | 0480-tools-1.js |
| toolTexts | 32558 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32571 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32580 | 4 | — | 0480-tools-1.js |
| toolMoment | 32589 | 1 | — | 0480-tools-1.js |
| toolCopy | 32590 | 1 | — | 0480-tools-1.js |
| toolKeep | 32591 | 1 | — | 0480-tools-1.js |
| toolMemo | 32593 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32594 | 1 | — | 0480-tools-1.js |
| itApi | 32595 | 8 | — | 0480-tools-1.js |
| loadCAD | 32604 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32610 | 4 | — | 0480-tools-1.js |
| cadApi | 32614 | 12 | — | 0480-tools-1.js |
| openCAD | 32626 | 4 | — | 0480-tools-1.js |
| pickCad | 32632 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32657 | 8 | — | 0480-tools-1.js |
| cadArrived | 32665 | 26 | — | 0480-tools-1.js |
| loadAR | 32692 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32695 | 4 | — | 0480-tools-1.js |
| arApi | 32701 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32708 | 3 | — | 0480-tools-1.js |
| loadTech | 32714 | 4 | — | 0480-tools-1.js |
| jsonOf | 32718 | 1 | — | 0480-tools-1.js |
| techApi | 32719 | 23 | — | 0480-tools-1.js |
| openTech | 32742 | 3 | — | 0480-tools-1.js |
| openToolLine | 32746 | 1 | — | 0480-tools-1.js |
| itKindOf | 32751 | 15 | — | 0480-tools-1.js |
| itWork | 32766 | 4 | — | 0480-tools-1.js |
| itPreview | 32771 | 8 | — | 0480-tools-1.js |
| itCommit | 32780 | 11 | — | 0480-tools-1.js |
| updateItBand | 32794 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32810 | 3 | — | 0480-tools-1.js |
| useTool | 32813 | 11 | — | 0480-tools-1.js |
| toolRow | 32824 | 5 | — | 0480-tools-1.js |
| openTools | 32829 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32895 | 2 | — | 0480-tools-1.js |
| PV | 32898 | 23 | — | 0480-tools-1.js |
| PHYS | 32923 | 144 | — | 0480-tools-1.js |
| sigDigits | 33068 | 8 | — | 0480-tools-1.js |
| sigRound | 33078 | 13 | — | 0480-tools-1.js |
| unitShow | 33092 | 1 | — | 0480-tools-1.js |
| supNum | 33093 | 1 | — | 0480-tools-1.js |
| unitDim | 33096 | 8 | — | 0480-tools-1.js |
| closedExpr | 33107 | 1 | — | 0480-tools-1.js |
| physValue | 33108 | 15 | — | 0480-tools-1.js |
| physParse | 33124 | 6 | — | 0480-tools-1.js |
| physSolve | 33131 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33172 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33367 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33368 | 1 | — | 0480-tools-1.js |
| prRng | 33371 | 5 | — | 0480-tools-1.js |
| prGcd | 33376 | 1 | — | 0480-tools-1.js |
| prQ | 33377 | 1 | — | 0480-tools-1.js |
| prQtext | 33378 | 1 | — | 0480-tools-1.js |
| prPoly | 33381 | 9 | — | 0480-tools-1.js |
| prMake | 33391 | 75 | — | 0480-tools-1.js |
| prSteps | 33467 | 1 | — | 0480-tools-1.js |
| prAsk | 33468 | 6 | — | 0480-tools-1.js |
| prAnswer | 33475 | 8 | — | 0480-tools-1.js |
| prParts | 33484 | 7 | — | 0480-tools-1.js |
| prJudge | 33492 | 23 | — | 0480-tools-1.js |
| prHint | 33516 | 11 | — | 0480-tools-1.js |
| prRedo | 33527 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33528 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33529 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33533 | 2 | — | 0480-tools-1.js |
| prIsIT | 33535 | 1 | — | 0480-tools-1.js |
| prSub | 33536 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33537 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33538 | 76 | — | 0480-tools-1.js |
| prAskIT | 33614 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33640 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33652 | 18 | — | 0480-tools-1.js |
| prHintIT | 33671 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33699 | 32 | — | 0480-tools-1.js |
| itGoName | 33847 | 6 | — | 0490-tools-2.js |
| itGo | 33853 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33858 | 23 | — | 0490-tools-2.js |
| openITIndex | 33881 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33895 | 13 | — | 0490-tools-2.js |
| prPrint | 33908 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33918 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34028 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34112 | 1 | — | 0490-tools-2.js |
| cardOf | 34121 | 1 | — | 0490-tools-2.js |
| levelName | 34122 | 1 | — | 0490-tools-2.js |
| openLearn | 34123 | 30 | — | 0490-tools-2.js |
| cardGraph | 34154 | 37 | — | 0490-tools-2.js |
| cardExample | 34195 | 18 | — | 0490-tools-2.js |
| cardSection | 34213 | 1 | — | 0490-tools-2.js |
| symLearned | 34230 | 1 | — | 0490-tools-2.js |
| symDictInto | 34231 | 26 | — | 0490-tools-2.js |
| symExample | 34261 | 7 | — | 0490-tools-2.js |
| symSlider | 34269 | 28 | — | 0490-tools-2.js |
| openSymCard | 34298 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34325 | 33 | — | 0490-tools-2.js |
| openCard | 34359 | 34 | — | 0490-tools-2.js |
| autoArgs | 34394 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34404 | 27 | — | 0490-tools-2.js |
| keyWhere | 34435 | 8 | — | 0490-tools-2.js |
| howShown | 34443 | 1 | — | 0490-tools-2.js |
| howGo | 34444 | 1 | — | 0490-tools-2.js |
| howRow | 34445 | 9 | — | 0490-tools-2.js |
| cardForLine | 34455 | 24 | — | 0490-tools-2.js |
| cardKeys | 34480 | 1 | — | 0490-tools-2.js |
| cardHow | 34485 | 7 | — | 0490-tools-2.js |
| lsE | 34493 | 1 | — | 0490-tools-2.js |
| lsS | 34494 | 1 | — | 0490-tools-2.js |
| ownText | 34496 | 1 | — | 0490-tools-2.js |
| lessonFill | 34507 | 10 | — | 0490-tools-2.js |
| prHow | 34519 | 1 | — | 0490-tools-2.js |
| unitSheet | 34522 | 10 | — | 0490-tools-2.js |
| newestLine | 34535 | 1 | — | 0490-tools-2.js |
| openToolId | 34536 | 1 | — | 0490-tools-2.js |
| open3dTry | 34537 | 7 | — | 0490-tools-2.js |
| needLine | 34544 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34545 | 36 | — | 0490-tools-2.js |
| openAppCard | 34581 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34600 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34605 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34613 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34625 | 8 | — | 0500-lists.js |
| openLists | 34633 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34643 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34710 | 2 | — | 0510-result-actions.js |
| copyActs | 34712 | 1 | — | 0510-result-actions.js |
| valueSheet | 34713 | 6 | — | 0510-result-actions.js |
| resultSheet | 34727 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34740 | 7 | — | 0510-result-actions.js |
| keepResult | 34754 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34928 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35136 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35178 | 1 | — | 0520-settings.js |
| updateChips | 35179 | 12 | — | 0520-settings.js |
| fitBar | 35199 | 6 | — | 0520-settings.js |
| fitEntry | 35219 | 15 | — | 0520-settings.js |
| fieldInSight | 35235 | 6 | — | 0520-settings.js |
| newScreen | 35245 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35255 | 10 | — | 0520-settings.js |
| precisionOther | 35266 | 6 | — | 0520-settings.js |
| cycle | 35272 | 7 | — | 0520-settings.js |
| quickNow | 35283 | 1 | — | 0520-settings.js |
| quickSheet | 35284 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35306 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35328 | 5 | — | 0530-about.js |
| shareApp | 35334 | 6 | — | 0530-about.js |
| sendFeedback | 35342 | 9 | — | 0530-about.js |
| openAbout | 35351 | 51 | — | 0530-about.js |
| loadLicenses | 35403 | 10 | — | 0530-about.js |
| openLicenses | 35413 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35443 | 1 | — | 0540-pro.js |
| proPrompt | 35449 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35486 | 5 | — | 0540-pro.js |
| openTerms | 35494 | 1 | — | 0540-pro.js |
| cautionLine | 35500 | 4 | — | 0540-pro.js |
| joinSentences | 35505 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35510 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35522 | 1 | — | 0540-pro.js |
| PRO_LINE | 35524 | 24 | — | 0540-pro.js |
| PRO_INFO | 35549 | 32 | — | 0540-pro.js |
| proFeatures | 35585 | 7 | — | 0540-pro.js |
| proIco | 35615 | 6 | — | 0540-pro.js |
| freeFeatures | 35622 | 6 | — | 0540-pro.js |
| openPro | 35628 | 7 | — | 0540-pro.js |
| proStrip | 35639 | 18 | — | 0540-pro.js |
| fillPro | 35657 | 78 | — | 0540-pro.js |
| buyPro | 35735 | 4 | — | 0540-pro.js |
| restorePro | 35739 | 5 | — | 0540-pro.js |
| proChanged | 35745 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35761 | 30 | — | 0550-export.js |
| plainNumber | 35796 | 4 | — | 0550-export.js |
| clearHistImport | 35808 | 4 | histImport | 0550-export.js |
| importHistory | 35812 | 6 | histImport | 0550-export.js |
| csvContext | 35833 | 6 | — | 0550-export.js |
| readContext | 35839 | 13 | — | 0550-export.js |
| mapSnapshot | 35852 | 1 | — | 0550-export.js |
| fitFormOk | 35857 | 1 | — | 0550-export.js |
| histArith | 35858 | 1 | — | 0550-export.js |
| histValueOk | 35859 | 1 | — | 0550-export.js |
| saysExact | 35862 | 1 | — | 0550-export.js |
| keptValueOk | 35863 | 1 | — | 0550-export.js |
| histDec | 35871 | 1 | — | 0550-export.js |
| histKindCell | 35879 | 1 | — | 0550-export.js |
| histValueCell | 35887 | 1 | — | 0550-export.js |
| histSolFits | 35890 | 9 | — | 0550-export.js |
| histValueFits | 35902 | 21 | — | 0550-export.js |
| histToolFromFile | 35927 | 15 | — | 0550-export.js |
| exprForm | 35946 | 1 | — | 0550-export.js |
| histKeyExpr | 35947 | 1 | — | 0550-export.js |
| histFromComma | 35949 | 7 | — | 0550-export.js |
| histFromFile | 35960 | 6 | — | 0550-export.js |
| histExprFromFile | 35969 | 4 | — | 0550-export.js |
| histMinute | 35975 | 1 | — | 0550-export.js |
| histFileSame | 35988 | 23 | — | 0550-export.js |
| histAnswerKey | 36014 | 6 | — | 0550-export.js |
| histSameLine | 36023 | 2 | — | 0550-export.js |
| renumberRead | 36029 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36044 | 6 | — | 0550-export.js |
| parseHistoryFile | 36051 | 94 | — | 0550-export.js |
| histCsvKey | 36170 | 1 | — | 0550-export.js |
| readHistoryFile | 36179 | 85 | histPinned | 0550-export.js |
| historyFileText | 36268 | 1 | — | 0550-export.js |
| exportHistory | 36271 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36302 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36307 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36315 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36325 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36331 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36340 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36358 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36388 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36411 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36418 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36454 | 7 | — | 0570-back-pause.js |
| resetKeys | 36465 | 5 | — | 0570-back-pause.js |
| resetSheet | 36470 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36495 | 12 | — | 0570-back-pause.js |
| undoReady | 36509 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36513 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36515 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36518 | 7 | — | 0570-back-pause.js |
| resetAll | 36525 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36555 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36564 | 23 | — | 0570-back-pause.js |
| defsOf | 36587 | 1 | — | 0570-back-pause.js |
| namesGone | 36589 | 10 | — | 0570-back-pause.js |
| putBackLater | 36602 | 7 | — | 0570-back-pause.js |
| lostSheet | 36611 | 10 | — | 0570-back-pause.js |
| resetUndo | 36621 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36682 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36691 | 4 | — | 0570-back-pause.js |
| plainObj | 36695 | 1 | — | 0570-back-pause.js |
| keptInner | 36697 | 1 | — | 0570-back-pause.js |
| nameOk | 36699 | 1 | — | 0570-back-pause.js |
| textOk | 36700 | 1 | — | 0570-back-pause.js |
| defVarOk | 36701 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36702 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36705 | 2 | — | 0570-back-pause.js |
| backupValue | 36708 | 57 | — | 0570-back-pause.js |
| backupCheck | 36768 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36817 | 4 | — | 0570-back-pause.js |
| utf8Size | 36842 | 10 | — | 0570-back-pause.js |
| megabytes | 36852 | 1 | — | 0570-back-pause.js |
| groupedInt | 36853 | 1 | — | 0570-back-pause.js |
| backupOver | 36855 | 35 | — | 0570-back-pause.js |
| backupData | 36891 | 24 | — | 0570-back-pause.js |
| backupExport | 36915 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36952 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36966 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36984 | 13 | — | 0570-back-pause.js |
| backupArrived | 36998 | 7 | — | 0570-back-pause.js |
| backupSheet | 37006 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37036 | 1 | — | 0570-back-pause.js |
| defineEach | 37038 | 13 | — | 0570-back-pause.js |
| backupApply | 37051 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37102 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37103 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37136 | 3 | — | 0580-boot.js |
| activeSkin | 37139 | 1 | — | 0580-boot.js |
| skinFace | 37141 | 6 | — | 0580-boot.js |
| openSettingAt | 37148 | 8 | — | 0580-boot.js |
| openThemes | 37157 | 5 | — | 0580-boot.js |
| closeSkinTip | 37167 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37168 | 21 | skinTip | 0580-boot.js |
| tellBars | 37192 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37202 | 7 | — | 0580-boot.js |
| addKeyHint | 37210 | 4 | — | 0580-boot.js |
| syncKeyHints | 37214 | 6 | — | 0580-boot.js |
| fitKeyHints | 37222 | 13 | — | 0580-boot.js |
| applyTheme | 37236 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37267 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37291 | 19 | — | 0580-boot.js |
| chooseLanguage | 37313 | 5 | — | 0580-boot.js |
| langAutoLabel | 37319 | 5 | — | 0580-boot.js |
| langAutoNote | 37324 | 1 | — | 0580-boot.js |
| setLanguage | 37325 | 25 | — | 0580-boot.js |
| boot | 37374 | 29 | — | 0580-boot.js |
| startupMark | 37408 | 8 | — | 0580-boot.js |
| startEngine | 37416 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
