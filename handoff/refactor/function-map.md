# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,404、ページの関数の一番上の関数 1,672、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23377 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31300 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30331 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24768 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5357 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23121 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26206 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28199 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32056 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13917 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34859 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16844 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25420 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22206 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9224 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33103 | 187 | tools | 0480-tools-1.js |
| build3d | 19515 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21199 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20284 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17067 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21998 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11621 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29931 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26559 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32854 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16587 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17630 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4830 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16339 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14619 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11789 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28433 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10963 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2554 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26731 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8342 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26859 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30204 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12740 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37032 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5321 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5321 | 3 | 2 | commit, commitWork |
| skinTip | 37097 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5321 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12174 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12740 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35736 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27637 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35249 | 3 | 1 | startEngine |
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
| refreshDefined | 5844 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5872 | 16 | — | 0100-giac-1.js |
| definitionMade | 5888 | 25 | — | 0100-giac-1.js |
| setInput | 5913 | 12 | — | 0100-giac-1.js |
| hasAns | 5931 | 1 | — | 0110-giac-2.js |
| ansResolved | 5932 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5953 | 7 | — | 0110-giac-2.js |
| announce | 5985 | 7 | — | 0110-giac-2.js |
| formBoxes | 6018 | 1 | — | 0110-giac-2.js |
| cfRow | 6020 | 1 | — | 0110-giac-2.js |
| cfCol | 6021 | 1 | — | 0110-giac-2.js |
| cfOp | 6022 | 1 | — | 0110-giac-2.js |
| cfBig | 6023 | 1 | — | 0110-giac-2.js |
| cfT | 6024 | 1 | — | 0110-giac-2.js |
| cfLbl | 6025 | 1 | — | 0110-giac-2.js |
| textWidth | 6125 | 1 | — | 0110-giac-2.js |
| cfTeX | 6127 | 1 | — | 0110-giac-2.js |
| renderTeX | 6128 | 4 | — | 0110-giac-2.js |
| scanBox | 6136 | 11 | — | 0110-giac-2.js |
| boxText | 6148 | 5 | — | 0110-giac-2.js |
| asUnknown | 6156 | 5 | — | 0110-giac-2.js |
| formUnknown | 6164 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6166 | 9 | — | 0110-giac-2.js |
| formVar | 6176 | 5 | — | 0110-giac-2.js |
| formValue | 6181 | 10 | — | 0110-giac-2.js |
| eqNames | 6192 | 4 | — | 0110-giac-2.js |
| countEq | 6196 | 1 | — | 0110-giac-2.js |
| formProblems | 6198 | 36 | — | 0110-giac-2.js |
| formMissing | 6235 | 9 | — | 0110-giac-2.js |
| openForm | 6245 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6368 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6430 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6454 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6504 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6508 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6543 | 7 | — | 0110-giac-2.js |
| showCellPos | 6550 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6555 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6584 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6594 | 1 | — | 0110-giac-2.js |
| buildEquations | 6595 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6629 | 2 | — | 0110-giac-2.js |
| removeEquation | 6631 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6642 | 6 | — | 0110-giac-2.js |
| eqSide | 6649 | 5 | — | 0110-giac-2.js |
| solveExpr | 6654 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6668 | 4 | — | 0110-giac-2.js |
| closeForm | 6672 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6684 | 4 | — | 0110-giac-2.js |
| focusBox | 6691 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6700 | 11 | — | 0110-giac-2.js |
| formEnter | 6714 | 17 | — | 0110-giac-2.js |
| formChanged | 6731 | 68 | — | 0110-giac-2.js |
| revealResult | 6803 | 14 | — | 0110-giac-2.js |
| formInsert | 6818 | 17 | — | 0110-giac-2.js |
| formCalculate | 6835 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6868 | 8 | — | 0110-giac-2.js |
| formRestore | 6876 | 8 | — | 0110-giac-2.js |
| formRemember | 6885 | 19 | — | 0110-giac-2.js |
| keepDraft | 6907 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6912 | 5 | — | 0110-giac-2.js |
| formStep | 6918 | 14 | — | 0110-giac-2.js |
| formClear | 6932 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6943 | 23 | — | 0110-giac-2.js |
| matrixCells | 6967 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6977 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6990 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7007 | 11 | — | 0110-giac-2.js |
| pasteValue | 7020 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7028 | 10 | — | 0110-giac-2.js |
| pastedValues | 7039 | 12 | — | 0110-giac-2.js |
| pasteText | 7053 | 6 | — | 0110-giac-2.js |
| clipApi | 7062 | 1 | — | 0110-giac-2.js |
| clipShow | 7065 | 4 | — | 0110-giac-2.js |
| clipLook | 7069 | 8 | — | 0110-giac-2.js |
| clipPaste | 7077 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7090 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7157 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7166 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7195 | 27 | — | 0110-giac-2.js |
| parseBlock | 7222 | 17 | — | 0110-giac-2.js |
| formPaste | 7239 | 42 | — | 0110-giac-2.js |
| splitTop | 7283 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7294 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7337 | 9 | — | 0110-giac-2.js |
| hasX | 7352 | 1 | — | 0110-giac-2.js |
| r6 | 7353 | 1 | — | 0110-giac-2.js |
| eqVars | 7354 | 4 | — | 0110-giac-2.js |
| formGraphable | 7358 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7378 | 12 | — | 0110-giac-2.js |
| around | 7390 | 1 | — | 0110-giac-2.js |
| pairText | 7391 | 1 | — | 0110-giac-2.js |
| formGraph | 7392 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7476 | 11 | — | 0120-giac-3.js |
| plotSystem | 7488 | 15 | — | 0120-giac-3.js |
| matrixRows | 7514 | 15 | — | 0120-giac-3.js |
| graphRoute | 7529 | 39 | — | 0120-giac-3.js |
| graphOf | 7568 | 23 | — | 0120-giac-3.js |
| graphLabel | 7592 | 2 | — | 0120-giac-3.js |
| plottable | 7599 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7608 | 1 | — | 0120-giac-3.js |
| beforeClose | 7610 | 4 | — | 0120-giac-3.js |
| selectBox | 7616 | 17 | — | 0120-giac-3.js |
| firstPart | 7635 | 1 | — | 0120-giac-3.js |
| referenceParts | 7649 | 1 | — | 0120-giac-3.js |
| referenceText | 7650 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7651 | 1 | — | 0120-giac-3.js |
| lineRefs | 7653 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7654 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7681 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7702 | 22 | — | 0120-giac-3.js |
| putAns | 7728 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7739 | 1 | — | 0120-giac-3.js |
| isOwnName | 7750 | 1 | — | 0120-giac-3.js |
| ansApart | 7751 | 1 | — | 0120-giac-3.js |
| ansFixed | 7752 | 12 | — | 0120-giac-3.js |
| ansNot | 7764 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7778 | 1 | — | 0120-giac-3.js |
| hasConstant | 7811 | 4 | — | 0120-giac-3.js |
| rowValue | 7816 | 9 | — | 0120-giac-3.js |
| insertText | 7828 | 1 | — | 0120-giac-3.js |
| wrapValue | 7829 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7832 | 7 | — | 0120-giac-3.js |
| roundHowText | 7840 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7846 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7852 | 1 | — | 0120-giac-3.js |
| sureZeros | 7857 | 5 | — | 0120-giac-3.js |
| farFrom | 7863 | 8 | — | 0120-giac-3.js |
| halfUlp | 7872 | 1 | — | 0120-giac-3.js |
| keptValue | 7880 | 8 | — | 0120-giac-3.js |
| applyUnc | 7890 | 1 | — | 0120-giac-3.js |
| settlePM | 7895 | 1 | — | 0120-giac-3.js |
| settleUnc | 7900 | 23 | — | 0120-giac-3.js |
| pmRight | 7940 | 1 | — | 0120-giac-3.js |
| lossKind | 7941 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7956 | 1 | — | 0120-giac-3.js |
| lossFound | 7960 | 18 | — | 0120-giac-3.js |
| settleLoss | 7980 | 35 | — | 0120-giac-3.js |
| lossPreview | 8017 | 6 | — | 0120-giac-3.js |
| decParts | 8025 | 1 | — | 0120-giac-3.js |
| sigDigits | 8027 | 1 | — | 0120-giac-3.js |
| roundSig | 8029 | 1 | — | 0120-giac-3.js |
| decAgree | 8031 | 1 | — | 0120-giac-3.js |
| curPrecision | 8033 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8037 | 1 | — | 0120-giac-3.js |
| ansBack | 8053 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8071 | 1 | — | 0120-giac-3.js |
| bigGet | 8077 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8080 | 1 | — | 0120-giac-3.js |
| bigTried | 8081 | 1 | — | 0120-giac-3.js |
| hpGet | 8082 | 1 | — | 0120-giac-3.js |
| selUnc | 8086 | 5 | — | 0120-giac-3.js |
| lineUsable | 8092 | 1 | — | 0120-giac-3.js |
| refApprox | 8094 | 7 | — | 0120-giac-3.js |
| refineRefs | 8105 | 36 | — | 0120-giac-3.js |
| askExact | 8147 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8155 | 10 | — | 0120-giac-3.js |
| knowSure | 8167 | 26 | — | 0120-giac-3.js |
| sureRefs | 8194 | 6 | — | 0120-giac-3.js |
| lineAgain | 8205 | 1 | — | 0120-giac-3.js |
| ungrouped | 8206 | 1 | — | 0120-giac-3.js |
| bigExact | 8207 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8248 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8260 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8266 | 4 | — | 0120-giac-3.js |
| insertResult | 8271 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8309 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8318 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8320 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8326 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8327 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8335 | 1 | — | 0120-giac-3.js |
| renderHistory | 8343 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8382 | 4 | — | 0120-giac-3.js |
| drawOlder | 8386 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8401 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8405 | 12 | — | 0120-giac-3.js |
| historyItem | 8418 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8481 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8507 | 16 | — | 0120-giac-3.js |
| oneItems | 8529 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8530 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8531 | 11 | — | 0120-giac-3.js |
| oneLines | 8542 | 14 | — | 0120-giac-3.js |
| edgeFade | 8558 | 6 | — | 0120-giac-3.js |
| fadeSel | 8568 | 1 | — | 0120-giac-3.js |
| fadesIn | 8569 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8582 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8594 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8625 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8677 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8678 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8686 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8721 | 1 | — | 0120-giac-3.js |
| historyMenu | 8722 | 93 | — | 0120-giac-3.js |
| functionOfX | 8818 | 8 | — | 0120-giac-3.js |
| outerParens | 8827 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8846 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8905 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8915 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8925 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8938 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8942 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8954 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8956 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8969 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8972 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8992 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8998 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8999 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9006 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9036 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9037 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9041 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9059 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9177 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9224 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9415 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9477 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9512 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9533 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10647 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10661 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10664 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10670 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10671 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10688 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10692 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10693 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10705 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10715 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10777 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10817 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10947 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10989 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10996 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10997 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11009 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11010 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11011 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11012 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11018 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11044 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11054 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11069 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11135 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11177 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11186 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11195 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11204 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11214 | 14 | — | 0150-a-line-of-the.js |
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
| openCatalog | 12588 | 73 | — | 0170-catalogs.js |
| localName | 12666 | 6 | — | 0170-catalogs.js |
| catalogRow | 12672 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12713 | 11 | — | 0170-catalogs.js |
| useItem | 12724 | 5 | — | 0170-catalogs.js |
| unitText | 12766 | 5 | — | 0170-catalogs.js |
| loadSugData | 12771 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12778 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12806 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12822 | 15 | — | 0170-catalogs.js |
| unitsIn | 12839 | 14 | — | 0170-catalogs.js |
| unitNote | 12853 | 1 | — | 0170-catalogs.js |
| conversionChips | 12888 | 13 | — | 0170-catalogs.js |
| nameChips | 12903 | 40 | — | 0170-catalogs.js |
| unitCategory | 12944 | 4 | — | 0170-catalogs.js |
| showSuggest | 12948 | 11 | — | 0170-catalogs.js |
| applySuggest | 12960 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12981 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13023 | 62 | — | 0170-catalogs.js |
| argContext | 13091 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13110 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13146 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13174 | 1 | — | 0180-plot.js |
| topParts | 13176 | 12 | — | 0180-plot.js |
| topEquals | 13189 | 9 | — | 0180-plot.js |
| polarText | 13199 | 1 | — | 0180-plot.js |
| lineItems | 13201 | 28 | — | 0180-plot.js |
| equal2dKey | 13233 | 1 | — | 0180-plot.js |
| equal2dFor | 13234 | 9 | — | 0180-plot.js |
| plotItems | 13243 | 7 | — | 0180-plot.js |
| itemDefines | 13253 | 1 | — | 0180-plot.js |
| boxKind | 13268 | 1 | — | 0180-plot.js |
| tRange | 13270 | 1 | — | 0180-plot.js |
| sampleCurve | 13272 | 27 | — | 0180-plot.js |
| marchCells | 13301 | 48 | — | 0180-plot.js |
| gridAxis | 13349 | 1 | — | 0180-plot.js |
| computeImplicit | 13351 | 50 | — | 0180-plot.js |
| implicitWindow | 13402 | 8 | — | 0180-plot.js |
| shownExpr | 13413 | 1 | — | 0180-plot.js |
| setItems | 13414 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13454 | 1 | — | 0190-sliders.js |
| sliderLetters | 13456 | 10 | — | 0190-sliders.js |
| withSliders | 13467 | 4 | — | 0190-sliders.js |
| sliderOf | 13474 | 9 | — | 0190-sliders.js |
| sliderSet | 13483 | 5 | — | 0190-sliders.js |
| sliderValues | 13488 | 5 | — | 0190-sliders.js |
| sliderShown | 13493 | 1 | — | 0190-sliders.js |
| sliderBox | 13496 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13624 | 22 | — | 0190-sliders.js |
| sliderGif | 13648 | 39 | — | 0190-sliders.js |
| frameWithBand | 13688 | 12 | — | 0190-sliders.js |
| closedCurve | 13702 | 6 | — | 0190-sliders.js |
| selfCrossings | 13714 | 35 | — | 0190-sliders.js |
| crossesItself | 13749 | 38 | — | 0190-sliders.js |
| overlapShare | 13790 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13826 | 1 | — | 0190-sliders.js |
| curveValue | 13827 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13843 | 23 | — | 0190-sliders.js |
| computeCurves | 13866 | 12 | — | 0190-sliders.js |
| curvesBox | 13879 | 8 | — | 0190-sliders.js |
| drawCurves | 13887 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13907 | 10 | — | 0190-sliders.js |
| openPlot | 13917 | 211 | — | 0190-sliders.js |
| openPlotWith | 14136 | 30 | — | 0190-sliders.js |
| askEngine | 14171 | 4 | — | 0190-sliders.js |
| askNumber | 14180 | 4 | — | 0190-sliders.js |
| askText | 14186 | 1 | — | 0190-sliders.js |
| withoutC | 14190 | 8 | — | 0190-sliders.js |
| applyPending | 14199 | 45 | — | 0190-sliders.js |
| compute | 14244 | 98 | — | 0190-sliders.js |
| autoView | 14342 | 50 | — | 0190-sliders.js |
| ctlRoom | 14393 | 4 | — | 0190-sliders.js |
| withoutRoom | 14398 | 5 | — | 0190-sliders.js |
| gifRoom | 14404 | 5 | — | 0190-sliders.js |
| niceStep | 14409 | 6 | — | 0190-sliders.js |
| fmt | 14416 | 7 | — | 0190-sliders.js |
| gridValues | 14425 | 8 | — | 0190-sliders.js |
| viewOk | 14434 | 4 | — | 0190-sliders.js |
| draw | 14438 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14549 | 27 | — | 0190-sliders.js |
| shortValue | 14578 | 10 | — | 0190-sliders.js |
| zoom | 14588 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14619 | 134 | — | 0190-sliders.js |
| showPoint | 14753 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14779 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14827 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14828 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14833 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14849 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14853 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14854 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14869 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14898 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14908 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14929 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14985 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14992 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15003 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15014 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15024 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15050 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15066 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15087 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15094 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15101 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15120 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15140 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15153 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15182 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15187 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15210 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15230 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15253 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15259 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15266 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15285 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15316 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15328 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15341 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15343 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15348 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15354 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15355 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15357 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15358 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15365 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15376 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15404 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15472 | 62 | — | 0230-area.js |
| syncAreaBox | 15535 | 8 | — | 0230-area.js |
| setAreaOpen | 15545 | 11 | — | 0230-area.js |
| revToggled | 15558 | 11 | — | 0230-area.js |
| revFailed | 15577 | 6 | — | 0230-area.js |
| revLit | 15583 | 1 | — | 0230-area.js |
| revTo3d | 15584 | 25 | — | 0230-area.js |
| revHint | 15611 | 13 | — | 0230-area.js |
| revReady | 15626 | 7 | — | 0230-area.js |
| buildShapes | 15637 | 27 | — | 0230-area.js |
| buildShapes2d | 15664 | 1 | — | 0230-area.js |
| drawShape2d | 15667 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15679 | 23 | — | 0230-area.js |
| areaG | 15702 | 1 | — | 0230-area.js |
| areaTyped | 15706 | 1 | — | 0230-area.js |
| areaPairChanged | 15707 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15779 | 16 | — | 0230-area.js |
| findCrossings | 15799 | 35 | — | 0230-area.js |
| crossingsOver | 15837 | 12 | — | 0230-area.js |
| niceNumber | 15851 | 14 | — | 0230-area.js |
| short | 15865 | 1 | — | 0230-area.js |
| splitRoots | 15867 | 8 | — | 0230-area.js |
| computeArea | 15878 | 11 | — | 0230-area.js |
| areaNotDrawn | 15890 | 10 | — | 0230-area.js |
| areaKey | 15901 | 4 | — | 0230-area.js |
| showAreaMode | 15905 | 7 | — | 0230-area.js |
| setAreaMode | 15912 | 11 | — | 0230-area.js |
| revealArea | 15924 | 9 | — | 0230-area.js |
| computeAreaOnly | 15934 | 75 | — | 0230-area.js |
| seriesY | 16011 | 11 | — | 0230-area.js |
| drawArea | 16022 | 88 | — | 0230-area.js |
| fmtK | 16111 | 5 | — | 0230-area.js |
| revState | 16117 | 4 | — | 0230-area.js |
| revUndoable | 16121 | 12 | — | 0230-area.js |
| revRestore | 16133 | 7 | — | 0230-area.js |
| revOpen | 16141 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16160 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16161 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16163 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16168 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16180 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16183 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16198 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16232 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16239 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16247 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16268 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16278 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16282 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16337 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16339 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16477 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16504 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16587 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16733 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16765 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16778 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16794 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16795 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16797 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16809 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16822 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16829 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16833 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16844 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17050 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17067 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17232 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17250 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17253 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17277 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17297 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17304 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17329 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17342 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17408 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17521 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17556 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17569 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17599 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17621 | 1 | — | 0260-volume.js |
| shapeTo3d | 17623 | 7 | — | 0260-volume.js |
| buildVolume3d | 17630 | 143 | — | 0260-volume.js |
| volumeAuto | 17775 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17787 | 6 | — | 0260-volume.js |
| drawSphere | 17795 | 26 | — | 0260-volume.js |
| clearVolume | 17822 | 8 | — | 0260-volume.js |
| setVolumeShade | 17832 | 15 | — | 0260-volume.js |
| solidNow | 17855 | 7 | — | 0260-volume.js |
| showSolidValues | 17862 | 17 | — | 0260-volume.js |
| solidRefresh | 17880 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17885 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17892 | 30 | — | 0260-volume.js |
| volumeSetup | 17923 | 10 | — | 0260-volume.js |
| realRegion | 17943 | 10 | — | 0260-volume.js |
| findRealRegion | 17953 | 58 | — | 0260-volume.js |
| signChanges | 18012 | 9 | — | 0260-volume.js |
| polar | 18021 | 1 | — | 0260-volume.js |
| regionExpr | 18024 | 6 | — | 0260-volume.js |
| regionNumeric | 18032 | 10 | — | 0260-volume.js |
| regionDigits | 18043 | 1 | — | 0260-volume.js |
| regionExact | 18049 | 1 | — | 0260-volume.js |
| regionIntegral | 18052 | 9 | — | 0260-volume.js |
| aboutValue | 18062 | 1 | — | 0260-volume.js |
| computeVolume | 18065 | 32 | — | 0260-volume.js |
| encOffer | 18100 | 9 | — | 0260-volume.js |
| computeSurface | 18111 | 64 | — | 0260-volume.js |
| encD | 18198 | 1 | — | 0260-volume.js |
| encGrid | 18200 | 5 | — | 0260-volume.js |
| encParts | 18206 | 22 | — | 0260-volume.js |
| encEdge | 18230 | 14 | — | 0260-volume.js |
| nearSimples | 18245 | 12 | — | 0260-volume.js |
| nearSimple | 18257 | 1 | — | 0260-volume.js |
| shiftSq | 18259 | 1 | — | 0260-volume.js |
| encValues | 18261 | 1 | — | 0260-volume.js |
| encRound | 18263 | 39 | — | 0260-volume.js |
| encRect | 18304 | 33 | — | 0260-volume.js |
| encSum | 18339 | 28 | — | 0260-volume.js |
| encNumeric | 18369 | 6 | — | 0260-volume.js |
| encText | 18376 | 12 | — | 0260-volume.js |
| encExpr | 18390 | 13 | — | 0260-volume.js |
| encIntegral | 18405 | 20 | — | 0260-volume.js |
| encRegion | 18428 | 34 | — | 0260-volume.js |
| computeEnclosed | 18463 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18553 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18554 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18567 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18579 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18600 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18602 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18702 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18775 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18792 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18792 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18794 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18801 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18816 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18824 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18830 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18864 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18874 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18886 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18970 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18976 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18985 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19064 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19066 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19075 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19100 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19131 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19197 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19217 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19230 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19241 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19242 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19248 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19306 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19307 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19307 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19308 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19309 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19310 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19311 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19348 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19362 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19363 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19369 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19393 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19402 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19437 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19444 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19447 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19454 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19472 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19476 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19502 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19509 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19514 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19515 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19702 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19715 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19765 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19773 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19789 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19823 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19841 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19842 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19849 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19855 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19867 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19872 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19887 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19906 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19927 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19977 | 10 | — | 0290-3d-plot-1.js |
| labText | 19988 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19991 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19992 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20003 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20018 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20023 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20042 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20057 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20086 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20088 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20090 | 1 | — | 0290-3d-plot-1.js |
| digits | 20092 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20102 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20106 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20113 | 29 | — | 0290-3d-plot-1.js |
| digText | 20143 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20152 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20154 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20156 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20160 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20172 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20252 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20261 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20277 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20284 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20457 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20484 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20513 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20534 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20546 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20559 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20572 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20630 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20633 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20662 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20740 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20771 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20812 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20857 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20864 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20870 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20879 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20884 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20890 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20891 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20892 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20896 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20897 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20898 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20906 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20958 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20982 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21039 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21069 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21102 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21126 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21133 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21192 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21199 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21410 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21429 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21472 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21475 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21476 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21478 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21482 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21488 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21603 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21652 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21672 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21807 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21820 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21877 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21998 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22163 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22206 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22407 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22428 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22430 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22441 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22460 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22491 | 1 | — | 0310-3d-plot-3.js |
| pp | 22493 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22496 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22503 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22513 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22520 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22558 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22598 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22606 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22613 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22643 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22645 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22652 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22669 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22683 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22758 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22873 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22943 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22972 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23025 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23050 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23109 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23121 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23373 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23377 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24164 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24177 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24198 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24229 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24449 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24450 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24452 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24461 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24462 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24464 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24467 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24468 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24474 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24485 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24486 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24499 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24532 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24546 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24566 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24589 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24613 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24634 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24649 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24669 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24695 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24705 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24729 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24742 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24768 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25305 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25311 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25313 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25332 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25390 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25394 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25400 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25408 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25420 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25626 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25629 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25632 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25633 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25634 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25660 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25667 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25679 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25688 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25708 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25731 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25737 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25741 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25760 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25798 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25842 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25876 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25878 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25879 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25885 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25887 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25899 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25912 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25924 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25935 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25954 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25967 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25989 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25996 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26008 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26013 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26058 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26086 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26101 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26138 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26206 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26426 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26451 | 14 | — | 0380-user-definitions.js |
| noteNames | 26466 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26485 | 8 | — | 0380-user-definitions.js |
| noArgument | 26494 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26495 | 27 | — | 0380-user-definitions.js |
| renameDef | 26526 | 9 | — | 0380-user-definitions.js |
| defsNow | 26536 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26542 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26558 | 1 | — | 0380-user-definitions.js |
| openDefs | 26559 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26705 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26713 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26732 | 9 | — | 0390-exchange-rates.js |
| openRates | 26741 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26775 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26785 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26786 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26795 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26806 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26816 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26860 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26881 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26893 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26906 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26919 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26920 | 28 | — | 0400-history-search-selection.js |
| selKey | 26953 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26954 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26978 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27003 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27011 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27040 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27048 | 12 | — | 0400-history-search-selection.js |
| selMore | 27060 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27133 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27138 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27150 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27151 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27167 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27176 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27202 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27228 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27242 | 7 | — | 0410-memory-keys.js |
| showMemory | 27249 | 10 | — | 0410-memory-keys.js |
| memOp | 27265 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27283 | 3 | — | 0410-memory-keys.js |
| memAdd | 27288 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27357 | 9 | — | 0420-what-is-new.js |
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
| buildConverter | 32056 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32477 | 1 | — | 0480-tools-1.js |
| toolMatches | 32478 | 6 | — | 0480-tools-1.js |
| toolTexts | 32489 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32502 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32511 | 4 | — | 0480-tools-1.js |
| toolMoment | 32520 | 1 | — | 0480-tools-1.js |
| toolCopy | 32521 | 1 | — | 0480-tools-1.js |
| toolKeep | 32522 | 1 | — | 0480-tools-1.js |
| toolMemo | 32524 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32525 | 1 | — | 0480-tools-1.js |
| itApi | 32526 | 8 | — | 0480-tools-1.js |
| loadCAD | 32535 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32541 | 4 | — | 0480-tools-1.js |
| cadApi | 32545 | 12 | — | 0480-tools-1.js |
| openCAD | 32557 | 4 | — | 0480-tools-1.js |
| pickCad | 32563 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32588 | 8 | — | 0480-tools-1.js |
| cadArrived | 32596 | 26 | — | 0480-tools-1.js |
| loadAR | 32623 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32626 | 4 | — | 0480-tools-1.js |
| arApi | 32632 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32639 | 3 | — | 0480-tools-1.js |
| loadTech | 32645 | 4 | — | 0480-tools-1.js |
| jsonOf | 32649 | 1 | — | 0480-tools-1.js |
| techApi | 32650 | 23 | — | 0480-tools-1.js |
| openTech | 32673 | 3 | — | 0480-tools-1.js |
| openToolLine | 32677 | 1 | — | 0480-tools-1.js |
| itKindOf | 32682 | 15 | — | 0480-tools-1.js |
| itWork | 32697 | 4 | — | 0480-tools-1.js |
| itPreview | 32702 | 8 | — | 0480-tools-1.js |
| itCommit | 32711 | 11 | — | 0480-tools-1.js |
| updateItBand | 32725 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32741 | 3 | — | 0480-tools-1.js |
| useTool | 32744 | 11 | — | 0480-tools-1.js |
| toolRow | 32755 | 5 | — | 0480-tools-1.js |
| openTools | 32760 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32826 | 2 | — | 0480-tools-1.js |
| PV | 32829 | 23 | — | 0480-tools-1.js |
| PHYS | 32854 | 144 | — | 0480-tools-1.js |
| sigDigits | 32999 | 8 | — | 0480-tools-1.js |
| sigRound | 33009 | 13 | — | 0480-tools-1.js |
| unitShow | 33023 | 1 | — | 0480-tools-1.js |
| supNum | 33024 | 1 | — | 0480-tools-1.js |
| unitDim | 33027 | 8 | — | 0480-tools-1.js |
| closedExpr | 33038 | 1 | — | 0480-tools-1.js |
| physValue | 33039 | 15 | — | 0480-tools-1.js |
| physParse | 33055 | 6 | — | 0480-tools-1.js |
| physSolve | 33062 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33103 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33298 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33299 | 1 | — | 0480-tools-1.js |
| prRng | 33302 | 5 | — | 0480-tools-1.js |
| prGcd | 33307 | 1 | — | 0480-tools-1.js |
| prQ | 33308 | 1 | — | 0480-tools-1.js |
| prQtext | 33309 | 1 | — | 0480-tools-1.js |
| prPoly | 33312 | 9 | — | 0480-tools-1.js |
| prMake | 33322 | 75 | — | 0480-tools-1.js |
| prSteps | 33398 | 1 | — | 0480-tools-1.js |
| prAsk | 33399 | 6 | — | 0480-tools-1.js |
| prAnswer | 33406 | 8 | — | 0480-tools-1.js |
| prParts | 33415 | 7 | — | 0480-tools-1.js |
| prJudge | 33423 | 23 | — | 0480-tools-1.js |
| prHint | 33447 | 11 | — | 0480-tools-1.js |
| prRedo | 33458 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33459 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33460 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33464 | 2 | — | 0480-tools-1.js |
| prIsIT | 33466 | 1 | — | 0480-tools-1.js |
| prSub | 33467 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33468 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33469 | 76 | — | 0480-tools-1.js |
| prAskIT | 33545 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33571 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33583 | 18 | — | 0480-tools-1.js |
| prHintIT | 33602 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33630 | 32 | — | 0480-tools-1.js |
| itGoName | 33778 | 6 | — | 0490-tools-2.js |
| itGo | 33784 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33789 | 23 | — | 0490-tools-2.js |
| openITIndex | 33812 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33826 | 13 | — | 0490-tools-2.js |
| prPrint | 33839 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33849 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33959 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34043 | 1 | — | 0490-tools-2.js |
| cardOf | 34052 | 1 | — | 0490-tools-2.js |
| levelName | 34053 | 1 | — | 0490-tools-2.js |
| openLearn | 34054 | 30 | — | 0490-tools-2.js |
| cardGraph | 34085 | 37 | — | 0490-tools-2.js |
| cardExample | 34126 | 18 | — | 0490-tools-2.js |
| cardSection | 34144 | 1 | — | 0490-tools-2.js |
| symLearned | 34161 | 1 | — | 0490-tools-2.js |
| symDictInto | 34162 | 26 | — | 0490-tools-2.js |
| symExample | 34192 | 7 | — | 0490-tools-2.js |
| symSlider | 34200 | 28 | — | 0490-tools-2.js |
| openSymCard | 34229 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34256 | 33 | — | 0490-tools-2.js |
| openCard | 34290 | 34 | — | 0490-tools-2.js |
| autoArgs | 34325 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34335 | 27 | — | 0490-tools-2.js |
| keyWhere | 34366 | 8 | — | 0490-tools-2.js |
| howShown | 34374 | 1 | — | 0490-tools-2.js |
| howGo | 34375 | 1 | — | 0490-tools-2.js |
| howRow | 34376 | 9 | — | 0490-tools-2.js |
| cardForLine | 34386 | 24 | — | 0490-tools-2.js |
| cardKeys | 34411 | 1 | — | 0490-tools-2.js |
| cardHow | 34416 | 7 | — | 0490-tools-2.js |
| lsE | 34424 | 1 | — | 0490-tools-2.js |
| lsS | 34425 | 1 | — | 0490-tools-2.js |
| ownText | 34427 | 1 | — | 0490-tools-2.js |
| lessonFill | 34438 | 10 | — | 0490-tools-2.js |
| prHow | 34450 | 1 | — | 0490-tools-2.js |
| unitSheet | 34453 | 10 | — | 0490-tools-2.js |
| newestLine | 34466 | 1 | — | 0490-tools-2.js |
| openToolId | 34467 | 1 | — | 0490-tools-2.js |
| open3dTry | 34468 | 7 | — | 0490-tools-2.js |
| needLine | 34475 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34476 | 36 | — | 0490-tools-2.js |
| openAppCard | 34512 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34531 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34536 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34544 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34556 | 8 | — | 0500-lists.js |
| openLists | 34564 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34574 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34641 | 2 | — | 0510-result-actions.js |
| copyActs | 34643 | 1 | — | 0510-result-actions.js |
| valueSheet | 34644 | 6 | — | 0510-result-actions.js |
| resultSheet | 34658 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34671 | 7 | — | 0510-result-actions.js |
| keepResult | 34685 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34859 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35067 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35109 | 1 | — | 0520-settings.js |
| updateChips | 35110 | 12 | — | 0520-settings.js |
| fitBar | 35130 | 6 | — | 0520-settings.js |
| fitEntry | 35150 | 15 | — | 0520-settings.js |
| fieldInSight | 35166 | 6 | — | 0520-settings.js |
| newScreen | 35176 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35186 | 10 | — | 0520-settings.js |
| precisionOther | 35197 | 6 | — | 0520-settings.js |
| cycle | 35203 | 7 | — | 0520-settings.js |
| quickNow | 35214 | 1 | — | 0520-settings.js |
| quickSheet | 35215 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35237 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35259 | 5 | — | 0530-about.js |
| shareApp | 35265 | 6 | — | 0530-about.js |
| sendFeedback | 35273 | 9 | — | 0530-about.js |
| openAbout | 35282 | 51 | — | 0530-about.js |
| loadLicenses | 35334 | 10 | — | 0530-about.js |
| openLicenses | 35344 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35374 | 1 | — | 0540-pro.js |
| proPrompt | 35380 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35417 | 5 | — | 0540-pro.js |
| openTerms | 35425 | 1 | — | 0540-pro.js |
| cautionLine | 35431 | 4 | — | 0540-pro.js |
| joinSentences | 35436 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35441 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35453 | 1 | — | 0540-pro.js |
| PRO_LINE | 35455 | 24 | — | 0540-pro.js |
| PRO_INFO | 35480 | 32 | — | 0540-pro.js |
| proFeatures | 35516 | 7 | — | 0540-pro.js |
| proIco | 35546 | 6 | — | 0540-pro.js |
| freeFeatures | 35553 | 6 | — | 0540-pro.js |
| openPro | 35559 | 7 | — | 0540-pro.js |
| proStrip | 35570 | 18 | — | 0540-pro.js |
| fillPro | 35588 | 78 | — | 0540-pro.js |
| buyPro | 35666 | 4 | — | 0540-pro.js |
| restorePro | 35670 | 5 | — | 0540-pro.js |
| proChanged | 35676 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35692 | 30 | — | 0550-export.js |
| plainNumber | 35727 | 4 | — | 0550-export.js |
| clearHistImport | 35739 | 4 | histImport | 0550-export.js |
| importHistory | 35743 | 6 | histImport | 0550-export.js |
| csvContext | 35764 | 6 | — | 0550-export.js |
| readContext | 35770 | 13 | — | 0550-export.js |
| mapSnapshot | 35783 | 1 | — | 0550-export.js |
| fitFormOk | 35788 | 1 | — | 0550-export.js |
| histArith | 35789 | 1 | — | 0550-export.js |
| histValueOk | 35790 | 1 | — | 0550-export.js |
| saysExact | 35793 | 1 | — | 0550-export.js |
| keptValueOk | 35794 | 1 | — | 0550-export.js |
| histDec | 35802 | 1 | — | 0550-export.js |
| histKindCell | 35810 | 1 | — | 0550-export.js |
| histValueCell | 35818 | 1 | — | 0550-export.js |
| histSolFits | 35821 | 9 | — | 0550-export.js |
| histValueFits | 35833 | 21 | — | 0550-export.js |
| histToolFromFile | 35858 | 15 | — | 0550-export.js |
| exprForm | 35877 | 1 | — | 0550-export.js |
| histKeyExpr | 35878 | 1 | — | 0550-export.js |
| histFromComma | 35880 | 7 | — | 0550-export.js |
| histFromFile | 35891 | 6 | — | 0550-export.js |
| histExprFromFile | 35900 | 4 | — | 0550-export.js |
| histMinute | 35906 | 1 | — | 0550-export.js |
| histFileSame | 35919 | 23 | — | 0550-export.js |
| histAnswerKey | 35945 | 6 | — | 0550-export.js |
| histSameLine | 35954 | 2 | — | 0550-export.js |
| renumberRead | 35960 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35975 | 6 | — | 0550-export.js |
| parseHistoryFile | 35982 | 94 | — | 0550-export.js |
| histCsvKey | 36101 | 1 | — | 0550-export.js |
| readHistoryFile | 36110 | 85 | histPinned | 0550-export.js |
| historyFileText | 36199 | 1 | — | 0550-export.js |
| exportHistory | 36202 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36233 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36238 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36246 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36256 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36262 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36271 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36289 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36319 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36342 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36349 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36385 | 7 | — | 0570-back-pause.js |
| resetKeys | 36396 | 5 | — | 0570-back-pause.js |
| resetSheet | 36401 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36426 | 12 | — | 0570-back-pause.js |
| undoReady | 36440 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36444 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36446 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36449 | 7 | — | 0570-back-pause.js |
| resetAll | 36456 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36486 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36495 | 23 | — | 0570-back-pause.js |
| defsOf | 36518 | 1 | — | 0570-back-pause.js |
| namesGone | 36520 | 10 | — | 0570-back-pause.js |
| putBackLater | 36533 | 7 | — | 0570-back-pause.js |
| lostSheet | 36542 | 10 | — | 0570-back-pause.js |
| resetUndo | 36552 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36613 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36622 | 4 | — | 0570-back-pause.js |
| plainObj | 36626 | 1 | — | 0570-back-pause.js |
| keptInner | 36628 | 1 | — | 0570-back-pause.js |
| nameOk | 36630 | 1 | — | 0570-back-pause.js |
| textOk | 36631 | 1 | — | 0570-back-pause.js |
| defVarOk | 36632 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36633 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36636 | 2 | — | 0570-back-pause.js |
| backupValue | 36639 | 57 | — | 0570-back-pause.js |
| backupCheck | 36699 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36748 | 4 | — | 0570-back-pause.js |
| utf8Size | 36773 | 10 | — | 0570-back-pause.js |
| megabytes | 36783 | 1 | — | 0570-back-pause.js |
| groupedInt | 36784 | 1 | — | 0570-back-pause.js |
| backupOver | 36786 | 35 | — | 0570-back-pause.js |
| backupData | 36822 | 24 | — | 0570-back-pause.js |
| backupExport | 36846 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36883 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36897 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36915 | 13 | — | 0570-back-pause.js |
| backupArrived | 36929 | 7 | — | 0570-back-pause.js |
| backupSheet | 36937 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36967 | 1 | — | 0570-back-pause.js |
| defineEach | 36969 | 13 | — | 0570-back-pause.js |
| backupApply | 36982 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37033 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37034 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37067 | 3 | — | 0580-boot.js |
| activeSkin | 37070 | 1 | — | 0580-boot.js |
| skinFace | 37072 | 6 | — | 0580-boot.js |
| openSettingAt | 37079 | 8 | — | 0580-boot.js |
| openThemes | 37088 | 5 | — | 0580-boot.js |
| closeSkinTip | 37098 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37099 | 21 | skinTip | 0580-boot.js |
| tellBars | 37123 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37133 | 7 | — | 0580-boot.js |
| addKeyHint | 37141 | 4 | — | 0580-boot.js |
| syncKeyHints | 37145 | 6 | — | 0580-boot.js |
| fitKeyHints | 37153 | 13 | — | 0580-boot.js |
| applyTheme | 37167 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37198 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37222 | 19 | — | 0580-boot.js |
| chooseLanguage | 37244 | 5 | — | 0580-boot.js |
| langAutoLabel | 37250 | 5 | — | 0580-boot.js |
| langAutoNote | 37255 | 1 | — | 0580-boot.js |
| setLanguage | 37256 | 25 | — | 0580-boot.js |
| boot | 37305 | 29 | — | 0580-boot.js |
| startupMark | 37339 | 8 | — | 0580-boot.js |
| startEngine | 37347 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
