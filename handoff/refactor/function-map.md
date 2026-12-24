# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,479、ページの関数の一番上の関数 1,677、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23462 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31384 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30415 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24853 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5415 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23206 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26291 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28283 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32140 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 14002 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34934 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16929 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25505 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22291 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9261 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33187 | 187 | tools | 0480-tools-1.js |
| build3d | 19600 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21284 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20369 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17152 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22083 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11658 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30015 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26644 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32938 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16672 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17715 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4888 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16424 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14704 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11826 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28517 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11000 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2554 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26816 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8379 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26944 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30288 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12825 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37107 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5379 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5379 | 3 | 2 | commit, commitWork |
| skinTip | 37172 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5379 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12211 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12825 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35811 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27721 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35324 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2689 | 2 | 1 | rpnPaint |
| previewTimer | 3489 | 2 | 1 | exprChanged |
| busyTimer | 5379 | 2 | 1 | commitWork |
| flashTimer | 5702 | 2 | 1 | flashRecorded |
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
| argName | 4638 | 8 | — | 0090-elements-2.js |
| argNames | 4646 | 1 | — | 0090-elements-2.js |
| kindText | 4647 | 7 | — | 0090-elements-2.js |
| localMessage | 4656 | 16 | — | 0090-elements-2.js |
| sayable | 4680 | 1 | — | 0090-elements-2.js |
| POLE | 4681 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4682 | 1 | — | 0090-elements-2.js |
| typedCall | 4684 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4688 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4699 | 1 | — | 0100-giac-1.js |
| casKind | 4703 | 4 | — | 0100-giac-1.js |
| lateReply | 4707 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4709 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4720 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4721 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4731 | 7 | — | 0100-giac-1.js |
| casHint | 4739 | 13 | — | 0100-giac-1.js |
| casLoad | 4755 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4759 | 9 | — | 0100-giac-1.js |
| casFailText | 4770 | 1 | — | 0100-giac-1.js |
| casPlain | 4777 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4778 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4783 | 6 | — | 0100-giac-1.js |
| casChecks | 4792 | 1 | — | 0100-giac-1.js |
| casSame | 4793 | 1 | — | 0100-giac-1.js |
| casClose | 4793 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4794 | 1 | — | 0100-giac-1.js |
| casCheck | 4794 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4801 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4831 | 21 | — | 0100-giac-1.js |
| casAngled | 4857 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4863 | 12 | — | 0100-giac-1.js |
| casSigned | 4878 | 9 | — | 0100-giac-1.js |
| casTry | 4888 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5034 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5057 | 64 | — | 0100-giac-1.js |
| whyNone | 5122 | 6 | — | 0100-giac-1.js |
| topArgs | 5129 | 10 | — | 0100-giac-1.js |
| orderNote | 5141 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5144 | 1 | — | 0100-giac-1.js |
| engineForm | 5145 | 1 | — | 0100-giac-1.js |
| exactAgain | 5156 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5167 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5205 | 15 | — | 0100-giac-1.js |
| quantityName | 5220 | 1 | — | 0100-giac-1.js |
| dimText | 5222 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5234 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5239 | 25 | — | 0100-giac-1.js |
| showPreview | 5272 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5284 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5285 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5286 | 36 | — | 0100-giac-1.js |
| inchHint | 5325 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5336 | 1 | — | 0100-giac-1.js |
| symbolNote | 5339 | 21 | — | 0100-giac-1.js |
| inchNote | 5360 | 11 | — | 0100-giac-1.js |
| cutMessage | 5372 | 6 | — | 0100-giac-1.js |
| commit | 5396 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5412 | 3 | — | 0100-giac-1.js |
| commitWork | 5415 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5696 | 1 | — | 0100-giac-1.js |
| keptStale | 5697 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5699 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5703 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5712 | 12 | — | 0100-giac-1.js |
| keepLine | 5724 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5765 | 20 | — | 0100-giac-1.js |
| releaseKept | 5787 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5819 | 1 | — | 0100-giac-1.js |
| keptCut | 5826 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5877 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5902 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5912 | 16 | — | 0100-giac-1.js |
| definitionMade | 5928 | 24 | — | 0100-giac-1.js |
| setInput | 5952 | 12 | — | 0100-giac-1.js |
| hasAns | 5970 | 1 | — | 0110-giac-2.js |
| ansResolved | 5971 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5992 | 7 | — | 0110-giac-2.js |
| announce | 6024 | 7 | — | 0110-giac-2.js |
| formBoxes | 6057 | 1 | — | 0110-giac-2.js |
| cfRow | 6059 | 1 | — | 0110-giac-2.js |
| cfCol | 6060 | 1 | — | 0110-giac-2.js |
| cfOp | 6061 | 1 | — | 0110-giac-2.js |
| cfBig | 6062 | 1 | — | 0110-giac-2.js |
| cfT | 6063 | 1 | — | 0110-giac-2.js |
| cfLbl | 6064 | 1 | — | 0110-giac-2.js |
| textWidth | 6164 | 1 | — | 0110-giac-2.js |
| cfTeX | 6166 | 1 | — | 0110-giac-2.js |
| renderTeX | 6167 | 4 | — | 0110-giac-2.js |
| scanBox | 6175 | 11 | — | 0110-giac-2.js |
| boxText | 6187 | 5 | — | 0110-giac-2.js |
| asUnknown | 6195 | 5 | — | 0110-giac-2.js |
| formUnknown | 6203 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6205 | 9 | — | 0110-giac-2.js |
| formVar | 6215 | 5 | — | 0110-giac-2.js |
| formValue | 6220 | 10 | — | 0110-giac-2.js |
| eqNames | 6231 | 4 | — | 0110-giac-2.js |
| countEq | 6235 | 1 | — | 0110-giac-2.js |
| formProblems | 6237 | 36 | — | 0110-giac-2.js |
| formMissing | 6274 | 9 | — | 0110-giac-2.js |
| openForm | 6284 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6407 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6469 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6493 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6543 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6547 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6582 | 7 | — | 0110-giac-2.js |
| showCellPos | 6589 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6594 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6623 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6633 | 1 | — | 0110-giac-2.js |
| buildEquations | 6634 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6668 | 2 | — | 0110-giac-2.js |
| removeEquation | 6670 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6681 | 6 | — | 0110-giac-2.js |
| eqSide | 6688 | 5 | — | 0110-giac-2.js |
| solveExpr | 6693 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6707 | 4 | — | 0110-giac-2.js |
| closeForm | 6711 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6723 | 4 | — | 0110-giac-2.js |
| focusBox | 6730 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6739 | 11 | — | 0110-giac-2.js |
| formEnter | 6753 | 17 | — | 0110-giac-2.js |
| formChanged | 6770 | 68 | — | 0110-giac-2.js |
| revealResult | 6842 | 14 | — | 0110-giac-2.js |
| formInsert | 6857 | 17 | — | 0110-giac-2.js |
| formCalculate | 6874 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6907 | 8 | — | 0110-giac-2.js |
| formRestore | 6915 | 8 | — | 0110-giac-2.js |
| formRemember | 6924 | 19 | — | 0110-giac-2.js |
| keepDraft | 6946 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6951 | 5 | — | 0110-giac-2.js |
| formStep | 6957 | 14 | — | 0110-giac-2.js |
| formClear | 6971 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6982 | 23 | — | 0110-giac-2.js |
| matrixCells | 7006 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7016 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7029 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7046 | 11 | — | 0110-giac-2.js |
| pasteValue | 7059 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7067 | 10 | — | 0110-giac-2.js |
| pastedValues | 7078 | 12 | — | 0110-giac-2.js |
| pasteText | 7092 | 6 | — | 0110-giac-2.js |
| clipApi | 7101 | 1 | — | 0110-giac-2.js |
| clipShow | 7104 | 4 | — | 0110-giac-2.js |
| clipLook | 7108 | 8 | — | 0110-giac-2.js |
| clipPaste | 7116 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7129 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7196 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7205 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7234 | 27 | — | 0110-giac-2.js |
| parseBlock | 7261 | 17 | — | 0110-giac-2.js |
| formPaste | 7278 | 42 | — | 0110-giac-2.js |
| splitTop | 7322 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7333 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7376 | 9 | — | 0110-giac-2.js |
| hasX | 7391 | 1 | — | 0110-giac-2.js |
| r6 | 7392 | 1 | — | 0110-giac-2.js |
| eqVars | 7393 | 4 | — | 0110-giac-2.js |
| formGraphable | 7397 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7417 | 12 | — | 0110-giac-2.js |
| around | 7429 | 1 | — | 0110-giac-2.js |
| pairText | 7430 | 1 | — | 0110-giac-2.js |
| formGraph | 7431 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7515 | 11 | — | 0120-giac-3.js |
| plotSystem | 7527 | 15 | — | 0120-giac-3.js |
| matrixRows | 7553 | 15 | — | 0120-giac-3.js |
| graphRoute | 7568 | 39 | — | 0120-giac-3.js |
| graphOf | 7607 | 23 | — | 0120-giac-3.js |
| graphLabel | 7631 | 2 | — | 0120-giac-3.js |
| plottable | 7638 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7647 | 1 | — | 0120-giac-3.js |
| beforeClose | 7649 | 4 | — | 0120-giac-3.js |
| selectBox | 7655 | 17 | — | 0120-giac-3.js |
| firstPart | 7674 | 1 | — | 0120-giac-3.js |
| referenceParts | 7688 | 1 | — | 0120-giac-3.js |
| referenceText | 7689 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7690 | 1 | — | 0120-giac-3.js |
| lineRefs | 7692 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7693 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7720 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7741 | 22 | — | 0120-giac-3.js |
| putAns | 7767 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7778 | 1 | — | 0120-giac-3.js |
| isOwnName | 7789 | 1 | — | 0120-giac-3.js |
| ansApart | 7790 | 1 | — | 0120-giac-3.js |
| ansFixed | 7791 | 12 | — | 0120-giac-3.js |
| ansNot | 7803 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7817 | 1 | — | 0120-giac-3.js |
| hasConstant | 7848 | 4 | — | 0120-giac-3.js |
| rowValue | 7853 | 9 | — | 0120-giac-3.js |
| insertText | 7865 | 1 | — | 0120-giac-3.js |
| wrapValue | 7866 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7869 | 7 | — | 0120-giac-3.js |
| roundHowText | 7877 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7883 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7889 | 1 | — | 0120-giac-3.js |
| sureZeros | 7894 | 5 | — | 0120-giac-3.js |
| farFrom | 7900 | 8 | — | 0120-giac-3.js |
| halfUlp | 7909 | 1 | — | 0120-giac-3.js |
| keptValue | 7917 | 8 | — | 0120-giac-3.js |
| applyUnc | 7927 | 1 | — | 0120-giac-3.js |
| settlePM | 7932 | 1 | — | 0120-giac-3.js |
| settleUnc | 7937 | 23 | — | 0120-giac-3.js |
| pmRight | 7977 | 1 | — | 0120-giac-3.js |
| lossKind | 7978 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7993 | 1 | — | 0120-giac-3.js |
| lossFound | 7997 | 18 | — | 0120-giac-3.js |
| settleLoss | 8017 | 35 | — | 0120-giac-3.js |
| lossPreview | 8054 | 6 | — | 0120-giac-3.js |
| decParts | 8062 | 1 | — | 0120-giac-3.js |
| sigDigits | 8064 | 1 | — | 0120-giac-3.js |
| roundSig | 8066 | 1 | — | 0120-giac-3.js |
| decAgree | 8068 | 1 | — | 0120-giac-3.js |
| curPrecision | 8070 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8074 | 1 | — | 0120-giac-3.js |
| ansBack | 8090 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8108 | 1 | — | 0120-giac-3.js |
| bigGet | 8114 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8117 | 1 | — | 0120-giac-3.js |
| bigTried | 8118 | 1 | — | 0120-giac-3.js |
| hpGet | 8119 | 1 | — | 0120-giac-3.js |
| selUnc | 8123 | 5 | — | 0120-giac-3.js |
| lineUsable | 8129 | 1 | — | 0120-giac-3.js |
| refApprox | 8131 | 7 | — | 0120-giac-3.js |
| refineRefs | 8142 | 36 | — | 0120-giac-3.js |
| askExact | 8184 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8192 | 10 | — | 0120-giac-3.js |
| knowSure | 8204 | 26 | — | 0120-giac-3.js |
| sureRefs | 8231 | 6 | — | 0120-giac-3.js |
| lineAgain | 8242 | 1 | — | 0120-giac-3.js |
| ungrouped | 8243 | 1 | — | 0120-giac-3.js |
| bigExact | 8244 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8285 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8297 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8303 | 4 | — | 0120-giac-3.js |
| insertResult | 8308 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8346 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8355 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8357 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8363 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8364 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8372 | 1 | — | 0120-giac-3.js |
| renderHistory | 8380 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8419 | 4 | — | 0120-giac-3.js |
| drawOlder | 8423 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8438 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8442 | 12 | — | 0120-giac-3.js |
| historyItem | 8455 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8518 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8544 | 16 | — | 0120-giac-3.js |
| oneItems | 8566 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8567 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8568 | 11 | — | 0120-giac-3.js |
| oneLines | 8579 | 14 | — | 0120-giac-3.js |
| edgeFade | 8595 | 6 | — | 0120-giac-3.js |
| fadeSel | 8605 | 1 | — | 0120-giac-3.js |
| fadesIn | 8606 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8619 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8631 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8662 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8714 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8715 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8723 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8758 | 1 | — | 0120-giac-3.js |
| historyMenu | 8759 | 93 | — | 0120-giac-3.js |
| functionOfX | 8855 | 8 | — | 0120-giac-3.js |
| outerParens | 8864 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8883 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8942 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8952 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8962 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8975 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8979 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8991 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8993 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9006 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9009 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9029 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9035 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9036 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9043 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9073 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9074 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9078 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9096 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9214 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9261 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9452 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9514 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9549 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9570 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10684 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10698 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10701 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10707 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10708 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10725 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10729 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10730 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10742 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10752 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10814 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10854 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10984 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11026 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11033 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11034 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11046 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11047 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11048 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11049 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11055 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11081 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11091 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11106 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11172 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11214 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11223 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11232 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11241 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11251 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11265 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11281 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11286 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11298 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11299 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11301 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11304 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11310 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11323 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11324 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11326 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11333 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11351 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11362 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11367 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11381 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11397 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11404 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11412 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11413 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11462 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11464 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11508 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11526 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11534 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11555 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11556 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11569 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11585 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11619 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11633 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11640 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11641 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11653 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11658 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11818 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11828 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11846 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11855 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11876 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11882 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11903 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11909 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11919 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11934 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11966 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11971 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12010 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12040 | 4 | — | 0150-a-line-of-the.js |
| layers | 12044 | 17 | — | 0150-a-line-of-the.js |
| panel | 12063 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12108 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12183 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12191 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12212 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12217 | 14 | — | 0160-examples.js |
| runStarter | 12231 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12241 | 1 | — | 0160-examples.js |
| useExample | 12383 | 5 | — | 0160-examples.js |
| openExamples | 12388 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12422 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12462 | 7 | — | 0170-catalogs.js |
| catName | 12506 | 1 | — | 0170-catalogs.js |
| openCatalog | 12659 | 73 | — | 0170-catalogs.js |
| localName | 12737 | 8 | — | 0170-catalogs.js |
| catalogRow | 12745 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12785 | 6 | — | 0170-catalogs.js |
| argSep | 12793 | 1 | — | 0170-catalogs.js |
| syntaxText | 12794 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12805 | 4 | — | 0170-catalogs.js |
| useItem | 12809 | 5 | — | 0170-catalogs.js |
| unitText | 12851 | 5 | — | 0170-catalogs.js |
| loadSugData | 12856 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12863 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12891 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12907 | 15 | — | 0170-catalogs.js |
| unitsIn | 12924 | 14 | — | 0170-catalogs.js |
| unitNote | 12938 | 1 | — | 0170-catalogs.js |
| conversionChips | 12973 | 13 | — | 0170-catalogs.js |
| nameChips | 12988 | 40 | — | 0170-catalogs.js |
| unitCategory | 13029 | 4 | — | 0170-catalogs.js |
| showSuggest | 13033 | 11 | — | 0170-catalogs.js |
| applySuggest | 13045 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13066 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13108 | 62 | — | 0170-catalogs.js |
| argContext | 13176 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13195 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13231 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13259 | 1 | — | 0180-plot.js |
| topParts | 13261 | 12 | — | 0180-plot.js |
| topEquals | 13274 | 9 | — | 0180-plot.js |
| polarText | 13284 | 1 | — | 0180-plot.js |
| lineItems | 13286 | 28 | — | 0180-plot.js |
| equal2dKey | 13318 | 1 | — | 0180-plot.js |
| equal2dFor | 13319 | 9 | — | 0180-plot.js |
| plotItems | 13328 | 7 | — | 0180-plot.js |
| itemDefines | 13338 | 1 | — | 0180-plot.js |
| boxKind | 13353 | 1 | — | 0180-plot.js |
| tRange | 13355 | 1 | — | 0180-plot.js |
| sampleCurve | 13357 | 27 | — | 0180-plot.js |
| marchCells | 13386 | 48 | — | 0180-plot.js |
| gridAxis | 13434 | 1 | — | 0180-plot.js |
| computeImplicit | 13436 | 50 | — | 0180-plot.js |
| implicitWindow | 13487 | 8 | — | 0180-plot.js |
| shownExpr | 13498 | 1 | — | 0180-plot.js |
| setItems | 13499 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13539 | 1 | — | 0190-sliders.js |
| sliderLetters | 13541 | 10 | — | 0190-sliders.js |
| withSliders | 13552 | 4 | — | 0190-sliders.js |
| sliderOf | 13559 | 9 | — | 0190-sliders.js |
| sliderSet | 13568 | 5 | — | 0190-sliders.js |
| sliderValues | 13573 | 5 | — | 0190-sliders.js |
| sliderShown | 13578 | 1 | — | 0190-sliders.js |
| sliderBox | 13581 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13709 | 22 | — | 0190-sliders.js |
| sliderGif | 13733 | 39 | — | 0190-sliders.js |
| frameWithBand | 13773 | 12 | — | 0190-sliders.js |
| closedCurve | 13787 | 6 | — | 0190-sliders.js |
| selfCrossings | 13799 | 35 | — | 0190-sliders.js |
| crossesItself | 13834 | 38 | — | 0190-sliders.js |
| overlapShare | 13875 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13911 | 1 | — | 0190-sliders.js |
| curveValue | 13912 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13928 | 23 | — | 0190-sliders.js |
| computeCurves | 13951 | 12 | — | 0190-sliders.js |
| curvesBox | 13964 | 8 | — | 0190-sliders.js |
| drawCurves | 13972 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13992 | 10 | — | 0190-sliders.js |
| openPlot | 14002 | 211 | — | 0190-sliders.js |
| openPlotWith | 14221 | 30 | — | 0190-sliders.js |
| askEngine | 14256 | 4 | — | 0190-sliders.js |
| askNumber | 14265 | 4 | — | 0190-sliders.js |
| askText | 14271 | 1 | — | 0190-sliders.js |
| withoutC | 14275 | 8 | — | 0190-sliders.js |
| applyPending | 14284 | 45 | — | 0190-sliders.js |
| compute | 14329 | 98 | — | 0190-sliders.js |
| autoView | 14427 | 50 | — | 0190-sliders.js |
| ctlRoom | 14478 | 4 | — | 0190-sliders.js |
| withoutRoom | 14483 | 5 | — | 0190-sliders.js |
| gifRoom | 14489 | 5 | — | 0190-sliders.js |
| niceStep | 14494 | 6 | — | 0190-sliders.js |
| fmt | 14501 | 7 | — | 0190-sliders.js |
| gridValues | 14510 | 8 | — | 0190-sliders.js |
| viewOk | 14519 | 4 | — | 0190-sliders.js |
| draw | 14523 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14634 | 27 | — | 0190-sliders.js |
| shortValue | 14663 | 10 | — | 0190-sliders.js |
| zoom | 14673 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14704 | 134 | — | 0190-sliders.js |
| showPoint | 14838 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14864 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14912 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14913 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14918 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14934 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14938 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14939 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14954 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14983 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14993 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15014 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15066 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15070 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15071 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15073 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15077 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15088 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15099 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15109 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15135 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15151 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15172 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15186 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15205 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15223 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15225 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15238 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15267 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15272 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15293 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15295 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15315 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15338 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15344 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15351 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15370 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15401 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15413 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15426 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15428 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15433 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15439 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15440 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15442 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15443 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15450 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15461 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15489 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15557 | 62 | — | 0230-area.js |
| syncAreaBox | 15620 | 8 | — | 0230-area.js |
| setAreaOpen | 15630 | 11 | — | 0230-area.js |
| revToggled | 15643 | 11 | — | 0230-area.js |
| revFailed | 15662 | 6 | — | 0230-area.js |
| revLit | 15668 | 1 | — | 0230-area.js |
| revTo3d | 15669 | 25 | — | 0230-area.js |
| revHint | 15696 | 13 | — | 0230-area.js |
| revReady | 15711 | 7 | — | 0230-area.js |
| buildShapes | 15722 | 27 | — | 0230-area.js |
| buildShapes2d | 15749 | 1 | — | 0230-area.js |
| drawShape2d | 15752 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15764 | 23 | — | 0230-area.js |
| areaG | 15787 | 1 | — | 0230-area.js |
| areaTyped | 15791 | 1 | — | 0230-area.js |
| areaPairChanged | 15792 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15864 | 16 | — | 0230-area.js |
| findCrossings | 15884 | 35 | — | 0230-area.js |
| crossingsOver | 15922 | 12 | — | 0230-area.js |
| niceNumber | 15936 | 14 | — | 0230-area.js |
| short | 15950 | 1 | — | 0230-area.js |
| splitRoots | 15952 | 8 | — | 0230-area.js |
| computeArea | 15963 | 11 | — | 0230-area.js |
| areaNotDrawn | 15975 | 10 | — | 0230-area.js |
| areaKey | 15986 | 4 | — | 0230-area.js |
| showAreaMode | 15990 | 7 | — | 0230-area.js |
| setAreaMode | 15997 | 11 | — | 0230-area.js |
| revealArea | 16009 | 9 | — | 0230-area.js |
| computeAreaOnly | 16019 | 75 | — | 0230-area.js |
| seriesY | 16096 | 11 | — | 0230-area.js |
| drawArea | 16107 | 88 | — | 0230-area.js |
| fmtK | 16196 | 5 | — | 0230-area.js |
| revState | 16202 | 4 | — | 0230-area.js |
| revUndoable | 16206 | 12 | — | 0230-area.js |
| revRestore | 16218 | 7 | — | 0230-area.js |
| revOpen | 16226 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16245 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16246 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16248 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16253 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16265 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16268 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16283 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16317 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16324 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16332 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16353 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16363 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16367 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16422 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16424 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16562 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16589 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16672 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16818 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16850 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16863 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16879 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16880 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16882 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16894 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16907 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16914 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16918 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16929 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17135 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17152 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17317 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17335 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17338 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17362 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17382 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17389 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17414 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17427 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17493 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17606 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17641 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17654 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17684 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17706 | 1 | — | 0260-volume.js |
| shapeTo3d | 17708 | 7 | — | 0260-volume.js |
| buildVolume3d | 17715 | 143 | — | 0260-volume.js |
| volumeAuto | 17860 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17872 | 6 | — | 0260-volume.js |
| drawSphere | 17880 | 26 | — | 0260-volume.js |
| clearVolume | 17907 | 8 | — | 0260-volume.js |
| setVolumeShade | 17917 | 15 | — | 0260-volume.js |
| solidNow | 17940 | 7 | — | 0260-volume.js |
| showSolidValues | 17947 | 17 | — | 0260-volume.js |
| solidRefresh | 17965 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17970 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17977 | 30 | — | 0260-volume.js |
| volumeSetup | 18008 | 10 | — | 0260-volume.js |
| realRegion | 18028 | 10 | — | 0260-volume.js |
| findRealRegion | 18038 | 58 | — | 0260-volume.js |
| signChanges | 18097 | 9 | — | 0260-volume.js |
| polar | 18106 | 1 | — | 0260-volume.js |
| regionExpr | 18109 | 6 | — | 0260-volume.js |
| regionNumeric | 18117 | 10 | — | 0260-volume.js |
| regionDigits | 18128 | 1 | — | 0260-volume.js |
| regionExact | 18134 | 1 | — | 0260-volume.js |
| regionIntegral | 18137 | 9 | — | 0260-volume.js |
| aboutValue | 18147 | 1 | — | 0260-volume.js |
| computeVolume | 18150 | 32 | — | 0260-volume.js |
| encOffer | 18185 | 9 | — | 0260-volume.js |
| computeSurface | 18196 | 64 | — | 0260-volume.js |
| encD | 18283 | 1 | — | 0260-volume.js |
| encGrid | 18285 | 5 | — | 0260-volume.js |
| encParts | 18291 | 22 | — | 0260-volume.js |
| encEdge | 18315 | 14 | — | 0260-volume.js |
| nearSimples | 18330 | 12 | — | 0260-volume.js |
| nearSimple | 18342 | 1 | — | 0260-volume.js |
| shiftSq | 18344 | 1 | — | 0260-volume.js |
| encValues | 18346 | 1 | — | 0260-volume.js |
| encRound | 18348 | 39 | — | 0260-volume.js |
| encRect | 18389 | 33 | — | 0260-volume.js |
| encSum | 18424 | 28 | — | 0260-volume.js |
| encNumeric | 18454 | 6 | — | 0260-volume.js |
| encText | 18461 | 12 | — | 0260-volume.js |
| encExpr | 18475 | 13 | — | 0260-volume.js |
| encIntegral | 18490 | 20 | — | 0260-volume.js |
| encRegion | 18513 | 34 | — | 0260-volume.js |
| computeEnclosed | 18548 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18638 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18639 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18652 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18664 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18685 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18687 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18787 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18860 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18877 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18877 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18879 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18886 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18901 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18909 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18915 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18949 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18959 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18971 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19055 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19061 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19070 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19149 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19151 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19160 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19185 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19216 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19282 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19302 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19315 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19326 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19327 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19333 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19391 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19392 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19392 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19393 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19394 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19395 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19396 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19433 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19447 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19448 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19454 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19478 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19487 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19522 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19529 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19532 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19539 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19557 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19561 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19587 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19594 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19599 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19600 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19787 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19800 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19850 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19858 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19874 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19908 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19926 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19927 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19934 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19940 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19952 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19957 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19972 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19991 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20012 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20062 | 10 | — | 0290-3d-plot-1.js |
| labText | 20073 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20076 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20077 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20088 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20103 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20108 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20127 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20142 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20171 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20173 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20175 | 1 | — | 0290-3d-plot-1.js |
| digits | 20177 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20187 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20191 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20198 | 29 | — | 0290-3d-plot-1.js |
| digText | 20228 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20237 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20239 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20241 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20245 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20257 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20337 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20346 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20362 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20369 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20542 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20569 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20598 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20619 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20631 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20644 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20657 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20715 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20718 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20747 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20825 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20856 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20897 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20942 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20949 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20955 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20964 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20969 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20975 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20976 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20977 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20981 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20982 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20983 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20991 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21043 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21067 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21124 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21154 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21187 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21211 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21218 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21277 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21284 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21495 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21514 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21557 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21560 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21561 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21563 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21567 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21573 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21688 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21737 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21757 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21892 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21905 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21962 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22083 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22248 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22291 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22492 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22513 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22515 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22526 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22545 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22576 | 1 | — | 0310-3d-plot-3.js |
| pp | 22578 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22581 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22588 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22598 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22605 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22643 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22683 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22691 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22698 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22728 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22730 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22737 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22754 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22768 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22843 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22958 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23028 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23057 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23110 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23135 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23194 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23206 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23458 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23462 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24249 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24262 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24283 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24314 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24534 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24535 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24537 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24546 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24547 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24549 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24552 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24553 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24559 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24570 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24571 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24584 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24617 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24631 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24651 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24674 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24698 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24719 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24734 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24754 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24780 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24790 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24814 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24827 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24853 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25390 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25396 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25398 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25417 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25475 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25479 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25485 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25493 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25505 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25711 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25714 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25717 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25718 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25719 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25745 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25752 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25764 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25773 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25793 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25816 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25822 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25826 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25845 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25883 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25927 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25961 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25963 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25964 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25970 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25972 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25984 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25997 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26009 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26020 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26039 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26052 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26074 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26081 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26093 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26098 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26143 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26171 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26186 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26223 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26291 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26511 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26536 | 14 | — | 0380-user-definitions.js |
| noteNames | 26551 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26570 | 8 | — | 0380-user-definitions.js |
| noArgument | 26579 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26580 | 27 | — | 0380-user-definitions.js |
| renameDef | 26611 | 9 | — | 0380-user-definitions.js |
| defsNow | 26621 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26627 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26643 | 1 | — | 0380-user-definitions.js |
| openDefs | 26644 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26790 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26798 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26817 | 9 | — | 0390-exchange-rates.js |
| openRates | 26826 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26860 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26870 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26871 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26880 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26891 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26901 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26945 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26966 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26978 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26991 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27004 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27005 | 28 | — | 0400-history-search-selection.js |
| selKey | 27038 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27039 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27063 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27088 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27096 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27125 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27133 | 12 | — | 0400-history-search-selection.js |
| selMore | 27145 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27218 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27223 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27235 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27236 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27252 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27261 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27287 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27313 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27327 | 7 | — | 0410-memory-keys.js |
| showMemory | 27334 | 10 | — | 0410-memory-keys.js |
| memOp | 27350 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27368 | 3 | — | 0410-memory-keys.js |
| memAdd | 27373 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27441 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27450 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27455 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27472 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27482 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27488 | 5 | — | 0420-what-is-new.js |
| closeNews | 27495 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27496 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27552 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27575 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27576 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27579 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27590 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27592 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27621 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27631 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27636 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27645 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27695 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27697 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27713 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27722 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27731 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27749 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27771 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27789 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27798 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27815 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27818 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27824 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27833 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27843 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27854 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27878 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27899 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27900 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27914 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27920 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27926 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27941 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28045 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28052 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28080 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28086 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28095 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28102 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28109 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28111 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28117 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28122 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28127 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28128 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28129 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28138 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28143 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28154 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28161 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28185 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28188 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28205 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28236 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28243 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28246 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28249 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28253 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28264 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28283 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28502 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28520 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28522 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28530 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28533 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28542 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28549 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28556 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28584 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28585 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28589 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28601 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28615 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28677 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28710 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28798 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28811 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28844 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28908 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28910 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28948 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28955 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28957 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28958 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28962 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28964 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28967 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28971 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28971 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28973 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28974 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28975 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28977 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28979 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28992 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28996 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28997 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29001 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29060 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29070 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29080 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29178 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29252 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29301 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29375 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29415 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29421 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29479 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29486 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29488 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29508 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29509 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29510 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29512 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29515 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29516 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29562 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29577 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29581 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29587 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29593 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29639 | 1 | — | 0450-conversion.js |
| fuelFrom | 29640 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29643 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29662 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29664 | 5 | — | 0460-statistics-1.js |
| statNum | 29670 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29685 | 5 | — | 0460-statistics-1.js |
| statVal | 29694 | 4 | — | 0460-statistics-1.js |
| statPlain | 29706 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29717 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29729 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29741 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29754 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29761 | 4 | — | 0460-statistics-1.js |
| statMedian | 29771 | 1 | — | 0460-statistics-1.js |
| statSum | 29775 | 5 | — | 0460-statistics-1.js |
| statOne | 29781 | 17 | — | 0460-statistics-1.js |
| allSame | 29801 | 1 | — | 0460-statistics-1.js |
| statLine | 29804 | 17 | — | 0460-statistics-1.js |
| statR2 | 29823 | 10 | — | 0460-statistics-1.js |
| statModels | 29834 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29951 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29964 | 21 | — | 0460-statistics-1.js |
| slipKey | 30013 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30015 | 155 | — | 0460-statistics-1.js |
| importDecode | 30185 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30202 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30223 | 7 | — | 0460-statistics-1.js |
| importParse | 30231 | 33 | — | 0460-statistics-1.js |
| importFailText | 30264 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30275 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30290 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30365 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30389 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30395 | 2 | — | 0460-statistics-1.js |
| noteWord | 30399 | 1 | — | 0460-statistics-1.js |
| noteUses | 30401 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30415 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31089 | 9 | — | 0460-statistics-1.js |
| DISTS | 31099 | 7 | — | 0460-statistics-1.js |
| distCheck | 31108 | 7 | — | 0460-statistics-1.js |
| distPdf | 31116 | 14 | — | 0460-statistics-1.js |
| distMoments | 31151 | 7 | — | 0470-statistics-2.js |
| distRange | 31158 | 8 | — | 0470-statistics-2.js |
| distExpr | 31172 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31189 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31232 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31260 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31276 | 8 | — | 0470-statistics-2.js |
| tickNum | 31284 | 1 | — | 0470-statistics-2.js |
| binStep | 31288 | 10 | — | 0470-statistics-2.js |
| statPoly | 31299 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31320 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31322 | 1 | — | 0470-statistics-2.js |
| statsNow | 31328 | 1 | — | 0470-statistics-2.js |
| statsWith | 31335 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31347 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31370 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31384 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32126 | 5 | — | 0470-statistics-2.js |
| convertPane | 32133 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32140 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32561 | 1 | — | 0480-tools-1.js |
| toolMatches | 32562 | 6 | — | 0480-tools-1.js |
| toolTexts | 32573 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32586 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32595 | 4 | — | 0480-tools-1.js |
| toolMoment | 32604 | 1 | — | 0480-tools-1.js |
| toolCopy | 32605 | 1 | — | 0480-tools-1.js |
| toolKeep | 32606 | 1 | — | 0480-tools-1.js |
| toolMemo | 32608 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32609 | 1 | — | 0480-tools-1.js |
| itApi | 32610 | 8 | — | 0480-tools-1.js |
| loadCAD | 32619 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32625 | 4 | — | 0480-tools-1.js |
| cadApi | 32629 | 12 | — | 0480-tools-1.js |
| openCAD | 32641 | 4 | — | 0480-tools-1.js |
| pickCad | 32647 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32672 | 8 | — | 0480-tools-1.js |
| cadArrived | 32680 | 26 | — | 0480-tools-1.js |
| loadAR | 32707 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32710 | 4 | — | 0480-tools-1.js |
| arApi | 32716 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32723 | 3 | — | 0480-tools-1.js |
| loadTech | 32729 | 4 | — | 0480-tools-1.js |
| jsonOf | 32733 | 1 | — | 0480-tools-1.js |
| techApi | 32734 | 23 | — | 0480-tools-1.js |
| openTech | 32757 | 3 | — | 0480-tools-1.js |
| openToolLine | 32761 | 1 | — | 0480-tools-1.js |
| itKindOf | 32766 | 15 | — | 0480-tools-1.js |
| itWork | 32781 | 4 | — | 0480-tools-1.js |
| itPreview | 32786 | 8 | — | 0480-tools-1.js |
| itCommit | 32795 | 11 | — | 0480-tools-1.js |
| updateItBand | 32809 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32825 | 3 | — | 0480-tools-1.js |
| useTool | 32828 | 11 | — | 0480-tools-1.js |
| toolRow | 32839 | 5 | — | 0480-tools-1.js |
| openTools | 32844 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32910 | 2 | — | 0480-tools-1.js |
| PV | 32913 | 23 | — | 0480-tools-1.js |
| PHYS | 32938 | 144 | — | 0480-tools-1.js |
| sigDigits | 33083 | 8 | — | 0480-tools-1.js |
| sigRound | 33093 | 13 | — | 0480-tools-1.js |
| unitShow | 33107 | 1 | — | 0480-tools-1.js |
| supNum | 33108 | 1 | — | 0480-tools-1.js |
| unitDim | 33111 | 8 | — | 0480-tools-1.js |
| closedExpr | 33122 | 1 | — | 0480-tools-1.js |
| physValue | 33123 | 15 | — | 0480-tools-1.js |
| physParse | 33139 | 6 | — | 0480-tools-1.js |
| physSolve | 33146 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33187 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33382 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33383 | 1 | — | 0480-tools-1.js |
| prRng | 33386 | 5 | — | 0480-tools-1.js |
| prGcd | 33391 | 1 | — | 0480-tools-1.js |
| prQ | 33392 | 1 | — | 0480-tools-1.js |
| prQtext | 33393 | 1 | — | 0480-tools-1.js |
| prPoly | 33396 | 9 | — | 0480-tools-1.js |
| prMake | 33406 | 75 | — | 0480-tools-1.js |
| prSteps | 33482 | 1 | — | 0480-tools-1.js |
| prAsk | 33483 | 6 | — | 0480-tools-1.js |
| prAnswer | 33490 | 8 | — | 0480-tools-1.js |
| prParts | 33499 | 7 | — | 0480-tools-1.js |
| prJudge | 33507 | 23 | — | 0480-tools-1.js |
| prHint | 33531 | 11 | — | 0480-tools-1.js |
| prRedo | 33542 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33543 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33544 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33548 | 2 | — | 0480-tools-1.js |
| prIsIT | 33550 | 1 | — | 0480-tools-1.js |
| prSub | 33551 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33552 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33553 | 76 | — | 0480-tools-1.js |
| prAskIT | 33629 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33655 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33667 | 18 | — | 0480-tools-1.js |
| prHintIT | 33686 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33714 | 32 | — | 0480-tools-1.js |
| itGoName | 33862 | 6 | — | 0490-tools-2.js |
| itGo | 33868 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33873 | 23 | — | 0490-tools-2.js |
| openITIndex | 33896 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33910 | 13 | — | 0490-tools-2.js |
| prPrint | 33923 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33933 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34043 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34127 | 1 | — | 0490-tools-2.js |
| cardOf | 34136 | 1 | — | 0490-tools-2.js |
| levelName | 34137 | 1 | — | 0490-tools-2.js |
| openLearn | 34138 | 30 | — | 0490-tools-2.js |
| cardGraph | 34169 | 37 | — | 0490-tools-2.js |
| cardExample | 34210 | 18 | — | 0490-tools-2.js |
| cardSection | 34228 | 1 | — | 0490-tools-2.js |
| symLearned | 34245 | 1 | — | 0490-tools-2.js |
| symDictInto | 34246 | 26 | — | 0490-tools-2.js |
| symExample | 34276 | 7 | — | 0490-tools-2.js |
| symSlider | 34284 | 28 | — | 0490-tools-2.js |
| openSymCard | 34313 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34340 | 33 | — | 0490-tools-2.js |
| openCard | 34374 | 34 | — | 0490-tools-2.js |
| autoArgs | 34409 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34410 | 27 | — | 0490-tools-2.js |
| keyWhere | 34441 | 8 | — | 0490-tools-2.js |
| howShown | 34449 | 1 | — | 0490-tools-2.js |
| howGo | 34450 | 1 | — | 0490-tools-2.js |
| howRow | 34451 | 9 | — | 0490-tools-2.js |
| cardForLine | 34461 | 24 | — | 0490-tools-2.js |
| cardKeys | 34486 | 1 | — | 0490-tools-2.js |
| cardHow | 34491 | 7 | — | 0490-tools-2.js |
| lsE | 34499 | 1 | — | 0490-tools-2.js |
| lsS | 34500 | 1 | — | 0490-tools-2.js |
| ownText | 34502 | 1 | — | 0490-tools-2.js |
| lessonFill | 34513 | 10 | — | 0490-tools-2.js |
| prHow | 34525 | 1 | — | 0490-tools-2.js |
| unitSheet | 34528 | 10 | — | 0490-tools-2.js |
| newestLine | 34541 | 1 | — | 0490-tools-2.js |
| openToolId | 34542 | 1 | — | 0490-tools-2.js |
| open3dTry | 34543 | 7 | — | 0490-tools-2.js |
| needLine | 34550 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34551 | 36 | — | 0490-tools-2.js |
| openAppCard | 34587 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34606 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34611 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34619 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34631 | 8 | — | 0500-lists.js |
| openLists | 34639 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34649 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34716 | 2 | — | 0510-result-actions.js |
| copyActs | 34718 | 1 | — | 0510-result-actions.js |
| valueSheet | 34719 | 6 | — | 0510-result-actions.js |
| resultSheet | 34733 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34746 | 7 | — | 0510-result-actions.js |
| keepResult | 34760 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34934 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35142 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35184 | 1 | — | 0520-settings.js |
| updateChips | 35185 | 12 | — | 0520-settings.js |
| fitBar | 35205 | 6 | — | 0520-settings.js |
| fitEntry | 35225 | 15 | — | 0520-settings.js |
| fieldInSight | 35241 | 6 | — | 0520-settings.js |
| newScreen | 35251 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35261 | 10 | — | 0520-settings.js |
| precisionOther | 35272 | 6 | — | 0520-settings.js |
| cycle | 35278 | 7 | — | 0520-settings.js |
| quickNow | 35289 | 1 | — | 0520-settings.js |
| quickSheet | 35290 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35312 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35334 | 5 | — | 0530-about.js |
| shareApp | 35340 | 6 | — | 0530-about.js |
| sendFeedback | 35348 | 9 | — | 0530-about.js |
| openAbout | 35357 | 51 | — | 0530-about.js |
| loadLicenses | 35409 | 10 | — | 0530-about.js |
| openLicenses | 35419 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35449 | 1 | — | 0540-pro.js |
| proPrompt | 35455 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35492 | 5 | — | 0540-pro.js |
| openTerms | 35500 | 1 | — | 0540-pro.js |
| cautionLine | 35506 | 4 | — | 0540-pro.js |
| joinSentences | 35511 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35516 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35528 | 1 | — | 0540-pro.js |
| PRO_LINE | 35530 | 24 | — | 0540-pro.js |
| PRO_INFO | 35555 | 32 | — | 0540-pro.js |
| proFeatures | 35591 | 7 | — | 0540-pro.js |
| proIco | 35621 | 6 | — | 0540-pro.js |
| freeFeatures | 35628 | 6 | — | 0540-pro.js |
| openPro | 35634 | 7 | — | 0540-pro.js |
| proStrip | 35645 | 18 | — | 0540-pro.js |
| fillPro | 35663 | 78 | — | 0540-pro.js |
| buyPro | 35741 | 4 | — | 0540-pro.js |
| restorePro | 35745 | 5 | — | 0540-pro.js |
| proChanged | 35751 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35767 | 30 | — | 0550-export.js |
| plainNumber | 35802 | 4 | — | 0550-export.js |
| clearHistImport | 35814 | 4 | histImport | 0550-export.js |
| importHistory | 35818 | 6 | histImport | 0550-export.js |
| csvContext | 35839 | 6 | — | 0550-export.js |
| readContext | 35845 | 13 | — | 0550-export.js |
| mapSnapshot | 35858 | 1 | — | 0550-export.js |
| fitFormOk | 35863 | 1 | — | 0550-export.js |
| histArith | 35864 | 1 | — | 0550-export.js |
| histValueOk | 35865 | 1 | — | 0550-export.js |
| saysExact | 35868 | 1 | — | 0550-export.js |
| keptValueOk | 35869 | 1 | — | 0550-export.js |
| histDec | 35877 | 1 | — | 0550-export.js |
| histKindCell | 35885 | 1 | — | 0550-export.js |
| histValueCell | 35893 | 1 | — | 0550-export.js |
| histSolFits | 35896 | 9 | — | 0550-export.js |
| histValueFits | 35908 | 21 | — | 0550-export.js |
| histToolFromFile | 35933 | 15 | — | 0550-export.js |
| exprForm | 35952 | 1 | — | 0550-export.js |
| histKeyExpr | 35953 | 1 | — | 0550-export.js |
| histFromComma | 35955 | 7 | — | 0550-export.js |
| histFromFile | 35966 | 6 | — | 0550-export.js |
| histExprFromFile | 35975 | 4 | — | 0550-export.js |
| histMinute | 35981 | 1 | — | 0550-export.js |
| histFileSame | 35994 | 23 | — | 0550-export.js |
| histAnswerKey | 36020 | 6 | — | 0550-export.js |
| histSameLine | 36029 | 2 | — | 0550-export.js |
| renumberRead | 36035 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36050 | 6 | — | 0550-export.js |
| parseHistoryFile | 36057 | 94 | — | 0550-export.js |
| histCsvKey | 36176 | 1 | — | 0550-export.js |
| readHistoryFile | 36185 | 85 | histPinned | 0550-export.js |
| historyFileText | 36274 | 1 | — | 0550-export.js |
| exportHistory | 36277 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36308 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36313 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36321 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36331 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36337 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36346 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36364 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36394 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36417 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36424 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36460 | 7 | — | 0570-back-pause.js |
| resetKeys | 36471 | 5 | — | 0570-back-pause.js |
| resetSheet | 36476 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36501 | 12 | — | 0570-back-pause.js |
| undoReady | 36515 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36519 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36521 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36524 | 7 | — | 0570-back-pause.js |
| resetAll | 36531 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36561 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36570 | 23 | — | 0570-back-pause.js |
| defsOf | 36593 | 1 | — | 0570-back-pause.js |
| namesGone | 36595 | 10 | — | 0570-back-pause.js |
| putBackLater | 36608 | 7 | — | 0570-back-pause.js |
| lostSheet | 36617 | 10 | — | 0570-back-pause.js |
| resetUndo | 36627 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36688 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36697 | 4 | — | 0570-back-pause.js |
| plainObj | 36701 | 1 | — | 0570-back-pause.js |
| keptInner | 36703 | 1 | — | 0570-back-pause.js |
| nameOk | 36705 | 1 | — | 0570-back-pause.js |
| textOk | 36706 | 1 | — | 0570-back-pause.js |
| defVarOk | 36707 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36708 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36711 | 2 | — | 0570-back-pause.js |
| backupValue | 36714 | 57 | — | 0570-back-pause.js |
| backupCheck | 36774 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36823 | 4 | — | 0570-back-pause.js |
| utf8Size | 36848 | 10 | — | 0570-back-pause.js |
| megabytes | 36858 | 1 | — | 0570-back-pause.js |
| groupedInt | 36859 | 1 | — | 0570-back-pause.js |
| backupOver | 36861 | 35 | — | 0570-back-pause.js |
| backupData | 36897 | 24 | — | 0570-back-pause.js |
| backupExport | 36921 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36958 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36972 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36990 | 13 | — | 0570-back-pause.js |
| backupArrived | 37004 | 7 | — | 0570-back-pause.js |
| backupSheet | 37012 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37042 | 1 | — | 0570-back-pause.js |
| defineEach | 37044 | 13 | — | 0570-back-pause.js |
| backupApply | 37057 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37108 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37109 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37142 | 3 | — | 0580-boot.js |
| activeSkin | 37145 | 1 | — | 0580-boot.js |
| skinFace | 37147 | 6 | — | 0580-boot.js |
| openSettingAt | 37154 | 8 | — | 0580-boot.js |
| openThemes | 37163 | 5 | — | 0580-boot.js |
| closeSkinTip | 37173 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37174 | 21 | skinTip | 0580-boot.js |
| tellBars | 37198 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37208 | 7 | — | 0580-boot.js |
| addKeyHint | 37216 | 4 | — | 0580-boot.js |
| syncKeyHints | 37220 | 6 | — | 0580-boot.js |
| fitKeyHints | 37228 | 13 | — | 0580-boot.js |
| applyTheme | 37242 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37273 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37297 | 19 | — | 0580-boot.js |
| chooseLanguage | 37319 | 5 | — | 0580-boot.js |
| langAutoLabel | 37325 | 5 | — | 0580-boot.js |
| langAutoNote | 37330 | 1 | — | 0580-boot.js |
| setLanguage | 37331 | 25 | — | 0580-boot.js |
| boot | 37380 | 29 | — | 0580-boot.js |
| startupMark | 37414 | 8 | — | 0580-boot.js |
| startEngine | 37422 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
