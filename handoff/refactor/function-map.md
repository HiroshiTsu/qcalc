# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,407、ページの関数の一番上の関数 1,671、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23379 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31308 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30339 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24771 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5358 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23123 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26209 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32064 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28207 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13919 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34872 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16846 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25423 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22208 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9226 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33116 | 187 | tools | 0480-tools-1.js |
| build3d | 19517 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21201 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20286 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17069 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22000 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11623 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29939 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26562 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32865 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16589 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17632 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4831 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16341 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14621 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11791 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28441 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10965 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26734 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8343 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26862 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30212 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12742 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37035 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5322 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5322 | 3 | 2 | commit, commitWork |
| skinTip | 37100 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5322 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12176 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12742 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35739 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27645 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35252 | 3 | 1 | startEngine |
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
| refreshDefined | 5845 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5873 | 16 | — | 0100-giac-1.js |
| definitionMade | 5889 | 25 | — | 0100-giac-1.js |
| setInput | 5914 | 12 | — | 0100-giac-1.js |
| hasAns | 5932 | 1 | — | 0110-giac-2.js |
| ansResolved | 5933 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5954 | 7 | — | 0110-giac-2.js |
| announce | 5986 | 7 | — | 0110-giac-2.js |
| formBoxes | 6019 | 1 | — | 0110-giac-2.js |
| cfRow | 6021 | 1 | — | 0110-giac-2.js |
| cfCol | 6022 | 1 | — | 0110-giac-2.js |
| cfOp | 6023 | 1 | — | 0110-giac-2.js |
| cfBig | 6024 | 1 | — | 0110-giac-2.js |
| cfT | 6025 | 1 | — | 0110-giac-2.js |
| cfLbl | 6026 | 1 | — | 0110-giac-2.js |
| textWidth | 6126 | 1 | — | 0110-giac-2.js |
| cfTeX | 6128 | 1 | — | 0110-giac-2.js |
| renderTeX | 6129 | 4 | — | 0110-giac-2.js |
| scanBox | 6137 | 11 | — | 0110-giac-2.js |
| boxText | 6149 | 5 | — | 0110-giac-2.js |
| asUnknown | 6157 | 5 | — | 0110-giac-2.js |
| formUnknown | 6165 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6167 | 9 | — | 0110-giac-2.js |
| formVar | 6177 | 5 | — | 0110-giac-2.js |
| formValue | 6182 | 10 | — | 0110-giac-2.js |
| eqNames | 6193 | 4 | — | 0110-giac-2.js |
| countEq | 6197 | 1 | — | 0110-giac-2.js |
| formProblems | 6199 | 36 | — | 0110-giac-2.js |
| formMissing | 6236 | 9 | — | 0110-giac-2.js |
| openForm | 6246 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6369 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6431 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6455 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6505 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6509 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6544 | 7 | — | 0110-giac-2.js |
| showCellPos | 6551 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6556 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6585 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6595 | 1 | — | 0110-giac-2.js |
| buildEquations | 6596 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6630 | 2 | — | 0110-giac-2.js |
| removeEquation | 6632 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6643 | 6 | — | 0110-giac-2.js |
| eqSide | 6650 | 5 | — | 0110-giac-2.js |
| solveExpr | 6655 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6669 | 4 | — | 0110-giac-2.js |
| closeForm | 6673 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6685 | 4 | — | 0110-giac-2.js |
| focusBox | 6692 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6701 | 11 | — | 0110-giac-2.js |
| formEnter | 6715 | 17 | — | 0110-giac-2.js |
| formChanged | 6732 | 68 | — | 0110-giac-2.js |
| revealResult | 6804 | 14 | — | 0110-giac-2.js |
| formInsert | 6819 | 17 | — | 0110-giac-2.js |
| formCalculate | 6836 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6869 | 8 | — | 0110-giac-2.js |
| formRestore | 6877 | 8 | — | 0110-giac-2.js |
| formRemember | 6886 | 19 | — | 0110-giac-2.js |
| keepDraft | 6908 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6913 | 5 | — | 0110-giac-2.js |
| formStep | 6919 | 14 | — | 0110-giac-2.js |
| formClear | 6933 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6944 | 23 | — | 0110-giac-2.js |
| matrixCells | 6968 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6978 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6991 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7008 | 11 | — | 0110-giac-2.js |
| pasteValue | 7021 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7029 | 10 | — | 0110-giac-2.js |
| pastedValues | 7040 | 12 | — | 0110-giac-2.js |
| pasteText | 7054 | 6 | — | 0110-giac-2.js |
| clipApi | 7063 | 1 | — | 0110-giac-2.js |
| clipShow | 7066 | 4 | — | 0110-giac-2.js |
| clipLook | 7070 | 8 | — | 0110-giac-2.js |
| clipPaste | 7078 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7091 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7158 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7167 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7196 | 27 | — | 0110-giac-2.js |
| parseBlock | 7223 | 17 | — | 0110-giac-2.js |
| formPaste | 7240 | 42 | — | 0110-giac-2.js |
| splitTop | 7284 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7295 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7338 | 9 | — | 0110-giac-2.js |
| hasX | 7353 | 1 | — | 0110-giac-2.js |
| r6 | 7354 | 1 | — | 0110-giac-2.js |
| eqVars | 7355 | 4 | — | 0110-giac-2.js |
| formGraphable | 7359 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7379 | 12 | — | 0110-giac-2.js |
| around | 7391 | 1 | — | 0110-giac-2.js |
| pairText | 7392 | 1 | — | 0110-giac-2.js |
| formGraph | 7393 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7477 | 11 | — | 0120-giac-3.js |
| plotSystem | 7489 | 15 | — | 0120-giac-3.js |
| matrixRows | 7515 | 15 | — | 0120-giac-3.js |
| graphRoute | 7530 | 39 | — | 0120-giac-3.js |
| graphOf | 7569 | 23 | — | 0120-giac-3.js |
| graphLabel | 7593 | 2 | — | 0120-giac-3.js |
| plottable | 7600 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7609 | 1 | — | 0120-giac-3.js |
| beforeClose | 7611 | 4 | — | 0120-giac-3.js |
| selectBox | 7617 | 17 | — | 0120-giac-3.js |
| firstPart | 7636 | 1 | — | 0120-giac-3.js |
| referenceParts | 7650 | 1 | — | 0120-giac-3.js |
| referenceText | 7651 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7652 | 1 | — | 0120-giac-3.js |
| lineRefs | 7654 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7655 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7682 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7703 | 22 | — | 0120-giac-3.js |
| putAns | 7729 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7740 | 1 | — | 0120-giac-3.js |
| isOwnName | 7751 | 1 | — | 0120-giac-3.js |
| ansApart | 7752 | 1 | — | 0120-giac-3.js |
| ansFixed | 7753 | 12 | — | 0120-giac-3.js |
| ansNot | 7765 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7779 | 1 | — | 0120-giac-3.js |
| hasConstant | 7812 | 4 | — | 0120-giac-3.js |
| rowValue | 7817 | 9 | — | 0120-giac-3.js |
| insertText | 7829 | 1 | — | 0120-giac-3.js |
| wrapValue | 7830 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7833 | 7 | — | 0120-giac-3.js |
| roundHowText | 7841 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7847 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7853 | 1 | — | 0120-giac-3.js |
| sureZeros | 7858 | 5 | — | 0120-giac-3.js |
| farFrom | 7864 | 8 | — | 0120-giac-3.js |
| halfUlp | 7873 | 1 | — | 0120-giac-3.js |
| keptValue | 7881 | 8 | — | 0120-giac-3.js |
| applyUnc | 7891 | 1 | — | 0120-giac-3.js |
| settlePM | 7896 | 1 | — | 0120-giac-3.js |
| settleUnc | 7901 | 23 | — | 0120-giac-3.js |
| pmRight | 7941 | 1 | — | 0120-giac-3.js |
| lossKind | 7942 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7957 | 1 | — | 0120-giac-3.js |
| lossFound | 7961 | 18 | — | 0120-giac-3.js |
| settleLoss | 7981 | 35 | — | 0120-giac-3.js |
| lossPreview | 8018 | 6 | — | 0120-giac-3.js |
| decParts | 8026 | 1 | — | 0120-giac-3.js |
| sigDigits | 8028 | 1 | — | 0120-giac-3.js |
| roundSig | 8030 | 1 | — | 0120-giac-3.js |
| decAgree | 8032 | 1 | — | 0120-giac-3.js |
| curPrecision | 8034 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8038 | 1 | — | 0120-giac-3.js |
| ansBack | 8054 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8072 | 1 | — | 0120-giac-3.js |
| bigGet | 8078 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8081 | 1 | — | 0120-giac-3.js |
| bigTried | 8082 | 1 | — | 0120-giac-3.js |
| hpGet | 8083 | 1 | — | 0120-giac-3.js |
| selUnc | 8087 | 5 | — | 0120-giac-3.js |
| lineUsable | 8093 | 1 | — | 0120-giac-3.js |
| refApprox | 8095 | 7 | — | 0120-giac-3.js |
| refineRefs | 8106 | 36 | — | 0120-giac-3.js |
| askExact | 8148 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8156 | 10 | — | 0120-giac-3.js |
| knowSure | 8168 | 26 | — | 0120-giac-3.js |
| sureRefs | 8195 | 6 | — | 0120-giac-3.js |
| lineAgain | 8206 | 1 | — | 0120-giac-3.js |
| ungrouped | 8207 | 1 | — | 0120-giac-3.js |
| bigExact | 8208 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8249 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8261 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8267 | 4 | — | 0120-giac-3.js |
| insertResult | 8272 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8310 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8319 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8321 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8327 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8328 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8336 | 1 | — | 0120-giac-3.js |
| renderHistory | 8344 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8383 | 4 | — | 0120-giac-3.js |
| drawOlder | 8387 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8402 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8406 | 12 | — | 0120-giac-3.js |
| historyItem | 8419 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8482 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8508 | 16 | — | 0120-giac-3.js |
| oneItems | 8531 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8532 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8533 | 11 | — | 0120-giac-3.js |
| oneLines | 8544 | 14 | — | 0120-giac-3.js |
| edgeFade | 8560 | 6 | — | 0120-giac-3.js |
| fadeSel | 8570 | 1 | — | 0120-giac-3.js |
| fadesIn | 8571 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8584 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8596 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8627 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8679 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8680 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8688 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8723 | 1 | — | 0120-giac-3.js |
| historyMenu | 8724 | 93 | — | 0120-giac-3.js |
| functionOfX | 8820 | 8 | — | 0120-giac-3.js |
| outerParens | 8829 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8848 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8907 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8917 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8927 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8940 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8944 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8956 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8958 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8971 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8974 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8994 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9000 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9001 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9008 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9038 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9039 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9043 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9061 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9179 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9226 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9417 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9479 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9514 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9535 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10649 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10663 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10666 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10672 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10673 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10690 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10694 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10695 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10707 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10717 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10779 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10819 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10949 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10991 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10998 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10999 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11011 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11012 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11013 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11014 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11020 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11046 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11057 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11071 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11137 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11179 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11188 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11197 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11206 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11216 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11230 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11246 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11251 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11263 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11264 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11266 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11269 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11275 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11288 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11289 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11291 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11298 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11316 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11327 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11332 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11346 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11362 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11369 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11377 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11378 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11427 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11429 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11473 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11491 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11499 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11520 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11521 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11534 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11550 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11584 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11598 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11605 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11606 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11618 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11623 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11783 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11793 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11811 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11820 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11841 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11847 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11868 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11874 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11884 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11899 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11931 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11936 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11975 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12005 | 4 | — | 0150-a-line-of-the.js |
| layers | 12009 | 17 | — | 0150-a-line-of-the.js |
| panel | 12028 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12073 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12148 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12156 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12177 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12182 | 14 | — | 0160-examples.js |
| runStarter | 12196 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12206 | 1 | — | 0160-examples.js |
| useExample | 12348 | 5 | — | 0160-examples.js |
| openExamples | 12353 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12387 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12427 | 7 | — | 0170-catalogs.js |
| catName | 12471 | 1 | — | 0170-catalogs.js |
| openCatalog | 12590 | 73 | — | 0170-catalogs.js |
| localName | 12668 | 6 | — | 0170-catalogs.js |
| catalogRow | 12674 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12715 | 11 | — | 0170-catalogs.js |
| useItem | 12726 | 5 | — | 0170-catalogs.js |
| unitText | 12768 | 5 | — | 0170-catalogs.js |
| loadSugData | 12773 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12780 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12808 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12824 | 15 | — | 0170-catalogs.js |
| unitsIn | 12841 | 14 | — | 0170-catalogs.js |
| unitNote | 12855 | 1 | — | 0170-catalogs.js |
| conversionChips | 12890 | 13 | — | 0170-catalogs.js |
| nameChips | 12905 | 40 | — | 0170-catalogs.js |
| unitCategory | 12946 | 4 | — | 0170-catalogs.js |
| showSuggest | 12950 | 11 | — | 0170-catalogs.js |
| applySuggest | 12962 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12983 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13025 | 62 | — | 0170-catalogs.js |
| argContext | 13093 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13111 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13148 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13176 | 1 | — | 0180-plot.js |
| topParts | 13178 | 12 | — | 0180-plot.js |
| topEquals | 13191 | 9 | — | 0180-plot.js |
| polarText | 13201 | 1 | — | 0180-plot.js |
| lineItems | 13203 | 28 | — | 0180-plot.js |
| equal2dKey | 13235 | 1 | — | 0180-plot.js |
| equal2dFor | 13236 | 9 | — | 0180-plot.js |
| plotItems | 13245 | 7 | — | 0180-plot.js |
| itemDefines | 13255 | 1 | — | 0180-plot.js |
| boxKind | 13270 | 1 | — | 0180-plot.js |
| tRange | 13272 | 1 | — | 0180-plot.js |
| sampleCurve | 13274 | 27 | — | 0180-plot.js |
| marchCells | 13303 | 48 | — | 0180-plot.js |
| gridAxis | 13351 | 1 | — | 0180-plot.js |
| computeImplicit | 13353 | 50 | — | 0180-plot.js |
| implicitWindow | 13404 | 8 | — | 0180-plot.js |
| shownExpr | 13415 | 1 | — | 0180-plot.js |
| setItems | 13416 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13456 | 1 | — | 0190-sliders.js |
| sliderLetters | 13458 | 10 | — | 0190-sliders.js |
| withSliders | 13469 | 4 | — | 0190-sliders.js |
| sliderOf | 13476 | 9 | — | 0190-sliders.js |
| sliderSet | 13485 | 5 | — | 0190-sliders.js |
| sliderValues | 13490 | 5 | — | 0190-sliders.js |
| sliderShown | 13495 | 1 | — | 0190-sliders.js |
| sliderBox | 13498 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13626 | 22 | — | 0190-sliders.js |
| sliderGif | 13650 | 39 | — | 0190-sliders.js |
| frameWithBand | 13690 | 12 | — | 0190-sliders.js |
| closedCurve | 13704 | 6 | — | 0190-sliders.js |
| selfCrossings | 13716 | 35 | — | 0190-sliders.js |
| crossesItself | 13751 | 38 | — | 0190-sliders.js |
| overlapShare | 13792 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13828 | 1 | — | 0190-sliders.js |
| curveValue | 13829 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13845 | 23 | — | 0190-sliders.js |
| computeCurves | 13868 | 12 | — | 0190-sliders.js |
| curvesBox | 13881 | 8 | — | 0190-sliders.js |
| drawCurves | 13889 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13909 | 10 | — | 0190-sliders.js |
| openPlot | 13919 | 211 | — | 0190-sliders.js |
| openPlotWith | 14138 | 30 | — | 0190-sliders.js |
| askEngine | 14173 | 4 | — | 0190-sliders.js |
| askNumber | 14182 | 4 | — | 0190-sliders.js |
| askText | 14188 | 1 | — | 0190-sliders.js |
| withoutC | 14192 | 8 | — | 0190-sliders.js |
| applyPending | 14201 | 45 | — | 0190-sliders.js |
| compute | 14246 | 98 | — | 0190-sliders.js |
| autoView | 14344 | 50 | — | 0190-sliders.js |
| ctlRoom | 14395 | 4 | — | 0190-sliders.js |
| withoutRoom | 14400 | 5 | — | 0190-sliders.js |
| gifRoom | 14406 | 5 | — | 0190-sliders.js |
| niceStep | 14411 | 6 | — | 0190-sliders.js |
| fmt | 14418 | 7 | — | 0190-sliders.js |
| gridValues | 14427 | 8 | — | 0190-sliders.js |
| viewOk | 14436 | 4 | — | 0190-sliders.js |
| draw | 14440 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14551 | 27 | — | 0190-sliders.js |
| shortValue | 14580 | 10 | — | 0190-sliders.js |
| zoom | 14590 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14621 | 134 | — | 0190-sliders.js |
| showPoint | 14755 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14781 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14829 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14830 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14835 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14851 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14855 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14856 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14871 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14900 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14910 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14931 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14990 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14994 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15005 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15016 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15026 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15052 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15068 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15089 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15096 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15103 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15122 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15140 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15142 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15155 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15184 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15189 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15202 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15212 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15232 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15255 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15261 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15268 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15287 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15318 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15330 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15343 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15345 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15350 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15356 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15357 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15359 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15360 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15367 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15378 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15406 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15474 | 62 | — | 0230-area.js |
| syncAreaBox | 15537 | 8 | — | 0230-area.js |
| setAreaOpen | 15547 | 11 | — | 0230-area.js |
| revToggled | 15560 | 11 | — | 0230-area.js |
| revFailed | 15579 | 6 | — | 0230-area.js |
| revLit | 15585 | 1 | — | 0230-area.js |
| revTo3d | 15586 | 25 | — | 0230-area.js |
| revHint | 15613 | 13 | — | 0230-area.js |
| revReady | 15628 | 7 | — | 0230-area.js |
| buildShapes | 15639 | 27 | — | 0230-area.js |
| buildShapes2d | 15666 | 1 | — | 0230-area.js |
| drawShape2d | 15669 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15681 | 23 | — | 0230-area.js |
| areaG | 15704 | 1 | — | 0230-area.js |
| areaTyped | 15708 | 1 | — | 0230-area.js |
| areaPairChanged | 15709 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15781 | 16 | — | 0230-area.js |
| findCrossings | 15801 | 35 | — | 0230-area.js |
| crossingsOver | 15839 | 12 | — | 0230-area.js |
| niceNumber | 15853 | 14 | — | 0230-area.js |
| short | 15867 | 1 | — | 0230-area.js |
| splitRoots | 15869 | 8 | — | 0230-area.js |
| computeArea | 15880 | 11 | — | 0230-area.js |
| areaNotDrawn | 15892 | 10 | — | 0230-area.js |
| areaKey | 15903 | 4 | — | 0230-area.js |
| showAreaMode | 15907 | 7 | — | 0230-area.js |
| setAreaMode | 15914 | 11 | — | 0230-area.js |
| revealArea | 15926 | 9 | — | 0230-area.js |
| computeAreaOnly | 15936 | 75 | — | 0230-area.js |
| seriesY | 16013 | 11 | — | 0230-area.js |
| drawArea | 16024 | 88 | — | 0230-area.js |
| fmtK | 16113 | 5 | — | 0230-area.js |
| revState | 16119 | 4 | — | 0230-area.js |
| revUndoable | 16123 | 12 | — | 0230-area.js |
| revRestore | 16135 | 7 | — | 0230-area.js |
| revOpen | 16143 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16162 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16163 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16165 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16170 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16182 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16185 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16200 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16234 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16241 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16249 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16270 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16280 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16284 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16339 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16341 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16479 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16506 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16589 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16735 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16767 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16780 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16796 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16797 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16799 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16811 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16824 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16831 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16835 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16846 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17052 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17069 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17234 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17252 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17255 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17279 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17299 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17306 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17331 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17344 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17410 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17523 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17558 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17571 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17601 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17623 | 1 | — | 0260-volume.js |
| shapeTo3d | 17625 | 7 | — | 0260-volume.js |
| buildVolume3d | 17632 | 143 | — | 0260-volume.js |
| volumeAuto | 17777 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17789 | 6 | — | 0260-volume.js |
| drawSphere | 17797 | 26 | — | 0260-volume.js |
| clearVolume | 17824 | 8 | — | 0260-volume.js |
| setVolumeShade | 17834 | 15 | — | 0260-volume.js |
| solidNow | 17857 | 7 | — | 0260-volume.js |
| showSolidValues | 17864 | 17 | — | 0260-volume.js |
| solidRefresh | 17882 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17887 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17894 | 30 | — | 0260-volume.js |
| volumeSetup | 17925 | 10 | — | 0260-volume.js |
| realRegion | 17945 | 10 | — | 0260-volume.js |
| findRealRegion | 17955 | 58 | — | 0260-volume.js |
| signChanges | 18014 | 9 | — | 0260-volume.js |
| polar | 18023 | 1 | — | 0260-volume.js |
| regionExpr | 18026 | 6 | — | 0260-volume.js |
| regionNumeric | 18034 | 10 | — | 0260-volume.js |
| regionDigits | 18045 | 1 | — | 0260-volume.js |
| regionExact | 18051 | 1 | — | 0260-volume.js |
| regionIntegral | 18054 | 9 | — | 0260-volume.js |
| aboutValue | 18064 | 1 | — | 0260-volume.js |
| computeVolume | 18067 | 32 | — | 0260-volume.js |
| encOffer | 18102 | 9 | — | 0260-volume.js |
| computeSurface | 18113 | 64 | — | 0260-volume.js |
| encD | 18200 | 1 | — | 0260-volume.js |
| encGrid | 18202 | 5 | — | 0260-volume.js |
| encParts | 18208 | 22 | — | 0260-volume.js |
| encEdge | 18232 | 14 | — | 0260-volume.js |
| nearSimples | 18247 | 12 | — | 0260-volume.js |
| nearSimple | 18259 | 1 | — | 0260-volume.js |
| shiftSq | 18261 | 1 | — | 0260-volume.js |
| encValues | 18263 | 1 | — | 0260-volume.js |
| encRound | 18265 | 39 | — | 0260-volume.js |
| encRect | 18306 | 33 | — | 0260-volume.js |
| encSum | 18341 | 28 | — | 0260-volume.js |
| encNumeric | 18371 | 6 | — | 0260-volume.js |
| encText | 18378 | 12 | — | 0260-volume.js |
| encExpr | 18392 | 13 | — | 0260-volume.js |
| encIntegral | 18407 | 20 | — | 0260-volume.js |
| encRegion | 18430 | 34 | — | 0260-volume.js |
| computeEnclosed | 18465 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18555 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18556 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18569 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18581 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18602 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18604 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18704 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18777 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18794 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18794 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18796 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18803 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18818 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18826 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18832 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18866 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18876 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18888 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18972 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18978 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18987 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19066 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19068 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19077 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19102 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19133 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19199 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19219 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19232 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19243 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19244 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19250 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19308 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19309 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19309 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19310 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19311 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19312 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19313 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19350 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19365 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19371 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19395 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19404 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19439 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19446 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19449 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19456 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19474 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19478 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19504 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19511 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19516 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19517 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19704 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19717 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19767 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19775 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19791 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19825 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19843 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19844 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19851 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19857 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19869 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19874 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19889 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19908 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19929 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19979 | 10 | — | 0290-3d-plot-1.js |
| labText | 19990 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19993 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19994 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20005 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20020 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20025 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20044 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20059 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20088 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20090 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20092 | 1 | — | 0290-3d-plot-1.js |
| digits | 20094 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20104 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20108 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20115 | 29 | — | 0290-3d-plot-1.js |
| digText | 20145 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20154 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20156 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20158 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20162 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20174 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20254 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20263 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20279 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20286 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20459 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20486 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20515 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20536 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20548 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20561 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20574 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20632 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20635 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20664 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20742 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20773 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20814 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20859 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20866 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20872 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20881 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20886 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20892 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20893 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20894 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20898 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20899 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20900 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20908 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20960 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20984 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21041 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21071 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21104 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21128 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21135 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21194 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21201 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21412 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21431 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21474 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21477 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21478 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21480 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21484 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21490 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21605 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21654 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21674 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21809 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21822 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21879 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22000 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22165 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22208 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22409 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22430 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22432 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22443 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22462 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22493 | 1 | — | 0310-3d-plot-3.js |
| pp | 22495 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22498 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22505 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22515 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22522 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22560 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22600 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22608 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22615 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22645 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22647 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22654 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22671 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22685 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22760 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22875 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22945 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22974 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23027 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23052 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23111 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23123 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23375 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23379 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24166 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24179 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24200 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24231 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24451 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24452 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24454 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24463 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24464 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24466 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24469 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24470 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24476 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24487 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24488 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24501 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24534 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24548 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24568 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24591 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24615 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24636 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24651 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24671 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24697 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24708 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24732 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24745 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24771 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25308 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25314 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25316 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25335 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25393 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25397 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25403 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25411 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25423 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25629 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25632 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25635 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25636 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25637 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25663 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25670 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25682 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25691 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25711 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25734 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25740 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25744 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25763 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25801 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25845 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25879 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25881 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25882 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25888 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25890 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25902 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25915 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25927 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25938 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25957 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25970 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25992 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25999 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26011 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26016 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26061 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26089 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26104 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26141 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26209 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26429 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26454 | 14 | — | 0380-user-definitions.js |
| noteNames | 26469 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26488 | 8 | — | 0380-user-definitions.js |
| noArgument | 26497 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26498 | 27 | — | 0380-user-definitions.js |
| renameDef | 26529 | 9 | — | 0380-user-definitions.js |
| defsNow | 26539 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26545 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26561 | 1 | — | 0380-user-definitions.js |
| openDefs | 26562 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26708 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26716 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26735 | 9 | — | 0390-exchange-rates.js |
| openRates | 26744 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26778 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26788 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26789 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26798 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26809 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26819 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26863 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26884 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26896 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26909 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26922 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26923 | 28 | — | 0400-history-search-selection.js |
| selKey | 26956 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26957 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26981 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27006 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27014 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27043 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27051 | 12 | — | 0400-history-search-selection.js |
| selMore | 27063 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27136 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27141 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27153 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27154 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27170 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27179 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27205 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27231 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27245 | 7 | — | 0410-memory-keys.js |
| showMemory | 27252 | 10 | — | 0410-memory-keys.js |
| memOp | 27268 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27286 | 3 | — | 0410-memory-keys.js |
| memAdd | 27291 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27360 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27374 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27379 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27396 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27406 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27412 | 5 | — | 0420-what-is-new.js |
| closeNews | 27419 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27420 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27476 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27499 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27500 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27503 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27514 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27516 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27545 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27555 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27560 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27569 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27619 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27621 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27637 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27646 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27655 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27673 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27695 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27713 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27722 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27739 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27742 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27748 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27757 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27767 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27778 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27802 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27823 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27824 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27838 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27844 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27850 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27865 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27969 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27976 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28004 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28010 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28019 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28026 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28033 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28035 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28041 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28046 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28051 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28052 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28053 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28062 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28067 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28078 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28085 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28109 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28112 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28129 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28160 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28167 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28170 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28173 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28177 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28188 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28207 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28426 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28444 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28446 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28454 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28457 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28466 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28473 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28480 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28508 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28509 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28513 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28525 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28539 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28601 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28634 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28722 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28735 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28768 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28832 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28834 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28872 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28881 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28882 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28884 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28884 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28897 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28899 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28901 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28903 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28916 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28920 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28925 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28984 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28994 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29004 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29102 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29176 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29225 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29299 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29339 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29345 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29403 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29410 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29412 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29432 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29433 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29434 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29436 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29439 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29440 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29486 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29501 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29505 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29511 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29517 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29563 | 1 | — | 0450-conversion.js |
| fuelFrom | 29564 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29567 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29586 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29588 | 5 | — | 0460-statistics-1.js |
| statNum | 29594 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29609 | 5 | — | 0460-statistics-1.js |
| statVal | 29618 | 4 | — | 0460-statistics-1.js |
| statPlain | 29630 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29641 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29653 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29665 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29678 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29685 | 4 | — | 0460-statistics-1.js |
| statMedian | 29695 | 1 | — | 0460-statistics-1.js |
| statSum | 29699 | 5 | — | 0460-statistics-1.js |
| statOne | 29705 | 17 | — | 0460-statistics-1.js |
| allSame | 29725 | 1 | — | 0460-statistics-1.js |
| statLine | 29728 | 17 | — | 0460-statistics-1.js |
| statR2 | 29747 | 10 | — | 0460-statistics-1.js |
| statModels | 29758 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29875 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29888 | 21 | — | 0460-statistics-1.js |
| slipKey | 29937 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29939 | 155 | — | 0460-statistics-1.js |
| importDecode | 30109 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30126 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30147 | 7 | — | 0460-statistics-1.js |
| importParse | 30155 | 33 | — | 0460-statistics-1.js |
| importFailText | 30188 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30199 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30214 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30289 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30313 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30319 | 2 | — | 0460-statistics-1.js |
| noteWord | 30323 | 1 | — | 0460-statistics-1.js |
| noteUses | 30325 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30339 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31013 | 9 | — | 0460-statistics-1.js |
| DISTS | 31023 | 7 | — | 0460-statistics-1.js |
| distCheck | 31032 | 7 | — | 0460-statistics-1.js |
| distPdf | 31040 | 14 | — | 0460-statistics-1.js |
| distMoments | 31075 | 7 | — | 0470-statistics-2.js |
| distRange | 31082 | 8 | — | 0470-statistics-2.js |
| distExpr | 31096 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31113 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31156 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31184 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31200 | 8 | — | 0470-statistics-2.js |
| tickNum | 31208 | 1 | — | 0470-statistics-2.js |
| binStep | 31212 | 10 | — | 0470-statistics-2.js |
| statPoly | 31223 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31244 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31246 | 1 | — | 0470-statistics-2.js |
| statsNow | 31252 | 1 | — | 0470-statistics-2.js |
| statsWith | 31259 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31271 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31294 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31308 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32050 | 5 | — | 0470-statistics-2.js |
| convertPane | 32057 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32064 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32488 | 1 | — | 0480-tools-1.js |
| toolMatches | 32489 | 6 | — | 0480-tools-1.js |
| toolTexts | 32500 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32513 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32522 | 4 | — | 0480-tools-1.js |
| toolMoment | 32531 | 1 | — | 0480-tools-1.js |
| toolCopy | 32532 | 1 | — | 0480-tools-1.js |
| toolKeep | 32533 | 1 | — | 0480-tools-1.js |
| toolMemo | 32535 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32536 | 1 | — | 0480-tools-1.js |
| itApi | 32537 | 8 | — | 0480-tools-1.js |
| loadCAD | 32546 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32552 | 4 | — | 0480-tools-1.js |
| cadApi | 32556 | 12 | — | 0480-tools-1.js |
| openCAD | 32568 | 4 | — | 0480-tools-1.js |
| pickCad | 32574 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32599 | 8 | — | 0480-tools-1.js |
| cadArrived | 32607 | 26 | — | 0480-tools-1.js |
| loadAR | 32634 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32637 | 4 | — | 0480-tools-1.js |
| arApi | 32643 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32650 | 3 | — | 0480-tools-1.js |
| loadTech | 32656 | 4 | — | 0480-tools-1.js |
| jsonOf | 32660 | 1 | — | 0480-tools-1.js |
| techApi | 32661 | 23 | — | 0480-tools-1.js |
| openTech | 32684 | 3 | — | 0480-tools-1.js |
| openToolLine | 32688 | 1 | — | 0480-tools-1.js |
| itKindOf | 32693 | 15 | — | 0480-tools-1.js |
| itWork | 32708 | 4 | — | 0480-tools-1.js |
| itPreview | 32713 | 8 | — | 0480-tools-1.js |
| itCommit | 32722 | 11 | — | 0480-tools-1.js |
| updateItBand | 32736 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32752 | 3 | — | 0480-tools-1.js |
| useTool | 32755 | 11 | — | 0480-tools-1.js |
| toolRow | 32766 | 5 | — | 0480-tools-1.js |
| openTools | 32771 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32837 | 2 | — | 0480-tools-1.js |
| PV | 32840 | 23 | — | 0480-tools-1.js |
| PHYS | 32865 | 144 | — | 0480-tools-1.js |
| sigDigits | 33010 | 8 | — | 0480-tools-1.js |
| sigRound | 33020 | 13 | — | 0480-tools-1.js |
| unitShow | 33034 | 1 | — | 0480-tools-1.js |
| supNum | 33035 | 1 | — | 0480-tools-1.js |
| unitDim | 33038 | 8 | — | 0480-tools-1.js |
| closedExpr | 33049 | 1 | — | 0480-tools-1.js |
| physValue | 33050 | 16 | — | 0480-tools-1.js |
| physParse | 33067 | 6 | — | 0480-tools-1.js |
| physSolve | 33074 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33116 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33311 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33312 | 1 | — | 0480-tools-1.js |
| prRng | 33315 | 5 | — | 0480-tools-1.js |
| prGcd | 33320 | 1 | — | 0480-tools-1.js |
| prQ | 33321 | 1 | — | 0480-tools-1.js |
| prQtext | 33322 | 1 | — | 0480-tools-1.js |
| prPoly | 33325 | 9 | — | 0480-tools-1.js |
| prMake | 33335 | 75 | — | 0480-tools-1.js |
| prSteps | 33411 | 1 | — | 0480-tools-1.js |
| prAsk | 33412 | 6 | — | 0480-tools-1.js |
| prAnswer | 33419 | 8 | — | 0480-tools-1.js |
| prParts | 33428 | 7 | — | 0480-tools-1.js |
| prJudge | 33436 | 23 | — | 0480-tools-1.js |
| prHint | 33460 | 11 | — | 0480-tools-1.js |
| prRedo | 33471 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33472 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33473 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33477 | 2 | — | 0480-tools-1.js |
| prIsIT | 33479 | 1 | — | 0480-tools-1.js |
| prSub | 33480 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33481 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33482 | 76 | — | 0480-tools-1.js |
| prAskIT | 33558 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33584 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33596 | 18 | — | 0480-tools-1.js |
| prHintIT | 33615 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33643 | 32 | — | 0480-tools-1.js |
| itGoName | 33791 | 6 | — | 0490-tools-2.js |
| itGo | 33797 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33802 | 23 | — | 0490-tools-2.js |
| openITIndex | 33825 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33839 | 13 | — | 0490-tools-2.js |
| prPrint | 33852 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33862 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33972 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34056 | 1 | — | 0490-tools-2.js |
| cardOf | 34065 | 1 | — | 0490-tools-2.js |
| levelName | 34066 | 1 | — | 0490-tools-2.js |
| openLearn | 34067 | 30 | — | 0490-tools-2.js |
| cardGraph | 34098 | 37 | — | 0490-tools-2.js |
| cardExample | 34139 | 18 | — | 0490-tools-2.js |
| cardSection | 34157 | 1 | — | 0490-tools-2.js |
| symLearned | 34174 | 1 | — | 0490-tools-2.js |
| symDictInto | 34175 | 26 | — | 0490-tools-2.js |
| symExample | 34205 | 7 | — | 0490-tools-2.js |
| symSlider | 34213 | 28 | — | 0490-tools-2.js |
| openSymCard | 34242 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34269 | 33 | — | 0490-tools-2.js |
| openCard | 34303 | 34 | — | 0490-tools-2.js |
| autoArgs | 34338 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34348 | 27 | — | 0490-tools-2.js |
| keyWhere | 34379 | 8 | — | 0490-tools-2.js |
| howShown | 34387 | 1 | — | 0490-tools-2.js |
| howGo | 34388 | 1 | — | 0490-tools-2.js |
| howRow | 34389 | 9 | — | 0490-tools-2.js |
| cardForLine | 34399 | 24 | — | 0490-tools-2.js |
| cardKeys | 34424 | 1 | — | 0490-tools-2.js |
| cardHow | 34429 | 7 | — | 0490-tools-2.js |
| lsE | 34437 | 1 | — | 0490-tools-2.js |
| lsS | 34438 | 1 | — | 0490-tools-2.js |
| ownText | 34440 | 1 | — | 0490-tools-2.js |
| lessonFill | 34451 | 10 | — | 0490-tools-2.js |
| prHow | 34463 | 1 | — | 0490-tools-2.js |
| unitSheet | 34466 | 10 | — | 0490-tools-2.js |
| newestLine | 34479 | 1 | — | 0490-tools-2.js |
| openToolId | 34480 | 1 | — | 0490-tools-2.js |
| open3dTry | 34481 | 7 | — | 0490-tools-2.js |
| needLine | 34488 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34489 | 36 | — | 0490-tools-2.js |
| openAppCard | 34525 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34544 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34549 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34557 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34569 | 8 | — | 0500-lists.js |
| openLists | 34577 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34587 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34654 | 2 | — | 0510-result-actions.js |
| copyActs | 34656 | 1 | — | 0510-result-actions.js |
| valueSheet | 34657 | 6 | — | 0510-result-actions.js |
| resultSheet | 34671 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34684 | 7 | — | 0510-result-actions.js |
| keepResult | 34698 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34872 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35080 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35122 | 1 | — | 0520-settings.js |
| updateChips | 35123 | 12 | — | 0520-settings.js |
| fitBar | 35143 | 6 | — | 0520-settings.js |
| fitEntry | 35163 | 15 | — | 0520-settings.js |
| fieldInSight | 35179 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35189 | 10 | — | 0520-settings.js |
| precisionOther | 35200 | 6 | — | 0520-settings.js |
| cycle | 35206 | 7 | — | 0520-settings.js |
| quickNow | 35217 | 1 | — | 0520-settings.js |
| quickSheet | 35218 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35240 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35262 | 5 | — | 0530-about.js |
| shareApp | 35268 | 6 | — | 0530-about.js |
| sendFeedback | 35276 | 9 | — | 0530-about.js |
| openAbout | 35285 | 51 | — | 0530-about.js |
| loadLicenses | 35337 | 10 | — | 0530-about.js |
| openLicenses | 35347 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35377 | 1 | — | 0540-pro.js |
| proPrompt | 35383 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35420 | 5 | — | 0540-pro.js |
| openTerms | 35428 | 1 | — | 0540-pro.js |
| cautionLine | 35434 | 4 | — | 0540-pro.js |
| joinSentences | 35439 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35444 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35456 | 1 | — | 0540-pro.js |
| PRO_LINE | 35458 | 24 | — | 0540-pro.js |
| PRO_INFO | 35483 | 32 | — | 0540-pro.js |
| proFeatures | 35519 | 7 | — | 0540-pro.js |
| proIco | 35549 | 6 | — | 0540-pro.js |
| freeFeatures | 35556 | 6 | — | 0540-pro.js |
| openPro | 35562 | 7 | — | 0540-pro.js |
| proStrip | 35573 | 18 | — | 0540-pro.js |
| fillPro | 35591 | 78 | — | 0540-pro.js |
| buyPro | 35669 | 4 | — | 0540-pro.js |
| restorePro | 35673 | 5 | — | 0540-pro.js |
| proChanged | 35679 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35695 | 30 | — | 0550-export.js |
| plainNumber | 35730 | 4 | — | 0550-export.js |
| clearHistImport | 35742 | 4 | histImport | 0550-export.js |
| importHistory | 35746 | 6 | histImport | 0550-export.js |
| csvContext | 35767 | 6 | — | 0550-export.js |
| readContext | 35773 | 13 | — | 0550-export.js |
| mapSnapshot | 35786 | 1 | — | 0550-export.js |
| fitFormOk | 35791 | 1 | — | 0550-export.js |
| histArith | 35792 | 1 | — | 0550-export.js |
| histValueOk | 35793 | 1 | — | 0550-export.js |
| saysExact | 35796 | 1 | — | 0550-export.js |
| keptValueOk | 35797 | 1 | — | 0550-export.js |
| histDec | 35805 | 1 | — | 0550-export.js |
| histKindCell | 35813 | 1 | — | 0550-export.js |
| histValueCell | 35821 | 1 | — | 0550-export.js |
| histSolFits | 35824 | 9 | — | 0550-export.js |
| histValueFits | 35836 | 21 | — | 0550-export.js |
| histToolFromFile | 35861 | 15 | — | 0550-export.js |
| exprForm | 35880 | 1 | — | 0550-export.js |
| histKeyExpr | 35881 | 1 | — | 0550-export.js |
| histFromComma | 35883 | 7 | — | 0550-export.js |
| histFromFile | 35894 | 6 | — | 0550-export.js |
| histExprFromFile | 35903 | 4 | — | 0550-export.js |
| histMinute | 35909 | 1 | — | 0550-export.js |
| histFileSame | 35922 | 23 | — | 0550-export.js |
| histAnswerKey | 35948 | 6 | — | 0550-export.js |
| histSameLine | 35957 | 2 | — | 0550-export.js |
| renumberRead | 35963 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35978 | 6 | — | 0550-export.js |
| parseHistoryFile | 35985 | 94 | — | 0550-export.js |
| histCsvKey | 36104 | 1 | — | 0550-export.js |
| readHistoryFile | 36113 | 85 | histPinned | 0550-export.js |
| historyFileText | 36202 | 1 | — | 0550-export.js |
| exportHistory | 36205 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36236 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36241 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36249 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36259 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36265 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36274 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36292 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36322 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36345 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36352 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36388 | 7 | — | 0570-back-pause.js |
| resetKeys | 36399 | 5 | — | 0570-back-pause.js |
| resetSheet | 36404 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36429 | 12 | — | 0570-back-pause.js |
| undoReady | 36443 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36447 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36449 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36452 | 7 | — | 0570-back-pause.js |
| resetAll | 36459 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36489 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36498 | 23 | — | 0570-back-pause.js |
| defsOf | 36521 | 1 | — | 0570-back-pause.js |
| namesGone | 36523 | 10 | — | 0570-back-pause.js |
| putBackLater | 36536 | 7 | — | 0570-back-pause.js |
| lostSheet | 36545 | 10 | — | 0570-back-pause.js |
| resetUndo | 36555 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36616 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36625 | 4 | — | 0570-back-pause.js |
| plainObj | 36629 | 1 | — | 0570-back-pause.js |
| keptInner | 36631 | 1 | — | 0570-back-pause.js |
| nameOk | 36633 | 1 | — | 0570-back-pause.js |
| textOk | 36634 | 1 | — | 0570-back-pause.js |
| defVarOk | 36635 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36636 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36639 | 2 | — | 0570-back-pause.js |
| backupValue | 36642 | 57 | — | 0570-back-pause.js |
| backupCheck | 36702 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36751 | 4 | — | 0570-back-pause.js |
| utf8Size | 36776 | 10 | — | 0570-back-pause.js |
| megabytes | 36786 | 1 | — | 0570-back-pause.js |
| groupedInt | 36787 | 1 | — | 0570-back-pause.js |
| backupOver | 36789 | 35 | — | 0570-back-pause.js |
| backupData | 36825 | 24 | — | 0570-back-pause.js |
| backupExport | 36849 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36886 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36900 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36918 | 13 | — | 0570-back-pause.js |
| backupArrived | 36932 | 7 | — | 0570-back-pause.js |
| backupSheet | 36940 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36970 | 1 | — | 0570-back-pause.js |
| defineEach | 36972 | 13 | — | 0570-back-pause.js |
| backupApply | 36985 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37036 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37037 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37070 | 3 | — | 0580-boot.js |
| activeSkin | 37073 | 1 | — | 0580-boot.js |
| skinFace | 37075 | 6 | — | 0580-boot.js |
| openSettingAt | 37082 | 8 | — | 0580-boot.js |
| openThemes | 37091 | 5 | — | 0580-boot.js |
| closeSkinTip | 37101 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37102 | 21 | skinTip | 0580-boot.js |
| tellBars | 37126 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37136 | 7 | — | 0580-boot.js |
| addKeyHint | 37144 | 4 | — | 0580-boot.js |
| syncKeyHints | 37148 | 6 | — | 0580-boot.js |
| fitKeyHints | 37156 | 13 | — | 0580-boot.js |
| applyTheme | 37170 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37201 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37225 | 19 | — | 0580-boot.js |
| chooseLanguage | 37247 | 5 | — | 0580-boot.js |
| langAutoLabel | 37253 | 5 | — | 0580-boot.js |
| langAutoNote | 37258 | 1 | — | 0580-boot.js |
| setLanguage | 37259 | 25 | — | 0580-boot.js |
| boot | 37308 | 29 | — | 0580-boot.js |
| startupMark | 37342 | 8 | — | 0580-boot.js |
| startEngine | 37350 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
